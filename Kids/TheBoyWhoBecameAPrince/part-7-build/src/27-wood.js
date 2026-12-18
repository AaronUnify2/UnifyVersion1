/* =====================================================================
   PART SEVEN, PAGE 2: IN THE YOUNG FOREST
   A crisp autumn morning among the young firs Part Six planted, now taller
   than a house, with bird-sown rowans red and birches gold among them. One
   woodcutter fells a tall fir; the young one firms a sapling in beside a
   fresh stump with his boot; a basket of saplings waits, the cut logs are
   stacked, and the foreman chalks the next tree to come down.
   ===================================================================== */

// Where things are on page 2 (feet, and how big).
const P7_AXE72 = { x: 196, y: 690, k: .82 };
const P7_FELL72 = { x: 338, y: 660, h: 560 };
const P7_STUMP72 = { x: 560, y: 690, w: 54 };
const P7_PLANT72 = { x: 690, y: 712, k: .82, sapling: [658, 712] };
const P7_BASKET72 = { x: 820, y: 704 };
const P7_FOREMAN72 = { x: 1060, y: 680, k: .74, tree: 1150 };

// A straight young fir trunk with its lowest branches, for the foreground,
// its foot at (x, gy), h tall; o.chalk: a chalk cross on its bark; o.notch:
// the felling notch cut in its right-hand side.
function firTrunk7(x, gy, h, o = {}) {
  const w = h * .028;
  let s = pth(`M${f(x - w * 1.3)} ${f(gy)} L${f(x - w * .5)} ${f(gy - h)} L${f(x + w * .5)} ${f(gy - h)} L${f(x + w * 1.3)} ${f(gy)}Z`, '#6e4e34', 2.4);
  for (let i = 1; i < 6; i++) s += pth(`M${f(x - w * .6)} ${f(gy - i * h * .07)} q${f(w * .4)} ${f(-h * .03)} ${f(w * .2)} ${f(-h * .06)}`, 'none', 1.2, '#4a3220', { opacity: .7 });
  if (o.notch) {
    s += pth(`M${f(x + w * 1.22)} ${f(gy - h * .1)} L${f(x - w * .3)} ${f(gy - h * .045)} L${f(x + w * 1.26)} ${f(gy - h * .045)}Z`, '#f0d8a4', 1.8, SEPIA);
    // the chips knocked out of it, on the ground
    for (const [dx, dy, a] of [[3, -2, 20], [5, 3, -30], [7.5, -1, 60], [-4, 4, 10], [10, 4, -10]]) s += ell(x + dx * w, gy + dy, w * .5, w * .22, '#f0d8a4', 1, SEPIA, { transform: `rotate(${a} ${f(x + dx * w)} ${f(gy + dy)})` });
  }
  if (o.chalk) s += pth(`M${f(x - w * .6)} ${f(gy - h * .2)} l${f(w * 1.2)} ${f(w * 1.2)} M${f(x + w * .6)} ${f(gy - h * .2)} l${f(-w * 1.2)} ${f(w * 1.2)}`, 'none', 3.2, '#fbfbf4');
  return s;
}
// The green of a young fir, in tiers, its trunk drawn separately: centre x,
// from the top (x, top) down to y = bottom, w wide at the bottom.
function firCrown7(x, top, bottom, w, col = '#2f5a42') {
  let s = '';
  const n = 6, hh = (bottom - top) / n;
  for (let i = 0; i < n; i++) {
    const tb = top + (i + 1) * hh * 1.04, tt = top + i * hh * .82, ww = w * (.3 + .7 * (i + 1) / n) / 2;
    s += pth(`M${f(x)} ${f(tt)} Q${f(x - ww * .35)} ${f(tb - hh * .5)} ${f(x - ww)} ${f(tb)} Q${f(x)} ${f(tb - hh * .2)} ${f(x + ww)} ${f(tb)} Q${f(x + ww * .35)} ${f(tb - hh * .5)} ${f(x)} ${f(tt)}Z`, col, 2.2);
  }
  return s;
}

// Page 2: "Year after year, the trees grew taller, and the woodcutters cut
// only what they needed, planting a new tree for every one." Tap the fresh
// stump: its rings count up, one for each year. Tap the young woodcutter:
// "stamp, stamp" as he firms the sapling in. Tap the woodcutter with the
// axe: he chops, "thock!".
function p7Page2() {
  const A = P7_AXE72, F = P7_FELL72, S = P7_STUMP72, P = P7_PLANT72, B = P7_BASKET72, M = P7_FOREMAN72;
  let s = rct(-10, -10, 1220, 820, '#d8e4e8', 0, 'none');
  // far off through the trees: pale firs, row on row, misty in the morning
  const r = rng(7210);
  for (let row = 0; row < 3; row++) {
    let wood = '';
    const gy = 470 + row * 60, h = 220 + row * 90;
    for (let x = -40 + r() * 60; x < 1260; x += 70 + r() * 60 - row * 10) wood += fir(x, gy + r() * 20, h * (.8 + r() * .3));
    s += night7(wood, 0).replace(/#2c5240/g, ['#9fb4a8', '#7b9888', '#5a7a66'][row]).replace(/#5a3d27/g, ['#a8a090', '#8a8070', '#6e6050'][row]);
  }
  // the forest floor: needles and fallen leaves
  s += pth('M-10 600 C300 584 800 596 1210 580 L1210 810 L-10 810Z', '#8a7a48', 0, 'none');
  for (let i = 0; i < 90; i++) { const x = r() * 1200, y = 600 + r() * 200; s += ell(x, y, 3.4, 1.8, ['#c8762e', '#e0c048', '#a0582a', '#6e8a3a'][i % 4], .6, SEPIA, { transform: `rotate(${f(r() * 180)} ${f(x)} ${f(y)})` }); }
  // the morning sun slanting through
  for (const [x, w] of [[420, 90], [760, 60], [980, 110]]) s += pth(`M${x} -10 L${x + w} -10 L${x + w + 260} 810 L${x + 260} 810Z`, '#fff6d8', 0, 'none', { opacity: .16 });
  // bird-sown rowans and birches, young trees among the firs
  s += sapling6('birch', 486, 610, 260, 'autumn') + sapling6('rowan', 930, 606, 240, 'autumn') + sapling6('birch', 1140, 640, 300, 'autumn');
  // big young firs close by, framing the clearing
  s += firCrown7(40, -40, 520, 260) + firTrunk7(40, 640, 680);
  s += firTrunk7(M.tree, 650, 640, { chalk: true }) + firCrown7(M.tree, -60, 470, 240);
  // the fir being felled, notched on the side it is to fall
  s += firCrown7(F.x, F.y - F.h, F.y - F.h * .32, 210) + firTrunk7(F.x, F.y, F.h * .7, { notch: true });
  // the stack of cut logs
  s += logPile(930, 700, 22, 3) + g('translate(1010,712)', longLog(0, 0, 120, 14, -4));
  // the woodcutter with his axe, chopping at it
  s += `<g data-tap="chop72" data-px="${A.x + 60}" data-py="${A.y - 260}">${ell(A.x, A.y + 2, 60, 8, 'rgba(40,30,10,.2)', 0, 'none')}${g(`translate(${A.x},${A.y}) scale(${A.k})`, axeman(CUTTER_BIG))}</g>`;
  // the fresh stump, its rings showing
  s += `<g data-tap="rings72" data-px="${S.x}" data-py="${S.y - 80}">${bigStump(S.x, S.y, S.w)}</g>`;
  // the young woodcutter, heeling a sapling in beside it
  s += `<g data-tap="stamp72" data-px="${P.x}" data-py="${P.y - 220}"><g class="stamp72">${ell(P.x, P.y + 2, 50, 7, 'rgba(40,30,10,.2)', 0, 'none')}${g(`translate(${P.x},${P.y}) scale(${P.k})`, person(CUTTER_YOUNG, { legs: 'stride', arms: { L: 'hip', R: 'hip' }, face: { eyes: 'down', mouth: 'smile' } }))}</g></g>`;
  s += ell(P.sapling[0], P.sapling[1] + 2, 26, 6, '#5a4028', 1.4, SEPIA) + littleFir6(P.sapling[0], P.sapling[1], 74);
  // the basket of saplings waiting to go in
  s += g(`translate(${B.x},${B.y})`, firBasket6([-40, -30], [40, -30]));
  // the foreman, chalking a cross on the next tree to come down
  s += ell(M.x, M.y + 2, 54, 8, 'rgba(40,30,10,.2)', 0, 'none') + g(`translate(${M.x},${M.y}) scale(${M.k})`, person(FOREMAN, { arms: { L: 'hip', R: 'point' }, held: { R: rct(-3, -6, 12, 6, '#fbfbf4', 1, SEPIA) }, face: { eyes: 'open', look: 1, mouth: 'smile' } }));
  return s;
}
// Tap the stump: count its rings from the middle out.
function tapRings72(c) {
  const S = P7_STUMP72, top = S.y - S.w * .75;
  for (let i = 1; i <= 8; i++) c.pop(S.x + (i % 2 ? -1 : 1) * i * 6, top - 6, String(i), 24, (i - 1) * 260);
  c.pop(S.x, top - 64, 'one ring for every year!', 28, 2200);
}
function tapStamp72(c) {
  c.once(c.el, 'stamping72', 1300);
  c.pop(P7_PLANT72.x + 40, P7_PLANT72.y - 230, 'stamp, stamp', 30);
}
function tapChop72(c) {
  c.once(c.el, 'chopping', 2100);
  c.pop(P7_FELL72.x + 40, P7_FELL72.y - 260, 'thock!', 32, 250);
}

/* ---------- beside page 2: a notch makes it fall ---------- */
// The foot of a fir trunk close up, w wide, standing on the ground at
// (x, gy): stage 1 the notch cut on the right; stage 2 the back cut too,
// from the left and a little higher, the wood left between them (the
// hinge) picked out in gold.
function trunkFoot7(x, gy, w, stage) {
  const h = 86, ny = gy - 34;
  let s = pth(`M${x - w * .5 - 6} ${gy} L${x - w * .5} ${gy - h} L${x + w * .5} ${gy - h} L${x + w * .5 + 6} ${gy}Z`, '#8a6040', 2.2, SEPIA);
  for (let i = 0; i < 4; i++) s += ln(x - w * .3 + i * w * .2, gy - h + 6, x - w * .32 + i * w * .2, gy - 6, '#6a4a30', 1.2);
  // the notch: a wedge out of the right side, its floor flat
  s += pth(`M${x + w * .5 + 2} ${ny - 20} L${x + w * .08} ${ny} L${x + w * .5 + 3} ${ny}Z`, '#f4e6c6', 1.8, SEPIA);
  if (stage > 1) {
    // the back cut, in from the left, a little above the notch's floor
    s += ln(x - w * .5 - 2, ny - 6, x - w * .02, ny - 6, SEPIA, 3.2);
    s += pth(`M${x - w * .04} ${ny - 8} L${x + w * .08} ${ny - 8} L${x + w * .08} ${ny} L${x - w * .04} ${ny}Z`, '#f2c23a', 1.6, SEPIA);
  }
  return s + ln(x - w, gy, x + w, gy, SEPIA, 2);
}
// Page 2, beside the words: how a woodcutter makes a tree fall just where
// he wants it. 1: an axe notch on the side it should fall. 2: a cut from
// the back, a little higher. 3: the wood left between is a hinge, and
// steers it down: into the gap, not onto the young trees.
function p7Vig2() {
  let s = vigSheet('A Notch Makes It Fall', 702, 30);
  // 1: the notch, on the side it is to fall
  s += trunkFoot7(104, 190, 88, 1) + arrow7(150, 104, 206, 104, SEPIA, 2.4);
  s += note(206, 140, '1: a notch on the side', 24) + note(206, 166, 'it should fall', 24);
  // 2: the back cut, and the hinge between
  s += trunkFoot7(104, 300, 88, 2) + arrow7(26, 260, 56, 260, SEPIA, 2.4);
  s += note(206, 244, '2: cut from the back, a little', 24) + note(206, 270, 'higher: the wood left', 24) + note(206, 296, 'between is a hinge', 24);
  s += arrow7(200, 288, 132, 268, '#b8901e', 2.2);
  // 3: it swings down on its hinge, into the gap between the young trees
  const gy = 440, bx = 130;
  s += pth(`M30 ${gy} L570 ${gy} L570 ${gy + 10} L30 ${gy + 10}Z`, '#a6c46a', 0, 'none') + ln(30, gy, 570, gy, SEPIA, 2);
  for (const x of [52, 84, 452, 490, 528, 556]) s += littleFir6(x, gy, 40);
  s += pth(`M${bx} ${gy} L${bx + 300} ${gy}`, 'none', 2, SEPIA, { 'stroke-dasharray': '3 7' });
  const T = 205;
  s += g(`translate(${bx},${gy}) rotate(58)`, pth(`M-7 0 L-3 ${-T} L3 ${-T} L7 0Z`, '#6e4e34', 2) + firCrown7(0, -T, -T * .38, 84));
  const R = T * .6, a0 = .3, a1 = .92;
  s += pth(`M${f(bx + R * Math.sin(a0))} ${f(gy - R * Math.cos(a0))} A${R} ${R} 0 0 1 ${f(bx + R * Math.sin(a1))} ${f(gy - R * Math.cos(a1))}`, 'none', 2, SEPIA, { 'stroke-dasharray': '6 6' });
  s += arrow7(bx + R * Math.sin(a1 - .06), gy - R * Math.cos(a1 - .06), bx + R * Math.sin(a1 + .04), gy - R * Math.cos(a1 + .04), SEPIA, 2.2);
  s += note(380, 332, '3: down it comes,', 24) + note(380, 358, 'into the gap, not', 24) + note(380, 384, 'on the young trees', 24);
  s += note(300, 476, 'A notch and a hinge make a tree fall where you want it.', 24, 'middle');
  return s;
}
