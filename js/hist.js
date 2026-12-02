// ประวัติรายวันแบบละเอียด เก็บถาวร (ไม่ตัดทิ้ง) ใช้ดูย้อนหลัง วิเคราะห์ และส่งออกรายงาน
// โครงสร้าง LS "hist": { "YYYY-MM-DD": { รหัสเครื่อง: { a:{หน้า:วินาที}, s:{วิชา:[ทำ,ถูก]}, t:{หัวข้อ:[ทำ,ถูก]}, w:[ข้อที่ผิด] } } }
// แยกตามเครื่องเพื่อให้ซิงค์หลายเครื่องแล้วรวมกันได้โดยไม่นับซ้ำ
const SUBN={calc:"คำนวณ",logic:"เหตุผล",thai:"ภาษาไทย",eng:"อังกฤษ",law:"กฎหมาย"};
const GRP={calc:"an",logic:"an",thai:"an",eng:"eng",law:"law"},GRPN={an:"คิดวิเคราะห์",eng:"อังกฤษ",law:"ข้าราชการที่ดี"},GRPC={an:"#e0607e",eng:"#2f9e7a",law:"#e8964a"};
function histMine(d){const H=LS.get("hist",{}),D=H[d]=H[d]||{},o=D[DEV]=D[DEV]||{a:{},s:{},t:{},w:[]};return [H,o]}
function histSec(){const h=decodeURIComponent((location.hash||"#home").slice(1)).split("/");let k=h[0]||"home";if(k=="set"||k=="result")return "set/"+(h[1]||"");if(["read","map","watch","videos","practice","sheet","mathkit","plan","notes","mock"].includes(k)&&h[1])k+="/"+h[1];return k}
setInterval(()=>{try{if(document.visibilityState=="visible"&&isActive()){const[H,o]=histMine(today()),k=histSec();o.a[k]=(o.a[k]||0)+15;LS.set("hist",H)}}catch(e){}},15000);
function histAns(q,ok){const[H,o]=histMine(today()),s=q.s||"?",t=q.t||"?";(o.s[s]=o.s[s]||[0,0])[0]++;(o.t[t]=o.t[t]||[0,0])[0]++;if(ok){o.s[s][1]++;o.t[t][1]++}else{o.w.push(q.gen||!Q.some(x=>x.id==q.id)?{id:q.id,q:String(q.q||"").slice(0,90),s,t}:q.id);if(o.w.length>80)o.w.shift()}LS.set("hist",H)}
{const _la=logAns;logAns=function(q,ok,fr){_la(q,ok,fr);try{histAns(q,ok)}catch(e){}}}

// รวมทุกเครื่องของวันหนึ่ง + เติมจากข้อมูลเก่า (log, act) ในวันที่ยังไม่มีประวัติละเอียด
function subjOf(r){if(r.s)return r.s;const q=Q.find(x=>x.id==r.id);if(q)return q.s;return /^gen-(symbol|sym1|sym2|verbal)-/.test(r.id)?"logic":/^gen-(tense|sva)-/.test(r.id)?"eng":String(r.id).startsWith("gen-")?"calc":null}
function hTopicOf(r){const q=Q.find(x=>x.id==r.id);return q?q.t:r.tp||null}
function histDay(d){const D=(LS.get("hist",{})[d])||{},o={a:{},s:{},t:{},w:[],detailed:Object.keys(D).length>0};
 for(const dev in D){const x=D[dev];for(const k in x.a)o.a[k]=(o.a[k]||0)+x.a[k];for(const g of ["s","t"])for(const k in x[g]){const p=o[g][k]=o[g][k]||[0,0];p[0]+=x[g][k][0];p[1]+=x[g][k][1]}o.w.push(...(x.w||[]))}
 if(!o.detailed){st.log.forEach(r=>{if(dk(r.t)!=d)return;const s=subjOf(r)||"?",t=hTopicOf(r)||"?";(o.s[s]=o.s[s]||[0,0])[0]++;(o.t[t]=o.t[t]||[0,0])[0]++;if(r.ok){o.s[s][1]++;o.t[t][1]++}else o.w.push(r.id)})}
 return o}
function hSecName(k){const [p,x]=k.split("/");const L=x&&typeof LAWS!="undefined"?LAWS.find(l=>l.k==x):null;
 const base={home:"หน้าแรก",coach:"วิเคราะห์และแผน",practice:"เลือกโจทย์",set:"ทำโจทย์",result:"ดูผลและเฉลย",mock:"สอบจำลอง",review:"ทวนข้อที่ผิด",timeline:"ไทม์ไลน์",map:"ผังความรู้",videos:"วิดีโอ",watch:"ดูวิดีโอ",vocab:"คำศัพท์",notes:"สมุดโน้ต",mylib:"ชั้นหนังสือ",mathkit:"สูตรคูณและวิธีคิดเลข",sheet:"ชีทสรุป",docs:"คลังเอกสาร",read:"อ่านเอกสาร",stats:"สถิติ",plan:"แผนและทริค",res:"ข้อสอบฟรี",rules:"เกณฑ์สอบ",more:"ตั้งค่า"}[p]||p;
 if(p=="set"&&x){const s=(typeof setById=="function"?setById(x):null);return "ทำโจทย์: "+(s?s.title:x.split(":").slice(1,3).join(" "))}
 if(p=="read"&&x&&x.startsWith("my:"))return "อ่านไฟล์ในชั้นหนังสือ";
 return base+(L?": "+(L.s||L.n):"")}
function wrongItem(w){if(typeof w=="object")return {t:w.q,s:w.s,tp:w.t,link:""};const q=Q.find(x=>x.id==w);if(!q)return {t:w,s:"",tp:"",link:""};return {t:String(q.q).replace(/\s+/g," ").slice(0,110),s:q.s,tp:q.t,link:`#custom/${encodeURIComponent(w)}`}}

// ---------- หน้ารายวัน ----------
function dayView(d){if(!/^\d{4}-\d\d-\d\d$/.test(d||""))d=today();const t=new Date(d+"T12:00:00"),a=st.act[d]||{},o=histDay(d),ss=sessOf(d);
 const sumQ=Object.values(o.s).reduce((x,y)=>x+y[0],0),sumOk=Object.values(o.s).reduce((x,y)=>x+y[1],0);
 const secs=Object.entries(o.a).filter(([k])=>!/^(home|stats|more|practice)$/.test(k)).sort((x,y)=>y[1]-x[1]);const secMax=Math.max(60,...secs.map(x=>x[1]));
 const sets=Object.entries(st.sets).filter(([id,r])=>r.t&&dk(r.t)==d),mocks=st.mocks.filter(m=>dk(m.t)==d);
 const prev=dk(new Date(t.getTime()-864e5)),next=dk(new Date(t.getTime()+864e5)),note=(LS.get("dnote",{})[d])||"";
 const w=[...new Set(o.w.map(x=>typeof x=="object"?JSON.stringify(x):x))].map(x=>x[0]=="{"?JSON.parse(x):x).map(wrongItem);
 $("#app").innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><a class="btn" href="#stats">กลับสถิติ</a><div class="row"><a class="btn" href="#stats/day/${prev}">วันก่อน</a>${d<today()?`<a class="btn" href="#stats/day/${next}">วันถัดไป</a>`:""}</div></div><h2 style="margin:12px 0 0">วัน${["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"][t.getDay()]}ที่ ${thd(t)} ${t.getFullYear()+543}</h2></div>
 <div class="grid t3" style="margin-bottom:16px"><div class="tile"><div class="k">เวลาอ่าน</div><div class="v">${Math.round((a.s||0)/60)}<span class="k"> นาที</span></div></div><div class="tile"><div class="k">ทำโจทย์</div><div class="v">${sumQ||a.q||0}<span class="k"> ข้อ</span></div></div><div class="tile"><div class="k">ถูก</div><div class="v">${sumQ?Math.round(sumOk/sumQ*100):0}<span class="k"> %</span></div></div></div>
 <div class="card"><h2>ช่วงเวลาที่อ่าน</h2>${ss.length?`<div class="sess">${ss.map((x,i)=>`<span><b>รอบ ${i+1}</b> ${hm(x[0])}–${hm(x[1])} <em>${Math.max(1,Math.round((x[1]-x[0])/60))} นาที</em></span>`).join("")}</div>`:`<p class="k">ไม่มีบันทึกช่วงเวลา</p>`}</div>
 <div class="card"><h2>อ่านอะไรไปบ้าง</h2>${secs.length?secs.map(([k,v])=>`<div class="dsec"><span>${esc(hSecName(k))}</span><span class="dbar"><i style="width:${Math.round(v/secMax*100)}%"></i></span><span class="k">${Math.max(1,Math.round(v/60))} นาที</span></div>`).join(""):`<p class="k">${o.detailed?"ไม่มีบันทึก":"วันนี้อยู่ก่อนเริ่มเก็บประวัติละเอียด จึงมีแค่เวลารวมกับจำนวนข้อ"}</p>`}</div>
 <div class="card"><h2>ทำโจทย์หัวข้อไหน</h2>${Object.keys(o.t).length?`<div class="tw"><table><tr><th>หัวข้อ</th><th>ทำ</th><th>ถูก</th><th>%</th></tr>${Object.entries(o.t).sort((x,y)=>y[1][0]-x[1][0]).map(([k,[n,ok]])=>{const p=Math.round(ok/n*100);return `<tr><td>${esc(k)}</td><td>${n}</td><td>${ok}</td><td class="${p>=60?"ok":"bad"}">${p}%</td></tr>`}).join("")}</table></div>`:`<p class="k">ไม่ได้ทำโจทย์</p>`}
  ${sets.length?`<p class="k" style="margin:10px 0 4px">ชุดที่ส่งคำตอบวันนี้</p><div class="row">${sets.map(([id,r])=>`<a class="btn" href="#result/${encodeURIComponent(id)}">${esc(r.title||id)} · ${r.ok}/${r.n}</a>`).join("")}</div>`:""}
  ${mocks.length?`<p class="k" style="margin:10px 0 4px">สอบจำลอง</p>${mocks.map(m=>`<div>${esc(MOCKS[m.mode]?.n||m.mode)}: คิดฯ ${m.r.analytic[0]}/${m.r.analytic[1]} · อังกฤษ ${m.r.eng[0]}/${m.r.eng[1]} · ข้าราชฯ ${m.r.law[0]}/${m.r.law[1]} <b class="${m.pass?"ok":"bad"}">${m.pass?"ผ่าน":"ไม่ผ่าน"}</b></div>`).join("")}`:""}</div>
 <div class="card"><h2>ข้อที่พลาด ${w.length?`(${w.length})`:""}</h2>${w.length?w.slice(0,40).map(x=>`<div class="dwr">${x.tp?`<span class="tag">${esc(x.tp)}</span>`:""}<span>${esc(x.t)}</span></div>`).join(""):`<p class="k">ไม่มีข้อที่ผิด</p>`}${w.length?`<div class="row" style="margin-top:10px"><a class="btn p" href="#review">ทวนข้อที่ผิด</a></div>`:""}</div>
 <div class="card"><h2>บันทึกของวันนี้</h2><textarea id="dnote" rows="4" placeholder="วันนี้อ่านอะไร เข้าใจตรงไหน ติดตรงไหน (ใช้ทบทวนและส่งออกรายงาน)" style="width:100%">${esc(note)}</textarea><div class="row" style="margin-top:8px"><button class="btn p" onclick="saveDNote('${d}')">บันทึก</button><span class="k" id="dnok"></span></div></div>`}
window.saveDNote=d=>{const N=LS.get("dnote",{});const v=$("#dnote").value.trim();if(v)N[d]=v;else delete N[d];LS.set("dnote",N);$("#dnok").textContent="บันทึกแล้ว"};

// ---------- กราฟพัฒนาการรายสัปดาห์ ----------
function weekKey(ts){const t=new Date(ts);t.setHours(0,0,0,0);t.setDate(t.getDate()-((t.getDay()+6)%7));return dk(t)}
function progressData(W=12){const now=new Date();now.setHours(0,0,0,0);now.setDate(now.getDate()-((now.getDay()+6)%7));const weeks=[...Array(W)].map((_,i)=>dk(new Date(now.getTime()-(W-1-i)*7*864e5)));
 const A={};weeks.forEach(w=>A[w]={an:[0,0],eng:[0,0],law:[0,0],sec:0,q:0});
 // จำนวนข้อ: ใช้ประวัติละเอียดถ้ามี ไม่งั้นใช้ log
 const H=LS.get("hist",{}),seen=new Set();
 for(const d in H){const w=weekKey(new Date(d+"T12:00:00"));if(!A[w])continue;seen.add(d);const o=histDay(d);for(const s in o.s){const g=GRP[s];if(!g)continue;A[w][g][0]+=o.s[s][0];A[w][g][1]+=o.s[s][1];A[w].q+=o.s[s][0]}}
 st.log.forEach(r=>{const d=dk(r.t);if(seen.has(d))return;const w=weekKey(r.t);if(!A[w])return;const g=GRP[subjOf(r)];if(!g)return;A[w][g][0]++;if(r.ok)A[w][g][1]++;A[w].q++});
 for(const d in st.act){const w=weekKey(new Date(d+"T12:00:00"));if(A[w])A[w].sec+=st.act[d].s||0}
 return weeks.map(w=>({w,...A[w]}))}
function progressSVG(){const D=progressData(12),Wd=640,Ht=260,L=36,R=40,T=16,B=34,iw=Wd-L-R,ih=Ht-T-B,x=i=>L+iw*(i+.5)/D.length,y=p=>T+ih*(1-p/100);
 const hmax=Math.max(1,...D.map(d=>d.sec/3600));const hy=h=>T+ih*(1-h/hmax);
 let s=`<svg viewBox="0 0 ${Wd} ${Ht}" class="pgsvg" role="img" aria-label="กราฟพัฒนาการรายสัปดาห์">`;
 [0,20,40,60,80,100].forEach(p=>{s+=`<line x1="${L}" x2="${Wd-R}" y1="${y(p)}" y2="${y(p)}" class="gl"/><text x="${L-6}" y="${y(p)+4}" text-anchor="end" class="ax">${p}%</text>`});
 s+=`<line x1="${L}" x2="${Wd-R}" y1="${y(60)}" y2="${y(60)}" class="pass"/><text x="${Wd-R+4}" y="${y(60)+4}" class="ax pl">ผ่าน 60%</text>`;
 D.forEach((d,i)=>{const h=d.sec/3600,bw=iw/D.length*.55;s+=`<rect x="${x(i)-bw/2}" y="${hy(h)}" width="${bw}" height="${T+ih-hy(h)}" rx="4" class="hb"><title>${d.w}: ${h.toFixed(1)} ชม. ${d.q} ข้อ</title></rect>`;const dd=new Date(d.w+"T12:00:00");s+=`<text x="${x(i)}" y="${Ht-12}" text-anchor="middle" class="ax">${dd.getDate()}/${dd.getMonth()+1}</text>`});
 for(const g of ["an","eng","law"]){const pts=D.map((d,i)=>d[g][0]>=3?[x(i),y(d[g][1]/d[g][0]*100),Math.round(d[g][1]/d[g][0]*100),d[g][0]]:null);let path="";pts.forEach(p=>{if(!p)return;path+=(path?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)});
  if(path)s+=`<path d="${path}" fill="none" stroke="${GRPC[g]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;pts.forEach(p=>{if(p)s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${GRPC[g]}" stroke="#fff" stroke-width="1.5"><title>${GRPN[g]} ${p[2]}% จาก ${p[3]} ข้อ</title></circle>`})}
 s+=`<text x="${Wd-R+4}" y="${T+10}" class="ax">${hmax.toFixed(1)} ชม.</text></svg>`;
 const last=D.slice(-4),first=D.slice(-8,-4),acc=(arr,g)=>{const n=arr.reduce((a,d)=>a+d[g][0],0),ok=arr.reduce((a,d)=>a+d[g][1],0);return n>=5?Math.round(ok/n*100):null};
 const ch=["an","eng","law"].map(g=>{const a=acc(last,g),b=acc(first,g);return `<div class="pgd" style="--c:${GRPC[g]}"><b>${GRPN[g]}</b><span class="v">${a==null?"–":a+"%"}</span><span class="k">${a!=null&&b!=null?(a>=b?"ดีขึ้น +":"ลดลง ")+(a-b)+" จุด จาก 4 สัปดาห์ก่อน":"ข้อยังน้อยเกินไปที่จะเทียบ"}</span></div>`}).join("");
 return `<div class="card"><h2>พัฒนาการรายสัปดาห์</h2><div class="pgds">${ch}</div><div class="pgwrap">${s}</div><div class="row k" style="gap:14px;margin-top:6px">${["an","eng","law"].map(g=>`<span><i class="lgd" style="background:${GRPC[g]}"></i>${GRPN[g]} (% ถูก)</span>`).join("")}<span><i class="lgd hb2"></i>ชั่วโมงอ่านต่อสัปดาห์</span></div><p class="k" style="margin:6px 0 0">จุดจะขึ้นเมื่อสัปดาห์นั้นทำวิชานั้นอย่างน้อย 3 ข้อ แตะจุดหรือแท่งเพื่อดูตัวเลข</p></div>`}

// ---------- ส่งออก ----------
function allDays(){const s=new Set([...Object.keys(st.act),...Object.keys(LS.get("hist",{})),...Object.keys(LS.get("dnote",{}))]);st.log.forEach(r=>s.add(dk(r.t)));return [...s].sort()}
function dlFile(name,text,type){if(window.kpIsApp&&kpIsApp()){kpSave([new File(["﻿"+text],name,{type})]);return}const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["﻿"+text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
window.exportCSV=()=>{const N=LS.get("dnote",{}),rows=[["วันที่","นาทีที่อ่าน","ข้อที่ทำ","ถูก","ร้อยละ","คำนวณ","เหตุผล","ภาษาไทย","อังกฤษ","กฎหมาย","อ่าน/ทำอะไร (นาที)","หัวข้อที่พลาด","บันทึก"]];
 allDays().forEach(d=>{const a=st.act[d]||{},o=histDay(d),n=Object.values(o.s).reduce((x,y)=>x+y[0],0)||a.q||0,ok=Object.values(o.s).reduce((x,y)=>x+y[1],0)||a.ok||0;
  const sj=k=>o.s[k]?`${o.s[k][1]}/${o.s[k][0]}`:"",secs=Object.entries(o.a).filter(([k])=>!/^(home|stats|more)$/.test(k)).sort((x,y)=>y[1]-x[1]).slice(0,6).map(([k,v])=>`${hSecName(k)} ${Math.round(v/60)}`).join("; "),miss=Object.entries(o.t).filter(([k,v])=>v[0]-v[1]>0).sort((x,y)=>(y[1][0]-y[1][1])-(x[1][0]-x[1][1])).slice(0,4).map(([k,v])=>`${k} ผิด ${v[0]-v[1]}`).join("; ");
  rows.push([d,Math.round((a.s||0)/60),n,ok,n?Math.round(ok/n*100):"",sj("calc"),sj("logic"),sj("thai"),sj("eng"),sj("law"),secs,miss,N[d]||""])});
 dlFile(`kp-history-${today()}.csv`,rows.map(r=>r.map(c=>{c=String(c);return /[",\n]/.test(c)?`"${c.replace(/"/g,'""')}"`:c}).join(",")).join("\n"),"text/csv;charset=utf-8")};
function reportView(yr){const days=allDays(),years=[...new Set(days.map(d=>d.slice(0,4)))];yr=years.includes(yr)?yr:(years[years.length-1]||String(new Date().getFullYear()));
 const M={};days.filter(d=>d.startsWith(yr)).forEach(d=>{const m=d.slice(0,7),o=histDay(d),a=st.act[d]||{},x=M[m]=M[m]||{days:0,sec:0,g:{an:[0,0],eng:[0,0],law:[0,0]},t:{},a:{}};if((a.s||0)>=60||a.q||Object.keys(o.s).length)x.days++;x.sec+=a.s||0;
  for(const s in o.s){const g=GRP[s];if(g){x.g[g][0]+=o.s[s][0];x.g[g][1]+=o.s[s][1]}}for(const t in o.t){const p=x.t[t]=x.t[t]||[0,0];p[0]+=o.t[t][0];p[1]+=o.t[t][1]}for(const k in o.a)if(!/^(home|stats|more|practice)$/.test(k))x.a[hSecName(k)]=(x.a[hSecName(k)]||0)+o.a[k]});
 const pc=v=>v[0]?Math.round(v[1]/v[0]*100)+"%":"–",ms=Object.keys(M).sort();
 const tot={sec:0,days:0,g:{an:[0,0],eng:[0,0],law:[0,0]},t:{}};ms.forEach(m=>{const x=M[m];tot.sec+=x.sec;tot.days+=x.days;for(const g in x.g){tot.g[g][0]+=x.g[g][0];tot.g[g][1]+=x.g[g][1]}for(const t in x.t){const p=tot.t[t]=tot.t[t]||[0,0];p[0]+=x.t[t][0];p[1]+=x.t[t][1]}});
 const weak=Object.entries(tot.t).filter(([k,v])=>v[0]>=5).map(([k,v])=>[k,v,v[1]/v[0]]).sort((a,b)=>a[2]-b[2]).slice(0,6);
 $("#app").innerHTML=`<div class="card noprint"><div class="row" style="justify-content:space-between"><a class="btn" href="#stats">กลับสถิติ</a><div class="row">${years.map(y=>`<a class="btn ${y==yr?"p":""}" href="#stats/report/${y}">ปี ${+y+543}</a>`).join("")}<button class="btn p" onclick="kpPrint($('#app'),'รายงานเตรียมสอบ ปี ${+yr+543}')">พิมพ์ / บันทึกเป็น PDF</button></div></div></div>
 <div class="card rpt"><h2>รายงานการเตรียมสอบ ก.พ. ปี ${+yr+543}</h2><p class="k">สร้างเมื่อ ${thd(new Date())} จากข้อมูลในแอป</p>
 <div class="grid t3"><div class="tile"><div class="k">วันที่อ่าน</div><div class="v">${tot.days}<span class="k"> วัน</span></div></div><div class="tile"><div class="k">เวลารวม</div><div class="v">${Math.round(tot.sec/3600)}<span class="k"> ชม.</span></div></div><div class="tile"><div class="k">ถูกรวม</div><div class="v" style="font-size:16px">${Object.keys(GRPN).map(g=>`${GRPN[g]} ${pc(tot.g[g])}`).join("<br>")}</div></div></div>
 <h3>รายเดือน</h3><div class="tw"><table><tr><th>เดือน</th><th>วัน</th><th>ชั่วโมง</th><th>คิดวิเคราะห์</th><th>อังกฤษ</th><th>ข้าราชการที่ดี</th><th>อ่าน/ทำมากสุด</th></tr>${ms.map(m=>{const x=M[m],top=Object.entries(x.a).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>`${esc(k)} (${Math.round(v/60)} น.)`).join("<br>");return `<tr><td>${TM[+m.slice(5)-1]}</td><td>${x.days}</td><td>${(x.sec/3600).toFixed(1)}</td>${["an","eng","law"].map(g=>`<td>${pc(x.g[g])}<br><span class="k">${x.g[g][0]} ข้อ</span></td>`).join("")}<td class="k" style="text-align:left">${top||"–"}</td></tr>`}).join("")}</table></div>
 <h3>หัวข้อที่พลาดบ่อยที่สุด (ทำอย่างน้อย 5 ข้อ)</h3>${weak.length?`<div class="tw"><table><tr><th>หัวข้อ</th><th>ทำ</th><th>ถูก</th><th>%</th></tr>${weak.map(([k,v,p])=>`<tr><td>${esc(k)}</td><td>${v[0]}</td><td>${v[1]}</td><td class="${p>=.6?"ok":"bad"}">${Math.round(p*100)}%</td></tr>`).join("")}</table></div>`:`<p class="k">ข้อมูลยังไม่พอ</p>`}
 ${progressSVG().replace('<div class="card">','<div>')}
 <h3>บันทึกรายวัน</h3>${Object.entries(LS.get("dnote",{})).filter(([d])=>d.startsWith(yr)).sort().map(([d,v])=>`<p><b>${thd(new Date(d+"T12:00:00"))}</b> ${esc(v)}</p>`).join("")||`<p class="k">ยังไม่มีบันทึก (เขียนได้ในหน้ารายวัน แตะวันที่ในปฏิทิน)</p>`}</div>`}

// ---------- ต่อเข้าหน้าสถิติ ----------
{const _rs=R.stats;R.stats=(a,b)=>{if(a=="day")return dayView(b);if(a=="report")return reportView(b);_rs();
 const cal=[...document.querySelectorAll("#app .card")].find(c=>c.querySelector(".calw"));
 const extra=document.createElement("div");extra.innerHTML=progressSVG()+`<div class="card"><h2>เก็บประวัติและส่งออก</h2><p class="k" style="margin:0 0 10px">แอปเก็บประวัติรายวันไว้ถาวร: เวลาอ่าน หน้าที่อ่าน หัวข้อที่ทำ ข้อที่พลาด และบันทึกของคุณ แตะวันในปฏิทินเพื่อเปิดดูหรือเขียนบันทึก</p><div class="row"><a class="btn p" href="#stats/report">ดูรายงานรายปี (พิมพ์เป็น PDF ได้)</a><button class="btn" onclick="exportCSV()">ส่งออกตารางรายวัน (CSV เปิดใน Excel)</button>${typeof exportData=="function"?`<button class="btn" onclick="exportData()">สำรองข้อมูลทั้งหมด</button>`:""}</div></div>`;
 if(cal)cal.after(...extra.children);else $("#app").append(...extra.children)}}
