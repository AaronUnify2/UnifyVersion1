// Turns every page of out/part-5.html at seven screen sizes, with reduced
// motion, and reports how tall each second picture comes out, any page whose
// second picture is squeezed off, any words that overflow, and any errors.
// Uses the Playwright that is installed with Chromium on this machine.
//   node tools/check.mjs [file]
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = process.argv[2] || path.join(HERE, '..', 'out', 'part-5.html');
const SIZES = [[1180, 820], [1180, 735], [1280, 800], [1366, 1024], [1024, 768], [820, 1180], [390, 844]];

const browser = await chromium.launch();
let bad = 0;
for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto('file://' + FILE);
  await page.waitForTimeout(300);
  const rows = await page.evaluate(() => {
    const out = [];
    for (let i = 0; i < PAGES.length; i++) {
      show(i); finishTurn();
      const el = [...document.querySelectorAll('#stage .page')].pop();
      const v = el.querySelector('.vig'), t = el.querySelector('.wtext'), b = el.querySelector('.words');
      out.push({ label: pageLabel(PAGES[i]), vig: PAGES[i].vig && PAGES[i].text ? (v ? Math.round(v.getBoundingClientRect().height) : 0) : -1,
        fits: !t || !b || t.offsetHeight <= b.clientHeight + 1 });
    }
    return out;
  });
  const vs = rows.filter(r => r.vig >= 0).map(r => [r.label.replace(/^Page /, '').replace(/ of \d+$/, ''), r.vig]);
  const missing = vs.filter(v => v[1] === 0).map(v => v[0]);
  const small = vs.filter(v => v[1] > 0 && v[1] < 150).map(v => v[0]);
  const over = rows.filter(r => !r.fits).map(r => r.label);
  const least = vs.reduce((a, b) => (b[1] < a[1] ? b : a));
  console.log(`${w}x${h}: smallest ${least[0]} at ${least[1]}px; missing [${missing}]; under 150px [${small}]; words too tall [${over}]; errors ${errs.slice(0, 2)}`);
  console.log('   ', vs.map(v => v.join(':')).join(' '));
  bad += missing.length + errs.length + over.length;
  await ctx.close();
}
await browser.close();
console.log(bad ? 'PROBLEMS' : 'OK');
