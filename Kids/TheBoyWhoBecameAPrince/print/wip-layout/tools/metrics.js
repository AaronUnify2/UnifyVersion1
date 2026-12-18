// node metrics.js : picture width, second-picture width and word size for the three
// comparison pages, in Noto Serif at 1280x800, for today and each option. Writes reports/metrics.json
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const L = __dirname + '/..';
  const b = await chromium.launch();
  const res = {};
  for (const o of ['base', 'optA', 'optB', 'optC']) {
    for (const [part, scr] of [['part-1', 8], ['part-2', 20], ['part-4', 7]]) {
      const pg = await (await b.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
      await pg.goto('file://' + L + '/' + o + '/' + part + '.html');
      const F = 'file://' + L + '/fonts-dl/package/files/noto-serif-latin-';
      await pg.addStyleTag({ content: ['400-normal', '400-italic', '700-normal', '700-italic'].map(k => `@font-face { font-family: "Noto Serif"; src: url("${F}${k}.woff2"); font-weight: ${k.slice(0, 3)}; font-style: ${k.slice(4)}; }`).join('\n') + '\nbody { font-family: "Noto Serif" !important; }' });
      await pg.evaluate(async () => { document.fonts.forEach(f => f.load()); await document.fonts.ready; });
      res[o + ' ' + part] = await pg.evaluate(i => {
        show(i); finishTurn();
        const el = document.querySelector('.page.current');
        const pic = el.querySelector('.pic').getBoundingClientRect();
        const sv = el.querySelector('.vig svg'); const r = sv && sv.getBoundingClientRect();
        return { pic: Math.round(pic.width), plate: r ? Math.round(Math.min(r.width, r.height * 1.2)) : 0, fs: Math.round(parseFloat(el.querySelector('.words').style.fontSize)) };
      }, scr);
      await pg.close();
    }
  }
  fs.writeFileSync(L + '/reports/metrics.json', JSON.stringify(res, null, 1));
  console.log(res);
  await b.close();
})();
