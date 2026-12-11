import json, random, time, re
from playwright.sync_api import sync_playwright
URL='file:///home/claude/repo/index.html'
P=[
 dict(id='amina',name='Amina, 24, Nairobi – early career',lang='sw',vp=(360,740),mobile=True),
 dict(id='wei',name='Wei, 35, Shenzhen – engineering team lead',lang='zh',vp=(393,873),mobile=True),
 dict(id='ana',name='Ana, 29, São Paulo – designer (Portuguese not available → Spanish)',lang='es',vp=(412,915),mobile=True),
 dict(id='sophie',name='Sophie, 50, Lyon – HR business partner',lang='fr',vp=(1366,768),mobile=False),
 dict(id='jules',name='Jules, 45, Germany – engineer & leader, travels with phone',lang='de',vp=(412,915),mobile=True),
 dict(id='fatima',name='Fatima, 31, Cairo – teacher',lang='ar',vp=(360,800),mobile=True),
 dict(id='dmitri',name='Dmitri, 28, Moscow – developer',lang='ru',vp=(1920,1080),mobile=False),
 dict(id='priya',name='Priya, 38, Bangalore – executive coach',lang='en',vp=(1440,900),mobile=False),
 dict(id='mike',name='Mike, 58, Ohio – small-business owner',lang='en',vp=(390,844),mobile=True),
 dict(id='lucia',name='Lucia, 19, Rome – student choosing a career',lang='it',vp=(375,667),mobile=True),
]
EN_MARK=re.compile(r"\b(the|and|your|you|with|this|that)\b",re.I)
AUDIT="""()=>{const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!='hidden'&&s.display!='none'};
 const small=[...document.querySelectorAll('#app button,#app a,#app summary,#app select,#nav button')].filter(vis).filter(e=>{const r=e.getBoundingClientRect();return r.height<44&&!e.closest('.jump')}).length;
 return {overflow:document.documentElement.scrollWidth>innerWidth+2,small,screens:+(document.documentElement.scrollHeight/innerHeight).toFixed(1),words:document.getElementById('app').innerText.split(/\\s+/).length,minFont:Math.min(...[...document.querySelectorAll('#app *')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)))}}"""
res=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for ps in P:
        ctx=b.new_context(viewport={'width':ps['vp'][0],'height':ps['vp'][1]},locale=ps['lang'],is_mobile=ps['mobile'],has_touch=ps['mobile'])
        pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
        taps=0;audits={}
        pg.goto(URL);detected=pg.evaluate("document.documentElement.lang")
        if pg.locator('button.acc[data-lang]').count(): pg.locator('button.acc[data-lang]').click();taps+=1
        pg.fill('#fn',ps['name'].split(',')[0]);pg.fill('#fa',ps['name'].split(',')[1].strip());pg.click('#fSetup button[type=submit]');taps+=3
        audits['culture']=pg.evaluate(AUDIT)
        for i in range(12): pg.locator('#fCult .step.cur label').nth(random.randint(0,4)).click();pg.wait_for_timeout(240);taps+=1
        pg.click('#fCult button[type=submit]');pg.locator('[data-act=cultsave]').click();taps+=2
        audits['home']=pg.evaluate(AUDIT)
        pg.locator('[data-startq]').first.click();taps+=1
        first=True;bias=[random.choice([0,1,3,4]) for _ in range(5)];items=0
        for n in range(200):
            if pg.locator('[data-ans]').count():
                if first: audits['question']=pg.evaluate(AUDIT);first=False
                pg.locator('[data-ans]').nth(bias[n%5] if random.random()<.6 else random.randint(0,4)).click();taps+=1;items+=1
            elif pg.locator('[data-ips]:not([disabled])').count(): pg.locator('[data-ips]:not([disabled])').nth(random.randint(0,2)).click();taps+=1;items+=1
            elif pg.locator('[data-act=resume]').count(): pg.locator('[data-act=resume]').first.click();taps+=1
            else: break
        audits['result']=pg.evaluate(AUDIT)
        pg.goto(URL+'#synthesis');pg.reload();pg.wait_for_timeout(400)
        audits['report']=pg.evaluate(AUDIT)
        port=pg.locator('#sec-portrait').inner_text() if pg.locator('#sec-portrait').count() else ''
        body=pg.locator('#app').inner_text()
        en_hits=0 if ps['lang']=='en' else len(EN_MARK.findall(body.replace('Big Five','').replace('PersonaCompass','')))
        for v in ['path','team','me','leadership']:
            pg.goto(URL+'#'+v);pg.wait_for_timeout(250);audits[v]=pg.evaluate(AUDIT)
        res.append(dict(id=ps['id'],name=ps['name'],lang=ps['lang'],detected=detected,device=f"{ps['vp'][0]}×{ps['vp'][1]}",
            tapsToFirstReport=taps,answers=items,estMinutes=round((items*8+12*6+40)/60,1),
            portraitWords=len(port.split()) if ps['lang']!='zh' else len(port.replace(' ',''))//2,
            englishLeaks=en_hits,overflowScreens=[k for k,a in audits.items() if a['overflow']],
            smallTargets=sum(a['small'] for a in audits.values()),minFontPx=min(a['minFont'] for a in audits.values()),
            reportScreens=audits['report']['screens'],errors=errs,rtl=pg.evaluate("document.documentElement.dir")))
        ctx.close()
json.dump(res,open('/tmp/personas.json','w'),ensure_ascii=False,indent=1)
for r in res: print(json.dumps(r,ensure_ascii=False))
