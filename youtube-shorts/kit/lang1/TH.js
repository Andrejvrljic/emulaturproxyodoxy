// Vorschaubild (1920x1080 -> 1280x720)
const BILD=[1,4,5,7];function captions(){}
function scene(){const t=.5;G(t,{bg:0,c3:'#4a3aa0'});glow(1380,620,760,'#ff9a4a',.55);pl(4,1480,760,520);pl(5,1640,200,170);pl(1,1230,930,130);pl(7,150,930,150);
 for(let i=0;i<16;i++){const X=520+rnd(i)*560,Y=560+rnd(i+4)*220;line([[X,Y],[X+40,Y-170]],9,'rgba(255,255,255,.4)')}
 man(t,830,800,1.5,-.6,{pose:'scared'});
 txt('WO',220,300,230,{line:34});txt('ÜBERLEBST DU?',628,500,172,{line:30,c:YEL})}
