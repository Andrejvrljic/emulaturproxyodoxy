# builds voice.wav + timeline.json ; usage: voice.py pico
import json,sys,subprocess,re,numpy as np,wave,os
eng=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__)); os.chdir(H); SR=48000
def rd(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).copy()
def trim(a):
    e=np.convolve(np.abs(a),np.ones(480)/480,'same'); i=np.where(e>0.006)[0]; return a[max(0,i[0]-600):i[-1]+1800]
def syl(w):
    w=w.lower(); return max(1,len(re.findall(r'[aeiouäöüy]+',w)))*1.0+0.12*len(re.sub(r'\W','',w))
segs=json.load(open('script.json')); out=[np.zeros(int(.06*SR),np.float32)]; t=.06; words=[];S={}
for s in segs:
    if eng=='pico': subprocess.run(['pico2wave','-l','de-DE','-w','x.wav',s['say'].replace('_',' ')],check=True); a=rd('x.wav')
    else: a=rd(f'tts_{eng}/{s["id"]}.wav')
    a=trim(a); d=len(a)/SR; S[s['id']]=[round(t,3),round(t+d,3)]
    sw,dw=s['say'].split(),s['show'].split(); assert len(sw)==len(dw)
    wt=[syl(w)+(1.4 if w[-1] in '.?:' and i<len(sw)-1 else .7 if w[-1]==',' else 0) for i,w in enumerate(sw)]; T=sum(wt); c=t
    for w,x in zip(dw,wt): words.append(dict(w=w,s=round(c,3),e=round(c+d*x/T,3),seg=s['id'])); c+=d*x/T
    g=s['gap']; out+= [a,np.zeros(int(g*SR),np.float32)]; t+=d+g
v=np.concatenate(out); dur=len(v)/SR
al=f'align_{eng}.json'
if eng!='pico' and os.path.exists(al):
    A=json.load(open(al)); assert len(A)==len(words)
    for w,a in zip(words,A): w['s'],w['e']=a
v=v/np.abs(v).max()*.89
with wave.open('voice.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((v*32767).astype('<i2').tobytes())
json.dump(dict(dur=round(dur,3),seg=S,words=words),open('timeline.json','w'),ensure_ascii=False,indent=0); print(round(dur,2),S)
