// node shot.js DIR part-N SCREEN WxH out.png [dpr] [text]
// A screenshot of one screen of one part, as it is seen. [text] replaces the
// page's words (to try Part Six's longest sentences on a built page).
const { chromium } = require('playwright');
(async () => {
  const [dir, part, screen, size, out, dpr, text] = process.argv.slice(2);
  const [w, h] = size.split('x').map(Number);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: Number(dpr || 1) });
  const pg = await c.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + dir + '/' + part + '.html');
  await pg.waitForTimeout(300);
  await pg.evaluate(([i, t]) => { if (t) PAGES[i].text = t; show(i); finishTurn(); }, [Number(screen), text || '']);
  await pg.waitForTimeout(5600);   // let the first-look sparkles fade
  await pg.screenshot({ path: out });
  if (errs.length) console.log(errs);
  await b.close();
})();
