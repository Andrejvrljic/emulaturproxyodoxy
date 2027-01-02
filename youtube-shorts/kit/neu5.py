# neu5.py: Upload-Angaben fuer die zweite Reihe "Was passiert, wenn ..." (1001w bis 1501w). Eingeplant, siehe UPLOAD-LISTE-5.md.
import json
from texte import V
from liste import besch,wann,name
json.dump([dict(id=k,datum=wann(k)[0],zeit=wann(k)[1],datei=name(k),titel=V[k]['titel'],besch=besch(V[k])) for k in ['1001w','1101w','1201w','1301w','1401w','1501w']],open('upload5.json','w'),ensure_ascii=False,indent=1)
