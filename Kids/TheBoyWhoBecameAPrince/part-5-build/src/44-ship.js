/* =====================================================================
   PART FIVE: THE THIRD KING GOES TO SEA (pages 26 and 27)
   The third king builds a great wooden ship and sails down the river and
   out to sea; then the wind drops, and a current carries the ship along.
   ===================================================================== */

// The third king, young: slim, no beard, quick and curious, in woad blue
// with the same crown as his father and his grandfather.
const TP_KING3 = { H: 206, skin: TP_SKIN[1], hair: 'walnut', crown: 'gold', tunic: 'woad', k: 'b', trim: 'weld', hose: 'walnut1', thin: true };
// His sailors, in striped tops and woollen caps; the last is the old one
// who steers.
const TP_SAILORS = [
  { H: 186, skin: TP_SKIN[1], hair: 'walnut', tunic: 'snow', stripes: 'woad', k: 'c', hose: 'woad', cap: 'madder' },
  { H: 190, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'snow', stripes: 'madder', k: 'a', hose: 'walnut', cap: 'woad' },
  { H: 182, skin: TP_SKIN[0], hair: 'weld', tunic: 'oat', stripes: 'woad', k: 'b', hose: 'walnut1', cap: 'sage' },
  { H: 192, skin: TP_SKIN[0], hair: 'snow1', beard: 'long', tunic: 'snow', stripes: 'sage', k: 'c', hose: 'woad1', cap: 'madder' }
];
// A child on the quay.
const TP_CHILD = { H: 132, skin: TP_SKIN[2], hair: 'walnut', tunic: 'weld1', k: 'b', hose: 'sage', thin: true };

/* ---------- the great wooden ship ---------- */

// The ship is drawn with its bow to the right and the water line at y 0,
// about 560 long. P5S holds the places the pages need: the mast, the
// yard the sail hangs from, the tops of the two castles, and where the
// feet go of people standing on the castles and in the waist (they are
// drawn at P5S.pk, and the ship's side hides their legs).
const P5S = { mast: -20, top: -500, nest: -446, yard: -400, castle: -152, castleFloor: -120, waistFloor: -52, pk: .62 };
// The rail along the top of the ship's side: low in the middle, rising
// at the stern (left) and higher still at the bow.
const P5_RAIL = [[-262, -100], [-150, -84], [150, -84], [270, -108]];
function p5RailY(x) {
  const [a, b, c, d] = P5_RAIL;
  let best = a[1], bd = 1e9;
  for (let t = 0; t <= 1.0001; t += .01) {
    const u = 1 - t, px = u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0];
    if (Math.abs(px - x) < bd) { bd = Math.abs(px - x); best = u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]; }
  }
  return best;
}
// The big square sail, seen flat on as tapestries show it: full of wind
// (its sides and foot bellying out) or hanging slack.
const P5_SAIL = {
  full: 'M-176 -398 L136 -398 C172 -340 176 -262 134 -204 C70 -190 -110 -190 -174 -204 C-214 -262 -214 -340 -176 -398Z',
  slack: 'M-176 -398 L136 -398 L130 -206 C90 -214 50 -200 -20 -208 C-80 -216 -120 -200 -170 -208Z'
};
// The ship in two layers, so people can stand on board between them:
// back (the rigging, the mast, the lookout's basket, the sail and the
// streamer) and front (the hull, the castles, the rudder and the anchor).
// o: id (for its clip paths), sail ('full' | 'slack' | 'furled', rolled
// up along the yard, in harbour), sailClass and penClass (classes for the
// sail and the streamer, for the taps), and lookout (drawn in the basket,
// between the mast and the basket's front), behind (drawn behind the
// sail, such as a rope hauled from the yard), noAnchor (leave the anchor
// out, for a page that draws its own).
function p5Ship(o) {
  const M = P5S.mast, furled = o.sail === 'furled', full = o.sail !== 'slack' && !furled;
  let back = '';
  // the shrouds, from high on the mast down to the rail, and the stays to
  // the bow and the stern
  for (const x of [-120, -76, 36, 84]) back += tpLine(`M${M} -420 L${x} ${f(p5RailY(x) + 2)}`, 2);
  back += tpLine(`M${M} ${P5S.top + 6} L286 -156`, 2.4) + tpLine(`M${M} ${P5S.top + 6} L-270 -152`, 2.4);
  if (o.behind) back += o.behind;
  // the mast, with the lookout's basket near the top
  back += tpLimb(`M${M} -40 L${M} ${P5S.top}`, 11, 'walnut');
  if (o.lookout) back += o.lookout;
  back += tpShape(`M${M - 30} ${P5S.nest} L${M + 30} ${P5S.nest} L${M + 24} ${P5S.nest + 28} L${M - 24} ${P5S.nest + 28}Z`, 'walnut1', 'c', 3) + tpLine(`M${M - 26} ${P5S.nest + 10} L${M + 26} ${P5S.nest + 10}`, 1.8);
  back += circ(M, P5S.top - 4, 7, TP.weld[0], 2.6, TP.ink);
  // the streamer at the masthead: flying out ahead when the wind is
  // behind, hanging limp when there is none
  const pen = full
    ? tpShape(`M${M} ${P5S.top + 4} C${M + 50} ${P5S.top - 10} ${M + 100} ${P5S.top + 18} ${M + 156} ${P5S.top + 4} L${M + 138} ${P5S.top + 16} L${M + 158} ${P5S.top + 30} C${M + 100} ${P5S.top + 40} ${M + 50} ${P5S.top + 14} ${M} ${P5S.top + 24}Z`, 'madder', 'c', 2.6) + pth(`M${M + 6} ${P5S.top + 14} C${M + 50} ${P5S.top + 6} ${M + 90} ${P5S.top + 28} ${M + 134} ${P5S.top + 17}`, 'none', 3, TP.weld[0])
    : tpShape(`M${M + 4} ${P5S.top + 4} C${M + 12} ${P5S.top + 26} ${M + 2} ${P5S.top + 44} ${M + 10} ${P5S.top + 66} L${M + 2} ${P5S.top + 60} L${M - 2} ${P5S.top + 72} C${M - 8} ${P5S.top + 48} ${M + 4} ${P5S.top + 28} ${M - 4} ${P5S.top + 6}Z`, 'madder', 'c', 2.4);
  back += `<g class="${o.penClass || ''}">${pen}</g>`;
  // the yard, and the sail: stripes of white and woad, and the king's
  // crown in gold on a white roundel; or, in harbour, the sail rolled up
  // tight along the yard and tied
  if (furled) {
    let roll = tpShape('M-188 -398 C-190 -380 -176 -370 -160 -372 C-60 -366 40 -366 132 -372 C150 -370 160 -380 150 -398Z', 'snow', 'a', 3);
    for (const x of [-120, -40, 40, 110]) roll += pth(`M${x} -394 C${x + 14} -386 ${x + 14} -378 ${x + 6} -370`, 'none', 7, TP.woad[0]);
    for (const x of [-150, -84, -2, 76, 128]) roll += tpLimb(`M${x} -402 L${x + 4} -368`, 2.6, 'oat1');
    back += `<g class="${o.sailClass || ''}">${roll}</g>` + tpLimb(`M-196 ${P5S.yard} L156 ${P5S.yard}`, 8, 'walnut');
  }
  const S = P5_SAIL[full ? 'full' : 'slack'];
  let stripes = '';
  for (let i = 0; i < 9; i++) stripes += rct(-254 + i * 52, -420, 52, 240, tpFill(i % 2 ? 'woad' : 'snow', i % 2 ? 'c' : 'a'), 0, 'none');
  let sail = `<clipPath id="${o.id}s"><path d="${S}"/></clipPath>` + g('', stripes, { 'clip-path': `url(#${o.id}s)` });
  for (let i = 1; i < 9; i++) {
    const x = -254 + i * 52;
    sail += g('', pth(`M${x} -420 L${x} -180`, 'none', 1.8, TP.inkLight), { 'clip-path': `url(#${o.id}s)` });
  }
  if (full) for (const y of [-330, -262]) sail += g('', tpLine(`M-220 ${y} C-110 ${y + 22} 70 ${y + 22} 180 ${y}`, 1.8), { 'clip-path': `url(#${o.id}s)`, opacity: .55 });
  else for (const x of [-130, -76, 30, 86]) sail += g('', tpLine(`M${x} -396 C${x + 6} -340 ${x - 6} -270 ${x + 2} -206`, 1.8), { 'clip-path': `url(#${o.id}s)`, opacity: .55 });
  sail += tpLine(S, 3.6);
  const ry = full ? -300 : -302;
  sail += circ(M, ry, 38, tpFill('snow', 'b'), 3, TP.ink);
  sail += tpShape(`M${M - 24} ${ry + 14} L${M - 26} ${ry - 16} L${M - 13} ${ry - 2} L${M} ${ry - 22} L${M + 13} ${ry - 2} L${M + 26} ${ry - 16} L${M + 24} ${ry + 14}Z`, 'weld', 'c', 2.6);
  if (!furled) {
    back += `<g class="${o.sailClass || ''}">${sail}</g>`;
    back += tpLimb(`M-196 ${P5S.yard} L156 ${P5S.yard}`, 8, 'walnut');
  }

  let front = '';
  // the rudder, hung on the stern post
  front += tpShape('M-256 -88 L-270 -86 C-280 -50 -292 -16 -300 16 L-256 18Z', 'walnut1', 'c', 3);
  for (const y of [-72, -40]) front += tpLine(`M-258 ${y} L-276 ${y + 2}`, 2.4);
  // the hull, in planks, with a band of weld along the top
  const hull = 'M-262 -100 C-150 -84 150 -84 270 -108 C262 -50 236 -4 196 16 L-212 16 C-246 -4 -262 -50 -262 -100Z';
  let planks = '';
  for (const dy of [36, 60, 84]) planks += tpLine(`M-280 ${-100 + dy} C-150 ${-84 + dy} 150 ${-84 + dy} 290 ${-108 + dy}`, 2);
  front += pth(hull, tpFill('walnut', 'a'), 0, 'none') + `<clipPath id="${o.id}h"><path d="${hull}"/></clipPath>` + g('', planks, { 'clip-path': `url(#${o.id}h)` });
  front += tpShape('M-262 -100 C-150 -84 150 -84 270 -108 L269 -92 C150 -68 -150 -68 -261 -84Z', 'weld', 'c', 2.4);
  for (let x = -200; x < 240; x += 56) front += circ(x, f(p5RailY(x) + 8), 4.4, TP.madder[0], 1.8, TP.ink);
  front += tpLine(hull, 3.8);
  // the two castles, with battlements like the town walls: the stern
  // castle (left) and the forecastle at the bow
  const castle = (x0, x1, y0, y1) => {
    let d = `M${x0} ${y0} L${x0} ${P5S.castle}`;
    for (let x = x0; x < x1 - 2; x += 26) d += ` L${x} ${P5S.castle - 14} L${Math.min(x + 15, x1)} ${P5S.castle - 14} L${Math.min(x + 15, x1)} ${P5S.castle}`;
    d += ` L${x1} ${P5S.castle} L${x1} ${y1}Z`;
    let s = tpShape(d, 'walnut1', 'b', 3.2);
    s += tpShape(`M${x0} -132 L${x1} -132 L${x1} -116 L${x0} -116Z`, 'woad', 'c', 2.4);
    for (let x = x0 + 14; x < x1 - 6; x += 22) s += circ(x, -124, 3.6, TP.weld[0], 1.6, TP.ink);
    return s;
  };
  front += castle(-266, -142, -92, -86) + castle(154, 288, -84, -104);
  // the anchor, hanging at the bow
  if (!o.noAnchor) front += tpLimb('M232 -84 L232 -72', 3, 'oat1') + p5TpAnchor(232, -16, 1);
  return { back, front };
}
// An iron anchor: the ring at the top and the crown, with its two curved
// arms and their flukes, at the bottom (0,0) times k; a wooden stock
// across the top.
function p5TpAnchor(x, y, k) {
  let s = tpLimb('M0 -54 L0 -2', 5, 'slate');
  s += tpLimb('M-24 -18 C-20 2 20 2 24 -18', 5, 'slate');
  s += tpShape('M-30 -14 L-24 -28 L-18 -14Z', 'slate', 'c', 2) + tpShape('M30 -14 L24 -28 L18 -14Z', 'slate', 'c', 2);
  s += tpShape('M-15 -50 L15 -50 L15 -43 L-15 -43Z', 'walnut', 'c', 2.2);
  s += circ(0, -60, 6, 'none', 6, TP.ink) + circ(0, -60, 6, 'none', 3, TP.slate[0]);
  return g(`translate(${f(x)},${f(y)}) scale(${f(k)})`, s);
}
// A person on board: feet at (x, floor) on the ship, at P5S.pk.
function p5Aboard(x, floor, sp, o, face = 1) {
  return tpAt(x, floor, tpPerson(sp, o), face, P5S.pk);
}
// Sleepy z's, rising from (x, y) to the right (dir 1) or the left (-1),
// each a little bigger.
function p5Zzz(x, y, k = 1, dir = 1) {
  let s = '';
  [[0, 0, 8], [14, -12, 10], [30, -26, 13]].forEach(([dx, dy, w]) => {
    const X = x + dx * k * dir - (dir < 0 ? w * k : 0), Y = y + dy * k, W = w * k;
    s += tpLine(`M${f(X)} ${f(Y - W)} L${f(X + W)} ${f(Y - W)} L${f(X)} ${f(Y)} L${f(X + W)} ${f(Y)}`, 2.6);
  });
  return s;
}
// A fish, facing right, centred at (x, y), times s.
function tpFish(x, y, s, dye, k = 'a') {
  let b = tpShape('M-18 0 L-32 -11 L-29 0 L-32 11Z', dye, 'c', 2.2);
  b += tpShape('M-2 -9 L4 -17 L10 -8Z', dye, 'c', 1.8);
  b += tpShape('M22 0 C14 -13 -10 -13 -19 0 C-10 13 14 13 22 0Z', dye, k, 2.6);
  b += circ(12, -3, 2.6, TP.ink, 0, 'none') + pth('M4 -7 C1 -2 1 3 4 7', 'none', 1.6, TP.inkLight);
  return g(`translate(${f(x)},${f(y)}) scale(${f(s)})`, b);
}
// Ripples of the sea: rows of little stitched waves across a box.
function p5Ripples(x0, x1, y0, y1, seed, dye = 'woad1', gap = 46) {
  const r = rng(seed);
  let s = '';
  for (let y = y0 + 14; y < y1 - 6; y += gap) {
    for (let x = x0 - 40 + r() * 80; x < x1; x += 110 + r() * 70) {
      s += pth(`M${f(x)} ${f(y)} C${f(x + 10)} ${f(y - 8)} ${f(x + 22)} ${f(y - 8)} ${f(x + 32)} ${f(y)} C${f(x + 42)} ${f(y + 8)} ${f(x + 54)} ${f(y + 8)} ${f(x + 64)} ${f(y)}`, 'none', 3, TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')]);
    }
  }
  return s;
}

/* ---------- page 26 ---------- */

// The great wooden ship sails out of the river mouth to sea, its striped
// sail full of wind. The young third king waves from the forecastle at the
// bow. On the quay by the beacon tower his old father, white-haired now and
// with no crown, waves him off among the people; the cottages, the river and
// the town on its hill stand behind. Tap the sail: the wind fills it and
// the ship surges forward. Tap the people waving: they wave goodbye, and
// the king waves back.
// Somebody on the quay, waving with the arm that is further from us, so that
// it goes up behind his face and never in front of it. tip: 0, the hand tipped
// back, or 1, forward.
function waver14(sp, tip) {
  const sy = -sp.H * .78 + 3, u = sp.H / 200, e = tip ? [36, sy - 2] : [32, sy - 6], h = tip ? [62, sy - 40 * u] : [46, sy - 50 * u];
  const arm = tpLimb(`M4 ${f(sy + 9)} L${f(e[0] * u)} ${f(e[1])} L${f(h[0] * u)} ${f(h[1])}`, sp.thin ? 9 : 11, sp.tunic);
  return arm + g(`translate(${f(h[0] * u)},${f(h[1] - 5)}) rotate(${tip ? -52 : -78}) scale(${f(.95 * u)})`, handV17('open', sp.skin)) + tpPerson(sp, { arms: 'down', mouth: 'smile', stride: .3 });
}
function p5Page14() {
  let s = tpGround();
  s += tpCloud(300, 122, 150, 'snow') + tpCloud(640, 106, 120, 'snow') + tpCloud(1060, 150, 130, 'snow');
  for (const [x, y, w] of [[420, 156, 22], [462, 182, 16], [1150, 250, 16]]) s += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);
  // far hills, sloping down to the sea
  // the town on its hill, with its walls
  s += tpTownFar(142, 238, .235);
  s += tpHills([[-20, 236], [70, 228], [180, 226], [280, 234], [360, 284], [480, 324], [620, 352]], 'sage1', 'a', 6, 141);
  // the sea, out to the edge of the world, with a little sail far off
  const sea = 'M560 350 L1200 350 L1200 742 L430 742 L430 640 C470 560 520 430 560 350Z';
  s += pth(sea, tpFill('woad', 'c'), 0, 'none') + `<clipPath id="p5c14sea"><path d="${sea}"/></clipPath>` + g('', p5Ripples(420, 1200, 360, 600, 1401), { 'clip-path': 'url(#p5c14sea)' });
  s += tpLine('M560 350 L1200 350', 3) + tpLine('M560 350 C537 396 511 460 484 520', 3.4);
  s += tpShape('M1104 346 L1144 346 L1138 354 L1110 354Z', 'walnut', 'c', 2) + tpShape('M1124 344 L1124 318 L1140 340Z', 'snow', 'a', 2);
  // the land on this side of the river: cottages and a tree
  s += tpShape('M-20 742 L-20 420 C60 400 160 398 250 412 C320 424 380 460 420 540 L440 742Z', 'sage', 'b', 3.6);
  // the river, winding down from the hills to the sea
  // (it opens into the sea at its mouth, so only its banks are outlined)
  const bankR = 'M262 234 C242 260 226 276 232 302 C244 334 300 360 338 390 C384 426 450 480 484 520', bankL = 'M246 234 C222 260 208 278 214 302 C196 346 238 392 282 422 C330 456 380 530 414 612';
  const river = `${bankR} C470 560 455 590 446 612 L414 612 C380 530 330 456 282 422 C238 392 196 346 214 302 C208 278 222 260 246 234Z`;
  s += pth(river, tpFill('woad', 'c'), 0, 'none') + `<clipPath id="p5c14riv"><path d="${river}"/></clipPath>` + g('', p5Ripples(200, 480, 300, 620, 1402, 'woad1', 34), { 'clip-path': 'url(#p5c14riv)' }) + tpLine(bankR, 3) + tpLine(bankL, 3);
  s += tpCottage(60, 476, { k: .46, smoke: true }) + tpCottage(170, 462, { k: .4, flip: true });
  s += tpTree(290, 470, 90, 'sage1', 'b');
  s += tpCottage(370, 520, { k: .42, smoke: true, flip: true });

  // the ship, and everyone on board. The king waves from the forecastle
  // (two drawings, for a wave that moves); a sailor waves from the waist,
  // another hauls on the rope, the old sailor steers, and the lookout
  // points the way from the basket at the top of the mast.
  const SX = 800, SY = 610;
  const K = TP_KING3, sailors = TP_SAILORS;
  const look = tpAt(P5S.mast - 18, P5S.nest + 26, tpPerson(sailors[2], { arms: 'point', mouth: 'smile' }), 1, .4);
  const ho = { arms: 'haul', lean: -6, mouth: 'line' }, hh = tpHandAt(76, P5S.waistFloor, P5S.pk, sailors[1], ho, -1);
  const rope = tpLine(`M${P5S.mast + 6} ${P5S.yard + 10} L${f(hh[0])} ${f(hh[1])}`, 2.4);
  const ship = p5Ship({ id: 'p5c14ship', sail: 'full', sailClass: 'sail14', penClass: 'pen14', lookout: look, behind: rope });
  let crew = '';
  crew += p5Aboard(-212, P5S.castleFloor, sailors[3], { arms: 'push', mouth: 'smile' });
  crew += tpLimb(`M-196 ${P5S.castleFloor} L-176 -148`, 5, 'walnut');
  crew += `<g class="wa14">${p5Aboard(-104, P5S.waistFloor, sailors[0], { arms: 'wave', mouth: 'smile' }, -1)}</g><g class="wb14">${p5Aboard(-104, P5S.waistFloor, sailors[0], { arms: 'wave2', mouth: 'smile' }, -1)}</g>`;
  crew += p5Aboard(76, P5S.waistFloor, sailors[1], ho, -1);
  const kx = 228;
  crew += `<g class="wa14">${p5Aboard(kx, P5S.castleFloor, K, { arms: 'wave', mouth: 'smile' }, -1)}</g><g class="wb14">${p5Aboard(kx, P5S.castleFloor, K, { arms: 'wave2', mouth: 'smile' }, -1)}</g>`;
  // the sail is the thing to tap
  const back = ship.back.replace('<g class="sail14">', `<g class="sail14" data-tap="sails14" data-px="${SX + P5S.mast}" data-py="${SY - 300}">`);
  s += `<g class="ship14">${g(`translate(${SX},${SY})`, back + crew + ship.front)}</g>`;
  // the wake behind the ship, back towards the river mouth
  let wake = '';
  for (const [x, y, w] of [[480, 600, 40], [512, 622, 52], [452, 628, 34]]) wake += pth(`M${x} ${y} C${x + w * .3} ${y - 8} ${x + w * .6} ${y - 8} ${x + w} ${y}`, 'none', 3.4, TP.snow[0]);
  s += wake;
  // the sea in front of the ship, hiding the hull below the water line
  const near = 'M430 606 C560 598 700 612 840 604 C960 598 1080 610 1200 604 L1200 742 L430 742Z';
  s += pth(near, tpFill('woad', 'c'), 0, 'none') + `<clipPath id="p5c14near"><path d="${near}"/></clipPath>` + g('', p5Ripples(430, 1200, 612, 742, 1403), { 'clip-path': 'url(#p5c14near)' });
  s += tpLine('M430 606 C560 598 700 612 840 604 C960 598 1080 610 1200 604', 3);
  // the spray at the bow when the wind comes (moves with the ship)
  let spray = '';
  for (const [x, y, rr] of [[SX + 290, SY - 14, 14], [SX + 312, SY - 4, 10], [SX + 272, SY - 2, 9], [SX + 300, SY - 30, 7]]) spray += circ(x, y, rr, tpFill('snow', 'a'), 2.2, TP.ink);
  s += `<g class="shipf14"><g class="spray14">${spray}</g></g>`;
  // the rush of wind that comes when the sail is tapped
  let wind = '';
  for (const [x, y, w] of [[380, 230, 170], [420, 290, 190], [360, 350, 160], [440, 410, 150]]) {
    const d = `M${x} ${y} C${x + w * .3} ${y - 22} ${x + w * .6} ${y + 22} ${x + w} ${y} C${x + w + 14} ${y - 8} ${x + w + 8} ${y - 22} ${x + w - 6} ${y - 16}`;
    wind += pth(d, 'none', 9, TP.ink, { 'stroke-linecap': 'round' }) + pth(d, 'none', 4.6, TP.snow[0], { 'stroke-linecap': 'round' });
  }
  s += `<g class="wind14">${wind}</g>`;

  // the quay at the river mouth, with the beacon tower at its end
  s += tpTower(386, 456, 476, 640, [421]);
  s += tpShape('M396 476 L446 476 L440 456 L402 456Z', 'walnut', 'c', 2.6);
  s += tpShape('M404 458 C398 440 412 432 414 420 C420 430 426 424 428 412 C434 424 444 430 438 458Z', 'madder', 'c', 2.4) + tpShape('M412 458 C410 448 418 444 420 436 C424 444 430 446 428 458Z', 'weld', 'c', 1.8);
  s += tpStones(-20, 470, 646, 742, 32) + tpShape('M-20 626 L470 626 L470 646 L-20 646Z', 'oat1', 'c', 3) + tpLine('M470 646 L470 742', 3.4);
  // barrels; a mooring post, with the robin on it
  for (const [x, dye] of [[290, 'walnut1'], [326, 'walnut']]) s += tpShape(`M${x - 16} 640 C${x - 20} 620 ${x - 20} 604 ${x - 16} 590 L${x + 16} 590 C${x + 20} 604 ${x + 20} 620 ${x + 16} 640Z`, dye, 'c', 2.8) + tpLimb(`M${x - 18} 602 L${x + 18} 602 M${x - 18} 628 L${x + 18} 628`, 2.4, 'slate');
  s += tpShape('M352 640 L352 604 C352 594 372 594 372 604 L372 640Z', 'walnut', 'c', 2.8);
  s += tpAt(1078, 330, tpOwl({ pose: 'wings', eyes: 'big' }), 1, .36);
  s += tpRobin(362, 574, .62, false);
  // the people on the quay, waving: two drawings each, for a wave that
  // moves (the child, up on a barrel, jumps). The
  // biggest is the old king, the young one's father: the crown has gone to
  // his son, out there at the bow
  const father = Object.assign({}, TP_KING2_OLD, { crown: null });
  const folk = [[42, 640, TP_WOMAN, 0, .86], [122, 640, TP_FOLK[1], 1, .84], [304, 590, TP_CHILD, 1, .78], [206, 642, father, 0, 1.22]];
  let wa = '', wb = '';
  for (const [x, y, sp, tip, k] of folk) {
    wa += tpAt(x, y, waver14(sp, tip), 1, k);
    wb += tpAt(x, y - (sp === TP_CHILD ? 12 : 0), waver14(sp, 1 - tip), 1, k);
  }
  s += `<g data-tap="wave14" data-px="150" data-py="470">${rct(6, 360, 330, 284, 'transparent', 0, 'none')}<g class="wa14">${wa}</g><g class="wb14">${wb}</g></g>`;
  return s + tpBorder('waves', tpSunAt(14));
}
function tapSails14(c) {
  c.once(c.el.closest('svg'), 'sailing14', 2600);
  c.pop(560, 200, 'whoosh!', 32);
}
function tapWave14(c) {
  c.once(c.el.closest('svg'), 'waving14', 2000);
  c.pop(96, 430, 'goodbye!', 30);
  c.pop(210, 330, 'safe journey, my son!', 32, 350);
  c.pop(1040, 192, 'I’ll bring back books!', 28, 1100);
}

// Beside page 26: how a sailing ship works, cut through along the water
// line: the wind fills the sail and pushes the ship along; the keel,
// deep under the water, keeps it upright; and the rudder at the back
// steers it. A little picture from above shows the rudder turned and the
// ship turning the same way. (Polished: every name at 24, and the little
// picture from above bigger, so its name can be too.)
function dv5Vig14() {
  let s = vigSheet('How a Ship Sails', 514, 30);
  const WL = 336, X = 300, K = 1.5;
  s += rct(36, WL, 528, 130, '#8fb8dc', 0, 'none');
  s += g(`translate(${X},${WL}) scale(${K})`, p5InkShip({ sail: 'full' }));
  // the water over the part of the ship below the water line, so it reads
  // as under the water, and the water line itself
  s += rct(36, WL, 528, 130, '#8fb8dc', 0, 'none', { opacity: .4 });
  let wl = `M36 ${WL}`;
  for (let x = 36; x < 564; x += 24) wl += ` q6 -4 12 0 q6 4 12 0`;
  s += pth(wl, 'none', 2, '#3f6e9a');
  // the wind, blowing into the back of the sail
  for (const y of [158, 196, 234]) s += arrow(66, y, 232, y, 2.4);
  s += note(150, 140, 'wind', 26, 'middle');
  // a big arrow out in front: the ship goes forward
  s += arrow(486, 304, 556, 304, 3);
  // labels
  s += note(420, 170, 'sails', 26, 'start') + ln(414, 164, 378, 180, SEPIA, 1.6);
  s += note(46, 316, 'rudder', 24, 'start') + ln(112, 322, 128, 346, SEPIA, 1.6);
  s += note(330, 436, 'keel', 24, 'start') + ln(326, 426, 306, 374, SEPIA, 1.6);
  // steering, seen from above: the rudder turned, and the ship turning
  // the same way
  s += rct(42, 376, 224, 86, '#f6ead0', 1.6, SEPIA, { rx: 10 });
  s += note(154, 402, 'steering, from above', 24, 'middle');
  s += pth('M86 432 C100 418 164 416 190 432 C164 448 100 446 86 432Z', '#a87d53', 1.8, SEPIA) + circ(136, 432, 3.4, '#6a4327', 0, 'none');
  s += ln(86, 432, 70, 448, '#8a6038', 5);
  s += pth('M198 432 C218 432 230 442 236 454', 'none', 2.4, SEPIA, { 'stroke-dasharray': '5 4' }) + arrowHead(236, 454, Math.atan2(12, 4), 10, 2.4);
  return s;
}

/* ---------- the ship in ink, for the second pictures ---------- */

// The ship side on, drawn in ink: bow to the right, the water line at y 0,
// about 210 long. Cut through at the water line, the keel and the rudder
// show plainly under the water. o: sail ('full' | 'slack' | 'furled'),
// mast (its height, 150), anchor ([x, y], where the anchor lies on the
// seabed when it is down; otherwise it hangs at the bow).
function p5InkShip(o = {}) {
  const sail = o.sail || 'full', H = o.mast || 150, Y = -H + 18, F = -52;
  let s = '';
  // the rudder and its tiller, at the stern; the keel along the bottom
  s += pth('M-98 -26 L-108 -24 L-116 18 L-98 21Z', '#8a6038', 1.4, SEPIA) + ln(-104, -28, -80, -38, '#6a4327', 2.4);
  s += pth('M-70 8 L62 8 L56 24 L-64 24Z', '#6a4327', 1.4, SEPIA);
  // the hull, its planks, and the two castles
  s += pth('M-100 -30 C-60 -24 60 -24 104 -34 C98 -14 86 2 70 10 L-78 10 C-92 0 -100 -16 -100 -30Z', '#a87d53', 1.6, SEPIA);
  s += pth('M-96 -16 C-60 -10 60 -10 98 -20 M-90 -2 C-60 4 60 4 90 -6', 'none', 1, SEPIA, { opacity: .7 });
  s += pth('M-102 -28 L-102 -48 L-96 -48 L-96 -44 L-88 -44 L-88 -48 L-80 -48 L-80 -44 L-72 -44 L-72 -48 L-64 -48 L-64 -44 L-58 -44 L-58 -26Z', '#d9c49a', 1.4, SEPIA);
  s += pth('M62 -27 L62 -50 L68 -50 L68 -46 L76 -46 L76 -50 L84 -50 L84 -46 L92 -46 L92 -50 L100 -50 L100 -46 L108 -46 L106 -34Z', '#d9c49a', 1.4, SEPIA);
  // the mast, and the streamer at its top
  s += ln(-4, -26, -4, -H, '#6a4327', 3);
  s += sail === 'full'
    ? pth(`M-4 ${-H} C10 ${-H - 4} 20 ${-H + 4} 34 ${-H} L28 ${-H + 5} L34 ${-H + 9} C20 ${-H + 12} 10 ${-H + 4} -4 ${-H + 8}Z`, '#b03a2c', 1.2, SEPIA)
    : pth(`M-3 ${-H + 1} C1 ${-H + 10} -3 ${-H + 18} 0 ${-H + 28} L-4 ${-H + 24} L-7 ${-H + 30} C-9 ${-H + 18} -5 ${-H + 10} -8 ${-H + 2}Z`, '#b03a2c', 1.2, SEPIA);
  // the yard, and the sail: full of wind, hanging slack, or rolled up
  if (sail === 'full') {
    const d = `M-34 ${Y} L26 ${Y} C56 ${Y + 18} 58 ${F - 18} 24 ${F} L-30 ${F} C-22 ${F - 24} -22 ${Y + 24} -34 ${Y}Z`;
    s += pth(d, '#f7edd3', 1.6, SEPIA) + pth(`M-12 ${Y} C4 ${Y + 20} 6 ${F - 20} -4 ${F} M10 ${Y} C30 ${Y + 20} 32 ${F - 20} 12 ${F}`, 'none', 4, '#7da2c5', { opacity: .8 }) + pth(d, 'none', 1.6, SEPIA);
  } else if (sail === 'slack') {
    const d = `M-34 ${Y} L26 ${Y} L24 ${F} C10 ${F - 4} -10 ${F + 2} -32 ${F}Z`;
    s += pth(d, '#f7edd3', 1.6, SEPIA);
    for (const x of [-22, -8, 8, 18]) s += pth(`M${x} ${Y + 4} C${x + 3} ${Y + 30} ${x - 3} ${F - 30} ${x + 1} ${F - 4}`, 'none', 1, SEPIA, { opacity: .7 });
  } else {
    s += rct(-38, Y - 2, 68, 12, '#f7edd3', 1.6, SEPIA, { rx: 6 });
    for (const x of [-24, -4, 16]) s += ln(x, Y - 3, x + 2, Y + 11, SEPIA, 1.6);
  }
  s += ln(-40, Y, 32, Y, '#6a4327', 3);
  // the anchor: hanging at the bow, or down on the seabed with its rope
  if (o.anchor) {
    const [ax, ay] = o.anchor;
    s += pth(`M98 -18 Q${f((98 + ax) / 2 - 6)} ${f(ay * .6)} ${f(ax - 10)} ${f(ay - 10)}`, 'none', 1.4, SEPIA);
    s += g(`translate(${f(ax)},${f(ay)}) rotate(-58)`, p5InkAnchor(1.3));
  } else s += ln(96, -26, 96, -18, SEPIA, 1.2) + g('translate(96,-4) scale(.6)', p5InkAnchor(1));
  return s;
}
// An anchor in ink: ring at the top, crown at (0,0), times k.
function p5InkAnchor(k) {
  const d = 'M-14 -12 C-12 2 12 2 14 -12';
  return g(`scale(${k})`, pth('M0 -26 L0 -2', 'none', 3, '#6d777e') + pth(d, 'none', 3, '#6d777e') +
    pth('M-18 -10 L-14 -18 L-10 -10Z M18 -10 L14 -18 L10 -10Z', '#6d777e', 1, SEPIA) + ln(-8, -22, 8, -22, '#6a4327', 3) + circ(0, -29, 3, 'none', 1.6, '#6d777e'));
}

/* ---------- page 27 ---------- */

