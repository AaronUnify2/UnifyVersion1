// node interact.js DIR [WxH]
// Checks the things a reader does still work:
//  - every tappable thing in every picture (all five parts) can be reached at
//    its centre, and nothing (words, second picture) lies over it;
//  - a real tap (mouse click) on the robin and on Boots runs their tap;
//  - a swipe turns the page, with the turning animation;
//  - the bedtime light comes on and off;
//  - the full-screen button works and the page is laid out again;
//  - turning the tablet upright re-lays the page as a stack.
const { chromium } = require('playwright');
(async () => {
  const [dir, size] = process.argv.slice(2);
  const [w, h] = (size || '1280x800').split('x').map(Number);
  const b = await chromium.launch();
  const out = [];
  for (const part of ['part-1', 'part-2', 'part-3', 'part-4', 'part-5']) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: false });
    const pg = await c.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(String(e)));
    await pg.goto('file://' + dir + '/' + part + '.html');
    await pg.waitForTimeout(200);
    const r = await pg.evaluate(() => {
      let taps = 0, blocked = [];
      for (let i = 0; i < PAGES.length; i++) {
        seen.add(i); show(i); finishTurn();
        const pg = document.querySelector('.page.current');
        pg.querySelectorAll('.pic [data-tap], .vig [data-tap]').forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.width < 1 || r.height < 1) return;
          taps++;
          // try a few points inside the thing: one of them must land on it
          const pts = [[.5, .5], [.3, .5], [.7, .5], [.5, .3], [.5, .7]];
          const ok = pts.some(([fx, fy]) => {
            const hit = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
            return hit && hit.closest('[data-tap]') === el;
          });
          if (!ok) {
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            const over = hit ? (hit.closest('.words') ? 'words' : hit.closest('.plate') ? 'plate' : hit.closest('[data-tap]') ? 'tap:' + hit.closest('[data-tap]').dataset.tap : hit.tagName) : 'nothing';
            blocked.push(i + ':' + el.dataset.tap + '(under ' + over + ')');
          }
        });
      }
      return { pages: PAGES.length, taps, blocked };
    });
    out.push(`${part}: ${r.pages} screens, ${r.taps} tappable things, ${r.blocked.length} not reachable ${r.blocked.slice(0, 8).join(' ')}`);

    if (part === 'part-4') {
      // a real click on the robin and on Boots (page 2: screen 3)
      await pg.evaluate(() => { show(3); finishTurn(); });
      await pg.waitForTimeout(100);
      for (const key of ['robin', 'boots']) {
        const box = await pg.evaluate(k => {
          const el = document.querySelector(`.page.current [data-tap="${k}"]`);
          if (!el) return null;
          const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }, key);
        if (!box) { out.push(`  ${key}: not on this page`); continue; }
        await pg.mouse.click(box.x, box.y);
        await pg.waitForTimeout(120);
        const got = await pg.evaluate(k => {
          const el = document.querySelector(`.page.current [data-tap="${k}"]`);
          return el.classList.contains('hop') || el.classList.contains('react') || !!document.querySelector('.page.current .pop');
        }, key);
        out.push(`  tap ${key}: ${got ? 'works' : 'NO RESPONSE'}`);
      }
      // swipe to turn the page
      const before = await pg.evaluate(() => current);
      await pg.mouse.move(w * .8, h * .5); await pg.mouse.down();
      await pg.mouse.move(w * .5, h * .5, { steps: 5 }); await pg.mouse.up();
      await pg.waitForTimeout(300);
      const mid = await pg.evaluate(() => ({ cur: current, turning: !!document.querySelector('.page.turn-away, .page.turn-in') }));
      await pg.screenshot({ path: dir + '/../shots/turn-' + dir.split('/').pop() + '.png' });
      await pg.waitForTimeout(800);
      const after = await pg.evaluate(() => ({ cur: current, pages: document.querySelectorAll('#stage .page').length }));
      out.push(`  swipe: ${before} -> ${after.cur}, animating mid-way: ${mid.turning}, pages left on stage: ${after.pages}`);
      // bedtime light
      await pg.click('#lamp'); await pg.waitForTimeout(1000);
      const night = await pg.evaluate(() => [document.body.classList.contains('bedtime'), getComputedStyle(document.getElementById('night')).opacity]);
      await pg.screenshot({ path: dir + '/../shots/night-' + dir.split('/').pop() + '.png' });
      await pg.click('#lamp'); await pg.waitForTimeout(1000);
      const day = await pg.evaluate(() => getComputedStyle(document.getElementById('night')).opacity);
      out.push(`  bedtime light: on=${night[0]} opacity ${night[1]}, off -> ${day}`);
      // full screen
      const fs = await pg.evaluate(() => !document.getElementById('full').hidden);
      if (fs) {
        await pg.click('#full'); await pg.waitForTimeout(500);
        const full = await pg.evaluate(() => [document.body.classList.contains('full'), !!document.fullscreenElement]);
        await pg.evaluate(() => document.exitFullscreen && document.fullscreenElement && document.exitFullscreen());
        await pg.waitForTimeout(300);
        out.push(`  full screen: button shown, body.full=${full[0]}, fullscreenElement=${full[1]}`);
      } else out.push('  full screen: button hidden here (browser says no)');
      // turn the tablet upright, then back
      await pg.setViewportSize({ width: h, height: w }); await pg.waitForTimeout(400);
      const up = await pg.evaluate(() => layout.mode);
      await pg.setViewportSize({ width: w, height: h }); await pg.waitForTimeout(400);
      const side = await pg.evaluate(() => [layout.mode, document.querySelectorAll('#stage .page').length]);
      out.push(`  rotate: upright -> ${up}, sideways again -> ${side[0]} (${side[1]} page on stage)`);
    }
    if (errs.length) out.push('  ERRORS ' + errs.join(' | '));
    await c.close();
  }
  console.log(out.join('\n'));
  await b.close();
})();
