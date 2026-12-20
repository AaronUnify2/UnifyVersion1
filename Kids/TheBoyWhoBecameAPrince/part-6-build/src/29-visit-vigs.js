/* =====================================================================
   PART SIX · THE SECOND PICTURES FOR PAGES 10 AND 11
   ===================================================================== */

/* ---------- page 10: a long way to come ---------- */
// The way the princess comes, as a road map: from the palace in the south,
// north to the bridge (where Part Four's travellers camped the night), and
// on north for a whole day to the old lord's house under the mountain. The
// scale bar is one day's drive, as long as the road from the bridge to the
// house, so a child can measure the rest of the way with it.
// (Part Five's kingdom map puts the old lord's hall just outside the town
// walls, and Part Four's road map starts at the bridge, so neither shows
// this road: it is drawn here in their parchment style.)
const ROAD610 = { palace: [404, 400], bridge: [250, 302], house: [400, 206] };
// A tree as maps draw it, its foot at (x, y).
function mapTree610(x, y, k = 1) {
  return g(`translate(${f(x)},${f(y)}) scale(${k})`, ln(0, 0, 0, -7, '#5a3d27', 2.2) + pth('M0 -26 C9 -26 12 -16 8 -9 C5 -4 -5 -4 -8 -9 C-12 -16 -9 -26 0 -26Z', '#7aa456', 1.3, '#3e5a2a'));
}
// A hill as maps draw it, its foot at (x, y), w across.
function mapHill610(x, y, w) {
  const h = w * .45;
  let s = pth(`M${f(x - w / 2)} ${f(y)} C${f(x - w * .3)} ${f(y - h * .2)} ${f(x - w * .2)} ${f(y - h)} ${f(x)} ${f(y - h)} C${f(x + w * .2)} ${f(y - h)} ${f(x + w * .3)} ${f(y - h * .2)} ${f(x + w / 2)} ${f(y)}`, '#e6d6aa', 1.6, SEPIA);
  for (let i = 1; i < 5; i++) s += ln(x + i * w * .08, y - h * (1 - i * .18) + 3, x + i * w * .08 + w * .05, y - 2, SEPIA, 1, { opacity: .5 });
  return s;
}
// The mountain on the map, in flower now: green slopes dotted with colour,
// the old firs along its shoulders and snow on top. Foot's middle at (x, y).
function mapMountain610(x, y, w) {
  const h = w * .6, r = rng(6101);
  const L = t => [x - w / 2 + t * (w * .42), y - t * h], Rt = t => [x + w / 2 - t * (w * .36), y - t * h * .98];
  let s = pth(`M${f(x - w / 2)} ${f(y)} L${f(x - w * .08)} ${f(y - h)} L${f(x + w * .04)} ${f(y - h * .9)} L${f(x + w * .14)} ${f(y - h * .98)} L${f(x + w / 2)} ${f(y)}Z`, '#9a9ab8', 2, '#5e5a7a');
  s += pth(`M${f(x - w * .08)} ${f(y - h)} L${f(x - w * .2)} ${f(y - h * .72)} L${f(x - w * .06)} ${f(y - h * .78)} L${f(x + w * .04)} ${f(y - h * .9)}Z M${f(x + w * .14)} ${f(y - h * .98)} L${f(x + w * .06)} ${f(y - h * .82)} L${f(x + w * .2)} ${f(y - h * .8)}Z`, '#f6f8fb', 1.4, '#8a8aa8');
  // the lower slopes, green and in flower, up to the old firs
  const [la, lb] = [L(.5), Rt(.5)];
  s += pth(`M${f(x - w / 2)} ${f(y)} L${f(la[0])} ${f(la[1])} Q${f(x - w * .1)} ${f(la[1] + 10)} ${f(x)} ${f(la[1] + 2)} Q${f(x + w * .1)} ${f(la[1] - 6)} ${f(lb[0])} ${f(lb[1])} L${f(x + w / 2)} ${f(y)}Z`, '#9cc46a', 1.4, '#5f8a3e');
  for (let i = 0; i < 30; i++) {
    const u = r() * .42, a = L(u)[0] + 6, b = Rt(u)[0] - 6, px = a + r() * (b - a), py = y - 4 - u * h;
    s += circ(px, py, 2.4, ['#d8402a', '#4a78c8', '#f2c23a', '#fbf6ee', '#e080a8'][i % 5], .6, SEPIA);
  }
  for (let i = 0; i < 9; i++) {
    const t = .5 + (i % 3) * .05, p = i < 5 ? L(t) : Rt(t), fx = p[0] + (i < 5 ? 1 : -1) * (6 + Math.floor(i / 3) * 12), fy = p[1] + 8;
    s += pth(`M${f(fx)} ${f(fy - 12)} L${f(fx - 5)} ${f(fy)} L${f(fx + 5)} ${f(fy)}Z`, '#2f4a3e', 1, '#1f3029');
  }
  return s;
}
// A small tent and a fire beside it: where to camp.
function mapCamp610(x, y) {
  let s = pth(`M${x - 16} ${y} L${x} ${y - 22} L${x + 16} ${y}Z`, '#efe3c6', 1.6, SEPIA) + pth(`M${x} ${y - 22} L${x - 4} ${y} L${x + 4} ${y}Z`, '#8a6a3a', 0, 'none');
  s += ln(x + 20, y, x + 30, y - 3, '#6a4a2a', 2.4) + ln(x + 20, y - 3, x + 30, y, '#6a4a2a', 2.4);
  s += pth(`M${x + 21} ${y - 3} Q${x + 25} ${y - 16} ${x + 25} ${y - 18} Q${x + 27} ${y - 12} ${x + 29} ${y - 3}Z`, '#f2a030', 1, '#b8501a');
  return s;
}
function p6Vig10() {
  let s = vigSheet('A Long Way to Come', 610, 30);
  const R = ROAD610, x0 = 36, y0 = 90, x1 = 564, y1 = 444;
  s += rct(x0, y0, x1 - x0, y1 - y0, '#f3e6c4', 2, SEPIA) + rct(x0 + 7, y0 + 7, x1 - x0 - 14, y1 - y0 - 14, 'none', 1, SEPIA);
  // the river, east to west across the middle, and the hills and woods
  const river = smooth([[44, 318], [110, 304], [180, 314], [250, 302], [330, 290], [410, 302], [480, 288], [556, 296]]);
  s += pth(river, 'none', 9, '#f3e6c4') + pth(river, 'none', 6, '#5f95c8');
  for (const [x, y, w] of [[80, 366], [500, 250, 64], [540, 318, 40], [470, 436, 44]].map(([x, y, w]) => [x, y, w || 50])) s += mapHill610(x, y, w);
  for (const [x, y] of [[60, 186], [82, 212], [58, 238], [100, 246], [456, 350], [484, 364], [326, 410], [300, 392], [448, 254], [466, 276], [430, 276]]) s += mapTree610(x, y);
  // the mountain, and the old lord's house at its foot
  s += mapMountain610(222, 232, 200);
  // the road: from the palace north to the bridge, then north again to the
  // house, drawn bold
  const way1 = [R.palace, [372, 380], [330, 358], [290, 336], [264, 318], R.bridge];
  const way2 = [R.bridge, [262, 270], [296, 250], [340, 236], R.house];
  for (const w of [way1, way2]) s += pth(smooth(w), 'none', 13, SEPIA) + pth(smooth(w), 'none', 9, '#e8cc8a') + pth(smooth(w), 'none', 1.6, '#9e2b2f', { 'stroke-dasharray': '6 5' });
  // the bridge over the river, and the camp beside it
  s += g(`translate(${R.bridge[0]},${R.bridge[1]}) rotate(-80)`, rct(-15, -9, 30, 18, '#b0844f', 1.8, SEPIA) + ln(-17, -10, 17, -10, SEPIA, 2.6) + ln(-17, 10, 17, 10, SEPIA, 2.6));
  s += mapCamp610(196, 296);
  s += g(`translate(${R.house[0] + 14},${R.house[1] + 6}) scale(.62)`, MINI.house());
  s += farPalace(R.palace[0] + 26, R.palace[1] + 16, .3);
  // the names
  s += note(R.house[0] + 40, R.house[1] - 50, 'the old lord’s house', 24, 'middle');
  s += note(R.bridge[0] - 12, R.bridge[1] + 38, 'the bridge', 24, 'end');
  s += note(176, 262, 'a night’s camp', 24, 'middle');
  s += note(R.palace[0] - 4, R.palace[1] + 30, 'the palace', 24, 'end');
  // the compass rose
  s += g('translate(524,398)', compassRose(20, true)) + note(524, 369, 'N', 24, 'middle');
  // the scale bar: one day's drive, as long as the road from the bridge to
  // the house
  const day = Math.round(alongLength610(way2)), bx = 60, by = 428;
  s += rct(bx, by - 5, day, 10, '#fbf6ea', 1.6, SEPIA) + rct(bx, by - 5, day / 2, 10, SEPIA, 0, 'none');
  s += note(bx + day / 2, by - 12, 'one day’s drive', 24, 'middle');
  s += note(300, 476, 'By the scale: two days each way, just to see a mountain.', 24, 'middle');
  return s;
}
// How long a road is, through its points (the smooth curve runs close to
// the straight lines between them).
function alongLength610(pts) {
  let d = 0;
  for (let i = 1; i < pts.length; i++) d += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return d;
}

/* ---------- page 11: how to plant a sapling ---------- */
// Four steps in a row, each with the soil cut away in front so that the
// roots show: dig a hole wider than the roots (the root ball, dotted,
// fits with room all round) and as deep as the root ball; set it in as
// deep as it grew (the dark mark on its stem, where the old soil came to,
// level with the ground); fill it and firm it with your heel; and a long
// drink, soaking down to the roots. Autumn leaves lie on the grass:
// planting time.
const STEPS611 = { x0: 34, w: 128, gap: 6, G: 246, D: 92, h: 112 };
// The soil cut away in front, one panel wide: dark topsoil over paler
// subsoil, with a few stones, and short grass on top.
function soilCut611(x0, w, G, D, seed) {
  const r = rng(seed);
  let s = rct(x0, G, w, D, '#d2b486', 0, 'none') + pth(`M${x0} ${G} L${x0 + w} ${G} L${x0 + w} ${G + 30} Q${x0 + w * .5} ${G + 36} ${x0} ${G + 29}Z`, '#6a4a2e', 0, 'none');
  for (let i = 0; i < 5; i++) s += ell(x0 + 10 + r() * (w - 20), G + 50 + r() * (D - 58), 3 + r() * 3, 2 + r() * 1.5, '#b49668', 1, SEPIA);
  return s;
}
// The grass along the top of a panel, and a fallen autumn leaf.
function grassTop611(x0, w, G, seed, leafAt) {
  const r = rng(seed);
  let d = '';
  for (let x = x0 + 4; x < x0 + w - 2; x += 5 + r() * 4) d += `M${f(x)} ${G} l${f((r() - .5) * 4)} ${f(-5 - r() * 6)}`;
  let s = pth(d, 'none', 1.6, '#6e8a3a') + ln(x0, G, x0 + w, G, SEPIA, 2);
  if (leafAt !== undefined) {
    const x = x0 + leafAt;
    s += pth(`M${x - 9} ${G - 2} Q${x} ${G - 9} ${x + 9} ${G - 2} Q${x} ${G + 2} ${x - 9} ${G - 2}Z`, '#d0702a', 1.2, SEPIA) + pth(`M${x - 9} ${G - 2} L${x + 7} ${G - 3}`, 'none', 1, '#8a4418');
  }
  return s;
}
// The shape of a hole in the cut-away soil: cx its middle, hw half its
// width, dp its depth.
function holePath611(cx, G, hw, dp) {
  return `M${cx - hw} ${G} L${cx - hw + 3} ${G + dp - 8} Q${cx - hw + 5} ${G + dp} ${cx - hw + 14} ${G + dp} L${cx + hw - 14} ${G + dp} Q${cx + hw - 5} ${G + dp} ${cx + hw - 3} ${G + dp - 8} L${cx + hw} ${G}Z`;
}
// The hole, empty, so the paper shows through, its side shaded.
function hole611(cx, G, hw, dp) {
  return pth(holePath611(cx, G, hw, dp), '#ecdcb4', 2, SEPIA) + pth(`M${cx - hw + 4} ${G + 4} L${cx - hw + 6} ${G + dp - 6}`, 'none', 5, 'rgba(90,60,30,.22)');
}
// Loose soil filling the hole again, crumbly.
function filled611(cx, G, hw, dp, col) {
  let s = pth(holePath611(cx, G, hw, dp), col, 1.6, SEPIA, { 'stroke-dasharray': '4 3' });
  const r = rng(Math.round(cx));
  for (let i = 0; i < 12; i++) s += circ(cx - hw * .8 + r() * hw * 1.6, G + 4 + r() * (dp - 8), 1.6, '#3a2818', 0, 'none');
  return s;
}
// The little fir with its root ball, stood so that the top of its root
// ball (where the old soil came to) is at y = top, with the dark soil
// mark on its stem there.
function firSet611(cx, top, h) {
  const b = h * .2, gy = top + b * 1.5;
  return firRootball6(cx, gy, h) + rct(cx - h * .035 - 1, top - 4, h * .07 + 2, 5, '#3e2a1c', 0, 'none');
}
// A boot on a leg, from the knee down, its heel at (x, y), pressing down.
function heelBoot611(x, y) {
  let s = limb(`M${x + 14} ${y - 76} L${x + 9} ${y - 26}`, 16, '#8a6a44');
  s += pth(`M${x - 1} ${y - 29} L${x + 19} ${y - 29} L${x + 21} ${y - 8} Q${x + 38} ${y - 6} ${x + 40} ${y} L${x - 2} ${y}Z`, '#4a3524', 2, INK);
  s += rct(x - 2, y - 4, 12, 5, '#2e2016', 1.2, INK) + pth(`M${x + 1} ${y - 24} L${x + 18} ${y - 24}`, 'none', 1.4, '#7a5e44');
  return s;
}
function p6Vig11() {
  const { x0, w, gap, G, D, h } = STEPS611, b = h * .2, hw = b * 2.1, dp = b * 1.5;
  let s = vigSheet('How to Plant a Sapling', 611, 30);
  const labels = [['dig a hole', 'wider than', 'the roots'], ['set it in as', 'deep as', 'it grew'], ['fill it and', 'firm it with', 'your heel'], ['a long drink']];
  for (let i = 0; i < 4; i++) {
    const a = x0 + i * (w + gap), cx = a + w / 2;
    s += soilCut611(a, w, G, D, 6110 + i);
    if (i === 0) {
      // the hole, the dug soil in a heap with the spade in it, and the
      // root ball's size in dots inside the hole: room all round
      const hx = cx - 12;
      s += hole611(hx, G, hw, dp);
      s += pth(`M${hx - b} ${G} C${hx - b * 1.3} ${G + b * .9} ${hx - b * .6} ${G + dp - 1} ${hx} ${G + dp - 1} C${hx + b * .6} ${G + dp - 1} ${hx + b * 1.3} ${G + b * .9} ${hx + b} ${G}`, 'none', 2, SEPIA, { 'stroke-dasharray': '1 5', 'stroke-linecap': 'round' });
      s += grassTop611(a, w, G, 6120, 14);
      s += pth(`M${a + w - 44} ${G} Q${a + w - 24} ${G - 26} ${a + w - 4} ${G}Z`, '#6a4a2e', 1.6, SEPIA);
      s += g(`translate(${a + w - 22},${G - 40}) rotate(12)`, spade(80));
      s += arrowLine611(hx - hw, G - 16, hx + hw, G - 16);
    } else if (i === 1) {
      s += hole611(cx, G, hw, dp) + grassTop611(a, w, G, 6121, 112);
      s += firSet611(cx, G, h);
      // the level of the ground, dashed across, meets the soil mark
      s += pth(`M${a + 4} ${G} L${a + w - 4} ${G}`, 'none', 2.2, '#b0302a', { 'stroke-dasharray': '6 4' });
    } else if (i === 2) {
      s += filled611(cx - 14, G, hw, dp, '#7a5838') + grassTop611(a, w, G, 6122, 114);
      s += firSet611(cx - 14, G, h);
      s += heelBoot611(cx + 14, G - 1);
      s += arrow(cx + 52, G - 66, cx + 52, G - 40, 2);
    } else {
      // the water soaks down round the roots: the wet soil darker
      const tx = cx - 12;
      s += pth(`M${tx - hw - 4} ${G} Q${tx - hw - 2} ${G + dp + 22} ${tx} ${G + dp + 24} Q${tx + hw + 2} ${G + dp + 22} ${tx + hw + 4} ${G}Z`, '#4a3220', 0, 'none');
      s += filled611(tx, G, hw, dp, '#3a2818') + grassTop611(a, w, G, 6123, 110);
      s += firSet611(tx, G, h);
      for (const [x, y] of [[tx - 34, G + 22], [tx + 2, G + 44], [tx + 30, G + 18], [tx - 12, G + 60], [tx + 40, G + 50]]) s += pth(`M${x} ${y} l0 10`, 'none', 2.6, '#8ec4e8', { 'stroke-linecap': 'round' });
      // the can, tipped: its rose at (tx + 22, G - 96)
      const k = .6, ang = -40 * Math.PI / 180, rx = -74 * k, ry = -62 * k;
      const ox = rx * Math.cos(ang) - ry * Math.sin(ang), oy = rx * Math.sin(ang) + ry * Math.cos(ang);
      const rose = [tx + 18, G - 96];
      s += g(`translate(${f(rose[0] - ox)},${f(rose[1] - oy)}) rotate(-40) scale(${-k},${k})`, wateringCan611());
      let dr = '';
      for (const dx of [-8, -2, 4, 10]) dr += `M${rose[0] + dx * .4 - 4} ${rose[1] + 4} q${f(dx * .5)} 40 ${f(dx * 1.3 + 2)} 90`;
      s += pth(dr, 'none', 2.2, '#7ab8e0', { 'stroke-dasharray': '7 5', 'stroke-linecap': 'round' });
    }
    s += rct(a, G, w, D, 'none', 2, SEPIA);
    // the step's number, and what to do
    s += circ(a + 16, 104, 14, '#f7edd3', 1.8, SEPIA) + note(a + 16, 112, String(i + 1), 22, 'middle');
    labels[i].forEach((t, j) => { s += note(cx, 374 + j * 27, t, 24, 'middle'); });
  }
  s += note(300, 476, 'Plant in autumn, while the tree is sleeping.', 24, 'middle');
  return s;
}
// A straight line with an arrowhead at each end.
function arrowLine611(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return ln(x1, y1, x2, y2, SEPIA, 2) + arrowHead(x2, y2, a, 8, 2) + arrowHead(x1, y1, a + Math.PI, 8, 2);
}
