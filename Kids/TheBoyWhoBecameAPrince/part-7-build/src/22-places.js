/* =====================================================================
   PART SEVEN · THE MANOR, LIVED IN
   Part Four's manorHouse (borrowed/part-4.js), now the prince's: the new
   lord's flag on the pole (the old lord's green, with a gold young tree
   in place of his owl), lamps in the windows, smoke from the chimney, and
   snow on it in winter. All in the house's own units: the foot of the
   front steps at (0, 0), about 800 wide.
   ===================================================================== */

// The windows of manorHouse, as it draws them: [x, y, w, h, lights across,
// lights down]. Named for where they are.
const MANOR_WIN7 = {
  leftTop: [-311, -318, 40, 44, 2, 1], leftUp: [-339, -212, 96, 68, 3, 2], leftDown: [-343, -102, 104, 74, 3, 2],
  mainUpL: [-172, -212, 50, 66, 2, 2], mainDownL: [-172, -100, 50, 70, 2, 2],
  midTop: [-16, -334, 32, 36, 2, 1], midUp: [-42, -236, 84, 66, 3, 2],
  mainUpR: [122, -212, 50, 66, 2, 2], mainDownR: [122, -100, 50, 70, 2, 2],
  rightTop: [271, -318, 40, 44, 2, 1], rightUp: [243, -212, 96, 68, 3, 2], rightDown: [239, -102, 104, 74, 3, 2]
};
// The tops of the three chimney stacks (the middle of each pot), in the
// house's units: the long room's fire draws up the right-hand stack.
const MANOR_POTS7 = { left: [-262, -472], mid: [-96, -468], right: [250, -478] };

// The new lord's badge: a young tree in gold, a slim trunk and a round
// crown, on a little mound. (0, 0) its middle, k its size (1: about 30 tall).
function goldTree7(k = 1) {
  return g(`scale(${f(k)})`,
    pth('M-11 14 Q0 8 11 14Z', GOLD, 1.4) + rct(-1.6, -2, 3.2, 14, GOLD, 1.2) +
    pth('M0 -16 C9 -16 12 -9 10 -4 C13 0 8 6 0 4 C-8 6 -13 0 -10 -4 C-12 -9 -9 -16 0 -16Z', GOLD, 1.4) +
    pth('M-4 -9 Q-1 -12 3 -11', 'none', 1.2, '#fff3c0'));
}
// The flag on the manor's pole, in the house's units (the pole's top is at
// (0, -544)): the old lord's green, with the gold young tree.
function lordFlag7() {
  return `<g class="flag7">${pth('M3 -536 C34 -542 60 -526 92 -522 C76 -506 60 -486 3 -484Z', LORD_GREEN, 2.6) + g('translate(36,-510)', goldTree7(.8))}</g>`;
}

// Snow on the long roof: a deep blanket with a soft, drooping edge and
// icicles. It goes under the gables (see manorNight7).
function manorRoofSnow7() {
  const S = '#f4f7fc', E = '#9fb0cc';
  let d = 'M-396 -236 L-336 -362 L336 -362 L396 -236';
  for (let x = 396; x > -396; x -= 22) d += ` Q${x - 11} ${-224 + (x % 44 ? 3 : -2)} ${x - 22} -236`;
  let s = pth(d + 'Z', S, 2, E);
  let ice = '';
  for (let x = -380; x < 380; x += 26) ice += `M${x} -228 l3 ${8 + (Math.abs(x * 7) % 9)} l3 ${-8 - (Math.abs(x * 7) % 9)}`;
  return s + pth(ice, '#e8f0fb', 1, E);
}
// Snow on the rest of the house: caps on the gables' copings and balls, on
// the chimney pots, the porch and every sill, and over the steps, the
// bushes and the beds.
function manorSnow7() {
  const S = '#f4f7fc', E = '#9fb0cc';
  let s = '';
  // the three gables: snow along both slopes of the coping, and a cap on the ball
  for (const [x0, x1, y1, y2] of [[-376, -206, -244, -374], [206, 376, -244, -374], [-84, 84, -262, -388]]) {
    const m = (x0 + x1) / 2;
    s += pth(`M${x0 - 14} ${y1 - 2} L${m} ${y2 - 16} L${x1 + 14} ${y1 - 2} L${x1 + 8} ${y1 - 10} L${m} ${y2 - 24} L${x0 - 8} ${y1 - 10}Z`, S, 1.6, E);
    s += pth(`M${m - 9} ${y2 - 37} Q${m} ${y2 - 48} ${m + 9} ${y2 - 37}Z`, S, 1.4, E);
  }
  // chimney pots, the porch's pediment and the sills
  for (const [x, n, top] of [[-262, 2, -472], [-96, 2, -468], [250, 3, -478]]) {
    for (let i = 0; i < n; i++) { const cx = x + (i - (n - 1) / 2) * 27; s += pth(`M${cx - 17} ${top + 13} Q${cx} ${top + 1} ${cx + 17} ${top + 13}Z`, S, 1.4, E); }
  }
  s += pth('M-82 -132 L0 -178 L82 -132 L76 -128 L0 -168 L-76 -128Z', S, 1.4, E);
  for (const w of Object.values(MANOR_WIN7)) s += rct(w[0] - 14, w[1] + w[3] + 3, w[2] + 28, 6, S, 1.2, E, { rx: 3 });
  // the steps, and the bushes either side of them, under snow
  s += pth('M-94 -2 Q0 -14 94 -2 L94 4 L-94 4Z', S, 1.4, E);
  for (const [a, b] of [[-366, -134], [134, 366]]) s += pth(`M${a} 6 C${a + 20} -30 ${b - 20} -36 ${b} 6Z`, S, 1.6, E);
  for (const k of [-1, 1]) s += pth(`M${k * 82} -40 C${k * 86} -84 ${k * 98} -100 ${k * 104} -100 C${k * 112} -100 ${k * 126} -84 ${k * 130} -40 Q${k * 106} -58 ${k * 82} -40Z`, S, 1.6, E);
  return s;
}

// The house at night with some lamps lit, in the house's units. lit: the
// names of the windows with a lamp in them (from MANOR_WIN7). Everything
// else is darkened for the night (night7); the lit panes are drawn over it,
// warm, each with its glow. o.snow: under snow (in snow, the beds and
// bushes are covered).
function manorNight7(lit, o = {}) {
  let house = manorHouse({}) + lordFlag7();
  if (o.snow) {
    // the roof's blanket goes in just after the roof's tiles, under the
    // walls and the gables
    const at = house.indexOf('</g>', house.indexOf('clip-path="url(#manorRoof')) + 4;
    house = house.slice(0, at) + manorRoofSnow7() + house.slice(at) + manorSnow7();
  }
  let s = nightSnow7(house);
  for (const name of lit) s += litWindow7(MANOR_WIN7[name]);
  return s;
}

// One lit window at night: the stone frame and the leading dark, the panes
// warm with the lamp behind them. w: an entry of MANOR_WIN7.
function litWindow7(w) {
  const [x, y, ww, h, n, m] = w, bar = nightSnow7(MANOR.trim);
  let s = rct(x, y, ww, h, '#ffd98a', 2.2, INK) + rct(x, y, ww, h, 'url(#leaded)', 0, 'none', { opacity: .3 });
  s += ell(x + ww / 2, y + h * .6, ww * .4, h * .36, '#fff2c4', 0, 'none', { opacity: .7 });
  for (let i = 1; i < n; i++) s += rct(x + ww * i / n - 3, y, 6, h, bar, 1.6);
  for (let i = 1; i < m; i++) s += rct(x, y + h * i / m - 2.5, ww, 5, bar, 1.6);
  return s;
}
