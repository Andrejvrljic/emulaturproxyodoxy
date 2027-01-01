# erzeugt UPLOAD-LISTE.md: Datum, Dateiname, Titel, Beschreibung zum Kopieren
from texte import V
o=['# Upload-Liste','','Jedes Video: auf YouTube „Geplant“ wählen, Datum wie unten, Uhrzeit 14:00 (deutsche Zeit). „Nicht speziell für Kinder“, Kategorie Bildung, KI-Kennzeichnung „Ja“.','']
def besch(v):
    return v['besch']+'\n\nQuellen:\n'+'\n'.join(v['quellen'])+'\n\nDie Stimme ist KI-generiert, die Animation wurde mit KI erstellt.\n\n'+v['tags']
MOND=dict(titel='Plötzlich ist der Mond weg. Das passiert mit der Erde 🌑',besch='''Was wäre, wenn der Mond von einer Sekunde auf die andere verschwindet?

Zuerst merkt es auf der Erde niemand: Sein letztes Licht braucht noch rund 1,3 Sekunden. Dann wird die Nacht über 100 Mal dunkler als bei Vollmond. Ebbe und Flut schrumpfen auf etwa ein Drittel, und viele Korallen verlieren ihr Zeichen zum Vermehren. Über Millionen Jahre könnte sogar die Erde kippen. Wie stark, ist in der Forschung umstritten: Manche Rechnungen kommen auf bis zu 85 Grad, andere auf deutlich weniger.

Vereinfacht: Größen und Abstände sind nicht maßstabsgetreu, die kippende Erde ist ein Beispiel. Und keine Sorge: Der Mond bleibt.''',tags='#Mond #Weltraum #Shorts',quellen=['Ebbe und Flut: https://www.popsci.com/what-would-happen-if-moon-suddenly-disappeared','Korallen (NOAA): https://flowergarden.noaa.gov/education/coralspawning.html','Neigung der Erde (NASA): https://ntrs.nasa.gov/citations/20040068133','Neigung der Erde (Li & Batygin 2014): https://arxiv.org/abs/1404.7505','Helligkeit bei Mondlicht: https://en.wikipedia.org/wiki/Moonlight'])
# Dateiname der zweiten Reihe, z. B. 2027-01-01-09.mp4
def name(k):
    d,z=wann(k);return f'{d}-{z[:2]}'+('w' if k[4:]=='w' else '')+'.mp4'
# Kennung -> (Datum, Uhrzeit): TTMM = 14:00, TTMMa = 09:00, TTMMb = 18:00
def wann(k):
    return ('2026-' if k[2:4]=='12' else '2027-')+k[2:4]+'-'+k[:2],{'':'14:00','a':'09:00','b':'18:00','m':'12:00','w':'12:00'}[k[4:]]
def eintrag(d,z,datei,v):
    assert len(v['titel'])<=70,(datei,len(v['titel']))
    t,m,j=d[8:],d[5:7],d[:4]
    return [f'## {t}.{m}.{j}, {z} Uhr','',f'Datei: `{datei}`','','Titel:','```',v['titel'],'```','Beschreibung:','```',besch(v),'```','']
if __name__=='__main__':
    import json
    A=[k for k in V if k!='outro' and len(k)==4];N=sorted((k for k in V if len(k)==5 and k[4:] in 'ab'),key=wann)
    # erste Reihe (14 Uhr, schon eingeplant) und zweite Reihe (9 und 18 Uhr) bleiben getrennt, damit nichts doppelt hochgeladen wird
    D=[('2026-12-31',MOND)]+[(wann(k)[0],V[k]) for k in A]
    json.dump([dict(datum=d,titel=v['titel'],besch=besch(v)) for d,v in D],open('upload.json','w'),ensure_ascii=False,indent=1)
    json.dump([dict(id=k,datum=wann(k)[0],zeit=wann(k)[1],datei=name(k),titel=V[k]['titel'],besch=besch(V[k])) for k in N],open('upload2.json','w'),ensure_ascii=False,indent=1)
    for k in A:o+=eintrag(*wann(k),wann(k)[0]+'.mp4',V[k])
    open('UPLOAD-LISTE.md','w').write('\n'.join(o))
    M=sorted((k for k in V if k[4:]=='m'),key=wann);json.dump([dict(id=k,datum=wann(k)[0],zeit=wann(k)[1],datei=name(k),titel=V[k]['titel'],besch=besch(V[k])) for k in M],open('upload3.json','w'),ensure_ascii=False,indent=1)
    q=['# Upload-Liste 3: jeden Tag 12 Uhr','']
    for k in M:q+=eintrag(*wann(k),name(k),V[k])
    open('UPLOAD-LISTE-3.md','w').write('\n'.join(q))
    X=sorted((k for k in V if k[4:]=='w'),key=wann);json.dump([dict(id=k,datum=wann(k)[0],zeit=wann(k)[1],datei=name(k),titel=V[k]['titel'],besch=besch(V[k])) for k in X],open('upload4.json','w'),ensure_ascii=False,indent=1)
    q=['# Upload-Liste 4: „Was passiert, wenn …“','','Gedacht für 12 Uhr anstelle des Videos mit gleichem Datum aus Liste 3.','']
    for k in X:q+=eintrag(*wann(k),name(k),V[k])
    open('UPLOAD-LISTE-4.md','w').write('\n'.join(q))
    p=['# Upload-Liste 2: jeden Tag 9 Uhr und 18 Uhr','','Stand 31.12.2026: alle 41 Videos sind in YouTube Studio **eingeplant**. Nicht noch einmal hochladen. „Nicht speziell für Kinder“, Kategorie Bildung, KI-Kennzeichnung „Ja“, Uhrzeit ist deutsche Zeit.','']
    for k in N:p+=eintrag(*wann(k),name(k),V[k])
    open('UPLOAD-LISTE-2.md','w').write('\n'.join(p))
    print(len(A),'alte,',len(N),'neue')
