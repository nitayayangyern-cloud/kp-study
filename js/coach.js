// โค้ช: ประเมินความแม่นรายหัวข้อ (Beta posterior ถ่วงน้ำหนักตามความใหม่) → คาดคะแนน → โอกาสผ่าน → แผนรายวันตามวันสอบ
// โครงข้อสอบจริงตามที่ผู้ใช้จดมาหลังสอบ (คิดวิเคราะห์ 50 ข้อ) + อังกฤษ 25 ข้อ + ข้าราชการที่ดี 25 ข้อ
const BP={
 a:{n:"คิดวิเคราะห์",items:50,pass:30,full:100,goal:34,c:"#f77474",T:{series:["อนุกรม",5],math:["คณิตทั่วไป + โอเปอเรชัน",5],table:["ตาราง",5],symbol:["เงื่อนไขสัญลักษณ์",10],verbal:["เงื่อนไขภาษา",5],analogy:["อุปมาอุปไมย",5],order:["เรียงข้อความ",5],reading:["บทความสั้น/ยาว",10]}},
 e:{n:"ภาษาอังกฤษ",items:25,pass:13,full:50,goal:16,c:"#1FA7E1",T:{grammar:["Grammar",5],vocab:["Vocabulary",5],conv:["Conversation",5],ereading:["Reading สั้น + ยาว",10]}},
 l:{n:"ข้าราชการที่ดี",items:25,pass:15,full:50,goal:17,c:"#f5a03c",T:{l_admin:["ระเบียบบริหารราชการ",7],l_good:["บ้านเมืองที่ดี",5],l_proc:["วิ.ปกครอง",5],l_tort:["ละเมิด",3],l_eth:["จริยธรรม",3],l_crim:["อาญา (เจ้าพนักงาน)",2]}}};
// เป้าที่ควรทำได้ต่อหัวข้อ (เผื่อพลาดเกินเกณฑ์ผ่าน) และจำนวนข้อที่ควรฝึกขั้นต่ำต่อหัวข้อ
const tgtOf=(s,k)=>Math.ceil(BP[s].T[k][1]*BP[s].goal/BP[s].items-0.001),MINPRACT=k=>Math.max(30,BP[secOf(k)].T[k][1]*8);
// ผลสอบจริงที่ผู้ใช้จดไว้ (ได้/เต็ม) ใช้เป็นจุดตั้งต้น
const PRIOR_NOTE={series:[3,5],math:[0,5],symbol:[8,10],verbal:[2,5],analogy:[4,5]};
// หัวข้อ → ฝึกที่ไหน
const TOPIC_GO={series:"set/g%3Aseries%3A",math:"set/g%3Amath%3A",table:"set/g%3Atable%3A",symbol:"set/g%3Asym2%3A",verbal:"set/g%3Averbal%3A",grammar:"set/g%3Atense%3A",analogy:"practice/thai",order:"practice/thai",reading:"practice/thai",vocab:"vocab",conv:"practice/eng",ereading:"practice/eng",l_admin:"map/admin",l_good:"map/goodgov",l_proc:"map/adminproc",l_tort:"map/tort",l_eth:"map/ethics",l_crim:"map/crim"};
const GENKEY={series:"series",percent:"math",word:"math",math:"math",table:"table",symbol:"symbol",sym1:"symbol",sym2:"symbol",verbal:"verbal",tense:"grammar",sva:"grammar"};
function topicOf(id){if(id.startsWith("gen-"))return GENKEY[id.split("-")[1]]||null;const q=Q.find(x=>x.id==id);if(!q)return null;const t=q.t;
 if(q.s=="calc")return /อนุกรม/.test(t)?"series":/ตาราง/.test(t)?"table":"math";
 if(q.s=="logic")return /สัญลักษณ์/.test(t)?"symbol":/อุปมา/.test(t)?"analogy":"verbal";
 if(q.s=="thai")return /อุปมา/.test(t)?"analogy":/เรียง/.test(t)?"order":"reading";
 if(q.s=="eng")return /Vocab/i.test(t)?"vocab":/Conversation/i.test(t)?"conv":/Reading/i.test(t)?"ereading":"grammar";
 if(q.s=="law"){const r=q.r||"";return r=="admin"||/บริหารราชการ/.test(t)?"l_admin":r=="goodgov"||/บ้านเมือง/.test(t)?"l_good":/adminproc|rule/.test(r)||/ปกครอง/.test(t)?"l_proc":r=="tort"||/ละเมิด/.test(t)?"l_tort":r=="crim"||/อาญา/.test(t)?"l_crim":"l_eth"}return null}
const secOf=k=>Object.keys(BP).find(s=>BP[s].T[k]);
// ค่าตั้งต้นของแต่ละหัวข้อ: จากโน้ตผลสอบ ถ้าไม่มีใช้สัดส่วนคะแนนล่าสุดของวิชานั้น
function priorOf(k){if(PRIOR_NOTE[k]){const[a,n]=PRIOR_NOTE[k];return[a+.5,n-a+.5]}const s=secOf(k),last=st.scores[st.scores.length-1]||{a:50,e:25,l:25};const p=Math.min(.9,Math.max(.15,last[s]/BP[s].full));return[p*4,(1-p)*4]}
function mastery(){const now=Date.now(),M={};for(const s in BP)for(const k in BP[s].T){const[a,b]=priorOf(k);M[k]={a,b,n:0,n7:0,ok7:0}}
 const cache={};for(const r of st.log){const k=cache[r.id]!==undefined?cache[r.id]:(cache[r.id]=topicOf(r.id));if(!k||!M[k])continue;const age=(now-r.t)/864e5,w=Math.pow(.5,age/21);M[k].a+=w*(r.ok?1:0);M[k].b+=w*(r.ok?0:1);M[k].n++;if(age<7){M[k].n7++;if(r.ok)M[k].ok7++}}
 // คำศัพท์จากแฟลชการ์ด: กล่อง ≥ 3 ถือว่าจำได้ ช่วยเติมหัวข้อ vocab
 try{const v=LS.get("voc",{}),ks=Object.values(v);if(ks.length){const known=ks.filter(x=>x.b>=3).length;M.vocab.a+=Math.min(6,known/40);M.vocab.b+=Math.min(3,(ks.length-known)/60)}}catch(e){}
 for(const k in M){const m=M[k];m.p=m.a/(m.a+m.b);m.v=m.a*m.b/((m.a+m.b)**2*(m.a+m.b+1))}return M}
const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x>=0?y:-y};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
function predict(M){M=M||mastery();const out={};let P=1;for(const s in BP){const B=BP[s];let mu=0,va=0;for(const k in B.T){const n=B.T[k][1],m=M[k];mu+=n*m.p;va+=n*m.p*(1-m.p)+n*n*m.v}
 const pr=1-Phi((B.pass-.5-mu)/Math.sqrt(va||1));out[s]={mu,sd:Math.sqrt(va),score:mu*B.full/B.items,pr};P*=pr}out.all=P;return out}
// บันทึกค่าทำนายรายวันไว้ดูพัฒนาการ
function snapPred(){try{const p=predict(),h=LS.get("pred",{});h[today()]={a:+p.a.score.toFixed(1),e:+p.e.score.toFixed(1),l:+p.l.score.toFixed(1),P:+(p.all*100).toFixed(1)};LS.set("pred",h);return p}catch(e){return null}}
// ลำดับความสำคัญ: ข้อเยอะ × ยังพลาดเยอะ × วิชานั้นยังเสี่ยงไม่ผ่าน
function priorities(M,P){const out=[];for(const s in BP){const B=BP[s],risk=P[s].pr<.9?1:.35;for(const k in B.T){const n=B.T[k][1],m=M[k];out.push({k,s,name:B.T[k][0],n,p:m.p,cnt:m.n,n7:m.n7,ok7:m.ok7,gain:n*Math.max(0,.85-m.p)*risk})}}return out.sort((a,b)=>b.gain-a.gain)}

// ---------- วันสอบ + แผนรายวัน ----------
function examOpts(){const o=[];(TL.e.rounds||[]).forEach(r=>o.push([r[1],`e-Exam รอบ ${r[0]} · ${thDate(r[1],1)} ${r[2]}`]));const pe=TL.p.steps.find(s=>s[3]=="exam");if(pe)o.push([pe[0],`กระดาษ · ${thDate(pe[0],1)}`]);return o}
const examDate=()=>LS.get("examDate",null);
window.setExam=v=>{if(v)LS.set("examDate",v);route()};
function goToday(){const P=predict(),M=mastery(),pri=priorities(M,P),d=examDate(),left=d?Math.max(0,daysTo(d)):null;
 const phase=left==null?"เลือกวันสอบเพื่อให้ระบบวางแผน":left>60?"ช่วงปูพื้น: ทำความเข้าใจหัวข้อที่อ่อน ฝึกวันละไม่มาก แต่ทุกวัน":left>21?"ช่วงฝึกหนัก: เน้นจุดอ่อน ทำโจทย์จับเวลา":left>7?"ช่วงเก็บคะแนน: สอบจำลองสัปดาห์ละ 2 ครั้ง ทวนข้อที่ผิด":"ช่วงโค้งสุดท้าย: สอบจำลองทุกวัน ทวนตัวเลขกฎหมายและข้อที่ผิด";
 const qTot=left==null?40:left>60?30:left>21?50:left>7?60:40;
 const top=pri.filter(x=>x.gain>0).slice(0,3);const wsum=top.reduce((a,b)=>a+b.gain,0)||1;
 const tasks=top.map(x=>({k:x.k,name:x.name,target:Math.max(5,Math.round(qTot*x.gain/wsum/5)*5)}));
 const v=LS.get("voc",{}),learned=Object.values(v).filter(x=>x.b>=3).length,remain=Math.max(0,(window.VOC?VOC.length:0)-learned);
 const vPer=left?Math.min(40,Math.max(10,Math.ceil(remain/Math.max(1,left-5)))):20;
 const mock=left!=null&&(left<=7||(left<=21&&new Date().getDay()%3==0)||new Date().getDay()==6);
 return{P,M,pri,left,phase,tasks,vPer,mock}}
function doneToday(){const t0=new Date(new Date().toDateString()).getTime(),c={};for(let i=st.log.length-1;i>=0;i--){const r=st.log[i];if(r.t<t0)break;const k=topicOf(r.id);if(k)c[k]=(c[k]||0)+1}return c}
const pct=x=>Math.round(x*100);
const tone=p=>p>=.7?"ok":p>=.4?"mid":"bad";
function gauge(p,label){const a=Math.max(.001,Math.min(.999,p)),R=42,C=Math.PI*R;return `<div class="gauge ${tone(p)}"><svg viewBox="0 0 100 58"><path d="M8 54a42 42 0 0 1 84 0" class="gt"/><path d="M8 54a42 42 0 0 1 84 0" class="gv" style="stroke-dasharray:${C*a} ${C}"/></svg><b>${pct(p)}%</b><span>${label}</span></div>`}
function trendSVG(){const h=LS.get("pred",{}),ks=Object.keys(h).sort().slice(-30);if(ks.length<2)return `<p class="k">ระบบจะบันทึกโอกาสผ่านทุกวันที่เข้ามา เส้นพัฒนาการจะขึ้นเมื่อมีข้อมูลตั้งแต่ 2 วัน</p>`;
 const W=320,H=90,x=i=>8+i*(W-16)/(ks.length-1),y=v=>H-8-(v/100)*(H-16);const line=key=>ks.map((k,i)=>`${i?"L":"M"}${x(i).toFixed(1)} ${y(key=="P"?h[k].P:h[k][key]/BP[key].full*100).toFixed(1)}`).join("");
 return `<svg viewBox="0 0 ${W} ${H}" class="trend"><line x1="8" x2="${W-8}" y1="${y(60)}" y2="${y(60)}" class="g60"/><path d="${line("a")}" style="stroke:${BP.a.c}"/><path d="${line("e")}" style="stroke:${BP.e.c}"/><path d="${line("l")}" style="stroke:${BP.l.c}"/><path d="${line("P")}" class="tp"/></svg>
 <div class="row k" style="gap:12px"><span><i class="lg" style="background:var(--pri)"></i>โอกาสผ่านทั้ง 3 วิชา</span><span><i class="lg" style="background:${BP.a.c}"></i>คิดฯ %</span><span><i class="lg" style="background:${BP.e.c}"></i>อังกฤษ %</span><span><i class="lg" style="background:${BP.l.c}"></i>ข้าราชการ %</span><span>เส้นประ = 60%</span></div>`}
XR.coach=()=>{const g=goToday(),{P,M,pri}=g,dt=doneToday(),h=LS.get("pred",{}),ks=Object.keys(h).sort(),prev=ks.length>1?h[ks[ks.length-2]]:null;snapPred();
 const delta=prev?((P.all*100)-prev.P):null;
 $("#app").innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">วิเคราะห์ตัวเองและแผน</h2>${delta!=null?`<span class="chip2 ${delta>=0?"good":"low"}">${delta>=0?"ดีขึ้น":"ลดลง"} ${Math.abs(delta).toFixed(1)}% จากครั้งก่อน</span>`:""}</div>
 <div class="gauges">${gauge(P.all,"โอกาสผ่านครบ 3 วิชา")}${["a","e","l"].map(s=>gauge(P[s].pr,BP[s].n+" · คาด "+Math.round(P[s].score)+"/"+BP[s].full)).join("")}</div>
 <p class="k" style="margin:8px 0 0">คำนวณจากทุกข้อที่ทำในเว็บ (ข้อใหม่มีน้ำหนักมากกว่าข้อเก่า ครึ่งหนึ่งทุก 3 สัปดาห์) รวมกับคะแนนสอบจริงและผลที่จดไว้หลังสอบ แล้วจำลองการสอบตามจำนวนข้อจริงของแต่ละหัวข้อ ยิ่งฝึกมาก ค่ายิ่งแม่น</p></div>
 ${syCode()?"":`<div class="card note">ข้อมูลยังไม่ซิงค์ระหว่างมือถือกับ iPad <a href="#more">ตั้งค่าซิงค์</a> เพื่อให้วิเคราะห์จากการฝึกทุกเครื่องรวมกัน</div>`}<div class="card"><h2>วันสอบของฉัน</h2><div class="row"><select onchange="setExam(this.value)"><option value="">เลือกรอบสอบ</option>${examOpts().map(([d,n])=>`<option value="${d}" ${examDate()==d?"selected":""}>${n}</option>`).join("")}</select><span class="k">หรือ</span><input type="date" value="${examDate()||""}" onchange="setExam(this.value)"></div>
 ${g.left!=null?`<div class="cdline"><b>${g.left}</b><span>วันก่อนสอบ</span><em>${esc(g.phase)}</em></div>`:`<p class="k">${g.phase}</p>`}</div>
 <div class="card"><h2>แผนวันนี้</h2><div class="plan">${g.tasks.map(t=>{const d=dt[t.k]||0;return `<a class="pln ${d>=t.target?"done":""}" href="#${TOPIC_GO[t.k].endsWith("%3A")?TOPIC_GO[t.k]+(1+Object.keys(st.sets).filter(x=>x.startsWith("g:"+TOPIC_GO[t.k].split("%3A")[1]+":")).length):TOPIC_GO[t.k]}"><b>${esc(t.name)}</b><span>${Math.min(d,t.target)}/${t.target} ข้อ</span>${bar(Math.min(d,t.target),t.target,null,"var(--pri)")}</a>`}).join("")}
  <a class="pln" href="#vocab"><b>คำศัพท์ใหม่</b><span>${g.vPer} คำ + ทบทวนคำที่ถึงรอบ</span></a>
  ${g.mock?`<a class="pln hot" href="#mock"><b>สอบจำลอง</b><span>${g.left!=null&&g.left<=7?"ฉบับเต็ม จับเวลาเหมือนจริง":"ครึ่งชุด"}</span></a>`:""}
  <a class="pln" href="#review"><b>ทวนข้อที่ผิด</b><span>${st.wrong.length+st.wrongGen.length} ข้อค้างทวน</span></a></div>
  <p class="k" style="margin:10px 0 0">ระบบเลือกหัวข้อจากจุดที่เพิ่มโอกาสผ่านได้มากที่สุด (จำนวนข้อในข้อสอบจริง × ส่วนที่ยังพลาด × วิชาที่ยังเสี่ยง) แผนเปลี่ยนเองทุกวันตามผลฝึก</p></div>
 <div class="card"><h2>พัฒนาการ</h2>${trendSVG()}</div>
 ${["a","e","l"].map(s=>{const B=BP[s];return `<div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${B.n}</h2><span class="k">คาด ${P[s].mu.toFixed(1)}/${B.items} ข้อ · ผ่าน ${B.pass} ข้อ · เป้าแนะนำ ${B.goal} ข้อ</span></div>
  <div class="tp2">${Object.entries(B.T).map(([k,[nm,n]])=>{const m=M[k];return `<a class="tpr" href="#${TOPIC_GO[k].endsWith("%3A")?TOPIC_GO[k]+"1":TOPIC_GO[k]}"><span class="tn">${esc(nm)}<em>${n} ข้อในข้อสอบ</em></span><span class="tb"><i class="${m.n?tone(m.p):"none"}" style="width:${m.n?pct(m.p):0}%"></i></span><b class="${m.n?tone(m.p):"none"}">${m.n?pct(m.p):0}%</b><em class="tc">${(()=>{const tg=tgtOf(s,k),exp=n*m.p,ok=exp>=tg-.05,mp=MINPRACT(k);if(!m.n)return `ยังไม่ได้ฝึก · เป้า ${tg}/${n} ข้อ · ควรฝึกอย่างน้อย ${mp} ข้อ (ค่าตั้งต้น ${pct(m.p)}% จาก${PRIOR_NOTE[k]?"ผลสอบที่จดไว้":"คะแนนสอบล่าสุด"} ใช้คำนวณโอกาสผ่านไปก่อน)`;return `เป้า ${tg}/${n} ข้อ · คาดได้ ${exp.toFixed(1)} ${ok?"<b class=ok>ถึงเป้า</b>":"<b class=bad>ยังไม่ถึง</b>"} · ฝึกแล้ว ${m.n}/${mp} ข้อ ${m.n>=mp?"<b class=ok>ฝึกพอ</b>":"<b class=mid>ฝึกอีก "+(mp-m.n)+"</b>"}${m.n7?` · 7 วันล่าสุด ${Math.round(m.ok7/m.n7*100)}%`:""}`})()}</em></a>`}).join("")}</div></div>`}).join("")}
 <div class="card"><h2>ลำดับที่ควรเน้น</h2><ol class="pri">${pri.slice(0,6).map(x=>`<li><b>${esc(x.name)}</b> <span class="k">${BP[x.s].n} · แม่น ${pct(x.p)}% · ถ้าแม่นถึง 85% ได้เพิ่มราว ${(x.n*Math.max(0,.85-x.p)).toFixed(1)} ข้อ</span></li>`).join("")}</ol></div>`};
// การ์ดย่อบนหน้าแรก
function coachCard(){try{const g=goToday(),dt=doneToday();snapPred();return `<a class="card coachc" href="#coach"><div class="cc1">${gauge(g.P.all,"โอกาสผ่าน")}</div><div class="cc2"><b>${g.left!=null?`อีก ${g.left} วันสอบ`:"ตั้งวันสอบเพื่อรับแผนรายวัน"}</b><span class="k">วันนี้เน้น: ${g.tasks.map(t=>`${esc(t.name)} ${Math.min(dt[t.k]||0,t.target)}/${t.target}`).join(" · ")}</span><span class="k">แตะเพื่อดูวิเคราะห์และแผนเต็ม</span></div></a>`}catch(e){return ""}}
// ---------- ติดตั้งเป็นแอป ----------
let _bip=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();_bip=e});
const isApp=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone;
window.doInstall=async()=>{if(_bip){_bip.prompt();await _bip.userChoice;_bip=null;route()}};
function installCard(){if(isApp())return `<div class="card note">กำลังใช้งานแบบแอปอยู่ ข้อมูลทั้งหมดเก็บในแอปนี้</div>`;const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1);
 return `<div class="card inst"><h2>ติดตั้งเป็นแอปบนหน้าจอ</h2>${_bip?`<button class="btn p" onclick="doInstall()">ติดตั้งแอป</button>`:""}
 <ol><li>${ios?"เปิดเว็บนี้ใน <b>Safari</b>":"เปิดเว็บนี้ใน <b>Chrome</b>"}</li><li>${ios?"แตะปุ่ม <b>แชร์</b> (สี่เหลี่ยมมีลูกศรชี้ขึ้น) มุมขวาบนบน iPad หรือด้านล่างบน iPhone":"แตะเมนู <b>⋮</b> มุมขวาบน"}</li><li>เลือก <b>${ios?"เพิ่มไปยังหน้าจอโฮม":"ติดตั้งแอป / เพิ่มลงในหน้าจอหลัก"}</b> แล้วกด <b>เพิ่ม</b></li><li>เปิดจากไอคอน "ติว ก.พ." จะเต็มจอเหมือนแอป ไม่มีแถบเว็บ และเปิดได้แม้ออฟไลน์ (ยกเว้นวิดีโอ)</li></ol>
 <p class="k" style="margin:0">หมายเหตุ: แอปที่ติดตั้งบน iPhone/iPad แยกพื้นที่เก็บข้อมูลจาก Safari ถ้าเคยฝึกใน Safari มาก่อน ใช้ปุ่ม "สำรองข้อมูล" ด้านล่างเพื่อย้ายประวัติ</p>
 <div class="row" style="margin-top:10px"><button class="btn" onclick="exportData()">สำรองข้อมูล (ดาวน์โหลดไฟล์)</button><label class="btn">นำเข้าข้อมูล<input type="file" accept=".json,application/json" hidden onchange="importData(this)"></label></div></div>`}
window.exportData=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith("kp_"))o[k]=localStorage.getItem(k)}const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"}));a.download="kp-backup-"+today()+".json";document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500)};
window.importData=async inp=>{const f=inp.files[0];if(!f)return;try{const o=JSON.parse(await f.text());let n=0;for(const k in o)if(k.startsWith("kp_")){localStorage.setItem(k,o[k]);n++}alert("นำเข้า "+n+" รายการแล้ว");location.reload()}catch(e){alert("ไฟล์ไม่ถูกต้อง")}};
