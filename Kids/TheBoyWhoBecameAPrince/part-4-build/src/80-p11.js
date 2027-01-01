/* =====================================================================
   PAGE 11 · the coins go into the pockets, and where they go after that
   (the picture itself is p4Page12, in 44-mill.js)
   ===================================================================== */

/* ---------- full pockets ----------
   On page 9 the woodcutters' pockets hang inside out. Now each one is sewn
   up tight and bulging, with two silver coins peeping out of the top. */
function pocketSpot11(G, side) { return [side * G.tw * .56, G.waistY + G.H * .068]; }
function fullPocket11(G, side, col) {
  const [x, y] = pocketSpot11(G, side), w = G.H * .05, h = G.H * .075, r = G.H * .03;
  return `<g class="coinsInN11">${marketCoin(x - w * .36, y - r * .55, r, 'silver')}${marketCoin(x + w * .38, y - r * .3, r, 'silver')}</g>` +
    pth(`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + h * .16)} ${f(x + w)} ${f(y)} C${f(x + w * 1.3)} ${f(y + h * .7)} ${f(x + w * .8)} ${f(y + h * 1.1)} ${f(x)} ${f(y + h * 1.1)} C${f(x - w * .8)} ${f(y + h * 1.1)} ${f(x - w * 1.3)} ${f(y + h * .7)} ${f(x - w)} ${f(y)}Z`, col, 2.2) + pth(`M${f(x - w * .72)} ${f(y + h * .3)} Q${f(x)} ${f(y + h * .44)} ${f(x + w * .72)} ${f(y + h * .3)}`, 'none', 1.3, 'rgba(255,255,255,.5)', { 'stroke-dasharray': '3 2.4' });
}
const wealthy11 = sp => Object.assign({}, sp, { front: (G, o) => (sp.front ? sp.front(G, o) : '') + fullPocket11(G, -1, '#8a7a5a') + fullPocket11(G, 1, '#8a7a5a') });
// The two coins that hop out of one man's hands and down into his pockets.
// He stands at x, y, and is drawn kx and ky times his own size;
// pose: how he is holding them up, 'up' or 'wave' (as in person()).
function hoppingCoins11(sp, x, y, kx, ky, late, pose) {
  const H = sp.H, r = sp.headR, shY = -H + r * 1.15 + r * .92 + H * .03, G = { H, tw: H * .14 * .8 * 1.08, waistY: shY + H * sp.torso };
  let s = '';
  for (const side of [1, -1]) {
    const [px, py] = pocketSpot11(G, side), hx = side * (H * .14 * .86 + H * (pose === 'wave' ? .14 : .09)), hy = shY + H * .03 - H * (pose === 'wave' ? .17 : .32) - 17;
    s += `<g transform="translate(${f(x + px * kx)},${f(y + py * ky)})"><g class="hopCoinN11" style="--dx:${f((hx - px) * kx)}px;--dy:${f((hy - py) * ky)}px;animation-delay:${late + (side < 0 ? 380 : 0)}ms">${marketCoin(0, 0, 15, 'silver')}</g></g>`;
  }
  return s;
}
// After the saw has been cutting for a little while: pop, pop, into the
// pockets. run: which start of the saw this belongs to, in case it has been
// stopped again by another tap.
function payDay11(c, wait) {
  const pg = c.pg, run = pg._runN11 = (pg._runN11 || 0) + 1, still = fn => () => { if (pg._runN11 === run) fn(); };
  c.later(still(() => {
    pg.classList.add('droppingN11');
    c.pop(668, 704, 'pop!', 44, 600); c.pop(462, 690, 'pop!', 44, 980);
  }), wait);
  c.later(still(() => { pg.classList.add('richN11'); pg.classList.remove('droppingN11'); }), wait + 1250);
}
function emptyAgain11(pg) { pg._runN11 = (pg._runN11 || 0) + 1; pg.classList.remove('droppingN11', 'richN11'); }

/* ---------- beside the words: where the coins go ----------
   The woodcutters are paid for their boards. They spend the coins with the
   baker, the smith and at the market; and the baker buys boards from them.
   So the very same coin comes round again. A tap sends one gold-rimmed coin
   all the way round and back to where it started. */
function p4Vig12N11() {
  let s = vigSheet('Where the Coins Go', 412, 32);
  s += `<g data-tap="roundN11" data-px="300" data-py="260">${rct(22, 74, 556, 404, 'transparent', 0, 'none')}`;
  // the boards, sold at a fair price
  s += '<g class="boardsN11">';
  for (let i = 0; i < 4; i++) s += plank(44 + (i % 2) * 8, 160 - i * 20, 132, 20, ['#e3c08a', '#d9b27a', '#e8c894'][i % 3]);
  s += '</g>' + note(120, 210, 'a fair price', 25, 'middle') + coinArrow4(192, 140, 266, 140, 2);
  // the woodcutter, his pockets full now
  s += ell(312, 262, 34, 6, 'rgba(92,58,30,.2)', 0, 'none') + `<g class="paidN11">${g('translate(312,260) scale(.56,.52)', person(CUTTER_BIG, { arms: { L: 'up', R: 'hip' }, face: { eyes: 'open', mouth: 'grin' } }))}`;
  for (const [x, y] of [[293, 206], [300, 200], [326, 206], [332, 199]]) s += marketCoin(x, y, 7, 'silver');
  s += '</g>' + note(362, 158, 'the woodcutters', 25) + note(362, 188, 'get paid', 25);
  // on to the baker, the smith and the market, and from the baker back again
  s += coinArrow4(276, 268, 166, 344, 2) + coinArrow4(312, 274, 312, 340, 1) + coinArrow4(348, 268, 462, 344, 2);
  s += coinArrow4(52, 350, 52, 226, 2) + note(74, 264, 'the baker', 25) + note(74, 291, 'buys boards', 25);
  const shop = (x, inner, t, cls) => circ(x, 396, 45, '#fffaf0', 2.4, SEPIA) + `<g transform="translate(${x},396)"><g${cls ? ` class="${cls}"` : ''}>${inner}</g></g>` + note(x, 466, t, 25, 'middle');
  s += shop(112, g('translate(0,20) scale(1.25)', loaf4()), 'the baker', 'loafN11') + shop(312, g('translate(0,5) scale(.92)', horseshoe4()), 'the smith');
  s += shop(508, g('translate(0,31) scale(.33)', stall(0, 0, 130, '#b5342a', '#f7efdb', basket(-34, -64, 56, 30, 'apples', 4) + basket(32, -64, 50, 30, 'apples', 9))), 'the market');
  // the one that goes round
  s += `<g class="roundCoinN11">${circ(0, 0, 21, '#fff4c0', 4, '#e07b28')}${marketCoin(0, 0, 16, 'silver')}</g>`;
  return s + '</g>';
}
function tapRoundN11(c) {
  if (c.el._going) return;
  c.el._going = true; setTimeout(() => { c.el._going = false; }, 5900);
  c.once(c.el, 'goingN11', 5800);
  c.pop(470, 268, 'thank you!', 32, 1150);
  c.pop(212, 424, 'a loaf!', 30, 2800);
}
