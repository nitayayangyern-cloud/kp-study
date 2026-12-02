// ชั้นหนังสือส่วนตัว + สมุดโน้ต + ดูวิดีโอพร้อมจดโน้ต
// ไฟล์ทั้งหมดเก็บใน IndexedDB ของเครื่องนี้เท่านั้น ไม่ถูกอัปโหลดขึ้นเว็บ
const DB={_p:null,open(){return this._p||(this._p=new Promise((ok,no)=>{const r=indexedDB.open("kpdb",1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore("files",{keyPath:"id"});d.createObjectStore("notes",{keyPath:"id"})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}))},
 async tx(st,mode,fn){const d=await this.open();return new Promise((ok,no)=>{const t=d.transaction(st,mode),s=t.objectStore(st);let out;const r=fn(s);if(r)r.onsuccess=()=>out=r.result;t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error)})},
 all(st){return this.tx(st,"readonly",s=>s.getAll())},get(st,id){return this.tx(st,"readonly",s=>s.get(id))},put(st,v){return this.tx(st,"readwrite",s=>s.put(v))},del(st,id){return this.tx(st,"readwrite",s=>s.delete(id))}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const fmtMB=b=>b>1e6?(b/1e6).toFixed(1)+" MB":Math.max(1,Math.round(b/1e3))+" KB";

// ---------- ชั้นหนังสือส่วนตัว ----------
const MYL={meta:null};
async function myMeta(){if(!MYL.meta){const a=await DB.all("files");MYL.meta=a.map(({blob,...m})=>m)}return MYL.meta}
function yearOf(n){const m=n.match(/(25[5-7]\d)/);if(m)return m[1];const k=n.match(/(?:ปี|_)\s*(\d\d)(?:_|\b|\.)/);return k&&+k[1]>=50&&+k[1]<=79?"25"+k[1]:""}
function kindOf(path){return /เฉลย|คำตอบ|answer|solution/i.test(path)?"เฉลย":/ข้อสอบ|exam/i.test(path)?"ข้อสอบ":""}
function loadJSZip(){if(window.JSZip)return Promise.resolve(JSZip);return new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";s.onload=()=>ok(JSZip);s.onerror=()=>no(new Error("โหลดตัวแตกไฟล์ zip ไม่ได้"));document.head.appendChild(s)})}
async function sha(buf){try{const h=await crypto.subtle.digest("SHA-256",buf);return [...new Uint8Array(h)].slice(0,12).map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){return buf.byteLength+"-"+Date.now()}}
const OKTYPE=n=>/\.(pdf|png|jpe?g|webp|gif)$/i.test(n);
const mimeOf=n=>/\.pdf$/i.test(n)?"application/pdf":/\.png$/i.test(n)?"image/png":/\.webp$/i.test(n)?"image/webp":/\.gif$/i.test(n)?"image/gif":"image/jpeg";
window.myUpload=async inp=>{const files=[...inp.files];inp.value="";if(!files.length)return;const st=$("#mystat");const say=t=>st&&(st.textContent=t);
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 const have=new Set((await myMeta()).map(m=>m.hash));let add=0,dup=0,skip=0;
 const save=async(name,path,buf)=>{const hash=await sha(buf);if(have.has(hash)){dup++;return}have.add(hash);
  const folder=path.includes("/")?path.split("/").slice(-2,-1)[0]:"ไฟล์ที่เพิ่มเอง";const rec={id:uid(),name:name.replace(/\.[^.]+$/,"").replace(/_/g," "),file:name,type:mimeOf(name),size:buf.byteLength,hash,folder,year:yearOf(name)||yearOf(path),kind:kindOf(path)||kindOf(name),added:Date.now(),blob:new Blob([buf],{type:mimeOf(name)})};
  await DB.put("files",rec);add++;say(`กำลังเพิ่ม… ${add} ไฟล์`)};
 for(const f of files){
  if(/\.zip$/i.test(f.name)){say("กำลังแตกไฟล์ "+f.name);const Z=await loadJSZip();const td=new TextDecoder("utf-8");
   const z=await Z.loadAsync(await f.arrayBuffer(),{decodeFileName:b=>td.decode(b)});
   for(const e of Object.values(z.files)){if(e.dir)continue;const base=e.name.split("/").pop();if(!OKTYPE(base)||base.startsWith(".")){skip++;continue}await save(base,f.name.replace(/\.zip$/i,"")+"/"+e.name,await e.async("arraybuffer"))}}
  else if(OKTYPE(f.name))await save(f.name,f.name,await f.arrayBuffer());else skip++}
 MYL.meta=null;say(`เพิ่ม ${add} ไฟล์${dup?` · ข้ามไฟล์ซ้ำ ${dup}`:""}${skip?` · ข้ามไฟล์ที่ไม่รองรับ ${skip}`:""}`);setTimeout(()=>{if(location.hash.startsWith("#mylib"))R.mylib(st&&st.textContent)},300)};
window.myDel=async id=>{if(!confirm("ลบไฟล์นี้ออกจากเครื่อง? (โน้ตที่ขีดไว้จะหายด้วย)"))return;await DB.del("files",id);MYL.meta=null;try{Object.keys(localStorage).filter(k=>k.startsWith("kp_ink:my:"+id+":")).forEach(k=>localStorage.removeItem(k))}catch(e){}R.mylib()};
window.myDelAll=async()=>{if(!confirm("ลบไฟล์ทั้งหมดในชั้นหนังสือส่วนตัว?"))return;for(const m of await myMeta())await DB.del("files",m.id);MYL.meta=null;R.mylib()};
// แยกประเภทไฟล์จากเนื้อหาหน้าแรก (อ่านด้วย pdf.js ในเครื่อง)
const KINDS=["ข้อสอบ","เฉลย","ข้อสอบ+เฉลย","ชีท/สรุป","เอกสาร"];
async function pdfHead(blob){const lib=await getPdfjs();const doc=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),cMapUrl:PJ+"cmaps/",cMapPacked:true}).promise;let t="";const pgs=[...new Set([1,2,3,doc.numPages-1,doc.numPages])].filter(i=>i>=1&&i<=doc.numPages);for(const i of pgs){const c=await(await doc.getPage(i)).getTextContent();t+=c.items.map(x=>x.str).join(" ")+"\n"}const n=doc.numPages;doc.destroy();return{t,n}}
function guessKind(t,name){const head=t.slice(0,600),ans=(t.match(/ตอบ\s*(ข้อ)?\s*[กขคง1-4]\s*[.)]?/g)||[]).length,ch=(t.match(/(^|\s)[กขคง]\s*[.)]\s/g)||[]).length+(t.match(/(^|\s)[1-4]\s*[.)]\s/g)||[]).length;
 if(/เฉลย|คำตอบ|answer key/i.test(head)&&ans>=2&&ch<ans*3)return"เฉลย";if(/เฉลย/.test(head)&&!/ข้อสอบ/.test(head))return"เฉลย";if(ans>=2&&ch>=8)return"ข้อสอบ+เฉลย";if(/เฉลย|คำตอบ/.test(name))return"เฉลย";if(/สรุป|summary|ชีท/i.test(head+name))return"ชีท/สรุป";if(ch>=8)return"ข้อสอบ";return"เอกสาร"}
async function classifyAll(force){const ms=await myMeta();const todo=ms.filter(m=>m.type=="application/pdf"&&(force||!m.cls));if(!todo.length)return 0;const st_=$("#mystat");let i=0;
 for(const m of todo){i++;if(st_)st_.textContent=`กำลังอ่านหน้าแรกเพื่อแยกประเภท ${i}/${todo.length}`;try{const r=await DB.get("files",m.id),{t,n}=await pdfHead(r.blob);if(!r.kindLock)r.kind=guessKind(t,r.file+" "+r.folder);const y=(t.slice(0,800).match(/ปี\s*(25[5-7]\d)/)||[])[1]||yearOf(r.file)||(t.slice(0,800).replace(/©\s*25\d\d/g,"").match(/(25[5-7]\d)/)||[])[1];if(y&&!r.yearLock)r.year=y;r.pages=n;r.cls=1;await DB.put("files",r)}catch(e){}}
 MYL.meta=null;if(st_)st_.textContent=`แยกประเภทแล้ว ${todo.length} ไฟล์ ถ้าผิดกด "จัดการ" ที่ไฟล์นั้น`;return todo.length}
window.myReclass=async()=>{await classifyAll(true);XR.mylib()};
window.myEdit=async(id,f,v)=>{const r=await DB.get("files",id);if(!r)return;r[f]=v;if(f=="kind")r.kindLock=1;if(f=="year")r.yearLock=1;await DB.put("files",r);MYL.meta=null;XR.mylib()};
const yrSub=n=>n.replace(/.*?25\d\d\s*/,"").replace(/ข้อสอบ|เฉลย|คำตอบ|กพ|ปี/g,"").trim().replace(/รอบ\s*(\d{2,4})$/,(m,d)=>"รอบ "+(d.length==2?d[0]+"–"+d[1]:d.length==3?d[0]+"–"+d.slice(1):d.slice(0,2)+"–"+d.slice(2)));
function pairOf(m,ms){if(!m.year)return null;const want=m.kind=="ข้อสอบ"?"เฉลย":m.kind=="เฉลย"?"ข้อสอบ":null;if(!want)return null;return ms.find(x=>x.id!=m.id&&x.year==m.year&&x.kind==want&&yrSub(x.name)==yrSub(m.name))||null}
XR.mylib=async(msg)=>{const ms=await myMeta();let est="";try{const e=await navigator.storage.estimate();est=`ใช้พื้นที่ ${fmtMB(e.usage||0)}`}catch(e){}
 const EXAMK=["ข้อสอบ","เฉลย","ข้อสอบ+เฉลย"],yrs={},rest={};ms.forEach(m=>{if(m.year&&EXAMK.includes(m.kind))(yrs[m.year]=yrs[m.year]||[]).push(m);else (rest[m.kind||"เอกสาร"]=rest[m.kind||"เอกสาร"]||[]).push(m)});
 const kcls=k=>k=="ข้อสอบ"?"p":k=="เฉลย"?"ans":k=="ข้อสอบ+เฉลย"?"both":"";
 const btn=m=>`<a class="btn kb ${kcls(m.kind)}" href="#read/my:${m.id}">${esc(m.kind)}</a>`;
 const row=m=>`<div class="myf"><span class="ic ${kcls(m.kind)}">${m.type=="application/pdf"?"PDF":"IMG"}</span><a href="#read/my:${m.id}"><b>${esc(m.name)}</b><span class="k">${esc(m.kind||"")}${m.year?" · "+m.year:""}${m.pages?" · "+m.pages+" หน้า":""} · ${fmtMB(m.size)}${notesOf("my:"+m.id)?` · มีโน้ต ${notesOf("my:"+m.id)} หน้า`:""}</span></a>
  <details class="mye"><summary class="btn">จัดการ</summary><div><label class="k">ประเภท <select onchange="myEdit('${m.id}','kind',this.value)">${KINDS.map(k=>`<option ${k==m.kind?"selected":""}>${k}</option>`).join("")}</select></label><label class="k">ปี พ.ศ. <input inputmode="numeric" value="${esc(m.year||"")}" size="5" onchange="myEdit('${m.id}','year',this.value.trim())"></label><button class="btn" onclick="myDel('${m.id}')">ลบไฟล์</button></div></details></div>`;
 $("#app").innerHTML=`<div class="hero"><div style="position:relative;z-index:1"><h2>ชั้นหนังสือส่วนตัว</h2><p>เพิ่มไฟล์ PDF รูปภาพ หรือ zip เปิดอ่าน ขีดเขียน ไฮไลต์ได้ ไฟล์เก็บในเครื่องนี้เท่านั้น ไม่ถูกส่งขึ้นเว็บ</p></div></div>
 <div class="card"><div class="row"><label class="btn p">เลือกไฟล์ (PDF / รูป / zip)<input type="file" multiple accept=".pdf,.zip,image/*,application/pdf,application/zip" onchange="myUpload(this)" hidden></label>${ms.length?`<button class="btn" onclick="myReclass()">แยกประเภทใหม่ทั้งหมด</button>`:""}<span id="mystat" class="k">${esc(msg||"")}</span></div>
 <p class="k" style="margin:10px 0 0">ระบบอ่านหน้าแรกของแต่ละไฟล์เพื่อแยกเป็น <b>ข้อสอบ</b> / <b>เฉลย</b> / <b>ข้อสอบ+เฉลย</b> (มีคำตอบในตัว) และหาปี พ.ศ. ให้เอง ถ้าผิดกด "จัดการ" เพื่อเปลี่ยน · ไฟล์ซ้ำถูกข้ามอัตโนมัติ · ${est}</p></div>
 ${Object.keys(yrs).length?`<div class="card"><h2>ข้อสอบรายปี</h2><div class="row k" style="gap:10px;margin-bottom:10px"><span><i class="lg" style="background:var(--pri)"></i>ข้อสอบ</span><span><i class="lg" style="background:var(--ok)"></i>เฉลย</span><span><i class="lg" style="background:var(--amb)"></i>ข้อสอบ+เฉลยในตัว</span></div><div class="yrs">${Object.keys(yrs).sort().reverse().map(y=>{const L=yrs[y],groups={};L.forEach(m=>{const k=yrSub(m.name)||"-";(groups[k]=groups[k]||[]).push(m)});
   return `<div class="yr"><b>${y}</b><div class="yrb">${Object.entries(groups).map(([g,list])=>`<div class="yrp">${g!="-"?`<span class="k">${esc(g)}</span>`:""}${list.sort((a,b)=>EXAMK.indexOf(a.kind)-EXAMK.indexOf(b.kind)).map(btn).join("")}</div>`).join("")}</div></div>`}).join("")}</div></div>`:""}
 ${Object.entries(rest).map(([f,list])=>`<div class="card"><h2>${esc(f)}</h2>${list.sort((a,b)=>a.name.localeCompare(b.name,"th")).map(row).join("")}</div>`).join("")}
 ${ms.length?`<div class="card"><details><summary class="k">ไฟล์ทั้งหมด ${ms.length} ไฟล์ (เปลี่ยนประเภท / ปี / ลบ)</summary>${ms.slice().sort((a,b)=>(b.year||"").localeCompare(a.year||"")||a.name.localeCompare(b.name,"th")).map(row).join("")}<button class="btn" style="margin-top:10px" onclick="myDelAll()">ลบทั้งหมด</button></details></div>`:`<div class="card k">ยังไม่มีไฟล์ กด "เลือกไฟล์" เพื่อเพิ่ม เลือกหลายไฟล์พร้อมกันได้</div>`}`;
 if(ms.some(m=>m.type=="application/pdf"&&!m.cls)){const n=await classifyAll(false);if(n&&location.hash.startsWith("#mylib"))XR.mylib($("#mystat")?$("#mystat").textContent:"")}};
// ให้ตัวอ่าน PDF เปิดไฟล์ส่วนตัวได้: แปลงเป็น blob URL ก่อน + ปุ่มกลับ + เปิดเฉลยคู่กัน
async function myReadable(k){const id=k.slice(3),r=await DB.get("files",id);if(!r)return null;if(MYL.url)URL.revokeObjectURL(MYL.url);MYL.url=URL.createObjectURL(r.blob);
 const ms=await myMeta(),m=ms.find(x=>x.id==id),pr=m?pairOf(m,ms):null;
 return {k,s:r.name,n:r.name,f:MYL.url,img:r.type.startsWith("image/"),c:"#6c63d9",G:[],back:"#mylib",pair:pr&&pr.id,pairN:pr?(pr.kind=="เฉลย"?"เปิดเฉลย":"เปิดข้อสอบ"):""}}

// ---------- สมุดโน้ต: ชั้นสมุด (โปรเจกต์) → หน้า · ซูมหน้าเขียน · อ่านย้อนหลัง · บันทึก PDF · ส่งออก/นำเข้า ----------
const NB={cur:null,tmo:0,zoom:1,hand:false};
const BOOKC=["#6c63d9","#e0607e","#2f9e7a","#e8964a","#3b82c4","#7a5bd1","#0f9bb0"];
async function nbData(){const all=await DB.all("notes");const books=all.filter(x=>x.isBook),pages=all.filter(x=>!x.isBook&&!x.vimg&&!x.bank);
 const map={};books.forEach(b=>map[b.id]={...b,pages:[]});const ensure=(id,title,c,virtual)=>map[id]||(map[id]={id,title,color:c,t:0,pages:[],virtual});
 pages.forEach(p=>{const bid=p.vid?"b:video":p.book||"b:default";const b=map[bid]||(bid=="b:video"?ensure(bid,"โน้ตจากวิดีโอ","#e0607e",1):ensure(bid,"สมุดทั่วไป","#6c63d9",1));b.pages.push(p);b.t=Math.max(b.t||0,p.t||0)});
 Object.values(map).forEach(b=>b.pages.sort((a,c)=>(a.o??a.t)-(c.o??c.t)));return Object.values(map).sort((a,c)=>(c.t||0)-(a.t||0))}
window.nbNewBook=async()=>{const t=await kpAsk({title:"ชื่อสมุดใหม่",msg:"เช่น สรุปกฎหมาย / อนุกรม",input:"สมุดใหม่",ok:"สร้าง"});if(t==null)return;const b={id:"b:"+uid(),isBook:1,title:t.trim()||"สมุดใหม่",color:BOOKC[Math.floor(Math.random()*BOOKC.length)],t:Date.now()};await DB.put("notes",b);location.hash="notes/"+b.id};
window.nbNew=async(book)=>{const n={id:uid(),book:book||"b:default",title:"หน้าใหม่",text:"",ink:[],h:1,o:Date.now(),t:Date.now()};await DB.put("notes",n);location.hash="notes/"+(book||"b:default")+"/"+n.id};
window.nbDel=async(id,book)=>{if(!(await kpAsk({title:"ลบหน้านี้?",msg:"ลบแล้วกู้คืนไม่ได้",ok:"ลบ",danger:true})))return;await DB.del("notes",id);location.hash="notes/"+book};
window.nbDelBook=async id=>{const b=(await nbData()).find(x=>x.id==id);if(!b||!(await kpAsk({title:`ลบสมุด "${b.title}"?`,msg:`ทุกหน้าข้างใน (${b.pages.length} หน้า) จะถูกลบด้วย กู้คืนไม่ได้`,ok:"ลบสมุด",danger:true})))return;for(const p of b.pages)await DB.del("notes",p.id);if(!b.virtual)await DB.del("notes",id);location.hash="notes"};
window.nbRenBook=async id=>{const r=await DB.get("notes",id);const t=await kpAsk({title:"เปลี่ยนชื่อสมุด",input:r?r.title:(id=="b:default"?"สมุดทั่วไป":""),ok:"บันทึก"});if(!t)return;const b=r||{id,isBook:1,color:"#6c63d9"};b.title=t;b.t=Date.now();await DB.put("notes",b);route()};
// บันทึกแบบหน่วงเวลา แต่จำไว้ว่า "หน้าไหน" ค้างบันทึก ถ้าเปลี่ยนหน้า ปิดแอป หรือสลับแอปก่อนครบเวลา ก็บันทึกหน้านั้นทันที
function nbSave(){const n=NB.cur;if(!n)return;if(NB.pend&&NB.pend!==n)nbFlush();NB.pend=n;clearTimeout(NB.tmo);NB.tmo=setTimeout(nbFlush,400);const s=$("#nbst");if(s)s.textContent="กำลังบันทึก…"}
function nbFlush(){clearTimeout(NB.tmo);const n=NB.pend;if(!n)return NB.last||Promise.resolve();NB.pend=null;n.t=Date.now();
 NB.last=DB.put("notes",n).then(()=>{const s=$("#nbst");if(s&&NB.cur===n&&!NB.pend)s.textContent="บันทึกแล้ว"}).catch(()=>{const s=$("#nbst");if(s)s.textContent="บันทึกไม่สำเร็จ พื้นที่เครื่องอาจเต็ม"});return NB.last}
addEventListener("visibilitychange",()=>{if(document.hidden)nbFlush()});addEventListener("pagehide",()=>nbFlush());addEventListener("hashchange",()=>nbFlush(),true);
const nbBaseH=c=>+(c.dataset.u||700);
// ขนาดที่แสดงบนจอ (เปลี่ยนเร็ว ใช้ระหว่างถ่างนิ้ว) แยกจากการวาดใหม่ให้คม (ทำตอนปล่อยนิ้ว)
function nbCss(z,live){const c=$("canvas.nbpad");if(!c||!NB.cur)return;const sh=c.closest(".nbsheet");if(sh){sh.style.width=(z*100)+"%";sh.style.height=((NB.cur.h||1)*nbBaseH(sh)*z)+"px";if(!live)SCR.pads.forEach(p=>p.size&&p.size())}else{c.style.width=(z*100)+"%";c.style.height=((NB.cur.h||1)*nbBaseH(c)*z)+"px"}const zv=$("#nbzv");if(zv)zv.textContent=Math.round(z*100)+"%"}
function nbApplyZoom(){if(!$("canvas.nbpad")||!NB.cur)return;nbCss(NB.zoom);SCR.pads.forEach(p=>p.size());nbRes()}
// ตัวเลขความคมชัดของกระดาษ (ชั่วคราว ไว้ตรวจบน iPad): ภาพจริง/จอ
window.nbLogExport=()=>{if(!INKLOG.length){kpAsk({title:"ยังไม่มีข้อมูล",msg:"ลองเขียนสักสองสามคำก่อน แล้วแตะตัวเลขนี้อีกครั้ง",btns:[["cancel","ตกลง","p"]]});return}
 const c=$("canvas.nbpad");kpSave([new File([JSON.stringify({ua:navigator.userAgent,dpr:devicePixelRatio,res:c&&[c.width,c.height,c.clientWidth,c.clientHeight],log:INKLOG})],"pen-log.json",{type:"application/json"})])};
function nbRes(){const c=$("canvas.nbpad"),e=$("#nbres");if(!c||!e)return;const r=(c.dataset.res||"").split("|");e.textContent=`· คมชัด ${(c.width/(c.clientWidth||1)).toFixed(2)}x (จอ ${r[1]||"?"}x)`}
// เต็มจอ: แถบเครื่องมือด้านบน กระดาษกินพื้นที่ที่เหลือทั้งหมด
window.nbFull=on=>{const w=$("#nbw");if(!w)return;on=on==null?!w.classList.contains("full"):on;
 if(on&&w.parentNode!==document.body){const ph=document.createElement("i");ph.id="nbwph";ph.hidden=true;w.before(ph);document.body.appendChild(w)}
 if(!on){const ph=$("#nbwph");if(ph){ph.replaceWith(w)}}
 w.classList.toggle("full",on);document.body.classList.toggle("nbfull",on);
 const b=$("#nbfs");if(b)b.textContent=on?"ออกจากเต็มจอ":"เต็มจอ";nbApplyZoom()};
addEventListener("hashchange",()=>{document.body.classList.remove("nbfull");const w=document.body.querySelector(":scope>#nbw");if(w)w.remove()});
window.nbRenPage=async()=>{const n=NB.cur;if(!n)return;const t=await kpAsk({title:"ชื่อหน้า",input:n.title||"",ok:"บันทึก"});if(t==null)return;n.title=t.trim()||"ไม่มีชื่อ";nbSave();const s=$("#nbt span");if(s)s.textContent=n.title};
window.nbMore=()=>{if(!NB.cur)return;NB.cur.h=(NB.cur.h||1)+1;nbSave();nbApplyZoom()};
const NBZ=[1,1.25,1.5,2,2.5,3],NBZMIN=1,NBZMAX=3;
window.nbZoom=d=>{const z=NB.zoom;NB.zoom=d>0?(NBZ.find(v=>v>z+.01)||NBZMAX):([...NBZ].reverse().find(v=>v<z-.01)||NBZMIN);LS.set("nbzoom",NB.zoom);nbApplyZoom()};
// ถ่างสองนิ้ว = ซูม · ลากสองนิ้ว = เลื่อน · ถ้าเคยใช้ปากกาแล้ว นิ้วเดียวก็เลื่อนได้ (นิ้วไม่ขีดเส้นอยู่แล้ว)
// ระหว่างปากกาแตะจอหรือเพิ่งยก ไม่รับท่าทาง กันมือที่วางพักไปซูมหรือเลื่อนกระดาษ
function nbGesture(box,pad){let g=null;
 const fingers=e=>[...e.touches].filter(t=>t.touchType!="stylus");
 const at=t=>{const r=box.getBoundingClientRect();return[t.clientX-r.left,t.clientY-r.top]};
 const quiet=()=>INK.penDown||Date.now()-(INK.penUp||0)<300;
 box.addEventListener("touchstart",e=>{const T=fingers(e);if(!NB.cur||quiet())return;
  if(T.length>=2){pad.cancel();const a=at(T[0]),b=at(T[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
   g={two:1,z0:NB.zoom,z:NB.zoom,d0:Math.hypot(a[0]-b[0],a[1]-b[1])||1,px:box.scrollLeft+m[0],py:box.scrollTop+m[1],m0:m,m:m,sh:box.querySelector(".nbsheet")};pad.hold&&pad.hold(true);if(g.sh){g.sh.style.willChange="transform";g.sh.style.transformOrigin=g.px+"px "+g.py+"px"}e.preventDefault()}
  else if(T.length==1&&INK.penSeen&&!NB.hand){const a=at(T[0]);g={two:0,px:box.scrollLeft+a[0],py:box.scrollTop+a[1]}}},{passive:false,capture:true});
 box.addEventListener("touchmove",e=>{if(!g)return;if(quiet()){g=null;return}const T=fingers(e);
  if(g.two&&T.length>=2){const a=at(T[0]),b=at(T[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
   g.z=Math.max(NBZMIN,Math.min(NBZMAX,g.z0*Math.hypot(a[0]-b[0],a[1]-b[1])/g.d0));g.m=m;
   if(g.sh)g.sh.style.transform=`translate(${m[0]-g.m0[0]}px,${m[1]-g.m0[1]}px) scale(${g.z/g.z0})`;e.preventDefault()}
  else if(!g.two&&T.length==1){const a=at(T[0]);box.scrollLeft=g.px-a[0];box.scrollTop=g.py-a[1];e.preventDefault()}},{passive:false,capture:true});
 const end=e=>{if(!g||fingers(e).length>=2)return;const w=g;g=null;if(!w.two)return;
  if(w.sh){w.sh.style.transform="";w.sh.style.transformOrigin="";w.sh.style.willChange=""}
  const z=Math.abs(w.z-w.z0)>.003?Math.round(w.z*100)/100:w.z0;if(z!=w.z0){NB.zoom=z;LS.set("nbzoom",z);nbCss(z,true)}
  const k=z/w.z0;box.scrollLeft=w.px*k-w.m[0];box.scrollTop=w.py*k-w.m[1];pad.hold&&pad.hold(false);nbRes()};
 box.addEventListener("touchend",end,{capture:true});box.addEventListener("touchcancel",end,{capture:true});
 ["gesturestart","gesturechange"].forEach(n=>box.addEventListener(n,e=>e.preventDefault()));
 // คอมพิวเตอร์: Ctrl + ล้อเมาส์ / ถ่างนิ้วบนทัชแพด = ซูมตรงตำแหน่งเมาส์
 box.addEventListener("wheel",e=>{if(!e.ctrlKey||!NB.cur)return;e.preventDefault();const r=box.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,z0=NB.zoom;
  const z=Math.max(NBZMIN,Math.min(NBZMAX,z0*Math.exp(-e.deltaY*.01))),px=box.scrollLeft+mx,py=box.scrollTop+my;NB.zoom=Math.round(z*100)/100;nbCss(NB.zoom);
  box.scrollLeft=px*NB.zoom/z0-mx;box.scrollTop=py*NB.zoom/z0-my;clearTimeout(NB.wt);NB.wt=setTimeout(()=>{LS.set("nbzoom",NB.zoom);nbApplyZoom()},150)},{passive:false})}
window.nbHand=()=>{NB.hand=!NB.hand;const c=$("canvas.nbpad");if(c)c.classList.toggle("hand",NB.hand);const b=$("#nbhand");if(b){b.classList.toggle("p",NB.hand);b.textContent=NB.hand?"โหมดเลื่อน (แตะเพื่อเขียนต่อ)":"เลื่อนหน้ากระดาษ"}};
// วาดหมึกเป็นรูปสำหรับโหมดอ่านและ PDF
function inkImg(strokes,W=900){if(!strokes||!strokes.length)return null;let maxY=0;strokes.forEach(s=>{for(let i=1;i<s.p.length;i+=2)maxY=Math.max(maxY,s.p[i])});const H=Math.max(60,Math.ceil(maxY*W+30));
 const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.lineCap=x.lineJoin="round";
 strokes.forEach(s=>{const p=s.p;x.save();if(s.t=="x"){x.globalCompositeOperation="destination-out";x.strokeStyle="#000"}else{x.strokeStyle=s.c;x.globalAlpha=s.t=="h"?.38:1}
  inkPath(x,s,W,W);x.restore()});
 return c.toDataURL("image/png")}
window.nbExport=async id=>{const b=(await nbData()).find(x=>x.id==id);if(!b)return;const data={kpnote:1,book:{title:b.title,color:b.color},pages:b.pages.map(({id,book,...p})=>p),at:Date.now()};
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));a.download=(b.title||"notes").replace(/[\\/:*?"<>|]/g,"_")+".kpnote.json";document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500)};
window.nbImport=async inp=>{const f=inp.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d.kpnote)throw 0;const bid="b:"+uid();await DB.put("notes",{id:bid,isBook:1,title:(d.book&&d.book.title||"สมุดที่นำเข้า"),color:(d.book&&d.book.color)||"#6c63d9",t:Date.now()});
 for(const p of d.pages){await DB.put("notes",{...p,vid:undefined,id:uid(),book:bid})}location.hash="notes/"+bid}catch(e){alert("ไฟล์ไม่ถูกต้อง (ต้องเป็นไฟล์ .kpnote.json ที่ส่งออกจากเว็บนี้)")}};
window.nbPrint=()=>{if(kpIsApp()){kpPrint($("#app"),"สมุดโน้ต");return}document.body.classList.add("printing");setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove("printing"),500)},300)};
XR.notes=async(bid,pid)=>{await nbFlush();const books=await nbData();NB.zoom=Math.max(1,Math.min(3,+LS.get("nbzoom",1)||1));NB.hand=false;
 if(!bid){NB.cur=null;$("#app").innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">ชั้นสมุดโน้ต</h2><div class="row"><button class="btn" onclick="nbExportBooks()">ส่งออก PDF</button><label class="btn">นำเข้าสมุด<input type="file" accept=".json,application/json" hidden onchange="nbImport(this)"></label><button class="btn p" onclick="nbNewBook()">+ สมุดใหม่</button></div></div>
  <p class="k" style="margin:8px 0 0">แยกสมุดตามเรื่อง เช่น กฎหมาย อนุกรม อังกฤษ ในแต่ละเล่มเพิ่มหน้าได้ไม่จำกัด ทั้งพิมพ์และเขียนด้วยมือ เปิดอ่านย้อนหลัง บันทึกเป็น PDF หรือส่งออกเป็นไฟล์เพื่อย้ายเครื่องได้</p></div>
  <div class="books">${books.map(b=>`<a class="bk" href="#notes/${b.id}" style="--bc:${b.color||"#6c63d9"}"><span class="bks"></span><b>${esc(b.title)}</b><span>${b.pages.length} หน้า</span><span>${b.t?"แก้ไข "+thd(b.t):""}</span></a>`).join("")}<button class="bk add" onclick="nbNewBook()"><b>+</b><span>สมุดใหม่</span></button></div>`;return}
 const b=books.find(x=>x.id==bid)||{id:bid,title:bid=="b:default"?"สมุดทั่วไป":"สมุด",pages:[],color:"#6c63d9",virtual:1};
 if(pid=="read"){NB.cur=null;$("#app").innerHTML=`<div class="card noprint"><div class="row" style="justify-content:space-between"><a class="btn" href="#notes/${bid}">กลับ</a><div class="row"><button class="btn" onclick="nbPrint()">พิมพ์</button><button class="btn p" onclick="nbPdfBook('${bid}')">บันทึกเป็น PDF</button></div></div><p class="k" style="margin:8px 0 0">กด "บันทึกเป็น PDF" แล้วกด "แชร์ / บันทึก" เลือก "บันทึกไปยังไฟล์" หรือส่งต่อแอปอื่นได้</p></div>
  <div class="nbread"><h1 style="color:${b.color}">${esc(b.title)}</h1>${b.pages.map((p,i)=>{const im=inkImg(p.ink);return `<section class="nbpg"><div class="nbph"><b>${i+1}. ${esc(p.title||"ไม่มีชื่อ")}</b><span class="k">${thd(p.t)}${p.vid?` · <a href="#watch/${p.vid}">เปิดคลิป</a>`:""}</span></div>${p.text?`<div class="nbtx">${esc(p.text).replace(/\n/g,"<br>")}</div>`:""}${im?`<img class="nbim" src="${im}" alt="ลายมือ">`:""}</section>`}).join("")||`<p class="k">ยังไม่มีหน้า</p>`}</div>`;return}
 if(!pid){NB.cur=null;$("#app").innerHTML=`<div class="card"><div class="row" style="justify-content:space-between;flex-wrap:wrap"><div class="row"><a class="btn" href="#notes">ชั้นสมุด</a><h2 style="margin:0;color:${b.color}">${esc(b.title)}</h2></div>
  <div class="row">${b.id!="b:video"?`<button class="btn p" onclick="nbNew('${bid}')">+ เพิ่มหน้า</button>`:""}<a class="btn" href="#notes/${bid}/read">อ่านทั้งเล่ม</a><button class="btn" onclick="nbPdfBook('${bid}')">ส่งออก PDF / รูป</button><button class="btn" onclick="nbExport('${bid}')">สำรองข้อมูล</button>${b.id!="b:video"?`<button class="btn" onclick="nbRenBook('${bid}')">เปลี่ยนชื่อ</button>`:""}<button class="btn" onclick="nbDelBook('${bid}')">ลบสมุด</button></div></div></div>
  <div class="pgs">${b.pages.map((p,i)=>{const im=inkImg(p.ink,300);return `<a class="pgc" href="${p.vid?"#watch/"+p.vid:"#notes/"+bid+"/"+p.id}"><div class="pgt">${im?`<img src="${im}" alt="">`:`<span>${esc((p.text||"").slice(0,140))}</span>`}</div><b>${i+1}. ${esc(p.title||"ไม่มีชื่อ")}</b><span class="k">${thd(p.t)}</span></a>`}).join("")}${b.id!="b:video"?`<button class="pgc add" onclick="nbNew('${bid}')"><b>+</b><span>เพิ่มหน้า</span></button>`:""}</div>`;return}
 const n=await DB.get("notes",pid);if(!n){location.hash="notes/"+bid;return}NB.cur=n;const i=b.pages.findIndex(x=>x.id==pid),prev=b.pages[i-1],next=b.pages[i+1];
 $("#app").innerHTML=`<div class="card nbe"><div class="row nbact"><a class="btn" href="#notes/${bid}">${esc(b.title)}</a><button class="btn p" onclick="nbExpPage()">ส่งออก</button><button class="btn" onclick="nbDel('${n.id}','${bid}')">ลบ</button></div>
 <div class="row" style="margin-top:8px"><button id="nbt" class="btn nbt nbtb" onclick="nbRenPage()"><span>${esc(n.title||"ไม่มีชื่อ")}</span><i class="k">แตะเพื่อเปลี่ยนชื่อ</i></button></div>
 <div class="row" style="justify-content:flex-start;margin-top:8px;gap:10px"><span class="k">หน้า ${i+1}/${b.pages.length}</span><div class="row">${prev?`<a class="btn" href="#notes/${bid}/${prev.id}">หน้าก่อน</a>`:""}${next?`<a class="btn" href="#notes/${bid}/${next.id}">หน้าถัดไป</a>`:`<button class="btn" onclick="nbNew('${bid}')">+ หน้าใหม่</button>`}</div></div>
 <textarea id="nbx" class="nbx" placeholder="พิมพ์โน้ตตรงนี้…">${esc(n.text||"")}</textarea>
 <div class="row" style="justify-content:space-between;margin:12px 0 8px"><b>เขียนด้วยมือ</b><span id="nbst" class="k"></span></div><div class="nbwr" id="nbw">${inkBar("nbbar")}
 <div class="row nbzbar"><button class="btn p" id="nbfs" onclick="nbFull()">เต็มจอ</button><button class="btn" onclick="nbZoom(-1)" aria-label="ย่อ">−</button><span id="nbzv" class="k">100%</span><button class="btn" onclick="nbZoom(1)" aria-label="ขยาย">+</button><button class="btn" id="nbhand" onclick="nbHand()">เลื่อนหน้ากระดาษ</button><span class="k">ถ่างสองนิ้วเพื่อซูม ลากสองนิ้วเพื่อเลื่อน ถ้าเขียนด้วยปากกา ใช้นิ้วเดียวเลื่อนได้</span><span class="k" id="nbres" onclick="nbLogExport()" style="cursor:pointer"></span></div>
 <div class="nbz"><div class="spad nbsheet" data-u="700"><canvas class="nbpad nbview" data-key="nb"></canvas></div></div><button class="btn" style="margin-top:8px;width:100%" onclick="nbMore()">เพิ่มพื้นที่เขียนลงไปอีก</button></div></div>`;
 $("#nbx").oninput=e=>{n.text=e.target.value;nbSave()};
 SCR.pads=[];const cv=$("canvas.nbpad");nbApplyZoom();const p=Ink(cv,{on:()=>!NB.hand,abs:true,palm:true,sheet:cv.closest(".nbsheet"),strokes:n.ink||[],change:s=>{n.ink=s.slice();nbSave()}});SCR.pads.push(p);window._inkTarget=()=>p;nbApplyZoom();nbGesture($(".nbz"),p)};

// ---------- ดูวิดีโอพร้อมจดโน้ต ----------
const YTP={p:null,ready:null};
function ytApi(){return YTP.ready||(YTP.ready=new Promise(ok=>{window.onYouTubeIframeAPIReady=()=>ok(window.YT);const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";document.head.appendChild(s)}))}
const tsFmt=t=>{t=Math.floor(t);const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s).padStart(2,"0")};
const tsSec=x=>x.split(":").reduce((a,b)=>a*60+ +b,0);
function vidInfo(id){for(const g of VIDS)for(const v of g.v)if(v[0]==id)return {t:v[1],g:g.n,ch:v[3]||""};return {t:"วิดีโอ",g:"",ch:""}}
XR.watch=async id=>{await nbFlush();if(!id){location.hash="videos";return}const info=vidInfo(id),nid="v:"+id;let n=await DB.get("notes",nid);if(!n)n={id:nid,vid:id,title:info.t,text:"",ink:[],h:1,t:Date.now()};NB.cur=n;
 $("#app").innerHTML=`<div class="wch"><div class="wv"><div class="vf"><div id="ytp"></div></div><div class="card" style="margin-top:12px"><b>${esc(info.t)}</b><div class="k">${esc(info.g)}${info.ch?" · "+esc(info.ch):""}</div><div class="row" style="margin-top:8px"><a class="btn" href="#videos">กลับรายการวิดีโอ</a><a class="btn" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">เปิดใน YouTube</a></div></div></div>
 <div class="card wn"><div class="row" style="justify-content:space-between"><h2 style="margin:0">โน้ตของคลิปนี้</h2><span id="nbst" class="k"></span></div>
 <div class="row" style="margin:10px 0"><button class="btn p" onclick="wStamp()">แทรกเวลาตอนนี้</button><span class="k">กดเวลาในรายการด้านล่างเพื่อกระโดดไปช่วงนั้น</span></div>
 <textarea id="nbx" class="nbx" placeholder="จดสรุปขณะดู เช่น [12:30] สูตรลัดอนุกรมยกกำลัง">${esc(n.text||"")}</textarea><div id="tsl" class="tsl"></div>
 <details style="margin-top:10px"><summary><b>เขียนด้วยมือ</b></summary>${inkBar("nbbar","",true)}<canvas class="spad nbpad" data-key="nb" data-u="500" style="height:${(n.h||1)*500}px"></canvas><button class="btn" style="margin-top:8px;width:100%" onclick="nbMore()">เพิ่มพื้นที่เขียน</button></details></div></div>`;
 const tx=$("#nbx"),tsl=()=>{const m=[...(tx.value.matchAll(/\[(\d+(?::\d\d){1,2})\]\s*([^\n]*)/g))];$("#tsl").innerHTML=m.map(x=>`<button onclick="wSeek(${tsSec(x[1])})"><b>${x[1]}</b> ${esc(x[2]).slice(0,60)}</button>`).join("")};
 tx.oninput=()=>{n.text=tx.value;nbSave();tsl()};tsl();
 SCR.pads=[];const det=$(".wn details");det.addEventListener("toggle",()=>{if(det.open&&!SCR.pads.length){const p=Ink($("canvas.nbpad"),{on:()=>true,abs:true,palm:true,strokes:n.ink||[],change:s=>{n.ink=s.slice();nbSave()}});SCR.pads.push(p);window._inkTarget=()=>p}});
 try{const Y=await ytApi();if(!$("#ytp"))return;YTP.p=new Y.Player("ytp",{host:"https://www.youtube-nocookie.com",videoId:id,playerVars:{rel:0,playsinline:1,modestbranding:1}})}catch(e){$("#ytp").outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" allowfullscreen></iframe>`}};
window.wStamp=()=>{const t=YTP.p&&YTP.p.getCurrentTime?YTP.p.getCurrentTime():0,tx=$("#nbx");const ins=(tx.value&&!tx.value.endsWith("\n")?"\n":"")+"["+tsFmt(t)+"] ";const pos=tx.value.length;tx.value+=ins;tx.focus();tx.setSelectionRange(pos+ins.length,pos+ins.length);tx.dispatchEvent(new Event("input"))};
window.wSeek=s=>{if(YTP.p&&YTP.p.seekTo){YTP.p.seekTo(s,true);YTP.p.playVideo&&YTP.p.playVideo()}};
