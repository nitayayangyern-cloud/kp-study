// ตัวสร้างโจทย์ชุดที่ 2: คณิตทั่วไป ตาราง เงื่อนไขภาษา (ตรวจด้วยการไล่ทุกกรณี) Tense และ Subject-Verb Agreement
const f2=n=>Number.isInteger(n)?n.toLocaleString("en-US"):(+n.toFixed(2)).toLocaleString("en-US",{maximumFractionDigits:2});
const shufR=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function optsS(r,ans,cands){const set=[ans];for(const c of cands)if(set.length<4&&c&&!set.includes(c))set.push(c);const o=shufR(r,set);return{c:o,a:o.indexOf(ans)}}
const gcd=(a,b)=>b?gcd(b,a%b):a;

Object.assign(GEN,{
math:{s:"calc",t:"คณิตทั่วไป",n:"คณิตทั่วไป (อัตราส่วน อายุ งาน ห.ร.ม. ดอกเบี้ย เศษส่วน)",make(r){const type=R_(r,0,8);
 if(type==0){const p=[R_(r,1,5),R_(r,1,6),R_(r,2,7)],s=p[0]+p[1]+p[2],N=s*R_(r,20,150)*10,ans=N/s*p[2];const o=opts(r,ans,[N/s*p[1],N/s*p[0],N/3,ans+N/s]);
  return{lv:1,q:`แบ่งเงิน ${f2(N)} บาท ให้ ก : ข : ค ในอัตราส่วน ${p.join(" : ")} ค จะได้เงินกี่บาท`,c:o.c,a:o.a,x:`รวมส่วน ${p.join(" + ")} = ${s} ส่วน → 1 ส่วน = ${f2(N)} ÷ ${s} = ${f2(N/s)} → ค ได้ ${p[2]} ส่วน = ${f2(ans)} บาท`}}
 if(type==1){for(let t=0;t<40;t++){const c=R_(r,3,15),k=R_(r,3,6),n=R_(r,2,25),F=k*c;const m=(F+n)/(c+n);if(Number.isInteger(m)&&m>1&&m<k){const o=opts(r,c,[c+n,F,c+1,c-1]);
  return{lv:2,q:`ปัจจุบันพ่ออายุเป็น ${k} เท่าของลูก อีก ${n} ปีข้างหน้าพ่อจะมีอายุเป็น ${m} เท่าของลูก ปัจจุบันลูกอายุกี่ปี`,c:o.c,a:o.a,x:`ให้ลูก = x พ่อ = ${k}x → ${k}x + ${n} = ${m}(x + ${n}) → ${k-m==1?"":k-m}x = ${m*n-n} → x = ${c} ปี (ตรวจ: พ่อ ${F} อีก ${n} ปี ${F+n} = ${m} × ${c+n})`}}}return GEN.math.make(r)}
 if(type==2){const P=pickR(r,[[3,6],[4,12],[6,12],[10,15],[12,24],[20,30],[6,30],[12,36],[15,30],[18,36],[8,24],[10,40]]),[a,b]=r()<.5?P:[P[1],P[0]],ans=a*b/(a+b);const o=opts(r,ans,[(a+b)/2,Math.abs(a-b),ans+1,ans+2]);
  return{lv:1,q:`ก ทำงานชิ้นหนึ่งคนเดียวเสร็จใน ${a} วัน ข ทำคนเดียวเสร็จใน ${b} วัน ถ้าช่วยกันทำจะเสร็จในกี่วัน`,c:o.c,a:o.a,x:`1 วัน ก ทำได้ 1/${a} ข ทำได้ 1/${b} รวม = ${a+b}/${a*b} ของงาน → ใช้ ${a*b}/${a+b} = ${ans} วัน (สูตรลัด: ผลคูณ ÷ ผลบวก)`}}
 if(type==3){const g=pickR(r,[6,8,9,12,15,18,20,25]),x=g*R_(r,2,9),y=g*R_(r,2,9);if(x==y||gcd(x,y)!=g)return GEN.math.make(r);const ans=(x+y)/g;const o=opts(r,ans,[ans+1,ans-1,(x+y)/gcd(x,y)*2,Math.floor((x+y)/(g*2))]);
  return{lv:1,q:`มีเชือก 2 เส้นยาว ${x} ซม. และ ${y} ซม. ต้องการตัดเป็นท่อนยาวเท่ากันทุกท่อนโดยไม่มีเศษ และให้แต่ละท่อนยาวที่สุด จะได้เชือกทั้งหมดกี่ท่อน`,c:o.c,a:o.a,x:`ยาวที่สุดที่หารทั้งคู่ลงตัว = ห.ร.ม. (${x}, ${y}) = ${g} ซม. → จำนวนท่อน = ${x}/${g} + ${y}/${g} = ${x/g} + ${y/g} = ${ans}`}}
 if(type==4){const P=R_(r,2,40)*1000,rt=pickR(r,[2,2.5,3,4,5,6,7.5]),t=pickR(r,[2,3,4,5]),I=P*rt*t/100;if(!Number.isInteger(I))return GEN.math.make(r);const tot=P+I,o=opts(r,tot,[I,P+P*rt/100,Math.round(P*(1+rt/100)**t),tot+P*rt/100]);
  return{lv:1,q:`ฝากเงิน ${f2(P)} บาท ได้ดอกเบี้ยแบบธรรมดา (ไม่ทบต้น) ร้อยละ ${rt} ต่อปี เมื่อครบ ${t} ปี จะมีเงินรวมทั้งหมดกี่บาท`,c:o.c,a:o.a,x:`ดอกเบี้ย = เงินต้น × อัตรา × เวลา ÷ 100 = ${f2(P)} × ${rt} × ${t} ÷ 100 = ${f2(I)} → รวม ${f2(P)} + ${f2(I)} = ${f2(tot)} บาท (ถ้าโจทย์บอก "ทบต้น" จึงคูณ (1 + r)ⁿ)`}}
 if(type==5){const a=pickR(r,[2,3,4,5]),b=pickR(r,[2,3,4,5,6]),X=a*b*R_(r,10,90)*10,u1=X/a,rem=X-u1,u2=rem/b,ans=rem-u2;const o=opts(r,ans,[X-X/a-X/b,rem,u2,ans+X/(a*b)]);
  return{lv:2,q:`มีเงิน ${f2(X)} บาท ใช้ไป 1/${a} ของเงินทั้งหมด แล้วใช้อีก 1/${b} ของเงินที่เหลือ จะเหลือเงินกี่บาท`,c:o.c,a:o.a,x:`ใช้ครั้งแรก ${f2(X)} ÷ ${a} = ${f2(u1)} เหลือ ${f2(rem)} → ครั้งที่สองใช้ ${f2(rem)} ÷ ${b} = ${f2(u2)} → เหลือ ${f2(ans)} บาท (กับดัก: "ของที่เหลือ" ไม่ใช่ "ของทั้งหมด")`}}
 if(type==6){const big=R_(r,20,200),small=R_(r,5,big-1),S=big+small,D=big-small;const o=opts(r,big,[small,S/2,D,big+1]);
  return{lv:1,q:`จำนวนสองจำนวนรวมกันได้ ${S} และต่างกัน ${D} จำนวนที่มากกว่าคือเท่าใด`,c:o.c,a:o.a,x:`ตัวมาก = (ผลรวม + ผลต่าง) ÷ 2 = (${S} + ${D}) ÷ 2 = ${big}  ตัวน้อย = (${S} − ${D}) ÷ 2 = ${small}`}}
 if(type==7){const [v1,v2]=shufR(r,pickR(r,[[40,60],[30,60],[60,90],[20,30],[45,90],[36,45],[12,24],[60,80]]));const ans=2*v1*v2/(v1+v2);if(!Number.isInteger(ans))return GEN.math.make(r);const o=opts(r,ans,[(v1+v2)/2,ans+2,ans-2,Math.max(v1,v2)-5]);
  return{lv:2,q:`ขับรถไปต่างจังหวัดด้วยความเร็วเฉลี่ย ${v1} กม./ชม. และขับกลับทางเดิมด้วยความเร็วเฉลี่ย ${v2} กม./ชม. ความเร็วเฉลี่ยตลอดการเดินทางไปกลับเท่ากับกี่ กม./ชม.`,c:o.c,a:o.a,x:`ระยะทางเท่ากัน → ความเร็วเฉลี่ย = 2 × ${v1} × ${v2} ÷ (${v1} + ${v2}) = ${ans} (ไม่ใช่ (${v1} + ${v2}) ÷ 2 = ${(v1+v2)/2} เพราะขากลับใช้เวลาต่างกัน)`}}
 const n1=R_(r,10,30),n2=R_(r,10,30),a=R_(r,50,80),b=R_(r,50,80);const ans=+((n1*a+n2*b)/(n1+n2)).toFixed(2);const o=opts(r,ans,[(a+b)/2,+(ans+1.5).toFixed(2),+(ans-1.5).toFixed(2),Math.max(a,b)]);
 return{lv:2,q:`ห้องหนึ่งมีนักเรียนชาย ${n1} คน คะแนนเฉลี่ย ${a} และนักเรียนหญิง ${n2} คน คะแนนเฉลี่ย ${b} คะแนนเฉลี่ยของทั้งห้องเท่ากับเท่าใด (ทศนิยม 2 ตำแหน่ง)`,c:o.c,a:o.a,x:`ผลรวมคะแนน = ${n1}×${a} + ${n2}×${b} = ${n1*a+n2*b} หารด้วย ${n1+n2} คน = ${ans} (ห้ามเฉลี่ย ${a} กับ ${b} ตรง ๆ เพราะจำนวนคนไม่เท่ากัน)`}}},

table:{s:"calc",t:"ตาราง",n:"ตาราง (อ่านข้อมูล คิดร้อยละ อัตราส่วน)",make(r){
 const TH=pickR(r,[{t:"จำนวนนักท่องเที่ยว (พันคน)",rows:["เชียงใหม่","ภูเก็ต","ขอนแก่น","สงขลา","ชลบุรี"],cols:["2564","2565","2566","2567"],u:"พันคน"},{t:"ยอดขายสินค้า (ล้านบาท)",rows:["สินค้า ก","สินค้า ข","สินค้า ค","สินค้า ง"],cols:["ไตรมาส 1","ไตรมาส 2","ไตรมาส 3","ไตรมาส 4"],u:"ล้านบาท"},{t:"จำนวนผู้สมัครสอบ (คน)",rows:["ภาคเหนือ","ภาคกลาง","ภาคอีสาน","ภาคใต้"],cols:["2565","2566","2567","2568"],u:"คน"},{t:"งบประมาณที่ได้รับ (ล้านบาท)",rows:["กรม ก","กรม ข","กรม ค","กรม ง"],cols:["2566","2567","2568"],u:"ล้านบาท"}]);
 const rows=shufR(r,TH.rows).slice(0,4),nc=TH.cols.length,sc=TH.u=="คน"?R_(r,20,60)*100:TH.u=="พันคน"?10:1;
 const V=rows.map(()=>{let v=R_(r,8,60)*sc/ (sc>=100?1:1);const out=[v];for(let i=1;i<nc;i++){v=Math.max(sc,Math.round(v*(1+pickR(r,[-.25,-.2,-.1,.05,.1,.15,.2,.25,.3,.5]))));out.push(v)}return out});
 const tb={h:TH.t,cols:TH.cols,rows:rows.map((n,i)=>[n,...V[i]])};const type=R_(r,0,4),ri=R_(r,0,3),rj=(ri+R_(r,1,3))%4;
 if(type==0){const i=R_(r,0,nc-2),j=R_(r,i+1,nc-1),a=V[ri][i],b=V[ri][j],ans=+((b-a)/a*100).toFixed(2);if(a==b)return GEN.table.make(r);const o=optsS(r,f2(ans)+"%",[f2(+((b-a)/b*100).toFixed(2))+"%",f2(-ans)+"%",f2(+(ans+5).toFixed(2))+"%",f2(+(b/a*100).toFixed(2))+"%"]);
  return{lv:1,tb,q:`จากตาราง ${rows[ri]} ใน${TH.cols[j]}เปลี่ยนแปลงจาก${TH.cols[i]}กี่เปอร์เซ็นต์ (ค่าลบ = ลดลง)`,c:o.c,a:o.a,x:`(${f2(b)} − ${f2(a)}) ÷ ${f2(a)} × 100 = ${f2(ans)}% ตัวหารคือค่าของ${TH.cols[i]} (ค่าเดิม) เสมอ`}}
 if(type==1){const k=R_(r,0,nc-1),a=V[ri][k],b=V[rj][k],ans=+(a/b).toFixed(2);const o=optsS(r,f2(ans)+" เท่า",[f2(+(b/a).toFixed(2))+" เท่า",f2(+(ans+.25).toFixed(2))+" เท่า",f2(+(ans-.2).toFixed(2))+" เท่า",f2(+((a-b)/b).toFixed(2))+" เท่า"]);
  return{lv:1,tb,q:`จากตาราง ใน${TH.cols[k]} ${rows[ri]}มีค่าเป็นกี่เท่าของ${rows[rj]} (ทศนิยม 2 ตำแหน่ง)`,c:o.c,a:o.a,x:`${f2(a)} ÷ ${f2(b)} = ${f2(ans)} เท่า ("A เป็นกี่เท่าของ B" → เอา A ตั้ง หาร B)`}}
 if(type==2){const k=R_(r,0,nc-1),tot=V.reduce((s,v)=>s+v[k],0),ans=+(V[ri][k]/tot*100).toFixed(2);const o=optsS(r,f2(ans)+"%",[f2(+(ans+4).toFixed(2))+"%",f2(+(ans-3).toFixed(2))+"%",f2(+(V[ri][k]/V[rj][k]*100).toFixed(2))+"%",f2(+(100/4).toFixed(2))+"%"]);
  return{lv:1,tb,q:`จากตาราง ใน${TH.cols[k]} ${rows[ri]}คิดเป็นร้อยละเท่าใดของผลรวมทั้ง 4 รายการ`,c:o.c,a:o.a,x:`ผลรวม${TH.cols[k]} = ${V.map(v=>f2(v[k])).join(" + ")} = ${f2(tot)} → ${f2(V[ri][k])} ÷ ${f2(tot)} × 100 = ${f2(ans)}%`}}
 if(type==3){const gr=V.map(v=>(v[nc-1]-v[0])/v[0]),mx=Math.max(...gr),i=gr.indexOf(mx),sorted=gr.slice().sort((a,b)=>b-a);if(sorted[0]-sorted[1]<.03)return GEN.table.make(r);const o=optsS(r,rows[i],rows.filter((_,j)=>j!=i));
  return{lv:2,tb,q:`จากตาราง รายการใดมีอัตราการเพิ่มขึ้น (คิดเป็นร้อยละ) จาก${TH.cols[0]}ถึง${TH.cols[nc-1]}มากที่สุด`,c:o.c,a:o.a,x:rows.map((n,j)=>`${n}: (${f2(V[j][nc-1])} − ${f2(V[j][0])}) ÷ ${f2(V[j][0])} = ${f2(+(gr[j]*100).toFixed(2))}%`).join("\n")+`\nกับดัก: ค่าที่เพิ่มมากที่สุดเป็นตัวเลขไม่จำเป็นต้องเพิ่มมากที่สุดเป็นร้อยละ`}}
 const avg=+(V[ri].reduce((a,b)=>a+b,0)/nc).toFixed(2);const o=optsS(r,f2(avg),[f2(+(avg+sc*2).toFixed(2)),f2(+(avg-sc*1.5).toFixed(2)),f2((V[ri][0]+V[ri][nc-1])/2),f2(Math.max(...V[ri])),f2(+(avg+sc*3.5).toFixed(2)),f2(+(avg-sc*3).toFixed(2))]);
 return{lv:1,tb,q:`จากตาราง ค่าเฉลี่ยต่อ${TH.cols[0].startsWith("ไตร")?"ไตรมาส":"ปี"}ของ${rows[ri]}เท่ากับเท่าใด (${TH.u})`,c:o.c,a:o.a,x:`(${V[ri].map(f2).join(" + ")}) ÷ ${nc} = ${f2(avg)} ${TH.u}`}}},

verbal:{s:"logic",t:"เงื่อนไขภาษา",n:"เงื่อนไขภาษา (ทุก/บาง/ไม่มี และการเรียงลำดับ)",make(r){
 if(r()<.65){// ซิลโลจิซึม: ตรวจด้วยการไล่ทุกแผนภาพเวนน์ที่เป็นไปได้ (3 เซต 7 ช่อง)
  const TERMS=["นักวิ่ง","นักร้อง","ครู","นักบัญชี","คนตื่นเช้า","คนใส่แว่น","คนชอบกาแฟ","คนขยัน","คนพูดเก่ง","คนมีรถ","นักเขียน","คนชอบอ่าน"];const T=shufR(r,TERMS).slice(0,3);
  const has=(m,cond)=>{for(let g=1;g<8;g++)if(m>>g&1&&cond(g))return true;return false};const inS=(g,i)=>g>>i&1;
  const ev=(m,[k,a,b])=>k=="all"?!has(m,g=>inS(g,a)&&!inS(g,b)):k=="no"?!has(m,g=>inS(g,a)&&inS(g,b)):k=="some"?has(m,g=>inS(g,a)&&inS(g,b)):has(m,g=>inS(g,a)&&!inS(g,b));
  const say=([k,a,b])=>k=="all"?`${T[a]}ทุกคนเป็น${T[b]}`:k=="no"?`ไม่มี${T[a]}คนใดเป็น${T[b]}`:k=="some"?`${T[a]}บางคนเป็น${T[b]}`:`${T[a]}บางคนไม่ได้เป็น${T[b]}`;
  const K=["all","all","no","some","somenot"];const p1=r()<.5?[pickR(r,K),0,1]:[pickR(r,K),1,0],p2=r()<.5?[pickR(r,K),1,2]:[pickR(r,K),2,1];
  const models=[];for(let m=0;m<256;m+=2){if(![0,1,2].every(i=>has(m,g=>inS(g,i))))continue;if(ev(m,p1)&&ev(m,p2))models.push(m)}if(!models.length)return GEN.verbal.make(r);
  const judge=c=>{const v=models.map(m=>ev(m,c));return v.every(Boolean)?"ถูก":v.every(x=>!x)?"ผิด":"ไม่แน่ชัด"};
  const cs=[];const want=r()<.5;let g=0;while(cs.length<2&&g++<60){const c=[pickR(r,["all","no","some","somenot"]),...shufR(r,[0,2])];if(cs.some(x=>x.join()==c.join()))continue;if(want&&!cs.length&&judge(c)=="ไม่แน่ชัด"&&g<30)continue;cs.push(c)}
  const v1=judge(cs[0]),v2=judge(cs[1]),ans=`ข้อ 1 ${v1} / ข้อ 2 ${v2}`,all=["ถูก","ผิด","ไม่แน่ชัด"].flatMap(a=>["ถูก","ผิด","ไม่แน่ชัด"].map(b=>`ข้อ 1 ${a} / ข้อ 2 ${b}`)).filter(x=>x!=ans);
  const o=optsS(r,ans,shufR(r,all));const why=v=>v=="ถูก"?"วาดแผนภาพได้กี่แบบตามเงื่อนไขก็เป็นจริงทุกแบบ":v=="ผิด"?"ทุกแผนภาพที่เป็นไปได้ขัดกับข้อสรุปนี้":"วาดได้ทั้งแบบที่จริงและไม่จริง จึงสรุปแน่นอนไม่ได้";
  return{lv:2,q:`เงื่อนไข: ${say(p1)} และ ${say(p2)}\nข้อสรุปที่ 1: ${say(cs[0])}\nข้อสรุปที่ 2: ${say(cs[1])}`,c:o.c,a:o.a,x:`ข้อ 1 ${v1}: ${why(v1)}\nข้อ 2 ${v2}: ${why(v2)}\nหลักจำ: "บาง" แปลว่ามีอย่างน้อย 1 (อาจเป็นทั้งหมดก็ได้) · ทุก A เป็น B + ทุก B เป็น C → ทุก A เป็น C · ไม่มี A เป็น B + ทุก C เป็น B → ไม่มี C เป็น A · สองเงื่อนไข "บาง" มาต่อกันสรุปอะไรไม่ได้`}}
 // เรียงลำดับ: ไล่ทุกการเรียงที่เป็นไปได้
 const N=shufR(r,["ก้อง","ขวัญ","ฝน","ดาว","แก้ม","ต้น","บีม","เมย์"]).slice(0,5),A=pickR(r,[["อายุมากกว่า","อายุน้อยกว่า"],["สูงกว่า","เตี้ยกว่า"],["มาถึงก่อน","มาถึงหลัง"]]);
 const truth=shufR(r,[0,1,2,3,4]);const pos=i=>truth.indexOf(i);// ตำแหน่ง 0 = มาก/สูง/ก่อนสุด
 const facts=[];const pairs=shufR(r,[[0,1],[1,2],[2,3],[3,4],[0,2],[1,3],[2,4],[0,3]]).slice(0,R_(r,3,4));
 pairs.forEach(([a,b])=>{const x=truth[a],y=truth[b];facts.push(r()<.5?[x,y,0]:[y,x,1])});
 const perms=[];const P=(arr,l)=>{if(l==5){perms.push(arr.slice());return}for(let i=l;i<5;i++){[arr[l],arr[i]]=[arr[i],arr[l]];P(arr,l+1);[arr[l],arr[i]]=[arr[i],arr[l]]}};P([0,1,2,3,4],0);
 const ok=perms.filter(p=>facts.every(([x,y,rev])=>rev?p.indexOf(x)>p.indexOf(y):p.indexOf(x)<p.indexOf(y)));
 const jd=(x,y)=>{const v=ok.map(p=>p.indexOf(x)<p.indexOf(y));return v.every(Boolean)?"ถูก":v.every(z=>!z)?"ผิด":"ไม่แน่ชัด"};
 const cs=[];let g=0;while(cs.length<2&&g++<50){const x=R_(r,0,4),y=R_(r,0,4);if(x==y||cs.some(c=>c[0]==x&&c[1]==y))continue;cs.push([x,y])}
 const sayF=([x,y,rev])=>`${N[x]}${rev?A[1]:A[0]}${N[y]}`;const v1=jd(...cs[0]),v2=jd(...cs[1]),ans=`ข้อ 1 ${v1} / ข้อ 2 ${v2}`;
 const all=["ถูก","ผิด","ไม่แน่ชัด"].flatMap(a=>["ถูก","ผิด","ไม่แน่ชัด"].map(b=>`ข้อ 1 ${a} / ข้อ 2 ${b}`)).filter(x=>x!=ans);const o=optsS(r,ans,shufR(r,all));
 return{lv:2,q:`เงื่อนไข: ${facts.map(sayF).join(" , ")}\nข้อสรุปที่ 1: ${N[cs[0][0]]}${A[0]}${N[cs[0][1]]}\nข้อสรุปที่ 2: ${N[cs[1][0]]}${A[0]}${N[cs[1][1]]}`,c:o.c,a:o.a,
  x:`แปลงทุกเงื่อนไขให้เป็นทิศเดียวกัน (${A[0]}) แล้วต่อสาย: ${facts.map(([x,y,rev])=>rev?`${N[y]} > ${N[x]}`:`${N[x]} > ${N[y]}`).join(" , ")}\nเรียงได้ทั้งหมด ${ok.length} แบบ${ok.length<=3?": "+ok.map(p=>p.map(i=>N[i]).join(" > ")).join(" | "):""}\nข้อ 1 ${v1} · ข้อ 2 ${v2} (ถ้าบางแบบจริงบางแบบไม่จริง = ไม่แน่ชัด)`}}},

tense:{s:"eng",t:"Tense",n:"Tense (เลือกรูปกริยาให้ตรงคำบอกเวลา)",make(r){
 const VB=[["go","goes","went","gone","going","to the market",""],["write","writes","wrote","written","writing","a report","pf"],["eat","eats","ate","eaten","eating","lunch","pf"],["read","reads","read","read","reading","the newspaper","pf"],["send","sends","sent","sent","sending","an email to the manager","pf"],["finish","finishes","finished","finished","finishing","the project","pf"],["clean","cleans","cleaned","cleaned","cleaning","the office","pf"],["visit","visits","visited","visited","visiting","the museum","pf"],["play","plays","played","played","playing","football","pf"],["watch","watches","watched","watched","watching","the news","pf"],["cook","cooks","cooked","cooked","cooking","dinner","pf"],["take","takes","took","taken","taking","the bus to work",""],["buy","buys","bought","bought","buying","a new computer","pf"],["teach","teaches","taught","taught","teaching","English","pf"],["drive","drives","drove","driven","driving","to Chiang Mai",""]];
 const v=pickR(r,VB),sing=r()<.55,S=sing?pickR(r,["She","He","My sister","The manager","Tom"]):pickR(r,["They","We","My parents","The students"]);
 const be=sing?"is":"are",was=sing?"was":"were",has=sing?"has":"have",pres=sing?v[1]:v[0];
 const F={ps:pres,pc:be+" "+v[4],pa:v[2],pac:was+" "+v[4],pp:has+" "+v[3],ppc:has+" been "+v[4],pap:"had "+v[3],fu:"will "+v[0],fp:"will have "+v[3]};
 const Sl=S=="Tom"?S:S.charAt(0).toLowerCase()+S.slice(1),lead=pickR(r,["Look!","Listen!","At the moment,","Right now,"]);
 const T=[["ps",`${S} usually ___ ${v[5]} every ${pickR(r,["morning","day","week"])}.`,"usually / every … = Present Simple (ทำเป็นประจำ)",`ประธาน${sing?"เอกพจน์ → กริยาเติม s/es":"พหูพจน์ → กริยาช่องที่ 1 ไม่เติม s"}`],
  ["pc",`${lead} ${lead.endsWith(",")?Sl:S} ___ ${v[5]}.`,"Look! / Listen! / at the moment / right now = Present Continuous (กำลังทำอยู่ตอนนี้)",`${be} + V-ing`],
  ["pa",`${S} ___ ${v[5]} ${pickR(r,["yesterday","last week","two days ago","in 2020"])}.`,"yesterday / last … / … ago / in + ปีอดีต = Past Simple",`กริยาช่องที่ 2 (${v[2]})`],
  ["pac",`When the phone rang, ${Sl} ___ ${v[5]}.`,"เหตุการณ์ที่กำลังทำอยู่ในอดีตแล้วมีอีกเหตุการณ์แทรก (When + Past Simple) = Past Continuous",`${was} + V-ing`],
  ["pap",`By the time we arrived, ${Sl} ___ ${v[5]}.`,"By the time + Past Simple = อีกเหตุการณ์เสร็จไปก่อนแล้ว → Past Perfect","had + V3"],
  ["fu",`${S} ___ ${v[5]} ${pickR(r,["tomorrow","next week","next month"])}.`,"tomorrow / next … = Future Simple","will + V1"]];
 if(v[6])T.push(["pp",`${S} ___ ${v[5]} ${pickR(r,["three times this year","twice since January","many times"])}.`,"… times this year / since … / many times = Present Perfect (ทำมาแล้วนับถึงปัจจุบัน)",`${has} + V3`],
  ["fp",`By next month, ${Sl} ___ ${v[5]}.`,"By + เวลาในอนาคต = จะทำเสร็จก่อนถึงเวลานั้น → Future Perfect","will have + V3"]);
 if(!["go","take","drive","send","buy","finish","visit"].includes(v[0]))T.push(["ppc",`${S} ___ ${v[5]} for two hours.`,"for + ระยะเวลา และยังทำต่อเนื่องอยู่ = Present Perfect Continuous",`${has} been + V-ing`]);
 const [k,sent,why,form]=pickR(r,T);const ans=F[k];const AMB={pp:["pa","ppc"],pap:["pa"],pac:["pa"],fp:["fu"],ppc:["pp","pc"],pc:["ppc"]};const pool=Object.entries(F).filter(([kk,f])=>kk!=k&&f!=ans&&!(AMB[k]||[]).includes(kk)).map(x=>x[1]);
 const agr=k=="ps"?(sing?v[0]:v[1]):k=="pc"?(sing?"are":"is")+" "+v[4]:null;const o=optsS(r,ans,shufR(r,[agr,...shufR(r,pool)].filter(Boolean)));
 return{lv:1,q:`เลือกคำที่ถูกต้องเติมในช่องว่าง\n${sent}`,c:o.c,a:o.a,x:`${why}\nโครงสร้าง: ${form} → ${ans}`}}},

sva:{s:"eng",t:"Subject-Verb Agreement",n:"Subject-Verb Agreement (กริยาตามประธาน)",make(r){
 const it=pickR(r,[
  ()=>{const s=pickR(r,["The teacher","The manager","Mr. Somchai"]),w=pickR(r,["along with","together with","as well as","accompanied by"]),o=pickR(r,["her students","his staff","the visitors"]);return[`${s}, ${w} ${o}, ___ going to the meeting.`,"is",["are","be","being"],`${w} ให้ดูประธานตัวแรก (${s}) ซึ่งเป็นเอกพจน์ → is`]},
  ()=>{const rev=r()<.5;return rev?[`Either the teacher or the students ___ responsible for the room.`,"are",["is","be","being"],"Either … or / Neither … nor ให้กริยาตามคำนามที่อยู่ใกล้กริยา (the students) → are"]:[`Either the students or the teacher ___ responsible for the room.`,"is",["are","be","being"],"Either … or / Neither … nor ให้กริยาตามคำนามที่อยู่ใกล้กริยา (the teacher) → is"]},
  ()=>{const rev=r()<.5;return rev?["Neither my father nor my brothers ___ at home now.","are",["is","be","was"],"Neither … nor ตามคำนามใกล้กริยา (my brothers) → are"]:["Neither my brothers nor my father ___ at home now.","is",["are","be","were"],"Neither … nor ตามคำนามใกล้กริยา (my father) → is"]},
  ()=>{const a=r()<.5;return a?["The number of applicants ___ increasing every year.","is",["are","have","be"],"The number of + N พหูพจน์ = \"จำนวน\" (เอกพจน์) → is"]:["A number of applicants ___ waiting outside the room.","are",["is","has","was"],"A number of + N พหูพจน์ = \"หลาย\" (พหูพจน์) → are"]},
  ()=>{const u=r()<.5;const n=u?pickR(r,["the water","the money","the information"]):pickR(r,["the books","the files","the students"]);return[`Some of ${n} ___ missing.`,u?"is":"are",u?["are","were","be"]:["is","was","be"],`Some/All/Most of + N ให้ดูคำนามหลัง of: ${n} ${u?"นับไม่ได้ → is":"พหูพจน์ → are"}`]},
  ()=>[`Each of the ${pickR(r,["students","officers","applicants"])} ___ a computer.`,"has",["have","having","to have"],"Each of + N พหูพจน์ → ประธานคือ each (เอกพจน์) → has"],
  ()=>[`Every ${pickR(r,["student","officer","applicant"])} ___ to show an ID card.`,"has",["have","having","are"],"Every + N เอกพจน์ → กริยาเอกพจน์ → has"],
  ()=>{const n=pickR(r,["People","The police","Children"]);return[`${n} ___ waiting in front of the building.`,"are",["is","was","has"],`${n} เป็นพหูพจน์อยู่แล้วแม้ไม่มี s → are`]},
  ()=>{const n=pickR(r,["Mathematics","The news","Economics"]);return[`${n} ___ very interesting today.`,"is",["are","were","have"],`${n} ลงท้าย s แต่เป็นเอกพจน์ → is`]},
  ()=>{const u=r()<.5;return u?["There ___ a lot of traffic on the road this morning.","is",["are","were","have"],"There + be ตามคำนามหลัง: traffic นับไม่ได้ → is"]:["There ___ many cars on the road this morning.","are",["is","was","has"],"There + be ตามคำนามหลัง: many cars พหูพจน์ → are"]},
  ()=>[`${pickR(r,["Ten kilometers","Five hundred baht","Two hours"])} ___ not enough for this trip.`,"is",["are","were","have"],"ระยะทาง เงิน เวลา ที่มองเป็นก้อนเดียว ใช้กริยาเอกพจน์ → is"]])();
 const o=optsS(r,it[1],it[2]);return{lv:2,q:`เลือกคำที่ถูกต้องเติมในช่องว่าง\n${it[0]}`,c:o.c,a:o.a,x:it[3]}}}
});
// ตารางในโจทย์
function tblHTML(tb){return `<div class="tw qtb"><table><caption>${esc(tb.h)}</caption><tr><th></th>${tb.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr>${tb.rows.map(r=>`<tr><th>${esc(r[0])}</th>${r.slice(1).map(v=>`<td>${f2(v)}</td>`).join("")}</tr>`).join("")}</table></div>`}
const qTxt=q=>(q.im?`<img class="qim" src="${q.im}" alt="โจทย์จากต้นฉบับ">`:(q.ctx?`<div class="qctx">${esc(q.ctx)}</div>`:""))+(q.tb?tblHTML(q.tb):"")+(q.im&&q.co?"":esc(q.q));
