// คลังข้อสอบรายปีส่วนตัว: แปลงจากไฟล์ที่ผู้ใช้ซื้อ เก็บใน IndexedDB ของเครื่อง (ซิงค์ผ่านรหัสซิงค์) ไม่ได้อยู่ในเว็บสาธารณะ
var YB={items:[],years:[],ok:false};
const YSEC=[["calc","คิดวิเคราะห์"],["logic","คิดวิเคราะห์"],["thai","คิดวิเคราะห์"],["eng","ภาษาอังกฤษ"],["law","ข้าราชการที่ดี"]];
const ySecOf=s=>s=="eng"?"eng":s=="law"?"law":"ana";
const YSECN={ana:"คิดวิเคราะห์",eng:"ภาษาอังกฤษ",law:"ข้าราชการที่ดี"};
async function loadBank(){try{const all=await DB.all("notes");const bs=all.filter(n=>n.bank).sort((a,b)=>(a.ord||0)-(b.ord||0));
 const ids=new Set(YB.items.map(x=>x.id));for(let i=Q.length-1;i>=0;i--)if(Q[i].yr)Q.splice(i,1);
 YB.items=[];YB.years=[];bs.forEach(b=>{YB.years.push({yr:b.yr,yl:b.yl,n:b.items.length});b.items.forEach(x=>{x.yr=b.yr;x.yl=b.yl;YB.items.push(x);Q.push(x)})})}catch(e){}YB.ok=true;try{dispatchEvent(new Event("kpbank"))}catch(e){}}
window.reloadBank=async()=>{await loadBank()};
window.BANKP=Promise.race([loadBank(),new Promise(r=>setTimeout(r,2500))]).then(()=>{YB.ok=true});
// นำเข้าไฟล์ .kpbank.json
window.importBank=async inp=>{const f=inp.files&&inp.files[0];if(!f)return;let j;try{j=JSON.parse(await f.text())}catch(e){alert("อ่านไฟล์ไม่ได้");return}
 if(!j||j.kind!="kp-bank"||!Array.isArray(j.items)){alert("ไฟล์นี้ไม่ใช่คลังข้อสอบของเว็บนี้");return}
 const by={};j.items.forEach(x=>{(by[x.yr]=by[x.yr]||{yr:x.yr,yl:x.yl,items:[]}).items.push(x)});const now=Date.now();let k=0;
 for(const yr of Object.keys(by)){const b=by[yr];await DB.put("notes",{id:"bank:"+yr,bank:1,yr,yl:b.yl,ord:(j.order||[]).indexOf(yr),t:now,items:b.items.map(x=>{const o={...x};delete o.yr;delete o.yl;return o})});k+=b.items.length}
 await loadBank();if(window.syncNow)syncNow(true);alert(`นำเข้าแล้ว ${k} ข้อ`);route()};
function ySets(filter,prefix,size){const xs=YB.items.filter(filter),out=[];for(let i=0;i<xs.length;i+=size){let ch=xs.slice(i,i+size);out.push({id:`${prefix}:${Math.floor(i/size)+1}`,ids:ch.map(x=>x.id)})}if(out.length>1&&out[out.length-1].ids.length<Math.ceil(size/3)){const l=out.pop();out[out.length-1].ids.push(...l.ids)}return out}
// ชุดตามปีและตอน
function yearTopics(){return YB.years.map(y=>{const bs=[];["ana","eng","law"].forEach(sec=>{const ss=ySets(x=>x.yr==y.yr&&ySecOf(x.s)==sec,`y:${y.yr}:${sec}`,25);ss.forEach((s,i)=>bs.push({...s,title:`${YSECN[sec]}${ss.length>1?" ชุดที่ "+(i+1):""}`}))});
 const c={ana:0,eng:0,law:0};YB.items.forEach(x=>{if(x.yr==y.yr)c[ySecOf(x.s)]++});return{n:y.yl,d:`คิดวิเคราะห์ ${c.ana} · อังกฤษ ${c.eng} · กฎหมาย ${c.law} ข้อ`,g:[],al:[],bs,ys:[]}})}
// ชุดตามหัวข้อ (รวมทุกปี)
function yTopicSets(cat,t){return ySets(x=>x.s==cat&&x.t==t,`yt:${cat}:${encodeURIComponent(t)}`,20).map((s,i)=>({...s,title:`ข้อสอบรายปี ${t} ชุดที่ ${i+1}`}))}
function ySetById(id){const p=id.split(":");let list=[],title="",all=[];
 if(p[0]=="y"){const yr=p[1],sec=p[2];all=yearTopics().find(t=>t.bs.some(s=>s.id==id));if(!all)return null;const i=all.bs.findIndex(s=>s.id==id),s=all.bs[i];return{id,title:`${all.n} · ${s.title}`,list:s.ids.map(x=>Q.find(q=>q.id==x)).filter(Boolean),next:all.bs[i+1]?.id,back:"years"}}
 if(p[0]=="yt"){const cat=p[1],t=decodeURIComponent(p[2]);const ss=yTopicSets(cat,t),i=ss.findIndex(s=>s.id==id);if(i<0)return null;return{id,title:ss[i].title,list:ss[i].ids.map(x=>Q.find(q=>q.id==x)).filter(Boolean),next:ss[i+1]?.id,back:cat}}
 return null}
function yImportCard(){return `<div class="card"><h2 style="margin-top:0">นำเข้าคลังข้อสอบรายปี</h2><p class="k">ไฟล์ <b>.kpbank.json</b> ที่แปลงจากข้อสอบรายปีที่ซื้อไว้ นำเข้าครั้งเดียวในเครื่องไหนก็ได้ แล้วเครื่องอื่นที่ใช้รหัสซิงค์เดียวกันจะได้รับเอง ข้อมูลเก็บในเครื่องและที่เก็บซิงค์ส่วนตัวเท่านั้น ไม่อยู่บนเว็บสาธารณะ</p><label class="btn p">เลือกไฟล์<input type="file" accept=".json,application/json" hidden onchange="importBank(this)"></label></div>`}
