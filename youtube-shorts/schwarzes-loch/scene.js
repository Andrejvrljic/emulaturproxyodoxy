
let TL,gl,prog,U,gc,cv,x,A,ac,loopC,FR=0; const WW=1080,HH=1920,GW=720,GH=1280,TAU=Math.PI*2;const YEL='#FFD43B',PAPER='#F3F7F2';
const cl01=v=>Math.max(0,Math.min(1,v)), ss=(a,b,v)=>{v=cl01((v-a)/(b-a));return v*v*(3-2*v)}, mix=(a,b,t)=>a+(b-a)*t;
const back=v=>{v=cl01(v);const c=1.5;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function pchip(K){const n=K.length,h=[],d=[],m=[];for(let i=0;i<n-1;i++){h[i]=K[i+1][0]-K[i][0];d[i]=(K[i+1][1]-K[i][1])/h[i]}
 m[0]=d[0];m[n-1]=0;for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]);
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const s=(t-K[i][0])/h[i],s2=s*s,s3=s2*s;
 return (2*s3-3*s2+1)*K[i][1]+(s3-2*s2+s)*h[i]*m[i]+(-2*s3+3*s2)*K[i+1][1]+(s3-s2)*h[i]*m[i+1]}}

let C={},F={};
function cue(seg,re){return TL.words.find(w=>w.seg===seg&&re.test(w.w)).s}
function font(c,s,w,st){c.font=`${w} ${s}px BG`;c.fontStretch=st||'normal';c.letterSpacing=(s>60?-s*.02:0)+'px'}
function txt(s,X,Y,size,w,col,al,st,a){x.save();x.globalAlpha*=a??1;font(x,size,w,st);x.textAlign=al||'left';x.textBaseline='alphabetic';x.fillStyle=col;x.shadowColor='rgba(0,8,16,.65)';x.shadowBlur=size*.22;x.fillText(s,X,Y);x.restore()}
function chunks(){if(chunks.c)return chunks.c;const out=[];let cur=[];font(x,86,800);const flush=()=>{if(cur.length)out.push(cur);cur=[]};
 for(const w of TL.words){if(cur.length&&(cur[0].seg!==w.seg||x.measureText(cur.map(a=>a.w).join(' ')+' '+w.w).width>800||cur.length>=4))flush();cur.push(w);if(/[.?:,]$/.test(w.w))flush()}flush();return chunks.c=out}
function captions(t){const cs=chunks();let i=cs.findIndex((c,k)=>t>=c[0].s-.07&&t<Math.min(cs[k+1]?cs[k+1][0].s-.04:1e9,c[c.length-1].e+.35));if(i<0)return;const c=cs[i];const age=t-c[0].s+.04;let size=86;font(x,size,800);const ws=c.map(w=>w.w);let W=x.measureText(ws.join(' ')).width;if(W>840){size*=840/W;font(x,size,800);W=x.measureText(ws.join(' ')).width}
 x.save();const s=i===0?1.06:.9+.1*back(age/.18);x.globalAlpha=i===0?1:cl01(age/.07);x.translate(540,1400);x.scale(s,s);x.textAlign='left';x.lineJoin='round';let X=-W/2;const sp=x.measureText(' ').width;
 for(const w of c){const on=t>=w.s-.03&&t<w.e+.02;font(x,size,800);x.strokeStyle='rgba(0,10,18,.8)';x.lineWidth=16;x.strokeText(w.w,X,0);x.fillStyle=on?YEL:PAPER;x.fillText(w.w,X,0);X+=x.measureText(w.w).width+sp}x.restore()}
function rr(c,a,b,w,h,r){c.beginPath();c.roundRect(a,b,w,h,r)}

async function init(){
 TL=await (await fetch('timeline.json')).json();const f=new FontFace('BG','url(font.woff2)',{weight:'200 800',stretch:'75% 100%'});await f.load();document.fonts.add(f);const S=TL.seg;
 C={a2:S.a2[0],b:S.b1[0],mio:cue('b1',/^4/),bEnd:S.b1[1],c:S.c1[0],slow:cue('c1',/langsamer/),red:cue('c1',/rot/),stop:cue('c1',/stehen/),cEnd:S.c1[1],d:S.d1[0],cross:cue('d2',/jetzt/),nix:cue('d2',/nichts/),e:S.e1[0],light:cue('e1',/Licht/),left:cue('e1',/Dir/),eEnd:S.e1[1],f:S.f1[0],pull:cue('f1',/lang/),noodle:cue('f1',/Spag/),fEnd:S.f1[1],g:S.g1[0],mid:cue('g1',/Mitte/),who:cue('g1',/Wer/),self:cue('g1',/selbst/),end:TL.dur};
 F.D=pchip([[0,18.5],[C.a2,16],[C.b,13],[C.c-.12,11.6],[C.end,11.6]]);F.D2=pchip([[C.d-.12,8.5],[C.cross-.45,3.3],[C.cross,2.2],[C.end,2.2]]);
 F.km=pchip([[0,101],[C.b,69],[C.c,58],[C.cEnd,40],[C.cross,12.7],[C.e,11.2],[C.eEnd,5.2],[C.pull,.95],[C.fEnd,.02],[C.g,0],[C.end,0]]);
 gc=document.createElement('canvas');gc.width=GW;gc.height=GH;gl=gc.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});const src=await (await fetch('shader.glsl')).text();
 const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};prog=gl.createProgram();gl.attachShader(prog,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(prog,mk(gl.FRAGMENT_SHADER,src));gl.linkProgram(prog);gl.useProgram(prog);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);U=n=>gl.getUniformLocation(prog,n);
 cv=document.getElementById('c');x=cv.getContext('2d');A=document.createElement('canvas');A.width=420;A.height=560;ac=A.getContext('2d');
 loopC=document.createElement('canvas');loopC.width=WW;loopC.height=HH;frame(0,'loop');loopC.getContext('2d').drawImage(cv,0,0);
}
/* astronaut on its own canvas, origin = chest */
function astro(t,lit,tint,ta,fl){const c=ac;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,420,560);c.translate(210,250);c.lineCap='round';c.lineJoin='round';const s=(k,p=0)=>Math.sin(t*k+p)*fl;
 const limb=(pts,w,col)=>{for(const[lw,cc]of[[w+7,'#5e3b06'],[w,col]]){c.strokeStyle=cc;c.lineWidth=lw;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}};
 c.fillStyle='#3c4650';rr(c,-66,-62,132,118,26);c.fill();c.fillStyle='#59656f';rr(c,-60,-58,120,108,22);c.fill();
 const arm=(q,p)=>{const el=[q*(92+8*s(1.7,p)),-2-34*s(1.3,p)],ha=[el[0]+q*(34+10*s(2.1,p)),el[1]-46-26*s(1.9,p+1)];limb([[q*46,-26],el,ha],33,'#f3b81f');c.fillStyle='#e9eef0';c.strokeStyle='#5e3b06';c.lineWidth=4;c.beginPath();c.arc(ha[0],ha[1],19,0,TAU);c.fill();c.stroke();limb([[mix(el[0],ha[0],.52),mix(el[1],ha[1],.52)],[mix(el[0],ha[0],.56),mix(el[1],ha[1],.56)]],33,'#d3dade')};
 const leg=(q,p)=>{const kn=[q*(34+12*s(1.2,p)),112+8*s(1.6,p)],ft=[kn[0]+q*(6+16*s(1.5,p+2)),kn[1]+72-10*Math.abs(s(1.5,p))];limb([[q*25,54],kn,ft],39,'#eaad18');limb([[ft[0],ft[1]],[ft[0]+q*13,ft[1]+9]],34,'#e9eef0');limb([[kn[0]-3,kn[1]],[kn[0]+3,kn[1]]],36,'#d3dade')};
 leg(-1,.4);leg(1,2.2);arm(-1,0);arm(1,2.6);
 c.fillStyle='#5e3b06';rr(c,-57,-52,114,126,34);c.fill();let g=c.createLinearGradient(-50,-50,50,70);g.addColorStop(0,'#ffd957');g.addColorStop(1,'#e29c12');c.fillStyle=g;rr(c,-53,-48,106,118,31);c.fill();
 c.fillStyle='#e9eef0';rr(c,-28,-8,56,34,8);c.fill();['#ef5a3c','#38b6a5','#35424c'].forEach((k,i)=>{c.fillStyle=k;c.beginPath();c.arc(-15+i*15,9,5,0,TAU);c.fill()});c.fillStyle='#c98a0e';c.fillRect(-53,44,106,8);
 c.fillStyle='#5e3b06';c.beginPath();c.arc(0,-92,60,0,TAU);c.fill();c.fillStyle='#f4f6f4';c.beginPath();c.arc(0,-92,56,0,TAU);c.fill();c.fillStyle='#2b2230';c.beginPath();c.ellipse(0,-90,45,38,0,0,TAU);c.fill();
 g=c.createLinearGradient(0,-128,0,-52);g.addColorStop(0,'#1a1526');g.addColorStop(.55,'#3a2540');g.addColorStop(1,'#c4551c');c.fillStyle=g;c.beginPath();c.ellipse(0,-90,41,34,0,0,TAU);c.fill();c.strokeStyle='#ffd9a0';c.lineWidth=5;c.beginPath();c.ellipse(4,-76,24,6,.05,0,TAU);c.stroke();c.fillStyle='#000';c.beginPath();c.arc(4,-78,9,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;c.beginPath();c.ellipse(0,-90,33,27,0,Math.PI*1.12,Math.PI*1.42);c.stroke();
 c.globalCompositeOperation='source-atop';g=c.createLinearGradient(0,-150,0,210);g.addColorStop(0,`rgba(12,8,30,${.62*(1-lit)})`);g.addColorStop(.6,`rgba(12,8,30,${.45*(1-lit)})`);g.addColorStop(1,`rgba(255,120,30,${.10})`);c.fillStyle=g;c.fillRect(-210,-250,420,560);
 if(ta>0){c.globalCompositeOperation='source-atop';c.globalAlpha=ta;c.fillStyle=tint;c.fillRect(-210,-250,420,560)}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
function put(X,Y,s,rot,al){x.save();x.globalAlpha=al;x.translate(X,Y);x.rotate(rot);x.scale(s,s);x.drawImage(A,-210,-250);x.restore()}
function num(v){return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function dist(t,a){let v=F.km(t),s,u;if(v>=1){s=v.toFixed(1).replace('.',',');u='Mio. km'}else{s=num(Math.round(v*1e6/100)*100);u='km'}x.save();x.globalAlpha=a;font(x,112,800,'semi-condensed');x.fontStretch='semi-condensed';const w=x.measureText(s).width;txt(s,70,300,112,800,PAPER,'left','semi-condensed');txt(u,70+w+16,300,46,700,PAPER,'left','normal',.85);txt('bis zur Mitte',72,348,34,600,PAPER,'left','normal',.7);x.restore()}
function label(s,a){if(a>0)txt(s,1010,296,44,700,YEL,'right','normal',a)}
function bhDraw(o){const u=(n,...a)=>gl['uniform'+a.length+'f'](U(n),...a);u('R',GW,GH);for(const k of['T','mode','D','el','roll','foc','cy','edge','band','blue','bright'])u(k,o[k]??0);u('shift',o.sx||0,o.sy||0);gl.drawArrays(gl.TRIANGLES,0,3);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(gc,0,0,WW,HH)}
function frame(t,solo){
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,WW,HH);
 const out=t>=C.c-.12&&t<C.d-.12,ins=t>=C.cross;const T0=t+20;
 if(t<C.c-.12){bhDraw({T:T0,mode:0,D:F.D(t),el:.17+.012*t,roll:-.24+.018*t,foc:1.0,cy:.40});
  // suns streaming in
  const sa=ss(C.b-.1,C.b+.3,t)*(1-ss(C.bEnd,C.bEnd+.25,t));if(sa>0){x.save();x.globalCompositeOperation='lighter';for(let i=0;i<260;i++){const sp=.55+.5*rnd(i),q=((t-C.b)*sp+rnd(i+9)+1)%1,r=mix(1000,60,Math.pow(q,1.5)),an=rnd(i+3)*TAU+q*q*4.2;const X=540+Math.cos(an)*r,Y=768+Math.sin(an)*r*.62,s=(3+9*rnd(i+5))*(1-.6*q);x.globalAlpha=sa*Math.min(1,q*5)*(1-ss(.85,1,q));const g=x.createRadialGradient(X,Y,0,X,Y,s*2.6);g.addColorStop(0,'#fffbe0');g.addColorStop(.35,'#ffc93a');g.addColorStop(1,'rgba(255,120,0,0)');x.fillStyle=g;x.fillRect(X-s*3,Y-s*3,s*6,s*6)}x.restore();
   const n=Math.round(4e6*Math.pow(ss(C.b,C.mio+.25,t),2.4));x.save();x.translate(540,480);txt(num(Math.max(1,n)),0,0,176,800,PAPER,'center','semi-condensed',sa);txt('Sonnen',0,66,58,700,YEL,'center','normal',sa);x.restore()}
  astro(t,.75,'#000',0,1);const k=t/(C.c);put(540+40*Math.sin(t*.7),1055-20*k+14*Math.sin(t*1.6),mix(1.12,.86,k),-.32+.16*t,1);
 }else if(out){const q=t-C.c;bhDraw({T:T0,mode:0,D:14,el:.09,roll:.10,foc:1.0,cy:.43,sx:0});
  const path=w=>{const e=1-Math.exp(-w*.95);return[mix(905,690,e),mix(560,792,e),mix(.60,.27,e)]};const sl=ss(C.c,C.stop,t);const [X,Y,s]=path(Math.max(0,q)*1.0);const rd=ss(C.red-.35,C.red+.5,t),fade=1-.42*ss(C.stop,C.cEnd+.3,t);
  for(let i=1;i<9;i++){const w=q-i*.42;if(w<0)break;const[a,b,c]=path(w);astro(C.c+(1-Math.exp(-w*.8))*3,.85,'#ff2a10',rd*.6,1);put(a,b,c,.5+w*0,.16*(1-i/9))}
  astro(C.c+(1-Math.exp(-q*.8))*3,.9,'#e0200a',rd*.68,1);put(X,Y,s,.5,fade);
  // clock
  const a=ss(C.c+.5,C.c+.9,t),cx0=830,cy0=1100,R0=112;x.save();x.globalAlpha=a;x.fillStyle='rgba(8,6,14,.72)';x.strokeStyle=PAPER;x.lineWidth=9;x.beginPath();x.arc(cx0,cy0,R0,0,TAU);x.fill();x.stroke();for(let i=0;i<12;i++){const an=i*TAU/12;x.lineWidth=i%3?4:8;x.beginPath();x.moveTo(cx0+Math.cos(an)*(R0-24),cy0+Math.sin(an)*(R0-24));x.lineTo(cx0+Math.cos(an)*(R0-12),cy0+Math.sin(an)*(R0-12));x.stroke()}
  const ph=6.4*(1-Math.exp(-Math.max(0,q)*.75))/(1);const h=(ang,l,w,col)=>{x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(cx0,cy0);x.lineTo(cx0+Math.sin(ang)*l,cy0-Math.cos(ang)*l);x.stroke()};h(ph*TAU/12+1,52,11,PAPER);h(ph*TAU,82,7,rd>.5?'#ff5a3a':YEL);x.fillStyle=PAPER;x.beginPath();x.arc(cx0,cy0,9,0,TAU);x.fill();txt('deine Uhr',cx0,cy0+R0+54,40,700,PAPER,'center','normal',a);x.restore();
 }else if(!ins){bhDraw({T:T0,mode:0,D:F.D2(t),el:.15,roll:-.12,foc:1.0,cy:.42});const k=ss(C.d,C.cross,t);astro(t,.75,'#000',0,1);put(540+20*Math.sin(t),1130-60*k,mix(.9,1.0,k),-.12+.1*Math.sin(t*.9),1);
 }else{
  const bnd=ss(C.f-.6,C.noodle+.2,t),dead=ss(C.fEnd+.05,C.g+.45,t);const ed=mix(.02,.19,ss(C.cross,C.cross+1.2,t))*(1-bnd)+bnd*.0;
  bhDraw({T:T0,mode:1,cy:mix(.5,.42,bnd),edge:ed,band:bnd,blue:ss(C.e,C.f,t),bright:(1-dead)*(1+.9*bnd)});
  const st=ss(C.pull-.45,C.noodle+.42,t),suck=ss(C.fEnd+.12,C.g+.5,t);
  if(suck<1){astro(t,.8,'#5b7cff',.10+.12*bnd,1-.7*st);
   if(st<=0){put(540+14*Math.sin(t*.9),900+16*Math.sin(t*1.3),mix(.98,.9,ss(C.cross,C.f,t)),.10*Math.sin(t*.8),1)}
   else{const top=mix(690,330,st),N=140,L=mix(500,1330,Math.pow(st,1.15));const wd=mix(.9,.15,Math.pow(st,.75));const Yc=v=>{const u=Math.pow(v,mix(1,1.9,st));return top+u*L};x.save();x.globalAlpha=1-ss(.75,1,suck);for(let i=0;i<N;i++){const v=i/N,v2=(i+1)/N;let y0=Yc(v),y1=Yc(v2);y0=mix(y0,806,suck);y1=mix(y1,806,suck);const w=420*wd*(1-.45*st*v)*(1-suck*.9),wob=22*st*Math.sin(v*9-t*7)*(1-suck);x.drawImage(A,0,v*560,420,560/N+.8,540-w/2+wob,y0,w,y1-y0+1.2)}x.restore()}}
  // light beams that fall back
  const la=ss(C.light-.2,C.light+.15,t)*(1-ss(C.left-.1,C.left+.25,t));if(la>0){x.save();x.globalCompositeOperation='lighter';x.lineCap='round';for(let i=-4;i<=4;i++){if(!i)continue;const g=ss(0,1.05,t-C.light+.2-Math.abs(i)*.03);for(const[w,o]of[[16,.13],[5,.85]]){x.strokeStyle=`rgba(255,236,150,${o*la})`;x.lineWidth=w;x.beginPath();for(let k=0;k<=40*g;k++){const v=k/40,X=540+i*22+i*v*92,Y=800-(330-28*Math.abs(i))*4*v*(1-v)*1.0+v*v*620;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}}x.restore()}
  // countdown
  const ca=ss(C.left,C.left+.25,t)*(1-ss(C.fEnd,C.fEnd+.2,t));if(ca>0){const p=cl01((t-C.left-.9)/(C.noodle-C.left-.9));const v=66*Math.pow(1-p,1.35);const s=v>10?Math.round(v)+' s':Math.max(.1,v).toFixed(1).replace('.',',')+' s';const mv=ss(C.eEnd,C.f,t);txt(s,mix(540,1010,mv),mix(560,310,mv),mix(230,120,mv),800,v<10?'#FF6A3D':PAPER,mv>.5?'right':'center','semi-condensed',ca*(mv>.35&&mv<.65?0:1));}
  // centre
  const m=ss(C.g+.1,C.mid,t);if(m>0){const pu=1+.18*Math.sin(t*6),rad=11*m*pu,ex=ss(C.self,C.end-.02,t);x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(540,806,0,540,806,rad*13);g.addColorStop(0,'rgba(255,246,220,1)');g.addColorStop(.09,'rgba(255,214,120,.9)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.fillRect(340,606,400,400);x.restore();
   for(let k=0;k<4;k++){const q=((t*.55+k/4)%1);x.strokeStyle=`rgba(255,212,59,${.38*(q)*m*(1-ex)})`;x.lineWidth=3;x.beginPath();x.ellipse(540,806,mix(520,12,q),mix(520,12,q),0,0,TAU);x.stroke()}
   const qa=ss(C.mid,C.mid+.2,t)*(1-ss(C.self-.1,C.self+.15,t));txt('?',540,640,mix(200,260,back((t-C.mid)/.4)),800,PAPER,'center','normal',qa);
   if(ex>0&&!solo){x.save();const r=1300*Math.pow(ex,2.2)+rad;x.beginPath();x.arc(540,806,r,0,TAU);x.clip();x.drawImage(loopC,0,0);x.restore();x.strokeStyle=`rgba(255,225,140,${1-ex})`;x.lineWidth=14;x.beginPath();x.arc(540,806,r,0,TAU);x.stroke()}}
 }
 // horizon crossing: thin grid ring sweeps past
 const h=(t-C.cross+.55)/1.1;if(h>0&&h<1){const e=Math.pow(h,2.6);x.save();for(let k=0;k<3;k++){const r=mix(150,1500,e)*(1-k*.05);x.strokeStyle=`rgba(255,212,59,${(.95-.28*k)*(1-ss(.8,1,h))})`;x.lineWidth=(3+16*e)/(1+k);x.beginPath();x.arc(540,800,r,0,TAU);x.stroke()}x.restore();txt('Ereignishorizont',540,Math.max(420,800-mix(150,1500,e)-26),mix(34,72,cl01(e*2)),800,YEL,'center','normal',h<.72?1:1-ss(.72,.9,h))}
 {const g=x.createLinearGradient(0,0,0,480);const k=1-ss(C.self,C.self+.3,t)*0;g.addColorStop(0,`rgba(4,2,10,${.80*k})`);g.addColorStop(.62,`rgba(4,2,10,${.55*k})`);g.addColorStop(1,'rgba(4,2,10,0)');x.fillStyle=g;x.fillRect(0,0,WW,480)}
 if(solo!=='loop'){const lp=solo?0:ss(C.end-.42,C.end-.28,t);dist(lp>=.5?0:t,lp>=.5?ss(.5,1,lp):1-ss(0,.5,lp));}
 label('Sagittarius A*',ss(C.b,C.b+.25,t)*(1-ss(C.c-.3,C.c-.1,t)));label('von außen',out?ss(C.c-.05,C.c+.2,t):0);label('was du erlebst',ss(C.d,C.d+.25,t)*(1-ss(C.e-.2,C.e+.1,t)));
 if(!solo)captions(t);
 const cut=Math.max(1-Math.abs(t-(C.c-.12))/.10,1-Math.abs(t-(C.d-.12))/.10);if(cut>0){x.globalAlpha=cut*.55;x.fillStyle='#ffe9b8';x.fillRect(0,0,WW,HH);x.globalAlpha=1}
}
