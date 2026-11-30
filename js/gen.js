// ตัวสร้างโจทย์อัตโนมัติ (คำนวณเฉลยด้วยโค้ด) ชุดเดิมได้โจทย์เดิมทุกครั้งเพราะใช้ seed
function rngOf(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const R_=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pickR=(r,arr)=>arr[Math.floor(r()*arr.length)];
const fmt=n=>Number.isInteger(n)?n.toLocaleString("en-US"):String(+n.toFixed(2));
// สร้างตัวเลือก 4 ข้อจากคำตอบ + ตัวลวง (ไม่ซ้ำ) แล้วสลับด้วย rng
function opts(r,ans,cands,show=fmt){const set=[ans];for(const c of cands){if(set.length>=4)break;if(c!==ans&&!set.includes(c)&&isFinite(c))set.push(c)}let k=1;while(set.length<4){const c=ans+k*(k%2?1:-1)*(Math.abs(ans)>20?Math.ceil(Math.abs(ans)/20):1);if(!set.includes(c))set.push(c);k++}
for(let i=set.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[set[i],set[j]]=[set[j],set[i]]}return{c:set.map(show),a:set.indexOf(ans)}}

const GEN={
series:{s:"calc",t:"อนุกรม",n:"อนุกรม",make(r){
 const type=R_(r,0,8);let seq,ans,x,lv=1;
 if(type==0){const a=R_(r,2,40),d=R_(r,3,19)*pickR(r,[1,1,-1]);seq=[0,1,2,3,4].map(i=>a+i*d);ans=a+5*d;x=`ผลต่างคงที่ ${d>0?"+":""}${d} ทุกตัว`}
 else if(type==1){const a=R_(r,1,20),d=R_(r,1,6),e=R_(r,1,5);seq=[a];let dd=d;for(let i=1;i<6;i++){seq.push(seq[i-1]+dd);dd+=e}ans=seq.pop();x=`ผลต่างเพิ่มทีละ ${e} (ผลต่างชั้นที่ 2 คงที่): ${seq.slice(1).map((v,i)=>v-seq[i]).join(", ")}, ${ans-seq[4]}`;lv=1}
 else if(type==2){const a=R_(r,1,6),k=R_(r,2,4);seq=[0,1,2,3,4].map(i=>a*k**i);ans=a*k**5;x=`คูณ ${k} ทุกตัว`}
 else if(type==3){const a=R_(r,1,9),k=R_(r,2,3),c=R_(r,-5,6)||1;seq=[a];for(let i=1;i<6;i++)seq.push(seq[i-1]*k+c);ans=seq.pop();x=`คูณ ${k} แล้ว${c>0?"บวก "+c:"ลบ "+(-c)} (เช่น ${seq[0]}×${k}${c>0?"+":"−"}${Math.abs(c)} = ${seq[1]})`;lv=2}
 else if(type==4){const a=R_(r,1,15),b=R_(r,2,20);seq=[a,b];for(let i=2;i<6;i++)seq.push(seq[i-1]+seq[i-2]);ans=seq.pop();x=`สองตัวหน้าบวกกัน: ${seq[3]} + ${seq[4]} = ${ans}`}
 else if(type==5){const s=R_(r,1,4),p=pickR(r,[2,3]),c=R_(r,-4,4);seq=[0,1,2,3,4].map(i=>(s+i)**p+c);ans=(s+5)**p+c;x=`(${s}, ${s+1}, ${s+2}, ...)ยกกำลัง ${p}${c?(c>0?" แล้วบวก "+c:" แล้วลบ "+(-c)):""} → ${s+5}${p==2?"²":"³"}${c?(c>0?"+"+c:c):""} = ${ans}`;lv=2}
 else if(type==6){const a=R_(r,2,30),d=R_(r,2,9),b=R_(r,40,90),e=R_(r,2,9)*-1;const A=[0,1,2].map(i=>a+i*d),B=[0,1,2].map(i=>b+i*e);seq=[A[0],B[0],A[1],B[1],A[2],B[2]];ans=a+3*d;x=`อนุกรมซ้อน 2 ชุด ตำแหน่งคี่ ${A.join(", ")} (บวก ${d}) ตำแหน่งคู่ ${B.join(", ")} (ลบ ${-e}) ตัวถัดไปอยู่ตำแหน่งคี่ → ${ans}`;lv=2}
 else if(type==7){const a=R_(r,10,60);seq=[a];for(let i=1;i<5;i++)seq.push(seq[i-1]+i**i);ans=seq[4]+5**5>99999?null:seq[4]+5**5;if(ans===null)return GEN.series.make(r);x=`ผลต่างคือ 1¹, 2², 3³, 4⁴ → ถัดไปบวก 5⁵ = 3125 (แนวเดียวกับข้อสอบจริงปี 69)`;lv=2}
 else{const n1=R_(r,1,3),dn=R_(r,2,5);const num=[n1],den=[n1+dn];for(let i=1;i<5;i++){num.push(num[i-1]*2+1);den.push(den[i-1]+2*(i+1))}const an=num[4]*2+1,ad=den[4]+12;const o=opts(r,an*1000+ad,[(an+2)*1000+ad,an*1000+ad+2,(an-1)*1000+ad-2]);return{lv:2,q:num.map((v,i)=>v+"/"+den[i]).join(", ")+", ?",c:o.c.map(v=>{v=+v.replace(/,/g,"");return Math.floor(v/1000)+"/"+(v%1000)}),a:o.a,x:`แยกเศษกับส่วน เศษ: คูณ 2 บวก 1 → ${an} / ส่วน: ผลต่าง +4, +6, +8, ... → ${ad}`}}
 const o=opts(r,ans,[ans+1,ans-1,ans+2*(r()<.5?1:-1),Math.round(ans*1.1),ans+10]);return{lv,q:seq.join(", ")+", ?",c:o.c,a:o.a,x}}},

percent:{s:"calc",t:"ร้อยละ / กำไรขาดทุน",n:"ร้อยละ กำไรขาดทุน",make(r){
 const type=R_(r,0,3);
 if(type==0){const m=pickR(r,[10,20,25,30,40,50]),d=pickR(r,[5,10,15,20]);const ans=+((1+m/100)*(1-d/100)*100-100).toFixed(2);const o=opts(r,ans,[m-d,m+d,+(m-d*1.1).toFixed(1),m]);return{lv:1,q:`ติดราคาสินค้าให้ได้กำไร ${m}% แล้วลดราคาให้ลูกค้า ${d}% จะได้กำไร (หรือขาดทุน) กี่เปอร์เซ็นต์ (ค่าลบ = ขาดทุน)`,c:o.c.map(v=>v+"%"),a:o.a,x:`ทุน 100 → ติดป้าย ${100+m} → ลด ${d}% เหลือ ${fmt((100+m)*(1-d/100))} → ${ans>=0?"กำไร":"ขาดทุน"} ${Math.abs(ans)}% (ห้ามเอา ${m} − ${d} ตรง ๆ)`}}
 if(type==1){const p=pickR(r,[400,500,600,800,1000,1200,1500,2000]),d1=pickR(r,[10,20,25]),d2=pickR(r,[5,10,15,20]);const pay=p*(1-d1/100)*(1-d2/100);const o=opts(r,p,[Math.round(pay/(1-(d1+d2)/100)),p+100,p-100,Math.round(p*1.1)]);return{lv:2,q:`ร้านลดราคาจากป้าย ${d1}% แล้วลดเพิ่มอีก ${d2}% จากราคาที่ลดแล้ว ลูกค้าจ่าย ${fmt(pay)} บาท ราคาป้ายเดิมเท่าใด`,c:o.c,a:o.a,x:`ราคาป้าย × ${1-d1/100} × ${1-d2/100} = ${fmt(pay)} → ราคาป้าย = ${fmt(pay)} ÷ ${+((1-d1/100)*(1-d2/100)).toFixed(4)} = ${fmt(p)} (ลดซ้อนห้ามบวกเปอร์เซ็นต์กัน)`}}
 if(type==2){const a=R_(r,4,40)*10,pct=pickR(r,[10,15,20,25,40,50,75]);const b=a*(1+pct/100*(r()<.5?1:-1));const ans=+((b-a)/a*100).toFixed(2);const o=opts(r,ans,[-ans,+((b-a)/b*100).toFixed(1),ans+5,ans-5]);return{lv:1,q:`ราคาสินค้าเปลี่ยนจาก ${fmt(a)} บาท เป็น ${fmt(b)} บาท เปลี่ยนแปลงกี่เปอร์เซ็นต์ (ค่าลบ = ลดลง)`,c:o.c.map(v=>v+"%"),a:o.a,x:`(ใหม่ − เดิม) ÷ เดิม × 100 = (${fmt(b)} − ${fmt(a)}) ÷ ${fmt(a)} × 100 = ${ans}% ตัวหารต้องเป็นค่าเดิมเสมอ`}}
 const cost=R_(r,5,40)*20,pr=pickR(r,[10,20,25,30]),sell=cost*(1+pr/100);const o=opts(r,cost,[Math.round(sell*(1-pr/100)),cost+20,cost-20,Math.round(sell/1.1)]);return{lv:2,q:`ขายสินค้าราคา ${fmt(sell)} บาท ได้กำไร ${pr}% ของทุน ต้นทุนเท่าใด`,c:o.c,a:o.a,x:`ขาย = ทุน × ${1+pr/100} → ทุน = ${fmt(sell)} ÷ ${1+pr/100} = ${fmt(cost)} (กับดัก: เอาราคาขายลบ ${pr}% ได้ ${fmt(sell*(1-pr/100))} ซึ่งผิด)`}}},

word:{s:"calc",t:"โจทย์ปัญหา",n:"โจทย์ปัญหา (งาน ความเร็ว เงิน เฉลี่ย)",make(r){
 const type=R_(r,0,4);
 if(type==0){const w=pickR(r,[4,6,8,9,10,12,15]),d=pickR(r,[12,18,20,24,30,36,40]);const cands=[];for(let nd=d-1;nd>2;nd--){if(w*d%nd==0&&w*d/nd>w){cands.push(nd)}}if(!cands.length)return GEN.word.make(r);const nd=pickR(r,cands),ans=w*d/nd;const o=opts(r,ans,[ans+1,ans+2,ans-1,w+d-nd]);return{lv:1,q:`คนงาน ${w} คนทำงานชิ้นหนึ่งเสร็จใน ${d} วัน ถ้าต้องการให้เสร็จใน ${nd} วัน ต้องใช้คนงานกี่คน (ทำงานเร็วเท่ากัน)`,c:o.c,a:o.a,x:`งานรวม = ${w}×${d} = ${w*d} คน·วัน → ${w*d} ÷ ${nd} = ${ans} คน (คนกับวันแปรผกผัน)`}}
 if(type==1){const v1=R_(r,3,8)*10,v2=v1+R_(r,1,3)*10,h=R_(r,1,2),lead=pickR(r,[0,10,20]);const t=(v1*h+lead)/(v2-v1);if(!Number.isInteger(t))return GEN.word.make(r);const o=opts(r,t,[t+1,t-1,t+h,Math.round(v1*h/(v2-v1))]);return{lv:2,q:`ก ขับรถออกไปด้วยความเร็ว ${v1} กม./ชม. อีก ${h} ชั่วโมงต่อมา ข ขับตามไปทางเดียวกันด้วยความเร็ว ${v2} กม./ชม. ข ต้องขับกี่ชั่วโมงจึงจะ${lead?"นำหน้า ก "+lead+" กม.":"ตามทัน ก"}`,c:o.c,a:o.a,x:`${v2}t = ${v1}(t+${h})${lead?" + "+lead:""} → ${v2-v1}t = ${v1*h+lead} → t = ${t}`}}
 if(type==2){const b=R_(r,5,30)*10,d1=R_(r,2,8)*10,d2=R_(r,2,8)*10,tot=3*b+d1+d2,ans=b+d2;const o=opts(r,ans,[b,b+d1,ans+d1,ans-10]);return{lv:1,q:`3 คนมีเงินรวม ${fmt(tot)} บาท คนที่ 1 มีมากกว่าคนที่ 2 อยู่ ${d1} บาท คนที่ 3 มีมากกว่าคนที่ 2 อยู่ ${d2} บาท คนที่ 3 มีเงินกี่บาท`,c:o.c,a:o.a,x:`ให้คนที่ 2 = x → 3x + ${d1+d2} = ${tot} → x = ${b} → คนที่ 3 = ${b} + ${d2} = ${ans}`}}
 if(type==3){const n=R_(r,4,9),avg=R_(r,30,80),nv=R_(r,20,99);const ans=+((n*avg+nv)/(n+1)).toFixed(2);if(!Number.isInteger(ans))return GEN.word.make(r);const o=opts(r,ans,[ans+1,ans-1,Math.round((avg+nv)/2),avg]);return{lv:1,q:`ข้อมูล ${n} จำนวนมีค่าเฉลี่ย ${avg} เมื่อเพิ่มอีก 1 จำนวนคือ ${nv} ค่าเฉลี่ยใหม่เป็นเท่าใด`,c:o.c,a:o.a,x:`ผลรวมเดิม ${n}×${avg} = ${n*avg} + ${nv} = ${n*avg+nv} ÷ ${n+1} = ${ans} (ห้ามเอา ${avg} กับ ${nv} มาเฉลี่ยกันตรง ๆ)`}}
 const ps=[...new Set(Array.from({length:3},()=>pickR(r,[6,8,9,10,12,15,18,20,24,25,30])))];if(ps.length<3)return GEN.word.make(r);const g=(a,b)=>b?g(b,a%b):a,l=ps.reduce((a,b)=>a*b/g(a,b));if(l>600)return GEN.word.make(r);const h0=R_(r,7,10),end=h0*60+l,hh=Math.floor(end/60)%24,mm=end%60;const ans=hh*100+mm;const T=v=>`${Math.floor(v/100)}.${String(v%100).padStart(2,"0")} น.`;const o=opts(r,ans,[ans+100,ans-100,ans+200,ans+30]);return{lv:2,q:`ไฟสัญญาณ 3 ดวงกะพริบทุก ${ps.join(", ")} นาที ตามลำดับ กะพริบพร้อมกันเวลา ${h0}.00 น. จะกะพริบพร้อมกันอีกครั้งเวลาใด`,c:o.c.map(v=>T(+v.replace(/,/g,""))),a:o.a,x:`ค.ร.น. ของ ${ps.join(", ")} = ${l} นาที → ${h0}.00 + ${Math.floor(l/60)} ชม. ${l%60} นาที = ${T(ans)}`}}},

symbol:{s:"logic",t:"เงื่อนไขสัญลักษณ์",n:"เงื่อนไขสัญลักษณ์",make(r){
 const L=["A","B","C","D","E","F","G","H","K","M","N","P","Q","R","S","T","W","X","Y","Z"];const n=R_(r,4,6);const vs=[];while(vs.length<n){const v=pickR(r,L);if(!vs.includes(v))vs.push(v)}
 const rel=[];for(let i=0;i<n-1;i++)rel.push(pickR(r,[">",">","≥","=","<","<","≤"]));
 const PS={">":[">"],"≥":[">","="],"=":["="],"<":["<"],"≤":["<","="]};
 const comp=(A,B)=>{const out=new Set();for(const p of A)for(const q of B){if(p=="=")out.add(q);else if(q=="=")out.add(p);else if(p==q)out.add(p);else{out.add("<");out.add("=");out.add(">")}}return[...out]};
 const between=(i,j)=>{let S=["="];if(i<j){for(let k=i;k<j;k++)S=comp(S,PS[rel[k]])}else{for(let k=i-1;k>=j;k--)S=comp(S,PS[rel[k]].map(x=>x==">"?"<":x=="<"?">":"="))}return S};
 const judge=(S,o)=>{const T={">":[">"],"≥":[">","="],"=":["="],"<":["<"],"≤":["<","="]}[o];const all=S.every(x=>T.includes(x)),none=S.every(x=>!T.includes(x));return all?"ถูก":none?"ผิด":"ไม่แน่ชัด"};
 const facts=[];for(let i=0;i<n-1;i++){if(r()<.5)facts.push(`${vs[i]} ${rel[i]} ${vs[i+1]}`);else{const fl={">":"<","≥":"≤","=":"=","<":">","≤":"≥"}[rel[i]];facts.push(`${vs[i+1]} ${fl} ${vs[i]}`)}}
 for(let i=facts.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[facts[i],facts[j]]=[facts[j],facts[i]]}
 const mk=()=>{let i=R_(r,0,n-1),j=R_(r,0,n-1);while(Math.abs(i-j)<2){i=R_(r,0,n-1);j=R_(r,0,n-1)}const o=pickR(r,[">","≥","<","≤","="]);return{s:`${vs[i]} ${o} ${vs[j]}`,v:judge(between(i,j),o),path:`${vs.slice(Math.min(i,j),Math.max(i,j)+1).map((v,k)=>k?" "+rel[Math.min(i,j)+k-1]+" "+v:v).join("")}`}};
 const c1=mk();let c2=mk();let guard=0;while(c2.s==c1.s&&guard++<9)c2=mk();
 const combos=["ถูก","ผิด","ไม่แน่ชัด"].flatMap(a=>["ถูก","ผิด","ไม่แน่ชัด"].map(b=>`ข้อ 1 ${a} / ข้อ 2 ${b}`));
 const ans=`ข้อ 1 ${c1.v} / ข้อ 2 ${c2.v}`;const others=combos.filter(c=>c!=ans);const sel=[ans];while(sel.length<4){const c=pickR(r,others);if(!sel.includes(c))sel.push(c)}
 for(let i=3;i>0;i--){const j=Math.floor(r()*(i+1));[sel[i],sel[j]]=[sel[j],sel[i]]}
 return{lv:2,q:`กำหนดให้ ${facts.join(" , ")}\nข้อสรุปที่ 1: ${c1.s}\nข้อสรุปที่ 2: ${c2.s}`,c:sel,a:sel.indexOf(ans),x:`เรียงสายใหม่: ${vs.map((v,k)=>k?" "+rel[k-1]+" "+v:v).join("")}\nข้อ 1 ดูช่วง ${c1.path} → ${c1.v}\nข้อ 2 ดูช่วง ${c2.path} → ${c2.v}\nหลักจำ: เครื่องหมายต้องหันทางเดียวกันตลอดช่วงจึงสรุปได้ ถ้ามีเครื่องหมายสวนทาง = ไม่แน่ชัด ถ้ามี > แม้ตัวเดียวในช่วง ผลเป็น > ไม่ใช่ ≥`}}}
};
const GEN_SETS=50,GEN_N=15;
function genSet(key,no){const G=GEN[key],r=rngOf(no*7919+key.length*104729+key.charCodeAt(0));return Array.from({length:GEN_N},(_,i)=>Object.assign({id:`gen-${key}-${no}-${i}`,s:G.s,t:G.t,gen:1},G.make(r)))}
function genOne(key){const G=GEN[key];return Object.assign({id:`gen-${key}-x${Date.now()%1e6}-${Math.random().toString(36).slice(2,6)}`,s:G.s,t:G.t,gen:1},G.make(Math.random))}
