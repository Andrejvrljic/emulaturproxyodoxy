# fertig.py <ordner mit L00..> <ausgabe.mp4>: Kapitel zusammensetzen (Bild kopiert, Ton einmal gemeinsam ausgesteuert), Kapitelzeiten ausgeben
import sys,subprocess,json,os
W,O=sys.argv[1:3];I=['L%02d'%i for i in range(11)];N=['Los geht es','Merkur','Venus','Erde','Mars','Jupiter','Saturn','Uranus','Neptun','Pluto','Die Rangliste']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
run=lambda *a:subprocess.run(a,check=True,capture_output=True,text=True)
t=0;v=open(W+'/v.txt','w');L=[]
for i,n in zip(I,N):
    f=f'{W}/{i}/final.mp4';d=float(run('ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',f).stdout)
    run('ffmpeg','-v','error','-y','-i',f'{W}/{i}/mix.wav','-af',f'apad,atrim=0:{d:.6f},asetpts=PTS-STARTPTS','-ar','48000','-ac','2',f'{W}/{i}/t.wav')
    v.write(f"file '{i}/final.mp4'\n");L.append(f'{int(t)//60}:{int(t)%60:02d} {n}');t+=d
v.close();open(W+'/a.txt','w').write(''.join(f"file '{i}/t.wav'\n" for i in I))
run('ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',W+'/a.txt','-c','copy',W+'/a.wav')
m=subprocess.run(['ffmpeg','-i',W+'/a.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;m=json.loads(m[m.rindex('{'):])
af=f"loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}"
run('ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',W+'/v.txt','-i',W+'/a.wav','-map','0:v','-map','1:a','-c:v','copy','-af',af,'-ar','48000','-c:a','aac','-b:a','256k','-movflags','+faststart',O)
print(f'{t:.1f} s',m['input_i'],'LUFS vorher');print('\n'.join(L))
