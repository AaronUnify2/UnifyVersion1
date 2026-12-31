/* =====================================================================
   PART SIX · PAGES 8 AND 9: THE BIRDS COME, AND THE MOUNTAIN FLOWERS
   Page 11 is page 2's view again (the same camera, the same stumps), now
   green, the track finished, and full of birds.
   ===================================================================== */

/* ---------- page 11: the birds come to feast on the grain ---------- */
const CAM68 = CAM62;
// The posts along the right-hand side of the track, marking it: [X, s].
const POSTS68 = [[3, 6], [3, 12], [3, 18], [3, 24]];
// A marker post, 1.1 m tall, at (X, s) on the slope; returns its drawing
// and the middle of its flat top (a model point).
function post68(P, X, s) {
  const c = slopePt6(X, s, .55);
  return { art: box6(P, c, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [.09, .55, .09], '#8a6038', { top: '#c89a5a', dark: '#6a4a2a' }), top: slopePt6(X, s, 1.1) };
}
// The old gullies, grown over first: soft stripes greener than the rest.
function greenRills68(P, L, n, seed, x0 = -40, x1 = 40) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    let X = x0 + r() * (x1 - x0);
    if (Math.abs(X) < 4) X += X < 0 ? -4 : 4;
    const ph = r() * 6, pts = [];
    for (let ss = L; ss >= -.5; ss -= 1) { const p = slopePt6(X + Math.sin(ss * .35 + ph) * .6, ss); if (P(p)[2] > .5) pts.push(P(p)); }
    if (pts.length > 1) d += 'M' + pts.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
  }
  return pth(d, 'none', 9, '#8cbf58', { opacity: .45, 'stroke-linecap': 'round' }) + pth(d, 'none', 3, '#78ae48', { opacity: .6 });
}
// The fuzz close up: little tufts of new grass and bits of hay all over
// the slope, bigger nearer us.
function fuzz68(P, L, seed) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < 1500; i++) {
    const X = -40 + r() * 70, s = r() * L;
    if (Math.abs(X) < 2.8) continue;
    pts.push([slopePt6(X, s), r(), r()]);
  }
  pts.sort((a, b) => P(b[0])[2] - P(a[0])[2]);
  let grass = '', grass2 = '', hay = '';
  for (const [p, q, q2] of pts) {
    const [x, y, z] = P(p), k = P.px(p);
    if (z < .5 || y > 820 || x < -20 || x > 1220) continue;
    const h = Math.max(2.5, k * .17), w = h * .5;
    const d = `M${f(x - w)} ${f(y)} q${f(w * .2)} ${f(-h * .7)} ${f(-w * .1)} ${f(-h)} M${f(x)} ${f(y)} q${f(w * .1)} ${f(-h * .8)} ${f(w * .3)} ${f(-h * 1.15)} M${f(x + w)} ${f(y)} q${f(w * .1)} ${f(-h * .6)} ${f(w * .6)} ${f(-h * .9)}`;
    if (q < .45) grass += d; else if (q < .8) grass2 += d;
    else hay += `M${f(x - h)} ${f(y)} l${f(h * 2)} ${f((q2 - .5) * h * .6)}`;
  }
  return pth(hay, 'none', 2, '#d6be72', { 'stroke-linecap': 'round' }) + pth(grass, 'none', 2, '#6ea844', { 'stroke-linecap': 'round' }) + pth(grass2, 'none', 2, '#a2d066', { 'stroke-linecap': 'round' });
}
// Seeds falling from a bird at (x, y): a few specks in a short trail below.
function seedDrop68(x, y, k) {
  let s = '';
  for (let i = 0; i < 4; i++) s += ell(x + Math.sin(i * 1.7) * 2 * k, y + 8 * k + i * 9 * k, 1.6 * k, 2.2 * k, '#6a4a2a', 0, 'none', { opacity: 1 - i * .18 });
  return s;
}
// The flock of finches and sparrows, swirling down out of the sky onto the
// grain: birds round a spiral, smaller where it is further off.
// It starts high and small at the left and winds down towards the slope.
const FLOCK68 = { cx: 250, cy: 270 };
function flock68() {
  const r = rng(681), n = 26;
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = t * Math.PI * 3.6 + 2.2, rad = 150 - t * 95;
    const x = 200 + t * 110 + Math.cos(a) * rad * 1.3 + (r() - .5) * 16, y = 130 + t * 300 + Math.sin(a) * rad * .45 + (r() - .5) * 14;
    const k = .34 + t * .3 + r() * .06, goingLeft = Math.sin(a) > 0;
    s += birdAt6(i % 3 ? 'sparrow' : 'chaffinch', x, y, k, goingLeft, 'fly');
  }
  return s;
}
// Woodpigeons, thrushes and blackbirds: [kind, x, y, size, facing left, pose, berry].
const FLYERS68 = [
  ['woodpigeon', 1010, 120, .34, true, 'fly'], ['woodpigeon', 1110, 170, .3, true, 'fly'], ['woodpigeon', 560, 150, .26, false, 'fly'],
  ['thrush', 740, 300, .4, true, 'fly', true], ['blackbird', 640, 330, .38, true, 'fly', true], ['thrush', 1060, 236, .36, false, 'fly', true], ['blackbird', 960, 250, .4, true, 'fly']
];
// A holly leaf, its middle at 0,0, pointing along x: L long, W wide, with
// three spikes along each side and one at the tip.
function hollyLeaf68(L, W) {
  const top = `M${f(-L / 2)} 0 Q${f(-L * .42)} ${f(-W * .2)} ${f(-L * .3)} ${f(-W * .5)} Q${f(-L * .2)} ${f(-W * .24)} 0 ${f(-W * .55)} Q${f(L * .1)} ${f(-W * .24)} ${f(L * .3)} ${f(-W * .48)} Q${f(L * .34)} ${f(-W * .18)} ${f(L * .5)} 0`;
  return top + ` Q${f(L * .34)} ${f(W * .18)} ${f(L * .3)} ${f(W * .48)} Q${f(L * .1)} ${f(W * .24)} 0 ${f(W * .55)} Q${f(-L * .2)} ${f(W * .24)} ${f(-L * .3)} ${f(W * .5)} Q${f(-L * .42)} ${f(W * .2)} ${f(-L / 2)} 0Z`;
}
// A holly bush, its foot at 0,0, about 100 tall and 110 across: dark,
// glossy, spiky leaves, and, in spring, only a few red berries left on it
// (the birds have had the rest over the winter).
function holly68(seed) {
  const r = rng(seed), blobs = [[-30, -30, 24], [30, -30, 24], [-18, -58, 24], [18, -58, 24], [0, -36, 28], [0, -84, 18]];
  let s = limb('M0 2 L0 -20', 7, '#6a4a2e');
  for (const [x, y, q] of blobs) s += circ(x, y, q + 2.6, INK, 0, 'none');
  for (const [x, y, q] of blobs) s += circ(x, y, q, '#2a4f2e', 0, 'none');
  // the leaves, darker at the back, glossy in front
  const cols = ['#2f5a34', '#3a6c3e', '#467e48'];
  for (let layer = 0; layer < 3; layer++) {
    let d = '', shine = '';
    for (let i = 0; i < 16; i++) {
      const [bx, by, q] = blobs[Math.floor(r() * blobs.length)], a = r() * 6.28, dd = Math.sqrt(r()) * q * .9;
      const x = bx + Math.cos(a) * dd, y = by + Math.sin(a) * dd - layer * 3, rot = r() * 360, L = 15 + r() * 5;
      d += hollyLeaf68(L, L * .55).replace(/([\d.-]+) ([\d.-]+)/g, (m, px, py) => {
        const c = Math.cos(rot * Math.PI / 180), sn = Math.sin(rot * Math.PI / 180);
        return `${f(x + px * c - py * sn)} ${f(y + px * sn + py * c)}`;
      });
      if (layer === 2) shine += `M${f(x - Math.cos(rot * Math.PI / 180) * L * .25)} ${f(y - Math.sin(rot * Math.PI / 180) * L * .25 - 1.5)} l${f(Math.cos(rot * Math.PI / 180) * L * .3)} ${f(Math.sin(rot * Math.PI / 180) * L * .3)}`;
    }
    s += pth(d, cols[layer], 1, '#1e3a22');
    if (shine) s += pth(shine, 'none', 1.6, '#a8d0a0', { 'stroke-linecap': 'round', opacity: .8 });
  }
  // a few berries left
  for (let i = 0; i < 4; i++) {
    const a = r() * 6.28, d = 10 + r() * 26, x = Math.cos(a) * d, y = -50 + Math.sin(a) * d * .9;
    s += circ(x, y, 3.8, '#c8302a', 1.2) + (i % 2 ? circ(x + 5, y + 2, 3.6, '#c8302a', 1.2) : '');
  }
  return s;
}
// Where the holly bushes stand along the top of the cut, by the old wood.
const BUSHES68 = [[-26, 29.2], [-18, 29.4], [-12.5, 29], [-7.5, 29.3], [-4, 29.6], [6.5, 29.2], [9.5, 29.5], [12.5, 29.2]];
// Birds sitting about, dropping seed: on stumps [X, s, kind] and on the posts.
const SITTERS68 = [[-9.6, 11.2, 'sparrow'], [-18, 16.4, 'chaffinch'], [9.2, 14.6, 'thrush'], [-4.6, 6.2, 'blackbird']];
// The thrush near us, on a stump with a berry in its beak (tap it).
const THRUSH68 = [11.6, 6.6];

function p6Page8(P = CAM68()) {
  const L = L6, top = slopePt6(0, L);
  let s = `<linearGradient id="sky68" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86b2dc"/><stop offset=".7" stop-color="#cfe2ee"/><stop offset="1" stop-color="#eef2e2"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky68)', 0, 'none') + cloud(250, 100, 130) + cloud(620, 60, 96) + cloud(60, 250, 80);
  // the peak, far behind, keeping its snow (as on page 2)
  s += pth('M520 330 L760 70 L830 128 L900 60 L1210 300 L1210 360 L520 360Z', '#9a9ab8', 2.4, '#6e6a8a') + pth('M760 70 L700 136 L736 128 L760 150 L792 120 L830 128Z M900 60 L860 104 L896 98 L918 118 L948 96Z', '#f6f8fb', 1.6, '#8a8aa8');
  s += oldFirs6(P, L, 621, 6, 40);
  // the slope, gone green, its old gullies greenest
  s += inclineHill6(P, L, { slope: '#b6d47c', meadow: '#a6c86e', valley: '#9cc070' });
  s += greenRills68(P, L, 30, 623, -30, 16);
  // holly bushes along the top of the cut, by the old wood, a few berries
  // still on them
  for (const [X, ss] of BUSHES68) s += at3d6(P, slopePt6(X, ss), holly68(Math.round(X * 7 + 100)), 2.6 / 100);
  s += fuzz68(P, L, 684);
  s += slopeStumps6(P, L + 1, 90, 622);
  // the track, finished, its carts parked at the top and the foot, and the
  // posts that mark it
  s += inclineModel6(P, L, { carts: [2.8, L - 1.6] });
  for (const [X, ss] of POSTS68.slice().reverse()) s += post68(P, X, ss).art;
  // the axes, still stuck in their stump
  const ax = slopePt6(10.2, 6.6), axq = P(ax);
  s += axeStump6(axq[0], axq[1], P.px(ax) * .38);
  // finches and sparrows down on the slope, pecking up the grain
  { const r = rng(685);
    for (let i = 0; i < 22; i++) {
      const p = slopePt6(-15 + r() * 11, 4 + r() * 10), q = P(p), k = P.px(p) * .015;
      s += birdAt6(i % 3 ? 'sparrow' : 'chaffinch', q[0], q[1] - 22 * k * 1.05, k, r() < .5, r() < .6 ? 'peck' : 'perch');
    } }
  // birds on stumps and posts, dropping seeds
  for (const [X, ss, kind] of SITTERS68) {
    const p = slopePt6(X, ss), q = P(p), w = P.px(p) * .3, k = P.px(p) * .011, sy = q[1] - w * .9;
    s += stump(q[0], q[1], w) + birdAt6(kind, q[0], sy - 22 * k * BIRDS6[kind].sz, k, X > 0, 'perch') + seedDrop68(q[0] + 6 * k, sy + 4, k * 1.4);
  }
  { const pp = post68(P, ...POSTS68[2]).top, q = P(pp), k = P.px(pp) * .011;
    s += birdAt6('chaffinch', q[0], q[1] - 22 * k * BIRDS6.chaffinch.sz, k, true, 'perch') + seedDrop68(q[0] - 4 * k, q[1] + 10 * k, k * 1.4); }
  // woodpigeons over, and thrushes and blackbirds flying out of the bushes
  for (const [kind, x, y, k, left, pose, berry] of FLYERS68) s += birdAt6(kind, x, y, k, left, pose, { berry });
  // the flock, swirling down (tap it)
  s += `<g data-tap="flock68" data-px="${FLOCK68.cx}" data-py="${FLOCK68.cy - 40}">${ell(FLOCK68.cx, FLOCK68.cy + 40, 290, 160, 'transparent', 0, 'none')}<g class="flock68">${flock68()}</g></g>`;
  // the thrush near us, on a stump, a red berry in its beak (tap it)
  { const p = slopePt6(...THRUSH68), q = P(p), w = P.px(p) * .5, k = P.px(p) * .012, K = k * BIRDS6.thrush.sz, by = q[1] - w * .9 - 22 * K;
    const bird = birdAt6('thrush', q[0], by, k, true, 'perch');
    // the berry, where bird6 puts one in its beak (it faces left here)
    const berry = circ(q[0] - 24 * K, by - 13 * K, 3.4 * K, '#c8302a', 1, SEPIA) + circ(q[0] - 23 * K, by - 14 * K, K, 'rgba(255,255,255,.7)', 0, 'none');
    s += stump(q[0], q[1], w);
    s += `<g data-tap="thrush68" data-px="${f(q[0])}" data-py="${f(by - 40 * K)}">${rct(q[0] - 50 * K, by - 40 * K, 90 * K, 75 * K, 'transparent', 0, 'none')}<g class="thrush68">${bird}<g class="berry68">${berry}</g></g></g>`;
  }
  return s;
}
// The robin on the first post.
const ROBIN68 = (() => { const P = CAM68(), pp = post68(P, ...POSTS68[0]).top, q = P(pp); return [Math.round(q[0]), Math.round(q[1] - 22 * .9), .9, true]; })();
function tapFlock68(c) {
  if (c.el.classList.contains('swirl68')) return;
  c.once(c.el, 'swirl68', 2600);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 60, 'flutter!', 32, 200);
}
function tapThrush68(c) {
  if (c.el.classList.contains('gulp68')) return;
  c.once(c.el, 'gulp68', 2400);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 20, 'gulp!', 32, 500);
}

/* ---------- page 12: the mountain in flower ---------- */
const MTN69 = { cx: 520, by: 492, w: 940 };
// The farmer's wife, come to her hives in a straw hat with a bee veil: a
// fine net hanging from the brim over her face and down to her shoulders.
function veil69(cx, cy, r) {
  const at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
  let s = pth(`M${at(-1.6, -.5)} L${at(-1.9, 1.7)} Q${at(0, 1.95)} ${at(1.9, 1.7)} L${at(1.6, -.5)}Z`, 'rgba(250,248,240,.5)', 1.6, '#8a8478');
  let d = '';
  for (let i = -6; i <= 6; i++) d += `M${at(i * .25, -.48)} L${at(i * .3, 1.8)}`;
  for (const y of [.2, .9, 1.5]) d += `M${at(-1.7, y)} Q${at(0, y + .14)} ${at(1.7, y)}`;
  return s + pth(d, 'none', .8, 'rgba(110,104,92,.45)');
}
const WIFE69 = Object.assign({}, FIELD_WIFE, { hat: 'straw', more: veil69 });
// A plain bench of one plank on two pairs of legs, len long, its top at
// height ht above the ground under its middle (0,0).
function bench69(len, ht) {
  let s = '';
  for (const x of [-len * .4, len * .4]) s += pth(`M${f(x - 7)} 0 L${f(x - 4)} ${f(-ht)} L${f(x + 4)} ${f(-ht)} L${f(x + 7)} 0Z`, '#6a4a2a', 1.6, SEPIA);
  s += rct(-len / 2, -ht - 9, len, 11, '#9a7046', 1.8, SEPIA) + ln(-len / 2 + 6, -ht - 4, len / 2 - 8, -ht - 4, '#7a5432', 1);
  return s;
}
// A flower whose head can close up into a bud and open again (the tap on
// page 12): the plant as flowerPlant6 draws it, with a green bud behind the
// head, and the head in its own group.
function bloom69(kind, x, gy, h, delay) {
  const s = flowerPlant6(kind, x, gy, h), at = s.lastIndexOf('<g transform="translate(');
  const r = h * .16;
  return s.slice(0, at) + ell(x, gy - h + r * .1, r * .34, r * .5, '#7a9a48', 1.2, SEPIA) + `<g class="head69" style="animation-delay:${delay}s">${s.slice(at)}</g>`;
}
// Bees at work: little bees here and there, smaller further off, a few with
// the dotted line of their flight behind them.
function bees69(list) {
  let s = '';
  for (const [x, y, sz, trail] of list) {
    if (trail) s += pth(`M${f(x - sz * 2)} ${f(y)} q${f(-sz * 3)} ${f(-sz * 4)} ${f(-sz * 6)} ${f(-sz * 1)} t${f(-sz * 6)} ${f(sz * 1)}`, 'none', Math.max(1, sz * .18), SEPIA, { 'stroke-dasharray': `${f(sz * .3)} ${f(sz * .8)}`, 'stroke-linecap': 'round', opacity: .7 });
    s += g(`translate(${f(x)},${f(y)})${trail === 'L' ? ' scale(-1,1)' : ''}`, beeStill(sz));
  }
  return s;
}
// The near meadow, from the bottom of the page back to the valley: drifts
// of each kind of flower together, bigger nearer us. [kind, x, ground y,
// across]; a ground y past the bottom of the page is a plant so near that
// only its flower shows.
const DRIFTS69 = [
  ['poppy', 560, 600, 150], ['clover', 250, 596, 110], ['buttercup', 860, 606, 90], ['daisy', 110, 620, 130], ['cornflower', 380, 640, 120],
  ['clover', 760, 650, 110], ['buttercup', 480, 680, 160], ['daisy', 650, 690, 150], ['daisy', 1010, 700, 120], ['cornflower', 1160, 690, 80],
  ['buttercup', 30, 730, 90], ['clover', 420, 760, 130], ['cornflower', 690, 770, 170], ['poppy', 910, 770, 140], ['buttercup', 1120, 780, 130],
  ['daisy', 300, 850, 150], ['buttercup', 560, 860, 140], ['clover', 820, 860, 150], ['cornflower', 1040, 860, 140], ['daisy', 40, 860, 90]
];
const BLOOMS69 = { x: 190, y: 790 };
// Where the hives and the farmer's wife stand, kept clear of tall flowers.
const HIVES69 = { x: 985, gy: 662 }, WIFEAT69 = { x: 828, gy: 678 };
const h69 = gy => 30 + (gy - 580) * .26;
function nearMeadow69() {
  const r = rng(6901), plants = [];
  for (const [kind, cx, cy, w] of DRIFTS69) {
    const n = Math.round(w / 7);
    for (let i = 0; i < n; i++) {
      const gy = cy + (r() - .5) * 50, x = cx + (r() - .5) * w;
      // leave room for the closing patch, the hives and the farmer's wife
      if (Math.abs(x - BLOOMS69.x) < 125 && gy > 740) continue;
      if (x > 760 && x < 1120 && gy < 700) continue;
      plants.push([kind, x, gy, r()]);
    }
  }
  for (let i = 0; i < 120; i++) plants.push(['grass', -20 + r() * 1240, 560 + r() * 300, r()]);
  plants.sort((a, b) => a[2] - b[2]);
  let s = '';
  for (const [kind, x, gy, q] of plants) {
    const h = h69(gy);
    s += kind === 'grass' ? grassTuft6(x, gy, h * .55, q < .5 ? '#6f9e46' : '#86b452', Math.round(x + gy)) : flowerPlant6(kind, x, gy, h * (.85 + q * .3), { lean: (q - .5) * .24 });
  }
  return s;
}
function p6Page9() {
  const M = MTN69;
  let s = `<linearGradient id="sky69" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa4de"/><stop offset=".6" stop-color="#b8d8f0"/><stop offset="1" stop-color="#e6f0ea"/></linearGradient>`;
  s += `<linearGradient id="vale69" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6c870"/><stop offset=".4" stop-color="#8cbc58"/><stop offset="1" stop-color="#6ea444"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky69)', 0, 'none') + cloud(980, 110, 150) + cloud(170, 150, 110) + cloud(1120, 260, 80);
  // far hills either side of the mountain
  s += pth('M-10 420 Q120 360 260 400 Q330 420 360 492 L-10 492Z', '#9cb2a8', 2, '#7a9088') + pth('M800 492 Q900 380 1030 372 Q1130 366 1210 410 L1210 492Z', '#9cb2a8', 2, '#7a9088');
  s += farTree(1080, 410, 40, '#6a8a6e') + farTree(1110, 404, 34, '#6a8a6e') + farTree(60, 404, 36, '#6a8a6e');
  // the mountain, in flower from its foot to the top meadow
  s += mountain6('flowers', { cx: M.cx, by: M.by, w: M.w });
  // the valley floor: hedges and trees, the farm's fields, then our meadow
  s += pth('M-10 486 Q300 472 600 484 Q900 494 1210 478 L1210 810 L-10 810Z', 'url(#vale69)', 2, '#5f8a3e');
  { let hedge = '';
    for (let x = -10; x < 1220; x += 18) hedge += ell(x, 500 + Math.sin(x * .02) * 4, 14, 9, x % 36 ? '#4f7a36' : '#5a8a3e', 0, 'none');
    s += hedge + pth('M-10 506 Q600 498 1210 506', 'none', 1.4, '#3e6a2c', { opacity: .6 }); }
  s += leafyTree(230, 512, 120, 6911, 'summer') + leafyTree(990, 516, 104, 6912, 'summer') + leafyTree(1140, 514, 130, 6913, 'summer');
  s += pth('M-10 548 Q400 532 820 548 Q1000 556 1210 540', 'none', 3, '#7aa64a', { opacity: .7 });
  // the hives on their bench, and the farmer's wife come to see them
  s += g(`translate(${HIVES69.x},${HIVES69.gy})`, bench69(230, 44));
  for (const x of [-72, 0, 72]) s += g(`translate(${HIVES69.x + x},${HIVES69.gy - 53}) scale(.86)`, skep());
  s += g(`translate(${WIFEAT69.x},${WIFEAT69.gy}) scale(.62)`, person(WIFE69, { arms: { L: 'down', R: 'reach' }, face: { eyes: 'open', look: 1, mouth: 'smile' } }));
  // bees from the hives, off up to the mountain's flowers and back
  s += pth('M960 580 Q860 470 700 430 Q600 410 520 360', 'none', 1.6, SEPIA, { 'stroke-dasharray': '2 7', 'stroke-linecap': 'round', opacity: .6 });
  s += bees69([[930, 552, 4], [880, 510, 3.4], [820, 482, 3], [760, 452, 2.6], [690, 428, 2.3], [620, 410, 2], [1040, 560, 4, 'L'], [1010, 590, 3.6], [960, 530, 3.4, 1]]);
  // our meadow
  s += nearMeadow69();
  // the patch of poppies that close up and open again (tap them)
  { const r = rng(6902);
    let patch = '';
    const pts = [[-84, 18], [-40, -6], [0, 26], [40, -4], [84, 20], [-62, 42], [62, 44]];
    pts.sort((a, b) => a[1] - b[1]);
    pts.forEach(([dx, dy]) => { patch += bloom69('poppy', BLOOMS69.x + dx, BLOOMS69.y + dy, h69(BLOOMS69.y + dy) * (1.1 + r() * .15), ((dx + 84) / 168 * .6).toFixed(2)); });
    s += `<g data-tap="blooms69" data-px="${BLOOMS69.x}" data-py="${BLOOMS69.y - 110}">${rct(BLOOMS69.x - 120, BLOOMS69.y - 150, 240, 170, 'transparent', 0, 'none')}${patch}</g>`; }
  // bees everywhere in the meadow
  s += bees69([[330, 600, 6, 1], [520, 650, 7], [610, 586, 5.4, 'L'], [720, 640, 7.4, 1], [420, 560, 4.6], [150, 560, 5, 'L'], [880, 700, 8], [1100, 640, 6.4, 1], [60, 690, 7.4], [330, 720, 8.6, 'L'], [760, 560, 4.6], [1170, 560, 5]]);
  // the bee that zigzags from flower to flower (tap it)
  s += `<g data-tap="bee69" data-px="560" data-py="690">${rct(480, 630, 170, 120, 'transparent', 0, 'none')}<g class="bee69">${g('translate(560,690)', beeStill(14))}</g></g>`;
  return s;
}
// The robin on the end of the bench by the hives.
const ROBIN69 = [HIVES69.x + 100, HIVES69.gy - 44 - 9 - Math.round(22 * .85), .85, true];
function tapBlooms69(c) {
  if (c.el.classList.contains('wave69')) return;
  c.once(c.el, 'wave69', 3000);
  for (let i = 0; i < 3; i++) c.pop(+c.el.dataset.px - 80 + i * 80, +c.el.dataset.py - 10 - i * 8, 'pop!', 28, 1500 + i * 220);
}
function tapBee69(c) {
  if (c.el.classList.contains('zig69')) return;
  c.once(c.el, 'zig69', 2800);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 50, 'bzz', 30, 100);
}
