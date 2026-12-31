/* =====================================================================
   PART FIVE: THE THIRD KING'S VOYAGE (pages 28 and 30)
   He sails for many months, steering by the stars, to lands far away;
   and in every land he watches and listens, and learns how they do
   things there.
   ===================================================================== */

/* ---------- the night sky and the big sea ---------- */

// A star, woven: four long points and four short ones between them,
// centred at (x, y).
function tpStar(x, y, r, dye = 'weld1') {
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8 - Math.PI / 2, rr = i % 4 === 0 ? r : i % 2 === 0 ? r * .56 : r * .3;
    d += `${i ? 'L' : 'M'}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)} `;
  }
  return pth(d + 'Z', TP[dye.replace(/\d$/, '')][+(dye.slice(-1) === '1')], f(Math.min(2.2, r * .13)), TP.ink);
}
// The full moon, a round of white wool with its grey seas, and a ring of
// light round it. Centre at (x, y).
function tpMoon(x, y, r) {
  let s = circ(x, y, r * 1.36, TP.lime[0], 0, 'none', { opacity: .14 }) + circ(x, y, r * 1.18, TP.lime[0], 0, 'none', { opacity: .2 });
  s += circ(x, y, r, tpFill('lime', 'a'), 3, TP.ink);
  for (const [dx, dy, rr] of [[-.34, -.22, .26], [.24, .2, .2], [.3, -.34, .13], [-.12, .44, .14]]) s += circ(x + dx * r, y + dy * r, rr * r, TP.lime[1], 0, 'none');
  return s;
}
// A dolphin, leaping: its back arched and its beak to the right, centred
// at (0,0), about 150 long. Grey above and pale below, with a smile.
function tpDolphin() {
  let s = '';
  // the tail flukes and the fin on its back
  s += tpShape('M-50 8 C-58 0 -70 -6 -80 -4 C-74 4 -66 10 -58 13 C-64 18 -70 26 -68 32 C-60 26 -54 18 -48 12Z', 'slate', 'c', 2.6);
  s += tpShape('M-16 -19 C-16 -32 -10 -40 -1 -43 C-3 -34 -1 -26 6 -20Z', 'slate', 'c', 2.6);
  const body = 'M68 14 C62 8 54 2 46 -2 C32 -16 12 -22 -8 -20 C-28 -18 -44 -6 -54 6 L-48 13 C-38 2 -20 -6 2 -4 C22 -2 42 8 56 18 C60 19 65 17 68 14Z';
  s += pth(body, tpFill('slate', 'a'), 0, 'none');
  // the pale belly, under the throat and along the underside
  s += pth('M56 16 C42 7 22 -1 2 -2 C-18 -3 -32 3 -44 10', 'none', 6, TP.snow[1], { 'stroke-linecap': 'round' });
  s += tpLine(body, 3);
  s += tpShape('M24 4 C22 14 16 22 10 25 C13 16 15 10 15 4Z', 'slate', 'c', 2.2);
  s += circ(46, 5, 2.8, TP.ink, 0, 'none') + pth('M66 15 C60 15 56 13 52 11', 'none', 1.8, TP.ink);
  return s;
}
// A row of big waves right across the sea: a band of woad from the wave
// line down, each wave with a curl of white foam on its crest. y: the
// troughs; amp: how high the crests rise; len: from one crest to the
// next; x0: where the first one starts. Gives { band, line }: the band, and
// the line along its top (for a pale line echoing it lower down).
function p5WaveRow(y, amp, len, x0, k) {
  let d = '', foam = '';
  for (let x = x0 - len; x < 1260; x += len) {
    const cx = x + len * .6;
    if (!d) d = `M${f(x)} ${y}`;
    d += ` C${f(x + len * .3)} ${y} ${f(x + len * .45)} ${f(y - amp)} ${f(cx)} ${f(y - amp)} C${f(cx + len * .12)} ${f(y - amp)} ${f(cx + len * .22)} ${f(y - amp * .5)} ${f(x + len)} ${y}`;
    const c = `M${f(cx - len * .16)} ${f(y - amp * .78)} C${f(cx - len * .08)} ${f(y - amp * 1.1)} ${f(cx + len * .06)} ${f(y - amp * 1.14)} ${f(cx + len * .1)} ${f(y - amp * .82)} C${f(cx + len * .12)} ${f(y - amp * .6)} ${f(cx + len * .03)} ${f(y - amp * .5)} ${f(cx - len * .01)} ${f(y - amp * .66)}`;
    foam += pth(c, 'none', f(amp * .28 + 5), TP.ink, { 'stroke-linecap': 'round' }) + pth(c, 'none', f(amp * .28), TP.snow[0], { 'stroke-linecap': 'round' });
  }
  const echo = g(`translate(0,${f(amp * .9)})`, pth(d, 'none', 2.6, TP.woad[1], { opacity: .8 }));
  return pth(`${d} L1260 742 L-60 742Z`, tpFill('woad', k), 0, 'none') + echo + tpLine(d, 3) + foam;
}

/* ---------- page 28 ---------- */

// Night, far out at sea. The ship rides the big waves under the stars,
// with dolphins leaping round her. The king stands on the stern castle,
// with the full moon rising low over the bow, his compass in his hand,
// pointing up at the North Star; beside him a lantern, and the sand-glass
// on the battlements. One sailor dozes,
// the lookout points at the dolphins. Tap the sea: the ship rides up a big
// wave and down again, and the dolphins leap. Tap the king: he lets the
// knotted rope run out over the stern while the sand-glass runs, and the
// knots are counted as they go.
function p5Page16() {
  let s = tpGround();
  const SX = 730, SY = 612, SK = .94, HZ = 450;
  // the night sky, deep blue, and the far sea under it
  s += rct(0, TP_TOP, 1200, HZ - TP_TOP, tpFill('woad', 'c'), 0, 'none') + rct(0, TP_TOP, 1200, HZ - TP_TOP, TP.ink, 0, 'none', { opacity: .42 });
  s += rct(0, HZ, 1200, 60, tpFill('woad', 'c'), 0, 'none') + tpLine(`M0 ${HZ} L1200 ${HZ}`, 3);
  // the full moon, rising low over the bow, far from the North Star (the
  // moon never goes near it); the stars: the North Star, bright, and the
  // seven stars of the Plough, whose two end stars point the way to it.
  // The Plough is the true shape from the real star positions, turned
  // about the North Star but never mirrored, at 7 px to a degree: Merak,
  // Dubhe (the two pointers), Megrez, Phecda, Alioth, Mizar, Alkaid
  const moon = [1090, 372], pole = [320, 140], plough = [[293, 377], [295, 339], [222, 354], [235, 384], [184, 341], [155, 328], [108, 338]];
  s += tpMoon(moon[0], moon[1], 66);
  let stars = circ(pole[0], pole[1], 36, TP.weld[1], 0, 'none', { opacity: .2 }) + tpStar(pole[0], pole[1], 26, 'weld');
  for (const [x, y] of plough) stars += tpStar(x, y, 12, 'snow');
  const keep = [[pole, 64], [moon, 110], ...plough.map(p => [p, 60])];
  const r = rng(1601);
  for (let i = 0, n = 0; i < 600 && n < 40; i++) {
    const x = 20 + r() * 1160, y = 78 + r() * (HZ - 106);
    if (x > SX - 230 && x < SX + 210 && y > 118) continue;
    if (keep.some(([[kx, ky], d]) => Math.hypot(x - kx, y - ky) < d)) continue;
    keep.push([[x, y], 54]);
    stars += tpStar(x, y, 6 + r() * 6, r() < .3 ? 'weld1' : 'snow');
    n++;
  }
  s += stars;
  // the far rows of waves, behind the ship, and the moon's path across
  // them (it goes on below the ship, in front)
  s += p5WaveRow(486, 10, 90, 20, 'a') + p5WaveRow(528, 14, 120, 70, 'b') + p5WaveRow(574, 18, 150, 0, 'c');
  const mr = rng(1602), glade = (y0, y1) => {
    let t = '';
    // broken stitches of light, wider and more scattered further down
    for (let y = y0; y < y1; y += 15) {
      const w = 14 + (y - HZ) * .16, x = moon[0] + (mr() - .5) * (20 + (y - HZ) * .2);
      t += pth(`M${f(x - w / 2)} ${y} L${f(x - w * .08)} ${y} M${f(x + w * .1)} ${y + 4} L${f(x + w / 2)} ${y + 4}`, 'none', 3, TP.lime[0], { opacity: .8 });
    }
    return t;
  };
  s += glade(HZ + 8, 600);
  // tap the sea (the box stops short of the frame, so its hint stars sit
  // on the water)
  s += `<g data-tap="sea16" data-px="640" data-py="560">${rct(40, HZ + 10, 1120, 742 - HZ - 24, 'transparent', 0, 'none')}</g>`;

  // the ship. The king on the stern castle, facing back, points at the
  // North Star with his compass in the other hand (two drawings: pointing,
  // and letting the rope out). The lookout points at the dolphins, and so
  // does the sailor on the forecastle; one sailor dozes in the waist.
  const K = TP_KING3, sailors = TP_SAILORS, kx = -235;
  const look = tpAt(P5S.mast - 18, P5S.nest + 26, tpPerson(sailors[2], { arms: 'point', mouth: 'o' }), 1, .4);
  const ship = p5Ship({ id: 'p5c16ship', sail: 'full', lookout: look });
  const lamp = [-150, -232];
  let crew = '';
  crew += p5Aboard(-60, P5S.waistFloor, sailors[0], { arms: 'chin', eyes: 'shut', lean: 6 });
  crew += p5Aboard(222, P5S.castleFloor, sailors[1], { arms: 'point', mouth: 'o', lean: 6 });
  const oA = { arms: 'skyward', eyes: 'big', mouth: 'smile', lean: -4 }, oB = { arms: 'payout', mouth: 'o', lean: 6 };
  // the compass in his far hand: a round brass box, its needle pointing
  // north
  const compass = ([x, y]) => g(`translate(${f(x)},${f(y + 4)})`, circ(0, 0, 17, tpFill('weld', 'c'), 2.6, TP.ink) + circ(0, 0, 11, TP.snow[0], 1.8, TP.ink) + pth('M0 -10 L3 0 L-3 0Z', TP.madder[0], 1, TP.ink) + pth('M0 10 L3 0 L-3 0Z', TP.slate[0], 1, TP.ink) + circ(0, 0, 2, TP.ink, 0, 'none'));
  const kA = p5Aboard(kx, P5S.castleFloor, K, oA, -1) + compass(tpHandAt(kx, P5S.castleFloor, P5S.pk, K, oA, -1, 'far'));
  const kB = p5Aboard(kx, P5S.castleFloor, K, oB, -1) + compass(tpHandAt(kx, P5S.castleFloor, P5S.pk, K, oB, -1, 'far'));
  crew += `<g class="kp16">${kA}</g><g class="kr16">${kB}</g>`;
  // the knotted rope, let out over the stern with a little wooden float on
  // its end: four drawings, with none, one, two and three knots gone out
  const hB = tpHandAt(kx, P5S.castleFloor, P5S.pk, K, oB, -1);
  let rope = '';
  [0, 1, 2, 3].forEach(n => {
    const F = -400 - 96 * n;
    let d = `M${f(hB[0])} ${f(hB[1])} C-276 -176 -282 -160 -290 -120 C-298 -70 -314 -20 -340 -4`;
    for (let x = -340, i = 0; x > F + 1; x -= 48, i++) d += ` Q${f(x - 24)} ${i % 2 ? 6 : -8} ${f(x - 48)} -2`;
    let k = tpLimb(d, 3, 'oat');
    // the knots gone out so far, the first one furthest from the ship
    for (let j = 0; j < n; j++) k += ell(-426 - 96 * j, -2, 7, 5.5, TP.walnut[0], 2, TP.ink);
    k += tpShape(`M${F - 6} -2 L${F - 30} -10 L${F - 30} 6Z`, 'walnut1', 'c', 2.4);
    rope += `<g class="rope16 rp16${'abcd'[n]}">${k}</g>`;
  });
  // the coil of rope and its float, hanging on the stern castle until the
  // king lets it out
  const coil = ell(-214, -108, 15, 10, 'none', 6, TP.ink) + ell(-214, -108, 15, 10, 'none', 3.4, TP.oat[0]) + ell(-214, -106, 9, 6, 'none', 5, TP.ink) + ell(-214, -106, 9, 6, 'none', 2.6, TP.oat[1]) + tpShape('M-190 -122 L-178 -96 L-196 -98Z', 'walnut1', 'c', 2);
  // the lantern on its pole, and the sand-glass on the battlements
  const lantern = tpLimb(`M${lamp[0]} -150 L${lamp[0]} ${lamp[1] + 14}`, 5, 'walnut') + tpShape(`M${lamp[0] - 12} ${lamp[1] + 16} L${lamp[0] + 12} ${lamp[1] + 16} L${lamp[0] + 9} ${lamp[1] - 16} L${lamp[0] - 9} ${lamp[1] - 16}Z`, 'weld1', 'a', 2.6) + pth(`M${lamp[0] - 7} ${lamp[1] + 8} L${lamp[0]} ${lamp[1] - 8} L${lamp[0] + 7} ${lamp[1] + 8}`, TP.madder[1], 0, 'none') + tpShape(`M${lamp[0] - 14} ${lamp[1] - 16} L${lamp[0] + 14} ${lamp[1] - 16} L${lamp[0]} ${lamp[1] - 30}Z`, 'walnut', 'c', 2.4);
  const gx = -188, gy = P5S.castle - 14;
  const glass = `<g class="glass16">${tpShape(`M${gx - 14} ${gy} L${gx + 14} ${gy} L${gx + 14} ${gy - 5} L${gx - 14} ${gy - 5}Z M${gx - 14} ${gy - 41} L${gx + 14} ${gy - 41} L${gx + 14} ${gy - 46} L${gx - 14} ${gy - 46}Z`, 'walnut', 'c', 2.2)}` +
    pth(`M${gx - 10} ${gy - 41} C${gx - 10} ${gy - 30} ${gx - 2} ${gy - 27} ${gx - 2} ${gy - 23} C${gx - 2} ${gy - 19} ${gx - 10} ${gy - 16} ${gx - 10} ${gy - 5} L${gx + 10} ${gy - 5} C${gx + 10} ${gy - 16} ${gx + 2} ${gy - 19} ${gx + 2} ${gy - 23} C${gx + 2} ${gy - 27} ${gx + 10} ${gy - 30} ${gx + 10} ${gy - 41}Z`, TP.snow[1], 2.2, TP.ink) +
    `<g class="sandB16">${pth(`M${gx - 9} ${gy - 6} C${gx - 9} ${gy - 12} ${gx - 4} ${gy - 15} ${gx} ${gy - 15} C${gx + 4} ${gy - 15} ${gx + 9} ${gy - 12} ${gx + 9} ${gy - 6}Z`, TP.weld[0], 0, 'none')}</g>` +
    `<g class="sandT16">${pth(`M${gx - 9} ${gy - 40} L${gx + 9} ${gy - 40} C${gx + 9} ${gy - 32} ${gx + 3} ${gy - 28} ${gx} ${gy - 26} C${gx - 3} ${gy - 28} ${gx - 9} ${gy - 32} ${gx - 9} ${gy - 40}Z`, TP.weld[0], 0, 'none')}</g></g>`;
  const zz = p5Zzz(-36, -178, .8);
  s += `<g class="ship16">${g(`translate(${SX},${SY}) scale(${SK})`, ship.back + rope + crew + ship.front + coil + lantern + glass + zz)}</g>`;
  // the near waves, in front of the ship, and the dolphins leaping out of
  // them
  s += `<g class="swell16a">${p5WaveRow(622, 24, 190, 40, 'a')}</g>`;
  const dolphins = [[900, 640, -24, .8, 'a'], [1052, 632, 18, .72, 'b'], [240, 650, -16, .8, 'c']];
  // (the moon's path goes on here, behind the dolphins)
  s += glade(632, 736);
  for (const [x, y, a, k, c] of dolphins) s += `<g class="dol16${c}">${g(`translate(${x},${y}) rotate(${a}) scale(${k})`, tpDolphin())}</g>`;
  s += `<g class="swell16b">${p5WaveRow(690, 30, 240, 120, 'b')}</g>`;
  // the robin, on the end of the yard
  s += tpAt(1034, 262, tpOwl({ pose: 'wings', eyes: 'big' }), 1, .42);
  s += tpRobin(SX + 150 * SK, SY + (P5S.yard - 4) * SK - 14, .62, true);
  // tap the king (and his rope)
  s += `<g data-tap="rope16" data-px="${f(SX + (kx - 30) * SK)}" data-py="${f(SY - 250 * SK)}">${rct(SX + (kx - 66) * SK, SY - 300 * SK, 130 * SK, 230 * SK, 'transparent', 0, 'none')}</g>`;
  return s + tpBorder('waves', tpSunAt(16));
}
function tapSea16(c) {
  c.once(c.el.closest('svg'), 'riding16', 2800);
  c.pop(520, 300, 'whoosh!', 32, 200);
  c.pop(980, 520, 'splash!', 30, 1300);
}
function tapRope16(c) {
  c.once(c.el.closest('svg'), 'knotting16', 4000);
  c.pop(360, 580, 'one knot…', 26, 1300);
  c.pop(250, 540, 'two knots…', 26, 2150);
  c.pop(140, 500, 'three knots!', 28, 3000);
}

// Beside page 28: the whole world as a map. The little kingdom is tucked
// up in its north-east corner, and a giant loop of current goes round and
// round the ocean the way the clock's hands go: out down one side, past
// the far-off lands, and home along the other. The North Star is at the
// top, which is north, straight above the compass's N, with a dotted line
// from one to the other. (Polished: the names at 24 or more, the line from
// N to the star, and under the map, what makes the star so useful.)
function dv5Vig16() {
  let s = vigSheet('The Whole Wide World', 516, 30);
  const X0 = 40, Y0 = 92, X1 = 560, Y1 = 439;
  s += `<clipPath id="p5c16v"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}"/></clipPath>`;
  let m = rct(X0, Y0, X1 - X0, Y1 - Y0, '#8fb8dc', 0, 'none');
  const r = rng(1603);
  for (let i = 0; i < 26; i++) {
    const x = X0 + r() * (X1 - X0), y = Y0 + 10 + r() * (Y1 - Y0 - 20);
    m += pth(`M${f(x)} ${f(y)} q5 -3 10 0 q5 3 10 0`, 'none', 1.2, '#3f6e9a', { opacity: .55 });
  }
  // the far-off lands, down the west; the kingdom's land in the north-east
  // corner, running on down the east side
  const west = `M${X0} 142 C74 144 118 156 128 188 C138 220 124 246 134 282 C142 316 130 348 146 380 C152 404 160 424 172 ${Y1} L${X0} ${Y1}Z`;
  const east = `M388 ${Y0} C396 116 426 134 456 140 C488 146 492 172 494 200 C496 232 484 262 492 296 C500 336 488 380 500 ${Y1} L${X1} ${Y1} L${X1} ${Y0}Z`;
  for (const d of [west, east]) m += pth(d, '#e3d3a6', 1.8, SEPIA) + hatchFill(d, 'hatch', .3);
  // in the far-off lands: a windmill, a hill with ditches across it, and
  // trees
  m += g('translate(58,214)', pth('M-7 0 L-4 -24 L4 -24 L7 0Z', '#b39a7c', 1.2, SEPIA) + pth('M-5 -24 Q0 -31 5 -24Z', '#57493f', 1.2, SEPIA) + [45, 135].map(a => g(`rotate(${a} 0 -26)`, ln(-16, -26, 16, -26, '#7c5f43', 2.4))).join('') + circ(0, -26, 2.2, GOLD, 1, SEPIA));
  m += g('translate(66,296)', pth('M-20 6 C-12 -14 10 -22 22 6Z', '#a8bf72', 1.2, SEPIA) + [-8, -2, 3].map((y, i) => pth(`M${-14 + i * 3} ${y} C${-4} ${y - 3} ${6} ${y - 3} ${15 - i * 2} ${y}`, 'none', 1.8, '#4a6f8e')).join(''));
  m += g('translate(70,390)', [[-10, 18], [6, 22]].map(([x, h]) => ln(x, 6, x, 6 - h * .5, '#6a4327', 2) + circ(x, 6 - h * .7, h * .36, '#7a9a4a', 1.2, SEPIA)).join('') + rct(14, 2, 8, 5, '#c9a46a', 1, SEPIA, { rx: 1 }));
  // the far ports he comes to: an arched bridge, a carved temple tower and
  // a city with a green dome
  m += g('translate(102,200)', pth('M-24 6 Q0 -22 24 6 L16 6 Q0 -10 -16 6Z', '#b5503f', 1.4, SEPIA) + pth('M-24 1 Q0 -28 24 1', 'none', 1.6, SEPIA));
  m += g('translate(104,286)', [0, 1, 2, 3].map(i => rct(-15 + i * 3.4, -1 - i * 7, 30 - i * 6.8, 7, i % 2 ? '#d9c49a' : '#c08e5e', 1.2, SEPIA)).join('') + circ(0, -26, 3.6, GOLD, 1.2, SEPIA));
  m += g('translate(112,372)', rct(-17, -8, 34, 13, '#d9c49a', 1.2, SEPIA) + pth('M-9 -8 C-13 -20 -4 -25 0 -28 C4 -25 13 -20 9 -8Z', '#5f9a84', 1.2, SEPIA));
  // the neighbours' lands, down the coast from the kingdom: castles, and
  // the lines between one land and the next
  for (const [x, y] of [[528, 244], [532, 330], [534, 412]]) m += g(`translate(${x},${y})`, rct(-13, -5, 26, 10, '#cdb585', 1.2, SEPIA) + rct(-5, -17, 10, 22, '#cdb585', 1.2, SEPIA) + pth('M-13 -5 v-4 h5 v4 M8 -5 v-4 h5 v4', 'none', 1.2, SEPIA));
  m += pth('M494 206 L560 196 M488 282 L560 290 M494 372 L560 366', 'none', 1.8, SEPIA, { 'stroke-dasharray': '6 5' });
  // the little kingdom: a tower and walls, with its flag
  m += g('translate(508,118)', rct(-16, -6, 32, 12, '#d9c49a', 1.2, SEPIA) + rct(-5, -22, 10, 18, '#d9c49a', 1.2, SEPIA) + pth('M-16 -6 v-4 h4 v4 M-6 -6 v-4 h4 v4 M4 -6 v-4 h4 v4 M12 -6 v-4 h4 v4', 'none', 1.2, SEPIA) + ln(0, -22, 0, -34, SEPIA, 1.2) + pth('M0 -34 L11 -31 L0 -28Z', '#b03a2c', 1, SEPIA));
  // the great loop of current, round and round the ocean clockwise
  const C = [312, 276], RX = 146, RY = 112;
  const at = a => [C[0] + RX * Math.cos(a * Math.PI / 180), C[1] + RY * Math.sin(a * Math.PI / 180)];
  const arc = (a0, a1) => {
    let d = '';
    for (let a = a0; a <= a1 + .01; a += 3) { const [x, y] = at(a); d += `${d ? ' L' : 'M'}${f(x)} ${f(y)}`; }
    const [x, y] = at(a1), t = a1 * Math.PI / 180;
    return pth(d, 'none', 3, SEPIA) + arrowHead(x, y, Math.atan2(RY * Math.cos(t), -RX * Math.sin(t)), 13, 3);
  };
  // home, on the current, along the top
  m += arc(196, 232) + arc(246, 303);
  // his way out, in red dots: from the kingdom, past every one of the
  // neighbours' lands, right across the world, and to each far port in turn
  const RED = '#b03a2c';
  m += pth('M448 152 C476 184 470 232 466 280 C462 350 438 398 330 400 C250 402 190 398 158 366', 'none', 4.6, RED, { 'stroke-dasharray': '.1 11' });
  m += pth('M158 366 C172 334 164 304 146 284 C162 256 158 224 142 200', 'none', 4.6, RED, { 'stroke-dasharray': '.1 11' });
  for (const [x, y] of [[150, 366], [142, 282], [138, 196]]) m += circ(x, y, 6, RED, 1.6, SEPIA);
  // a ship going out, at the bottom, and one coming home, at the top
  const mapShip = (x, y, face) => g(`translate(${x},${y}) scale(${face * 1.3},1.3)`, pth('M-15 -1 L15 -1 L10 6 L-11 6Z', '#a87d53', 1.2, SEPIA) + ln(0, -1, 0, -24, '#6a4327', 1.6) + pth('M-9 -21 L8 -21 C11 -15 11 -8 8 -4 L-9 -4 C-6 -8 -6 -15 -9 -21Z', '#f7edd3', 1.2, SEPIA) + pth('M0 -24 L9 -22 L0 -20Z', '#b03a2c', .8, SEPIA));
  m += mapShip(312, 398, -1) + mapShip(...at(287).map(f), 1);
  // the compass, in the middle, its north point up at the North Star, and
  // a line of golden dots from its N straight up to the star, either side
  // of the current
  m += g(`translate(${C[0]},${C[1] + 8})`, compassRose(34, true)) + note(C[0], C[1] + 8 - 46, 'N', 24, 'middle');
  for (const dy of [-26, -16, 12, 22, 32, 42]) m += circ(C[0], C[1] - RY + dy, 2.6, GOLD, 1.2, SEPIA);
  s += g('', m, { 'clip-path': 'url(#p5c16v)' });
  s += rct(X0, Y0, X1 - X0, Y1 - Y0, 'none', 2, SEPIA) + rct(X0 - 5, Y0 - 5, X1 - X0 + 10, Y1 - Y0 + 10, 'none', 1, SEPIA);
  // the North Star, at the top
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += ln(C[0] + Math.cos(a) * 17, 116 + Math.sin(a) * 17, C[0] + Math.cos(a) * 24, 116 + Math.sin(a) * 24, GOLD, 2); }
  s += star4(C[0], 116, 15, GOLD);
  // the names
  s += p5MapLabel(C[0] - 30, 125, 'North Star', 26, 'end');
  s += p5MapLabel(514, 168, 'our kingdom', 24, 'end');
  s += p5MapLabel(48, 428, 'far-off lands', 24);
  s += p5MapLabel(452, 240, 'out', 26, 'end');
  s += p5MapLabel(552, 292, 'neighbours', 24, 'end');
  s += p5MapLabel(206, 206, 'home', 26, 'start');
  // and what makes it so useful
  s += note(300, 474, 'north of the equator, the North Star marks north', 24, 'middle');
  return s;
}

/* ---------- page 30 ---------- */

// The people of three far-off lands, each with their own clothes: the
// miller of the windmill land, dusty in his apron; the farmer of the land
// of ditches, in her long gown and red headscarf; and the forester of the
// land of trees, red-bearded, his sleeves rolled up.
const TP_MILLER = { H: 196, skin: TP_SKIN[2], hair: 'walnut', beard: 'square', tunic: 'madder1', k: 'a', hose: 'sage', cap: 'weld', apron: 'oat', sleeves: 'rolled' };
const TP_DITCHER = { H: 184, skin: TP_SKIN[1], hair: 'walnut', tunic: 'weld', k: 'b', hose: 'walnut', gown: true, kerchief: 'madder', trim: 'sage' };
const TP_FORESTER = { H: 198, skin: TP_SKIN[0], hair: 'madder', beard: 'long', tunic: 'sage', k: 'c', hose: 'walnut', cap: 'walnut1', sleeves: 'rolled' };

// The great windmill, woven: a tall tower of weathered boards on a stone
// foot, its cap like an upturned boat, a gallery round its middle, and
// four big sails of cloth on a lattice. The same mill as Part Four's
// windmill sawmill (Part Four's windmillMill), in its sizes: the foot of
// the tower at (x, gy), k times. o.cls: a class for the sails, so they
// can turn.
function p5TpWindmill(x, gy, k, o = {}) {
  const w0 = 118, w1 = 70, top = -404, R = 262, side = (sg, y) => sg * (w0 + (w1 - w0) * (y + 44) / (top + 44));
  let s = '';
  // the tower, in boards, with its two windows and the open door
  s += tpShape(`M${-w0} -44 L${-w1} ${top} L${w1} ${top} L${w0} -44Z`, 'walnut1', 'c', 4);
  for (let y = -80; y > top + 10; y -= 34) s += pth(`M${f(side(-1, y) + 4)} ${y} L${f(side(1, y) - 4)} ${y}`, 'none', 2.6, TP.inkLight);
  for (const [y, w] of [[-272, 16], [-342, 13]]) s += tpShape(`M${-w} ${y} L${w} ${y} L${w} ${f(y + w * 2.6)} L${-w} ${f(y + w * 2.6)}Z`, 'woad', 'c', 3) + tpLine(`M0 ${y} L0 ${f(y + w * 2.6)} M${-w} ${f(y + w * 1.3)} L${w} ${f(y + w * 1.3)}`, 2.4);
  s += tpShape('M-54 -40 L-54 -110 Q-54 -138 0 -140 Q54 -138 54 -110 L54 -40Z', 'walnut', 'b', 4);
  // its stone foot
  s += tpShape(`M${-w0 - 12} 0 L${-w0 - 4} -48 L${w0 + 4} -48 L${w0 + 12} 0Z`, 'oat', 'a', 4);
  s += tpLine(`M${-w0 - 6} -24 L${w0 + 6} -24 M-80 -48 L-80 -24 M-20 -48 L-20 -24 M40 -48 L40 -24 M100 -48 L100 -24 M-50 -24 L-50 0 M10 -24 L10 0 M70 -24 L70 0`, 2.4);
  s += tpShape('M-54 0 L-54 -40 L54 -40 L54 0Z', 'walnut', 'b', 4);
  // the gallery round its middle
  const gy0 = -168, gx = side(1, gy0) + 34;
  for (let i = 0; i <= 8; i++) { const bx = -gx + 6 + (gx * 2 - 12) * i / 8; s += tpLimb(`M${f(bx)} ${gy0 - 4} L${f(bx)} ${gy0 - 40}`, 4, 'walnut'); }
  s += tpLimb(`M${f(-gx)} ${gy0 - 40} L${f(gx)} ${gy0 - 40}`, 6, 'walnut') + tpShape(`M${f(-gx)} ${gy0 - 8} L${f(gx)} ${gy0 - 8} L${f(gx)} ${gy0 + 4} L${f(-gx)} ${gy0 + 4}Z`, 'walnut', 'c', 3);
  for (const sg of [-1, 1]) s += tpLimb(`M${f(sg * (gx - 14))} ${gy0 + 4} L${f(sg * (gx - 14) * .72)} ${gy0 + 40}`, 6, 'walnut');
  // the cap, and a gold knob on top
  s += tpShape(`M${-w1 - 16} ${top + 8} C${-w1 - 12} ${top - 64} -34 ${top - 104} 0 ${top - 106} C34 ${top - 104} ${w1 + 12} ${top - 64} ${w1 + 16} ${top + 8} Q0 ${top + 24} ${-w1 - 16} ${top + 8}Z`, 'walnut', 'a', 4);
  for (const t of [.3, .55, .8]) s += pth(`M${f(-w1 - 14 + t * 20)} ${f(top + 4 - t * 80)} Q0 ${f(top + 14 - t * 96)} ${f(w1 + 14 - t * 20)} ${f(top + 4 - t * 80)}`, 'none', 2.4, TP.inkLight);
  s += tpLimb(`M0 ${top - 106} L0 ${top - 124}`, 4, 'walnut') + circ(0, top - 130, 9, TP.weld[0], 3, TP.ink);
  // the sails: four, on long spars, each a lattice with its cloth laced on
  const sail = () => {
    const x0 = R * .2, w = R * .2;
    let t = tpShape(`M${f(x0)} 4 L${R - 22} 4 L${R - 22} ${f(w)} L${f(x0)} ${f(w)}Z`, 'snow', 'a', 3);
    for (let i = 1; i < 7; i++) t += pth(`M${f(x0 + (R - 22 - x0) * i / 7)} 6 L${f(x0 + (R - 22 - x0) * i / 7)} ${f(w - 2)}`, 'none', 2, TP.inkLight);
    t += pth(`M${f(x0)} ${f(w * .55)} L${R - 22} ${f(w * .55)}`, 'none', 2, TP.inkLight);
    return t + tpLimb(`M0 0 L${R} 0`, 10, 'walnut');
  };
  let sails = circ(0, 0, R + 8, 'transparent', 0, 'none');
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 22})`, sail());
  sails += circ(0, 0, 22, tpFill('walnut', 'c'), 3.4, TP.ink) + circ(0, 0, 10, TP.weld[0], 2.6, TP.ink);
  s += g('translate(0,-452)', `<g class="${o.cls || ''}">${sails}</g>`);
  return g(`translate(${x},${gy}) scale(${k})`, s);
}
// A young tree to plant, its roots in a ball of sacking. Foot at (0,0),
// about 110 tall.
function tpSaplingBall() {
  let s = tpLimb('M0 -14 C-3 -50 3 -80 0 -110', 4, 'walnut');
  for (const [y, sd] of [[-56, -1], [-70, 1], [-84, -1], [-96, 1], [-108, -1]]) s += tpShape(`M0 ${y} C${sd * 8} ${y - 12} ${sd * 22} ${y - 12} ${sd * 28} ${y - 4} C${sd * 20} ${y + 4} ${sd * 8} ${y + 4} 0 ${y}Z`, 'sage', 'a', 2);
  s += tpShape('M-16 0 C-22 -10 -16 -20 -6 -18 L6 -18 C16 -20 22 -10 16 0Z', 'oat1', 'c', 2.6) + tpLine('M-8 -17 L-4 -12 L4 -12 L8 -17', 2);
  return s;
}

// The far-off lands, three little scenes split by trees, the way the old
// tapestries tell a story. In the first land the king watches a great
// windmill, its sails driving a saw that cuts the logs into boards, while
// the miller tells him how. In the second, ditches run level right across
// a hillside, full of the rain, and the king kneels to look while the
// farmer explains. In the third, the foresters plant a young tree for
// every one they cut, and the king helps. Tap the windmill: its sails
// turn and the saw spins. Tap the foresters: one hands the king a young
// tree, and he plants it.
function p5Page17() {
  let s = tpGround();
  const K = TP_KING3, kk = .74, GY = 706;

  // 1. The windmill land: low green hills, a meadow, the windmill and its
  // saw shed, and a stack of new boards.
  s += tpCloud(120, 118, 130, 'snow');
  s += tpHills([[-20, 500], [120, 470], [260, 492], [440, 476]], 'sage1', 'a', 6, 171);
  s += tpHills([[-20, 620], [140, 604], [300, 616], [440, 606]], 'sage', 'b', 10, 172);
  // the saw shed beside the mill, open at the front: its back wall and
  // plank roof, the round saw, and a log on the bench running into it
  const MX = 210, SW = [344, 606];
  s += tpShape('M286 640 L286 572 L398 588 L398 640Z', 'walnut1', 'c', 3);
  s += tpLimb('M292 640 L292 574 M392 640 L392 588', 5, 'walnut');
  s += `<g class="saw17">${g(`translate(${SW[0]},${SW[1]})`, circ(0, 0, 26, tpFill('slate', 'a'), 3, TP.ink) + pth(Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `M${f(Math.cos(a) * 25)} ${f(Math.sin(a) * 25)} L${f(Math.cos(a + .2) * 31)} ${f(Math.sin(a + .2) * 31)} L${f(Math.cos(a + .39) * 25)} ${f(Math.sin(a + .39) * 25)}`; }).join(' '), TP.slate[1], 1.6, TP.ink) + circ(0, 0, 6, TP.weld[0], 2, TP.ink))}</g>`;
  s += tpShape('M290 618 L396 618 L396 636 L290 636Z', 'walnut', 'a', 2.6) + tpShape('M296 600 L330 600 L330 618 L296 618Z', 'walnut1', 'a', 2.6) + ell(296, 609, 5, 9, TP.oat[0], 2.4, TP.ink);
  s += tpShape('M278 562 L404 582 L402 594 L276 574Z', 'walnut', 'a', 3);
  // the windmill (tap it)
  s += `<g data-tap="mill17" data-px="${MX}" data-py="300">${rct(MX - 140, 246, 280, 394, 'transparent', 0, 'none')}${p5TpWindmill(MX, 642, .55, { cls: 'sails17' })}</g>`;
  // new boards, stacked
  for (let i = 0; i < 4; i++) s += tpShape(`M${296 + i * 3} ${700 - i * 12} L${390 - i * 2} ${700 - i * 12} L${390 - i * 2} ${710 - i * 12} L${296 + i * 3} ${710 - i * 12}Z`, i % 2 ? 'oat' : 'oat1', 'a', 2.2);
  // the king, wondering, his chin on his hand; the miller tells him how
  s += tpAt(52, GY, tpPerson(K, { arms: 'chin', mouth: 'line', eyes: 'big' }), 1, kk);
  s += tpAt(168, GY, tpPerson(TP_MILLER, { arms: 'beckon', mouth: 'o', stride: .3 }), -1, kk);
  s += tpDivider(412, 712, 330);

  // 2. The land of ditches: a golden hillside with long level ditches
  // right across it, each full of rain, with bushes on its bank; a little
  // turf-roofed house on top, and the rain cloud moving off.
  const hill = [[404, 650], [440, 580], [500, 488], [570, 410], [640, 352], [704, 330], [770, 342], [814, 392]];
  const hillAt = y => { for (let i = 1; i < hill.length; i++) if (hill[i][1] <= y) { const [x0, y0] = hill[i - 1], [x1, y1] = hill[i]; return x0 + (x1 - x0) * (y - y0) / (y1 - y0); } return hill[0][0]; };
  s += tpCloud(740, 160, 150, 'slate1');
  for (const x of [690, 716, 742, 768, 794]) s += pth(`M${x} 190 L${x - 8} 230`, 'none', 2.6, TP.woad[1], { 'stroke-dasharray': '7 6' });
  s += tpHills(hill, 'weld1', 'b', 0, 173);
  s += tpShape('M690 330 L690 300 L736 300 L736 334Z', 'oat', 'a', 2.6) + tpShape('M684 302 Q713 280 742 302Z', 'sage', 'c', 2.6) + tpShape('M706 334 L706 314 L718 314 L718 334Z', 'walnut', 'c', 2);
  for (const [i, y] of [[0, 402], [1, 468], [2, 534], [3, 600]].map(([i, y]) => [i, y])) {
    const x0 = hillAt(y) + 18, x1 = 806;
    // the bank below, with its bushes, then the water
    s += tpShape(`M${f(x0)} ${y - 5} L${x1} ${y - 5} L${x1} ${y + 5} L${f(x0)} ${y + 5}Z`, 'woad1', 'c', 2.4) + pth(`M${f(x0 + 8)} ${y - 1} L${x1} ${y - 1}`, 'none', 2, TP.snow[0], { 'stroke-dasharray': '26 10 8 12' });
    s += tpShape(`M${f(x0 - 6)} ${y + 5} L${x1} ${y + 5} L${x1} ${y + 14} L${f(x0 + 2)} ${y + 14}Z`, 'walnut1', 'a', 2.4);
    for (let x = x0 + 22 + (i % 2) * 22; x < x1 - 14; x += 48) s += tpShape(`M${f(x - 10)} ${y + 8} C${f(x - 12)} ${y - 6} ${f(x - 4)} ${y - 12} ${f(x)} ${y - 12} C${f(x + 4)} ${y - 12} ${f(x + 12)} ${y - 6} ${f(x + 10)} ${y + 8}Z`, 'sage', 'b', 2.2);
  }
  s += tpHills([[404, 652], [600, 640], [820, 650]], 'sage1', 'a', 6, 174);
  // the farmer, with her spade, points along a ditch; the king kneels by
  // the lowest one to look
  const spade = tpLimb('M0 34 L0 -76', 5, 'walnut') + tpShape('M-11 34 L11 34 L10 60 Q0 68 -10 60Z', 'slate', 'c', 2.4);
  s += tpAt(700, GY, tpPerson(TP_DITCHER, { arms: 'give', mouth: 'o', stride: .3, hold: spade }), -1, kk);
  s += tpAt(492, GY, tpPerson(K, { arms: 'point', kneel: true, lean: -4, mouth: 'o', eyes: 'big' }), 1, kk);
  s += tpDivider(812, 712, 330);

  // 3. The land of trees: a deep wood, a stump with the axe still in it,
  // and a fresh hole waiting for a young tree.
  for (const [x, h, dye, k] of [[914, 270, 'sage', 'a'], [1166, 320, 'sage', 'b'], [1004, 230, 'sage1', 'c'], [1090, 280, 'sage1', 'a']]) s += tpTree(x, 650, h, dye, k);
  s += tpHills([[820, 640], [1000, 628], [1220, 638]], 'sage', 'b', 8, 175);
  s += tpAt(1130, 356, tpOwl({ turn: -30 }), 1, .62);
  s += tpShape('M846 688 L846 652 C846 640 892 640 892 652 L892 688Z', 'walnut', 'c', 3) + ell(869, 652, 23, 7, tpFill('oat', 'c'), 2.6, TP.ink) + ell(869, 652, 12, 3.6, 'none', 1.8, TP.inkLight);
  s += tpLimb('M884 650 L912 610', 5, 'walnut') + tpShape('M900 610 L922 596 L928 616 L908 624Z', 'slate', 'c', 2.4);
  s += tpRobin(856, 628, .6, false);
  // the hole, and its heap of earth
  const hole = [1030, 710];
  s += ell(hole[0], hole[1], 30, 9, TP.walnut[0], 3, TP.ink) + tpShape(`M${hole[0] + 22} ${hole[1] + 2} C${hole[0] + 30} ${hole[1] - 22} ${hole[0] + 58} ${hole[1] - 22} ${hole[0] + 66} ${hole[1] + 2}Z`, 'walnut1', 'c', 2.6);
  // the king kneels by the hole; the forester hands him the young tree
  // (tap them: the tree goes from the forester's hand into the hole)
  const fo = { arms: 'give', mouth: 'smile', stride: .3 }, fx = 1140, fh = tpHandAt(fx, GY, kk, TP_FORESTER, fo, -1);
  const sap = [f(fh[0]), f(fh[1] + 40)];
  let plant = rct(900, 440, 280, 290, 'transparent', 0, 'none');
  plant += tpAt(948, GY, tpPerson(K, { arms: 'give', kneel: true, lean: 4, mouth: 'smile' }), 1, kk);
  plant += tpAt(fx, GY, tpPerson(TP_FORESTER, fo), -1, kk);
  plant += `<g class="sap17">${g(`translate(${sap[0]},${sap[1]}) scale(.8)`, tpSaplingBall())}</g>`;
  // the earth the king pats down round it, once it is in
  plant += `<g class="earth17">${tpShape(`M${hole[0] - 30} ${hole[1] + 2} C${hole[0] - 24} ${hole[1] - 16} ${hole[0] + 24} ${hole[1] - 16} ${hole[0] + 30} ${hole[1] + 2}Z`, 'walnut1', 'b', 2.6)}</g>`;
  // a thumb over the stem, so the forester's hand holds it
  plant += circ(fh[0], fh[1], 6.5 * kk, TP_FORESTER.skin, 2.6 * kk, TP.ink, { class: 'grip17' });
  s += `<g data-tap="plant17" data-px="1040" data-py="520">${plant}</g>`;
  return s + tpBorder('sheaf', tpSunAt(17));
}
function tapMill17(c) {
  c.once(c.el.closest('svg'), 'turning17', 3200);
  c.pop(196, 220, 'whoosh, whoosh!', 28, 100);
  c.pop(330, 540, 'whirrr!', 28, 900);
}
function tapPlant17(c) {
  c.once(c.el.closest('svg'), 'planting17', 4200);
  c.pop(990, 440, 'one for every tree we cut!', 26, 100);
  c.pop(990, 600, 'pat, pat!', 28, 2100);
}

// Beside page 30: a mill that turns to face the wind. The great windmill of
// the big picture, a tower of boards on a stone foot with a gallery round
// its middle and a cap like an upturned boat, seen from the side: its
// sails, turned a little towards us, face the wind. The tower stays still;
// only the cap on top turns, with the sails on its front and a long tail
// pole down its back, and the miller on the gallery pushes the tail pole
// round to turn it. A little picture from above shows the cap swinging
// round until the sails face the wind. True: tower and smock mills turn
// only the cap (a post mill, which turns its whole body, would not match).
function dv5Vig17() {
  const T = TIMBER4;
  let s = vigSheet('A Mill That Turns to Face the Wind', 517, 28);
  // the mill is drawn at full size with its foot at (X, G), then shrunk a
  // little (K) about its foot, so the sails clear the names above them
  const X = 180, G = 458, K = .86, gal = 342, capY = 220, hub = [132, 198];
  const at = (x, y) => [X + (x - X) * K, G + (y - G) * K];
  // the tower's half-width at height y
  const half = y => 40 + (60 - 40) * (y - capY) / (G - 24 - capY);
  let m = '';
  // the stone foot
  m += pth(`M${X - 70} ${G} L${X - 64} ${G - 24} L${X + 64} ${G - 24} L${X + 70} ${G}Z`, '#cfc6b2', 2.4, SEPIA) + ln(X - 30, G - 24, X - 30, G, SEPIA, 1.2) + ln(X + 18, G - 24, X + 18, G, SEPIA, 1.2) + ln(X - 67, G - 12, X + 67, G - 12, SEPIA, 1.2);
  // the tower of boards, its door and a window
  const t0 = G - 24;
  m += pth(`M${X - half(t0)} ${t0} L${X - half(capY)} ${capY} L${X + half(capY)} ${capY} L${X + half(t0)} ${t0}Z`, T.board, 2.6, SEPIA);
  m += pth(`M${X + half(capY) * .3} ${capY} L${X + half(capY)} ${capY} L${X + half(t0)} ${t0} L${X + half(t0) * .3} ${t0}Z`, T.dark, 0, 'none', { opacity: .45 });
  for (let y = t0 - 14; y > capY + 6; y -= 14) m += ln(X - half(y), y, X + half(y), y, T.line, 1.2);
  m += pth(`M${X - 18} ${t0} L${X - 18} ${t0 - 40} Q${X} ${t0 - 54} ${X + 18} ${t0 - 40} L${X + 18} ${t0}Z`, '#3a2a1e', 2, SEPIA);
  m += rct(X - 9, 262, 18, 24, '#3b4a56', 1.8, SEPIA);
  // the gallery round its middle: deck, rail and struts
  const gw = half(gal) + 30;
  for (const sg of [-1, 1]) m += ln(X + sg * (gw - 8), gal + 4, X + sg * half(gal + 30), gal + 30, T.beam, 4);
  m += rct(X - gw, gal - 2, gw * 2, 7, T.beam, 1.8, SEPIA);
  for (let i = 0; i <= 6; i++) m += ln(X - gw + 3 + (gw * 2 - 6) * i / 6, gal - 2, X - gw + 3 + (gw * 2 - 6) * i / 6, gal - 22, T.beam, 2.6);
  m += ln(X - gw, gal - 22, X + gw, gal - 22, T.beam, 3.4);
  // the tail pole, from the back of the cap down to the gallery, braced
  const tail = [X + gw + 16, gal - 32];
  m += ln(X + 34, capY - 10, tail[0], tail[1], SEPIA, 10) + ln(X + 34, capY - 10, tail[0], tail[1], T.beam, 6.4);
  m += ln(X + 8, capY + 4, X + 64, capY + 52, SEPIA, 5) + ln(X + 8, capY + 4, X + 64, capY + 52, T.beam, 2.8);
  // the miller on the gallery, leaning on the end of the tail pole
  m += g(`translate(${X + gw - 16},${gal - 2}) scale(-.25,.25)`, person(FARMER, { arms: { L: 'pushL', R: 'pushL' }, face: { eyes: 'open', brows: 'normal', mouth: 'small' } }));
  // the cap, like an upturned boat, seen from the side, with the windshaft
  // coming out of its front
  m += pth(`M${X - 52} ${capY + 2} C${X - 50} ${capY - 30} ${X - 20} ${capY - 44} ${X + 6} ${capY - 44} C${X + 34} ${capY - 42} ${X + 54} ${capY - 26} ${X + 56} ${capY + 2} Q${X} ${capY + 10} ${X - 52} ${capY + 2}Z`, T.cap, 2.6, SEPIA);
  for (const t of [.35, .7]) m += pth(`M${f(X - 50 + t * 6)} ${f(capY - t * 30)} Q${X} ${f(capY - t * 44 - 6)} ${f(X + 54 - t * 8)} ${f(capY - t * 28)}`, 'none', 1.4, '#392f28');
  m += ln(X - 40, capY - 18, hub[0], hub[1], SEPIA, 9) + ln(X - 40, capY - 18, hub[0], hub[1], T.beam, 5);
  // the sails, turned a little towards us: they face the wind
  let sails = '';
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 40})`, millSail(262, false));
  m += g(`translate(${hub[0]},${hub[1]}) scale(${.5 * .4},.4)`, sails) + circ(hub[0], hub[1], 8, T.cap, 2, SEPIA) + circ(hub[0], hub[1], 3.4, GOLD, 1, SEPIA);
  // the ground, then the mill on it
  s += pth(`M40 ${G} Q200 ${G - 6} 380 ${G}`, 'none', 2.4, SEPIA) + pth(`M60 ${G + 10} l14 0 M120 ${G + 8} l18 0 M250 ${G + 9} l16 0`, 'none', 1.4, SEPIA);
  s += g(`translate(${X},${G}) scale(${K}) translate(${-X},${-G})`, m);
  // the wind, blowing at the sails
  const [hx, hy] = at(...hub);
  for (const dy of [-34, 0, 34]) s += arrow(36, hy + dy, hx - 36, hy + dy, 2.6);
  // the cap turns: an arrow round over it
  const [cx0, cy0] = at(X - 48, capY - 56), [cx1, cy1] = at(X + 52, capY - 56);
  s += pth(`M${f(cx0)} ${f(cy0)} Q${X} ${f(cy0 - 26)} ${f(cx1)} ${f(cy1)}`, 'none', 2.6, SEPIA) + arrowHead(cx1, cy1, Math.atan2(12, 14), 11, 2.6);
  // from above: the tower's top, and the cap on it with its sails and tail
  // pole, swung round from where it was (dashed) to face the wind
  const ox = 482, oy = 384, R = 34;
  s += rct(394, 264, 176, 212, '#f6ead0', 1.6, SEPIA, { rx: 12 }) + note(482, 292, 'from above', 24, 'middle');
  const unit = (a, ghost) => {
    const o = ghost ? { 'stroke-dasharray': '6 5', opacity: .55 } : {};
    let u = pth('M-22 -20 C-29 -8 -29 8 -22 20 L18 20 C25 10 25 -10 18 -20Z', ghost ? 'none' : T.cap, 2.2, SEPIA, o);
    u += ln(-22, 0, -36, 0, SEPIA, ghost ? 2 : 4, o) + ln(-36, -52, -36, 52, ghost ? SEPIA : T.beam, ghost ? 2.4 : 7, o) + ln(18, 0, 70, 0, ghost ? SEPIA : T.beam, ghost ? 2.4 : 6, o);
    return g(`translate(${ox},${oy}) rotate(${a})`, u);
  };
  s += circ(ox, oy, R, T.board, 2.4, SEPIA) + circ(ox, oy, R - 9, 'none', 1.2, T.line);
  s += unit(-50, true) + unit(0, false);
  // the push, round from where the tail pole was to where it is now
  const a0 = -44 * Math.PI / 180, r0 = 76;
  s += pth(`M${f(ox + r0 * Math.cos(a0))} ${f(oy + r0 * Math.sin(a0))} A${r0} ${r0} 0 0 1 ${f(ox + r0 * Math.cos(-.16))} ${f(oy + r0 * Math.sin(-.16))}`, 'none', 2.6, SEPIA) + arrowHead(ox + r0 * Math.cos(-.16), oy + r0 * Math.sin(-.16), Math.PI / 2 - .16, 11, 2.6);
  for (const dy of [-38, 38]) s += arrow(400, oy + dy, 428, oy + dy, 2.4);
  // the names
  s += note(36, 120, 'the sails', 24) + note(36, 146, 'face the wind', 24);
  s += note(cx1 + 12, cy1 - 6, 'the cap turns', 24);
  const [mx, my] = at(X + gw - 8, gal - 46);
  s += note(292, 238, 'push the tail pole', 24) + ln(314, 246, mx + 4, my - 6, SEPIA, 1.4);
  const [tx, ty] = at(X + half(G - 90) + 2, G - 90);
  s += note(294, 404, 'the tower', 24) + note(294, 430, 'stays still', 24) + ln(290, 410, tx + 4, ty, SEPIA, 1.4);
  return s;
}
