// A picture of a page of the book, exactly as it is seen.
//   node tools/shot.mjs PAGE WxH out.png [scale] [file] [--motion]
// PAGE is a screen number (0 is the cover), or pN for story page N, or
// cover, end, or a season page's title (Spring, Summer, "Years Later").
// Several at once, comma between: cover,Spring,p1,p9 writes out-cover.png,
// out-Spring.png and so on. The screens are not the story pages: the cover
// and the season pages come in between.
// Pages are shown with reduced motion, so nothing is caught mid-way;
// --motion shows them as they play and waits for them to settle.
//   node tools/shot.mjs p3 1280x800 a.png          a sideways Android tablet
//   node tools/shot.mjs p3 390x844 a.png 2         a phone, at its own sharpness
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const N = (path.basename(path.join(HERE, '..')).match(/part-(\d)-build/) || [])[1];
const args = process.argv.slice(2), motion = args.includes('--motion');
const [which, size, out, scale = '1', file] = args.filter(a => a !== '--motion');
if (!out) throw new Error('usage: node tools/shot.mjs PAGE WxH out.png [scale] [file] [--motion]');
const FILE = path.resolve(file || path.join(HERE, '..', 'out', `part-${N}.html`));
if (!fs.existsSync(FILE)) throw new Error(`${FILE} isn't there: run node build.mjs first`);
const [w, h] = size.split('x').map(Number);
const list = which.split(',');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: Number(scale), reducedMotion: motion ? 'no-preference' : 'reduce' });
const errs = [];
p.on('pageerror', e => errs.push(String(e)));
await p.goto('file://' + FILE);
await p.waitForTimeout(300);
for (const one of list) {
  const i = await p.evaluate(k => {
    if (/^\d+$/.test(k)) return Number(k);
    if (k === 'cover') return 0;
    if (k === 'end') return PAGES.length - 1;
    const m = k.match(/^p(\d+)$/);
    return m ? PAGES.findIndex(q => q.num === Number(m[1])) : PAGES.findIndex(q => q.kind === 'chapter' && q.title === k);
  }, one);
  if (i < 0 || i === null) { errs.push(`no page ${one}`); continue; }
  await p.evaluate(n => { show(n); finishTurn(); }, i);
  await p.waitForTimeout(motion ? 5600 : 600);
  const name = list.length > 1 ? out.replace(/(\.png)?$/, `-${one.replace(/\s+/g, '')}.png`) : out;
  await p.screenshot({ path: name });
  console.log(name);
}
console.log(errs.length ? errs : 'no errors');
await b.close();
if (errs.length) process.exitCode = 1;
