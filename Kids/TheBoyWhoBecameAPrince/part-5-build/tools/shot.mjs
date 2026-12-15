// A picture of one page of the book, as it is seen.
//   node tools/shot.mjs INDEX WxH out.png [scale] [file]
// INDEX is the place in PAGES (0 is the cover). Waits for the page's
// animations to settle, unless the page is shown with reduced motion.
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const [i, size, out, scale = '1', file] = process.argv.slice(2);
const [w, h] = size.split('x').map(Number);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: Number(scale), reducedMotion: 'reduce' });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
await p.goto('file://' + (file || path.join(HERE, '..', 'out', 'part-5.html')));
await p.waitForTimeout(300);
await p.evaluate(n => { show(n); finishTurn(); }, Number(i));
await p.waitForTimeout(600);
await p.screenshot({ path: out });
console.log(out, errs.length ? errs : 'no errors');
await b.close();
