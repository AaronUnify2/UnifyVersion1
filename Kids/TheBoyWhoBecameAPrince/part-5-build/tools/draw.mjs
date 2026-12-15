// Renders one drawing from the dev build on a plain background.
//   node tools/draw.mjs out.png WxH 'js expression' [scale]
// e.g. node tools/draw.mjs k.png 600x500 "p5Vig4()" 2
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const [out, size, expr, scale = '1'] = process.argv.slice(2);
const [w, h] = size.split('x').map(Number);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: Number(scale), reducedMotion: 'reduce' });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
await p.goto('file://' + path.join(HERE, '..', 'out', 'dev.html'));
await p.waitForTimeout(300);
await p.evaluate(([e, w, h]) => {
  document.getElementById('stage').style.display = 'none';
  const c = document.getElementById('chrome'); if (c) c.style.display = 'none';
  document.body.insertAdjacentHTML('beforeend', `<svg id="dev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="position:fixed;inset:0;width:${w}px;height:${h}px;z-index:99999;background:#fff">${eval(e)}</svg>`);
}, [expr, w, h]);
await p.waitForTimeout(250);
await p.screenshot({ path: out });
console.log(out, errs.length ? errs : 'no errors');
await b.close();
