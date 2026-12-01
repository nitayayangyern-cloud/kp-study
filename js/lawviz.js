// ผังความรู้กฎหมายแบบมีภาพ: ทุกฉบับเป็นผังเดียว (เส้นโยงจากชื่อกฎหมาย → หัวข้อพร้อมภาพ → เนื้อหาที่ไฮไลต์ตัวเลข)
// + ผังรวมคน: ใครมาจากไหน ใครแทนใคร ราชการการเมือง/ประจำ/ท้องถิ่น
// ภาพทั้งหมดจาก Wikimedia Commons (สัญญาอนุญาตให้นำไปใช้ได้ แตะภาพเพื่อดูเครดิต) ผู้ดำรงตำแหน่งตรวจล่าสุด ธ.ค. 2569
const CM=f=>"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width=360";
const CL=f=>"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(f.replace(/ /g,"_"));
const lmk=s=>esc(s).replace(/==(.+?)==/g,"<mark>$1</mark>");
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
 jet:["เจเศรษฐ์ ไทยเศรษฐ์","เจเศรษฐ์ ไทยเศรษฐ์.jpg","MGR Online · CC BY 3.0"],
 worasit:["วรศิษฎ์ เลียงประสิทธิ์","Worasit Liangprasit.jpg","MGR Online · CC BY 3.0"],
 atsit:["อรรษิษฐ์ สัมพันธรัตน์","อรรษิษฐ์ สัมพันธรัตน์.jpg","DMPm1 · CC BY-SA 4.0"],
 narucha:["นฤชา โฆษาศิวิไลซ์",null],
 chadchart:["ชัชชาติ สิทธิพันธุ์","Chadchart Sittipunt October 2023 (cropped).jpg","NSTDA Channel · CC BY 3.0"],
 poramet:["ปรเมศวร์ งามพิเชษฐ์",null]};
const PLACE={
 parliament:["รัฐสภา (สัปปายะสภาสถาน)","Sappaya-Sapasathan (cropped).jpg","Supanut Arunoprayote · CC BY 4.0"],
 govhouse:["ทำเนียบรัฐบาล","ThaiKhufah, Government House of Thailand.jpg","Abhichartt · CC BY-SA 4.0"],
 moi:["กระทรวงมหาดไทย","Ministry of Interior Building (Thailand) 01.JPG","あばさー · สาธารณสมบัติ"],
 mof:["กระทรวงการคลัง","กระทรวงการคลัง มกราคม 2022.jpg","Chainwit. · CC BY-SA 4.0"],
 ocsc:["สำนักงาน ก.พ.","Office of the Civil Service Commission, Nonthaburi.jpg","Wutkh · CC BY 4.0"],
 court:["ศูนย์ราชการแจ้งวัฒนะ (ที่ตั้งศาลปกครอง)","Chaeng Watthana Government Complex1.jpg","gridkr · CC0"],
 gazette:["ราชกิจจานุเบกษา","Royal Government Gazette collection, National Library of Thailand, December 2024.jpg","Paul_012 · CC BY-SA 4.0"],
 mail:["ตู้ไปรษณีย์","Thai mailboxes.jpg","Lerdsuwa · CC BY-SA 3.0"],
 news:["หนังสือพิมพ์","Thai newspapers for sale at newsstand.jpg","Maksym Kozlenko · CC BY-SA 4.0"],
 prison:["เรือนจำกลางคลองเปรม","Klong Prem Central Prison , ครั้งหนึ่ง@เรือนจำกลางคลองเปรม - panoramio.jpg","::::=UT=:::: · CC BY-SA 3.0"],
 hall:["ศาลากลางจังหวัด (สุราษฎร์ธานี)","Surat Thani provincial hall.jpg","Ahoerstemeier · CC BY-SA 3.0"],
 amphoe:["ที่ว่าการอำเภอ (เมืองอ่างทอง)","Ang Thong (2024) - ที่ว่าการอำเภอเมืองอ่างทอง.jpg","Chainwit. · CC BY 4.0"],
 bkk:["ศาลาว่าการกรุงเทพมหานคร","Bangkok City Hall in December 2019.jpg","KrebsLovesFiesh · CC BY-SA 4.0"],
 pattaya:["ศาลาว่าการเมืองพัทยา","Pattaya City Hall.jpg","Andrijko Z. · CC BY-SA 4.0"]};
const ORG_CHECKED="ธ.ค. 2569";
const avaSVG=c=>`<svg viewBox="0 0 64 72" class="ofimg"><rect width="64" height="72" fill="${c}22"/><circle cx="32" cy="26" r="13" fill="#f6d7bf" stroke="#3b2f1e" stroke-width="1.5"/><path d="M19 21c2-9 24-9 26 0-6-4-20-4-26 0z" fill="#3b2f1e"/><path d="M10 72c0-17 10-25 22-25s22 8 22 25z" fill="${c}"/></svg>`;
function face(k,c,big){const p=PP[k];return `<figure class="of ${big?"big":""}" style="--c:${c}">${p[1]?`<a href="${CL(p[1])}" target="_blank" rel="noopener" title="${esc(p[2])}" onclick="event.stopPropagation()"><img class="ofimg" loading="lazy" src="${CM(p[1])}" alt="${esc(p[0])}"></a>`:avaSVG(c)}<figcaption>${esc(p[0])}</figcaption></figure>`}
function place(k,c){const p=PLACE[k];return `<a class="opl" style="--c:${c}" href="${CL(p[1])}" target="_blank" rel="noopener" title="${esc(p[2])}" onclick="event.stopPropagation()"><img loading="lazy" src="${CM(p[1])}" alt="${esc(p[0])}"><span>${esc(p[0])}</span></a>`}
const chip=(t,c)=>`<span class="ochip" style="--c:${c||"var(--pri)"}">${t}</span>`;

// ---------- ภาพประจำแต่ละหัวข้อของผัง ----------
// ค่าเป็นรายการ: "p:ที่" = ภาพสถานที่ · "f:คน" = ภาพคน
const GIMG={
 admin:{"ภาพรวม":["p:govhouse"],"ถ้า...ใครแทน (สถานการณ์)":["p:parliament","f:anutin","f:phiphat"],"ส่วนกลาง":["p:moi"],"สำนักนายกรัฐมนตรี":["p:govhouse"],"กรม และหน่วยงานพิเศษ":["f:atsit","f:narucha"],"มอบอำนาจ (ปฏิบัติราชการแทน)":[],"รักษาราชการแทน":["f:anutin","f:phonphi","f:atsit"],"ส่วนภูมิภาค":["p:hall","p:amphoe"],"ส่วนท้องถิ่น":["p:bkk","f:chadchart","p:pattaya"]},
 goodgov:{"ภาพรวม":["p:govhouse"],"คุ้มค่า และลดค่าใช้จ่าย":["p:mof"],"ลดขั้นตอน และอำนวยความสะดวก":["p:hall"],"ปรับปรุงภารกิจ":["p:gazette"]},
 adminproc:{"ภาพรวม":["p:court"],"นิยามที่ออกบ่อย (ม.5)":["p:gazette"],"อุทธรณ์ และพิจารณาใหม่":["p:court"],"บังคับทางปกครอง (คำสั่งให้ชำระเงิน)":["p:mof"],"การแจ้ง":["p:mail","p:news"]},
 tort:{"ใครรับผิด":["p:mof"],"อายุความ และระยะเวลา":["p:court"]},
 ethics:{"ภาพรวม":["p:ocsc"],"ใครทำประมวลจริยธรรม (ม.6)":["p:ocsc","p:govhouse"],"ก.ม.จ. (คณะกรรมการมาตรฐานทางจริยธรรม)":["f:anutin"]},
 crim:{"หลักแบ่งกลุ่ม":["p:prison"],"กลุ่มโทษหนัก 5–20 ปี หรือตลอดชีวิต ปรับ 1–4 แสน":["p:prison"]}};
function gImgs(k,h,c){const L=(GIMG[k]||{})[h]||[];if(!L.length)return "";return `<div class="gimgs">${L.map(x=>{const [t,id]=x.split(":");return t=="p"?place(id,c):face(id,c)}).join("")}</div>`}
const lleaf=(x,c)=>`<div class="mt"><div class="nd lf llf" style="--c:${c}">${lmk(x)}</div></div>`;
// ผังกฎหมายแต่ละฉบับ: ใช้เนื้อหาชุดเดียวกับ PDF (LSHEET) ทุกหัวข้อมีภาพ (ภาพจริงหรือไอคอน)
function lawTree(L,open){const S=LSHEET[L.k];return node(`<span class="lic" style="background:${L.c}22;color:${L.c}">${svgI(ICONS[L.k]||ICONS.all,18)}</span>${esc(L.s)}`,S.S.map(([h,items])=>node(`<span class="gph"><span class="gpt"><span style="color:${L.c}">${gIcon(h)}</span> ${esc(h)}</span>${gImgs(L.k,h,L.c)}</span>`,items.map(x=>lleaf(x,L.c)).join(""),"gp",open)).join(""),"lw",true)}

// ---------- ผังรวมคน ----------
function orgRow(o){return `<div class="orow" style="--c:${o.c}"><div class="olvl"><b>${o.t}</b><span class="otype">${o.type||""}</span>${o.from?`<span class="ofrom">มาจาก: ${o.from}</span>`:""}</div>
 <div class="omain">${o.place?place(o.place,o.c):""}<div class="ofaces">${o.faces||""}</div></div>
 <div class="onote">${o.duty?`<div><span class="olb">หน้าที่</span>${o.duty}</div>`:""}${o.act?`<div class="oact"><span class="olb">ไม่อยู่ ใครแทน</span>${o.act}</div>`:""}${o.law?`<div class="olaw">${o.law}</div>`:""}</div></div>`}
function orgChartHTML(){const R="#e0607e",B="#3b6fd9",G="#2f9e7a",O="#e8964a",P="#8a63d2";
 const rows=[
 {t:"รัฐสภา",type:"ฝ่ายนิติบัญญัติ",c:"#9a98ad",place:"parliament",duty:"สภาผู้แทนราษฎร<b>เลือกนายกฯ</b> ต้องได้เสียงเกินกึ่งหนึ่งของสภาผู้แทนฯ (รธน. ม.159)"},
 {t:"นายกรัฐมนตรี",type:"ข้าราชการการเมือง",c:R,from:"สภาผู้แทนราษฎรเลือก พระมหากษัตริย์ทรงแต่งตั้ง",place:"govhouse",faces:face("anutin",R,1)+`<span class="onote2">ควบ รมว.มหาดไทย</span>`,
  duty:"หัวหน้ารัฐบาล กำกับการบริหารราชการแผ่นดิน มอบหมายรองนายกฯ กำกับกระทรวง (ม.11)",act:"ไม่อยู่ ⇒ <b>รองนายกฯ</b> (ม.41) · <b>ตาย/พ้นตำแหน่ง</b> ⇒ ครม.พ้นทั้งคณะแต่อยู่ต่อจนมี ครม.ใหม่ รองนายกฯ รักษาราชการแทน (รธน. ม.167–168)",
  law:chip("ผู้รักษาการ พ.ร.บ.ระเบียบบริหาร · วิ.ปกครอง · ละเมิด · จริยธรรม · พ.ร.ฎ.บ้านเมืองที่ดี",R)+chip("ประธาน ก.ม.จ.",R)},
 {t:"รองนายกรัฐมนตรี (7 คน)",type:"ข้าราชการการเมือง",c:R,from:"นายกฯ เสนอ พระมหากษัตริย์ทรงแต่งตั้ง",faces:["phiphat","songsak","ekniti","sihasak","suphajee","pakorn","yodchanan"].map(k=>face(k,R)).join(""),
  duty:"กำกับกระทรวงตามที่นายกฯ มอบหมาย (ม.11)",act:"เป็นคนแทนนายกฯ ลำดับแรก หลายคน ครม.มอบหมาย"},
 {t:"รัฐมนตรีว่าการ / ช่วยว่าการ กระทรวงมหาดไทย",type:"ข้าราชการการเมือง",c:R,from:"มาและไปตามรัฐบาล",place:"moi",faces:face("anutin",R)+face("phonphi",R)+face("jet",R)+face("worasit",R),
  duty:"รมว. รับผิดชอบนโยบายของกระทรวง",act:"ไม่มี รมว. ⇒ <b>รมช.</b> · หลายคน/ไม่มี ⇒ <b>ครม.</b> มอบหมาย (ม.42)",law:chip("ประมวลจริยธรรมข้าราชการการเมือง: ครม. ทำ (จริยธรรม ม.6)",R)},
 {sep:1},
 {t:"ปลัดกระทรวงมหาดไทย",type:"ข้าราชการประจำ (ส่วนกลาง)",c:B,from:"ข้าราชการพลเรือนสามัญ",faces:face("atsit",B,1),
  duty:"ควบคุมราชการประจำในกระทรวง แปลงนโยบายเป็นแผน (ม.21)",act:"<b>รองปลัด</b> · ไม่มี ⇒ รมว. แต่งตั้งข้าราชการไม่ต่ำกว่าอธิบดี (ม.44)",law:chip("ประมวลจริยธรรมข้าราชการพลเรือน: ก.พ. ทำ (จริยธรรม ม.6)",B)+chip("ถ้า ครม.อยู่ต่อไม่ได้ ปลัดกระทรวงทำหน้าที่แทนรัฐมนตรี (รธน. ม.168)",B)},
 {t:"อธิบดีกรมการปกครอง",type:"ข้าราชการประจำ (ส่วนกลาง)",c:B,from:"ข้าราชการพลเรือนสามัญ",faces:face("narucha",B,1),
  duty:"บังคับบัญชาข้าราชการในกรม (ม.32) นายอำเภอและปลัดอำเภอสังกัดกรมนี้",act:"<b>รองอธิบดี</b> · หลายคน ⇒ ปลัดกระทรวงแต่งตั้ง (ม.46)"},
 {t:"ผู้ว่าราชการจังหวัด (76 จังหวัด)",type:"ข้าราชการประจำ (ส่วนภูมิภาค) แต่งตั้ง ไม่ได้เลือกตั้ง",c:G,from:"ข้าราชการพลเรือน สังกัดกระทรวงมหาดไทย (ม.54)",place:"hall",
  duty:"หัวหน้าบังคับบัญชาราชการส่วนภูมิภาคในจังหวัด ประธานคณะกรมการจังหวัด (ม.53–54)",act:"<b>รอง ผวจ. → ผู้ช่วย ผวจ. → ปลัดจังหวัด</b> → หัวหน้าส่วนราชการประจำจังหวัด (ม.56)",law:chip("จังหวัด = นิติบุคคล ตั้ง/ยุบด้วย พ.ร.บ. (ม.52)",G)},
 {t:"นายอำเภอ",type:"ข้าราชการประจำ (ส่วนภูมิภาค)",c:G,from:"ข้าราชการพลเรือน สังกัดกระทรวงมหาดไทย (ม.62)",place:"amphoe",
  duty:"หัวหน้าปกครองบังคับบัญชาข้าราชการในอำเภอ (ม.62, 65)",act:"ไม่มีตัว ⇒ ผู้ว่าฯ แต่งตั้งปลัดอำเภอผู้อาวุโส · ทำงานไม่ได้ ⇒ นายอำเภอแต่งตั้ง (ม.64)",law:chip("อำเภอ ไม่เป็นนิติบุคคล ตั้ง/ยุบด้วย พ.ร.ฎ. (ม.61)",G)}];
 const local=[["ผู้ว่าราชการกรุงเทพมหานคร","bkk","chadchart","ประชาชนชาว กทม. เลือกตั้ง (เลือกตั้งล่าสุด 28 มิ.ย. 2569)","บริหาร กทม. ซึ่งเป็นท้องถิ่นรูปแบบพิเศษ กทม. ไม่มีผู้ว่าราชการจังหวัดแบบส่วนภูมิภาค"],
  ["นายกเมืองพัทยา","pattaya","poramet","ประชาชนในเมืองพัทยาเลือกตั้ง (เลือกตั้งล่าสุด 28 มิ.ย. 2569)","บริหารเมืองพัทยา ท้องถิ่นรูปแบบพิเศษ อยู่ในจังหวัดชลบุรี"]];
 return `<div class="card org"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 style="margin:0">ผังรวม: ใครมาจากไหน ใครแทนใคร ราชการการเมือง ประจำ ท้องถิ่น</h2><p class="k" style="margin:4px 0 0">ตัวอย่างสายกระทรวงมหาดไทย ผู้ดำรงตำแหน่งตรวจล่าสุด ${ORG_CHECKED} · เลขมาตราเป็นของ พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน เว้นแต่ระบุ (รธน. = รัฐธรรมนูญ 2560) · แตะภาพเพื่อดูเครดิต</p></div><a class="btn" href="#read/sum-law">ชีทสรุป PDF</a></div>
 <div class="olegend">${chip("ข้าราชการการเมือง (มาตามรัฐบาล)",R)}${chip("ข้าราชการประจำ ส่วนกลาง",B)}${chip("ข้าราชการประจำ ส่วนภูมิภาค",G)}${chip("ท้องถิ่น (มาจากเลือกตั้ง)",O)}<span class="k">รักษาราชการแทน = ตำแหน่งว่าง/ทำงานไม่ได้ แทนได้ทุกเรื่อง · ปฏิบัติราชการแทน = มอบอำนาจเป็นหนังสือ ทำได้เฉพาะเรื่องที่มอบ (ม.38) · ทั้งสองแบบมีอำนาจเท่าผู้ที่ตนแทน (ม.48)</span></div>
 ${rows.map(o=>o.sep?`<div class="osep"><span>ข้าราชการการเมือง มาตามรัฐบาล</span><i></i><span>ข้าราชการประจำ อยู่ตามสายบังคับบัญชา</span></div>`:orgRow(o)).join(`<div class="oarr"></div>`)}
 <div class="osep"><span>ส่วนภูมิภาค (แต่งตั้ง)</span><i></i><span>ส่วนท้องถิ่น (เลือกตั้ง) ไม่อยู่ในสายบังคับบัญชาข้างบน</span></div>
 <div class="olocal">${local.map(([t,pl,f,from,duty])=>`<div class="orow" style="--c:${O}"><div class="olvl"><b>${t}</b><span class="otype">ฝ่ายบริหารท้องถิ่น มาจากเลือกตั้ง วาระ 4 ปี</span><span class="ofrom">มาจาก: ${from}</span></div><div class="omain">${place(pl,O)}<div class="ofaces">${face(f,O,1)}</div></div><div class="onote"><div><span class="olb">หน้าที่</span>${duty}</div></div></div>`).join("")}
 <div class="orow" style="--c:${O}"><div class="olvl"><b>นายก อบจ. · นายกเทศมนตรี · นายก อบต.</b><span class="otype">ฝ่ายบริหารท้องถิ่น มาจากเลือกตั้ง</span></div><div class="omain"><div class="ofaces"></div></div><div class="onote"><div><span class="olb">เทียบ</span>ผู้ว่าราชการจังหวัด = <b>แต่งตั้ง</b> เป็นข้าราชการประจำส่วนภูมิภาค · นายก อบจ. = <b>เลือกตั้ง</b> เป็นผู้บริหารท้องถิ่น ทั้งสองคนอยู่ในจังหวัดเดียวกันได้</div></div></div></div>
 <div class="oall"><b>ทุกคนในผังเมื่อทำงาน (กฎหมายอีก 5 ฉบับ)</b><div class="oallg">${[
  ["วิ.ปกครอง","ออกคำสั่งให้ประชาชน ⇒ ประชาชนอุทธรณ์ต่อ<b>ผู้ทำคำสั่ง</b>ภายใน 15 วัน (ม.44)",B,"court"],
  ["ละเมิด","ทำเสียหายในหน้าที่ ⇒ ฟ้อง<b>หน่วยงาน</b> ฟ้องตัวคนไม่ได้ (ม.5) ไม่สังกัดที่ใด ⇒ กระทรวงการคลัง",O,"mof"],
  ["บ้านเมืองที่ดี","ประชาชนถาม ⇒ ส่วนราชการตอบภายใน 15 วัน (ม.38)",G,"hall"],
  ["จริยธรรม","ทุกคนยึดมาตรฐาน 7 ประการ (ม.5) ก.พ. ทำประมวลให้ข้าราชการพลเรือน",R,"ocsc"],
  ["อาญา","ทุกคนเป็น<b>เจ้าพนักงาน</b> ทุจริตหรือมิชอบผิด ม.147–166 รับสินบน ม.149 ถึงประหารชีวิต",P,"prison"]].map(([h,t,c,pl])=>`<div style="--c:${c}">${place(pl,c)}<b>${h}</b><span>${t}</span></div>`).join("")}</div></div></div>`}

// ---------- ต่อเข้าหน้าผังความรู้ ----------
// ฉบับที่มีเนื้อหาใน LSHEET ใช้ผังภาพ (ไม่มีการ์ดแยก ไม่มีแผนภาพซ้ำ)
for(const k of [...Object.keys(LSHEET),"law"]){if(typeof DIAG!="undefined")delete DIAG[k]}
{const _tree=treeOf;treeOf=(L,open)=>typeof LSHEET!="undefined"&&LSHEET[L.k]?lawTree(L,open):_tree(L,open)}
{const _rm=R.map;R.map=k=>{_rm(k);if(!k||k=="law"||k=="admin"){const mm=$("#app .mmwrap");const d=document.createElement("div");d.innerHTML=orgChartHTML();const at=mm||$("#app").firstElementChild;at.before(d.firstElementChild)}}}
