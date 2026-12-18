/* =====================================================================
   PART SIX · THE MOUNTAIN, STAGE BY STAGE
   The Northern Mountain as Part Four left it (bareMountain: Part Three's
   northMountain with the forest cut at CUTTING.later), coming back to
   life. One drawing, always from the same camera, so the stages line up
   exactly when the pages turn:

     bare      stumps, gullies washed into the mud, the old zigzag log track
     track     as bare, with the new double track and the great wheel; the
               old zigzag track is gone from here on
     hay       straw gold and smooth as a quilt; stumps poke through and the
               gullies are hidden
     fuzz      pale soft green over the gold, darkest in the old hollows
     flowers   drifts of poppies, cornflowers, buttercups, clover, daisies
     saplings  the flowers going to seed; a small fir beside every stump and
               a few bird-sown rowans, hawthorns and birches by the old wood
     young     (Part Seven) trees as tall as a house; the top meadow open
     forest    (Part Seven) tall trees joining the old firs; only the top
               meadow and the line of the track stay open

   "The top" in the words is the top meadow, at the head of the old
   cutting, just under the firs that were never cut. The track's great
   wheel stands there. The peak keeps its snow.
   ===================================================================== */

// The one camera. In its own units the mountain's foot is centred on (0, 0),
// it is 1000 wide and 430 tall, and the cutting reaches 185 up the middle.
// Every wide view draws this and moves and scales it as a whole (o.cx, o.by,
// o.w in mountain6), so nothing shifts between the stages.
//   foot, top: the foot of the track and the drum at its head
//   meadow:    the top meadow round the wheel [x, y, half-width, half-height]
const MTN6 = {
  W: 1000, H: 430,
  foot: [8, 0], top: [26, -160],
  meadow: [22, -163, 84, 16]
};
let MTN6_USES = 0;

// Where a point of the mountain's own drawing lands on the page, for a
// mountain drawn with these options (to stand someone in the top meadow).
function mtnAt6(o, p) {
  const k = (o.w || MTN6.W) / MTN6.W;
  return [(o.cx === undefined ? 600 : o.cx) + p[0] * k, (o.by === undefined ? 600 : o.by) + p[1] * k];
}

/* ---------- the shape of the old cutting ---------- */
// As northMountain draws it at CUTTING.later: centred on bx, half as wide as
// rx, bh high; k is the size of a stump.
function mtnCut6() {
  const c = CUTTING.later;
  return { bx: c[0] * MTN6.W, rx: c[1] * MTN6.W / 2, bh: c[2] * MTN6.H * .5, k: MTN6.W / 460 };
}
// The cutting's outline, exactly as northMountain fills it.
function mtnCutPath6() {
  const { bx, rx, bh } = mtnCut6();
  return `M${f(bx - rx)} 2 C${f(bx - rx)} ${f(-bh * .5)} ${f(bx - rx * .7)} ${f(-bh * .9)} ${f(bx - rx * .3)} ${f(-bh * .96)} L${f(bx - rx * .1)} ${f(-bh * .86)} L${f(bx + rx * .14)} ${f(-bh)} C${f(bx + rx * .6)} ${f(-bh * .96)} ${f(bx + rx)} ${f(-bh * .5)} ${f(bx + rx)} 2Z`;
}
// How high the cutting's top edge is at x (a negative y).
function mtnCutTop6(x) {
  const { bx, rx, bh } = mtnCut6(), u = (x - bx) / rx;
  if (u >= -.3 && u <= -.1) return -bh * (.96 - (u + .3) / .2 * .1);
  if (u > -.1 && u <= .14) return -bh * (.86 + (u + .1) / .24 * .14);
  return -bh * Math.sqrt(Math.max(0, 1 - u * u)) * (u < 0 ? .97 : 1);
}
// The mountain's own edge, left and right, at height y (a negative y).
function mtnSides6(y) {
  const v = -y / MTN6.H;
  const L = v < .2 ? -.5 + .09 * v / .2 : -.41 + .08 * (v - .2) / .25;
  const R = v < .22 ? .5 - .08 * v / .22 : .42 - .09 * (v - .22) / .28;
  return [L * MTN6.W, R * MTN6.W];
}
// Is (x, y) inside the cutting, at least m in from its edges?
function inCut6(x, y, m = 0) {
  if (y > -m * .4) return false;
  if (y < mtnCutTop6(x) + m * .6) return false;
  const [L, R] = mtnSides6(y);
  return x > L + m && x < R - m;
}
// Is (x, y) on the line of the track, or in the top meadow (pad: room for a
// tree's crown)?
function onTrack6(x, y, pad = 0) {
  const [x0, y0] = MTN6.foot, [x1, y1] = MTN6.top;
  const t = (y - y0) / (y1 - y0);
  if (t < -.05 || t > 1.05) return false;
  const cx = x0 + (x1 - x0) * t;
  return Math.abs(x - cx) < trackHw6(t) + pad;
}
function inMeadow6(x, y, pad = 0) {
  const [mx, my, a, b] = MTN6.meadow;
  return ((x - mx) / (a + pad)) ** 2 + ((y - my) / (b + pad * .4)) ** 2 < 1;
}

// The stumps, where northMountain puts them (the same reckoning, so a
// sapling can stand beside each one): [x, y] at the stump's foot.
function mtnStumps6() {
  const { bx, rx, bh, k } = mtnCut6();
  const spots = [[-.6, .4], [-.3, .7], [.05, .5], [.4, .66], [.62, .3], [-.12, .2], [.3, .22]];
  const want = Math.min(60, Math.round(7 * (rx * bh / (60 * 42) / (k * k)) ** .85)), sr = rng(Math.round(rx * 7 + bh));
  for (let tries = 0; spots.length < want && tries < 4000; tries++) {
    const u = (sr() - .5) * 1.8, v = .08 + sr() * .84;
    if (u * u + v * v > .8) continue;
    if (spots.some(([a, b]) => Math.hypot((a - u) * rx, (b - v) * bh) < 15 * k)) continue;
    spots.push([u, v]);
  }
  return spots.map(([u, v]) => [bx + u * rx, -v * bh]);
}
// The gullies the rain washed down the bare cutting, as northMountain draws
// them: where the ground lies lowest, and where the green comes first.
function mtnGullies6() {
  const { bx, rx, bh, k } = mtnCut6(), w = MTN6.W, out = [];
  for (let i = 0; i < 7; i++) {
    const x0 = bx + (i / 6 - .5) * rx * 1.3, y0 = -bh * .86 * Math.sqrt(Math.max(0, 1 - ((x0 - bx) / rx) ** 2)) + 6 * k;
    if (-y0 < 12 * k) continue;
    out.push(`M${f(x0)} ${f(y0)} q${f(w * .02)} ${f(-y0 * .3)} ${f(-w * .01)} ${f(-y0 * .6)} t${f(w * .02)} ${f(-y0 * .4)}`);
  }
  return out;
}

/* ---------- small things, many at once ---------- */
// Many dots of one colour in a single path: [x, y] each, r across.
function dots6(pts, r, col, extra = {}) {
  if (!pts.length) return '';
  return pth(pts.map(([x, y]) => `M${f(x)} ${f(y)}l.01 0`).join(''), 'none', f(r * 2), col, extra);
}
// Lines along the slope, following its shape: arcs like the cutting's top
// edge, scaled down towards the foot (t from 0 at the foot to 1 at the top).
function mtnContour6(t, seed, wave, step = 14) {
  const { bx, rx } = mtnCut6(), r = rng(seed), pts = [];
  for (let x = bx - rx; x <= bx + rx; x += step) pts.push([x, mtnCutTop6(x) * t + (r() - .5) * wave]);
  return smooth(pts);
}
// Random spots in the cutting (not on the track or in the meadow when asked).
function cutSpots6(n, seed, o = {}) {
  const r = rng(seed), out = [];
  for (let tries = 0; out.length < n && tries < n * 30; tries++) {
    const x = (r() - .5) * 1000, y = -r() * 190;
    if (!inCut6(x, y, o.margin || 0)) continue;
    if (o.clear && (onTrack6(x, y, o.clear) || inMeadow6(x, y, o.clear))) continue;
    out.push([x, y, r()]);
  }
  return out;
}

/* ---------- the ground of the cutting, stage by stage ---------- */
// Each is drawn over the cutting's bare ground and clipped to it.

// Hay: straw gold, spread smooth like a quilt in soft rows across the slope.
function mtnHay6() {
  let s = pth(mtnCutPath6(), '#dcc173', 0, 'none');
  // a little shade on the right-hand slopes, as on the rock above
  s += pth('M120 4 C200 -60 300 -120 380 -150 L640 -150 L640 4Z', 'rgba(150,110,40,.12)', 0, 'none');
  // the rows of hay: a dark line under each and a light one on top
  for (let i = 1; i <= 15; i++) {
    const t = 1 - i / 15.5, d = mtnContour6(t, 6100 + i, 3.5, 12);
    s += pth(d, 'none', 2.2 + 1.6 * (1 - t), '#f1de9a', { transform: `translate(0,${f(-1.6 - 1.4 * (1 - t))})`, opacity: .9 });
    s += pth(d, 'none', 1.1 + .6 * (1 - t), '#b3913f', { opacity: .7 });
  }
  // loose straws
  const r = rng(6131);
  let straw = '';
  for (const [x, y] of cutSpots6(260, 6132)) {
    const a = (r() - .5) * 1.2, l = 3 + r() * 4 * (1 + y / -380);
    straw += `M${f(x)} ${f(y)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
  }
  return s + pth(straw, 'none', .9, '#a8863a', { opacity: .75 });
}

// The first green: a pale fuzz over the hay, darker where the gullies ran,
// because the hollows hold the most water.
function mtnFuzz6() {
  let s = mtnHay6() + pth(mtnCutPath6(), '#c3dd8e', 0, 'none', { opacity: .74 });
  // patches where it has come up thicker, and the hollows greenest of all
  const r = rng(6143);
  for (const [x, y] of cutSpots6(34, 6144, { margin: 4 })) {
    const a = (30 + r() * 50) * (1 + y / 300), pts = [];
    for (let i = 0; i < 8; i++) { const ang = i / 8 * Math.PI * 2, k = .7 + r() * .4; pts.push([x + Math.cos(ang) * a * k, y + Math.sin(ang) * a * .32 * k]); }
    s += pth(smooth(pts, true), '#a9d070', 0, 'none', { opacity: .5 });
  }
  for (const d of mtnGullies6()) s += pth(d, 'none', 34, '#9ccb64', { opacity: .28 }) + pth(d, 'none', 16, '#8cc058', { opacity: .3 });
  // tiny blades of new grass
  let blades = '';
  for (const [x, y] of cutSpots6(420, 6142)) {
    const h = 2.4 + r() * 2.4 * (1 + y / -300);
    blades += `M${f(x - h * .5)} ${f(y)}l${f(h * .3)} ${f(-h)}M${f(x + h * .4)} ${f(y)}l${f(-h * .1)} ${f(-h * 1.1)}`;
  }
  return s + pth(blades, 'none', 1, '#6f9c43', { opacity: .6 });
}

// Wildflowers in drifts. Each drift is a soft patch of colour with the
// flowers' heads dotted thick in its middle and thinning at its edges.
const FLOWERS6 = {
  poppy: { col: '#d8382c', light: '#f27a5c' },
  cornflower: { col: '#3f6fc6', light: '#86a8e8' },
  buttercup: { col: '#f2cc2e', light: '#fff0a0' },
  clover: { col: '#e08ab0', light: '#fbeaf0' },
  daisy: { col: '#f8f6ea', light: '#efc53a' }
};
function mtnDrifts6(seed, n, o = {}) {
  const r = rng(seed), kinds = o.kinds || ['poppy', 'poppy', 'cornflower', 'buttercup', 'buttercup', 'clover', 'daisy', 'daisy'];
  const spots = o.spots || cutSpots6(n, seed + 1, { margin: 6 });
  let patches = '';
  const dotsBy = {}, lightBy = {};
  for (const [x, y, q] of spots.sort((a, b) => a[1] - b[1])) {
    const kind = kinds[Math.floor(q * kinds.length)], F = FLOWERS6[kind];
    const near = 1 + y / 300, a = (26 + r() * 40) * near * (o.size || 1), b = a * (.3 + r() * .12);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = i / 10 * Math.PI * 2, k = .62 + r() * .5;
      pts.push([x + Math.cos(ang) * a * k, y + Math.sin(ang) * b * k]);
    }
    patches += pth(smooth(pts, true), F.col, 0, 'none', { opacity: o.faded ? .3 : .72 });
    // the flowers' heads: thick in the middle, a few strays round the edge
    const list = dotsBy[kind] = dotsBy[kind] || [], light = lightBy[kind] = lightBy[kind] || [];
    const m = Math.round(a * b / 14);
    for (let i = 0; i < m; i++) {
      const ang = r() * Math.PI * 2, d = .5 + r() * .85;
      list.push([x + Math.cos(ang) * a * d, y + Math.sin(ang) * b * d]);
      if (i % 2) { const d2 = r() * .8, a2 = r() * Math.PI * 2; light.push([x + Math.cos(a2) * a * d2, y + Math.sin(a2) * b * d2]); }
    }
  }
  let s = patches;
  for (const kind in dotsBy) {
    const F = FLOWERS6[kind], r0 = 1.6 * (o.dot || 1);
    s += dots6(dotsBy[kind], r0, o.faded ? '#9a7a4a' : F.col);
    if (!o.faded) s += dots6(lightBy[kind], r0 * .8, F.light);
  }
  return s;
}
function mtnFlowers6() {
  let s = pth(mtnCutPath6(), '#8fbc5a', 0, 'none');
  for (const d of mtnGullies6()) s += pth(d, 'none', 22, '#7aab4a', { opacity: .45 });
  for (let i = 1; i <= 12; i++) s += pth(mtnContour6(1 - i / 12.5, 6150 + i, 6, 16), 'none', 2, '#a9d06e', { opacity: .55 });
  return s + mtnDrifts6(6160, 64);
}
// The flowers' second year, by season: in spring fresh green with the
// first flowers; in summer full of them again; in autumn going over, tawny,
// with seed heads and only a few late flowers.
function mtnSeeding6(season) {
  const autumn = season === 'autumn' || season === 'winter', spring = season === 'spring';
  const base = autumn ? '#c9bd78' : spring ? '#9cc463' : '#93bd5c', line = autumn ? '#ddd396' : '#b2d679';
  let s = pth(mtnCutPath6(), base, 0, 'none');
  for (const d of mtnGullies6()) s += pth(d, 'none', 30, autumn ? '#a9ad62' : '#80b04e', { opacity: .35 });
  for (let i = 1; i <= 12; i++) s += pth(mtnContour6(1 - i / 12.5, 6170 + i, 6, 16), 'none', 2, line, { opacity: .6 });
  if (!autumn) return s + mtnDrifts6(6180, spring ? 30 : 50, spring ? { kinds: ['buttercup', 'daisy', 'daisy', 'clover'], size: .8 } : { size: .9 });
  // autumn: russet patches where the sorrel and knapweed have gone over,
  // brown seed heads, white fluff, and a few last poppies and cornflowers
  const r = rng(6185);
  for (const [x, y] of cutSpots6(30, 6186, { margin: 4 })) {
    const a = (24 + r() * 40) * (1 + y / 300), pts = [];
    for (let i = 0; i < 8; i++) { const ang = i / 8 * Math.PI * 2, k = .7 + r() * .4; pts.push([x + Math.cos(ang) * a * k, y + Math.sin(ang) * a * .3 * k]); }
    s += pth(smooth(pts, true), r() < .4 ? '#b9955a' : '#a9ae62', 0, 'none', { opacity: .3 });
  }
  const spots = cutSpots6(520, 6190);
  return s + dots6(spots.filter(p => p[2] < .45), 1.4, '#7d5a32', { opacity: .8 }) + dots6(spots.filter(p => p[2] >= .45 && p[2] < .9), 1.5, '#f6f0dc', { opacity: .9 }) +
    dots6(spots.filter(p => p[2] >= .9 && p[2] < .95), 1.7, '#d8382c') + dots6(spots.filter(p => p[2] >= .95), 1.7, '#3f6fc6');
}
// The floor of a young or a grown wood, covering the stumps.
function mtnWoodFloor6(stage, season) {
  const col = stage === 'young' ? (season === 'autumn' ? '#6d7f44' : '#5d8650') : '#55755a';
  let s = pth(mtnCutPath6(), col, 0, 'none');
  for (let i = 1; i <= 10; i++) s += pth(mtnContour6(1 - i / 10.5, 6200 + i, 5, 18), 'none', 3, 'rgba(20,40,20,.18)');
  return s;
}

/* ---------- what grows on it ---------- */
// One little fir, its foot at (x, y), h tall: the same three-cornered shape
// as the old firs, so the new wood matches the old.
function firTri6(x, y, h) {
  return `M${f(x)} ${f(y - h)} L${f(x + h * .37)} ${f(y)} L${f(x - h * .37)} ${f(y)}Z`;
}
// A broad-leaved tree far off, its foot at (x, y), h tall. kind: rowan (a
// round crown, berries), hawthorn (low and broad, dense), birch (a slim white
// trunk and a narrow crown). col: [main, light, berries or blossom].
function farLeafy6(x, y, h, col, kind) {
  const r = rng(Math.round(x * 7 + y * 13)), birch = kind === 'birch', thorn = kind === 'hawthorn';
  const tw = Math.max(1, h * (birch ? .07 : .09)), crownY = y - h * (birch ? .66 : thorn ? .5 : .6);
  const rx = h * (birch ? .24 : thorn ? .42 : .34), ry = h * (birch ? .36 : thorn ? .3 : .34);
  let s = ln(x, y, x, crownY + ry * .3, INK, tw + 1.4) + ln(x, y, x, crownY + ry * .3, birch ? '#f2eee4' : '#6b4a2e', tw);
  if (birch) s += ln(x - tw * .5, y - h * .18, x + tw * .5, y - h * .18, INK, Math.max(.7, h * .04)) + ln(x - tw * .5, y - h * .34, x + tw * .5, y - h * .34, INK, Math.max(.7, h * .04));
  // the crown: three or four overlapping blobs, dark rim, lit on the left
  const blobs = [[0, 0, 1], [-.5, .25, .66], [.52, .2, .7], [.05, -.45, .62]];
  for (const [bx, by, k] of blobs) s += ell(x + bx * rx, crownY + by * ry, rx * k * .78 + .8, ry * k * .78 + .8, INK, 0, 'none');
  for (const [bx, by, k] of blobs) s += ell(x + bx * rx, crownY + by * ry, rx * k * .78, ry * k * .78, col[0], 0, 'none');
  s += ell(x - rx * .32, crownY - ry * .3, rx * .38, ry * .3, col[1], 0, 'none');
  if (col[2]) for (let i = 0; i < 6; i++) s += circ(x + (r() - .5) * rx * 1.5, crownY + (r() - .3) * ry * 1.2, Math.max(.8, h * .05), col[2], 0, 'none');
  return s;
}
const LEAFY6 = {
  rowan: { spring: ['#5f9a3e', '#9cc86a', '#f4f2e4'], summer: ['#4f8a38', '#8cbd5a', '#e0602c'], autumn: ['#c2552a', '#eb8a4a', '#b5221c'], winter: ['#6a5a48', '#8a7a64'] },
  hawthorn: { spring: ['#5a8a3a', '#94c066', '#fbf6ee'], summer: ['#4a7f34', '#86b456'], autumn: ['#8a6a2a', '#b8943e', '#b5221c'], winter: ['#5a4a3c', '#7a6a58'] },
  birch: { spring: ['#86b850', '#c2e08a'], summer: ['#6faa48', '#b0d878'], autumn: ['#e3b33a', '#f6d86a'], winter: ['#7a6a5a', '#9a8a78'] }
};
// The saplings stage: a little fir beside every stump (just to its right, as
// the boy planted them in Part One), and a few rowans, hawthorns and birches
// that the birds sowed, mostly near the edge of the old wood.
function mtnSaplings6(season) {
  const { k } = mtnCut6();
  let firs = '', leafy = '';
  for (const [x, y] of mtnStumps6()) {
    if (onTrack6(x + 7 * k, y, 2)) continue;
    firs += firTri6(x + 6.4 * k, y + 1, 5.4 * k);
  }
  const r = rng(6211), kinds = ['rowan', 'rowan', 'hawthorn', 'birch'];
  for (const [x, y, q] of cutSpots6(26, 6212, { clear: 6, margin: 10 })) {
    // most near the top, where the old wood drops its seed and the birds perch
    if (y > -60 && q > .3) continue;
    const kind = kinds[Math.floor(r() * kinds.length)];
    leafy += farLeafy6(x, y, 6.5 * k + r() * 2 * k, LEAFY6[kind][season] || LEAFY6[kind].summer, kind);
  }
  return pth(firs, '#3f6a4a', .8, '#1f3029') + leafy;
}
// A young wood (trees as tall as a house) or a grown one (as tall as the
// old firs), filling the cutting except the line of the track and the top
// meadow. Back to front, so the nearer trees stand in front.
function mtnWood6(stage, season) {
  const young = stage === 'young', r = rng(young ? 6221 : 6231);
  const fs = MTN6.W / 70, h0 = young ? fs * 1.05 : fs * 1.5;
  const trees = cutSpots6(young ? 620 : 420, young ? 6222 : 6232, { clear: young ? 4 : 6 });
  trees.sort((a, b) => a[1] - b[1]);
  const kinds = ['rowan', 'birch', 'hawthorn'];
  let s = '', firs = '';
  const flush = () => { if (firs) s += pth(firs, young ? '#38604a' : '#2f4a3e', .8, '#1f3029'); firs = ''; };
  for (const [x, y, q] of trees) {
    const h = h0 * (.8 + r() * .4) * (1 + y / 900);
    if (q < (young ? .2 : .1)) {
      flush();
      const kind = kinds[Math.floor(r() * 3)];
      s += farLeafy6(x, y, h * (young ? 1 : 1.1), LEAFY6[kind][season] || LEAFY6[kind].summer, kind);
    } else firs += firTri6(x, y, h);
  }
  flush();
  return s;
}

/* ---------- the light ---------- */
// Every colour in a drawing moved towards another (for dusk and night):
// k how far, mul how much darker.
function shade6(svg, to, k, mul = 1) {
  const T = [1, 3, 5].map(i => parseInt(to.slice(i, i + 2), 16));
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const c = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    // snow and white flowers keep some of their light, as they do at dusk
    const lum = (c[0] + c[1] + c[2]) / 765, keep = lum > .86 ? (lum - .86) / .14 * .55 : 0;
    const kk = k * (1 - keep), mm = 1 - (1 - mul) * (1 - keep);
    return '#' + c.map((v, i) => Math.round(Math.min(255, (v * (1 - kk) + T[i] * kk) * mm)).toString(16).padStart(2, '0')).join('');
  });
}
const MTN6_LIGHT = {
  dusk: ['#6a4f86', .32, .82],
  night: ['#1d2650', .5, .62],
  rain: ['#8c97a8', .22, .96]
};

// Snow on the firs: a white cap on each three-cornered tree in a path.
function firSnow6(svg) {
  let caps = '';
  for (const m of svg.matchAll(/M(-?[\d.]+) (-?[\d.]+) L(-?[\d.]+) (-?[\d.]+) L(-?[\d.]+) (-?[\d.]+)Z/g)) {
    const [x, y, x1, y1] = [+m[1], +m[2], +m[3], +m[4]], h = y1 - y, w = x1 - x;
    if (h < 3 || h > 40) continue;
    caps += `M${f(x)} ${f(y)} L${f(x + w * .4)} ${f(y + h * .4)} Q${f(x + w * .12)} ${f(y + h * .3)} ${f(x)} ${f(y + h * .38)} Q${f(x - w * .12)} ${f(y + h * .3)} ${f(x - w * .4)} ${f(y + h * .4)}Z`;
  }
  return caps ? pth(caps, '#f2f5fb', .5, '#b8c4d8') : '';
}

/* ---------- the mountain ---------- */
// The mountain at a stage (see the top of this file). o.cx, o.by, o.w put
// its foot's middle at (cx, by) and make it w wide (default 600, 600, 1000);
// it is always 0.43 times as tall as it is wide.
// o.season: spring | summer | autumn | winter (the default: summer for the
//   flowers, autumn for the saplings, summer for the woods; winter is snow)
// o.light: dusk | night | rain
// o.carts: where the two carts are on the track, [left, right], each 0 at
//   the foot to 1 at the top (from the track stage on; default parked, one
//   at the top and one at the foot); o.full: 'L' or 'R', the one with sacks
// o.noTrack: leave the track off (a page that draws its own, bigger)
function mountain6(stage, o = {}) {
  const STAGES = ['bare', 'track', 'hay', 'fuzz', 'flowers', 'saplings', 'young', 'forest'];
  const at = STAGES.indexOf(stage);
  if (at < 0) throw new Error('mountain6: no stage ' + stage);
  const season = o.season || ({ flowers: 'summer', saplings: 'autumn', young: 'summer', forest: 'summer' }[stage] || 'autumn');
  const snow = season === 'winter';
  let m = bareMountain(0, 0, MTN6.W, MTN6.H, { wash: at <= 1, track: at === 0 });
  // the cutting's own ground, which the later stages cover
  const groundAt = m.indexOf('/>', m.indexOf('fill="#c9ab78" stroke="#8a6a3c"')) + 2;
  const firsAt = m.lastIndexOf('<path', m.indexOf(' fill="#2f4a3e" stroke="#1f3029"'));
  const clipAt = m.lastIndexOf('</g>');
  if (groundAt < 2 || firsAt < 0 || clipAt < 0) throw new Error('mountain6: northMountain has changed');
  const id = 'mc6_' + (++MTN6_USES);
  const clip = inner => `<clipPath id="${id}"><path d="${mtnCutPath6()}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  let ground = '', floor = '', growth = '';
  if (stage === 'hay') ground = mtnHay6();
  if (stage === 'fuzz') ground = mtnFuzz6();
  if (stage === 'flowers') ground = mtnFlowers6();
  if (stage === 'saplings') { ground = mtnSeeding6(season); growth = mtnSaplings6(season); }
  if (stage === 'young' || stage === 'forest') {
    floor = mtnWoodFloor6(stage, season);
    // the top meadow and the line of the track stay open
    floor += pth(`M${MTN6.foot[0] - trackHw6(0) - 3} 4 L${MTN6.top[0] - trackHw6(1) - 3} ${MTN6.top[1]} L${MTN6.top[0] + trackHw6(1) + 3} ${MTN6.top[1]} L${MTN6.foot[0] + trackHw6(0) + 3} 4Z`, '#9cc068', 0, 'none');
    const [mx, my, a, b] = MTN6.meadow;
    const r = rng(6240), spots = [];
    for (let i = 0; i < 9; i++) spots.push([mx + (r() - .5) * a * 1.5, my + (r() - .5) * b * 1.2, r()]);
    floor += ell(mx, my, a, b, '#9cc068', 0, 'none') + (snow ? '' : mtnDrifts6(6241, 0, { spots, size: .55 }));
    growth = mtnWood6(stage, season);
  }
  // snow: the open ground white, and a cap on every fir, old and new
  if (snow) {
    if (floor) floor = floor.replace(/fill="#(55755a|5d8650|6d7f44|9cc068)"/g, 'fill="#e8eef6"');
    else ground = pth(mtnCutPath6(), '#eef2f8', 0, 'none');
  }
  // in order: the ground (stumps show through it), the wood's floor (it
  // hides them), the old firs, then what grows, nearest last
  if (ground) m = m.slice(0, groundAt) + clip(ground) + m.slice(groundAt);
  if (floor) {
    const fAt = m.lastIndexOf('<path', m.indexOf(' fill="#2f4a3e" stroke="#1f3029"'));
    m = m.slice(0, fAt) + clip(floor) + m.slice(fAt);
  }
  if (snow) growth += firSnow6(m + growth);
  const cAt = m.lastIndexOf('</g>');
  m = m.slice(0, cAt) + growth + m.slice(cAt);
  if (at >= 1 && !o.noTrack) m += inclineFar6(o);
  if (o.light) { const L = MTN6_LIGHT[o.light]; m = shade6(m, L[0], L[1], L[2]); }
  const k = (o.w || MTN6.W) / MTN6.W, [x, y] = mtnAt6(o, [0, 0]);
  return g(`translate(${f(x)},${f(y)}) scale(${f(k * 1000) / 1000})`, m);
}
