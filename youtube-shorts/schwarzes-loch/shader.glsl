precision highp float;
uniform vec2 R; uniform float T,mode,D,el,roll,foc,cy,edge,band,blue,bright; uniform vec2 shift;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
vec3 stars(vec2 u){vec3 c=vec3(0.);for(int k=0;k<3;k++){float s=22.+float(k)*26.;vec2 q=u*s,id=floor(q),f=fract(q)-.5;float h=h1(id+float(k)*31.);if(h>.80){vec2 o=(vec2(h1(id+3.),h1(id+8.))-.5)*.6;float d=length(f-o);float m=pow((h-.80)*5.,3.);c+=mix(vec3(1.,.78,.55),vec3(.65,.8,1.),h1(id+5.))*(smoothstep(.05+.07*m,.0,d)*(.35+1.5*m)+exp(-d*16.)*m*.5);}}
 float n=fbm(u*2.6+4.),m=fbm(u*5.+n*2.);float w=exp(-pow((u.y-.25*sin(u.x*1.5)-.35)*2.3,2.));c+=vec3(.12,.07,.17)*n*n*.75+vec3(.32,.19,.25)*w*m*m*.85;return c;}
vec3 sky(vec3 d){return stars(vec2(atan(d.x,-d.z)*1.0,asin(clamp(d.y,-1.,1.))*1.15)+vec2(2.,1.));}
void main(){
 vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 p=(px-vec2(R.x*.5,R.y*cy))/R.y+shift;vec3 col=vec3(0.);
 if(mode<.5){
  float cr=cos(roll),sr=sin(roll);p=mat2(cr,sr,-sr,cr)*p;
  vec3 ro=vec3(0.,sin(el)*D,cos(el)*D),f=normalize(-ro),r=vec3(1.,0.,0.),up=cross(r,f);up=normalize(up);vec3 rd=normalize(f*foc+r*p.x-up*p.y);
  vec3 pos=ro,v=rd;vec3 hv=cross(pos,v);float h2=dot(hv,hv);float tr=1.;bool cap=false;float glow=0.;
  for(int i=0;i<110;i++){float r2=dot(pos,pos),rr=sqrt(r2);if(rr<1.){cap=true;break;}if(rr>D+4.&&dot(pos,v)>0.)break;
   float dt=clamp((rr-.7)*.16,.035,1.6);vec3 a=-1.5*h2*pos/(r2*r2*rr);v+=a*dt;vec3 np=pos+v*dt;
   if(pos.y*np.y<0.){float k=pos.y/(pos.y-np.y);vec3 q=mix(pos,np,k);float qr=length(q);if(qr>2.3&&qr<8.5){float an=atan(q.z,q.x);float om=2.4/pow(qr,1.5);
     float ph=T*om*1.5; float a1=an+ph; float tx=fbm(vec2(qr*3.4,0.)+vec2(cos(a1),sin(a1))*2.2+vec2(0.,qr*1.2));float ln=fbm(vec2(qr*11.,a1*.0+3.)+vec2(cos(a1+qr*.7),sin(a1+qr*.7))*.9);
     float den=smoothstep(2.3,2.9,qr)*smoothstep(8.5,4.2,qr)*(.25+1.25*tx)*(.45+.9*ln);
     vec3 tang=normalize(vec3(q.z,0.,-q.x));float be=1.+.62*dot(tang,normalize(v))*-1.*sqrt(1.6/qr)*1.4;be=pow(max(be,.15),3.);
     float tp=pow(2.6/qr,1.25)*pow(be,.35);vec3 c=mix(vec3(1.,.22,.04),vec3(1.,.62,.22),smoothstep(.25,.7,tp));c=mix(c,vec3(1.,.93,.80),smoothstep(.65,1.15,tp));
     float al=clamp(den*1.15,0.,.94);col+=tr*c*al*(.35+1.9*tp)*be*1.15;tr*=1.-al;}}
   glow+=dt*.010/(1.+pow(abs(rr-1.5)*3.,2.)); pos=np;if(tr<.03)break;}
  if(!cap)col+=tr*sky(normalize(v));col+=vec3(1.,.55,.22)*glow*tr*1.2;
 }else{
  // inside / near horizon: hole below, sky squeezed into a band
  float e=edge+.55*p.x*p.x*(1.-band)*1.; float y=(e-p.y); // >0 above the edge
  float c0=.5*mix(1.,.0,band); float H=mix(1.25,.020,band); float s=y/H; float inb=smoothstep(0.,mix(.012,.12,band),s)*smoothstep(1.,mix(.99,.55,band),s);
  float ss=1.-exp(-s*mix(1.3,2.8,band)); vec2 u=vec2(p.x*(1.+.9*exp(-s*5.)),pow(clamp(s,0.,1.),.62)*1.05); vec3 st=stars(vec2(u.x*1.25+2.+T*.004,1.9-u.y*1.1));
  st+=vec3(.55,.65,1.)*exp(-s*mix(26.,3.,band))*mix(.5,1.6,band)+vec3(1.,.72,.42)*exp(-abs(s-.035)*60.)*.7*(1.-band)*(.5+fbm(vec2(p.x*9.+T*.15,2.)));
  st=mix(st,st*vec3(.62,.86,1.45)*1.4,blue);col=st*inb*bright;
  col+=vec3(.35,.5,1.)*exp(-abs(y)*mix(60.,16.,band))*.35*mix(.35,1.,band)*bright;
 }
 float vg=length(((px/R)-.5)*vec2(.9,1.));col*=1.-.5*smoothstep(.35,.8,vg);
 col=col/(1.+.30*max(max(col.r,col.g),col.b));col=pow(max(col,0.),vec3(.82));col+=(h1(px+fract(T)*91.)-.5)*.012;gl_FragColor=vec4(col,1.);
}
