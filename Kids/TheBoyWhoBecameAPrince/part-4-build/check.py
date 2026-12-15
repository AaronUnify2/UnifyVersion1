import asyncio, sys, pathlib
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); bad=0
        for w,h in [(1180,820),(1180,735),(1280,800),(1366,1024),(1024,768),(820,1180),(390,844)]:
            c=await b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce'); pg=await c.new_page(); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
            await pg.goto((pathlib.Path(__file__).resolve().parent/'out'/'part-4.html').as_uri()); await pg.wait_for_timeout(300)
            r=await pg.evaluate('''()=>{const o=[];for(let i=0;i<PAGES.length;i++){show(i);finishTurn();const el=[...document.querySelectorAll('#stage .page')].pop();const v=el.querySelector('.vig'),t=el.querySelector('.wtext'),b=el.querySelector('.words');o.push([pageLabel(PAGES[i]),PAGES[i].vig?(v?Math.round(v.getBoundingClientRect().height*1.2):0):-1,t.offsetHeight<=b.clientHeight+1,el.querySelector('.words').style.fontSize]);}return o}''')
            vs=[(x[0].replace('Page ','').replace(' of 31',''),x[1]) for x in r if x[1]>=0]
            miss=[v[0] for v in vs if v[1]==0]; over=[x[0] for x in r if not x[2]]
            print(f'{w}x{h}: {len(r)} screens, smallest second picture {min(vs,key=lambda v:v[1])}, missing {miss}, words too tall {over}, errors {errs[:2]}')
            print('    ',' '.join(f'{a}:{b}' for a,b in vs))
            bad+=len(miss)+len(errs)+len(over); await c.close()
        await b.close(); print('OK' if not bad else 'PROBLEMS')
asyncio.run(main())
