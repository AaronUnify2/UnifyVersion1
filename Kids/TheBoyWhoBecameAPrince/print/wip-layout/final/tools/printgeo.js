// node printgeo.js DIR : every printed sheet of every part, measured: the
// picture's gap to the border's inner gold line on the left and the right,
// the border's distance from the trimmed edge, and the art's own right edge.
const { chromium } = require('playwright');
const { fontCSS } = require('./lib');
(async () => {
  const b = await chromium.launch();
  for (const n of [1, 2, 3, 4, 5, 6, 7]) {
    const pg = await b.newPage({ viewport: { width: 900, height: 1200 } });
    await pg.goto('file://' + process.argv[2] + '/part-' + n + '.html');
    await pg.addStyleTag({ content: fontCSS('pagella') });
    await pg.evaluate(async () => { await document.fonts.load('20px "Device Serif"'); await document.fonts.ready; });
    await pg.emulateMedia({ media: 'print' });
    const r = await pg.evaluate(() => {
      const book = buildPrintBook(), mm = 96 / 25.4, out = [];
      [...book.children].forEach((sheet, i) => {
        const s = sheet.getBoundingClientRect(), page = sheet.querySelector('.page'), p = page.getBoundingClientRect();
        const pic = page.querySelector('.pic').getBoundingClientRect();
        const inR = stackLayout(1, 1) && printLayout().L.inR;
        const trimL = (p.left - s.left) / mm - PRINT.bleed, trimR = (s.right - p.right) / mm - PRINT.bleed;
        out.push({ i, gapL: pic.left - (p.left + inR), gapR: (p.right - inR) - pic.right, trimL, trimR, trimT: (p.top - s.top) / mm - PRINT.bleed, trimB: (s.bottom - p.bottom) / mm - PRINT.bleed });
      });
      return out;
    });
    const mn = k => Math.min(...r.map(x => x[k])).toFixed(2), mx = k => Math.max(...r.map(x => x[k])).toFixed(2);
    console.log(`part-${n}: ${r.length} sheets; picture to inner border, left ${mn('gapL')}..${mx('gapL')} px, right ${mn('gapR')}..${mx('gapR')} px; border from the trim (mm): left ${mn('trimL')}..${mx('trimL')}, right ${mn('trimR')}..${mx('trimR')}, top ${mn('trimT')}, bottom ${mn('trimB')}`);
    await pg.close();
  }
  await b.close();
})();
