precision highp float;
uniform vec2 R,W;uniform float T,bg,hor,cam,dirt,st;uniform vec3 c1,c2,c3;uniform vec4 p,s0,a0,s1,a1;uniform vec3 t0,t1;uniform sampler2D land;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.7;a*=.5;}return s;}
vec3 stars(vec2 u){vec3 c=vec3(0.);for(int k=0;k<3;k++){float s=22.+float(k)*26.;vec2 q=u*s,id=floor(q),f=fract(q)-.5;float h=h1(id+float(k)*31.);if(h>.80){vec2 o=(vec2(h1(id+3.),h1(id+8.))-.5)*.6;float d=length(f-o),m=pow((h-.80)*5.,3.);c+=mix(vec3(1.,.78,.55),vec3(.65,.8,1.),h1(id+5.))*(smoothstep(.05+.07*m,0.,d)*(.35+1.5*m)+exp(-d*16.)*m*.5);}}
 float n=fbm(u*2.6+4.),m=fbm(u*5.+n*2.),w=exp(-pow((u.y-.25*sin(u.x*1.5)-.6)*2.3,2.));return c+c3*(n*n*.6+w*m*m*1.5);}
float crat(vec2 q){float r=0.;for(int k=0;k<3;k++){float s=3.+float(k)*4.5;vec2 g=q*s,i=floor(g),f=fract(g);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y));float h=h1(i+o+float(k)*7.);vec2 c=o+vec2(h,h1(i+o+9.))*.8+.1;float d=length(f-c)/(.12+.33*h);r+=(smoothstep(1.25,.95,d)*smoothstep(.6,.95,d)*.5-smoothstep(.9,.2,d)*.45)/(1.+float(k)*.6);}}return r;}
// s: x,y,r,typ  a: drehung,kippung,lichtwinkel,licht-z  t: farbe
void ball(inout vec3 col,vec2 P,vec4 s,vec4 a,vec3 tc){if(s.z<=0.)return;vec2 q=(P-s.xy)/s.z;float d2=dot(q,q),d=sqrt(d2);float ty=s.w;
 vec3 L=normalize(vec3(cos(a.z),sin(a.z),a.w));bool em=ty>3.5&&ty<5.5;
 if(d>1.){float g=exp(-(d-1.)*(em?3.2:13.));vec3 gc=em?tc:(ty<.5?vec3(.3,.6,1.):tc);float lt=em?1.:clamp(dot(vec3(q/d,0.),L)*.9+.35,0.,1.);if(em||ty<2.5||ty>5.5)col+=gc*g*(em?.95:.5*lt);return;}
 vec3 n=vec3(q,sqrt(1.-d2));float c=cos(a.y),k=sin(a.y);vec3 m=vec3(c*n.x+k*n.y,-k*n.x+c*n.y,n.z);float lat=asin(clamp(-m.y,-1.,1.)),lon=atan(m.x,m.z)+a.x;vec2 u=vec2(lon,lat);vec3 b;float dif=max(dot(n,L),0.);float aa=smoothstep(1.,1.-2.5/s.z,d);
 if(ty<.5||(ty>5.5&&ty<6.5)){ // erde, 6=eiserde
  float l=texture2D(land,vec2(fract(lon/6.2831853+.5),.5-lat/3.1415927)).r;float f=fbm(u*7.),f2=fbm(u*18.+4.);float al=abs(lat);
  vec3 g=mix(vec3(.10,.33,.10),vec3(.62,.50,.27),smoothstep(.42,.62,f+.35*exp(-pow((al-.42)*5.,2.))-.12));g=mix(g,vec3(.20,.30,.16),smoothstep(.8,1.05,al));g*=.75+.5*f2;g=mix(g,vec3(.93,.96,1.),smoothstep(1.12,1.24,al+.12*(f-.5)));
  vec3 o=mix(vec3(.015,.09,.28),vec3(.03,.24,.48),f*.8);o=mix(o,vec3(.85,.92,1.),smoothstep(1.27,1.36,al+.1*(f-.5)));l=smoothstep(.35,.65,l);b=mix(o,g,l);
  if(ty>5.5){b=mix(vec3(.55,.72,.85),vec3(.88,.94,1.),smoothstep(.3,.7,f)*.6+.4*l);b*=.75+.4*f2;}
  float cl=fbm(u*vec2(3.,5.)+vec2(T*.02,0.)+fbm(u*4.)*1.3);cl=smoothstep(.52,.78,cl)*(ty>5.5?.25:.85);vec3 H=normalize(L+vec3(0,0,1));float sp=pow(max(dot(n,H),0.),40.)*(1.-l)*(1.-cl);
  b=mix(b,vec3(1.),cl);b=b*(dif*1.25+.035)+sp*.5*vec3(1.,.95,.8);b+=vec3(.25,.55,1.)*pow(1.-n.z,2.6)*(.12+dif)*.9;
 }else if(ty<1.5){ // jupiter
  float w=fbm(vec2(lon*2.5+T*.03,lat*9.))*.35;float bd=sin((lat+w*.16)*21.)*.5+.5;float t=fbm(vec2(lon*3.+sin(lat*30.)*.5,lat*22.+w*3.));b=mix(vec3(.62,.36,.20),vec3(.95,.86,.70),smoothstep(.2,.8,bd*.7+t*.5));b=mix(b,vec3(.80,.52,.32),.5*smoothstep(.55,.8,t));
  vec2 g=(vec2(mod(lon+3.14159,6.28318)-3.14159,lat)-vec2(.35,-.38))/vec2(.30,.17);float r=length(g);float sw=fbm(vec2(atan(g.y,g.x)*1.+r*5.-T*.3,r*4.));b=mix(b,mix(vec3(.78,.28,.14),vec3(.95,.6,.4),sw),smoothstep(1.05,.8,r));b*=dif*1.2+.03;
 }else if(ty<2.5){ // venus / wolkenplanet
  float f=fbm(vec2(lon*1.5+lat*lat*2.,lat*5.)+fbm(u*2.)*1.2);b=mix(tc*.65,mix(tc,vec3(1.,.95,.8),.5),f)*(dif*1.25+.03);b+=tc*pow(1.-n.z,3.)*dif*.6;
 }else if(ty<3.5){ // mond / fels
  float cr=crat(u);float f=fbm(u*3.);b=mix(vec3(.34,.34,.36),vec3(.74,.73,.70),smoothstep(.25,.75,f)+cr*.8)*mix(vec3(1.),tc,.8);b*=.85+.3*fbm(u*16.);vec2 e=vec2(.012,0.);vec3 dn=vec3(crat(u+e.xy)-cr,-(crat(u+e.yx)-cr),0.)*2.4;b*=max(dot(normalize(n-dn*n.z),L),0.)*1.35+.025;
 }else if(ty<5.5){ // sonne 4, roter riese 5
  float sc=ty>4.5?2.2:7.;float f=fbm(u*sc+T*.05+fbm(u*sc*1.7-T*.04)*1.1);float g=fbm(u*sc*3.5+f*2.);b=mix(tc*.75,mix(tc,vec3(1.,.97,.82),.75),smoothstep(.25,.8,f*.75+g*.35));b*=.62+.6*n.z;b*=1.25;
 }else{ // 7 neutronenstern
  float f=fbm(u*9.+T*.3);b=mix(vec3(.35,.6,1.),vec3(1.),f*.8+.35*n.z)*(.7+.6*n.z);}
 col=mix(col,b,aa);}
void main(){vec2 P=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)*W.x/R.x;vec2 u=P/1080.;vec3 col=vec3(0.);
 if(bg<.5)col=stars(u*.9+vec2(cam,st)+2.)*p.x;
 else if(bg<1.5){ // himmel+boden: p=wolken,wind,wolkenhelle,sterne
  if(P.y<hor){float v=clamp(P.y/max(hor,1.),0.,1.);col=mix(c1,c2,pow(v,1.6));if(p.w>0.)col+=stars(u*.9+vec2(cam*.2,0.)+2.)*p.w*(1.-v*.7);
   float z=1./(hor-P.y+70.);vec2 q=vec2((P.x-W.x*.5)*z*1.6+cam*.3,z*620.);float f=fbm(q*1.5+vec2(T*p.y,T*p.y*.25)+fbm(q*2.5)*.7);f=smoothstep(.62-.42*p.x,.95-.3*p.x,f);float f3=fbm(q*4.+vec2(T*p.y*1.4,0.));col=mix(col,mix(c2*.55,mix(vec3(1.),c2*1.5,.45),f3*.6+.2)*p.z,f*clamp(1.6-z*18.,.15,1.)*step(.001,p.x));}
  else{float z=1./(P.y-hor+26.);vec2 q=vec2((P.x-W.x*.5)*z*2.2+cam,z*480.+st);
   if(dirt>.5&&dirt<1.5){float w=fbm(q*vec2(2.4,7.)+vec2(T*.35,T*.6)),w2=fbm(q*vec2(6.,17.)-vec2(T*.5,0.));float s=w*.6+w2*.4;col=mix(c3*.45,mix(c3,c2,.45),smoothstep(.3,.75,s));col+=c2*pow(smoothstep(.55,.8,s),3.)*.7;}
   else{float f=fbm(q*2.2),g=fbm(q*9.);col=c3*(.45+.65*f+.45*g);if(dirt>1.5){float cr=abs(fbm(q*1.3+3.)-.5);col=mix(vec3(1.,.42,.05)*1.5,col,smoothstep(.0,.035,cr));}}
   col=mix(col,c2*.8,exp(-(P.y-hor)*.011)*.75);}
 }else if(bg<2.5){ // unterwasser p=strahlen,schweb,boden-y,
  float v=clamp(u.y/1.78,0.,1.);col=mix(c1,c2,pow(v,.7));float an=atan(u.x-.5+.1*sin(T*.1),u.y+.55);float ry=fbm(vec2(an*11.+T*.12,T*.10))*fbm(vec2(an*27.-T*.15,3.));col+=c1*pow(ry*2.4,2.)*p.x*exp(-v*2.2);col+=c1*.10*fbm(u*3.+vec2(T*.05,-T*.03));
  for(int k=0;k<3;k++){vec2 q=u*(9.+float(k)*7.)+vec2(T*.10+cam*(1.+float(k)),-T*.05*(1.+float(k)));vec2 i=floor(q),f=fract(q)-.5;float h=h1(i);col+=vec3(.7,.9,1.)*smoothstep(.09*h,0.,length(f-(vec2(h1(i+2.),h1(i+5.))-.5)*.7))*step(.72,h)*.35*p.y;}
  if(p.z>0.){float e=p.z+40.*fbm(vec2(u.x*3.+cam,1.));if(P.y>e){float g=fbm(vec2(u.x*6.+cam*2.,(P.y-e)*.012));col=mix(col,c3*(.5+.8*g),.92);}}
 }else if(bg<3.5){ // tunnel, blick nach unten p=weg,streckung,mitte.xy
  vec2 q=(P-vec2(p.z,p.w))/1080.;float r=length(q)+.0008,a=atan(q.y,q.x);float z=.30/r+p.x;vec2 w=vec2(cos(a),sin(a));float f=fbm(w*2.6+vec2(z*p.y,z*p.y*.6)),g=fbm(w*7.+vec2(z*p.y*2.6,-z*p.y));float rib=smoothstep(.42,.5,abs(fract(z*.5+f*.25)-.5));float s=f*.8+g*.5;col=mix(c1*.22,c1*1.25,smoothstep(.25,.95,s));col*=1.-.45*rib;col=mix(col,c3*1.7,smoothstep(.62,.88,g*.7+f*.45)*st);col*=smoothstep(.02,.45,r);col+=c2*exp(-r*mix(16.,5.,dirt))*1.3;
 }else if(bg<4.5){ // wolkensturz p=weg,dichte,licht,wirbel
  col=c3;for(int k=0;k<6;k++){float f=fract(float(k)/6.+p.x);float z=mix(7.,.25,f);vec2 q=(P-vec2(W.x*.5,W.x<W.y?900.:470.))/1080.*z;float a=p.w*(1.-f);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;float n=fbm(q*1.3+float(k)*7.3+floor(float(k)/6.+p.x)*3.1);n=smoothstep(.62-p.y*.25,.95-p.y*.2,n);vec3 c=mix(c2,c1,fbm(q*2.5+float(k)*3.));col=mix(col,c,n*smoothstep(0.,.25,f)*smoothstep(1.,.75,f)*.8);}col*=p.z;
 }else{ // glut p=dichte
  vec2 q=u*3.+vec2(cam,0.);float f=fbm(q+vec2(T*.05,T*.12)+fbm(q*1.8-T*.08)*1.6),g=fbm(q*4.+f*3.);col=mix(c1,c2,smoothstep(.35,.75,f));col=mix(col,c3,smoothstep(.55,.9,f*.6+g*.5));}
 ball(col,P,s1,a1,t1);ball(col,P,s0,a0,t0);
 float vg=length((u/(W/1080.)-.5)*vec2(.9,1.));col*=1.-.42*smoothstep(.38,.85,vg);col=col/(1.+.28*max(max(col.r,col.g),col.b));col=pow(max(col,0.),vec3(.84));col+=(h1(P+fract(T)*91.)-.5)*.012;gl_FragColor=vec4(col,1.);}
