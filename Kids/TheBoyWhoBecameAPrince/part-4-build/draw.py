# draw.py out.png WxH 'js expression' [scale]  — render one drawing from the dev build
import asyncio, sys, pathlib
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(device_scale_factor=float(sys.argv[4]) if len(sys.argv)>4 else 1); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto((pathlib.Path(__file__).resolve().parent/'out'/'dev.html').as_uri()); w,h=map(int,sys.argv[2].split('x'))
        await pg.set_viewport_size({'width':w,'height':h})
        await pg.evaluate('''([e,w,h])=>{document.getElementById('stage').style.display='none';document.getElementById('chrome').style.display='none';document.body.insertAdjacentHTML('beforeend',`<svg id="dev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="position:fixed;inset:0;width:${w}px;height:${h}px;z-index:99999;background:#fff">${eval(e)}</svg>`)}''',[sys.argv[3],w,h])
        await pg.wait_for_timeout(250); await pg.screenshot(path=sys.argv[1]); print(errs[:2]); await b.close()
asyncio.run(main())
