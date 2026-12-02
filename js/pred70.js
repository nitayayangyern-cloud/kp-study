// ข้อสอบทำนายปี 70 ชุด A: ชุดตายตัว 100 ข้อ (ทำกี่รอบก็ได้ข้อเดิม)
// ผังข้อสอบมาจากแนวโน้มปี 67 → 68 → 69 ในข้อสอบที่ผู้สอบจำมา (นับเฉพาะสถิติ ไม่ได้คัดลอกข้อสอบ)
// อังกฤษและกฎหมายเขียนใหม่ทั้งหมด · คิดวิเคราะห์ใช้ตัวสร้างโจทย์แบบตรึง seed จึงได้ข้อเดิมทุกครั้ง
(()=>{
// ---------- สรุปแนวโน้ม (ตัวเลข = จำนวนข้อที่ผู้สอบจำมาได้ ปี 67 · 68 · 69) ----------
const TR70=[
 ["คิดวิเคราะห์ · คำนวณ","#f77474",[
  ["อนุกรม \"สลับ 2 ชุด\" พุ่งขึ้นชัด",[3,1,15],"up"],
  ["อนุกรม \"บวกสะสม\" (ตัวหน้า 2 ตัวบวกกัน) เพิ่งมาแรง",[1,0,9],"up"],
  ["ร้อยละ กำไร ขาดทุน ลดราคา",[2,6,19],"up"],
  ["โจทย์ปัญหาเงิน/จำนวน ตั้งสมการ",[3,1,24],"up"],
  ["ความเร็ว ระยะทาง เวลา",[1,4,13],"up"],
  ["โจทย์อายุ",[1,0,7],"new"],
  ["ตาราง/กราฟ กลับมาออก",[1,0,6],"up"],
  ["เปรียบเทียบสดมภ์ (ไม่ออกตั้งแต่ปี 60)",[0,0,0],"down"]]],
 ["คิดวิเคราะห์ · เหตุผลและภาษา","#7a64ee",[
  ["อุปมาอุปไมย ออกทุกรอบ ส่วนใหญ่เป็นคู่คำ",[9,2,41],"up"],
  ["เงื่อนไขสัญลักษณ์ ข้อสรุป 2 ข้อ",[0,5,10],"same"],
  ["เงื่อนไขภาษา (ทุก/บาง/ไม่มี เรียงลำดับคน)",[0,0,6],"new"]]],
 ["ภาษาอังกฤษ","#1FA7E1",[
  ["Conversation เปลี่ยนเป็นบทสนทนายาวเรื่องเดียว หลายช่อง",[3,4,24],"new"],
  ["Grammar: tense (since/for, perfect)",[1,6,14],"up"],
  ["Grammar: คำบอกปริมาณ few/little, Neither of + กริยาเอกพจน์",[1,4,12],"up"],
  ["Grammar: suggest that + V1, make + คน + V1",[0,1,6],"new"],
  ["Reading (ประกาศ/อีเมล + บทความ)",[4,14,21],"up"]]],
 ["ข้าราชการที่ดี","#f5a03c",[
  ["ระเบียบบริหารราชการแผ่นดิน ออกมากสุดทุกปี",[86,43,75],"same"],
  ["วิธีปฏิบัติราชการทางปกครอง",[21,14,24],"up"],
  ["มาตรฐานทางจริยธรรม (ปี 67 ออกหนักมาก)",[34,14,15],"down"]]]];
// มาตราที่ออกซ้ำ (นับข้อที่อ้างมาตรานั้น ปี 67 · 68 · 69)
const HOT70=[["ระเบียบบริหารฯ ม.8 ตั้ง/ยุบ/เปลี่ยนชื่อ ต้องตราเป็นอะไร",[10,7,7]],["ระเบียบบริหารฯ ม.4 ราชการ 3 ส่วน",[7,2,11]],["วิ.ปกครอง ม.5 คำสั่งทางปกครอง vs กฎ",[8,2,10]],["ระเบียบบริหารฯ ม.52 จังหวัด",[9,5,7]],["จริยธรรม ม.5 มาตรฐาน 7 ข้อ",[23,5,4]],["ละเมิด ม.5 ทำในหน้าที่ ฟ้องหน่วยงาน",[4,7,4]],["ระเบียบบริหารฯ ม.7 ส่วนกลาง",[8,2,5]],["จริยธรรม ม.6 ใครทำประมวลจริยธรรม",[6,1,5]],["ระเบียบบริหารฯ ม.20 รัฐมนตรี",[3,1,6]],["บ้านเมืองที่ดี ม.6 เป้าหมาย 7 ข้อ",[8,1,4]],["ละเมิด ม.8 ไล่เบี้ย",[7,0,4]],["วิ.ปกครอง ม.13 ห้ามพิจารณา",[0,3,4]],["ระเบียบบริหารฯ ม.53 คณะกรมการจังหวัด",[4,2,3]],["จริยธรรม ม.13 หน้าที่ ก.ม.จ.",[1,0,4]]];

// ---------- คิดวิเคราะห์ 50 ข้อ: [ตัวสร้าง, ชนิด, เงื่อนไขข้อความ, หัวข้อ, เหตุผลที่วางข้อนี้] ----------
const A70=[
 ["s70","alt2",null,"series","สลับ 2 ชุด แบบที่ออกมากสุดปี 69 (67: 3 · 68: 1 · 69: 15)"],
 ["s70","fib",null,"series","บวกสะสม มาแรงปี 69 (67: 1 · 69: 9)"],
 ["s70","diff2",null,"series","ผลต่าง 2 ชั้น ออกทุกปี"],
 ["s70","diffmul",null,"series","ผลต่างเป็นการคูณ ออกต่อเนื่อง 67–69"],
 ["s70","alt3",null,"series","สลับ 3 ชุด ปี 69 ออก 5 ข้อ"],
 ["percent",null,/ลด|กำไร|ขาดทุน/,"math","ร้อยละ/กำไร/ลดราคา (67: 2 · 68: 6 · 69: 19)"],
 ["mword",3,null,"math","โจทย์ปัญหาตั้งสมการ (69: 24 ข้อ)"],
 ["word",null,/ความเร็ว|กม/,"math","ความเร็ว ระยะทาง เวลา (69: 13 ข้อ)"],
 ["math",null,/อายุ/,"math","โจทย์อายุ โผล่ใหม่ปี 69 (7 ข้อ)"],
 ["op",null,null,"math","โอเปอเรชัน ∗ ออกทุกปี"],
 ...[1,2,3,4,5].map(i=>["table",null,null,"table","ตาราง 5 ข้อตามโครงข้อสอบ ปี 69 กลับมาออก"]),
 ...[1,2,3,4,5,6].map(i=>["sym2",null,null,"symbol","เงื่อนไขสัญลักษณ์ ข้อสรุป 2 ข้อ แบบหลัก (55%)"]),
 ...[1,2,3].map(i=>["symbol",null,null,"symbol","เรียงมากน้อย (30%)"]),
 ["sym1",null,null,"symbol","ข้อสรุปเดียว จริง/เท็จ/ไม่แน่ชัด (15%)"],
 ...[1,2,3,4,5].map(i=>["verbal",null,null,"verbal","เงื่อนไขภาษา ปี 69 เริ่มออกชัด"]),
 ...[1,2,3].map(i=>["ana","pair",null,"analogy","อุปมาคู่คำ A : B :: ? : ? (68%)"]),
 ...[1,2].map(i=>["ana","single",null,"analogy","อุปมาหาคำเดียว (32%)"]),
 ...[1,2,3,4,5].map(i=>["ord70",null,null,"order","เรียงข้อความมีหัวเรื่อง (1)–(4)"])];
const RD70=[["tp-rd1","ใจความสำคัญ"],["tp-rd7","ใจความสำคัญ"],["tp-rd12","ตั้งชื่อเรื่อง"],["tp-rd17","ใจความสำคัญ"],["tp-rd3","รายละเอียด ข้อใดไม่ตรง"],["tp-rd11","รายละเอียด ข้อใดตรง"],["tp-rd16","รายละเอียด"],["tp-rd10","ความหมายคำในบริบท"],["tp-rd5","จุดประสงค์ผู้เขียน"],["tp-rd8","น้ำเสียงผู้เขียน"]];
function fx(key,type,re,start){const G=GEN[key];for(let s=start;s<start+20000;s++){const o=G.make(rngOf(s),type);if(!re||re.test(o.q))return Object.assign({id:`gen-${key}-p${s}-0`,s:G.s,t:G.t,gen:1},o)}return null}

// ---------- อังกฤษและกฎหมาย (เขียนใหม่) ตัวเลือกแรก = คำตอบ แล้วหมุนตำแหน่งแบบตายตัว ----------
const CONV=`Situation: Napat is calling a company to change the date of a job interview.`;
const MAIL=`To: All Staff\nFrom: Human Resources\nSubject: Flexible Working Hours\n\nStarting from 1 July, staff may choose to start work at any time between 7:30 and 9:30 a.m., provided that they complete eight working hours a day. All staff must be present during the core hours of 10:00 a.m. to 3:00 p.m. Those who wish to join the scheme should fill in the request form on the intranet and obtain approval from their supervisor by 20 June. The scheme will be reviewed after six months.`;
const ROOF=`Many cities are now turning unused rooftops into small gardens. These rooftop gardens do more than make buildings look attractive. Plants absorb heat from the sun, so the rooms below stay cooler and less electricity is needed for air conditioning. The soil also holds rainwater, which reduces the risk of flooding after heavy storms. In addition, some gardens grow vegetables that are sold to local restaurants, creating income for building owners.\n\nHowever, rooftop gardens are not suitable for every building. Older roofs may not be strong enough to carry the weight of wet soil, and installation can be expensive. Experts therefore recommend that owners have their roofs inspected by an engineer before starting. Despite these challenges, city governments that offer tax reductions have seen the number of green roofs grow rapidly.`;
const E70=[
 ["e01","conv","Conversation",`${CONV}\n\nReceptionist: Good morning, Bright Logistics. How may I help you?\nNapat: __________`,["Good morning. This is Napat Srisuk. I'm calling about my interview on Thursday.","I'm fine, thank you. And you?","You're welcome. See you soon.","Yes, I'd like to leave a message for myself."],"ประโยคเปิดสายที่ดีคือ ทักทาย บอกชื่อ และบอกธุระ ตัวเลือก \"I'm fine…\" ใช้ตอบ How are you? ไม่ใช่ How may I help you?","บทสนทนายาวเรื่องเดียวหลายช่อง แบบที่ออกปี 69 รอบ 11–15"],
 ["e02","conv","Conversation",`${CONV}\n\nReceptionist: Certainly. Is there a problem with the date?\nNapat: __________`,["I'm afraid I have a family emergency that day.","No, I have no idea where it is.","Yes, it's very kind of you.","I'd rather not to come at all."],"ถูกถามว่ามีปัญหาเรื่องวันไหม ต้องตอบเหตุผลที่มาไม่ได้ I'm afraid… ใช้บอกข่าวไม่ดีอย่างสุภาพ · would rather ไม่ตามด้วย to","บทสนทนาต่อเนื่อง ช่องที่ 2"],
 ["e03","conv","Conversation",`${CONV}\n\nReceptionist: I understand. __________\nNapat: Friday morning would be perfect, if possible.`,["When would be convenient for you?","How long have you worked here?","Why did you apply for this job?","What time is it now?"],"คำตอบคือ \"Friday morning…\" เป็นการเสนอวันเวลา คำถามจึงต้องถามว่าสะดวกเมื่อไร (convenient)","ช่องว่างอยู่ฝั่งผู้ถาม (69 ออกแบบนี้หลายข้อ)"],
 ["e04","conv","Conversation",`${CONV}\n\nReceptionist: Friday at 10 a.m. is available. __________\nNapat: Yes, that works for me. Thank you.`,["Would that suit you?","Did you enjoy it?","Shall I take a message?","Have you been here before?"],"Napat ตอบ \"that works for me\" = เวลานั้นได้ คำถามจึงต้องถามว่าเวลานี้เหมาะไหม suit = เหมาะกับ","บทสนทนาต่อเนื่อง ช่องที่ 4"],
 ["e05","conv","Conversation",`${CONV}\n\nReceptionist: Great. Please bring a copy of your ID card on Friday.\nNapat: __________`,["Sure, I will. Thank you for your help.","Never mind. It doesn't matter.","Not at all. I'm sorry to hear that.","Congratulations on your new job!"],"ถูกขอให้นำบัตรมา ตอบรับและขอบคุณ ตัวเลือกอื่นใช้ผิดสถานการณ์ (Never mind = ไม่เป็นไร, sorry to hear that = เสียใจด้วย)","ปิดบทสนทนา"],
 ["e06","vocab","Vocabulary","All employees must __________ with the new safety regulations.",["comply","complain","compare","compete"],"comply with = ปฏิบัติตาม (กฎ ระเบียบ) · complain = บ่น · compare = เปรียบเทียบ · compete = แข่งขัน","ศัพท์ที่ทำงาน/ราชการ ออกทุกปี"],
 ["e07","vocab","Vocabulary","The meeting has been postponed until next Monday because the director is ill.\nThe word \"postponed\" is closest in meaning to __________.",["delayed","cancelled","announced","arranged"],"postpone = เลื่อนออกไป ตรงกับ delay · cancel = ยกเลิก (ไม่มีวันใหม่) ประโยคบอก until next Monday แปลว่ายังจัด แค่เลื่อน","ถามความหมายคำในประโยค (closest in meaning) แบบปี 69"],
 ["e08","vocab","Vocabulary","Applicants must have at least two years of relevant __________ in project management.",["experience","experiment","expense","expression"],"relevant experience = ประสบการณ์ที่เกี่ยวข้อง · experiment = การทดลอง · expense = ค่าใช้จ่าย · expression = การแสดงออก","คำหน้าตาคล้ายกัน (ex-) หลอกบ่อย"],
 ["e09","vocab","Vocabulary","The new policy will be __________ next month; until then, the old rules still apply.",["implemented","imitated","implied","imported"],"implement a policy = นำนโยบายไปใช้ · imitate = เลียนแบบ · imply = บอกเป็นนัย · import = นำเข้า","ศัพท์นโยบาย/ราชการ"],
 ["e10","vocab","Vocabulary","The instructions were so ambiguous that nobody knew what to do.\nThe word OPPOSITE in meaning to \"ambiguous\" is __________.",["clear","vague","confusing","uncertain"],"ambiguous = กำกวม คำตรงข้ามคือ clear (ชัดเจน) · vague, confusing, uncertain มีความหมายใกล้เคียง ambiguous ซึ่งเป็นกับดัก","ถามคำตรงข้าม ระวังอ่านโจทย์ไม่ครบ"],
 ["e11","grammar","Grammar","Our team __________ on this project since January.",["has been working","is working","worked","works"],"since + จุดเวลา = ทำมาตั้งแต่อดีตจนถึงตอนนี้ ใช้ present perfect (continuous) → has been working","tense + since/for ออกมากสุดในหมวด Grammar (67: 1 · 68: 6 · 69: 14)"],
 ["e12","grammar","Grammar","Neither of the reports __________ ready for the meeting yet.",["is","are","were","have been"],"Neither of + นามพหูพจน์ ถือเป็นประธานเอกพจน์ → is · yet และบริบทปัจจุบันจึงไม่ใช้ were","Neither of ออกซ้ำในปี 69"],
 ["e13","grammar","Grammar","The director suggested that every staff member __________ the training before June.",["attend","attends","attended","to attend"],"suggest/recommend/request that + ประธาน + V1 (subjunctive) ไม่เติม s แม้ประธานเป็นเอกพจน์ → attend","subjunctive ออกใหม่ในปี 69"],
 ["e14","grammar","Grammar","I'm looking forward to __________ you at the conference.",["seeing","see","saw","be seen"],"look forward to + V-ing (to ตรงนี้เป็นบุพบท ไม่ใช่ to + V1) → seeing","gerund/infinitive ออกต่อเนื่อง 67–69"],
 ["e15","grammar","Grammar","We have very __________ time left, so we must hurry.",["little","few","a few","many"],"time นับไม่ได้ ใช้ little/a little · ความหมาย \"เหลือน้อย ต้องรีบ\" เป็นเชิงลบ → very little","คำบอกปริมาณ (67: 1 · 68: 4 · 69: 12)"],
 ["e16","ereading","Reading",`${MAIL}\n\nWhat is the main purpose of this message?`,["To announce a new flexible working hours scheme","To invite staff to a training session","To report the results of a staff survey","To ask staff to work overtime"],"หัวเรื่องคือ Flexible Working Hours และเนื้อหาบอกกติกาการเลือกเวลาเข้างาน จึงเป็นการประกาศโครงการใหม่","Reading แบบประกาศ/อีเมลสั้น"],
 ["e17","ereading","Reading",`${MAIL}\n\nAccording to the message, which statement is TRUE?`,["Staff must be at work from 10:00 a.m. to 3:00 p.m.","Staff may work fewer than eight hours a day.","The scheme starts on 20 June.","Staff do not need their supervisor's approval."],"core hours 10:00–15:00 ต้องอยู่ทุกคน · ต้องทำครบ 8 ชั่วโมง · เริ่ม 1 July (20 June คือวันส่งคำขอ) · ต้องได้รับอนุมัติจาก supervisor","ถามรายละเอียด TRUE/NOT TRUE"],
 ["e18","ereading","Reading",`${MAIL}\n\nIf an employee starts work at 9:30 a.m., what is the earliest time he can finish work?`,["5:30 p.m.","3:00 p.m.","4:30 p.m.","6:30 p.m."],"ต้องทำงานครบ 8 ชั่วโมง 9:30 + 8 ชั่วโมง = 17:30 (5:30 p.m.)","ถามแบบต้องคิดต่อจากข้อมูล"],
 ["e19","ereading","Reading",`${MAIL}\n\nThe phrase \"provided that\" is closest in meaning to __________.`,["as long as","even though","because","unless"],"provided that = โดยมีเงื่อนไขว่า ตรงกับ as long as · unless = เว้นแต่ (ความหมายกลับกัน)","ความหมายคำเชื่อมในบริบท"],
 ["e20","ereading","Reading",`${ROOF}\n\nWhat is the main idea of the passage?`,["Rooftop gardens offer several benefits but need careful planning.","Rooftop gardens are too expensive for most cities.","Air conditioning is the main cause of high electricity use.","Restaurants prefer vegetables from rooftop gardens."],"ย่อหน้าแรกบอกประโยชน์หลายข้อ ย่อหน้าสองบอกข้อจำกัดและคำแนะนำ ใจความรวมจึงเป็น \"มีประโยชน์ แต่ต้องวางแผน\"","Reading บทความยาว ถามใจความ"],
 ["e21","ereading","Reading",`${ROOF}\n\nWhich of the following is NOT mentioned as a benefit of rooftop gardens?`,["They increase the price of land in the city.","They keep the rooms below cooler.","They reduce the risk of flooding.","They can create income for building owners."],"บทความพูดถึง ห้องเย็นลง ลดน้ำท่วม และสร้างรายได้ แต่ไม่ได้พูดถึงราคาที่ดิน","ถาม NOT mentioned"],
 ["e22","ereading","Reading",`${ROOF}\n\nThe word \"carry\" in \"carry the weight of wet soil\" is closest in meaning to __________.`,["support","deliver","remove","measure"],"carry the weight = รับน้ำหนักได้ ตรงกับ support · deliver = ส่งของ (ความหมายอื่นของ carry ที่เป็นกับดัก)","ความหมายคำในบริบท"],
 ["e23","ereading","Reading",`${ROOF}\n\nWhy do experts recommend that owners have their roofs inspected?`,["To make sure the roof can hold the weight of the garden","To receive a tax reduction from the city","To find out which vegetables grow best","To reduce the cost of installation"],"ประโยคก่อนหน้าบอกว่าหลังคาเก่าอาจรับน้ำหนักดินเปียกไม่ไหว จึงแนะนำให้วิศวกรตรวจ (therefore)","ถามเหตุผล"],
 ["e24","ereading","Reading",`${ROOF}\n\nIn \"The soil also holds rainwater, which reduces the risk of flooding\", the word \"which\" refers to __________.`,["the soil holding rainwater","heavy storms","the risk","the rooms below"],"which ขยายทั้งข้อความก่อนหน้า คือการที่ดินอุ้มน้ำฝน ซึ่งช่วยลดน้ำท่วม","ถามคำอ้างอิง"],
 ["e25","ereading","Reading",`${ROOF}\n\nWhat can be inferred about tax reductions?`,["They encourage more owners to build green roofs.","They make old roofs stronger.","They directly reduce flooding.","They are offered by local restaurants."],"เมืองที่ลดภาษีให้ เห็นจำนวนหลังคาเขียวเพิ่มเร็ว จึงอนุมานได้ว่าการลดภาษีจูงใจให้คนทำมากขึ้น","ถามอนุมาน"]];
const L70=[
 ["l01","l_admin","admin","การจัดตั้งกรมขึ้นใหม่ในกระทรวงหนึ่ง ต้องตราเป็นกฎหมายประเภทใด",["พระราชบัญญัติ","พระราชกฤษฎีกา","กฎกระทรวง","มติคณะรัฐมนตรี"],"ม.8 จัดตั้ง รวม โอน สำนักนายกฯ กระทรวง ทบวง กรม ⇒ พ.ร.บ. · ถ้ายุบ เปลี่ยนชื่อ หรือรวม/โอนที่ไม่เพิ่มตำแหน่งและงบประมาณ ⇒ พ.ร.ฎ. · แบ่งส่วนราชการภายในกรม ⇒ กฎกระทรวง","ม.8 ออก 3 ปีติด (67: 10 · 68: 7 · 69: 7)"],
 ["l02","l_admin","admin","การจัดระเบียบบริหารราชการส่วนกลางยึดหลักการใด",["รวมอำนาจ","แบ่งอำนาจ","กระจายอำนาจ","มอบอำนาจ"],"ม.4 ส่วนกลาง = รวมอำนาจ · ส่วนภูมิภาค = แบ่งอำนาจ · ส่วนท้องถิ่น = กระจายอำนาจ","ม.4 (67: 7 · 68: 2 · 69: 11)"],
 ["l03","l_admin","admin","ข้อใดถูกต้องเกี่ยวกับจังหวัด",["เป็นนิติบุคคล และการตั้ง ยุบ หรือเปลี่ยนเขตต้องตราเป็นพระราชบัญญัติ","ไม่เป็นนิติบุคคล และการตั้งจังหวัดตราเป็นพระราชกฤษฎีกา","เป็นนิติบุคคล และการตั้งจังหวัดตราเป็นพระราชกฤษฎีกา","ไม่เป็นนิติบุคคล และการตั้งจังหวัดตราเป็นพระราชบัญญัติ"],"ม.52 จังหวัดเป็นนิติบุคคล ตั้ง ยุบ เปลี่ยนเขตต้องเป็น พ.ร.บ. · ส่วนอำเภอไม่เป็นนิติบุคคล ตั้งโดย พ.ร.ฎ. (ม.61) สองตัวนี้สลับกันบ่อยในตัวเลือก","ม.52 (67: 9 · 68: 5 · 69: 7)"],
 ["l04","l_admin","admin","สำนักนายกรัฐมนตรีมีฐานะเป็นส่วนราชการระดับใด",["กระทรวง","กรม","ทบวง","หน่วยงานอิสระ"],"ม.7 ส่วนกลางมี สำนักนายกฯ กระทรวง ทบวง กรม โดยสำนักนายกฯ มีฐานะเป็นกระทรวง","ม.7 (67: 8 · 68: 2 · 69: 5)"],
 ["l05","l_admin","admin","ผู้ใดเป็นกรรมการและเลขานุการของคณะกรมการจังหวัด",["หัวหน้าสำนักงานจังหวัด","ปลัดจังหวัด","รองผู้ว่าราชการจังหวัด","อัยการจังหวัด"],"ม.53 คณะกรมการจังหวัด ผู้ว่าฯ เป็นประธาน ปลัดจังหวัดและอัยการจังหวัดเป็นกรรมการ หัวหน้าสำนักงานจังหวัดเป็นกรรมการและเลขานุการ","ม.53 (67: 4 · 68: 2 · 69: 3)"],
 ["l06","l_admin","admin","ตำแหน่งผู้ว่าราชการจังหวัดว่างลง ผู้ใดรักษาราชการแทนเป็นลำดับแรก",["รองผู้ว่าราชการจังหวัด","ปลัดจังหวัด","ผู้ช่วยผู้ว่าราชการจังหวัด","หัวหน้าสำนักงานจังหวัด"],"ม.56 ลำดับคือ รองผู้ว่าฯ → ผู้ช่วยผู้ว่าฯ → ปลัดจังหวัด → หัวหน้าส่วนราชการประจำจังหวัด","ม.56 (68: 3 · 69: 2)"],
 ["l26","l_admin","admin","ในกระทรวง ผู้ใดมีอำนาจกำหนดนโยบาย เป้าหมาย และผลสัมฤทธิ์ของกระทรวง และเป็นผู้บังคับบัญชาข้าราชการ",["รัฐมนตรีว่าการกระทรวง","ปลัดกระทรวง","รัฐมนตรีช่วยว่าการกระทรวง","อธิบดี"],"ม.20 รัฐมนตรีว่าการ (ข้าราชการการเมือง) บังคับบัญชาข้าราชการ กำหนดนโยบาย เป้าหมาย ผลสัมฤทธิ์ · ปลัดกระทรวงบังคับบัญชารองจากรัฐมนตรี ดูแลราชการประจำ (ม.21) · รัฐมนตรีช่วยว่าการทำตามที่ได้รับมอบหมาย","ม.20 (67: 3 · 68: 1 · 69: 6)"],
 ["l07","l_good","goodgov","ข้อใดไม่ใช่เป้าหมายของการบริหารกิจการบ้านเมืองที่ดี ตาม ม.6 พ.ร.ฎ. 2546",["เพิ่มจำนวนส่วนราชการให้ครอบคลุมทุกพื้นที่","เกิดประโยชน์สุขของประชาชน","ไม่มีขั้นตอนการปฏิบัติงานเกินความจำเป็น","มีการประเมินผลการปฏิบัติราชการอย่างสม่ำเสมอ"],"เป้าหมาย 7 ข้อ: ประโยชน์สุข · ผลสัมฤทธิ์ · ประสิทธิภาพคุ้มค่า · ลดขั้นตอน · ปรับปรุงภารกิจ · อำนวยความสะดวก · ประเมินผล (สุข สัม สิทธิ ลด ปรับ สะ ประเมิน) ไม่มีการเพิ่มส่วนราชการ","ม.6 (67: 8 · 68: 1 · 69: 4)"],
 ["l08","l_good","goodgov","ส่วนราชการพบว่าปัญหาที่ประชาชนร้องเรียนเกิดจากส่วนราชการอื่น ต้องแจ้งส่วนราชการนั้น และต้องแจ้งหน่วยงานใดให้ทราบด้วย",["สำนักงาน ก.พ.ร.","สำนักงาน ก.พ.","สำนักงบประมาณ","ผู้ตรวจการแผ่นดิน"],"ม.8 ปัญหาเกิดจากส่วนราชการอื่น ให้แจ้งส่วนราชการนั้นแก้ไข และแจ้ง ก.พ.ร. ทราบด้วย","ม.8 (68: 3 · 69: 2)"],
 ["l09","l_good","goodgov","ส่วนราชการทำแผนลดรายจ่ายต่อหน่วย เสนอสำนักงบประมาณ กรมบัญชีกลาง และ ก.พ.ร. ถ้าไม่มีการทักท้วงภายในกี่วัน ให้ดำเนินการตามแผนได้",["15 วัน","7 วัน","30 วัน","60 วัน"],"ม.21 ไม่ทักท้วงภายใน 15 วัน ใช้แผนได้ · ตัวเลข 15 วันใน พ.ร.ฎ.นี้มี 3 จุด: ม.21 ไม่ทักท้วง · ม.24 แจ้งผลอนุญาต · ม.38 ตอบประชาชน","ม.21 (68: 1 · 69: 3)"],
 ["l10","l_good","goodgov","ข้อใดถูกต้องเกี่ยวกับ \"ความคุ้มค่า\" ในการประเมินภารกิจของรัฐ ตาม พ.ร.ฎ. บริหารกิจการบ้านเมืองที่ดี",["รวมถึงประโยชน์หรือผลเสียทางสังคมที่ไม่อาจคำนวณเป็นตัวเงินได้","คิดเฉพาะผลตอบแทนที่คำนวณเป็นตัวเงิน","ประเมินโดยสำนักงาน ก.พ. แล้วรายงานรัฐสภา","ใช้เฉพาะกับรัฐวิสาหกิจ"],"ม.22 ความคุ้มค่ารวมประโยชน์หรือผลเสียทางสังคมที่คำนวณเป็นตัวเงินไม่ได้ด้วย ผู้ประเมินคือสภาพัฒน์และสำนักงบประมาณ รายงาน ครม.","หมวดคุ้มค่า ออกคู่กับ ม.21"],
 ["l11","l_good","goodgov","ประชาชนมีหนังสือสอบถามเรื่องที่อยู่ในอำนาจหน้าที่ของส่วนราชการ ส่วนราชการต้องตอบหรือแจ้งการดำเนินการภายในกี่วัน",["15 วัน","7 วัน","30 วัน","45 วัน"],"ม.38 ตอบคำถามหรือแจ้งการดำเนินการภายใน 15 วัน","ตัวเลขวันใน พ.ร.ฎ. ออกเกือบทุกปี"],
 ["l13","l_proc","adminproc","ข้อใดเป็น \"คำสั่งทางปกครอง\"",["นายอำเภอมีคำสั่งไม่อนุญาตให้นาย ก. ตั้งโรงงาน","กระทรวงออกกฎกระทรวงกำหนดค่าธรรมเนียม","เทศบาลออกเทศบัญญัติห้ามจอดรถในเขตเทศบาล","คณะรัฐมนตรีมีมติอนุมัติงบประมาณ"],"ม.5 คำสั่งทางปกครองกระทบสิทธิบุคคลเป็นการเฉพาะ (เช่น ไม่อนุญาตให้นาย ก.) · กฎกระทรวงและเทศบัญญัติใช้เป็นการทั่วไปจึงเป็น \"กฎ\" · ครม. ไม่อยู่ในบังคับ พ.ร.บ.นี้ (ม.4)","ม.5 (67: 8 · 68: 2 · 69: 10)"],
 ["l14","l_proc","adminproc","ข้อใดเป็นเหตุที่เจ้าหน้าที่ต้องห้ามทำการพิจารณาทางปกครอง ตาม ม.13",["เป็นเจ้าหนี้ของคู่กรณี","เกิดในจังหวัดเดียวกับคู่กรณี","จบการศึกษาจากสถาบันเดียวกับคู่กรณี","เคยพบคู่กรณีในงานสัมมนา"],"ม.13 ห้ามพิจารณาเมื่อเป็นคู่กรณีเอง · คู่หมั้น/คู่สมรส · ญาติ · ผู้แทน/ตัวแทน · เจ้าหนี้ ลูกหนี้ หรือนายจ้าง ของคู่กรณี","ม.13 (68: 3 · 69: 4)"],
 ["l15","l_proc","adminproc","พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง ไม่ใช้บังคับกับข้อใด",["การพิจารณาพิพากษาคดีของศาล","การออกใบอนุญาตก่อสร้างอาคารของเทศบาล","การสั่งให้รื้อถอนอาคารของกรุงเทพมหานคร","การไม่รับจดทะเบียนพาณิชย์ของเจ้าหน้าที่"],"ม.4 ไม่ใช้กับ 9 เรื่อง เช่น รัฐสภาและ ครม. · องค์กรตามรัฐธรรมนูญ · การพิจารณาพิพากษาคดีของศาล · ทหารด้านยุทธการ · ยุติธรรมทางอาญา · องค์การศาสนา","ม.4 (67: 2 · 69: 2)"],
 ["l16","l_proc","adminproc","ผู้รับคำสั่งทางปกครองที่ไม่เห็นด้วย ต้องยื่นอุทธรณ์ต่อผู้ใด ภายในกี่วัน",["เจ้าหน้าที่ผู้ทำคำสั่ง ภายใน 15 วัน","ผู้บังคับบัญชาของเจ้าหน้าที่ ภายใน 15 วัน","ศาลปกครอง ภายใน 90 วัน","เจ้าหน้าที่ผู้ทำคำสั่ง ภายใน 30 วัน"],"ม.44 อุทธรณ์ต่อเจ้าหน้าที่ผู้ทำคำสั่งภายใน 15 วันนับแต่ได้รับแจ้ง · เจ้าหน้าที่พิจารณาใน 30 วัน (ม.45)","อุทธรณ์ 15 วัน ออกเกือบทุกปี"],
 ["l17","l_proc","adminproc","คำสั่งทางปกครองที่ทำเป็นหนังสือ กรณีใดไม่ต้องจัดให้มีเหตุผล",["คำสั่งนั้นตรงตามคำขอและไม่กระทบสิทธิของบุคคลอื่น","คำสั่งปฏิเสธคำขออนุญาต","คำสั่งเพิกถอนใบอนุญาต","คำสั่งให้ชำระเงินแก่ทางราชการ"],"ม.37 ไม่ต้องให้เหตุผล 4 กรณี: ตรงตามคำขอไม่กระทบผู้อื่น · รู้กันอยู่แล้ว · ต้องเป็นความลับ · ออกด้วยวาจาหรือเร่งด่วน","ม.37 (68: 2 · 69: 1)"],
 ["l19","l_tort","tort","เจ้าหน้าที่ขับรถราชการไปปฏิบัติหน้าที่ แล้วชนรถของประชาชนเสียหาย ผู้เสียหายต้องฟ้องผู้ใด",["หน่วยงานของรัฐที่เจ้าหน้าที่สังกัด","ตัวเจ้าหน้าที่ผู้ขับรถ","ทั้งเจ้าหน้าที่และหน่วยงานร่วมกัน","กระทรวงการคลังทุกกรณี"],"ม.5 ทำละเมิดในการปฏิบัติหน้าที่ ผู้เสียหายฟ้องหน่วยงานของรัฐ ฟ้องเจ้าหน้าที่ไม่ได้ · ฟ้องกระทรวงการคลังเฉพาะเมื่อเจ้าหน้าที่ไม่สังกัดหน่วยงานใด","ละเมิด ม.5 (67: 4 · 68: 7 · 69: 4)"],
 ["l20","l_tort","tort","หน่วยงานของรัฐชดใช้ค่าสินไหมทดแทนให้ผู้เสียหายแล้ว จะเรียกให้เจ้าหน้าที่ชดใช้คืนได้เมื่อใด",["เจ้าหน้าที่กระทำโดยจงใจหรือประมาทเลินเล่ออย่างร้ายแรง","ได้ทุกกรณี","เมื่อเจ้าหน้าที่ประมาทเลินเล่อธรรมดา","เมื่อผู้บังคับบัญชาเห็นสมควร"],"ม.8 ไล่เบี้ยได้เฉพาะจงใจหรือประมาทเลินเล่ออย่างร้ายแรง ประมาทธรรมดาไล่เบี้ยไม่ได้ · อายุความไล่เบี้ย 1 ปีนับแต่จ่ายค่าสินไหม (ม.9)","ละเมิด ม.8 (67: 7 · 69: 4)"],
 ["l27","l_tort","tort","หน่วยงานของรัฐเสียหายจากการกระทำละเมิดของเจ้าหน้าที่โดยตรง สิทธิเรียกให้เจ้าหน้าที่ชดใช้มีอายุความกี่ปี นับแต่วันที่หน่วยงานรู้ถึงการละเมิดและรู้ตัวเจ้าหน้าที่ผู้ต้องชดใช้",["2 ปี","1 ปี","5 ปี","10 ปี"],"ม.10 ละเมิดต่อหน่วยงานโดยตรง อายุความ 2 ปี นับแต่รู้การละเมิดและรู้ตัวเจ้าหน้าที่ · ส่วนไล่เบี้ยหลังจ่ายค่าสินไหมให้ผู้เสียหายแล้ว อายุความ 1 ปีนับแต่วันที่จ่าย (ม.9)","ละเมิด ม.10 (68: 2 · 69: 3) และ ม.9 (69: 4)"],
 ["l21","l_eth","ethics","ข้อใดไม่ใช่มาตรฐานทางจริยธรรม ตาม ม.5 พ.ร.บ. มาตรฐานทางจริยธรรม พ.ศ. 2562",["ปฏิบัติตามคำสั่งผู้บังคับบัญชาทุกกรณี","กล้าตัดสินใจและกระทำในสิ่งที่ถูกต้องชอบธรรม","ปฏิบัติหน้าที่อย่างเป็นธรรมและไม่เลือกปฏิบัติ","มุ่งผลสัมฤทธิ์ของงาน"],"ม.5 มี 7 ข้อ: ยึดมั่นสถาบันหลัก · ซื่อสัตย์สุจริต · กล้าตัดสินใจทำสิ่งถูกต้อง · ประโยชน์ส่วนรวม · มุ่งผลสัมฤทธิ์ · เป็นธรรมไม่เลือกปฏิบัติ · เป็นแบบอย่างที่ดี ไม่มีการทำตามคำสั่งทุกกรณี","จริยธรรม ม.5 ออกมากสุดของฉบับ (67: 23 · 68: 5 · 69: 4)"],
 ["l22","l_eth","ethics","ผู้ใดมีหน้าที่จัดทำประมวลจริยธรรมของข้าราชการการเมือง",["คณะรัฐมนตรี","ก.พ.","ก.ม.จ.","รัฐสภา"],"ม.6 ถ้าไม่มีองค์กรกลางบริหารงานบุคคล: ครม. ⇒ ข้าราชการการเมือง · สภากลาโหม ⇒ ทหาร · สคร. ⇒ รัฐวิสาหกิจ · ก.พ.ม. ⇒ องค์การมหาชน","จริยธรรม ม.6 (67: 6 · 68: 1 · 69: 5)"],
 ["l23","l_eth","ethics","ก.ม.จ. ต้องรายงานสรุปผลการรักษาจริยธรรมต่อคณะรัฐมนตรีอย่างน้อยปีละกี่ครั้ง",["1 ครั้ง","2 ครั้ง","4 ครั้ง","ทุก 5 ปี"],"ม.13(5) รายงาน ครม. อย่างน้อยปีละ 1 ครั้ง · ส่วน \"ทุก 5 ปี\" คือรอบทบทวนมาตรฐานทางจริยธรรม (ม.15) เป็นกับดัก","จริยธรรม ม.13 (67: 1 · 69: 4)"],
 ["l24","l_crim","crim","เจ้าพนักงานเรียกเงินจากประชาชนเพื่อแลกกับการเร่งออกใบอนุญาตให้ เป็นความผิดตามประมวลกฎหมายอาญามาตราใด",["มาตรา 149","มาตรา 157","มาตรา 161","มาตรา 165"],"ม.149 เรียก รับ หรือยอมจะรับทรัพย์เพื่อกระทำหรือไม่กระทำการในตำแหน่ง (รับสินบน) โทษสูงสุดถึงประหารชีวิต · ม.157 ปฏิบัติหน้าที่โดยมิชอบ · ม.161 ปลอมเอกสาร · ม.165 ขัดขวางการบังคับตามกฎหมาย","อาญากลุ่มทุจริต ม.147–151 ออกทุกปี"],
 ["l25","l_crim","crim","ความผิดฐานปฏิบัติหรือละเว้นการปฏิบัติหน้าที่โดยมิชอบ ตามประมวลกฎหมายอาญา มาตรา 157 มีระวางโทษจำคุกเท่าใด",["1–10 ปี","5–20 ปี","ไม่เกิน 5 ปี","ไม่เกิน 1 ปี"],"ม.157 จำคุก 1–10 ปี หรือปรับ 2 หมื่น–2 แสน หรือทั้งจำทั้งปรับ · 5–20 ปีเป็นโทษกลุ่มทุจริต ม.147–151","ม.157 ออกบ่อยที่สุดในหมวดอาญา"]];
const rot=id=>[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%4;
const mk=(id,s,t,r,q,c,x,w,k)=>{const n=rot(id),cc=c.map((_,i)=>c[(i-n+4)%4]);return{id:"p70-"+id,s,t,r,lv:2,q,c:cc,a:n,x:`${x}\nดังนั้น ${c[0]}`,gen:1,w,k}};
const TK={};
// สร้างชุดครั้งเดียวตอนเรียกครั้งแรก (ตัวสร้างทำงานได้ก็ต่อเมื่อโหลดไฟล์ครบแล้ว)
let SET=null;
function setA(){if(SET)return SET;const out=[];
 A70.forEach(([key,type,re,k,w],i)=>{const q=fx(key,type,re,70001+i*1009);if(q){q.w=w;q.k=k;out.push(q)}});
 RD70.forEach(([id,w])=>{const q=Q.find(x=>x.id==id);if(q)out.push(Object.assign({},q,{w:"การอ่าน · "+w,k:"reading"}))});
 E70.forEach(([id,k,t,q,c,x,w])=>out.push(mk(id,"eng",t,"",q,c,x,w,k)));
 L70.forEach(([id,k,r,q,c,x,w])=>out.push(mk(id,"law",{admin:"ระเบียบบริหารราชการแผ่นดิน",goodgov:"บริหารกิจการบ้านเมืองที่ดี",adminproc:"วิธีปฏิบัติราชการทางปกครอง",tort:"ความรับผิดทางละเมิด",ethics:"มาตรฐานทางจริยธรรม",crim:"ประมวลกฎหมายอาญา (เจ้าพนักงาน)"}[r],r,q,c,x,w,k)));
 out.forEach(q=>{if(q.id.startsWith("p70-"))TK[q.id]=q.k});return SET=out}
window.PRED70=setA;
// ให้โค้ชนับข้อของชุดนี้เข้าหัวข้อได้
const _tp=topicOf;topicOf=function(id){if(id.startsWith("p70-")){setA();return TK[id]||null}return _tp(id)};

MOCKS.p70={n:"ข้อสอบทำนายปี 70 ชุด A",q:100,min:180,mix:{calc:15,logic:20,thai:15,eng:25,law:25}};
const _bmp=buildMock;buildMock=function(mode){return mode=="p70"?setA().map(q=>JSON.parse(JSON.stringify(q))):_bmp(mode)};

// ---------- หน้าแสดงผล ----------
const yv=v=>{const m=Math.max(...v,1);return `<span class="p7y">${v.map((n,i)=>`<i style="--h:${2+Math.round(n/m*20)}px"><b>${n}</b><em>${["67","68","69"][i]}</em></i>`).join("")}</span>`};
const TAG={up:["มาแรง","up"],new:["มาใหม่","new"],same:["คงที่","same"],down:["ลดลง","down"]};
R.pred70=()=>{const L=setA(),hist=st.mocks.filter(m=>m.mode=="p70"),best=hist.reduce((b,m)=>{const t=m.r.analytic[0]+m.r.eng[0]+m.r.law[0];return !b||t>b.t?{t,m}:b},null);
 const sec=[["คิดวิเคราะห์ (50 ข้อ)",L.filter(q=>["calc","logic","thai"].includes(q.s))],["ภาษาอังกฤษ (25 ข้อ)",L.filter(q=>q.s=="eng")],["ข้าราชการที่ดี (25 ข้อ)",L.filter(q=>q.s=="law")]];
 let no=0;
 $("#app").innerHTML=`<div class="card dhero"><h2 style="margin:0 0 6px">ข้อสอบทำนายปี 70</h2>
 <p class="k" style="margin:0">วิเคราะห์จากข้อสอบที่ผู้สอบจำมา ปี 67 · 68 · 69 แล้ววางข้อสอบ 100 ข้อตามแบบโจทย์และมาตราที่ออกซ้ำและมาแรงที่สุด ชุดนี้ตายตัว ทำกี่รอบก็เป็นข้อเดิม จับเวลา 3 ชั่วโมงเหมือนสอบจริง</p>
 <p class="k" style="margin:6px 0 0">ไม่มีใครรู้ข้อสอบจริงล่วงหน้า สิ่งที่ทำนายได้คือ "ออกแบบไหน มาตราไหน" ถ้าทำชุดนี้ได้ถึงเกณฑ์ทุกวิชาและเข้าใจทุกข้อ แบบโจทย์ปีหน้าจะไม่แปลกใหม่สำหรับคุณ</p>
 ${best?`<p style="margin:8px 0 0"><b>คะแนนดีสุด</b> คิดวิเคราะห์ ${best.m.r.analytic[0]}/50 · อังกฤษ ${best.m.r.eng[0]}/25 · ข้าราชการที่ดี ${best.m.r.law[0]}/25 <span class="${best.m.pass?"ok":"bad"}">${best.m.pass?"ผ่าน":"ยังไม่ผ่าน"}</span> · ทำไปแล้ว ${hist.length} รอบ</p>`:""}
 <div class="row" style="margin-top:12px"><button class="btn p" onclick="startMock('p70')">เริ่มทำข้อสอบทำนาย · 100 ข้อ 3 ชั่วโมง</button><a class="btn" href="#exam70">ฝึกทีละแบบ</a></div></div>
 <div class="hsec"><h3>แนวโน้ม 67 → 68 → 69</h3></div>
 ${TR70.map(([h,c,rows])=>`<div class="card p7t" style="--c:${c}"><h3>${h}</h3>${rows.map(([t,v,g])=>`<div class="p7r"><div><span class="p7g ${TAG[g][1]}">${TAG[g][0]}</span> ${esc(t)}</div>${yv(v)}</div>`).join("")}</div>`).join("")}
 <div class="card p7t" style="--c:#f5a03c"><h3>มาตราที่ออกซ้ำหลายปี (กฎหมาย)</h3><p class="k" style="margin:0 0 6px">นับจำนวนข้อที่อ้างมาตรานั้น ปีไหนคนจำมาเยอะตัวเลขก็สูงตาม ดูที่ "ออกซ้ำกี่ปี" สำคัญกว่าตัวเลข</p>${HOT70.map(([t,v])=>`<div class="p7r"><div>${esc(t)} <span class="k">· ออก ${v.filter(Boolean).length}/3 ปี</span></div>${yv(v)}</div>`).join("")}</div>
 <div class="hsec"><h3>ผังข้อสอบ 100 ข้อ และเหตุผลที่วางแต่ละข้อ</h3></div>
 ${sec.map(([h,qs])=>`<details class="card p7s"><summary><b>${h}</b></summary>${qs.map(q=>`<div class="p7i"><b>${++no}</b><span>${esc(q.t)}</span><em>${esc(q.w||"")}</em></div>`).join("")}</details>`).join("")}
 <div class="card"><p class="k" style="margin:0">อังกฤษและกฎหมายในชุดนี้เขียนขึ้นใหม่ทั้งหมด ไม่ได้คัดลอกจากข้อสอบหรือชีทใด ตัวเลขแนวโน้มนับจากข้อที่คนจำมาได้ ซึ่งแต่ละปีจำมาได้ไม่เท่ากัน</p></div>`};

if(!PAGES.some(p=>p[0]=="pred70"))PAGES.splice(3,0,["pred70","ข้อสอบทำนายปี 70"]);
IC.pred70='<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/><path d="M15 6l3-3 3 3"/>';PCOL.pred70="#e2526b";
})();
