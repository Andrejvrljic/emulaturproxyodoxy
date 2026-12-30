# erzeugt UPLOAD-LISTE.md: Datum, Dateiname, Titel, Beschreibung zum Kopieren
from texte import V
o=['# Upload-Liste','','Jedes Video: auf YouTube „Geplant“ wählen, Datum wie unten, Uhrzeit 14:00 (deutsche Zeit). „Nicht speziell für Kinder“, Kategorie Bildung, KI-Kennzeichnung „Ja“.','']
def besch(v):
    return v['besch']+'\n\nQuellen:\n'+'\n'.join(v['quellen'])+'\n\nDie Stimme ist KI-generiert, die Animation wurde mit KI erstellt.\n\n'+v['tags']
if __name__=='__main__':
    for k,v in V.items():
        if k=='outro':continue
        d=f'{k[:2]}.{k[2:]}.2027';assert len(v['titel'])<=70,(k,len(v['titel']))
        o+=[f'## {k[:2]}.{k[2:]}.2027, 14:00 Uhr','',f'Datei: `2027-{k[2:]}-{k[:2]}.mp4`','','Titel:','```',v['titel'],'```','Beschreibung:','```',besch(v),'```','']
    open('UPLOAD-LISTE.md','w').write('\n'.join(o))
