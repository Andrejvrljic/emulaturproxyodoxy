const cfg={next:'Nächstes Mal: Du fällst in den Jupiter',ly:800};
// Hai, Laenge 1000, Nullpunkt Mitte, schaut nach rechts
function shark(t,o={}){const w=(u,k=1)=>Math.sin(t*(o.sp||2.2)-u*3)*26*u*u*k,m=o.open||0,c=o.c||['#33485a','#5c7386','#c9d6db'];const Y=(X,y)=>y+w((500-X)/1000);
 shape([[-380,Y(-380,-20)],[-470,Y(-470,-120)],[-560,Y(-560,-200)],[-520,Y(-520,-60)],[-500,Y(-500,10)],[-540,Y(-540,120)],[-450,Y(-450,60)],[-380,Y(-380,24)]],c[0],INK,7);
 shape([[60,-110],[10,-210],[-50,-250],[-60,-170],[-90,-104]],c[0],INK,7);
 const top=[[500,-10],[440,-62],[300,-112],[120,-134],[-80,-112],[-260,-64],[-420,-22]],bot=[[-420,22],[-260,52],[-80,92],[120,112],[270,96+m*30],[330,70+m*64]];
 shape([...top.map(p=>[p[0],Y(...p)]),...bot.map(p=>[p[0],Y(...p)]),[420,44+m*20],[470,24]],vg(-140,120,c[0],c[1],c[2]),INK,8);
 shape([[170,70],[60,190],[-10,230],[20,150],[70,86]],c[0],INK,7);shape([[-220,46],[-270,100],[-310,110],[-290,40]],c[0],INK,6);
 x.strokeStyle='rgba(10,16,24,.6)';x.lineWidth=6;for(let i=0;i<5;i++){x.beginPath();x.moveTo(210-i*24,-34);x.quadraticCurveTo(196-i*24,10,212-i*24,54);x.stroke()}
 // Maul
 shape([[478,16],[400,20],[320,34],[300,48+m*20],[340,60+m*70],[410,46+m*56],[452,30+m*26]],'#4a0f14',INK,5);x.fillStyle='#f6f7f2';for(let i=0;i<9;i++){const X=320+i*17,y=33-i*1.6;x.beginPath();x.moveTo(X,y);x.lineTo(X+15,y);x.lineTo(X+8,y+13+m*13);x.fill();if(m>.2){const yb=62+m*62-i*(3+m*5);x.beginPath();x.moveTo(X+4,yb);x.lineTo(X+17,yb-3);x.lineTo(X+10,yb-13-m*9);x.fill()}}
 x.fillStyle='#05070a';x.beginPath();x.arc(384,-34,13,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(388,-38,4,0,TAU);x.fill()}
function bus(){shape([[-250,0],[-250,-150],[-236,-166],[240,-166],[250,-150],[250,0]],'#f2b21c','#5e3b06',7,false);x.fillStyle='#bfe3f5';for(let i=0;i<6;i++)x.fillRect(-228+i*78,-142,64,58);x.fillStyle='#14181d';for(const q of[-160,160]){x.beginPath();x.arc(q,0,34,0,TAU);x.fill()}}
function tooth(){shape([[-90,-70],[-40,-100],[0,-76],[40,-100],[90,-70],[60,20],[0,130],[-60,20]],vg(-100,130,'#7a5a3c','#d8c7a4','#f4ecd8'),INK,8,false);}
const sea=(t,o={})=>G(t,{bg:2,c1:'#2f8fb0',c2:'#04182c',c3:'#7a6a4c',p:[1.2,1,0,0],cam:t*.05,...o});
function scene(t){const b=S('b')-.12,c=S('c')-.12,d=S('d')-.12,e=S('e')-.12,f=S('f')-.12,g=S('g')-.12;
 if(t<b||t>=g){const q=t>=g?ss(g+.2,TL.dur,t)*.25:.25+.75*ss(0,b,t);sea(t,{c1:'#1d6c8c',c2:'#020d1a',p:[1.0,1,0,0]});
  at(mix(-560,330,q),mix(620,760,q),mix(1.35,2.0,q),.03*Math.sin(t),()=>shark(t,{open:ss(.55,1,q),c:['#22384a','#45606f','#a9bcc2']}),ss(0,.2,q+.02)*(t>=g?ss(g+.1,g+.7,t):1));
  man(t,600+16*wob(t),1080+20*wob(t,1),1.15,.05*wob(t),{pose:t>cue('a',/Hinter/)&&t<b?'scared':'float',eye:t<b&&t>cue('a',/Hinter/)?[-1,-.6]:[0,0]});for(let i=0;i<12;i++){const y=960-((t*170+i*90)%700);x.strokeStyle='rgba(220,245,255,.6)';x.lineWidth=4;x.beginPath();x.arc(640+18*Math.sin(y*.03+i),y,6+9*rnd(i),0,TAU);x.stroke()}
 }else if(t<d){const k=t>=c,q=ss(b,b+.3,t);sea(t);const s=.93;at(540,k?600:700,s,0,()=>shark(t,{open:.15}),q);const len=cue('b',/24/);span(65,1010,k?410:500,'bis zu 24 m',ss(len-.2,len+.1,t));
  if(!k){for(const[i,X]of[[0,300],[1,782]]){const p=back((t-cue('b',/zwei/)-i*.18)/.35);if(t>cue('b',/zwei/)+i*.18)at(X,1130,[.94*p,.94*p],0,bus)}man(t,120,925,.17,0,{pose:'float'})}
  else{const z=cue('c',/sechs/)-.5,v=cue('c',/vier/)-.7;for(let i=0;i<4;i++){const t0=i?v+i*.17:z;if(t>t0)at(183+i*238,i%2?1050:930,.235*back((t-t0)/.35),0,()=>shark(t+i,{c:['#66757f','#93a3aa','#f0f4f4'],open:.1}))}txt('Weißer Hai: 6 m',540,1210,56,{a:ss(z+.2,z+.5,t),c:'#cfe9f5',w:700})}shadeTop(.5,380);txt('Megalodon',540,270,92,{c:YEL,a:1})
 }else if(t<e){sea(t,{c1:'#3fa9c4',c2:'#0a3550'});at(560,800,.72,.05*wob(t),()=>shark(t,{c:['#48667a','#7b98a8','#e3edef'],sp:3.4}));man(t,230+14*wob(t),1120,.95,.1*wob(t),{pose:'look',eye:[.8,-1]});span(190,935,560,'fast 4 m',ss(cue('d',/vier/)-.3,cue('d',/vier/),t));shadeTop(.5,380);pop('Baby',540,330,120,t,d+.3,{c:YEL})
 }else if(t<g){const q=ss(cue('e',/Weg/)-.2,cue('e',/Weg/)+.5,t);sea(t,{c1:'#1f6b86',c2:'#03121f',p:[1.1,1,1250,0]});at(540+q*200,740,.95,0,()=>shark(t,{c:['#22384a','#45606f','#a9bcc2']}),(1-q)*.95);
  const fall=mix(300,1180,ss(cue('e',/Weg/),E('e')+.3,t));if(t>cue('e',/Weg/)-.1)at(540,fall,1.25,.5*Math.sin(t*1.6)*(1-ss(E('e'),E('e')+.4,t))+.35,tooth);const y=cue('e',/drei/);shadeTop();hud(num(Math.round(360*ss(y-.9,y+.4,t))*10000),'Jahre','ist es ungefähr her',ss(y-1,y-.7,t));
  if(t>f){man(t,mix(1200,830,ss(f,f+.7,t)),1000,.95,-.12,{pose:'look',eye:[-.8,.6],flip:0});pop('?',330,900,300,t,cue('f',/weiß/),{c:YEL});for(let i=0;i<8;i++){const X=((t*120+i*170)%1500)-200,Y=620+40*Math.sin(i*2+t);at(X,Y+i*14,.4,0,()=>{shape([[40,0],[0,-20],[-40,0],[-66,-18],[-66,18],[-40,0],[0,20]],'#ffb23e','#7a4a08',5)})}}}
 for(const k of[b,d,e])flash(t,k,.18,'#bfeaff',.35)}
