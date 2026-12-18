/* =====================================================================
   PART SIX · PAGES 2 AND 3: BUILDING THE TRACK, AND THE CARTS BALANCE
   Both are drawn through the incline's camera (11-incline.js), so the
   track, the people and the stumps all stand on one slope. The track is
   30 m long on these two pages (see the plan: a long track looking down
   is squashed flat).
   ===================================================================== */

const L6 = 30;                 // the track's length on pages 2 and 3
const M6 = 1.7 / 236;          // metres in one unit of a person (the prince is 236)

// Something drawn with its feet at (0, 0), stood at the point p of the
// model, seen through camera P: m metres to one of its units.
function at3d6(P, p, art, m = M6, flip) {
  const q = P(p), k = P.px(p) * m;
  return g(`translate(${f(q[0])},${f(q[1])}) scale(${f(flip ? -k : k)},${f(k)})`, art);
}
// A colour part way to another: t = 0 is a, t = 1 is b (both '#rrggbb').
function mix6(a, b, t) {
  const c = i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0');
  return '#' + c(1) + c(3) + c(5);
}
// Stumps of the felled firs scattered on the slope, clear of the track's
// bed, far ones first. n of them, seeded. None is drawn where the picture's
// bottom edge would cut it.
function slopeStumps6(P, L, n, seed, x0 = -40, x1 = 40) {
  const r = rng(seed), pts = [];
  while (pts.length < n) {
    const X = x0 + r() * (x1 - x0), s = r() * L * .98;
    if (Math.abs(X) < 3.4) continue;
    pts.push([X, s, .22 + r() * .14]);
  }
  pts.sort((a, b) => P(slopePt6(b[0], b[1]))[2] - P(slopePt6(a[0], a[1]))[2]);
  return pts.map(([X, s, w]) => { const p = slopePt6(X, s), q = P(p); return P.px(p) > 2 && q[2] > .5 && q[1] < 770 ? stump(q[0], q[1], P.px(p) * w) : ''; }).join('');
}
// Rills worn down the bare slope by the rain: n wavering lines from the
// top to the foot, clear of the track.
function slopeRills6(P, L, n, seed, x0 = -40, x1 = 40) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    let X = x0 + r() * (x1 - x0);
    if (Math.abs(X) < 4) X += X < 0 ? -4 : 4;
    const ph = r() * 6, pts = [];
    for (let ss = L; ss >= -.5; ss -= 1) { const p = slopePt6(X + Math.sin(ss * .35 + ph) * .6, ss); if (P(p)[2] > .5) pts.push(P(p)); }
    if (pts.length > 1) d += 'M' + pts.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
  }
  return pth(d, 'none', 3, '#b0905e', { opacity: .75 });
}
// The axes, stuck in a stump at the foot of the track: the woodcutters
// don't need them now. (x, y) the stump's foot, w its half-width.
function axeStump6(x, y, w) {
  const k = w / 40;
  return stump(x, y, w) + g(`translate(${f(x - w * .3)},${f(y - w * .9)}) scale(${f(k)})`, axe(-28)) + g(`translate(${f(x + w * .35)},${f(y - w * .92)}) scale(${f(-k)},${f(k)})`, axe(-22));
}
// The old firs that were never cut, standing in a band behind the top
// meadow, far ones first.
function oldFirs6(P, L, seed, z0 = 10, z1 = 40, x0 = -60, x1 = 60) {
  const r = rng(seed), top = slopePt6(0, L), list = [];
  for (let i = 0; i < 140; i++) list.push([x0 + r() * (x1 - x0), top[2] + z0 + r() * (z1 - z0), 9 + r() * 7]);
  list.sort((a, b) => P([b[0], top[1], b[1]])[2] - P([a[0], top[1], a[1]])[2]);
  return list.map(([X, Z, h]) => { const p = [X, top[1], Z], q = P(p); return q[2] > 1 ? fir(q[0], q[1], P.px(p) * h) : ''; }).join('');
}
// A stack of cross-pieces waiting to be laid, at (X, s): n layers. Returns
// the drawing, and the top of the stack (a model point) for the robin.
function sleeperStack6(P, X, s, n = 3) {
  const A = SLOPE6.along, O = SLOPE6.out, C = [1, 0, 0];
  let d = '';
  for (let k = 0; k < n; k++) for (const ds of (k % 2 ? [-.3, .3] : [-.45, 0, .45])) {
    d += box6(P, slopePt6(X, s + ds, .07 + k * .14), [A, C, O], [.13, 1.1, .07], '#9a7446', { top: '#b8925a', dark: '#7a5a34' });
  }
  return d;
}
// A wooden mallet held in a hand at (0, 0): the handle up and forward, the
// head across its end.
function mallet6() {
  return ln(0, 8, 26, -34, INK, 8) + ln(0, 8, 26, -34, '#b0844f', 4.4) +
    g('translate(28,-38) rotate(-58)', rct(-22, -11, 44, 22, '#9a6c3e', 2.4, INK, { rx: 5 }) + ell(-20, 0, 3.5, 10, '#d9b47c', 1.4, INK));
}

/* ---------- page 2: building the track ---------- */
const CAM62 = () => cam6(slopePt6(14, -3, 5), slopePt6(-1, 15, 0), 820, 600, 450);

// The sheer legs at the top: two tall poles leaning together over the
// trestles, a pulley block at their top, and the drum hanging from it on a
// sling. Returns the poles (behind), the block's point, and the drum.
function sheerLegs6(P, L) {
  const D = drumAt6(L), top = slopePt6(0, L), apex = [0, D[1] + 3.4, D[2]];
  let poles = '';
  for (const X of [-3.1, 3.1]) poles += cyl6(P, [X, top[1] - .1, D[2] + (X < 0 ? .6 : -.4)], apex, .12, '#a8783e', { rings: false, noShine: true });
  const q = P(apex), k = P.px(apex) * .006;
  const block = g(`translate(${f(q[0])},${f(q[1] + 14 * k)}) scale(${f(k)})`, pulleyBlock(0, 0));
  return { poles, block, apex: q, D };
}
function p6Page2() {
  const P = CAM62(), L = L6, top = slopePt6(0, L);
  let s = `<linearGradient id="sky62" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9fc4"/><stop offset=".75" stop-color="#c9d6e2"/><stop offset="1" stop-color="#e9e6d6"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky62)', 0, 'none') + cloud(260, 110, 110) + cloud(640, 70, 80);
  // the peak, far behind, keeping its snow
  s += pth('M520 330 L760 70 L830 128 L900 60 L1210 300 L1210 360 L520 360Z', '#9a9ab8', 2.4, '#6e6a8a') + pth('M760 70 L700 136 L736 128 L760 150 L792 120 L830 128Z M900 60 L860 104 L896 98 L918 118 L948 96Z', '#f6f8fb', 1.6, '#8a8aa8');
  // the old firs behind the top meadow, and the ground
  s += oldFirs6(P, L, 621, 6, 40);
  s += inclineHill6(P, L, { meadow: '#a7a46a', valley: '#8f9a6a' });
  s += slopeRills6(P, L, 30, 623, -30, 16);
  s += slopeStumps6(P, L + 1, 90, 622);
  // the squared logs for the rails, still to be laid, in a tidy pile
  // beside the track: three below, two on top
  for (const [dx, h] of [[0, .11], [.24, .11], [.48, .11], [.12, .33], [.36, .33]]) s += box6(P, slopePt6(5.4 + dx, 12.6, h), [SLOPE6.along, SLOPE6.across, SLOPE6.out], [1.7, .11, .11], '#a8783e', { top: '#c89a5a', dark: '#7a5230' });
  // the track, half built: rails laid to 17 m, cross-pieces to 22 m, the
  // trestles up at the top and the two carts waiting at the foot
  s += inclineModel6(P, L, { railsTo: 17, sleepersTo: 22, head: 'trestles', carts: [2.8, 2.8] });
  // the sheer legs, and the drum being hauled up onto the trestles
  const sh = sheerLegs6(P, L), D = sh.D, hang = [0, D[1] + 1.15, D[2]];
  s += sh.poles;
  const drum = cyl6(P, [-INC6.drumHalf, hang[1], hang[2]], [INC6.drumHalf, hang[1], hang[2]], INC6.drumR, '#a8783e', { end: '#d9b47c' }) +
    cyl6(P, [-INC6.drumHalf - .5, hang[1], hang[2]], [-INC6.drumHalf, hang[1], hang[2]], .1, '#5a3a1e', { rings: false, noShine: true }) +
    cyl6(P, [INC6.drumHalf, hang[1], hang[2]], [INC6.drumHalf + .5, hang[1], hang[2]], .1, '#5a3a1e', { rings: false, noShine: true });
  const slingA = P([-1, hang[1] + INC6.drumR, hang[2]]), slingB = P([1, hang[1] + INC6.drumR, hang[2]]), bq = [sh.apex[0], sh.apex[1] + P.px(hang) * .25];
  const sling = pth(`M${f(slingA[0])} ${f(slingA[1])} L${f(bq[0])} ${f(bq[1])} L${f(slingB[0])} ${f(slingB[1])}`, 'none', 4, SEPIA) + pth(`M${f(slingA[0])} ${f(slingA[1])} L${f(bq[0])} ${f(bq[1])} L${f(slingB[0])} ${f(slingB[1])}`, 'none', 2.2, '#c9a46a');
  s += `<g data-tap="drum62" data-px="${f(bq[0])}" data-py="${f(bq[1] - 30)}"><g class="drum62" style="transform-origin:${f(bq[0])}px ${f(bq[1])}px">${rct(slingA[0] - 70, bq[1], slingB[0] - slingA[0] + 140, 110, 'transparent', 0, 'none')}${sling}${drum}</g></g>`;
  s += sh.block;
  // the haulers on the meadow, on the near side, pulling the rope down
  // from the block
  const haulers = [[5.2, L - 1.6, CUTTER_BIG], [6.4, L - 2.6, WOODCUTTER2], [7.6, L - 3.6, CUTTER_YOUNG]];
  const hp = haulers.map(([X, ss]) => P(slopePt6(X, ss)));
  const hand = haulers.map(([X, ss, sp]) => { const p = slopePt6(X, ss), q = P(p), k = P.px(p) * M6, [, h] = armAt6(sp, 'gripHigh6', 1); return [q[0] - h[0] * k, q[1] + h[1] * k]; });
  const rope = `M${f(sh.apex[0])} ${f(sh.apex[1] + 8)} L${f(hand[0][0])} ${f(hand[0][1])} L${f(hand[1][0])} ${f(hand[1][1])} L${f(hand[2][0])} ${f(hand[2][1])} l40 50`;
  const hauls = pth(rope, 'none', 4, SEPIA) + pth(rope, 'none', 2.2, '#c9a46a');
  let men = '';
  haulers.forEach(([X, ss, sp]) => { men += at3d6(P, slopePt6(X, ss), person(sp, { arms: { L: 'gripAcross6', R: 'gripHigh6' }, face: { eyes: 'closed', mouth: 'grin' } }), M6, true); });
  const h0 = hp[1];
  s += `<g data-tap="heave62" data-px="${f(h0[0])}" data-py="${f(h0[1] - 90)}"><g class="heave62">${rct(hp[0][0] - 40, hp[0][1] - 110, hp[2][0] - hp[0][0] + 80, 120, 'transparent', 0, 'none')}${men}</g>${hauls}</g>`;
  // the foreman by the trestles, pointing where the drum goes
  s += at3d6(P, [3.6, top[1], top[2] - .2], person(FOREMAN, { arms: { L: 'point', R: 'hip' }, face: { eyes: 'open', mouth: 'smile' } }));
  // two woodcutters laying a cross-piece, near the end of the rails
  const lay = [[2.7, 19.6], [4.6, 19.6]];
  const layP = lay.map(([X, ss]) => slopePt6(X, ss));
  s += at3d6(P, layP[1], person(CUTTER_THIN, { arms: { L: 'carry', R: 'carry' }, face: { eyes: 'open', mouth: 'smile' } }));
  s += box6(P, slopePt6(3.6, 19.4, .95), [SLOPE6.across, SLOPE6.along, SLOPE6.out], [1.4, .13, .07], '#9a7446', { top: '#b8925a', dark: '#7a5a34' });
  s += at3d6(P, layP[0], person(WOODCUTTER, { arms: { L: 'carry', R: 'carry' }, face: { eyes: 'open', mouth: 'smile' } }));
  // a woodcutter pegging a rail down with a mallet
  const pegP = slopePt6(2.3, 14.2), pk = P.px(pegP) * M6, pq = P(pegP);
  const [, mh] = armAt6(CUTTER_BIG, 'hammer', 1);
  const mx = pq[0] + mh[0] * pk, my = pq[1] + mh[1] * pk;
  // tap him or his mallet: the whole man is the target, only the mallet moves
  const hit = rct(pq[0] - 70, pq[1] - 250 * pk - 20, 150, 250 * pk + 30, 'transparent', 0, 'none');
  s += `<g data-tap="mallet62" data-px="${f(mx)}" data-py="${f(my - 50 * pk)}">${hit}${at3d6(P, pegP, person(CUTTER_BIG, { arms: { L: 'hip', R: 'hammer' }, face: { eyes: 'open', mouth: 'smile' } }))}<g class="mallet62" style="transform-origin:${f(mx)}px ${f(my)}px">${g(`translate(${f(mx)},${f(my)}) scale(${f(pk)})`, mallet6())}</g></g>`;
  // the stack of cross-pieces still to lay, with the robin on it
  s += sleeperStack6(P, 4.1, 9.6);
  // the axes, stuck in a stump near the foot: not needed now
  const ax = slopePt6(10.2, 6.6), axq = P(ax);
  s += axeStump6(axq[0], axq[1], P.px(ax) * .38);
  // the prince, near us, his drawing on its board, pointing up the track
  s += at3d6(P, slopePt6(7.6, 4.4), princeAtWork6('point', { face: { eyes: 'up', mouth: 'smile' } }));
  return s;
}
// The robin stands on the stack of cross-pieces.
const ROBIN62 = (() => { const P = CAM62(), q = P(slopePt6(4.1, 9.4, .48)); return [Math.round(q[0]), Math.round(q[1] - 22 * .9), .9, false]; })();
function tapDrum62(c) {
  c.once(c.el.querySelector('.drum62'), 'swing62', 2400);
  c.pop(+c.el.dataset.px + 60, +c.el.dataset.py, 'creak…', 32);
}
function tapHeave62(c) {
  c.once(c.el.querySelector('.heave62'), 'heaving62', 1800);
  const d = c.pg.querySelector('.drum62');
  if (d) c.once(d, 'lift62', 1800);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'heave!', 34);
  c.pop(+c.el.dataset.px + 80, +c.el.dataset.py - 48, 'heave!', 30, 800);
}
function tapMallet62(c) {
  c.once(c.el.querySelector('.mallet62'), 'tock62', 1300);
  c.pop(+c.el.dataset.px - 20, +c.el.dataset.py, 'tock,', 30, 250);
  c.pop(+c.el.dataset.px + 56, +c.el.dataset.py - 30, 'tock', 30, 850);
}

/* ---------- page 3: the carts balance ---------- */
// From the top meadow, standing beside the head and looking across the
// track: the wheel close on the right with its two men turning it, the track
// tipping over the brow and falling away steeply to the left, the full cart
// (Boots on the sacks) coming up over the edge, and the valley far below in
// the haze.
const CAM63 = () => { const D = drumAt6(L6), top = slopePt6(0, L6); return cam6([9, top[1] + 2.4, D[2] + 2], [-5, top[1] - 3, 20.5], 680, 600, 460); };

// The valley far below: the plain out to the far hills, fields in a
// patchwork that fades into the haze, hedgerow trees in their autumn
// colours, the road from the
// mountain's foot to the old lord's house, and the woodcutters' tents.
function valley63(P) {
  const r = rng(631), haze = '#bcc2a4';
  const flat = (pts, col, w, ink) => { const c = clipNear6(P, pts); return c.length > 2 ? poly6(P, c, col, w, ink) : ''; };
  let s = flat([[-3000, 0, -2], [3000, 0, -2], [3000, 0, -3000], [-3000, 0, -3000]], haze, 0, 'none');
  const cols = ['#b59a62', '#9aa86a', '#c4ae76', '#8f9a5e', '#a88a58', '#b8b07a'];
  const trees = [];
  for (let j = 11; j >= 0; j--) for (let i = 0; i < 13; i++) {
    const x0 = -230 + i * 36 + (r() - .5) * 8, z0 = -24 - j * 44, w = 31 + r() * 6, d = 39 + r() * 6;
    const fade = Math.min(.8, j / 14), col = mix6(cols[(i * 3 + j * 2) % cols.length], haze, fade);
    s += flat([[x0, 0, z0], [x0 + w, 0, z0], [x0 + w, 0, z0 - d], [x0, 0, z0 - d]], col, .8, mix6('#7a6a44', haze, fade));
    if (r() < .5) trees.push([x0 + (r() < .5 ? 0 : w), z0 - r() * d, fade]);
  }
  // the road from the mountain's foot away to the house
  const road = [[2, 0, -3], [3, 0, -30], [-6, 0, -90], [-18, 0, -200], [-24, 0, -300], [-26, 0, -330]].map(p => P(p));
  const rd = 'M' + road.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
  s += pth(rd, 'none', 6, '#8a6a40') + pth(rd, 'none', 3.6, '#d8b47e');
  // hedgerow trees, far ones first
  const autumn = ['#b07a3a', '#9a8a40', '#c2913e', '#7f8a4a', '#a86a34'];
  trees.sort((a, b) => a[1] - b[1]).forEach(([x, z, fade], i) => { const q = P([x, 0, z]), h = P.px([x, 0, z]) * 6; if (z > -60) return; if (q[2] > 1 && h > 3) s += farTree(q[0], q[1], h, mix6(autumn[i % autumn.length], haze, fade)); });
  s += at3d6(P, [-27, 0, -334], manorHouse({}), .03);
  for (const [X, Z] of [[9, -5], [14, -7], [-9, -6]]) s += at3d6(P, [X, 0, Z], cuttersTent(), .025);
  return s;
}
const BOOTS63 = 1.5;
// where the foreman stands (a model point)
const FORE63 = (() => { const D = drumAt6(L6), top = slopePt6(0, L6); return { at: [3.5, top[1], D[2] + 2.0] }; })();
function p6Page3(P = CAM63()) {
  const L = L6, D = drumAt6(L), top = slopePt6(0, L);
  // the horizon: where a far point straight ahead, at eye height, falls
  const fl = Math.hypot(P.fw[0], P.fw[2]), hz = P([P.eye[0] + P.fw[0] / fl * 4000, P.eye[1], P.eye[2] + P.fw[2] / fl * 4000])[1];
  let s = `<linearGradient id="sky63" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86a8cf"/><stop offset="1" stop-color="#e8e4d2"/></linearGradient>`;
  s += rct(-10, -10, 1220, hz + 30, 'url(#sky63)', 0, 'none') + cloud(240, hz - 90, 90) + cloud(900, hz - 120, 120);
  s += pth(`M-10 ${f(hz + 6)} C200 ${f(hz - 30)} 420 ${f(hz - 10)} 600 ${f(hz - 26)} C800 ${f(hz - 40)} 1000 ${f(hz - 12)} 1210 ${f(hz - 24)} L1210 ${f(hz + 30)} L-10 ${f(hz + 30)}Z`, '#a9a6b8', 2, '#7f7a92');
  // the valley far below, in the haze; then the mountain: the slope in
  // shadow and the top meadow in the sun
  s += valley63(P);
  s += `<linearGradient id="haze63" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe4e6" stop-opacity=".75"/><stop offset="1" stop-color="#dfe4e6" stop-opacity=".1"/></linearGradient>`;
  s += rct(-10, hz - 2, 1220, 812 - hz, 'url(#haze63)', 0, 'none');
  s += inclineHill6(P, L, { W: 400, meadow: '#b3ae6c', valley: 'none', slope: '#9c8058' });
  s += oldFirs6(P, L, 631, 14, 60, -80, 40);
  s += slopeStumps6(P, L + 1, 80, 632, -30, 30);
  // the brow: the plain edge of the top meadow, where the track tips over
  { const a = P(slopePt6(-200, L)), b = P(slopePt6(9, L)); s += ln(a[0], a[1], b[0], b[1], '#6e5634', 3) + ln(a[0], a[1] - 2.5, b[0], b[1] - 2.5, '#d6cf8e', 2); }
  // tufts of autumn grass on the top meadow, far ones first
  { const r = rng(633), tufts = [];
    while (tufts.length < 46) { const p = [-6 + r() * 16, top[1], top[2] + .5 + r() * 12]; if (Math.hypot(p[0] - INC6.wheelX, p[2] - D[2]) > 2.2 && Math.abs(p[0]) > 2.4) tufts.push(p); }
    tufts.sort((a, b) => P(b)[2] - P(a)[2]).forEach((p, i) => { const q = P(p); if (q[2] > 1) s += grassTuft6(q[0], q[1], P.px(p) * .22, i % 3 ? '#9a9a52' : '#b0a35a', 640 + i, '#6a6a32'); }); }
  // the incline: the full cart, Boots on its sacks, just coming up over the
  // brow on the far track, the empty one far below near the foot
  const sF = L - 4.2, sE = 4.2;
  // the two woodcutters at the wheel, as on the cast sheet: one each side
  // of it, facing us, their hands on its handles; the one further left
  // faces right, the other is flipped
  const wX = INC6.wheelX, [, hi] = armAt6(WOODCUTTER, 'gripHigh6', 1);
  const dz = INC6.wheelR * .93 * Math.cos(Math.PI / 8) + hi[0] * M6;
  const mA = [wX + .36, top[1], D[2] - dz], mB = [wX + .36, top[1], D[2] + dz];
  const [mL, mR] = P(mA)[0] < P(mB)[0] ? [mA, mB] : [mB, mA];
  const men = at3d6(P, mR, cutterAtWork6(CUTTER_YOUNG, 'wheel'), M6, true) + at3d6(P, mL, cutterAtWork6(WOODCUTTER, 'wheel'));
  const menInFront = P(mA)[2] < P([wX, D[1], D[2]])[2];
  const cartMove = side => { const X = INC6.tracks[side], ss = side ? sE : sF, a = P(slopePt6(X, ss)), b = P(slopePt6(X, ss + (side ? -1.2 : 1.2))); return [b[0] - a[0], b[1] - a[1]]; };
  s += inclineModel6(P, L, {
    full: 'L', carts: [sF, sE], wheelFrames: 3,
    wrapWheel: w => `<g data-tap="wheel63">${menInFront ? w + men : men + w}</g>`,
    wrapCart: (side, c, cs) => {
      const [dx, dy] = cartMove(side);
      let rider = '';
      if (side === 0) { const p = slopePt6(INC6.tracks[0], cs + .1, 1.45), q = P(p), k = P.px(p) * M6 * .62 * BOOTS63; rider = `<g data-tap="ride63" data-px="${f(q[0])}" data-py="${f(q[1] - 70 * k)}">${rct(q[0] - 50, q[1] - 90 * k - 14, 100, 90 * k + 50, 'transparent', 0, 'none')}${g(`translate(${f(q[0])},${f(q[1])}) scale(${f(k)})`, bootsCat('sit', { boots: true }))}</g>`; }
      return `<g class="cart63" style="--dx:${f(dx)}px;--dy:${f(dy)}px">${c}${rider}</g>`;
    }
  });
  // the foreman with his tally board, nearest us
  const fp = FORE63.at, fq = P(fp), fk = P.px(fp) * M6;
  s += at3d6(P, fp, cutterAtWork6(FOREMAN, 'tally'));
  const [, bh] = armAt6(FOREMAN, 'book', -1), bx = fq[0] + (bh[0] + FOREMAN.H * .03) * fk, by = fq[1] + (bh[1] - FOREMAN.H * .04) * fk;
  s += `<g data-tap="board63" data-px="${f(bx)}" data-py="${f(by - 60 * fk)}">${rct(fq[0] - 70, fq[1] - FOREMAN.H * fk - 20, 140, FOREMAN.H * fk * .75, 'transparent', 0, 'none')}<g class="chalk63">${g(`translate(${f(bx)},${f(by)}) rotate(-6) scale(${f(fk)})`, pth('M36 -10 l1 22', 'none', 2.6, '#f2efe4', { 'stroke-linecap': 'round' }))}</g></g>`;
  return s;
}
// The robin on the outer top corner of the tally board, clear of the
// foreman's face, looking out over the valley.
const ROBIN63 = (() => {
  const P = CAM63(), fp = FORE63.at, fq = P(fp), fk = P.px(fp) * M6;
  const [, bh] = armAt6(FOREMAN, 'book', -1), bx = fq[0] + (bh[0] + FOREMAN.H * .03) * fk, by = fq[1] + (bh[1] - FOREMAN.H * .04 - FOREMAN.H * .3 * .33) * fk;
  return [Math.round(bx - FOREMAN.H * .12 * fk), Math.round(by + 4 * fk - 22 * .9), .9, true];
})();
function tapWheel63(c) {
  c.once(c.pg.querySelector('.pic svg') || c.svg, 'turning63', 2600);
  const b = c.el.getBBox();
  c.pop(b.x + b.width / 2 - 70, b.y - 6, 'click,', 30, 0);
  c.pop(b.x + b.width / 2, b.y - 30, 'click,', 30, 600);
  c.pop(b.x + b.width / 2 + 70, b.y - 54, 'click!', 30, 1200);
}
function tapBoard63(c) {
  c.once(c.el, 'chalking63', 2600);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'one more!', 28);
}
function tapRide63(c) {
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'wheee…', 30);
}
