import sys,json,os,wave,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); segs=json.load(open(H+'/script.json')); V=sys.argv[1]
def sv(p,a,sr):
    a=np.asarray(a,np.float32).reshape(-1); os.makedirs(os.path.dirname(p),exist_ok=True)
    with wave.open(p,'wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
from supertonic import TTS
t=TTS(auto_download=True)
for v in sys.argv[1:]:
    st=t.get_voice_style(voice_name=v); np.random.seed(7)
    for s in segs:
        w,d=t.synthesize(text=s['say'].replace('_',' '),voice_style=st,lang='de',total_steps=12,speed=1.14); sv(f'{H}/tts_{v}/{s["id"]}.wav',w,t.sample_rate)
