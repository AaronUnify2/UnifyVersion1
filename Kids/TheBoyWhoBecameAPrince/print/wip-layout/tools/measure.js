// node measure.js DIR part-N WxH [font]
// For every screen of a part, reports the layout mode, picture size, word size,
// second-picture size (or "dropped"), and whether the words overflow their box.
// font: optional family forced on the page (e.g. "DejaVu Serif" to stand in for
// Android's wider Noto Serif).
const { chromium } = require('playwright');
(async () => {
  const [dir, part, size, font] = process.argv.slice(2);
  const [w, h] = size.split('x').map(Number);
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const pg = await c.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + dir + '/' + part + '.html');
  if (font) await pg.addStyleTag({ content: `body, .page .words { font-family: "${font}" !important; }` });
  await pg.waitForTimeout(300);
  const rows = await pg.evaluate(() => {
    const out = [];
    for (let i = 0; i < PAGES.length; i++) {
      show(i); finishTurn();
      const el = document.querySelector('.page.current');
      const pic = el.querySelector('.pic').getBoundingClientRect();
      const box = el.querySelector('.words'), txt = box.querySelector('.wtext');
      const vig = el.querySelector('.vig');
      const wb = box.getBoundingClientRect();
      const vr = vig ? vig.getBoundingClientRect() : null;
      const page = el.getBoundingClientRect();
      const words = (PAGES[i].text || '').length;
      const sv = vig && vig.querySelector('svg').getBoundingClientRect();
      const eff = sv ? Math.round(Math.min(sv.width, sv.height * 1.2)) : 0;
      // anything poking out of the page or overlapping the picture?
      const tr = txt.getBoundingClientRect();
      out.push({
        i, kind: PAGES[i].kind || '', words, mode: layout.mode,
        pic: Math.round(pic.width) + 'x' + Math.round(pic.height),
        fs: parseFloat(box.style.fontSize).toFixed(1) + ' in ' + Math.round(wb.width) + 'x' + Math.round(wb.height),
        vig: vr ? 'w' + eff + ' (' + Math.round(vr.width) + 'x' + Math.round(vr.height) + ')' : (PAGES[i].vig ? 'DROPPED' : '-'),
        over: (txt.offsetHeight > box.clientHeight + 1) || tr.bottom > page.bottom || (vr && vr.bottom > page.bottom + 1) ? 'OVER' : ''
      });
    }
    return out;
  });
  console.log(`${part} ${size} ${font || ''}`);
  for (const r of rows) console.log([r.i, r.kind, r.words, r.mode, r.pic, r.fs, r.vig, r.over].join('\t'));
  if (errs.length) console.log('ERRORS', errs);
  await b.close();
})();
