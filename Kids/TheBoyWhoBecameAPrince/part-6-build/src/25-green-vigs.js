/* =====================================================================
   PART SIX · THE SECOND PICTURES FOR PAGES 6 AND 7
   ===================================================================== */

/* ---------- page 9: who comes first ---------- */
// A little block of ground cut away, w wide and 38 deep, its top in the
// middle at (cx, gy): pale subsoil with a band of dark topsoil `top` thick,
// and white roots reaching `root` down.
function soilBlock66(cx, gy, w, top, root, seed) {
  const x0 = cx - w / 2, r = rng(seed);
  let s = rct(x0, gy, w, 38, '#cfae7e', 1.8, SEPIA);
  s += pth(`M${f(x0)} ${f(gy)} L${f(x0 + w)} ${f(gy)} L${f(x0 + w)} ${f(gy + top)} Q${f(cx + w * .2)} ${f(gy + top + 2)} ${f(cx)} ${f(gy + top - 1)} Q${f(cx - w * .25)} ${f(gy + top - 2)} ${f(x0)} ${f(gy + top + 1)}Z`, '#5a3c26', 0, 'none');
  for (let i = 0; i < 3; i++) s += ell(x0 + 14 + r() * (w - 28), gy + top + 6 + r() * (34 - top - 8), 3 + r() * 2, 2 + r() * 1.4, '#a89c8c', 1, SEPIA);
  // the roots, branching down
  let d = '';
  for (let i = 0; i < 5; i++) {
    const x = x0 + 14 + i * (w - 28) / 4, len = root * (.7 + r() * .3), bend = (r() - .5) * 10;
    d += `M${f(x)} ${f(gy)} Q${f(x + bend)} ${f(gy + len * .5)} ${f(x + bend * .4)} ${f(gy + len)}`;
    if (len > 14) d += `M${f(x + bend * .5)} ${f(gy + len * .45)} l${f(-6)} ${f(len * .25)} M${f(x + bend * .45)} ${f(gy + len * .65)} l${f(6)} ${f(len * .22)}`;
  }
  s += pth(d, 'none', 1.5, '#fbf6ea');
  return s + rct(x0, gy, w, 38, 'none', 1.8, SEPIA);
}
// A bumblebee, side on, at (x, y).
function bumble66(x, y, k) {
  return g(`translate(${f(x)},${f(y)}) scale(${k})`, ell(-2, -9, 7, 5, 'rgba(255,255,255,.85)', 1, '#6b7a8a') + ell(4, -9, 6, 4, 'rgba(255,255,255,.85)', 1, '#6b7a8a') +
    ell(0, 0, 10, 7, '#f2c23a', 1.4, SEPIA) + pth('M-3 -6.5 l0 13 M3 -6 l0 12', 'none', 2.6, '#2a2018') + circ(9, -1, 4, '#2a2018', 0, 'none'));
}
const GROUND66 = 262;
function p6Vig6() {
  let s = vigSheet('Who Comes First', 606, 30);
  const gy = GROUND66, cols = [90, 230, 370, 510], w = 124;
  // grass: a green fuzz, its roots just starting to hold the soil
  {
    const cx = cols[0];
    s += soilBlock66(cx, gy, w, 4, 14, 61);
    for (let i = 0; i < 6; i++) s += grassTuft6(cx - 50 + i * 20, gy, 18 + (i % 3) * 4, '#7fb050', 660 + i);
  }
  // flowers among the grass, a bee at them, the roots going deeper
  {
    const cx = cols[1];
    s += soilBlock66(cx, gy, w, 9, 24, 62);
    for (let i = 0; i < 6; i++) s += grassTuft6(cx - 50 + i * 20, gy, 22 + (i % 3) * 5, '#6f9e46', 670 + i);
    s += flowerPlant6('poppy', cx - 30, gy, 78) + flowerPlant6('cornflower', cx + 2, gy, 64) + flowerPlant6('daisy', cx + 34, gy, 70) + flowerPlant6('clover', cx + 52, gy, 34);
    s += bumble66(cx + 6, gy - 104, 1.1);
  }
  // a berry bush, a thrush come for the berries, the roots deeper still
  {
    const cx = cols[2];
    s += soilBlock66(cx, gy, w, 14, 30, 63);
    for (let i = 0; i < 6; i++) s += grassTuft6(cx - 50 + i * 20, gy, 20 + (i % 3) * 4, '#6f9e46', 680 + i);
    s += g(`translate(${cx},${gy}) scale(1.05)`, bankBush4({ seed: 9 }));
    s += birdAt6('thrush', cx + 22, gy - 112, .82, false, 'perch', { berry: true });
  }
  // the forest: tall trees, deep roots, deep dark soil
  {
    const cx = cols[3];
    s += soilBlock66(cx, gy, w, 20, 36, 64);
    s += leafyTree(cx + 12, gy, 114, 6601, 'summer') + fir(cx - 22, gy, 166);
    for (let i = 0; i < 3; i++) s += grassTuft6(cx - 50 + i * 50, gy, 14, '#5f8e40', 690 + i);
  }
  // the arrow of time under them all, and what each one does
  s += arrow(26, gy + 56, 580, gy + 56, 2.6);
  const words = [['grass:', 'a few weeks;', 'holds the soil'], ['flowers:', 'a summer;', 'feed the bees,', 'add roots'], ['bushes:', 'a few years;', 'birds bring', 'the berries'], ['forest:', 'many years']];
  words.forEach((lines, i) => lines.forEach((t, j) => { s += note(cols[i], gy + 90 + j * 27, t, 24, 'middle'); }));
  s += note(300, 476, 'Each one makes the ground ready for the next.', 24, 'middle');
  return s;
}

/* ---------- page 10: hay into soil ---------- */
// A curved arrow along a quadratic from (x0, y0) by way of (cx, cy) to
// (x1, y1), in any colour (the book's arrow is always sepia, which is lost
// on dark soil).
function bendArrow67(x0, y0, cx, cy, x1, y1, col, sw = 2.4, dash) {
  const a = Math.atan2(y1 - cy, x1 - cx), h = sw * 4;
  return pth(`M${f(x0)} ${f(y0)} Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`, 'none', sw, col, dash ? { 'stroke-dasharray': dash } : {}) +
    pth(`M${f(x1 + Math.cos(a + Math.PI + .45) * h)} ${f(y1 + Math.sin(a + Math.PI + .45) * h)} L${f(x1)} ${f(y1)} L${f(x1 + Math.cos(a + Math.PI - .45) * h)} ${f(y1 + Math.sin(a + Math.PI - .45) * h)}`, 'none', sw, col);
}
// One worm, big, in its burrow: it pulls a hay stalk down, eats it, and
// leaves a dark cast on top, which feeds the roots of the grass that will
// be hay one day. A circle of arrows: hay, worm, cast, dark soil, roots,
// and round to the hay again.
function p6Vig7() {
  let s = vigSheet('Hay into Soil', 607, 30);
  const G = 214, bx = 250;
  // the soil: pale below, dark new soil on top, thicker where the casts are
  s += rct(40, G, 520, 214, '#dfc8a0', 2, SEPIA);
  s += pth(`M40 ${G} L560 ${G} L560 ${G + 74} Q470 ${G + 66} 380 ${G + 64} Q250 ${G + 52} 120 ${G + 46} Q80 ${G + 44} 40 ${G + 46}Z`, '#4a3424', 0, 'none');
  { const r = rng(671); for (let i = 0; i < 7; i++) s += ell(70 + r() * 460, G + 110 + r() * 90, 6 + r() * 5, 4 + r() * 2, '#a89c8c', 1.2, SEPIA); }
  // an old tunnel, with a root of the grass growing down it
  s += pth(`M486 ${G + 70} Q496 ${G + 130} 480 ${G + 200}`, 'none', 14, '#c2a47a', { 'stroke-linecap': 'round' });
  s += roots67(498, G + 2, 120, 6770, 'fibrous') + pth(`M492 ${G + 40} Q494 ${G + 120} 482 ${G + 196}`, 'none', 3.4, '#f6eedc') + pth(`M492 ${G + 40} Q494 ${G + 120} 482 ${G + 196}`, 'none', 1, '#8a6a4a', { opacity: .6 });
  // the burrow, and the worm in it, its head at the top
  s += burrow67([[bx, G], [bx - 4, G + 70], [bx + 6, G + 140], [bx - 2, G + 196]], 40);
  s += worm67([[bx + 4, G + 186], [bx - 6, G + 140], [bx + 6, G + 92], [bx - 4, G + 44], [bx, G + 8]], 26);
  s += rct(40, G, 520, 214, 'none', 2, SEPIA);
  // the hay on top, and the stalk it is pulling down
  { const r = rng(672); let d = '';
    for (let i = 0; i < 14; i++) { const x = 52 + r() * 150, y = G - 2 - r() * 12, l = 30 + r() * 40; d += `M${f(x)} ${f(y)} q${f(l * .5)} ${f(-3 - r() * 3)} ${f(l)} ${f((r() - .5) * 6)}`; }
    s += pth(d, 'none', 6, '#7a6236', { 'stroke-linecap': 'round' }) + pth(d, 'none', 3.6, '#e6c870', { 'stroke-linecap': 'round' }); }
  s += pth(`M120 ${G - 10} Q205 ${G - 24} ${bx - 2} ${G + 12}`, 'none', 7, '#7a6236', { 'stroke-linecap': 'round' }) + pth(`M120 ${G - 10} Q205 ${G - 24} ${bx - 2} ${G + 12}`, 'none', 4.4, '#f0d276', { 'stroke-linecap': 'round' });
  // the cast it leaves on top, and the grass growing in the new soil
  s += cast67(318, G, 1.8);
  s += shoot67('grass', 498, G + 1, 96, 6771);
  // the circle of arrows
  s += bendArrow67(196, 176, 232, 176, bx - 6, G - 14, SEPIA);
  s += bendArrow67(bx + 14, G - 12, 272, G - 44, 298, G - 26, SEPIA);
  s += bendArrow67(334, G + 18, 400, G + 40, 468, G + 38, '#f6eedc');
  s += bendArrow67(474, G - 96, 230, 20, 60, G - 18, SEPIA, 2.4, '7 6');
  // what the worm does
  s += note(106, 168, 'pulls the hay down', 24) + note(346, 176, 'leaves', 24) + note(346, 202, 'dark soil', 24);
  s += note(104, G + 136, 'eats it', 24) + ln(168, G + 128, bx - 18, G + 118, SEPIA, 1.4);
  s += note(300, 476, 'Worms make soil, and their tunnels let rain and roots in.', 24, 'middle');
  return s;
}
