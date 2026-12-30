import json,os,subprocess,sys,numpy as np,re
from faster_whisper import WhisperModel
os.chdir(os.path.dirname(os.path.abspath(__file__)));T=json.load(open('timeline.json'));m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32);out=[]
for sid,(s,e) in T['seg'].items():
    ws=[w for w in T['words'] if w['seg']==sid]; r=list(m.transcribe(a[max(0,int((s-.1)*16000)):int((e+.1)*16000)],language='de',word_timestamps=True,beam_size=5)[0])
    q=[w for g in r for w in g.words]; q2=[]
    for w in q:
        if w.word.startswith(' ') or not q2: q2.append([w.word.strip(),w.start,w.end])
        else: q2[-1][0]+=w.word; q2[-1][2]=w.end
    ok=len(q2)==len(ws); print(sid,'OK ' if ok else 'MISMATCH',' '.join(x[0] for x in q2))
    if ok:
        b=[max(s,min(e,s-.1+x[1])) for x in q2]; b[0]=s
        for i in range(len(ws)): out.append([round(b[i],3),round(b[i+1] if i+1<len(ws) else e,3)])
    else: out+=[[w['s'],w['e']] for w in ws]
json.dump(out,open(f'align_{sys.argv[1]}.json','w'))
