// node shots.js DIR OUTDIR SIZE:FONT parts screens [dpr] [jpeg|png]
// Screenshots of screens of parts. parts "1,2" or "all"; screens "all",
// "0,7,12", or "kinds" (cover, season pages, end, longest page, a paw-prints
// page and a page with no second picture). Files: OUTDIR/part-N-sNN.jpg
const { chromium } = require('playwright');
const fs = require('fs');
const { openPart } = require('./lib');
const [dir, outdir, combo, partsArg, screensArg, dpr, type] = process.argv.slice(2);
const [size, font] = combo.split(':');
const parts = partsArg === 'all' ? [1, 2, 3, 4, 5, 6, 7] : partsArg.split(',').map(Number);
fs.mkdirSync(outdir, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const n of parts) {
    const file = `${dir}/part-${n}.html`;
    if (!fs.existsSync(file)) continue;
    const { ctx, page, errors } = await openPart(b, file, size, font, { dpr: Number(dpr || 1) });
    const list = await page.evaluate(arg => {
      if (arg === 'all') return PAGES.map((p, i) => i);
      if (arg !== 'kinds') return arg.split(',').map(Number).filter(i => i < PAGES.length);
      const L = [];
      PAGES.forEach((p, i) => { if (p.kind) L.push(i); });
      let longest = 0; PAGES.forEach((p, i) => { if ((p.text || '').length > (PAGES[longest].text || '').length) longest = i; });
      L.push(longest);
      const pr = PAGES.findIndex(p => p.margin === 'prints'); if (pr >= 0) L.push(pr);
      const nv = PAGES.findIndex(p => !p.kind && !p.vig); if (nv >= 0) L.push(nv);
      return [...new Set(L)].sort((a, b) => a - b);
    }, screensArg);
    for (const i of list) {
      await page.evaluate(i => { seen.add(i); show(i, 0); finishTurn(); }, i);
      await page.waitForTimeout(60);
      const ext = type === 'png' ? 'png' : 'jpg';
      const out = `${outdir}/part-${n}-s${String(i).padStart(2, '0')}.${ext}`;
      await page.screenshot({ path: out, type: ext === 'png' ? 'png' : 'jpeg', quality: ext === 'png' ? undefined : 85, animations: 'disabled' });
    }
    if (errors.length) console.log(`part-${n} ERRORS`, errors);
    console.log(`part-${n}: ${list.length} shots`);
    await ctx.close();
  }
  await b.close();
})();
