// node survey.js DIR [font] [sizes]
// Every page of every part: how many second pictures are left out, the
// smallest second picture and the smallest words, per screen size.
// font "Noto Serif" loads Android's own serif from fonts-dl.
const { chromium } = require('playwright');
(async () => {
  const [dir, font, sizesArg] = process.argv.slice(2);
  const SIZES = (sizesArg || '1280x800,1280x720,1340x800,1152x720,1024x600,1180x820,1180x735,844x390,390x844').split(',');
  const b = await chromium.launch();
  console.log('size\t' + ['part-1', 'part-2', 'part-3', 'part-4', 'part-5'].join('\t\t\t') + '\n\t' + 'dropped/plates  min plate  min words\t'.repeat(5));
  for (const size of SIZES) {
    const [w, h] = size.split('x').map(Number);
    const row = [size];
    for (const part of ['part-1', 'part-2', 'part-3', 'part-4', 'part-5']) {
      const c = await b.newContext({ viewport: { width: w, height: h } });
      const pg = await c.newPage();
      await pg.goto('file://' + dir + '/' + part + '.html');
      if (font === 'Noto Serif') {
        const F = 'file://' + __dirname + '/../fonts-dl/package/files/noto-serif-latin-';
        await pg.addStyleTag({ content: ['400-normal', '400-italic', '700-normal', '700-italic'].map(k => `@font-face { font-family: "Noto Serif"; src: url("${F}${k}.woff2"); font-weight: ${k.slice(0, 3)}; font-style: ${k.slice(4)}; }`).join('\n') });
      }
      if (font) await pg.addStyleTag({ content: `body { font-family: "${font}" !important; }` });
      await pg.evaluate(async () => { document.fonts.forEach(f => f.load()); await document.fonts.ready; });
      await pg.waitForTimeout(150);
      const r = await pg.evaluate(() => {
        let plates = 0, dropped = [], minPlate = 9999, minFs = 99;
        for (let i = 0; i < PAGES.length; i++) {
          const p = PAGES[i];
          show(i); finishTurn();
          const el = document.querySelector('.page.current');
          const fs = parseFloat(el.querySelector('.words').style.fontSize);
          if (!p.kind) minFs = Math.min(minFs, fs);
          if (!p.vig) continue;
          plates++;
          const sv = el.querySelector('.vig svg');
          if (!sv) { dropped.push(i); continue; }
          const r = sv.getBoundingClientRect();
          minPlate = Math.min(minPlate, Math.min(r.width, r.height * 1.2));
        }
        return { plates, dropped, minPlate: Math.round(minPlate), minFs: minFs.toFixed(1) };
      });
      row.push(`${r.dropped.length}/${r.plates}${r.dropped.length ? ' [' + r.dropped.slice(0, 6).join(',') + (r.dropped.length > 6 ? '…' : '') + ']' : ''}`, r.minPlate === 9999 ? '-' : r.minPlate, r.minFs);
      await c.close();
    }
    console.log(row.join('\t'));
  }
  await b.close();
})();
