import json,os,wave,numpy as np
H=os.path.dirname(os.path.abspath(__file__));SR=48000;T=json.load(open(H+'/timeline.json'));N=int(T['dur']*SR)+1;R=np.random.default_rng(3);t=np.arange(N)/SR;S=T['seg']
def cue(seg,p): return next(w['s'] for w in T['words'] if w['seg']==seg and p in w['w'])
dark=cue('s2a','stock');glow=S['s2b'][0];three=cue('s2c','drei');vent=S['s3a'][0];hot=cue('s3a','400');vend=S['s3b'][1];fall=S['s4a'][0];land=S['s4a'][1];pct=cue('s4b','höchstens');mal=cue('s4c','Mallorca');never=cue('s5','Den')
def ss(a,b,x): v=np.clip((x-a)/(b-a),0,1); return v*v*(3-2*v)
def band(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);g=1/(1+(lo/np.maximum(f,1e-3))**4)/(1+(f/hi)**4);return np.fft.irfft(F*g,len(x))
nz=lambda n:R.standard_normal(n)
M=np.zeros((2,N))
def add(a,at,g=1,pan=0):
    i=int(at*SR);
    if i<0:a=a[-i:];i=0
    a=a[:max(0,N-i)];M[0,i:i+len(a)]+=a*g*np.sqrt((1-pan)/2)*1.41;M[1,i:i+len(a)]+=a*g*np.sqrt((1+pan)/2)*1.41
def norm(a): return a/np.abs(a).max()
# water bed: bright near surface, dull below
for ch in (0,1):
    M[ch]+=norm(band(nz(N),200,1600))*.16*(1-ss(1,S['s1'][1],t))+norm(band(nz(N),30,240))*.20
# drone chord, minor, slow beating; silence at the lights-out moment
env=ss(.0,3,t)*(1-.92*ss(dark+.2,dark+.35,t)*(1-ss(glow-.1,glow+.8,t)))
def pad(fs,a,d,g,rel=1.2):
    n=int((d+rel)*SR);u=np.arange(n)/SR;e=ss(0,.9,u)*(1-ss(d,d+rel,u))
    for k,f in enumerate(fs):
        for ch,de in((0,.997),(1,1.003)):
            y=sum(np.sin(2*np.pi*f*de*h*u+k+h+.6*np.sin(2*np.pi*.13*u+k))/h**1.9 for h in(1,2,3,4));i=int(a*SR);m=min(n,N-i);M[ch,i:i+m]+=(y*e*g*env[i:i+m] if 0 else y[:m]*e[:m]*g*env[i:i+m])
pad([55,82.4,110,130.8],0,dark+.2,.035); pad([87.3,130.8,174.6,220,329.6],glow,vent-glow-.4,.030)
pad([49,73.4,98,103.8],vent,fall-vent-.2,.045); pad([41.2,61.7,82.4],fall,land-fall,.05,2); pad([55,82.4,123.5,164.8,246.9],land+.2,T['dur']-land-1.5,.030,1.3)
# bubbles at the start, a few later
def bub(f,d=.09):
    n=int(d*SR);u=np.arange(n)/SR;return np.sin(2*np.pi*(f*u+f*3.2*u*u))*np.exp(-u*42)*ss(0,.004,u)
for i in range(60): add(bub(R.uniform(350,1300)),R.exponential(.9),R.uniform(.03,.13),R.uniform(-.7,.7))
for i in range(26): add(bub(R.uniform(300,800)),R.uniform(3,dark),R.uniform(.01,.04),R.uniform(-.8,.8))
def ping(f=1180,d=2.6):
    n=int(d*SR);u=np.arange(n)/SR;y=np.sin(2*np.pi*f*u)*np.exp(-u*4.2)*ss(0,.006,u)
    for k in(1,2,3,4): m=int(k*.21*SR);y[m:]+=.38**k*(np.sin(2*np.pi*f*u)*np.exp(-u*3.4)*ss(0,.02,u))[:n-m]
    return y
add(ping(),S['s1'][1]-.05,.10,-.3); add(ping(880),land+.05,.13,.2); add(ping(1180),pct+.45,.09,0)
def click(): n=int(.12*SR);u=np.arange(n)/SR;return nz(n)*np.exp(-u*420)*.6+np.sin(2*np.pi*95*u)*np.exp(-u*40)
add(click(),dark+.28,.5)
def bell(f,d=1.8): n=int(d*SR);u=np.arange(n)/SR;return sum(np.sin(2*np.pi*f*r*u)*a*np.exp(-u*k) for r,a,k in((1,1,3),(2.76,.35,6),(5.4,.12,11)))*ss(0,.004,u)
for i,(f,dt,p) in enumerate(((523.3,.05,.5),(659.3,.35,-.4),(784,.6,-.6),(987.8,.95,.2),(1174.7,1.5,.4))): add(bell(f),glow+dt,.055,p)
for i,f in enumerate((587.3,740,880)): add(bell(f,1.1),three+.15+i*.16,.07,-.3+i*.3)
def whoosh(d,lo,hi,pk=.6):
    n=int(d*SR);u=np.arange(n)/n;y=norm(band(nz(n),lo,hi));return y*np.where(u<pk,(u/pk)**2.4,((1-u)/(1-pk))**1.7)
add(whoosh(1.5,80,700),vent-.2,.30); add(whoosh(land-fall+1.0,120,1500,.72),fall-.4,.24); 
# vent rumble and hiss
e=ss(vent,vent+1.3,t)*(1-ss(fall-.35,fall,t))*(.8+.2*np.sin(2*np.pi*1.7*t+np.sin(3.1*t)))
for ch in(0,1): M[ch]+=(norm(band(nz(N),28,130))*.27+norm(band(nz(N),900,3600))*.05)*e
def boom(f=62,d=1.6): n=int(d*SR);u=np.arange(n)/SR;return np.sin(2*np.pi*(f*u-f*.22*u*u))*np.exp(-u*3)*ss(0,.005,u)
add(boom(),hot,.28); add(boom(48,2.2),land-.08,.42); add(boom(70,1),pct+.4,.3)
for i,f in enumerate((440,554.4,659.3)): add(bell(f,1.4),mal-.4+i*.09,.06,0)
# whale-like groan from the big one
d=T['dur']-never-.1;n=int(d*SR);u=np.arange(n)/SR;f=70+26*np.sin(np.pi*np.clip(u/d,0,1)*1.6)+4*np.sin(2*np.pi*4.5*u);ph=2*np.pi*np.cumsum(f)/SR
g=(np.sin(ph)+.6*np.sin(2*ph)+.35*np.sin(3*ph)+.2*np.sin(5*ph))*ss(.2,1.1,u)*(1-ss(d-.7,d-.05,u));add(g,never,.09)
M*=1-ss(T['dur']-.10,T['dur'],t)
with wave.open(H+'/voice.wav') as w: v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
v=np.pad(v,(0,max(0,N-len(v))))[:N]; k=int(.12*SR);e=np.convolve(np.abs(v),np.ones(k)/k,'same');duck=1-.55*np.clip(e/.07,0,1)
M=M*duck*.62+v*.95; M=np.tanh(M*1.05)
with wave.open(H+'/mix.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((M.T/np.abs(M).max()*.95*32767).astype('<i2').tobytes())
print('mix ok',N/SR)
