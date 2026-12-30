import json,os,wave,numpy as np
H=os.path.dirname(os.path.abspath(__file__));SR=48000;J=json.load(open(H+'/timeline.json'));DUR=J['dur'];N=int(DUR*SR)+1;R=np.random.default_rng(5);t=np.arange(N)/SR;S=J['seg']
def cue(s,p): return next(w['s'] for w in J['words'] if w['seg']==s and w['w'].startswith(p))
a2=S['a2'][0];b=S['b1'][0];mio=cue('b1','4');c=S['c1'][0];red=cue('c1','rot');stop=cue('c1','stehen');cE=S['c1'][1];d=S['d1'][0];cross=cue('d2','jetzt');nix=cue('d2','nichts');e=S['e1'][0];light=cue('e1','Licht');left=cue('e1','Dir');f=S['f1'][0];pull=cue('f1','lang');noo=cue('f1','Spag');fE=S['f1'][1];g=S['g1'][0];mid=cue('g1','Mitte');self_=cue('g1','selbst')
def ss(a,b,x): v=np.clip((x-a)/(b-a),0,1);return v*v*(3-2*v)
def band(x,lo,hi):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(lo/np.maximum(q,1e-3))**4)/(1+(q/hi)**4),len(x))
norm=lambda a:a/np.abs(a).max()
M=np.zeros((2,N))
def add(a,at,g=1,p=0):
    i=int(at*SR)
    if i<0:a=a[-i:];i=0
    a=a[:max(0,N-i)];M[0,i:i+len(a)]+=a*g*np.sqrt(1-p);M[1,i:i+len(a)]+=a*g*np.sqrt(1+p)
def pad(fs,a,b2,g,at=.5,rel=.8):
    i0=max(0,int((a-0)*SR));n=min(N-i0,int((b2-a+rel)*SR));u=np.arange(n)/SR;en=ss(0,at,u)*(1-ss(b2-a,b2-a+rel,u))
    for k,q in enumerate(fs):
        for ch,de in((0,.9965),(1,1.0035)): M[ch,i0:i0+n]+=sum(np.sin(2*np.pi*q*de*h*u+k*1.7+h+.8*np.sin(2*np.pi*.17*u+k))/h**1.7 for h in(1,2,3,4,5))*en*g
# constant low bed so the end runs into the start
for ch in(0,1): M[ch]+=norm(band(R.standard_normal(N),25,140))*.17
def boom(q=55,dd=2): n=int(dd*SR);u=np.arange(n)/SR;return np.sin(2*np.pi*(q*u-q*.16*u*u))*np.exp(-u*2.4)*ss(0,.004,u)+.25*norm(band(R.standard_normal(n),60,900))*np.exp(-u*9)
def whoosh(dd,lo,hi,pk): n=int(dd*SR);u=np.arange(n)/n;return norm(band(R.standard_normal(n),lo,hi))*np.where(u<pk,(u/pk)**2.6,((1-u)/(1-pk))**1.6)
def tick(q=2100): n=int(.07*SR);u=np.arange(n)/SR;return (np.sin(2*np.pi*q*u)+.6*np.sin(2*np.pi*q*1.52*u))*np.exp(-u*95)
def bell(q,dd=1.6): n=int(dd*SR);u=np.arange(n)/SR;return sum(np.sin(2*np.pi*q*r*u)*a*np.exp(-u*k) for r,a,k in((1,1,3),(2.76,.3,7)))*ss(0,.004,u)
add(boom(50,2.4),0,.26)
pad([55,82.4,110,130.8,164.8],0,c-.2,.024,.05); pad([49,73.4,116.5,146.8],c-.1,cE+.1,.026); pad([43.7,65.4,87.3,103.8,130.8],d-.1,cross-.05,.030,.3,.12)
pad([110,164.8,246.9,329.6],nix+.9,left,.016,1.0); pad([46.2,69.3,92.5,138.6,146.8],left,fE,.028,.6,.3)
pad([55,82.4,110,130.8,164.8],self_,DUR+.5,.020,.35)
add(whoosh(1.0,150,1800,.75),b-.75,.16); add(boom(62,1.4),mio,.26)
for i in range(22): add(bell(R.choice([880,987.8,1174.7,1318.5,1568]),.5),b+R.uniform(0,2.0),.012,R.uniform(-.7,.7))
add(whoosh(.5,300,4000,.6),c-.42,.2); add(whoosh(.5,300,4000,.6),d-.42,.2)
# clock that runs down exactly like the drawn one: angle = 6.4*(1-exp(-.75q)) turns, one tick per 1/8 turn
k=1
while k/8<6.4*(1-np.exp(-.75*(stop-c+.2))):
    q=-np.log(1-k/8/6.4)/.75
    if k%2==0 or k>24: add(tick(2100-1300*ss(red-1,stop,c+q)),c+q,.10,.35)
    k+=1
n=int((cE-red+.3)*SR);u=np.arange(n)/SR;gl=np.cumsum(196*2**(-1.3*u/u[-1]))/SR*2*np.pi;add((np.sin(gl)+.4*np.sin(2*gl))*ss(0,.3,u)*(1-ss(u[-1]-.4,u[-1],u)),red-.1,.055)
add(whoosh(cross-d+.35,60,1100,.93),d,.34); add(boom(44,2.6),cross,.30)
def hb(): x=boom(58,.45);y=np.zeros(int(.8*SR));y[:len(x)]+=x;i=int(.22*SR);y[i:i+len(x)]+=.7*x[:len(y)-i];return y
for q in(cross+.95,cross+1.95,e+.15): add(hb(),q,.20)
n=int(1.5*SR);u=np.arange(n)/SR;fq=420+500*np.sin(np.pi*np.minimum(u/1.3,1))**1;add(np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-u*1.5)*ss(0,.05,u)*(1-ss(1.2,1.5,u)),light-.15,.045)
q=left+.9;gap=.5
while q<noo: add(tick(1250),q,.12);gap=max(.055,gap*.905);q+=gap
n=int((fE+.25-pull+.45)*SR);u=np.arange(n)/SR;x=u/u[-1];fq=90*2**(3.1*x**1.4)*(1+.012*np.sin(2*np.pi*7*u));ph=2*np.pi*np.cumsum(fq)/SR;add((np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(3*ph))*ss(0,.4,u)*(1-ss(u[-1]-.06,u[-1],u)),pull-.45,.075)
add(boom(38,1.6),g+.05,.30); add(bell(659.3,2),mid,.05); add(bell(622.3,2),mid+.35,.04)
add(whoosh(.75,120,2600,.95),DUR-.72,.30)
with wave.open(H+'/voice.wav') as w: v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
v=np.pad(v,(0,max(0,N-len(v))))[:N];k=int(.12*SR);en=np.convolve(np.abs(v),np.ones(k)/k,'same');duck=1-.5*np.clip(en/.07,0,1);B=M*duck*.68
print({q:round(20*np.log10(.95*v[int(a*SR):int(z*SR)].std()/B[:,int(a*SR):int(z*SR)].mean(0).std()),1) for q,(a,z) in S.items()})
M=np.tanh((B+v*.95)*1.05)
with wave.open(H+'/mix.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((M.T/np.abs(M).max()*.95*32767).astype('<i2').tobytes())
