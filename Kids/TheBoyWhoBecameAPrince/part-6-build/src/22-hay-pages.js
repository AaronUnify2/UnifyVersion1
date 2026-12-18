/* =====================================================================
   PART SIX · PAGES 4 AND 5: THE HAY BLANKET, AND THE RAIN SOAKS IN
   Page 4 is drawn through the incline's camera (11-incline.js), standing
   halfway up the cut, so the people, the hay and the long shadows all lie
   on one slope.
   ===================================================================== */

/* ---------- page 4: tucked in under a blanket of hay ---------- */
// Halfway up the cut, looking across the slope in the late gold light:
// uphill is on the left, downhill on the right. The hay has been spread
// from the top down to just below where we stand, so it lies on the left
// like a quilt with its edge turned down, and the lower slope on the right
// is still bare. The prince sows the bare ground ahead of the hay; the
// woodcutters fork the hay over it. The valley far below on the right, and
// the sun going down over it.
const S64 = { top: 250, at: 125, X: -70 };  // the cut's length up the slope (m); where we stand: up it, and across
// The hay's lower edge, a little below where we stand: s up the slope at X.
function edge64(X) { return S64.at - 1.7 + Math.sin(X * .3) * .14 + Math.sin(X * 1.1 + 1) * .06; }
const CAM64 = () => { const E = slopePt6(S64.X, S64.at, 1.6), a = 14 * Math.PI / 180; return cam6(E, [E[0] + Math.cos(a) * 10, E[1] - 1.1, E[2] - Math.sin(a) * 10], 720, 600, 380); };
// Towards the sun: low in the sky, over the valley, ahead and to the right.
const SUN64 = v6.norm([Math.cos(.1) * Math.cos(.85), Math.sin(.1), -Math.cos(.1) * Math.sin(.85)]);
// A point on the slope a little in front of where we stand: dX ahead of
// us, ds up (or down) the slope from us, h above the ground.
const at64 = (dX, ds, h = 0) => slopePt6(S64.X + dX, S64.at + ds, h);
// Where a point of the model is on screen, and whether it is in the picture.
const onPic64 = (q, pad = 40) => q[2] > .5 && q[0] > -pad && q[0] < 1200 + pad && q[1] > -pad && q[1] < 800 + pad;

// The long shadow of something h tall and w wide standing at p on the
// slope, cast by the low sun: a soft dark tongue on the ground, rounded at
// its end.
function shadow64(P, p, h, w, op = .26) {
  const n = SLOPE6.out, t = h * n[1] / v6.dot(n, SUN64);
  const tip = v6.add(p, v6.add([0, h, 0], v6.mul(SUN64, -t)));
  const along = v6.norm(v6.sub(tip, p)), side = v6.norm(v6.cross(n, along));
  const pts = [v6.add(p, v6.mul(side, w / 2))];
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + i / 8 * Math.PI, r = w * .36;
    pts.push(v6.add(tip, v6.add(v6.mul(side, Math.sin(a) * -r + 0), v6.mul(along, Math.cos(a) * r))));
  }
  pts.push(v6.add(p, v6.mul(side, -w / 2)));
  const c = clipNear6(P, pts);
  return c.length > 2 ? poly6(P, c, 'url(#shadow64)', 0, 'none', { opacity: op / .26 }) : '';
}

// The valley far below, in the gold haze: fields that grow as they go
// away, hedgerow trees, and the far hills on the edge of the world.
function valley64(P) {
  const r = rng(641), haze = '#e9c98f';
  const flat = (pts, col, w, ink) => { const c = clipNear6(P, pts); return c.length > 2 ? poly6(P, c, col, w, ink) : ''; };
  let s = flat([[-4000, 0, -4], [6000, 0, -4], [6000, 0, -6000], [-4000, 0, -6000]], haze, 0, 'none');
  const cols = ['#c4a463', '#a9a96a', '#cfae6e', '#9da363', '#b98f58', '#c9b47a'];
  const trees = [];
  let z = -10;
  for (let j = 0; j < 16; j++) {
    const d = 40 * Math.pow(1.22, j), wd = 70 * Math.pow(1.2, j), fade = Math.min(.85, .25 + j / 18);
    for (let x = -300 + (r() - .5) * wd; x < 2600; x += wd * (.8 + r() * .4)) {
      const w = wd * (.85 + r() * .3), dd = d * (.85 + r() * .2);
      const col = mix6(cols[Math.floor(r() * cols.length)], haze, fade);
      s += flat([[x, 0, z], [x + w, 0, z], [x + w, 0, z - dd], [x, 0, z - dd]], col, .7, mix6('#7a6a44', haze, fade));
      if (r() < .45) trees.push([x + (r() < .5 ? 0 : w), z - r() * dd, fade]);
    }
    z -= d;
  }
  trees.sort((a, b) => P([b[0], 0, b[1]])[2] - P([a[0], 0, a[1]])[2]).forEach(([x, z, fade], i) => {
    const q = P([x, 0, z]), h = P.px([x, 0, z]) * 9;
    if (onPic64(q) && h > 2.5) s += farTree(q[0], q[1], h, mix6(['#b07a3a', '#9a8a40', '#c2913e', '#a86a34'][i % 4], haze, fade));
  });
  return s;
}

// The track, far across the slope: its rails and cross-pieces running from
// the foot up to the top meadow, and a cart of hay bales on its way up.
function farTrack64(P) {
  let rails = '', sleepers = '';
  for (const t of INC6.tracks) for (const g0 of [-INC6.gauge, INC6.gauge]) {
    const pts = []; for (let s = 0; s <= S64.top; s += 5) pts.push(P(slopePt6(t + g0, s, .1)));
    rails += 'M' + pts.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
  }
  for (let s = 0; s <= S64.top; s += INC6.sleeperGap) { const a = P(slopePt6(-1.95, s, .05)), b = P(slopePt6(1.95, s, .05)); sleepers += `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`; }
  const k = P.px(slopePt6(0, S64.at));
  let s = pth(sleepers, 'none', Math.max(1, k * .2), '#7a5a34') + pth(rails, 'none', Math.max(1, k * .09), '#5a3d27');
  // the cart, with three bales on it
  const c = slopePt6(INC6.tracks[0], S64.at + 14, .5), q = P(c), w = P.px(c) * 1.5;
  s += rct(q[0] - w / 2, q[1] - w * .3, w, w * .32, '#7a5636', 1, INK) + rct(q[0] - w * .45, q[1] - w * .62, w * .42, w * .34, '#e4c36a', .8, '#8a6a2a') + rct(q[0] + w * .02, q[1] - w * .62, w * .42, w * .34, '#e4c36a', .8, '#8a6a2a') + rct(q[0] - w * .22, q[1] - w * .92, w * .42, w * .32, '#f0d47e', .8, '#8a6a2a');
  return s;
}

// The old firs that were never cut, along the top of the cut, far ones
// first, and the forest floor under them.
function topFirs64(P) {
  const r = rng(642), list = [];
  let s = '';
  const band = clipNear6(P, [slopePt6(-600, S64.top), slopePt6(3000, S64.top), slopePt6(3000, S64.top + 80), slopePt6(-600, S64.top + 80)]);
  if (band.length > 2) s += poly6(P, band, '#4d5e3e', 0, 'none');
  for (let i = 0; i < 260; i++) list.push([-200 + Math.pow(r(), 1.6) * 2400, S64.top + 1 + r() * 40, 14 + r() * 9]);
  list.sort((a, b) => P(slopePt6(b[0], b[1]))[2] - P(slopePt6(a[0], a[1]))[2]);
  for (const [X, ss, h] of list) { const p = slopePt6(X, ss), q = P(p); if (onPic64(q, 80) && P.px(p) * h > 4) s += fir(q[0], q[1], P.px(p) * h); }
  return s;
}

// Things scattered on the slope, far ones first: each kind of spot gets
// a jittered grid in (dX ahead, ds up the slope) that spreads out as it
// goes away, so it looks even on the page. fn(p, q, k, r) draws one; k is
// the pixels in a metre there.
function scatter64(P, seed, d0, d1, s0, s1, gap, fn) {
  const r = rng(seed), out = [];
  for (let dX = d0; dX < d1; dX += gap * (.6 + dX * .14)) {
    const step = gap * (.6 + dX * .14);
    for (let ds = s0(dX) ; ds < s1(dX); ds += step) {
      const p = at64(dX + (r() - .5) * step, ds + (r() - .5) * step * .8), q = P(p);
      if (onPic64(q)) out.push([p, q, P.px(p), r()]);
    }
  }
  out.sort((a, b) => b[1][2] - a[1][2]);
  return out.map(([p, q, k, v]) => fn(p, q, k, v)).join('');
}

function p6Page4(P = CAM64()) {
  // the horizon: where a far point straight ahead, at eye height, falls
  const fl = Math.hypot(P.fw[0], P.fw[2]), hz = P([P.eye[0] + P.fw[0] / fl * 9000, P.eye[1], P.eye[2] + P.fw[2] / fl * 9000])[1];
  const sun = P(v6.add(P.eye, v6.mul(SUN64, 5000)));
  let s = `<linearGradient id="sky64" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9b8c6"/><stop offset=".55" stop-color="#efd2a2"/><stop offset="1" stop-color="#f7c47e"/></linearGradient>`;
  s += `<radialGradient id="sun64" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8"/><stop offset=".18" stop-color="#ffe7a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>`;
  s += rct(-10, -10, 1220, hz + 40, 'url(#sky64)', 0, 'none');
  s += circ(sun[0], sun[1], 260, 'url(#sun64)', 0, 'none') + circ(sun[0], sun[1], 30, '#fff4cf', 0, 'none');
  s += shade6(cloud(260, 120, 110) + cloud(760, 70, 80), '#f4b48a', .3);
  // rooks flying home to the old wood for the night
  for (const [x, y, w, up] of [[700, 170, 22, 0], [742, 152, 18, 1], [668, 140, 16, 1], [780, 186, 14, 0], [620, 196, 15, 0], [560, 120, 12, 1]]) s += birdFar6(x, y, w, up);
  // the far hills, lilac in the evening
  s += pth(`M-10 ${f(hz + 6)} C200 ${f(hz - 24)} 420 ${f(hz - 8)} 640 ${f(hz - 22)} C840 ${f(hz - 34)} 1020 ${f(hz - 10)} 1210 ${f(hz - 20)} L1210 ${f(hz + 30)} L-10 ${f(hz + 30)}Z`, '#c4a9a8', 1.6, '#9a8090');
  s += valley64(P);
  s += `<linearGradient id="haze64" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dcae" stop-opacity=".8"/><stop offset="1" stop-color="#f6dcae" stop-opacity=".15"/></linearGradient>`;
  s += rct(-10, hz - 2, 1220, 812 - hz, 'url(#haze64)', 0, 'none');
  // the slope: the forest above the cut, then the bare ground, then the hay
  // laid over its upper half down to just below us
  s += topFirs64(P);
  // the long shadows all fall to the left, darkest at the feet (right)
  s += `<linearGradient id="shadow64" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#4a2e3a" stop-opacity=".34"/><stop offset=".7" stop-color="#4a2e3a" stop-opacity=".14"/><stop offset="1" stop-color="#4a2e3a" stop-opacity=".04"/></linearGradient>`;
  const piece = (pts, col, extra = {}) => { const c = clipNear6(P, pts); return c.length > 2 ? poly6(P, c, col, 0, 'none', extra) : ''; };
  const W0 = S64.X - 300, W1 = 4000, edge = [];
  for (let X = W1; X > W0; X -= X > S64.X + 60 ? 60 : X > S64.X + 20 ? 2 : .4) edge.push(slopePt6(X, edge64(X)));
  const barePts = [slopePt6(W0, 0), slopePt6(W1, 0)].concat(edge), hayPts = [slopePt6(W0, S64.top), slopePt6(W1, S64.top)].concat(edge);
  // the bare earth: a cool dark brown, lighter and hazier where it falls
  // away down the slope towards the valley, richer near us
  { const a = P(at64(40, -14)), d = [-.39, .92];
    s += `<linearGradient id="earth64" gradientUnits="userSpaceOnUse" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(a[0] + d[0] * 320)}" y2="${f(a[1] + d[1] * 320)}"><stop offset="0" stop-color="#a08872"/><stop offset=".3" stop-color="#7f5c3e"/><stop offset="1" stop-color="#654430"/></linearGradient>`; }
  s += piece(barePts, 'url(#earth64)');
  s += piece(hayPts, '#e4c35c');
  s += farTrack64(P);
  // the bare ground: rills worn down it by the old rain, running away
  // downhill; clods, crumbs and stones; the stumps of the felled firs
  { const r = rng(646); let d = '';
    for (let i = 0; i < 16; i++) {
      const dX = 2.5 + Math.pow(r(), 1.5) * 50, ph = r() * 6, pts = [];
      for (let ds = 0; ds > -40; ds -= .5) { const X = S64.X + dX + Math.sin(ds * .4 + ph) * .25, p = slopePt6(X, edge64(X) - .5 + ds), q = P(p); if (q[2] > .5) pts.push(q); }
      if (pts.length > 1) d += 'M' + pts.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
    }
    s += pth(d, 'none', 2.4, '#4e3422', { opacity: .45 }); }
  const below = dX => -60, above = dX => edge64(S64.X + dX) - S64.at - .1;
  s += shade6(scatter64(P, 643, 1.2, 160, below, above, .5, (p, q, k, v) => {
    if (k * .3 < 1.4) return '';
    if (v < .025) return stump(q[0], q[1], k * .26);
    if (v < .42) return ell(q[0], q[1], k * .09, k * .045, '#563a26', 0, 'none') + ell(q[0] - k * .02, q[1] - k * .02, k * .05, k * .018, '#9a7652', 0, 'none');
    if (v < .7) { const c = k * .03; return pth(`M${f(q[0])} ${f(q[1])}l.01 0 M${f(q[0] + c * 2)} ${f(q[1] - c)}l.01 0 M${f(q[0] + c)} ${f(q[1] + c)}l.01 0`, 'none', Math.max(1.4, k * .03), '#4a3020', { 'stroke-linecap': 'round' }); }
    if (v < .8) return ell(q[0], q[1], k * .06, k * .04, '#a8a2a0', Math.min(1.2, k * .01), SEPIA);
    return '';
  }), '#4a4860', .1);
  // the hay, in forkfuls, bright straw gold, with stumps poking through;
  // the low sun warms it more than the earth
  s += shade6(scatter64(P, 644, 1.2, 200, dX => edge64(S64.X + dX) - S64.at + .25, dX => 60, .45, (p, q, k, v) => {
    const w = Math.min(k * .55, 60 + k * .12);
    if (w < 3) return '';
    if (v < .03) return ell(q[0], q[1] + k * .02, k * .5, k * .13, '#c9a956', 0, 'none') + stump(q[0], q[1], k * .24) + hayTuft6(q[0] - k * .3, q[1] + k * .03, k * .45, Math.round(q[0])) + hayTuft6(q[0] + k * .32, q[1] + k * .04, k * .4, Math.round(q[1]));
    return hayTuft6(q[0], q[1], w, Math.round(q[0] * 3 + q[1]));
  }), '#ffd040', .14, 1.04);
  s += piece(hayPts, '#ffcf5a', { opacity: .14 });
  // the hay's edge, turned down like the edge of a quilt: a soft roll of
  // forkfuls along it, far ones first
  {
    const xs = [];
    for (let dX = 400; dX > .6; dX -= Math.max(.2, dX * .04)) xs.push(S64.X + dX);
    const line = (ds, h) => xs.map(X => P(slopePt6(X, edge64(X) + ds, typeof h === 'function' ? h(X) : h)));
    // a soft, lumpy roll: higher where each forkful was turned down
    const lump = X => .13 + .09 * Math.abs(Math.sin(X * 2.3)) + .04 * Math.abs(Math.sin(X * 5.1 + 1));
    const top = line(.1, lump), lit = line(.12, X => lump(X) + .01), out = line(-.22, .02), back = line(.45, 0);
    const path = pts => pts.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
    // its shadow on the bare ground, the roll's underside, then its top,
    // lit along its crest
    s += pth('M' + path(line(-.2, 0)) + ' L' + path(line(-.55, 0).reverse()) + 'Z', '#2e1e14', 0, 'none', { opacity: .4 });
    s += pth('M' + path(out) + ' L' + path(top.slice().reverse()) + 'Z', '#c99a3a', 0, 'none');
    s += pth('M' + path(top) + ' L' + path(back.slice().reverse()) + 'Z', '#f2d470', 0, 'none');
    s += pth('M' + path(lit), 'none', 3, '#fff0b4', { opacity: .9 });
    s += pth('M' + path(out), 'none', 2.6, '#3e2a1c');
    let roll = '';
    for (let i = 0; i < xs.length; i += 1) {
      const X = xs[i], p = slopePt6(X, edge64(X) + .05, .1), q = P(p), k = P.px(p);
      if (onPic64(q, 60) && k > 8) roll += hayTuft6(q[0], q[1], k * .5, Math.round(X * 31));
    }
    s += roll;
  }
  // the bales still to be spread, further up, and the plump one by us at
  // the top of the bed, like a pillow; the stump the robin stands on
  for (const [dX, ds, a] of [[24, 9, .2], [25.4, 9.3, -.1], [24.6, 10.4, .1], [17, 7.4, 0]]) {
    const c = at64(dX, ds, .2), A = SLOPE6.along, X = [Math.cos(a), 0, -Math.sin(a) * 0], O = SLOPE6.out;
    s += shadow64(P, at64(dX, ds), .4, 1.1, .2) + box6(P, c, [A, [1, 0, 0], O], [.24, .48, .2], '#e2c36a', { top: '#f0d684', dark: '#c49c48', stroke: '#7a5a2a' });
  }
  { const q = P(PILLOW64), k = P.px(PILLOW64);
    s += shadow64(P, PILLOW64, .5, 1.3, .22) + at3d6(P, PILLOW64, pillowBale64(), 1.1 / 150);
    for (const [dx, w, sd] of [[-.62, .28, 61], [.64, .26, 63]]) s += hayTuft6(q[0] + dx * k, q[1] + k * .04, k * w, sd); }
  { const p = ROBIN_STUMP64, q = P(p), k = P.px(p);
    s += ell(q[0], q[1] + k * .03, k * .5, k * .14, '#c9a956', 0, 'none') + stump(q[0], q[1], k * .26) + hayTuft6(q[0] - k * .34, q[1] + k * .04, k * .5, 51) + hayTuft6(q[0] + k * .36, q[1] + k * .05, k * .45, 52); }
  // the people, far ones first, each with the long shadow of a gold
  // evening; Boots on the bare ground nearest us
  const people = [
    [at64(19, 6.2), cutterAtWork6(CUTTER_YOUNG, 'bale')],
    [at64(13, 2.8), cutterAtWork6(CUTTER_THIN, 'hay')],
    [FORKER64, `<g data-tap="fork64" data-px="${f(P(FORKER64)[0] + 40)}" data-py="${f(P(FORKER64)[1] - 200)}">${rct(-90, -300, 260, 300, 'transparent', 0, 'none')}${cutterAtWork6(CUTTER_BIG, 'hay')}${forkDrift64(CUTTER_BIG)}</g>`],
    [PRINCE64, `<g data-tap="sow64" data-px="${f(P(PRINCE64)[0] + 60)}" data-py="${f(P(PRINCE64)[1] - 200)}">${rct(-90, -240, 220, 240, 'transparent', 0, 'none')}${princeAtWork6('sow', { face: { eyes: 'open', mouth: 'smile' } })}<g class="fan64">${seedFan6(PRINCE_HAND64[0] + 30, PRINCE_HAND64[1] + 10, 1, 150)}</g></g>`]
  ];
  for (const [p] of people) s += shadow64(P, p, 1.7, .42, .2);
  s += shadow64(P, BOOTS64, .45, .4, .24);
  for (const [p, art] of people) s += at3d6(P, p, art);
  // seed lying on the bare ground where he has sown
  { const r = rng(645); let d = '';
    for (let i = 0; i < 160; i++) { const p = at64(3 + r() * 9, -1.9 - r() * 2.4), q = P(p); if (onPic64(q)) d += `M${f(q[0])} ${f(q[1])}l.01 0`; }
    s += pth(d, 'none', 3.2, '#efd27e', { 'stroke-linecap': 'round' }); }
  s += bootsGag64(P);
  // the warm light of the low sun over all of it
  s += `<radialGradient id="glow64" gradientUnits="userSpaceOnUse" cx="${f(sun[0])}" cy="${f(sun[1])}" r="1100"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".22"/><stop offset=".6" stop-color="#ffb860" stop-opacity=".07"/><stop offset="1" stop-color="#c0703a" stop-opacity=".04"/></radialGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#glow64)', 0, 'none', { 'pointer-events': 'none' });
  return s;
}
// Where they all are on the slope.
const PRINCE64 = at64(4.9, -2.5), FORKER64 = at64(8.4, .9), BOOTS64 = at64(4.1, -4.2), PILLOW64 = at64(5, 1.9), ROBIN_STUMP64 = at64(4, .3);
const PRINCE_HAND64 = (() => armAt6(PRINCE_WORK6, 'sow6', 1)[1])();

// The forkful on the end of a woodcutter's fork (cutterAtWork6 'hay'), in
// his own drawing, ready to fly off when he is tapped.
function forkDrift64(who) {
  const [, a] = armAt6(who, 'pitchLow6', -1), [, b] = armAt6(who, 'pitchHigh6', 1);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  const tx = b[0] + ux * 34, ty = b[1] + uy * 34;
  return `<g class="drift64">${hayClump6(tx + 30 * ux + 14 * uy, ty + 30 * uy - 14 * ux, 46)}</g>`;
}
// A big bale, plump as a pillow: its foot at (0, 0), about 1.1 m across.
function pillowBale64() {
  const w = 150, h = 76;
  let s = pth(`M${-w / 2} -8 C${-w / 2 - 6} ${-h * .5} ${-w / 2 + 4} ${-h + 4} ${-w / 2 + 18} ${-h} Q0 ${-h - 12} ${w / 2 - 18} ${-h} C${w / 2 - 4} ${-h + 4} ${w / 2 + 6} ${-h * .5} ${w / 2} -8 Q0 6 ${-w / 2} -8Z`, '#e9c35e', 2.6, '#6a4a22');
  // its shaded underside
  s += pth(`M${-w / 2 + 2} ${-h * .32} Q0 ${-h * .2} ${w / 2 - 2} ${-h * .32} L${w / 2} -8 Q0 6 ${-w / 2} -8Z`, '#c99a42', 0, 'none');
  s += pth(`M${-w / 2 + 10} ${-h + 10} Q0 ${-h - 2} ${w / 2 - 10} ${-h + 10} Q0 ${-h + 24} ${-w / 2 + 10} ${-h + 10}Z`, '#f4dc8e', 0, 'none');
  const r = rng(646); let d = '';
  for (let i = 0; i < 30; i++) { const x = -w * .42 + r() * w * .84, y = -h * .85 + r() * h * .75, a = (r() - .5) * .8, l = 8 + r() * 8; d += `M${f(x)} ${f(y)} l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`; }
  s += pth(d, 'none', 1.4, '#b08a3a');
  // the twine, pulled in a little, so it puffs between
  for (const x of [-w * .22, w * .22]) s += pth(`M${f(x)} -3 Q${f(x + 4)} ${-h * .5} ${f(x)} ${-h - 4}`, 'none', 3, '#7a5a30');
  // a dent in the middle, where a head would go
  s += pth(`M${-w * .1} ${-h - 4} Q0 ${-h + 8} ${w * .1} ${-h - 4}`, 'none', 2, '#b08a3a');
  return s;
}
// A shaggy little heap of hay, w across: its foot's middle at (0, 0).
function hayHeap64(w) {
  const h = w * .7, r = rng(647);
  let d = `M${f(-w / 2)} 0`;
  const n = 14;
  for (let i = 1; i <= n; i++) { const a = Math.PI - i / n * Math.PI, x = Math.cos(a) * w / 2, y = -Math.sin(a) * h; const am = Math.PI - (i - .5) / n * Math.PI; d += ` L${f(Math.cos(am) * w * .56)} ${f(-Math.sin(am) * h * 1.1)} L${f(x)} ${f(y)}`; }
  let s = pth(d + 'Z', '#e0bf63', 2.4, '#8a6a2a');
  let st = '';
  for (let i = 0; i < 26; i++) { const y = -6 - r() * h * .85, half = w * .44 * Math.sqrt(1 - Math.pow(-y / h, 2)), x = (r() * 2 - 1) * half, l = 10 + r() * 10, t = x / w + (r() - .5) * .5; st += `M${f(x)} ${f(y)} l${f(t * l)} ${f(l * .9)} `; }
  return s + pth(st, 'none', 1.6, '#a9843a');
}
// A few stalks of straw, for Boots's head.
function strawBits64(x, y, n, seed) {
  const r = rng(seed); let d = '';
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - .5) * 2.2, l = 12 + r() * 12, sx = x + (r() - .5) * 26; d += `M${f(sx)} ${f(y + r() * 6)} l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`; }
  return pth(d, 'none', 4, '#8a6a2a', { 'stroke-linecap': 'round' }) + pth(d, 'none', 2.2, '#f0d27c', { 'stroke-linecap': 'round' });
}

// Boots on the bare ground, watching the woodcutters. Tap him: a forkful
// of hay comes over, flump!, and he is a little hay heap. He pops up with
// straw on his head (…), spits out a stalk (ptoo!), shakes (fft) and sits
// back as before. All of it in his own drawing, each piece shown in turn
// by the styles (style.css, page 4).
function bootsGag64(P) {
  const q = P(BOOTS64), k = P.px(BOOTS64) * M6 * 1.05;
  const cat = bootsCat('sit', { boots: true, eyes: 'upRight' });
  let inner = `<g class="cat64">${g('scale(-1,1)', cat)}</g>`;
  // popped up: straw on his head, a stalk in his mouth, eyes wide
  inner += `<g class="up64">${g('scale(-1,1)', bootsCat('sit', { boots: true, eyes: 'wide' }))}<g class="straw64">${strawBits64(0, -98, 7, 648)}</g><g class="stalk64">${pth('M2 -62 l26 6', 'none', 4.4, '#8a6a2a', { 'stroke-linecap': 'round' }) + pth('M2 -62 l26 6', 'none', 2.4, '#f0d27c', { 'stroke-linecap': 'round' })}</g></g>`;
  inner += `<g class="bits64">${hayTuft6(-34, 2, 50, 649) + hayTuft6(36, 3, 46, 650)}</g>`;
  inner += `<g class="heap64">${hayHeap64(150)}</g>`;
  inner += `<g class="fall64">${hayClump6(0, -60, 120)}</g>`;
  return `<g data-tap="boots64" data-px="${f(q[0])}" data-py="${f(q[1] - 130 * k)}">${rct(q[0] - 60 * k - 10, q[1] - 120 * k - 10, 120 * k + 20, 130 * k + 20, 'transparent', 0, 'none')}${g(`translate(${f(q[0])},${f(q[1])}) scale(${f(k)})`, inner)}</g>`;
}

// The robin stands on the stump in the hay.
const ROBIN64 = (() => { const P = CAM64(), p = ROBIN_STUMP64, q = P(p), k = P.px(p); return [Math.round(q[0] - 4), Math.round(q[1] - k * .26 * .9 - 22 * .9), .9, false]; })();
function tapSow64(c) {
  c.once(c.el, 'sowing64', 1400);
  c.pop(+c.el.dataset.px + 40, +c.el.dataset.py, 'swish!', 30);
}
function tapFork64(c) {
  c.once(c.el, 'tossing64', 2400);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'hup!', 32);
}
// Boots's gag: about five seconds; a tap while it plays is ignored.
function tapBoots64(c) {
  if (c.el.classList.contains('flump64')) return;
  c.once(c.el, 'flump64', 5000);
  const x = +c.el.dataset.px, y = +c.el.dataset.py;
  c.pop(x - 30, y + 10, 'flump!', 34, 450);
  c.pop(x, y - 20, '…', 34, 2200);
  c.pop(x + 70, y + 10, 'ptoo!', 30, 2850);
  c.pop(x - 100, y + 20, 'fft, fft', 30, 3650);
}

/* ---------- page 5: this time, it soaked in ---------- */
// The whole mountain under its hay in a soft spring rain, the light silver.
// No mud runs off it: the creek at its foot runs clear over its stones.
// In front, the farmer's field, its swales brimming with clear water and
// their bushes in blossom, and the farmer's family on the nearest bank
// under a sack held up like a roof, smiling up at the rain (in Part Four
// it washed their seed away).
// The field is Part Four's swaleField4, drawn flatter (seen from lower
// down) by FIELD65: y on the page = y in the field × k + dy.
const FIELD65 = { k: .62, dy: 352 };
const fieldY65 = y => y * FIELD65.k + FIELD65.dy;
// Where the family stands, on the bank of the fourth swale: their feet's y
// at x. (The frog sits on the nearest bank, bank 4.)
const bankY65 = (x, j = 3) => fieldY65(swaleAt4(j, x) + SWALES4[j][2] * 1.45);
// A little green frog, sitting, facing left: feet at (0, 0), about 40 long.
function frog65() {
  let s = pth('M-22 -2 C-26 -16 -12 -26 4 -24 C18 -22 24 -12 20 -2 Q0 4 -22 -2Z', '#6fa04a', 2, INK);
  s += pth('M8 -6 C20 -14 26 -4 22 0 L6 0Z', '#5f8a3e', 1.8, INK) + pth('M-14 -2 l-6 2 l8 0Z', '#5f8a3e', 1.4, INK);
  s += circ(-12, -24, 6, '#8ac05e', 1.8, INK) + circ(-13, -25, 2.4, INK, 0, 'none') + circ(-12.4, -25.8, .9, '#ffffff', 0, 'none');
  s += pth('M-24 -12 Q-18 -9 -12 -12', 'none', 1.4, INK) + ell(0, -6, 10, 4, '#d8e8a8', 0, 'none');
  return s;
}
// Rain over all of it: n thin slanting streaks, seeded, in one path.
function rain65(seed, n, len, w, col) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) { const x = r() * 1260 - 30, y = r() * 820 - 20; d += `M${f(x)} ${f(y)}l${f(-len * .26)} ${f(len)}`; }
  return pth(d, 'none', w, col, { 'stroke-linecap': 'round' });
}
// The swales' water, a little higher: the same lines as swaleField4 draws,
// a touch wider and lighter, for the heavier shower.
function swaleBrim65() {
  let s = '';
  for (let j = 0; j < SWALES4.length; j++) { const w = SWALES4[j][2]; s += pth(smooth(swaleLine4(j)), 'none', w * 1.12, '#b9d5e4') + pth(smooth(swaleLine4(j, -w * .1)), 'none', w * .5, '#e6f2f8'); }
  return s;
}
function p6Page5() {
  let s = `<linearGradient id="sky65" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#97a3b3"/><stop offset=".6" stop-color="#c9d0d8"/><stop offset="1" stop-color="#e4e7e8"/></linearGradient>`;
  s += `<radialGradient id="silver65" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".7"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>`;
  s += rct(-10, -10, 1220, 520, 'url(#sky65)', 0, 'none') + ell(930, 170, 380, 200, 'url(#silver65)', 0, 'none');
  // far hills either side, grey-blue in the rain
  s += pth('M-10 470 C120 420 240 400 360 430 L360 500 L-10 500Z', '#9aa6ae', 1.6, '#7a8690') + pth('M840 432 C960 396 1100 404 1210 426 L1210 500 L840 500Z', '#9aa6ae', 1.6, '#7a8690');
  // the mountain under its hay, in the rain, and its sky tap
  s += `<g data-tap="hay65" data-px="600" data-py="360">${mountain6('hay', { light: 'rain', season: 'spring', cx: 600, by: 470, w: 1100 })}<g class="soak65">${soakGlints65()}</g></g>`;
  // soft grey clouds, light with the silver behind them
  s += shade6(rainCloud4(430, 40, 400, 0) + rainCloud4(840, 26, 340, 0) + rainCloud4(110, 96, 210, 0), '#e9edf2', .42);
  s += `<g data-tap="sky65" data-px="600" data-py="120">${rct(-10, -10, 1220, 130, 'transparent', 0, 'none')}</g>`;
  // the meadow at its foot, and the creek running clear over its stones
  s += pth('M-10 462 C200 454 420 468 640 460 C860 452 1040 464 1210 456 L1210 820 L-10 820Z', '#a7c27c', 2, '#78935a');
  const creek = [[356, 466], [312, 476], [250, 476], [180, 486], [100, 490], [30, 498], [-20, 502]];
  s += pth(smooth(creek), 'none', 24, '#5f7f8e') + pth(smooth(creek), 'none', 19, '#b4d8e8') + pth(smooth(creek.map(([x, y]) => [x, y - 2])), 'none', 5, '#eef7fa', { 'stroke-dasharray': '26 18 8 22' });
  for (const [x, y] of [[314, 475], [266, 475], [216, 481], [150, 487], [96, 490], [50, 495]]) s += ell(x, y + 1, 4.4, 2.2, '#8a8f8c', 1, '#5f6466');
  // the farmer's field: green with the new crop, its swales brimming
  s += pth(`M-10 ${f(fieldY65(250))} C300 ${f(fieldY65(226))} 800 ${f(fieldY65(222))} 1210 ${f(fieldY65(246))} L1210 820 L-10 820Z`, '#9dbd68', 2, '#6f8e48');
  s += g(`translate(0,${FIELD65.dy}) scale(1,${FIELD65.k})`, swaleField4({ full: true }) + `<g class="brim65">${swaleBrim65()}</g>` + sproutRows65());
  // splash rings on the water
  { const r = rng(651); let d = '';
    for (let i = 0; i < 46; i++) { const j = Math.floor(r() * 5), x = r() * 1200, y = fieldY65(swaleAt4(j, x)), w = 3 + j * 2.2; d += `M${f(x - w)} ${f(y)} a${f(w)} ${f(w * .35)} 0 1 0 ${f(w * 2)} 0 a${f(w)} ${f(w * .35)} 0 1 0 ${f(-w * 2)} 0`; }
    s += pth(d, 'none', 1.2, '#f4fafc', { opacity: .8 }); }
  // the bushes on the banks, in blossom now, nearest last
  for (const j of [2, 3]) {
    const k = [.32, .44][j - 2];
    for (let x = 30 + j * 17; x < 1200; x += 120 + j * 40) {
      if (j === 3 && x < 400) continue;
      s += g(`translate(${f(x)},${f(fieldY65(swaleAt4(j, x) + SWALES4[j][2] * 1.3))}) scale(${k})`, bankBush4({ seed: x + j }).replace(/#c8392f/g, '#fbf1f4'));
    }
  }
  // the robin's bush, a big one, with the robin under it out of the rain
  { const x = ROBIN_BUSH65; s += g(`translate(${x},${f(fieldY65(swaleAt4(3, x) + SWALES4[3][2] * 1.3))}) scale(.78)`, bankBush4({ seed: 31 }).replace(/#c8392f/g, '#fbf1f4')); }
  // the frog on the bank, by the swale it will jump into
  { const [fx, fy] = FROG65, wx = fx - 84, wy = fieldY65(swaleAt4(3, wx));
    s += `<g data-tap="swale65" data-px="${fx - 40}" data-py="${f(fy - 60)}">${rct(fx - 140, fy - 70, 200, 96, 'transparent', 0, 'none')}<g class="rings65">${[0, 1, 2].map(i => ell(wx, wy, 14 + i * 12, 4.4 + i * 3.6, 'none', 2, '#f4fafc', { class: 'ring65', style: `animation-delay:${i * 180}ms` })).join('')}</g><g class="frog65" style="--jx:${f(wx - fx)}px;--jy:${f(wy - fy)}px">${g(`translate(${fx},${f(fy)}) scale(1.15)`, frog65())}</g></g>`; }
  // the family under their sack, on the nearest bank
  s += family65();
  // the rain, and a heavier shower waiting
  s += rain65(652, 230, 22, 1.3, 'rgba(240,246,252,.6)');
  s += `<g class="pour65">${rain65(653, 420, 34, 2, 'rgba(236,244,252,.85)')}</g>`;
  return s;
}
// The family on the bank: the farmer and his wife hold an opened sack up
// between them like a roof, and the children huddle underneath; all of
// them smiling up at the rain (in Part Four it washed their seed away).
const FROG65 = [350, bankY65(350, 3) - 2], ROBIN_BUSH65 = 150;
// an arm raised out to the side, the hand at the top of the head
EXTRA_POSES.raise65 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .02], [sx + side * H * .15, sy - H * .12]];
function family65() {
  const K = .82, up = { eyes: 'up', brows: 'normal', mouth: 'grin' };
  const fx = 836, wx = 1076, bx = 930, gx = 1000;
  const [, hF] = armAt6(FIELD_FARMER, 'raise65', 1), [, hW] = armAt6(FIELD_WIFE, 'up', -1);
  const a = [fx + hF[0] * K, bankY65(fx) + hF[1] * K], b = [wx + hW[0] * K, bankY65(wx) + hW[1] * K];
  let s = '';
  for (const [x, w] of [[fx, 46], [bx, 30], [gx, 32], [wx, 42]]) s += ell(x, bankY65(x) + 2, w, 6, 'rgba(40,40,50,.3)', 0, 'none');
  s += g(`translate(${fx},${f(bankY65(fx))}) scale(${K})`, person(FIELD_FARMER, { arms: { L: 'hip', R: 'raise65' }, face: up }));
  s += g(`translate(${wx},${f(bankY65(wx))}) scale(${K})`, person(FIELD_WIFE, { arms: { L: 'up', R: 'hip' }, face: up }));
  s += g(`translate(${gx},${f(bankY65(gx))}) scale(${K})`, person(FIELD_GIRL, { arms: { L: 'clap', R: 'clap' }, face: up }));
  s += g(`translate(${bx},${f(bankY65(bx))}) scale(${K})`, person(FIELD_BOY, { arms: { L: 'up', R: 'down' }, face: up }));
  // the sack, opened out: its top sagging between their two hands, its
  // ends flopping down past them, its near edge hanging a little lower
  const m = (a[0] + b[0]) / 2, sag = 20, hem = 40;
  const my = (a[1] + b[1]) / 2;
  // the far edge, between the hands, and the ends flopping down past them
  const back = `M${f(a[0] - 40)} ${f(a[1] + 34)} Q${f(a[0] - 22)} ${f(a[1] - 4)} ${f(a[0])} ${f(a[1] - 4)} Q${f(m)} ${f(my + sag)} ${f(b[0])} ${f(b[1] - 4)} Q${f(b[0] + 22)} ${f(b[1] - 4)} ${f(b[0] + 40)} ${f(b[1] + 34)}`;
  // the near edge, hanging lower, a little wavy
  const near = `L${f(b[0] + 34)} ${f(b[1] + 34 + hem * .6)} Q${f(b[0] + 10)} ${f(b[1] + hem * .7)} ${f(b[0] - 6)} ${f(b[1] + hem * .8)} Q${f(m + 30)} ${f(my + sag + hem + 4)} ${f(m)} ${f(my + sag + hem - 2)} Q${f(m - 30)} ${f(my + sag + hem + 6)} ${f(a[0] + 6)} ${f(a[1] + hem * .8)} Q${f(a[0] - 10)} ${f(a[1] + hem * .7)} ${f(a[0] - 34)} ${f(a[1] + 34 + hem * .6)}Z`;
  s += pth(back + near, '#d8bd88', 2.4, INK);
  // the underside, in shadow, showing between the two edges
  s += pth(`M${f(a[0] + 2)} ${f(a[1] + 6)} Q${f(m)} ${f(my + sag + 10)} ${f(b[0] - 2)} ${f(b[1] + 6)} Q${f(m)} ${f(my + sag + 26)} ${f(a[0] + 2)} ${f(a[1] + 6)}Z`, '#b39662', 0, 'none');
  // wet patches, and the stitched seam
  s += pth(`M${f(m - 60)} ${f(my + sag + hem - 14)} q14 -8 30 -2 q10 6 4 10 q-18 4 -34 -8Z M${f(m + 40)} ${f(my + sag + hem - 18)} q12 -6 24 0 q4 8 -8 10 q-14 0 -16 -10Z`, '#c4a26e', 0, 'none');
  s += pth(`M${f(a[0] + 10)} ${f(a[1] + hem * .62)} Q${f(m)} ${f(my + sag + hem - 10)} ${f(b[0] - 10)} ${f(b[1] + hem * .62)}`, 'none', 1.6, '#a88a54', { 'stroke-dasharray': '8 6' });
  // its wheat-ear mark
  s += g(`translate(${f(m)},${f(my + sag + hem * .48)}) scale(.9)`, ln(0, 10, 0, -10, '#8a5e22', 2.2) + [-5, 1].map(y => ell(-4, y, 4.4, 2.4, '#c9932f', 1, '#8a5e22', { transform: `rotate(40 -4 ${y})` }) + ell(4, y, 4.4, 2.4, '#c9932f', 1, '#8a5e22', { transform: `rotate(-40 4 ${y})` })).join(''));
  // the rain running off its ends
  for (const [x, y] of [[a[0] - 36, a[1] + 40 + hem * .6], [b[0] + 36, b[1] + 40 + hem * .6]]) s += pth(`M${f(x)} ${f(y)} l-1 12 M${f(x + 1)} ${f(y + 18)} l-1 10 M${f(x - 1)} ${f(y + 34)} l-1 8`, 'none', 2.4, '#d8eaf4', { 'stroke-linecap': 'round' });
  // their hands on the corners, over the sack
  s += circ(a[0], a[1], FIELD_FARMER.headR * .62 * K, FIELD_FARMER.skin, 2) + circ(b[0], b[1], FIELD_WIFE.headR * .62 * K, FIELD_WIFE.skin, 2);
  return s;
}
// Rows of the new crop between the swales, in the field's own
// coordinates: short green blades along each row.
function sproutRows65() {
  let d = '';
  for (let j = 0; j < SWALES4.length; j++) {
    const w = SWALES4[j][2], gap = (j + 1 < SWALES4.length ? SWALES4[j + 1][0] : 860) - SWALES4[j][0], n = j < 2 ? 1 : 2;
    for (let q = 0; q < n; q++) {
      const dy = w * 1.75 + (gap - w * 2.6) * (q + .8) / (n + .5), sz = 4 + j * 2.2;
      for (let x = 10 + q * 9; x < 1200; x += 9 + j * 4) { const y = swaleAt4(j, x) + dy; d += `M${f(x - sz * .4)} ${f(y)} l${f(-sz * .2)} ${f(-sz)} M${f(x)} ${f(y)} l0 ${f(-sz * 1.2)} M${f(x + sz * .4)} ${f(y)} l${f(sz * .2)} ${f(-sz)}`; }
    }
  }
  return pth(d, 'none', 1.8, '#5f8a3a');
}
// Drops glinting on the hay, ready to sink in when it is tapped: in the
// mountain's own place on the page (the cut's lower slopes).
function soakGlints65() {
  const r = rng(654);
  let d = '';
  for (let i = 0; i < 70; i++) { const x = 300 + r() * 600, y = 340 + r() * 130; if (Math.abs(x - 600) > 260 + (y - 340) * .9) continue; d += `M${f(x)} ${f(y - 4)} l0 8 M${f(x - 4)} ${f(y)} l8 0`; }
  return pth(d, 'none', 2, '#ffffff', { 'stroke-linecap': 'round' });
}
// The robin sheltering under the bank bush nearest us on the left.
const ROBIN65 = (() => { const x = ROBIN_BUSH65, y = fieldY65(swaleAt4(3, x) + SWALES4[3][2] * 1.3); return [x + 30, Math.round(y - 22 * .9), .9, true]; })();
function tapSky65(c) {
  c.once(c.pg, 'shower65', 2600);
  c.pop(600, 150, 'pitter-patter!', 32);
}
function tapSwale65(c) {
  if (c.el.classList.contains('plop65')) return;
  c.once(c.el, 'plop65', 3200);
  c.pop(+c.el.dataset.px - 50, +c.el.dataset.py, 'plop!', 32, 500);
}
function tapHay65(c) {
  c.once(c.el, 'soaking65', 2200);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'slurp!', 32);
}
