# taps.py PAGE out_prefix [t1,t2,...] — tap each thing on a page, film it, and
# check that everything goes back to where it started. (A difference only one
# dot wide is the browser smoothing an edge another way, and doesn't count.)
# A page that does something by itself first (its class starts with "pre") is
# left to finish. Name some taps at the end to try only those: … t1,t2 key,key
import asyncio, sys, io, pathlib
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from playwright.async_api import async_playwright
async def main():
    i=int(sys.argv[1]); times=[float(t) for t in (sys.argv[3] if len(sys.argv)>3 else '0.25,0.6,1.0,1.5').split(',')]
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1180,'height':820}); e=[]
        pg.on('pageerror',lambda x:e.append(str(x)))
        await pg.goto((pathlib.Path(__file__).resolve().parent/'out'/'part-4.html').as_uri()); await pg.wait_for_timeout(300)
        await pg.evaluate('i=>{seen.add(i);show(i);finishTurn()}',i); await pg.wait_for_timeout(800)
        keys=await pg.evaluate('''()=>[...document.querySelectorAll('.page.current .pic [data-tap]')].map(x=>x.dataset.tap).filter((k,j,a)=>a.indexOf(k)===j)''')
        box=await pg.evaluate('''()=>{const r=document.querySelector('.page.current .pic svg').getBoundingClientRect();return [r.x,r.y,r.width,r.height]}''')
        clip=dict(x=box[0],y=box[1],width=box[2],height=box[3])
        async def still():
            # everything that moves by itself held at its start
            await pg.evaluate('''()=>{document.getAnimations().forEach(a=>{if(a.effect.getTiming().iterations===Infinity){a.currentTime=0;a.pause()}})}''')
            return Image.open(io.BytesIO(await pg.screenshot(clip=clip))).convert('RGB')
        async def settle():
            pre="()=>[...document.querySelector('.page.current').classList].some(c=>/^pre/.test(c))"
            if await pg.evaluate(pre): await pg.wait_for_function('!('+pre+')()'); await pg.wait_for_timeout(2300)
            await pg.wait_for_function("()=>!document.querySelector('.page.current .go')")
        if len(sys.argv)>4: keys=[k for k in keys if k in sys.argv[4].split(',')]
        await settle(); await still(); await pg.wait_for_timeout(300); rows=[]
        for k in keys:
            # a fresh page for each, in case the last one left something switched on
            await pg.evaluate('i=>{show(i);finishTurn()}',i); await pg.wait_for_timeout(700); await settle(); await still(); await pg.wait_for_timeout(200)
            before=await still()
            # a point that really hits this thing
            pt=await pg.evaluate('''k=>{const el=document.querySelector(`.page.current .pic [data-tap="${k}"]`),r=el.getBoundingClientRect();let hits=[];for(let a=0;a<=20;a++)for(let b=0;b<=20;b++){const x=r.x+r.width*a/20,y=r.y+r.height*b/20,t=document.elementFromPoint(x,y);const g=t&&t.closest&&t.closest('[data-tap]');if(g&&g.dataset.tap===k)hits.push([x,y])}if(!hits.length)return null;const mx=hits.reduce((s,h)=>s+h[0],0)/hits.length,my=hits.reduce((s,h)=>s+h[1],0)/hits.length;hits.sort((p,q)=>Math.hypot(p[0]-mx,p[1]-my)-Math.hypot(q[0]-mx,q[1]-my));const pic=document.querySelector('.page.current .pic svg').getBoundingClientRect();const xs=hits.map(h=>h[0]),ys=hits.map(h=>h[1]);return {p:hits[0],phone:[Math.round((Math.max(...xs)-Math.min(...xs))/pic.width*330),Math.round((Math.max(...ys)-Math.min(...ys))/pic.width*330)]}}''',k)
            if not pt: print(k,'CANNOT BE TAPPED'); continue
            await pg.mouse.click(*pt['p']); fr=[]; t0=0
            for t in times:
                await pg.wait_for_timeout(int((t-t0)*1000)-40); t0=t; fr.append(Image.open(io.BytesIO(await pg.screenshot(clip=clip))).convert('RGB'))
            await pg.wait_for_timeout(5200); after=await still()
            def left(after):
                d=ImageChops.difference(before,after).convert('L').point(lambda v:255 if v>24 else 0).filter(ImageFilter.MinFilter(3))
                if d.getbbox(): d.save(f'/tmp/diff-{k}.png')
                return d.getbbox(),d.histogram()[255]
            bb,nn=left(after); how='back where it started'
            if nn>=40:
                # perhaps it stays as it is until it is tapped again (page 12's cog)
                await pg.mouse.click(*pt['p']); await pg.wait_for_timeout(5200); b2,n2=left(await still())
                how='stays until it is tapped again, then back where it started' if n2<40 else f'LEFT SOMETHING CHANGED {bb}, {nn} dots'
            print(k,'on a phone',pt['phone'],'px ·',how)
            rows.append((k,fr))
        w=440; h=int(w*box[3]/box[2]); out=Image.new('RGB',(w*len(times),h*len(rows)))
        for r,(k,fr) in enumerate(rows):
            for c,im in enumerate(fr): out.paste(im.resize((w,h)),(c*w,r*h))
            ImageDraw.Draw(out).text((6,r*h+6),k,fill='red')
        out.save(sys.argv[2]); print('errors',e); await b.close()
asyncio.run(main())
