# ton.py <arbeitsordner>: Musikbett + Geraeusche aus ton.json. Zeit: "a" Satzanfang, "a>" Satzende, "a/wort" Wort, "end", dazu +0.3/-0.2
import json,sys,re,wave,numpy as np
H=sys.argv[1];SR=48000;J=json.load(open(H+'/timeline.json'));C=json.load(open(H+'/ton.json'));DUR=J['dur'];N=int(DUR*SR)+1;R=np.random.default_rng(5);Sg=J['seg'];Z=Sg['z'][0]-.15 if 'z' in Sg else DUR
if 'm' in Sg:C['fx']+=[['whoosh','m-0.2',dict(d=.35,g=.2)],['tick',Sg['m'][0]+(.45 if J.get('tt') else .7),dict(f=1800,g=.25)],['bell',Sg['m'][0]+(.5 if J.get('tt') else .75),dict(f=1568,g=.1)]]
if 'z' in Sg:
    ZH,ZN,ZA=('Also','100','folg') if J.get('tt') else ('Hilf','500','abonniere')
    C['pad'].append(['z-0.15','F']);C['pad'].append(['z/zu','G']);C['pad'].append([f'z/{ZH}','C'])
    C['fx']+=[['whoosh','z-0.35',dict(d=.5,g=.28)],['boom',f'z/{ZN}-0.05',dict(g=.35,d=1)],['bell',f'z/{ZN}',dict(f=1046,g=.09)],['bell',f'z/{ZN}+0.12',dict(f=1318,g=.08)],['tick',f'z/{ZA}',dict(f=1800,g=.25)],['bell',f'z/{ZA}+0.05',dict(f=1568,g=.1)]]
def tm(s):
    if isinstance(s,(int,float)):return float(s)
    m=re.fullmatch(r'(end|[a-z])(>|/[^+-]+)?([+-][\d.]+)?',s);b=Z if m[1]=='end' else Sg[m[1]][1 if m[2]=='>' else 0]
    if m[2] and m[2][0]=='/':b=next(w['s'] for w in J['words'] if w['seg']==m[1] and w['w'].lower().startswith(m[2][1:].lower()))
    return b+float(m[3] or 0)
def ss(a,b,x):v=np.clip((x-a)/(b-a),0,1);return v*v*(3-2*v)
def band(x,lo,hi):
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(lo/np.maximum(q,1e-3))**4)/(1+(q/hi)**4),len(x))
norm=lambda a:a/np.abs(a).max()
u_=lambda d:np.arange(int(d*SR))/SR
nz=lambda n,lo,hi:norm(band(R.standard_normal(n),lo,hi))
def boom(f=50,d=2):u=u_(d);return np.sin(2*np.pi*(f*u-f*.16*u*u/max(1,d/2)))*np.exp(-u*2.4)*ss(0,.004,u)+.25*nz(len(u),60,900)*np.exp(-u*9)
def crash(d=2.5):u=u_(d);return nz(len(u),40,5000)*np.exp(-u*3.2)*ss(0,.004,u)+.8*boom(42,d)
def whoosh(d=.7,lo=200,hi=3000,pk=.6):u=np.arange(int(d*SR))/int(d*SR);return nz(len(u),lo,hi)*np.where(u<pk,(u/pk)**2.6,((1-u)/(1-pk))**1.6)
def tick(f=2000):u=u_(.07);return (np.sin(2*np.pi*f*u)+.6*np.sin(2*np.pi*f*1.52*u))*np.exp(-u*95)
def bell(f=880,d=1.6):u=u_(d);return sum(np.sin(2*np.pi*f*r*u)*a*np.exp(-u*k) for r,a,k in((1,1,3),(2.76,.3,7)))*ss(0,.004,u)
def pop(f=420):u=u_(.16);return np.sin(2*np.pi*(f*u+f*3*u*u))*np.exp(-u*26)*ss(0,.003,u)
def heart():x=boom(58,.45);y=np.zeros(int(.8*SR));y[:len(x)]+=x;i=int(.22*SR);y[i:i+len(x)]+=.7*x[:len(y)-i];return y
def riser(d=2,f=90,o=3):u=u_(d);k=u/d;p=2*np.pi*np.cumsum(f*2**(o*k**1.4))/SR;return (np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3*p))*k**1.5*(1-ss(d-.06,d,u))
def fall(d=2,f=500,o=2):u=u_(d);k=u/d;p=2*np.pi*np.cumsum(f*2**(-o*k))/SR;return (np.sin(p)+.3*np.sin(2*p))*ss(0,.1,u)*(1-ss(d-.3,d,u))
def noise(d=2,lo=100,hi=1200,a=.4,r=.6,m=.3,f=.5):u=u_(d);return nz(len(u),lo,hi)*(1-m+m*np.sin(2*np.pi*f*u+1))*ss(0,a,u)*(1-ss(d-r,d,u))
def rumble(d=2,a=.3,r=.6):return noise(d,22,110,a,r,.35,3)
def zap(d=.35):u=u_(d);return nz(len(u),1200,9000)*np.exp(-u*14)*(np.sin(2*np.pi*47*u)>-.3)
def engine(d=1.5,f=70,o=1.2):u=u_(d);k=u/d;p=np.cumsum(f*2**(o*k))/SR;return (2*(p%1)-1+.6*(2*((p*1.5)%1)-1))*np.sin(np.pi*k)**.7*.6
def splash(d=1.2):u=u_(d);return nz(len(u),500,7000)*np.exp(-u*4)*ss(0,.03,u)
def step():u=u_(.35);return boom(48,.35)+.3*nz(len(u),200,1500)*np.exp(-u*20)
def beep(f=1200,d=.12):u=u_(d);return np.sin(2*np.pi*f*u)*ss(0,.005,u)*(1-ss(d-.02,d,u))
FX=dict(boom=boom,crash=crash,whoosh=whoosh,tick=tick,bell=bell,pop=pop,heart=heart,riser=riser,fall=fall,noise=noise,rumble=rumble,zap=zap,engine=engine,splash=splash,step=step,beep=beep)
M=np.zeros((2,N))
def add(a,t0,g=1,p=0):
    i=int(t0*SR)
    if i<0:a=a[-i:];i=0
    a=a[:max(0,N-i)];M[0,i:i+len(a)]+=a*g*np.sqrt(1-p);M[1,i:i+len(a)]+=a*g*np.sqrt(1+p)
def pad(fs,a,b,g,at=.5,rel=.8):
    i0=max(0,int(a*SR));n=min(N-i0,int((b-a+rel)*SR));u=np.arange(n)/SR;en=ss(0,at,u)*(1-ss(b-a,b-a+rel,u))
    for k,q in enumerate(fs):
        for ch,de in((0,.9965),(1,1.0035)):M[ch,i0:i0+n]+=sum(np.sin(2*np.pi*q*de*h*u+k*1.7+h+.8*np.sin(2*np.pi*.17*u+k))/h**1.7 for h in(1,2,3,4,5))*en*g
CH=dict(Am=[55,82.4,110,130.8,164.8],Dm=[36.7,73.4,110,146.8,174.6],F=[43.7,87.3,110,130.8,174.6],C=[65.4,98,130.8,164.8,196],G=[49,98,123.5,146.8,196],Em=[41.2,82.4,98,123.5,164.8],E=[41.2,82.4,103.8,123.5,164.8],dis=[46.2,69.3,92.5,138.6,146.8],Cm=[65.4,98,130.8,155.6,196],Ab=[51.9,103.8,130.8,155.6,207.7],Bb=[58.3,87.3,116.5,146.8,174.6])
for ch in(0,1):M[ch]+=nz(N,25,140)*.15
P=C['pad'];tr=2**(C.get('tr',0)/12)
for i,(t0,c) in enumerate(P):
    a=tm(t0) if i else 0;b=tm(P[i+1][0]) if i+1<len(P) else DUR+.4;pad([f*tr for f in CH[c]],a,b,C.get('g',.022),.25,.5)
if C.get('bpm'): # leiser Puls
    q=0;bt=60/C['bpm'];k=0
    while q<DUR-.3:
        c=next(c for t0,c in reversed(P) if tm(t0)<=q+.1);f=CH[c][[0,2,1,3][k%4]]*tr*2;u=u_(bt*.9);add((np.sin(2*np.pi*f*u)+.35*np.sin(4*np.pi*f*u))*np.exp(-u*7)*ss(0,.005,u),q,C.get('pg',.05),.3*(-1)**k);q+=bt;k+=1
for e in C['fx']:
    k=e[2] if len(e)>2 and isinstance(e[2],dict) else {};g=k.pop('g',.2);p=k.pop('p',0);n=k.pop('n',1);dt=k.pop('dt',.5);t0=tm(e[1])
    for i in range(n):add(FX[e[0]](**k),t0+i*dt,g,p)
with wave.open(H+'/voice.wav') as w:v=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
v=np.pad(v,(0,max(0,N-len(v))))[:N];k=int(.12*SR);en=np.convolve(np.abs(v),np.ones(k)/k,'same');B=M*(1-.5*np.clip(en/.07,0,1))*.68
r={q:round(20*np.log10(.95*v[int(a*SR):int(z*SR)].std()/B[:,int(a*SR):int(z*SR)].mean(0).std()),1) for q,(a,z) in Sg.items()};lo=min(r.values())
if lo<7: # Hintergrund automatisch leiser, damit die Stimme klar bleibt
    B*=10**((lo-7)/20)
print(H.split('/')[-1],r)
M=np.tanh((B+v*.95)*1.05)
with wave.open(H+'/mix.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((M.T/np.abs(M).max()*.95*32767).astype('<i2').tobytes())
