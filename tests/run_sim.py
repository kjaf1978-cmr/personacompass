import json, sys
from playwright.sync_api import sync_playwright
URL='file:///home/claude/repo/index.html'
# Region weights ≈ share of world adult population; style parameters are stylised from the
# cross-cultural response-style literature (midpoint: East Asia; extremity: Americas, MENA;
# acquiescence: cultures valuing harmony/similarity, Latin America, Africa, South Asia).
REG=[
 {'id':'EAs','label':'East Asia (CN/JP/KR)','w':.21,'acq':.05,'ext':-.30,'mid':.25},
 {'id':'SEA','label':'South-East Asia','w':.09,'acq':.25,'ext':-.10,'mid':.15},
 {'id':'SAs','label':'South Asia','w':.25,'acq':.30,'ext':.15,'mid':.06},
 {'id':'SSA','label':'Sub-Saharan Africa','w':.14,'acq':.40,'ext':.30,'mid':.05},
 {'id':'MENA','label':'Middle East & North Africa','w':.07,'acq':.30,'ext':.30,'mid':.05},
 {'id':'LAm','label':'Latin America','w':.08,'acq':.35,'ext':.35,'mid':.04},
 {'id':'NAm','label':'North America','w':.05,'acq':.05,'ext':.25,'mid':.05},
 {'id':'WEu','label':'Western Europe','w':.06,'acq':.00,'ext':.00,'mid':.08},
 {'id':'EEu','label':'Eastern Europe & Russia','w':.05,'acq':.10,'ext':.10,'mid':.08},
]
n=int(sys.argv[1]) if len(sys.argv)>1 else 4000
tag=sys.argv[2] if len(sys.argv)>2 else 'run'
src=open('/home/claude/tests/sim.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL); pg.wait_for_timeout(500)
    res=pg.evaluate(src,{'n':n,'seed':42,'regions':REG})
    if errs: print('ERR',errs)
json.dump(res,open(f'/tmp/sim_{tag}.json','w'),indent=1,ensure_ascii=False)
print(json.dumps({k:res[k] for k in ['recovery','bandDist','mbtiLetters','colourPrimaryAgree','demographics','carelessDetect','retest'] if k in res},indent=0))
print('CONVERGENT')
for c in res['convergent']: print(f"{c['name']:<32} app {c['r']:+.2f}  target {c['target']:+.2f}")
print('STYLE BIAS')
for k,v in res['styleBias'].items(): print(k, json.dumps({x:v[x] for x in v if x!='label'}))
