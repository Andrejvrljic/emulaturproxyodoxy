let TL,MAL,gl,prog,U,gc,cv,x,cl,cx,sm,sx; const WW=1080,HH=1920,TAU=Math.PI*2;
const YEL='#FFD43B',PAPER='#F3F7F2';
const cl01=v=>Math.max(0,Math.min(1,v)), ss=(a,b,v)=>{v=cl01((v-a)/(b-a));return v*v*(3-2*v)}, mix=(a,b,t)=>a+(b-a)*t;
const back=v=>{v=cl01(v);const c=1.5;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function pchip(K){const n=K.length,h=[],d=[],m=[];for(let i=0;i<n-1;i++){h[i]=K[i+1][0]-K[i][0];d[i]=(K[i+1][1]-K[i][1])/h[i]}
 m[0]=d[0];m[n-1]=0;for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]);
 return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const s=(t-K[i][0])/h[i],s2=s*s,s3=s2*s;
 return (2*s3-3*s2+1)*K[i][1]+(s3-2*s2+s)*h[i]*m[i]+(-2*s3+3*s2)*K[i+1][1]+(s3-s2)*h[i]*m[i+1]}}
let C={},depthF,camF;
function cue(seg,re){return TL.words.find(w=>w.seg===seg&&re.test(w.w)).s}
async function init(){
 TL=await (await fetch('timeline.json')).json();MAL=await (await fetch('mallorca.json')).json();
 const f=new FontFace('BG','url(font.woff2)',{weight:'200 800',stretch:'75% 100%'});await f.load();document.fonts.add(f);
 const S=TL.seg;
 C={dark:cue('s2a',/stock/),glow:S.s2b[0],three:cue('s2c',/drei/),threeEnd:S.s2c[1],vent:S.s3a[0],hot:cue('s3a',/400/),noboil:S.s3b[0],press:cue('s3b',/Druck/),ventEnd:S.s3b[1],
  fall:S.s4a[0],land:S.s4a[1],men:S.s4b[0],pct:cue('s4b',/höchstens/),mal:S.s4c[0],malw:cue('s4c',/Mallorca/),rest:S.s5[0],never:cue('s5',/Den/),end:TL.dur};
 depthF=pchip([[0,2],[S.s1[1]*.5,320],[S.s1[1],880],[S.s2a[0]+.3,1000],[C.dark,1060],[C.glow,1150],[C.threeEnd,2050],[C.vent+1.3,2490],[C.ventEnd,2500],[C.fall-.25,2900],[mix(C.fall,C.land,.6),8900],[C.land-.1,10935],[C.end,10935]]);
 camF=pchip([[0,0],[1.2,.35],[S.s1[1],3.6],[C.dark,4.6],[C.glow,4.9],[C.threeEnd,6.1],[C.vent+1.3,7.6],[C.ventEnd,7.65],[C.fall-.25,8.2],[mix(C.fall,C.land,.6),17],[C.land-.1,20],[C.end,20.01]]);
 gc=document.createElement('canvas');gc.width=WW;gc.height=HH;gl=gc.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});
 const src=await (await fetch('shader.glsl')).text();const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 prog=gl.createProgram();gl.attachShader(prog,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(prog,mk(gl.FRAGMENT_SHADER,src));gl.linkProgram(prog);gl.useProgram(prog);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U=n=>gl.getUniformLocation(prog,n);
 cv=document.getElementById('c');x=cv.getContext('2d');const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 cl=mkc(WW,HH);cx=cl.getContext('2d');sm=mkc(WW/4,HH/4);sx=sm.getContext('2d');
}
function font(c,s,w,st){c.font=`${w} ${s}px BG`;c.fontStretch=st||'normal';c.letterSpacing=(s>60?-s*.02:0)+'px'}
/* ---------- creatures (drawn on glow layer) ---------- */
function jelly(c,X,Y,s,t,a,h1,h2){c.save();c.translate(X,Y);c.rotate(.16*Math.sin(t*.5));c.scale(s,s);c.globalAlpha=a;const pu=.5+.5*Math.sin(t*2.1),w=120*(1-.13*pu),h=128*(1+.12*pu);
 for(let i=0;i<11;i++){const u=i/10-.5,L=430+120*rnd(i);c.beginPath();for(let k=0;k<=30;k++){const v=k/30,px=u*2*w*.9*(1-.25*v)+Math.sin(v*6-t*2.1+i*.9)*26*v,py=8+v*L*(1-.05*pu);k?c.lineTo(px,py):c.moveTo(px,py)}
  const g=c.createLinearGradient(0,0,0,L);g.addColorStop(0,`hsla(${h2},95%,72%,.8)`);g.addColorStop(1,`hsla(${h1},95%,60%,0)`);c.strokeStyle=g;c.lineWidth=2.2;c.stroke()}
 for(let i=0;i<4;i++){const u=(i-1.5)*26;c.beginPath();for(let k=0;k<=26;k++){const v=k/26,b=13*(1-v)*(1+.6*Math.sin(v*22-t*3+i));const px=u*(1-.3*v)+Math.sin(v*5-t*1.8+i)*22*v+b;c.lineTo(px,v*270)}for(let k=26;k>=0;k--){const v=k/26,b=13*(1-v)*(1+.6*Math.sin(v*22-t*3+i+2));c.lineTo(u*(1-.3*v)+Math.sin(v*5-t*1.8+i)*22*v-b,v*270)}
  const g=c.createLinearGradient(0,0,0,270);g.addColorStop(0,`hsla(${h2},90%,76%,.55)`);g.addColorStop(1,`hsla(${h2},90%,60%,0)`);c.fillStyle=g;c.fill()}
 const bell=()=>{c.beginPath();c.moveTo(-w,10);c.bezierCurveTo(-w*1.12,-h*.75,-w*.55,-h,0,-h);c.bezierCurveTo(w*.55,-h,w*1.12,-h*.75,w,10);for(let i=8;i>=0;i--){const a0=-w+(2*w)*i/8;if(i<8)c.quadraticCurveTo(a0+w/8,24+7*pu,a0,10)}c.closePath()};
 bell();let g=c.createRadialGradient(0,-h*.25,8,0,-h*.3,w*1.25);g.addColorStop(0,`hsla(${h2},95%,80%,.62)`);g.addColorStop(.45,`hsla(${h1},90%,55%,.22)`);g.addColorStop(1,`hsla(${h1},95%,66%,.75)`);c.fillStyle=g;c.fill();c.lineWidth=2.5;c.strokeStyle=`hsla(${h1},100%,84%,.9)`;c.stroke();
 for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(0,-h*.97);c.quadraticCurveTo(i*w*.27,-h*.7,i*w*.235,8);c.lineWidth=1.4;c.strokeStyle=`hsla(${h1},100%,82%,.35)`;c.stroke()}
 for(let i=0;i<9;i++){c.beginPath();c.arc(-w+(2*w)*i/8,12,4+1.5*Math.sin(t*5+i),0,TAU);c.fillStyle=`hsla(${h2},100%,86%,1)`;c.fill()}c.restore()}
function comb(c,X,Y,s,t,a){c.save();c.translate(X,Y);c.rotate(-.35+.12*Math.sin(t*.7));c.scale(s,s);c.globalAlpha=a;const g=c.createRadialGradient(0,0,10,0,0,120);g.addColorStop(0,'rgba(120,190,255,.10)');g.addColorStop(1,'rgba(150,215,255,.42)');
 c.beginPath();c.ellipse(0,0,62,105,0,0,TAU);c.fillStyle=g;c.fill();c.strokeStyle='rgba(190,235,255,.75)';c.lineWidth=1.8;c.stroke();
 for(let r=-2;r<=2;r++)for(let k=0;k<30;k++){const v=(k/29-.5)*1.72,xx=r*27*Math.sqrt(Math.max(0,1-v*v*1.1)),yy=v*100;const hue=((k*17-t*260+r*30)%360+360)%360;c.fillStyle=`hsla(${hue},100%,68%,.95)`;c.fillRect(xx-6*(1-Math.abs(r)*.22),yy-1.4,12*(1-Math.abs(r)*.22),2.8)}
 for(const q of[-1,1]){c.beginPath();for(let k=0;k<=40;k++){const v=k/40;c.lineTo(q*(20+60*v)+Math.sin(v*8-t*2+q)*22*v,80+v*330)}c.strokeStyle='rgba(160,220,255,.45)';c.lineWidth=1.5;c.stroke()}c.restore()}
function siph(c,t,a,rev,ox,oy){c.save();c.globalAlpha=a;const N=80;let P=[];for(let k=0;k<N;k++){const v=k/N;P.push([ox-30+v*660+40*Math.sin(v*5+t*.5),oy+150*Math.sin(v*5.2+t*.45+1)-v*110])}
 const n=Math.floor(N*rev);for(let k=0;k<n;k++){const[p,q]=P[k],pl=.55+.45*Math.sin(k*.45-t*5);const r=k>N-14?11:5.2;c.beginPath();c.arc(p,q,r*(.8+.3*pl),0,TAU);c.fillStyle=k>N-14?`rgba(150,225,255,${.35+.45*pl})`:`rgba(255,${120+80*pl},70,${.45+.55*pl})`;c.fill();
  if(k%2===0&&k<N-14){c.beginPath();c.moveTo(p,q);for(let j=1;j<=8;j++)c.lineTo(p+Math.sin(j*.6-t*1.6+k*.4)*9*j/8,q+j*(10+5*rnd(k)));c.strokeStyle=`rgba(255,150,90,${.18+.2*pl})`;c.lineWidth=1.6;c.stroke()}}c.restore()}
function fishPath(c){c.beginPath();c.moveTo(62,0);c.bezierCurveTo(40,-26,-10,-28,-46,-6);c.lineTo(-72,-24);c.quadraticCurveTo(-62,0,-72,24);c.lineTo(-46,6);c.bezierCurveTo(-10,28,40,26,62,0);c.closePath()}
function lantern(c,X,Y,s,t,a,i,dir){c.save();c.translate(X,Y);c.scale(s*dir,s);c.rotate(.06*Math.sin(t*3+i));c.globalAlpha=a;fishPath(c);const g=c.createLinearGradient(0,-26,0,26);g.addColorStop(0,'rgba(20,50,90,.55)');g.addColorStop(1,'rgba(60,160,210,.5)');c.fillStyle=g;c.fill();c.strokeStyle='rgba(120,220,255,.55)';c.lineWidth=1.4;c.stroke();
 for(let k=0;k<9;k++){c.beginPath();c.arc(44-k*10.5,13-Math.abs(k-3)*1.3,2.8,0,TAU);c.fillStyle=`rgba(150,255,235,${.6+.4*Math.sin(t*6+k+i)})`;c.fill()}c.beginPath();c.arc(42,-5,5.5,0,TAU);c.fillStyle='rgba(215,255,250,.95)';c.fill();c.beginPath();c.arc(43,-5,2.6,0,TAU);c.fillStyle='#02121c';c.fill();c.restore()}
function angler(c,X,Y,s,t,lure,body){c.save();c.translate(X,Y+10*Math.sin(t*1.1));c.scale(s,s);const lx=-205+8*Math.sin(t*1.7),ly=-120+8*Math.cos(t*1.3);
 if(body>0){c.globalAlpha=body;const lg=(r,a1)=>{const g=c.createRadialGradient(lx,ly,10,lx,ly,r);g.addColorStop(0,`rgba(150,255,225,${a1})`);g.addColorStop(.45,`rgba(38,120,120,${a1*.6})`);g.addColorStop(1,'rgba(4,14,22,.0)');return g};
  const op=9+7*Math.sin(t*1.4);
  c.beginPath();c.moveTo(-120,-22-op*.4);c.bezierCurveTo(-95,-95,-20,-128,50,-100);c.bezierCurveTo(110,-76,150,-40,178,-14);c.lineTo(236,-62);c.quadraticCurveTo(222,0,240,56);c.lineTo(178,14);c.bezierCurveTo(140,72,60,116,-20,104);c.bezierCurveTo(-90,96,-140,66,-146,30+op);c.quadraticCurveTo(-90,56+op,-42,14);c.quadraticCurveTo(-80,-6,-120,-22-op*.4);c.closePath();c.fillStyle='rgba(6,16,24,.96)';c.globalCompositeOperation='source-over';c.fill();c.fillStyle=lg(430,.62);c.fill();c.strokeStyle=lg(470,.95);c.lineWidth=3;c.stroke();
  for(let i=0;i<8;i++){const v=i/7,bx=mix(-116,-52,v),by=mix(-22-op*.4,6,v);c.beginPath();c.moveTo(bx-5,by-2);c.lineTo(bx-3,by+(30-16*v)*(.7+.5*rnd(i)));c.lineTo(bx+5,by+2);c.fillStyle='rgba(205,255,240,.85)';c.fill();const ax=mix(-140,-56,v),ay=mix(32,28,v)+op+14*Math.sin(v*Math.PI);c.beginPath();c.moveTo(ax-5,ay+2);c.lineTo(ax+1,ay-(36-18*v)*(.7+.5*rnd(i+9)));c.lineTo(ax+6,ay+2);c.fill()}
  c.beginPath();c.arc(-62,-52,11,0,TAU);c.fillStyle='rgba(190,255,235,.9)';c.fill();c.beginPath();c.arc(-64,-52,5,0,TAU);c.fillStyle='#02090d';c.fill();
  c.beginPath();c.moveTo(30,10);c.quadraticCurveTo(80,20+12*Math.sin(t*4),92,54);c.quadraticCurveTo(50,56,24,30);c.fillStyle=lg(420,.5);c.fill();c.strokeStyle=lg(450,.7);c.stroke();
  for(let i=0;i<26;i++){c.beginPath();c.arc(-20+170*rnd(i+40)-20,-70+130*rnd(i+70),2+2*rnd(i),0,TAU);c.fillStyle=lg(400,.5);c.fill()}
  c.beginPath();c.moveTo(-30,-112);c.bezierCurveTo(-70,-210,-160,-225,lx,ly);c.strokeStyle='rgba(120,225,205,.7)';c.lineWidth=3.5;c.stroke()}
 c.globalAlpha=lure;const g=c.createRadialGradient(lx,ly,0,lx,ly,95);g.addColorStop(0,'rgba(225,255,245,1)');g.addColorStop(.14,'rgba(140,255,220,.9)');g.addColorStop(1,'rgba(40,200,170,0)');c.fillStyle=g;c.beginPath();c.arc(lx,ly,95,0,TAU);c.fill();c.restore()}
/* ---------- submarine ---------- */
function drawSub(X,Y,s,t,lamp,amb,warm){x.save();x.translate(X,Y);x.rotate(.035*Math.sin(t*1.2));x.scale(s,s);const k=amb;const sh=(r,g,b)=>`rgb(${r*k|0},${g*k|0},${b*k|0})`;
 x.fillStyle=sh(70,78,84);x.fillRect(-92,58,184,11);x.fillRect(-70,40,9,24);x.fillRect(61,40,9,24);
 x.fillStyle=sh(196,120,18);rr(-112,-26,40,50,12);x.fill();rr(72,-26,40,50,12);x.fill();
 for(const q of[-1,1]){x.fillStyle=sh(52,58,64);const w=13*Math.abs(Math.sin(t*17+q));x.beginPath();x.ellipse(q*121,-1,5,8+w,0,0,TAU);x.fill()}
 let g=x.createLinearGradient(0,-90,0,60);g.addColorStop(0,sh(255,222,92));g.addColorStop(.55,sh(250,178,30));g.addColorStop(1,sh(168,92,12));x.fillStyle=g;rr(-86,-72,172,126,52);x.fill();
 x.fillStyle=sh(214,140,22);rr(-30,-96,60,30,10);x.fill();x.fillStyle=sh(80,88,94);x.fillRect(-4,-124,7,30);
 g=x.createRadialGradient(-14,-22,4,0,-8,54);const v=.30+.7*Math.max(lamp,.25);g.addColorStop(0,`rgba(255,240,190,${.95*v})`);g.addColorStop(.6,`rgba(120,190,190,${.75*v})`);g.addColorStop(1,sh(30,70,86));x.fillStyle=sh(40,52,60);x.beginPath();x.arc(0,-8,53,0,TAU);x.fill();x.fillStyle=g;x.beginPath();x.arc(0,-8,45,0,TAU);x.fill();
 x.fillStyle='rgba(12,24,32,.85)';x.beginPath();x.arc(0,-8,13,0,TAU);x.fill();x.beginPath();x.moveTo(-26,34);x.quadraticCurveTo(-24,6,0,6);x.quadraticCurveTo(24,6,26,34);x.quadraticCurveTo(0,42,-26,34);x.fill();
 x.strokeStyle=`rgba(255,255,255,${.5*k+.1})`;x.lineWidth=4;x.beginPath();x.arc(0,-8,37,Math.PI*1.1,Math.PI*1.45);x.stroke();
 for(const q of[-1,1]){x.fillStyle=sh(60,66,72);rr(q*44-13,48,26,16,5);x.fill();x.fillStyle=lamp>.05?`rgba(255,250,220,${lamp})`:sh(90,90,80);x.beginPath();x.ellipse(q*44,65,11,5,0,0,TAU);x.fill()}
 if(warm>0){x.globalCompositeOperation='source-atop'}x.restore()}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
/* ---------- text ---------- */
function txt(s,X,Y,size,w,col,al,st,a){x.save();x.globalAlpha*=a??1;font(x,size,w,st);x.textAlign=al||'left';x.textBaseline='alphabetic';x.fillStyle=col;x.shadowColor='rgba(0,8,16,.65)';x.shadowBlur=size*.22;x.fillText(s,X,Y);x.restore()}
function chunks(){if(chunks.c)return chunks.c;const out=[];let cur=[];font(x,86,800);const flush=()=>{if(cur.length)out.push(cur);cur=[]};
 for(const w of TL.words){if(cur.length&&(cur[0].seg!==w.seg||x.measureText(cur.map(a=>a.w).join(' ')+' '+w.w).width>800||cur.length>=4))flush();cur.push(w);if(/[.?:,]$/.test(w.w))flush()}flush();return chunks.c=out}
function captions(t){const cs=chunks();let i=cs.findIndex((c,k)=>t>=c[0].s-.04&&t<Math.min(cs[k+1]?cs[k+1][0].s-.04:1e9,c[c.length-1].e+.35));if(i<0)return;const c=cs[i];const age=t-c[0].s+.04;let size=86;font(x,size,800);const ws=c.map(w=>w.w);let W=x.measureText(ws.join(' ')).width;if(W>840){size*=840/W;font(x,size,800);W=x.measureText(ws.join(' ')).width}
 x.save();const s=.9+.1*back(age/.18);x.globalAlpha=cl01(age/.07);x.translate(540,1400);x.scale(s,s);x.textAlign='left';x.lineJoin='round';let X=-W/2;const sp=x.measureText(' ').width;
 for(const w of c){const on=t>=w.s-.03&&t<w.e+.02;font(x,size,800);x.strokeStyle='rgba(0,10,18,.8)';x.lineWidth=16;x.strokeText(w.w,X,0);x.fillStyle=on?YEL:PAPER;x.fillText(w.w,X,0);X+=x.measureText(w.w).width+sp}x.restore()}
function gauge(d,t,a){x.save();x.globalAlpha=a;const s=Math.round(d).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');font(x,118,800,'semi-condensed');txt(s,70,300,118,800,PAPER,'left','semi-condensed');font(x,118,800,'semi-condensed');const w=x.measureText(s).width;txt('m tief',70+w+16,300,46,600,PAPER,'left','normal',.8);
 const X=70,y0=350,y1=1240,c=(y0+y1)/2-60,pp=.55;x.save();x.beginPath();x.rect(50,y0,200,y1-y0);x.clip();const st=100;for(let m=Math.floor((d-1000)/st)*st;m<d+1000;m+=st){if(m<0||m>10935)continue;const Y=c+(m-d)*pp;const big=m%500===0;const f=1-Math.pow(Math.abs(Y-c)/((y1-y0)/2+60),2);x.globalAlpha=a*cl01(f)*.75;x.fillStyle=PAPER;x.fillRect(X,Y-1.5,big?34:18,3);if(big)txt(m.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.'),X+44,Y+8,24,600,PAPER,'left','normal',.85)}x.restore();
 x.fillStyle=YEL;x.beginPath();x.moveTo(X-16,c-12);x.lineTo(X-16,c+12);x.lineTo(X+2,c);x.fill();x.fillRect(X,c-2.5,46,5);x.restore()}
function chip(n,a,y){if(a<=0)return;x.save();x.globalAlpha=a;txt('Fakt '+n,1010,y||300,52,700,YEL,'right');x.restore()}
function src(s,a){if(a>0)txt(s,1010,348,26,500,PAPER,'right','normal',a*.7)}
/* ---------- frame ---------- */
function frame(t){
 const d=depthF(t),cam=camF(t),v=(camF(t+.02)-camF(t-.02))/.04;const s1e=TL.seg.s1[1];
 const Lt=Math.pow(cl01(1-d/1040),1.7)*(t<.5?1:1);
 const vin=ss(C.vent-.25,C.vent+1.5,t),smoke=ss(C.ventEnd+.02,C.fall-.12,t),ventOn=(t>C.vent-.4&&t<C.fall+.12)?1-ss(C.fall-.1,C.fall+.12,t):0;
 const fin=ss(C.land-.75,C.land-.05,t);const zoom=ss(C.men+.25,C.pct+.55,t);
 const off=1-ss(C.dark+.25,C.dark+.32,t)*(1-ss(C.vent-.2,C.vent+.4,t));const fl=(t>C.dark&&t<C.dark+.3)?(Math.sin(t*90)>0?1:.25):1;
 let lamp=off*fl*ss(1.6,3.4,t)*(1-.35*vin*(1-ss(C.fall-.2,C.fall,t)));
 // sub path
 let SX=540+18*Math.sin(t*.8),SY=pchip([[0,560],[1.4,700],[s1e,760],[C.dark,760],[C.glow+1,800],[C.vent,760],[C.vent+1.5,520],[C.ventEnd,500],[C.fall,640],[C.land-.4,700],[C.land+.1,640],[C.men+.2,650],[C.end,650]])(t)+9*Math.sin(t*1.5),SS=pchip([[0,1.25],[s1e,1.1],[C.glow,1.05],[C.glow+1.2,.62],[C.vent,.62],[C.vent+1.5,.8],[C.fall,1],[C.end,1]])(t);
 SX+=pchip([[0,0],[C.glow,0],[C.glow+1.4,-30],[C.vent,-30],[C.vent+1.5,-215],[C.ventEnd,-215],[C.fall,0],[C.end,0]])(t);
 const floorY=mix(.60,.5104,zoom);const zs=Math.pow(2,-zoom*6.7);const shx=v>4?(rnd(Math.floor(t*30))-.5)*Math.min(8,v*.7):0;SX+=shx;
 if(zoom>0){SY=floorY*HH-(floorY*HH-SY)*zs;SS*=zs;SX=540+(SX-540)*zs}
 const u=(n,...a)=>gl['uniform'+a.length+'f'](U(n),...a);
 u('R',WW,HH);u('T',t+3);u('cam',cam);u('L',Lt);u('streak',cl01((v-2.2)/9));u('ventY',(1-vin)*1.0);u('vent',ventOn);u('smoke',smoke);u('floorA',fin);u('zoom',zoom);u('floorY',floorY+(1-fin)*.5);u('sub',SX/HH,SY/HH,lamp);u('dark',Lt>.02?1:.5+.5*off);
 gl.drawArrays(gl.TRIANGLES,0,3);
 x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(gc,0,0);
 // sunlit fish school
 if(Lt>.03){for(let i=0;i<46;i++){const z=.35+.65*rnd(i),X=((rnd(i+50)*1500+t*(70+50*z))%1500)-200+Math.sin(t*1.3+i)*12,Y=700+520*rnd(i+90)+900*(rnd(i+7)>.5?1:0)-cam*HH*.55*z+90*Math.sin(X*.004+i*.02);if(Y<-60||Y>HH+60)continue;x.save();x.translate(X,Y);x.scale(.32*z+.12,.32*z+.12);x.rotate(.1*Math.sin(t*6+i));fishPath(x);x.fillStyle=`rgba(4,44,66,${.75*z*Math.min(1,Lt*2.5)})`;x.fill();x.restore()}}
 // bubbles
 for(let i=0;i<34;i++){const b=i*.12,age=t-b;if(age<0||age>3.2)continue;const X=540+(rnd(i)-.5)*230+20*Math.sin(age*5+i),Y=640-age*330+rnd(i+4)*160;const r=5+16*rnd(i+8);x.beginPath();x.arc(X,Y,r,0,TAU);x.strokeStyle=`rgba(225,252,255,${.75*(1-age/3.2)})`;x.lineWidth=2.4;x.stroke();x.fillStyle=`rgba(200,245,255,${.13*(1-age/3.2)})`;x.fill()}
 // tubeworms at vent
 if(ventOn>0&&vin>.02){x.save();x.globalAlpha=ventOn*(1-smoke);x.translate(0,(1-vin)*HH);for(let i=0;i<34;i++){const left=i<17,bx=left?mix(330,560,rnd(i)):mix(745,1040,rnd(i)),by=1640+70*rnd(i+3),h=95+130*rnd(i+5),sw=14*Math.sin(t*1.5+i),tx=bx+(rnd(i+2)-.5)*50+sw,ty=by-h;const sh=.35+.55*rnd(i+11);x.lineCap='round';x.lineWidth=13;x.strokeStyle=`rgb(${205*sh|0},${190*sh|0},${165*sh|0})`;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(bx,by-h*.6,tx,ty);x.stroke();x.lineWidth=17;x.strokeStyle=`rgb(${(235*sh+20)|0},${46*sh|0},${34*sh|0})`;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+sw*.25,ty-28);x.stroke()}x.restore()}
 // bioluminescence layer
 const gA=(1-ss(C.vent-.35,C.vent+.5,t));const drift=(cam-camF(C.glow))*HH*.16;
 if(t>C.glow-.1&&gA>0){const c=cx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,WW,HH);const on=(k,dd=.7)=>{const q=(t-C.glow-k)/dd;return q<=0?0:ss(0,1,q)*(q<.6?(.75+.25*Math.sin(q*40)):1)};
  const dim=1-.45*ss(C.three-.1,C.three+.4,t)*0;const out=(1-ss(C.vent-.4,C.vent+.4,t))*HH*0;const ex=ss(C.vent-.5,C.vent+.5,t)*700;c.save();c.translate(0,-ex);
  siph(c,t,on(.35),cl01((t-C.glow-.35)/1.6),30,1160-drift*.6);
  for(let i=0;i<9;i++){const z=.5+.6*rnd(i+3);lantern(c,((rnd(i)*900+t*46*z)%1300)-90,1500+260*rnd(i+20)-drift*z,z*.95,t,on(.8+i*.07)*.9,i,1)}
  for(let i=0;i<7;i++){const z=.35+.3*rnd(i+33);lantern(c,1180-((rnd(i+60)*900+t*38)%1300),640+240*rnd(i+25)-drift*z,z,t,on(1+i*.07)*.7,i,-1)}
  comb(c,330,860-drift*.28,.85,t,on(.6));jelly(c,820,880-drift*.42,1.12,t,on(.05,.5),190,315);jelly(c,170,1560-drift*.7,.42,t+2,on(1.1)*.7,210,180);
  const bA=ss(C.glow+2.2,C.glow+3.6,t);angler(c,830,1250-drift*.9+90,.92,t,on(1.5),bA);c.restore();
  sx.clearRect(0,0,270,480);sx.filter='blur(7px)';sx.drawImage(cl,0,0,270,480);sx.filter='none';x.save();x.globalAlpha=gA*dim;x.drawImage(cl,0,0);x.globalCompositeOperation='lighter';x.imageSmoothingQuality='high';x.globalAlpha=gA*dim*.95;x.drawImage(sm,0,0,WW,HH);x.restore()}
 // sub
 const amb=Math.max(.13,Math.min(1,.35*0+Lt*1.2+lamp*.72+.3*vin*ventOn));if(zoom<.96){x.save();x.globalAlpha=(1-ss(.60,.78,zoom))*(1-smoke*(t<C.fall-.1?1:0)*ss(C.ventEnd+.1,C.fall-.3,t))*(t>C.fall-.12&&t<C.fall+.2?ss(C.fall-.1,C.fall+.15,t):1);drawSub(SX,SY,SS,t,lamp,amb,0);x.restore()}
 // fact 1 overlay
 {const a=ss(C.three-.05,C.three+.2,t)*(1-ss(C.vent-.45,C.vent-.1,t));if(a>0){x.save();x.globalAlpha=a;const p=back((t-C.three)/.4);x.translate(585,500);x.scale(.8+.2*p,.8+.2*p);
   for(let i=0;i<4;i++){const X=-285+i*165,l=i<3?ss(C.three+.12+i*.16,C.three+.3+i*.16,t):0;x.save();x.translate(X+38,0);x.scale(.98,.98);if(l>0){x.shadowColor='#4df5e0';x.shadowBlur=46*l}fishPath(x);x.fillStyle=l>0?`rgb(${mix(50,150,l)|0},${mix(66,255,l)|0},${mix(80,236,l)|0})`:'rgb(50,66,80)';x.fill();x.shadowBlur=0;x.beginPath();x.arc(38,-6,5,0,TAU);x.fillStyle='#04202a';x.fill();x.restore()}
   x.restore();}}
 // fact 2 overlay
 {const o=1-ss(C.ventEnd,C.ventEnd+.3,t);const a=ss(C.hot-.05,C.hot+.12,t)*o;if(a>0){const s=.7+.3*back((t-C.hot)/.35);x.save();x.translate(1010,560);x.scale(s,s);txt('400 °C',0,0,190,800,'#FF9B3D','right','semi-condensed',a);x.restore();
   const b=ss(C.noboil-.05,C.noboil+.15,t)*o;txt('und kocht nicht',1010,636,56,700,PAPER,'right','normal',b);const e=ss(C.press-.05,C.press+.2,t)*o;txt('Druck: rund 250 bar',1010,704,46,600,PAPER,'right','normal',e*.9)}}
 // fact 3 overlay
 const px=540,py=.5104*HH;if(zoom>.8){const a=ss(.8,1,zoom);const dotR=Math.sqrt(WW*HH*1e-5/Math.PI);x.save();x.globalAlpha=a;x.fillStyle='#FFF6D0';x.beginPath();x.arc(px,py,dotR,0,TAU);x.fill();
   const restF=1-ss(C.rest,C.rest+.5,t);const q=(t-C.pct-.5);x.globalAlpha=a*restF;for(let k=0;k<2;k++){const r=((q*.75+k*.5)%1+1)%1;x.strokeStyle=`rgba(255,212,59,${(1-r)*.9})`;x.lineWidth=3;x.beginPath();x.arc(px,py,14+70*r,0,TAU);x.stroke()}
   const n=ss(C.pct+.35,C.pct+.6,t)*restF,s=.75+.25*back((t-C.pct-.35)/.4);x.save();x.globalAlpha=1;x.translate(585,560);x.scale(s,s);txt('0,001 %',0,0,200,800,PAPER,'center','semi-condensed',n);x.restore();txt('Dieser Punkt ist 0,001 % deines Bildschirms.',585,1105,36,600,PAPER,'center','normal',n*.95*(1-ss(C.mal-.1,C.mal+.2,t)));
   const m=ss(C.malw-.55,C.malw-.1,t)*restF;if(m>0){const S=370*back((t-C.malw+.55)/.55),cy=775;x.save();x.globalAlpha=m;x.strokeStyle='rgba(255,212,59,.7)';x.lineWidth=2.5;x.setLineDash([9,9]);x.beginPath();x.moveTo(px-3,py-6);x.lineTo(585-S*.42,cy+S*.05);x.moveTo(px+3,py-6);x.lineTo(585+S*.40,cy+S*.10);x.stroke();x.setLineDash([]);x.beginPath();MAL.forEach(([a,b],i)=>i?x.lineTo(585+a*S,cy+b*S):x.moveTo(585+a*S,cy+b*S));x.closePath();x.fillStyle=YEL;x.shadowColor='rgba(255,200,40,.5)';x.shadowBlur=40;x.fill();x.restore();font(x,46,800);txt('Mallorca',585,cy+16,50,800,'#1a2a30','center','normal',0);txt('so groß wie Mallorca',585,1105,44,700,PAPER,'center','normal',ss(C.malw-.1,C.malw+.15,t)*restF)}
   x.restore();
   // something huge passes
   const g=ss(C.never+.1,C.never+.9,t)*(1-ss(C.end-.45,C.end-.05,t));if(g>0){const u=(t-C.never)/(C.end-C.never);const c=cx;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,WW,HH);const hx=mix(150,1010,u),bodyY=s=>830+130*Math.sin(s*.0031-t*.7)+s*.10;for(let r=0;r<3;r++)for(let k=0;k<46;k++){const s=k*30,X=hx-s,Y=bodyY(s)+(r-1)*(125*Math.sin(Math.min(1,(k+3)/12)*Math.PI/2)*(1-k/52));const pl=.45+.55*Math.pow(.5+.5*Math.sin(k*.32+t*5),2);c.beginPath();c.arc(X,Y,r===1?6:10-4*k/46,0,TAU);c.fillStyle=`rgba(110,235,255,${pl})`;c.fill()}
    {c.beginPath();for(let k=0;k<46;k++){const s=k*30,h=125*Math.sin(Math.min(1,(k+3)/12)*Math.PI/2)*(1-k/52);c.lineTo(hx-s,bodyY(s)-h)}for(let k=45;k>=0;k--){const s=k*30,h=125*Math.sin(Math.min(1,(k+3)/12)*Math.PI/2)*(1-k/52);c.lineTo(hx-s,bodyY(s)+h)}c.bezierCurveTo(hx+62,bodyY(0)+44,hx+62,bodyY(0)-44,hx,bodyY(0)-48);c.closePath();const bg=c.createLinearGradient(hx,0,hx-900,0);bg.addColorStop(0,'rgba(40,120,160,.42)');bg.addColorStop(1,'rgba(20,70,110,.05)');c.fillStyle=bg;c.fill()}
    const bl=1-ss(C.end-1.35,C.end-1.28,t)+ss(C.end-1.2,C.end-1.12,t);c.save();c.translate(hx-10,bodyY(0)-34);c.scale(1,Math.max(.06,bl));const eg=c.createRadialGradient(0,0,4,0,0,40);eg.addColorStop(0,'rgba(255,250,220,1)');eg.addColorStop(.55,'rgba(255,205,70,.95)');eg.addColorStop(1,'rgba(255,150,30,.0)');c.fillStyle=eg;c.beginPath();c.arc(0,0,40,0,TAU);c.fill();c.fillStyle='#03060a';c.beginPath();c.ellipse(4,0,7,24,0,0,TAU);c.fill();c.restore();
    sx.clearRect(0,0,270,480);sx.filter='blur(7px)';sx.drawImage(cl,0,0,270,480);sx.filter='none';x.save();x.globalCompositeOperation='lighter';x.globalAlpha=g;x.drawImage(cl,0,0);x.drawImage(sm,0,0,WW,HH);x.restore()}}
 gauge(d,t,1);
 chip(1,ss(C.dark-1.2,C.dark-.9,t)*(1-ss(C.vent-.4,C.vent-.1,t)));src('MBARI-Studie, 2017',ss(C.three,C.three+.3,t)*(1-ss(C.vent-.4,C.vent-.1,t)));
 chip(2,ss(C.vent,C.vent+.3,t)*(1-ss(C.ventEnd,C.ventEnd+.3,t)));src('NOAA, WHOI',ss(C.hot,C.hot+.3,t)*(1-ss(C.ventEnd,C.ventEnd+.3,t)));
 chip(3,ss(C.fall+.1,C.fall+.4,t)*(1-ss(C.rest+.2,C.rest+.6,t)));src('Bell et al., Science Advances 2025',ss(C.pct+.3,C.pct+.6,t)*(1-ss(C.rest,C.rest+.4,t)));
 captions(t);
 const fo=ss(C.end-.12,C.end,t);if(fo>0){x.globalAlpha=fo*.6;x.fillStyle='#9fe';x.fillRect(0,0,WW,HH);x.globalAlpha=1}
}
