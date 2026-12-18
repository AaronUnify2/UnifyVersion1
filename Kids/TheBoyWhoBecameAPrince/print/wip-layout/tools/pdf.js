// node pdf.js DIR part-N out.pdf [screens]
// A ready-to-print PDF of one part: every page, one to a sheet, at the size set
// in PRINT (in the page). [screens] keeps only some, e.g. "0,7,23".
const { chromium } = require('playwright');
(async () => {
  const [dir, part, out, only] = process.argv.slice(2);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: Number(process.env.DSF || 1) });
  const pg = await c.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + dir + '/' + part + '.html');
  await pg.waitForTimeout(300);
  const n = await pg.evaluate(only => {
    const book = buildPrintBook();
    // anything that does not fit on its sheet?
    const bad = [];
    [...book.children].forEach((sheet, i) => {
      const box = sheet.querySelector('.words'), txt = box.querySelector('.wtext');
      const sr = sheet.getBoundingClientRect();
      if (txt.offsetHeight > box.clientHeight + 1) bad.push(i + ': words overflow');
      if (PAGES[i].vig && !sheet.querySelector('.vig')) bad.push(i + ': second picture left out');
      sheet.querySelectorAll('.pic, .words, .vig').forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom > sr.bottom + 1 || r.right > sr.right + 1) bad.push(i + ': ' + e.className + ' off the sheet'); });
    });
    if (only) {
      const keep = only.split(',').map(Number);
      [...book.children].forEach((s, i) => { if (!keep.includes(i)) s.remove(); });
    }
    return { n: book.children.length, bad };
  }, only || '');
  await pg.waitForTimeout(500);
  const t = Date.now();
  await pg.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  console.log(part, n.n, 'sheets', n.bad.length ? 'PROBLEMS ' + n.bad.join('; ') : 'all fit', ((Date.now() - t) / 1000).toFixed(1) + 's', out);
  if (errs.length) console.log(errs);
  await b.close();
})();
