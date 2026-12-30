precision highp float;
uniform vec2 R; uniform float T,cam,L,streak,ventY,vent,smoke,floorA,zoom,floorY; uniform vec3 sub; /*x,y,lamp*/ uniform float dark;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
float cone(vec2 p,out float r){vec2 d=p-sub.xy-vec2(0.,.045);float a=atan(d.x,d.y);r=length(d);return smoothstep(.42,.05,abs(a))*exp(-r*2.6)*step(0.,d.y)*smoothstep(0.,.03,r);}
float ground(float x){return .80+.09*(fbm(vec2(x*2.6,3.))-.5)*2.+.10*abs(x-.28);}
void main(){
 vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y); vec2 p=px/R.y; /* p.x 0...5625, p.y 0..1 down */
 vec2 c=vec2(p.x-.28125,p.y);
 float l=clamp(L-p.y*.22*L,0.,1.);
 vec3 deep=vec3(.004,.008,.018),mid=vec3(.008,.085,.17),top=vec3(.03,.46,.60);
 vec3 col=l<.5?mix(deep,mid,l*2.):mix(mid,top,(l-.5)*2.);
 col*=.8+.4*fbm(p*3.+vec2(T*.03,cam*1.0));
 // god rays
 if(L>.02){vec2 o=c-vec2(.10,-.35-cam*.15);float a=atan(o.x,o.y);float g=vn(vec2(a*16.+T*.12,T*.22))*vn(vec2(a*37.-T*.17,3.+T*.1));
  col+=vec3(.30,.80,.85)*g*L*L*.75*exp(-p.y*1.7);
  float sy=p.y+cam; // surface
  float w=.05+.016*sin(c.x*13.+T*1.3)+.010*sin(c.x*31.-T*2.1);
  float ca=pow(1.-abs(2.*fbm(vec2(c.x*7./(.3+abs(sy-w)*4.),T*.45+sy*9.))-1.),5.);
  col+=vec3(.65,.98,1.)*(smoothstep(w+.17,w-.02,sy)*(.35+ca*1.1))*L; }
 // floor
 if(floorA>.001){
  float pr=clamp(zoom,0.,1.); float pitch=mix(.62,1.5707,smoothstep(0.,.75,pr)); float sc=pow(2.,-pr*6.7);
  vec2 q=(p-vec2(.28125,floorY)); float depthv=1.+q.y*cos(pitch)*1.9; vec2 g=vec2(q.x,q.y/ sin(pitch))/max(depthv,.02);
  float horizon=smoothstep(.02,.22,depthv);
  float rr=length(g)/( .19*sc); 
  float n=0.; vec2 w0=g/sc*5.; float fr=fract(pr*6.7);
  float f1=fbm(g*9.+11.),f2=fbm(g*31.+5.); vec2 e=vec2(.006,0.);
  vec2 gg=g*9.+11.; float dx=fbm(gg+e.xy*9.)-fbm(gg-e.xy*9.),dy=fbm(gg+e.yx*9.)-fbm(gg-e.yx*9.);
  float sh=clamp(.55+dx*2.2+dy*2.2,0.,1.5);
  float near=1.-smoothstep(.1,.5,pr); vec2 gn=w0*2.; float rip=fbm(gn*1.3)*.6+.4*vn(gn*9.);
  vec3 sed=vec3(.80,.76,.62)*(.45+.75*rip);
  float spot=smoothstep(1.35,.35,rr)*(.75+.25*exp(-rr*rr));
  vec3 fl=vec3(.010,.022,.040)*sh*(1.+pr*1.6)+vec3(.006,.012,.02)*f2;
  fl+=sed*(spot*sub.z*mix(1.,1.7,pr)+.05*exp(-rr*.7)*sub.z)*(1.-smoothstep(.80,.97,pr));
  col=mix(col,mix(col,fl,horizon),floorA);
 }
 // vents
 if(vent>.001){
  vec2 v=vec2(p.x,p.y-ventY); float gy=ground(v.x);
  vec3 orange=vec3(1.,.36,.07);
  // plumes
  for(int i=0;i<3;i++){ float fi=float(i); vec2 m=i==0?vec2(.335,.545):i==1?vec2(.145,.665):vec2(.475,.70); float s=i==0?1.:.55;
   float up=m.y-v.y; if(up>-.01){ float wv=(fbm(vec2(up*5.-T*1.25,fi*9.))-.5)*.16*smoothstep(0.,.35,up);
    float wd=(.012+up*.20*(1.+smoke*5.))*s+.004; float dxx=(v.x-m.x-wv-up*.05*sin(fi*2.+1.)); float body=smoothstep(1.,.15,abs(dxx)/wd);
    vec2 sp=vec2(dxx/(.35+up)*2.4,up*5.5/(.6+up*.6)-T*1.9)+fi*13.; float d=fbm(sp*2.+fbm(sp*3.)*1.5);
    float den=body*smoothstep(.22,.62,d+.28*body)*smoothstep(1.1,.1,up*(1.-smoke*.8)/s*.9);
    float heat=exp(-up*13./s);
    vec3 sc=mix(vec3(.030,.032,.040)+vec3(.15,.155,.17)*pow(d,2.)*(sub.z*.6+.25),orange*(1.1+d)*1.3,heat*.85);
    col=mix(col,sc,clamp(den*1.15,0.,1.)*vent);
   }
   col+=orange*exp(-length((v-m)*vec2(1.,.8))*13./s)*.55*vent*(.85+.15*sin(T*9.+fi));
  }
  // chimneys + ground
  float solid=smoothstep(-.0015,.0015,v.y-gy); float glow=0.;
  for(int i=0;i<3;i++){ vec2 m=i==0?vec2(.335,.545):i==1?vec2(.145,.665):vec2(.475,.70); float s=i==0?1.:.6; float y=v.y-m.y; 
   float wd=(.017+y*.16+.030*(fbm(vec2(y*26.,float(i)*5.+step(v.x,m.x)*3.))-.35)*smoothstep(0.,.04,y))*s+.002; float ins=smoothstep(.0015,-.0015,abs(v.x-m.x)-wd)*smoothstep(-.001,.002,y+.004*vn(vec2(v.x*300.,1.)));
   solid=max(solid,ins); glow+=ins*exp(-max(y,0.)*34./s)+.35*exp(-length((v-m)*vec2(1.,.7))*9./s); }
  float k=fbm(v*34.),kx=fbm(v*34.+vec2(.25,0.))-fbm(v*34.-vec2(.25,0.)),ky=fbm(v*34.+vec2(0.,.25))-fbm(v*34.-vec2(0.,.25));
  float li=clamp(.35-ky*2.2+kx*1.6,0.,1.4);
  vec3 rock=vec3(.045,.050,.062)*(.4+k)*(.5+li)*(1.+sub.z*.8)+orange*glow*(.25+li*.8)+vec3(.55,.42,.18)*pow(k,5.)*.5*li;
  rock*=1.-.55*smoothstep(0.,.35,v.y-gy);
  col=mix(col,rock,solid*vent);
 }
 // lamp
 float r; float cn=cone(p,r)*sub.z*(1.-floorA*smoothstep(floorY-.05,floorY+.05,p.y)); float lampW=(1.-smoothstep(.0,.4,zoom)*floorA);
 col+=vec3(1.,.93,.72)*cn*(.32+.35*fbm(p*7.+vec2(T*.1,cam*2.)))*lampW;
 col+=vec3(1.,.9,.65)*exp(-length(p-sub.xy-vec2(0.,.03))*26.)*.35*sub.z*lampW;
 // marine snow
 float sn=0.; for(int i=0;i<5;i++){float f=float(i);float sc=9.+f*8.;float par=1.1-f*.17;vec2 q=vec2(p.x+.012*sin(T*.5+f),p.y+cam*par-T*.004*f)*sc;q.x+=f*3.3;
  float st=1.+streak*22.*par; q.y/=st; vec2 id=floor(q),ff=fract(q);vec2 o=.2+.6*h2(id+f*17.);vec2 d=(ff-o)*vec2(1.,st);
  float ps=.018+.05*h1(id+3.)*h1(id+9.); float dl=abs(d.x),dv=abs(ff.y-o.y); float b=streak>.02?smoothstep(ps,0.,dl)*smoothstep(.25,.0,dv)*.8:smoothstep(ps,ps*.2,length(d)); 
  float df=smoothstep(ps*1.2,ps*.3,length(d)); b=mix(df,smoothstep(ps*.8,0.,dl)*smoothstep(.22,0.,dv)*.6,smoothstep(.0,.12,streak)); sn+=b*step(.45,h1(id+21.))*(1.-f*.13);}
 col+=sn*(vec3(.55,.85,.95)*(.03+.38*L+.22*streak)*dark+vec3(1.,.93,.75)*cn*2.4*lampW+vec3(1.,.4,.12)*vent*.10)*(1.-floorA*smoothstep(.1,.5,zoom));
 col=mix(col,vec3(.006,.006,.008),smoothstep(.55,1.,smoke)*vent);
 float vg=length((p-vec2(.28125,.5))*vec2(1.25,.85)); col*=1.-.55*smoothstep(.28,.75,vg)*(1.-L*.6);
 col=col/(1.+max(max(col.r,col.g),col.b)*.22); col=pow(max(col,0.),vec3(.80)); 
 col+=(h1(px+fract(T)*91.)-.5)*.010;
 gl_FragColor=vec4(col,1.);
}
