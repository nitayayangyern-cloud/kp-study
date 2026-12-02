// ซิงค์ข้อมูลระหว่างมือถือ / iPad / คอม ด้วยรหัสซิงค์ (ไม่ต้องสมัครสมาชิก)
// ข้อมูลที่ซิงค์: ประวัติฝึก คะแนน แผน วันสอบ คำศัพท์ โน้ตบน PDF และสมุดโน้ต (ไม่รวมไฟล์ในชั้นหนังสือส่วนตัวและรูปที่ใส่ในแฟลชการ์ด เพราะไฟล์ใหญ่)
const SY={busy:false,dirty:false,last:0,msg:""};
const SKIPK=/^kp_(dev|synccode|syncAt|mt|mockRun|noti:|nbzoom|pensize|erasersize|hlsize|vper|vauto)/;
// รหัสพิมพ์มีหรือไม่มีขีด/ช่องว่างก็ได้ แปลงเป็นรูปเดียวกัน XXXX-XXXX-XXXX ก่อนใช้ (เดิมขีดต่างกันทำให้สองเครื่องไปคนละที่)
const syNorm=c=>{const x=String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"");return x.length==12?x.replace(/(.{4})(.{4})(.{4})/,"$1-$2-$3"):x};
const syCode=()=>{const r=localStorage.getItem("kp_synccode")||"",n=syNorm(r);if(n!==r&&n)localStorage.setItem("kp_synccode",n);return n};
async function syId(code){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("kp-study:"+syNorm(code)));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("").slice(0,40)}
const mtGet=()=>{try{return JSON.parse(localStorage.getItem("kp_mt")||"{}")}catch(e){return{}}};
function syMark(k){try{const m=mtGet();m[k]=Date.now();localStorage.setItem("kp_mt",JSON.stringify(m))}catch(e){}syDirty()}
// มีการเปลี่ยน: ส่งขึ้นภายในไม่กี่วินาที (เดิมรอสูงสุด 45 วินาที ทำให้ปิดแอปไปก่อนแล้วข้อมูลไม่ขึ้น)
function syDirty(){SY.dirty=true;if(!syCode())return;clearTimeout(SY.deb);SY.deb=setTimeout(()=>syncNow(),4000)}
function lsDump(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith("kp_")&&!SKIPK.test(k))o[k]=localStorage.getItem(k)}return{v:o,mt:mtGet()}}
const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
// รวมข้อมูลแต่ละชนิดแบบไม่ทับกัน
function mergeKey(k,a,b,ta,tb){const A=J(a),B=J(b);if(A==null)return b;if(B==null)return a;const name=k.slice(3);
 if(name=="log"){const m=new Map();[...A,...B].forEach(r=>m.set(r.id+"|"+r.t,r));return JSON.stringify([...m.values()].sort((x,y)=>x.t-y.t).slice(-5000))}
 if(name=="act"){const o={...A};for(const d in B){o[d]={...(o[d]||{})};for(const f in B[d])o[d][f]=Math.max(o[d][f]||0,B[d][f]||0);if(typeof actSum=="function")actSum(o[d])}return JSON.stringify(o)}
 if(["sets","prog","voc"].includes(name)){const o={...A};for(const x in B)if(!o[x]||((B[x].t||0)>(o[x].t||0)))o[x]=B[x];return JSON.stringify(o)}
 if(name=="pred"||name=="scoresMap"){return JSON.stringify({...B,...A})}
 if(name=="wrong")return JSON.stringify([...new Set([...A,...B])]);
 if(name=="wrongGen"){const m=new Map();[...B,...A].forEach(q=>m.set(q.id,q));return JSON.stringify([...m.values()].slice(-200))}
 if(name=="scores"||name=="mocks"){const m=new Map();(name=="scores"&&typeof fixScores=="function"?fixScores([...A,...B]):[...A,...B]).forEach(x=>m.set(JSON.stringify(x),x));const arr=[...m.values()];if(name=="mocks")arr.sort((x,y)=>(x.t||0)-(y.t||0));return JSON.stringify(arr)}
 if(name=="sess"){const o={...A};for(const d in B){const m=new Map();[...(o[d]||[]),...B[d]].forEach(x=>{const k=x[0];if(!m.has(k)||m.get(k)[1]<x[1])m.set(k,x)});o[d]=[...m.values()].sort((x,y)=>x[0]-y[0])}return JSON.stringify(o)}
 if(name=="hist"){const o={...A},sz=x=>JSON.stringify(x||{}).length;for(const d in B){o[d]={...(o[d]||{})};for(const dv in B[d])if(!o[d][dv]||sz(B[d][dv])>sz(o[d][dv]))o[d][dv]=B[d][dv]}return JSON.stringify(o)}
 if(name=="dnote"){const o={...A};for(const d in B)if(!o[d]||String(B[d]).length>String(o[d]).length)o[d]=B[d];return JSON.stringify(o)}
 if(name=="deln")return JSON.stringify([...new Set([...A,...B])]);
 if(name.startsWith("ink:"))return (tb||0)>(ta||0)?b:a;
 return (tb||0)>(ta||0)?b:a}
async function syncNow(manual,nav){const code=syCode();if(!code)return;if(SY.busy){SY.again=true;return}SY.busy=true;SY.dirty=false;const say=t=>{SY.msg=t;const e=document.getElementById("systat");if(e)e.textContent=t};say("กำลังซิงค์…");
 const post=async(id,body,keep)=>{const r=await fetch("/api/sync?id="+id,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),keepalive:!!keep});if(r.status==409){const e=new Error("conflict");e.conflict=1;throw e}if(!r.ok){let m="HTTP "+r.status;try{m+=" "+((await r.json()).error||"")}catch(e){}throw new Error("ส่งข้อมูลไม่สำเร็จ "+m)}return r};
 let tries=0;
 for(;;){try{const id=await syId(code);const r=await fetch("/api/sync?id="+id,{cache:"no-store"});if(r.status==503){say("ยังไม่ได้เปิดที่เก็บข้อมูลบนเซิร์ฟเวอร์ (ดูวิธีตั้งค่าด้านล่าง)");SY.busy=false;return}if(!r.ok)throw new Error("HTTP "+r.status);const R=await r.json();
  // localStorage
  const L=lsDump(),rem=R.ls||{v:{},mt:{}},keys=new Set([...Object.keys(L.v),...Object.keys(rem.v||{})]);let changed=false;const mt={...rem.mt,...L.mt};
  for(const k of keys){const a=L.v[k],b=(rem.v||{})[k];const m=mergeKey(k,a,b,(L.mt||{})[k],(rem.mt||{})[k]);if(m!=null&&m!==a){localStorage.setItem(k,m);changed=true}if((rem.mt||{})[k]>(mt[k]||0))mt[k]=rem.mt[k]}
  localStorage.setItem("kp_mt",JSON.stringify(mt));
  // สมุดโน้ต (IndexedDB)
  const del=new Set(J(localStorage.getItem("kp_deln"))||[]);const allN=await DB.all("notes"),loc=allN.filter(n=>!n.vimg&&!n.bank),lm=new Map(loc.map(n=>[n.id,n]));const push=[];
  // คลังข้อสอบส่วนตัว: ดึงเฉพาะที่เครื่องนี้ยังไม่มีหรือเก่ากว่า
  const BT=R.bankt||{},lb=allN.filter(n=>n.bank),lbm=new Map(lb.map(n=>[n.id,n]));const needB=Object.keys(BT).filter(k=>!del.has(k)&&(!lbm.has(k)||BT[k]>(lbm.get(k).t||0)));
  for(let i=0;i<needB.length;i+=4){const rq=await fetch("/api/sync?id="+id+"&bank="+needB.slice(i,i+4).join(","),{cache:"no-store"});if(!rq.ok)throw new Error("ดึงคลังข้อสอบรายปีไม่สำเร็จ HTTP "+rq.status);const rb=await rq.json();for(const b of rb.bank||[]){await DB.put("notes",b);changed=true;SY.bankNew=true}}
  lb.forEach(n=>{if(!(BT[n.id]>=(n.t||0)))push.push(n)});
  for(const n of R.notes||[]){if(del.has(n.id))continue;const l=lm.get(n.id);if(!l||(n.t||0)>(l.t||0)){await DB.put("notes",n);changed=true}}
  for(const n of loc){if(del.has(n.id)){await DB.del("notes",n.id,true);continue}const rr=(R.notes||[]).find(x=>x.id==n.id);if(!rr||(n.t||0)>(rr.t||0))push.push(n)}
  // ส่งขึ้น (โน้ตแบ่งเป็นก้อนไม่เกิน ~600KB)
  // ส่งพร้อมเลขรุ่นที่อ่านมา ถ้ามีเครื่องอื่นส่งแทรก เซิร์ฟเวอร์ตอบ 409 แล้ววนรวมข้อมูลใหม่อีกรอบ
  const lsBody=JSON.stringify({ls:lsDump(),base:R.lsv==null?null:R.lsv});await post(id,JSON.parse(lsBody),lsBody.length<60000);
  let chunk=[],size=0;const send=async()=>{if(chunk.length){await post(id,{notes:chunk});chunk=[];size=0}};
  const big=[];for(const n of push){const s=JSON.stringify(n).length;if(!n.bank&&s>=900000){big.push(n.title||"ไม่มีชื่อ");continue}if(size+s>600000)await send();chunk.push(n);size+=s}await send();
 SY.last=Date.now();localStorage.setItem("kp_syncAt",String(SY.last));say("ซิงค์ล่าสุด "+new Date().toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"}));if(big.length)say("ซิงค์แล้ว แต่มี "+big.length+" หน้าที่ข้อมูลใหญ่เกินซิงค์ได้ ("+big.slice(0,3).join(", ")+(big.length>3?" …":"")+") ลองแบ่งเป็นหลายหน้า");
  if(SY.bankNew&&window.reloadBank){SY.bankNew=false;await reloadBank()}
  if(changed){try{for(const k of ["scores","log","wrong","wrongGen","sets","prog","act","mocks"])st[k]=LS.get(k,st[k])}catch(e){}const safe=!/^#(set|mock\/run|notes\/|read|watch)/.test(location.hash);if(manual)route();else if(nav&&safe&&location.hash==nav){const y=scrollY;route();scrollTo(0,y)}else if(safe&&window.softRefresh)softRefresh()}break}
 catch(e){if(e.conflict&&++tries<5){await new Promise(r=>setTimeout(r,300+Math.random()*700));continue}SY.dirty=true;say("ซิงค์ไม่สำเร็จ: "+(e.message||e)+" (ข้อมูลในเครื่องยังอยู่ครบ จะลองใหม่เอง)");break}}
 SY.busy=false;if(SY.again){SY.again=false;setTimeout(()=>syncNow(),1500)}}
function syInit(){if(!SY.wrapped){SY.wrapped=1;try{const s=LS.set,d=LS.del;LS.set=(k,v)=>{s(k,v);if(!SKIPK.test("kp_"+k))syMark("kp_"+k)};LS.del=k=>{d(k);syMark("kp_"+k)}}catch(e){}
 try{const dd=DB.del.bind(DB);DB.del=(st_,id,quiet)=>{if(st_=="notes"&&!quiet){const a=J(localStorage.getItem("kp_deln"))||[];a.push(id);localStorage.setItem("kp_deln",JSON.stringify(a.slice(-2000)));syDirty()}return dd(st_,id)};const dp=DB.put.bind(DB);DB.put=(st_,v)=>{if(st_=="notes")syDirty();return dp(st_,v)}}catch(e){}}
 SY.last=+localStorage.getItem("kp_syncAt")||0;if(syCode()&&!SY.timers){SY.timers=1;setTimeout(()=>syncNow(),1500);setInterval(()=>{if(SY.dirty)syncNow()},45000);setInterval(()=>{if(document.visibilityState=="visible"&&!SY.dirty&&Date.now()-SY.last>85000)syncNow()},90000);document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="hidden"&&SY.dirty)syncNow();if(document.visibilityState=="visible")syncNow()});
 // เปลี่ยนหน้า: ดึงข้อมูลจากเครื่องอื่นทันที (เว้นถ้าเพิ่งซิงค์ไปไม่ถึง 8 วินาที) ได้ข้อมูลใหม่แล้ววาดหน้าเดิมใหม่ทันที
 addEventListener("hashchange",()=>{if(syCode()&&!SY.busy&&Date.now()-SY.last>8000)syncNow(false,location.hash)})}}
addEventListener("load",syInit);
const genCode=()=>{const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",r=crypto.getRandomValues(new Uint8Array(12));return [...r].map(x=>A[x%A.length]).join("").replace(/(.{4})(.{4})(.{4})/,"$1-$2-$3")};
window.syNew=()=>{if(syCode()&&!confirm("มีรหัสซิงค์อยู่แล้ว ต้องการสร้างรหัสใหม่?"))return;localStorage.setItem("kp_synccode",genCode());localStorage.removeItem("kp_syncAt");syInit();syncNow(true).then(()=>route())};
window.syJoin=()=>{const c=prompt("ใส่รหัสซิงค์จากอีกเครื่อง (เช่น ABCD-EFGH-JKLM)");if(!c)return;localStorage.setItem("kp_synccode",syNorm(c));localStorage.removeItem("kp_syncAt");syInit();syncNow(true).then(()=>route())};
window.syOff=()=>{if(!confirm("หยุดซิงค์เครื่องนี้? (ข้อมูลในเครื่องยังอยู่)"))return;localStorage.removeItem("kp_synccode");route()};
window.syCopy=()=>{try{navigator.clipboard.writeText(syCode());alert("คัดลอกรหัสแล้ว")}catch(e){}};
function syncCard(){const c=syCode();return `<div class="card sync"><div class="row" style="justify-content:space-between"><h2 style="margin:0">ซิงค์ข้อมูลระหว่างเครื่อง</h2>${c?`<button class="btn p" onclick="syncNow(true)">ซิงค์ตอนนี้</button>`:""}</div>
 ${c?`<div class="sycode"><span class="k">รหัสซิงค์ของเครื่องนี้</span><b>${esc(c)}</b><div class="row"><button class="btn" onclick="syCopy()">คัดลอกรหัส</button><button class="btn" onclick="syOff()">หยุดซิงค์</button></div></div><p class="k" id="systat">${esc(SY.msg||(SY.last?"ซิงค์ล่าสุด "+new Date(SY.last).toLocaleString("th-TH"):"ยังไม่เคยซิงค์"))}</p>
  <p class="k" style="margin:0">ที่เครื่องอื่น (มือถือ / iPad) เปิดหน้านี้แล้วกด "ใช้รหัสจากอีกเครื่อง" ใส่รหัสด้านบน ทุกเครื่องที่ใช้รหัสเดียวกันจะเห็นประวัติฝึก แผน คำศัพท์ และสมุดโน้ตเดียวกัน ซิงค์เองภายในไม่กี่วินาทีหลังทำโจทย์ เมื่อเปิดแอป และทุก 90 วินาที · เก็บรหัสเป็นความลับ ใครมีรหัสจะเห็นข้อมูลนี้</p>`
 :`<p class="k">ตอนนี้ข้อมูลอยู่แยกในแต่ละเครื่อง สร้างรหัสซิงค์ที่เครื่องที่มีข้อมูลมากที่สุดก่อน แล้วนำรหัสไปใส่ในเครื่องอื่น ไม่ต้องสมัครสมาชิก</p><div class="row"><button class="btn p" onclick="syNew()">สร้างรหัสซิงค์</button><button class="btn" onclick="syJoin()">ใช้รหัสจากอีกเครื่อง</button></div><p class="k" id="systat">${esc(SY.msg)}</p>`}
 <p class="k" style="margin:8px 0 0">ไม่ซิงค์: ไฟล์ในชั้นหนังสือส่วนตัวและรูปในแฟลชการ์ด (ไฟล์ใหญ่) ให้เพิ่มแยกในแต่ละเครื่อง</p></div>`}
// ---------- ตรวจเวอร์ชันใหม่ (สำหรับแอปบนหน้าจอโฮมที่เปิดค้างไว้) ----------
const appV=()=>((document.querySelector('script[src*="app.js?v="]')||{src:""}).src.split("v=")[1]||"");
async function checkUpdate(){try{const APPV=appV();if(!navigator.onLine||!APPV)return;const h=await (await fetch("index.html?u="+Date.now(),{cache:"no-store"})).text();const v=(h.match(/app\.js\?v=(\d+)/)||[])[1];
 if(v&&v!==APPV&&!document.getElementById("updbar")){const b=document.createElement("button");b.id="updbar";b.className="updbar";b.textContent="มีเวอร์ชันใหม่ของเว็บ แตะเพื่ออัปเดต";b.onclick=()=>{SY.dirty&&syncNow();setTimeout(()=>location.reload(),SY.dirty?1500:0)};document.body.appendChild(b)}}catch(e){}}
addEventListener("load",()=>{setTimeout(checkUpdate,4000);setInterval(checkUpdate,10*60*1000);document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="visible")checkUpdate()})});
