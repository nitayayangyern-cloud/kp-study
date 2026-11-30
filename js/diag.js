// ภาพอธิบายประกอบผังความรู้ (ข้อมูลกฎหมายตรงกับผังและตัวบทในเว็บ)
const dgBox=(t,s,c="")=>`<div class="dgb ${c}"><b>${t}</b>${s?`<span>${s}</span>`:""}</div>`;
const dgArr=(t="")=>`<div class="dga"><i></i>${t?`<span>${t}</span>`:""}</div>`;
const venn=(type,a,b)=>{const W=150,H=96;let s="";
 if(type=="all")s=`<circle cx="75" cy="50" r="42" class="v2"/><circle cx="68" cy="56" r="20" class="v1"/><text x="68" y="60">${a}</text><text x="104" y="30">${b}</text>`;
 else if(type=="no")s=`<circle cx="40" cy="50" r="30" class="v1"/><circle cx="112" cy="50" r="30" class="v2"/><text x="40" y="54">${a}</text><text x="112" y="54">${b}</text>`;
 else if(type=="some")s=`<defs><clipPath id="vcB"><circle cx="97" cy="50" r="34"/></clipPath></defs><circle cx="55" cy="50" r="34" class="vx" clip-path="url(#vcB)"/><circle cx="55" cy="50" r="34" class="v1"/><circle cx="97" cy="50" r="34" class="v2"/><text x="40" y="54">${a}</text><text x="114" y="54">${b}</text><text x="76" y="54" class="sm">มี</text>`;
 else s=`<defs><mask id="vmB"><rect width="150" height="96" fill="#fff"/><circle cx="97" cy="50" r="34" fill="#000"/></mask></defs><circle cx="55" cy="50" r="34" class="vx" mask="url(#vmB)"/><circle cx="55" cy="50" r="34" class="v1"/><circle cx="97" cy="50" r="34" class="v2"/><text x="40" y="54" class="sm">มี</text><text x="114" y="54">${b}</text><text x="55" y="80" class="sm">${a}</text>`;
 return `<svg viewBox="0 0 ${W} ${H}" class="venn">${s}</svg>`};
const DIAG={
admin:`<div class="dg"><h3>โครงสร้างราชการแผ่นดิน (ม.4)</h3><div class="dgtree"><div class="dgroot">ราชการแผ่นดิน</div><div class="dgcols">
 <div class="dgc c1"><b>ส่วนกลาง (ม.7)</b><span>สำนักนายกฯ · กระทรวง · ทบวง · กรม</span><em>ทุกหน่วยเป็นนิติบุคคล</em></div>
 <div class="dgc c2"><b>ส่วนภูมิภาค (ม.51)</b><span>จังหวัด → ผู้ว่าราชการจังหวัด</span><em>จังหวัดเป็นนิติบุคคล (ม.52)</em><span>อำเภอ → นายอำเภอ</span><em>อำเภอไม่เป็นนิติบุคคล ตั้ง/ยุบ = พ.ร.ฎ. (ม.61)</em></div>
 <div class="dgc c3"><b>ส่วนท้องถิ่น (ม.70)</b><span>อบจ. · เทศบาล · สุขาภิบาล</span><em>อื่นตามกฎหมาย เช่น กทม. พัทยา</em></div></div></div>
 <h3>ผู้ว่าฯ ไม่อยู่ ใครรักษาราชการแทน (ม.56)</h3><div class="dgflow">${dgBox("ผู้ว่าฯ","","hi")}${dgArr()}${dgBox("รองผู้ว่าฯ")}${dgArr()}${dgBox("ผู้ช่วยผู้ว่าฯ")}${dgArr()}${dgBox("ปลัดจังหวัด")}${dgArr()}${dgBox("หัวหน้าส่วนราชการประจำจังหวัด","ที่อาวุโส")}</div></div>`,
adminproc:`<div class="dg"><h3>เส้นทางอุทธรณ์คำสั่งทางปกครอง</h3><div class="dgflow">${dgBox("ได้รับคำสั่ง","ต้องแจ้งสิทธิอุทธรณ์ (ม.40)","hi")}${dgArr("ภายใน 15 วัน")}${dgBox("ยื่นอุทธรณ์","เป็นหนังสือ ไม่ทุเลาการบังคับ (ม.44)")}${dgArr("30 วัน")}${dgBox("เจ้าหน้าที่ผู้ทำคำสั่ง","ไม่เห็นด้วย → รายงานผู้มีอำนาจ (ม.45)")}${dgArr("30 วัน")}${dgBox("ผู้มีอำนาจพิจารณาอุทธรณ์","ขยายได้ไม่เกิน 30 วัน","ok")}</div>
 <div class="dgnote"><b>ถ้าไม่แจ้งสิทธิอุทธรณ์</b> ระยะเวลาอุทธรณ์ขยายเป็น <b>1 ปี</b> (ม.40) · เพิกถอนคำสั่งที่ให้ประโยชน์ / ขอพิจารณาใหม่ ภายใน <b>90 วัน</b> นับแต่รู้เหตุ (ม.49, ม.54)</div>
 <h3>ตัวเลขการแจ้ง</h3><div class="dgnums"><div><b>7</b><span>วัน ยืนยันคำสั่งวาจาเป็นหนังสือ (ม.35)</span></div><div><b>7 / 15</b><span>วัน ไปรษณีย์ตอบรับ ใน/ต่างประเทศ (ม.71)</span></div><div><b>50+</b><span>คน แจ้งโดยปิดประกาศ ถือว่ารับเมื่อพ้น 15 วัน (ม.72)</span></div><div><b>30</b><span>วัน ออกคำสั่งเมื่อกฎหมายไม่กำหนดเวลา (ม.39/1)</span></div></div></div>`,
tort:`<div class="dg"><h3>เจ้าหน้าที่ทำละเมิด ใครรับผิด</h3><div class="dgsplit"><div class="dgroot">เจ้าหน้าที่ทำละเมิดต่อเอกชน</div><div class="dgcols">
 <div class="dgc c1"><b>ในการปฏิบัติหน้าที่</b><span>ผู้เสียหายฟ้อง <u>หน่วยงานของรัฐ</u> ฟ้องเจ้าหน้าที่ไม่ได้ (ม.5)</span>${dgArr()}<span>หน่วยงานจ่ายแล้ว ไล่เบี้ยเจ้าหน้าที่ได้เฉพาะ <u>จงใจ / ประมาทเลินเล่ออย่างร้ายแรง</u> (ม.8)</span><em>ไล่เบี้ยภายใน 1 ปีนับแต่วันจ่าย (ม.9) · หลายคนรับผิดเฉพาะส่วน ไม่ใช่ลูกหนี้ร่วม</em></div>
 <div class="dgc c3"><b>ไม่ใช่การปฏิบัติหน้าที่</b><span>เจ้าหน้าที่รับผิด <u>เป็นการเฉพาะตัว</u> ฟ้องหน่วยงานไม่ได้ (ม.6)</span></div></div></div>
 <div class="dgnums"><div><b>2 ปี</b><span>ละเมิดต่อหน่วยงานโดยตรง นับแต่รู้การละเมิดและรู้ตัวผู้ทำ (ม.10)</span></div><div><b>180 + 180</b><span>วัน หน่วยงานพิจารณาคำขอของผู้เสียหาย (ม.11)</span></div><div><b>90</b><span>วัน ไม่พอใจผลคำขอ ร้องทุกข์ (ม.11)</span></div></div></div>`,
goodgov:`<div class="dg"><h3>เป้าหมายการบริหารกิจการบ้านเมืองที่ดี 7 ข้อ (ม.6)</h3><div class="dgwheel">${["ประโยชน์สุขของประชาชน","ผลสัมฤทธิ์ต่อภารกิจรัฐ","มีประสิทธิภาพ คุ้มค่า","ไม่มีขั้นตอนเกินจำเป็น","ปรับภารกิจให้ทันสถานการณ์","อำนวยความสะดวก ตอบสนองประชาชน","ประเมินผลสม่ำเสมอ"].map((t,i)=>`<div><b>${i+1}</b><span>${t}</span></div>`).join("")}</div>
 <div class="dgnote">จำง่าย: <b>สุข → ผล → คุ้ม → ลดขั้น → ปรับ → สะดวก → ประเมิน</b> · ตอบหนังสือสอบถามภายใน <b>15 วัน</b> (ม.38)</div></div>`,
ethics:`<div class="dg"><h3>มาตรฐานทางจริยธรรม 7 ประการ (ม.5)</h3><div class="dgwheel">${["ยึดมั่นสถาบันหลัก","ซื่อสัตย์สุจริต รับผิดชอบ","กล้าทำสิ่งที่ถูกต้อง","ประโยชน์ส่วนรวมก่อน","มุ่งผลสัมฤทธิ์","เป็นธรรม ไม่เลือกปฏิบัติ","เป็นแบบอย่างที่ดี"].map((t,i)=>`<div><b>${i+1}</b><span>${t}</span></div>`).join("")}</div>
 <div class="dgnote">ทบทวนมาตรฐานทางจริยธรรม <b>ทุก 5 ปี</b> (ม.15) · ผู้ทรงคุณวุฒิใน ก.ม.จ. วาระ <b>3 ปี</b> ไม่เกิน 2 วาระติดกัน (ม.10)</div></div>`,
logic:`<div class="dg"><h3>เงื่อนไขภาษา: วาดวงกลมแทนการท่องจำ</h3><div class="dgvenn">
 <div>${venn("all","A","B")}<b>ทุก A เป็น B</b><span>วง A อยู่ในวง B ทั้งวง</span></div>
 <div>${venn("no","A","B")}<b>ไม่มี A เป็น B</b><span>สองวงแยกกันเด็ดขาด</span></div>
 <div>${venn("some","A","B")}<b>A บางส่วนเป็น B</b><span>มีพื้นที่ซ้อนกันอย่างน้อย 1 จุด</span></div>
 <div>${venn("somenot","A","B")}<b>A บางส่วนไม่เป็น B</b><span>มีส่วนของ A ที่อยู่นอก B</span></div></div>
 <div class="dgnote">"บาง" = อย่างน้อยหนึ่ง (อาจเป็นทั้งหมดก็ได้) ถ้าวาดได้ทั้งแบบที่ข้อสรุปจริงและไม่จริง = <b>ไม่แน่ชัด</b></div>
 <h3>เงื่อนไขสัญลักษณ์: ต่อสายให้ทิศเดียวกัน</h3><div class="dgchain"><span>A</span><i>&gt;</i><span>B</span><i>≥</i><span>C</span><i>=</i><span>D</span><i>&lt;</i><span>E</span></div>
 <div class="dgrow2"><div class="dgok"><b>A กับ D</b> เครื่องหมายไปทางเดียวกัน มี &gt; อย่างน้อยหนึ่งตัว → <b>A &gt; D ถูก</b></div><div class="dgbad"><b>B กับ E</b> มี ≥ แล้วเจอ &lt; สวนทาง → <b>ไม่แน่ชัด</b></div></div></div>`,
calc:`<div class="dg"><h3>ร้อยละซ้อนกัน: ฐานเปลี่ยนทุกครั้ง</h3><div class="dgbars"><div><i style="width:62.5%"></i><b>100</b><span>ทุน</span></div><div><i style="width:75%" class="up"></i><b>120</b><span>บวกกำไร 20%</span></div><div><i style="width:60%" class="dn"></i><b>96</b><span>ลดราคา 20% ของ 120</span></div></div>
 <div class="dgnote">+20% แล้ว −20% <b>ไม่ได้กลับมาที่ 100</b> แต่ขาดทุน 4% เพราะ 20% ครั้งที่สองคิดจาก 120</div>
 <h3>อนุกรม: ไล่ดูตามลำดับนี้</h3><div class="dgflow">${dgBox("ผลต่าง","คงที่?")}${dgArr()}${dgBox("ผลต่างชั้น 2","คงที่?")}${dgArr()}${dgBox("อัตราส่วน","คูณ/หารเท่ากัน?")}${dgArr()}${dgBox("ยกกำลัง","1,4,9,16 / 1,8,27")}${dgArr()}${dgBox("แยก 2 ชุด","ตำแหน่งคู่/คี่","ok")}</div>
 <h3>ทำงานร่วมกัน</h3><div class="dgnote">ก ทำเสร็จใน a วัน ข ทำเสร็จใน b วัน ช่วยกัน = <b>(a × b) ÷ (a + b)</b> วัน เช่น 6 กับ 12 → 72 ÷ 18 = 4 วัน</div></div>`,
eng:`<div class="dg"><h3>12 Tense บนเส้นเวลา</h3><div class="dgtense"><div class="th"></div><div class="th">อดีต</div><div class="th">ปัจจุบัน</div><div class="th">อนาคต</div>
 <div class="rh">Simple<span>ทำเป็นปกติ/จบ</span></div><div>V2<em>yesterday, ago</em></div><div>V1 / V-s<em>every day, usually</em></div><div>will + V1<em>tomorrow, next</em></div>
 <div class="rh">Continuous<span>กำลังทำ</span></div><div>was/were + V-ing<em>when … rang</em></div><div>is/am/are + V-ing<em>now, Look!</em></div><div>will be + V-ing<em>this time tomorrow</em></div>
 <div class="rh">Perfect<span>ทำเสร็จก่อนจุดเวลา</span></div><div>had + V3<em>by the time + V2</em></div><div>has/have + V3<em>since, for, already</em></div><div>will have + V3<em>by + อนาคต</em></div>
 <div class="rh">Perfect Cont.<span>ทำต่อเนื่องถึงจุดเวลา</span></div><div>had been + V-ing</div><div>has/have been + V-ing<em>for 2 hours</em></div><div>will have been + V-ing</div></div>
 <h3>If-clause 3 แบบ</h3><div class="dgrow3"><div><b>แบบ 1 · เป็นไปได้</b>If + V1, will + V1</div><div><b>แบบ 2 · ไม่จริงตอนนี้</b>If + V2 (were), would + V1</div><div><b>แบบ 3 · เสียดายอดีต</b>If + had V3, would have V3</div></div></div>`,
thai:`<div class="dg"><h3>เรียงประโยค: หาหัว หาหาง หาคู่</h3><div class="dgrow3"><div><b>หัวประโยค</b>มีประธานชัด ไม่ขึ้นด้วย จึง / แต่ / และ / ซึ่ง / ดังนั้น</div><div><b>คู่ที่ต้องติดกัน</b>เพราะ…จึง · แม้…ก็ · ถ้า…ก็ · ทั้ง…และ</div><div><b>หางประโยค</b>มักขึ้นด้วย เพื่อ / จึง / และ (รายการสุดท้าย)</div></div>
 <h3>อุปมาอุปไมย: ตั้งประโยคเชื่อม</h3><div class="dgflow">${dgBox("หมอ : โรงพยาบาล","\"หมอทำงานที่โรงพยาบาล\"")}${dgArr("ใช้ประโยคเดิม")}${dgBox("ครู : ?","\"ครูทำงานที่ ___\" → โรงเรียน","ok")}</div></div>`};
DIAG.law=DIAG.admin;
