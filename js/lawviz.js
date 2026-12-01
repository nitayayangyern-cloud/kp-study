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

// ---------- ผังกฎหมายแยกหมวด ----------
// แต่ละหมวดมีภาพจริง (p:สถานที่ · f:คน) หรือกราฟิก อย่างน้อย 1 อย่าง · ข้อขึ้นต้น ! = ต้องจำ · @รหัส = เชื่อมไปฉบับอื่น
const LKN={admin:"บริหารราชการ",goodgov:"บ้านเมืองที่ดี",adminproc:"วิ.ปกครอง",tort:"ละเมิด",ethics:"จริยธรรม",crim:"อาญา",people:"ผังคน"};
const LCOL=k=>(LAWS.find(l=>l.k==k)||{}).c||"var(--pri)";
const lparse=x=>{const star=x[0]=="!",refs=[];const s=(star?x.slice(1):x).replace(/\s*@(\w+)/g,(m,k)=>{refs.push(k);return ""});return {star,s,refs}};
// กราฟิก
const gBox=(c,h,b,img)=>`<div class="gbx" style="--c:${c}">${img||""}<b>${h}</b>${b?`<span>${b}</span>`:""}</div>`;
const LG={
 cols:L=>`<div class="gcols">${L.map(([c,h,b,pl])=>gBox(c,h,b,pl?`<img loading="lazy" src="${CM(PLACE[pl][1])}" alt="">`:"")).join("")}</div>`,
 days:L=>`<div class="gdays">${L.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join("")}</div>`,
 seq:(L,c)=>`<ol class="gseq" style="--c:${c}">${L.map(x=>`<li>${x}</li>`).join("")}</ol>`,
 vs:(a,b)=>`<div class="gvs">${gBox(a[0],a[1],a[2])}<i>VS</i>${gBox(b[0],b[1],b[2])}</div>`,
 chain:(L,c)=>`<div class="gchain" style="--c:${c}">${L.map(([h,b])=>`<div><b>${h}</b>${b?`<span>${b}</span>`:""}</div>`).join(`<i></i>`)}</div>`,
 bars:(L,max,c)=>`<div class="gbars" style="--c:${c}">${L.map(([n,v,t])=>`<div><span class="gbl">${n}</span><span class="gbt"><i style="width:${v/max*100}%"></i></span><b>${t}</b></div>`).join("")}</div>`,
 pyr:L=>`<div class="gpyr">${L.map(([h,b],i)=>`<div style="--w:${100-i*14}%"><b>${h}</b><span>${b}</span></div>`).join("")}</div>`,
 tree:(q,y,n)=>`<div class="gtree"><div class="gq">${q}</div><div class="gyn"><div class="y"><em>ใช่</em>${y}</div><div class="n"><em>ไม่ใช่</em>${n}</div></div></div>`};
const LZR="#e0607e",LZB="#3b6fd9",LZG="#2f9e7a",LZO="#e8964a",LZP="#8a63d2";
const LVIS={
 admin:{
  "ข้อมูลฉบับ":["p:gazette","f:anutin"],
  "หลักการบริหาร (ม.3/1)":[LG.days([["10","เป้าหมายการบริหาร"],["4","สิ่งที่ต้องคำนึง"]])],
  "3 ส่วนของราชการ (ม.4)":[LG.cols([[LZR,"ส่วนกลาง","รวมอำนาจ · กระทรวง ทบวง กรม","govhouse"],[LZG,"ส่วนภูมิภาค","แบ่งอำนาจ · จังหวัด อำเภอ","hall"],[LZO,"ส่วนท้องถิ่น","กระจายอำนาจ · อปท. กทม. พัทยา","bkk"]])],
  "ตั้ง ยุบ เปลี่ยน ต้องตราเป็นอะไร":[LG.pyr([["พ.ร.บ.","ตั้ง รวม โอน กระทรวง กรม · ตั้งจังหวัด · ตัดอำนาจผู้ว่าฯ"],["พ.ร.ฎ.","ยุบ · เปลี่ยนชื่อ · โอนไม่เพิ่มเงิน · ตั้งอำเภอ"],["กฎกระทรวง","แบ่งส่วนราชการภายในกรม"]])],
  "หมวด 1 สำนักนายกรัฐมนตรี":["p:govhouse","f:anutin",LG.vs([LZR,"ข้าราชการการเมือง","เลขาธิการนายกฯ · รองเลขาธิการฝ่ายการเมือง"],[LZB,"ข้าราชการประจำ","ปลัดสำนักนายกฯ · เลขาธิการ ครม."])],
  "หมวด 2 กระทรวง":["p:moi","f:atsit",LG.vs([LZR,"รัฐมนตรี","การเมือง: กำหนดนโยบาย"],[LZB,"ปลัดกระทรวง","ประจำ: แปลงนโยบายเป็นแผน"])],
  "หมวด 4 กรม":["f:narucha",LG.chain([["อธิบดี","บังคับบัญชา"],["รองอธิบดี",""],["เลขานุการกรม · ผอ.กอง",""]],LZB)],
  "หมวด 5 ปฏิบัติราชการแทน (มอบอำนาจ)":[LG.chain([["ผู้มีอำนาจ","มอบเป็นหนังสือ"],["ผู้รับมอบ","ต้องรับ ปฏิเสธไม่ได้"],["อำนาจเท่าผู้มอบ","ม.48"]],LZP)],
  "รักษาราชการแทน (ตำแหน่งว่าง/ทำงานไม่ได้)":["f:anutin","f:phiphat",LG.vs([LZR,"รักษาราชการแทน","ตำแหน่งว่าง/ทำงานไม่ได้ · แทนได้ทุกเรื่อง · กฎหมายกำหนดตัวคนแทน"],[LZP,"ปฏิบัติราชการแทน","ตัวยังอยู่แต่มอบ · ทำเฉพาะเรื่องที่มอบ · มอบเป็นหนังสือ"])],
  "ถ้า...ใครแทน (สถานการณ์)":["p:parliament","f:anutin","f:phiphat"],
  "หัวหน้าคณะผู้แทน (ต่างประเทศ)":[LG.days([["4","อำนาจหน้าที่ (ม.50/4)"]])],
  "ส่วนภูมิภาค: จังหวัด":["p:hall",LG.chain([["ผู้ว่าฯ","ประธานคณะกรมการจังหวัด"],["รอง ผวจ. · ปลัดจังหวัด · อัยการ · ผบก.ภ.จว.","กรรมการ"],["หัวหน้าสำนักงานจังหวัด","กรรมการและเลขานุการ"]],LZG)],
  "ส่วนภูมิภาค: อำเภอ":["p:amphoe",LG.vs([LZG,"จังหวัด","เป็นนิติบุคคล · ตั้งด้วย พ.ร.บ."],[LZG,"อำเภอ","ไม่เป็นนิติบุคคล · ตั้งด้วย พ.ร.ฎ."])],
  "ส่วนท้องถิ่น":["p:bkk","f:chadchart","p:pattaya"]},
 goodgov:{
  "ข้อมูลฉบับ":["p:gazette","f:anutin"],
  "หมวด 1 เป้าหมาย 7 ข้อ (ม.6)":[LG.seq(["ประโยชน์สุข","ผลสัมฤทธิ์","ประสิทธิภาพ คุ้มค่า","ลดขั้นตอน","ปรับปรุงภารกิจ","อำนวยความสะดวก","ประเมินผล"],LZG)],
  "หมวด 2 ประโยชน์สุขของประชาชน":[LG.seq(["กำหนดภารกิจตามนโยบาย","ทำอย่างซื่อสัตย์","ศึกษาก่อนทำ","รับฟังความเห็น","เกิดปัญหารีบแก้"],LZG)],
  "หมวด 4 คุ้มค่า":["p:mof",LG.days([["15 วัน","ทักท้วงแผนลดรายจ่าย (ม.21)"],["15 วัน","แจ้งผลขออนุญาต (ม.24)"]])],
  "หมวด 5 ลดขั้นตอน":[LG.chain([["กระจายอำนาจตัดสินใจ",""],["ผู้รับผิดชอบโดยตรง",""],["ศูนย์บริการร่วม","ติดต่อที่เดียว"]],LZG)],
  "หมวด 6 ปรับปรุงภารกิจ":[LG.tree("ยุบหน่วยงานแล้ว จะตั้งหน่วยงานลักษณะเดียวกันขึ้นใหม่","ได้เฉพาะเมื่อจำเป็น และ ก.พ.ร. เห็นชอบ","ห้ามตั้งซ้ำ")],
  "หมวด 7 อำนวยความสะดวก ตอบสนองประชาชน":[LG.days([["15 วัน","ตอบคำถามประชาชน (ม.38)"],["15 วัน","ชี้แจงเรื่องร้องเรียนกฎระเบียบ (ม.42)"]])],
  "หมวด 8 ประเมินผล":[LG.vs([LZG,"บำเหน็จความชอบ","ได้ตามเป้า ประชาชนพอใจ (ม.48)"],[LZG,"เงินรางวัล","เกินเป้าโดยไม่เพิ่มค่าใช้จ่าย (ม.49)"])]},
 adminproc:{
  "ข้อมูลฉบับ":["p:gazette","f:anutin",LG.days([["180 วัน","ฉบับแรกเริ่มใช้หลังประกาศ"]])],
  "ไม่ใช้บังคับกับ 9 เรื่อง (ม.4)":[LG.seq(["รัฐสภา ครม.","องค์กรตาม รธน.","งานนโยบาย","คดีของศาล","เรื่องร้องทุกข์","ต่างประเทศ","ทหาร ยุทธการ","อาญา","องค์การศาสนา"],LZO)],
  "นิยาม (ม.5)":["p:gazette",LG.vs([LZO,"คำสั่งทางปกครอง","ใช้กับบุคคล<b>เป็นการเฉพาะ</b>"],[LZO,"กฎ","ใช้<b>เป็นการทั่วไป</b>"])],
  "การพิจารณา":[LG.days([["7 วัน","แจ้งว่าคำขอไม่ครบ"],["30 วัน","ออกคำสั่งหลังเอกสารครบ"],["เกิน 50 คน","ลงชื่อร่วม มีตัวแทนร่วม"]])],
  "รูปแบบและผลของคำสั่ง":[LG.seq(["วัน เดือน ปี","ชื่อและตำแหน่ง","ลายมือชื่อ","เหตุผล"],LZO)],
  "อุทธรณ์":["p:court",LG.chain([["15 วัน","ยื่นอุทธรณ์"],["30 วัน","ผู้ทำคำสั่งพิจารณา"],["30 วัน","ผู้มีอำนาจพิจารณา"],["+30 วัน","ขยายได้"]],LZO)],
  "เพิกถอน และขอพิจารณาใหม่":[LG.days([["90 วัน","เพิกถอนคำสั่งไม่ชอบที่ให้ประโยชน์"],["180 วัน","ขอค่าทดแทน"],["90 วัน","ขอพิจารณาใหม่"]])],
  "บังคับทางปกครอง (คำสั่งให้ชำระเงิน)":["p:mof",LG.days([["7 วัน","หนังสือเตือนอย่างน้อย"],["10 ปี","ยึด อายัด ได้ภายใน"]])],
  "การแจ้ง 5 รูปแบบ":["p:mail","p:news",LG.days([["7 วัน","ไปรษณีย์ในประเทศ"],["15 วัน","ไปรษณีย์ต่างประเทศ"],["เกิน 50 คน","ปิดประกาศ 15 วัน"],["เกิน 100 คน","หนังสือพิมพ์ 15 วัน"]])]},
 tort:{
  "ข้อมูลฉบับ":["p:gazette","f:anutin"],
  "ม.5 ทำในหน้าที่":["p:mof",LG.tree("เจ้าหน้าที่ทำละเมิด<b>ในหน้าที่</b>","ฟ้อง<b>หน่วยงานของรัฐ</b> (ม.5)","ฟ้อง<b>ตัวเจ้าหน้าที่</b> (ม.6)")],
  "ม.6 ไม่ใช่การทำในหน้าที่":[LG.vs([LZR,"ฟ้องเจ้าหน้าที่","ได้"],[LZR,"ฟ้องหน่วยงาน","ไม่ได้"])],
  "ม.7 ฟ้องผิดตัว":[LG.days([["6 เดือน","ขยายอายุความเมื่อศาลยกฟ้อง"]])],
  "ไล่เบี้ย (ม.8)":[LG.vs([LZR,"จงใจ / ประมาทเลินเล่ออย่างร้ายแรง","ไล่เบี้ยได้"],[LZR,"ประมาทธรรมดา","ไล่เบี้ยไม่ได้"])],
  "อายุความ":["p:court",LG.days([["1 ปี","ไล่เบี้ย นับแต่จ่ายเงิน"],["2 ปี","ละเมิดต่อหน่วยงานโดยตรง"],["180 วัน","พิจารณาคำขอผู้เสียหาย"],["90 วัน","ร้องทุกข์"]])]},
 ethics:{
  "ข้อมูลฉบับ":["p:gazette","f:anutin",LG.days([["15 เม.ย. 62","ให้ไว้"],["16 เม.ย. 62","ประกาศ"]])],
  "นิยาม (ม.3)":[LG.vs(["#4f8fd9","อยู่ใต้ พ.ร.บ.นี้","กระทรวง ทบวง กรม · ท้องถิ่น · รัฐวิสาหกิจ · องค์การมหาชน"],["#e0607e","ไม่รวม","ธุรการรัฐสภา · องค์กรอิสระ · ศาล · อัยการ"]),LG.seq(["ก.พ. พลเรือน","ก.พ.อ. อุดมศึกษา","ก.ค.ศ. ครู","ก.ตร. ตำรวจ","กลางฝ่ายบริหาร","ก.ถ. ท้องถิ่น"],"#4f8fd9")],
  "หมวด 1 มาตรฐานทางจริยธรรม 7 ข้อ (ม.5)":[LG.seq(["สถาบันหลัก","ซื่อสัตย์สุจริต","กล้าตัดสินใจ","ประโยชน์ส่วนรวม","ผลสัมฤทธิ์","เป็นธรรม","แบบอย่างที่ดี"],"#4f8fd9")],
  "หมวด 1 ใครทำประมวลจริยธรรม (ม.6–7)":["p:ocsc","p:govhouse",LG.tree("เจ้าหน้าที่กลุ่มนี้<b>มีองค์กรกลางบริหารงานบุคคล</b>","องค์กรกลางนั้นทำ เช่น ก.พ.","ครม. · สภากลาโหม · สคร. · ก.พ.ม."),LG.days([["ก.ม.จ.","ชี้ขาดเมื่อสงสัยว่าใครต้องทำ"]])],
  "หมวด 2 ก.ม.จ. มีใครบ้าง (ม.8–12)":["f:anutin",LG.chain([["ประธาน","นายกฯ / รองนายกฯ ที่มอบหมาย"],["รองประธาน","ผู้แทน ก.พ."],["โดยตำแหน่ง 5 + ผู้ทรงคุณวุฒิ ≤ 5","ผู้ทรงคุณวุฒิ วาระ 3 ปี ไม่เกิน 2 วาระติด"],["เลขาธิการ ก.พ.","กรรมการและเลขานุการ"]],"#4f8fd9")],
  "หมวด 2 ก.ม.จ. ทำอะไร (ม.13–18)":["p:ocsc",LG.days([["5 ปี","ทบทวนมาตรฐาน"],["ปีละ 1 ครั้ง","รายงาน ครม. อย่างน้อย"],["กึ่งหนึ่ง","องค์ประชุม"]])],
  "หมวด 3 การรักษาจริยธรรม (ม.19–20)":[LG.chain([["หน่วยงานของรัฐ","รายงานประจำปีทุกสิ้นปีงบ"],["องค์กรกลางบริหารงานบุคคล","รวบรวม ประเมินภาพรวม"],["ก.ม.จ.","ตรวจ แล้วรายงาน ครม."]],"#4f8fd9")],
  "บทเฉพาะกาล (ม.21–22)":[LG.vs(["#4f8fd9","ของใหม่","ทำให้เสร็จตามเวลาที่ ก.ม.จ. กำหนด"],["#9a98ad","ของเดิม","ใช้ต่อได้ เท่าที่ไม่ขัด"])]},
 crim:{
  "นิยามและหลักแบ่งกลุ่ม":["p:prison",LG.cols([["#7a7891","ม.147–156","ต้องทุจริต"],["#7a7891","ม.157","มิชอบ หรือทุจริต"],["#7a7891","ม.158–166","ไม่ต้องทุจริต"]])],
  "ม.147–151 ทุจริต (5–20 ปี หรือตลอดชีวิต ปรับ 1–4 แสน)":[LG.days([["5–20 ปี","หรือตลอดชีวิต"],["ประหาร","ม.148 ข่มขืนใจ · ม.149 รับสินบน"]])],
  "ม.157 ปฏิบัติหรือละเว้นหน้าที่โดยมิชอบ":[LG.days([["1–10 ปี","หรือปรับ 2 หมื่น–2 แสน"]])],
  "ม.158–166 ไม่ต้องทุจริตก็ผิด":[LG.bars([["ม.161 ปลอมเอกสาร",10,"10 ปี"],["ม.158 ทำลายเอกสาร",7,"7 ปี"],["ม.162 รับรองเท็จ",7,"7 ปี"],["ม.159 160 163 164 166",5,"5 ปี"],["ม.165 ขัดขวาง",1,"1 ปี"]],10,"#7a7891")]}};
function lvis(k,h,c){const L=(LVIS[k]||{})[h]||[];const im=L.filter(x=>/^[pf]:/.test(x)).map(x=>{const [t,id]=x.split(":");return t=="p"?place(id,c):face(id,c)}).join(""),gx=L.filter(x=>!/^[pf]:/.test(x)).join("");
 return (im?`<div class="gimgs">${im}</div>`:"")+gx}
const refChip=(r,cur)=>r==cur?"":`<a class="lref" style="--c:${LCOL(r)}" href="#map/${r}">เชื่อม ${LKN[r]||r}</a>`;
function lawPage(L,starOnly){const S=LSHEET[L.k],c=L.c;
 const refs={};S.S.forEach(([h,it])=>it.forEach(x=>lparse(x).refs.forEach(r=>{(refs[r]=refs[r]||new Set()).add(h)})));
 const nstar=S.S.reduce((a,[h,it])=>a+it.filter(x=>x[0]=="!").length,0);
 const head=`<div class="card lhead" style="--c:${c}"><div class="lhrow"><span class="lic lbig" style="background:${c}22;color:${c}">${svgI(ICONS[L.k]||ICONS.all,30)}</span><div><span class="k">ผังนี้พูดเรื่อง</span><h2>${esc(S.n)}</h2><p>${esc(S.about)}</p></div></div>
 <div class="lchips"><span class="k">${S.S.length} หมวด แตะเพื่อไปที่หมวดนั้น</span>${S.S.map(([h],i)=>`<a href="javascript:void 0" onclick="lgo(${i})"><b>${i+1}</b>${esc(h)}</a>`).join("")}</div>
 ${Object.keys(refs).length?`<div class="llinks"><span class="k">เรื่องที่เชื่อมกับฉบับอื่น</span>${Object.entries(refs).map(([r,hs])=>`<a class="lref" style="--c:${LCOL(r)}" href="#map/${r}">${LKN[r]} <small>จากหมวด ${[...hs].map(esc).join(" · ")}</small></a>`).join("")}</div>`:""}
 <div class="row" style="margin-top:10px"><a class="btn p" href="#read/${L.k}">อ่านตัวบทฉบับเต็ม</a><a class="btn" href="#practice/law">ฝึกโจทย์</a><a class="btn" href="#read/sum-law">ชีท PDF</a><button class="btn ${starOnly?"p":""}" data-t="ดูเฉพาะข้อต้องจำ (${nstar})" onclick="lstar(this)">${starOnly?"แสดงทุกข้อ":`ดูเฉพาะข้อต้องจำ (${nstar})`}</button><button class="btn" onclick="lshut(0)">ย่อทุกหมวด</button><button class="btn" onclick="lshut(1)">กางทุกหมวด</button></div></div>`;
 const body=S.S.map(([h,it],i)=>{const P=it.map(lparse),ns=P.filter(p=>p.star).length;
  return `<section class="lch" id="lc${i}" style="--c:${c}"><div class="lchh" onclick="this.parentNode.classList.toggle('shut')" role="button" tabindex="0"><span class="lno">${i+1}</span><b>${esc(h)}</b>${ns?`<span class="lns">ต้องจำ ${ns}</span>`:""}<i class="tg"></i></div>
  ${(()=>{const vh=lvis(L.k,h,c);return `<div class="lchb ${vh?"":"novis"}">${vh?`<div class="lvis">${vh}</div>`:""}`})()}<ul class="lits">${P.map(p=>`<li class="${p.star?"st":""}">${p.star?`<span class="lstar">ต้องจำ</span>`:""}${lmk(p.s)}${p.refs.map(r=>refChip(r,L.k)).join("")}</li>`).join("")}</ul></div></section>`}).join("");
 return head+`<div class="lflow ${starOnly?"only":""}" style="--c:${c}"><div class="lroot">${esc(L.s)}</div>${body}</div>`}
window.lgo=i=>{const e=document.getElementById("lc"+i);if(!e)return;e.classList.remove("shut");scrollTo({top:e.getBoundingClientRect().top+scrollY-12,behavior:"smooth"})};
window.lstar=b=>{const f=$(".lflow");if(!f)return;const on=!f.classList.contains("only");f.classList.toggle("only",on);sessionStorage.kpStar=on?"1":"";b.classList.toggle("p",on);b.textContent=on?"แสดงทุกข้อ":b.dataset.t};
window.lshut=o=>$$(".lch").forEach(e=>e.classList.toggle("shut",!o));
// ผังต้นไม้แบบย่อ (เผื่อหน้าอื่นเรียก treeOf กับฉบับเหล่านี้)
function lawTree(L,open){const S=LSHEET[L.k];return node(`<span class="lic" style="background:${L.c}22;color:${L.c}">${svgI(ICONS[L.k]||ICONS.all,18)}</span>${esc(L.s)}`,S.S.map(([h,items])=>node(esc(h),items.map(x=>`<div class="mt"><div class="nd lf llf" style="--c:${L.c}">${lmk(lparse(x).s)}</div></div>`).join(""),"gp",open)).join(""),"lw",true)}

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
 return `<div class="card org"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="k">ผังนี้พูดเรื่อง</span><h2 style="margin:0">ผังคน: ใครมาจากไหน ใครแทนใคร ราชการการเมือง ประจำ ท้องถิ่น</h2><p class="k" style="margin:4px 0 0">ตัวอย่างสายกระทรวงมหาดไทย ผู้ดำรงตำแหน่งตรวจล่าสุด ${ORG_CHECKED} · เลขมาตราเป็นของ พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน เว้นแต่ระบุ (รธน. = รัฐธรรมนูญ 2560) · แตะภาพเพื่อดูเครดิต</p></div><a class="btn" href="#read/sum-law">ชีทสรุป PDF</a></div>
 <div class="olegend">${chip("ข้าราชการการเมือง (มาตามรัฐบาล)",R)}${chip("ข้าราชการประจำ ส่วนกลาง",B)}${chip("ข้าราชการประจำ ส่วนภูมิภาค",G)}${chip("ท้องถิ่น (มาจากเลือกตั้ง)",O)}<span class="k">รักษาราชการแทน = ตำแหน่งว่าง/ทำงานไม่ได้ แทนได้ทุกเรื่อง · ปฏิบัติราชการแทน = มอบอำนาจเป็นหนังสือ ทำได้เฉพาะเรื่องที่มอบ (ม.38) · ทั้งสองแบบมีอำนาจเท่าผู้ที่ตนแทน (ม.48)</span></div>
 ${rows.map(o=>o.sep?`<div class="osep"><span>ข้าราชการการเมือง มาตามรัฐบาล</span><i></i><span>ข้าราชการประจำ อยู่ตามสายบังคับบัญชา</span></div>`:orgRow(o)).join(`<div class="oarr"></div>`)}
 <div class="osep"><span>ส่วนภูมิภาค (แต่งตั้ง)</span><i></i><span>ส่วนท้องถิ่น (เลือกตั้ง) ไม่อยู่ในสายบังคับบัญชาข้างบน</span></div>
 <div class="olocal">${local.map(([t,pl,f,from,duty])=>`<div class="orow" style="--c:${O}"><div class="olvl"><b>${t}</b><span class="otype">ฝ่ายบริหารท้องถิ่น มาจากเลือกตั้ง วาระ 4 ปี</span><span class="ofrom">มาจาก: ${from}</span></div><div class="omain">${place(pl,O)}<div class="ofaces">${face(f,O,1)}</div></div><div class="onote"><div><span class="olb">หน้าที่</span>${duty}</div></div></div>`).join("")}
 <div class="orow" style="--c:${O}"><div class="olvl"><b>นายก อบจ. · นายกเทศมนตรี · นายก อบต.</b><span class="otype">ฝ่ายบริหารท้องถิ่น มาจากเลือกตั้ง</span></div><div class="omain"><div class="ofaces"></div></div><div class="onote"><div><span class="olb">เทียบ</span>ผู้ว่าราชการจังหวัด = <b>แต่งตั้ง</b> เป็นข้าราชการประจำส่วนภูมิภาค · นายก อบจ. = <b>เลือกตั้ง</b> เป็นผู้บริหารท้องถิ่น ทั้งสองคนอยู่ในจังหวัดเดียวกันได้</div></div></div></div>
 <div class="oall"><b>ทุกคนในผังเมื่อทำงาน เชื่อมกับกฎหมายอีก 5 ฉบับ</b><div class="oallg">${[
  ["adminproc","วิ.ปกครอง","ออกคำสั่งให้ประชาชน ⇒ ประชาชนอุทธรณ์ต่อ<b>ผู้ทำคำสั่ง</b>ภายใน 15 วัน (ม.44)",B,"court"],
  ["tort","ละเมิด","ทำเสียหายในหน้าที่ ⇒ ฟ้อง<b>หน่วยงาน</b> ฟ้องตัวคนไม่ได้ (ม.5) ไม่สังกัดที่ใด ⇒ กระทรวงการคลัง",O,"mof"],
  ["goodgov","บ้านเมืองที่ดี","ประชาชนถาม ⇒ ส่วนราชการตอบภายใน 15 วัน (ม.38)",G,"hall"],
  ["ethics","จริยธรรม","ทุกคนยึดมาตรฐาน 7 ประการ (ม.5) ก.พ. ทำประมวลให้ข้าราชการพลเรือน",R,"ocsc"],
  ["crim","อาญา","ทุกคนเป็น<b>เจ้าพนักงาน</b> ทุจริตหรือมิชอบผิด ม.147–166 รับสินบน ม.149 ถึงประหารชีวิต",P,"prison"]].map(([k,h,t,c,pl])=>`<div style="--c:${c}">${place(pl,c)}<b>${h}</b><span>${t}</span><a class="lref" style="--c:${c}" href="#map/${k}">ไปผัง${h}</a></div>`).join("")}</div></div></div>`}

// ---------- หน้าผังความรู้: แท็บกฎหมายแยกฉบับ แยกหมวด + ผังคน + ตัวเลข ----------
for(const k of [...Object.keys(LSHEET),"law"]){if(typeof DIAG!="undefined")delete DIAG[k]}
{const _tree=treeOf;treeOf=(L,open)=>typeof LSHEET!="undefined"&&LSHEET[L.k]?lawTree(L,open):_tree(L,open)}
function mapTabs(cur){const ML=LAWS.filter(L=>LSHEET[L.k]);
 return `<div class="tabs mtabs"><span class="tgl">กฎหมาย</span>${ML.map(L=>`<a href="#map/${L.k}" class="${L.k==cur?"on":""}" style="--c:${L.c}">${esc(L.a)}</a>`).join("")}<a href="#map/people" class="${cur=="people"?"on":""}">ผังคน ใครแทนใคร</a><a href="#map/num" class="${cur=="num"?"on":""}">ตัวเลขกฎหมาย</a><span class="tgl">วิชาอื่น</span>${SMAPS.map(S=>`<a href="#map/${S.k}" class="${S.k==cur?"on":""}">${esc(S.a)}</a>`).join("")}</div>`}
{const _rm=R.map;R.map=k=>{let cur=k||"admin";if(cur=="law")cur="admin";
 const L=LAWS.find(l=>l.k==cur&&LSHEET[l.k]);
 if(!L&&cur!="people"){_rm(cur);const t=$("#app .tabs");if(t)t.outerHTML=mapTabs(cur);return}
 $("#app").innerHTML=`<div class="card"><h2 style="margin:0">ผังความรู้</h2>${mapTabs(cur)}</div>`+(L?lawPage(L,sessionStorage.kpStar=="1"):orgChartHTML())}}
