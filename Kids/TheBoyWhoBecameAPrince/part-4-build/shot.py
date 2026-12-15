# shot.py PAGE WxH out.png [scale] — a real page of the book as it is seen
import asyncio, sys
from playwright.async_api import async_playwright
async def main():
    i=int(sys.argv[1]); w,h=map(int,sys.argv[2].split('x'))
    async with async_playwright() as p:
        b=await p.chromium.launch(); c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=float(sys.argv[4]) if len(sys.argv)>4 else 1); pg=await c.new_page(); e=[]
        pg.on('pageerror',lambda x:e.append(str(x)))
        await pg.goto('file:///home/claude/p4/out/part-4.html'); await pg.wait_for_timeout(300)
        await pg.evaluate('i=>{show(i);finishTurn()}',i); await pg.wait_for_timeout(5600)
        await pg.screenshot(path=sys.argv[3]); print(e); await b.close()
asyncio.run(main())
