// ผังและชีทสรุปแบบ "กระดาษโน้ต": แผ่นขาวลายจุด ลายมือ ไฮไลต์ปากกาสี เนื้อหาไหลลงมาเรื่อยๆ ไม่แบ่งการ์ด
const PHL=["#ffe27a","#ffc2d1","#bdeeb5","#bfe0ff","#ffd3a3","#dccfff"];
const PDOOD=[
 '<svg viewBox="0 0 40 40"><path d="M20 4l4.6 9.6 10.4 1.4-7.6 7.2 1.9 10.3L20 27.6l-9.3 4.9 1.9-10.3L5 15l10.4-1.4z" fill="#ffd25a" stroke="#e9a92a" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 40 40"><path d="M20 34S5 25 5 14.5A7.5 7.5 0 0 1 20 11a7.5 7.5 0 0 1 15 3.5C35 25 20 34 20 34z" fill="#ff8fab" stroke="#e8637f" stroke-width="1.5"/><path d="M11 13a4 4 0 0 1 4-3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/></svg>',
 '<svg viewBox="0 0 40 40"><path d="M20 3v10M20 27v10M3 20h10M27 20h10" stroke="#8a76f2" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3.5" fill="#8a76f2"/></svg>',
 '<svg viewBox="0 0 40 40"><rect x="15" y="3" width="10" height="28" rx="2" transform="rotate(35 20 20)" fill="#7cc0ff" stroke="#3786F0" stroke-width="1.5"/><path d="M27.5 31.5l-6.6 4.6 1-8" fill="#ffe0b8" stroke="#3786F0" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 40 40"><g fill="#ffb3c4"><circle cx="20" cy="11" r="7"/><circle cx="29" cy="18" r="7"/><circle cx="25" cy="28" r="7"/><circle cx="15" cy="28" r="7"/><circle cx="11" cy="18" r="7"/></g><circle cx="20" cy="20" r="5" fill="#ffd25a"/></svg>',
 '<svg viewBox="0 0 40 40"><path d="M8 26c6-14 18-18 26-16-4 2-6 6-6 6 4 0 6 2 6 2-10 2-16 8-26 8z" fill="#9ee09a" stroke="#4fae5a" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 26c8-4 14-8 20-12" stroke="#4fae5a" stroke-width="1.5" fill="none"/></svg>'];
const pdood=i=>`<span class="pdd" style="--r:${(i%2?1:-1)*(6+i%3*4)}deg">${PDOOD[i%PDOOD.length]}</span>`;
const pmk=(s,hl)=>esc(s).replace(/==(.+?)==/g,`<mark style="--hl:${hl}">$1</mark>`);

// แถวเครื่องมือเหนือกระดาษ: ปุ่มลิงก์ + ปรับขนาดตัวอักษร (จำไว้ใน LS "fz")
const pfz=()=>LS.get("fz",16);
const ptools=btns=>`<div class="ptools"><div class="row">${btns}</div><div class="modes pfzm">${[["ก",14],["ก",16],["ก",18],["ก",20]].map(([n,v],i)=>`<button class="${pfz()==v?"on":""}" style="font-size:${12+i*2}px" onclick="LS.set('fz',${v});route()" aria-label="ขนาดตัวอักษร ${v}">${n}</button>`).join("")}</div></div>`;
const PDFOF={calc:"sum-ana",logic:"sum-ana",thai:"sum-ana",eng:"sum-eng",law:"sum-law"};
const pdfBtn=k=>{const s=SUMS.find(x=>x.k==PDFOF[k]);return s?`<a class="btn" href="#read/${s.k}">${esc(s.s)}</a>`:""};

lawPage=function(L){const S=LSHEET[L.k],c=L.c;
 const N=(typeof LNUM!="undefined"&&LNUM[L.k])||[];
 const note=N.length?`<div class="pnote"><b class="pdf">Don't forget!</b><span class="k">ตัวเลขที่ออกสอบ แตะเพื่อไปที่หัวข้อ</span><ul>${N.map(([n,t,m,h])=>{const i=S.S.findIndex(s=>s[0]==h);return `<li onclick="lgo(${i})"><b>${esc(n)}</b> ${esc(t)}${m?` <small>(${esc(m)})</small>`:""}</li>`}).join("")}</ul></div>`:"";
 const body=S.S.map(([h,it],i)=>{const hl=PHL[i%PHL.length],vh=lvis(L.k,h,c);
  return `<h3 class="ph" id="lc${i}" style="--hl:${hl}"><span>${esc(h)}</span>${i%3==1?pdood(i):""}</h3>${vh?`<div class="pvis">${vh}</div>`:""}<ul class="pli">${it.map(x=>{const p=lparse(x);return `<li class="${p.star?"st":""}">${pmk(p.s,hl)}${p.refs.map(r=>r==L.k?"":` <a class="pref" href="#map/${r}">→ ${esc(LKN[r]||r)}</a>`).join("")}</li>`}).join("")}</ul>`}).join("");
 const org=L.k=="admin"?`<h3 class="ph" id="lcorg" style="--hl:${PHL[S.S.length%PHL.length]}"><span>ผังคน: การเมือง · ประจำ · ท้องถิ่น</span>${pdood(S.S.length)}</h3><div class="pvis">${orgChartHTML().replace(/^<div class="card org">[\s\S]*?ผังบริหารราชการ<\/a><\/div>/,'<div class="org oemb">')}</div>`:"";
 return `${ptools(`<a class="btn p" href="#read/${L.k}">อ่านตัวบทฉบับเต็ม</a><a class="btn" href="#practice/law">ฝึกโจทย์</a>${pdfBtn("law")}`)}
 <article class="paper" style="--c:${c};--fz:${pfz()}px"><span class="ptape"></span><header class="phd"><span class="pic" style="color:${c}">${svgI(ICONS[L.k]||ICONS.all,26)}</span><h2>${esc(S.n)}</h2>${pdood(0)}</header><p class="pab">${esc(S.about)}</p>${note}${body}${org}<p class="pend">— จบ ${esc(L.a)} — สู้ๆ นะ ♡</p></article>`};
window.lgo=i=>{const e=document.getElementById("lc"+i);if(!e)return;scrollTo({top:e.getBoundingClientRect().top+scrollY-16,behavior:"smooth"})};

// ผังวิชาอื่น: กระดาษแผ่นเดียว หัวข้อไฮไลต์ แถว "คำ — ความหมาย"
function paperMap(G,c,title,pre){return `<article class="paper" style="--c:${c};--fz:${pfz()}px"><span class="ptape"></span>${title?`<header class="phd"><h2>${esc(title)}</h2>${pdood(0)}</header>`:""}${pre||""}${G.map(([t,rows],i)=>{const hl=PHL[i%PHL.length];return `<h3 class="ph" style="--hl:${hl}"><span>${esc(t)}</span>${i%3==1?pdood(i):""}</h3><ul class="pli pkv">${rows.map(([k,v,kc])=>`<li><b style="${kc?`color:${kc}`:""}">${esc(k)}</b> ${v?`<span>— ${esc(v)}</span>`:""}</li>`).join("")}</ul>`}).join("")}</article>`}

// ผังวิชาอื่น = ชีทสรุปเดิมรวมกับผัง: สรุปสั้นก่อน แล้วตามด้วยคำสำคัญ บนกระดาษแผ่นเดียว
function subjPaper(L){const S=(typeof SHEETS!="undefined"?SHEETS:[]).find(x=>x.s==L.k);
 const pre=S?S.b.map(([h,b],i)=>{const hl=PHL[(i+3)%PHL.length];return `<h3 class="ph" style="--hl:${hl}"><span>${esc(h)}</span>${i%4==2?pdood(i):""}</h3><p class="ppa">${pmk(b,hl)}</p>`}).join("")+`<p class="pdiv">✂ - - - คำสำคัญ - - - ✂</p>`:"";
 return ptools(`<a class="btn p" href="#practice/${L.k}">ฝึกโจทย์</a>${pdfBtn(L.k)}${L.k=="calc"?`<a class="btn" href="#plan/table">โจทย์ตาราง 8 แบบ</a>`:""}`)+paperMap(L.G,L.c,S?S.h:L.a,pre)}
// หน้าชีทสรุปเดิมยุบเข้าผังแล้ว: ลิงก์เก่าพาไปผัง
R.sheet=()=>{location.replace("#map/calc")};

// หน้าพิมพ์สำหรับทำ PDF: #print/law · #print/ana · #print/eng (กระดาษขาว ไม่มีเมนู)
R.print=k=>{const sub=ks=>ks.map(x=>SMAPS.find(s=>s.k==x)).filter(Boolean).map(subjPaper).join("");
 const html=k=="eng"?sub(["eng"]):k=="ana"?sub(["calc","logic","thai"]):LAWS.filter(L=>LSHEET[L.k]).map(L=>lawPage(L)).join("");
 $("#app").innerHTML=`<div class="pbook">${html}</div>`;
 $$("#app .pnote li").forEach(e=>e.removeAttribute("onclick"));
 const o=$("#lcorg");if(o){const v=o.nextElementSibling;if(v)v.outerHTML="";o.outerHTML=""}};
