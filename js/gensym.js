// เงื่อนไขสัญลักษณ์แบบข้อสอบจริง ก.พ. (ปี 65–69)
// เฉลยไม่ได้เดา: ทุกข้อสรุปตรวจด้วยการหาว่ามีชุดค่าที่ "เข้าเงื่อนไขทั้งหมด" แล้วทำให้ข้อสรุปจริง/เท็จได้หรือไม่ (linear programming แบบ simplex)
// ตัวอักษรทุกตัว > 0 และเงื่อนไขเป็นเชิงเส้นไม่มีค่าคงที่ จึงแทน "มากกว่า" ด้วย "มากกว่าอย่างน้อย 1" ได้โดยไม่เสียความถูกต้อง (ขยายสเกลได้)
(function(){
const EPS=1e-9;
// ---------- simplex phase 1: มีคำตอบ x>=0 ที่ทำให้ทุกแถวเป็นจริงหรือไม่ ----------
function lpFeasible(rows,n){ // rows: {a:[n], t:">="|"=", b}
 const R=rows.map(r=>{let a=r.a.slice(),b=r.b,t=r.t;if(b<0){a=a.map(x=>-x);b=-b;if(t==">=")t="<="}return{a,b,t}});
 const m=R.length;let k=0;R.forEach(r=>{if(r.t!="=")k++});const N=n+k+m;
 const T=R.map(()=>new Array(N+1).fill(0));let si=n;
 R.forEach((r,i)=>{for(let j=0;j<n;j++)T[i][j]=r.a[j];if(r.t==">=")T[i][si++]=-1;else if(r.t=="<=")T[i][si++]=1;T[i][n+k+i]=1;T[i][N]=r.b});
 const basis=R.map((_,i)=>n+k+i);const z=new Array(N+1).fill(0);
 for(let i=0;i<m;i++)for(let j=0;j<=N;j++)if(j<n+k||j==N)z[j]-=T[i][j];
 for(let it=0;it<500;it++){let e=-1;for(let j=0;j<N;j++)if(z[j]<-EPS){e=j;break}if(e<0)break;
  let l=-1,best=Infinity;for(let i=0;i<m;i++)if(T[i][e]>EPS){const q=T[i][N]/T[i][e];if(q<best-EPS||(Math.abs(q-best)<=EPS&&basis[i]<basis[l])){best=q;l=i}}if(l<0)break;
  const pv=T[l][e];for(let j=0;j<=N;j++)T[l][j]/=pv;for(let i=0;i<m;i++)if(i!=l&&Math.abs(T[i][e])>EPS){const f=T[i][e];for(let j=0;j<=N;j++)T[i][j]-=f*T[l][j]}
  const f=z[e];for(let j=0;j<=N;j++)z[j]-=f*T[l][j];basis[l]=e}
 if(z[N]<-1e-7)return null;const x=new Array(n).fill(0);basis.forEach((b,i)=>{if(b<n)x[b]=T[i][N]});return x}

// ---------- นิพจน์: {X:coef} ----------
const sub=(L,R)=>{const o={...L};for(const v in R)o[v]=(o[v]||0)-R[v];return o};
const ROWS={">":[[1,">=",1]],"≥":[[1,">=",0]],"=":[[1,"=",0]],"<":[[-1,">=",1]],"≤":[[-1,">=",0]],"≠":[[1,">=",1],[-1,">=",1]],"≯":[[-1,">=",0]],"≮":[[1,">=",0]]};
const NEG={">":"≤","≥":"<","=":"≠","<":"≥","≤":">","≠":"="};
// ความสัมพันธ์ -> รายการทางเลือก (OR) ของแถว
function relAlts(L,op,R,vars){const e=sub(L,R);return ROWS[op].map(([s,t,b])=>({a:vars.map(v=>s*(e[v]||0)),t,b}))}
function feasibleAll(alts,vars){ // alts: [[row,...OR]] AND กัน
 const base=vars.map((_,i)=>({a:vars.map((_,j)=>i==j?1:0),t:">=",b:1}));
 const go=(i,acc)=>{if(i==alts.length)return lpFeasible(base.concat(acc),vars.length);for(const r of alts[i]){const x=go(i+1,acc.concat([r]));if(x)return x}return null};
 return go(0,[])}
// ข้อสรุป: {L,op,R} หรือ {ext:"max"|"min",v}
function conclAlts(c,vars,neg){
 if(c.ext){const others=vars.filter(v=>v!=c.v);
  if(!neg)return others.map(o=>relAlts({[c.v]:1},c.ext=="max"?">":"<",{[o]:1},vars));
  return [others.flatMap(o=>relAlts({[c.v]:1},c.ext=="max"?"≤":"≥",{[o]:1},vars))]}
 return [relAlts(c.L,neg?NEG[c.op]:c.op,c.R,vars)]}
function verdict(cond,c,vars){const t=feasibleAll(cond.concat(conclAlts(c,vars,false)),vars),f=feasibleAll(cond.concat(conclAlts(c,vars,true)),vars);
 return{v:!f?"T":!t?"F":"U",xt:t,xf:f}}

// ---------- แสดงผล ----------
const tStr=e=>{const ks=Object.keys(e).filter(v=>e[v]);const one=v=>(e[v]==1?"":e[v])+v;return ks.length>1?"("+ks.map(one).join(" + ")+")":one(ks[0])};
const cStr=c=>c.ext?`${c.v} มีค่า${c.ext=="max"?"มาก":"น้อย"}ที่สุด`:`${tStr(c.L)} ${c.op} ${tStr(c.R)}`;
function intVals(x,vars){for(let d=1;d<=60;d++){const y=x.map(v=>v*d);if(y.every(v=>Math.abs(v-Math.round(v))<1e-6))return vars.map((v,i)=>`${v}=${Math.round(y[i])}`).join(", ")}return vars.map((v,i)=>`${v}=${+x[i].toFixed(2)}`).join(", ")}
const VW={T:"เป็นจริง",F:"เป็นเท็จ",U:"ไม่แน่ชัด"};

// ---------- สร้างเงื่อนไข ----------
const SETS=[["A","B","C","D","E","F","G","H"],["P","Q","R","S","T","U","V","W"],["K","L","M","N","O","P","Q","R"]];
function pick(r,a){return a[Math.floor(r()*a.length)]}
function makeCond(r,style){
 const L=pick(r,SETS),nv=style==2?6+Math.floor(r()*3):6+Math.floor(r()*2),vars=L.slice(0,nv);
 const ops=style==2?[">",">",">","≥","≥","=","=","<","<","≤","≯","≠"]:[">",">",">","≥","≥","=","=","<","<","≤","≤","≠"];
 for(let tries=0;tries<200;tries++){
  const order=vars.slice().sort(()=>r()-.5);const cut=2+Math.floor(r()*(nv-3));// แบ่งสองสาย ใช้ตัวเชื่อมร่วม 1 ตัว
  const c1=order.slice(0,cut+1),link=pick(r,c1),c2=[link].concat(order.slice(cut+1)).sort(()=>r()-.5);
  const usedSum=new Set();
  const term=(v,rest)=>{const x=r();if(style==1&&x<.16){return{e:{[v]:2},s:"2"+v}}
   if(x<.30&&rest.length){const w=pick(r,rest);if(w!=v&&!usedSum.has(w)){usedSum.add(w);return{e:{[v]:1,[w]:1},s:`(${v} + ${w})`}}}return{e:{[v]:1},s:v}};
  const chain=c=>{const T=c.map(v=>term(v,vars.filter(u=>u!=v&&!c.includes(u))));const O=T.slice(1).map(()=>pick(r,ops));return{T,O}};
  const A=chain(c1),B=chain(c2);if(A.T.length<3||B.T.length<3)continue;
  const nq=[...A.O,...B.O].filter(o=>o=="≠").length;if(nq>1)continue;
  const alts=[];for(const ch of [A,B])for(let i=0;i<ch.O.length;i++)alts.push(relAlts(ch.T[i].e,ch.O[i],ch.T[i+1].e,vars));
  if(!feasibleAll(alts,vars))continue;
  const txt=ch=>ch.T.map((t,i)=>(i?" "+ch.O[i-1]+" ":"")+t.s).join("");
  return{vars,alts,text:`${txt(A)} และ ${txt(B)}`,chains:[A,B]}}
 return null}

// ข้อสรุปสุ่ม
function randConcl(r,C,style){const vs=C.vars,x=r(),op=pick(r,style==2?[">","<","≥","≤","="]:[">","<","≥","≤","=",">","<"]);
 const two=()=>{const a=pick(r,vs);let b=pick(r,vs);while(b==a)b=pick(r,vs);return[a,b]};
 if(x<.5){const[a,b]=two();return{L:{[a]:1},op,R:{[b]:1}}}
 if(x<.62&&style==1){const[a,b]=two();const k=pick(r,[2,3]);return{L:{[a]:k},op,R:{[b]:1}}}
 if(x<.78){const[a,b]=two();let c=pick(r,vs);while(c==a||c==b)c=pick(r,vs);return r()<.5?{L:{[a]:1,[b]:1},op,R:{[c]:1}}:{L:{[c]:1},op,R:{[a]:1,[b]:1}}}
 if(x<.88){const[a,b]=two();let c=pick(r,vs),d=pick(r,vs);let g=0;while((c==a||c==b||d==a||d==b||c==d)&&g++<30){c=pick(r,vs);d=pick(r,vs)}if(c==d||[a,b].includes(c)||[a,b].includes(d))return{L:{[a]:1},op,R:{[b]:1}};return{L:{[a]:1,[b]:1},op,R:{[c]:1,[d]:1}}}
 return{ext:r()<.5?"max":"min",v:pick(r,vs)}}

// ไล่สายเงื่อนไขระหว่างสองพจน์ (ใช้กับข้อสรุปที่เทียบพจน์ที่มีอยู่ในเงื่อนไขโดยตรง)
const nk=s=>String(s).replace(/[\s\u00a0()]/g,"");
const ek=e=>Object.keys(e).filter(v=>e[v]).sort().map(v=>(e[v]==1?"":e[v])+v).join("+");
const FLIP={">":"<","≥":"≤","=":"=","<":">","≤":"≥","≠":"≠","≯":"≮","≮":"≯"};
function chainPath(C,from,to){const adj={},add=(a,b,o,lab)=>{(adj[a]=adj[a]||[]).push([b,o,lab])};C.chains.forEach(ch=>ch.O.forEach((o,i)=>{const a=ek(ch.T[i].e),b=ek(ch.T[i+1].e);add(a,b,o,ch.T[i+1].s);add(b,a,FLIP[o],ch.T[i].s)}));
 // ทุกตัวมากกว่า 0: ผลบวกมากกว่าแต่ละตัวที่บวก และ 2X มากกว่า X
 C.chains.forEach(ch=>ch.T.forEach(t=>{const ks=Object.keys(t.e);if(ks.length>1||t.e[ks[0]]>1)ks.forEach(v=>{add(ek(t.e),v,">",v+"*");add(v,ek(t.e),"<",t.s+"*")})}));
 const st=ek(from),en=ek(to);if(!adj[st]||!adj[en])return null;const prev={[st]:null},q=[st];while(q.length){const u=q.shift();if(u==en)break;for(const[v,o,lab]of adj[u])if(!(v in prev)){prev[v]=[u,o,lab];q.push(v)}}
 if(!(en in prev))return null;const steps=[];let u=en;while(prev[u]){const[p,o,lab]=prev[u];steps.unshift([o,lab]);u=p}return steps}
function chainVerdict(steps){const ops=steps.map(s=>s[0]).map(o=>o=="≯"?"≤":o=="≮"?"≥":o);if(ops.some(o=>o=="≠"))return null;const up=ops.every(o=>[">","≥","="].includes(o)),dn=ops.every(o=>["<","≤","="].includes(o));
 if(up&&dn)return"=";if(up)return ops.includes(">")?">":"≥";if(dn)return ops.includes("<")?"<":"≤";return"mix"}
function explain(c,res,vars,C){const s=cStr(c);let walk="";
 if(C&&!c.ext){const steps=chainPath(C,c.L,c.R);if(steps&&steps.length){const path=tStr(c.L)+steps.map(([o,l])=>` ${o} ${l}`).join("")+(steps.some(([o,l])=>String(l).endsWith("*"))?" (* ทุกตัวมากกว่า 0 ผลบวกหรือตัวคูณจึงมากกว่าตัวเดียวเสมอ)":"");const cv=chainVerdict(steps);
  walk=cv=="mix"?`ไล่สายจาก ${tStr(c.L)} ไป ${tStr(c.R)}: ${path} เครื่องหมายหันสวนทางกัน จึงเทียบกันตรง ๆ ไม่ได้\n   `:cv?`ไล่สายจาก ${tStr(c.L)} ไป ${tStr(c.R)}: ${path} เครื่องหมายหันทางเดียวกัน จึงได้ ${tStr(c.L)} ${cv} ${tStr(c.R)}\n   `:""}}
 if(!walk&&!c.ext&&(Object.keys(c.L).length>1||Object.keys(c.R).length>1||Object.values({...c.L,...c.R}).some(v=>v!=1)))walk=`ข้อสรุปนี้มีผลบวกหรือตัวคูณ ให้เทียบทีละพจน์ หรือแทนตัวเลขที่เข้าเงื่อนไขลงไปตรวจ\n   `;
 if(!walk&&c.ext)walk=`"${c.v} มีค่า${c.ext=="max"?"มาก":"น้อย"}ที่สุด" ต้องเทียบ ${c.v} กับทุกตัว ถ้ามีตัวไหนที่สรุปไม่ได้หรือ${c.ext=="max"?"มากกว่า":"น้อยกว่า"} ${c.v} ได้ ข้อสรุปนี้ก็ไม่จริงแน่นอน\n   `;
 if(res.v=="U")return `"${s}" → ไม่แน่ชัด\n   ${walk}ลองแทนค่าที่เข้าเงื่อนไขทุกข้อ: ชุด ${intVals(res.xt,vars)} ข้อสรุปจริง แต่ชุด ${intVals(res.xf,vars)} ข้อสรุปไม่จริง ผลออกมาได้สองแบบ จึงไม่แน่ชัด`;
 if(res.v=="T")return `"${s}" → เป็นจริง\n   ${walk}ไม่ว่าจะแทนค่าแบบไหนที่เข้าเงื่อนไข ข้อสรุปจริงทุกครั้ง เช่น ${intVals(res.xt,vars)}`;
 return `"${s}" → เป็นเท็จ\n   ${walk}ทุกชุดค่าที่เข้าเงื่อนไขทำให้ข้อสรุปไม่จริง เช่น ${intVals(res.xf,vars)}`}
const TIP="ไล่สายเงื่อนไขจากตัวหนึ่งไปอีกตัว ถ้าเครื่องหมายหันทางเดียวกันตลอดสรุปได้ ถ้าสวนทางกัน = ไม่แน่ชัด ข้อสรุปที่มีผลบวกหรือตัวคูณ ให้เทียบทีละพจน์ (เช่น A > C และ B > D จึงได้ A + B > C + D) ถ้าเทียบไม่ได้ทุกพจน์ ลองแทนตัวเลขสองชุดดู";

// แบบ 1: เงื่อนไขชุดเดียว ข้อสรุป 2 ข้อ ตอบ 1–4 (ข้อสอบปี 65, 68, 69 รอบ 6–10)
const C4=["ตอบ 1 ข้อสรุปทั้งสองเป็นจริง","ตอบ 2 ข้อสรุปทั้งสองเป็นเท็จ","ตอบ 3 ข้อสรุปทั้งสองไม่แน่ชัด","ตอบ 4 ผลของข้อสรุปทั้งสองไม่เหมือนกัน"];
function make2(r){if(!r._s2||r._s2.k>=5){r._s2={C:makeCond(r,1),k:0,used:new Set()}}const st=r._s2;st.k++;const C=st.C;
 const want=Math.floor(r()*4);let best=null;
 for(let g=0;g<400;g++){const a=randConcl(r,C,1),b=randConcl(r,C,1),ka=cStr(a),kb=cStr(b);if(ka==kb||st.used.has(ka)||st.used.has(kb))continue;
  const ra=verdict(C.alts,a,C.vars),rb=verdict(C.alts,b,C.vars);const ans=ra.v==rb.v?{T:0,F:1,U:2}[ra.v]:3;
  const cand={a,b,ra,rb,ans};if(!best)best=cand;if(ans==want){best=cand;break}}
 const{a,b,ra,rb,ans}=best;st.used.add(cStr(a));st.used.add(cStr(b));
 return{lv:2,fix:1,q:`เงื่อนไข: ${C.text}\nทุกตัวอักษรมีค่ามากกว่า 0\nข้อสรุปที่ 1: ${cStr(a)}\nข้อสรุปที่ 2: ${cStr(b)}`,c:C4.slice(),a:ans,
  h:"ไล่สายเงื่อนไขจากตัวหนึ่งไปอีกตัว ถ้าเครื่องหมายหันทางเดียวกันตลอดจึงสรุปได้ ถ้าไม่แน่ใจลองแทนตัวเลขที่เข้าเงื่อนไข 2 ชุด",x:`ขั้นที่ 1 ข้อสรุปที่ 1 ${explain(a,ra,C.vars,C)}
ขั้นที่ 2 ข้อสรุปที่ 2 ${explain(b,rb,C.vars,C)}
ขั้นที่ 3 ข้อสรุปที่ 1 ${VW[ra.v]} · ข้อสรุปที่ 2 ${VW[rb.v]}
ดังนั้น ${C4[ans]}
ทริค ${TIP}`}}
// แบบ 2: ข้อสรุปข้อเดียว ตอบ เป็นจริง / เป็นเท็จ / ไม่แน่ชัด (ข้อสอบปี 69 รอบ 1–5)
const C3=["เป็นจริง","เป็นเท็จ","ไม่แน่ชัด"];
function make1(r){if(!r._s1||r._s1.k>=5){r._s1={C:makeCond(r,2),k:0,used:new Set()}}const st=r._s1;st.k++;const C=st.C;
 const want=["T","F","U"][Math.floor(r()*3)];let best=null;
 for(let g=0;g<300;g++){const a=randConcl(r,C,2),ka=cStr(a);if(st.used.has(ka))continue;const ra=verdict(C.alts,a,C.vars);const cand={a,ra};if(!best)best=cand;if(ra.v==want){best=cand;break}}
 const{a,ra}=best;st.used.add(cStr(a));
 return{lv:2,fix:1,q:`เงื่อนไข: ${C.text}\nทุกตัวอักษรมีค่ามากกว่า 0\nข้อสรุป: ${cStr(a)}`,c:C3.slice(),a:{T:0,F:1,U:2}[ra.v],h:"ไล่สายเงื่อนไขจากตัวหนึ่งไปอีกตัว ถ้าเครื่องหมายหันทางเดียวกันตลอดจึงสรุปได้",x:`ขั้นที่ 1 ${explain(a,ra,C.vars,C)}
ดังนั้น ${C3[{T:0,F:1,U:2}[ra.v]]}
ทริค ${TIP}`}}

GEN.sym2={s:"logic",t:"เงื่อนไขสัญลักษณ์",n:"เงื่อนไขสัญลักษณ์ แบบข้อสรุป 2 ข้อ ตอบ 1–4 (แนวปี 65, 68, 69)",make:make2};
GEN.sym1={s:"logic",t:"เงื่อนไขสัญลักษณ์",n:"เงื่อนไขสัญลักษณ์ แบบข้อสรุปเดียว จริง/เท็จ/ไม่แน่ชัด (แนวปี 69)",make:make1};
window.SYMCHK={lpFeasible,feasibleAll,relAlts,verdict,makeCond,randConcl,cStr};
})();
