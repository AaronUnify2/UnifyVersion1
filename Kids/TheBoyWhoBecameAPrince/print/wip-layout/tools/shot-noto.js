// node shot-noto.js DIR part-N SCREEN WxH out.png [dpr] : a screenshot in Android's Noto Serif
const { chromium } = require('playwright');
(async () => {
  const [dir, part, screen, size, out, dpr] = process.argv.slice(2);
  const [w, h] = size.split('x').map(Number);
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: Number(dpr || 1) })).newPage();
  await pg.goto('file://' + dir + '/' + part + '.html');
  const F = 'file://' + __dirname + '/../fonts-dl/package/files/noto-serif-latin-';
  await pg.addStyleTag({ content: ['400-normal', '400-italic', '700-normal', '700-italic'].map(k => `@font-face { font-family: "Noto Serif"; src: url("${F}${k}.woff2"); font-weight: ${k.slice(0, 3)}; font-style: ${k.slice(4)}; }`).join('\n') + '\nbody { font-family: "Noto Serif" !important; }' });
  await pg.evaluate(async () => { document.fonts.forEach(f => f.load()); await document.fonts.ready; });
  await pg.evaluate(i => { seen.add(i); show(i); finishTurn(); }, Number(screen));
  await pg.waitForTimeout(400);
  await pg.screenshot({ path: out });
  await b.close();
})();
