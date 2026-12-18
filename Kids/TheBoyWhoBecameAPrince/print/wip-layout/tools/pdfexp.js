// node pdfexp.js DIR part-N screen out.pdf "extra css" : one sheet with extra print CSS, to find what gets rasterised
const { chromium } = require('playwright');
(async () => {
  const [dir, part, screen, out, css] = process.argv.slice(2);
  const b = await chromium.launch();
  const pg = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  await pg.goto('file://' + dir + '/' + part + '.html'); await pg.waitForTimeout(200);
  if (css) await pg.addStyleTag({ content: css });
  await pg.evaluate(s => { const book = buildPrintBook(); [...book.children].forEach((x, i) => { if (i !== s) x.remove(); }); }, Number(screen));
  await pg.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
