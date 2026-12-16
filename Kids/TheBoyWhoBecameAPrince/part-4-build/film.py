# film.py SCREEN KEY out.png t1,t2,… [x,y,w,h] [columns] — one tap's animation
# at exact moments (in seconds), with the clock stopped for each picture, so a
# slow computer can't blur the timing. x,y,w,h crops to part of the picture,
# in the picture's own units. It also checks that the page ends as it began,
# after one tap and after three quick ones.
import asyncio, sys, io, pathlib, datetime
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from playwright.async_api import async_playwright
HOLD='''t=>{window._f=window._f||new Map();for(const a of document.getAnimations()){if(a.effect.getTiming().iterations===Infinity&&!a.animationName?.includes('gag')){a.currentTime=0;a.pause();continue}if(!window._f.has(a))window._f.set(a,t);a.pause();a.currentTime=Math.max(0,t-window._f.get(a))}}'''
async def main():
    i=int(sys.argv[1]); key=sys.argv[2]; times=[float(t) for t in sys.argv[4].split(',')]
    crop=[float(v) for v in sys.argv[5].split(',')] if len(sys.argv)>5 else [0,0,1200,800]; cols=int(sys.argv[6]) if len(sys.argv)>6 else 4
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1180,'height':820}); e=[]; pg.on('pageerror',lambda x:e.append(str(x)))
        await pg.clock.install(time=datetime.datetime(2026,1,1)); await pg.goto((pathlib.Path(__file__).resolve().parent/'out'/'part-4.html').as_uri()); await pg.clock.pause_at(datetime.datetime(2026,1,1,0,1))
        await pg.evaluate('i=>{seen.add(i);show(i);finishTurn()}',i); await pg.clock.run_for(8000); await pg.wait_for_timeout(1200)
        await pg.evaluate('()=>document.getAnimations().forEach(a=>{if(a.effect.getTiming().iterations!==Infinity)a.finish()})'); await pg.clock.run_for(3000)
        q=await pg.evaluate('''()=>{const r=document.querySelector('.page.current .pic svg').getBoundingClientRect();return [r.x,r.y,r.width]}'''); k=q[2]/1200
        full=dict(x=q[0],y=q[1],width=q[2],height=q[2]*2/3); clip=dict(x=q[0]+crop[0]*k,y=q[1]+crop[1]*k,width=crop[2]*k,height=crop[3]*k)
        async def grab(c): return Image.open(io.BytesIO(await pg.screenshot(clip=c))).convert('RGB')
        await pg.evaluate('()=>{window._f=new Map()}'); await pg.evaluate(HOLD,0); before=await grab(full)
        pt=await pg.evaluate('''k=>{const r=document.querySelector(`.page.current .pic [data-tap="${k}"]`).getBoundingClientRect(),h=[];for(let a=0;a<=20;a++)for(let b=0;b<=20;b++){const x=r.x+r.width*a/20,y=r.y+r.height*b/20,t=document.elementFromPoint(x,y),g=t&&t.closest&&t.closest('[data-tap]');if(g&&g.dataset.tap===k)h.push([x,y])}const m=[0,1].map(j=>h.reduce((s,q)=>s+q[j],0)/h.length);h.sort((p,q)=>Math.hypot(p[0]-m[0],p[1]-m[1])-Math.hypot(q[0]-m[0],q[1]-m[1]));return h[0]}''',key)
        async def play(upto,n,shots):
            await pg.evaluate('()=>{window._f=new Map()}'); out=[]; now=0
            for j in range(n):
                await pg.mouse.click(*pt); await pg.evaluate(HOLD,now); await pg.clock.run_for(150 if n>1 else 1); now+=150 if n>1 else 1
            for t in shots:
                while now<t*1000-1:
                    d=min(50,int(t*1000)-now); await pg.clock.run_for(d); now+=d; await pg.evaluate(HOLD,now)
                await pg.evaluate(HOLD,t*1000); out.append(await grab(clip))
            while now<upto:
                await pg.clock.run_for(100); now+=100; await pg.evaluate(HOLD,now)
            return out
        fr=await play(12000,1,times)
        for what,n in (('one tap',1),('three quick taps',3)):
            if n>1: await play(16000,n,[])
            d=ImageChops.difference(before,await grab(full)).convert('L').point(lambda v:255 if v>24 else 0).filter(ImageFilter.MinFilter(3))
            print(what,'· back where it started' if d.histogram()[255]<40 else f'· LEFT SOMETHING CHANGED {d.getbbox()} {d.histogram()[255]} dots')
        w=int(1640/cols); h=int(w*crop[3]/crop[2]); rows=(len(fr)+cols-1)//cols; out=Image.new('RGB',(w*cols,h*rows),'white')
        for j,im in enumerate(fr):
            out.paste(im.resize((w-4,h-4)),((j%cols)*w,(j//cols)*h)); ImageDraw.Draw(out).text(((j%cols)*w+6,(j//cols)*h+4),f'{times[j]}',fill='red')
        out.save(sys.argv[3]); print('errors',e); await b.close()
asyncio.run(main())
