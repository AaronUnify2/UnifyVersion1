/* =====================================================================
   PART SEVEN · PAGE 8'S SECOND PICTURE: THE WHOLE JOURNEY
   The whole kingdom on one map, laid out as Part Two's (Part Five's map,
   borrowed/part-5.js, which matches it), with the north road's places
   where Part Four's map of the road north has them: the bridge over the
   creek, and the old lord's house east of the mountain's foot. The stops
   are numbered in the order the story reaches them. Boots's own trails
   (to the forest for the turkey, to the river's source for the carp, to
   the grain store) are paw prints; the boy's road (from the farm to the
   palace, then north with the king) is boot prints. The map skill: read a
   route in order, with a key.
   ===================================================================== */

// The stops, in Part Two's map units (1200 × 800, north at the top), and,
// on the sheet, where each one's number goes and where its name goes
// (with the side the words run to).
const JOURNEY7 = [
  { name: 'farm', at: [516, 300], no: [236, 214], label: [220, 222, 'end'] },
  { name: 'forest', at: [190, 470], no: [132, 272], label: [150, 280, 'start'] },
  { name: 'river', at: [680, 694], no: [372, 368], label: [390, 376, 'start'] },
  { name: 'grain store', at: [1030, 522], no: [398, 326], label: [468, 334, 'middle'] },
  { name: 'palace', at: [674, 508], no: [270, 296], label: [254, 304, 'end'] },
  { name: 'bridge', at: [600, 210], no: [272, 164], label: [256, 172, 'end'] },
  { name: 'old house', at: [706, 206], no: [382, 146], label: [400, 154, 'start'] },
  { name: 'mountain', at: [655, 110], no: [254, 118], label: [238, 126, 'end'] }
];
// The map on the sheet: Part Two's map units to the sheet's.
const JMAP7 = { x: 56, y: 84, k: .4 };
function jm7(x, y) { return [JMAP7.x + x * JMAP7.k, JMAP7.y + y * JMAP7.k]; }

// A boot print, toe pointing along angle a (degrees), the left or right
// foot: the sole and the heel, with the gap between them.
function bootPrint7(x, y, a, left, k = 1) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a + 90)}) scale(${f(left ? -k : k)},${f(k)})`,
    pth('M.4 -9.5 C3.6 -9.5 4.6 -6 4.2 -2.6 C4 -.6 3.2 .4 3 1.4 L-2.6 1.4 C-2.8 .2 -3.8 -1 -3.8 -3.4 C-3.8 -6.6 -2.6 -9.5 .4 -9.5Z', '#5a3a22', 0, 'none') +
    pth('M-2.6 3 L3 3 L3 7.4 C3 8.8 -2.6 8.8 -2.6 7.4Z', '#5a3a22', 0, 'none'));
}
// A cat's paw print, pointing along angle a (degrees).
function pawPrint7(x, y, a, k = 1) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a + 90)}) scale(${f(k)})`, ell(0, 2, 3.4, 2.9, '#b0601e', 0, 'none') + circ(-3.6, -2.8, 1.45, '#b0601e', 0, 'none') + circ(-1.2, -4.6, 1.45, '#b0601e', 0, 'none') + circ(1.3, -4.6, 1.45, '#b0601e', 0, 'none') + circ(3.7, -2.8, 1.45, '#b0601e', 0, 'none'));
}
// Prints along a smooth way through the points given (sheet units), one
// every step: boot prints left and right, or paw prints in a wandering
// single line. Stops short of each end.
function printsAlong7(pts, kind, step = 15, first = 18) {
  const path = alongCurve(pts, 400);
  let s = '', next = first, run = 0, left = false;
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = path[i - 1], [bx, by] = path[i];
    run += Math.hypot(bx - ax, by - ay);
    if (run < next) continue;
    next += step;
    const a = Math.atan2(by - ay, bx - ax), nx = -Math.sin(a), ny = Math.cos(a), side = left ? -1 : 1;
    if (kind === 'boot') s += bootPrint7(bx + nx * side * 3.4, by + ny * side * 3.4, a * 180 / Math.PI, left, .72);
    else s += pawPrint7(bx + nx * side * 2, by + ny * side * 2, a * 180 / Math.PI, .85);
    left = !left;
  }
  return s;
}
// The length of a way through points (sheet units), to stop its prints
// short of the far end.
function wayLength7(pts) {
  const p = alongCurve(pts, 400);
  let d = 0;
  for (let i = 1; i < p.length; i++) d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  return d;
}

// The Northern Mountain on the map, now green with trees, its peak white.
// (x, y) the middle of its foot, h its height.
function mapMountain7(x, y, h) {
  const w = h * .82;
  let s = pth(`M${f(x - w)} ${f(y)} L${f(x)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, '#7fa65a', 1.8, SEPIA);
  s += pth(`M${f(x - w * .3)} ${f(y - h * .7)} L${f(x)} ${f(y - h)} L${f(x + w * .3)} ${f(y - h * .7)} L${f(x + w * .14)} ${f(y - h * .62)} L${f(x)} ${f(y - h * .72)} L${f(x - w * .12)} ${f(y - h * .6)}Z`, '#fbf6ea', 1.3, SEPIA);
  // the trees, packed close up its sides, darker below the snow
  const r = rng(708);
  for (let i = 0; i < 34; i++) {
    const v = .08 + r() * .5, u = (r() - .5) * 2 * (1 - v) * .86, tx = x + u * w, ty = y - v * h, th = h * .13;
    s += pth(`M${f(tx)} ${f(ty - th)} L${f(tx + th * .36)} ${f(ty)} L${f(tx - th * .36)} ${f(ty)}Z`, '#3f6a3e', .8, SEPIA);
  }
  return s;
}
// A little stone bridge over the creek, side on: (x, y) its middle.
function mapBridge7(x, y) {
  return pth(`M${f(x - 13)} ${f(y + 3)} Q${f(x)} ${f(y - 9)} ${f(x + 13)} ${f(y + 3)} L${f(x + 13)} ${f(y - 4)} Q${f(x)} ${f(y - 15)} ${f(x - 13)} ${f(y - 4)}Z`, '#d8cba8', 1.4, SEPIA) +
    pth(`M${f(x - 6)} ${f(y + 3)} Q${f(x)} ${f(y - 4)} ${f(x + 6)} ${f(y + 3)}`, 'none', 1.2, SEPIA);
}
// A stop's number: a red disc with a white number.
function stopNo7(x, y, n) {
  return circ(x, y, 13, '#9e2b2f', 1.8, SEPIA) + `<text x="${f(x)}" y="${f(y + 7.5)}" text-anchor="middle" font-family="${HAND}" font-size="21" font-weight="bold" fill="#fbf6ea">${n}</text>`;
}

// Beside page 17: "The Whole Journey". Follow the numbers from the farm to
// the mountain.
function p7Vig8() {
  let s = vigSheet('The Whole Journey', 708, 30);
  // the map's land, drawn with Part Five's map pieces in their colours, in
  // Part Five's sheet units, then fitted to this sheet
  const fit = `translate(${f(JMAP7.x - P5M.x * JMAP7.k / P5M.k)},${f(JMAP7.y - P5M.y * JMAP7.k / P5M.k)}) scale(${f(JMAP7.k / P5M.k * 1000) / 1000})`;
  let land = rct(P5M.x, P5M.y, 520, 800 * P5M.k, '#f3e6c4', 0, 'none');
  land += p5MapForest(true) + p5MapHills(true);
  // the mountain range, the Northern Mountain itself drawn green
  land += p5MapMountains(true);
  land += p5MapRiver(true, false);
  land += pth(smooth(p5LakeShore(), true), '#6a9fd0', 2, SEPIA);
  land += p5MapWalls(true);
  s += g(fit, land);
  // the Northern Mountain, green with trees again, over the range
  const [mx, my] = jm7(610, 152);
  s += mapMountain7(mx, my, 56);
  // the places
  const P = JOURNEY7.map(p => jm7(...p.at));
  s += g(`translate(${f(P[0][0])},${f(P[0][1] + 4)}) scale(.5)`, MINI.farm());
  s += g(`translate(${f(P[3][0])},${f(P[3][1])}) scale(1.1)`, p5MapStore(0, 0, true));
  s += g(`translate(${f(P[4][0])},${f(P[4][1] + 6)}) scale(1.1)`, p5MapTower(0, 0, true));
  s += mapBridge7(P[5][0], P[5][1]);
  s += g(`translate(${f(P[6][0])},${f(P[6][1] + 6)}) scale(.4)`, MINI.house());
  // Boots's trails: from the farm to the forest, on to the river's source,
  // to the grain store, and to the palace with each gift
  const via = (a, b, bend) => { const [ax, ay] = a, [bx, by] = b, mx2 = (ax + bx) / 2, my2 = (ay + by) / 2, d = Math.hypot(bx - ax, by - ay); return [a, [mx2 - (by - ay) / d * bend, my2 + (bx - ax) / d * bend], b]; };
  const trim = (pts, a, b) => { const p = alongCurve(pts, 200), L = wayLength7(pts); let run = 0, out = []; for (let i = 0; i < p.length; i++) { if (i) run += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (run >= a && run <= L - b) out.push(p[i]); } return out; };
  for (const [i, j, bend] of [[0, 1, 18], [1, 2, -26], [2, 3, 24], [3, 4, -10]]) s += printsAlong7(trim(via(P[i], P[j], bend), 16, 18), 'paw', 13);
  // his road: from the farm to the palace, then north with the king, over
  // the bridge, to the old lord's house and up the mountain
  for (const [i, j, bend, a, b, step] of [[0, 4, 26, 16, 16, 12], [4, 5, 30, 16, 16, 12], [5, 6, -6, 13, 15, 10], [6, 7, -6, 16, 0, 10]]) s += printsAlong7(trim(via(P[i], P[j], bend), a, b), 'boot', step, 4);
  // the numbers and names
  JOURNEY7.forEach((p, i) => s += stopNo7(p.no[0], p.no[1], i + 1) + p5MapLabel(p.label[0], p.label[1], p.name, 24, p.label[2]));
  // the frame, the compass and the key
  const [x0, y0] = jm7(0, 0), [x1, y1] = jm7(1200, 800);
  s += rct(x0, y0, x1 - x0, y1 - y0, 'none', 2, SEPIA) + rct(x0 - 5, y0 - 5, x1 - x0 + 10, y1 - y0 + 10, 'none', 1, SEPIA);
  s += g(`translate(${f(x0 + 40)},${f(y0 + 46)})`, compassRose(20, true)) + p5MapLabel(x0 + 40, y0 + 20, 'N', 24, 'middle');
  const ky = y1 + 30;
  s += bootPrint7(68, ky - 6, -90, true, 1.25) + bootPrint7(84, ky - 14, -90, false, 1.25) + note(102, ky, 'his road', 24);
  s += pawPrint7(318, ky - 6, -90, 1.4) + pawPrint7(334, ky - 14, -90, 1.4) + note(350, ky, 'Boots’s trails', 24);
  s += note(300, 474, 'Follow the numbers from the farm to the mountain.', 24, 'middle');
  return s;
}
