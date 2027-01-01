"use strict";
{
const URL_="https://stanleywoosweeleong.github.io/IsaacSeeFont/",LIVE=/github\.io$/.test(location.hostname);
const PENS=__PENS__,NAMES=__NAMES__,CHAPS=__CHAPS__,TEXT="text/cuvs-6.txt",LINES=__LINES__;
const L={app:"施明思手书圣经",size:"字体大小",share:"分享",close:"关闭",opt:"阅读设定",look:"底色",day:"日间",ngt:"夜间",bm:"书签",bmAdd:"加入书签",bmDel:"移除书签",bmNone:"还没有书签。点经文里的一节，再点「加入书签」。",dir:"排版",v:"竖排",h:"横排",find:"查找",findHint:"输入字词，或章节如「约翰福音 3:16」。",ot:"旧约",nt:"新约",book:"选择书卷",chap:"选择章",
penT:"施明思长老的手书",info:p=>`施明思长老（Elder Isaac See）用钢笔抄写了整卷约翰福音，于 2026 年 12 月 27 日写完。这本圣经的字都出自这份手稿：圣经用字 ${p.all.toLocaleString("en")} 个，其中 ${p.own} 个是他亲笔写的，约占经文 ${p.pct}%。“仆反裔雇朋容”六个字，是他 2027 年 1 月 1 日重新写的。其余的字用他的笔画和偏旁拼成。`,own:n=>`亲笔 ${n} 字`,
markOn:"标出哪些字不是亲笔",markOff:"不再标出",kb:"红色：用他的笔画拼成的字",kf:n=>`蓝色：${n}所写`,k0:"黑色：亲笔写的字",all:"储存字体，离线阅读",allGo:(a,b)=>`正在下载 ${a} / ${b}`,allOk:"✓ 字体已存好，可离线阅读",srcT:"字的来源",kept:"已存",full:"全萤幕阅读",out:"退出全萤幕",tipL:"下一页",tipM:"点中间退出",tipR:"上一页",tipH:"点画面退出",
next:"下一页",prev:"上一页",nextC:"下一章",prevC:"上一章",loadF:n=>`正在载入${n}的手书`,loadT:"正在载入经文",fail:"载入失败，请检查网络。",retry:"再试一次",none:"找不到。请试试更短的词。",hits:(n,m)=>n>m?`共 ${n} 节，先列出 ${m} 节`:`共 ${n} 节`,wa:"用 WhatsApp 分享",waT:"只传文字",rng:"选择多节",rngH:"先点第一节，再点最后一节。",rngAll:"全章",picN:n=>`（${n} 张）`,picW:"正在制作图片…",picX:n=>`超过 ${n} 张图片，请少选几节`,pic:n=>`传送${n}手书图片`,picHold:"长按图片，即可储存或传送。",picDl:n=>"下载图片"+(n?" "+n:""),picBy:n=>`${n}手书 · 手书圣经`,copyV:"复制经文",copyL:"复制连结",copied:"已复制",
pdf:"整卷存成 PDF",pdfT:n=>`把${n}存成 PDF`,pdfMore:"换一卷书",paper:"纸张",ptT:"字的大小",ps:"小",pm:"中",pl:"大",penL:"书法家",pdfGo:"制作 PDF",pdfW:"正在制作…",pdfC:(a,b)=>`正在制作 ${a} / ${b}`,pdfN:(n,m)=>`✓ 做好了：${n} 页，${m} MB`,pdfSend:"传送 PDF",pdfDl:"下载 PDF",pdfOld:"手机系统太旧，做不了 PDF。请先更新手机系统。",
inst:"把字体装进手机",shareT:"分享软件",scan:"用手机相机扫描，即可打开。",more:"更多软件：",ios:"iPhone：在 Safari 点「分享」，再点「加入主画面」，离线也能读。",msg:"施明思手书圣经：用施明思长老的手书读整本圣经，可竖排或横排。免费，可离线。",update:"新版本已备好，点这里更新。",cv:"和合本"};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const KEY="isaac-see-bible.";const get=(k,d)=>{try{const v=localStorage.getItem(KEY+k);return v===null?d:JSON.parse(v)}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}};
const SIZES=[24,30,37,46];
const S={pen:get("pen","isaac"),dir:get("dir","h"),size:get("size",1),at:get("at",[43,1,1]),mark:get("mark",false),night:get("night",false),bms:get("bms",[])};
if(!PENS[S.pen])S.pen="isaac";if(!SIZES[S.size])S.size=1;
if(!Array.isArray(S.bms))S.bms=[];
let shown=null,B=null,page=0,pages=1,step=1,ready=false,test=0,pb=0;
const okAt=a=>Array.isArray(a)&&CHAPS[a[0]-1]>=a[1]&&a[1]>0&&a[2]>0;if(!okAt(S.at))S.at=[43,1,1];
const fromHash=()=>{const m=/^#(\d+)-(\d+)(?:-(\d+))?$/.exec(location.hash);if(!m)return false;const a=[+m[1],+m[2],+(m[3]||1)];if(!okAt(a))return false;S.at=a;return true};fromHash();
const name=b=>NAMES.zh[b-1],ref=(b,c,v)=>name(b)+" "+c+(v?":"+v:"");
const penName=k=>PENS[k].zh;
const D="零一二三四五六七八九",num=n=>{let s="";if(n>=100){s="一百";n%=100;if(!n)return s;if(n<10)return s+"零"+D[n];return s+D[n/10|0]+"十"+(n%10?D[n%10]:"")}if(n>=10)return(n>=20?D[n/10|0]:"")+"十"+(n%10?D[n%10]:"");return D[n]};

/* loading, with real progress */
/* every font and the text stay on the phone after the first load, in the same store that sw.js reads */
const STORE="isaac-see-bible-files",store=()=>"caches"in self?caches.open(STORE).catch(()=>null):Promise.resolve(null);
const abs=u=>new URL(u,location.href.split(/[?#]/)[0]).href;
async function bytes(url,total,on){const box=await store(),u=abs(url);if(box){const h=await box.match(u).catch(()=>null);if(h){const b=await h.arrayBuffer();if(b.byteLength===total)return b;await box.delete(u).catch(()=>{})}}
 const b=await fetched(u,total,on);if(box&&b.byteLength===total)box.put(u,new Response(b.slice(0))).catch(()=>{});return b}
async function fetched(url,total,on){const r=await fetch(url);if(!r.ok)throw Error(url);if(!r.body)return r.arrayBuffer();const rd=r.body.getReader(),a=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;on&&on(Math.min(1,n/total))}return new Blob(a).arrayBuffer()}
const fonts={};
function font(k,on){return fonts[k]=fonts[k]||bytes("fonts/"+k+"-"+PENS[k].ver+".woff2",PENS[k].size,on).then(b=>new FontFace("m-"+k,b).load()).then(f=>document.fonts.add(f)).catch(e=>{delete fonts[k];throw e})}
let textP;
function text(on){return textP=textP||bytes(TEXT,__TSIZE__,on).then(b=>{const a=new TextDecoder().decode(b).trim().split("\n");if(a.length!==LINES)throw Error("text");B=CHAPS.map(n=>Array.from({length:n},()=>[]));for(const l of a){const[b,c,v,e,t]=l.split("|");B[b-1][c-1].push([+v,+e,t])}}).catch(e=>{textP=null;throw e})}
let NEWER=false;/* a newer version is ready: a page that failed to load simply opens it */
function wait(t,p,bad){$("wait").hidden=false;$("V").hidden=$("H").hidden=$("pager").hidden=true;$("waitT").textContent=t;$("waitP").hidden=!!bad;$("waitP").style.setProperty("--p",(p*100|0)+"%");$("retry").hidden=!bad;if(bad&&NEWER)location.reload()}
let turn=0;
/* the page on show stays until the new hand is ready, and a saved one changes at once */
async function load(){const me=++turn,k=S.pen,on=ready,say=(t,p)=>{if(me!==turn)return;if(on)$("penBtn").textContent=penName(k)+" "+(p*100|0)+"%";else wait(t,p)};
 try{if(!B){say(L.loadT,0);await text(p=>say(L.loadT,p))}if(me!==turn)return;const slow=setTimeout(()=>say(L.loadF(penName(k)),0),250);
  try{await font(k,p=>say(L.loadF(penName(k)),p))}finally{clearTimeout(slow)}if(me!==turn)return;shown=k;ready=true;$("note").hidden=true;draw();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
 catch(e){if(me!==turn)return;if(on&&shown){S.pen=shown;put("pen",shown);labels();tell(L.fail)}else{ready=false;wait(L.fail,0,true)}}}
let tt;function tell(t){const x=$("note");x.textContent=t;x.hidden=false;clearTimeout(tt);tt=setTimeout(()=>x.hidden=true,4000)}

/* bookmarks: [book, chapter, verse, time], newest first */
const isBm=(b,c,v)=>S.bms.some(x=>x[0]===b&&x[1]===c&&x[2]===v);
function setBm(b,c,v,on){S.bms=S.bms.filter(x=>!(x[0]===b&&x[1]===c&&x[2]===v));if(on)S.bms.unshift([b,c,v,Date.now()]);put("bms",S.bms);if(b===S.at[0]&&c===S.at[1])document.querySelectorAll(`.text .v[data-v="${v}"]`).forEach(x=>x.classList.toggle("bm",on))}
/* the chapter */
function chars(t){if(!S.mark)return esc(t);const w=PENS[shown||S.pen],own=w.set,fol=w.fset;return[...t].map(c=>c<"\u4e00"||c>"\u9fff"||own.has(c)?esc(c):`<span class="${fol&&fol.has(c)?"f":"b"}">${c}</span>`).join("")}
const VQ={"“":"『","”":"』","‘":"「","’":"」"},upq=t=>t.replace(/[“”‘’]/g,c=>VQ[c]);
const body=t=>(S.dir==="v"?upq(t):t).split(/(\[[^\]]*\])/).map(x=>x[0]==="["?`<span class="s">${chars(x.slice(1,-1))}</span>`:chars(x)).join("");
function html(b,c){const t=NAMES.zh[b-1]+(b===19?"第"+num(c)+"篇":"第"+num(c)+"章");return`<h2 style="--n:${t.length}">${chars(t)}</h2>`+B[b-1][c-1].map(([v,e,t])=>`<span class="v${isBm(b,c,v)?" bm":""}" data-v="${v}" role="button" tabindex="-1"><i class="n">${e>v?v+"-"+e:v}</i>⁠${/^（有古卷/.test(t)?`<small>${body(t)}</small>`:body(t)}</span>`).join("")}
function size(){return SIZES[S.size]}
function draw(end){
 if(!ready)return;const pen=shown||S.pen;const[b,c,v]=S.at,fs=size(),vert=S.dir==="v",lh=Math.round(fs*(vert?1.55:1.62));$("wait").hidden=true;$("V").hidden=!vert;$("H").hidden=vert;$("pager").hidden=false;
 document.body.classList.toggle("vert",vert);const el=$(vert?"Vt":"H");$(vert?"H":"Vt").textContent="";el.classList.toggle("mark",S.mark);el.style.fontFamily=`${vert?"mark,":""}"m-${pen}","PingFang SC","Noto Serif SC",serif`;el.style.fontSize=fs+"px";el.style.lineHeight=lh+"px";
 if(vert){
  const q=getComputedStyle($("V")),px=k=>parseFloat(q[k])||0,W=Math.min(innerWidth||360,1280)-px("paddingLeft")-px("paddingRight")-18,H=innerHeight-$("head").offsetHeight-$("pager").offsetHeight-px("paddingTop")-px("paddingBottom")-18,n=Math.max(2,Math.floor(W/lh)),h=Math.max(6,Math.floor(H/(fs*1.06)))*fs*1.06+1;step=n*lh;
  const bx=$("Vb");bx.style.width=step+2+"px";bx.style.height=h+2+"px";bx.parentNode.style.width=step+18+"px";el.style.setProperty("--lh",lh+"px");el.style.height=h-fs*.14+"px";el.style.minWidth=step+"px";
  el.innerHTML=html(b,c);const cols=Math.round(el.offsetWidth/lh);pages=Math.max(1,Math.ceil(cols/n));page=end?pages-1:v>1?pageOf(v):0;go(page,true)
 }else{el.innerHTML=html(b,c);scrollTo(0,0);if(v>1){const x=el.querySelector(`[data-v="${v}"]`);x&&scrollTo(0,x.getBoundingClientRect().top+scrollY-$("head").offsetHeight-30)}}
 labels()
}
function pageOf(v){const x=$("Vt").querySelector(`[data-v="${v}"]`);if(!x)return 0;const r=x.getClientRects()[0],R=$("Vt").getBoundingClientRect().right;return Math.max(0,Math.min(pages-1,Math.floor((R-r.right+2)/step)))}
function firstV(){if(S.dir==="v"){let v=1;for(const x of $("Vt").querySelectorAll(".v"))if(pageOf(+x.dataset.v)<=page)v=+x.dataset.v;else break;const f=[...$("Vt").querySelectorAll(".v")].find(x=>pageOf(+x.dataset.v)===page);return f?+f.dataset.v:v}
 const y=$("head").offsetHeight+10;for(const x of $("H").querySelectorAll(".v"))if(x.getBoundingClientRect().bottom>y)return+x.dataset.v;return 1}
function go(p,quiet){page=p;const t=$("Vt");if(quiet)t.classList.add("drag");t.style.transform=`translateX(${p*step}px)`;if(quiet){t.offsetWidth;t.classList.remove("drag")}else{S.at[2]=firstV();put("at",S.at)}labels()}
/* a drawn arrow: as tall as the words and level with them */
function arr(id,t){const b=$(id),w=`<span>${t}</span>`,i=`<svg class="ar" viewBox="0 0 12 20" aria-hidden="true"><path d="${id==="pL"?"M9.500 2.500 2.500 10l7 7.500":"M2.500 2.500 9.500 10l-7 7.500"}"/></svg>`;b.innerHTML=id==="pL"?i+w:w+i}
function labels(){
 const[b,c]=S.at,first=b===1&&c===1,last=b===66&&c===CHAPS[65];
 $("refBtn").textContent=ref(b,c);$("penBtn").textContent=PENS[S.pen].zh;
 if(S.dir==="v"){const e=page>=pages-1,s=page<=0;arr("pL",e?L.nextC:L.next);arr("pR",s?L.prevC:L.prev);$("pL").disabled=e&&last;$("pR").disabled=s&&first;$("pN").textContent=page+1+" / "+pages}
 else{arr("pL",L.prevC);arr("pR",L.nextC);$("pL").disabled=first;$("pR").disabled=last;$("pN").textContent=c+" / "+CHAPS[b-1]}
 $("pL").className=S.dir==="v"?"main":"";$("pR").className=S.dir==="v"?"":"main"}
function chapter(d,end){let[b,c]=S.at;c+=d;if(c<1){if(b===1)return;b--;c=CHAPS[b-1]}else if(c>CHAPS[b-1]){if(b===66)return;b++;c=1}open_([b,c,1],end)}
function open_(a,end){S.at=a;put("at",a);if(!end)try{history.replaceState(null,"","#"+a[0]+"-"+a[1]+(a[2]>1?"-"+a[2]:""))}catch(e){}draw(end)}
const fwd=()=>S.dir==="h"?chapter(1):page<pages-1?go(page+1):chapter(1),back=()=>S.dir==="h"?chapter(-1):page>0?go(page-1):chapter(-1,true);
$("pL").onclick=()=>S.dir==="v"?fwd():back();$("pR").onclick=()=>S.dir==="v"?back():fwd();

/* a finger turns the page the way a Chinese book turns; across, it turns the chapter */
let t0=null,moved=false;
$("main").addEventListener("pointerdown",e=>{if(!ready||e.button)return;t0={x:e.clientX,y:e.clientY,on:0,id:e.pointerId};moved=false});
addEventListener("pointermove",e=>{if(!t0||e.pointerId!==t0.id)return;const dx=e.clientX-t0.x,dy=e.clientY-t0.y;if(!t0.on){if(Math.abs(dx)<12&&Math.abs(dy)<12)return;if(Math.abs(dy)>Math.abs(dx)||(S.dir==="h"&&e.pointerType==="mouse")){t0=null;return}t0.on=1;moved=true;$("Vt").classList.add("drag")}
 t0.dx=dx;if(S.dir==="v")$("Vt").style.transform=`translateX(${page*step+dx}px)`});
const up=e=>{if(!t0)return;const{on,dx}=t0;t0=null;$("Vt").classList.remove("drag");if(!on)return;setTimeout(()=>moved=false,60);if(e.type==="pointercancel"||Math.abs(dx)<55){S.dir==="v"&&go(page);return}const n=S.dir==="v"?dx>0:dx<0;n?fwd():back();if(S.dir==="v")go(page,false)};
addEventListener("pointerup",up);addEventListener("pointercancel",up);
let wheel=0;$("V").addEventListener("wheel",e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?-e.deltaX:e.deltaY,now=Date.now();if(Math.abs(d)<12||now-wheel<420)return;wheel=now;d>0?fwd():back()},{passive:true});
addEventListener("keydown",e=>{if(e.key==="Escape"){if(sheet)shut();else if(full)setFull(false);return}if(sheet||/INPUT/.test(e.target.tagName)||!ready)return;const v=S.dir==="v";if(e.key==="ArrowLeft")v?fwd():back();else if(e.key==="ArrowRight")v?back():fwd();else if(v&&(e.key==="PageDown"||e.key==="ArrowDown"))fwd();else if(v&&(e.key==="PageUp"||e.key==="ArrowUp"))back();else return;e.preventDefault()});
let sv;addEventListener("scroll",()=>{if(S.dir!=="h"||!ready)return;clearTimeout(sv);sv=setTimeout(()=>{if(S.dir!=="h"||sheet)return;S.at[2]=firstV();put("at",S.at)},200)},{passive:true});
let rs,iw=innerWidth,ih=innerHeight;addEventListener("resize",()=>{clearTimeout(rs);rs=setTimeout(()=>{if(sheet&&document.activeElement===$("q"))return;const w=innerWidth!==iw,h=innerHeight!==ih;iw=innerWidth;ih=innerHeight;if(w||(h&&S.dir==="v"))draw()},160)});

/* full screen: the phone's own where it has one (an iPhone has none for pages), and the bars go in any case */
let full=false,lock=null,ot;
const isFs=()=>document.fullscreenElement||document.webkitFullscreenElement;
async function awake(on){try{if(on&&!lock&&navigator.wakeLock){const w=await navigator.wakeLock.request("screen");if(full)lock=w;else w.release()}else if(!on&&lock){lock.release();lock=null}}catch(e){}}
function setFull(on){if(on===full)return;if(ready)S.at[2]=firstV();full=on;hush();$("note").hidden=true;document.body.classList.toggle("full",on);awake(on);const d=document.documentElement;
 try{const r=on?(d.requestFullscreen||d.webkitRequestFullscreen||(()=>0)).call(d):isFs()&&(document.exitFullscreen||document.webkitExitFullscreen).call(document);r&&r.catch&&r.catch(()=>{})}catch(e){}
 draw();if(on)tip(true);else $("fullBtn").focus({preventScroll:true})}
let pt;function tip(on){clearTimeout(pt);$("tip").hidden=!on;$("tip").classList.toggle("one",S.dir==="h");$("tip").querySelector(".mid").textContent=S.dir==="h"?L.tipH:L.tipM;if(on)pt=setTimeout(()=>$("tip").hidden=true,3000)}
function askOut(){tip(false);$("out").hidden=!$("out").hidden;clearTimeout(ot);ot=setTimeout(()=>$("out").hidden=true,4000)}
const hush=()=>{tip(false);$("out").hidden=true};
$("fullBtn").onclick=()=>setFull(true);$("out").onclick=()=>setFull(false);
for(const n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{if(!isFs()&&full)setFull(false)});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&full){lock=null;awake(true)}});

/* windows */
let sheet=null,from=null;
function show(id,by){shut();from=by||document.activeElement;sheet=$(id);sheet.hidden=false;by&&by.setAttribute("aria-expanded","true");sheet.querySelector(".x").focus({preventScroll:true});sheet.querySelector(".card").scrollTop=0}
function shut(){if(!sheet)return;sheet.hidden=true;sheet=null;$("refBtn").setAttribute("aria-expanded","false");$("penBtn").setAttribute("aria-expanded","false");$("optBtn").setAttribute("aria-expanded","false");document.querySelectorAll(".v.on").forEach(x=>x.classList.remove("on"));from&&from.focus&&from.focus({preventScroll:true});from=null}
document.addEventListener("click",e=>{const t=e.target;if(full&&!sheet&&t.closest("main")){if(moved||!ready)return;const x=e.clientX/innerWidth;if(S.dir==="v"&&x<.34){hush();fwd()}else if(S.dir==="v"&&x>.66){hush();back()}else askOut();return}if(t.closest("[data-x]")||t.classList.contains("sheet")){shut();return}const v=t.closest(".v");if(v&&!moved&&!sheet&&!String(getSelection())){const[b,c]=S.at,list=B[b-1][c-1].filter(y=>y[2]),i=list.findIndex(y=>y[0]===+v.dataset.v);if(i<0)return;sel={b,c,list,i,j:i};$("rng").hidden=true;$("rngBtn").setAttribute("aria-expanded","false");picked();show("verDlg",v)}});
/* the verses chosen: list[i] to list[j] of one chapter */
let sel;const plain=t=>t.replace(/[\[\]]/g,""),last=x=>Math.max(x[0],x[1]);
function picked(){const{b,c,list,i,j}=sel,on=list.slice(i,j+1),n=on[0][0],e=last(on[on.length-1]),many=j>i,r=ref(b,c,e>n?n+"-"+e:n),no=x=>x[1]>x[0]?x[0]+"-"+x[1]:x[0];
 document.querySelectorAll(".text .v").forEach(x=>x.classList.toggle("on",+x.dataset.v>=n&&+x.dataset.v<=e));
 $("verT").textContent=r;$("verP").innerHTML=on.map(x=>(many?`<b>${no(x)}</b>`:"")+esc(plain(x[2]))).join("");
 const m=on.map(x=>(many?no(x)+" ":"")+plain(x[2])).join("\n")+"\n"+r+" · "+L.cv+"\n"+URL_+"#"+b+"-"+c+"-"+n;$("verWa").href="https://wa.me/?text="+encodeURIComponent(m);$("verCp").dataset.c=m;$("verCp").textContent=L.copyV;
 $("verBm").textContent=isBm(b,c,n)?L.bmDel:L.bmAdd;$("verBm").className="go"+(isBm(b,c,n)?" alt":"");$("verBm").onclick=()=>{setBm(b,c,n,!isBm(b,c,n));shut()};
 $("rngBtn").hidden=list.length<2;const y=$("rngG").scrollTop;$("rngG").innerHTML=list.map((x,k)=>`<button type="button" class="b1" data-k="${k}" aria-pressed="${k>=i&&k<=j}">${no(x)}</button>`).join("");$("rngAll").setAttribute("aria-pressed",i===0&&j===list.length-1);$("rngG").scrollTop=y;setPics(b,c,on)}
$("rngBtn").onclick=e=>{const o=$("rng").hidden;$("rng").hidden=!o;e.currentTarget.setAttribute("aria-expanded",o);if(o){const x=$("rngG").children[sel.i];$("rngG").scrollTop=x.offsetTop-$("rngG").offsetTop-60}};
$("rngG").onclick=e=>{const t=e.target.closest("[data-k]");if(!t)return;const k=+t.dataset.k;if(sel.i===sel.j&&k!==sel.i){[sel.i,sel.j]=[Math.min(k,sel.i),Math.max(k,sel.i)]}else sel.i=sel.j=k;picked();$("rngG").children[k].focus({preventScroll:true})};
$("rngAll").onclick=()=>{sel.i=0;sel.j=sel.list.length-1;picked()};
/* a link cannot hold a long passage, the share sheet can */
$("verWa").onclick=e=>{const m=$("verCp").dataset.c;if(m.length>600&&navigator.share){e.preventDefault();navigator.share({text:m}).catch(()=>{})}};
/* a verse as a picture in the master's hand, because a message carries no font */
const CLOSE="，。、；：！？」』”’）〕·",OPEN="「『“‘（〔",TURN="「」『』（）〔〕－…";
/* "#16" is a verse number */
/* a character takes the height (in a column) or width (in a line) it needs: measured from the font itself */
let COL=null;const MX=document.createElement("canvas").getContext("2d"),QS={"『":"“","』":"”","「":"‘","」":"’"},HT={"，":.56,"。":.62,"、":.43,"：":.56,"；":.56,"『":.43,"「":.43,"』":.42,"」":.42};
const WD={"，":.42,"。":.46,"、":.36,"：":.45,"；":.45,"“":.46,"‘":.36,"”":.46,"’":.36};
function tall(c){if(COL.h)return WD[c]||("·－…—".includes(c)?1:need(c,m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight,.15,.56));if(HT[c])return HT[c];if(TURN.includes(c))return"－…".includes(c)?1:.5;return need(c,m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,.155,.54)}
function need(c,of,gap,min){const k=COL.k;if(!(c in k)){MX.font=COL.f;k[c]=Math.max(min,of(MX.measureText(c))/100+gap)}return k[c]}
const COLS={},col=(vert,pen)=>{const i=pen+(vert?"v":"h");COL=COLS[i]=COLS[i]||{h:!vert,f:`100px "m-${pen}","PingFang SC","Noto Serif SC",serif`,k:{}}};
const adv=c=>COL&&c[0]!=="#"?tall(c):c[0]==="#"?Math.max(.6,.28*c.length-.14):"，。、」』”’）〕「『“‘（〔·".includes(c)?.62:"；：！？".includes(c)?.8:1;
function rows(t,max){const o=[[]];let n=0;for(const c of t){const a=adv(c);if(n&&(CLOSE.includes(c)?n+a>max+1.3:n+a+(OPEN.includes(c)||c[0]==="#"?1:0)>max)){o.push([]);n=0}o[o.length-1].push([c,n]);n+=a}return o}
const span=r=>Math.max(...r.map(l=>{const[c,n]=l[l.length-1];return n+adv(c)}));
function glyph(x,c,X,Y,f,vert){/* X,Y: top left of the cell */
 if(c[0]==="#"){const o=[x.font,x.fillStyle];x.font=`700 ${f*.4}px -apple-system,Arial,sans-serif`;x.fillStyle="#9B2A1F";x.textAlign="center";x.fillText(c.slice(1),X+(vert?f:adv(c)*f)/2,Y+(vert?adv(c)*f/2+.15*f:.6*f));x.textAlign="left";[x.font,x.fillStyle]=o;return}
 const m=x.measureText(c),cx=(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,cy=(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2,a=adv(c)*f;
 if(vert&&QS[c]){const q=QS[c],o=x.measureText(q),l="』」".includes(c);return x.fillText(q,X+(l?.215:.79)*f-(o.actualBoundingBoxRight-o.actualBoundingBoxLeft)/2,Y+(l?.12:.235)*f-(o.actualBoundingBoxDescent-o.actualBoundingBoxAscent)/2)}
 if(a===f&&!vert&&!COL)return x.fillText(c,X,Y+.88*f);
 if(!vert)return x.fillText(c,X+a/2-cx,Y+.88*f);
 if(TURN.includes(c)){x.save();x.translate(X+f/2,Y+a/2);x.rotate(Math.PI/2);x.fillText(c,-cx,.38*f);x.restore();return}
 x.fillText(c,X+("，。、".includes(c)?.8:.5)*f-cx,Y+("，。、".includes(c)?.14*f:a/2)-cy)}
const TALL=1500,SMALL=52,MOST=10;
function fit(t,r,vert,f){const IN=860,rf=Math.max(38,f*.56),rl=span(rows([...r],99));let L1,H,lh=f*1.5;if(vert){lh=f*1.42;const n=Math.floor((IN-rf*1.8)/lh);let k=4;while((L1=rows(t,k)).length>n)k++;H=Math.max(span(L1)*f,rl*rf,420)}else{L1=rows(t,IN/f-1.3);H=L1.length*lh+rf*1.7}return{f,lh,rf,rl,L1,H,ok:H<=(f>72?1040:TALL)}}
function best(t,r,vert){for(let f=132;;f-=4){const z=fit(t,r,vert,f);if(z.ok||f<=SMALL)return z}}
const verseName=(b,c,on)=>{const n=on[0][0],e=last(on[on.length-1]);return NAMES.zh[b-1]+num(c)+(b===19?"篇":"章")+num(n)+(e>n?"至"+num(e):"")+"节"};
/* whole verses, as many to a picture as stay large enough to read */
function leaves(b,c,on,vert,pen){col(vert,pen);const many=on.length>1,tok=a=>a.flatMap(x=>[...(many?["#"+x[0]]:[]),...(vert?upq(plain(x[2])):plain(x[2]))]),o=[];let a=[];for(const x of on){if(a.length&&!fit(tok([...a,x]),verseName(b,c,[...a,x]),vert,SMALL).ok){o.push(a);if(o.length>=MOST)return null;a=[]}a.push(x)}o.push(a);const p=o.map(a=>[tok(a),verseName(b,c,a)]),f=Math.min(...p.map(([t,r])=>best(t,r,vert).f));return p.map(([t,r])=>[r,fit(t,r,vert,f)])}
function picture(r,{f,lh,rf,rl,L1,H},pen,vert){col(vert,pen);
 const W=1080,cv=document.createElement("canvas"),x=cv.getContext("2d"),fam=f=>`${f}px "m-${pen}","PingFang SC","Noto Serif SC",serif`;
 const T=110;cv.width=W;cv.height=Math.round(T+H+76+118);x.fillStyle="#FBF6EA";x.fillRect(0,0,W,cv.height);x.strokeStyle="#9B2A1F";x.lineWidth=8;const FH=T+H+76-40;x.strokeRect(40,40,W-80,FH-4);x.lineWidth=2;x.strokeRect(54,54,W-108,FH-32);
 x.textAlign="left";x.textBaseline="alphabetic";x.fillStyle="#1C1512";x.font=fam(f);
 if(vert){const w=(L1.length-1)*lh+f+rf*1.8,R=(W+w)/2;L1.forEach((l,i)=>l.forEach(([c,n])=>glyph(x,c,R-f-i*lh,T+n*f,f,true)));x.fillStyle="#9B2A1F";x.font=fam(rf);rows([...r],99)[0].forEach(([c,n])=>glyph(x,c,R-w,T+H-(rl-n)*rf,rf,true))}
 else{const w=span(L1)*f,X=(W-Math.max(w,rl*rf))/2,E=W-X;L1.forEach((l,i)=>l.forEach(([c,n])=>glyph(x,c,X+n*f,T+i*lh,f,false)));x.fillStyle="#9B2A1F";x.font=fam(rf);rows([...r],99)[0].forEach(([c,n])=>glyph(x,c,E-(rl-n)*rf,T+H-rf,rf,false))}
 x.textAlign="center";x.fillStyle="#1C1512";const sy='"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';x.font="600 32px "+sy;x.fillText(L.picBy(PENS[pen].zh),W/2,cv.height-74);x.font="500 25px "+sy;x.fillText(URL_.replace(/^https:\/\/|\/$/g,""),W/2,cv.height-34);
 return cv}
let picF,picU=[],job=0;const say=t=>$("verPic").textContent=t;
/* drawn as soon as the verses are chosen, so the phone still counts the tap when the share sheet is asked for */
function setPics(b,c,on){const me=++job,pen=shown||S.pen,vert=S.dir==="v",p=leaves(b,c,on,vert,pen),btn=$("verPic"),lab=L.pic(PENS[pen].zh);$("picBox").hidden=true;picF=null;btn.disabled=!p||p.length>1;
 if(!p)return say(L.picX(MOST));say(p.length>1?L.picW:lab);
 const run=async()=>{const o=[];for(const[k,[r,z]]of p.entries()){if(k)await new Promise(f=>setTimeout(f));if(me!==job)return o;const cv=picture(r,z,pen,vert),bl=await new Promise(f=>cv.toBlob(f,"image/jpeg",.93));cv.width=cv.height=0;if(!bl)throw Error("picture");o.push(new File([bl],`shoushu-${b}-${c}-${on[0][0]}${p.length>1?"-p"+(k+1):""}.jpg`,{type:"image/jpeg"}))}return o};
 picF=run();picF.then(()=>{if(me===job){say(lab+(p.length>1?L.picN(p.length):""));btn.disabled=false}},()=>{if(me===job){say(lab);btn.disabled=false}})}
$("verPic").onclick=async()=>{let f;try{f=await picF}catch(e){return tell(L.fail)}if(!f||!f.length)return;
 if(navigator.canShare&&navigator.canShare({files:f}))try{await navigator.share({files:f});return}catch(e){if(e.name==="AbortError")return}
 picU.forEach(u=>URL.revokeObjectURL(u));picU=f.map(z=>URL.createObjectURL(z));$("picL").innerHTML=f.map((z,i)=>`<img src="${picU[i]}" alt=""><a class="go alt" href="${picU[i]}" download="${z.name}">${L.picDl(f.length>1?i+1:0)}</a>`).join("");$("picBox").hidden=false;$("picBox").scrollIntoView({block:"nearest"})};
async function copy(b,s){let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch(e){const a=document.createElement("textarea");a.value=s;b.after(a);a.select();try{ok=document.execCommand("copy")}catch(e){}a.remove()}if(ok)b.textContent=L.copied}
$("verCp").onclick=e=>copy(e.target,e.target.dataset.c);$("shCp").onclick=e=>copy(e.target,URL_);
$("shareBtn").onclick=()=>{$("shCp").textContent=L.copyL;show("shareDlg",$("optBtn"))};
document.querySelectorAll("[data-size]").forEach(x=>x.onclick=()=>{const n=+x.dataset.size;if(n===S.size)return;const v=ready?firstV():S.at[2];S.size=n;put("size",n);S.at[2]=v;zoom();opts();draw()});
document.querySelectorAll("[data-night]").forEach(x=>x.onclick=()=>{S.night=x.dataset.night==="1";put("night",S.night);look();opts()});
const look=()=>document.documentElement.classList.toggle("night",S.night);
const zoom=()=>document.documentElement.style.setProperty("--k",[1,1,1.12,1.25][S.size]);
document.querySelectorAll("[data-dir]").forEach(x=>x.onclick=()=>{if(S.dir===x.dataset.dir)return;const v=ready?firstV():S.at[2];S.dir=x.dataset.dir;put("dir",S.dir);S.at[2]=v;dirs();draw()});
function opts(){document.querySelector(".sz .g").style.fontFamily=`"m-${shown||S.pen}",serif`;for(const[k,v]of[["dir",S.dir],["size",S.size],["night",+S.night]])document.querySelectorAll(`[data-${k}]`).forEach(x=>x.setAttribute("aria-pressed",x.dataset[k]===String(v)))}
const dirs=opts;
$("optBtn").onclick=()=>{opts();show("optDlg",$("optBtn"))};

__PDF__
/* book, chapter, search */
const RIB='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg>';
let list=[];
function books(){$("chaps").hidden=$("hits").hidden=true;$("tests").hidden=false;$("books").hidden=test===2;$("bms").hidden=test!==2;$("refT").textContent=test===2?L.bm:L.book;$("tests").innerHTML=[L.ot,L.nt,L.bm].map((x,i)=>`<button type="button" class="b1" data-test="${i}" aria-pressed="${i===test}">${x}</button>`).join("");
 if(test===2){list=S.bms.filter(x=>B&&okAt(x)&&B[x[0]-1][x[1]-1].some(y=>y[0]===x[2]));$("bms").innerHTML=list.length?list.map((x,i)=>{const y=B[x[0]-1][x[1]-1].find(z=>z[0]===x[2]);return`<div class="bmr"><button type="button" class="hit" data-r="${x[0]}-${x[1]}-${x[2]}"><b>${esc(ref(x[0],x[1],y[1]>y[0]?y[0]+"-"+y[1]:y[0]))}</b> ${esc(y[2].replace(/[\[\]]/g,""))}</button><button type="button" class="rib" data-rib="${i}" aria-pressed="true" aria-label="${L.bm}">${RIB}</button></div>`}).join(""):`<p>${L.bmNone}</p>`;return}
 $("books").innerHTML=NAMES.zh.map((n,i)=>[n,i+1]).filter(x=>test?x[1]>39:x[1]<40).map(([n,i])=>`<button type="button" class="b1" data-b="${i}" aria-pressed="${i===S.at[0]}">${n}</button>`).join("")}
/* a second tap on the ribbon puts it back, until the window is closed */
$("bms").onclick=e=>{const g=e.target.closest("[data-r]"),t=e.target.closest("[data-rib]");if(g){const a=g.dataset.r.split("-").map(Number);shut();open_(a)}else if(t){const on=t.getAttribute("aria-pressed")!=="true",x=list[+t.dataset.rib];setBm(x[0],x[1],x[2],on);t.setAttribute("aria-pressed",on)}};
$("refBtn").onclick=()=>{test=S.at[0]>39?1:0;$("q").value="";books();show("refDlg",$("refBtn"))};
$("tests").onclick=e=>{const b=e.target.closest("[data-test]");if(b){test=+b.dataset.test;books()}};
$("books").onclick=e=>{const b=e.target.closest("[data-b]");if(!b)return;pb=+b.dataset.b;if(CHAPS[pb-1]===1){shut();open_([pb,1,1]);return}$("refT").textContent=name(pb)+" · "+L.chap;$("books").hidden=$("tests").hidden=true;$("chaps").hidden=false;$("chaps").innerHTML=Array.from({length:CHAPS[pb-1]},(_,i)=>`<button type="button" class="b1" data-c="${i+1}" aria-pressed="${pb===S.at[0]&&i+1===S.at[1]}">${i+1}</button>`).join("");document.querySelector("#refDlg .card").scrollTop=0};
$("chaps").onclick=e=>{const b=e.target.closest("[data-c]");if(b){shut();open_([pb,+b.dataset.c,1])}};
/* people may type a modern name or spelling: the text has the older one */
const ALT="撒马利亚>撒玛利亚|吕便>流便|泰尔>推罗|米底亚>玛代|大流士>大利乌|塞鲁士>古列|居鲁士>古列|幼发拉底>伯拉|西奈>西乃|黎巴嫩>利巴嫩|凯撒>该撒|希腊>希利尼|亚细亚>亚西亚|阿拉伯>亚拉伯|亚历山大>亚力山大|亚历山大>亚力山太|伊利莎白>以利沙伯|克里特>革哩底|塞浦路斯>居比路|美索不达米亚>米所波大米|意大利>义大利|低加坡里>低加波利|克劳第>革老丢|司提法那>司提反|宙斯>丢斯|百妮基>百尼基|底格里斯>希底结|利比亚>吕彼亚|西班牙>士班雅|马耳他>米利大|伊壁鸠鲁>以彼古罗|衣索匹亚>埃提阿伯|亚得里亚>亚底亚|奥古斯都>亚古士督|甘大基>干大基|杜达>丢大|腓尼基>非尼基|菲尼基>非尼基|德提>德丢|友阿蝶>友阿爹|尼西谋>尼西母|坡里>波里|坡里>波立|毗列色>毗尼色|大马士革>大马色|尼哥德慕>尼哥底母|警醒>儆醒|不致>不至|重新>从新|盾牌>藤牌|姊>姐|藉着>借着|著>着|甚么>什么|上帝>神".split("|").map(x=>x.split(">")),alt=w=>{for(const [a,b] of ALT)for(const x of [...w])if(x.includes(a)&&!x.includes(b))w.push(x.split(a).join(b));return [...new Set(w)]};
const T2S=__T2S__,simp=s=>[...s].map(c=>T2S[c]||c).join("");
function parse(q){const m=/^(.*?)[\s第]*(\d+)\s*(?:[章篇:：.\s]\s*(\d+)?)?\s*[节节]?$/.exec(q.trim());if(!m||!m[1].trim())return null;const k=m[1].toLowerCase().replace(/[\s.]/g,"");let b=0;for(const l of["zh","tc"]){const a=NAMES[l].map(x=>x.toLowerCase().replace(/\s/g,""));let i=a.indexOf(k);if(i<0&&k.length>1)i=a.findIndex(x=>x.startsWith(k));if(i>=0){b=i+1;break}}return b&&okAt([b,+m[2],1])?[b,+m[2],+(m[3]||1)]:null}
$("find").onsubmit=e=>{e.preventDefault();const q=$("q").value.trim();if(!q||!B)return;const r=parse(q);if(r){const x=B[r[0]-1][r[1]-1].find(y=>y[0]<=r[2]&&y[1]>=r[2]);shut();open_([r[0],r[1],x?x[0]:1]);return}
 const w=alt([q,simp(q)]),o=[];let n=0;B.forEach((b,i)=>b.forEach((c,j)=>c.forEach(([v,,t])=>{const p=t.replace(/[\[\]]/g,""),k=w.find(z=>p.includes(z));if(k){n++;if(o.length<100){const a=p.indexOf(k);o.push(`<button type="button" class="hit" data-r="${i+1}-${j+1}-${v}"><b>${esc(ref(i+1,j+1,v))}</b> ${esc(p.slice(0,a))}<mark>${esc(k)}</mark>${esc(p.slice(a+k.length))}</button>`)}}})));
 $("tests").hidden=$("books").hidden=$("bms").hidden=$("chaps").hidden=true;$("hits").hidden=false;$("hits").innerHTML=n?`<p><b>${L.hits(n,o.length)}</b></p>`+o.join(""):`<p><b>${L.none}</b></p>`;$("q").blur()};
$("hits").onclick=e=>{const b=e.target.closest("[data-r]");if(b){shut();open_(b.dataset.r.split("-").map(Number))}};

/* masters */
function pens(){$("pens").innerHTML=Object.entries(PENS).map(([k,p])=>`<button type="button" class="pen one" data-pen="${k}" aria-pressed="${k===S.pen}"><svg viewBox="0 0 1000 1000" aria-hidden="true"><path fill="currentColor" d="${p.d}"/></svg><b>${p.zh}</b><span>${L.own(p.own)}</span><span class="kept" data-kept="${k}"></span></button>`).join("");const p=PENS[S.pen];$("penInfo").textContent=L.info(p);$("markBtn").textContent=S.mark?L.markOff:L.markOn;$("markKey").hidden=!S.mark;$("markKey").innerHTML=`<span>${L.k0}</span><br><span class="kb">${L.kb}</span>${p.fol?`<br><span class="kf">${L.kf(p.folN)}</span>`:""}`;$("src").innerHTML=Object.values(PENS).map(p=>`<p><b>${p.zh}</b> ${esc(p.src)}</p>`).join("")+`<p>${esc(CRED)}</p>`}
const CRED=__CRED__;
$("penBtn").onclick=()=>{pens();saved();show("penDlg",$("penBtn"))};
$("pens").onclick=e=>{const b=e.target.closest("[data-pen]");if(!b)return;const k=b.dataset.pen;if(k!==S.pen){S.at[2]=ready?firstV():S.at[2];S.pen=k;put("pen",k)}shut();load()};
$("markBtn").onclick=()=>{S.at[2]=ready?firstV():S.at[2];S.mark=!S.mark;put("mark",S.mark);shut();draw()};
async function saved(){const box=await store();if(!box)return;let n=0;for(const k in PENS){const h=await box.match(abs("fonts/"+k+"-"+PENS[k].ver+".woff2")).catch(()=>null);if(h){n++;const x=document.querySelector(`[data-kept="${k}"]`);if(x)x.textContent=L.kept}}$("allBtn").hidden=false;$("allBtn").disabled=n===Object.keys(PENS).length;$("allBtn").classList.toggle("done",n===Object.keys(PENS).length);$("allBtn").textContent=n===Object.keys(PENS).length?L.allOk:L.all}
$("allBtn").onclick=async()=>{const b=$("allBtn"),ks=Object.keys(PENS);b.disabled=true;try{for(let i=0;i<ks.length;i++){b.textContent=L.allGo(i+1,ks.length);await bytes("fonts/"+ks[i]+"-"+PENS[ks[i]].ver+".woff2",PENS[ks[i]].size)}setTimeout(saved,500)}catch(e){b.disabled=false;b.textContent=L.fail+" "+L.retry}};

function words(){document.title=L.app;document.querySelectorAll("[data-t]").forEach(x=>x.textContent=L[x.dataset.t]);document.querySelectorAll("[data-l]").forEach(x=>x.setAttribute("aria-label",L[x.dataset.l]));$("url").textContent=URL_;$("shWa").href="https://wa.me/?text="+encodeURIComponent(L.msg+"\n"+URL_);labels();if(ready)draw()}
for(const p of Object.values(PENS)){p.set=new Set(p.chars);if(p.fchars)p.fset=new Set(p.fchars)}
$("retry").onclick=load;addEventListener("hashchange",()=>{if(fromHash()&&ready){put("at",S.at);draw()}});
look();zoom();dirs();words();load();
if(LIVE&&"serviceWorker"in navigator){navigator.serviceWorker.addEventListener("message",e=>{if(e.data!=="updated")return;NEWER=true;if(!$("retry").hidden)location.reload();else $("toast").hidden=false});navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(r=>{const ask=()=>r.active&&r.active.postMessage("check");ask();document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&ask())}).catch(()=>{})}
$("toast").onclick=()=>location.reload();
}
