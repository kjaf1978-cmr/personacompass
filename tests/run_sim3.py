import json,sys
from playwright.sync_api import sync_playwright
n=int(sys.argv[1]) if len(sys.argv)>1 else 800
src=open('/home/claude/repo/tests/sim3.js').read()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/repo/index.html');pg.wait_for_timeout(400)
    cfg=json.loads(sys.argv[2]) if len(sys.argv)>2 else {}
    pg.evaluate('c=>Object.assign(window.__PC.CFG,c)',cfg)
    res=pg.evaluate(src,{'n':n,'seed':11,'adaptive':cfg.get('adaptive',True),'mv2':cfg.get('mv2',False),'agree':cfg.get('agree',False)})
    if errs:print('ERR',errs)
print(json.dumps(res,indent=1))
