// Renders one drawing from the dev build (out/dev.html) on a plain background,
// to look at it up close.
//   node tools/draw.mjs out.png WxH 'js expression' [scale] [file]
// e.g. node tools/draw.mjs v.png 600x500 "p1VigPulleys()" 2
//      node tools/draw.mjs a.png 1200x800 "p6Page3()" 1.5
// Any other book file can be named last, to draw from it instead (for
// example ../part-4.html, to compare a borrowed drawing with the original).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const [out, size, expr, scale = '1', file] = process.argv.slice(2);
if (!expr) throw new Error("usage: node tools/draw.mjs out.png WxH 'js expression' [scale] [file]");
const FILE = path.resolve(file || path.join(HERE, '..', 'out', 'dev.html'));
if (!fs.existsSync(FILE)) throw new Error(`${FILE} isn't there: run node build.mjs --dev first`);
const [w, h] = size.split('x').map(Number);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: Number(scale), reducedMotion: 'reduce' });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
await p.goto('file://' + FILE);
await p.waitForTimeout(300);
await p.evaluate(([e, w, h]) => {
  // empty the book's own page, so its ids (clip paths, gradients) can't clash
  // with the ones in the drawing
  const st = document.getElementById('stage'); st.innerHTML = ''; st.style.display = 'none';
  const c = document.getElementById('chrome'); if (c) c.style.display = 'none';
  document.body.insertAdjacentHTML('beforeend', `<svg id="dev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="position:fixed;inset:0;width:${w}px;height:${h}px;z-index:99999;background:#fff">${eval(e)}</svg>`);
}, [expr, w, h]).catch(e => errs.push(String(e).split('\n')[0]));
await p.waitForTimeout(250);
await p.screenshot({ path: out });
console.log(out, errs.length ? errs : 'no errors');
await b.close();
if (errs.length) process.exitCode = 1;
