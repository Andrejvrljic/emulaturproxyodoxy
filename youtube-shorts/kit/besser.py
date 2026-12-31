# besser.py <alt> <neu> ids...: prueft jeden Satz (Verstaendlichkeit, scht/schp) und spricht nur schlechte Saetze neu; Videos ohne Aenderung bleiben unberuehrt
import sys,os,re,json,wave,numpy as np
sys.argv,ARG=[sys.argv[0],'/tmp','keins'],sys.argv[1:]
import stimme as M
from stimme import V,T,st,W,rs,trim,wt,say,SR
from aussprache import alt,scht,onset,sch_wert
from num2words import num2words
ALTD,NEU,IDS=ARG[0],ARG[1],ARG[2:]
def norm(s):
    s=re.sub(r'\d[\d.]*',lambda m:num2words(int(m[0].replace('.','') or 0),lang='de'),s.lower());s=re.sub(r'[^a-zäöüß]','',s).replace('ß','ss')
    for a,b in (('ph','f'),('aa','a'),('ah','a'),('oh','o'),('uh','u'),('äh','ä'),('öh','ö'),('üh','ü'),('eh','e'),('ee','e'),('ä','e'),('tsch','ch')):s=s.replace(a,b)
    return s
def dist(a,b):
    p=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=[i]
        for j,y in enumerate(b,1):q.append(min(p[j]+1,q[-1]+1,p[j-1]+(x!=y)))
        p=q
    return p[-1]
def hoer(a,sw,dw):
    D=len(a)/SR;r=list(W.transcribe(rs(np.pad(a,4800),SR,16000),language='de',word_timestamps=True,beam_size=5)[0]);q=[]
    for x in (x for g in r for x in g.words):
        if x.word.startswith(' ') or not q:q.append([x.word.strip(),x.start-.1])
        else:q[-1][0]+=x.word
    ws=[wt(x) for x in sw];c=np.r_[0,np.cumsum(ws)]/sum(ws)*D
    if len(q)==len(dw):c=np.r_[0,[max(0,min(D,x[1])) for x in q[1:]],D]
    h=' '.join(x[0] for x in q);z=[]
    for i,w in enumerate(dw):
        o=onset(w)
        if o is not None:z.append(sch_wert(a,SR,c[i],c[i+1],o))
    f=dist(norm(h),norm(' '.join(dw)));sch=sum(3. if v<1.5 else 1. if v<3 else 0 for v in z)
    return f+sch,c,h,[round(v,1) for v in z]
for k in IDS:
    with wave.open(f'{ALTD}/{k}/voice.wav') as f:va=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype(np.float32)/32767
    tl=json.load(open(f'{ALTD}/{k}/timeline.json'));t=.06;out=[np.zeros(int(.06*SR),np.float32)];words=[];S={};neu=0;rest=0
    for sid,tx,gap in V[k]['s']:
        dw=tx.split();s0,s1=tl['seg'][sid];a=va[int(s0*SR):int(s1*SR)].copy();p,c,h,z=hoer(a,[say(w) for w in dw],dw);p0,h0,z0=p,h,z
        if p>=1:
            lp=np.sqrt(np.mean(a**2))
            for i in range(9):
                np.random.seed(100+i);sw=[say(w) if say(w)!=w else alt(w,i//2) for w in dw]
                x,_=T.synthesize(text=' '.join(sw),voice_style=st,lang='de',total_steps=12,speed=1.18 if i<6 else 1.1);x=trim(rs(np.asarray(x).reshape(-1),T.sample_rate,SR));x=x*lp/np.sqrt(np.mean(x**2));x=x*min(1,.97/np.abs(x).max())
                q=hoer(x,sw,dw)
                if q[0]<p-.01:p,c,h,z=q;a=x
                if p<1:break
            if p<p0:neu+=1;print(k,sid,f'{p0:.0f}->{p:.0f}',z0,z,'|',h0,'=>',h,flush=True)
            else:print(k,sid,f'bleibt {p0:.0f}',z0,'|',h0,flush=True)
            rest+=p
        D=len(a)/SR;S[sid]=[round(t,3),round(t+D,3)]
        if p==p0 and h==h0 and z==z0:W0=[w for w in tl['words'] if w['seg']==sid];words+=[dict(w,s=round(w['s']-s0+t,3),e=round(w['e']-s0+t,3)) for w in W0]
        else:words+=[dict(w=w,s=round(t+c[i],3),e=round(t+c[i+1],3),seg=sid) for i,w in enumerate(dw)]
        out+=[a,np.zeros(int(gap*SR),np.float32)];t+=D+gap
    print(k,'FERTIG geaendert:',neu,'Rest:',round(rest,1),flush=True)
    if not neu:continue
    os.makedirs(f'{NEU}/{k}',exist_ok=True);v=np.concatenate(out);v=v/np.abs(v).max()*.89
    with wave.open(f'{NEU}/{k}/voice.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((v*32767).astype('<i2').tobytes())
    json.dump(dict(dur=round(len(v)/SR,3),seg=S,words=words),open(f'{NEU}/{k}/timeline.json','w'),ensure_ascii=False)
