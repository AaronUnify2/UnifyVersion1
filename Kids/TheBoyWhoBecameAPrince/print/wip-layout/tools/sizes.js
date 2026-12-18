// node sizes.js DIR part-N SCREEN out-prefix [text]
// One screen at every size we care about, saved as out-prefix-WxH.png.
const { chromium } = require('playwright');
const SIZES = ['1280x800', '1280x720', '1340x800', '1152x720', '1024x600', '1180x820', '1180x735', '390x844', '844x390'];
(async () => {
  const [dir, part, screen, prefix, text] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const size of SIZES) {
    const [w, h] = size.split('x').map(Number);
    const c = await b.newContext({ viewport: { width: w, height: h } });
    const pg = await c.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto('file://' + dir + '/' + part + '.html');
    await pg.waitForTimeout(200);
    await pg.evaluate(([i, t]) => { seen.add(Number(i)); if (t) PAGES[i].text = t; show(Number(i)); finishTurn(); }, [screen, text || '']);
    await pg.waitForTimeout(400);
    await pg.screenshot({ path: `${prefix}-${size}.png` });
    if (errs.length) console.log(size, errs);
    await c.close();
  }
  await b.close();
})();
