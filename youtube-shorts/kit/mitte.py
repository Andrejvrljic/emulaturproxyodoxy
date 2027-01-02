# mitte.py: kurze, passende Bitte um ein Abo / einen Follow nach etwa einem Viertel des Videos (Abschnitt "m")
#   sprechen:  python mitte.py sprich yt|tt <tonordner> [ids]      -> <tonordner>/<id>-yt.wav + .json (bester von mehreren Versuchen)
#   einbauen:  python mitte.py bau yt|tt <tonordner> <neu> <z.wav> <alt1,alt2> [ids]   (tt tauscht zusaetzlich den Schluss gegen "100 Follower")
import sys,os,json,wave,numpy as np
SR=48000;A=dict(yt='Abonniere kurz',tt='Folg mir kurz')
# id: (nach welchem Satz, Fortsetzung)
M={'0101a':('b','denn gleich wird es richtig weit!'),'0101':('b','denn gleich wird es heiß!'),'0101b':('b','wenn dein Herz auch schlägt!'),'0201a':('b','denn jetzt wird es gefährlich!'),'0201':('b','bevor du wegfliegst!'),'0201b':('b','solange du so stark bist!'),
'0301a':('b','denn gleich knallt es!'),'0301':('b','bevor er dich frisst!'),'0301b':('b','denn gleich wird es heiß!'),'0401a':('b','denn jetzt wird es eiskalt!'),'0401':('b','solange du noch fällst!'),'0401b':('b','aber fass ihn nicht an!'),
'0501a':('b','bevor er explodiert!'),'0501':('b','bevor er einschlägt!'),'0501b':('b','solange du noch wach bist!'),'0601a':('b','wenn du nur ein Herz hast!'),'0601':('b','bevor du schmilzt!'),'0601b':('b','denn jetzt wird es spannend!'),
'0701a':('b','und dann heben wir ab!'),'0701':('b','denn gleich wird es schneller!'),'0701b':('b','bevor es kracht!'),'0801a':('b','aber fass ihn nicht an!'),'0801':('b','solange du noch Licht hast!'),'0801b':('b','denn gleich kommt der Sand!'),
'0901a':('b','denn jetzt kommt ihr Trick!'),'0901':('b','aber lauf dabei weiter!'),'0901b':('d','aber lass die Tür zu!'),'1001a':('c','bevor er wegfliegt!'),'1001':('b','denn gleich kocht deine Spucke!'),'1001b':('b','bevor alles nass wird!'),
'1101a':('c','denn er kann noch mehr!'),'1101':('b','aber lass den Löffel liegen!'),'1101b':('b','denn gleich explodiert etwas!'),'1201a':('b','denn gleich wird er riesig!'),'1201':('b','denn gleich kommt die Welle!'),'1201b':('b','denn gleich knallt es!'),
'1301a':('b','bevor es die Ameisen tun!'),'1301':('c','aber fall nicht rein!'),'1301b':('b','und dann falten wir weiter!'),'1401a':('b','denn jetzt wird es noch verrückter!'),'1401':('b','aber leise, er schläft!'),'1401b':('b','und halt dir die Ohren zu!'),
'1501a':('b','dann verrate ich dir, warum!'),'1501':('b','denn jetzt wird es getestet!'),'1501b':('b','bevor du auch verschwindest!'),'1601a':('b','dann erkläre ich dir die Ecken!'),'1601':('b','und mach dich bereit!'),'1601b':('b','aber geh nicht näher ran!'),
'1701a':('b','wenn du Honig magst!'),'1701':('b','solange du noch drin steckst!'),'1701b':('b','denn jetzt wird es verrückt!'),'1801a':('c','solange du noch zwei Hände hast!'),'1801':('b','denn jetzt kommt der Riese!'),'1801b':('b','solange er noch Ringe hat!'),
'1901a':('b','solange du noch wach bist!'),'1901':('c','denn gleich donnert es!'),'1901b':('b','dann bist du nicht so allein!'),'2001a':('b','aber leise, er schläft!'),'2001':('b','solange noch Licht brennt!'),'2001b':('a','und dann rate mal!'),
'0101m':('b','denn gleich wirst du ganz lang!'),'0201m':('b','denn gleich wird es richtig tief!'),'0301m':('b','aber setz keine Maske auf!'),'0401m':('b','bevor sie weg ist!'),'0501m':('b','du kleine Lampe!'),'0601m':('b','denn gleich glitzert es!'),'0701m':('b','bevor der Hai Hunger bekommt!'),
'0801m':('b','aber hinterlass keine Spuren!'),'0901m':('b','denn jetzt kommt der Gewinner!'),'1001m':('b','sonst riecht das dein Hund!'),'1101m':('b','dann zeige ich dir, was passiert!'),'1201m':('b','solange sie noch fliegt!'),'1301m':('b','und dann heben wir ab!'),'1401m':('b','er freut sich darüber!'),
'1501m':('b','es dauert nur vier Sekunden!'),'1601m':('b','aber vergiss es nicht!'),'1701m':('b','und iss ruhig weiter!'),'1801m':('b','bevor wir ihn verwischen!'),'1901m':('b','bevor es regnet!'),'2001m':('b','denn gleich wird es noch verrückter!'),
'0301w':('b','bevor er das Maul zumacht!'),'0401w':('b','solange du noch fällst!'),'0601w':('b','bevor der Blitz kommt!'),'0701w':('b','bevor du zu schwer wirst!'),'0801w':('b','bevor er unten ist!'),'0901w':('b','dann verrate ich dir die Wahrheit!'),
'1001w':('b','bevor es hier stinkt!'),'1101w':('b','bevor er dich packt!'),'1201w':('b','bevor du kleben bleibst!'),'1301w':('b','solange du noch da bist!'),'1401w':('b','sonst ist der Tag schon vorbei!'),'1501w':('b','bevor die Tränen kommen!')}
satz=lambda k,p:f'{A[p]}, {M[k][1]}'
def lies(f):
    with wave.open(f) as w:return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32767
def schreib(f,a):
    with wave.open(f,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype('<i2').tobytes())
if __name__=='__main__' and sys.argv[1]=='sprich':
    p,O,IDS=sys.argv[2],sys.argv[3],sys.argv[4:] or list(M);os.makedirs(O,exist_ok=True);sys.argv=['x','/tmp','/tmp']
    import besser as B
    from aussprache import alt
    for k in IDS:
        f=f'{O}/{k}-{p}.wav'
        if os.path.exists(f+'.json'):continue
        dw=satz(k,p).split();best=None
        for i in range(8):
            np.random.seed(40+i);sw=[alt(w,i//2) for w in dw];x,_=B.T.synthesize(text=' '.join(sw),voice_style=B.st,lang='de',total_steps=12,speed=1.18 if i<5 else 1.12);a=B.trim(B.rs(np.asarray(x).reshape(-1),B.T.sample_rate,SR));q=B.hoer(a,sw,dw)
            if best is None or q[0]<best[0]-.01:best=(q[0],a,q[1],q[2])
            if best[0]<1:break
        s,a,c,h=best;schreib(f,a/np.abs(a).max()*.89);json.dump([[w,round(float(c[j]),3),round(float(c[j+1]),3)] for j,w in enumerate(dw)],open(f+'.json','w'),ensure_ascii=False);print(f'{k} {p} {s:.0f} {len(a)/SR:.2f}s {h}',flush=True)
if __name__=='__main__' and sys.argv[1]=='bau':
    p,O,NEU,Z,ALT,IDS=sys.argv[2],sys.argv[3],sys.argv[4],sys.argv[5],sys.argv[6].split(','),sys.argv[7:] or list(M)
    for k in IDS:
        d=next(f'{a}/{k}' for a in ALT if os.path.exists(f'{a}/{k}/voice.wav'));v=lies(d+'/voice.wav');t=json.load(open(d+'/timeline.json'));out=[v[:int(t['seg']['a'][0]*SR)]];pos=out[0].size/SR;S={};W=[];sg=sorted(t['seg'].items(),key=lambda q:q[1][0]);rms=lambda a:np.sqrt(np.mean(a**2))
        def dazu(sid,a,w,gap):
            global pos
            S[sid]=[round(pos,3),round(pos+len(a)/SR,3)];W.extend(dict(w=x,s=round(pos+s,3),e=round(pos+e,3),seg=sid) for x,s,e in w);out.append(a);out.append(np.zeros(int(gap*SR),np.float32));pos+=len(a)/SR+int(gap*SR)/SR
        neu=lambda f,r:(lambda a:(lambda b:b*min(1,.95/np.abs(b).max()))(a*r/rms(a)))(lies(f))
        for i,(sid,(a,b)) in enumerate(sg):
            x=v[int(a*SR):int(b*SR)];gap=(sg[i+1][1][0] if i+1<len(sg) else t['dur'])-b;w=[(q['w'],q['s']-a,q['e']-a) for q in t['words'] if q['seg']==sid];r=rms(x)
            if sid=='z' and p=='tt':x=neu(Z,r);w=json.load(open(Z+'.json'))
            dazu(sid,x,w,gap)
            if sid==M[k][0]:dazu('m',neu(f'{O}/{k}-{p}.wav',r),json.load(open(f'{O}/{k}-{p}.wav.json')),.3)
        o=np.concatenate(out);os.makedirs(f'{NEU}/{k}',exist_ok=True);schreib(f'{NEU}/{k}/voice.wav',o);json.dump(dict(dur=round(len(o)/SR,3),seg=S,words=W,**({'tt':1} if p=='tt' else {})),open(f'{NEU}/{k}/timeline.json','w'),ensure_ascii=False)
    print(p,len(IDS),'eingebaut')
