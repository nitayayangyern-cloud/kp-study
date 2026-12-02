// แผนและทริคแบบภาพ: แบ่งแท็บ ห้องสอบ / อนุกรม / ตาราง / เงื่อนไข / แผน 8 สัปดาห์ / ทริคทุกประเภท
// เนื้อหาเรียบเรียงใหม่เอง ตัวอย่างตัวเลขแต่งขึ้นเอง ไม่คัดลอกชีทติวเตอร์
const PL_TABS=[["exam","ในห้องสอบ"],["series","อนุกรม"],["table","โจทย์ตาราง"],["cond","เงื่อนไข"],["weeks","แผน 8 สัปดาห์"],["all","ทริคทุกประเภท"]];

// แถวตัวเลขพร้อมป้ายเครื่องหมายระหว่างตัว: nums=[...], ops=[...] (ยาว nums-1) แต่ละ op เป็น [ข้อความ, สี]
function plRow(nums,ops,hi){return `<div class="plrow">${nums.map((n,i)=>`<span class="pn${hi&&hi.includes(i)?" hi":""}">${n}</span>${i<ops.length?`<span class="po${ops[i][0]?"":" e"}" style="--c:${ops[i][1]||"var(--pri)"}"><i>${ops[i][0]}</i></span>`:""}`).join("")}</div>`}
const PC={g:"#2f9e7a",b:"#3b6fd9",r:"#e0607e",o:"#e8964a",p:"#8a63d2"};

function plExam(){
 const sc=[["คิดวิเคราะห์",100,60,40,46,PC.r],["ภาษาอังกฤษ",50,25,20,30,PC.g],["ข้าราชการที่ดี",50,30,28,38,PC.o]];
 const gauge=([n,max,pass,lo,hi,c])=>`<div class="plg"><div class="plg-h"><b>${n}</b><span class="k">ปี 69 ได้ ${lo}–${hi} / ${max} · เกณฑ์ ${pass}</span></div>
  <div class="plg-bar"><i class="band" style="left:${lo/max*100}%;width:${Math.max((hi-lo)/max*100,1.5)}%;background:${c}"></i><i class="pass" style="left:${pass/max*100}%"><em>ผ่าน</em></i></div>
  <div class="k plg-f">${hi>=pass?(lo>=pass?"ผ่านทุกรอบ รักษาระดับ":"เฉียดเส้น บางรอบผ่าน บางรอบไม่ผ่าน"):`ยังขาดอีก ${pass-hi} คะแนน ≈ ${Math.ceil((pass-hi)/2)} ข้อ`}</div></div>`;
 const seg=[["ข้าราชการที่ดี","25 นาที",25,PC.o],["อังกฤษ","30 นาที",30,PC.g],["คิดวิเคราะห์","≈ 2 ชั่วโมง",120,PC.r],["เดาที่เหลือ","5 นาที",5,"#9a98ad"]];
 const rules=[["2:00","เกิน 2 นาที ข้ามทันที","ทำเครื่องหมายไว้ วนกลับมาทีหลัง"],["0","ไม่มีหักคะแนน","ห้ามเว้นว่าง 5 นาทีสุดท้ายเดาให้ครบ"],["≈","ตัวเลือกห่างกันมาก","ประมาณค่าแทนคิดละเอียด"],["กฎ","สถานการณ์จริยธรรม","ตัดข้อสุดโต่ง เลือกข้อที่ถูกกฎ + ส่วนรวม + สุภาพ"]];
 return `<div class="card"><h2>คะแนนอยู่ตรงไหนของเส้นผ่าน</h2>${sc.map(gauge).join("")}
  <div class="pltip">คิดวิเคราะห์ 1 ข้อ = 2 คะแนน ขาด 14 คะแนน = ทำถูกเพิ่มอีก 7 ข้อ จาก 50 ข้อ</div></div>
 <div class="card"><h2>แบ่งเวลา 3 ชั่วโมง</h2><div class="pltime">${seg.map(([n,t,m,c])=>`<div style="flex:${m};--c:${c}"><b>${n}</b><span>${t}</span></div>`).join("")}</div>
  <div class="plsteps">${[["1","ข้าราชการที่ดี","ท่องมาแล้ว ตอบเร็ว"],["2","อังกฤษ","จุดแข็ง เก็บคะแนนให้ไว"],["3","คิดวิเคราะห์: ข้อเร็วก่อน","เงื่อนไขสัญลักษณ์ อุปมา ภาษาไทย"],["4","คิดวิเคราะห์: ข้อคำนวณ","อนุกรม ร้อยละ ตาราง โจทย์ปัญหา"]].map(([n,a,b])=>`<div><span class="pnum">${n}</span><b>${a}</b><span class="k">${b}</span></div>`).join(`<i class="arr"></i>`)}</div></div>
 <div class="card"><h2>กฎ 4 ข้อในห้องสอบ</h2><div class="plrules">${rules.map(([i,a,b])=>`<div><span class="ri">${i}</span><b>${a}</b><span class="k">${b}</span></div>`).join("")}</div></div>`}

function plSeries(){
 const st=[
  ["ดูผลต่าง","ตัวเลขเพิ่มหรือลดเท่า ๆ กัน",plRow([4,9,14,19,"?"],[["+5"],["+5"],["+5"],["+5"]]),"ตอบ 24"],
  ["ลองคูณ / หาร","ตัวเลขโตเร็วหรือหดเร็วมาก",plRow([3,6,12,24,"?"],[["×2",PC.b],["×2",PC.b],["×2",PC.b],["×2",PC.b]]),"ตอบ 48"],
  ["ผลต่างสองชั้น","ผลต่างชั้นแรกไม่เท่ากัน ให้หาผลต่างของผลต่าง",plRow([2,5,10,17,26,"?"],[["+3"],["+5"],["+7"],["+9"],["+11",PC.r]])+`<div class="plsub">ผลต่าง 3, 5, 7, 9 เพิ่มทีละ 2 → ถัดไป +11</div>`,"ตอบ 37"],
  ["แยกเลขคี่-คู่","ขึ้นลงสลับกันไปมา หรือโจทย์ยาวเกิน 8 ตัว",plRow([1,20,3,18,5,16,"?"],[[""],[""],[""],[""],[""],[""]],[0,2,4,6])+`<div class="plsub"><span class="hi2">ตำแหน่งคี่ 1, 3, 5, ? (+2)</span> · ตำแหน่งคู่ 20, 18, 16 (−2)</div>`,"ตอบ 7"],
  ["ตัวเลขคุ้นตา","จำชุดพิเศษให้ขึ้นใจ",`<div class="plspec"><div><b>กำลังสอง</b>1 4 9 16 25 36 49 64 81 100</div><div><b>กำลังสาม</b>1 8 27 64 125</div><div><b>จำนวนเฉพาะ</b>2 3 5 7 11 13 17 19 23</div><div><b>บวกสองตัวหน้า</b>1 1 2 3 5 8 13</div></div>`,""],
  ["สลับการกระทำ","ใช้สองการกระทำสลับกัน",plRow([2,4,3,6,5,10,"?"],[["×2",PC.b],["−1",PC.r],["×2",PC.b],["−1",PC.r],["×2",PC.b],["−1",PC.r]]),"ตอบ 9"]];
 return `<div class="card"><h2>เจออนุกรม ไล่เช็ก 6 ขั้นตามลำดับ</h2><p class="k">ขั้นไหนเข้า หยุดที่ขั้นนั้น ส่วนใหญ่จบภายใน 3 ขั้นแรก</p>
 <div class="plser">${st.map(([h,d,ex,a],i)=>`<div class="pls"><div class="pls-h"><span class="pnum">${i+1}</span><div><b>${h}</b><span class="k">${d}</span></div>${a?`<span class="plans">${a}</span>`:""}</div>${ex}</div>`).join("")}</div></div>
 <div class="card"><h2>ดูหน้าตาตัวเลขก่อนเลือกขั้น</h2><div class="pldec">
  ${[["โตช้า ๆ ทีละไม่มาก","ขั้น 1 หรือ 3",PC.g],["โตเร็วมาก / ลดเร็วมาก","ขั้น 2",PC.b],["ขึ้น-ลงสลับกัน","ขั้น 4 หรือ 6",PC.p],["ตัวที่ 3 ≈ ตัว 1 + ตัว 2","บวก/คูณสองตัวหน้า",PC.o],["มีทศนิยม/เศษส่วน","ลองคูณหรือหาร",PC.r]].map(([a,b,c])=>`<div style="--c:${c}"><span>${a}</span><i class="arr"></i><b>${b}</b></div>`).join("")}</div></div>
 <div class="card"><a class="btn p" href="#practice/calc">ฝึกอนุกรม</a></div>`}

function plFrac(top,bot,x){return `<span class="plfr"><span>${top}</span><span>${bot}</span></span>${x?` <span class="plx">${x}</span>`:""}`}
function plTable(){
 const P=[
  ["มากสุด / น้อยสุด / อันดับที่ …","เรียงจากมากไปน้อย แล้วนับ",`<span class="plf">เรียงลำดับ</span>`,PC.b],
  ["ต่างกันมากสุด / น้อยสุด","ผลต่าง = ตัวมาก − ตัวน้อย",`<span class="plf">มาก − น้อย</span>`,PC.b],
  ["เพิ่มขึ้น / ลดลง ร้อยละเท่าใด","ฐานคือค่า \"ต้น\" (ปีก่อน)",plFrac("ปลาย − ต้น","ต้น","× 100"),PC.r],
  ["A มากกว่า / น้อยกว่า B ร้อยละเท่าใด","ฐานคือตัวที่อยู่หลังคำว่า \"กว่า\"",plFrac("A − B","B","× 100"),PC.r],
  ["A คิดเป็นร้อยละเท่าใดของ B","ฐานคือตัวที่อยู่หลังคำว่า \"ของ\"",plFrac("A","B","× 100"),PC.r],
  ["อัตราส่วน A ต่อ B","ตัวหน้าอยู่บน ตัวหลังอยู่ล่าง",plFrac("A","B",""),PC.o],
  ["เพิ่มขึ้น / ลดลง เฉลี่ยปีละเท่าใด","จำนวนช่วง = จำนวนปี − 1 (5 ปี มี 4 ช่วง)",plFrac("ปลาย − ต้น","จำนวนช่วง",""),PC.p],
  ["ค่าเฉลี่ย","รวมทุกตัว แล้วหารด้วยจำนวนตัว",plFrac("ผลรวม","จำนวนข้อมูล",""),PC.g]];
 return `<div class="card"><h2>โจทย์ตาราง 8 แบบ ดูคำในโจทย์แล้วเลือกสูตร</h2><div class="pltab">${P.map(([q,d,f,c],i)=>`<div class="plt" style="--c:${c}"><span class="pnum">${i+1}</span><b>${q}</b><div class="plform">${f}</div><span class="k">${d}</span></div>`).join("")}</div>
  <div class="pltip"><b>กับดักที่เจอบ่อย:</b> ร้อยละต้องหารด้วย "ฐาน" ให้ถูกตัว ถ้าโจทย์ว่า "มากกว่า B" หรือ "ของ B" ฐานคือ B เสมอ</div></div>
 <div class="card"><h2>ตารางมีช่องว่าง หาตัวที่หายก่อน</h2>
  <div class="plmiss"><table><tr><th></th><th>ปี 1</th><th>ปี 2</th><th>รวม</th></tr><tr><th>ร้าน ก</th><td>120</td><td class="q">?</td><td>300</td></tr><tr><th>ร้าน ข</th><td>90</td><td>150</td><td class="q2">?</td></tr><tr><th>รวม</th><td>210</td><td>330</td><td>540</td></tr></table>
  <div class="plsteps v">${[["1","หาแถวหรือคอลัมน์ที่ขาดแค่ตัวเดียว","แถวร้าน ก ขาดตัวเดียว"],["2","ตัวที่หาย = ยอดรวม − ตัวที่มี","300 − 120 = 180"],["3","ได้ตัวใหม่แล้ว ไปหาช่องถัดไป","ร้าน ข รวม = 90 + 150 = 240 (เช็ก 300 + 240 = 540 ตรง)"]].map(([n,a,b])=>`<div><span class="pnum">${n}</span><b>${a}</b><span class="k">${b}</span></div>`).join("")}</div></div></div>
 <div class="card row"><a class="btn p" href="#practice/calc">ฝึกโจทย์ตาราง</a><a class="btn" href="#mathkit/avg">วิธีหาค่าเฉลี่ยจากตาราง</a></div>`}

function plVenn(kind){const a=`<circle cx="${kind=="all"?62:kind=="some"?50:38}" cy="40" r="${kind=="all"?16:24}" fill="var(--c1)" fill-opacity=".35" stroke="var(--c1)" stroke-width="2"/>`,b=`<circle cx="${kind=="none"?102:kind=="some"?80:62}" cy="40" r="${kind=="all"?32:24}" fill="var(--c2)" fill-opacity=".25" stroke="var(--c2)" stroke-width="2"/>`;
 return `<svg viewBox="0 0 130 80" class="plvenn" style="--c1:${PC.r};--c2:${PC.b}" role="img">${kind=="all"?b+a:a+b}<text x="${kind=="all"?62:kind=="some"?40:38}" y="44" text-anchor="middle">A</text><text x="${kind=="none"?102:kind=="some"?90:62}" y="${kind=="all"?18:44}" text-anchor="middle">B</text></svg>`}
function plCond(){
 const chain=(cells,ok)=>`<div class="plchain ${ok?"ok":"no"}">${cells.map(c=>`<span>${c}</span>`).join("")}<b>${ok?"สรุปได้":"ไม่แน่ชัด"}</b></div>`;
 return `<div class="card"><h2>เงื่อนไขสัญลักษณ์: ดูทิศของลูกศร</h2>
  ${chain(["A","&gt;","B","&gt;","C","→ A &gt; C"],1)}${chain(["A","&gt;","B","=","C","→ A &gt; C"],1)}${chain(["A","≥","B","&gt;","C","→ A &gt; C"],1)}${chain(["A","&gt;","B","&lt;","C","→ A กับ C ?"],0)}
  <div class="plrules two"><div><span class="ri">=</span><b>เครื่องหมาย = ไม่เปลี่ยนทิศ</b><span class="k">ข้ามได้เหมือนไม่มี</span></div><div><span class="ri">&gt;</span><b>มี &gt; ปนกับ ≥ ได้ &gt;</b><span class="k">ตัวเข้มกว่าชนะ</span></div><div><span class="ri">≠</span><b>เจอ ≠ ในสาย = ไม่แน่ชัด</b><span class="k">ยกเว้นข้อสรุปถาม ≠ ตัวคู่เดียวกัน</span></div><div><span class="ri">+</span><b>บวก/ลบตัวเดียวกันสองข้าง</b><span class="k">ตัดทิ้งได้ เช่น 3A + D &lt; F + D → 3A &lt; F</span></div></div></div>
 <div class="card"><h2>เงื่อนไขภาษา: ถ้า P แล้ว Q</h2><div class="plif">
  <div class="ok"><b>P จริง → Q จริง</b><span>ตามเงื่อนไขตรง ๆ</span></div><div class="ok"><b>Q ไม่จริง → P ไม่จริง</b><span>กลับข้าง + เติม "ไม่" ทั้งคู่</span></div>
  <div class="no"><b>Q จริง → P ?</b><span>สรุปไม่ได้ (ไม่แน่ชัด)</span></div><div class="no"><b>P ไม่จริง → Q ?</b><span>สรุปไม่ได้ (ไม่แน่ชัด)</span></div></div>
  <div class="pltip">ตัวอย่าง: "คนที่ไม่ตรงเวลา ไม่รักษาคำพูด" = "รักษาคำพูด → ตรงเวลา" แต่ "ตรงเวลา" ไม่ได้แปลว่ารักษาคำพูด</div></div>
 <div class="card"><h2>ทุก / บาง / ไม่มี วาดวงกลมแทนอ่าน</h2><div class="plvenns">
  <div>${plVenn("all")}<b>A ทุกตัวเป็น B</b><span class="k">A อยู่ในวง B ทั้งหมด</span></div><div>${plVenn("some")}<b>A บางตัวเป็น B</b><span class="k">สองวงซ้อนกันบางส่วน</span></div><div>${plVenn("none")}<b>ไม่มี A ตัวใดเป็น B</b><span class="k">สองวงแยกกันขาด</span></div></div>
  <div class="pltip">"บาง A เป็น B" ไม่ได้บอกว่า "บาง A ไม่เป็น B" ถ้าข้อสรุปถามแบบนั้นตอบ ไม่แน่ชัด</div></div>
 <div class="card row"><a class="btn p" href="#practice/logic">ฝึกเงื่อนไข</a></div>`}

function plWeeks(){
 const W=[["1–2","กฎหมาย + เงื่อนไขสัญลักษณ์",["ผังกฎหมายวันละ 1 ฉบับ","ชุดกฎหมายวันละ 1 ชุด","เงื่อนไขสัญลักษณ์วันละ 1 ชุด"],PC.o],["3–4","อนุกรม + ร้อยละ",["วันละ 2 ชุด จับเวลา","ข้อละไม่เกิน 1.5 นาที"],PC.r],["5–6","ภาษาไทย + โจทย์ปัญหา",["ทวนข้อที่ผิดทุกวัน"],PC.b],["7–8","สอบจำลองเต็มรูปแบบ",["สัปดาห์ละ 2 ครั้ง","ทวนเฉพาะข้อที่ผิด"],PC.g]];
 const day=[["ทวนข้อผิด",15,PC.p],["จุดอ่อนของสัปดาห์",40,PC.r],["กฎหมาย",15,PC.o],["อังกฤษ",10,PC.g]];
 return `<div class="card"><h2>แผน 8 สัปดาห์</h2><div class="plweeks">${W.map(([w,h,L,c])=>`<div style="--c:${c}"><span class="wk">สัปดาห์ ${w}</span><b>${h}</b>${L.map(l=>`<span class="k">${l}</span>`).join("")}</div>`).join("")}</div></div>
 <div class="card"><h2>หนึ่งวัน 60–90 นาทีพอ</h2><div class="pltime">${day.map(([n,m,c])=>`<div style="flex:${m};--c:${c}"><b>${n}</b><span>${m} นาที</span></div>`).join("")}</div>
  <div class="pltip">ทำทุกวันสำคัญกว่าทำนาน ดูวันที่ทำต่อเนื่องได้ที่หน้าสถิติ</div></div>
 <div class="card row"><a class="btn p" href="#coach">ดูจุดอ่อนของฉัน</a><a class="btn" href="#stats">สถิติการอ่าน</a></div>`}

function plAll(){return `<div class="card"><h2>ทริครายประเภทข้อสอบ</h2>${Object.entries(TIPS).map(([t,x])=>`<details><summary>${gIcon(t)} ${esc(t)}</summary><p style="margin:8px 0 0">${esc(x)}</p></details>`).join("")}</div>`}


// ---------- กฎหมาย: รักษาราชการแทน / ปฏิบัติราชการแทน (พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน 2534) ----------
const PL_PH=[["https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/ThaiKhufah%2C_Government_House_of_Thailand.jpg/500px-ThaiKhufah%2C_Government_House_of_Thailand.jpg","ตึกไทยคู่ฟ้า ทำเนียบรัฐบาล","ที่ทำงานของนายกรัฐมนตรีและคณะรัฐมนตรี (ฝ่ายการเมือง)","ภาพ: Abhichartt · CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:ThaiKhufah,_Government_House_of_Thailand.jpg",PC.r],
 ["https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Ministry_of_Interior_Building_%28Thailand%29_01.JPG/500px-Ministry_of_Interior_Building_%28Thailand%29_01.JPG","กระทรวงมหาดไทย","ส่วนกลาง: รัฐมนตรีว่าการ (การเมือง) คุมนโยบาย ปลัดกระทรวงและอธิบดี (ประจำ) คุมงาน","ภาพ: あばさー · สาธารณสมบัติ","https://commons.wikimedia.org/wiki/File:Ministry_of_Interior_Building_(Thailand)_01.JPG",PC.b],
 ["https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Surat_Thani_provincial_hall.jpg/500px-Surat_Thani_provincial_hall.jpg","ศาลากลางจังหวัดสุราษฎร์ธานี","ส่วนภูมิภาค: ผู้ว่าราชการจังหวัด รองผู้ว่าฯ ผู้ช่วยผู้ว่าฯ ปลัดจังหวัด ทำงานที่นี่","ภาพ: Ahoerstemeier · CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Surat_Thani_provincial_hall.jpg",PC.g]];
function plPhotos(){return `<div class="card"><h2>ตำแหน่งเหล่านี้ทำงานที่ไหน</h2><div class="plph">${PL_PH.map(([u,t,d,cr,link,c])=>`<figure style="--c:${c}"><img loading="lazy" src="${u}" alt="${t}"><figcaption><b>${t}</b><span class="k">${d}</span><a class="cr" href="${link}" target="_blank" rel="noopener">${cr}</a></figcaption></figure>`).join("")}</div></div>`}
// ตัวการ์ตูนคนวาดด้วย SVG: หัว + ตัว + ป้ายบนอก
function plAva(c,lab,badge){return `<svg viewBox="0 0 64 72" class="plava" role="img" aria-label="${lab}"><circle cx="32" cy="20" r="13" fill="#f6d7bf" stroke="#3b2f1e" stroke-width="1.5"/><path d="M19 15c2-9 24-9 26 0-6-4-20-4-26 0z" fill="#3b2f1e"/><circle cx="27" cy="21" r="1.6" fill="#3b2f1e"/><circle cx="37" cy="21" r="1.6" fill="#3b2f1e"/><path d="M28 27q4 3 8 0" stroke="#3b2f1e" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M10 70c0-17 10-27 22-27s22 10 22 27z" fill="${c}"/>${badge?`<rect x="22" y="52" width="20" height="10" rx="3" fill="#fff"/><text x="32" y="60" text-anchor="middle" font-size="8" font-weight="700" fill="${c}">${badge}</text>`:""}</svg>`}
function plLaw(){
 const L=[["นายกรัฐมนตรี","ม. 41",PC.r,"นายก",["รองนายกรัฐมนตรี"],"คณะรัฐมนตรีมอบหมายคนหนึ่ง","ครม. มอบหมายรัฐมนตรีคนใดคนหนึ่ง"],
  ["รัฐมนตรีว่าการกระทรวง","ม. 42",PC.r,"รมว.",["รัฐมนตรีช่วยว่าการ"],"คณะรัฐมนตรีมอบหมายคนหนึ่ง","ครม. มอบหมายรัฐมนตรีคนใดคนหนึ่ง"],
  ["ปลัดกระทรวง","ม. 44",PC.b,"ปลัด",["รองปลัดกระทรวง"],"รัฐมนตรีว่าการแต่งตั้ง (สำนักนายกฯ = นายกฯ แต่งตั้ง)","รัฐมนตรีแต่งตั้งข้าราชการไม่ต่ำกว่าอธิบดีหรือเทียบเท่า"],
  ["อธิบดี","ม. 46",PC.b,"อธิบดี",["รองอธิบดี"],"ปลัดกระทรวงแต่งตั้ง","ปลัดกระทรวงแต่งตั้งข้าราชการเทียบเท่ารองอธิบดี หรือหัวหน้ากองขึ้นไป"],
  ["ผู้ว่าราชการจังหวัด","ม. 56",PC.g,"ผวจ.",["รองผู้ว่าฯ","ผู้ช่วยผู้ว่าฯ","ปลัดจังหวัด"],"ปลัดกระทรวง (มหาดไทย) แต่งตั้ง","หัวหน้าส่วนราชการประจำจังหวัดที่ปลัดกระทรวงแต่งตั้ง"]];
 return plPhotos()+`<div class="card"><h2>รักษาราชการแทน กับ ปฏิบัติราชการแทน ต่างกันอย่างไร</h2><div class="plvs">
  <div style="--c:${PC.o}">${plAva(PC.o,"ผู้รักษาราชการแทน","แทน")}<b>รักษาราชการแทน</b><span class="k">ตำแหน่ง<u>ว่าง</u> หรือคนเดิม<u>ทำงานไม่ได้</u> (ลา ป่วย ไปต่างประเทศ)</span><span class="k">ลำดับคนแทนกำหนดไว้ใน<b>กฎหมาย</b> (ม. 41–47, 56) ไม่ต้องรอคำสั่ง</span><span class="tagx">ทำแทนได้<b>ทุกเรื่อง</b>ของตำแหน่งนั้น</span></div>
  <div style="--c:${PC.p}">${plAva(PC.p,"ผู้ปฏิบัติราชการแทน","มอบ")}<b>ปฏิบัติราชการแทน</b><span class="k">คนเดิม<u>ยังอยู่</u> แต่<u>มอบอำนาจ</u>บางเรื่องให้คนอื่นทำ (ม. 38)</span><span class="k">ต้องมี<b>หนังสือมอบอำนาจ</b> ตามหลักเกณฑ์ใน พ.ร.ฎ.</span><span class="tagx">ทำได้<b>เฉพาะเรื่องที่มอบ</b></span></div></div>
  <div class="pltip">ทั้งสองแบบ ผู้ทำแทนมีอำนาจเช่นเดียวกับผู้ที่ตนแทน (ม. 48) · ผู้รับมอบอำนาจ<b>ต้องรับมอบ</b> ปฏิเสธไม่ได้ (ม. 39)</div></div>
 <div class="card"><h2>ใครรักษาราชการแทนใคร</h2><p class="k" style="margin:0 0 10px">อ่านจากซ้ายไปขวา: ตำแหน่ง → คนแทนลำดับแรก → ถ้ามีหลายคน ใครเลือก → ถ้าไม่มีเลย</p>
  ${L.map(([pos,m,c,b,first,many,none])=>`<div class="plladder" style="--c:${c}"><div class="who">${pos=="นายกรัฐมนตรี"&&typeof PM_NOW!="undefined"?`<img class="pmface" src="${PM_NOW.img}" alt="${PM_NOW.name}" title="${PM_NOW.name}">`:plAva(c,pos,b)}<b>${pos}</b>${pos=="นายกรัฐมนตรี"&&typeof PM_NOW!="undefined"?`<span class="k">${PM_NOW.name}</span>`:""}<span class="mk">${m}</span></div>
   <div class="steps"><div class="st1">${first.map((f,i)=>`<span class="pill">${i?`<i>ถ้าไม่มี</i>`:""}${f}</span>`).join("")}</div><div class="st2"><span class="lb">มีหลายคน</span>${many}</div><div class="st3"><span class="lb">ไม่มีเลย</span>${none}</div></div></div>`).join("")}
  <div class="pltip"><b>แพทเทิร์นที่ต้องจำ:</b> ใช้ "รอง" ก่อนเสมอ · รองมีหลายคน ให้คนที่อยู่สูงกว่าหนึ่งขั้นเลือก · ฝ่ายการเมือง (นายกฯ รัฐมนตรี) ให้ <b>ครม.</b> เลือก · ผู้ว่าฯ มีลำดับยาวที่สุด จำว่า "รอง → ช่วย → ปลัด"</div></div>
 <div class="card"><h2>ข้าราชการการเมือง กับ ข้าราชการประจำ</h2><div class="plvs">
  <div style="--c:${PC.r}"><div class="avs">${plAva(PC.r,"นายกรัฐมนตรี","นายก")}${plAva(PC.r,"รัฐมนตรี","รมต.")}</div><b>ข้าราชการการเมือง</b><span class="k">นายกรัฐมนตรี รองนายกฯ รัฐมนตรีว่าการ รัฐมนตรีช่วยว่าการ และตำแหน่งการเมืองอื่นตาม พ.ร.บ.ระเบียบข้าราชการการเมือง</span><span class="tagx">มาตามรัฐบาล ไปตามรัฐบาล</span></div>
  <div style="--c:${PC.b}"><div class="avs">${plAva(PC.b,"ปลัดกระทรวง","ปลัด")}${plAva(PC.b,"อธิบดี","อธิบดี")}${plAva(PC.g,"ผู้ว่าราชการจังหวัด","ผวจ.")}</div><b>ข้าราชการประจำ</b><span class="k">ปลัดกระทรวง อธิบดี ผู้ว่าราชการจังหวัด นายอำเภอ และข้าราชการพลเรือนทั่วไป</span><span class="tagx">อยู่ตามสายบังคับบัญชา รัฐบาลเปลี่ยนก็ยังอยู่</span></div></div>
  <div class="pltip">ในตารางรักษาราชการแทน ตำแหน่งการเมือง (แถวสีแดง) ให้คณะรัฐมนตรีเลือกคนแทน ส่วนตำแหน่งประจำ (สีน้ำเงิน เขียว) ให้ผู้บังคับบัญชาในสายแต่งตั้ง</div></div>
 <div class="card row"><a class="btn" href="#read/admin">อ่านตัวบท พ.ร.บ.ระเบียบบริหารฯ</a><a class="btn" href="#map/admin">ผังความรู้</a></div>`}

XR.plan=tab=>{tab=PL_TABS.some(t=>t[0]==tab)?tab:"exam";
 const body={exam:plExam,series:plSeries,table:plTable,cond:plCond,weeks:plWeeks,all:plAll}[tab]();
 $("#app").innerHTML=`<div class="card"><h2 style="margin-bottom:6px">แผนและทริค</h2><div class="tabs" style="margin-top:0">${PL_TABS.map(([k,n])=>`<a href="#plan/${k}" class="${k==tab?"on":""}">${n}</a>`).join("")}</div></div>${body}`};
