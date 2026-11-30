// ระบบหมึก: กระดาษทดใต้โจทย์ + ขีดเขียน/ไฮไลต์บนตัวบท
// ปากกาวาดต่อเฉพาะช่วงใหม่ (ไม่วาดซ้ำทั้งหน้า) จึงไม่หน่วงแม้เขียนยาว
const INK={penSeen:false,tool:"pen",color:"#2b2a3a",hl:"#ffd84a",_s:null,size(){if(this._s==null)this._s=LS.get("pensize",1);return this._s}};
function Ink(cv,opt){
 const ctx=cv.getContext("2d");let strokes=opt.strokes||[],cur=null,dpr=1,raf=0,lw=0,lh=0;
 const W=()=>cv.clientWidth,H=()=>cv.clientHeight,REF=600,ny=()=>opt.abs?W():H();
 function size(){const w=W(),h=H();if(!w||!h)return;if(w==lw&&h==lh&&cv.width)return;lw=w;lh=h;dpr=Math.min(window.devicePixelRatio||1,2);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);draw()}
 function style(s){ctx.lineCap=ctx.lineJoin="round";ctx.strokeStyle=s.c;ctx.lineWidth=s.w*W()/REF;ctx.globalAlpha=s.t=="h"?.38:1}
 function one(s){const w=W(),h=ny(),p=s.p;ctx.save();style(s);ctx.beginPath();ctx.moveTo(p[0]*w,p[1]*h);if(p.length==2)ctx.lineTo(p[0]*w+.1,p[1]*h);
  for(let i=2;i<p.length-2;i+=2){ctx.quadraticCurveTo(p[i]*w,p[i+1]*h,(p[i]+p[i+2])/2*w,(p[i+1]+p[i+3])/2*h)}if(p.length>2)ctx.lineTo(p[p.length-2]*w,p[p.length-1]*h);ctx.stroke();ctx.restore()}
 function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W(),H());strokes.forEach(one);if(cur&&cur.t!="e")one(cur)}
 const sched=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
 function seg(s,from){const w=W(),h=ny(),p=s.p;ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);style(s);ctx.beginPath();ctx.moveTo(p[from-2]*w,p[from-1]*h);for(let i=from;i<p.length;i+=2)ctx.lineTo(p[i]*w,p[i+1]*h);ctx.stroke();ctx.restore()}
 const pt=e=>{const r=cv.getBoundingClientRect();return[+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/(opt.abs?r.width:r.height)).toFixed(4)]};
 function erase(x,y){const w=W(),h=ny(),R=14;const keep=strokes.filter(s=>{for(let i=0;i<s.p.length;i+=2){if(Math.hypot((s.p[i]-x)*w,(s.p[i+1]-y)*h)<R+s.w*w/REF/2)return false}return true});if(keep.length!=strokes.length){strokes=keep;sched();opt.change&&opt.change(strokes)}}
 let pid=null;const sizeMul=()=>[.55,1,1.8][INK.size()]||1;
 const palm=e=>e.pointerType=="touch"&&((INK.penSeen&&opt.palm)||Math.max(e.width||0,e.height||0)>44);
 // กันเมนูคัดลอก/เลือกข้อความของ iPad เวลากดค้างบนกรอบ
 cv.addEventListener("touchstart",e=>{if(opt.on()&&!(INK.penSeen&&opt.palm))e.preventDefault()},{passive:false});
 ["selectstart","contextmenu","dragstart"].forEach(n=>cv.addEventListener(n,e=>e.preventDefault()));
 cv.addEventListener("pointerdown",e=>{if(!opt.on())return;if(e.pointerType=="pen")INK.penSeen=true;
  // ปากกาลงขณะที่มือ/ฝ่ามือกำลังลากอยู่ -> ทิ้งเส้นจากมือ
  if(cur&&e.pointerType=="pen"&&cur.pt=="touch"){cur=null;pid=null;draw()}
  if(cur||palm(e)){e.preventDefault();return}
  e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}pid=e.pointerId;size();const[x,y]=pt(e);const t=INK.tool;window._inkTarget=()=>api;
  if(t=="eraser"){cur={t:"e",pt:e.pointerType};erase(x,y);return}
  cur={t:t=="hl"?"h":"p",pt:e.pointerType,c:t=="hl"?INK.hl:INK.color,w:+((t=="hl"?16:(e.pointerType=="pen"?2.2:2.8))*sizeMul()).toFixed(2),p:[x,y]};seg({...cur,p:[x,y,x+.0001,y]},2)});
 cv.addEventListener("pointermove",e=>{if(!cur||e.pointerId!==pid)return;e.preventDefault();const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];const from=cur.p.length;
  for(const ev of evs){const[x,y]=pt(ev);if(cur.t=="e")erase(x,y);else{const n=cur.p.length;if(Math.abs(cur.p[n-2]-x)+Math.abs(cur.p[n-1]-y)>.0015)cur.p.push(x,y)}}
  if(cur.t=="p"&&cur.p.length>from)seg(cur,from);else if(cur.t=="h"&&cur.p.length>from)sched()},{passive:false});
 const end=e=>{if(!cur||(e&&e.pointerId!==pid))return;const c=cur;cur=null;pid=null;if(c.t!="e"&&c.p.length){const{pt:_,...k}=c;strokes.push(k);opt.change&&opt.change(strokes);sched()}};
 cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);cv.addEventListener("lostpointercapture",end);
 size();
 const api={size,draw,get strokes(){return strokes},set(s){strokes=s||[];draw()},undo(){strokes.pop();draw();opt.change&&opt.change(strokes)},clear(){strokes=[];draw();opt.change&&opt.change(strokes)}};return api}

const PENS=["#2b2a3a","#e0607e","#3b6fd9","#2f9e7a"],HLS=["#ffd84a","#7be0a8","#ff9ec4"];
function inkBar(id,extra="",withHl=true){return `<div class="inkbar" id="${id}">
<div class="ib-g">${PENS.map(c=>`<button class="sw ${INK.tool=="pen"&&INK.color==c?"on":""}" style="--c:${c}" onclick="setInk('pen','${c}')" aria-label="ปากกา"></button>`).join("")}</div>
${withHl?`<div class="ib-g">${HLS.map(c=>`<button class="sw hl ${INK.tool=="hl"&&INK.hl==c?"on":""}" style="--c:${c}" onclick="setInk('hl','${c}')" aria-label="ไฮไลต์"></button>`).join("")}</div>`:""}
<div class="ib-g">${[0,1,2].map(i=>`<button class="ib sz ${INK.size()==i?"on":""}" data-sz="${i}" onclick="setPenSize(${i})" aria-label="ขนาดหัวปากกา"><i style="width:${[4,7,11][i]}px;height:${[4,7,11][i]}px"></i></button>`).join("")}</div>
<div class="ib-g"><button class="ib er ${INK.tool=="eraser"?"on":""}" onclick="setInk('eraser')">ยางลบ</button><button class="ib" onclick="inkUndo()">ย้อน</button><button class="ib" onclick="inkClear()">ล้าง</button>${extra}</div></div>`}
window.setInk=(t,c)=>{INK.tool=t;if(t=="pen"&&c)INK.color=c;if(t=="hl"&&c)INK.hl=c;$$(".inkbar .sw,.inkbar .ib:not(.sz)").forEach(b=>b.classList.remove("on"));$$(".inkbar").forEach(bar=>{const sel=t=="eraser"?bar.querySelector(".ib.er"):[...bar.querySelectorAll(t=="hl"?".sw.hl":".sw:not(.hl)")].find(b=>b.style.getPropertyValue("--c")==(t=="hl"?INK.hl:INK.color));sel&&sel.classList.add("on")})};
window.setPenSize=i=>{INK._s=i;LS.set("pensize",i);$$(".inkbar .sz").forEach(b=>b.classList.toggle("on",+b.dataset.sz==i));if(INK.tool=="eraser")setInk("pen")};
window.inkUndo=()=>{const t=window._inkTarget&&window._inkTarget();t&&t.undo()};
window.inkClear=()=>{const t=window._inkTarget&&window._inkTarget();t&&t.clear()};

// ---------- กระดาษทดใต้โจทย์ ----------
const SCR={store:{},pads:[],tall:null};
const padIsTall=()=>{if(SCR.tall==null)SCR.tall=LS.get("padtall",false);return SCR.tall};
function padHTML(key){return `<div class="padwrap" id="padwrap"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>กระดาษทด</b><button class="btn" onclick="padTall()">${padIsTall()?"ย่อ":"ขยาย"}</button></div>${inkBar("padbar","",false)}<canvas class="spad ${padIsTall()?"tall":""}" data-key="${esc(key)}"></canvas><p class="k" style="margin:6px 0 0">เขียนได้ทั้งนิ้วและปากกา ถ้าใช้ Apple Pencil ระบบจะไม่รับการแตะของมือในกรอบ เลื่อนหน้าโดยลากนอกกรอบ</p></div>`}
function mountPads(){SCR.pads=[];$$("canvas.spad").forEach(cv=>{const key=cv.dataset.key;if(INK.tool=="hl")INK.tool="pen";const p=Ink(cv,{on:()=>true,abs:true,palm:true,strokes:SCR.store[key]||[],change:s=>SCR.store[key]=s.slice()});SCR.pads.push(p);window._inkTarget=()=>p})}
window.padTall=()=>{SCR.tall=!padIsTall();LS.set("padtall",SCR.tall);$$("canvas.spad").forEach(c=>c.classList.toggle("tall",SCR.tall));$$("#padwrap .btn").forEach(b=>b.textContent=SCR.tall?"ย่อ":"ขยาย");SCR.pads.forEach(p=>p.size())};
window.openScratch=()=>{const w=$("#padwrap");if(w)w.scrollIntoView({behavior:"smooth",block:"start"})};
window.closeScratch=()=>{SCR.pads=[]};
let _pr;addEventListener("resize",()=>{clearTimeout(_pr);_pr=setTimeout(()=>SCR.pads.forEach(p=>p.size()),150)});
