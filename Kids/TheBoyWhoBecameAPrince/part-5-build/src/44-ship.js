/* =====================================================================
   PART FIVE: THE THIRD KING GOES TO SEA (pages 26 and 27)
   The third king builds a great wooden ship and sails down the river and
   out to sea; then the wind drops, and a current carries the ship along.
   ===================================================================== */

// The third king, young: slim, no beard, quick and curious, in woad blue
// with the same crown in gold.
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
// A clump of seaweed adrift: long flat fronds trailing behind it to the
// left, with little round floats along them.
function tpWeed(x, y, s) {
  let b = '';
  for (const [a, l, dye, k] of [[-14, 96, 'sage', 'a'], [8, 110, 'sage1', 'b'], [26, 84, 'sage', 'c'], [-32, 70, 'sage1', 'a']]) {
    const r = a * Math.PI / 180, ex = -Math.cos(r) * l, ey = Math.sin(r) * l;
    const nx = -ey / l * 9, ny = ex / l * 9;
    b += tpShape(`M0 0 C${f(ex * .3 + nx)} ${f(ey * .3 + ny + 6)} ${f(ex * .7 + nx)} ${f(ey * .7 + ny - 6)} ${f(ex)} ${f(ey)} C${f(ex * .7 - nx)} ${f(ey * .7 - ny - 6)} ${f(ex * .3 - nx)} ${f(ey * .3 - ny + 6)} 0 0Z`, dye, k, 2.4);
    b += ell(ex * .5, ey * .5, 5, 3.6, TP.weld[1], 1.6, TP.ink);
  }
  b += circ(0, 0, 6, tpFill('walnut1', 'c'), 2.2, TP.ink);
  return g(`translate(${f(x)},${f(y)}) scale(${f(s)})`, b);
}
// A gull, facing right, feet at (0,0): sitting with its wings folded, or
// flying with them up.
function tpGull(flying) {
  let s = '';
  if (flying) s += tpShape('M-6 -26 C-18 -58 -48 -66 -66 -54 C-44 -48 -26 -38 -10 -20Z', 'snow1', 'a', 2.4) + tpShape('M-66 -54 C-60 -60 -52 -62 -46 -60 L-52 -52Z', 'slate', 'c', 1.6);
  s += tpShape('M-28 -20 L-44 -26 L-40 -14Z', 'snow', 'b', 2.2);
  s += tpShape('M-30 -18 C-26 -34 10 -36 20 -26 C18 -14 -6 -8 -30 -18Z', 'snow', 'a', 2.6);
  if (!flying) s += tpShape('M-26 -22 C-12 -30 8 -28 12 -22 C0 -16 -16 -14 -38 -16Z', 'snow1', 'c', 2.2) + tpShape('M-38 -16 L-30 -20 L-24 -16Z', 'slate', 'c', 1.4);
  s += circ(18, -34, 10, tpFill('snow', 'b'), 2.6, TP.ink) + pth('M27 -36 L40 -32 L27 -29Z', TP.weld[0], 1.8, TP.ink) + circ(21, -36, 1.8, TP.ink, 0, 'none');
  if (flying) s += tpShape('M4 -26 C12 -64 42 -72 58 -60 C38 -54 22 -42 8 -22Z', 'snow1', 'b', 2.4) + tpShape('M58 -60 C52 -66 44 -66 38 -64 L46 -56Z', 'slate', 'c', 1.6);
  else s += tpLimb('M-6 -10 L-8 0', 2.2, 'weld') + tpLimb('M4 -10 L5 0', 2.2, 'weld');
  return s;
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
// bow; the people wave back from the quay, by the beacon tower, and the
// cottages and the river stand behind. Tap the sail: the wind fills it and
// the ship surges forward. Tap the people waving: they wave goodbye, and
// the king waves back.
function p5Page14() {
  let s = tpGround();
  s += tpCloud(250, 128, 160, 'snow') + tpCloud(640, 106, 120, 'snow') + tpCloud(1060, 150, 130, 'snow');
  for (const [x, y, w] of [[420, 156, 22], [462, 182, 16], [1150, 250, 16]]) s += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);
  // far hills, sloping down to the sea
  s += tpAt(170, 222, tpLion({ pose: 'head' }), 1, .68);
  s += tpHills([[-20, 300], [150, 262], [330, 296], [480, 326], [620, 352]], 'sage1', 'a', 6, 141);
  // the sea, out to the edge of the world, with a little sail far off
  const sea = 'M560 350 L1200 350 L1200 742 L430 742 L430 640 C470 560 520 430 560 350Z';
  s += pth(sea, tpFill('woad', 'c'), 0, 'none') + `<clipPath id="p5c14sea"><path d="${sea}"/></clipPath>` + g('', p5Ripples(420, 1200, 360, 600, 1401), { 'clip-path': 'url(#p5c14sea)' });
  s += tpLine('M560 350 L1200 350', 3) + tpLine('M560 350 C537 396 511 460 484 520', 3.4);
  s += tpShape('M1104 346 L1144 346 L1138 354 L1110 354Z', 'walnut', 'c', 2) + tpShape('M1124 344 L1124 318 L1140 340Z', 'snow', 'a', 2);
  // the land on this side of the river: cottages and a tree
  s += tpShape('M-20 742 L-20 420 C60 400 160 398 250 412 C320 424 380 460 420 540 L440 742Z', 'sage', 'b', 3.6);
  // the river, winding down from the hills to the sea
  // (it opens into the sea at its mouth, so only its banks are outlined)
  const bankR = 'M232 302 C244 334 300 360 338 390 C384 426 450 480 484 520', bankL = 'M214 302 C196 346 238 392 282 422 C330 456 380 530 414 612';
  const river = `${bankR} C470 560 455 590 446 612 L414 612 C380 530 330 456 282 422 C238 392 196 346 214 302Z`;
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
  // barrels and a coil of rope; a mooring post, with the robin on it
  for (const [x, dye] of [[284, 'walnut1'], [318, 'walnut']]) s += tpShape(`M${x - 16} 640 C${x - 20} 620 ${x - 20} 604 ${x - 16} 590 L${x + 16} 590 C${x + 20} 604 ${x + 20} 620 ${x + 16} 640Z`, dye, 'c', 2.8) + tpLimb(`M${x - 18} 602 L${x + 18} 602 M${x - 18} 628 L${x + 18} 628`, 2.4, 'slate');
  s += tpShape('M300 590 C296 574 296 562 300 550 L328 550 C332 562 332 574 328 590Z', 'walnut1', 'c', 2.6);
  s += ell(240, 634, 22, 8, tpFill('oat', 'c'), 2.6, TP.ink) + ell(240, 628, 14, 5, 'none', 2, TP.inkLight);
  s += tpShape('M352 640 L352 604 C352 594 372 594 372 604 L372 640Z', 'walnut', 'c', 2.8);
  s += tpAt(1078, 330, tpOwl({ pose: 'wings', eyes: 'big' }), 1, .36);
  s += tpRobin(362, 574, .62, false);
  // the people on the quay, waving: two drawings each, for a wave that
  // moves (the child jumps with both arms up, then waves)
  const folk = [[64, TP_WOMAN, 'wave', 'wave2'], [140, TP_CHILD, 'lift', 'wave'], [206, TP_FOLK[1], 'wave2', 'wave']];
  let wa = '', wb = '';
  for (const [x, sp, a, b] of folk) {
    wa += tpAt(x, 640, tpPerson(sp, { arms: a, mouth: 'smile', stride: .3 }), 1, .72);
    wb += tpAt(x, 640, tpPerson(sp, { arms: b, mouth: 'smile', stride: .3 }), 1, .72);
  }
  s += `<g data-tap="wave14" data-px="150" data-py="470">${rct(20, 470, 230, 170, 'transparent', 0, 'none')}<g class="wa14">${wa}</g><g class="wb14">${wb}</g></g>`;
  return s + tpBorder('waves', tpSunAt(14));
}
function tapSails14(c) {
  c.once(c.el.closest('svg'), 'sailing14', 2600);
  c.pop(560, 200, 'whoosh!', 32);
}
function tapWave14(c) {
  c.once(c.el.closest('svg'), 'waving14', 2000);
  c.pop(150, 440, 'goodbye!', 30);
  c.pop(990, 300, 'off to learn everything!', 26, 700);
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

// The wind has dropped. The ship sits on a calm, glassy sea, its sail
// hanging slack and its streamer limp, and the sailors doze. Under the
// water a current runs like a river through the sea, and fish and
// seaweed drift along in it, the same way as the ship. The king leans
// out over the bow with a little wooden float. Tap the sky: a gull flies
// down and lands on his crown. Tap the water: he drops the float in, and
// it bobs along beside the ship.
function p5Page15() {
  let s = tpGround();
  // the sky: one long, still cloud, and gulls far off (tap it; the tap's
  // box stops short of the edges, so its hint stars sit in the sky)
  let sky = rct(100, 84, 1000, 206, 'transparent', 0, 'none') + tpCloud(860, 150, 220, 'snow');
  for (const [x, y, w] of [[1010, 232, 18], [1052, 210, 14], [190, 196, 16]]) sky += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);
  s += `<g data-tap="sky15" data-px="1000" data-py="200">${sky}</g>`;
  // the far sea, flat and glassy, out to the horizon
  s += rct(0, 300, 1200, 260, tpFill('woad1', 'c'), 0, 'none') + tpLine('M0 300 L1200 300', 3);
  const r = rng(1501);
  for (let i = 0; i < 14; i++) {
    const x = r() * 1100, y = 320 + r() * 180, w = 60 + r() * 120;
    s += pth(`M${f(x)} ${f(y)} L${f(x + w)} ${f(y)}`, 'none', 2.4, TP.snow[0], { opacity: .8 });
  }
  // the ship, becalmed. The sailors doze: one with his chin on his hand,
  // one slumped over the rail, the old one at the helm, and the lookout up
  // in his basket. The king, wide awake, leans out over the bow with his
  // float.
  const SX = 540, SY = 530, SK = .88;
  const sailors = TP_SAILORS, K = TP_KING3;
  const look = tpAt(P5S.mast - 18, P5S.nest + 26, tpPerson(sailors[2], { arms: 'down', eyes: 'shut', lean: -6 }), 1, .4);
  const ship = p5Ship({ id: 'p5c15ship', sail: 'slack', lookout: look });
  let crew = '';
  crew += p5Aboard(-212, P5S.castleFloor, sailors[3], { arms: 'push', eyes: 'shut', lean: 10 });
  crew += tpLimb(`M-196 ${P5S.castleFloor} L-176 -148`, 5, 'walnut');
  crew += p5Aboard(-118, P5S.waistFloor, sailors[0], { arms: 'chin', eyes: 'shut', lean: 6 });
  crew += p5Aboard(84, P5S.waistFloor, sailors[1], { arms: 'down', eyes: 'shut', mouth: 'o', bend: 14 }, -1);
  const ko = { arms: 'give', lean: 8, eyes: 'big', mouth: 'smile' }, kx = 226;
  crew += p5Aboard(kx, P5S.castleFloor, K, ko);
  // where his hand is (for the float) and the top of his crown (for the
  // gull), on the ship
  const kh = tpHandAt(kx, P5S.castleFloor, P5S.pk, K, ko);
  const kr = K.H * .11, kc = tpBodyPoint(kx, P5S.castleFloor, P5S.pk, K, ko, [kr * .12, -K.H + kr - kr * 1.36]);
  // the z's of the sleepers
  let zz = p5Zzz(-238, -240, .9, -1) + p5Zzz(-92, -176, .8) + p5Zzz(46, -178, .8, -1) + p5Zzz(P5S.mast - 44, P5S.nest - 40, .6, -1);
  // the gull, hidden until the sky is tapped: it flies in and sits on the
  // king's crown
  const gull = `<g class="gull15">${g(`translate(${f(kc[0])},${f(kc[1])}) scale(.85)`, `<g class="gfly15">${tpGull(true)}</g><g class="gsit15">${tpGull(false)}</g>`)}</g>`;
  // the float in the king's hand: a little painted barrel of wood
  const fl = `<g class="float15">${g(`translate(${f(kh[0] + 4)},${f(kh[1] + 6)})`, tpShape('M-14 -8 C-16 -2 -16 4 -14 8 L14 8 C16 4 16 -2 14 -8Z', 'weld', 'c', 2.6) + tpShape('M-4 -8 L4 -8 L4 8 L-4 8Z', 'madder', 'c', 1.8))}</g>`;
  s += g(`translate(${SX},${SY}) scale(${SK})`, ship.back + crew + ship.front + zz + gull + fl);
  // the near water, seen through: a current runs through it like a river,
  // and fish and seaweed drift along in it. Tap the water (its tap box,
  // on top, stops short of the edges, for the hint stars).
  let water = rct(0, SY - 4, 1200, 742 - SY + 4, tpFill('woad', 'b'), 0, 'none');
  const cr = rng(1502);
  for (const y of [598, 640, 682, 720]) {
    for (let x = -80 + cr() * 100; x < 1200; x += 230 + cr() * 80) {
      const w = 130 + cr() * 40;
      water += pth(`M${f(x)} ${f(y)} C${f(x + w * .3)} ${f(y - 12)} ${f(x + w * .6)} ${f(y + 12)} ${f(x + w)} ${f(y)} C${f(x + w + 14)} ${f(y - 6)} ${f(x + w + 10)} ${f(y - 20)} ${f(x + w - 4)} ${f(y - 16)}`, 'none', 7, TP.woad[1], { 'stroke-linecap': 'round', opacity: .85 });
    }
  }
  water += tpWeed(380, 632, .8) + tpWeed(1030, 670, .7);
  for (const [x, y, k, dye] of [[150, 652, .9, 'weld'], [214, 620, .7, 'weld'], [600, 664, 1, 'madder1'], [770, 616, .8, 'sage1'], [830, 652, .7, 'sage1'], [1130, 622, .9, 'weld1']]) water += tpFish(x, y, k, dye, 'a');
  water += pth(`M0 ${SY} C200 ${SY - 3} 400 ${SY + 3} 600 ${SY} C800 ${SY - 3} 1000 ${SY + 3} 1200 ${SY}`, 'none', 3, TP.woad[1]);
  water += tpLine(`M0 ${SY - 2} L1200 ${SY - 2}`, 3);
  const fx = SX + (kh[0] + 4) * SK;
  s += water + `<g data-tap="float15" data-px="${f(fx + 60)}" data-py="${SY + 40}">${rct(60, SY + 20, 1080, 742 - SY - 34, 'transparent', 0, 'none')}</g>`;
  // the splash where the float lands
  s += `<g class="splash15">${ell(fx, SY, 26, 6, 'none', 3, TP.snow[0])}${ell(fx, SY, 14, 3.5, 'none', 2.6, TP.snow[0])}</g>`;
  // the robin, on the end of the yard
  s += tpAt(152, 372, tpOwl({ pose: 'wings', eyes: 'big' }), 1, .46);
  s += tpRobin(SX + (P5S.mast - 160) * SK, SY + (P5S.yard - 4) * SK - 14, .62, false);
  return s + tpBorder('waves', tpSunAt(15));
}
function tapSky15(c) {
  c.once(c.el.closest('svg'), 'landing15', 3600);
  c.pop(820, 260, 'squawk!', 30, 1700);
}
function tapFloat15(c) {
  c.once(c.el.closest('svg'), 'dropping15', 4000);
  c.pop(+c.el.dataset.px, 470, 'plop!', 30, 500);
  c.pop(+c.el.dataset.px + 40, 440, 'it drifts along with us!', 26, 1500);
}

// Beside page 27: how a ship goes, stops and drifts, in three little
// pictures of the same ship, one under another: sail up, the wind blowing
// into it; the anchor down, dug into the seabed; and sail hanging slack,
// carried along by the current under the water. (Polished: the words
// under each name, and the step numbers, at 24.)
function dv5Vig15() {
  let s = vigSheet('Go, Stop and Drift', 515, 30);
  const rows = [[92, 'go', ['wind in the sail']], [218, 'stop', ['anchor down']], [344, 'drift', ['carried by', 'the current']]];
  const W = 300, WL = 70, SB = 106;
  rows.forEach(([y, word, sub], i) => {
    let p = rct(0, WL, W, 48, '#8fb8dc', 0, 'none');
    const bed = `M0 ${SB + 2} C60 ${SB - 2} 120 ${SB + 6} 180 ${SB} C240 ${SB - 4} 270 ${SB + 4} ${W} ${SB} L${W} 118 L0 118Z`;
    p += pth(bed, '#d9c49a', 1.4, SEPIA) + hatchFill(bed, 'hatch', .4);
    const o = { sail: ['full', 'furled', 'slack'][i], mast: 140 };
    if (i === 1) o.anchor = [184, 72];
    p += g(`translate(170,${WL}) scale(.5)`, p5InkShip(o));
    p += rct(0, WL, W, SB - WL - 2, '#8fb8dc', 0, 'none', { opacity: .5 });
    let wl = `M0 ${WL}`;
    for (let x = 0; x < W; x += 20) wl += ' q5 -3 10 0 q5 3 10 0';
    p += pth(wl, 'none', 1.6, '#3f6e9a');
    if (i === 0) for (const yy of [16, 28, 40]) p += arrow(10, yy, 146, yy, 1.8);
    if (i === 2) {
      for (const yy of [88, 99]) p += arrow(12, yy, 288, yy, 1.8);
      // a leaf on the water, carried along with the ship
      p += pth('M252 68 C258 60 270 60 276 66 C270 72 258 72 252 68Z', '#6f9a4a', 1.2, SEPIA);
    }
    s += tag(46, y + 20, i + 1, 20) + g(`translate(78,${y})`, p);
    s += note(396, y + 56, word, 32, 'start') + sub.map((t, j) => note(396, y + 86 + j * 26, t, 24, 'start')).join('');
    if (i < 2) s += arrow(46, y + 44, 46, y + 118, 2);
  });
  return s;
}
