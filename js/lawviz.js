// ผังรวมกฎหมาย: สายบังคับบัญชาจากนายกฯ ถึงนายอำเภอ ใครมาจากไหน ใครแทนใคร กฎหมายฉบับไหนคุมเรื่องอะไร
// ภาพบุคคลและสถานที่จาก Wikimedia Commons (สัญญาอนุญาตให้นำไปใช้ได้ แสดงเครดิตทุกภาพ) ตรวจผู้ดำรงตำแหน่งล่าสุด ธ.ค. 2569
const CM=f=>"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width=360";
const CL=f=>"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(f.replace(/ /g,"_"));
const PP={
 anutin:["อนุทิน ชาญวีรกูล","Anutin Charnvirakul September 2026 (cropped).jpg","Jonathan Mazin · CC BY-SA 4.0"],
 phiphat:["พิพัฒน์ รัชกิจประการ","Phiphat Ratchakitprakarn 피팟 라차킷프라칸 20230707.jpg","Gyeonggi News · KOGL Type 1"],
 songsak:["ทรงศักดิ์ ทองศรี","Songsak Thongsri.jpg","NEWS RAYONG ONLINE · CC BY 3.0"],
 ekniti:["เอกนิติ นิติทัณฑ์ประภาศ","Ekniti Nitithanprapas 2026.jpg","WIPO · CC BY 4.0"],
 sihasak:["สีหศักดิ์ พวงเกตุแก้ว","Sihasak Phuangketkeow 2026.jpg","BMEIA · CC BY 4.0"],
 suphajee:["ศุภจี สุธรรมพันธุ์","Suphajee Suthumpun 28-05-2026.jpeg","WIPO · CC BY 4.0"],
 pakorn:["ปกรณ์ นิลประพันธ์","ปกรณ์ นิลประพันธ์.jpg","MGR Online · CC BY-SA 4.0"],
 yodchanan:["ยศชนัน วงศ์สวัสดิ์","Yodchanan Wongsawat in June 2026.jpg","EC Audiovisual · CC BY 4.0"],
 phonphi:["พลพีร์ สุวรรณฉวี","พลพีร์ สุวรรณฉวี.jpg","MGR Online · CC BY 3.0"],
 jet:["เจเศรษฐ์ ไทยเศรษฐ์",null],
 worasit:["วรศิษฎ์ เลียงประสิทธิ์",null],
 atsit:["อรรษิษฐ์ สัมพันธรัตน์","อรรษิษฐ์ สัมพันธรัตน์.jpg","DMPm1 · CC BY-SA 4.0"],
 narucha:["นฤชา โฆษาศิวิไลซ์",null]};
const PLACE={
 govhouse:["ทำเนียบรัฐบาล (ตึกไทยคู่ฟ้า)","ThaiKhufah, Government House of Thailand.jpg","Abhichartt · CC BY-SA 4.0"],
 moi:["กระทรวงมหาดไทย","Ministry of Interior Building (Thailand) 01.JPG","あばさー · สาธารณสมบัติ"],
 hall:["ศาลากลางจังหวัด (ตัวอย่าง: สุราษฎร์ธานี)","Surat Thani provincial hall.jpg","Ahoerstemeier · CC BY-SA 3.0"],
 amphoe:["ที่ว่าการอำเภอ (ตัวอย่าง: เมืองอ่างทอง)","Ang Thong (2024) - ที่ว่าการอำเภอเมืองอ่างทอง.jpg","Chainwit. · CC BY 4.0"]};
const ORG_CHECKED="ธ.ค. 2569";
const avaSVG=c=>`<svg viewBox="0 0 64 72" class="ofimg"><rect width="64" height="72" fill="${c}22"/><circle cx="32" cy="26" r="13" fill="#f6d7bf" stroke="#3b2f1e" stroke-width="1.5"/><path d="M19 21c2-9 24-9 26 0-6-4-20-4-26 0z" fill="#3b2f1e"/><path d="M10 72c0-17 10-25 22-25s22 8 22 25z" fill="${c}"/></svg>`;
function face(k,c,big){const p=PP[k];return `<figure class="of ${big?"big":""}" style="--c:${c}">${p[1]?`<a href="${CL(p[1])}" target="_blank" rel="noopener" title="${esc(p[2])}"><img class="ofimg" loading="lazy" src="${CM(p[1])}" alt="${esc(p[0])}"></a>`:avaSVG(c)}<figcaption>${esc(p[0])}</figcaption></figure>`}
function place(k,c){const p=PLACE[k];return `<a class="opl" style="--c:${c}" href="${CL(p[1])}" target="_blank" rel="noopener" title="${esc(p[2])}"><img loading="lazy" src="${CM(p[1])}" alt="${esc(p[0])}"><span>${esc(p[0])}</span></a>`}
const chip=(t,c)=>`<span class="ochip" style="--c:${c||"var(--pri)"}">${t}</span>`;
function orgRow(o){return `<div class="orow" style="--c:${o.c}"><div class="olvl"><b>${o.t}</b>${o.from?`<span class="ofrom">มาจาก: ${o.from}</span>`:""}</div>
 <div class="omain">${o.place?place(o.place,o.c):""}<div class="ofaces">${o.faces}</div></div>
 <div class="onote">${o.duty?`<div><span class="olb">หน้าที่</span>${o.duty}</div>`:""}${o.act?`<div class="oact"><span class="olb">ไม่อยู่ ใครแทน</span>${o.act}</div>`:""}${o.law?`<div class="olaw">${o.law}</div>`:""}</div></div>`}
function orgChartHTML(){const R="#e0607e",B="#3b6fd9",G="#2f9e7a",O="#e8964a";
 const rows=[
 {t:"นายกรัฐมนตรี",c:R,from:"สภาผู้แทนราษฎรลงมติเลือก แล้วพระมหากษัตริย์ทรงแต่งตั้ง",place:"govhouse",faces:face("anutin",R,1)+`<span class="onote2">ควบ รมว.มหาดไทย</span>`,
  duty:"หัวหน้ารัฐบาล กำกับการบริหารราชการแผ่นดิน มอบหมายรองนายกฯ กำกับกระทรวง บังคับบัญชาข้าราชการฝ่ายบริหาร (ม.11)",act:"<b>รองนายกฯ</b> · หลายคนหรือไม่มี ⇒ <b>ครม.</b> มอบหมาย (ม.41)",
  law:chip("ผู้รักษาการ พ.ร.บ.ระเบียบบริหาร · วิ.ปกครอง · ละเมิด · จริยธรรม · พ.ร.ฎ.บ้านเมืองที่ดี",R)+chip("ประธาน ก.ม.จ. (จริยธรรม ม.8)",R)},
 {t:"รองนายกรัฐมนตรี (7 คน)",c:R,from:"นายกฯ เสนอ พระมหากษัตริย์ทรงแต่งตั้ง",faces:["phiphat","songsak","ekniti","sihasak","suphajee","pakorn","yodchanan"].map(k=>face(k,R)).join(""),
  duty:"กำกับกระทรวงตามที่นายกฯ มอบหมาย (ม.11)",act:"เป็นคนแทนนายกฯ ลำดับแรก"},
 {t:"รัฐมนตรีว่าการ / ช่วยว่าการ กระทรวงมหาดไทย",c:R,from:"ฝ่ายการเมือง มาและไปตามรัฐบาล",place:"moi",faces:face("anutin",R)+face("phonphi",R)+face("jet",R)+face("worasit",R),
  duty:"รมว. รับผิดชอบนโยบายของกระทรวง",act:"ไม่มี รมว. ⇒ <b>รมช.</b> · หลายคนหรือไม่มี ⇒ <b>ครม.</b> มอบหมาย (ม.42)",law:chip("ประมวลจริยธรรมของข้าราชการการเมือง: ครม. เป็นผู้ทำ (จริยธรรม ม.6)",R)},
 {sep:1},
 {t:"ปลัดกระทรวงมหาดไทย",c:B,from:"ข้าราชการพลเรือนสามัญ (ข้าราชการประจำ)",faces:face("atsit",B,1),
  duty:"ควบคุมราชการประจำในกระทรวง แปลงนโยบายเป็นแผน (ม.21)",act:"<b>รองปลัด</b> · ไม่มี ⇒ รมว. แต่งตั้งข้าราชการไม่ต่ำกว่าอธิบดี (ม.44)",law:chip("ประมวลจริยธรรมข้าราชการพลเรือน: ก.พ. เป็นผู้ทำ (จริยธรรม ม.6)",B)},
 {t:"อธิบดีกรมการปกครอง",c:B,from:"ข้าราชการพลเรือนสามัญ",faces:face("narucha",B,1),
  duty:"บังคับบัญชาข้าราชการในกรม รับผิดชอบงานของกรม (ม.32)",act:"<b>รองอธิบดี</b> · หลายคน ⇒ ปลัดกระทรวงแต่งตั้ง (ม.46)"},
 {t:"ผู้ว่าราชการจังหวัด",c:G,from:"ข้าราชการพลเรือน สังกัดกระทรวงมหาดไทย (ม.54)",place:"hall",faces:"",
  duty:"หัวหน้าบังคับบัญชาราชการส่วนภูมิภาคในจังหวัด ประธานคณะกรมการจังหวัด (ม.53, 54)",act:"<b>รอง ผวจ. → ผู้ช่วย ผวจ. → ปลัดจังหวัด</b> → หัวหน้าส่วนราชการประจำจังหวัด (ม.56)",law:chip("จังหวัด = นิติบุคคล ตั้ง/ยุบด้วย พ.ร.บ. (ม.52)",G)},
 {t:"นายอำเภอ",c:G,from:"ข้าราชการพลเรือน สังกัดกระทรวงมหาดไทย (ม.62)",place:"amphoe",faces:"",
  duty:"หัวหน้าปกครองบังคับบัญชาข้าราชการในอำเภอ (ม.62, 65)",law:chip("อำเภอ ไม่เป็นนิติบุคคล ตั้ง/ยุบด้วย พ.ร.ฎ. (ม.61)",G)}];
 return `<div class="card org"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 style="margin:0">ผังรวม: ใครมาจากไหน ใครแทนใคร กฎหมายคุมอะไร</h2><p class="k" style="margin:4px 0 0">ตัวอย่างสายกระทรวงมหาดไทย ผู้ดำรงตำแหน่งตรวจล่าสุด ${ORG_CHECKED} · เลขมาตราเป็นของ พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน เว้นแต่ระบุ · แตะภาพเพื่อดูเครดิต</p></div><a class="btn" href="#read/sum-law">ชีทสรุป PDF</a></div>
 <div class="olegend">${chip("ฝ่ายการเมือง",R)}${chip("ส่วนกลาง (ข้าราชการประจำ)",B)}${chip("ส่วนภูมิภาค",G)}<span class="k">รักษาราชการแทน = ตำแหน่งว่าง/ทำงานไม่ได้ แทนได้ทุกเรื่อง · ปฏิบัติราชการแทน = มอบอำนาจเป็นหนังสือ ทำได้เฉพาะเรื่องที่มอบ (ม.38) · ทั้งสองแบบมีอำนาจเท่าผู้ที่ตนแทน (ม.48)</span></div>
 ${rows.map(o=>o.sep?`<div class="osep"><span>ฝ่ายการเมือง มาตามรัฐบาล</span><i></i><span>ข้าราชการประจำ อยู่ตามสายบังคับบัญชา</span></div>`:orgRow(o)).join(`<div class="oarr"></div>`)}
 <div class="oall"><b>ทุกคนในผังเมื่อทำงาน</b><div class="oallg">${[
  ["วิ.ปกครอง","ออกคำสั่งให้ประชาชน ⇒ ประชาชนอุทธรณ์ต่อ<b>ผู้ทำคำสั่ง</b>ภายใน 15 วัน (ม.44)",B],
  ["ละเมิด","ทำเสียหายในหน้าที่ ⇒ ผู้เสียหายฟ้อง<b>หน่วยงาน</b> ฟ้องตัวคนไม่ได้ (ม.5) · ไล่เบี้ยเฉพาะจงใจหรือประมาทร้ายแรง (ม.8)",O],
  ["บ้านเมืองที่ดี","ประชาชนถาม ⇒ ส่วนราชการตอบภายใน 15 วัน (ม.38) · ยึดประชาชนเป็นศูนย์กลาง",G],
  ["จริยธรรม","ทุกคนต้องยึดมาตรฐาน 7 ประการ (ม.5)",R],
  ["อาญา","ทุกคนเป็น<b>เจ้าพนักงาน</b> ทุจริตหรือมิชอบผิด ม.147–166 (รับสินบน ม.149 ถึงประหารชีวิต)","#8a63d2"]].map(([h,t,c])=>`<div style="--c:${c}"><b>${h}</b><span>${t}</span></div>`).join("")}</div></div></div>`}

// วางผังรวมไว้บนสุดของแท็บ "กฎหมายภาพรวม" ในผังความรู้
{const _rm=R.map;R.map=k=>{_rm(k);if(!k||k=="law"){const mm=$("#app .mmwrap");const d=document.createElement("div");d.innerHTML=orgChartHTML();const at=mm?mm.closest(".card")||mm:$("#app").firstElementChild;at.before(d.firstElementChild)}}}
