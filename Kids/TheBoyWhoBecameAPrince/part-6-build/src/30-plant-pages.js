/* =====================================================================
   PART SIX · PAGES 12 AND 13: PLANTING THE MOUNTAIN, AND THE TURKEYS
   ===================================================================== */

/* ---------- page 18: spades instead of axes ---------- */
// Page 2's view up the slope again (page 11's too), on an autumn morning
// with mist lying across it. The grass has gone to seed. A slanting row of
// woodcutters works its way up, digging and planting from baskets of
// little firs: below them every old stump has its little fir beside it,
// above them none yet. At the top, under the old firs, two of them lift
// seedlings from the shade. The axes stay stuck in their stump at the foot.
const CAM612 = CAM62;
// The planting front: a stump lower on the slope than this (s at X) has its
// fir already. It is higher on the far (left) side, where they started.
const front612 = X => 15.4 - Math.max(0, X - 3) * .62;
// The same stumps as pages 2 and 11 (slopeStumps6's numbers, so they stand
// in the same places), each with a little fir just to its right if it is
// below the front. Far ones first.
function stumpsFirs612(P, L, n, seed, x0 = -40, x1 = 40) {
  const r = rng(seed), pts = [];
  while (pts.length < n) {
    const X = x0 + r() * (x1 - x0), s = r() * L * .98;
    if (Math.abs(X) < 3.4) continue;
    pts.push([X, s, .22 + r() * .14]);
  }
  pts.sort((a, b) => P(slopePt6(b[0], b[1]))[2] - P(slopePt6(a[0], a[1]))[2]);
  let out = '';
  for (const [X, s, w] of pts) {
    const p = slopePt6(X, s), q = P(p);
    if (!(P.px(p) > 2 && q[2] > .5 && q[1] < 770)) continue;
    out += stump(q[0], q[1], P.px(p) * w);
    if (s < front612(X)) { const pf = slopePt6(X + w + .35, s - .05), qf = P(pf); out += littleFir6(qf[0], qf[1], P.px(pf) * .55); }
  }
  return out;
}
// The slope close up in autumn: tufts of tawny grass and seed heads all
// over it, bigger nearer us.
function seedGrass612(P, L, seed) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < 1500; i++) {
    const X = -40 + r() * 70, s = r() * L;
    if (Math.abs(X) < 2.8) continue;
    pts.push([slopePt6(X, s), r(), r()]);
  }
  pts.sort((a, b) => P(b[0])[2] - P(a[0])[2]);
  let grass = '', grass2 = '', stalk = '', heads = '';
  for (const [p, q, q2] of pts) {
    const [x, y, z] = P(p), k = P.px(p);
    if (z < .5 || y > 820 || x < -20 || x > 1220) continue;
    const h = Math.max(2.5, k * .17), w = h * .5;
    const d = `M${f(x - w)} ${f(y)} q${f(w * .2)} ${f(-h * .7)} ${f(-w * .1)} ${f(-h)} M${f(x)} ${f(y)} q${f(w * .1)} ${f(-h * .8)} ${f(w * .3)} ${f(-h * 1.15)} M${f(x + w)} ${f(y)} q${f(w * .1)} ${f(-h * .6)} ${f(w * .6)} ${f(-h * .9)}`;
    if (q < .45) grass += d; else if (q < .82) grass2 += d;
    else {
      const hh = h * 1.9, lean = (q2 - .5) * hh * .3;
      stalk += `M${f(x)} ${f(y)} q${f(lean * .3)} ${f(-hh * .6)} ${f(lean)} ${f(-hh)}`;
      heads += `M${f(x + lean)} ${f(y - hh)} l0 ${f(-Math.max(1.5, hh * .22))}`;
    }
  }
  return pth(grass, 'none', 2, '#8e9a52', { 'stroke-linecap': 'round' }) + pth(grass2, 'none', 2, '#c2b064', { 'stroke-linecap': 'round' }) +
    pth(stalk, 'none', 1.2, '#a8925a') + pth(heads, 'none', 3, '#8a6a3a', { 'stroke-linecap': 'round' });
}
// The morning mist: soft white banks lying along the slope, following its
// lie (tap them: they lift a little and settle). Each bank is a run of
// soft blobs along a line of the slope at height s, a little above the
// grass. The haze over the far side is separate.
const MIST612 = [[24.5, -40, 16, .9], [20, -40, 14, .8], [17.5, 4, 16, .55]];
function mist612(P) {
  let s = `<radialGradient id="mist612"><stop offset="0" stop-color="#fbf8f0" stop-opacity=".75"/><stop offset=".5" stop-color="#fbf8f0" stop-opacity=".45"/><stop offset="1" stop-color="#fbf8f0" stop-opacity="0"/></radialGradient>`;
  const r = rng(6121);
  for (const [ss, x0, x1, thick] of MIST612) {
    for (let X = x0; X <= x1; X += 2.2 + r() * 1.4) {
      const p = slopePt6(X, ss + (r() - .5) * 1.2, .6), q = P(p), k = P.px(p);
      if (q[2] < 1) continue;
      s += ell(q[0], q[1], k * (3 + r() * 2), k * thick * (.7 + r() * .5), 'url(#mist612)', 0, 'none');
    }
  }
  return s;
}
// The woodcutters in their row, far to near: [X, s, who, job, flip].
const ROW612 = [
  [-16.5, 16.6, 'CUTTER_YOUNG', 'basket', false], [-11.2, 15.9, 'WOODCUTTER2', 'dig', false], [-5.6, 15.3, 'WOODCUTTER', 'dig', true],
  [6.4, 12.4, 'CUTTER_THIN', 'basket', true], [10.4, 10.2, 'CUTTER_BIG', 'dig', false]
];
// The two at the top, under the old firs, lifting seedlings from the shade.
const TOP612 = [[-7.6, 29.5, 'WOODCUTTER2', 'dig', true], [-5.8, 29.6, 'CUTTER_THIN', 'basket', false]];
const CUTTER612 = { CUTTER_YOUNG, WOODCUTTER2, WOODCUTTER, CUTTER_THIN, CUTTER_BIG };
function cutter612(P, [X, s, who, job, flip]) {
  const sp = CUTTER612[who], p = slopePt6(X, s);
  return at3d6(P, p, cutterAtWork6(sp, job, { face: { eyes: job === 'dig' ? 'down' : 'open', mouth: 'smile' } }), M6, flip);
}
function p6Page12(P = CAM612()) {
  const L = L6;
  let s = `<linearGradient id="sky612" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8bcd0"/><stop offset=".6" stop-color="#e6e2d6"/><stop offset="1" stop-color="#f4ecd8"/></linearGradient>`;
  s += `<linearGradient id="haze612" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f2e8" stop-opacity=".55"/><stop offset=".55" stop-color="#f6f2e8" stop-opacity=".4"/><stop offset="1" stop-color="#f6f2e8" stop-opacity="0"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky612)', 0, 'none');
  // a pale sun in the mist
  s += circ(300, 150, 46, '#fbf4dc', 0, 'none', { opacity: .9 }) + circ(300, 150, 80, '#fbf4dc', 0, 'none', { opacity: .3 });
  s += cloud(700, 70, 90);
  // the peak, far behind, keeping its snow (as on pages 2 and 11), faint
  s += pth('M520 330 L760 70 L830 128 L900 60 L1210 300 L1210 360 L520 360Z', '#aeaec4', 2.4, '#8a86a0') + pth('M760 70 L700 136 L736 128 L760 150 L792 120 L830 128Z M900 60 L860 104 L896 98 L918 118 L948 96Z', '#f6f8fb', 1.6, '#9a9ab4');
  s += rct(-10, -10, 1220, 420, 'url(#haze612)', 0, 'none');
  s += oldFirs6(P, L, 621, 6, 40);
  // the slope in autumn, the grass gone to seed
  s += inclineHill6(P, L, { slope: '#b4b070', meadow: '#a8a466', valley: '#a2a86a' });
  s += rct(-10, -10, 1220, 420, 'url(#haze612)', 0, 'none', { opacity: .5 });
  // holly at the top by the old wood (as on page 11), and a few rowans the
  // birds sowed, red now
  for (const [X, ss] of BUSHES68) s += at3d6(P, slopePt6(X, ss), holly68(Math.round(X * 7 + 100)), 2.6 / 100);
  for (const [X, ss] of [[-21, 28.2], [-14.6, 27.6], [10.8, 27.9]]) { const p = slopePt6(X, ss), q = P(p); s += sapling6('rowan', q[0], q[1], P.px(p) * 1.6, 'autumn'); }
  s += seedGrass612(P, L, 6120);
  s += stumpsFirs612(P, L + 1, 90, 622);
  // the two at the top, lifting seedlings from the shade of the old firs
  for (const c of TOP612) s += cutter612(P, c);
  // the track, its carts parked, and its posts
  s += inclineModel6(P, L, { carts: [2.8, L - 1.6] });
  for (const [X, ss] of POSTS68.slice().reverse()) s += post68(P, X, ss).art;
  // the mist across the slope (tap it)
  s += `<g data-tap="mist612" data-px="470" data-py="330"><g class="mist612">${rct(60, 300, 760, 110, 'transparent', 0, 'none')}${mist612(P)}</g></g>`;
  // the row of woodcutters, each by a stump at the front, far to near;
  // the nearest one digging is the spade to tap
  for (const c of ROW612) {
    const [X, ss, , job, flip] = c, ps = slopePt6(X + (flip ? -.9 : .9), ss + .3), qs = P(ps);
    s += stump(qs[0], qs[1], P.px(ps) * .3);
    if (c === ROW612[ROW612.length - 1]) {
      const p = slopePt6(X, ss), q = P(p), k = P.px(p) * M6;
      const foot = [q[0] + CUTTER_BIG.H * .07 * k, q[1]];
      const clods = [[-14, -30], [6, -40], [18, -26]].map(([dx, dy], i) => `<g class="clod612 clod612-${i}" style="--tx:${f(dx * k * 2)}px;--ty:${f(dy * k * 2)}px">${circ(foot[0], foot[1] - 6 * k, 7 * k, '#6a4a2e', 1, '#3e2a1c')}</g>`).join('');
      s += `<g data-tap="spade612" data-px="${f(foot[0])}" data-py="${f(q[1] - 150 * k)}">${rct(q[0] - 70 * k - 14, q[1] - 250 * k, 160 * k + 28, 264 * k, 'transparent', 0, 'none')}<g class="dig612">${cutter612(P, c)}</g>${clods}</g>`;
    } else s += cutter612(P, c);
  }
  // near us, two stumps with their little firs just planted
  for (const [X, ss, w] of [[11.9, 6.2, .3], [6.6, 4.7, .28]]) {
    const p = slopePt6(X, ss), q = P(p), pf = slopePt6(X + w + .4, ss - .05), qf = P(pf), kf = P.px(pf);
    s += stump(q[0], q[1], P.px(p) * w) + ell(qf[0], qf[1], kf * .22, kf * .05, '#6a4a2e', 1.2, '#3e2a1c') + littleFir6(qf[0], qf[1], kf * .55);
  }
  // the axes, still stuck in their stump at the foot
  const ax = slopePt6(10.2, 6.6), axq = P(ax);
  s += axeStump6(axq[0], axq[1], P.px(ax) * .38);
  return s;
}
// The robin on the top of the left-hand axe in the stump.
const ROBIN612 = (() => {
  const P = CAM612(), ax = slopePt6(10.2, 6.6), q = P(ax), w = P.px(ax) * .38, k = w / 40;
  return [Math.round(q[0] - w * .3 - 22.5 * k), Math.round(q[1] - w * .9 - 76.4 * k - 22 * .9), .9, false];
})();
function tapMist612(c) {
  if (c.el.classList.contains('lift612')) return;
  c.once(c.el, 'lift612', 3200);
}
function tapSpade612(c) {
  if (c.el.classList.contains('chunk612')) return;
  c.once(c.el, 'chunk612', 1400);
  c.pop(+c.el.dataset.px + 40, +c.el.dataset.py, 'chunk!', 32, 250);
}

/* ---------- page 20: the turkeys come up from the farm ---------- */
// The next spring, on the low slopes, among the knee-high firs. Drawn to
// echo Part Three, page 6: where the young man's thought-cloud of turkeys
// among young trees floated, the mountain itself now stands, and in front
// of it the dream has come true. The farm brother lifts a turkey out of a
// slatted crate on the cart; the sawmill brother, behind the cart, lifts
// the lid of the next one. The flock spreads out among the young trees.
// The littlest turkey chases a beetle towards Boots, asleep in the sun.
// How big things are with their feet at gy: 1 is a person's own size
// (the farm brother is 285 tall). Nearer us, lower down, bigger.
const ps613 = gy => (gy - 470) / 330;
// The flock: [x, gy, hen, head, flip].
const FLOCK613 = [
  [610, 600, false, 'up', false], [700, 628, true, 'peck', true], [800, 598, true, 'up', false], [890, 640, false, 'peck', false],
  [560, 660, true, 'up', true], [1010, 612, true, 'peck', true], [700, 712, false, 'up', false], [1110, 660, false, 'up', true]
];
const LITTLE613 = { x: 862, gy: 752 }, BEETLE613 = { x: 960, gy: 760 }, BOOTS613 = { x: 1090, gy: 776 };
const CART613 = { x: 250, gy: 706 };
// Stumps, each with its knee-high fir beside it, and a few young birches
// and rowans the birds sowed: [x, gy, kind].
const YOUNG613 = [
  [70, 520, 'fir'], [210, 530, 'fir'], [380, 528, 'fir'], [520, 540, 'fir'], [660, 534, 'fir'], [850, 538, 'fir'], [990, 530, 'fir'], [1140, 540, 'fir'],
  [140, 572, 'fir'], [470, 584, 'fir'], [760, 566, 'fir'], [940, 578, 'birch'], [1180, 590, 'fir'],
  [40, 660, 'fir'], [590, 744, 'fir'], [980, 700, 'fir'],
  [520, 615, 'fir'], [760, 652, 'fir'], [950, 622, 'fir']
];
// A slatted crate for carrying birds, w wide and h tall, its foot's middle
// at (0, 0). lid: how far its lid is lifted (degrees, hinged at the back
// left). heads: turkey heads looking out between the slats.
function crate613(w, h, lid = 0, heads = 0) {
  let s = rct(-w / 2, -h, w, h, '#4a3624', 0, 'none');
  for (let x = -w / 2; x < w / 2 - 1; x += w / 6) s += rct(x + 2, -h, w / 6 - 8, h, '#c8a46a', 1.4, SEPIA);
  s += rct(-w / 2, -h, w, h * .14, '#b08a52', 1.6, SEPIA) + rct(-w / 2, -h * .14, w, h * .14, '#b08a52', 1.6, SEPIA) + rct(-w / 2, -h, w, h, 'none', 2, SEPIA);
  // heads poked out between the slats, one looking each way
  for (let i = 0; i < heads; i++) {
    const gx = -w / 2 + (i ? 4 : 2) * w / 6 - 3;
    s += g(`translate(${f(gx)},${f(-h * .52)}) scale(${i ? -.6 : .6},.6)`, turkeyHead('open'));
  }
  s += g(`rotate(${-lid} ${f(-w / 2)} ${f(-h)})`, rct(-w / 2 - 3, -h - 10, w + 6, 10, '#a07a46', 1.8, SEPIA) + ln(-w / 2 + 10, -h - 5, w / 2 - 10, -h - 5, '#7a5a34', 1.2));
  return s;
}
// The farm cart, side on, parked with its shafts down: one big wheel, a
// flat bed with three crates on it. Its foot's middle at (0, 0); in a
// person's units. Returns the drawing and the top of its wheel (for the
// robin). The wheel is drawn last, in front.
function cart613() {
  let s = pth('M190 -118 L370 -6 L380 -14 L200 -130Z', '#8a6038', 2, SEPIA);
  s += rct(-210, -150, 420, 22, '#9a7044', 2.2, SEPIA) + ln(-200, -140, 200, -140, '#7a5430', 1.4);
  s += rct(-214, -190, 10, 46, '#8a6038', 1.6, SEPIA) + rct(204, -190, 10, 46, '#8a6038', 1.6, SEPIA);
  s += g('translate(-130,-150)', crate613(130, 92, 0, 2)) + g('translate(20,-150)', crate613(130, 92, 0, 0)) + g('translate(145,-150)', crate613(110, 86, 70, 0));
  const wheel = g('translate(-10,-84)', spokedWheel(84, 10));
  return { art: s + rct(-30, -104, 40, 16, '#7a5430', 1.6, SEPIA) + wheel, wheelTop: [-10, -168] };
}
// The farm brother lifting a turkey out of the crate: a hen held in both
// hands, her wings held to her sides, the way you carry a turkey.
function farmBrother613() {
  return worker6(FARMER, { arms: { L: 'carry', R: 'carry' }, face: { eyes: 'open', mouth: 'grin', look: 1 }, tool: h => {
    const x = (h.L[0] + h.R[0]) / 2, y = (h.L[1] + h.R[1]) / 2;
    return g(`translate(${f(x - 8)},${f(y + 62)}) scale(.64)`, turkeyHen({ head: 'up' }));
  } });
}
function turkey613(x, gy, hen, head, flip, sc = .6) {
  const k = ps613(gy) * sc;
  return g(`translate(${f(x)},${f(gy)}) scale(${f(flip ? -k : k)},${f(k)})`, (hen ? turkeyHen({ head }) : turkeyFull({ head })));
}
// A beetle, shiny and black, running right: its middle at (0, 0).
function beetle613() {
  return pth('M-5 2 L-9 6 M0 3 L0 8 M5 2 L9 6 M-5 -1 L-9 -4 M5 -1 L9 -4', 'none', 1.2, SEPIA) + ell(0, 0, 7, 5.4, '#2e3a2a', 1.2, SEPIA) + circ(7.5, -1, 3, '#2e3a2a', 1, SEPIA) + ln(0, -5.4, 0, 5.4, '#6a8a6a', .8) + ell(-2, -2.6, 2.2, 1.2, 'rgba(255,255,255,.5)', 0, 'none');
}
// The gag: the littlest turkey chases the beetle under Boots's tail and
// pecks it (peck!); Boots shoots straight up, fur on end (MMMF!), and
// lands; the beetle trundles off. Each piece moves or is swapped in by
// the styles (style.css, page 20).
function gag613() {
  const L = LITTLE613, B = BEETLE613, C = BOOTS613, kl = ps613(L.gy) * .5, kb = ps613(C.gy) * 1.15;
  const tailX = C.x - 44 * kb, tx = tailX - 116 * kl - L.x;
  let s = `<g class="cat613">${g(`translate(${C.x},${C.gy}) scale(${f(-kb)},${f(kb)})`, bootsCat('sit', { boots: true, eyes: 'closed' }))}</g>`;
  s += `<g class="jump613">${g(`translate(${C.x + 6},${C.gy}) scale(${f(kb * 1.05)})`, bootsFurUp())}</g>`;
  s += `<g class="bug613" style="--bx:${f(tailX - 4 - B.x)}px">${g(`translate(${B.x},${B.gy - 5}) scale(${f(ps613(B.gy) * 1.3)})`, beetle613())}</g>`;
  const lt = head => g(`translate(${L.x},${L.gy}) scale(${f(kl)})`, littlestTurkey({ head }));
  s += `<g class="run613" style="--lx:${f(tx)}px"><g class="up613">${lt('up')}</g><g class="peck613">${lt('peck')}</g></g>`;
  const hit = rct(L.x - 80 * kl, L.gy - 210 * kl, 220 * kl, 220 * kl, 'transparent', 0, 'none');
  return `<g data-tap="little613" data-px="${f(tailX)}" data-py="${f(C.gy - 60 * kb)}" data-bx="${f(C.x)}" data-by="${f(C.gy - 150 * kb)}">${hit}${s}</g>`;
}
function p6Page13() {
  let s = `<linearGradient id="sky613" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cb4e4"/><stop offset=".7" stop-color="#cfe6f4"/><stop offset="1" stop-color="#eef6e6"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky613)', 0, 'none') + cloud(140, 90, 110) + cloud(1060, 120, 120);
  // the mountain behind, in spring: its firs knee-high, the young birches
  // and rowans by the old wood in new leaf
  s += mountain6('saplings', { season: 'spring', cx: 600, by: 486, w: 1120 });
  // the low slopes we stand on
  s += pth('M-10 486 Q300 470 600 482 Q900 494 1210 476 L1210 810 L-10 810Z', '#9cc868', 2, '#6e9a48');
  { const r = rng(6131); let d = '', d2 = '';
    for (let i = 0; i < 420; i++) { const x = r() * 1220 - 10, gy = 490 + r() * 320, h = 4 + ps613(gy) * 16; const t = `M${f(x - h * .3)} ${f(gy)} l${f(h * .1)} ${f(-h)} M${f(x)} ${f(gy)} l${f(h * .2)} ${f(-h * 1.1)} M${f(x + h * .3)} ${f(gy)} l${f(h * .3)} ${f(-h * .8)}`; if (i % 2) d += t; else d2 += t; }
    s += pth(d, 'none', 1.8, '#6ea844', { 'stroke-linecap': 'round' }) + pth(d2, 'none', 1.8, '#b2d878', { 'stroke-linecap': 'round' });
    for (let i = 0; i < 90; i++) { const x = r() * 1200, gy = 500 + r() * 300, k = .5 + ps613(gy); s += circ(x, gy - 3 * k, 2.6 * k, ['#fbf6ee', '#f6d84a', '#e8a0b8'][i % 3], .6, SEPIA); } }
  // the knee-high firs beside their stumps, and a young birch the birds
  // sowed: the far ones first, then the flock with the ones among them, in
  // order of depth, then the near ones
  const young = (x, gy, kind) => {
    const k = ps613(gy) * 158;
    return kind === 'fir' ? stump(x, gy, k * .26) + littleFir6(x + k * .5, gy + 1, k * .6) : sapling6(kind, x, gy, k * 1.1, 'summer');
  };
  const byDepth = (a, b) => a[1] - b[1];
  // (among the flock: those in its patch of the slope, in front of the
  // cart and behind the gag)
  const FAR = 590, NEAR = 730, amongFlock = t => t[1] >= FAR && t[1] <= NEAR && t[0] >= 500;
  for (const [x, gy, kind] of YOUNG613.filter(t => t[1] <= NEAR && !amongFlock(t)).sort(byDepth)) s += young(x, gy, kind);
  // the flock (tap it: gobble! goes round them)
  { let fl = '';
    const mid = YOUNG613.filter(amongFlock).map(t => ['tree', ...t]);
    const birds = FLOCK613.slice().sort(byDepth).map((b, i) => ['bird', ...b, i]);
    for (const it of [...mid, ...birds].sort((a, b) => a[2] - b[2])) {
      if (it[0] === 'tree') { fl += young(it[1], it[2], it[3]); continue; }
      const [, x, gy, hen, head, flip, i] = it;
      fl += `<g class="tk613" style="animation-delay:${i * 260}ms;transform-origin:${f(x)}px ${f(gy)}px">${turkey613(x, gy, hen, head, flip)}</g>`;
    }
    s += `<g data-tap="flock613" data-px="800" data-py="520">${rct(520, 500, 640, 230, 'transparent', 0, 'none')}${fl}</g>`; }
  for (const [x, gy, kind] of YOUNG613.filter(t => t[1] > NEAR).sort(byDepth)) s += young(x, gy, kind);
  // the cart, the crates and the brothers
  { const C = CART613, k = ps613(C.gy), cart = cart613();
    // the sawmill brother stands up on the cart bed, behind the crates
    s += g(`translate(${f(C.x + 40 * k)},${f(C.gy - 150 * k)}) scale(${f(k)})`, person(SAWYER, { arms: { L: 'hip', R: 'reach' }, face: { eyes: 'open', mouth: 'smile', look: 1 } }));
    s += ell(C.x + 40 * k, C.gy + 2, 280 * k, 14 * k, 'rgba(60,80,30,.25)', 0, 'none');
    s += g(`translate(${C.x},${C.gy}) scale(${f(k)})`, cart.art);
    const fx = C.x + 270 * k, fgy = C.gy + 30;
    s += g(`translate(${fx},${fgy}) scale(${f(ps613(fgy))})`, farmBrother613()); }
  s += gag613();
  return s;
}
// The robin stands on the top of the cart's wheel (5 lower than the sum
// gives, so that his feet are on the rim and not just above it).
const ROBIN613 = (() => { const C = CART613, k = ps613(C.gy), w = cart613().wheelTop; return [Math.round(C.x + w[0] * k), Math.round(C.gy + w[1] * k - 22 * .9 + 5), .9, false]; })();
function tapFlock613(c) {
  if (c.el.classList.contains('gobble613')) return;
  c.once(c.el, 'gobble613', 3000);
  FLOCK613.slice().sort((a, b) => a[1] - b[1]).forEach(([x, gy], i) => { if (i % 2 === 0 || i === FLOCK613.length - 1) c.pop(x, gy - 150 * ps613(gy), 'gobble!', 24, i * 260); });
}
function tapLittle613(c) {
  if (c.el.classList.contains('chase613')) return;
  c.once(c.el, 'chase613', 5000);
  const d = c.el.dataset;
  c.pop(+d.px, +d.py, 'peck!', 30, 1400);
  c.pop(+d.bx, +d.by - 80, 'MMMF!', 36, 1750);
}
