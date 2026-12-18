// node boots.js DIR : a real click on Boots in the margin (Part Two, screen 20) and on the plate area
const { chromium } = require('playwright');
(async () => {
  const dir = process.argv[2];
  const b = await chromium.launch();
  for (const size of ['1280x800', '844x390', '390x844']) {
    const [w, h] = size.split('x').map(Number);
    const pg = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    await pg.goto('file://' + dir + '/part-2.html'); await pg.waitForTimeout(200);
    await pg.evaluate(() => { show(20); finishTurn(); });
    const box = await pg.evaluate(() => { const r = document.querySelector('.page.current .mboots rect').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * .6 }; });
    await pg.mouse.click(box.x, box.y); await pg.waitForTimeout(150);
    const ok = await pg.evaluate(() => document.querySelector('.page.current .mboots').classList.contains('react'));
    console.log(dir.split('/').pop(), size, 'tap Boots:', ok ? 'works' : 'NO RESPONSE');
  }
  await b.close();
})();
