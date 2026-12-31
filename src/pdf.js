/* a whole book as a PDF, made on the phone: real text, with only the characters of that book inside */
const PF={},P_={b:43,dir:"v",pen:"",paper:get("paper",0),pt:get("pt",1)};
const PAPER=[[595.28,841.89,46],[419.53,595.28,32]],PTS=[[14,18,23],[12,15,19]];
const pump=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
/* the outlines of one hand, and how far each character reaches across and down */
function outl(k,on){return PF[k]=PF[k]||bytes("pdf/"+k+"-"+PENS[k].ver+".bin",PENS[k].pdf,on).then(async b=>{const r=await pump(b,new DecompressionStream("gzip")),v=new DataView(r.buffer),n=v.getUint32(0,true),o=JSON.parse(new TextDecoder().decode(r.subarray(4,4+n)));let p=4+n;o.at=o.l.map(l=>{const a=p;p+=l;return a});o.raw=r;o.ix=new Map([...o.c].map((c,i)=>[c,i]));return o}).catch(e=>{delete PF[k];throw e})}
/* only the characters used, as a small TrueType font. used: place in o.l of each glyph, in the order of its new number */
function cut(o,used){const N=used.length,len=used.reduce((a,g)=>a+o.l[g],0),glyf=new Uint8Array(len),loca=new DataView(new ArrayBuffer(4*N+4)),hm=new DataView(new ArrayBuffer(4*N));let p=0,pts=0,cts=0;
 used.forEach((g,i)=>{const b=o.raw.subarray(o.at[g],o.at[g]+o.l[g]);glyf.set(b,p);loca.setUint32(4*i,p);p+=b.length;hm.setUint16(4*i,1000);if(b.length){const v=new DataView(b.buffer,b.byteOffset,b.length),c=v.getInt16(0);hm.setInt16(4*i+2,v.getInt16(2));cts=Math.max(cts,c);pts=Math.max(pts,v.getUint16(8+2*c)+1)}});loca.setUint32(4*N,p);
 const T=(n,f)=>{const v=new DataView(new ArrayBuffer(n));f(v);return new Uint8Array(v.buffer)};
 const head=T(54,v=>{v.setUint32(0,65536);v.setUint32(4,65536);v.setUint32(12,0x5F0F3CF5);v.setUint16(16,11);v.setUint16(18,1000);v.setInt16(36,-200);v.setInt16(38,-200);v.setInt16(40,1200);v.setInt16(42,1100);v.setUint16(46,8);v.setInt16(48,2);v.setInt16(50,1)}),
 hhea=T(36,v=>{v.setUint32(0,65536);v.setInt16(4,880);v.setInt16(6,-120);v.setUint16(10,1000);v.setInt16(12,-200);v.setInt16(14,-200);v.setInt16(16,1200);v.setInt16(18,1);v.setUint16(34,N)}),
 maxp=T(32,v=>{v.setUint32(0,65536);v.setUint16(4,N);v.setUint16(6,pts);v.setUint16(8,cts);v.setUint16(14,2);v.setUint16(16,1)});
 const t=[["glyf",glyf],["head",head],["hhea",hhea],["hmtx",new Uint8Array(hm.buffer)],["loca",new Uint8Array(loca.buffer)],["maxp",maxp]],pad=n=>n+3&~3,out=new Uint8Array(12+96+t.reduce((a,x)=>a+pad(x[1].length),0)),d=new DataView(out.buffer);
 const sum=(a,n)=>{let s=0;for(let i=0;i<n;i+=4)s=s+d.getUint32(a+i)>>>0;return s};
 d.setUint32(0,65536);d.setUint16(4,6);d.setUint16(6,64);d.setUint16(8,2);d.setUint16(10,32);let q=108,hp=0;t.forEach(([n,b],i)=>{out.set(b,q);const e=12+16*i;for(let j=0;j<4;j++)out[e+j]=n.charCodeAt(j);d.setUint32(e+4,sum(q,pad(b.length)));d.setUint32(e+8,q);d.setUint32(e+12,b.length);if(n==="head")hp=q;q+=pad(b.length)});
 d.setUint32(hp+8,0xB1B0AFBA-sum(0,out.length)>>>0);return out}
/* one piece of a line: [character or #number, length in ems, scale, added by the translators] */
function toks(o,t,vert,k=1,num){const r=[],m=vert?o.v:o.h;if(num)r.push(["#"+num,vert?.72:(num.length*.556-(num.match(/-/)?.223:0))*.44+.3,1,0]);let s=0;for(const c of t){if(c==="["){s=1;continue}if(c==="]"){s=0;continue}const i=o.ix.get(c);r.push([c,i===undefined?.5*k:m[i][3]*k/1000,k,s])}return r}
/* lines of at most max ems. A closing mark never starts a line; an opening mark or a verse number never ends one */
const SHUT="，。、；：！？」』”’）〕‧·",OPN="「『“‘（〔",binds=x=>x[0][0]==="#"||OPN.includes(x[0]);
function lines(a,max){const o=[];let i=0;while(i<a.length){let j=i,n=0;while(j<a.length&&n+a[j][1]<=max+1e-6)n+=a[j++][1];
  if(j<a.length){if(SHUT.includes(a[j][0])&&n+a[j][1]<=max+.45){while(j<a.length&&SHUT.includes(a[j][0])&&n+a[j][1]<=max+.6)n+=a[j++][1]}
   let e=j;while(e>i+1&&e<a.length&&(SHUT.includes(a[e][0])||binds(a[e-1])))e--;if(e>i+1)j=e}
  if(j===i)j++;const l=a.slice(i,j);o.push({l,w:l.reduce((s,x)=>s+x[1],0),end:j>=a.length});i=j}return o}
const f2=n=>String(Math.round(n*100)/100),hex=(n,k=4)=>n.toString(16).padStart(k,"0"),u16=s=>[...s].map(c=>{const p=c.codePointAt(0);return p>65535?hex(55232+(p>>10))+hex(56320+(p&1023)):hex(p)}).join("");
const chapN=(b,c)=>"第"+num(c)+(b===19?"篇":"章");
async function makePdf({b,dir,pen,paper,pt},on){
 const o=await outl(pen,on&&(p=>on(0,p))),vert=dir==="v",[W,H,M]=PAPER[paper],F=PTS[paper][pt],bk=B[b-1],nm=NAMES.zh[b-1],gm=vert?o.v:o.h;
 const used=[0],un=[""],to=new Map(),gid=(g,c)=>{const k=g+c;let n=to.get(k);if(n===undefined){n=used.length;used.push(g);un.push(c);to.set(k,n)}return n};
 const G=F*.62,fx=M-14,fy=M,fw=W-2*fx,fh=H-2*M-4,ix=fx+G+4,iy=fy+G*.9+4,iw=fw-2*(ix-fx),ih=fh-2*(iy-fy);/* the frame, and the room for text inside it */
 const pages=[],marks=[];let pg=null;const RED=".604 .165 .118",INK=".09 .067 .055";
 const page=c=>{pg={t:[],s:[],a:c,z:c};pages.push(pg)};
 /* a line of tokens from x,y (from the top of the page), f in points, g: extra room after each */
 const put=(l,x,y,f,g,col)=>{const B_=pg.t;let n=0,ds=-1;const dot=e=>{if(ds<0)return;const a=ds*1,z=e;ds=-1;pg.s.push(vert?`${f2(x+f*.6)} ${f2(H-y-a)} m ${f2(x+f*.6)} ${f2(H-y-z)} l S`:`${f2(x+a)} ${f2(H-y-f*1.04)} m ${f2(x+z)} ${f2(H-y-f*1.04)} l S`)};
  B_.push(col+" rg");for(const[c,w,k,s]of l){if(s&&ds<0)ds=n;if(!s)dot(n-g);
   if(c[0]==="#"){const d=c.slice(1),z=f*.44,tw=(d.length*.556-(d.includes("-")?.223:0))*z,q=vert?Math.min(1,f*.95/tw):1;B_.push(`${RED} rg /N ${f2(z*q)} Tf 1 0 0 1 ${f2(vert?x-tw*q/2:x+n+f*.15)} ${f2(H-(vert?y+n+f*.52:y+f*.5))} Tm (${d}) Tj ${col} rg`)}
   else{const i=o.ix.get(c);if(i!==undefined){const m=gm[i],h=f*k/1000,X=vert?x-500*h+m[1]*h:x+n+m[1]*h,Y=vert?H-y-n+m[2]*h:H-y-f*.88+m[2]*h;B_.push(`/C ${f2(f*k)} Tf 1 0 0 1 ${f2(X+(vert?500*h:0))} ${f2(Y+(vert?880*h:0))} Tm <${hex(gid(m[0],c))}> Tj`)}}
   n+=w*f+g}dot(n-g)};
 const max=(vert?ih:iw)/F,LH=F*(vert?1.62:1.66),room=vert?iw:ih,per=Math.max(1,Math.floor((room-F*1.1)/LH)+1),gap=per>1?(room-F*1.1)/(per-1):LH;let at=0;/* at: lines used on this page */
 const place=(L,f,col,mid,just)=>{const c=at*gap+(vert?F*.55:0),x=vert?ix+iw-c:ix,y=vert?iy:iy+c,tot=vert?ih:iw,g=just&&L.l.length>1?Math.min(f*.5,(tot-L.w*f)/(L.l.length-1)):0,s=mid?(tot-L.w*f)/2:0;put(L.l,vert?x:x+s,vert?y+s:y+(F-f)/2*.8,f,g,col)};
 const head=(t,f,mid)=>{const a=toks(o,t,vert);let w=a.reduce((s,x)=>s+x[1],0);f=Math.min(f,(vert?ih:iw)/w);place({l:a,w},f,RED,mid)};
 for(let c=1;c<=bk.length;c++){
  const a=bk[c-1].flatMap(([v,e,t])=>t?toks(o,t,vert,/^（有古卷/.test(t)?.76:1,e>v?v+"-"+e:""+v):[]),ls=lines(a,max);
  if(!pg||at+(c>1?1:0)+3>per){page(c);at=0}else if(!vert)at+=.7;
  if(c===1){head(nm,F*1.7,!vert);at+=vert?1.35:2}
  marks.push([c,pages.length-1]);if(bk.length>1){head(chapN(b,c),F*1.22,!vert);at+=vert?1.08:1.4}
  for(const L of ls){if(at>per-1+.001){page(c);at=0}place(L,F,INK,false,!L.end||L.w>max);at++;pg.z=c}
  if(on&&(c%2===0||c===bk.length)){on(c,bk.length);await new Promise(r=>setTimeout(r))}
 }
 /* frame, running head, page number; the source on the last page */
 const vis=t=>[...t].every(c=>c===" "||o.ix.has(c)),by=L.picBy(PENS[pen].zh);
 pages.forEach((p,i)=>{pg=p;const f=11,y0=vert,row=(t,x,y,f,col)=>{/* always across */const m=o.h;let n=0;const l=[...t].map(c=>[c,o.ix.get(c)]),w=l.reduce((s,[c,i])=>s+(i===undefined?.4:m[i][3]/1000),0)*f;x-=w/2;p.t.push(col+" rg");for(const[c,i]of l){if(i===undefined){n+=.4*f;continue}const h=f/1000,g=m[i];p.t.push(`/C ${f2(f)} Tf 1 0 0 1 ${f2(x+n+g[1]*h+(y0?500*h:0))} ${f2(H-y-f*.88+g[2]*h+(y0?880*h:0))} Tm <${hex(gid(g[0],c))}> Tj`);n+=g[3]*h}};
  row(nm+(bk.length>1?" "+chapN(b,p.a)+(p.z>p.a?"至"+chapN(b,p.z).slice(1):""):""),W/2,fy-f*1.55,f,RED);
  const s=String(i+1);p.t.push(`${INK} rg /N 10 Tf 1 0 0 1 ${f2(W/2-s.length*2.78)} ${f2(H-(fy+fh+15))} Tm (${s}) Tj`);
  if(i===pages.length-1){const u=URL_.replace(/^https:\/\/|\/$/g,"");if(vis(by.replace(/[ ·]/g,"")))row(by,fx+fw*.2,fy+fh+5.5,9.5,INK);p.t.push(`/N 6.5 Tf 1 0 0 1 ${f2(fx+fw-u.length*3.55)} ${f2(H-(fy+fh+14))} Tm (${u}) Tj`)}});
 /* the file */
 const enc=new TextEncoder,parts=[],off=[0];let pos=0;const w=x=>{const b=typeof x==="string"?enc.encode(x):x;parts.push(b);pos+=b.length},obj=(n,s)=>{off[n]=pos;w(n+" 0 obj\n"+s+"\nendobj\n")},
 stream=async(n,b,d="")=>{b=typeof b==="string"?enc.encode(b):b;const z=await pump(b,new CompressionStream("deflate"));off[n]=pos;w(`${n} 0 obj\n<<${d}/Filter/FlateDecode/Length ${z.length}>>stream\n`);w(z);w("\nendstream\nendobj\n")},str=s=>"<feff"+u16(s)+">";
 const P0=12+marks.length,id=i=>P0+2*i,frame=`${RED} RG 2.2 w ${f2(fx)} ${f2(H-fy-fh)} ${f2(fw)} ${f2(fh)} re S .6 w ${f2(fx+4)} ${f2(H-fy-fh+4)} ${f2(fw-8)} ${f2(fh-8)} re S\n`;
 w("%PDF-1.5\n");w(new Uint8Array([37,226,227,207,211,10]));
 obj(1,`<</Type/Catalog/Pages 2 0 R/Outlines 9 0 R/PageMode/UseNone/Lang(${/Isaac/.test(URL_)?"zh-Hans":"zh-Hant"})/ViewerPreferences<</DisplayDocTitle true${vert?"/Direction/R2L":""}>>>>`);
 obj(2,`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>id(i)+" 0 R").join(" ")}]/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</C 3 0 R/N 8 0 R>>>>>>`);
 const fn="AAAAAA+"+pen[0].toUpperCase()+pen.slice(1)+"Hand";
 obj(3,`<</Type/Font/Subtype/Type0/BaseFont/${fn}/Encoding/Identity-${vert?"V":"H"}/DescendantFonts[4 0 R]/ToUnicode 7 0 R>>`);
 obj(4,`<</Type/Font/Subtype/CIDFontType2/BaseFont/${fn}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor 5 0 R/CIDToGIDMap/Identity/DW 1000/DW2[880 -1000]>>`);
 obj(5,`<</Type/FontDescriptor/FontName/${fn}/Flags 4/FontBBox[-200 -200 1200 1100]/ItalicAngle 0/Ascent 880/Descent -120/CapHeight 700/StemV 80/FontFile2 6 0 R>>`);
 const ttf=cut(o,used);await stream(6,ttf,"/Length1 "+ttf.length);
 let cm="/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CIDSystemInfo<</Registry(Adobe)/Ordering(UCS)/Supplement 0>>def /CMapName/Adobe-Identity-UCS def /CMapType 2 def 1 begincodespacerange<0000><ffff>endcodespacerange\n";
 for(let i=1;i<un.length;i+=100){const a=un.slice(i,i+100);cm+=a.length+" beginbfchar\n"+a.map((c,j)=>`<${hex(i+j)}><${u16(c)}>`).join("\n")+"\nendbfchar\n"}await stream(7,cm+"endcmap CMapName currentdict/CMap defineresource pop end end");
 obj(8,"<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>");
 obj(9,`<</Type/Outlines/First 12 0 R/Last ${11+marks.length} 0 R/Count ${marks.length}>>`);
 const now=new Date,p2=n=>String(n).padStart(2,"0");obj(10,`<</Title ${str(nm+" · "+L.cv)}/Creator ${str(L.app)}/CreationDate(D:${now.getFullYear()}${p2(now.getMonth()+1)}${p2(now.getDate())}${p2(now.getHours())}${p2(now.getMinutes())}${p2(now.getSeconds())})>>`);obj(11,"null");
 marks.forEach(([c,p],i)=>obj(12+i,`<</Title ${str(bk.length>1?chapN(b,c):nm)}/Parent 9 0 R${i?`/Prev ${11+i} 0 R`:""}${i<marks.length-1?`/Next ${13+i} 0 R`:""}/Dest[${id(p)} 0 R/Fit]>>`));
 for(const[i,p]of pages.entries()){obj(id(i),`<</Type/Page/Parent 2 0 R/Contents ${id(i)+1} 0 R>>`);await stream(id(i)+1,frame+"q .54 .455 .345 RG 1 J 1.1 w [0 2.6] 0 d\n"+p.s.join("\n")+"\nQ BT\n"+p.t.join("\n")+"\nET")}
 const x=pos,n=off.length;w(`xref\n0 ${n}\n0000000000 65535 f \n`+off.slice(1).map(a=>String(a).padStart(10,"0")+" 00000 n \n").join("")+`trailer<</Size ${n}/Root 1 0 R/Info 10 0 R>>\nstartxref\n${x}\n%%EOF\n`);
 return{blob:new Blob(parts,{type:"application/pdf"}),pages:pages.length}}

/* its window */
let pdfJob=0,pdfU="",pdfF=null;
function pdfUi(){$("pdfT").textContent=L.pdfT(NAMES.zh[P_.b-1]);for(const[k,v]of[["pdir",P_.dir],["ppen",P_.pen],["paper",P_.paper],["pt",P_.pt]])document.querySelectorAll(`[data-${k}]`).forEach(x=>x.setAttribute("aria-pressed",x.dataset[k]===String(v)));
 pdfJob++;pdfF=null;$("pdfOut").hidden=true;$("pdfGo").hidden=false;$("pdfGo").disabled=false;$("pdfGo").textContent=L.pdfGo}
$("pdfBtn").onclick=()=>{P_.b=S.at[0];P_.dir=S.dir;P_.pen=shown||S.pen;$("pdfPens").innerHTML=Object.entries(PENS).map(([k,p])=>`<button type="button" class="b1" data-ppen="${k}">${p.zh}</button>`).join("");$("pdfPen").hidden=Object.keys(PENS).length<2;
 $("pdfBooks").innerHTML=[[L.ot,0,39],[L.nt,39,66]].map(([t,a,z])=>`<b>${t}</b><div class="g g3">`+NAMES.zh.slice(a,z).map((n,i)=>`<button type="button" class="b1" data-pb="${a+i+1}">${n}</button>`).join("")+"</div>").join("");$("pdfMore").open=false;pdfUi();show("pdfDlg",$("optBtn"))};
$("pdfDlg").addEventListener("click",e=>{const t=e.target.closest("[data-pdir],[data-ppen],[data-paper],[data-pt],[data-pb]");if(!t)return;const d=t.dataset;if(d.pdir)P_.dir=d.pdir;if(d.ppen)P_.pen=d.ppen;if(d.paper){P_.paper=+d.paper;put("paper",P_.paper)}if(d.pt){P_.pt=+d.pt;put("pt",P_.pt)}if(d.pb){P_.b=+d.pb;$("pdfMore").open=false}pdfUi();if(d.pb)document.querySelector("#pdfDlg .card").scrollTop=0});
$("pdfGo").onclick=async()=>{const g=$("pdfGo");if(typeof DecompressionStream==="undefined"||typeof CompressionStream==="undefined")return tell(L.pdfOld);const me=++pdfJob,q={...P_};g.disabled=true;g.textContent=L.pdfW;
 try{const r=await makePdf(q,(c,n)=>{if(me!==pdfJob)throw Error("stop");g.textContent=c?L.pdfC(c,n):L.loadF(penName(q.pen))+" "+(n*100|0)+"%"});if(me!==pdfJob)return;
  pdfF=new File([r.blob],`${NAMES.zh[q.b-1]}-${penName(q.pen)}-${q.dir==="v"?L.v:L.h}.pdf`,{type:"application/pdf"});URL.revokeObjectURL(pdfU);pdfU=URL.createObjectURL(pdfF);$("pdfDl").href=pdfU;$("pdfDl").download=pdfF.name;$("pdfN").textContent=L.pdfN(r.pages,(r.blob.size/1048576).toFixed(1));
  $("pdfSend").hidden=!(navigator.canShare&&navigator.canShare({files:[pdfF]}));g.hidden=true;$("pdfOut").hidden=false;$("pdfOut").scrollIntoView({block:"nearest"})}
 catch(e){if(me===pdfJob){pdfUi();tell(L.fail)}}};
$("pdfSend").onclick=()=>pdfF&&navigator.share({files:[pdfF]}).catch(()=>{});
