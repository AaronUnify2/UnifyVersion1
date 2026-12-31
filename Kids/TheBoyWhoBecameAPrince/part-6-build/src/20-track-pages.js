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
// The tap to fix: in the track's nearest rail, one length has lost its
// wooden peg and swung loose. looseRail62 draws over that piece of the
// finished track (which inclineModel6 has just drawn): first the ground and
// the cross-pieces the straight rail was hiding, then the rail again, the
// loose length in a group that turns about its lower end. PEG62: where along
// the track the loose length begins and ends, and where its peg goes.
const PEG62 = { s0: 5.4, s1: 9.6, hole: 9, X: 1.8 };
function looseRail62(P) {
  const { s0, s1, hole, X } = PEG62, A = SLOPE6.along, O = SLOPE6.out, C = [1, 0, 0], x0 = .82;
  let s = poly6(P, [slopePt6(x0, s0), slopePt6(2.5, s0), slopePt6(2.5, s1 + .4), slopePt6(x0, s1 + .4)], TRACK6.bed, 0, 'none');
  for (const ss of [9, 7.5, 6]) s += box6(P, slopePt6((x0 + 2.25) / 2, ss, .07), [A, C, O], [.13, (2.25 - x0) / 2, .07], '#9a7446', { top: '#b8925a', dark: '#7a5a34' });
  s += cyl6(P, slopePt6(1.03, 6, .2), slopePt6(1.47, 6, .2), .07, '#c49a62', { rings: false, noShine: true });
  const rail = (a, b) => box6(P, slopePt6(X, (a + b) / 2, .24), [A, C, O], [(b - a) / 2, .1, .1], '#a8783e', { top: '#c89a5a', dark: '#7a5230' });
  const piv = P(slopePt6(X, s0, .24)), h = P(slopePt6(X, hole, .34));
  s += rail(s1, 17);
  // the loose length, with its hole, and the peg going down into it
  let peg = `<clipPath id="hole62"><rect x="${f(h[0] - 40)}" y="${f(h[1] - 90)}" width="80" height="92"/></clipPath>`;
  peg += `<g clip-path="url(#hole62)"><g class="pegin62">${g(`translate(${f(h[0])},${f(h[1])})`, peg62())}</g></g>`;
  s += `<g class="rail62" style="transform-origin:${f(piv[0])}px ${f(piv[1])}px">${rail(s0, s1)}${ell(h[0], h[1], 7.5, 4, '#2f2016', 1, INK)}${peg}</g>`;
  s += rail(4.6, s0);
  return s;
}
// The wooden peg: its point at (0, 0), its head up.
function peg62() {
  return pth('M-7 -46 L7 -46 L6 -8 L0 0 L-6 -8Z', '#f0d39a', 2.4, INK) + ell(0, -46, 8.5, 4.4, '#fbe6b8', 2.2, INK) + ln(-2.5, -36, -2.5, -12, '#b98a4a', 1.5);
}
// The peg lying in the dust, softly glowing, and the mallet that knocks it
// in. Drawn after the track, so that the peg hops in front of it.
function pegToFix62(P) {
  const h = P(slopePt6(PEG62.X, PEG62.hole, .34)), x = 470, y = 640;
  let s = rct(x - 90, y - 72, 178, 152, 'transparent', 0, 'none');
  s += `<g class="pegglow62">${ell(x, y, 58, 30, 'rgba(255,226,120,.5)', 0, 'none') + ell(x, y, 40, 19, 'rgba(255,240,170,.75)', 0, 'none')}</g>`;
  s += `<g class="peglies62" style="--hx:${f(h[0] + 4 - x)}px;--hy:${f(h[1] + 6 - y)}px">${ell(x, y + 9, 27, 5, 'rgba(70,45,15,.3)', 0, 'none', { class: 'pegshade62' })}<g transform="translate(${x},${y})"><g class="pegturn62">${g('translate(0,23)', peg62())}</g></g></g>`;
  s += `<g class="malletat62"><g transform="translate(${f(h[0] + 56)},${f(h[1] - 22)})"><g class="malletfix62">${g('scale(-1.15,1.15)', mallet6())}</g></g></g>`;
  return `<g data-tap="peg62" data-px="${f(h[0])}" data-py="${f(h[1])}">${s}</g>`;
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
  s += looseRail62(P);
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
  haulers.forEach(([X, ss, sp]) => { men += at3d6(P, slopePt6(X, ss), person(sp, { arms: { L: 'gripAcross6', R: 'gripHigh6' }, face: { eyes: 'closed', mouth: 'talk' } }), M6, true); });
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
  // (and, once the peg is in, with both arms up)
  const pr = slopePt6(7.6, 4.4);
  s += `<g class="princeA62">${at3d6(P, pr, princeAtWork6('point', { face: { eyes: 'up', mouth: 'smile' } }))}</g>`;
  s += `<g class="princeB62">${at3d6(P, pr, worker6(PRINCE_WORK6, { arms: { L: 'pointUp6', R: 'pointUp6' }, face: { eyes: 'closed', mouth: 'talk' } }))}</g>`;
  return s + pegToFix62(P);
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
// The peg hops into its hole, the mallet knocks it down, the loose rail
// settles straight, and the prince cheers; then the peg pops out again. The
// times are in style.css (fixing62).
function tapPeg62(c) {
  if (c.pg.classList.contains('fixing62')) return;
  c.once(c.pg, 'fixing62', 6000);
  const x = +c.el.dataset.px, y = +c.el.dataset.py;
  c.pop(x - 66, y - 48, 'tonk,', 32, 900);
  c.pop(x - 20, y - 96, 'tonk,', 34, 1450);
  c.pop(x + 10, y - 130, 'CLUNK!', 50, 2050);
  c.later(() => c.sparks(x, y - 10, 12, ['#f3d34a', '#fff3c0', '#e6bd55'], 90), 2100);
  c.pop(600, 520, 'hooray!', 40, 2700);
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

/* ---------- the squeaky wheel (page 3's tap to fix) ----------
   Tap the full cart's wheel: squeeeak! Boots covers his ears, and a round
   glass shows it all close up: dry wood on dry wood, catching and slipping.
   Tap the grease pot: dab, dab, a skin of grease goes between the wheel and
   its axle, and it slides round without a sound (Part Seven's page 12 says
   why). The page's classes squeaking63, greasing63 and quiet63 say how far it
   has got (style.css). */
const LENS63 = { x: 250, y: 322, R: 168 }, POT63 = { x: 560, y: 668 };
// Boots sitting with his ears flat and a paw clapped over each of them.
function bootsEars63() {
  const F = CAT.fur, D = CAT.dark;
  let s = catTail('M18 -6 C46 -4 58 -20 46 -36');
  s += pth('M-26 0 C-34 -22 -26 -48 -14 -58 L14 -58 C26 -48 34 -22 26 0 Q0 4 -26 0Z', F, 2.4) + pth('M-25 -30 Q-19 -33 -14 -28 M-27 -18 Q-20 -21 -16 -15 M25 -30 Q19 -33 14 -28 M27 -18 Q20 -21 16 -15', 'none', 2, D);
  s += pth('M-12 -58 C-16 -40 -10 -20 0 -14 C10 -20 16 -40 12 -58Z', CAT.white, 0, 'none') + sitBoot(-1) + sitBoot(1);
  // his ears, folded out sideways, and his head without the ears it is
  // usually drawn with (they are the first four shapes)
  for (const k of [-1, 1]) s += pth(`M${k * 9} -91 L${k * 35} -87 L${k * 21} -72Z`, F, 2.2) + pth(`M${k * 15} -87 L${k * 29} -85 L${k * 21} -77Z`, CAT.pink, 0, 'none');
  s += catHead(0, -73, 22, 'closed').split('/>').slice(4).join('/>');
  for (const k of [-1, 1]) s += pth(`M${k * 4} -83 L${k * 14} -80`, 'none', 2.2) + catArm([k * 15, -50], [k * 37, -58], [k * 20, -83]);
  return s;
}
// The wobbly red lines of a squeak, on both sides of (x, y), as in Part
// Seven's second picture.
function squeakLines63(x, y, r, k) {
  let d = '';
  for (const q of [-1, 1]) for (const n of [0, 1]) d += `M${f(x + q * (r + n * 9 * k))} ${f(y - 12 * k)} q${f(q * 6 * k)} ${f(4 * k)} 0 ${f(8 * k)} q${f(-q * 6 * k)} ${f(4 * k)} 0 ${f(8 * k)} q${f(q * 6 * k)} ${f(4 * k)} 0 ${f(8 * k)}`;
  return pth(d, 'none', f(3 * k), '#b03a2c');
}
// The round glass: the cart's near wheel, big, and Boots on the sacks over it.
function lens63() {
  const { x, y, R } = LENS63, wy = 86, wr = 54;
  let s = `<clipPath id="lensClip63"><circle cx="0" cy="0" r="${R}"/></clipPath>`;
  let a = rct(-R, -R, 2 * R, 2 * R, '#d5e2ea', 0, 'none');
  // the rail, the sacks, and Boots in each of his moods
  a += rct(-R - 20, wy + wr - 2, 2 * R + 40, 22, '#a8783e', 2.6) + rct(-R - 20, wy + wr + 20, 2 * R + 40, 60, '#cdb07a', 0, 'none');
  for (const sx of [-104, 104, 0]) a += g(`translate(${sx},14)`, grainSack(98, sx ? 88 : 66, '#dcc79c', 'sheaf'));
  a += g('translate(0,-36) scale(1.12)', `<g class="ears63">${bootsEars63()}</g><g class="calm63">${bootsCat('sit', { boots: true, eyes: 'closed' })}</g>`);
  a += rct(-140, 10, 280, 42, '#8a6038', 3) + pth('M-128 24 q60 5 120 0 t124 2 M-120 38 q70 -4 130 0 t96 0', 'none', 1.8, '#5f3d22');
  a += pth(`M-24 50 L24 50 L15 ${wy + 6} L-15 ${wy + 6}Z`, '#6b4a2e', 2.6);
  // the wheel, turning on its axle: dry, or with grease in between
  let w = circ(0, 0, wr, '#7a6248', 3.2) + circ(0, 0, wr - 9, 'none', 1.8, '#4a3828');
  for (const q of [0, 60, 120]) w += g(`rotate(${q})`, rct(-wr + 10, -5, 2 * wr - 20, 10, '#a08460', 1.8));
  a += `<g transform="translate(0,${wy})"><g class="lwheel63">${w}${circ(0, 0, 22, '#a08460', 2.6)}</g>${circ(0, 0, 15, '#4a3425', 1.6)}<g class="fat63">${circ(0, 0, 13, 'none', 8, '#f3cf5a') + pth('M-9 -13 q-4 -7 3 -8 M8 13 q4 8 -4 9', 'none', 5, '#f3cf5a')}</g>${circ(0, 0, 9.5, '#d9b47c', 2)}</g>`;
  a += `<g class="noise63">${squeakLines63(0, wy, wr + 18, 1.9)}</g>`;
  s += `<g clip-path="url(#lensClip63)">${a}</g>` + circ(0, 0, R + 3, 'none', 13, '#8a5f36') + circ(0, 0, R + 9.5, 'none', 2.4) + circ(0, 0, R - 3.5, 'none', 2.4);
  return g(`translate(${x},${y})`, s);
}
// The grease pot on the grass beside the track, with its brush standing in
// it. The brush is apart, so that it can fly up to the wheel in the glass.
function greasePot63() {
  const { x, y } = POT63, L = LENS63;
  let s = `<g class="potglow63">${ell(x, y - 34, 84, 74, 'rgba(255,236,150,.6)', 0, 'none')}</g>` + ell(x + 6, y + 3, 52, 9, 'rgba(50,50,20,.28)', 0, 'none');
  s += ell(x, y - 52, 39, 11, '#8a6a3c', 2.6) + ell(x, y - 50, 33, 8, '#f3cf5a', 1.4, '#b8912a');
  // the brush: its bristles at (0, 0)
  const brush = rct(-6, -74, 12, 52, '#b0844f', 2.4, INK, { rx: 5 }) + rct(-12, -26, 24, 10, '#6d777e', 2) + pth('M-12 -17 L12 -17 L15 3 Q0 11 -15 3Z', '#e9dcb8', 2.2) + pth('M-14 -4 L14 -4 L15 3 Q0 11 -15 3Z', '#f3cf5a', 0, 'none');
  s += `<g class="brush63" style="--bx:${L.x + 10 - x - 8}px;--by:${L.y + 78 - y + 52}px"><g transform="translate(${x + 8},${y - 52})"><g class="brushturn63">${g('rotate(20)', brush)}</g></g></g>`;
  s += pth(`M${x - 39} ${y - 51} L${x - 33} ${y - 4} Q${x} ${y + 10} ${x + 33} ${y - 4} L${x + 39} ${y - 51} Q${x} ${y - 30} ${x - 39} ${y - 51}Z`, '#8a6038', 2.8);
  s += pth(`M${x - 20} ${y - 41} L${x - 17} ${y + 2} M${x} ${y - 39} V${y + 4} M${x + 20} ${y - 41} L${x + 17} ${y + 2}`, 'none', 1.6, '#5f3d22') + pth(`M${x - 37} ${y - 34} Q${x} ${y - 16} ${x + 37} ${y - 34} M${x - 35} ${y - 14} Q${x} ${y + 2} ${x + 35} ${y - 14}`, 'none', 4, '#5a4a3a');
  s += pth(`M${x - 26} ${y - 46} q-1 15 -5 17 q-6 1 -5 -20`, '#f3cf5a', 1.4, '#b8912a');
  return s;
}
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
  let wheelAt = [0, 0];
  s += inclineModel6(P, L, {
    full: 'L', carts: [sF, sE], wheelFrames: 3,
    wrapWheel: w => `<g data-tap="wheel63">${menInFront ? w + men : men + w}</g>`,
    wrapCart: (side, c, cs) => {
      const [dx, dy] = cartMove(side);
      let rider = '';
      if (side === 0) { const p = slopePt6(INC6.tracks[0], cs + .1, 1.45), q = P(p), k = P.px(p) * M6 * .62 * BOOTS63; rider = `<g data-tap="ride63" data-px="${f(q[0])}" data-py="${f(q[1] - 70 * k)}">${rct(q[0] - 50, q[1] - 90 * k - 14, 100, 90 * k + 50, 'transparent', 0, 'none')}${g(`translate(${f(q[0])},${f(q[1])}) scale(${f(k)})`, `<g class="usual63">${bootsCat('sit', { boots: true })}</g><g class="ears63">${bootsEars63()}</g><g class="calm63">${bootsCat('sit', { boots: true, eyes: 'closed' })}</g>`)}</g>`; }
      if (side === 0) {
        // the wheel that squeaks, the nearest one, and room round it to tap
        const w = P(slopePt6(INC6.tracks[0] + INC6.gauge, cs - .5, .34));
        wheelAt = w;
        rider = `<g data-tap="squeak63" data-px="${f(w[0])}" data-py="${f(w[1])}">${pth(`M${f(w[0] - 150)} ${f(w[1] - 46)} L${f(w[0] - 24)} ${f(w[1] - 46)} L${f(w[0] - 24)} ${f(w[1] - 26)} L${f(w[0] + 84)} ${f(w[1] - 34)} V${f(w[1] + 70)} H${f(w[0] - 114)} V${f(w[1] + 126)} H${f(w[0] - 200)} V${f(w[1] - 46)}Z`, 'transparent', 0, 'none')}<g class="faint63">${squeakLines63(w[0], w[1], 15, .55)}</g></g>` + rider;
      }
      return `<g class="cart63 cart63${side ? 'E' : 'F'}" style="--dx:${f(dx)}px;--dy:${f(dy)}px">${c}${rider}</g>`;
    }
  });
  // the foreman with his tally board, nearest us
  const fp = FORE63.at, fq = P(fp), fk = P.px(fp) * M6;
  s += at3d6(P, fp, cutterAtWork6(FOREMAN, 'tally'));
  const [, bh] = armAt6(FOREMAN, 'book', -1), bx = fq[0] + (bh[0] + FOREMAN.H * .03) * fk, by = fq[1] + (bh[1] - FOREMAN.H * .04) * fk;
  s += `<g data-tap="board63" data-px="${f(bx)}" data-py="${f(by - 60 * fk)}">${rct(fq[0] - 70, fq[1] - FOREMAN.H * fk - 20, 140, FOREMAN.H * fk * .75, 'transparent', 0, 'none')}<g class="chalk63">${g(`translate(${f(bx)},${f(by)}) rotate(-6) scale(${f(fk)})`, pth('M36 -10 l1 22', 'none', 2.6, '#f2efe4', { 'stroke-linecap': 'round' }))}</g></g>`;
  // the round glass with its lines out to the wheel, and the grease pot
  const G = LENS63, away = Math.atan2(wheelAt[1] - G.y, wheelAt[0] - G.x), rim = (da) => `${f(G.x + Math.cos(away + da) * (G.R + 6))} ${f(G.y + Math.sin(away + da) * (G.R + 6))}`;
  s += `<g class="lens63" data-tap="squeak63" data-hint="no"><g class="leads63">${pth(`M${rim(-.42)} L${f(wheelAt[0])} ${f(wheelAt[1] - 14)} M${rim(.42)} L${f(wheelAt[0])} ${f(wheelAt[1] + 14)}`, 'none', 4, '#fbf1d2')}${pth(`M${rim(-.42)} L${f(wheelAt[0])} ${f(wheelAt[1] - 14)} M${rim(.42)} L${f(wheelAt[0])} ${f(wheelAt[1] + 14)}`, 'none', 1.8)}${circ(wheelAt[0], wheelAt[1], 15, 'none', 3, '#8a5f36')}</g>${lens63()}</g><g data-tap="grease63">${rct(POT63.x - 92, POT63.y - 130, 184, 170, 'transparent', 0, 'none')}${greasePot63()}</g>`;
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
// Put a class on the page for a while, starting after a wait. (c.once keeps
// only one timer for each thing, and here three classes overlap.)
function during63(c, cls, wait, ms) {
  const pg = c.pg, t = pg._t63 || (pg._t63 = {});
  clearTimeout(t[cls + 'On']); clearTimeout(t[cls]);
  if (wait) t[cls + 'On'] = setTimeout(() => pg.classList.add(cls), wait); else pg.classList.add(cls);
  t[cls] = setTimeout(() => pg.classList.remove(cls), wait + ms);
}
// The wheel squeaks until the grease pot is tapped (or a few seconds go by).
function tapSqueak63(c) {
  const pg = c.pg;
  if (pg.classList.contains('greasing63')) return;
  during63(c, 'squeaking63', 0, 5800);
  c.pop(LENS63.x + 10, LENS63.y - 186, 'squeeeak!', 46, 150);
  c.pop(LENS63.x + 90, LENS63.y + 226, 'squeeeak!', 38, 1300);
}
function tapGrease63(c) {
  const pg = c.pg;
  if (pg.classList.contains('greasing63')) return;
  // the pot tapped first: hear the squeak, then cure it
  const wait = pg.classList.contains('squeaking63') ? 0 : 1200;
  if (wait) c.pop(LENS63.x + 10, LENS63.y - 186, 'squeeeak!', 46, 150);
  during63(c, 'squeaking63', 0, wait + 1700);
  during63(c, 'greasing63', 0, wait + 4700);
  during63(c, 'quiet63', wait + 1700, 3000);
  pg.style.setProperty('--wait63', wait + 'ms');
  c.pop(LENS63.x + 226, LENS63.y - 40, 'dab,', 38, wait + 700);
  c.pop(LENS63.x + 296, LENS63.y - 62, 'dab', 38, wait + 1200);
  c.later(() => {
    c.once(pg.querySelector('.pic svg') || c.svg, 'turning63', 2600);
    c.pop(LENS63.x + 10, LENS63.y - 186, 'ahh…', 48);
  }, wait + 1700);
}
function tapBoard63(c) {
  c.once(c.el, 'chalking63', 2600);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'one more!', 28);
}
function tapRide63(c) {
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'wheee…', 30);
}
