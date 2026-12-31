# stimme.py <ordner> [ids...]: Stimme + Untertitel-Zeiten fuer alle Videos (Modelle nur einmal laden)
import sys,os,re,json,wave,subprocess,numpy as np
from texte import V,SAY
from num2words import num2words
OUT=sys.argv[1];IDS=sys.argv[2:] or list(V);SR=48000
def say(w):
    if w in SAY:return SAY[w]
    m=re.fullmatch(r'([\d.]*\d)([.,?:!]?)',w)
    return num2words(int(m[1].replace('.','')),lang='de')+m[2] if m else w
from supertonic import TTS
from faster_whisper import WhisperModel
T=TTS(auto_download=True);st=T.get_voice_style(voice_name='M1');W=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
def rs(a,s,d):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','1','-ar',str(s),'-i','-','-f','f32le','-ar',str(d),'-'],input=np.asarray(a,np.float32).tobytes(),capture_output=True,check=True).stdout
    return np.frombuffer(p,np.float32).copy()
def trim(a):
    e=np.convolve(np.abs(a),np.ones(480)/480,'same');i=np.where(e>.006)[0];return a[max(0,i[0]-600):i[-1]+1800]
def wt(w):
    return max(1,len(re.findall(r'[aeiouäöüy]+',w.lower())))+.12*len(re.sub(r'\W','',w))+(1.4 if w[-1] in '.?:!' else .7 if w[-1]==',' else 0)
for k in (IDS if __name__=="__main__" else []):
    d=f'{OUT}/{k}';os.makedirs(d,exist_ok=True);t=.06;out=[np.zeros(int(.06*SR),np.float32)];words=[];S={};bad=0;np.random.seed(7)
    for sid,tx,gap in V[k]['s']:
        dw=tx.split();sw=[say(w) for w in dw]
        w,_=T.synthesize(text=' '.join(sw),voice_style=st,lang='de',total_steps=12,speed=1.18);a=trim(rs(np.asarray(w).reshape(-1),T.sample_rate,SR));D=len(a)/SR;S[sid]=[round(t,3),round(t+D,3)]
        r=list(W.transcribe(rs(np.pad(a,4800),SR,16000),language='de',word_timestamps=True,beam_size=5)[0]);q=[]
        for x in (x for g in r for x in g.words):
            if x.word.startswith(' ') or not q:q.append([x.word.strip(),x.start-.1])
            else:q[-1][0]+=x.word
        g=wtot=None;ws=[wt(x) for x in sw];c=np.r_[0,np.cumsum(ws)]/sum(ws)*D
        if len(q)==len(dw): c=np.r_[0,[max(0,min(D,x[1])) for x in q[1:]],D]
        n=lambda s:re.sub(r'[^a-zäöüß0-9]','',s.lower())
        if n(''.join(x[0] for x in q))!=n(tx):bad+=1;print(k,sid,'GEHOERT:',' '.join(x[0] for x in q),flush=True)
        for i,x in enumerate(dw):words.append(dict(w=x,s=round(t+c[i],3),e=round(t+c[i+1],3),seg=sid))
        out+=[a,np.zeros(int(gap*SR),np.float32)];t+=D+gap
    v=np.concatenate(out);v=v/np.abs(v).max()*.89
    with wave.open(d+'/voice.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((v*32767).astype('<i2').tobytes())
    json.dump(dict(dur=round(len(v)/SR,3),seg=S,words=words),open(d+'/timeline.json','w'),ensure_ascii=False);print(k,'DAUER',round(len(v)/SR,1),flush=True)
