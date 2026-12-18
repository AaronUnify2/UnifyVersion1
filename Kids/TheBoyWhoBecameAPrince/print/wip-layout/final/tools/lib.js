// Shared helpers for the checks: open a part at a screen size, in the font a
// real device would use.
//   'noto'    Android: Noto Serif for everything (Android has no Palatino or Georgia)
//   'pagella' iPad: Palatino for everything; TeX Gyre Pagella stands in for it
//   ''        whatever this machine has (Liberation Serif)
const fs = require('fs');
const path = require('path');
const NOTO = path.join(__dirname, '../../fonts-dl/package/files/noto-serif-latin-');
const PAGELLA = path.join(__dirname, '../fonts-pagella/texgyrepagella-');

function face(family, file, weight, style, type) {
  const data = fs.readFileSync(file).toString('base64');
  return `@font-face { font-family: "${family}"; src: url(data:font/${type};base64,${data}); font-weight: ${weight}; font-style: ${style}; }`;
}
const CSS = {};
function fontCSS(font) {
  if (!font) return '';
  if (CSS[font]) return CSS[font];
  let faces;
  if (font === 'noto') {
    faces = [['400', 'normal'], ['400', 'italic'], ['700', 'normal'], ['700', 'italic']]
      .map(([w, s]) => face('Device Serif', `${NOTO}${w}-${s}.woff2`, w, s, 'woff2'));
  } else if (font === 'pagella') {
    faces = [['regular', '400', 'normal'], ['italic', '400', 'italic'], ['bold', '700', 'normal'], ['bolditalic', '700', 'italic']]
      .map(([n, w, s]) => face('Device Serif', `${PAGELLA}${n}.otf`, w, s, 'otf'));
  } else throw new Error('font? ' + font);
  return (CSS[font] = faces.join('\n') + '\nbody, body * { font-family: "Device Serif" !important; }');
}

async function openPart(browser, file, size, font, opts = {}) {
  const [w, h] = size.split('x').map(Number);
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: opts.dpr || 1, hasTouch: !!opts.touch });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + file + (opts.hash || ''));
  if (font) {
    await page.addStyleTag({ content: fontCSS(font) });
    await page.evaluate(async () => {
      await Promise.all(['400 20px', 'italic 400 20px', '700 20px', 'italic 700 20px'].map(s => document.fonts.load(s + ' "Device Serif"')));
      await document.fonts.ready;
    });
    const ok = await page.evaluate(() => document.fonts.check('20px "Device Serif"') && [...document.fonts].some(f => f.family.includes('Device Serif') && f.status === 'loaded'));
    if (!ok) throw new Error('font did not load: ' + font);
    await page.evaluate(() => { layout = computeLayout(); show(current, 0); });
  }
  return { ctx, page, errors };
}

module.exports = { openPart, fontCSS };
