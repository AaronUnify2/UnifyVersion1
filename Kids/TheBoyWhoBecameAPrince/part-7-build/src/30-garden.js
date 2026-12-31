/* =====================================================================
   PART SEVEN, PAGE 5: THE MANOR GARDEN, SOME YEARS ON
   A spring afternoon in front of the house: Part Four's manorHouse, close
   up, its front door standing open. No mountain shows from here, so the
   page needs nothing from Part Six.
   ===================================================================== */

// The lime the prince and princess planted in Part Six, a few springs on:
// taller than their father now, with a slim smooth trunk, an egg-shaped
// crown of fresh heart-shaped leaves, and one low branch a child could
// reach. Its foot at (0,0), h tall.
function youngLime7(h, seed = 7) {
  const r = rng(seed), w = h * .028, top = -h * .48;
  const bark = '#7a6a5a', barkD = '#5e5044';
  // Part Six's lime sapling's green, with a lighter and a darker of it
  const leafCol = '#7aaa48', leafLight = '#90bc61', leafDark = '#5d8137';
  // the trunk, flaring a little at the foot, and the three limbs above it
  let s = ell(0, 3, h * .2, h * .022, 'rgba(40,50,20,.22)', 0, 'none');
  s += pth(`M${f(-w * 1.5)} 0 Q${f(-w)} ${f(-h * .04)} ${f(-w)} ${f(-h * .12)} L${f(-w * .75)} ${f(top)} L${f(w * .75)} ${f(top)} L${f(w)} ${f(-h * .12)} Q${f(w)} ${f(-h * .04)} ${f(w * 1.5)} 0Z`, bark, 2.6);
  s += pth(`M${f(-w * .3)} ${f(-h * .06)} Q${f(-w * .45)} ${f(-h * .25)} ${f(-w * .2)} ${f(-h * .42)}`, 'none', 1.6, barkD);
  for (const [dx, dy] of [[-.16, -.74], [0, -.84], [.15, -.72]]) s += limb(`M0 ${f(top + h * .02)} Q${f(dx * h * .4)} ${f(top - h * .1)} ${f(dx * h)} ${f(dy * h)}`, w * .9, bark);
  // the low branch, out to the left, at the height of a child's shoulder
  const lb = [-h * .2, -h * .3];
  s += limb(`M${f(-w * .6)} ${f(-h * .25)} Q${f(-h * .1)} ${f(-h * .27)} ${f(lb[0])} ${f(lb[1])}`, w * .55, bark);
  // the crown: overlapping clumps, outlined all round as one shape
  const cy = -h * .7, rx = h * .25, ry = h * .3, blobs = [];
  for (let i = 0; i < 13; i++) {
    const a = i / 13 * Math.PI * 2 + r() * .2, pointy = Math.sin(a) < -.6 ? .9 : 1;
    blobs.push([Math.cos(a) * rx * .78 * pointy, cy + Math.sin(a) * ry * .8, h * (.075 + r() * .025)]);
  }
  for (let i = 0; i < 7; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * .5; blobs.push([Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, h * (.09 + r() * .03)]); }
  blobs.push([0, cy, h * .13]);
  let crown = '';
  for (const [x, y, br] of blobs) crown += circ(x, y, br + 3.2, INK, 0, 'none');
  for (const [x, y, br] of blobs) crown += circ(x, y, br, leafCol, 0, 'none');
  // light on the upper left of each clump, shade under the lower right
  for (const [x, y, br] of blobs) if (y < cy + ry * .3) crown += circ(x - br * .25, y - br * .28, br * .55, leafLight, 0, 'none');
  for (const [x, y, br] of blobs) if (y > cy) crown += pth(`M${f(x - br * .7)} ${f(y + br * .35)} Q${f(x)} ${f(y + br * .95)} ${f(x + br * .7)} ${f(y + br * .35)}`, 'none', 1.6, leafDark);
  // a few heart-shaped leaves at the edge, so you can tell it is a lime:
  // the very leaf Part Six's sapling has, grown bigger
  const leaf = (x, y, a, L) => g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth(`M0 0 C${f(-L * 1.1)} ${f(-L * .2)} ${f(-L * .9)} ${f(-L * 1.4)} 0 ${f(-L * 1.1)} C${f(L * .9)} ${f(-L * 1.4)} ${f(L * 1.1)} ${f(-L * .2)} 0 0Z`, leafCol, 1.4, SEPIA));
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + .1, x = Math.cos(a) * rx * 1.04, y = cy + Math.sin(a) * ry * 1.02;
    crown += leaf(x, y, a * 180 / Math.PI + 90 + (r() - .5) * 30, h * .022);
  }
  for (let i = 0; i < 9; i++) crown += leaf((r() - .5) * rx * 1.3, cy + (r() - .5) * ry * 1.3, (r() - .5) * 140, h * .02);
  // leaves on the low branch
  let low = '';
  for (const [t, a] of [[.6, -40], [.8, 20], [1, -70], [1, 10], [.9, -120]]) low += leaf(-w + (lb[0] + w) * t, -h * .25 + (lb[1] + h * .25) * t, a, h * .024);
  return s + crown + low;
}

// The front door standing open on a spring afternoon, drawn over the
// house's own shut door, in the house's units: the cool hall inside with
// its flagstones, the door swung in on its left-hand hinges, and, on the
// right-hand post, the children's pencil marks, one for each birthday.
function openDoor75() {
  const arch = 'M-36 -10 L-36 -92 Q-36 -118 0 -120 Q36 -118 36 -92 L36 -10Z';
  let s = pth(arch, '#7a6a58', 3);
  // the hall: the far wall, a window of light on the floor, the flagstones
  s += pth('M-36 -10 L-22 -36 L22 -36 L36 -10Z', '#b8a68a', 0, 'none') + pth('M-22 -36 L-22 -100 Q0 -110 22 -100 L22 -36Z', '#9a8a72', 0, 'none');
  s += pth('M-22 -36 L22 -36 M-30 -22 L30 -22 M-8 -36 L-12 -10 M8 -36 L12 -10', 'none', 1, 'rgba(60,40,20,.4)');
  s += rct(6, -86, 10, 26, '#e9dcc0', 1, 'rgba(60,40,20,.5)') + ln(11, -86, 11, -60, 'rgba(60,40,20,.5)', 1);
  // the door, swung in
  s += pth('M-36 -10 L-36 -92 Q-36 -110 -24 -116 L-24 -18Z', MANOR.door, 2.4) + circ(-28, -58, 3, GOLD, 1.2);
  // the pencil marks on the post: the eldest's on the left, then the
  // middle's, then the littlest's, a little higher every year
  for (const [x, top, n] of [[47, -78, 6], [52, -70, 4], [57, -60, 2]]) for (let i = 0; i < n; i++) s += ln(x - 2.2, top + i * 3.4, x + 2.2, top + i * 3.4, '#8a8a90', .8);
  return s;
}

// Where things stand on page 11 (feet, and how big).
const P7_HOUSE75 = { x: 400, y: 560, k: 1.6 };
const P7_LIME75 = { x: 905, y: 652, h: 440 };
const P7_BOOTS75 = { x: 830, y: 676, k: .8 };
const P7_ELDEST75 = { x: 1000, y: 690, k: 1.02 };
const P7_RIDE75 = { x: 566, y: 776, k: 1.18 };
const P7_TURKEY75 = { x: 372, y: 782, k: .72 };
const P7_LITTLEST75 = { x: 1118, y: 784, k: 1.16 };

// Arms flung out to the sides, running.
EXTRA_POSES.reach7 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .05], [sx + side * H * .25, sy - H * .02]];

// The eldest, chasing Boots round the tree, or (o.flee) running the other
// way with Boots after him. Feet at 0,0.
function eldestRun75(flee) {
  const face = flee ? { eyes: 'wide', look: -1, brows: 'worried', mouth: 'O' } : { eyes: 'open', look: -1, mouth: 'grin' };
  const kid = person(ELDEST7, { arms: { L: 'reach7', R: 'reach7' }, legs: 'stride', face });
  return flee ? g('scale(-1,1)', kid) : kid;
}

// Page 11: “And before long, there were little princes and princesses
// running all over the house.” A spring afternoon in front of the manor,
// the front door open. The eldest chases Boots round the young lime. The
// middle princess rides the wooden turkey down the path, scooting it along
// with her feet, and a real turkey walks beside her, puzzled. The littlest
// toddles after them all with a dandelion held high. Two more turkeys are
// wandering in at the open door. Tap the wooden turkey: it clatters along
// and back. Tap the real turkey: “gobble?”. Tap Boots (or the eldest): Boots
// stops, turns, and chases the eldest the other way, “eek!”; then they swap
// back and carry on as before.
function p7Page5() {
  const H = P7_HOUSE75, L = P7_LIME75, B = P7_BOOTS75, E = P7_ELDEST75, R = P7_RIDE75, T = P7_TURKEY75, Y = P7_LITTLEST75;
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none');
  // beyond the house: an apple tree in blossom over the garden wall
  s += leafyTree(1150, 560, 330, 5, 'spring') + rct(1000, 520, 220, 44, '#cbb48a', 2.4) + rct(1000, 512, 220, 12, '#dccaa0', 2.2);
  // the lawn and the gravel path down from the steps
  s += rct(-10, H.y - 6, 1220, 820 - H.y, '#93b85c', 0, 'none');
  s += pth(`M${H.x - 120} ${H.y + 6} L${H.x + 120} ${H.y + 6} L${H.x + 290} 810 L${H.x - 220} 810Z`, '#dccaa0', 2.4) + pth(`M${H.x - 120} ${H.y + 6} L${H.x + 120} ${H.y + 6} L${H.x + 290} 810 L${H.x - 220} 810Z`, 'url(#hatchFine)', 0, 'none', { opacity: .12 });
  const q = rng(75);
  for (let i = 0; i < 70; i++) { const x = H.x - 160 + q() * 380, y = H.y + 20 + q() * 230, lim = (y - H.y) / 250; if (x > H.x - 120 - 100 * lim && x < H.x + 120 + 170 * lim) s += circ(x, y, 1.6 + q() * 1.4, '#b8a47a', 0, 'none'); }
  // the house, close up, with its door open
  s += g(`translate(${H.x},${H.y}) scale(${H.k})`, fineLines(manorHouse({}), .5) + openDoor75());
  // two turkeys going in at the door, one on the top step, one behind
  s += g(`translate(${H.x + 24},${H.y - 16}) scale(-.4,.4)`, turkeyFull({ head: 'up' })) + g(`translate(${H.x + 124},${H.y + 14}) scale(-.44,.44)`, turkeyFull({ head: 'peck' }));
  // daisies and dandelions in the grass
  for (let i = 0; i < 60; i++) {
    const x = q() * 1200, y = H.y + 20 + q() * 230, lim = (y - H.y) / 250;
    if (x > H.x - 140 - 100 * lim && x < H.x + 140 + 170 * lim) continue;
    s += i % 3 ? circ(x, y, 2.6, '#fbf6ea', .8, SEPIA) + circ(x, y, 1, '#f0c040', 0, 'none') : circ(x, y, 3.4, '#f3c22a', .8, '#a8781a');
  }
  // the young lime, and the chase round it
  s += g(`translate(${L.x},${L.y})`, youngLime7(L.h));
  const chase = g(`translate(${B.x},${B.y}) scale(${-B.k},${B.k})`, bootsDash()) + g(`translate(${E.x},${E.y}) scale(${E.k})`, eldestRun75(false));
  const swap = g(`translate(${B.x + 30},${B.y}) scale(${B.k})`, bootsDash()) + g(`translate(${E.x + 20},${E.y}) scale(${E.k})`, eldestRun75(true));
  s += `<g data-tap="chase75" data-px="${B.x}" data-py="${B.y - 70}">${rct(B.x - 100, B.y - 100, 300, 120, 'transparent', 0, 'none')}<g class="chase75">${chase}</g><g class="swap75">${swap}</g></g>`;
  // the real turkey, walking beside the wooden one, puzzled
  s += `<g data-tap="gobble75" data-px="${T.x + 40}" data-py="${T.y - 160}"><g class="bob75">${g(`translate(${T.x},${T.y}) scale(${T.k})`, turkeyFull({ head: 'up' }))}</g></g>`;
  // the middle princess on the wooden turkey, coming down the path
  const ride = g(`translate(${R.x},${R.y}) scale(${R.k})`, rideTurkey7({ eyes: 'open', mouth: 'grin' }));
  s += `<g data-tap="ride75" data-px="${R.x}" data-py="${R.y - 150}"><g class="ride75">${ride}</g></g>`;
  // the littlest, toddling after them with her dandelion
  s += ell(Y.x, Y.y + 2, 46, 7, 'rgba(40,50,20,.2)', 0, 'none') + g(`translate(${Y.x},${Y.y}) scale(${Y.k})`, person(LITTLEST7, { arms: { L: 'reach7', R: 'up' }, legs: 'stride', face: { eyes: 'open', look: -1, mouth: 'smile' }, held: { R: g('rotate(-8)', dandelion7(40)) } }));
  return s;
}
function tapRide75(c) {
  if (c.pg.classList.contains('riding75')) return;
  c.once(c.pg, 'riding75', 2400);
  c.pop(P7_RIDE75.x + 120, P7_RIDE75.y - 150, 'clatter, clatter!', 30);
}
function tapGobble75(c) {
  c.once(c.el, 'gobbling75', 1400);
  c.pop(P7_TURKEY75.x + 40, P7_TURKEY75.y - 186, 'gobble?', 32);
}
function tapChase75(c) {
  if (c.el.classList.contains('swapping75')) return;
  c.once(c.el, 'swapping75', 2600);
  c.pop(P7_ELDEST75.x + 30, P7_ELDEST75.y - 214, 'eek!', 36, 300);
}

// Page 11, beside the words: marks on the door frame. The inside of the
// front door's post, with each child's pencil marks, one every birthday
// from two, drawn to scale (about 6 cm a year by then). One year's gap is
// bracketed. Low down, Boots's paw prints in a row, every one at the same
// height: he was full grown at one, and has stayed the same since.
function p7Vig5() {
  let s = vigSheet('Marks on the Door Frame', 705, 30);
  const floor = 412, cm = 2.3, x0 = 160, w = 210;
  // the floorboards and the painted post
  s += rct(40, floor, 520, 14, '#b08a5a', 2, SEPIA) + rct(x0, 92, w, floor - 92, '#f4ead2', 2.4, SEPIA) + rct(x0 - 16, 92, 16, floor - 92, '#e6d6b2', 2, SEPIA);
  // the marks: heights at each birthday from two, in cm
  const kids = [
    [ELDEST7, [87, 95, 102, 108, 114, 120], 'the eldest, 7'],
    [MIDDLE7, [86, 94, 101, 107], 'the middle, 5'],
    [LITTLEST7, [85, 93], 'the littlest, 3']
  ];
  kids.forEach(([sp, hs, name], k) => {
    const cx = x0 + 38 + k * 68;
    hs.forEach((h, i) => s += ln(cx - 24, floor - h * cm, cx + 24, floor - h * cm, '#55555e', i === hs.length - 1 ? 2.8 : 2));
    // a little drawing of the child on top of the last mark
    const top = floor - hs[hs.length - 1] * cm;
    s += g(`translate(${cx},${f(top - 22)}) scale(.62)`, head(sp, 0, 0, sp.headR, { eyes: 'open', mouth: 'smile' }) + (sp.more ? sp.more(0, 0, sp.headR) : ''));
    // the name on the right, with a line to it
    const ly = 122 + k * 40;
    s += ln(cx + 17, top - 24, 398, ly - 8, SEPIA, 1.2, { opacity: .8 }) + note(404, ly, name, 24);
  });
  // one year's growth, bracketed
  const ya = floor - 114 * cm, yb = floor - 120 * cm, bx = x0 - 26;
  s += pth(`M${bx + 10} ${f(yb)} L${bx} ${f(yb)} L${bx} ${f(ya)} L${bx + 10} ${f(ya)}`, 'none', 3, '#9e2b2f') + ln(bx, (ya + yb) / 2, bx - 10, (ya + yb) / 2, '#9e2b2f', 3);
  s += note(bx - 14, f((ya + yb) / 2 - 2), 'a year’s', 24, 'end') + note(bx - 14, f((ya + yb) / 2 + 24), 'growth', 24, 'end');
  // Boots's paw prints, a row of them, all at the same height
  const py = floor - 34 * cm, paw = 'rgba(110,70,40,.6)';
  for (let i = 0; i < 5; i++) s += g(`translate(${x0 + 42 + i * 32},${f(py)}) rotate(${[-6, 4, -2, 6, -4][i]}) scale(.82)`, ell(0, 5, 8, 7, paw, 0, 'none') + circ(-9, -5, 3.4, paw, 0, 'none') + circ(-3, -10, 3.4, paw, 0, 'none') + circ(4, -10, 3.4, paw, 0, 'none') + circ(10, -5, 3.4, paw, 0, 'none'));
  s += ln(x0 + 6, py - 22, x0 + w - 6, py - 22, '#9e2b2f', 1.4, { 'stroke-dasharray': '6 5' });
  s += ln(x0 + w + 6, py - 4, 398, py - 20, SEPIA, 1.2, { opacity: .8 }) + note(404, py - 30, 'Boots:', 24) + note(404, py - 4, 'the same', 24) + note(404, py + 22, 'every year', 24);
  s += note(300, 450, 'Children grow a little every year;', 24, 'middle') + note(300, 476, 'cats stop growing at about one.', 24, 'middle');
  return s;
}
