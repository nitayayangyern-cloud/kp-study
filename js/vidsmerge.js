// จัดคลิปใหม่เป็นหัวข้อย่อย (อนุกรม คณิตทั่วไป ตาราง เงื่อนไขสัญลักษณ์ ...) รวมคลิปเดิมกับคลิปที่อัปเดตอัตโนมัติ
(()=>{const T=[["guide","แนะแนว",/แนะแนว|เตรียมสอบ/],["series","อนุกรม",/อนุกรม/],["math","คณิตทั่วไป",/คณิต|โจทย์|ร้อยละ|เปอร์เซ็น|ดอกเบี้ย|ความเร็ว|อายุ|เศษส่วน|กำไร|เลข/],["table","ตาราง",/ตาราง|กราฟ|ข้อมูลเพียงพอ/],["symbol","เงื่อนไขสัญลักษณ์",/สัญลักษณ์/],["verbal","เงื่อนไขภาษา",/เงื่อนไข(ทาง)?ภาษา|สรุปความ/],["analogy","อุปมาอุปไมย",/อุปมา/],["thai","ภาษาไทย",/ไทย|บทความ|เรียง/],["eng","อังกฤษ",/./],["law","กฎหมาย",/./]];
 const by={};T.forEach(([k,n])=>by[k]={k,n,v:[]});const seen=new Set();const add=(k,v)=>{if(!by[k]||seen.has(v[0]))return;seen.add(v[0]);by[k].v.push(v)};
 const pick=(t,def)=>{for(const[k,,rx]of T.slice(0,8))if(rx.test(t))return k;return def};
 if(typeof VIDS2!="undefined")Object.entries(VIDS2).forEach(([k,list])=>list.forEach(v=>add(by[k]?k:pick(v[1],k),[v[0],v[1],v[2]||"",v[3]||"",by[k]?by[k].n:v[4]||"",v[5]])));
 if(typeof PASSED!="undefined")[PASSED.post,PASSED.pl].forEach(src=>Object.entries(src).forEach(([k,l])=>l.forEach(v=>add(by[k]?k:"guide",[v[0],v[1],"",v[2]+" · แนะนำโดยคนสอบผ่าน",by[k]?by[k].n:"",400]))));
 VIDS.forEach(g=>g.v.forEach(v=>{const k=g.k=="calc"||g.k=="logic"?pick(v[1],g.k=="calc"?"math":"symbol"):g.k=="guide"?"guide":g.k;add(k,[v[0],v[1],v[2]||"",v[3]||"The Masters",by[k]?by[k].n:"",v[5]])}));
 Object.values(by).forEach(g=>g.v.sort((a,b)=>(a[5]??9999)-(b[5]??9999)));
 VIDS.length=0;T.forEach(([k])=>{if(by[k].v.length)VIDS.push(by[k])})})();
