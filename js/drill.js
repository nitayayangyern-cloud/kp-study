// ติวเข้มคิดวิเคราะห์: เลือกหัวข้อที่เพิ่มคะแนนได้มากสุด → อ่านหลัก 1 หน้ากระดาษ → ทำ 10 ข้อ
// ผิดข้อไหน โชว์หลักที่ใช้ + เพิ่มข้อแนวเดียวกันท้ายชุด · ข้อที่ผิดเด้งกลับมาทวนใน 1 / 3 / 7 วัน (LS "srs")
// ผ่านหัวข้อ = ความแม่นที่โมเดลโค้ชประเมิน (mastery) ถึง 80%
const DT={
 series:{s:"calc",re:/อนุกรม/,g:["series"]},
 math:{s:"calc",re:/ร้อยละ|อัตราส่วน|ค่าเฉลี่ย|ความเร็ว|งาน|คณิต/,g:["percent","word","math"]},
 table:{s:"calc",re:/ตาราง|ข้อมูลเพียงพอ/,g:["table"]},
 symbol:{s:"logic",re:/สัญลักษณ์/,g:["symbol","sym1","sym2"]},
 verbal:{s:"logic",re:/เงื่อนไขภาษา|จัดลำดับ/,g:["verbal"]},
 analogy:{s:"logic",re:/อุปมา/,g:[]},
 order:{s:"thai",re:/เรียง|คำเชื่อม/,g:[]},
 reading:{s:"thai",re:/อ่าน|กับดัก|บทความ|ใจความ/,g:[]}};
const DPASS=.8,DN=10,SRSD=[1,3,7];
const rnd=n=>Math.floor(Math.random()*n),mix=a=>a.sort(()=>Math.random()-.5);
let _dtop=null;const dTopic=q=>{if(!_dtop){_dtop=new Map();for(const x of Q)if(["calc","logic","thai"].includes(x.s))_dtop.set(x.id,topicOf(x.id))}return q.gen?GENKEY[q.id.split("-")[1]]:_dtop.get(q.id)};
const dBank=k=>Q.filter(q=>["calc","logic","thai"].includes(q.s)&&dTopic(q)==k);
const dGen=k=>{const g=DT[k].g;if(!g.length)return null;const key=g[rnd(g.length)];return genSet(key,1000+rnd(1e6))[rnd(GEN_N)]};

// ---------- ทวนซ้ำแบบเว้นระยะ ----------
const srsAll=()=>LS.get("srs",{});
function srsUpd(q,ok){const S=srsAll(),e=S[q.id],now=Date.now();
 if(!ok)S[q.id]={d:dk(now+864e5),s:0,k:dTopic(q)||"",q:q.gen?{id:q.id,s:q.s,t:q.t,gen:1,q:q.q,c:q.c,a:q.a,x:q.x,h:q.h}:undefined};
 else if(e){e.s++;if(e.s>=SRSD.length)delete S[q.id];else e.d=dk(now+SRSD[e.s]*864e5)}
 LS.set("srs",S)}
function srsDue(k){const S=srsAll(),t=today();return Object.entries(S).filter(([id,e])=>e.d<=t&&DT[e.k]&&(!k||e.k==k)).map(([id,e])=>e.q||Q.find(x=>x.id==id)).filter(Boolean)}

// ---------- หลักของหัวข้อ: ดึงจากชีทสรุป + ผังของวิชานั้น ----------
function dBlocks(k){const D=DT[k],S=SHEETS.find(x=>x.s==D.s);return S?S.b.filter(([h])=>D.re.test(h)):[]}
function dLesson(k){const D=DT[k],name=BP.a.T[k][0],B=dBlocks(k),G=((SMAPS.find(x=>x.k==D.s)||{}).G||[]).filter(([t])=>D.re.test(t));
 const pre=B.map(([h,b],i)=>{const hl=PHL[i%PHL.length];return `<h3 class="ph" style="--hl:${hl}"><span>${esc(h)}</span>${i==1?pdood(i):""}</h3><p class="ppa">${pmk(b,hl)}</p>`}).join("")+(G.length&&B.length?`<p class="pdiv">✂ - - - จำให้ขึ้นใจ - - - ✂</p>`:"");
 return paperMap(G,"#f77474",`หลักของ "${name}"`,pre||`<p class="pab">หัวข้อนี้ยังไม่มีสรุปในผัง ลองทำโจทย์แล้วอ่านวิธีทำทีละข้อ</p>`)}
// เลือกหลักจากหัวข้อย่อยและเนื้อโจทย์ ไม่ตรงอันไหนก็ให้แค่ลิงก์ไปอ่านทั้งหัวข้อ
const DKW=[[/ร้อยละ|กำไร/,/%|ร้อยละ|เปอร์เซ็นต์|กำไร|ขาดทุน|ลดราคา|ส่วนลด/],[/อัตราส่วน/,/อัตราส่วน|\d+\s*:\s*\d+|ส่วนแบ่ง/],[/เฉลี่ย/,/เฉลี่ย/],[/ความเร็ว|งาน/,/ความเร็ว|กม\.|กิโลเมตร|ชั่วโมง|ทำงาน|ทำเสร็จ/],[/ตาราง/,/ตาราง|กราฟ/],[/ข้อมูลเพียงพอ/,/เพียงพอ/]];
function dHint(q){const k=dTopic(q);if(!k||!DT[k])return "";const B=dBlocks(k);const txt=q.t+" "+(q.q||"");
 let b=B.find(([h])=>h.split(/[\s/:()]+/).some(w=>w.length>2&&q.t.includes(w)));
 if(!b)for(const[hr,qr]of DKW)if(qr.test(txt)){b=B.find(([h])=>hr.test(h));if(b)break}
 if(!b&&B.length==1)b=B[0];
 if(!b)return `<div class="dhint"><b>ทวนหลักก่อนลองข้อถัดไป</b><p>ข้อนี้ไม่ตรงสูตรในสรุปตัวไหน อ่านวิธีทำด้านบนทีละขั้น แล้วทวนหลักของหัวข้อ</p><a href="#drill/${k}">อ่านหลักทั้งหัวข้อ</a></div>`;
 return `<div class="dhint"><b>หลักที่ใช้ข้อนี้ · ${esc(b[0])}</b><p>${pmk(b[1],"#ffe27a")}</p><a href="#drill/${k}">อ่านหลักทั้งหัวข้อ</a></div>`}

// ---------- สร้างชุดติว ----------
function dList(k){const seen=new Set(st.log.map(r=>r.id)),due=srsDue(k).slice(0,3),ids=new Set(due.map(q=>q.id));
 const bank=dBank(k).filter(q=>!ids.has(q.id)),un=mix(bank.filter(q=>!seen.has(q.id))),wr=mix(bank.filter(q=>seen.has(q.id)&&st.wrong.includes(q.id))),rest=mix(bank.filter(q=>seen.has(q.id)&&!st.wrong.includes(q.id)));
 const out=due.slice(),need=()=>DN-out.length;
 if(DT[k].g.length){out.push(...un.slice(0,Math.min(4,need())));while(need()>0)out.push(dGen(k))}
 else out.push(...[...un,...wr,...rest].slice(0,need()));
 return out}
window.startDrill=k=>{if(!DT[k])return;const list=dList(k);P={id:"custom",title:`ติวเข้ม: ${BP.a.T[k][0]}`,list:list.map(shuf),i:0,ok:0,ans:[],el:0,t0:Date.now(),drill:k,extra:0};location.hash="set/custom";if(location.hash=="#set/custom")route()};
window.startDrillRev=()=>{const list=mix(srsDue()).slice(0,20);if(!list.length)return;P={id:"custom",title:"ทวนข้อที่ถึงกำหนด",list:list.map(shuf),i:0,ok:0,ans:[],el:0,t0:Date.now(),drill:"rev",fromReview:true};location.hash="set/custom"};
function dSimilar(q){const k=dTopic(q);if(q.gen){const key=q.id.split("-")[1];return GEN[key]?genSet(key,1000+rnd(1e6))[rnd(GEN_N)]:null}
 const used=new Set(P.list.map(x=>x.id)),seen=new Set(st.log.map(r=>r.id)),c=dBank(k).filter(x=>!used.has(x.id));const same=c.filter(x=>x.t==q.t);
 return mix(same.filter(x=>!seen.has(x.id)))[0]||mix(same)[0]||(k&&DT[k].g.length?dGen(k):mix(c)[0])||null}

// ---------- ต่อเข้ากับหน้าทำโจทย์เดิม ----------
const _dpick=window.pick;
window.pick=i=>{const q=P.list[P.i],was=P.ans[P.i];_dpick(i);if(!P.drill||was!=null)return;const ok=i==q.a;srsUpd(q,ok);if(ok)return;
 const ex=$("#ex .ex");if(ex)ex.insertAdjacentHTML("afterend",dHint(q));
 if(P.drill!="rev"&&(P.extra||0)<4){const nq=dSimilar(q);if(nq){P.list.push(shuf(nq));P.extra=(P.extra||0)+1;
  const r=$("#ex > .row:last-child");if(r)r.outerHTML=`<p class="dadd">เพิ่มข้อแนวเดียวกันไว้ท้ายชุดแล้ว (ข้อ ${P.list.length}) ลองอีกครั้งหลังอ่านหลัก</p>`+navBtns();
  const qh=$(".qhead .k");if(qh)qh.textContent=`ข้อ ${P.i+1} / ${P.list.length} · ตอบแล้ว ${answered()}`;const w=$("#qnavw");if(w)w.innerHTML=navHTML()}}};
const _dfin=finishSet;
finishSet=function(){const d=P.drill,ok=P.ok,n=P.list.length;_dfin();if(!d)return;
 const acc=n?ok/n:0;if(d!="rev"){const H=LS.get("drillH",{});(H[d]=H[d]||[]).push({t:Date.now(),ok,n});LS.set("drillH",H)}
 const m=mastery(),p=d!="rev"?m[d].p:null,pass=acc>=DPASS;
 $("#app").insertAdjacentHTML("afterbegin",`<div class="card dsum ${pass?"good":""}"><b>${d=="rev"?"ทวนเสร็จแล้ว":pass?"ผ่านรอบนี้":"ยังไม่ถึงเกณฑ์รอบ"}</b> <span class="k">ถูก ${ok}/${n} (${Math.round(acc*100)}%) · เกณฑ์ผ่านรอบ ${DPASS*100}%</span>
 ${p!=null?`<div class="dbar"><i style="width:${Math.round(p*100)}%"></i><em style="left:${DPASS*100}%"></em></div><p class="k" style="margin:4px 0 0">ความแม่น "${esc(BP.a.T[d][0])}" ตอนนี้ ${Math.round(p*100)}% ${p>=DPASS?"ผ่านหัวข้อนี้แล้ว ไปหัวข้อถัดไปได้":"ต้องถึง 80% ถึงนับว่าผ่านหัวข้อ"}</p>`:""}
 <div class="row" style="margin-top:10px">${d!="rev"&&!(p>=DPASS)?`<button class="btn p" onclick="startDrill('${d}')">ติวหัวข้อนี้อีกรอบ</button>`:""}<a class="btn ${d=="rev"||p>=DPASS?"p":""}" href="#drill">กลับหน้าติวเข้ม</a></div></div>`)};

// ---------- หน้า #drill ----------
R.drill=k=>{if(k&&DT[k]){const m=mastery()[k],H=(LS.get("drillH",{})[k]||[]).slice(-5),due=srsDue(k).length;
  $("#app").innerHTML=`<div class="card"><a class="btn" href="#drill">กลับ</a><h2 style="margin:12px 0 4px">${esc(BP.a.T[k][0])}</h2><p class="k" style="margin:0">ออกสอบ ${BP.a.T[k][1]} ข้อ · ความแม่นตอนนี้ ${Math.round(m.p*100)}% · ทำมาแล้ว ${m.n} ข้อ${due?` · รอทวน ${due} ข้อ`:""}</p>
  ${H.length?`<p class="k" style="margin:6px 0 0">รอบล่าสุด: ${H.map(h=>`${h.ok}/${h.n}`).join(" · ")}</p>`:""}<div class="row" style="margin-top:12px"><button class="btn p" onclick="startDrill('${k}')">อ่านจบแล้ว เริ่มทำ ${DN} ข้อ</button></div></div>${dLesson(k)}
  <div class="card"><button class="btn p" onclick="startDrill('${k}')">เริ่มทำ ${DN} ข้อ</button></div>`;return}
 const M=mastery(),Pr=predict(M),a=Pr.a,T=priorities(M,Pr).filter(x=>x.s=="a"),nx=T.find(x=>x.p<DPASS)||T[0],due=srsDue().length,done=T.filter(x=>x.p>=DPASS).length;
 const row=x=>{const pc=Math.round(x.p*100),ok=x.p>=DPASS;return `<a class="drow ${x==nx?"nx":""}" href="#drill/${x.k}"><div><b>${esc(x.name)}</b><span class="k">ออกสอบ ${x.n} ข้อ · คาดว่าได้ ${(x.n*x.p).toFixed(1)} · ทำมาแล้ว ${x.cnt} ข้อ</span><div class="dbar"><i style="width:${pc}%"></i><em style="left:${DPASS*100}%"></em></div></div><span class="dpc ${ok?"ok":""}">${ok?"ผ่าน":pc+"%"}</span></a>`};
 $("#app").innerHTML=`<div class="card dhero"><h2 style="margin:0 0 4px">ติวเข้มคิดวิเคราะห์</h2><p class="k" style="margin:0">คาดคะแนนตอนนี้ <b>${a.score.toFixed(0)}/100</b> (ต้องได้ ${BP.a.pass*2} ผ่าน) · โอกาสผ่าน <b>${Math.round(a.pr*100)}%</b> · ผ่านแล้ว ${done}/${T.length} หัวข้อ</p>
 <div class="dstep"><span>1 อ่านหลัก 1 หน้า</span><span>2 ทำ ${DN} ข้อ</span><span>3 ผิด = อ่านหลัก + ลองข้อแนวเดียวกัน</span><span>4 ทวนข้อผิดใน 1·3·7 วัน</span></div></div>
 ${due?`<div class="card drev"><div><b>ทวนข้อที่ถึงกำหนด ${due} ข้อ</b><span class="k">ทำก่อน ข้อที่เคยผิดจะได้ไม่ลืม</span></div><button class="btn p" onclick="startDrillRev()">ทวนเลย</button></div>`:""}
 <div class="card dnext"><span class="k">รอบแนะนำตอนนี้ (เพิ่มคะแนนได้มากสุด)</span><h3 style="margin:4px 0 2px">${esc(nx.name)}</h3><p class="k" style="margin:0 0 10px">ความแม่น ${Math.round(nx.p*100)}% · ถ้าถึง 80% จะได้เพิ่มราว ${Math.max(0,nx.n*(DPASS-nx.p)*2).toFixed(1)} คะแนน</p><div class="row"><a class="btn p" href="#drill/${nx.k}">อ่านหลักแล้วเริ่ม</a><button class="btn" onclick="startDrill('${nx.k}')">ข้ามไปทำโจทย์เลย</button></div></div>
 <div class="card"><h3 style="margin:0 0 6px">ทุกหัวข้อ (เรียงจากที่ควรติวก่อน)</h3><div class="dlist">${T.map(row).join("")}</div><p class="k" style="margin:10px 0 0">ผ่านหัวข้อ = ความแม่นที่โมเดลประเมินถึง 80% คิดจากข้อที่ทำ ข้อล่าสุดมีน้ำหนักมากกว่า</p></div>`};

// เมนูและไอคอน
if(!PAGES.some(p=>p[0]=="drill"))PAGES.splice(2,0,["drill","ติวเข้มคิดวิเคราะห์"]);
IC.drill='<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>';PCOL.drill="#f77474";
window.drillLi=li=>{try{const M=mastery(),T=priorities(M,predict(M)).filter(x=>x.s=="a"),nx=T.find(x=>x.p<DPASS),due=srsDue().length;return li("#drill","#f77474",IC.drill,"ติวเข้มคิดวิเคราะห์",due?`รอทวน ${due} ข้อ · ${nx?"ถัดไป: "+nx.name:""}`:nx?`ถัดไป: ${nx.name} (${Math.round(nx.p*100)}%)`:"ผ่านครบทุกหัวข้อ",!nx&&!due)}catch(e){return ""}};
