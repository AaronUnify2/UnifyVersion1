// node interact.js DIR SIZE:FONT [parts]
// Real input, the way a reader uses the book, in each part:
//  - a mouse click on the robin and on Boots in the margin makes them react
//  - a swipe (pointer drag) turns the page with the animation; arrow keys too
//  - a click on the second picture does nothing and raises no error
//  - the cover's "Carry on from page …" button works
//  - the end page's "back to the contents" link can be clicked
//  - the bedtime light, the full-screen button, turning the tablet upright and back
const { chromium } = require('playwright');
const { openPart } = require('./lib');
const [dir, combo, partsArg] = process.argv.slice(2);
const [size, font] = combo.split(':');
const [W, H] = size.split('x').map(Number);
const parts = (partsArg || '1,2,3,4,5,6,7').split(',');

(async () => {
  const b = await chromium.launch();
  for (const n of parts) {
    const file = `${dir}/part-${n}.html`;
    const out = [];
    let { ctx, page, errors } = await openPart(b, file, size, font);
    const centre = sel => page.evaluate(sel => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === el || el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) };
    }, sel);
    // a page with the robin and Boots both showing
    const target = await page.evaluate(() => {
      for (let i = 1; i < PAGES.length; i++) {
        seen.add(i); show(i, 0); finishTurn();
        const pg = document.querySelector('.page.current');
        if (pg.querySelector('[data-tap="robin"]') && pg.querySelector('.mboots')) return i;
      }
      return -1;
    });
    if (target >= 0) {
      for (const [key, sel] of [['robin', '.page.current [data-tap="robin"]'], ['boots', '.page.current .mboots']]) {
        const c = await centre(sel);
        await page.mouse.click(c.x, c.y);
        await page.waitForTimeout(150);
        const ok = await page.evaluate(sel => { const el = document.querySelector(sel); return el.classList.contains('hop') || el.classList.contains('react') || !!document.querySelector('.page.current .pop'); }, sel);
        out.push(`${key} click on screen ${target}: ${ok ? 'reacts' : 'NO RESPONSE'}`);
      }
    } else out.push('no screen with both the robin and Boots');
    // a click on the second picture
    const vigPage = await page.evaluate(() => { const i = PAGES.findIndex(p => p.vig && !p.kind); show(i, 0); finishTurn(); return i; });
    const v = await centre('.page.current .vig svg');
    const before = await page.evaluate(() => current);
    await page.mouse.click(v.x, v.y);
    await page.waitForTimeout(150);
    out.push(`click on the second picture (screen ${vigPage}): ${await page.evaluate(b => current === b, before) ? 'page stays' : 'PAGE CHANGED'}`);
    // a swipe from right to left, then the arrow keys
    await page.mouse.move(W * .75, H * .55); await page.mouse.down();
    await page.mouse.move(W * .45, H * .55, { steps: 6 }); await page.mouse.up();
    await page.waitForTimeout(250);
    const mid = await page.evaluate(() => !!document.querySelector('.page.turn-away, .page.turn-in'));
    await page.waitForTimeout(800);
    const after = await page.evaluate(() => [current, document.querySelectorAll('#stage .page').length]);
    out.push(`swipe: ${before} -> ${after[0]} (turning mid-way: ${mid}, pages on stage after: ${after[1]})`);
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(900);
    const back = await page.evaluate(() => current);
    out.push(`left arrow: -> ${back}`);
    // bedtime light
    await page.click('#lamp'); await page.waitForTimeout(1300);
    const night = await page.evaluate(() => [document.body.classList.contains('bedtime'), getComputedStyle(document.getElementById('night')).opacity]);
    await page.click('#lamp'); await page.waitForTimeout(1300);
    const day = await page.evaluate(() => getComputedStyle(document.getElementById('night')).opacity);
    out.push(`bedtime light: on ${night[0]} (opacity ${night[1]}), off -> ${day}`);
    // full screen
    if (await page.evaluate(() => !document.getElementById('full').hidden)) {
      await page.click('#full'); await page.waitForTimeout(500);
      const full = await page.evaluate(() => [document.body.classList.contains('full'), !!document.fullscreenElement, layout.mode]);
      await page.evaluate(() => document.fullscreenElement && document.exitFullscreen()); await page.waitForTimeout(400);
      out.push(`full screen: on ${full[0] && full[1]}, layout ${full[2]}`);
    } else out.push('full screen: button hidden');
    // upright and back
    await page.setViewportSize({ width: H, height: W }); await page.waitForTimeout(400);
    const up = await page.evaluate(() => [layout.mode, document.querySelectorAll('#stage .page').length, !!document.querySelector('.page.current .plate')]);
    await page.setViewportSize({ width: W, height: H }); await page.waitForTimeout(400);
    const side = await page.evaluate(() => [layout.mode, document.querySelectorAll('#stage .page').length, !!document.querySelector('.page.current .plate')]);
    out.push(`turned upright: ${up[0]} (second picture under the words: ${!up[2]}); sideways again: ${side[0]} (second picture beside: ${side[2]}), ${side[1]} page on stage`);
    // the end page's link
    await page.evaluate(() => { show(PAGES.length - 1, 0); finishTurn(); });
    const link = await centre('.page.current .hint a');
    out.push(`end page link: ${link ? (link.top ? 'clickable' : 'COVERED') : 'none'}`);
    await ctx.close();
    // the cover's "carry on" button, with a bookmark saved
    ({ ctx, page, errors: errors } = await openPart(b, file, size, font));
    await page.evaluate(() => { show(5, 0); finishTurn(); show(0, 0); finishTurn(); });
    const bm = await centre('.page.current .bookmark');
    if (bm && bm.top) {
      await page.mouse.click(bm.x, bm.y); await page.waitForTimeout(1000);
      out.push(`cover "carry on" button: -> screen ${await page.evaluate(() => current)}`);
    } else out.push(`cover "carry on" button: ${bm ? 'COVERED' : 'MISSING'}`);
    if (errors.length) out.push('ERRORS: ' + errors.join(' | '));
    await ctx.close();
    console.log(`part-${n} at ${size}:\n  ` + out.join('\n  '));
  }
  await b.close();
})();
