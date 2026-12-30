const cfg={next:'Nächstes Mal: Die Erde bleibt stehen',ly:900};
const TT=()=>[[0,0],[S('b'),.35],[cue('b',/gebohrt/),.84],[S('c'),4],[E('c'),10],[S('d'),15],[cue('d',/28/),19],[E('d'),20.5],[E('e'),36],[cue('f',/kommst/),40],[TL.dur,40]];
function mins(t){const K=TT();for(let i=1;i<K.length;i++)if(t<=K[i][0])return mix(K[i-1][1],K[i][1],(t-K[i-1][0])/(K[i][0]-K[i-1][0]));return 40}
function map(X,Y,r,m){at(X,Y,1,0,()=>{for(const[k,c]of[[1,'#3f6fae'],[.985,'#7a4a2c'],[.9,'#b5542a'],[.546,'#f08a24'],[.19,'#ffe08a']]){x.fillStyle=c;x.beginPath();x.arc(0,0,r*k,0,TAU);x.fill()}x.fillStyle='#0c0a0e';x.fillRect(-7,-r-2,14,2*r+4);x.strokeStyle=PAPER;x.lineWidth=5;x.beginPath();x.arc(0,0,r+3,0,TAU);x.stroke();const y=-r*Math.cos(m/40*PI);x.fillStyle=YEL;x.strokeStyle='#5e3b06';x.lineWidth=5;x.beginPath();x.arc(0,y,17,0,TAU);x.fill();x.stroke()})}
function scene(t){const m=mins(t),out=cue('f',/kommst/)-.15,mid=cue('d',/28/),up=S('e')-.15;
 const heat=m<20?ss(2.5,11,m):ss(38,29,m),core=Math.exp(-Math.pow((m-20)/3.2,2));
 const op=S('b')-.3;if(t<op){const z=ss(.7,op,t),r=mix(430,2600,z*z);G(t,{bg:0,c3:'#40305f',b0:{x:540,y:880,r,typ:0,rot:.35+.05*t,tilt:.2,la:-2.3,lz:.9}});const hr=r*.23;for(const[k,c]of[[1.18,'#8a5a34'],[1.08,'#5e3416'],[1,'#b8431a'],[.86,'#5a1408'],[.66,'#140705']]){x.fillStyle=c;x.beginPath();x.ellipse(540,880,hr*k,hr*k*.94,0,0,TAU);x.fill()}glow(540,880,hr*.6,'#ff7a1e',.5);man(t,540+20*wob(t),mix(790,880,ss(0,op,t)),mix(1.15,.7,ss(0,op,t)),.3*Math.sin(t*2),{pose:'scared',fl:1.4})}
 else if(t<out){const v=.35+2.6*ss(0,mid,t),w=t<up?t*v*.9+t*t*.05:60-(t-up)*3.1*(1-.55*ss(up,out,t));
  const h=(a,b,k)=>{const f=i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0');return'#'+f(1)+f(3)+f(5)};
  const c1=h(h('#8a6242','#a83c14',heat),'#ffb347',core),c2=t<up?h(h('#1a120d','#ff7a1e',heat),'#fff0b0',core):h(h('#dff4ff','#ff9a3a',heat*.8),'#fff0b0',core);
  G(t,{bg:3,c1,c2,c3:'#ff6a12',p:[w,2.2,540+60*Math.sin(t*.7),930],st:heat,dirt:Math.max(core,ss(30,40,m)),sh:core>.3?[4*wob(t*20),4*wob(t*23)]:null});
  parts(26,t,1.5,(i,q)=>{const a=rnd(i+3)*TAU,q2=t<up?q:1-q,r=70+Math.pow(q2,2.2)*1100;x.globalAlpha=.5*q2;line([[540+Math.cos(a)*r,930+Math.sin(a)*r],[540+Math.cos(a)*(r+60*q2+8),930+Math.sin(a)*(r+60*q2+8)]],3+5*q2,heat>.4?'#ffd28a':'#d9c2a8')});x.globalAlpha=1;
  const lit=mix(.75,1,heat);man(t,540+50*wob(t),930+24*wob(t,2),t<up?mix(1.45,1.0,ss(0,1.2,t)):mix(1,1.25,ss(up,out,t)),t<up?.35*Math.sin(t*1.1):-.1+.2*Math.sin(t*1.5),{pose:t<S('b')||m>17&&m<24?'float':'float',big:1,lit,tint:'#ff7a1e',ta:.28*heat,fl:1.5});
  // Ring der tiefsten Bohrung
  const q=(t-cue('b',/tiefer/)+.1)/1.5;if(q>0&&q<1){const r=60+Math.pow(q,2.4)*1500;x.strokeStyle=YEL;x.lineWidth=5+16*q;x.globalAlpha=1-q*q;x.beginPath();x.arc(540,930,r,0,TAU);x.stroke();x.globalAlpha=1}
  if(t>S('b')&&t<S('c'))pop('tiefste Bohrung: 12,3 km',540,600,60,t,cue('b',/gebohrt/)-.5,{c:YEL});
  flash(t,mid,.8,'#fff3c4',.8);
  if(t>mid-.1&&t<up+.2)pop('28.000 km/h',540,640,140,t,mid,{st:'semi-condensed',a:1-ss(up-.1,up+.2,t)});
 }else{const q=t-out,Y0=1180,h=Math.sin(cl01(q/2.9)*PI);G(t,{bg:1,c1:'#2f8fe0',c2:'#bfe8ff',c3:'#1b6a9e',p:[.7,.03,1,0],hor:900,dirt:1,cam:.3});
  shape([[150,1230],[230,1150],[420,1118],[540,1112],[660,1118],[850,1150],[930,1230],[540,1290]],'#e9cf8f','#b8935a',8);x.fillStyle='#17100c';x.beginPath();x.ellipse(540,1172,150,34,0,0,TAU);x.fill();
  for(const[a,b,s]of[[250,1170,1],[845,1175,.85]])at(a,b,s,0,()=>{line([[0,0],[14,-90],[40,-190]],20,'#8a5a30');for(let i=0;i<6;i++){const g=-2.8+i*.5+.05*Math.sin(t*3+i);shape([[40,-190],[40+Math.cos(g)*70,-210+Math.sin(g)*50],[40+Math.cos(g)*130,-170+Math.sin(g)*70],[40+Math.cos(g)*62,-186+Math.sin(g)*30]],'#2f9a4c','#1d6a34',3)}});
  x.save();x.beginPath();x.rect(0,0,WW,1172);x.ellipse(540,1172,150,34,0,0,PI);x.clip();man(t,540,mix(1400,640,h),1.05,.25*Math.sin(q*3),{pose:'scared',fl:1.4});x.restore();
  txt('auf der anderen Seite',540,500,60,{c:YEL,w:700,a:inn(out+.2,TL.dur-.6,t)});flash(t,out,.7,'#fff',.9)}flash(t,op,.25,'#ffb070',.6);
 shadeTop(.62,430);const d=Math.round(6371*(1-Math.cos(m/40*PI)));
 if(t<op);else if(t<out)hud(num(d<100?d:Math.round(d/10)*10),'km',(m<1?Math.round(m*60)+' Sekunden':Math.round(m)+' Minuten')+' gefallen');else hud('40','Minuten','ohne Luft, ohne Hitze gerechnet');if(t>=op)map(905,300,112,m)}
