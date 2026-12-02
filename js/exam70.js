// แบบจำลองข้อสอบคิดวิเคราะห์ปี 70
// จำนวนข้อต่อหัวข้อ: ตามโครงข้อสอบจริงที่ผู้ใช้จดไว้หลังสอบ (BP.a ใน coach.js)
// สัดส่วนแบบโจทย์ในแต่ละหัวข้อ: นับจากข้อสอบรายปี 59–69 ที่ผู้สอบจำมา 705 ข้อ ถ่วงน้ำหนัก ปี 69 ×3 · ปี 67–68 ×2 · ก่อนหน้า ×1
// [ชื่อแบบ, % , ตัวสร้างโจทย์, ชนิดย่อย]  ตัวสร้างเป็น null = ใช้โจทย์จากคลัง
const SN70=GEN.s70.types,SW70=GEN.s70.w;
const P70={
 series:{d:176,P:Object.keys(SW70).map(k=>[SN70[k],SW70[k],"s70",k])},
 math:{d:281,P:[["โจทย์ปัญหาจำนวน สมการ แจกของ",22,"mword",[0,1,2,3,4]],["ร้อยละ กำไร ขาดทุน ลดราคา",18,"percent"],["คำนวณตรง (เศษส่วน ลำดับการคำนวณ ราก)",14,"qcalc"],["ความเร็ว ระยะทาง เวลา ค่าเฉลี่ย",14,"word"],["อายุ อัตราส่วน งาน ดอกเบี้ย",13,"math"],["โอเปอเรชัน (นิยาม ∗)",7,"op"],["ความน่าจะเป็น การนับ",4,"mword",[5,6]],["เรขาคณิต พื้นที่",3,null]]},
 table:{d:13,P:[["อ่านตาราง/กราฟ แล้วคิดร้อยละ อัตราส่วน ผลต่าง",100,"table"]]},
 symbol:{d:61,P:[["ข้อสรุป 2 ข้อ ตอบ 1–4 เงื่อนไขมีบวก/คูณ",55,"sym2"],["เรียงมากน้อยธรรมดา",30,"symbol"],["ข้อสรุปเดียว จริง/เท็จ/ไม่แน่ชัด",15,"sym1"]]},
 verbal:{d:11,P:[["คนกับคุณสมบัติ ทุก/บาง/ไม่มี และการเรียงลำดับ",100,"verbal"]]},
 analogy:{d:113,P:[["คู่คำ  A : B :: ? : ?",68,"ana","pair"],["หาคำเดียว  A : B :: C : ?",32,"ana","single"]]},
 order:{d:13,P:[["ย่อหน้ามีหัวเรื่อง เรียง (1)–(4)",100,"ord70"]]},
 reading:{d:34,P:[["ใจความสำคัญ / สรุป",44,null],["ความหมายคำ รายละเอียด",38,null],["จุดประสงค์ น้ำเสียง ทัศนะ",18,null]]}};
const CONF70=n=>n>=100?["ข้อมูลแน่น","ok"]:n>=30?["ข้อมูลพอใช้","mid"]:["ข้อมูลน้อย คนจำมาได้น้อย","low"];
Object.assign(GENKEY,{s70:"series",op:"math",qcalc:"math",mword:"math",ana:"analogy",ord70:"order"});
DT.series.g=["s70","s70","series"];DT.math.g=["op","qcalc","mword","percent","word","math"];DT.analogy.g=["ana"];DT.order.g=["ord70"];

// สร้างโจทย์ 1 ข้อจากแบบ (id ขึ้นต้น gen-<ตัวสร้าง>- เพื่อให้โค้ชนับเข้าหัวข้อได้)
function g70(key,type){const seed=(Math.random()*4294967296)>>>0,G=GEN[key],o=G.make(rngOf(seed),type);return Object.assign({id:`gen-${key}-y${seed}-0`,s:G.s,t:G.t,gen:1},o)}
const wpick70=P=>{const t=P.reduce((a,p)=>a+p[1],0);let x=Math.random()*t;for(const p of P){x-=p[1];if(x<0)return p}return P[0]};
function item70(k,p,used){const pat=p||wpick70(P70[k].P);if(pat[2])return g70(pat[2],pat[3]);
 const seen=new Set(st.log.map(r=>r.id)),c=dBank(k).filter(q=>!used.has(q.id));const pick=mix(c.filter(q=>!seen.has(q.id)))[0]||mix(c)[0];
 return pick||(DT[k].g.length?g70(DT[k].g[0]):null)}
// ชุด 50 ข้อตามแบบจำลอง เรียงตามวิชา คำนวณ → เหตุผล → ภาษา
function build70(){const used=new Set(),out=[];for(const k of ["series","math","table","symbol","verbal","analogy","order","reading"]){const n=BP.a.T[k][1];for(let i=0;i<n;i++){const q=item70(k,null,used);if(q){used.add(q.id);out.push(q)}}}
 const ord={calc:0,logic:1,thai:2};return out.map((q,i)=>[q,i]).sort((a,b)=>(ord[a[0].s]-ord[b[0].s])||(a[1]-b[1])).map(x=>shuf(x[0]))}
MOCKS.y70={n:"คิดวิเคราะห์แนวปี 70",q:50,min:90,mix:{calc:15,logic:20,thai:15,eng:0,law:0}};
const _bm70=buildMock;buildMock=function(mode){return mode=="y70"?build70():_bm70(mode)};

window.prac70=(k,i)=>{const p=P70[k].P[i],used=new Set(),list=[];for(let j=0;j<10;j++){const q=item70(k,p,used);if(!q)break;used.add(q.id);list.push(q)}
 if(!list.length)return;P={id:"custom",title:`แนวปี 70: ${p[0]}`,list:list.map(shuf),i:0,ok:0,ans:[],el:0,t0:Date.now(),drill:k,extra:0};location.hash="set/custom";if(location.hash=="#set/custom")route()};

R.exam70=()=>{const M_=mastery(),T=BP.a.T,tot=Object.values(P70).reduce((a,x)=>a+x.d,0);
 const card=k=>{const X=P70[k],sum=X.P.reduce((a,p)=>a+p[1],0),[cl,cc]=CONF70(X.d),m=M_[k];
  return `<div class="card e70"><div class="e70h"><div><h3>${esc(T[k][0])}</h3><span class="k">ออก ${T[k][1]} ข้อ · ความแม่นตอนนี้ ${Math.round(m.p*100)}% · <span class="e70c ${cc}">${cl} (${X.d} ข้อ)</span></span></div><b class="e70n">${T[k][1]}</b></div>
  <div class="e70p">${X.P.map((p,i)=>{const pc=Math.round(p[1]/sum*100);return `<div class="e70r"><div class="e70t"><span>${esc(p[0])}</span><em>${pc}%</em></div><div class="e70b"><i style="width:${pc}%"></i></div>${p[2]||dBank(k).length?`<button class="btn sm" onclick="prac70('${k}',${i})">ฝึก 10 ข้อ</button>`:`<span class="k sm">ยังไม่มีโจทย์</span>`}</div>`}).join("")}</div></div>`};
 $("#app").innerHTML=`<div class="card dhero"><h2 style="margin:0 0 6px">แนวข้อสอบคิดวิเคราะห์ ปี 70</h2>
 <p class="k" style="margin:0">แบบจำลองจากข้อสอบที่ผู้สอบจำมา ปี 59–69 รวม ${tot} ข้อ ให้น้ำหนักปี 69 มากสุด จำนวนข้อต่อหัวข้อใช้ตามที่คุณจดหลังสอบ</p>
 <p class="k" style="margin:6px 0 0">ไม่ใช่ข้อสอบจริง ก.พ. ไม่เปิดเผยข้อสอบ แต่ "แบบโจทย์" แต่ละรอบค่อนข้างนิ่ง ฝึกให้ครบทุกแบบตามสัดส่วนนี้</p>
 <div class="row" style="margin-top:12px"><button class="btn p" onclick="startMock('y70')">สอบจำลองแนวปี 70 · 50 ข้อ 90 นาที</button><a class="btn" href="#drill">ติวเข้มทีละหัวข้อ</a></div></div>
 <div class="hsec"><h3>คำนวณ (15 ข้อ)</h3></div>${["series","math","table"].map(card).join("")}
 <div class="hsec"><h3>เหตุผล (20 ข้อ)</h3></div>${["symbol","verbal","analogy"].map(card).join("")}
 <div class="hsec"><h3>ภาษา (15 ข้อ)</h3></div>${["order","reading"].map(card).join("")}
 <div class="card"><p class="k" style="margin:0">หัวข้อที่ "ข้อมูลน้อย" (ตาราง เงื่อนไขภาษา เรียงข้อความ) เพราะคนจำข้อสอบส่วนนี้มาได้น้อย ไม่ได้แปลว่าออกน้อย จำนวนข้อยังออกตามโครงข้อสอบ</p></div>`};

if(!PAGES.some(p=>p[0]=="exam70"))PAGES.splice(3,0,["exam70","แนวข้อสอบปี 70"]);
IC.exam70='<path d="M9 3h6l1 3h3v15H5V6h3z"/><path d="M9 12l2 2 4-4"/>';PCOL.exam70="#7a64ee";
