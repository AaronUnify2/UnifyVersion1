/* =====================================================================
   PART SIX · THE FRAMES: THE COVER, PAGE 1, THE SEASON PAGES AND THE
   END PAGE
   The cover: the gold medallion, the mountain in flower inside it, and the
   prince with a little fir. Page 1: the prince on the manor's doorstep,
   rolling up his sleeves, and the carts of grain and hay coming up the
   road. Spring and Summer, in their arches like the other parts' season
   pages. The end page: the prince and the princess plant the young lime on
   the lawn at dusk, the tree the family reads under on Part Seven's last
   page.
   Everything here is named with Fr6 (or a page's own ending: C6 the
   cover, 61 page 1, Sp6 Spring, Su6 Summer, E6 the end page), so nothing
   clashes with the other pages' files.
   ===================================================================== */

/* ---------- shared ---------- */

// The new lord's flag on the manor's pole, in the house's own units (the
// pole's top is at (0, -544)): the old lord's green, with a gold young tree
// where his owl was. (Part Seven flies the same flag.)
function goldTreeFr6(k = 1) {
  return g(`scale(${f(k)})`,
    pth('M-11 14 Q0 8 11 14Z', GOLD, 1.4) + rct(-1.6, -2, 3.2, 14, GOLD, 1.2) +
    pth('M0 -16 C9 -16 12 -9 10 -4 C13 0 8 6 0 4 C-8 6 -13 0 -10 -4 C-12 -9 -9 -16 0 -16Z', GOLD, 1.4) +
    pth('M-4 -9 Q-1 -12 3 -11', 'none', 1.2, '#fff3c0'));
}
function lordFlagFr6() {
  return pth('M3 -536 C34 -542 60 -526 92 -522 C76 -506 60 -486 3 -484Z', LORD_GREEN, 2.6) + g('translate(36,-510)', goldTreeFr6(.8));
}
// The manor as it is now: tidy, the ogre's logs gone, the new flag flying.
// o as for manorHouse (lit: the windows lit).
function manorFr6(o = {}) {
  return manorHouse(o) + lordFlagFr6();
}
// Smoke curling up from a chimney pot at (x, y), h tall.
function smokeFr6(x, y, h, col = 'rgba(240,240,240,.75)') {
  return pth(`M${f(x)} ${f(y)} C${f(x - h * .14)} ${f(y - h * .25)} ${f(x + h * .16)} ${f(y - h * .45)} ${f(x + h * .02)} ${f(y - h * .65)} C${f(x - h * .1)} ${f(y - h * .8)} ${f(x + h * .12)} ${f(y - h * .9)} ${f(x + h * .06)} ${f(y - h)}`, 'none', Math.max(3, h * .07), col, { 'stroke-linecap': 'round' });
}
// A wildflower meadow between x0 and x1, from y0 (far) to y1 (near): n
// plants, the nearer ones taller (up to h), each kind in drifts.
function meadowFr6(x0, x1, y0, y1, n, h, seed) {
  const r = rng(seed), kinds = ['poppy', 'cornflower', 'buttercup', 'clover', 'daisy'], list = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0);
    const v = Math.sin(x / 90 + y / 60) + Math.sin(x / 45 - y / 30) * .6;
    list.push([x, y, kinds[Math.floor((v + 1.6) / 3.2 * 5 + 5) % 5], r()]);
  }
  return list.sort((a, b) => a[1] - b[1]).map(([x, y, kind, q]) => {
    const k = .35 + .65 * (y - y0) / Math.max(1, y1 - y0), hh = h * k * (.7 + q * .5);
    return (q < .45 ? grassTuft6(x - hh * .3, y + 2, hh * .7, '#6f9e46', Math.round(q * 1000)) : '') + flowerPlant6(kind, x, y, hh, { lean: (q - .5) * .3 });
  }).join('');
}
// The princess standing, with her long hair, feet at (0, 0).
function princessFr6(o) {
  return longHair4(PRINCESS, -PRINCESS.H + PRINCESS.headR * 1.15) + person(PRINCESS, o);
}

/* ---------- the cover ---------- */
// Where the medallion is, and how big: the same on every part's cover.
const COVER_C6 = { cx: 600, cy: 440, R: 318 };
// The mountain inside it, and the prince in front (feet, and how big).
const MTN_C6 = { cx: 610, by: 560, w: 760 };
const PRINCE_C6 = { x: 750, y: 696, k: 1 };
// The carts on the track: where they wait (0 the foot, 1 the top), and
// where they meet when the track is tapped.
const CARTS_C6 = { full: .06, empty: .94, to: .5 };

// One cart on the far track, in the mountain's own units: t up the track,
// side 0 (the left track) or 1; full: piled with grain sacks.
function farCartFr6(t, side, full) {
  const [cx, cy] = trackAt6(t, side ? .53 : -.53), w = trackHw6(t) * .42;
  let s = '';
  if (full) for (const [dx, dy] of [[-.55, -.8], [0, -.9], [.55, -.8], [-.25, -1.5], [.3, -1.5]]) s += ell(cx + dx * w, cy + dy * w, w * .38, w * .42, '#e2cfa2', .8, INK);
  return s + rct(cx - w, cy - w * .85, w * 2, w, '#8a6038', 1, INK) + ln(cx - w, cy - w * .4, cx + w, cy - w * .4, '#5a3a1e', .8);
}
// The far track with its two carts free to move: the track as the
// mountain draws it, without its carts, then the carts, each in a group
// that runs along the track when tapped (the full one up, the empty one
// down; they meet halfway and go back).
function trackRollingFr6(C) {
  const track = inclineFar6({ carts: [.02, .02] }).replace(/<rect[^>]*fill="#8a6038"[^>]*\/>/g, '').replace(/<line[^>]*stroke="#5a3a1e" stroke-width="0\.8"[^>]*\/>/g, '');
  const move = (t0, side) => { const a = trackAt6(t0, side ? .53 : -.53), b = trackAt6(C.to, side ? .53 : -.53); return `--dx:${f(b[0] - a[0])}px;--dy:${f(b[1] - a[1])}px`; };
  return track + `<g class="cartFr6" style="${move(C.full, 0)}">${farCartFr6(C.full, 0, true)}</g><g class="cartFr6" style="${move(C.empty, 1)}">${farCartFr6(C.empty, 1, false)}</g>`;
}

// The prince in his cape, feet at (0, 0), a little fir in its ball of soil
// hanging from his right hand (gripped round the top of the ball), his
// other hand held out towards the mountain.
function princeFirC6() {
  const [, hd] = armAt6(PRINCE, 'down', 1), armW = PRINCE.H * .06;
  return person(PRINCE, { arms: { L: 'gesture', R: 'down' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }) +
    firRootball6(hd[0] + 6, hd[1] + 40, 150) + circ(hd[0], hd[1], armW * .62, PRINCE.skin, 2.2);
}

// Inside the medallion: a warm summer afternoon. The mountain in flower,
// the track up its middle with the great wheel at the top meadow, and the
// manor small at its foot flying the new flag. In front, the prince in his
// cape, holding up a little fir with its roots in a ball of soil, ready to
// plant; wildflowers all round his feet.
function coverSceneC6() {
  const M = MTN_C6, P = PRINCE_C6, k = M.w / MTN6.W;
  let s = `<linearGradient id="skyC6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0dc"/><stop offset=".6" stop-color="#bfd8e6"/><stop offset="1" stop-color="#f6e6bc"/></linearGradient>`;
  s += rct(270, 110, 660, 680, 'url(#skyC6)', 0, 'none');
  s += circ(392, 270, 120, 'url(#sunGlow)', 0, 'none', { opacity: .7 }) + circ(392, 270, 30, '#fff1b8', 2, '#e8c060');
  s += cloud(560, 190, 100) + cloud(800, 250, 80);
  // far hills either side of the mountain
  s += pth('M270 560 C340 520 420 512 480 540 L480 600 L270 600Z', '#9fbf8a', 2, '#6f8f5a') + pth('M760 540 C820 506 880 510 930 530 L930 600 L760 600Z', '#9fbf8a', 2, '#6f8f5a');
  // the mountain in flower, its track drawn separately so the carts can roll
  s += mountain6('flowers', { cx: M.cx, by: M.by, w: M.w, noTrack: true });
  const tr = trackRollingFr6(CARTS_C6);
  const [tx, ty] = mtnAt6(M, MTN6.foot), [ux, uy] = mtnAt6(M, MTN6.top);
  s += `<g data-tap="trackC6" data-px="${f((tx + ux) / 2)}" data-py="${f((ty + uy) / 2)}">${rct(tx - 44, uy - 26, (ux - tx) + 88, ty - uy + 40, 'transparent', 0, 'none')}${g(`translate(${f(M.cx)},${f(M.by)}) scale(${f(k * 1000) / 1000})`, tr)}</g>`;
  // the valley floor, summer green
  s += pth('M270 556 C420 546 520 560 640 552 C760 546 860 556 930 550 L930 800 L270 800Z', '#a9c878', 2, '#6f9248');
  // the manor at the mountain's foot, small, smoke from its chimney
  s += g('translate(452,598) scale(.15)', manorFr6()) + smokeFr6(490, 548, 50);
  // a lane up to it, and the meadow rising to us
  s += pth('M396 800 C420 700 470 640 470 604 L486 604 C500 650 520 720 560 800Z', '#e2cfa0', 1.6, '#a88a5a');
  s += pth('M270 640 C420 622 560 646 700 632 C800 624 880 636 930 630 L930 800 L270 800Z', '#93bd5c', 2, '#5f8a3a');
  s += meadowFr6(280, 920, 640, 700, 70, 40, 6101);
  // the prince's shadow, then the prince with his little fir
  s += ell(P.x + 30, P.y + 4, 80, 9, 'rgba(60,70,30,.25)', 0, 'none');
  s += g(`translate(${P.x},${P.y}) scale(${P.k})`, princeFirC6());
  // flowers close in front
  s += meadowFr6(290, 910, 712, 790, 46, 70, 6102);
  return s;
}

// A wildflower vine for either side of the medallion: a curling stem with
// leaves, and a poppy, a cornflower and a daisy on it.
function vineFr6(side, x0, cy) {
  const d = `M${x0} ${cy} C${x0 + side * 90} ${cy - 80} ${x0 + side * 120} ${cy - 200} ${x0 + side * 210} ${cy - 230} M${x0} ${cy + 40} C${x0 + side * 100} ${cy + 80} ${x0 + side * 130} ${cy + 200} ${x0 + side * 220} ${cy + 220}`;
  let s = pth(d, 'none', 2.4, SEPIA);
  const leaf = (x, y, a) => g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth('M0 0 C-8 -10 -6 -24 0 -30 C6 -24 8 -10 0 0Z', '#7aa04a', 1.4, SEPIA) + ln(0, -4, 0, -24, '#5d8137', 1));
  for (const [x, y, a] of [[x0 + side * 60, cy - 50, -50], [x0 + side * 150, cy - 196, -20], [x0 + side * 70, cy + 70, 230], [x0 + side * 160, cy + 196, 200]]) s += leaf(x, y, side * a);
  const heads = [['poppy', x0 + side * 108, cy - 118, 20], ['cornflower', x0 + side * 210, cy - 230, 17], ['daisy', x0 + side * 120, cy + 120, 17], ['poppy', x0 + side * 220, cy + 220, 18]];
  for (const [kind, x, y, r] of heads) s += g(`translate(${f(x)},${f(y)})`, flowerHead6(kind, r));
  return s;
}
// A hay bale with a grain sack leaning on it (where it began), feet at (0,0).
function grainAndHayFr6() {
  return strawBale(-70, 0, 120, 70, 6103) + g('translate(66,0)', grainSack(64, 90, '#d9c49a', 'sheaf'));
}

// The cover: the gold medallion with its crown, as on the other parts,
// with wildflower vines either side, the hay and grain the mountain began
// with on the left, and a spade with a little fir on the right. Tap the
// track: the full cart goes up as the empty one comes down, "click, click".
function p6Cover() {
  const { cx, cy, R } = COVER_C6;
  let s = vineFr6(-1, cx - R - 20, cy) + vineFr6(1, cx + R + 20, cy);
  s += g(`translate(${cx - R - 128},${cy + 250}) rotate(-4) scale(1.15)`, grainAndHayFr6());
  s += g(`translate(${cx + R + 116},${cy + 214}) rotate(8)`, spade(220)) + g(`translate(${cx + R + 178},${cy + 226}) scale(1.5)`, firRootball6(0, 0, 100));
  s += `<clipPath id="coverClipC6"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#coverClipC6)">${coverSceneC6()}</g>`;
  s += circ(cx, cy, R + 12, 'none', 24, GOLD) + circ(cx, cy, R, 'none', 2.5) + circ(cx, cy, R + 24, 'none', 2.5);
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    s += circ(cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12), 4.5, i % 2 ? '#9e2b2f' : '#2b4a8b', 1.2);
  }
  return s + crown(cx, cy - R - 30, 1.15);
}
function tapTrackC6(c) {
  if (c.el.classList.contains('rollingFr6')) return;
  c.once(c.el, 'rollingFr6', 3400);
  c.pop(+c.el.dataset.px + 90, +c.el.dataset.py - 30, 'click, click', 28, 300);
}

/* ---------- page 1 ---------- */

// Page 1: "The prince looked up at the bare mountain and knew just what to
// do. He sent for cartloads of grain…" A late autumn morning, the sun low
// on the left and mist in the valley. On the left, close, the manor's
// porch: the prince on the top step rolling up a sleeve and looking up at
// the bare mountain, his cape hung on the door, Boots sitting beside him
// with his tail up, the robin on the boot scraper. On the right the road
// curls away to the mountain's foot, where the woodcutters' tents are, with
// a line of carts on it getting smaller: grain carts piled with sacks and
// hay carts piled with bales. The nearest, piled with sacks, is driven by
// the farm brother, and the sawmill brother waves beside him.
const MTN61 = { cx: 870, by: 482, w: 700 };

// A horse for a farm cart, as Part Three draws the coach horse (going
// right, hooves at y = 0) but any colour, with a white blaze, and its mane
// in a group of its own that tosses when tapped.
function horseFr6(col, mane) {
  let s = '';
  for (const [x, k] of [[-30, -1], [-18, 1], [30, -1], [42, 1]]) s += ln(x, -50, x + k * 4, -2, INK, 9) + ln(x, -50, x + k * 4, -2, col, 6) + rct(x + k * 4 - 5, -6, 10, 6, '#3a2a1e', 0, 'none');
  s += pth('M-44 -52 C-48 -80 -20 -90 10 -88 C40 -90 58 -78 56 -52 C50 -40 -38 -40 -44 -52Z', col, 2.4);
  s += pth('M40 -82 C50 -104 62 -120 78 -124 L92 -106 C80 -100 66 -86 58 -64Z', col, 2.2);
  s += pth('M76 -126 C88 -130 106 -118 104 -106 C102 -100 94 -100 88 -104Z', col, 2) + pth('M90 -125 C96 -118 100 -112 101 -107', 'none', 3.4, '#f4efe6') + circ(86, -116, 2.4, INK, 0, 'none');
  s += `<g class="tailFr6">${pth('M-44 -70 C-60 -66 -64 -50 -58 -36', 'none', 6, mane) + pth('M-48 -66 C-58 -58 -60 -46 -54 -34', 'none', 3, mane)}</g>`;
  s += pth('M70 -128 l4 -12 l6 10', col, 1.4);
  // the mane, in locks down the neck, and the forelock
  const mn = pth('M44 -86 C52 -108 64 -122 76 -128', 'none', 6, mane) + pth('M46 -90 l-8 6 M52 -102 l-9 5 M59 -113 l-8 4 M66 -121 l-7 4 M76 -128 l-2 8', 'none', 3.4, mane, { 'stroke-linecap': 'round' });
  return s + `<g class="maneFr6">${mn}</g>`;
}

// A person sitting on a cart's bench, seen from the front, cut off at the
// waist (the cart's side hides the rest): x across, the waist at y waist,
// at size sc. Gives back [drawing, where the right hand is when its arm is
// 'hold'].
let SEAT_FR6 = 0;
function benchSitterFr6(sp, o, x, waist, sc) {
  const G = poseGeo6(sp), ty = waist - G.waistY * sc, id = 'benchFr6_' + (++SEAT_FR6);
  const s = `<clipPath id="${id}"><rect x="${f(x - sp.H * .5 * sc)}" y="${f(ty - sp.H * 1.2 * sc)}" width="${f(sp.H * sc)}" height="${f(waist + 4 - ty + sp.H * 1.2 * sc)}"/></clipPath><g clip-path="url(#${id})">${g(`translate(${f(x)},${f(ty)}) scale(${sc})`, person(sp, o))}</g>`;
  return [s, [x + sp.H * .065 * sc, ty + (G.sy + sp.H * .2) * sc]];
}

// A farm wagon going right, its wheels on y = 0, in the units of Part
// Three's royal coach (people at half size), and its horse harnessed in
// front as the coach's is. o.load: 'sacks' (the town's grain, with the
// wheat-sheaf mark) or 'hay' (bales); o.riders: [[spec, person options], …]
// on the front bench, the last one holding the reins; o.horse, o.mane: the
// horse's colours; o.sack: something to draw over the big front sack (a
// glint); o.wisp: something to draw on top of the hay.
function wagonFr6(o = {}) {
  let s = '';
  // the far wheels, just showing under the bed
  s += g('translate(-104,-44)', spokedWheel(40, 10)).replace(/fill="#d9b47c"/g, 'fill="#a88a5c"') + g('translate(58,-34)', spokedWheel(30, 8)).replace(/fill="#d9b47c"/g, 'fill="#a88a5c"');
  // the load, behind the side board
  if (o.load === 'hay') {
    for (const [x, gy, w, h, sd] of [[-156, -60, 62, 44, 1], [-96, -60, 62, 44, 2], [-36, -60, 62, 44, 3], [-150, -104, 62, 44, 4], [-90, -104, 62, 44, 5], [-30, -104, 56, 44, 6], [-122, -148, 62, 44, 7], [-62, -148, 60, 44, 8]]) s += strawBale(x, gy, w, h, 6110 + sd);
    if (o.wisp) s += o.wisp;
  } else {
    for (const [x, y, w, h] of [[-140, -96, 44, 50], [-100, -98, 44, 52], [-60, -96, 44, 50], [-20, -96, 40, 48], [-122, -136, 42, 48], [-82, -138, 44, 50], [-42, -134, 40, 46], [-100, -172, 40, 44], [-60, -170, 40, 44]]) s += g(`translate(${x},${y})`, grainSack(w, h, '#d9c49a', 'sheaf'));
    // the big sack at the back, leaning out, its mark towards us
    s += g('translate(-150,-104) rotate(-6)', grainSack(52, 62, '#e2cfa2', 'sheaf')) + (o.sack ? g('translate(-150,-104) rotate(-6)', o.sack) : '');
  }
  // the bench at the front, and the riders on it
  s += rct(10, -126, 84, 8, '#7a5432', 2) + ln(90, -126, 96, -150, '#7a5432', 5) + ln(90, -126, 96, -150, INK, 1.4);
  let hand = null;
  // (on a wagon going left, each rider is turned back round, so that
  // nobody is drawn the wrong way round and a wave goes the way it says)
  (o.riders || []).forEach(([sp, po], i, all) => {
    const x = 30 + i * 52, [d, h] = benchSitterFr6(sp, po, x, -124, .5);
    s += o.mirror ? g(`translate(${2 * x},0) scale(-1,1)`, d) : d;
    if (i === all.length - 1) hand = o.mirror ? [2 * x - h[0], h[1]] : h;
  });
  // the bed's side: planks between stakes, with an iron strap at each end
  s += rct(-164, -112, 266, 52, '#9a6a3e', 2.4) + ln(-164, -95, 102, -95, '#6b4a2e', 1.4) + ln(-164, -78, 102, -78, '#6b4a2e', 1.4);
  for (const x of [-150, -60, 30, 88]) s += rct(x - 4, -118, 8, 60, '#7a5432', 1.6);
  s += pth('M-164 -64 L102 -64', 'none', 2.4, '#5a3a22') + rct(-168, -116, 6, 58, '#4a4a48', 1.2) + rct(98, -116, 6, 58, '#4a4a48', 1.2);
  // the near wheels
  s += g('translate(-104,-44)', spokedWheel(44, 10)) + g('translate(58,-34)', spokedWheel(34, 8));
  // the horse in its harness (Part Three's, for the coach)
  const hd = hand ? [(hand[0] - 250) / .9, hand[1] / .9] : null;
  s += g('translate(250,0) scale(.9)', harnessBehind() + horseFr6(o.horse || '#9a6a42', o.mane || '#e8d8a8') + harnessOver(hd));
  return s;
}

// A wagon on the page: its middle at (x, gy), going right (dir 1) or left
// (dir -1), at size k, with its shadow thrown to the right by the low sun.
function wagonAtFr6(x, gy, k, dir, o) {
  return ell(x + 40 * k, gy + 2, 260 * k, 12 * k, 'rgba(70,60,30,.22)', 0, 'none') + g(`translate(${f(x)},${f(gy)}) scale(${f(dir * k)},${f(k)})`, wagonFr6(Object.assign({ mirror: dir < 0 }, o)));
}

// A wisp of hay on top of the bales, which blows off when the cart is
// tapped. Wagon units.
function wispFr6() {
  const d = 'M-110 -196 q22 -12 46 -6 M-104 -188 q24 -6 50 4 M-100 -202 q16 -16 38 -16 M-96 -192 q20 -2 42 10 M-112 -192 q10 -10 20 -8';
  return `<g class="wispFr6">${pth(d, 'none', 5.4, '#a8863a', { 'stroke-linecap': 'round' }) + pth(d, 'none', 3.4, '#f0d470', { 'stroke-linecap': 'round' })}</g>`;
}
// A glint on the big sack's mark (sack units, the mark at about (0, -24)).
function sackGlintFr6() {
  return `<g class="glintFr6">${circ(0, -24, 18, 'rgba(255,246,200,.7)', 0, 'none') + star4(0, -24, 26, '#fffbe0', { stroke: GOLD, 'stroke-width': 2.4 })}</g>`;
}

// A boot scraper by the step: an iron blade between two posts with curled
// tops, set in a stone. Foot at (0, 0); the robin stands on its top bar.
function bootScraperFr6() {
  let s = rct(-30, -8, 60, 10, '#b9ae96', 1.8, SEPIA);
  s += ln(-20, -8, -20, -40, INK, 5) + ln(20, -8, 20, -40, INK, 5) + ln(-22, -16, 22, -16, INK, 4);
  s += pth('M-20 -40 q-10 -2 -8 -10 q4 -6 9 0', 'none', 3.4, INK) + pth('M20 -40 q10 -2 8 -10 q-4 -6 -9 0', 'none', 3.4, INK) + ln(-20, -40, 20, -40, INK, 4);
  return s;
}

// The road, as a band from pts (its middle line, far end last) that
// narrows from w0 near us to w1 far away.
function roadFr6(pts, w0, w1, col, edge) {
  const n = pts.length, L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    const w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
    L.push([pts[i][0] - dy / d * w, pts[i][1] + dx / d * w]);
    R.push([pts[i][0] + dy / d * w, pts[i][1] - dx / d * w]);
  }
  const d = smooth(L) + ' L' + smooth(R.reverse()).slice(1) + 'Z';
  return pth(d, col, 1.6, edge);
}
const ROAD61 = [[1230, 796], [1100, 782], [960, 770], [820, 758], [680, 740], [570, 712], [590, 682], [700, 660], [840, 640], [960, 616], [1000, 598], [940, 580], [840, 566], [740, 552], [706, 538], [760, 524], [820, 512], [852, 498], [866, 487]];

// Ploughed and stubble fields across the valley, hedges between them, and
// trees gone gold. Behind the road and the carts.
function valley61() {
  let s = `<linearGradient id="vale61" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdbf92"/><stop offset=".4" stop-color="#b9a764"/><stop offset="1" stop-color="#a39248"/></linearGradient>`;
  s += pth('M380 476 C560 470 760 480 900 474 C1020 470 1120 478 1210 474 L1210 810 L380 810Z', 'url(#vale61)', 2, '#7f743c');
  // fields: a ploughed one, a green one, stubble
  s += pth('M980 600 C1060 590 1140 596 1210 590 L1210 690 C1140 694 1060 690 990 700Z', '#9a7a52', 1.4, '#6b5236') + pth('M1000 620 L1210 612 M1000 640 L1210 632 M996 660 L1210 652 M994 680 L1210 672', 'none', 1.4, '#7a5a3a');
  s += pth('M420 540 C500 532 600 536 660 540 L640 580 C560 584 480 582 420 586Z', '#a9b46a', 1.4, '#7f8a44');
  s += pth('M1000 520 C1080 512 1150 516 1210 512 L1210 560 C1140 564 1060 562 1000 568Z', '#a9b46a', 1.4, '#7f8a44');
  // hedges, dark and bare
  const r = rng(6111);
  for (const [x0, y0, x1, y1] of [[400, 590, 700, 596], [960, 572, 1210, 566], [984, 700, 1210, 694], [400, 530, 690, 526], [950, 506, 1210, 502]]) {
    let h = '';
    for (let x = x0; x < x1; x += 9) { const y = y0 + (y1 - y0) * (x - x0) / (x1 - x0); h += circ(x, y - 4 - r() * 3, 6 + r() * 3, '#6f6a38', 0, 'none'); }
    s += h + pth(`M${x0} ${y0} L${x1} ${y1}`, 'none', 1.4, '#4f4a28');
  }
  // trees along the hedges, gold and bare
  s += leafyTree(470, 592, 120, 6112, 'autumn') + leafyTree(1150, 568, 140, 6113, 'autumn') + leafyTree(1060, 508, 70, 6114, 'autumn') + leafyTree(640, 530, 60, 6115, 'autumn');
  return s;
}

// The mist lying in the valley in the morning: soft white bands, thickest
// low down at the mountain's foot.
function mist61() {
  let s = '';
  for (const [x, y, w, h, a] of [[640, 492, 520, 26, .7], [980, 486, 460, 22, .65], [820, 512, 380, 16, .5], [560, 520, 300, 14, .45], [1090, 530, 260, 14, .45]]) s += ell(x, y, w / 2, h, `rgba(250,246,236,${a})`, 0, 'none');
  return s;
}

function p6Page1() {
  const M = MTN61;
  // the morning sky, warm low down and on the left where the sun is
  let s = `<linearGradient id="sky61" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dbad6"/><stop offset=".6" stop-color="#d9dfd8"/><stop offset="1" stop-color="#f6dcae"/></linearGradient>`;
  s += `<radialGradient id="sun61" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(330,300) scale(520)"><stop offset="0" stop-color="#fff1c4" stop-opacity=".95"/><stop offset=".45" stop-color="#fbe0a4" stop-opacity=".45"/><stop offset="1" stop-color="#fbe0a4" stop-opacity="0"/></radialGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky61)', 0, 'none') + rct(-10, -10, 1220, 820, 'url(#sun61)', 0, 'none');
  s += cloud(700, 120, 110) + cloud(1060, 90, 90);
  // rooks flying out to the fields
  for (const [x, y, k] of [[620, 210, 1], [652, 196, .9], [680, 220, .85]]) s += pth(`M${x - 9 * k} ${y} q${5 * k} ${-6 * k} ${9 * k} 0 q${4 * k} ${-6 * k} ${9 * k} 0`, 'none', 2, '#3a3530');
  // the bare mountain, then the valley with its mist
  s += mountain6('bare', { cx: M.cx, by: M.by, w: M.w });
  s += valley61();
  // the woodcutters' tents and a fire at the foot
  s += g('translate(934,488) scale(.2)', cuttersTent()) + g('translate(978,492) scale(.18)', cuttersTent()) + smokeFr6(958, 488, 34, 'rgba(240,240,240,.7)');
  s += mist61();
  // the road, and the carts on it, the farthest first
  s += roadFr6(ROAD61, 120, 10, '#dcc996', '#a88f62');
  s += pth(smooth(ROAD61.slice(1, 8)), 'none', 2, 'rgba(150,120,70,.3)', { 'stroke-dasharray': '10 12' });
  s += wagonAtFr6(846, 499, .08, 1, { load: 'hay', riders: [[TOWNMAN, { face: { eyes: 'open', mouth: 'smile' } }]], horse: '#c9b49a', mane: '#f4efe6' });
  s += wagonAtFr6(796, 515, .12, 1, { load: 'sacks', riders: [[TOWNMAN, { face: { eyes: 'open', mouth: 'smile' } }]] });
  s += wagonAtFr6(850, 568, .22, -1, { load: 'sacks', riders: [[QUEUERS[6], { face: { eyes: 'open', mouth: 'smile' } }]], horse: '#6b4a32', mane: '#2e2218' });
  // the hay cart: tap it and a wisp blows off
  s += `<g data-tap="hay61" data-px="700" data-py="600">${rct(630, 570, 240, 96, 'transparent', 0, 'none')}${wagonAtFr6(704, 662, .4, 1, { load: 'hay', riders: [[TOWNMAN, { face: { eyes: 'open', mouth: 'smile' } }]], horse: '#c9b49a', mane: '#f4efe6', wisp: wispFr6() })}</g>`;
  // the brothers' wagon, nearest, coming this way along the road
  const C1 = { x: 960, gy: 772, k: .88 };
  const riders = [[SAWYER, { arms: { L: 'wave', R: 'down' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' } }], [FARMER, { arms: { L: 'hold', R: 'hold' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } }]];
  s += ell(C1.x + 30, C1.gy + 4, 250, 12, 'rgba(70,60,30,.25)', 0, 'none');
  s += `<g data-tap="horse61" data-px="${C1.x - 250}" data-py="${C1.gy - 110}"><g class="teamFr6">${g(`translate(${C1.x},${C1.gy}) scale(${-C1.k},${C1.k})`, wagonFr6({ load: 'sacks', riders, sack: sackGlintFr6(), mirror: true }))}</g>${rct(C1.x - 320, C1.gy - 120, 140, 120, 'transparent', 0, 'none')}</g>`;
  // the big sack's hit area (tap: its mark glints)
  const sk = [C1.x + 150 * C1.k, C1.gy - 140 * C1.k];
  s += `<g data-tap="sack61" data-px="${f(sk[0])}" data-py="${f(sk[1])}">${rct(sk[0] - 50, sk[1] - 56, 100, 96, 'transparent', 0, 'none')}</g>`;
  // the gravel in front of the house, and the lawn's edge
  s += pth('M-10 676 C140 672 320 676 470 684 C520 700 540 760 520 810 L-10 810Z', '#e2d6b6', 2, '#a8987a');
  // the manor's porch, close, cut off where its gable ends
  s += `<clipPath id="house61"><rect x="-10" y="-10" width="412" height="820"/></clipPath><g clip-path="url(#house61)">${g('translate(190,668) scale(2.3)', manorHouse({}))}</g>`;
  // the cape on its hook on the door
  s += g('translate(146,468)', capeOnHook6(150));
  // Boots on the step, tail up; the prince rolling up his sleeve
  s += g('translate(226,650) scale(.68)', bootsCat('sit', { boots: true }));
  s += ell(330, 650, 60, 6, 'rgba(60,50,30,.2)', 0, 'none');
  s += g('translate(306,650) scale(.86)', princeAtWork6('roll', { face: { eyes: 'up', look: 1, mouth: 'smile' } }));
  // the boot scraper, with the robin on it
  s += g('translate(414,700)', bootScraperFr6());
  // fallen leaves on the gravel and the steps
  const q = rng(6116), cols = ['#d9822b', '#c0502a', '#e3b03a', '#b5452f'];
  for (let i = 0; i < 16; i++) s += g(`translate(${f(20 + q() * 480)},${f(700 + q() * 90)}) rotate(${f(q() * 360)}) scale(${f(.8 + q() * .5)})`, autumnLeafFr6(cols[i % 4]));
  return s;
}
const ROBIN61 = [414, 642, .8, false];
// A fallen leaf (a little beech leaf), centred at (0, 0).
function autumnLeafFr6(col) {
  return pth('M-9 0 C-6 -6 4 -7 9 0 C4 7 -6 6 -9 0Z', col, 1.2, SEPIA) + ln(-9, 0, 8, 0, SEPIA, .8);
}

// The taps: a wisp blows off the hay; the horse tosses its mane, "brrr";
// the mark on the big sack glints.
function tapHay61(c) {
  c.once(c.el, 'blowFr6', 2600);
}
function tapHorse61(c) {
  c.once(c.el, 'brrrFr6', 1200);
  c.pop(+c.el.dataset.px - 20, +c.el.dataset.py - 70, 'brrr!', 30);
}
function tapSack61(c) {
  c.once(c.pg.querySelector('.glintFr6'), 'shineFr6', 1400);
  c.sparks(+c.el.dataset.px, +c.el.dataset.py - 20, 10, [GOLD, '#fff3c0', '#e6bd55'], 70);
}

// Page 1's second picture, "A Grain Is a Seed": a wheat grain drawn big and
// cut in half lengthwise, its coat, its food store and its baby plant
// labelled, a small ear of wheat beside it for size, and two arrows out of
// it: to a loaf, "eat it", and to a grain sprouting in the soil, "sow it".
function p6Vig1() {
  let s = vigSheet('A Grain Is a Seed', 601, 30);
  // the ear of wheat, about the size it really is, one grain ringed
  s += pth('M58 352 Q60 260 64 182', 'none', 2.6, '#b08a3a');
  for (let i = 0; i < 8; i++) {
    const y = 178 - i * 11, side = i % 2 ? 1 : -1;
    s += pth(`M${64 + side * 5} ${y - 6} l${side * 6} -20`, 'none', 1, '#b08a3a');
    s += ell(64 + side * 5, y, 5, 8, '#e0b44a', 1.2, '#8a6420', { transform: `rotate(${side * 22} ${64 + side * 5} ${y})` });
  }
  s += pth('M64 100 l0 -22', 'none', 1, '#b08a3a') + ln(62, 250, 46, 236, '#b08a3a', 2) + ell(42, 232, 5, 14, '#c8a048', 1, '#8a6420', { transform: 'rotate(-40 42 232)' });
  s += circ(69, 156, 9, 'none', 1.6, SEPIA);
  s += pth('M76 150 L150 122 M76 163 L150 302', 'none', 1.4, SEPIA, { 'stroke-dasharray': '4 5' });
  // the grain, cut in half: its coat, the white food store, and the baby
  // plant at the bottom, with a tiny shoot and a tiny root folded inside
  const out = 'M214 106 C264 108 286 170 282 222 C278 282 250 322 212 324 C172 322 146 282 144 222 C142 166 166 106 214 106Z';
  const inner = 'M214 116 C256 118 274 172 271 222 C268 276 244 312 212 314 C180 312 156 276 155 222 C154 170 174 116 214 116Z';
  s += pth(out, '#b07a3e', 2.6, SEPIA) + pth(inner, '#fbf3df', 1.2, '#c89a5e');
  const r = rng(6017);
  for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()), x = 213 + Math.cos(a) * d * 46, y = 206 + Math.sin(a) * d * 76; s += circ(x, y, 2.4, '#efe2c2', 0, 'none'); }
  s += pth('M214 106 l-8 -14 M214 106 l0 -16 M214 106 l8 -14', 'none', 1.3, '#b07a3e');
  const germ = 'M178 286 C176 266 192 256 206 262 C222 268 226 292 216 306 C206 318 184 312 178 286Z';
  s += pth(germ, '#e9cf6a', 1.8, '#9a7a2a') + pth('M198 284 C196 274 202 266 210 266', 'none', 2.4, '#7aa04a') + pth('M196 290 C194 298 196 304 200 308', 'none', 2.2, '#f4ead0', { 'stroke-linecap': 'round' });
  // the labels
  s += ln(268, 150, 302, 132, SEPIA, 1.2) + note(306, 138, 'the coat', 26);
  s += ln(236, 206, 302, 206, SEPIA, 1.2) + note(306, 212, 'the food store', 26) + note(306, 240, '(we grind it into flour)', 24);
  s += ln(222, 292, 302, 290, SEPIA, 1.2) + note(306, 296, 'the baby plant', 26);
  // two ways to go: eat it, or sow it
  s += pth('M178 330 Q150 344 132 356', 'none', 2.6, SEPIA) + arrowHead(132, 356, Math.atan2(12, -18), 11, 2.6);
  s += pth('M248 326 Q340 346 420 346', 'none', 2.6, SEPIA) + arrowHead(420, 346, 0, 11, 2.6);
  // the loaf
  s += pth('M58 416 C52 380 84 360 120 360 C156 360 188 380 182 416 Q120 424 58 416Z', '#d99a52', 2.4, SEPIA) + pth('M86 382 l12 -14 M112 376 l12 -14 M138 380 l12 -14', 'none', 2.4, '#a8682e') + pth('M70 406 Q120 412 170 406', 'none', 1.4, '#f2c88a');
  s += note(196, 402, 'eat it', 26);
  // the grain sprouting in the soil: a root down, a green shoot up
  s += rct(430, 384, 132, 40, '#8a6a48', 1.6, SEPIA) + pth('M430 384 h132', 'none', 2.4, '#5f4a30');
  s += pth('M490 404 C488 416 478 422 474 424 M492 406 C496 416 504 420 508 424 M488 406 C486 414 490 420 488 424', 'none', 1.8, '#f4ead0');
  s += ell(492, 398, 12, 7, '#d9a83a', 1.6, '#8a6420') + pth('M496 392 C498 372 494 354 500 336', 'none', 3, '#6f9e46') + pth('M498 364 C508 352 520 348 530 348 C520 356 510 362 498 368Z', '#7aaa48', 1.2, '#4f7a30');
  s += note(436, 374, 'sow it', 26, 'end');
  s += note(300, 448, 'The food store feeds the baby plant', 24, 'middle') + note(300, 474, 'until its leaves can feed it.', 24, 'middle');
  return s;
}

/* ---------- Spring ---------- */

// Spring, the season page (no words), in its arch like the other parts'
// season pages. Early spring on a soft grey morning: the farmer's field
// below the mountain, its swales full and the bushes on their banks in
// blossom, the farmer and his wife walking along a bank; in front, the
// lambs in the next field, the children watching them over the fence;
// swallows back, swooping low. The mountain behind is still brown under
// its hay (page 9's green is the surprise), with grey rain clouds
// gathering on top. Tap the lambs: they skip, "baa!". Tap the swallows:
// they swoop round and back.

// A swallow flying, facing right, about 90 long with its tail streamers:
// dark blue back, cream underneath, a red throat. Centred at (0, 0).
function swallowFr6() {
  let s = pth('M-18 -1 L-48 -10 L-26 1 L-50 9 L-18 3Z', '#1f2c58', 1.4, INK);
  s += pth('M-6 2 C-16 12 -30 20 -44 24 C-28 12 -16 6 4 2Z', '#1f2c58', 1.4, INK);
  s += pth('M-22 0 C-8 -7 12 -8 24 -3 C28 -1 28 2 24 3 C12 6 -8 6 -22 0Z', '#24346a', 1.8, INK);
  s += pth('M-14 2 C-2 5 12 5 21 2 C14 6 -2 7 -14 2Z', '#f4ead6', 0, 'none') + circ(21, 0, 3.4, '#b5452f', 0, 'none');
  s += pth('M26 -2 L33 0 L26 2Z', INK, 0, 'none') + circ(20, -2.5, 1.4, '#fff', 0, 'none');
  s += pth('M-2 -4 C-10 -22 -26 -32 -44 -38 C-26 -24 -14 -12 6 -4Z', '#24346a', 1.6, INK) + pth('M-8 -10 C-16 -20 -26 -27 -36 -32', 'none', 1, '#4a5a8a');
  return s;
}
// The fields below the mountain, in units like Part Four's swale field
// drawn flatter: y on the page = y in the field × k + dy.
const FIELDSP6 = { k: .42, dy: 318 };
const fieldYSp6 = y => y * FIELDSP6.k + FIELDSP6.dy;

// A bush on a swale's bank (Part Four's) in blossom: its berries turned to
// flowers, and the whole of it frothing white and pink. Foot at (0, 0).
function blossomBushFr6(seed) {
  const r = rng(seed);
  let s = bankBush4({ seed }).replace(/#c8392f/g, '#fbf1f4');
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.28, d = r() * 34, x = Math.cos(a) * d, y = -52 + Math.sin(a) * d * .9;
    s += circ(x, y, 4.6 + r() * 2, i % 3 ? '#fbf3f4' : '#f4cdd8', 1, '#c98a9a');
  }
  return s;
}

function p6Spring() {
  let s = `<linearGradient id="skySp6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b4bf"/><stop offset=".6" stop-color="#d9dcd8"/><stop offset="1" stop-color="#ece6d2"/></linearGradient>`;
  s += rct(0, 0, 1200, 800, 'url(#skySp6)', 0, 'none');
  // far hills, then the mountain, still brown under its hay
  s += pth('M140 452 C240 420 330 412 420 436 L420 470 L140 470Z', '#a3ad98', 1.6, '#7a8670') + pth('M800 436 C900 404 990 410 1060 430 L1060 470 L800 470Z', '#a3ad98', 1.6, '#7a8670');
  s += mountain6('hay', { season: 'spring', cx: 600, by: 452, w: 820 });
  // the grey rain clouds gathering on its top
  s += shade6(rainCloud4(350, 200, 130, 0) + rainCloud4(880, 196, 140, 0), '#e9edf2', .3) + rainCloud4(486, 150, 200, .2) + rainCloud4(724, 142, 220, .4) + rainCloud4(606, 112, 190, .3);
  // the farmer's field: early green, the swales full, blossom on the banks
  s += pth(`M0 ${f(fieldYSp6(250))} C300 ${f(fieldYSp6(226))} 800 ${f(fieldYSp6(222))} 1200 ${f(fieldYSp6(246))} L1200 800 L0 800Z`, '#a9c27a', 2, '#7a9354');
  s += g(`translate(0,${FIELDSP6.dy}) scale(1,${FIELDSP6.k})`, swaleField4({ full: true }));
  const r = rng(6201);
  for (let j = 1; j < SWALES4.length; j++) {
    for (let x = 180 + r() * 60; x < 1040; x += 150 + r() * 110) {
      const k = .26 + j * .07;
      s += g(`translate(${f(x)},${f(fieldYSp6(swaleAt4(j, x) + SWALES4[j][2] * 1.3))}) scale(${f(k)})`, blossomBushFr6(620 + j * 10 + Math.round(x)));
    }
  }
  // the farmer and his wife, walking along a bank to look at the water
  const bank = x => fieldYSp6(swaleAt4(2, x) + SWALES4[2][2] * 1.45);
  s += g(`translate(760,${f(bank(760))}) scale(.3)`, person(FIELD_FARMER, { arms: { L: 'point', R: 'down' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  s += g(`translate(712,${f(bank(712))}) scale(.3)`, person(FIELD_WIFE, { arms: { L: 'down', R: 'hip' }, face: { eyes: 'open', look: 1, mouth: 'smile' } }));
  // the lambs' field in front, and the fence between
  s += pth('M0 652 C300 640 700 648 1200 636 L1200 800 L0 800Z', '#9fc46c', 2.4, '#6f9446');
  // the children, leaning on the fence to watch the lambs
  s += g('translate(330,660) scale(.62)', person(FIELD_GIRL, { arms: { L: 'hold', R: 'hold' }, face: { eyes: 'open', look: 1, mouth: 'grin' } }));
  s += g('translate(392,662) scale(.62)', person(FIELD_BOY, { arms: { L: 'up', R: 'hold' }, face: { eyes: 'wide', look: 1, mouth: 'O' } }));
  s += fence(150, 666, 1060);
  // daisies in the grass
  const q = rng(6202);
  for (let i = 0; i < 60; i++) { const x = 150 + q() * 900, y = 680 + q() * 110; s += g(`translate(${f(x)},${f(y)}) scale(${f(.5 + (y - 680) / 220)})`, flowerHead6('daisy', 6)); }
  // the lambs: tap them and they skip, "baa!"
  let lambs = '';
  for (const [x, y, k, flip] of [[456, 742, 1.7, 1], [600, 764, 1.9, -1], [736, 726, 1.5, 1], [548, 708, 1.3, -1]]) lambs += g(`translate(${x},${y}) scale(${flip * k},${k})`, lamb());
  s += `<g data-tap="lambsSp6" data-px="590" data-py="660">${rct(420, 640, 340, 140, 'transparent', 0, 'none')}${lambs}</g>`;
  // the swallows, back from the south, swooping low over the field
  let sw = '';
  for (const [x, y, k, a] of [[360, 330, .8, 12], [520, 400, .62, -8], [880, 300, .7, 18]]) sw += g(`translate(${x},${y}) rotate(${a}) scale(${k})`, swallowFr6());
  s += `<g data-tap="swallowsSp6" data-px="620" data-py="300">${rct(300, 260, 640, 170, 'transparent', 0, 'none')}<g class="swoopSp6">${sw}</g></g>`;
  return hoursFrame(s, blossomSprig(), g('scale(.78)', swallowFr6()));
}
// the robin on the fence's last post but one
const ROBIN_SP6 = [990, 566, .9, true];
function tapLambsSp6(c) {
  c.once(c.el, 'hopping', 1300);
  c.pop(600, 650, 'baa!', 32);
}
function tapSwallowsSp6(c) {
  c.once(c.el, 'swoopingSp6', 2200);
}

/* ---------- Summer ---------- */

// Summer, the season page (no words). Bright noon, high summer, seen from
// low down in the long grass at the mountain's foot: a skylark rising
// high in the blue and singing, a bumblebee on a clover head, a poppy just
// bursting out of its bud. The slope behind is soft and out of focus, and
// the whole mountain stays out of sight (page 12 shows it). The robin sits
// on an old stump. Tap the lark: it sings, "tirra-lirra!". Tap the bee: it
// buzzes, "bzzz". Tap the poppy: it opens wide, then folds back into its
// bud.

// A bumblebee, sitting, facing left: fat and furry, yellow and black with
// a white tail. Centred at (0, 0), about 60 long.
function bumbleFr6() {
  let s = ell(4, -20, 15, 8, 'rgba(232,240,248,.75)', 1.2, '#8a9aaa', { transform: 'rotate(-24 4 -20)' }) + ell(14, -17, 12, 7, 'rgba(232,240,248,.75)', 1.2, '#8a9aaa', { transform: 'rotate(16 14 -17)' });
  for (const [x, k] of [[-12, -1], [-2, 1], [8, -1]]) s += pth(`M${x} 8 l${k * 3} 9 l${-k * 3} 4`, 'none', 2, INK);
  s += ell(8, 2, 17, 14, '#2a2420', 2.2, INK);
  s += pth('M2 -11 C7 -6 7 9 2 15 L-1 15 C3 9 3 -6 -2 -11Z', '#f2c230', 0, 'none') + ell(21, 3, 6, 10, '#f6f2ea', 1.4, INK);
  s += ell(-11, -1, 11, 12, '#f2c230', 2, INK) + circ(-23, 1, 7, '#2a2420', 1.6, INK) + circ(-25, -1, 1.6, '#fff', 0, 'none');
  s += pth('M-26 -5 Q-32 -14 -36 -14 M-23 -6 Q-26 -16 -30 -18', 'none', 1.4, INK);
  // fur: little strokes round the edge
  let fz = '';
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, x = 4 + Math.cos(a) * 25, y = 1 + Math.sin(a) * 14; fz += `M${f(x)} ${f(y)} l${f(Math.cos(a) * 3)} ${f(Math.sin(a) * 3)}`; }
  return s + pth(fz, 'none', 1.2, '#4a3a20');
}
// A poppy just bursting out of its bud: one green sepal fallen open, the
// crumpled red petals pushing out. Foot of the head at (0, 0), about 70
// tall.
function poppyBudFr6() {
  let s = pth('M-30 -10 C-36 -40 -14 -64 4 -62 C24 -66 38 -40 30 -12 C24 0 -22 2 -30 -10Z', '#dc3a2d', 2, '#7a1a12');
  s += pth('M-18 -16 l8 -26 M2 -12 l-2 -40 M16 -16 l-6 -30 M-8 -40 l12 6', 'none', 1.4, '#9e2018');
  s += pth('M-4 0 C-30 6 -46 -14 -42 -36 C-32 -24 -18 -10 -4 0Z', '#7a9a48', 1.8, SEPIA);
  s += pth('M4 0 C26 0 34 -20 26 -40 C22 -24 14 -10 4 0Z', '#86a650', 1.8, SEPIA);
  s += pth('M-30 -14 l-4 -3 M-36 -24 l-4 -2 M22 -12 l4 -3 M27 -24 l4 -2', 'none', 1, '#4f6a2a');
  return s + circ(0, 2, 6, '#6f9e46', 1.4, SEPIA);
}
// The slope behind, soft and out of focus: green with drifts of flowers,
// blurred.
function slopeBlurSu6() {
  let s = `<filter id="blurSu6" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>`;
  let b = pth('M100 600 C340 560 640 440 900 300 C980 256 1040 220 1110 190 L1110 820 L100 820Z', '#9dc06a', 0, 'none');
  b += pth('M100 640 C380 600 680 500 1110 330 L1110 820 L100 820Z', '#8ab65a', 0, 'none');
  const r = rng(6301), cols = ['#e04a3a', '#5f86d8', '#f2d04a', '#fbfaf2', '#e8a8c0'];
  for (let i = 0; i < 70; i++) {
    const x = 140 + r() * 960, top = 600 - (x - 100) * .42, y = top + 20 + r() * 220;
    b += ell(x, y, 10 + r() * 14, 6 + r() * 6, cols[Math.floor(r() * 5)], 0, 'none', { opacity: .85 });
  }
  return s + `<g filter="url(#blurSu6)">${b}</g>`;
}
// Song coming out of the lark: little notes that rise and fade when it is
// tapped (hidden till then). Lark units.
function larkSongSu6() {
  let s = '';
  for (const [x, y, k] of [[34, -30, 1], [52, -52, .8], [30, -70, .9], [60, -84, .7]]) s += g(`translate(${x},${y}) scale(${k})`, ell(0, 0, 5, 3.6, SEPIA, 0, 'none', { transform: 'rotate(-20)' }) + ln(4, -1, 4, -18, SEPIA, 1.6) + pth('M4 -18 q6 2 7 9', 'none', 1.6, SEPIA));
  return `<g class="songSu6">${s}</g>`;
}

function p6Summer() {
  let s = `<linearGradient id="skySu6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f9ad6"/><stop offset=".55" stop-color="#a9cfe8"/><stop offset="1" stop-color="#e6f0e2"/></linearGradient>`;
  s += rct(0, 0, 1200, 800, 'url(#skySu6)', 0, 'none');
  // the noon sun, high
  s += circ(330, 120, 150, 'url(#sunGlow)', 0, 'none', { opacity: .8 }) + circ(330, 120, 34, '#fff3c0', 2, '#e8c060');
  s += cloud(620, 150, 90);
  s += slopeBlurSu6();
  // the skylark, high up and singing: tap it
  s += `<g data-tap="larkSu6" data-px="560" data-py="200">${circ(560, 210, 56, 'transparent', 0, 'none')}${g('translate(560,214) rotate(-26) scale(1.3)', bird6('skylark', 'fly') + larkSongSu6())}</g>`;
  // long grass behind the flowers
  const r = rng(6302);
  for (let i = 0; i < 26; i++) { const x = 150 + r() * 900; s += grassTuft6(x, 812, 140 + r() * 180, '#7fae50', 6310 + i, '#557a32'); }
  // flowers: buttercups, daisies and cornflowers, and a few poppies open
  for (const [kind, x, h, lean] of [['buttercup', 230, 300, .05], ['daisy', 330, 250, -.06], ['cornflower', 880, 330, .04], ['daisy', 960, 260, -.08], ['buttercup', 800, 230, .06], ['poppy', 1000, 380, -.05], ['cornflower', 560, 210, .08], ['daisy', 640, 190, -.04]]) s += flowerPlant6(kind, x, 812, h, { lean });
  // the poppy, just opening: tap it and it opens wide, then folds up again
  const PX = 420, PY = 400;
  s += pth(`M${PX + 12} 812 C${PX + 20} 680 ${PX - 6} 520 ${PX} ${PY + 4}`, 'none', 7, '#3f5a2a') + pth(`M${PX + 12} 812 C${PX + 20} 680 ${PX - 6} 520 ${PX} ${PY + 4}`, 'none', 4.6, '#7a9a48');
  let hairs = '';
  for (let y = PY + 30; y < 800; y += 22) hairs += `M${PX + 1 + (y - PY) * .02} ${y} l-6 -3 M${PX + 4 + (y - PY) * .02} ${y + 8} l6 -3`;
  s += pth(hairs, 'none', 1, '#4f6a2a');
  s += `<g data-tap="poppySu6" data-px="${PX}" data-py="${PY - 40}">${circ(PX, PY - 40, 60, 'transparent', 0, 'none')}<g transform="translate(${PX},${PY}) scale(1.5)"><g class="budSu6">${poppyBudFr6()}</g><g class="openSu6">${g('translate(0,-36)', flowerHead6('poppy', 46))}</g></g></g>`;
  // the clover, and the bumblebee on it: tap the bee
  const CX = 700, CY = 520;
  s += flowerPlant6('clover', CX, 812, 812 - CY, { lean: -.02, r: 36 });
  s += `<g data-tap="beeSu6" data-px="${CX}" data-py="${CY - 60}">${circ(CX, CY - 40, 56, 'transparent', 0, 'none')}<g transform="translate(${CX - 4},${CY - 50})"><g class="bumbleSu6">${g('scale(1.25)', bumbleFr6())}</g></g></g>`;
  // the old stump, for the robin, and the long grass in front
  s += stump(250, 760, 70);
  for (let i = 0; i < 18; i++) { const x = 150 + r() * 900; if (Math.abs(x - 250) < 70) continue; s += grassTuft6(x, 816, 70 + r() * 120, '#5f9040', 6340 + i, '#3f6a2a'); }
  return hoursFrame(s, g('scale(.95)', flowerHead6('poppy', 32)), sunFace());
}
const ROBIN_SU6 = [256, 674, 1.15, false];
function tapLarkSu6(c) {
  c.once(c.el, 'singingSu6', 2200);
  c.pop(680, 150, 'tirra-lirra!', 32);
}
function tapBeeSu6(c) {
  c.once(c.el, 'buzzSu6', 1500);
  c.pop(+c.el.dataset.px + 90, +c.el.dataset.py - 30, 'bzzz…', 30);
}
function tapPoppySu6(c) {
  c.once(c.el, 'bloomSu6', 2800);
}

/* ---------- the end page ---------- */

// The end page (no words but "End of Part Six"). Autumn dusk in the
// manor's garden: the prince and the princess plant a young lime on the
// lawn. She kneels and holds it straight, patting the soil round it; he
// firms the soil with his boot; Boots sits by them; the spade stands in
// the heap of soil left over, with the robin on its handle. Behind, the
// mountain at evening with its saplings, the track and the great wheel,
// the manor's windows lit and smoke from its chimney, and the first star.
// This is the lime the family reads under on Part Seven's last page: the
// same young lime as Part Seven's page 1 (sapling6), its low branch out
// to the left. Tap the lime: the princess pats the soil, "pat, pat". Tap a
// window: its candle flickers. Tap the star: it twinkles.
const LIME_E6 = { x: 560, gy: 690, h: 300 };
// The figures' size, and the soft dusk light on everything close.
const KE6 = .8;
const duskE6 = svg => shade6(svg, '#6a4f86', .16, .94);

// The princess kneeling on the grass, side on, facing right, her gown
// spread round her: her far hand holds the young tree's stem straight
// (about 84 to her right and 100 up), and her near hand pats the soil at
// its foot (in a group of its own, which pats when tapped). Drawn as Part
// Six's princessKneel6 draws her, with the far arm raised. Ground at
// y = 0, at her own height (232).
function princessKneelE6(face) {
  const sp = PRINCESS, r = sp.headR, D = sp.shirt, Dd = '#4a76b0';
  const hx = 34, hy = -150;
  let s = '';
  s += pth('M-86 2 C-92 -16 -70 -40 -40 -62 L18 -66 C34 -48 56 -22 74 0 Q0 9 -86 2Z', D, 2.5);
  s += pth('M-84 -2 Q0 6 72 -3 L74 0 Q0 9 -86 2Z', sp.trim, 1.2);
  s += pth('M-50 -46 Q-60 -20 -58 -1 M-18 -56 Q-24 -28 -22 1 M20 -52 Q30 -26 36 0', 'none', 1.6, Dd);
  // the far arm, up to the stem
  s += limb('M22 -118 L56 -108', 15, D) + limb('M56 -108 L82 -100', 13, D) + circ(86, -100, 8, sp.skin, 2.2) + pth('M74 -108 L78 -94', 'none', 3, sp.trim);
  s += pth(`M${hx - r * 1.08} ${hy - 6} C${hx - r * 1.7} ${hy + 30} ${hx - r * 2.2} ${hy + 70} ${hx - r * 2.6} ${hy + 92} Q${hx - r * 1.4} ${hy + 100} ${hx - r * .4} ${hy + 60} L${hx + r * .6} ${hy + 10}Z`, sp.hair, 2.5);
  s += pth('M-4 -122 Q12 -134 30 -130 Q44 -120 40 -96 Q30 -74 22 -64 L-30 -62 Q-26 -96 -4 -122Z', D, 2.5);
  s += pth('M-32 -70 Q-4 -74 24 -70 L22 -60 Q-4 -64 -34 -60Z', sp.sash, 1.4);
  s += pth('M12 -130 Q22 -122 30 -128', 'none', 2, sp.trim);
  s += limb(`M${hx - 10} ${hy + 22} L${hx - 6} ${hy + 8}`, 12, sp.skin);
  s += g(`rotate(6 ${hx} ${hy + r})`, head(sp, hx, hy, r, face || { eyes: 'down', mouth: 'smile' }));
  // the near arm, patting the soil
  s += `<g class="patE6">${limb('M6 -116 L34 -76', 15, D) + limb('M34 -76 L68 -20', 13, D) + circ(70, -16, 8, sp.skin, 2.2) + pth('M58 -22 L70 -30', 'none', 3, sp.trim)}</g>`;
  return s;
}
// The heap of soil left over from the hole, w across, foot at (0, 0).
function soilHeapE6(w) {
  return pth(`M${-w / 2} 2 C${-w * .36} ${-w * .3} ${-w * .1} ${-w * .42} ${w * .06} ${-w * .4} C${w * .3} ${-w * .36} ${w * .42} ${-w * .16} ${w / 2} 2Z`, '#6a4a30', 2, SEPIA) +
    pth(`M${-w * .2} ${-w * .26} q8 -4 14 0 M${w * .1} ${-w * .3} q6 -3 12 1 M${-w * .02} ${-w * .12} q7 -3 12 0`, 'none', 1.6, '#8a6a48') + circ(w * .22, -w * .1, 3, '#8a7a6a', 1, SEPIA);
}
// The candle in the window over the door (house units: the window is
// -42 to 42 across, -236 to -170 up): a glow, the candle and its flame.
function candleE6() {
  return `<g class="candleE6">${circ(0, -192, 26, 'rgba(255,214,120,.55)', 0, 'none') + rct(-3, -186, 6, 14, '#f4ecd6', 1, SEPIA) + `<g class="flameE6">${pth('M0 -200 C-4 -194 -4 -189 0 -187 C4 -189 4 -194 0 -200Z', '#ffb43a', 1, '#c8702a')}</g>`}</g>`;
}

function p6End() {
  const L = LIME_E6, K = KE6;
  let s = `<linearGradient id="skyE6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3f6e"/><stop offset=".45" stop-color="#7a6a96"/><stop offset=".75" stop-color="#d9907a"/><stop offset="1" stop-color="#f2c28a"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#skyE6)', 0, 'none');
  // the first star: tap it and it twinkles
  s += `<g data-tap="starE6" data-px="250" data-py="110">${circ(250, 110, 44, 'transparent', 0, 'none')}<g class="starE6">${star4(250, 110, 13, '#fff6d0', { stroke: '#e8c860', 'stroke-width': 1.4 })}</g></g>`;
  // the mountain at evening: its saplings, the track and the great wheel
  s += mountain6('saplings', { light: 'dusk', cx: 470, by: 500, w: 780 });
  // the far fields, and the garden's lawn
  s += pth('M-10 500 C300 490 700 500 1210 488 L1210 820 L-10 820Z', '#6e7a54', 2, '#4f5a3a');
  s += pth('M-10 556 C300 548 700 560 1210 546 L1210 820 L-10 820Z', '#5f7a48', 2, '#43583a');
  // the manor, its windows lit and smoke going up; tap the window over
  // the door and its candle flickers
  const MX = 960, MY = 560, MK = .42;
  s += smokeFr6(MX - 96 * MK, MY - 470 * MK, 70, 'rgba(220,210,220,.6)');
  s += g(`translate(${MX},${MY}) scale(${MK})`, duskE6(manorFr6({ lit: true })));
  s += `<g data-tap="windowE6" data-px="${MX}" data-py="${f(MY - 210 * MK)}">${g(`translate(${MX},${MY}) scale(${MK})`, rct(-90, -300, 180, 170, 'transparent', 0, 'none') + candleE6())}</g>`;
  // a dark hedge along the garden's edge
  const r = rng(6401);
  let hedge = '';
  for (let x = -10; x < 790; x += 14) hedge += circ(x, 556 - 8 - r() * 8, 12 + r() * 6, '#3f5236', 0, 'none');
  s += hedge + pth('M-10 556 L790 556', 'none', 1.4, '#2f3f2a');
  // the newly planted lime: the ring of turned soil round its foot, the
  // heap left over with the spade in it, and the tree
  let near = ell(L.x + 6, L.gy + 2, 96, 14, '#5a3f2a', 2, SEPIA) + pth(`M${L.x - 70} ${L.gy} q10 -6 20 -2 M${L.x + 30} ${L.gy + 4} q10 -5 22 -1`, 'none', 1.6, '#7a5a3e');
  near += g(`translate(${L.x + 232},${L.gy - 144}) rotate(-6)`, spade(240)) + g(`translate(${L.x + 236},${L.gy + 14})`, soilHeapE6(110));
  // fallen leaves on the lawn
  const q = rng(6402), cols = ['#e0c048', '#d9822b', '#e3b03a', '#c0502a'];
  for (let i = 0; i < 22; i++) { const x = 40 + q() * 1120, y = 600 + q() * 190; if (Math.abs(x - L.x - 40) < 170 && y < 720) continue; near += g(`translate(${f(x)},${f(y)}) rotate(${f(q() * 360)}) scale(${f(.8 + (y - 600) / 200)})`, autumnLeafFr6(cols[i % 4])); }
  // the prince, firming the soil round it with his boot
  near += g(`translate(${L.x - 45},${L.gy + 4}) scale(${K})`, worker6(PRINCE_WORK6, { arms: { L: 'hip', R: 'down' }, legs: 'stride', face: { eyes: 'down', look: 1, mouth: 'smile' } }));
  near += sapling6('lime', L.x, L.gy, L.h, 'autumn');
  // the princess kneeling, holding it straight and patting the soil: tap
  // the tree and she pats it, "pat, pat"
  near += `<g data-tap="limeE6" data-px="${L.x}" data-py="${L.gy - 200}">${rct(L.x - 90, L.gy - L.h, 180, L.h, 'transparent', 0, 'none')}${g(`translate(${f(L.x + 84 * K)},${L.gy + 6}) scale(${-K},${K})`, princessKneelE6({ eyes: 'down', mouth: 'smile' }))}</g>`;
  // Boots, sitting by them
  near += g(`translate(${L.x - 150},${L.gy + 34}) scale(.62)`, bootsCat('sit', { boots: true }));
  s += duskE6(near);
  return s;
}
// the robin on the spade's handle
const ROBIN_E6 = [LIME_E6.x + 220, LIME_E6.gy - 286, .8, true];
function tapLimeE6(c) {
  c.once(c.el, 'pattingE6', 1300);
  c.pop(+c.el.dataset.px + 120, +c.el.dataset.py + 60, 'pat, pat', 28);
}
function tapWindowE6(c) {
  c.once(c.el, 'flickerE6', 1800);
}
function tapStarE6(c) {
  c.once(c.el, 'twinkleE6', 1600);
}

// The end page's second picture, "A Tree Grows from the Top": the lime as
// it is planted, a girl beside it for size (its low branch at her
// shoulder), and the same tree many years later, much taller and fatter,
// its low branch at the same height, a dashed line joining the two. Labels "the same branch", "it never climbs",
// "taller from the top", "fatter all round".
function bigLimeE6(x, gy) {
  const bark = '#7a6a5a', barkD = '#5e5044', leafCol = '#7aaa48', leafLight = '#90bc61', leafDark = '#5d8137', r = rng(6411);
  let s = pth(`M${x - 32} ${gy + 2} Q${x - 19} ${gy - 8} ${x - 18} ${gy - 40} L${x - 14} ${gy - 150} L${x + 14} ${gy - 150} L${x + 18} ${gy - 40} Q${x + 19} ${gy - 8} ${x + 32} ${gy + 2}Z`, bark, 2.2, SEPIA);
  s += pth(`M${x - 6} ${gy - 10} Q${x - 10} ${gy - 80} ${x - 4} ${gy - 140} M${x + 8} ${gy - 30} Q${x + 12} ${gy - 90} ${x + 6} ${gy - 146}`, 'none', 1.4, barkD);
  for (const [x2, y2, w] of [[x - 70, gy - 230, 8], [x, gy - 260, 9], [x + 70, gy - 230, 8]]) s += limb(`M${x} ${gy - 146} Q${f((x + x2) / 2)} ${gy - 180} ${x2} ${y2}`, w, bark);
  // the crown: overlapping clumps, one outline, lighter on top
  const blobs = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; blobs.push([x + Math.cos(a) * 70, gy - 192 + Math.sin(a) * 56, 28 + r() * 7]); }
  blobs.push([x, gy - 192, 60]);
  for (const [bx, by, q] of blobs) s += circ(bx, by, q + 2.4, SEPIA, 0, 'none');
  for (const [bx, by, q] of blobs) s += circ(bx, by, q, leafCol, 0, 'none');
  for (const [bx, by, q] of blobs) if (by < gy - 202) s += circ(bx - q * .2, by - q * .25, q * .5, leafLight, 0, 'none');
  for (let i = 0; i < 20; i++) { const a = r() * 6.28, d = r() * 64; s += pth(`M${f(x + Math.cos(a) * d - 5)} ${f(gy - 192 + Math.sin(a) * d * .8)} q5 4 10 0`, 'none', 1.6, leafDark); }
  return s;
}
// The low branch, out to the left at height bh above the ground, len
// long, with heart-shaped leaves along it.
function lowBranchE6(x, gy, bh, len, w) {
  const leafCol = '#7aaa48';
  let s = limb(`M${x} ${gy - bh} Q${x - len * .5} ${gy - bh - 4} ${x - len} ${gy - bh - 12}`, w, '#7a6a5a');
  const leaf = (lx, ly, a, L) => g(`translate(${f(lx)},${f(ly)}) rotate(${f(a)})`, pth(`M0 0 C${f(-L * 1.1)} ${f(-L * .2)} ${f(-L * .9)} ${f(-L * 1.4)} 0 ${f(-L * 1.1)} C${f(L * .9)} ${f(-L * 1.4)} ${f(L * 1.1)} ${f(-L * .2)} 0 0Z`, leafCol, 1.2, SEPIA));
  for (const [t, dy, a] of [[1, 0, -100], [1, 4, -150], [.8, -6, -30], [.7, 6, 160], [.55, -6, -40], [.45, 6, 150]]) s += leaf(x - len * t, gy - bh - 4 - t * 8 + dy, a, 12);
  return s;
}
function p6VigE() {
  let s = vigSheet('A Tree Grows from the Top', 699, 30);
  const G = 390, BH = 74, girl = (x) => g(`translate(${x},${G}) scale(.58)`, person(FIELD_GIRL, { arms: { L: 'down', R: 'down' }, face: { eyes: 'open', look: 1, mouth: 'smile' } }));
  s += pth(`M30 ${G} L570 ${G} L570 ${G + 8} L30 ${G + 8}Z`, '#a9c27a', 0, 'none') + ln(30, G, 570, G, SEPIA, 2);
  // the branch's height, dashed right across
  s += ln(36, G - BH, 564, G - BH, SEPIA, 1.4, { 'stroke-dasharray': '6 6' });
  // the new lime, with the girl just past its low branch
  s += girl(46) + sapling6('lime', 124, G, 212, 'summer');
  // the same tree, years later: taller, fatter, the low branch where it was
  s += bigLimeE6(446, G) + lowBranchE6(446 - 14, G, BH, 96, 12);
  // the labels
  s += note(254, G - BH + 28, 'the same branch', 24, 'middle') + note(254, G - BH + 54, 'it never climbs', 24, 'middle');
  s += arrow(170, G - BH + 18, 138, G - BH + 4, 1.6) + arrow(338, G - BH + 18, 372, G - BH + 4, 1.6);
  s += pth(`M446 ${G - 290} L446 ${G - 310}`, 'none', 3, SEPIA) + arrowHead(446, G - 312, -Math.PI / 2, 11, 3);
  s += note(320, 114, 'taller from', 24, 'end') + note(320, 140, 'the top', 24, 'end') + pth('M326 106 Q384 88 434 88', 'none', 1.2, SEPIA);
  s += arrow(468, G - 8, 484, G - 8, 2.4) + arrow(424, G - 8, 408, G - 8, 2.4) + note(566, G - 44, 'fatter', 24, 'end') + note(566, G - 20, 'all round', 24, 'end');
  s += note(300, 446, 'A tree grows up from its tips,', 24, 'middle') + note(300, 472, 'so its low branches stay low.', 24, 'middle');
  return s;
}
