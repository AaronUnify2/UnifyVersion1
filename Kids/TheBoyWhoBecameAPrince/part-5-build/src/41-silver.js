/* =====================================================================
   PART FIVE: THE SECOND KING, GOING ON (pages 18 and 19)
   Silver found deep in the quarry, and the smiths who make it into the
   kingdom's first coins.
   ===================================================================== */

// Fed all year now, the raiders are no longer thin, though they still
// wear their furs and their old ragged tunics.
const TP_DIGGERS = TP_RAIDERS.map(sp => Object.assign({}, sp, { thin: false }));
// The smiths: leather aprons and rolled-up sleeves. One works the bellows,
// the other (older, with a long grey beard) the hammer.
const TP_SMITHS = [
  { H: 204, skin: TP_SKIN[2], hair: 'walnut', beard: 'short', tunic: 'woad1', k: 'a', hose: 'walnut', sleeves: 'rolled', apron: 'walnut' },
  { H: 212, skin: TP_SKIN[0], hair: 'snow1', beard: 'long', tunic: 'sage1', k: 'b', hose: 'oat1', sleeves: 'rolled', apron: 'walnut1', cap: 'madder' }
];

/* ---------- tools, rock and silver ---------- */

// A four-pointed sparkle, for something that glitters. Centre (x, y).
function tpSpark(x, y, r, dye = 'snow') {
  const q = r * .28;
  return tpShape(`M${f(x)} ${f(y - r)} L${f(x + q)} ${f(y - q)} L${f(x + r)} ${f(y)} L${f(x + q)} ${f(y + q)} L${f(x)} ${f(y + r)} L${f(x - q)} ${f(y + q)} L${f(x - r)} ${f(y)} L${f(x - q)} ${f(y - q)}Z`, dye, 'c', 1.8);
}
// A rough lump of rock. Centre (x, y), w wide.
function tpRock(x, y, w, dye = 'oat1', k = 'b') {
  const h = w * .7;
  return tpShape(`M${f(x - w / 2)} ${f(y + h / 2)} L${f(x - w * .44)} ${f(y - h * .1)} L${f(x - w * .16)} ${f(y - h / 2)} L${f(x + w * .3)} ${f(y - h * .42)} L${f(x + w / 2)} ${f(y + h * .04)} L${f(x + w * .44)} ${f(y + h / 2)}Z`, dye, k, 2.6);
}
// A lump of ore: rock with streaks of silver in it. Centre (0,0), w wide.
function tpOre(w = 44) {
  const k = w / 44, P = pts => 'M' + pts.map(([x, y]) => `${f(x * k)} ${f(y * k)}`).join(' L') + 'Z';
  return tpShape(P([[-22, 8], [-18, -10], [-6, -18], [10, -16], [22, -4], [18, 12], [-6, 16]]), 'walnut1', 'b', 3) +
    tpShape(P([[-15, 2], [-3, -12], [7, -10], [-7, 6]]), 'snow', 'c', 2) + tpShape(P([[3, 8], [13, -2], [16, 3], [8, 11]]), 'snow', 'c', 2);
}
// A pick: the handle from the hand at (0,0) up to an iron head that is
// pointed at both ends. len: the handle's length.
function tpPickaxe(len = 66) {
  return tpLimb(`M0 10 L0 ${-len}`, 4, 'walnut1') +
    tpShape(`M-32 ${-len + 10} Q0 ${-len - 14} 32 ${-len + 10} L27 ${-len + 13} Q0 ${-len - 3} -27 ${-len + 13}Z`, 'snow1', 'c', 2.6);
}
// A smith's hammer: the handle from the hand at (0,0) up to the iron head.
function tpSmithHammer(len = 56) {
  return tpLimb(`M0 8 L0 ${-len}`, 5, 'walnut1') + tpShape(`M-18 ${-len - 16} L18 ${-len - 16} L18 ${-len + 2} L-18 ${-len + 2}Z`, 'snow1', 'a', 3);
}
// The rotation that points a tool drawn upwards from the hand at hand
// towards target (both in the picture), for a person facing right with
// lean (degrees). Returns [degrees, length in the person's own size].
function tpAim(hand, target, k, lean = 0) {
  const vx = target[0] - hand[0], vy = target[1] - hand[1];
  return [Math.atan2(vx, -vy) * 180 / Math.PI - lean, Math.hypot(vx, vy) / k];
}
// A wheelbarrow heaped with rock, going right: the ends of its handles at
// (0, -h), where the hands hold them, and the ground at y 0.
function tpBarrow(h = 54) {
  let s = tpLimb(`M0 ${-h} L84 -44`, 5, 'walnut') + tpLimb('M62 -44 L56 0', 5, 'walnut');
  for (const [x, y, w, dye] of [[66, -90, 32, 'oat1'], [98, -96, 36, 'walnut1'], [132, -92, 30, 'oat'], [82, -108, 28, 'oat'], [116, -114, 30, 'oat1']]) s += tpRock(x, y, w, dye);
  s += tpShape('M40 -86 L178 -94 L160 -42 L62 -38Z', 'walnut1', 'a', 3) + tpLine('M50 -64 L168 -68', 2);
  s += circ(156, -22, 22, TP.walnut[1], 3, TP.ink);
  for (const a of [0, 60, 120]) {
    const c = Math.cos(a * Math.PI / 180) * 18, d = Math.sin(a * Math.PI / 180) * 18;
    s += ln(156 - c, -22 - d, 156 + c, -22 + d, TP.ink, 2.4);
  }
  return s + circ(156, -22, 4, TP.walnut[0], 2, TP.ink);
}
// A face of quarried rock between two lines of points (top and bot, left
// to right, at the same xs), laid in layers like a cake, with chisel marks.
function tpFace(top, bot, seed) {
  const at = t => top.map(([x, y], i) => [x, y + (bot[i][1] - y) * t]);
  const band = (a, b) => smooth(at(a)) + ' ' + smooth(at(b).reverse()).replace('M', 'L') + 'Z';
  let s = pth(band(0, 1), tpFill('oat1', 'a'), 0, 'none');
  s += pth(band(.34, .56), tpFill('walnut1', 'b'), 0, 'none') + pth(band(.74, .84), tpFill('oat', 'c'), 0, 'none');
  for (const t of [.34, .56, .74, .84]) s += pth(smooth(at(t)), 'none', 1.8, TP.inkLight);
  // chisel marks, in little pairs
  const r = rng(seed), x0 = top[0][0], x1 = top[top.length - 1][0];
  for (let i = 0; i < 26; i++) {
    const x = x0 + r() * (x1 - x0), t = .08 + r() * .84, y = yOn(top, x) + (yOn(bot, x) - yOn(top, x)) * t;
    s += pth(`M${f(x)} ${f(y)} l6 -8 M${f(x + 6)} ${f(y + 2)} l6 -8`, 'none', 1.8, TP.inkLight);
  }
  return s;
}

/* ---------- page 18 ---------- */

// Deep in the king's quarry: rock faces in steps all round, a tunnel going
// into the hill, and the raiders, fed and working now, crowding round the
// youngest, who holds up a lump of rock that glitters: silver! Over on the
// right another is still swinging his pick at the rock.
function p5Page8() {
  let s = tpGround();
  s += tpCloud(250, 108, 150, 'snow') + tpCloud(780, 96, 120, 'snow');
  // the grass at the top of the quarry, with trees along its edge
  const rim = [[-20, 176], [180, 164], [400, 178], [620, 166], [860, 176], [1060, 162], [1220, 170]];
  s += tpTree(130, 172, 100, 'sage', 'a') + tpTree(900, 178, 80, 'sage1', 'b');
  s += tpAt(510, 152, tpLion({ pose: 'head', eyes: 'one' }), 1, .56);
  s += tpHills(rim, 'sage', 'b', 0, 81);
  // the rock faces, in three steps, each with a ledge along its foot
  const xs = [-20, 180, 400, 620, 860, 1060, 1220];
  const line = (ys) => xs.map((x, i) => [x, ys[i]]);
  const bots = [line([292, 286, 296, 288, 296, 284, 290]), line([440, 434, 444, 436, 442, 432, 438]), line([610, 606, 612, 606, 610, 604, 608])];
  const tops = [rim.map(([x, y]) => [x, y + 16]), bots[0].map(([x, y]) => [x, y + 22]), bots[1].map(([x, y]) => [x, y + 22])];
  for (let i = 0; i < 3; i++) {
    s += tpFace(tops[i], bots[i], 82 + i);
    if (i < 2) s += pth(smooth(bots[i]) + ' ' + smooth(tops[i + 1].slice().reverse()).replace('M', 'L') + 'Z', tpFill('oat', 'c'), 0, 'none');
    s += tpLine(smooth(tops[i]), 3) + tpLine(smooth(bots[i]), 3);
  }
  // a ladder up to the next ledge, and a digger far off up there
  s += tpLadder(352, 606, 340, 452);
  s += tpAt(700, 448, tpPerson(TP_FOLK[2], { arms: 'pick', stride: .5, hold: g('rotate(-38)', tpPickaxe(66)) }), 1, .42);
  s += tpBlock(742, 422, 34, 26, 'oat') + tpBlock(778, 428, 28, 20, 'oat1');
  // the tunnel into the hill, propped with timber, a lantern inside
  s += tpShape('M86 610 L86 500 Q150 470 214 500 L214 610Z', 'walnut', 'c', 3);
  s += tpLimb('M150 504 L150 526', 2, 'walnut') + tpShape('M138 528 L162 528 L158 562 L142 562Z', 'weld1', 'c', 2.4) +
    tpShape('M150 554 C144 548 146 540 150 534 C154 540 156 548 150 554Z', 'madder', 'c', 1.6) + tpShape('M134 530 L150 518 L166 530Z', 'walnut', 'c', 2.2);
  s += tpLimb('M94 612 L94 490', 12, 'walnut1') + tpLimb('M206 612 L206 490', 12, 'walnut1') + tpLimb('M76 488 L224 488', 12, 'walnut1');
  // the floor of the quarry, with chips of stone
  s += pth('M0 608 L1200 608 L1200 742 L0 742Z', tpFill('oat', 'b'), 0, 'none') + tpLine('M0 608 L1200 608', 3.2);
  const r = rng(88);
  for (let i = 0; i < 16; i++) s += tpRock(30 + r() * 1140, 636 + r() * 96, 10 + r() * 10, r() < .5 ? 'oat1' : 'walnut1');
  // a great buttress of rock on the right, being dug away
  const edge = [[1200, 196], [1150, 206], [1108, 244], [1084, 312], [1066, 396], [1054, 470], [1046, 560], [1040, 650], [1036, 742]];
  const eX = y => { for (let i = 1; i < edge.length; i++) if (y <= edge[i][1]) { const [x0, y0] = edge[i - 1], [x1, y1] = edge[i]; return x0 + (x1 - x0) * (y - y0) / (y1 - y0); } return edge[edge.length - 1][0]; };
  const bD = 'M' + edge.map(([x, y]) => `${x} ${y}`).join(' L') + ' L1200 742Z';
  s += pth(bD, tpFill('oat1', 'b'), 0, 'none');
  for (const [y0, y1, dye] of [[300, 360, 'walnut1'], [480, 520, 'oat'], [620, 690, 'walnut1']]) {
    s += pth(`M${f(eX(y0))} ${y0} L1200 ${y0 - 14} L1200 ${y1 - 14} L${f(eX(y1))} ${y1}Z`, tpFill(dye, 'a'), 0, 'none') +
      pth(`M${f(eX(y0))} ${y0} L1200 ${y0 - 14} M${f(eX(y1))} ${y1} L1200 ${y1 - 14}`, 'none', 1.8, TP.inkLight);
  }
  s += tpLine('M' + edge.map(([x, y]) => `${x} ${y}`).join(' L'), 3.6);
  // the barrow, just out of the tunnel, its digger stopped to stare
  const B = TP_DIGGERS[4], bk = .74, bo = { arms: 'push', stride: .7, eyes: 'big', mouth: 'o', lean: 4 };
  const bh = tpBodyPoint(196, 704, bk, B, bo, tpArms(B, 'push').near.slice(2));
  s += g(`translate(${f(bh[0])},704)`, tpBarrow(704 - bh[1]));
  s += tpAt(196, 704, tpPerson(B, bo), 1, bk);
  // the crowd round the find: one pointing at it, his pick in his other
  // hand; the youngest holding it high; one reaching to touch it
  s += tpAt(448, 712, tpPerson(TP_DIGGERS[2], { arms: 'point', lean: 6, eyes: 'big', mouth: 'o' }), 1, .78);
  const Y = TP_DIGGERS[3], yk = .9, yo = { arms: 'show', eyes: 'big', mouth: 'smile', stride: .5 };
  const sparks = tpSpark(-40, -34, 15) + tpSpark(34, -44, 12) + tpSpark(46, 8, 9) + tpSpark(-44, 14, 8);
  s += `<g data-tap="glint8" data-px="640" data-py="470"><g class="lift8">${tpAt(596, 710, tpPerson(Y, Object.assign({ hold: g('translate(6,-18)', tpOre(72) + `<g class="spark8">${sparks}</g>`) }, yo)), 1, yk)}</g></g>`;
  s += tpAt(752, 712, tpPerson(TP_DIGGERS[1], { arms: 'give', crouch: .2, lean: 8, eyes: 'big', mouth: 'o' }), -1, .8);
  // the digger at the rock face: his pick up, and (when tapped) down on the
  // rock, which cracks to show a shiny vein of silver
  const D = TP_DIGGERS[0], dx = 946, dy = 708, dk = .8, hit = [eX(560) + 2, 560];
  const up = tpAt(dx, dy, tpPerson(D, { arms: 'windup', stride: .6, hold: g('rotate(-58)', tpPickaxe(70)) }), 1, dk);
  const downO = { arms: 'haul', stride: .8, lean: 12 }, dh = tpBodyPoint(dx, dy, dk, D, downO, tpArms(D, 'haul').near.slice(2));
  const [rot, len] = tpAim(dh, [hit[0] + 6, hit[1] - 26], dk, 12);
  const down = tpAt(dx, dy, tpPerson(D, Object.assign({ hold: g(`rotate(${f(rot)})`, tpPickaxe(len)) }, downO)), 1, dk);
  let vein = '';
  vein += tpShape(`M${f(hit[0])} ${hit[1] - 4} C${f(hit[0] + 40)} ${hit[1] - 22} ${f(hit[0] + 80)} ${hit[1] + 12} ${f(hit[0] + 150)} ${hit[1] - 8} L${f(hit[0] + 150)} ${hit[1] + 4} C${f(hit[0] + 80)} ${hit[1] + 26} ${f(hit[0] + 40)} ${hit[1] - 6} ${f(hit[0])} ${hit[1] + 10}Z`, 'snow', 'c', 2.6);
  vein += tpLine(`M${f(hit[0])} ${hit[1] - 6} L${f(hit[0] + 18)} ${hit[1] - 34} L${f(hit[0] + 10)} ${hit[1] - 52} L${f(hit[0] + 30)} ${hit[1] - 78} M${f(hit[0] + 4)} ${hit[1] + 12} L${f(hit[0] + 24)} ${hit[1] + 40} L${f(hit[0] + 14)} ${hit[1] + 64}`, 3);
  vein += tpSpark(hit[0] + 50, hit[1] - 20, 11) + tpSpark(hit[0] + 116, hit[1] - 2, 9) + tpSpark(hit[0] + 84, hit[1] + 34, 7);
  s += `<g data-tap="strike8" data-px="${f(hit[0] + 20)}" data-py="${hit[1] - 60}">${rct(hit[0] - 160, 440, 330, 280, 'transparent', 0, 'none')}` +
    `<g class="vein8">${vein}</g><g class="up8">${up}</g><g class="down8">${down}</g></g>`;
  for (const [x, y, w] of [[1000, 716, 26], [1024, 724, 18], [1060, 712, 20]]) s += tpRock(x, y, w, 'oat1');
  // the robin, on the timber over the tunnel
  s += tpRobin(120, 462, .8, false);
  return s + tpBorder('coins', tpSunAt(8));
}
function tapGlint8(c) {
  c.once(c.el.querySelector('.lift8'), 'glinting8', 1600);
  c.pop(610, 380, 'silver!', 36, 150);
}
function tapStrike8(c) {
  c.once(c.el, 'striking8', 2600);
  c.pop(990, 470, 'tink!', 32, 550);
  c.pop(1090, 420, 'ooh!', 30, 1200);
}

/* ---------- page 19 ---------- */

// A silver coin with the second king's head on it, in profile, crowned
// with his little towers. Centre (0,0), radius r.
const TP_KING2_SILVER = Object.assign({}, TP_KING2, { skin: TP.snow[1], hair: 'woad1', crownDye: 'snow' });
function tpCoin(r) {
  let s = circ(0, 0, r, tpFill('snow', 'c'), 3, TP.ink) + circ(0, 0, r * .84, 'none', 1.8, TP.inkLight, { 'stroke-dasharray': '2 4' });
  // his head and shoulders, cut off along the bottom, as on a coin
  const bust = tpShape('M-30 50 C-30 30 -14 22 0 22 C14 22 30 30 32 50Z', 'woad1', 'b', 3) + tpHead(TP_KING2_SILVER, 0, 0, 24, { mouth: 'smile' });
  return s + g(`translate(${f(-r * .06)},${f(r * .02)}) scale(${f(r / 64)})`, bust);
}
// The aim for a hammer swung down on to a point: the lower end of its head
// meets target. Returns [rotation, handle length], as tpAim does.
function tpAimHammer(hand, target, k, lean = 0) {
  const dx = (target[0] - hand[0]) / k, dy = (target[1] - hand[1]) / k, L = Math.sqrt(Math.max(400, dx * dx + dy * dy - 324));
  return [(Math.atan2(dy, dx) - Math.atan2(-L, 18)) * 180 / Math.PI - lean, L - 7];
}
// A round basket, woven. Foot at (0,0), w wide.
function tpBasket(w = 90) {
  const h = w * .5;
  let s = tpShape(`M${f(-w / 2)} ${f(-h)} L${f(w / 2)} ${f(-h)} L${f(w * .4)} 0 L${f(-w * .4)} 0Z`, 'walnut1', 'c', 3);
  for (let i = 1; i < 4; i++) s += tpLine(`M${f(-w / 2 + w * .025 * i)} ${f(-h + h * i / 4)} L${f(w / 2 - w * .025 * i)} ${f(-h + h * i / 4)}`, 1.6);
  return s + tpLimb(`M${f(-w / 2 - 2)} ${f(-h)} L${f(w / 2 + 2)} ${f(-h)}`, 5, 'walnut');
}

// The smithy: a timber-framed workshop with a great stone furnace roaring
// in the middle. One smith works the bellows; the melted silver runs out
// of the furnace into a stone mould of little round hollows; the other
// smith brings his hammer down on a punch, stamping each disc into a coin
// with the king's head on it. A big carved coin hangs on the wall for
// them to copy.
function p5Page9() {
  let s = tpGround();
  // the back wall: lime-washed panels in a timber frame
  s += rct(0, 58, 1200, 542, tpFill('lime', 'a'), 0, 'none');
  // a window, its shutters open, with the town wall outside
  s += rct(100, 176, 140, 140, 'url(#tp-linen)', 0, 'none') + tpCloud(150, 214, 70, 'snow') + tpWall(100, 240, 276, 316, { mw: 22, gw: 14, mh: 16 });
  s += tpShape('M100 176 L240 176 L240 316 L100 316Z', 'none', 'a', 0.01) + tpLimb('M170 176 L170 316', 6, 'walnut') + tpLimb('M100 246 L240 246', 6, 'walnut');
  s += tpShape('M100 176 L66 186 L66 306 L100 316Z', 'walnut1', 'c', 3) + tpShape('M240 176 L274 186 L274 306 L240 316Z', 'walnut1', 'c', 3);
  s += tpLine('M100 176 L240 176 L240 316 L100 316Z', 4) + tpLimb('M92 318 L248 318', 8, 'walnut');
  for (const x of [28, 300, 660, 1010]) s += tpLimb(`M${x} 58 L${x} 600`, 18, 'walnut');
  s += tpLimb('M0 118 L1200 118', 20, 'walnut') + tpLimb('M0 400 L1200 400', 14, 'walnut');
  for (const [x0, x1] of [[660, 716], [1010, 954], [1010, 1066]]) s += tpLimb(`M${x0} 200 L${x1} 124`, 12, 'walnut');
  // tools on pegs: tongs, a ladle and two hammers
  s += tpLimb('M700 214 L940 214', 8, 'walnut1');
  s += tpLimb('M724 218 L740 330', 4, 'snow1') + tpLimb('M746 218 L730 330', 4, 'snow1') + circ(735, 262, 4, TP.snow[1], 2, TP.ink);
  s += tpLimb('M800 218 L800 300', 4, 'walnut1') + tpShape('M784 300 Q800 330 816 300Z', 'snow1', 'c', 2.6);
  s += g('translate(872,222) rotate(180)', tpSmithHammer(70)) + g('translate(920,222) rotate(180)', tpSmithHammer(56));
  // the big carved coin the smiths copy, hung on its cord
  s += tpLine('M1105 160 L1068 232 M1105 160 L1142 232', 2.4) + circ(1105, 158, 6, TP.walnut[0], 2, TP.ink);
  s += g('translate(1105,290)', tpCoin(62));
  // the floor: flagstones
  s += pth('M0 600 L1200 600 L1200 742 L0 742Z', tpFill('oat1', 'c'), 0, 'none') + tpLine('M0 600 L1200 600', 3.4);
  for (const [y, xs] of [[640, [90, 260, 470, 690, 900, 1110]], [690, [40, 200, 390, 600, 810, 1020]]]) {
    s += pth(`M0 ${y} L1200 ${y + 4}`, 'none', 2, TP.inkLight);
    for (const x of xs) s += pth(`M${x} ${y - 38} L${x - 4} ${y}`, 'none', 2, TP.inkLight);
  }

  // the smith at the bellows, pressing down; the bellows blow into the
  // side of the furnace, through an iron pipe
  const A = TP_SMITHS[0], ak = .82, ao = { arms: 'haul', stride: .7, lean: 8, mouth: 'line' };
  const ah = tpBodyPoint(134, 694, ak, A, ao, tpArms(A, 'haul').near.slice(2));
  const hx = 334, bx = ah[0] - 4, ty = ah[1] + 6;
  let bel = tpLimb(`M${f(bx + 22)} 646 L${f(bx + 18)} 680 M${hx - 40} 628 L${hx - 36} 680`, 7, 'walnut');
  bel += tpLimb(`M${hx - 10} 612 L${hx + 40} 610`, 8, 'snow1');
  const fold = t => `M${f(bx + (hx - bx) * t)} ${f(ty + 6 + (606 - ty - 6) * t)} L${f(bx + (hx - bx) * t)} ${f(642 + (618 - 642) * t)}`;
  bel += `<g class="bag9">${tpShape(`M${hx - 6} 608 L${f(bx)} ${f(ty + 6)} L${f(bx)} 642 L${hx - 6} 616Z`, 'walnut1', 'b', 3)}${tpLine(fold(.2) + fold(.4) + fold(.6) + fold(.8), 2.2)}</g>`;
  bel += tpLimb(`M${f(bx - 6)} 646 L${hx} 618`, 10, 'walnut');
  bel += `<g class="press9">${tpLimb(`M${f(bx - 6)} ${f(ty)} L${hx} 606`, 10, 'walnut')}</g>`;
  const smith1 = `<g class="smith9">${tpAt(134, 694, tpPerson(A, ao), 1, ak)}</g>`;
  // the furnace: a stone body with a clay dome and a tall chimney, and
  // the fire roaring in its mouth, a pot of silver ore in the heart of it
  let fur = tpStones(446, 514, 58, 340) + tpLine('M446 58 L446 340 M514 58 L514 340', 3.6);
  fur += tpShape('M352 440 C352 380 432 360 446 330 L514 330 C528 360 608 380 608 440Z', 'oat1', 'c', 3.6);
  fur += tpStones(356, 604, 440, 664) + tpLine('M356 664 L356 440 L604 440 L604 664', 3.6);
  const mouth = 'M424 630 L424 572 A56 56 0 0 1 536 572 L536 630Z';
  fur += tpShape(mouth, 'walnut', 'c', 3.6);
  const flames = (k) => tpShape(`M432 624 C424 600 440 584 444 560 C452 578 458 568 462 540 C472 562 478 552 482 526 C490 552 500 556 504 538 C512 560 520 572 516 548 C530 572 538 600 528 624Z`, 'madder', 'c', 2.6) +
    tpShape('M446 622 C440 602 452 594 456 578 C462 592 468 584 472 566 C480 586 488 590 492 574 C500 590 508 604 514 622Z', 'weld', 'c', 2.2) +
    tpShape('M462 622 C460 610 468 604 472 596 C478 606 486 610 494 622Z', 'weld1', 'c', 1.8) + (k ? '' : '');
  fur += `<g class="fire9">${flames()}</g>`;
  fur += `<g class="flare9">${tpShape('M444 560 C436 536 452 520 456 496 C466 516 472 506 478 478 C486 502 494 500 500 488 C506 510 522 520 516 548 C506 530 494 540 486 524 C478 540 466 536 458 552Z', 'weld', 'c', 2.4)}</g>`;
  fur += tpShape('M458 630 L464 604 L498 604 L504 630Z', 'snow1', 'a', 2.6) + ell(481, 604, 17, 4, TP.snow[0], 2, TP.ink);
  for (const x of [436, 452, 510, 526]) fur += circ(x, 624, 7, tpFill('madder', 'a'), 2, TP.ink);
  fur += tpShape('M414 630 L546 630 L548 642 L412 642Z', 'oat', 'b', 3);
  // sparks flying up from the dome
  for (const [x, y, r] of [[420, 330, 8], [552, 312, 7], [600, 352, 6]]) fur += tpSpark(x, y, r, 'weld');
  // the spout, and the silver running from it into the mould
  fur += tpShape('M600 588 L646 598 L646 608 L600 604Z', 'walnut1', 'c', 2.6);
  const melt = tpLimb('M646 603 C652 604 655 612 655 638', 4, 'snow');
  const drops = `<g class="drop9">${ell(654, 618, 5, 7, TP.snow[0], 2, TP.ink)}${ell(654, 600, 4, 6, TP.snow[0], 2, TP.ink)}</g>`;
  s += `<g data-tap="furnace9" data-px="480" data-py="470">${rct(60, 430, 600, 270, 'transparent', 0, 'none')}${bel}${fur}${smith1}${drops}${melt}</g>`;
  // the stone mould on its legs, two discs of silver set already
  s += tpLimb('M640 650 L636 692 M788 650 L792 692', 10, 'oat1');
  s += tpShape('M620 638 L808 638 L808 656 L620 656Z', 'oat', 'a', 3);
  for (const [x, full] of [[655, false], [686, true], [717, true], [748, false], [779, false]]) s += ell(x, 640, 12, 4.5, full ? TP.snow[0] : TP.walnut[0], 2.2, TP.ink);

  // the smith at the punch: his hammer up, and (when tapped) down, clang!
  // A coin pops up from under the punch.
  const B = TP_SMITHS[1], bk = .86, sx = 878, sy = 694, stampO = { arms: 'stamp', stride: .5 }, downO = { arms: 'stamped', stride: .5 };
  const far = tpBodyPoint(sx, sy, bk, B, stampO, tpArms(B, 'stamp').far.slice(2));
  const px = far[0], top = far[1] - 12, block = 632;
  const punch = tpShape(`M${f(px - 6)} ${block} L${f(px - 6)} ${f(top)} L${f(px + 6)} ${f(top)} L${f(px + 6)} ${block}Z`, 'snow1', 'c', 2.6);
  const up = tpAt(sx, sy, tpPerson(B, Object.assign({ hold: g('rotate(-24)', tpSmithHammer(54)), mouth: 'line' }, stampO)), 1, bk);
  const nh = tpBodyPoint(sx, sy, bk, B, downO, tpArms(B, 'stamped').near.slice(2)), [rot, len] = tpAimHammer(nh, [px, top - 2], bk);
  const down = tpAt(sx, sy, tpPerson(B, Object.assign({ hold: g(`rotate(${f(rot)})`, tpSmithHammer(len)), mouth: 'o', eyes: 'shut' }, downO)), 1, bk);
  // the block: a great stump, with finished coins on it
  let anvil = tpShape(`M${f(px - 48)} 698 L${f(px - 40)} ${block} L${f(px + 44)} ${block} L${f(px + 50)} 698Z`, 'walnut1', 'a', 3) + ell(px + 2, block, 42, 7, TP.walnut[1], 3, TP.ink);
  anvil += tpLine(`M${f(px - 30)} ${block + 20} L${f(px - 28)} 690 M${f(px + 28)} ${block + 16} L${f(px + 30)} 688`, 1.8);
  anvil += ell(px, block - 2, 12, 3.5, TP.snow[0], 2, TP.ink) + ell(px + 30, block - 1, 9, 3, TP.snow[0], 2, TP.ink) + ell(px + 30, block - 5, 9, 3, TP.snow[0], 2, TP.ink);
  const coin = `<g class="coin9">${g(`translate(${f(px + 70)},500)`, tpCoin(34))}</g>`;
  s += `<g data-tap="clang9" data-px="${f(px)}" data-py="440">${rct(px - 150, 400, 260, 300, 'transparent', 0, 'none')}<g class="up9">${up}</g><g class="down9">${down}</g>${anvil}${punch}${coin}</g>`;
  // baskets: ore waiting by the bellows, and coins by the block
  let ore = tpBasket(84);
  for (const [x, y] of [[-24, -48], [4, -52], [28, -46], [-8, -64], [16, -66]]) ore += g(`translate(${x},${y})`, tpOre(28));
  s += g('translate(52,706)', ore);
  let coins = '';
  for (const [x, y] of [[-26, -46], [-6, -48], [14, -47], [32, -45], [-16, -56], [6, -58], [24, -55], [-4, -66], [14, -64]]) coins += ell(x, y, 12, 5, TP.snow[0], 2, TP.ink);
  s += g('translate(1090,708)', coins + tpBasket(92));
  // the robin, on the window sill
  s += tpRobin(214, 296, .8, false);
  return s + tpBorder('coins', tpSunAt(9));
}
function tapFurnace9(c) {
  c.once(c.el, 'puffing9', 2600);
  c.pop(300, 520, 'whoosh!', 32);
  c.pop(690, 560, 'drip!', 28, 1500);
}
function tapClang9(c) {
  c.once(c.el, 'clanging9', 2400);
  c.pop(c.el.dataset.px - 160, 560, 'clang!', 36, 480);
  c.pop(+c.el.dataset.px + 130, 430, 'ping!', 28, 1000);
}

/* ---------- the second pictures for pages 18 and 19 ---------- */

// Silver, in ink: a pale grey that shines.
const P5_SILVER = '#e6ebee';
// A little glint of silver: a white four-pointed star.
function p5Glint(x, y, r) { return star4(x, y, r, '#ffffff', { stroke: SEPIA, 'stroke-width': 1.2 }); }

// Beside page 18: a hill cut in half, to show where metal comes from. Grass
// and soil on top, then layer upon layer of rock, and deep inside, a thin
// shiny vein of silver ore, with a miner's tunnel going in to it.
function p5Vig8() {
  let s = vigSheet('Metal Under the Ground', 508, 30);
  const gy = 412, bot = 462;
  const top = `M40 ${gy} L96 ${gy} C150 ${gy} 160 178 300 176 C440 178 450 ${gy} 504 ${gy} L560 ${gy}`;
  // the layers of rock, wavy, one under another, all through the hill
  const wave = (y, seed) => { const r = rng(seed), pts = []; for (let x = 30; x <= 570; x += 60) pts.push([x, y + (r() - .5) * 14]); return pts; };
  const cols = ['#dcc9a4', '#c4a57c', '#d6bf96', '#b39470', '#ccb08a', '#bea07a'], ys = [120, 250, 298, 344, 398, 440, 480];
  let layers = '';
  for (let i = 0; i < cols.length; i++) {
    const a = wave(ys[i], 80 + i), b = wave(ys[i + 1], 81 + i);
    layers += pth(smooth(a) + ' ' + smooth(b.reverse()).replace('M', 'L') + 'Z', cols[i], 0, 'none');
    if (i) layers += pth(smooth(a), 'none', 1.2, SEPIA, { opacity: .55 });
  }
  layers += hatchFill(`M30 120 H570 V480 H30Z`, 'hatch', .18);
  // soil and grass along the top (a wide stroke, half of it inside)
  layers += pth(top, 'none', 46, '#8f6c48') + hatchFill(`M30 120 H570 V480 H30Z`, 'hatch', 0) + pth(top, 'none', 14, '#7f9a4a');
  // the tunnel the miners dug, from the side of the hill in to the silver
  layers += pth('M500 402 C470 398 440 384 404 374', 'none', 22, '#4a3020');
  for (const [x, y] of [[480, 399], [456, 392], [432, 383]]) layers += ln(x, y - 11, x, y + 11, '#b0844f', 3);
  // the vein of silver ore, thin and wavy, deep inside
  layers += pth('M188 378 C228 362 258 386 300 372 C340 358 370 382 406 368 L408 376 C372 392 340 368 300 382 C260 396 230 372 190 386Z', P5_SILVER, 1.8, SEPIA);
  s += `<clipPath id="p5c8hill"><path d="${top} L560 ${bot} L40 ${bot}Z"/></clipPath>` + g('', layers, { 'clip-path': 'url(#p5c8hill)' });
  s += pth(top, 'none', 2.4, SEPIA) + pth(`M40 ${gy} L40 ${bot} M560 ${gy} L560 ${bot}`, 'none', 1.6, SEPIA) + ln(40, bot, 560, bot, SEPIA, 1, { 'stroke-dasharray': '4 6', opacity: .5 });
  for (const [x, y, r] of [[230, 370, 7], [300, 377, 9], [372, 374, 7]]) s += p5Glint(x, y, r);
  // grass tufts and a little tree on top, so you can see it's the outside
  for (const [x, y] of [[70, gy], [140, 370], [170, 290], [250, 186], [356, 188], [428, 262], [450, 330], [540, gy]]) s += pth(`M${x - 4} ${y} l-3 -8 M${x} ${y} l0 -10 M${x + 4} ${y} l3 -8`, 'none', 1.4, '#6f8a3a');
  s += ln(300, 176, 300, 144, '#7a5a3a', 4) + circ(300, 132, 20, '#a6b97c', 1.6, SEPIA) + circ(290, 124, 10, 'none', 1, SEPIA, { opacity: .5 });
  // a miner at the mouth of the tunnel, his pick on his shoulder
  s += p5InkPerson(530, gy, 54, { tunic: '#a6b97c', fur: '#a87d53', pick: true, flip: true });
  // labels
  const label = (x, y, tx, ty, text) => ln(x, y, tx, ty, SEPIA, 1.2) + note(x - 4, y + 7, text, 24, 'end');
  s += label(116, 172, 206, 200, 'grass');
  s += label(116, 232, 188, 252, 'soil');
  s += label(116, 312, 214, 316, 'rock');
  s += label(140, 350, 190, 376, 'silver ore');
  return s;
}

// A coin in ink, with the second king's head on it: crowned with little
// towers, and his square beard. Centre (x, y), radius r.
function p5InkCoin(x, y, r) {
  const k = r / 24;
  let s = circ(0, 0, 24, P5_SILVER, 1.8, SEPIA) + circ(0, 0, 19.5, 'none', 1, SEPIA, { 'stroke-dasharray': '2 3', opacity: .7 });
  s += pth('M-12 18 C-12 10 -6 7 0 7 C6 7 12 10 12 18', '#c9d2d8', 1.2, SEPIA);
  s += circ(0, -1, 8, '#f3efe6', 1.4, SEPIA) + pth('M7.6 -3 L10.6 0 L7.8 1', '#f3efe6', 1.2, SEPIA) + circ(3.4, -2.6, 1, SEPIA, 0, 'none');
  s += pth('M-2 2 L-2 9 L6 9 L7 3 C4 5 1 5 -2 2Z', '#b8c2c9', 1.1, SEPIA);
  s += pth('M-8 -6 L8 -7 L8 -9 L-8 -8Z M-7 -8 L-7 -13 L-4 -13 L-4 -8 M-1.5 -8.5 L-1.5 -14 L1.5 -14 L1.5 -8.5 M4 -9 L4 -13.5 L7 -13.5 L7 -9', '#ffffff', 1.1, SEPIA);
  return g(`translate(${f(x)},${f(y)}) scale(${f(k)})`, s);
}
// Beside page 19: from rock to coin in four steps, round the page like a
// clock: crush the ore, heat it in the furnace, pour the melted silver into
// a mould, and stamp the coin.
function p5Vig9() {
  let s = vigSheet('From Rock to Coin', 509, 30);
  const W = 228, H = 178, boxes = [[42, 88, 'crush the ore'], [330, 88, 'heat it'], [330, 294, 'pour the silver'], [42, 294, 'stamp the coin']];
  boxes.forEach(([x, y, text], i) => {
    s += rct(x, y, W, H, '#f6ead0', 1.6, SEPIA, { rx: 12 }) + tag(x + 20, y + 20, i + 1, 13) + note(x + W / 2, y + H - 14, text, 24, 'middle');
  });
  s += arrow(278, 172, 322, 172, 2.4) + arrow(444, 270, 444, 290, 2.4) + arrow(322, 384, 278, 384, 2.4);
  const ore = (x, y, w) => pth(`M${f(x - w / 2)} ${f(y + w * .3)} L${f(x - w * .4)} ${f(y - w * .2)} L${f(x - w * .05)} ${f(y - w * .4)} L${f(x + w * .4)} ${f(y - w * .25)} L${f(x + w / 2)} ${f(y + w * .3)}Z`, '#9a7a58', 1.6, SEPIA) +
    pth(`M${f(x - w * .2)} ${f(y)} L${f(x)} ${f(y - w * .2)} L${f(x + w * .1)} ${f(y - w * .1)} L${f(x - w * .1)} ${f(y + w * .06)}Z`, P5_SILVER, 1, SEPIA);
  const hammer = (x, y, ang) => g(`translate(${x},${y}) rotate(${ang})`, ln(0, 0, 0, -48, '#8a6038', 4) + rct(-16, -60, 32, 14, '#9aa3a9', 1.6, SEPIA, { rx: 2 }));
  const whoosh = (x, y) => pth(`M${x} ${y} q8 -8 16 0 M${x + 2} ${y + 10} q8 -8 16 0`, 'none', 1.4, SEPIA, { opacity: .7 });
  // 1: a hammer coming down on the ore, on a flat stone; bits flying
  s += pth('M96 222 L104 204 L208 204 L214 222Z', '#cdb68e', 1.6, SEPIA) + ore(156, 190, 40);
  for (const [x, y, w] of [[110, 178, 12], [204, 172, 10], [196, 196, 9], [118, 200, 8]]) s += ore(x, y, w);
  s += hammer(168, 164, -28) + whoosh(120, 100);
  // 2: the furnace, the ore in a pot in the flames, the bellows puffing
  s += pth('M394 214 L394 160 Q444 104 494 160 L494 214Z', '#d9c49a', 1.6, SEPIA) + rct(432, 104, 24, 30, '#d9c49a', 1.6, SEPIA);
  s += pth('M424 214 L424 186 Q444 162 464 186 L464 214Z', '#5c3a1e', 1.4, SEPIA);
  s += pth('M428 212 C424 198 434 192 436 182 C440 192 444 186 446 176 C450 188 456 190 458 182 C462 194 466 202 460 212Z', '#e0803a', 1.2, SEPIA) + pth('M436 212 C434 204 440 200 442 194 C446 202 450 200 452 196 C454 204 456 208 454 212Z', '#f0c040', 1, SEPIA);
  s += pth('M434 214 L437 200 L451 200 L454 214Z', '#9aa3a9', 1.2, SEPIA) + ore(444, 200, 12);
  s += pth('M352 204 L388 196 L388 212 L352 214Z', '#a87d53', 1.4, SEPIA) + ln(388, 204, 400, 202, '#6d777e', 3);
  for (const x of [436, 452]) s += pth(`M${x} 98 q-6 -6 0 -12 q6 -6 0 -12`, 'none', 1.4, SEPIA, { opacity: .6 });
  s += note(522, 141, 'hot!', 24, 'middle');
  // 3: the melted silver poured from the pot into a round mould
  s += pth('M396 420 L400 404 L492 404 L496 420Z', '#cdb68e', 1.6, SEPIA) + ell(446, 404, 22, 5, P5_SILVER, 1.4, SEPIA);
  s += g('translate(468,342) rotate(-58)', pth('M-16 -18 L16 -18 L12 14 L-12 14Z', '#9aa3a9', 1.6, SEPIA) + ell(0, -18, 16, 4, P5_SILVER, 1.2, SEPIA));
  s += pth('M452 344 C446 356 446 380 446 402', 'none', 5, '#e8a34a') + pth('M452 344 C446 356 446 380 446 402', 'none', 3, P5_SILVER);
  s += ln(486, 326, 528, 312, SEPIA, 2.4) + ln(486, 338, 528, 318, SEPIA, 2.4) + p5Glint(474, 404, 7);
  // 4: the hammer on the punch, on a blank disc; a finished coin beside
  s += pth('M96 420 L104 396 L196 396 L204 420Z', '#b0844f', 1.6, SEPIA) + ell(150, 395, 14, 3.5, P5_SILVER, 1.2, SEPIA);
  s += rct(144, 354, 12, 40, '#9aa3a9', 1.4, SEPIA) + hammer(126, 340, 76) + whoosh(100, 318);
  s += p5InkCoin(228, 374, 30) + p5Glint(254, 346, 7);
  return s;
}
