# preview.py [FILE] — open the book the way a chat app's preview does: inside a
# frame with no web address of its own (srcdoc), both plain and locked down.
# Flip right through it and back, by arrow and by swipe, and tap things.
import asyncio, sys, pathlib, http.server, threading, json
from playwright.async_api import async_playwright
here = pathlib.Path(__file__).resolve().parent
book = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else here / 'out' / 'part-4.html'
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        html = book.read_text(encoding='utf8')
        sand = 'sandbox="allow-scripts"' if 'locked' in self.path else ''
        out = f'''<!doctype html><meta charset="utf-8"><style>html,body,iframe{{margin:0;border:0;width:100%;height:100%;overflow:hidden}}</style><iframe {sand}></iframe><script>document.querySelector('iframe').srcdoc={json.dumps(html).replace('</', '<\\/')}</script>'''.encode()
        self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers(); self.wfile.write(out)
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
    good = True
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for kind in ('plain', 'locked'):
            pg = await b.new_page(viewport={'width': 1180, 'height': 760}); errs = []
            pg.on('pageerror', lambda x: errs.append(str(x)[:140]))
            await pg.goto(f'http://127.0.0.1:{srv.server_port}/{kind}'); await pg.wait_for_timeout(1200)
            fr = pg.frames[1]
            look = '()=>({n:document.getElementById("pageno").textContent,left:document.querySelectorAll(".page").length})'
            last = await fr.evaluate('PAGES.length-1'); labels = []
            for i in range(last):
                await fr.click('#next'); await pg.wait_for_timeout(900 if i < 9 else 60); labels.append(await fr.evaluate(look))
            await pg.wait_for_timeout(900); end = await fr.evaluate('()=>[current,document.querySelectorAll(".page").length]')
            for i in range(3): await fr.click('#prev'); await pg.wait_for_timeout(900)
            back = await fr.evaluate('()=>[current,document.querySelectorAll(".page").length]')
            await pg.mouse.move(800, 400); await pg.mouse.down(); await pg.mouse.move(500, 405, steps=5); await pg.mouse.up(); await pg.wait_for_timeout(900)
            swipe = await fr.evaluate('()=>[current,document.querySelectorAll(".page").length]')
            ok = not errs and end == [last, 1] and back == [last - 3, 1] and swipe == [last - 2, 1] and all(l['left'] == 1 for l in labels[:9])
            good &= ok
            print(kind, 'OK' if ok else 'BROKEN', '· pages left lying about after each turn', [l['left'] for l in labels[:9]], '· end', end, 'back', back, 'swipe', swipe, '·', len(errs), 'errors', errs[:1])
            await pg.close()
        await b.close()
    print('OK' if good else 'BROKEN')
asyncio.run(main())
