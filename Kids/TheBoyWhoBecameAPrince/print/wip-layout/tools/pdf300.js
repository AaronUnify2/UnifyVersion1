// node pdf300.js DIR part-N outdir [screens]
// The print-shop alternative to pdf.js: every sheet as a 300 dpi PNG, drawn by
// the browser exactly as it prints (print styles on). Some print services want
// one image per page; images300-to-pdf.py turns the PNGs into one PDF.
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [dir, part, outdir, only] = process.argv.slice(2);
  fs.mkdirSync(outdir, { recursive: true });
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1000, height: 1200 }, deviceScaleFactor: 300 / 96 });
  const pg = await c.newPage();
  await pg.goto('file://' + dir + '/' + part + '.html');
  await pg.waitForTimeout(300);
  await pg.evaluate(() => buildPrintBook());
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(300);
  const keep = only ? only.split(',').map(Number) : null;
  const n = await pg.evaluate(() => document.querySelectorAll('#printbook .sheet').length);
  for (let i = 0; i < n; i++) {
    if (keep && !keep.includes(i)) continue;
    const sheet = pg.locator('#printbook .sheet').nth(i);
    const file = `${outdir}/${part}-${String(i).padStart(2, '0')}.png`;
    await sheet.screenshot({ path: file, animations: 'disabled' });
    console.log(file);
  }
  await b.close();
})();
