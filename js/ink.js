// ระบบหมึก: ใช้กับกระดาษทด และขีดเขียน/ไฮไลต์บนตัวบท
// เส้นเก็บเป็นพิกัด 0..1 ของกรอบ จึงวาดซ้ำได้ถูกที่เมื่อซูมหรือหมุนจอ
const INK={penSeen:false,tool:"pen",color:"#2b2a3a",hl:"#ffd84a"};
function Ink(cv,opt){
 const ctx=cv.getContext("2d");let strokes=opt.strokes||[],cur=null,dpr=1;
 const W=()=>cv.clientWidth,H=()=>cv.clientHeight,REF=600;
 function size(){dpr=Math.min(window.devicePixelRatio||1,2);cv.width=Math.max(1,Math.round(W()*dpr));cv.height=Math.max(1,Math.round(H()*dpr));draw()}
 function path(s){const w=W(),h=H(),p=s.p;ctx.beginPath();ctx.moveTo(p[0]*w,p[1]*h);if(p.length==2){ctx.lineTo(p[0]*w+.1,p[1]*h)}for(let i=2;i<p.length-2;i+=2){const mx=(p[i]+p[i+2])/2*w,my=(p[i+1]+p[i+3])/2*h;ctx.quadraticCurveTo(p[i]*w,p[i+1]*h,mx,my)}if(p.length>2)ctx.lineTo(p[p.length-2]*w,p[p.length-1]*h)}
 function one(s){ctx.save();ctx.lineCap=ctx.lineJoin="round";ctx.strokeStyle=s.c;ctx.lineWidth=s.w*W()/REF;if(s.t=="h"){ctx.globalAlpha=.38;ctx.lineCap="butt"}path(s);ctx.stroke();ctx.restore()}
 function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W(),H());strokes.forEach(one);if(cur&&cur.t!="e")one(cur)}
 const pt=e=>{const r=cv.getBoundingClientRect();return[+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/r.height).toFixed(4)]};
 function erase(x,y){const w=W(),h=H(),R=14;const keep=strokes.filter(s=>{for(let i=0;i<s.p.length;i+=2){if(Math.hypot((s.p[i]-x)*w,(s.p[i+1]-y)*h)<R+s.w*w/REF/2)return false}return true});if(keep.length!=strokes.length){strokes=keep;draw();opt.change&&opt.change(strokes)}}
 cv.addEventListener("pointerdown",e=>{if(!opt.on())return;if(e.pointerType=="pen")INK.penSeen=true;if(e.pointerType=="touch"&&INK.penSeen&&opt.palm)return;
  e.preventDefault();cv.setPointerCapture(e.pointerId);const[x,y]=pt(e);const t=INK.tool;
  if(t=="eraser"){cur={t:"e"};erase(x,y);return}
  cur={t:t=="hl"?"h":"p",c:t=="hl"?INK.hl:INK.color,w:t=="hl"?16:(e.pointerType=="pen"?2.2:2.8),p:[x,y]};draw()});
 cv.addEventListener("pointermove",e=>{if(!cur)return;e.preventDefault();const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of evs){const[x,y]=pt(ev);if(cur.t=="e")erase(x,y);else cur.p.push(x,y)}if(cur.t!="e")draw()});
 const end=()=>{if(!cur)return;if(cur.t!="e"&&cur.p.length){strokes.push(cur);opt.change&&opt.change(strokes)}cur=null;draw()};
 cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",()=>{cur=null;draw()});
 size();
 return{size,draw,get strokes(){return strokes},set(s){strokes=s||[];draw()},undo(){strokes.pop();draw();opt.change&&opt.change(strokes)},clear(){strokes=[];draw();opt.change&&opt.change(strokes)}}}

// แถบเครื่องมือหมึก (ใช้ร่วมกัน)
const PENS=["#2b2a3a","#e0607e","#3b6fd9","#2f9e7a"],HLS=["#ffd84a","#7be0a8","#ff9ec4"];
function inkBar(id,extra=""){return `<div class="inkbar" id="${id}">
<div class="ib-g">${PENS.map(c=>`<button class="sw ${INK.tool=="pen"&&INK.color==c?"on":""}" style="--c:${c}" onclick="setInk('pen','${c}')" aria-label="ปากกา"></button>`).join("")}</div>
<div class="ib-g">${HLS.map(c=>`<button class="sw hl ${INK.tool=="hl"&&INK.hl==c?"on":""}" style="--c:${c}" onclick="setInk('hl','${c}')" aria-label="ไฮไลต์"></button>`).join("")}</div>
<div class="ib-g"><button class="ib ${INK.tool=="eraser"?"on":""}" onclick="setInk('eraser')">ยางลบ</button><button class="ib" onclick="inkUndo()">ย้อน</button><button class="ib" onclick="inkClear()">ล้าง</button>${extra}</div></div>`}
window.setInk=(t,c)=>{INK.tool=t;if(t=="pen"&&c)INK.color=c;if(t=="hl"&&c)INK.hl=c;document.querySelectorAll(".inkbar .sw,.inkbar .ib").forEach(b=>b.classList.remove("on"));document.querySelectorAll(".inkbar").forEach(bar=>{const sel=t=="eraser"?bar.querySelector(".ib"):[...bar.querySelectorAll(t=="hl"?".sw.hl":".sw:not(.hl)")].find(b=>b.style.getPropertyValue("--c")==(t=="hl"?INK.hl:INK.color));sel&&sel.classList.add("on")})};

// ---------- กระดาษทดเต็มจอ ----------
const SCR={ink:null,store:{},key:null,paper:false};
window.openScratch=key=>{SCR.key=key;let o=document.getElementById("scr");if(!o){o=document.createElement("div");o.id="scr";document.body.appendChild(o)}
 o.className="scr"+(SCR.paper?" paper":"");o.innerHTML=`<canvas></canvas><div class="scr-top">${inkBar("scrbar",`<button class="ib" onclick="SCR.paper=!SCR.paper;document.getElementById('scr').classList.toggle('paper',SCR.paper)">พื้นขาว</button><button class="ib p" onclick="closeScratch()">ปิด</button>`)}</div>`;
 if(INK.tool=="hl")INK.tool="pen";document.body.classList.add("noscroll");
 SCR.ink=Ink(o.querySelector("canvas"),{on:()=>true,strokes:SCR.store[key]||[],change:s=>SCR.store[key]=s.slice()});
 window._inkTarget=()=>SCR.ink};
window.closeScratch=()=>{const o=document.getElementById("scr");if(o)o.remove();document.body.classList.remove("noscroll");SCR.ink=null;window._inkTarget=null};
window.inkUndo=()=>{const t=window._inkTarget&&window._inkTarget();t&&t.undo()};
window.inkClear=()=>{const t=window._inkTarget&&window._inkTarget();t&&t.clear()};
addEventListener("resize",()=>{SCR.ink&&SCR.ink.size()});
