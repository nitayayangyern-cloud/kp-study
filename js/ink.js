// ระบบหมึก: กระดาษทดใต้โจทย์ + ขีดเขียน/ไฮไลต์บนตัวบท
// เส้นที่วาดเสร็จแล้วเก็บไว้ในภาพพื้นหลัง (base) แต่ละเฟรมวาดแค่ base + เส้นที่กำลังลาก จึงลื่นแม้มีเส้นเยอะ
// ยางลบลบตามรอยที่ลาก (แบบยางลบจริง) และย้อนกลับได้
const INK={penSeen:false,tool:"pen",_c:null,_h:null,get color(){if(!this._c){const v=LS.get("inkpen","#2b2a3a");this._c=v=="#ffffff"?"#2b2a3a":v}return this._c},set color(v){this._c=v},get hl(){return this._h||(this._h=LS.get("inkhl","#ffd84a"))},set hl(v){this._h=v},_s:{},size(t){t=t||this.tool;const k=t=="eraser"?"erasersize":t=="hl"?"hlsize":"pensize";if(this._s[k]==null)this._s[k]=LS.get(k,1);return this._s[k]}};
// วาดเส้นหนึ่งเส้น: ถ้ามีแรงกดปากกา (s.q) ความหนาแต่ละช่วงเปลี่ยนตามแรงกด เหมือนปากกาจริง
const inkPF=q=>Math.max(.55,Math.min(1.6,.6+1.2*q));
function inkPath(c,s,w,h){const p=s.p,q=s.q,n=p.length/2,lw=s.w*w/REF0;c.lineCap=c.lineJoin="round";
 if(!q||q.length!=n||n<3){c.lineWidth=q&&q.length?lw*inkPF(q[0]):lw;c.beginPath();c.moveTo(p[0]*w,p[1]*h);if(p.length==2)c.lineTo(p[0]*w+.1,p[1]*h);
  for(let i=2;i<p.length-2;i+=2)c.quadraticCurveTo(p[i]*w,p[i+1]*h,(p[i]+p[i+2])/2*w,(p[i+1]+p[i+3])/2*h);
  if(p.length>2)c.lineTo(p[p.length-2]*w,p[p.length-1]*h);c.stroke();return}
 let sx=p[0]*w,sy=p[1]*h;
 for(let k=1;k<n-1;k++){const ex=(p[2*k]+p[2*k+2])/2*w,ey=(p[2*k+1]+p[2*k+3])/2*h;c.lineWidth=lw*inkPF((q[k-1]+q[k]+q[k+1])/3);
  c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(p[2*k]*w,p[2*k+1]*h,ex,ey);c.stroke();sx=ex;sy=ey}
 c.lineWidth=lw*inkPF(q[n-1]);c.beginPath();c.moveTo(sx,sy);c.lineTo(p[2*n-2]*w,p[2*n-1]*h);c.stroke()}
const REF0=600;
// บันทึกสัญญาณปากกา 4000 รายการล่าสุด (ไว้ตรวจเส้นตรง/เส้นขาดบน iPad เท่านั้น อยู่ในเครื่อง ไม่ส่งออกเอง)
const INKLOG=[];
function inkLog(e){const co=e.getCoalescedEvents?e.getCoalescedEvents():[];INKLOG.push([e.type.replace("pointer","").replace("lostpointercapture","lost"),e.pointerType[0],e.pointerId,Math.round(e.clientX),Math.round(e.clientY),e.buttons,+(e.pressure||0).toFixed(2),Math.round(e.timeStamp),co.length,co.length?co.map(c=>Math.round(c.clientX)+","+Math.round(c.clientY)).join(" "):""]);if(INKLOG.length>4000)INKLOG.splice(0,500)}
function inkLogEnd(c){INKLOG.push(["END",c.t,c.p.length/2]);}
function Ink(cv,opt){
 const ctx=cv.getContext("2d"),base=document.createElement("canvas"),bx=base.getContext("2d");
 let strokes=opt.strokes||[],cleared=null,cur=null,dpr=1,raf=0,lw=0,lh=0,rect=null,pid=null,ring=null,oy=0,ox=0,lpw=0,hold=false;
 // โหมดหน้าต่าง (สมุดโน้ต): ภาพมีขนาดเท่าส่วนที่เห็นบนจอเท่านั้น กระดาษยาวแค่ไหนก็คมเต็มจอ (แบบ GoodNotes)
 const VIEW=!!opt.sheet,SC=VIEW?opt.sheet.parentNode:null,bbs=new WeakMap();
 const offs=()=>{if(!VIEW)return[0,0];const a=cv.getBoundingClientRect(),b=opt.sheet.getBoundingClientRect();return[a.left-b.left-opt.sheet.clientLeft,a.top-b.top-opt.sheet.clientTop]};
 const bb=s=>{let r=bbs.get(s);if(!r){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const p=s.p,m=s.w/REF0;for(let i=0;i<p.length;i+=2){if(p[i]<x0)x0=p[i];if(p[i]>x1)x1=p[i];if(p[i+1]<y0)y0=p[i+1];if(p[i+1]>y1)y1=p[i+1]}r=[x0-m,x1+m,y0-m,y1+m];bbs.set(s,r)}return r};
 const tmp=VIEW?document.createElement("canvas"):null;
 const CW=()=>cv.clientWidth,W=()=>VIEW?opt.sheet.clientWidth:cv.clientWidth,PR=()=>VIEW?W():rect.width,H=()=>cv.clientHeight,REF=600,ny=()=>opt.abs?W():H();
 const sizeMul=()=>[.7,1,1.8][INK.size()]||1;
 // จำกัดพื้นที่ภาพไม่เกิน ~14 ล้านพิกเซล (iPad/iPhone วาด canvas ใหญ่กว่านี้ไม่ได้ ตอนซูมมากหรือกระดาษยาวจะขาว)
 function size(){if(hold)return;if(VIEW){const vh=Math.max(60,Math.min(opt.sheet.clientHeight,SC.clientHeight||opt.sheet.clientHeight)),vw=Math.max(60,Math.min(opt.sheet.clientWidth,SC.clientWidth||opt.sheet.clientWidth));
   if(Math.abs(cv.clientHeight-vh)>.5)cv.style.height=vh+"px";if(Math.abs(cv.clientWidth-vw)>.5)cv.style.width=vw+"px"}
  const w=CW(),h=H(),pw=W();if(!w||!h)return;if(w==lw&&h==lh&&cv.width){if(VIEW){if(pw!=lpw){lpw=pw;[ox,oy]=offs();if(rect)rect=cv.getBoundingClientRect();rebuild()}else view()}return}lw=w;lh=h;lpw=pw;[ox,oy]=offs();dpr=Math.min(Math.max(2,window.devicePixelRatio||1),3,Math.sqrt(16e6/(w*h)));cv.dataset.res=dpr.toFixed(2)+"|"+(window.devicePixelRatio||1);
  cv.width=base.width=Math.round(w*dpr);cv.height=base.height=Math.round(h*dpr);if(tmp){tmp.width=base.width;tmp.height=base.height}rebuild()}
 function one(c,s){const w=W(),h=ny();c.save();
  if(s.t=="x"){c.globalCompositeOperation="destination-out";c.strokeStyle="#000"}else{c.strokeStyle=s.c;if(s.t=="h"){c.globalAlpha=.45;c.globalCompositeOperation="multiply"}}
  inkPath(c,s,w,h);c.restore()}
 function rebuild(){bx.setTransform(dpr,0,0,dpr,-ox*dpr,-oy*dpr);bx.clearRect(ox,oy,CW(),H());const w=W(),x0=ox/w,x1=(ox+CW())/w,y0=oy/w,y1=(oy+H())/w;
  strokes.forEach(s=>{if(VIEW){const r=bb(s);if(r[3]<y0||r[2]>y1||r[1]<x0||r[0]>x1)return}one(bx,s)});full=true;frame()}
 // กระดาษถูกเลื่อน -> วาดส่วนที่เห็นใหม่
 function view(){if(hold)return;const o=offs(),dx=o[0]-ox,dy=o[1]-oy;if(Math.abs(dx)<=.5&&Math.abs(dy)<=.5)return;if(rect)rect=cv.getBoundingClientRect();
  const cw=CW(),ch=H(),sx=Math.round(dx*dpr),sy=Math.round(dy*dpr);
  if(!tmp||!tmp.width||Math.abs(dx)>=cw*.8||Math.abs(dy)>=ch*.8||cur){[ox,oy]=o;rebuild();return}
  const ddx=sx/dpr,ddy=sy/dpr;ox+=ddx;oy+=ddy;
  const t=tmp.getContext("2d");t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,tmp.width,tmp.height);t.drawImage(base,0,0);
  bx.setTransform(1,0,0,1,0,0);bx.clearRect(0,0,base.width,base.height);bx.drawImage(tmp,-sx,-sy);
  const st=[];if(ddy>0)st.push([ox,oy+ch-ddy,cw,ddy]);if(ddy<0)st.push([ox,oy,cw,-ddy]);if(ddx>0)st.push([ox+cw-ddx,oy,ddx,ch]);if(ddx<0)st.push([ox,oy,-ddx,ch]);
  bx.setTransform(dpr,0,0,dpr,-ox*dpr,-oy*dpr);const w=W();
  for(const [x,y,sw,sh] of st){const X=x-2,Y=y-2,SW=sw+4,SH=sh+4,x0=X/w,x1=(X+SW)/w,y0=Y/w,y1=(Y+SH)/w;bx.save();bx.beginPath();bx.rect(X,Y,SW,SH);bx.clip();bx.clearRect(X,Y,SW,SH);
   strokes.forEach(s=>{const r=bb(s);if(r[3]<y0||r[2]>y1||r[1]<x0||r[0]>x1)return;one(bx,s)});bx.restore()}
  full=true;frame()}
 // วาดใหม่เฉพาะกรอบที่เส้นกำลังเขียนอยู่ (เดิมวาดใหม่ทั้งแผ่นทุกเฟรม กระดาษยาว/ซูมมากจึงหน่วง)
 let full=true,dirty=null;
 const uni=(a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])];
 function live(){let b=null;if(cur&&cur.b){const w=W(),h=ny(),q=cur.w*w/REF*.8+3;b=[cur.b[0]*w-q-ox,cur.b[1]*h-q-oy,cur.b[2]*w+q-ox,cur.b[3]*h+q-oy]}
  if(ring){const r=[ring[0]-ring[2]-3,ring[1]-ring[2]-3,ring[0]+ring[2]+3,ring[1]+ring[2]+3];b=b?uni(b,r):r}return b}
 function frame(){raf=0;const lv=live(),a=lv&&dirty?uni(lv,dirty):lv||dirty;ctx.setTransform(1,0,0,1,0,0);
  if(full||!a){full=false;ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(base,0,0)}
  else{const x0=Math.max(0,Math.floor(a[0]*dpr)),y0=Math.max(0,Math.floor(a[1]*dpr)),x1=Math.min(cv.width,Math.ceil(a[2]*dpr)),y1=Math.min(cv.height,Math.ceil(a[3]*dpr));
   if(x1>x0&&y1>y0){ctx.clearRect(x0,y0,x1-x0,y1-y0);ctx.drawImage(base,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0)}}
  ctx.setTransform(dpr,0,0,dpr,-ox*dpr,-oy*dpr);
  if(cur)one(ctx,cur);ctx.setTransform(dpr,0,0,dpr,0,0);
  if(ring){ctx.save();ctx.strokeStyle="rgba(108,99,217,.7)";ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(ring[0],ring[1],ring[2],0,7);ctx.stroke();ctx.restore()}
  dirty=lv}
 const sched=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 const pt=e=>[(e.clientX-rect.left+ox)/PR(),(e.clientY-rect.top+oy)/(opt.abs?PR():rect.height)];
 const palm=e=>e.pointerType=="touch"&&((INK.penSeen&&opt.palm)||Math.max(e.width||0,e.height||0)>44);
 const changed=()=>opt.change&&opt.change(strokes);
 // กันแว่นขยาย/เมนูคัดลอก/แถบเลือกข้อความของ iPad ทั้งตอนใช้ปากกาและนิ้ว
 const isStylus=e=>[...e.changedTouches].some(t=>t.touchType=="stylus");
 const blockTouch=e=>{if(!opt.on())return;if(opt.abs||isStylus(e)||!(INK.penSeen&&opt.palm))e.preventDefault()};
 cv.addEventListener("touchstart",blockTouch,{passive:false});cv.addEventListener("touchmove",blockTouch,{passive:false});
 ["selectstart","contextmenu","dragstart"].forEach(n=>cv.addEventListener(n,e=>e.preventDefault()));
 ["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"].forEach(n=>cv.addEventListener(n,inkLog,true));
 cv.addEventListener("pointerdown",e=>{if(!opt.on())return;if(e.pointerType=="pen")INK.penSeen=true;
  if(cur&&e.pointerType=="pen"&&cur.pt=="touch"){cur=null;pid=null;ring=null;sched()} // ฝ่ามือลงก่อนปากกา -> ทิ้งเส้นจากมือ
  // เส้นเดิมยังไม่ปิด (สัญญาณยกปากกาหาย) -> ปิดเส้นเดิมก่อน ไม่ให้ลากเส้นตรงเชื่อมกัน
  if(cur&&e.pointerType=="pen"&&(e.pointerId===pid||cur.pt=="pen"))end();
  if(cur||palm(e)){e.preventDefault();return}
  e.preventDefault();try{getSelection().removeAllRanges()}catch(_){}
  pid=e.pointerId;size();rect=cv.getBoundingClientRect();const[x,y]=pt(e),t=INK.tool;window._inkTarget=()=>api;const m=sizeMul();
  cur=t=="eraser"?{t:"x",w:+(26*m).toFixed(2),p:[x,y]}:{t:t=="hl"?"h":"p",c:t=="hl"?INK.hl:INK.color,w:+((t=="hl"?16:(e.pointerType=="pen"?2.4:2.8))*m).toFixed(2),p:[x,y]};
  cur.pt=e.pointerType;cur.b=[x,y,x,y];{const SW=Math.min(screen.width||0,screen.height||0);if(SW&&Math.abs(e.clientX-SW)<1.5&&innerWidth>SW+20)cur.bad0=1}if(cur.t=="p"&&e.pointerType=="pen"&&e.pressure>0){cur.q=[+e.pressure.toFixed(2)];cur.lq=e.pressure}if(cur.t=="x")ring=[e.clientX-rect.left,e.clientY-rect.top,cur.w*W()/REF/2];if(raf){cancelAnimationFrame(raf);raf=0}frame()});
 cv.addEventListener("pointermove",e=>{if(!cur||e.pointerId!==pid)return;e.preventDefault();
  if(e.buttons===0&&e.pointerType!="touch"){end();return} // ปากกาลอยอยู่เหนือจอ (hover) ไม่ใช่การเขียน
  if(e.pointerType=="pen"&&e.pressure===0){end();return} // Apple Pencil รุ่นใหม่: ลอยเหนือจอ แรงกด = 0
  // สัญญาณยกปากกาหาย: เงียบไปนานแล้วโผล่ห่างจากจุดเดิม = เริ่มเส้นใหม่ ไม่ลากเส้นตรงเชื่อม
  if(cur.pt=="pen"&&cur.lt&&e.timeStamp-cur.lt>120){const[x,y]=pt(e),n=cur.p.length;if(Math.hypot(x-cur.p[n-2],y-cur.p[n-1])*PR()>16){const o=cur;end();pid=e.pointerId;
   cur={t:o.t,c:o.c,w:o.w,p:[x,y],pt:"pen",b:[x,y,x,y],lt:e.timeStamp};if(o.q){cur.q=[+(e.pressure||o.lq||.5).toFixed(2)];cur.lq=e.pressure||o.lq||.5}sched();return}}
  cur.lt=e.timeStamp;
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!evs.length)evs.push(e);const min=.6/PR();
  const b=cur.b,[ex,ey]=pt(e),n0=cur.p.length,lim=Math.hypot(cur.p[n0-2]-ex,cur.p[n0-1]-ey)+12/PR();
  if(evs[evs.length-1]!==e&&!evs.some(v=>v.clientX===e.clientX&&v.clientY===e.clientY))evs.push(e);
  // iPad บางครั้งส่งพิกัดปากกาผิด (ค่าแนวนอนค้างที่ขอบจอแนวตั้ง ~820) -> เส้นพุ่งออกไปแล้วพุ่งกลับ
  // ทิ้งจุดที่อยู่บนขอบนั้นพอดีแต่ห่างจากจุดก่อนหน้ามาก และทิ้งจุดเดี่ยวที่พุ่งออกแล้วจุดถัดไปกลับมาที่เดิม
  const SW=Math.min(screen.width||0,screen.height||0),pw=PR();
  for(const ev of evs){const[x,y]=pt(ev);if(ev!==e&&Math.hypot(x-ex,y-ey)>lim)continue;
   const L=cur.pd||[cur.p[cur.p.length-2],cur.p[cur.p.length-1]];
   if(SW&&innerWidth>SW+20&&Math.abs(ev.clientX-SW)<1.5&&(cur.bad0||Math.hypot(x-L[0],y-L[1])*pw>24))continue;
   if(cur.bad0){cur.bad0=0;if(Math.hypot(x-cur.p[0],y-cur.p[1])*pw>24){cur.p[0]=x;cur.p[1]=y;cur.b=[x,y,x,y]}}
   if(Math.abs(L[0]-x)+Math.abs(L[1]-y)<=min)continue;
   const r=ev.pressure>0?ev.pressure:cur.lq;
   if(cur.pd){const n=cur.p.length,A=[cur.p[n-2],cur.p[n-1]],B=cur.pd,dAB=Math.hypot(B[0]-A[0],B[1]-A[1])*pw,dBC=Math.hypot(x-B[0],y-B[1])*pw,dAC=Math.hypot(x-A[0],y-A[1])*pw;
    if(!(dAB>20&&dBC>20&&dAC<.5*Math.min(dAB,dBC)))addPt(B[0],B[1],B[2])}
   cur.pd=[x,y,r]}
  if(ring)ring=[e.clientX-rect.left,e.clientY-rect.top,ring[2]];sched()},{passive:false});
 function addPt(x,y,r){const b=cur.b;cur.p.push(x,y);if(cur.q){cur.lq=cur.lq*.6+(r||cur.lq)*.4;cur.q.push(+cur.lq.toFixed(2))}if(x<b[0])b[0]=x;if(y<b[1])b[1]=y;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y}
 const end=e=>{try{if(pid!=null&&cv.hasPointerCapture&&cv.hasPointerCapture(pid))cv.releasePointerCapture(pid)}catch(_){}if(!cur||(e&&e.pointerId!==pid))return;const lb=live();dirty=dirty&&lb?uni(dirty,lb):dirty||lb;if(cur&&cur.pd){addPt(...cur.pd)}const c=cur;cur=null;pid=null;ring=null;delete c.pd;delete c.bad0;delete c.pt;delete c.b;delete c.lq;delete c.lt;
  c.p=c.p.map(v=>+v.toFixed(4));strokes.push(c);inkLogEnd(c);one(bx,c);changed();sched()};
 cv.addEventListener("pointerup",end);const gup=e=>{if(!cv.isConnected){removeEventListener("pointerup",gup,true);return}if(cur&&e.pointerId===pid)end(e)};addEventListener("pointerup",gup,true);
 const gdown=e=>{if(!cv.isConnected){removeEventListener("pointerdown",gdown,true);return}if(cur&&e.target!==cv)end()};addEventListener("pointerdown",gdown,true);cv.addEventListener("pointercancel",end);cv.addEventListener("lostpointercapture",end);
 size();
 // กระดาษเปลี่ยนขนาดทีหลัง (เลย์เอาต์ขยับ/หมุนจอ/เปิดปิดเมนู) ต้องคำนวณความละเอียดใหม่ ไม่งั้นภาพถูกยืดจนเส้นแตก
 if(window.ResizeObserver){let rt;const ro=new ResizeObserver(()=>{if(!cv.isConnected){ro.disconnect();return}clearTimeout(rt);rt=setTimeout(size,120)});ro.observe(cv);if(VIEW){ro.observe(opt.sheet);ro.observe(SC)}}
 if(VIEW){let vr=0;SC.addEventListener("scroll",()=>{if(!vr)vr=requestAnimationFrame(()=>{vr=0;view()})},{passive:true})}
 const api={size,draw:rebuild,hold(on){hold=on;if(!on)size()},cancel(){if(cur&&cur.pt=="touch"){cur=null;pid=null;ring=null;sched()}},get strokes(){return strokes},set(s){strokes=s||[];rebuild()},undo(){if(!strokes.length&&cleared){strokes=cleared;cleared=null}else strokes.pop();rebuild();changed()},clear(){if(!strokes.length)return;cleared=strokes;strokes=[];rebuild();changed()}};return api}

// รู้ว่าปากกากำลังแตะจออยู่ไหม (กันมือที่วางพักตอนเขียนไปซูมหรือเลื่อนกระดาษ)
addEventListener("pointerdown",e=>{if(e.pointerType=="pen")INK.penDown=true},true);
["pointerup","pointercancel"].forEach(n=>addEventListener(n,e=>{if(e.pointerType=="pen"){INK.penDown=false;INK.penUp=Date.now()}},true));
const PENS=["#2b2a3a","#6b7280","#e0405e","#f08a24","#e8b400","#2f9e5a","#1f9fb5","#3b6fd9","#7a4fe0","#d14fa8","#8a5a2b","#1e3a8a"],
 HLS=["#ffd84a","#ffb347","#ff8a80","#ff9ec4","#c9a4ff","#8fb4ff","#6fd3f7","#7be0a8","#c6f06e","#d9d9d9"];
// แถบเครื่องมือ: เลือกเครื่องมือ (ปากกา/ไฮไลต์/ยางลบ) แล้วจานสีของเครื่องมือนั้นแสดงด้านล่าง + เลือกสีเองได้ (จำ 6 สีล่าสุด)
const INKB={};
const inkRecent=t=>LS.get(t=="hl"?"inkhlr":"inkpenr",[]);
function inkBar(id,extra="",withHl=true){INKB[id]={extra,withHl};const t=withHl||INK.tool!="hl"?INK.tool:"pen",pal=t=="hl"?"hl":"pen",cur=pal=="hl"?INK.hl:INK.color,base=pal=="hl"?HLS:PENS;
 const list=[...base,...inkRecent(pal).filter(c=>!base.includes(c))];
 const tb=(k,l,c)=>`<button class="ib tl ${t==k?"on":""}" onclick="setInk('${k}')">${c?`<i class="tdot ${k}" style="--c:${c}"></i>`:""}${l}</button>`;
 return `<div class="inkbar" id="${id}">
<div class="ib-g">${tb("pen","ปากกา",INK.color)}${withHl?tb("hl","ไฮไลต์",INK.hl):""}${tb("eraser","ยางลบ")}</div>
<div class="ib-g">${[0,1,2].map(i=>`<button class="ib sz ${INK.size()==i?"on":""}" data-sz="${i}" onclick="setPenSize(${i})" aria-label="ขนาด"><i style="width:${[4,7,11][i]}px;height:${[4,7,11][i]}px"></i></button>`).join("")}</div>
<div class="ib-g"><button class="ib" onclick="inkUndo()">ย้อน</button><button class="ib" onclick="inkClear()">ล้าง</button>${extra}</div>
${t=="eraser"?"":`<div class="ib-g ib-pal">${list.map(c=>`<button class="sw ${pal=="hl"?"hl":""} ${c==cur?"on":""}" style="--c:${c}" onclick="setInk('${pal}','${c}')" aria-label="สี ${c}"></button>`).join("")}<label class="sw add" aria-label="เลือกสีเอง"><input type="color" value="${cur}" onchange="inkCustom('${pal}',this.value)">+</label></div>`}</div>`}
function inkBars(){$$(".inkbar").forEach(b=>{const o=INKB[b.id];if(o)b.outerHTML=inkBar(b.id,o.extra,o.withHl)})}
window.setInk=(t,c)=>{INK.tool=t;if(t=="pen"&&c){INK.color=c;LS.set("inkpen",c)}if(t=="hl"&&c){INK.hl=c;LS.set("inkhl",c)}inkBars()};
window.inkCustom=(t,c)=>{const k=t=="hl"?"inkhlr":"inkpenr",r=[c,...LS.get(k,[]).filter(x=>x!=c)].slice(0,6);LS.set(k,r);setInk(t,c)};
window.setPenSize=i=>{const t=INK.tool,k=t=="eraser"?"erasersize":t=="hl"?"hlsize":"pensize";INK._s[k]=i;LS.set(k,i);$$(".inkbar .sz").forEach(b=>b.classList.toggle("on",+b.dataset.sz==i))};
window.inkUndo=()=>{const t=window._inkTarget&&window._inkTarget();t&&t.undo()};
window.inkClear=()=>{const t=window._inkTarget&&window._inkTarget();t&&t.clear()};

// ---------- กระดาษทดใต้โจทย์ ----------
const SCR={store:{},pads:[],tall:null};
const padIsTall=()=>{if(SCR.tall==null)SCR.tall=LS.get("padtall",false);return SCR.tall};
function padHTML(key){return `<div class="padwrap" id="padwrap"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>กระดาษทด</b><button class="btn" onclick="padTall()">${padIsTall()?"ย่อ":"ขยาย"}</button></div>${inkBar("padbar")}<canvas class="spad ${padIsTall()?"tall":""}" data-key="${esc(key)}"></canvas><p class="k" style="margin:6px 0 0">เขียนได้ทั้งนิ้วและปากกา ถ้าใช้ Apple Pencil ระบบจะไม่รับการแตะของมือในกรอบ เลื่อนหน้าโดยลากนอกกรอบ</p></div>`}
function mountPads(){SCR.pads=[];$$("canvas.spad").forEach(cv=>{const key=cv.dataset.key;const p=Ink(cv,{on:()=>true,abs:true,palm:true,strokes:SCR.store[key]||[],change:s=>SCR.store[key]=s.slice()});SCR.pads.push(p);window._inkTarget=()=>p})}
window.padTall=()=>{SCR.tall=!padIsTall();LS.set("padtall",SCR.tall);$$("canvas.spad").forEach(c=>c.classList.toggle("tall",SCR.tall));$$("#padwrap .btn").forEach(b=>b.textContent=SCR.tall?"ย่อ":"ขยาย");SCR.pads.forEach(p=>p.size())};
window.openScratch=()=>{const w=$("#padwrap");if(w)w.scrollIntoView({behavior:"smooth",block:"start"})};
window.closeScratch=()=>{SCR.pads=[]};
let _pr;addEventListener("resize",()=>{clearTimeout(_pr);_pr=setTimeout(()=>SCR.pads.forEach(p=>p.size()),150)});
