/* =====================================================================
   PART SIX · THE TRACK: A TWO-CART INCLINE
   Two wooden tracks side by side, straight up the middle of the cutting,
   from a loading place at the foot to the top meadow. At the top, two
   A-shaped trestles hold a fat log drum across the head of both tracks.
   One long rope is wound three times round the drum: one end leaves the
   TOP of the drum and runs down the left track to one cart; the other end
   leaves from UNDERNEATH and runs down the right track to the other cart.
   Turn the drum so its top rolls uphill and the top rope winds on (its
   cart climbs) while the bottom rope pays out (its cart runs down). The
   two empty carts weigh the same, so the winders only lift the load.
   A big spoked winding wheel, taller than a man, is fixed on the drum's
   right-hand end (facing uphill), with handles round its rim; beside it a
   ring of teeth and a wooden pawl ("click, click") stop a loaded cart from
   running back. Seen from the top looking down (page 3), the wheel is on
   the left; seen from the right-hand side (page 2), it is the near end.
   Rollers between the rails keep the rope off the ground.

   Three sizes:
   - inclineFar6: tiny, on the wide mountain (mountain6 draws it)
   - incline6({ view: 'slope' }): from low on the slope, looking up
   - incline6({ view: 'head' }): big, at the top, the drum and wheel close
   and the pieces, big, for the sheet: inclineCart6, windingWheel6.
   ===================================================================== */

const TRACK6 = {
  wood: '#b0844f', woodD: '#8a6038', woodL: '#d9b47c', rope: '#c9a46a',
  bed: '#cdb07a', bedEdge: '#9a7a4a'
};

/* ---------- far: on the wide mountain, in its own units ---------- */
// Half the width of the track's bed, t from 0 (the foot) to 1 (the top):
// wider at the foot, which is nearer.
function trackHw6(t) { return 21 - 9 * t; }
// Where on the far track: t from 0 (the foot) to 1 (the top); across from
// -1 (the left edge of the bed) to 1 (the right).
function trackAt6(t, across) {
  const [x0, y0] = MTN6.foot, [x1, y1] = MTN6.top;
  const len = Math.hypot(x1 - x0, y1 - y0), nx = (y0 - y1) / len, ny = (x1 - x0) / len;
  const hw = trackHw6(t), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
  return [x + nx * hw * across, y + ny * hw * across];
}
// The track, tiny, on the wide mountain: the bed, both tracks with their
// cross-pieces, the ropes, the carts (o.carts, o.full: see mountain6) and
// the head: trestles, the drum and the great wheel, turned a little towards
// us so that it reads as a wheel.
function inclineFar6(o = {}) {
  const P = (t, a) => trackAt6(t, a);
  const line = (t0, t1, a, col, sw) => { const p = P(t0, a), q = P(t1, a); return ln(p[0], p[1], q[0], q[1], col, sw); };
  let s = pth(`M${pt(P(0, -1))} L${pt(P(1, -1))} L${pt(P(1, 1))} L${pt(P(0, 1))}Z`, TRACK6.bed, 1.2, TRACK6.bedEdge);
  // cross-pieces under each track, closer together further up
  let sl = '';
  for (let t = .012; t < .99; t += .034 - .014 * t) {
    for (const [a, b] of [[-.94, -.12], [.12, .94]]) { const p = P(t, a), q = P(t, b); sl += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; }
  }
  s += pth(sl, 'none', 1.6, '#9a7040');
  // the rails, two to each track
  for (const a of [-.8, -.26, .26, .8]) s += line(0, 1, a, '#4a2e18', 2.2);
  const carts = o.carts || [.94, .04];
  // the ropes, up the middle of each track from its cart to the drum
  s += line(Math.min(.98, carts[0] + .03), 1, -.53, '#efe0b8', 1.1) + line(Math.min(.98, carts[1] + .03), 1, .53, '#efe0b8', 1.1);
  for (const side of [0, 1]) {
    const t = carts[side], [cx, cy] = P(t, side ? .53 : -.53), w = trackHw6(t) * .42;
    const full = o.full === (side ? 'R' : 'L');
    if (full) for (const [dx, dy] of [[-.55, -.8], [0, -.9], [.55, -.8], [-.25, -1.5], [.3, -1.5]]) s += ell(cx + dx * w, cy + dy * w, w * .38, w * .42, '#e2cfa2', .8, INK);
    s += rct(cx - w, cy - w * .85, w * 2, w, '#8a6038', 1, INK) + ln(cx - w, cy - w * .4, cx + w, cy - w * .4, '#5a3a1e', .8);
  }
  // the head: two A-shaped trestles, the drum across both tracks with the
  // rope round it, and the winding wheel on its left end
  const [hx, hy] = P(1.02, 0), dy = hy - 11, R = 17, wx = hx - 30;
  for (const x of [hx - 22, hx + 22]) s += pth(`M${f(x - 6)} ${f(hy + 1)} L${f(x)} ${f(dy - 2)} L${f(x + 6)} ${f(hy + 1)} M${f(x - 3.6)} ${f(hy - 4)} L${f(x + 3.6)} ${f(hy - 4)}`, 'none', 2.4, '#5a3a1e');
  s += rct(hx - 26, dy - 5, 52, 10, '#a8783e', 1.4, INK, { rx: 4 }) + ell(hx + 26, dy, 2.6, 5, '#d9b47c', 1, INK);
  s += pth(`M${f(hx - 13)} ${f(dy - 5)} l3 10 M${f(hx - 5)} ${f(dy - 5)} l3 10 M${f(hx + 3)} ${f(dy - 5)} l3 10`, 'none', 2, '#efe0b8');
  s += ln(hx - 26, dy, wx, dy, INK, 3);
  let spokes = '';
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; spokes += `M${f(wx)} ${f(dy)}L${f(wx + Math.cos(a) * R * .45)} ${f(dy + Math.sin(a) * R)}`; }
  s += pth(spokes, 'none', 1.3, '#5a3a1e') + ell(wx, dy, R * .45, R, 'none', 4.2, INK) + ell(wx, dy, R * .45, R, 'none', 2.2, '#d9b47c') + circ(wx, dy, 2, INK, 0, 'none');
  return s;
}

/* ---------- near: the incline as a real machine, in metres ----------
   Drawn from a model and seen through a camera, so it is right from every
   side. X runs across the slope (to the right, facing uphill), Y up, and Z
   uphill along the ground. The slope rises at INC6.slope; s is how far up
   the track, along the ground, from its foot. */
const INC6 = {
  slope: 24 * Math.PI / 180,
  tracks: [-1.25, 1.25],     // the middle of the left and right tracks
  gauge: .55,                // half the distance between a track's two rails
  sleeperGap: 1.5,
  drumR: .56, drumHalf: 1.75, drumUp: 1.5, drumBack: 1.2,
  wheelX: 2.62, wheelR: 1.15, ratchetX: 2.3, ratchetR: .62,
  trestleX: [-2.02, 2.02],
  turns: 3.5                 // the rope's turns round the drum
};
const v6 = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
};
// A camera at eye, looking at at; fl is how big a thing 1 m away looks (in
// pixels). P(p) gives [x, y, depth]; P.px(p) how many pixels a metre is there.
function cam6(eye, at, fl, cx = 600, cy = 400) {
  const fw = v6.norm(v6.sub(at, eye)), right = v6.norm(v6.cross([0, 1, 0], fw)), up = v6.cross(fw, right);
  const P = p => { const d = v6.sub(p, eye), z = Math.max(.05, v6.dot(d, fw)); return [cx + fl * v6.dot(d, right) / z, cy - fl * v6.dot(d, up) / z, z]; };
  P.eye = eye; P.fw = fw; P.px = p => fl / Math.max(.05, v6.dot(v6.sub(p, eye), fw));
  return P;
}
// A point on the slope: across X, s up the track, h above the ground.
function slopePt6(X, s, h = 0) {
  return [X, s * Math.sin(INC6.slope) + h, s * Math.cos(INC6.slope)];
}
// The slope's own directions: along it (uphill), across, and straight out.
const SLOPE6 = { along: [0, Math.sin(INC6.slope), Math.cos(INC6.slope)], across: [1, 0, 0], out: [0, Math.cos(INC6.slope), -Math.sin(INC6.slope)] };
// Ink, thinner further off.
function ink6(P, p, k = 1) { return f(Math.max(.5, Math.min(2.6, P.px(p) * .022 * k))); }

// A flat shape through points in 3D.
function poly6(P, pts, fill, sw, stroke = INK, extra = {}) {
  return pth('M' + pts.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', fill, sw, stroke, extra);
}
// A box: its middle c, its three directions ax, and half its size along
// each, he. col: the colour of its sides; the side facing up is lighter and
// the one facing away from the sun (the right) darker.
function box6(P, c, ax, he, col, o = {}) {
  let s = '';
  const sw = o.sw || ink6(P, c);
  for (let i = 0; i < 3; i++) for (const sg of [-1, 1]) {
    const n = v6.mul(ax[i], sg), fc = v6.add(c, v6.mul(n, he[i]));
    if (v6.dot(n, v6.sub(P.eye, fc)) <= 0) continue;
    const j = (i + 1) % 3, k = (i + 2) % 3, pts = [];
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pts.push(v6.add(fc, v6.add(v6.mul(ax[j], a * he[j]), v6.mul(ax[k], b * he[k]))));
    const shade = n[1] > .5 ? (o.top || col) : n[0] > .5 ? (o.dark || col) : col;
    s += poly6(P, pts, shade, sw, o.stroke || INK);
    if (o.hatch && n[0] > .5) s += poly6(P, pts, 'url(#hatch)', 0, 'none', { opacity: .55 });
  }
  return s;
}
// The outline of points on screen that wraps them all (for a cylinder).
function hull6(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}
// A circle in 3D: centre c, radius r, in the plane of the directions u, v.
function ring6(c, u, v, r, n = 32, a0 = 0) {
  const out = [];
  for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI * 2; out.push(v6.add(c, v6.add(v6.mul(u, Math.cos(a) * r), v6.mul(v, Math.sin(a) * r)))); }
  return out;
}
// A round log or a roller from a to b, radius r: its body, and the end that
// faces us with its rings.
function cyl6(P, a, b, r, col, o = {}) {
  const ax = v6.norm(v6.sub(b, a)), u = v6.norm(v6.cross(ax, Math.abs(ax[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), v = v6.cross(ax, u);
  const ea = ring6(a, u, v, r), eb = ring6(b, u, v, r);
  const sw = o.sw || ink6(P, a);
  const hull = hull6(ea.concat(eb).map(p => P(p)));
  let s = pth('M' + hull.map(q => `${f(q[0])} ${f(q[1])}`).join(' L') + 'Z', col, sw);
  // the lit top
  const lit = [v6.add(a, v6.mul(SLOPE6.out[1] > 0 ? [0, 1, 0] : [0, 1, 0], r * .55)), v6.add(b, v6.mul([0, 1, 0], r * .55))].map(p => P(p));
  if (!o.noShine) s += ln(lit[0][0], lit[0][1], lit[1][0], lit[1][1], 'rgba(255,240,210,.45)', Math.max(1, P.px(a) * r * .3));
  // the end facing the camera
  for (const [c, e, n] of [[a, ea, v6.mul(ax, -1)], [b, eb, ax]]) {
    if (v6.dot(n, v6.sub(P.eye, c)) <= 0) continue;
    s += pth('M' + e.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', o.end || TRACK6.woodL, sw);
    if (o.rings !== false) for (const k of [.66, .33]) s += pth('M' + ring6(c, u, v, r * k, 24).map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', 'none', sw * .5, '#a87a42');
  }
  return s;
}
// A line through points in 3D (a rope), with a dark edge.
function rope6(P, pts, w, col = TRACK6.rope) {
  const d = 'M' + pts.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L');
  const k = P.px(pts[0]) * w;
  return pth(d, 'none', f(Math.max(1.4, k + 1.6)), SEPIA) + pth(d, 'none', f(Math.max(.8, k)), col);
}

// Cut a flat shape where it passes behind the camera, so a big piece of
// ground that runs past the camera still draws the right way round.
function clipNear6(P, pts, near = .3) {
  const d = p => v6.dot(v6.sub(p, P.eye), P.fw) - near, out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], da = d(a), db = d(b);
    if (da >= 0) out.push(a);
    if ((da >= 0) !== (db >= 0)) out.push(v6.add(a, v6.mul(v6.sub(b, a), da / (da - db))));
  }
  return out;
}
// The ground round the incline, for a view through camera P: the valley
// floor at the foot, the slope, and the flat top meadow behind the head.
// o.slope, o.meadow, o.valley: their colours; o.W: how far they reach either
// side of the track (80 m).
function inclineHill6(P, L, o = {}) {
  const top = slopePt6(0, L), W = o.W || 80;
  const valley = [[-W, 0, 0], [W, 0, 0], [W, 0, -160], [-W, 0, -160]];
  const slope = [slopePt6(-W, 0), slopePt6(W, 0), slopePt6(W, L), slopePt6(-W, L)];
  const meadow = [[-W, top[1], top[2]], [W, top[1], top[2]], [W, top[1], top[2] + 60], [-W, top[1], top[2] + 60]];
  const piece = (pts, col) => { const c = clipNear6(P, pts); return c.length > 2 ? poly6(P, c, col, 0, 'none') : ''; };
  const v = piece(valley, o.valley || '#a9c878'), sl = piece(slope, o.slope || '#c9ab78'), m = piece(meadow, o.meadow || '#b6b878');
  // the brow of the slope, a soft line where it meets the meadow
  const bl = clipNear6(P, [slopePt6(-W, L), slopePt6(W, L), slopePt6(W, L)]);
  let brow = '';
  if (P.eye[1] > top[1] && bl.length > 1) { const a = P(bl[0]), b = P(bl[1]); brow = ln(a[0], a[1], b[0], b[1], '#8a6a3c', 1.4); }
  return P.eye[2] > top[2] ? v + sl + m + brow : v + m + sl;
}

/* ---------- the parts of the head ---------- */
// The head of the incline, in the model: where the drum's middle is.
function drumAt6(L) {
  const top = slopePt6(0, L);
  return [0, top[1] + INC6.drumUp, top[2] + INC6.drumBack];
}
// The rope round the drum: a helix from the top of the drum over the left
// track to the bottom of it over the right track. Only the part facing the
// camera is drawn. part: 'back' (the far side, drawn before the drum) is
// never needed, as the drum hides it.
function drumCoil6(P, D, w) {
  const [x0, x1] = INC6.tracks, n = 140, end = (INC6.turns) * Math.PI * 2;
  let s = '', run = [];
  const flush = () => { if (run.length > 1) s += rope6(P, run, w); run = []; };
  for (let i = 0; i <= n; i++) {
    const t = i / n, phi = t * end, x = x0 + (x1 - x0) * t;
    const p = [x, D[1] + Math.cos(phi) * (INC6.drumR + w * .5), D[2] + Math.sin(phi) * (INC6.drumR + w * .5)];
    const nrm = [0, Math.cos(phi), Math.sin(phi)];
    if (v6.dot(nrm, v6.sub(P.eye, p)) > 0) run.push(p); else flush();
  }
  flush();
  return s;
}
// One A-shaped trestle at X, holding the drum's axle.
function trestle6(P, X, D, L) {
  const g0 = slopePt6(X, L).map((v, i) => i === 0 ? X : v);
  const ground = g0[1];
  const feet = [[X, ground - .25, D[2] - 1.1], [X, ground + .1, D[2] + 1.0]];
  const apex = [X, D[1] + .3, D[2]];
  let s = '';
  const beam = (a, b, wdt) => { const ax = v6.norm(v6.sub(b, a)), m = v6.mul(v6.add(a, b), .5), he = [Math.hypot(...v6.sub(b, a)) / 2, wdt, wdt]; const side = v6.norm(v6.cross(ax, [1, 0, 0])); return box6(P, m, [ax, [1, 0, 0], side], he, TRACK6.wood, { dark: TRACK6.woodD, top: TRACK6.woodL }); };
  for (const ft of feet) s += beam(ft, apex, .1);
  s += beam([X, (feet[0][1] + apex[1]) / 2 - .1, (feet[0][2] + apex[2]) / 2 - .02], [X, (feet[1][1] + apex[1]) / 2 - .1, (feet[1][2] + apex[2]) / 2 + .02], .07);
  // the bearing block the axle turns in
  s += box6(P, [X, D[1], D[2]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [.16, .16, .22], '#8a6038', { top: TRACK6.woodL, dark: '#6b4a2e' });
  return s;
}
// The ring of teeth on the axle, and the wooden pawl that drops into them.
// The pawl rocks on a pin, so it can be turned over to hold the drum the
// other way, for the next load up the other track.
function ratchet6(P, D) {
  const c = [INC6.ratchetX, D[1], D[2]], R = INC6.ratchetR, n = 16, u = [0, 1, 0], v = [0, 0, 1];
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, da = Math.PI * 2 / n;
    for (const [aa, rr] of [[a, R * .84], [a + da * .2, R], [a + da * .5, R], [a + da * .7, R * .84]]) pts.push(v6.add(c, v6.add(v6.mul(u, Math.cos(aa) * rr), v6.mul(v, Math.sin(aa) * rr))));
  }
  const sw = ink6(P, c);
  let s = cyl6(P, [c[0] - .06, c[1], c[2]], [c[0] + .06, c[1], c[2]], R * .84, '#8a6038', { noShine: true, rings: false });
  s += pth('M' + pts.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', '#a8783e', sw);
  s += pth('M' + ring6(c, u, v, R * .3, 20).map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', '#6b4a2e', sw * .7);
  // the pawl: a wooden bar on a pin, held out from the trestle's bearing on
  // a short arm, its downhill end dropped between the teeth
  const pin = [c[0] + .02, c[1] + R * 1.25, c[2] - R * .05];
  const tip = [c[0] + .02, c[1] + R * .9, c[2] - R * .62], tail = [c[0] + .02, c[1] + R * 1.42, c[2] + R * .62];
  s += box6(P, [(INC6.trestleX[1] + c[0]) / 2 + .02, pin[1], pin[2]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [Math.abs(c[0] - INC6.trestleX[1]) / 2 + .06, .06, .06], '#8a6038', { top: TRACK6.woodL, dark: '#6b4a2e' });
  s += rope6(P, [tail, pin, tip], .15, TRACK6.woodL);
  const q = P(pin);
  return s + circ(q[0], q[1], Math.max(1.5, P.px(pin) * .05), '#3a2617', 0, 'none');
}
// The winding wheel on the drum's right end: a rim, eight spokes, a hub,
// and a handle sticking out from the rim at every spoke.
function windingWheel6(P, D, o = {}) {
  const R = INC6.wheelR, c = [INC6.wheelX, D[1], D[2]], u = [0, 1, 0], v = [0, 0, 1], th = .08;
  const rot = o.turn || 0, sw = ink6(P, c);
  const flat = (cc, r, k = 40) => 'M' + ring6(cc, u, v, r, k, rot).map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z';
  const out = Math.sign(INC6.wheelX), back = [c[0] - out * th, c[1], c[2]], front = [c[0] + out * th, c[1], c[2]];
  let s = pth(flat(back, R) + flat(back, R * .86), '#8a6038', sw, INK, { 'fill-rule': 'evenodd' });
  // spokes
  for (let i = 0; i < 8; i++) {
    const a = rot + i / 8 * Math.PI * 2, dir = v6.add(v6.mul(u, Math.cos(a)), v6.mul(v, Math.sin(a)));
    const p0 = v6.add(c, v6.mul(dir, R * .18)), p1 = v6.add(c, v6.mul(dir, R * .9));
    s += rope6(P, [p0, p1], .07, '#c49a62');
  }
  s += pth(flat(front, R) + flat(front, R * .86), TRACK6.woodL, sw, INK, { 'fill-rule': 'evenodd' });
  s += pth(flat(front, R * .2, 20), '#a8783e', sw) + pth(flat([front[0] + out * .02, c[1], c[2]], R * .07, 12), INK, 0, 'none');
  // the handles, standing out from the rim towards the winder
  for (let i = 0; i < 8; i++) {
    const a = rot + (i + .5) / 8 * Math.PI * 2, dir = v6.add(v6.mul(u, Math.cos(a)), v6.mul(v, Math.sin(a)));
    const p0 = v6.add(front, v6.mul(dir, R * .93));
    s += rope6(P, [p0, v6.add(p0, [Math.sign(INC6.wheelX) * .34, 0, 0])], .07, '#b08758');
  }
  return s;
}
// A cart on one of the tracks: side 0 (left) or 1 (right), s up the track.
// full: heaped with grain sacks (marked with the town's wheat sheaf).
function cart6(P, side, s, full) {
  const X = INC6.tracks[side], A = SLOPE6.along, O = SLOPE6.out, C = [1, 0, 0];
  const at = (dx, ds, dh) => slopePt6(X + dx, s + ds, dh);
  const railTop = .34;
  let out = '';
  const wheels = [];
  for (const ds of [-.5, .5]) for (const dx of [-INC6.gauge, INC6.gauge]) wheels.push([dx, ds]);
  const bedC = at(0, 0, railTop + .22);
  const wheel = ([dx, ds]) => {
    const c = at(dx, ds, railTop), rr = .2;
    const pts = ring6(c, A, O, rr, 20);
    return pth('M' + pts.map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', '#5a4a3a', ink6(P, c), INK) + pth('M' + ring6(c, A, O, rr * .4, 12).map(p => { const q = P(p); return `${f(q[0])} ${f(q[1])}`; }).join(' L') + 'Z', '#8a7a6a', ink6(P, c) * .6, INK);
  };
  // far wheels, the box, near wheels
  const near = w => Math.sign(w[0]) === Math.sign(P.eye[0] - X);
  wheels.filter(w => !near(w)).forEach(w => out += wheel(w));
  const boardC = at(0, -.82, railTop + .5), bedBehind = v6.dot(v6.sub(boardC, bedC), v6.sub(P.eye, bedC)) < 0;
  const board = box6(P, boardC, [A, C, O], [.05, .52, .42], '#9a6c3e', { top: TRACK6.woodL, dark: '#6b4a2e' });
  if (bedBehind) out += board;
  out += box6(P, bedC, [A, C, O], [.8, .5, .16], '#8a6038', { top: '#5a3a1e', dark: '#6b4a2e', hatch: true });
  if (full) {
    const sacks = [[-.3, -.45], [-.3, .05], [-.3, .5], [.3, -.45], [.3, .05], [.3, .5], [0, -.2], [0, .3]];
    const lifted = [0, 0, 0, 0, 0, 0, .34, .34];
    const list = sacks.map(([dx, ds], i) => { const p = at(dx, ds, railTop + .38 + lifted[i]); return [p, P(p)]; }).sort((a, b) => b[1][2] - a[1][2]);
    for (const [p, q] of list) { const k = P.px(p) * .5 / 40; out += g(`translate(${f(q[0])},${f(q[1])}) scale(${f(k * 1000) / 1000})`, grainSack(40, 46, '#dcc79c', 'sheaf')); }
  }
  if (!bedBehind) out += board;
  wheels.filter(near).forEach(w => out += wheel(w));
  // the ring the rope is tied to, at the uphill end
  const ring = P(at(0, .84, railTop + .16));
  out += circ(ring[0], ring[1], Math.max(1.2, P.px(bedC) * .06), 'none', Math.max(1, P.px(bedC) * .025), '#4a4038');
  return out;
}

/* ---------- the whole incline ---------- */
// The incline seen through a camera P (cam6), L metres long.
// o.carts: [s of the left cart, s of the right cart] up the track
// o.full: 'L' or 'R', the cart heaped with sacks
// o.ground: the colour of the bed under the tracks (or none)
// o.from: the first metre of track to draw (for a view of just the top)
// o.turn: how far round the wheel is turned (radians), for a tap
// While it is being built (page 2): o.railsTo, o.sleepersTo (how far up
// the rails and the cross-pieces are laid) and o.head: 'trestles' (only
// the trestles stand; no drum, wheel or rope yet).
// For taps: o.wrapWheel(svg) wraps the wheel; o.wheelFrames: the wheel
// drawn that many times, a little further round each time, each in a
// <g class="wheelfN">, for a tap to step through; o.wrapCart(side, svg, s)
// wraps each cart (and can add a rider).
function inclineModel6(P, L, o = {}) {
  const T = INC6.tracks, g0 = INC6.gauge, from = o.from || 0, D = drumAt6(L);
  const carts = o.carts || [L * .5 - .9, L * .5 + .9];
  const railsTo = o.railsTo === undefined ? L : o.railsTo, sleepersTo = o.sleepersTo === undefined ? L : o.sleepersTo, built = o.head !== 'trestles';
  let s = '';
  // the bed of trodden earth the tracks lie on
  if (o.ground !== 'none') s += poly6(P, [slopePt6(-2.5, from), slopePt6(2.5, from), slopePt6(2.5, L + .4), slopePt6(-2.5, L + .4)], o.ground || TRACK6.bed, ink6(P, slopePt6(0, L)) * .6, TRACK6.bedEdge);
  // the cross-pieces, far ones first
  const sleepers = [];
  for (let k = Math.ceil(from / INC6.sleeperGap); k * INC6.sleeperGap <= Math.min(L, sleepersTo); k++) sleepers.push(k * INC6.sleeperGap);
  sleepers.sort((a, b) => P(slopePt6(0, b))[2] - P(slopePt6(0, a))[2]);
  const A = SLOPE6.along, O = SLOPE6.out, C = [1, 0, 0];
  for (const ss of sleepers) s += box6(P, slopePt6(0, ss, .07), [A, C, O], [.13, 2.25, .07], '#9a7446', { top: '#b8925a', dark: '#7a5a34' });
  // the rollers the rope runs on, between the rails
  for (const ss of sleepers) if (Math.round(ss / INC6.sleeperGap) % 3 === 1 && ss < L - 2 && ss < railsTo) for (const X of T) s += cyl6(P, slopePt6(X - .22, ss, .2), slopePt6(X + .22, ss, .2), .07, '#c49a62', { rings: false, noShine: true });
  // the rails, the far track first
  const order = T.slice().sort((a, b) => Math.abs(P.eye[0] - b) - Math.abs(P.eye[0] - a));
  for (const X of order) for (const dx of [-g0, g0].sort((a, b) => Math.abs(P.eye[0] - X - b) - Math.abs(P.eye[0] - X - a))) {
    if (railsTo > from) s += box6(P, slopePt6(X + dx, (from + railsTo) / 2, .24), [A, C, O], [(railsTo - from) / 2, .1, .1], '#a8783e', { top: '#c89a5a', dark: '#7a5230' });
  }
  // the ropes: from the top of the drum down the left track, and from under
  // it down the right track, lying on the rollers, to each cart
  const legs = [];
  for (const side of [0, 1]) {
    const X = T[side], cs = carts[side];
    const fromDrum = side === 0 ? [X, D[1] + INC6.drumR + .03, D[2]] : [X, D[1] - INC6.drumR - .03, D[2]];
    const pts = [fromDrum, slopePt6(X, Math.max(cs + .84, L - 2.6), .28), slopePt6(X, cs + .84, .5)];
    legs.push(rope6(P, pts, .07));
  }
  // the carts, far ones first
  const cartList = [0, 1].map(side => [side, carts[side], P(slopePt6(T[side], carts[side]))[2]]).sort((a, b) => b[2] - a[2]);
  const behind = P.eye[2] > D[2];
  if (behind && built) s += legs.join('');
  for (const [side, cs] of cartList) if (cs >= from - 1 && cs <= L) { const c = cart6(P, side, cs, o.full === (side ? 'R' : 'L')); s += o.wrapCart ? o.wrapCart(side, c, cs) : c; }
  // the head: the far trestle, the drum and its rope, the near trestle, the
  // teeth and the pawl, then the wheel
  const [tl, tr] = INC6.trestleX.slice().sort((a, b) => Math.abs(P.eye[0] - b) - Math.abs(P.eye[0] - a));
  const wheelNear = Math.sign(P.eye[0]) === Math.sign(INC6.wheelX);
  s += trestle6(P, tl, D, L);
  if (!built) return s + trestle6(P, tr, D, L);
  let wheel = windingWheel6(P, D, o);
  if (o.wheelFrames) { wheel = ''; for (let i = 0; i < o.wheelFrames; i++) wheel += `<g class="wheelf${i}">${windingWheel6(P, D, { turn: (o.turn || 0) + i * Math.PI / 4 / o.wheelFrames })}</g>`; }
  if (o.wrapWheel) wheel = o.wrapWheel(wheel);
  if (!wheelNear) s += wheel + ratchet6(P, D);
  s += cyl6(P, [INC6.trestleX[0] - .2, D[1], D[2]], [INC6.wheelX + Math.sign(INC6.wheelX) * .12, D[1], D[2]], .1, '#5a3a1e', { rings: false, noShine: true });
  s += cyl6(P, [-INC6.drumHalf, D[1], D[2]], [INC6.drumHalf, D[1], D[2]], INC6.drumR, '#a8783e', { end: '#d9b47c' });
  s += drumCoil6(P, D, .07);
  if (!behind) s += legs.join('');
  s += trestle6(P, tr, D, L);
  if (wheelNear) s += ratchet6(P, D) + wheel;
  return s;
}

// The cameras the pages need, for a picture 1200 x 800.
//   slope: from low on the slope, the track running from bottom left to top
//          right (page 2), the whole incline small
//   head:  three-quarter view of the top, close: the drum, the rope and the
//          wheel big, from the left-hand side (the track sheet)
//   wheel: the wheel, the teeth and the pawl, close (the track sheet)
//   top:   from the top meadow, a little up the mountain behind the wheel,
//          looking down the track (page 3)
//   side:  the head and the top of the track from the right-hand side,
//          tipped towards us (page 2's second picture)
//   carts: low beside the track, the two carts close (the track sheet)
function inclineCam6(view, L = 40) {
  const D = drumAt6(L), top = slopePt6(0, L);
  if (view === 'head') return cam6([-4.6, D[1] + 2.1, D[2] - 5.4], [.5, D[1] - .7, D[2] - 1.3], 640, 600, 330);
  if (view === 'wheel') return cam6([6.4, D[1] + 1.3, D[2] - 3.6], [2.2, D[1] - .1, D[2] - .2], 760, 600, 400);
  if (view === 'top') return cam6([1.2, top[1] + 4.8, D[2] + 3], slopePt6(-.5, L * .42, 0), 580, 600, 300);
  if (view === 'side') return cam6([14, D[1] + 4, D[2] - 9], [-.5, D[1] - 3.6, D[2] - 6.4], 900, 600, 400);
  if (view === 'carts') return cam6(slopePt6(5.2, 1.6, 2.6), slopePt6(-.2, 7.2, 0), 900, 600, 420);
  return cam6(slopePt6(17, 4, 4.5), slopePt6(-1, L * .55, -1), 980, 600, 430);
}
// The incline in a view (above), L long. Options as inclineModel6.
function incline6(o = {}) {
  const L = o.L || 40, P = inclineCam6(o.view || 'slope', L);
  return inclineModel6(P, L, o);
}
