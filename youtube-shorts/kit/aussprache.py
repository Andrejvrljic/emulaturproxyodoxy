# Aussprache: Schreibweisen, mit denen die Stimme deutsch klingt, und Messung, ob "st/sp" als "scht/schp" gesprochen wird
import re,numpy as np
PRE='ge|be|ent|er|ver|zer|an|auf|aus|über|unter|vor|un|unvor|unzer|abge|ange|aufge|ausge'
KOMP='raum|milch|neutronen|freiheits|hoch|still|frost|sand'
NICHT=re.compile(r'^(best|beste|besten|bester|bestes|erst|erste|ersten|erster|erstes|erstmal|anstatt)$',re.I)
O=re.compile(rf'^(?:({PRE})|({KOMP}))?(s)([tp])(?=[a-zäöür])',re.I)
def scht(w):
    b=re.sub(r'\W','',w);m=O.match(w)
    if not m or NICHT.match(b):return w
    v=m[1] or m[2] or '';gr=m[3].isupper() or m[2]
    return v+('-' if m[2] else '')+('Sch' if gr else 'sch')+m[4]+w[m.end():]
def onset(w):
    b=re.sub(r'\W','',w);m=O.match(b)
    return None if not m or NICHT.match(b) else len(m[1] or m[2] or '')/len(b)
# Woerter, die sonst undeutlich klingen: erste Schreibweise wird zuerst probiert
ALT={'delfin':['Delfien'],'gähnen':['Gähnen','Gäh-nen','Gehnen'],'gegähnt':['gegähnt','gegehnt'],'ameise':['Ameise','Ah-meise','Ahmeise'],'ameisen':['Ameisen','Ah-meisen','Ahmeisen'],'mond':['Mond','Mohnd','Moond'],'mars':['Mars','Marrs'],'krake':['Krake','Krahke'],'zitteraal':['Zitter-Aal','Zitteraal'],'seeungeheuer':['See-Ungeheuer','Seh-Ungeheuer'],'unsterbliche':['unschterbliche','un-schterbliche'],'qualle':['Qualle','Kwalle'],'lebst':['lebst','lehbst','lehpst'],'hebst':['hebst','hehbst','hehpst'],'weltall':['Welt-All','Weltall'],'nilpferde':['Nil-Pferde','Nielpferde'],'beteigeuze':['Beteigeuze','Betei-Geuze'],'atmet':['atmet','ahtmet'],'lähmt':['lähmt','lehmt'],'zunge':['Zunge','Zunge'],'bermudadreieck':['Bermuda-Dreieck'],'schwimmbecken':['Schwimm-Becken','Schwimmbecken'],'axolotl':['Axolotl','Axo-lotl'],'fünfzig':['fünfzig','fünfzich']}
def alt(w,i):
    m=re.match(r'^(\W*)(.*?)(\W*)$',w);L=ALT.get(m[2].lower())
    if not L:return scht(w)
    x=L[i%len(L)];x=x[0].upper()+x[1:] if m[2][0].isupper() else x[0].lower()+x[1:]
    return m[1]+x+m[3]
def reib(a,sr):
    """Reibelaute im Ton: Liste (Zeit, Dauer, dB). sch = deutlich ueber 0, s = unter 0"""
    n=int(.02*sr);h=int(.005*sr);w=np.hanning(n);f=np.fft.rfftfreq(n,1/sr);R=[]
    for i in range(0,len(a)-n,h):
        P=np.abs(np.fft.rfft(a[i:i+n]*w))**2+1e-12;lo=P[(f>80)&(f<1500)].sum();m=P[(f>=1800)&(f<5000)].sum();hi=P[(f>=5500)&(f<12000)].sum()
        R.append((i/sr,(m+hi)>2*lo and (m+hi)>1.5e-2,10*np.log10(m/hi)))
    out=[];c=[]
    for t,b,q in R+[(9e9,False,0)]:
        if b:c.append((t,q))
        else:
            if len(c)>=5:out.append((c[0][0],c[-1][0]-c[0][0]+.02,float(np.median([x[1] for x in c]))))
            c=[]
    return out
def sch_wert(a,sr,s,e,o):
    t0=s+o*(e-s);i=max(0,int((t0-.12)*sr));return max([q[2] for q in reib(a[i:int((t0+.26)*sr)],sr)],default=-20.)
