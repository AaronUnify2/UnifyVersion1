/* =====================================================================
   BORROWED FROM PART SIX: a copy, made by tools/borrow.mjs from
   part-6-build/out/part-6.html at an uncommitted build (out/ is never committed), on 2026-12-18.
   Do not edit it here: Part Six is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs part-6-build/out/part-6.html
   Asked for:
     mountain6, mtnAt6, MTN6, sapling6, littleFir6, firRootball6,
     flowerPlant6, grassTuft6, firBasket6, cutterAtWork6, worker6,
     armAt6, birdAt6, birdFar6
   Taken with them:
     bird6, BIRDS6, poseGeo6, cuff6, FOREARM6, CUFF6, forearm6,
     tallyBoard6, spade, pitchfork6, hayClump6, flowerHead6,
     wildflower6, seedHead6, STEM6, shade6, MTN6_LIGHT, inclineFar6,
     trackHw6, TRACK6, trackAt6, firSnow6, mtnWood6, firTri6, LEAFY6,
     farLeafy6, cutSpots6, inMeadow6, onTrack6, inCut6, mtnSides6,
     mtnCutTop6, mtnCut6, mtnDrifts6, dots6, FLOWERS6, mtnWoodFloor6,
     mtnContour6, mtnCutPath6, mtnSaplings6, mtnStumps6, mtnSeeding6,
     mtnGullies6, mtnFlowers6, mtnFuzz6, mtnHay6, MTN6_USES
   Shared with an earlier copy:
     bareMountain
   Note: styled as Part Three styles them, not as in
     part-6-build/out/part-6.html: .drift, .leaf
   want: {"mountain6":"mountain6","mtnAt6":"mtnAt6","MTN6":"MTN6","sapling6":"sapling6","littleFir6":"littleFir6","firRootball6":"firRootball6","flowerPlant6":"flowerPlant6","grassTuft6":"grassTuft6","firBasket6":"firBasket6","cutterAtWork6":"cutterAtWork6","worker6":"worker6","armAt6":"armAt6","birdAt6":"birdAt6","birdFar6":"birdFar6"}
   ===================================================================== */
// A spade, held by the middle of its shaft at 0,0.
function spade(len = 130) {
  return ln(0, -len * .5, 0, len * .3, INK, 8) + ln(0, -len * .5, 0, len * .3, '#b0844f', 4.6) + pth(`M-11 ${f(-len * .5)} h22`, 'none', 8, INK) + pth(`M-11 ${f(-len * .5)} h22`, 'none', 4.6, '#b0844f') +
    pth(`M-13 ${f(len * .26)} L13 ${f(len * .26)} L13 ${f(len * .46)} Q0 ${f(len * .66)} -13 ${f(len * .46)}Z`, '#8d9499', 2.2) + ln(0, len * .3, 0, len * .5, '#5f676c', 1.6);
}

// One wildflower for the vine: poppy, cornflower, buttercup or clover.
function wildflower6(kind, sz) {
  let s = '';
  if (kind === 0) {
    // a poppy: four round red petals and a dark middle
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      s += circ(Math.cos(a) * sz * .32, Math.sin(a) * sz * .32, sz * .38, '#d2352b', .9);
    }
    return s + circ(0, 0, sz * .2, '#2a1f1a', 0, 'none');
  }
  if (kind === 1) {
    // a cornflower: a ring of blue, ragged-tipped rays
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      s += g(`rotate(${f(a * 180 / Math.PI)})`, pth(`M0 0 L${f(sz * .2)} ${f(-sz * .62)} L${f(sz * .06)} ${f(-sz * .52)} L0 ${f(-sz * .7)} L${f(-sz * .06)} ${f(-sz * .52)} L${f(-sz * .2)} ${f(-sz * .62)}Z`, '#3f6fc6', .7));
    }
    return s + circ(0, 0, sz * .16, '#2a3f7a', 0, 'none');
  }
  if (kind === 2) {
    // a buttercup: five shiny yellow petals
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2 - Math.PI / 2;
      s += circ(Math.cos(a) * sz * .3, Math.sin(a) * sz * .3, sz * .3, '#f3d23a', .8);
    }
    return s + circ(0, 0, sz * .16, '#d99a1e', 0, 'none') + circ(-sz * .3, -sz * .42, sz * .07, 'rgba(255,255,255,.8)', 0, 'none');
  }
  // clover: a round pink head of little florets
  s += ell(0, 0, sz * .42, sz * .48, '#d77aa6', .9);
  for (const [x, y] of [[-.18, -.2], [.16, -.24], [0, .02], [-.2, .18], [.2, .14]]) s += circ(x * sz, y * sz, sz * .1, '#f2b6cf', 0, 'none');
  return s;
}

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

/* =====================================================================
   PART SIX · WHAT GROWS ON THE MOUNTAIN
   - the wildflowers: poppy, cornflower, buttercup, clover and oxeye daisy,
     the same shapes as on the border's vine (wildflower6), at three sizes:
     near (a whole plant), middling (a head on a stem) and far (a dot of
     colour). Poppies and cornflowers came in with the sown grain;
     buttercups and clover with the hay; daisies with both.
   - their seed heads, for autumn
   - the saplings: a little fir (and one with its roots in a ball of soil,
     ready to plant), a rowan, a hawthorn, a birch, and the lime for the
     manor garden
   - slope6: the slope close up, at each stage, for the pages that stand
     on it (2, 3, 4, 7, 11, 13)
   ===================================================================== */

const STEM6 = { poppy: '#7fa850', cornflower: '#7f9a6a', buttercup: '#6f9e3e', clover: '#6f9a48', daisy: '#6f9e46' };

/* ---------- flower heads, face on, centred on (0, 0), r across ---------- */
function flowerHead6(kind, r) {
  const sw = Math.max(.6, r * .07);
  // small and far: the border's simple shapes
  if (r < 6) {
    if (kind === 'daisy') {
      let s = '';
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += circ(Math.cos(a) * r * .5, Math.sin(a) * r * .5, r * .32, '#fbfaf2', 0, 'none'); }
      return s + circ(0, 0, r * .3, '#efc53a', 0, 'none');
    }
    const map = { poppy: 0, cornflower: 1, buttercup: 2, clover: 3 };
    return wildflower6(map[kind], r * 1.4);
  }
  let s = '';
  if (kind === 'poppy') {
    // four papery petals, the back two darker, creased from the middle
    for (const [a, col] of [[-2.3, '#c22a20'], [-.84, '#c22a20'], [2.3, '#dc3a2d'], [.84, '#dc3a2d']]) {
      const x = Math.cos(a) * r * .36, y = Math.sin(a) * r * .36;
      s += circ(x, y, r * .6, col, sw, '#7a1a12');
      s += pth(`M${f(x * .4)} ${f(y * .4)} L${f(x * 1.7)} ${f(y * 1.7)} M${f(x * .5)} ${f(y * .5)} L${f(x * 1.5 + y * .5)} ${f(y * 1.5 - x * .5)}`, 'none', sw * .6, '#9e2018', { opacity: .7 });
    }
    s += circ(0, 0, r * .3, '#2a1f1a', 0, 'none');
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; s += circ(Math.cos(a) * r * .32, Math.sin(a) * r * .32, r * .05, '#1a1410', 0, 'none'); }
    s += circ(0, 0, r * .15, '#8a9a6a', sw * .6, '#2a1f1a');
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; s += ln(0, 0, Math.cos(a) * r * .14, Math.sin(a) * r * .14, '#2a1f1a', sw * .5); }
    return s;
  }
  if (kind === 'cornflower') {
    // a ring of funnel florets with toothed tips, small dark ones inside
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2;
      s += g(`rotate(${f(a * 180 / Math.PI)})`, pth(`M${f(-r * .08)} ${f(-r * .22)} L${f(-r * .3)} ${f(-r * .88)} L${f(-r * .18)} ${f(-r * .78)} L${f(-r * .1)} ${f(-r * .96)} L0 ${f(-r * .82)} L${f(r * .1)} ${f(-r * .96)} L${f(r * .18)} ${f(-r * .78)} L${f(r * .3)} ${f(-r * .88)} L${f(r * .08)} ${f(-r * .22)}Z`, i % 2 ? '#4a7ad0' : '#3a66bb', sw, '#22407a'));
    }
    s += circ(0, 0, r * .26, '#4a3a8a', sw, '#22407a');
    for (const [x, y] of [[-.1, -.08], [.1, -.06], [0, .1], [-.12, .1], [.12, .1]]) s += circ(x * r, y * r, r * .06, '#8a7ad0', 0, 'none');
    return s;
  }
  if (kind === 'buttercup') {
    // five round, shiny petals
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * r * .44, y = Math.sin(a) * r * .44;
      s += circ(x, y, r * .44, '#f4cf2c', sw, '#a8780a');
      s += ell(x - r * .1, y - r * .14, r * .14, r * .08, 'rgba(255,255,255,.75)', 0, 'none', { transform: `rotate(-30 ${f(x - r * .1)} ${f(y - r * .14)})` });
    }
    s += circ(0, 0, r * .24, '#e0a020', sw, '#a8780a');
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += circ(Math.cos(a) * r * .2, Math.sin(a) * r * .2, r * .045, '#b8760a', 0, 'none'); }
    return s + circ(0, 0, r * .09, '#8aa640', 0, 'none');
  }
  if (kind === 'clover') {
    // a round head of little pink florets, pale at their tips
    s += ell(0, 0, r * .62, r * .7, '#c9629a', sw, '#7a2a5a');
    for (let row = 0; row < 5; row++) {
      const y = -r * .52 + row * r * .26, n = [3, 5, 5, 5, 3][row], span = [.5, .9, 1, .9, .55][row];
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) / ((n - 1) / 2 || 1) * r * .5 * span;
        s += pth(`M${f(x)} ${f(y + r * .14)} L${f(x - r * .09)} ${f(y - r * .04)} Q${f(x)} ${f(y - r * .14)} ${f(x + r * .09)} ${f(y - r * .04)}Z`, (row + i) % 2 ? '#e8a0c4' : '#f4c4da', sw * .5, '#9a3a70');
      }
    }
    return s;
  }
  // the oxeye daisy: white rays round a yellow middle
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * 360;
    s += g(`rotate(${f(a)})`, ell(0, -r * .56, r * .12, r * .42, '#fbfaf2', sw * .8, '#a8a490'));
  }
  s += circ(0, 0, r * .28, '#efc53a', sw, '#b8861a');
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; s += circ(Math.cos(a) * r * .14, Math.sin(a) * r * .14, r * .045, '#c8901a', 0, 'none'); }
  return s;
}

// A seed head, for when the flowers have gone over, centred on (0, 0).
function seedHead6(kind, r) {
  const sw = Math.max(.6, r * .07);
  if (kind === 'poppy') {
    // the pepper-pot: an urn with a flat, ribbed lid
    return pth(`M${f(-r * .4)} ${f(-r * .3)} C${f(-r * .62)} ${f(r * .2)} ${f(-r * .3)} ${f(r * .72)} 0 ${f(r * .74)} C${f(r * .3)} ${f(r * .72)} ${f(r * .62)} ${f(r * .2)} ${f(r * .4)} ${f(-r * .3)}Z`, '#a89a62', sw, '#5a4a2a') +
      ell(0, -r * .36, r * .5, r * .16, '#7a6a42', sw, '#4a3a22') + pth(`M${f(-r * .4)} ${f(-r * .36)} L${f(r * .4)} ${f(-r * .36)} M${f(-r * .2)} ${f(-r * .48)} L${f(r * .2)} ${f(-r * .24)} M${f(r * .2)} ${f(-r * .48)} L${f(-r * .2)} ${f(-r * .24)}`, 'none', sw * .6, '#4a3a22');
  }
  if (kind === 'clover') return ell(0, 0, r * .55, r * .62, '#8a6a42', sw, '#4a3420') + pth(`M${f(-r * .3)} ${f(-r * .2)} l${f(r * .2)} ${f(r * .1)} M${f(r * .1)} ${f(-r * .3)} l${f(r * .2)} ${f(r * .1)} M${f(-r * .2)} ${f(r * .2)} l${f(r * .2)} ${f(r * .1)}`, 'none', sw * .6, '#5a4028');
  if (kind === 'daisy') return circ(0, 0, r * .32, '#8a6a32', sw, '#4a3420') + circ(0, 0, r * .16, '#6a4a22', 0, 'none');
  if (kind === 'cornflower') return pth(`M${f(-r * .3)} ${f(r * .4)} C${f(-r * .4)} 0 ${f(-r * .3)} ${f(-r * .3)} 0 ${f(-r * .32)} C${f(r * .3)} ${f(-r * .3)} ${f(r * .4)} 0 ${f(r * .3)} ${f(r * .4)}Z`, '#9a8a5a', sw, '#4a3a22') + pth(`M${f(-r * .26)} ${f(-r * .3)} l${f(-r * .1)} ${f(-r * .3)} M0 ${f(-r * .34)} l0 ${f(-r * .34)} M${f(r * .26)} ${f(-r * .3)} l${f(r * .1)} ${f(-r * .3)}`, 'none', sw, '#d9ccb0');
  // a dandelion clock (buttercups just drop their seeds: they stand for the
  // fluffy ones here)
  let s = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += ln(0, 0, Math.cos(a) * r * .7, Math.sin(a) * r * .7, '#e8e2d4', sw * .5) + circ(Math.cos(a) * r * .72, Math.sin(a) * r * .72, r * .07, '#fbf8f0', 0, 'none'); }
  return circ(0, 0, r * .78, 'rgba(255,255,255,.35)', sw * .5, '#c8c0b0') + s + circ(0, 0, r * .1, '#8a7a5a', 0, 'none');
}

/* ---------- a whole plant ---------- */
// A wildflower standing at (x, gy), h tall to the middle of its head, which
// is h * .16 across (o.r to change it). o.lean leans it (h's to the right);
// o.seed: gone to seed; o.bud: a poppy's nodding bud beside it; o.tilt:
// how far the head tips back (1 face on, .6 seen a little from the side).
function flowerPlant6(kind, x, gy, h, o = {}) {
  const r = o.r || h * .16, lean = (o.lean || 0) * h, hx = x + lean, hy = gy - h, sw = Math.max(1, h * .028);
  const stem = o.seed ? '#b8a468' : STEM6[kind];
  const stemD = `M${f(x)} ${f(gy)} Q${f(x + lean * .2)} ${f(gy - h * .55)} ${f(hx)} ${f(hy + r * .4)}`;
  let s = pth(stemD, 'none', sw + 1.2, o.seed ? '#6a5a32' : '#3f5a2a') + pth(stemD, 'none', sw, stem);
  // leaves, near the ground, when the plant is big enough to show them
  if (h > 40) {
    const L = h * .2, lw = Math.max(1, h * .012), leafCol = o.seed ? '#a89a5a' : STEM6[kind];
    const leaf = (side, y, len, wide) => pth(`M${f(x)} ${f(y)} Q${f(x + side * len * .5)} ${f(y - len * wide)} ${f(x + side * len)} ${f(y - len * .5)} Q${f(x + side * len * .5)} ${f(y - len * .05)} ${f(x)} ${f(y)}Z`, leafCol, lw, SEPIA);
    if (kind === 'clover') {
      for (const [dx, dy] of [[-L * .9, -L * .2], [L * .7, -L * .5]]) {
        s += ln(x, gy - h * .1, x + dx, gy + dy - h * .1, stem, sw);
        for (const a of [-.9, 0, .9]) s += g(`translate(${f(x + dx)},${f(gy + dy - h * .1)}) rotate(${f(a * 50)})`, ell(0, -L * .28, L * .2, L * .3, '#7aa650', lw, SEPIA) + pth(`M${f(-L * .1)} ${f(-L * .3)} L0 ${f(-L * .2)} L${f(L * .1)} ${f(-L * .3)}`, 'none', lw, '#d8e8c0'));
      }
    } else if (kind === 'cornflower') {
      s += leaf(-1, gy - h * .3, L * 1.2, .12) + leaf(1, gy - h * .5, L, .12);
    } else if (kind === 'buttercup') {
      for (const side of [-1, 1]) s += g(`translate(${f(x + side * L * .6)},${f(gy - L * .2)})`, pth(`M0 ${f(L * .2)} L${f(-L * .4)} ${f(-L * .2)} L${f(-L * .15)} ${f(-L * .12)} L${f(-L * .2)} ${f(-L * .5)} L0 ${f(-L * .24)} L${f(L * .2)} ${f(-L * .5)} L${f(L * .15)} ${f(-L * .12)} L${f(L * .4)} ${f(-L * .2)}Z`, '#6f9e3e', lw, SEPIA));
    } else if (kind === 'poppy') {
      s += pth(`M${f(x)} ${f(gy - h * .1)} L${f(x - L * .3)} ${f(gy - h * .2)} L${f(x - L * .5)} ${f(gy - h * .16)} L${f(x - L * .7)} ${f(gy - h * .28)} L${f(x - L * .95)} ${f(gy - h * .24)} L${f(x - L * .8)} ${f(gy - h * .12)} L${f(x - L * .4)} ${f(gy - h * .06)}Z`, leafCol, lw, SEPIA);
    } else {
      s += leaf(-1, gy - h * .05, L * .8, .3) + leaf(1, gy - h * .25, L * .6, .3);
    }
  }
  if (o.bud && kind === 'poppy') {
    const bx = x - h * .22, by = gy - h * .74;
    s += pth(`M${f(x)} ${f(gy - h * .4)} Q${f(bx)} ${f(by - h * .2)} ${f(bx)} ${f(by)}`, 'none', sw, stem) + ell(bx, by + r * .4, r * .3, r * .44, '#8aa650', Math.max(.6, sw * .6), SEPIA);
  }
  const head = o.seed ? seedHead6(kind, r) : flowerHead6(kind, r);
  return s + g(`translate(${f(hx)},${f(hy)}) scale(1,${o.tilt || .86})`, head);
}

/* ---------- grass and hay, close ---------- */
// A tuft of grass blades at (x, gy), h tall.
function grassTuft6(x, gy, h, col = '#6f9e46', seed = 1, edge = '#4a6a2a') {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < 5; i++) {
    const bx = x + (i - 2) * h * .1, lean = (i - 2) * h * .16 + (r() - .5) * h * .2, bh = h * (.6 + r() * .4), w = Math.max(1, h * .04);
    d += `M${f(bx - w)} ${f(gy)} Q${f(bx + lean * .3)} ${f(gy - bh * .6)} ${f(bx + lean)} ${f(gy - bh)} Q${f(bx + lean * .3 + w)} ${f(gy - bh * .6)} ${f(bx + w)} ${f(gy)}Z`;
  }
  return pth(d, col, Math.max(.5, h * .016), edge);
}

/* ---------- saplings ---------- */
// A little fir, knee-high in its first year, (x, gy) its foot, h tall: three
// tiers of fresh green, a soft new tip.
function littleFir6(x, gy, h) {
  const sw = Math.max(.8, h * .03);
  let s = rct(x - h * .035, gy - h * .14, h * .07, h * .14, '#6b4a2e', sw, SEPIA);
  for (let i = 0; i < 3; i++) {
    const tb = gy - h * .1 - i * h * .25, tt = tb - h * .42, w = h * .36 * (1 - i * .24);
    s += pth(`M${f(x)} ${f(tt)} Q${f(x - w * .3)} ${f(tb - h * .14)} ${f(x - w)} ${f(tb)} Q${f(x)} ${f(tb - h * .06)} ${f(x + w)} ${f(tb)} Q${f(x + w * .3)} ${f(tb - h * .14)} ${f(x)} ${f(tt)}Z`, i === 2 ? '#5f9a52' : '#3f7a4a', sw, SEPIA);
    s += pth(`M${f(x - w * .5)} ${f(tb - h * .03)} Q${f(x - w * .2)} ${f(tb - h * .1)} ${f(x)} ${f(tb - h * .2)}`, 'none', sw * .8, '#8cc27a');
  }
  return s + ell(x, gy - h * .97, h * .03, h * .07, '#b8e08a', sw * .6, SEPIA);
}
// The same little fir, lifted, with its roots in a ball of soil, ready to
// plant (page 12).
function firRootball6(x, gy, h) {
  const b = h * .2, top = gy - b * 1.5;
  let s = pth(`M${f(x - b)} ${f(top)} C${f(x - b * 1.3)} ${f(top + b * .9)} ${f(x - b * .6)} ${f(gy)} ${f(x)} ${f(gy)} C${f(x + b * .6)} ${f(gy)} ${f(x + b * 1.3)} ${f(top + b * .9)} ${f(x + b)} ${f(top)} Q${x} ${f(top + b * .3)} ${f(x - b)} ${f(top)}Z`, '#6a4a2e', Math.max(1, h * .025), SEPIA);
  s += pth(`M${f(x - b * .6)} ${f(top + b * .5)} q${f(-b * .3)} ${f(b * .4)} ${f(-b * .5)} ${f(b * .5)} M${f(x + b * .4)} ${f(top + b * .8)} q${f(b * .3)} ${f(b * .3)} ${f(b * .6)} ${f(b * .3)} M${f(x)} ${f(gy - b * .3)} q${f(-b * .1)} ${f(b * .3)} ${f(b * .1)} ${f(b * .5)}`, 'none', Math.max(1, h * .015), '#e8d8b8');
  for (const [dx, dy] of [[-.4, .3], [.3, .5], [-.1, .8], [.5, .2]]) s += circ(x + dx * b, top + dy * b, b * .07, '#4a3220', 0, 'none');
  return s + littleFir6(x, top + b * .2, h - b * 1.3);
}
// A broad-leaved sapling, as tall as a child (h), its foot at (x, gy).
// kind: rowan (feathery leaves, red berries in autumn), hawthorn (thorny,
// with white may blossom in spring and red haws in autumn), birch (white
// bark with black marks, little three-cornered leaves), lime (heart-shaped
// leaves: the one for the manor garden). season colours the leaves.
function sapling6(kind, x, gy, h, season = 'summer') {
  const r = rng(Math.round(x + gy + h)), sw = Math.max(1, h * .014);
  const leafCol = { rowan: '#5f9a3e', hawthorn: '#4f8a38', birch: '#7ab04a', lime: '#7aaa48' }[kind];
  const autumnCol = { rowan: '#d0602a', hawthorn: '#a8782e', birch: '#e8b83a', lime: '#e0c048' }[kind];
  const col = season === 'autumn' ? autumnCol : leafCol;
  const bark = kind === 'birch' ? '#f2eee4' : kind === 'lime' ? '#7a6a5a' : '#6b4a2e';
  const tw = h * .035;
  // the stem and a few branches
  const branches = [[.35, -1, .3], [.5, 1, .34], [.65, -1, .26], [.78, 1, .22], [.88, -1, .14]];
  let wood = pth(`M${f(x - tw)} ${f(gy)} L${f(x - tw * .4)} ${f(gy - h)} L${f(x + tw * .4)} ${f(gy - h)} L${f(x + tw)} ${f(gy)}Z`, bark, sw * 1.4, SEPIA);
  if (kind === 'birch') for (let i = 1; i < 6; i++) wood += pth(`M${f(x - tw * .7)} ${f(gy - h * i * .14)} l${f(tw * .7)} ${f(-h * .01)}`, 'none', Math.max(1, h * .012), INK);
  const tips = [[x, gy - h]];
  for (const [t, side, len] of branches) {
    const bx = x, by = gy - h * t, ex = x + side * h * len, ey = by - h * len * .55;
    wood += pth(`M${f(bx)} ${f(by)} Q${f(bx + side * h * len * .5)} ${f(by - h * .02)} ${f(ex)} ${f(ey)}`, 'none', Math.max(1.2, h * .018), kind === 'birch' ? '#5a4030' : bark === '#f2eee4' ? '#6b4a2e' : bark);
    tips.push([ex, ey], [bx + side * h * len * .55, by - h * .06]);
    if (kind === 'hawthorn') wood += ln(bx + side * h * len * .3, by - h * .02, bx + side * h * len * .34, by - h * .06, SEPIA, 1.2);
  }
  // leaves along the twigs
  let leaves = '', extra = '';
  for (const [lx, ly] of tips) {
    for (let i = 0; i < (kind === 'rowan' ? 2 : 4); i++) {
      const px = lx + (r() - .5) * h * .14, py = ly + (r() - .5) * h * .1, a = (r() - .5) * 120, L = h * (kind === 'lime' ? .07 : .055);
      if (kind === 'rowan') {
        // a feathery leaf: a midrib with leaflets in pairs
        let lf = ln(0, 0, 0, -L * 2.6, SEPIA, Math.max(.6, sw * .6));
        for (let j = 0; j < 4; j++) lf += ell(-L * .32, -L * (.5 + j * .55), L * .32, L * .14, col, sw * .6, SEPIA) + ell(L * .32, -L * (.5 + j * .55), L * .32, L * .14, col, sw * .6, SEPIA);
        lf += ell(0, -L * 2.7, L * .14, L * .3, col, sw * .6, SEPIA);
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, lf);
      } else if (kind === 'lime') {
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, pth(`M0 0 C${f(-L * 1.1)} ${f(-L * .2)} ${f(-L * .9)} ${f(-L * 1.4)} 0 ${f(-L * 1.1)} C${f(L * .9)} ${f(-L * 1.4)} ${f(L * 1.1)} ${f(-L * .2)} 0 0Z`, col, sw * .7, SEPIA));
      } else if (kind === 'birch') {
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, pth(`M0 0 L${f(-L * .55)} ${f(-L * .7)} L0 ${f(-L * 1.3)} L${f(L * .55)} ${f(-L * .7)}Z`, col, sw * .7, SEPIA));
      } else {
        leaves += g(`translate(${f(px)},${f(py)}) rotate(${f(a)})`, pth(`M0 0 C${f(-L * .7)} ${f(-L * .3)} ${f(-L * .6)} ${f(-L * 1)} ${f(-L * .2)} ${f(-L * .9)} L0 ${f(-L * 1.2)} L${f(L * .2)} ${f(-L * .9)} C${f(L * .6)} ${f(-L * 1)} ${f(L * .7)} ${f(-L * .3)} 0 0Z`, col, sw * .7, SEPIA));
      }
    }
    if (kind === 'rowan' && season === 'autumn') for (let j = 0; j < 5; j++) extra += circ(lx + (r() - .5) * h * .06, ly + h * .03 + r() * h * .04, h * .014, '#c41e1a', .6, SEPIA);
    if (kind === 'hawthorn' && season === 'autumn') for (let j = 0; j < 3; j++) extra += circ(lx + (r() - .5) * h * .08, ly + r() * h * .05, h * .016, '#a8201a', .6, SEPIA);
    if (kind === 'hawthorn' && season === 'spring') for (let j = 0; j < 3; j++) extra += circ(lx + (r() - .5) * h * .1, ly + (r() - .5) * h * .08, h * .02, '#fbf6ee', .6, '#c8b8a8');
  }
  return wood + leaves + extra;
}

/* =====================================================================
   PART SIX · THE NEW CAST
   The prince at work (cape and coat off, sleeves rolled), the princess
   kneeling to plant, the woodcutters with forks, spades and baskets, at
   the wheel and with the tally board, the cape put by, and the birds that
   come to the mountain once there is seed on it.
   Everyone is drawn with Part Three's person() at their own height (feet
   at 0,0): the prince 236, the princess 232; Part Four's woodcutters as
   they were. The tools are drawn between the upper arms and the forearms,
   so the hands grip over them.
   ===================================================================== */

/* ---------- where a person's hands go ----------
   person() works out its shoulders and arms from the spec; these give the
   same numbers, so a tool can be put in the hands. */
function poseGeo6(sp) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, neckY = headCY + r * .92, shY = neckY + H * .03;
  const shW = H * .14, waistY = shY + H * sp.torso, hipW = shW * .8;
  return { H, r, headCY, shY, shW, waistY, tw: hipW * 1.08, armW: H * .06, sy: shY + H * .03 };
}
// The elbow and hand of one arm (side -1: the arm on the left of the
// picture) in a pose: Part Three's extra poses, and the few of person()'s
// own that the workers use.
function armAt6(sp, pose, side) {
  const G = poseGeo6(sp), H = G.H, sx = side * G.shW * .86, sy = G.sy;
  if (EXTRA_POSES[pose]) return EXTRA_POSES[pose]({ sx, sy, side, H, r: G.r, headCY: G.headCY, shW: G.shW, tw: G.tw, waistY: G.waistY });
  if (pose === 'point') return [[sx + side * H * .12, sy + H * .02], [sx + side * H * .27, sy - H * .03]];
  if (pose === 'hip') return [[sx + side * H * .12, sy + H * .13], [side * (G.tw + H * .005), G.waistY - H * .005]];
  if (pose === 'carry') return [[sx + side * H * .1, sy + H * .14], [side * H * .2, sy + H * .24]];
  if (pose === 'book') return [[sx + side * H * .04, sy + H * .16], [side * H * .07, sy + H * .14]];
  if (pose === 'up') return [[sx + side * H * .06, sy - H * .13], [sx + side * H * .09, sy - H * .32]];
  if (pose === 'wave') return [[sx + side * H * .1, sy - H * .02], [sx + side * H * .14, sy - H * .17]];
  return [[sx + side * H * .03, sy + H * .15], [sx + side * H * .035, sy + H * .29]];
}
// a pitchfork held across the body: the lower hand forward, the upper back
EXTRA_POSES.pitchLow6 = ({ sx, sy, side, H }) => [[sx + side * H * .03, sy + H * .15], [-side * H * .02, sy + H * .25]];
EXTRA_POSES.pitchHigh6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .14, sy - H * .02]];
// digging: one hand on the spade's grip, the other low on its handle
EXTRA_POSES.digTop6 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .13], [side * H * .12, sy + H * .06]];
EXTRA_POSES.digLow6 = ({ sx, sy, side, H }) => [[sx - side * H * .06, sy + H * .2], [-side * H * .107, sy + H * .26]];
// both hands up on the handles of the winding wheel, pulling down
// (standing beside the wheel, it on their right: one hand high on a
// handle, the other reaching across to the handle below)
EXTRA_POSES.gripHigh6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy - H * .12], [side * H * .05, sy - H * .33]];
EXTRA_POSES.gripAcross6 = ({ sx, sy, side, H }) => [[sx - side * H * .02, sy + H * .17], [-side * H * .06, sy + H * .135]];
// writing on a board held in the other arm
EXTRA_POSES.chalk6 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [-side * H * .01, sy + H * .09]];

// His forearms, a little warmer than his face from working outdoors, and
// the rolled sleeve: a clear band of shirt at the elbow, a shade darker
// than the sleeve, with the fold of the roll on it.
const FOREARM6 = '#eebb8c', CUFF6 = '#e6d8b8';
function cuff6(sp, e, h) {
  const w = sp.H * .06, a = Math.atan2(h[1] - e[1], h[0] - e[0]), L = w * .7;
  const x1 = e[0] + Math.cos(a) * L, y1 = e[1] + Math.sin(a) * L;
  const nx = -Math.sin(a) * w * .66, ny = Math.cos(a) * w * .66;
  let s = limb(`M${f(e[0])} ${f(e[1])} L${f(x1)} ${f(y1)}`, w * 1.42, CUFF6);
  for (const t of [.38, .72]) { const mx = e[0] + Math.cos(a) * L * t, my = e[1] + Math.sin(a) * L * t; s += ln(mx - nx, my - ny, mx + nx, my + ny, '#b8a67e', 1.6); }
  return s;
}
// The bare forearm and hand, drawn again over person()'s, warmer.
function forearm6(sp, e, h) {
  const w = sp.H * .06;
  return limb(`M${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, w, FOREARM6) + circ(h[0], h[1], w * .62, sp.skin, 2.2);
}
// A worker: person() with the tools in the hands. o.tool(hands) draws the
// tool, given the hands { L: [x, y], R: [x, y] }; it goes behind the
// forearms. A spec with cuffs6 gets rolled-up sleeves.
function worker6(sp, o = {}) {
  const arms = Object.assign({ L: 'down', R: 'down' }, o.arms || {});
  const at = { L: armAt6(sp, arms.L, -1), R: armAt6(sp, arms.R, 1) };
  const hands = { L: at.L[1], R: at.R[1] };
  let s = person(sp, Object.assign({}, o, { between: (o.between || '') + (o.tool ? o.tool(hands, at) : '') }));
  if (sp.cuffs6) for (const k of ['L', 'R']) if (o.noFore !== k) s += forearm6(sp, at[k][0], at[k][1]) + cuff6(sp, at[k][0], at[k][1]);
  return s;
}

/* ---------- the woodcutters at work ---------- */
// A pitchfork between two hands a and b (the tines beyond b), with a
// forkful of hay on it if hay.
function pitchfork6(a, b, hay) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const p0 = [a[0] - ux * 64, a[1] - uy * 64], p1 = [b[0] + ux * 34, b[1] + uy * 34];
  let s = ln(p0[0], p0[1], p1[0], p1[1], INK, 7.5) + ln(p0[0], p0[1], p1[0], p1[1], '#b0844f', 4.5);
  const a2 = Math.atan2(uy, ux) * 180 / Math.PI;
  let t = 'M0 -12 L0 12';
  for (const y of [-11, 0, 11]) t += ` M0 ${y} Q30 ${y * 1.1} 46 ${y * 1.2 - 6}`;
  s += g(`translate(${f(p1[0])},${f(p1[1])}) rotate(${f(a2)})`, pth(t, 'none', 3, '#6d777e') + (hay ? hayClump6(30, -14, 46) : ''));
  return s;
}
// A clump of hay, (x, y) its middle, w across.
function hayClump6(x, y, w) {
  const r = rng(Math.round(w * 3 + x));
  let s = pth(`M${f(x - w / 2)} ${f(y + w * .2)} Q${f(x - w * .4)} ${f(y - w * .34)} ${f(x)} ${f(y - w * .36)} Q${f(x + w * .5)} ${f(y - w * .3)} ${f(x + w / 2)} ${f(y + w * .22)} Q${f(x)} ${f(y + w * .34)} ${f(x - w / 2)} ${f(y + w * .2)}Z`, '#dcc173', 1.8, '#8a6a2a');
  let d = '';
  for (let i = 0; i < 16; i++) { const sx = x - w * .5 + r() * w, sy = y - w * .28 + r() * w * .5, a = -.8 + r() * 1.6, l = w * (.2 + r() * .3); d += `M${f(sx)} ${f(sy)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l * .5)}`; }
  return s + pth(d, 'none', 1.2, '#a8873c') + pth(d.replace(/M([\d.-]+) ([\d.-]+)/g, (m, a, b) => `M${f(+a + 2)} ${f(+b + 1)}`), 'none', .8, '#f1de9a');
}
// A wicker basket of little firs, each with its roots in a ball of soil:
// the basket's rim from hand a to hand b.
function firBasket6(a, b) {
  const w = Math.abs(b[0] - a[0]) + 30, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, h = w * .5;
  let s = '';
  for (const [dx, hh] of [[-.26, .9], [.04, 1.1], [.3, .8], [-.08, .75]]) s += littleFir6(x + dx * w, y - 4, h * hh);
  s += pth(`M${f(x - w / 2)} ${f(y)} L${f(x + w / 2)} ${f(y)} L${f(x + w * .4)} ${f(y + h)} Q${f(x)} ${f(y + h * 1.08)} ${f(x - w * .4)} ${f(y + h)}Z`, '#b8925a', 2.2, INK);
  for (let i = 1; i < 4; i++) s += pth(`M${f(x - w * (.5 - i * .02))} ${f(y + i * h / 4)} Q${f(x)} ${f(y + i * h / 4 + 4)} ${f(x + w * (.5 - i * .02))} ${f(y + i * h / 4)}`, 'none', 1.2, '#7a5a34');
  for (let i = 1; i < 7; i++) s += ln(x - w / 2 + i * w / 7, y + 2, x - w * .4 + i * w * .8 / 7, y + h - 2, '#8a6a40', 1);
  s += ell(x, y, w / 2, 5, '#9a7444', 2, INK);
  return s;
}
// The foreman's tally board: a board with chalk marks in fives, (0, 0) its
// middle, w across. n: the loads so far.
function tallyBoard6(w, n = 13) {
  const h = w * .66;
  let s = rct(-w / 2, -h / 2, w, h, '#3c3a36', 2.2, INK, { rx: 4 }) + rct(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 'none', 5, '#8a6038', { rx: 6 });
  let d = '';
  for (let i = 0; i < n; i++) {
    const grp = Math.floor(i / 5), j = i % 5, gx = -w * .38 + (grp % 3) * w * .28, gy = -h * .2 + Math.floor(grp / 3) * h * .42;
    if (j < 4) d += `M${f(gx + j * w * .045)} ${f(gy - h * .14)} l1 ${f(h * .28)}`;
    else d += `M${f(gx - w * .02)} ${f(gy + h * .1)} L${f(gx + w * .18)} ${f(gy - h * .1)}`;
  }
  return s + pth(d, 'none', 2.6, '#f2efe4', { 'stroke-linecap': 'round' });
}

// A woodcutter at work, feet at (0, 0). who: a spec (CUTTER_BIG and so on);
// job: 'hay' (forking hay), 'dig' (a spade), 'basket' (a basket of little
// firs), 'wheel' (both hands on the wheel's handles, the wheel on his
// right: put him so his hands meet the rim), 'tally' (the
// foreman's board and chalk).
function cutterAtWork6(who, job, o = {}) {
  const face = o.face || { eyes: 'open', mouth: 'smile' };
  if (job === 'hay') return worker6(who, { arms: { L: 'pitchLow6', R: 'pitchHigh6' }, face, tool: h => pitchfork6(h.L, h.R, true) });
  if (job === 'dig') return worker6(who, { arms: { L: 'digLow6', R: 'digTop6' }, face, tool: h => {
    const top = h.R, foot = [who.H * .07, 4], len = Math.hypot(top[0] - foot[0], top[1] - foot[1]) / 1.04;
    const a = Math.atan2(foot[1] - top[1], foot[0] - top[0]) * 180 / Math.PI - 90;
    return g(`translate(${f(top[0])},${f(top[1])}) rotate(${f(a)}) translate(0,${f(len * .5)})`, spade(len));
  }, }) + pth(`M${f(who.H * .07 - 34)} 2 Q${f(who.H * .07 - 20)} -16 ${f(who.H * .07)} -12 Q${f(who.H * .07 + 22)} -14 ${f(who.H * .07 + 36)} 2Z`, '#8a6a44', 2, INK);
  if (job === 'basket') return worker6(who, { arms: { L: 'carry', R: 'carry' }, face, tool: h => firBasket6(h.L, h.R) });
  if (job === 'wheel') return worker6(who, { arms: { L: 'gripAcross6', R: 'gripHigh6' }, face: o.face || { eyes: 'closed', mouth: 'grin' } });
  if (job === 'tally') return worker6(who, { arms: { L: 'book', R: 'chalk6' }, face, tool: h => g(`translate(${f(h.L[0] + who.H * .03)},${f(h.L[1] - who.H * .04)}) rotate(-6)`, tallyBoard6(who.H * .3)) });
  return person(who, { face });
}

/* ---------- birds ----------
   Side on, facing right, drawn round a body the robin's size (crownRobin):
   its middle at (0, 0), its feet at y = 22. sz: how big beside the robin. */
const BIRDS6 = {
  chaffinch: { sz: 1.04, back: '#9a6a48', breast: '#d98a6a', head: '#7a8ea8', wing: '#5a4a3a', bars: '#fbf6ea', tail: '#5a4a3a', beak: '#9aa0a8', thick: true },
  sparrow: { sz: 1.06, back: '#8a6a48', breast: '#c9c0a8', head: '#8a8a88', wing: '#7a5a3a', bars: '#efe8d8', tail: '#6a5038', beak: '#3a3430', thick: true, bib: true },
  thrush: { sz: 1.5, back: '#8a6a48', breast: '#f2e6c8', head: '#8a6a48', wing: '#7a5a3a', tail: '#7a5a3a', beak: '#5a4a3a', spots: true },
  blackbird: { sz: 1.65, back: '#2c2622', breast: '#3a322c', head: '#2c2622', wing: '#221c18', tail: '#221c18', beak: '#f0a020', ring: '#f0a020', long: true },
  skylark: { sz: 1.25, back: '#a8885a', breast: '#e6d6b0', head: '#a8885a', wing: '#8a6a44', tail: '#7a5a3a', beak: '#6a5a44', streaks: true, crest: true, long: true },
  woodpigeon: { sz: 2.4, back: '#9aa0b0', breast: '#c9a0a8', head: '#8a92a6', wing: '#8a90a2', bars: '#fbf6ea', tail: '#7a8092', beak: '#e0a050', pigeon: true }
};
// pose: 'perch', 'peck' (head down to the ground), 'fly'. berry: a red
// berry in its beak.
function bird6(kind, pose = 'perch', o = {}) {
  const B = BIRDS6[kind], hr = B.pigeon ? 6 : 8, fly = pose === 'fly';
  let s = '';
  // the tail
  // the tail: a long one slants down behind a perched bird, and streams
  // straight out behind a flying one
  if (B.pigeon) s += fly ? pth('M-16 -6 L-36 -6 L-36 6 L-14 7Z', B.tail, 1.4, SEPIA) + pth('M-36 -6 L-32 -6 L-32 6 L-36 6Z', '#3a3a44', 0, 'none')
    : pth('M-16 -6 L-36 4 L-33 12 L-13 8Z', B.tail, 1.4, SEPIA) + pth('M-36 4 L-32 2.6 L-29.6 10.6 L-33 12Z', '#3a3a44', 0, 'none');
  else if (B.long) s += pth(fly ? 'M-14 -6 L-32 -4 L-32 3 L-12 6Z' : 'M-14 -6 L-31 3 L-28 9 L-12 6Z', B.tail, 1.4, SEPIA);
  else s += pth('M-29 -4 L-14 -6 L-12 6Z', B.tail, 1.4, SEPIA);
  // the far wing, up, when flying
  if (fly) s += pth('M2 -8 C0 -22 -8 -36 -24 -48 L-22 -42 L-28 -41 L-24 -35 L-29 -32 C-20 -22 -14 -12 -8 -4Z', B.wing, 1.4, SEPIA);
  // the body and breast
  s += pth(B.pigeon ? 'M-16 4 C-18 -10 -6 -18 8 -15 C20 -12 22 0 16 8 C10 15 -6 15 -16 4Z' : 'M-14 4 C-16 -8 -6 -16 6 -14 C16 -12 20 -2 16 6 C10 14 -6 14 -14 4Z', B.back, 1.6, SEPIA);
  s += pth('M2 -10 C12 -8 16 0 12 8 C6 10 0 6 -1 -2Z', B.breast, 0, 'none');
  if (B.spots) for (const [x, y] of [[6, -6], [10, -3], [5, -1], [9, 2], [12, -7], [7, 4], [11, 6]]) s += pth(`M${x} ${y} l1.4 2.2 l-2.8 0Z`, '#4a3a2a', 0, 'none');
  if (B.streaks) s += pth('M5 -8 l1 3 M9 -6 l1 3 M6 -2 l1 3 M10 0 l1 3', 'none', 1.2, '#6a5034');
  // the near wing
  if (fly) s += pth('M8 -6 C6 -24 -6 -42 -30 -56 L-28 -49 L-35 -48 L-31 -41 L-38 -39 L-33 -33 L-38 -29 C-26 -20 -16 -10 -6 -2Z', B.wing, 1.6, SEPIA) + pth('M2 -12 C-2 -26 -12 -38 -26 -48 M-4 -10 C-10 -20 -20 -28 -32 -34', 'none', 1, B.bars || '#c9b996');
  else s += pth('M8 -6 C0 -10 -14 -6 -22 2 C-12 5 0 3 8 -1Z', B.wing, 1.4, SEPIA);
  if (B.bars && !fly) s += pth('M-2 -5 l-6 5 M-8 -4 l-6 5', 'none', 1.6, B.bars);
  // the head
  const hy = pose === 'peck' ? -2 : -15, hx = pose === 'peck' ? 16 : 9;
  s += circ(hx, hy, hr, B.head, 1.6, SEPIA);
  if (kind === 'chaffinch') s += pth(`M${hx - 2} ${hy + 4} C${hx + 4} ${hy + 6} ${hx + 7} ${hy + 3} ${hx + 7} ${hy}`, 'none', 3, B.breast);
  if (kind === 'sparrow') s += pth(`M${hx - 7} ${hy - 1} Q${hx - 2} ${hy - 6} ${hx + 5} ${hy - 4}`, 'none', 2.6, '#8a5a3a') + circ(hx + 2, hy + 3, 3, '#e6e0d0', 0, 'none');
  if (B.bib) s += pth(`M${hx + 4} ${hy + 3} q3 6 -2 9 q-2 -4 2 -9Z`, '#2a2420', 0, 'none');
  if (B.pigeon) s += pth(`M${hx - 6} ${hy + 6} q4 4 9 3`, 'none', 2.6, '#fbf6ea') + pth(`M${hx - 6} ${hy + 3} q4 3 8 2`, 'none', 1.6, '#5a9a7a');
  if (B.crest) s += pth(`M${hx - 6} ${hy - 5} L${hx - 9} ${hy - 13} L${hx - 1} ${hy - 8}Z`, B.head, 1.2, SEPIA);
  // the beak and the eye
  const bx = hx + hr - 1;
  s += B.thick ? pth(`M${bx - .5} ${hy - 3} L${bx + 6.5} ${hy + .5} L${bx - .5} ${hy + 3.5}Z`, B.beak, 1, SEPIA) : pth(`M${bx} ${hy - 1.5} L${bx + 7} ${hy + .6} L${bx} ${hy + 2.5}Z`, B.beak, 1, SEPIA);
  if (B.ring) s += circ(hx + 2, hy - 2, 2.8, B.ring, 0, 'none');
  s += circ(hx + 2, hy - 2, 1.7, INK, 0, 'none');
  if (o.berry) s += circ(bx + 8, hy + 2, 3.4, '#c8302a', 1, SEPIA) + circ(bx + 7, hy + 1, 1, 'rgba(255,255,255,.7)', 0, 'none');
  // legs
  if (!fly) s += ln(1, 11, -1, 22, SEPIA, 1.5) + ln(6, 11, 6, 22, SEPIA, 1.5) + (B.long && kind === 'skylark' ? ln(-1, 22, -6, 22, SEPIA, 1.2) : '');
  return s;
}
// A bird drawn at (x, y) (its middle), sc times the robin, flip to face left.
function birdAt6(kind, x, y, sc, flip, pose, o) {
  const k = sc * BIRDS6[kind].sz;
  return g(`translate(${f(x)},${f(y)}) scale(${f(flip ? -k : k)},${f(k)})`, bird6(kind, pose, o));
}
// A bird far off, flying: a little dark 'v', w across.
function birdFar6(x, y, w, up) {
  return pth(`M${f(x - w / 2)} ${f(y - (up ? w * .3 : 0))} Q${f(x - w / 4)} ${f(y - w * .28)} ${f(x)} ${f(y)} Q${f(x + w / 4)} ${f(y - w * .28)} ${f(x + w / 2)} ${f(y - (up ? w * .3 : 0))}`, 'none', Math.max(1.2, w * .08), '#3a3430');
}
