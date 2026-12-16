/* =====================================================================
   PART FIVE: THE THIRD KING, THE WISEST OF ALL (pages 20 and 21)
   The old king can mend machines, grow crops and care for forests, and
   he knows everyone; then the hardest questions come up the golden chain
   to him, and his answers go back down.
   ===================================================================== */

/* ---------- things ---------- */

// A waterwheel, woven: a rim on eight spokes, and a paddle board at the
// end of each spoke. Centre at (0,0), radius R. a0: the angle of the first
// paddle; newAt: the paddle that is new, in pale fresh wood.
function tpWaterWheel(R, a0 = 0, newAt = -1) {
  const ring = `M${R} 0 A${R} ${R} 0 1 1 ${-R} 0 A${R} ${R} 0 1 1 ${R} 0`;
  // a clear disc the size of the whole wheel, so it turns about its hub
  let s = circ(0, 0, R + 18, 'transparent', 0, 'none');
  for (let i = 0; i < 8; i++) {
    const a = a0 + i * 45;
    s += g(`rotate(${f(a)})`, tpShape(`M${R - 8} -10 L${R + 16} -10 L${R + 16} 10 L${R - 8} 10Z`, i === newAt ? 'weld1' : 'walnut1', 'c', 2.6));
  }
  let spokes = '';
  for (let i = 0; i < 4; i++) {
    const a = (a0 + i * 45) * Math.PI / 180;
    spokes += `M${f(Math.cos(a) * R)} ${f(Math.sin(a) * R)} L${f(-Math.cos(a) * R)} ${f(-Math.sin(a) * R)}`;
  }
  s += tpLimb(spokes, 5, 'walnut1') + tpLimb(ring, 7, 'walnut');
  return s + circ(0, 0, 13, tpFill('walnut', 'c'), 3, TP.ink) + circ(0, 0, 4, TP.ink, 0, 'none');
}
// An ear of wheat on its stalk, as a tapestry stitches it: foot at (x, gy),
// h tall, its head leaning over by lean. cls: a class, so it can bend in the breeze.
function tpWheat(x, gy, h, lean, cls) {
  const tx = x + lean, ty = gy - h, a = Math.atan2(lean, h) * 180 / Math.PI;
  const d = `M${f(x)} ${gy} Q${f(x + lean * .15)} ${f(gy - h * .6)} ${f(tx)} ${f(ty)}`;
  let s = pth(d, 'none', 4.6, TP.ink) + pth(d, 'none', 2, TP.weld[0]);
  s += g(`translate(${f(tx)},${f(ty)}) rotate(${f(a)})`, tpWheatEar());
  return cls ? `<g class="${cls}">${s}</g>` : s;
}
// The ear itself, with its whiskers; its foot at (0,0), pointing up.
function tpWheatEar() {
  return ell(0, -11, 5.6, 13, tpFill('weld1', 'b'), 2.2, TP.ink) + pth('M-5.6 -11 L5.6 -11 M-4.8 -17 L4.8 -17 M-4.8 -5 L4.8 -5', 'none', 1.2, TP.inkLight) +
    pth('M0 -24 L0 -34 M-3 -21 L-8 -30 M3 -21 L8 -30', 'none', 1.6, TP.ink);
}
// A young tree, newly planted: a thin stem and a few leaves. Foot at (0,0),
// about 100 tall.
function tpYoungTree() {
  let s = tpLimb('M0 0 C-3 -36 3 -66 0 -100', 4, 'walnut');
  for (const [y, sd] of [[-44, -1], [-58, 1], [-72, -1], [-84, 1], [-96, -1]]) s += tpShape(`M0 ${y} C${sd * 8} ${y - 12} ${sd * 22} ${y - 12} ${sd * 28} ${y - 4} C${sd * 20} ${y + 4} ${sd * 8} ${y + 4} 0 ${y}Z`, 'sage', 'a', 2);
  return s + tpShape('M-4 -100 C-10 -112 -2 -120 0 -124 C2 -120 10 -112 4 -100Z', 'sage1', 'b', 2);
}
// A clay watering pot, held by the hoop of its handle at (0,0), its spout
// out to the right.
function tpWaterPot() {
  let s = tpLimb('M18 28 L46 12', 6, 'madder');
  s += tpShape('M-14 10 C-26 18 -24 44 -10 48 L12 48 C26 44 28 18 16 10Z', 'madder', 'c', 3);
  s += tpShape('M-12 6 L14 6 L14 11 L-12 11Z', 'madder1', 'a', 2.2);
  s += pth('M-8 7 C-8 -6 8 -6 8 7', 'none', 7, TP.ink) + pth('M-8 7 C-8 -6 8 -6 8 7', 'none', 3, TP.madder[0]);
  return s + tpLine('M-20 30 Q1 36 22 30', 1.8);
}
// A wooden mallet, held at (0,0), its head up at the top of the handle.
function tpMallet() {
  return tpLimb('M0 6 L0 -28', 4, 'walnut1') + tpShape('M-12 -40 L12 -40 L12 -26 L-12 -26Z', 'walnut', 'c', 2.4);
}

/* ---------- page 20 ---------- */

// Four little scenes, split by trees as the old tapestries tell a story:
// the old king mends a mill, looks closely at the wheat, waters a young
// tree in the woods, and shakes hands with a crowd of the people he
// knows. Tap each scene for one gentle movement: the mallet goes tonk and
// the waterwheel turns; a breeze runs through the wheat; the water trickles
// and the young tree perks up; and the crowd waves hello.
function p5Page20() {
  let s = tpGround();
  const K = TP_KING3_OLD, kk = .66, GY = 708;
  s += tpCloud(130, 128, 130, 'snow') + tpCloud(460, 112, 110, 'snow') + tpCloud(740, 140, 120, 'snow') + tpCloud(990, 116, 120, 'snow');
  for (const [x, y, w] of [[290, 196, 14], [318, 214, 11], [600, 200, 13], [880, 236, 12]]) s += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);

  // 1. Mending the mill. The waterwheel by the mill stood still with a
  // broken paddle; the king fits a new one, and knocks it home with his
  // mallet. The old paddle lies cracked on the bank.
  s += tpHills([[-20, 446], [120, 428], [310, 444]], 'sage1', 'a', 6, 2001);
  // the mill: lime-washed walls, a window, and a roof of stone slates
  s += tpShape('M140 664 L140 484 L296 484 L296 664Z', 'lime', 'b', 3.4);
  for (const wy of [520, 590]) s += tpShape(`M246 ${wy} L246 ${wy + 34} L274 ${wy + 34} L274 ${wy}Z`, 'woad', 'a', 2.6) + tpLine(`M260 ${wy} L260 ${wy + 34} M246 ${wy + 17} L274 ${wy + 17}`, 2);
  s += tpShape('M124 490 L170 392 L282 392 L312 490Z', 'slate1', 'a', 3.4);
  for (const y of [424, 458]) s += tpLine(`M${f(170 - (y - 392) * .47)} ${y} L${f(282 + (y - 392) * .31)} ${y}`, 2);
  // the stream, running under the wheel
  s += pth('M92 664 L300 664 L300 742 L92 742Z', tpFill('woad', 'c'), 0, 'none') + tpLine('M92 664 L300 664', 3) + tpLine('M92 664 Q84 700 96 742', 3);
  for (const [x, y] of [[120, 690], [200, 712], [254, 684], [150, 726]]) s += pth(`M${x} ${y} c8 -6 16 -6 24 0 c8 6 16 6 24 0`, 'none', 2.6, TP.woad[1]);
  // the bank the king stands on, and the old paddle, cracked
  s += pth('M-20 664 L92 664 Q84 700 96 742 L-20 742Z', tpFill('sage', 'b'), 0, 'none');
  s += tpShape('M10 728 L66 722 L67 734 L11 740Z', 'walnut1', 'c', 2.4) + tpLine('M34 724 L38 731 L33 738', 1.8);
  // the king: his far hand holds the new paddle to the wheel, his near
  // one swings the mallet (two ways, for the tap)
  const oA = { arms: 'stamp', mouth: 'line', eyes: 'open', lean: 2 }, oB = { arms: 'stamped', mouth: 'smile', lean: 2 }, KX = 54;
  const ph = tpHandAt(KX, GY, kk, K, oA, 1, 'far');
  const WC = [160, 596], wr = 62, pa = Math.atan2(ph[1] - WC[1], ph[0] - WC[0]) * 180 / Math.PI;
  s += `<g class="wheel20">${g(`translate(${WC[0]},${WC[1]})`, tpWaterWheel(wr, pa, 0))}</g>`;
  // the splashes when it turns
  s += `<g class="spl20">${tpShape('M120 664 C112 646 122 636 128 650 C132 634 144 636 140 652 C150 640 158 648 150 664Z', 'snow', 'c', 2)}${tpShape('M196 664 C190 650 200 642 204 654 C210 642 220 648 214 664Z', 'snow', 'c', 2)}</g>`;
  let mill = rct(10, 450, 240, 290, 'transparent', 0, 'none');
  mill += `<g class="ma20">${tpAt(KX, GY, tpPerson(K, Object.assign({ hold: tpMallet() }, oA)), 1, kk)}</g>`;
  mill += `<g class="mb20">${tpAt(KX, GY, tpPerson(K, Object.assign({ hold: g('rotate(80)', tpMallet()) }, oB)), 1, kk)}</g>`;
  s += `<g data-tap="mill20" data-px="150" data-py="470">${mill}</g>`;
  s += tpDivider(300, 712, 370);

  // 2. Growing crops. A field of ripe wheat; the king stands in it to his
  // waist, holding one ear up to his spectacles to look at it closely.
  // A farmhouse on the hill beyond.
  s += tpHills([[300, 446], [450, 428], [600, 442]], 'sage1', 'b', 4, 2002);
  s += tpCottage(392, 470, { k: .46, smoke: true });
  s += pth('M300 560 L600 552 L600 742 L300 742Z', tpFill('weld1', 'a'), 0, 'none') + tpLine('M300 560 L600 552', 3);
  const bands = ['wh20a', 'wh20b', 'wh20c'], band = x => bands[x < 400 ? 0 : x < 500 ? 1 : 2];
  const r = rng(2003);
  const row = (gy, h, x0, step) => {
    let t = '';
    for (let x = x0; x < 588; x += step) t += tpWheat(x + (r() - .5) * 4, gy, h + (r() - .5) * 8, 5 + r() * 6, band(x));
    return t;
  };
  s += row(612, 50, 314, 19) + row(648, 54, 323, 19);
  const oW = { arms: 'show', mouth: 'o', eyes: 'big' };
  s += tpAt(430, GY, tpPerson(K, Object.assign({ hold: g('rotate(-14)', pth('M0 8 L0 -16', 'none', 4.6, TP.ink) + pth('M0 8 L0 -16', 'none', 2, TP.weld[0]) + g('translate(0,-16)', tpWheatEar())) }, oW)), 1, kk);
  s += `<g data-tap="wheat20" data-px="450" data-py="560">${rct(306, 540, 284, 200, 'transparent', 0, 'none')}${row(714, 58, 312, 16)}</g>`;
  s += tpDivider(590, 712, 370);

  // 3. Caring for the forest. Tall old trees, a stump where one was cut,
  // and beside it a young tree just planted; the king kneels to water it
  // from a clay pot.
  for (const [x, h, dye, k] of [[660, 300, 'sage', 'a'], [800, 310, 'sage', 'b'], [736, 240, 'sage1', 'c']]) s += tpTree(x, 640, h, dye, k);
  s += tpHills([[590, 640], [730, 630], [880, 640]], 'sage', 'b', 8, 2004);
  s += tpShape('M610 690 L610 660 C610 650 648 650 648 660 L648 690Z', 'walnut', 'c', 3) + ell(629, 660, 19, 6, tpFill('oat', 'c'), 2.6, TP.ink) + ell(629, 660, 10, 3, 'none', 1.6, TP.inkLight);
  const oP = { arms: 'give', kneel: true, mouth: 'smile', lean: 2 }, PX = 690;
  const pot = tpHandAt(PX, GY, kk, K, oP);
  const tree = [pot[0] + 52, GY + 4];
  let water = rct(600, 440, 270, 300, 'transparent', 0, 'none');
  water += ell(tree[0], tree[1], 30, 8, TP.walnut[0], 2.6, TP.ink);
  water += `<g class="yt20">${g(`translate(${f(tree[0])},${tree[1] - 2})`, tpYoungTree())}</g>`;
  water += tpAt(PX, GY, tpPerson(K, Object.assign({ hold: `<g class="pot20">${g('rotate(16)', tpWaterPot())}</g>` }, oP)), 1, kk);
  // the water from the spout, in drops
  let drops = '';
  for (const [i, dy] of [[0, 10], [1, 26], [2, 42]]) drops += `<g class="${['dr20a', 'dr20b', 'dr20c'][i]}">${ell(tree[0] - 10, pot[1] + 20 + dy, 4.4, 6.4, TP.woad[1], 1.8, TP.ink)}</g>`;
  water += drops;
  s += `<g data-tap="water20" data-px="${f(tree[0])}" data-py="520">${water}</g>`;
  s += tpDivider(870, 712, 370);

  // 4. Knowing everyone. Before the town walls, with his tower beyond, the
  // king shakes hands with a farmer, and behind them a crowd of the people
  // he knows waves: the baker, the woman who mends fences, the mason, a
  // sailor from his ship, and a child.
  s += g('translate(1120,604) scale(.56)', tpTallTower(0, 0, { id: 'p5c20t' }));
  s += tpWall(870, 1220, 520, 600) + tpHills([[870, 604], [1040, 598], [1220, 604]], 'sage', 'b', 6, 2005);
  const crowd = (alt) => {
    let t = '';
    const who = [[1186, 676, TP_MASON, 'wave', 'wave2', .52], [1132, 668, TP_SAILORS[1], 'down', 'wave', .52], [1168, 694, TP_BAKER, 'give', 'wave', .56], [1094, 690, TP_WOMAN, 'wave2', 'wave', .56], [1050, 712, TP_CHILD, 'wave', 'wave2', .6]];
    for (const [x, gy, sp, a, b, k] of who) t += tpAt(x, gy, tpPerson(sp, { arms: alt ? b : a, mouth: 'smile' }), -1, k);
    return t;
  };
  const oK = { arms: 'give', mouth: 'smile', stride: .3 }, oF = { arms: 'give', mouth: 'smile', stride: .3 };
  const hk = tpHandAt(0, 0, kk, K, oK), hf = tpHandAt(0, 0, kk, TP_FOLK[2], oF, -1);
  // stand them so their hands meet
  const KX4 = 930, FX = KX4 + hk[0] - hf[0] + 2;
  let hello = rct(900, 450, 300, 290, 'transparent', 0, 'none');
  hello += `<g class="ca20">${crowd(false)}</g><g class="cb20">${crowd(true)}</g>`;
  hello += tpAt(FX, GY, tpPerson(TP_FOLK[2], oF), -1, kk) + tpAt(KX4, GY, tpPerson(K, oK), 1, kk);
  s += `<g data-tap="hello20" data-px="1040" data-py="500">${hello}</g>`;
  // the robin, on the ridge of the mill's roof
  s += tpRobin(258, 392 - 22 * .6, .6, true);
  return s + tpBorder('books', tpSunAt(20));
}
function tapMill20(c) {
  c.once(c.el.closest('svg'), 'tonking20', 3800);
  c.pop(120, 470, 'tonk, tonk!', 28, 200);
  c.pop(200, 520, 'splish, splosh!', 26, 1900);
}
function tapWheat20(c) {
  c.once(c.el.closest('svg'), 'breeze20', 2600);
  c.pop(446, 520, 'whoosh…', 28, 100);
}
function tapWater20(c) {
  c.once(c.el.closest('svg'), 'watering20', 3000);
  c.pop(760, 500, 'drip, drip!', 26, 200);
}
function tapHello20(c) {
  c.once(c.el.closest('svg'), 'hello20', 2600);
  c.pop(1050, 470, 'hello, Your Majesty!', 24, 100);
}

// Beside page 20: what he knew, in four little pictures round the king,
// each with an arrow in to him: machines (two cogs), crops (ears of
// wheat), forests (a tree and a young one) and everyone (a ring of
// friends holding hands). All four together: the wisest of all.
function p5Vig20() {
  let s = vigSheet('What He Knew', 520, 30);
  // the old king, in the middle: a long white beard, spectacles and his
  // gold crown, in a round frame
  const KX = 300, KY = 252;
  s += circ(KX, KY, 54, '#f7edd3', 1.4, SEPIA) + circ(KX, KY, 49, 'none', 3, '#d4a22a') + circ(KX, KY, 54, 'none', 1.4, SEPIA);
  s += circ(KX, KY + 2, 22, '#e8c9a0', 1.6, SEPIA);
  s += pth(`M${KX - 18} ${KY + 4} C${KX - 22} ${KY + 34} ${KX - 6} ${KY + 46} ${KX} ${KY + 48} C${KX + 6} ${KY + 46} ${KX + 22} ${KY + 34} ${KX + 18} ${KY + 4} C${KX + 10} ${KY + 14} ${KX - 10} ${KY + 14} ${KX - 18} ${KY + 4}Z`, '#f4f1ea', 1.4, SEPIA);
  s += pth(`M${KX - 8} ${KY + 12} Q${KX} ${KY + 9} ${KX + 8} ${KY + 12}`, 'none', 1.4, SEPIA);
  for (const sx of [-1, 1]) s += circ(KX + sx * 8, KY - 2, 6.4, 'rgba(255,255,255,.5)', 1.4, SEPIA) + circ(KX + sx * 8, KY - 2, 1.6, SEPIA, 0, 'none');
  s += ln(KX - 2, KY - 2, KX + 2, KY - 2, SEPIA, 1.4);
  s += pth(`M${KX - 22} ${KY} C${KX - 24} ${KY - 20} ${KX - 12} ${KY - 22} ${KX} ${KY - 22} C${KX + 12} ${KY - 22} ${KX + 24} ${KY - 20} ${KX + 22} ${KY}`, 'none', 4, '#e9e6de');
  s += crown(KX, KY - 30, .26);
  s += note(KX, KY + 88, 'the wisest', 24, 'middle') + note(KX, KY + 114, 'of all', 24, 'middle');

  // machines: two cogs, their teeth meshing
  s += g('translate(106,160)', cog(28, 12, WOOD)) + g('translate(150,192)', g('rotate(15)', cog(16, 8, WOOD)));
  s += note(128, 250, 'machines', 22, 'middle');
  // crops: three ears of wheat
  let wheat = '';
  for (const [x, h, lean] of [[-16, 66, -22], [-8, 76, -11], [0, 84, 0], [8, 76, 11], [16, 66, 22]]) wheat += wheatStalk(x, 0, h, lean);
  s += g('translate(472,226) scale(1.4)', wheat);
  s += note(472, 250, 'crops', 22, 'middle');
  // forests: a grown tree and a young one
  s += leafyTree(104, 420, 96, 2011, 'summer') + sapling(178, 420, 30);
  s += ln(66, 420, 196, 420, SEPIA, 1.4);
  s += note(128, 452, 'forests', 22, 'middle');
  // everyone: a ring of friends holding hands, seen from in front, the
  // ones at the back of the ring a little higher and smaller
  const ring = [];
  for (let i = 0; i < 7; i++) {
    const a = Math.PI / 2 + i * Math.PI * 2 / 7;
    ring.push([472 + Math.cos(a) * 58, 404 + Math.sin(a) * 16, a]);
  }
  const cols = ['#b03a2c', '#2d5a87', '#d4a22a', '#62804a', '#d9806b', '#7da2c5', '#a87d53'];
  const byDepth = ring.map((p, i) => [p, i]).sort((u, v) => u[0][1] - v[0][1]);
  let hands = '';
  for (let i = 0; i < 7; i++) {
    const [x0, y0] = ring[i], [x1, y1] = ring[(i + 1) % 7], h0 = 46 + (y0 - 388) * .5, h1 = 46 + (y1 - 388) * .5;
    hands += ln(x0, y0 - h0 * .56, x1, y1 - h1 * .56, SEPIA, 1.8);
  }
  s += hands;
  for (const [[x, y], i] of byDepth) {
    const h = 46 + (y - 388) * .5;
    s += ln(x - h * .07, y - h * .36, x - h * .09, y, SEPIA, 2) + ln(x + h * .07, y - h * .36, x + h * .09, y, SEPIA, 2);
    s += pth(`M${f(x - h * .12)} ${f(y - h * .7)} L${f(x + h * .12)} ${f(y - h * .7)} L${f(x + h * .17)} ${f(y - h * .32)} L${f(x - h * .17)} ${f(y - h * .32)}Z`, cols[i], 1.3, SEPIA);
    s += circ(x, y - h * .82, h * .13, '#e8c9a0', 1.3, SEPIA);
  }
  s += note(472, 452, 'everyone', 22, 'middle');

  // the arrows, from each in to the king
  for (const [x0, y0, x1, y1] of [[178, 196, 238, 226], [418, 196, 362, 226], [190, 372, 246, 300], [398, 352, 354, 300]]) s += arrow(x0, y0, x1, y1, 2);
  return s;
}

/* ---------- page 21 ---------- */

// The wise old neighbour, with her white hair under a white kerchief and
// a stick to walk with; and a lord, in his red tunic and a pale fur cape,
// with the little flag of his lands.
const TP_GRANNY = { H: 172, skin: TP_SKIN[0], hair: 'snow1', tunic: 'sage1', k: 'b', hose: 'walnut', gown: true, kerchief: 'snow', trim: 'madder1' };
const TP_LORD = { H: 204, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'madder', k: 'a', trim: 'weld', hose: 'walnut', fur: 'snow1' };

// A big red question mark, as Part Two draws them, with a pale halo so it
// reads over the picture.
function tpQuery(x, y, size = 54) {
  return `<text x="${f(x)}" y="${f(y)}" font-family="${HAND}" font-size="${size}" font-weight="bold" fill="${TP.madder[0]}" paint-order="stroke" stroke="${TP.snow[0]}" stroke-width="7" stroke-linejoin="round" text-anchor="middle">?</text>`;
}
// A golden arrow, woven: a curving shaft from (x0, y0) to (x1, y1), bowed
// up by bend, and a head at the end.
function tpGoldArrow(x0, y0, x1, y1, bend = 30) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - bend, a = Math.atan2(y1 - my, x1 - mx);
  const hx = x1 - Math.cos(a) * 18, hy = y1 - Math.sin(a) * 18;
  let s = tpLimb(`M${f(x0)} ${f(y0)} Q${f(mx)} ${f(my)} ${f(hx)} ${f(hy)}`, 7, 'weld');
  const p = (d, w) => [x1 - Math.cos(a) * d - Math.sin(a) * w, y1 - Math.sin(a) * d + Math.cos(a) * w];
  const [ax, ay] = p(24, 14), [bx, by] = p(24, -14);
  return s + tpShape(`M${f(x1)} ${f(y1)} L${f(ax)} ${f(ay)} L${f(bx)} ${f(by)}Z`, 'weld', 'c', 3);
}
// A question written down: a little square of parchment with a red
// question mark on it. Centred on (0,0).
function tpQuestionNote() {
  return tpShape('M-15 -18 L15 -18 L15 18 L-15 18Z', 'snow', 'a', 2.6) + tpQuery(0, 12, 30);
}
// The answer: a rolled scroll, tied with a red ribbon. Centred on (0,0).
function tpScroll() {
  return tpShape('M-22 -9 L22 -9 L22 9 L-22 9Z', 'oat', 'a', 2.6) + ell(-22, 0, 5, 9, tpFill('oat1', 'c'), 2.4, TP.ink) + ell(22, 0, 5, 9, tpFill('oat1', 'c'), 2.4, TP.ink) +
    tpShape('M-4 -9 L4 -9 L4 9 L-4 9Z', 'madder', 'c', 2) + tpShape('M-2 9 L-8 20 L-1 16 L2 21 L4 9Z', 'madder', 'c', 1.6);
}

// Up the golden chain. A farmer whose field is full of puddles has a
// question nobody near him can answer. He takes it to the wise old woman
// next door; she points him on up the hill, to the lord; and the lord
// points up at the tower, where the old king stands at the window with
// the answer. Golden arrows with red question marks show the way it goes
// up, as in Part Two. Tap the farmer: his question goes up the line, from
// hand to hand, to the king; the king thinks, and his answer comes all
// the way back down to the farmer.
function p5Page21() {
  let s = tpGround();
  s += tpCloud(180, 120, 140, 'snow') + tpCloud(560, 100, 120, 'snow') + tpCloud(760, 170, 100, 'snow');
  for (const [x, y, w] of [[380, 190, 14], [410, 208, 11], [640, 230, 12]]) s += tpLine(`M${x - w} ${y} Q${x - w / 2} ${y - w * .7} ${x} ${y} Q${x + w / 2} ${y - w * .7} ${x + w} ${y}`, 2.6);
  // the far hills, and the hill the people stand on, rising to the town
  s += tpHills([[-20, 430], [240, 400], [520, 426], [820, 404], [1220, 416]], 'sage1', 'a', 0, 2101);
  s += tpHills([[-20, 640], [200, 622], [440, 566], [660, 520], [860, 498], [1220, 492]], 'sage', 'b', 12, 2102);
  // the road up the hill
  s += tpLimb('M-20 742 C80 736 170 730 230 718 C330 696 400 668 480 650 C580 626 670 592 770 572 C830 560 870 552 900 548', 30, 'oat1');

  // the town on the hilltop: its walls, and the king's tower inside them,
  // finished now, with the king at the window. Inside: his shelves of
  // books, and the king, seen from the waist up behind the sill, holding
  // out his answer
  const TX = 1030, TG = 552, TK = .68, K = TP_KING3_OLD, oK = { arms: 'give', mouth: 'smile', stride: .2 }, kk = .8;
  const FL = P5T.a0, KX = 12, KF = FL + 70;
  let inside = '';
  for (const [k, y] of [[0, FL - 104], [1, FL - 70]]) inside += tpBookRow(-P5T.aw, P5T.aw, y, 28, 2110 + k) + tpShape(`M${-P5T.aw} ${y} L${P5T.aw} ${y} L${P5T.aw} ${y + 6} L${-P5T.aw} ${y + 6}Z`, 'walnut1', 'a', 2);
  inside += tpAt(KX, KF, tpPerson(K, oK), -1, kk);
  s += g(`translate(${TX},${TG}) scale(${TK})`, tpTallTower(0, 0, { id: 'p5c21t', inside }));
  s += tpWall(860, 1220, 470, 552);
  const kh = tpHandAt(KX, KF, kk, K, oK, -1), P3 = [TX + kh[0] * TK, TG + kh[1] * TK];

  // the farmer's field at the bottom of the hill, its furrows full of
  // puddles after the rain
  s += tpField([[-20, 590], [190, 576], [226, 660], [-20, 676]], 'walnut1', 'a', 5);
  for (const [x, y, w] of [[34, 624, 28], [130, 610, 22], [84, 652, 32], [176, 638, 16]]) s += ell(x, y, w, 6, tpFill('woad1', 'c'), 2.2, TP.ink);
  // the wise neighbour's cottage, just below the road beside her
  s += tpCottage(626, 716, { k: .5, smoke: true });

  // the people: the farmer, holding out his question; the old woman,
  // pointing on up the hill; the lord, with his flag, pointing up at the
  // tower
  const F = TP_FOLK[2], oF = { arms: 'give', mouth: 'line', eyes: 'big', stride: .3 }, FX = 140, FY = 726, FK = .7;
  const N = TP_GRANNY, oN = { arms: 'point', mouth: 'o', stride: .2, farHold: tpLimb('M0 -8 L3 46', 4, 'walnut') }, NX = 456, NY = 652, NK = .7;
  // the lord's flag on a tall staff, so it flies above his head
  const L = TP_LORD, oL = { arms: 'skyward', mouth: 'smile', stride: .3, farHold: g('translate(0,-52)', tpFlag('madder', 'star', -1)) + tpLimb('M0 -16 L0 40', 4.4, 'walnut1') }, LX = 766, LY = 570, LK = .7;
  s += tpAt(NX, NY, tpPerson(N, oN), 1, NK) + tpAt(LX, LY, tpPerson(L, oL), 1, LK);
  const P0 = tpHandAt(FX, FY, FK, F, oF), P1 = tpHandAt(NX, NY, NK, N, oN), P2 = tpHandAt(LX, LY, LK, L, oL);
  // the way the question goes: golden arrows up the hill, each with a
  // red question mark
  s += tpGoldArrow(214, 584, 420, 546, 40) + tpQuery(316, 512);
  s += tpGoldArrow(526, 506, 700, 448, 34) + tpQuery(612, 428);
  s += tpGoldArrow(846, 398, 952, 258, 40) + tpQuery(872, 294);

  // the farmer (tap him), with his question; and the answer, in the
  // king's hand
  const d = (p, q) => `${f(q[0] - p[0])}px, ${f(q[1] - p[1])}px`;
  let ask = rct(FX - 70, FY - 170, 150, 180, 'transparent', 0, 'none') + tpAt(FX, FY, tpPerson(F, oF), 1, FK);
  ask += `<g class="q21" style="--q1: translate(${d(P0, P1)}); --q2: translate(${d(P0, P2)}); --q3: translate(${d(P0, P3)})">${g(`translate(${f(P0[0] + 6)},${f(P0[1] - 8)})`, tpQuestionNote())}</g>`;
  s += `<g data-tap="ask21" data-px="${FX}" data-py="${FY - 150}">${ask}</g>`;
  s += `<g class="a21" style="--a2: translate(${d(P3, P2)}); --a1: translate(${d(P3, P1)}); --a0: translate(${d(P3, P0)})">${g(`translate(${f(P3[0] - 4)},${f(P3[1] + 2)}) rotate(-20) scale(.8)`, tpScroll())}</g>`;
  // the robin, on the ridge of the old woman's cottage
  s += tpRobin(612, 716 - 128 * .5 - 22 * .58, .58, false);
  return s + tpBorder('chain', tpSunAt(21));
}
function tapAsk21(c) {
  c.once(c.el.closest('svg'), 'asking21', 7200);
  c.pop(900, 170, 'hmm…', 28, 3000);
  c.pop(150, 540, 'thank you!', 28, 6600);
}
