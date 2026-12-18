// node stress.js DIR [font]
// Puts Part Six's longest sentence (176 letters) on Part Four's page 6 and
// measures it at every screen size we care about. Also checks Part Four's own
// longest page. font: force a family (e.g. "DejaVu Serif", wider than Android's
// Noto Serif) to see the worst case.
const { chromium } = require('playwright');
const SIZES = ['1280x800', '1280x720', '1340x800', '1152x720', '1024x600', '1180x820', '1180x735', '390x844', '844x390', '820x1180'];
const LONG = 'The prince looked up at the bare mountain and knew just what to do. He sent for cartloads of grain, cheap and plentiful now that the cats were on guard, and great bales of hay.';
(async () => {
  const [dir, font] = process.argv.slice(2);
  const b = await chromium.launch();
  console.log(['size', 'mode', 'picture', 'words(P4p6)', 'plate(P4p6)', 'words(P6p1)', 'plate(P6p1)', 'cover fs', 'problems'].join('\t'));
  for (const size of SIZES) {
    const [w, h] = size.split('x').map(Number);
    const c = await b.newContext({ viewport: { width: w, height: h } });
    const pg = await c.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto('file://' + dir + '/part-4.html');
    if (font === 'Noto Serif') {
      // Android's own serif, from the files in fonts-dl (fontsource)
      const F = 'file://' + __dirname + '/../fonts-dl/package/files/noto-serif-latin-';
      await pg.addStyleTag({ content: ['400-normal', '400-italic', '700-normal', '700-italic'].map(k => `@font-face { font-family: "Noto Serif"; src: url("${F}${k}.woff2"); font-weight: ${k.slice(0, 3)}; font-style: ${k.slice(4)}; }`).join('\n') });
    }
    if (font) await pg.addStyleTag({ content: `body { font-family: "${font}" !important; }` });
    await pg.evaluate(async () => { await document.fonts.ready; document.fonts.forEach(f => f.load()); await document.fonts.ready; });
    await pg.waitForTimeout(300);
    const r = await pg.evaluate((LONG) => {
      function look(i) {
        show(i); finishTurn();
        const el = document.querySelector('.page.current');
        const box = el.querySelector('.words'), txt = box.querySelector('.wtext');
        const sv = el.querySelector('.vig svg');
        const pr = el.getBoundingClientRect(), tr = txt.getBoundingClientRect();
        const r = sv && sv.getBoundingClientRect();
        const eff = r ? Math.round(Math.min(r.width, r.height * 1.2)) : 0;
        let bad = [];
        if (txt.offsetHeight > box.clientHeight + 1) bad.push('words overflow');
        if (tr.bottom > pr.bottom || tr.right > pr.right + 1) bad.push('words off page');
        if (r && (r.bottom > pr.bottom + 1 || r.right > pr.right + 1)) bad.push('plate off page');
        // words or plate over the picture?
        const pc = el.querySelector('.pic').getBoundingClientRect();
        const hit = (a, q) => a.left < q.right - 1 && q.left < a.right - 1 && a.top < q.bottom - 1 && q.top < a.bottom - 1;
        if (hit(tr, pc)) bad.push('words on picture');
        if (r && hit(r, pc)) bad.push('plate on picture');
        if (r && hit(r, tr)) bad.push('plate on words');
        return { fs: parseFloat(box.style.fontSize).toFixed(1), eff: r ? eff : 'none', bad, pic: Math.round(pc.width) + 'x' + Math.round(pc.height) };
      }
      const fam = getComputedStyle(document.querySelector('.page .words')).fontFamily;
      const a = look(7);
      PAGES[7].text = LONG;
      const bb = look(7);
      const cv = look(0);
      return { mode: layout.mode, a, b: bb, cv, fam };
    }, LONG);
    const bad = [...r.a.bad.map(x => 'P4: ' + x), ...r.b.bad.map(x => 'P6: ' + x), ...r.cv.bad.map(x => 'cover: ' + x), ...errs];
    if (size === SIZES[0]) console.log('font:', r.fam, await pg.evaluate(() => document.fonts.check('20px "Noto Serif"')));
    console.log([size, r.mode, r.a.pic, r.a.fs, r.a.eff, r.b.fs, r.b.eff, r.cv.fs, bad.join('; ')].join('\t'));
    await c.close();
  }
  await b.close();
})();
