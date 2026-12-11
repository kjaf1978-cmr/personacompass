import json
C=['val','depth','career','dev','team','ux','cost','offline','lang','privacy','trust']
# product criterion scores (0-10); 'lang' is computed per persona
S={
'PersonaCompass':dict(val=5.5,depth=7.5,career=5.5,dev=8,team=5.5,ux=7.5,cost=10,offline=10,privacy=9.5,trust=3),
'16Personalities':dict(val=4.5,depth=7,career=7,dev=5.5,team=6.5,ux=9,cost=8.5,offline=2,privacy=5,trust=7),
'Truity':dict(val=6,depth=7,career=8,dev=6,team=6,ux=8,cost=7,offline=2,privacy=5,trust=7),
'Insights Discovery':dict(val=6.5,depth=9,career=4,dev=7,team=9.5,ux=7,cost=2,offline=3,privacy=6,trust=9),
'CliftonStrengths':dict(val=7,depth=8,career=6,dev=7.5,team=8.5,ux=8,cost=6,offline=2,privacy=6,trust=9),
'MBTI (official)':dict(val=6.5,depth=7.5,career=8,dev=6.5,team=8,ux=7.5,cost=5,offline=2,privacy=6,trust=9),
'Cloverleaf':dict(val=6,depth=6,career=3,dev=8.5,team=9,ux=7.5,cost=4,offline=1,privacy=5,trust=7.5),
}
LANG={'PersonaCompass':set('en fr de zh es it sw ar ru'.split()),'16Personalities':set('en fr de zh es it ar ru pt'.split()),'Truity':{'en'},
'Insights Discovery':set('en fr de zh es it ar ru pt'.split()),'CliftonStrengths':set('en fr de zh es it ru pt'.split())|{'ar~'},'MBTI (official)':set('en fr de es pt'.split()),'Cloverleaf':{'en'}}
ENG={'good':7,'moderate':5,'low':3,'native':10}
P=[('Amina, 24, Nairobi – early career','sw','good',dict(val=8,depth=10,career=16,dev=10,team=2,ux=12,cost=16,offline=10,lang=8,privacy=4,trust=4),'SSA',.14),
('Wei, 35, Shenzhen – team lead','zh','low',dict(val=10,depth=10,career=2,dev=10,team=18,ux=10,cost=6,offline=2,lang=14,privacy=12,trust=6),'EAs',.21),
('Ana, 29, São Paulo – designer','pt','moderate',dict(val=10,depth=14,career=8,dev=12,team=4,ux=14,cost=10,offline=2,lang=12,privacy=6,trust=8),'LAm',.08),
('Sophie, 50, Lyon – HR partner','fr','moderate',dict(val=16,depth=12,career=2,dev=10,team=22,ux=6,cost=6,offline=0,lang=8,privacy=6,trust=12),'WEu',.03),
('Jules, 45, Germany – leader, travels','de','good',dict(val=12,depth=12,career=2,dev=14,team=12,ux=10,cost=6,offline=12,lang=6,privacy=8,trust=6),'WEu',.03),
('Fatima, 31, Cairo – teacher','ar','low',dict(val=10,depth=12,career=10,dev=12,team=6,ux=12,cost=12,offline=6,lang=14,privacy=4,trust=2),'MENA',.07),
('Dmitri, 28, Moscow – developer','ru','good',dict(val=14,depth=14,career=6,dev=10,team=4,ux=10,cost=10,offline=2,lang=6,privacy=14,trust=10),'EEu',.05),
('Priya, 38, Bangalore – exec coach','en','native',dict(val=16,depth=14,career=4,dev=12,team=12,ux=6,cost=4,offline=0,lang=4,privacy=8,trust=20),'SAs',.25),
('Mike, 58, Ohio – small business','en','native',dict(val=8,depth=8,career=0,dev=10,team=18,ux=18,cost=12,offline=0,lang=6,privacy=6,trust=14),'NAm',.05),
('Lucia, 19, Rome – student','it','moderate',dict(val=8,depth=10,career=22,dev=8,team=2,ux=14,cost=14,offline=4,lang=10,privacy=4,trust=4),'WEu',.03)]
def lang(prod,l,eng):
    s=LANG[prod]
    if l in s: return 10
    if l+'~' in s: return 6
    if prod=='PersonaCompass' and l=='pt': return 6   # Spanish proxy
    if prod=='MBTI (official)': return max(6,ENG[eng])  # practitioner route in more languages
    return ENG[eng]
out={}
for prod in S:
    row=[]
    for name,l,eng,w,reg,ww in P:
        sc=dict(S[prod]);sc['lang']=lang(prod,l,eng)
        if prod=='PersonaCompass' and reg=='EAs': sc['val']-=1   # midpoint answering → less stable bands (validation: 27 % band changes vs ~9 %)
        assert sum(w.values())==100
        row.append(round(sum(w[c]*sc[c] for c in C)/100*2,1))
    out[prod]=row
names=[p[0].split(',')[0] for p in P]
print('%-20s'%'',' '.join('%6s'%n[:6] for n in names),'| equal  world')
for prod,row in out.items():
    eq=sum(row)/len(row);wd=sum(r*p[5] for r,p in zip(row,P))/sum(p[5] for p in P)
    print('%-20s'%prod,' '.join('%6.1f'%r for r in row),'| %5.1f  %5.1f'%(eq,wd))
json.dump({'names':names,'scores':out},open('/tmp/rescore.json','w'))
