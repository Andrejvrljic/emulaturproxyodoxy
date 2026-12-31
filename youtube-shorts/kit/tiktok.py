# tiktok.py <alt> <neu> <z.wav> ids...: TikTok-Fassung. Tauscht nur den gesprochenen Aufruf (z) gegen "100 Follower ... folg mir"; alles andere bleibt gleich
# z.wav = der neue Satz, einmal gesprochen; z.wav.json = Woerter mit Zeiten [[wort,start,ende],...]
import sys,os,json,wave,numpy as np
SR=48000;ALT,NEU,Z=sys.argv[1:4]
def lies(p):
    with wave.open(p) as f:return np.frombuffer(f.readframes(f.getnframes()),'<i2').astype(np.float32)/32767
z=lies(Z);ZW=json.load(open(Z+'.json'));D=len(z)/SR
for k in sys.argv[4:]:
    v=lies(f'{ALT}/{k}/voice.wav');t=json.load(open(f'{ALT}/{k}/timeline.json'));a,b=t['seg']['z'];i,j=int(a*SR),int(b*SR);d=D-(b-a)
    n=z*np.sqrt(np.mean(v[i:j]**2)/np.mean(z**2));n*=min(1,.95/np.abs(n).max());o=np.concatenate([v[:i],n,v[j:]])
    S={s:[a,round(a+D,3)] if s=='z' else [round(x+d,3) for x in q] if q[0]>a else q for s,q in t['seg'].items()};W=[w for w in t['words'] if w['s']<a and w['seg']!='z']+[dict(w=w,s=round(a+s,3),e=round(a+e,3),seg='z') for w,s,e in ZW]+[dict(w,s=round(w['s']+d,3),e=round(w['e']+d,3)) for w in t['words'] if w['seg']!='z' and w['s']>a]
    assert len(W)==len(t['words'])-sum(w['seg']=='z' for w in t['words'])+len(ZW);os.makedirs(f'{NEU}/{k}',exist_ok=True)
    with wave.open(f'{NEU}/{k}/voice.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((o*32767).astype('<i2').tobytes())
    json.dump(dict(dur=round(len(o)/SR,3),seg=S,words=W,tt=1),open(f'{NEU}/{k}/timeline.json','w'),ensure_ascii=False)
print(len(sys.argv)-4,'fertig, Aufruf',round(D,2),'s')
