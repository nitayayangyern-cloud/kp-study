// ส่งออกสมุดโน้ตเป็น PDF / PNG และหน้าต่างถาม-ตอบในแอป
// แอปที่เพิ่มไว้หน้าโฮมของ iPad ใช้ window.print() และลิงก์ดาวน์โหลดไม่ได้ จึงสร้างไฟล์เองแล้วส่งผ่านเมนูแชร์ (บันทึกไปยังไฟล์ / ส่งแอปอื่น)

// ---------- หน้าต่างถาม-ตอบ (แทน prompt/confirm) ----------
function kpDlg(inner,onClick){const d=document.createElement("div");d.className="kpdlg";d.innerHTML=`<div class="kpdlg-b" role="dialog" aria-modal="true">${inner}</div>`;
 d.addEventListener("click",e=>{if(e.target===d){onClick(null,d);return}const b=e.target.closest("button[data-v]");if(b)onClick(b.dataset.v,d)});document.body.appendChild(d);return d}
window.kpAsk=({title,msg="",input=null,ok="ตกลง",danger=false,btns=null})=>new Promise(res=>{
 const list=btns||[["cancel","ยกเลิก",""],["ok",ok,danger?"danger":"p"]];
 const d=kpDlg(`<b class="kpdlg-t">${esc(title)}</b>${msg?`<p class="k">${esc(msg)}</p>`:""}${input!=null?`<input class="kpdlg-i" value="${esc(input)}">`:""}<div class="kpdlg-r">${list.map(([v,l,c])=>`<button class="btn ${c}" data-v="${v}">${esc(l)}</button>`).join("")}</div>`,
  (v,el)=>{if(v=="cancel")v=null;if(v&&input!=null)v=el.querySelector("input").value;el.remove();res(v)});
 const i=d.querySelector("input");if(i){i.addEventListener("keydown",e=>{if(e.key=="Enter"){const v=i.value;d.remove();res(v)}});setTimeout(()=>{i.focus();i.select()},50)}});
function kpBusy(t){const d=document.createElement("div");d.className="kpdlg";d.innerHTML=`<div class="kpdlg-b"><b class="kpdlg-t">${esc(t)}</b><p class="k">รอสักครู่…</p></div>`;document.body.appendChild(d);return d}

// ---------- บันทึก / แชร์ไฟล์ ----------
function kpDownload(f){const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
const kpSize=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB";
// ต้องกดปุ่มอีกครั้งหลังสร้างไฟล์เสร็จ เพราะเมนูแชร์ของ iPad เปิดได้เฉพาะตอนที่นิ้วเพิ่งแตะปุ่ม
window.kpSave=files=>{const canShare=!!(navigator.share&&navigator.canShare&&navigator.canShare({files}));
 const open=()=>{const u=URL.createObjectURL(files[0]);const w=window.open(u,"_blank");if(!w)location.assign(u)};
 kpDlg(`<b class="kpdlg-t">ไฟล์พร้อมแล้ว</b><p class="k">${files.map(f=>esc(f.name)+" · "+kpSize(f.size)).join("<br>")}</p>
 <p class="k">${canShare?`กด "แชร์ / บันทึก" แล้วเลือก "บันทึกไปยังไฟล์" (หรือส่งต่อ LINE / อีเมล / แอปอื่น)`:`กด "เปิดไฟล์" แล้วใช้ปุ่มแชร์ของหน้านั้นบันทึกไฟล์`}</p><p class="k kperr" hidden></p>
 <div class="kpdlg-r"><button class="btn" data-v="close">ปิด</button><button class="btn" data-v="open">เปิดไฟล์</button>${canShare?`<button class="btn p" data-v="share">แชร์ / บันทึก</button>`:`<button class="btn p" data-v="dl">ดาวน์โหลด</button>`}</div>`,
 (v,el)=>{const err=m=>{const e=el.querySelector(".kperr");e.hidden=false;e.textContent=m};
  if(v=="share"){navigator.share({files}).then(()=>el.remove()).catch(e=>{if(e&&e.name=="AbortError")return;err("แชร์ไม่สำเร็จ ("+(e&&e.name||e)+") ลองกด \"เปิดไฟล์\" แทน")})}
  else if(v=="open"){try{open()}catch(e){err("เปิดไฟล์ไม่ได้: "+e)}}
  else if(v=="dl"){files.forEach(kpDownload)}else el.remove()})};
// เลือกรายการ (ติ๊กได้หลายอัน) + ชนิดไฟล์
window.kpPick=({title,items,fmt=true})=>new Promise(res=>{
 const d=kpDlg(`<b class="kpdlg-t">${esc(title)}</b>
 <div class="kpk-all"><label><input type="checkbox" checked data-all> เลือกทั้งหมด (${items.length})</label></div>
 <div class="kpk-list">${items.map((it,i)=>`<label class="kpk"><input type="checkbox" checked value="${i}"><span><b>${esc(it.label)}</b>${it.sub?`<i class="k">${esc(it.sub)}</i>`:""}</span></label>`).join("")}</div>
 ${fmt?`<div class="kpk-fmt"><label><input type="radio" name="kpfmt" value="pdf" checked> PDF ไฟล์เดียว</label><label><input type="radio" name="kpfmt" value="png"> รูปภาพ PNG (หน้าละรูป)</label></div>`:""}
 <div class="kpdlg-r"><button class="btn" data-v="cancel">ยกเลิก</button><button class="btn p" data-v="ok">ส่งออก</button></div>`,
 (v,el)=>{if(v!="ok"){el.remove();res(null);return}const ids=[...el.querySelectorAll(".kpk input:checked")].map(x=>+x.value);if(!ids.length)return;
  const f=el.querySelector("input[name=kpfmt]:checked");el.remove();res({ids,fmt:f?f.value:"pdf"})});
 const all=d.querySelector("[data-all]");all.onchange=()=>d.querySelectorAll(".kpk input").forEach(x=>x.checked=all.checked);
 d.querySelectorAll(".kpk input").forEach(x=>x.onchange=()=>{all.checked=[...d.querySelectorAll(".kpk input")].every(y=>y.checked)})});

// ---------- วาดหน้าโน้ตลงกระดาษ A4 ----------
const A4W=1240,A4H=1754,A4M=80;
function inkCanvas(strokes,W){if(!strokes||!strokes.length)return null;let maxY=0;strokes.forEach(s=>{for(let i=1;i<s.p.length;i+=2)maxY=Math.max(maxY,s.p[i])});
 const c=document.createElement("canvas");c.width=W;c.height=Math.max(40,Math.ceil(maxY*W+30));const x=c.getContext("2d");
 strokes.forEach(s=>{x.save();if(s.t=="x"){x.globalCompositeOperation="destination-out";x.strokeStyle="#000"}else{x.strokeStyle=s.c;x.globalAlpha=s.t=="h"?.38:1}inkPath(x,s,W,W);x.restore()});return c}
const kpSeg=window.Intl&&Intl.Segmenter?new Intl.Segmenter("th",{granularity:"word"}):null;
function kpWrap(x,t,w){const seg=kpSeg?[...kpSeg.segment(t)].map(s=>s.segment):[...t],out=[];let ln="";
 for(let s of seg){if(x.measureText(ln+s).width<=w){ln+=s;continue}if(ln)out.push(ln);ln="";
  while(x.measureText(s).width>w){let k=s.length;while(k>1&&x.measureText(s.slice(0,k)).width>w)k--;out.push(s.slice(0,k));s=s.slice(k)}ln=s.replace(/^\s+/,"")}
 if(ln||!out.length)out.push(ln);return out}
async function nbPageCanvases(p,idx){try{await document.fonts.ready}catch(_){}
 const ff=getComputedStyle(document.body).fontFamily,out=[];let c,x,y;
 const page=()=>{c=document.createElement("canvas");c.width=A4W;c.height=A4H;x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,A4W,A4H);x.textBaseline="top";out.push(c);y=A4M};
 const font=(f,col)=>{x.font=f;x.fillStyle=col};page();
 font(`700 44px ${ff}`,"#22212e");for(const l of kpWrap(x,(idx!=null?(idx+1)+". ":"")+(p.title||"ไม่มีชื่อ"),A4W-2*A4M)){x.fillText(l,A4M,y);y+=60}
 font(`400 24px ${ff}`,"#8a8798");x.fillText(thd(p.t||Date.now()),A4M,y);y+=56;
 if(p.text){font(`400 30px ${ff}`,"#22212e");for(const para of p.text.split("\n"))for(const l of kpWrap(x,para,A4W-2*A4M)){if(y+46>A4H-A4M){page();font(`400 30px ${ff}`,"#22212e")}x.fillText(l,A4M,y);y+=46}y+=24}
 const im=inkCanvas(p.ink,A4W-2*A4M);
 if(im){let sy=0;if(A4H-A4M-y<240&&y>A4M+60)page();
  while(sy<im.height){const h=Math.min(A4H-A4M-y,im.height-sy);x.drawImage(im,0,sy,im.width,h,A4M,y,im.width,h);sy+=h;y+=h;if(sy<im.height)page()}im.width=0}
 return out}
const kpBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
// ---------- สร้าง PDF (ทุกหน้าเป็นรูป JPEG) ----------
function kpPdf(jpgs){const enc=new TextEncoder(),parts=[],offs=[];let off=0;const put=b=>{const u=typeof b=="string"?enc.encode(b):b;parts.push(u);off+=u.length};
 const n=jpgs.length,N=2+3*n;put(new Uint8Array([37,80,68,70,45,49,46,52,10,37,226,227,207,211,10]));
 const obj=(id,s)=>{offs[id]=off;put(`${id} 0 obj\n${s}\nendobj\n`)};
 obj(1,"<< /Type /Catalog /Pages 2 0 R >>");obj(2,`<< /Type /Pages /Count ${n} /Kids [${jpgs.map((_,i)=>`${3+3*i} 0 R`).join(" ")}] >>`);
 jpgs.forEach((j,i)=>{const pg=3+3*i,ct=pg+1,im=pg+2,cs=`q 595.28 0 0 841.89 0 0 cm /Im0 Do Q`;
  obj(pg,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R >>`);
  obj(ct,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  offs[im]=off;put(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.b.length} >>\nstream\n`);put(j.b);put("\nendstream\nendobj\n")});
 const xo=off;put(`xref\n0 ${N+1}\n0000000000 65535 f \n`+offs.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${N+1} /Root 1 0 R >>\nstartxref\n${xo}\n%%EOF\n`);
 return new Blob(parts,{type:"application/pdf"})}
async function kpPdfOf(pages){const jpgs=[];for(const [p,i] of pages)for(const c of await nbPageCanvases(p,i)){const b=await kpBlob(c,"image/jpeg",.9);jpgs.push({w:c.width,h:c.height,b:new Uint8Array(await b.arrayBuffer())});c.width=0}return kpPdf(jpgs)}
const kpName=t=>(t||"notes").replace(/[\\/:*?"<>|]/g,"_").slice(0,60);

// ทั้งเล่มเป็น PDF
async function kpPngs(pages,base){const files=[];let k=0;for(const [p,i] of pages)for(const c of await nbPageCanvases(p,i)){k++;files.push(new File([await kpBlob(c,"image/png")],base+"-"+String(k).padStart(2,"0")+".png",{type:"image/png"}));c.width=0}return files}
const kpErr=(t,e)=>kpAsk({title:t,msg:String(e&&e.message||e),btns:[["cancel","ตกลง","p"]]});
// ทั้งเล่ม: เลือกหน้าที่จะส่งออก + เลือก PDF / PNG
window.nbPdfBook=async id=>{await nbFlush();const b=(await nbData()).find(x=>x.id==id)||{title:id=="b:default"?"สมุดทั่วไป":"สมุด",pages:[]};
 if(!b.pages.length){kpAsk({title:"สมุดนี้ยังไม่มีหน้า",btns:[["cancel","ตกลง","p"]]});return}
 const r=await kpPick({title:"ส่งออกจาก \""+b.title+"\" เลือกหน้า",items:b.pages.map((p,i)=>({label:(i+1)+". "+(p.title||"ไม่มีชื่อ"),sub:thd(p.t)}))});if(!r)return;
 const pages=r.ids.map(i=>[b.pages[i],i]),nm=kpName(b.title);const w=kpBusy("กำลังสร้างไฟล์ ("+pages.length+" หน้า)");
 try{const files=r.fmt=="png"?await kpPngs(pages,nm):[new File([await kpPdfOf(pages)],nm+".pdf",{type:"application/pdf"})];w.remove();kpSave(files)}catch(e){w.remove();kpErr("สร้างไฟล์ไม่สำเร็จ",e)}};
// ชั้นสมุด: เลือกหลายเล่ม -> PDF เล่มละไฟล์
window.nbExportBooks=async()=>{await nbFlush();const bs=(await nbData()).filter(b=>b.pages.length);if(!bs.length){kpAsk({title:"ยังไม่มีสมุดที่มีหน้า",btns:[["cancel","ตกลง","p"]]});return}
 const r=await kpPick({title:"เลือกสมุดที่จะส่งออก",items:bs.map(b=>({label:b.title,sub:b.pages.length+" หน้า"}))});if(!r)return;
 const w=kpBusy("กำลังสร้างไฟล์ ("+r.ids.length+" เล่ม)");try{let files=[];for(const i of r.ids){const b=bs[i],pg=b.pages.map((p,j)=>[p,j]);
  files=files.concat(r.fmt=="png"?await kpPngs(pg,kpName(b.title)):[new File([await kpPdfOf(pg)],kpName(b.title)+".pdf",{type:"application/pdf"})])}
  w.remove();kpSave(files)}catch(e){w.remove();kpErr("สร้างไฟล์ไม่สำเร็จ",e)}};
// หน้าเดียวเป็น PNG หรือ PDF
window.nbExpPage=async()=>{const n=NB.cur;if(!n)return;await nbFlush();
 const v=await kpAsk({title:"ส่งออกหน้านี้",msg:"เลือกชนิดไฟล์",btns:[["cancel","ยกเลิก",""],["png","รูปภาพ PNG","p"],["pdf","PDF","p"]]});if(!v)return;
 const w=kpBusy("กำลังสร้างไฟล์");try{const nm=kpName(n.title||"หน้าโน้ต");let files;
  if(v=="pdf")files=[new File([await kpPdfOf([[n,null]])],nm+".pdf",{type:"application/pdf"})];
  else{const cs=await nbPageCanvases(n,null);files=[];for(let i=0;i<cs.length;i++){files.push(new File([await kpBlob(cs[i],"image/png")],nm+(cs.length>1?"-"+(i+1):"")+".png",{type:"image/png"}));cs[i].width=0}}
  w.remove();kpSave(files)}catch(e){w.remove();kpAsk({title:"สร้างไฟล์ไม่สำเร็จ",msg:String(e&&e.message||e),btns:[["cancel","ตกลง","p"]]})}};
// สำรองข้อมูลทั้งเล่ม (.kpnote.json สำหรับย้ายเครื่อง)
window.nbExport=async id=>{await nbFlush();const b=(await nbData()).find(x=>x.id==id);if(!b)return;const data={kpnote:1,book:{title:b.title,color:b.color},pages:b.pages.map(({id,book,...p})=>p),at:Date.now()};
 kpSave([new File([JSON.stringify(data)],kpName(b.title)+".kpnote.json",{type:"application/json"})])};
// ---------- พิมพ์ / บันทึกเป็น PDF ทั้งแอป ----------
// ในแอปหน้าโฮม (iPhone/iPad) window.print() ไม่ทำงาน -> วาดเนื้อหาเป็นภาพ A4 แล้วทำ PDF ส่งผ่านเมนูแชร์
window.kpIsApp=()=>!!(navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches);
async function kpDomPages(el,W=820){
 let css="";for(const ss of document.styleSheets){try{for(const r of ss.cssRules)css+=r.cssText+"\n"}catch(e){}}
 const bs=getComputedStyle(document.body),box=document.createElement("div"),clone=el.cloneNode(true);
 clone.querySelectorAll(".noprint,.kpdlg,.kpclampmsg,script").forEach(x=>x.remove());
 box.className="kpprint "+document.body.className;box.style.cssText=`position:absolute;left:-20000px;top:0;width:${W}px;padding:24px;box-sizing:border-box;background:#fff;color:${bs.color};font-family:${bs.fontFamily};font-size:${bs.fontSize};line-height:${bs.lineHeight};font-weight:${bs.fontWeight}`;
 const st=document.createElement("style");st.textContent=css+"\n.kpprint *{animation:none!important;transition:none!important}.kpprint .noprint{display:none!important}";
 box.appendChild(st);box.appendChild(clone);document.body.appendChild(box);
 // รูปในเนื้อหาต้องฝังเป็น data URL ถึงจะติดไปกับภาพ
 for(const im of box.querySelectorAll("img")){if(/^data:/.test(im.src))continue;try{const c=document.createElement("canvas");await im.decode();c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext("2d").drawImage(im,0,0);im.src=c.toDataURL()}catch(e){im.remove()}}
 const H=Math.ceil(box.scrollHeight);box.style.left="0";const xml=new XMLSerializer().serializeToString(box);box.remove();
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}">${xml}</foreignObject></svg>`;
 const img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);await img.decode();await new Promise(r=>setTimeout(r,120));
 const PW=1240,PH=1754,k=PW/W,M=Math.round(70/k),ch=PH/k-2*M,out=[];
 for(let y=0;y<H;y+=ch){const c=document.createElement("canvas");c.width=PW;c.height=PH;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,PW,PH);
  const h=Math.min(ch,H-y);x.drawImage(img,0,y,W,h,0,M*k,PW,h*k);out.push(c)}
 return out}
window.kpPrint=async(el,name="เอกสาร")=>{el=el||$("#app");if(!kpIsApp()){window.print();return}
 const w=kpBusy("กำลังสร้าง PDF");try{const cs=await kpDomPages(el),jpgs=[];
  for(const c of cs){const b=await kpBlob(c,"image/jpeg",.9);jpgs.push({w:c.width,h:c.height,b:new Uint8Array(await b.arrayBuffer())});c.width=0}
  w.remove();kpSave([new File([kpPdf(jpgs)],kpName(name)+".pdf",{type:"application/pdf"})])}
 catch(e){w.remove();// วาดเป็นภาพไม่ได้ -> ส่งเป็นไฟล์หน้าเว็บแทน (เปิดแล้วสั่งพิมพ์/บันทึก PDF จากเมนูแชร์ได้)
  let css="";for(const ss of document.styleSheets){try{for(const r of ss.cssRules)css+=r.cssText+"\n"}catch(_){}}
  const c=el.cloneNode(true);c.querySelectorAll(".noprint,script").forEach(x=>x.remove());
  kpSave([new File([`<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)}</title><style>${css}</style></head><body class="${document.body.className}">${c.outerHTML}</body></html>`],kpName(name)+".html",{type:"text/html"})])}};
