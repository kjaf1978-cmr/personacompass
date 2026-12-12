import json, sys
from playwright.sync_api import sync_playwright
n=int(sys.argv[1]) if len(sys.argv)>1 else 3000
tag=sys.argv[2] if len(sys.argv)>2 else 'run'
typefn=sys.argv[3] if len(sys.argv)>3 else None
src=open('/home/claude/repo/tests/sim2.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/repo/index.html'); pg.wait_for_timeout(400)
    res=pg.evaluate(src,{'n':n,'seed':7,'typeFn':typefn,'colW':[0,.25,.5,.75,1.0]})
    if errs: print('ERR',errs)
json.dump(res,open(f'/tmp/sim2_{tag}.json','w'),indent=1)
print(json.dumps(res,indent=1))
