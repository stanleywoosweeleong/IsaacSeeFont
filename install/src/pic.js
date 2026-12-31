/* text to picture. CJK sits in square cells, English and figures keep their own widths */
const CLOSE="，。、；：！？」』”’）〕》·",OPEN="「『“‘（〔《",TURN="「」『』（）〔〕《》－…—",isL=c=>c>" "&&c<"\u007f";
const adv=(c,v)=>c===" "||c==="\u3000"?.32:isL(c)?(v?.9:PENS[S.pen].lw[c]||.5):"，。、」』”’）〕「『“‘（〔·".includes(c)?.62:"；：！？".includes(c)?.8:1;
function rows(t,max,v){const o=[[]];let n=0;const nl=()=>{o.push([]);n=0},put=c=>{o[o.length-1].push([c,n]);n+=adv(c,v)};
 /* an English word or a number stays on one line when it can */
 for(const w of t.match(v?/[\s\S]/gu:/[!-~]+|[\s\S]/gu)||[]){if(w==="\n"){nl();continue}const L=[...w],a=L.reduce((s,c)=>s+adv(c,v),0);
  if(w===" "&&!n)continue;
  if(L.length>1){if(n&&n+a>max)nl();for(const c of L){if(n&&n+adv(c,v)>max)nl();put(c)}continue}
  if(n&&(CLOSE.includes(w)?n+a>max+1.3:n+a+(OPEN.includes(w)?1:0)>max))nl();put(w)}
 return o.filter(l=>l.length)}
const wide=(r,v)=>Math.max(...r.map(l=>{const[c,n]=l[l.length-1];return n+adv(c,v)}));
function glyph(x,c,X,Y,f,v,F){if(c===" "||c==="\u3000")return;const a=adv(c,v)*f;x.font=F(f,isL(c));
 const m=x.measureText(c),cx=(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,cy=(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2;
 if(isL(c))return v?x.fillText(c,X+f/2-cx,Y+.82*f):x.fillText(c,X,Y+.86*f);
 if(a===f&&!(v&&TURN.includes(c)))return x.fillText(c,X,Y+.88*f);
 if(!v)return x.fillText(c,X+a/2-cx,Y+.88*f);
 if(TURN.includes(c)){x.save();x.translate(X+f/2,Y+a/2);x.rotate(Math.PI/2);x.fillText(c,-cx,.38*f);x.restore();return}
 x.fillText(c,X+("，。、".includes(c)?.8:.5)*f-cx,Y+("，。、".includes(c)?.2*f:a/2)-cy)}
function fit(t,v,f){const IN=860,lh=f*1.5;let R,H;if(v){const n=Math.floor((IN+lh-f)/lh),long=Math.max(...t.split("\n").map(l=>[...l].reduce((s,c)=>s+adv(c,v),0)));let k=Math.max(4,long<=8?long:4);while((R=rows(t,k,v)).length>n&&k<60)k++;H=R.length>n?1e9:Math.max(wide(R,v)*f,420)}else{const m=IN/f-(IN/f>8?1.3:0),P=t.split("\n");R=rows(t,m,v);H=R.length*lh-lh+f*1.1;
  /* a line typed as one line stays one line, if the writing can still be large */
  if(P.length>1&&P.some(l=>rows(l,m,v).length>1&&wide(rows(l,99,v),v)<=11))H=1e9}return{f,lh,R,H,ok:H<=(f>72?1040:1500)}}
function best(t,v){for(let f=132;;f-=4){const z=fit(t,v,f);if(z.ok||f<=52)return z}}
function picture({f,lh,R,H},pen,v){const W=1080,cv=document.createElement("canvas"),x=cv.getContext("2d"),F=(s,l)=>`${s}px ${l?"":`"m-${pen}",`}"x-${pen}","PingFang SC","Noto Serif SC",serif`,T=110;cv.width=W;cv.height=Math.round(T+H+194);
 x.fillStyle="#FBF6EA";x.fillRect(0,0,W,cv.height);x.strokeStyle="#9B2A1F";x.lineWidth=8;const h=T+H+36;x.strokeRect(40,40,W-80,h-4);x.lineWidth=2;x.strokeRect(54,54,W-108,h-32);x.textAlign="left";x.textBaseline="alphabetic";x.fillStyle="#1C1512";
 if(v){const w=(R.length-1)*lh+f,r=(W+w)/2;R.forEach((l,i)=>l.forEach(([c,n])=>glyph(x,c,r-f-i*lh,T+n*f,f,true,F)))}else{const w=wide(R,v)*f,X=(W-w)/2;R.forEach((l,i)=>l.forEach(([c,n])=>glyph(x,c,X+n*f,T+i*lh,f,false,F)))}
 x.textAlign="center";const s='"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';x.font="600 32px "+s;x.fillText(PENS[pen].zh+"手书",W/2,cv.height-74);x.font="500 25px "+s;x.fillText(URL_.replace(/^https:\/\/|\/$/g,""),W/2,cv.height-34);return cv}
