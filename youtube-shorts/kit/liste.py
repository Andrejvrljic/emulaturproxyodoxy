# erzeugt UPLOAD-LISTE.md: Datum, Dateiname, Titel, Beschreibung zum Kopieren
from texte import V
o=['# Upload-Liste','','Jedes Video: auf YouTube „Geplant“ wählen, Datum wie unten, Uhrzeit 14:00 (deutsche Zeit). „Nicht speziell für Kinder“, Kategorie Bildung, KI-Kennzeichnung „Ja“.','']
def besch(v):
    return v['besch']+'\n\nQuellen:\n'+'\n'.join(v['quellen'])+'\n\nDie Stimme ist KI-generiert, die Animation wurde mit KI erstellt.\n\n'+v['tags']
MOND=dict(titel='Plötzlich ist der Mond weg. Das passiert mit der Erde 🌑',besch='''Was wäre, wenn der Mond von einer Sekunde auf die andere verschwindet?

Zuerst merkt es auf der Erde niemand: Sein letztes Licht braucht noch rund 1,3 Sekunden. Dann wird die Nacht über 100 Mal dunkler als bei Vollmond. Ebbe und Flut schrumpfen auf etwa ein Drittel, und viele Korallen verlieren ihr Zeichen zum Vermehren. Über Millionen Jahre könnte sogar die Erde kippen. Wie stark, ist in der Forschung umstritten: Manche Rechnungen kommen auf bis zu 85 Grad, andere auf deutlich weniger.

Vereinfacht: Größen und Abstände sind nicht maßstabsgetreu, die kippende Erde ist ein Beispiel. Und keine Sorge: Der Mond bleibt.''',tags='#Mond #Weltraum #Shorts',quellen=['Ebbe und Flut: https://www.popsci.com/what-would-happen-if-moon-suddenly-disappeared','Korallen (NOAA): https://flowergarden.noaa.gov/education/coralspawning.html','Neigung der Erde (NASA): https://ntrs.nasa.gov/citations/20040068133','Neigung der Erde (Li & Batygin 2014): https://arxiv.org/abs/1404.7505','Helligkeit bei Mondlicht: https://en.wikipedia.org/wiki/Moonlight'])
if __name__=='__main__':
    import json
    D=[('2026-12-31',MOND)]+[(f'2027-{k[2:]}-{k[:2]}',v) for k,v in V.items() if k!='outro']
    json.dump([dict(datum=d,titel=v['titel'],besch=besch(v)) for d,v in D],open('upload.json','w'),ensure_ascii=False,indent=1)
    for k,v in V.items():
        if k=='outro':continue
        d=f'{k[:2]}.{k[2:]}.2027';assert len(v['titel'])<=70,(k,len(v['titel']))
        o+=[f'## {k[:2]}.{k[2:]}.2027, 14:00 Uhr','',f'Datei: `2027-{k[2:]}-{k[:2]}.mp4`','','Titel:','```',v['titel'],'```','Beschreibung:','```',besch(v),'```','']
    open('UPLOAD-LISTE.md','w').write('\n'.join(o))
