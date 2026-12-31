/* =====================================================================
   PART FIVE: THE SECOND KING, ENDING (pages 24 and 25)
   The raiders settle outside the walls and the first lords and ladies are
   given their lands; then the quarry, emptied at last, fills with rain
   and springs until it becomes the Great Lake.
   ===================================================================== */

// The first lady: a raider from the hills, still in her furs, in a long
// gown now, with her own flag.
const TP_LADY1 = { H: 184, skin: TP_SKIN[2], hair: 'walnut', hairStyle: 'shaggy', tunic: 'woad1', k: 'b', hose: 'walnut', fur: 'walnut1', gown: true, trim: 'weld' };

/* ---------- things ---------- */

// A little flag on a staff, the kind the king gives with a piece of land.
// The hand holds the staff at (0,0); the swallow-tailed flag flies at the
// top, out to the left (dir -1) or the right (dir 1), with a mark on it:
// 'sheaf' (corn), 'fish' or 'star'.
function tpFlag(dye, mark, dir = -1) {
  const top = -96, d = dir;
  let pen = tpShape(`M0 ${top} L${d * 70} ${top + 4} L${d * 54} ${top + 19} L${d * 70} ${top + 34} L0 ${top + 34}Z`, dye, 'b', 2.8);
  const mx = d * 26, my = top + 17;
  if (mark === 'sheaf') pen += g(`translate(${mx},${my}) scale(.42)`, tpMotif('sheaf', 0));
  else if (mark === 'fish') pen += tpShape(`M${mx - 13} ${my} C${mx - 6} ${my - 9} ${mx + 6} ${my - 9} ${mx + 11} ${my} C${mx + 6} ${my + 9} ${mx - 6} ${my + 9} ${mx - 13} ${my}Z M${mx + 11} ${my} L${mx + 18} ${my - 6} L${mx + 18} ${my + 6}Z`, 'snow', 'c', 1.6);
  else pen += tpSpark(mx, my, 11, 'weld');
  return `<g class="${d < 0 ? 'penL' : 'penR'}">${pen}</g>` + tpLimb(`M0 38 L0 ${top - 6}`, 4.4, 'walnut1') + circ(0, top - 9, 5, TP.weld[0], 2.2, TP.ink);
}
// A field on a hillside, in furrows. pts: its four corners, in order
// round the edge; the furrows run from the first side to the third.
function tpField(pts, dye, k = 'a', rows = 4) {
  const [a, b, c, d] = pts, L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  let s = tpShape(`M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}Z`, dye, k, 2.4);
  for (let i = 1; i < rows; i++) {
    const p = L(a, d, i / rows), q = L(b, c, i / rows);
    s += pth(`M${f(p[0])} ${f(p[1])} L${f(q[0])} ${f(q[1])}`, 'none', 1.6, TP.inkLight);
  }
  return s;
}
// The walled town far off, the way page 15 drew it close up: two stretches
// of wall, the gatehouse between them with its gate open, and roofs
// peeping over. Foot of the gate at (x, gy); k: its size.
function tpTownFar(x, gy, k) {
  let s = '';
  for (const [cx, flip] of [[-420, false], [-250, true], [260, false], [430, true]]) s += tpCottage(cx, -170, { flip, smoke: cx === -250 || cx === 430 });
  s += tpShape('M-110 -170 L-110 -300 L-30 -360 L50 -300 L50 -170Z', 'walnut', 'a', 3.4);
  s += tpWall(-560, -160, -200, 0) + tpWall(160, 560, -200, 0) + tpTower(-160, 160, -290, 0, [-110, 110]);
  s += tpShape('M-56 0 L-56 -104 A56 56 0 0 1 56 -104 L56 0Z', 'sage', 'b', 3.8);
  s += tpLimb('M0 -290 L0 -380', 6, 'walnut') + tpShape('M0 -380 L-90 -370 L-70 -352 L-90 -334 L0 -340Z', 'madder', 'b', 3);
  return g(`translate(${f(x)},${f(gy)}) scale(${f(k)})`, s);
}

/* ---------- page 24 ---------- */

// The first lords and ladies. In front of the town, the king hands a
// little flag to a raider kneeling in his furs (the flag is for his new
// lands); a lady who was a raider too already holds hers up, and the
// youngest looks on. Beyond them the farms spread out round the walls,
// and on the hill to the left the lady's new house flies her flag.
function p5Page12() {
  let s = tpGround();
  s += tpCloud(190, 116, 150, 'snow') + tpCloud(560, 98, 120, 'snow') + tpCloud(1000, 112, 140, 'snow');
  s += tpHills([[-20, 292], [240, 256], [500, 284], [760, 250], [1020, 280], [1220, 262]], 'sage1', 'a', 10, 121);
  const mid = [[-20, 440], [240, 410], [520, 430], [800, 396], [1060, 424], [1220, 410]];
  s += tpAt(830, 216, tpLion({ pose: 'head' }), 1, .8);
  s += tpHills(mid, 'sage', 'b', 0, 122);
  // farms all round the walls: fields of corn, grass and ploughed earth,
  // in two rows down the hill
  const dyes = [['weld1', 'a'], ['walnut1', 'c'], ['sage1', 'b'], ['weld', 'b'], ['oat1', 'c'], ['sage1', 'a']];
  const cuts = [[0, 150, 290, 430, 580], [1070, 1210]];
  let n = 0;
  for (const xs of cuts) for (let i = 0; i + 1 < xs.length; i++) {
    const x0 = xs[i] + 6, x1 = xs[i + 1] - 6, t0 = yOn(mid, x0) + 16, t1 = yOn(mid, x1) + 16;
    s += tpField([[x0, t0], [x1, t1], [x1 + 4, t1 + 40], [x0 - 4, t0 + 40]], ...dyes[n++ % 6], 4);
    s += tpField([[x0 - 6, t0 + 48], [x1 + 6, t1 + 48], [x1 + 10, t1 + 92], [x0 - 10, t0 + 92]], ...dyes[(n + 2) % 6], 5);
  }
  for (const [x, y] of [[300, 478], [340, 474], [380, 474]]) s += tpStook(x, y, .5);
  // the lady's new house on the hill, flying her flag
  s += tpCottage(170, yOn(mid, 170) + 20, { k: .5, smoke: true }) + tpLimb(`M226 ${f(yOn(mid, 226) + 20)} L226 ${f(yOn(mid, 226) - 70)}`, 3.4, 'walnut');
  s += tpShape(`M226 ${f(yOn(mid, 226) - 70)} L268 ${f(yOn(mid, 226) - 66)} L258 ${f(yOn(mid, 226) - 57)} L268 ${f(yOn(mid, 226) - 48)} L226 ${f(yOn(mid, 226) - 50)}Z`, 'woad1', 'b', 2.4);
  // the walled town, far off
  s += tpTownFar(830, 478, .4);
  // the road out of the gate, down to where the king stands
  s += tpLimb('M830 478 C820 520 760 540 700 560 C640 580 620 600 610 640', 26, 'walnut1');
  // the near ground
  const near = [[-20, 566], [400, 552], [800, 572], [1220, 556]];
  s += tpHills(near, 'sage1', 'a', 14, 123);
  // a new farm on the right: a cottage, its field just ploughed, and the
  // farmer sowing seed
  s += tpCottage(1086, 664, { k: .78, smoke: true });
  s += tpField([[760, 600], [990, 594], [1000, 660], [754, 668]], 'walnut1', 'c', 6);
  const sower = TP_FOLK[4], so = { arms: 'give', stride: .6, mouth: 'smile' }, sh = tpHandAt(880, 704, .74, sower, so);
  s += tpAt(880, 704, tpPerson(sower, Object.assign({ load: tpSack(40, 50, 'oat', false) }, so)), 1, .74);
  for (const [dx, dy] of [[16, 10], [26, 22], [12, 30], [34, 36], [22, 46]]) s += circ(sh[0] + dx, sh[1] + dy, 2.6, TP.weld[1], 1.2, TP.ink);

  // the giving: the king (facing left) holds out the flag; the raider,
  // down on one knee, reaches up to take it
  const K = TP_KING2, ko = { arms: 'give', bend: 8, mouth: 'smile' }, kk = .82;
  const kh0 = tpHandAt(0, 704, kk, K, ko, -1), kx = 560 - kh0[0], kh = [560, kh0[1]];
  const R = TP_DIGGERS[0], rk = .82, ro = { arms: 'give', kneel: true, lean: 4 };
  const rh0 = tpHandAt(0, 704, rk, R, ro), rx = kh[0] - 4 - rh0[0];
  // the flag, held between their two hands
  const flag = `<g data-tap="flag12" data-px="${f(kh[0] - 30)}" data-py="${f(kh[1] - 120)}">${rct(kh[0] - 90, kh[1] - 116, 100, 170, 'transparent', 0, 'none')}${g(`translate(${f(kh[0])},${f(kh[1])})`, tpFlag('madder', 'fish', -1))}</g>`;
  s += flag;
  s += tpAt(kx, 704, tpPerson(K, ko), -1, kk);
  // the raider: "me?" (tapped, he looks up, astonished)
  const me = (o) => tpAt(rx, 704, tpPerson(R, Object.assign({}, ro, o)), 1, rk);
  s += `<g data-tap="me12" data-px="${f(rx)}" data-py="${f(704 - R.H * rk)}">${rct(rx - 50, 704 - R.H * rk + 10, 110, R.H * rk - 10, 'transparent', 0, 'none')}<g class="me12a">${me({ mouth: 'line' })}</g><g class="me12b">${me({ eyes: 'big', mouth: 'o' })}</g></g>`;
  // the lady with her flag held high, and the youngest, looking on
  s += `<g data-tap="flag12" data-px="250" data-py="420">${tpAt(240, 704, tpPerson(TP_LADY1, { arms: 'show', stride: .3, mouth: 'smile', hold: g('translate(0,10)', tpFlag('woad', 'sheaf', -1)) }), 1, .8)}</g>`;
  s += tpAt(96, 704, tpPerson(TP_DIGGERS[3], { arms: 'down', eyes: 'big', mouth: 'smile' }), 1, .76);
  // a basket of flags still to give, and the robin on its rim
  let basket = tpBasket(76);
  for (const [x, dye, mark] of [[-20, 'weld', 'star'], [0, 'sage', 'sheaf'], [20, 'woad', 'fish']]) basket = g(`translate(${x},${-20}) rotate(${x * .6}) scale(.62)`, tpFlag(dye, mark, x < 0 ? -1 : 1)) + basket;
  s += g('translate(700,706)', basket);
  s += tpRobin(720, 666, .7, true);
  return s + tpBorder('coins', tpSunAt(12));
}
function tapFlag12(c) {
  c.once(c.el, 'waving12', 1800);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'flutter!', 28);
}
function tapMe12(c) {
  c.once(c.el, 'asking12', 2000);
  c.pop(+c.el.dataset.px - 60, +c.el.dataset.py + 10, 'me?', 32);
  c.pop(+c.el.dataset.px + 150, +c.el.dataset.py - 50, 'yes, you!', 28, 800);
}

/* ---------- page 25 ---------- */

// The empty quarry, cut through so you can see down it: a huge hole with
// stepped stone sides. The last workers climb out with their picks and the
// last stones, and grey clouds gather. Tap the clouds: rain pours, and the
// water creeps up the steps (then it's dry again). Tap the spring at the
// bottom: it bubbles.
const P5_PIT = [[120, 470], [120, 524], [184, 524], [184, 578], [248, 578], [248, 632], [312, 632], [312, 686], [888, 686], [888, 632], [952, 632], [952, 578], [1016, 578], [1016, 524], [1080, 524], [1080, 470]];
function p5Page13() {
  let s = tpGround();
  // grey clouds gathering, one over another
  let clouds = tpCloud(420, 150, 220, 'slate1') + tpCloud(640, 120, 260, 'slate') + tpCloud(860, 156, 230, 'slate1') + tpCloud(560, 176, 200, 'slate1') + tpCloud(760, 184, 180, 'slate');
  s += tpCloud(150, 110, 130, 'snow') + tpCloud(1060, 96, 120, 'snow1');
  s += tpHills([[-20, 330], [260, 300], [520, 326], [780, 296], [1040, 322], [1220, 304]], 'sage1', 'a', 10, 131);
  // the town walls, far off on the left
  s += tpTownFar(150, 420, .24);
  // the land round the quarry, cut through: grass on top, then earth, then
  // rock in layers
  s += pth('M0 470 L1200 470 L1200 742 L0 742Z', tpFill('walnut1', 'c'), 0, 'none');
  for (const [y0, y1, dye, k] of [[540, 620, 'oat1', 'a'], [620, 742, 'walnut1', 'b']]) s += pth(`M0 ${y0} C300 ${y0 - 8} 900 ${y0 + 8} 1200 ${y0} L1200 ${y1} L0 ${y1}Z`, tpFill(dye, k), 0, 'none') + tpLine(`M0 ${y0} C300 ${y0 - 8} 900 ${y0 + 8} 1200 ${y0}`, 2);
  const rs = rng(1301);
  for (let i = 0; i < 26; i++) {
    const x = rs() * 1200, y = 500 + rs() * 230;
    if (x > 100 && x < 1100 && y < 700) continue;
    s += ell(x, y, 9 + rs() * 8, 5 + rs() * 4, TP.oat[0], 2, TP.ink);
  }
  s += pth('M0 470 L1200 470 L1200 486 L0 486Z', tpFill('sage', 'a'), 0, 'none') + tpLine('M0 486 L1200 486', 2);
  // the hole, seen down into: its far side goes down in steps too, grey
  // stone faces with a ledge along the foot of each, level with the steps
  // cut through at each side
  const hole = 'M' + P5_PIT.map(p => p.join(' ')).join(' L') + 'Z';
  let back = '';
  for (let i = 0; i < 4; i++) {
    const y0 = 470 + i * 54;
    back += pth(`M100 ${y0} L1100 ${y0} L1100 ${y0 + 54} L100 ${y0 + 54}Z`, tpFill('snow1', ['a', 'b', 'a', 'b'][i]), 0, 'none');
    for (let x = 130 + (i % 2) * 44; x < 1100; x += 88) back += pth(`M${x} ${y0 + 4} L${x} ${y0 + 44}`, 'none', 1.8, TP.inkLight);
    back += pth(`M100 ${y0 + 24} L1100 ${y0 + 24}`, 'none', 1.4, TP.inkLight, { opacity: .6 });
    back += pth(`M100 ${y0 + 44} L1100 ${y0 + 44} L1100 ${y0 + 54} L100 ${y0 + 54}Z`, tpFill('oat', 'a'), 0, 'none') + tpLine(`M100 ${y0 + 44} L1100 ${y0 + 44}`, 2.2);
  }
  s += `<clipPath id="p5c13pit"><path d="${hole}"/></clipPath>` + g('', back, { 'clip-path': 'url(#p5c13pit)' });
  // the spring at the bottom: a little pool, bubbling
  let spring = ell(600, 688, 46, 8, TP.woad[1], 2.6, TP.ink);
  spring += `<g class="bub13">${circ(588, 676, 4, TP.snow[0], 1.6, TP.ink)}${circ(606, 668, 3, TP.snow[0], 1.4, TP.ink)}${circ(616, 678, 3.5, TP.snow[0], 1.4, TP.ink)}</g>`;
  s += `<g data-tap="spring13" data-px="600" data-py="640">${rct(540, 640, 120, 60, 'transparent', 0, 'none')}${spring}</g>`;
  // the water that rises when it rains (hidden until the clouds are
  // tapped), held inside the hole
  s += g('', `<g class="water13">${pth('M100 686 L1100 686 L1100 800 L100 800Z', tpFill('woad1', 'b'), 0, 'none')}${tpLine('M100 686 C200 680 300 692 400 686 C500 680 600 692 700 686 C800 680 900 692 1100 686', 2.6)}</g>`, { 'clip-path': 'url(#p5c13pit)' });
  s += tpLine(hole.replace(/Z$/, ''), 3.8);
  // a ladder up the last step on the right, and a worker on it, his pick
  // over his shoulder; another on the steps on the left with the last
  // stones in a basket; one more at the top, going home
  s += tpLadder(1052, 576, 1056, 466);
  const W1 = TP_DIGGERS[2], w1o = { arms: 'haul', lean: -4, stride: .3, hold: g('rotate(-30)', tpPickaxe(56)) };
  s += tpAt(1054, 552, tpPerson(W1, w1o), -1, .5);
  const W2 = TP_DIGGERS[1], w2o = { arms: 'carry', stride: .9, lean: 8, load: g('translate(0,-6)', tpBasket(54) + tpRock(-8, -30, 22) + tpRock(10, -32, 20)) };
  s += tpAt(212, 578, tpPerson(W2, w2o), -1, .5);
  s += tpAt(1150, 470, tpPerson(TP_DIGGERS[4], { arms: 'carry', stride: .7, hold: g('rotate(-40)', tpPickaxe(60)) }), 1, .5);
  // the last barrow of stone, going off to the town
  s += g('translate(60,470) scale(.5)', tpBarrow(80));
  // the clouds, and the rain under them (shown when they're tapped)
  let rain = '';
  const r = rng(1313);
  for (let i = 0; i < 46; i++) {
    const x = 330 + r() * 640, y = 200 + r() * 250;
    rain += pth(`M${f(x)} ${f(y)} l-6 22`, 'none', 2.6, TP.woad[0], { 'stroke-linecap': 'round' });
  }
  s += `<g data-tap="rain13" data-px="640" data-py="110">${rct(300, 60, 700, 170, 'transparent', 0, 'none')}<g class="rain13">${rain}</g>${clouds}</g>`;
  // the robin, on the rim, on a block left behind
  s += tpBlock(1092, 452, 36, 18, 'oat') + tpRobin(1110, 452, .7, true);
  return s + tpBorder('coins', tpSunAt(13));
}
function tapRain13(c) {
  c.once(c.el.closest('svg'), 'raining13', 4200);
  c.pop(640, 250, 'pitter patter!', 30, 200);
  c.pop(600, 560, 'drip... drip...', 26, 1800);
}
function tapSpring13(c) {
  c.once(c.el, 'bubbling13', 1600);
  c.pop(640, 630, 'blub blub!', 26);
}

// Beside page 25: how the hole became a lake, year after year, in three
// pictures, one under another: the empty quarry; half full, with rain
// falling into it and a spring bubbling up from the bottom; and full to
// the brim, the Great Lake, with ducks and reeds, and the river running
// out of it.
function p5Vig13() {
  let s = vigSheet('A Hole Becomes a Lake', 513, 30);
  // the quarry, cut through: three steps down each side to the floor; its
  // rim at y 0, W wide
  const rim = 36, sw = 26, sh = 18, fl = 80, W = rim * 2 + sw * 6 + fl;
  const left = [[rim, 0]];
  for (let i = 1; i <= 4; i++) {
    const x = rim + (i - 1) * sw;
    left.push([x, i * sh]);
    if (i < 4) left.push([x + sw, i * sh]);
  }
  const inside = left.concat(left.slice().reverse().map(([x, y]) => [W - x, y]));
  const P = pts => pts.map(([x, y]) => `${x} ${y}`).join(' L');
  const hole = `M${P(inside)}Z`, edge = `M0 0 L${P(inside)} L${W} 0`, ground = `${edge} L${W} 80 L0 80Z`;
  const rows = [[92, ['empty']], [218, ['rain and', 'springs']], [344, ['the Great Lake']]];
  rows.forEach(([y, text], i) => {
    let p = pth(ground, '#d9c49a', 1.8, SEPIA) + hatchFill(ground, 'hatch', .4);
    const level = [72, 36, 0][i];
    if (level < 72) p += `<clipPath id="p5c13v${i}"><path d="${hole}"/></clipPath>` + g('', rct(0, level, W, 80, '#8fb8dc', 0, 'none') + ln(0, level, W, level, '#3f6e9a', 1.6), { 'clip-path': `url(#p5c13v${i})` });
    p += pth(edge, 'none', 2, SEPIA) + pth(`M0 0 L${rim} 0 M${W - rim} 0 L${W} 0`, 'none', 3, '#6f9a4a');
    if (i === 1) {
      // a rain cloud over it, and the spring bubbling up from the bottom
      p += pth('M74 -14 C62 -14 62 -28 74 -28 C76 -38 92 -40 98 -32 C104 -40 120 -37 119 -27 C130 -27 130 -14 119 -14Z', '#e6e3dc', 1.6, SEPIA);
      for (const x of [80, 94, 108, 120]) p += ln(x, -8, x - 4, 28, '#3f6e9a', 1.6);
      p += ell(W / 2, 72, 14, 3, '#8fb8dc', 1.2, SEPIA) + arrow(W / 2, 68, W / 2, 46, 1.6) + circ(W / 2 - 7, 60, 2.4, 'none', 1.2, SEPIA) + circ(W / 2 + 7, 54, 2, 'none', 1.2, SEPIA);
    }
    if (i === 2) {
      // full to the brim: the river runs out over the side; reeds, ducks
      p += pth(`M${W - rim} 0 C${W - 20} 1 ${W - 10} 4 ${W + 8} 8`, 'none', 6, '#8fb8dc') + pth(`M${W - rim} 0 C${W - 20} 1 ${W - 10} 4 ${W + 8} 8`, 'none', 1.2, '#3f6e9a');
      for (const x of [rim + 4, rim + 12, W - rim - 12]) p += ln(x, 0, x + 2, -16, '#4f7a34', 1.6) + ell(x + 2, -16, 2, 5, '#6a4327', 0, 'none');
      for (const x of [W / 2 - 30, W / 2 + 34]) p += pth(`M${x - 12} -1 C${x - 12} -9 ${x + 4} -9 ${x + 4} -1Z`, '#f7edd3', 1.4, SEPIA) + circ(x + 4, -9, 4, '#4f7a34', 1.4, SEPIA) + pth(`M${x + 8} -9 l5 1 l-5 2`, '#e0a030', 1, SEPIA);
    }
    s += tag(48, y + 12, i + 1, 13) + g(`translate(78,${y + 28})`, p);
    // the name, at 24; a long one takes two lines
    text.forEach((line, k) => { s += note(78 + W + 24, y + 67 + (k - (text.length - 1) / 2) * 28, line, 24, 'start'); });
    if (i < 2) s += arrow(48, y + 30, 48, y + 108, 1.8);
  });
  return s;
}
