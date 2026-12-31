/* =====================================================================
   PART FIVE: THE SECOND KING, GOING ON (pages 20 and 21)
   The raiders are paid in coins and swap them for grain at the store; then
   everyone uses coins, and a coin goes from hand to hand.
   ===================================================================== */

// The woman who mends the fence on page 21 (and fetches her grain on page
// 20): a long gown, a white kerchief, sleeves rolled up for work.
const TP_WOMAN = { H: 182, skin: TP_SKIN[1], hair: 'walnut', tunic: 'madder1', k: 'b', hose: 'walnut1', gown: true, kerchief: 'snow', trim: 'woad1', sleeves: 'rolled' };
// The baker: round and cheerful, in a white cap and apron.
const TP_BAKER = { H: 194, skin: TP_SKIN[0], hair: 'weld1', tunic: 'oat1', k: 'a', hose: 'woad1', apron: 'snow', cap: 'snow', sleeves: 'rolled' };

/* ---------- things ---------- */

// A coin held up in a hand, seen face on. Centre (x, y).
function tpCoinHeld(x, y, r = 8) {
  return circ(x, y, r, TP.snow[0], 2.4, TP.ink) + circ(x, y, r * .6, 'none', 1.4, TP.inkLight);
}
// A coin lying flat. Centre (x, y).
function tpCoinFlat(x, y, r = 10) {
  return ell(x, y, r, r * .38, TP.snow[0], 2, TP.ink);
}
// A trestle table, its top from x0 to x1 at y top, its feet at gy.
function tpTable(x0, x1, top, gy) {
  let s = '';
  for (const x of [x0 + 22, x1 - 22]) s += tpLimb(`M${x - 16} ${gy} L${x + 12} ${top + 10} M${x + 16} ${gy} L${x - 12} ${top + 10}`, 6, 'walnut');
  return s + tpShape(`M${x0} ${top} L${x1} ${top} L${x1} ${top + 12} L${x0} ${top + 12}Z`, 'walnut1', 'a', 3);
}
// The king's chest of coins, open, heaped with silver. Foot at (x, gy).
function tpChest(x, gy) {
  let s = tpShape(`M${x - 34} ${gy - 30} L${x - 40} ${gy - 66} L${x + 32} ${gy - 66} L${x + 30} ${gy - 30}Z`, 'walnut1', 'b', 3);
  for (const [dx, dy] of [[-18, -32], [-2, -36], [14, -32], [-10, -40], [6, -42]]) s += tpCoinFlat(x + dx, gy + dy, 10);
  s += tpShape(`M${x - 34} ${gy} L${x - 34} ${gy - 32} L${x + 34} ${gy - 32} L${x + 34} ${gy}Z`, 'walnut', 'a', 3);
  return s + tpLimb(`M${x - 34} ${gy - 16} L${x + 34} ${gy - 16}`, 3, 'weld') + tpShape(`M${x - 6} ${gy - 22} L${x + 6} ${gy - 22} L${x + 6} ${gy - 8} L${x - 6} ${gy - 8}Z`, 'weld', 'c', 2);
}
// A round loaf of bread, slashed across the top. Foot at (0,0), w wide.
function tpLoaf(w = 46) {
  const h = w * .56;
  return tpShape(`M${f(-w / 2)} 0 C${f(-w / 2)} ${f(-h * 1.3)} ${f(w / 2)} ${f(-h * 1.3)} ${f(w / 2)} 0Z`, 'weld', 'a', 3) +
    tpLine(`M${f(-w * .24)} ${f(-h * .5)} l${f(w * .12)} ${f(-h * .3)} M${f(-w * .02)} ${f(-h * .62)} l${f(w * .12)} ${f(-h * .3)} M${f(w * .2)} ${f(-h * .5)} l${f(w * .1)} ${f(-h * .26)}`, 2.2);
}
// Steam rising, in two curls. Foot at (x, y).
function tpSteam(x, y, k = 1) {
  return pth(`M${f(x)} ${f(y)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)}`, 'none', 4, TP.snow[0]) +
    pth(`M${f(x)} ${f(y)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)} c${f(-10 * k)} ${f(-12 * k)} ${f(10 * k)} ${f(-22 * k)} 0 ${f(-34 * k)}`, 'none', 1.4, TP.inkLight, { 'stroke-dasharray': '3 5' });
}
// A post-and-rail fence from x0 to x1, standing on gy, h tall. o.gap: the
// x of a gap in the rails (a broken bit, being mended).
function tpFence(x0, x1, gy, h = 56, o = {}) {
  let s = '';
  const posts = [];
  for (let x = x0; x <= x1; x += 70) posts.push(x);
  for (const y of [gy - h * .78, gy - h * .36]) {
    if (o.gap) s += tpLimb(`M${x0} ${f(y)} L${o.gap - 40} ${f(y)} M${o.gap + 40} ${f(y)} L${x1} ${f(y)}`, 7, 'walnut1');
    else s += tpLimb(`M${x0} ${f(y)} L${x1} ${f(y)}`, 7, 'walnut1');
  }
  for (const x of posts) s += tpShape(`M${x - 6} ${gy} L${x - 6} ${gy - h} L${x + 6} ${gy - h - 4} L${x + 6} ${gy}Z`, 'walnut', 'c', 3);
  return s;
}
// A woolly sheep, facing right. Foot at (x, gy).
function tpSheep(x, gy, k = 1, flip = false) {
  let s = tpLimb('M-14 -6 L-14 -26 M12 -6 L12 -26', 4, 'walnut');
  s += tpShape('M-30 -26 C-40 -30 -38 -50 -24 -52 C-20 -64 -2 -66 6 -56 C16 -64 32 -56 30 -44 C40 -38 36 -22 24 -22 C14 -14 -4 -14 -12 -20 C-22 -14 -34 -16 -30 -26Z', 'snow', 'a', 3);
  s += tpShape('M24 -50 C30 -60 46 -58 48 -48 C50 -40 42 -34 34 -36 C28 -38 24 -44 24 -50Z', 'walnut', 'c', 2.6) + circ(40, -48, 2, TP.snow[0], 0, 'none');
  return tpAt(x, gy, s, flip ? -1 : 1, k);
}
// A bread oven: a dome of clay on a stone base, a fire in its mouth.
// Foot at (x, gy).
function tpOven(x, gy) {
  let s = tpStones(x - 64, x + 64, gy - 40, gy) + tpLine(`M${x - 64} ${gy} L${x - 64} ${gy - 40} L${x + 64} ${gy - 40} L${x + 64} ${gy}`, 3);
  s += tpShape(`M${x - 58} ${gy - 40} C${x - 58} ${gy - 120} ${x + 58} ${gy - 120} ${x + 58} ${gy - 40}Z`, 'oat1', 'c', 3.4);
  s += tpShape(`M${x - 20} ${gy - 40} L${x - 20} ${gy - 58} A20 20 0 0 1 ${x + 20} ${gy - 58} L${x + 20} ${gy - 40}Z`, 'walnut', 'c', 3);
  return s + tpShape(`M${x - 14} ${gy - 42} C${x - 12} ${gy - 56} ${x - 4} ${gy - 52} ${x} ${gy - 66} C${x + 4} ${gy - 52} ${x + 12} ${gy - 56} ${x + 14} ${gy - 42}Z`, 'madder', 'c', 2) +
    tpShape(`M${x - 7} ${gy - 42} C${x - 6} ${gy - 50} ${x} ${gy - 48} ${x} ${gy - 56} C${x + 2} ${gy - 48} ${x + 6} ${gy - 50} ${x + 7} ${gy - 42}Z`, 'weld', 'c', 1.6);
}
// Where the near hand is, in the picture, for a person drawn with
// tpAt(x, gy, tpPerson(sp, o), face, k).
function tpHandAt(x, gy, k, sp, o, face = 1, which = 'near') {
  const [px, py] = tpBodyPoint(0, 0, k, sp, o, tpArms(sp, o.arms)[which].slice(2));
  return [x + face * px, gy + py];
}

/* ---------- page 20 ---------- */

// Pay day: out in the country the raiders mend the road, dig a ditch and
// cart stones. At the end of the day the king pays each of them a silver
// coin from his chest, and they take their coins to the store's hatch and
// swap them for sacks of grain. The youngest bites his coin to see if
// it's real; the woman from the next page walks home with a sack too.
function p5Page10() {
  let s = tpGround();
  s += tpCloud(220, 112, 150, 'snow') + tpCloud(640, 96, 120, 'snow');
  s += tpAt(420, 196, tpLion({ pose: 'head' }), 1, .72);
  s += tpHills([[-20, 268], [200, 236], [420, 262], [640, 228], [860, 254], [1080, 232], [1220, 250]], 'sage1', 'a', 10, 101);
  // the country, where they work: a road being mended, a ditch being dug,
  // stones carted in a barrow
  const mid = [[-20, 384], [200, 364], [420, 382], [640, 366], [860, 380], [1220, 370]];
  s += tpHills(mid, 'sage', 'b', 8, 102);
  // the ditch: a dark trench, the dug earth heaped behind it, and the
  // digger standing down in it, so you only see him from the knees up
  const lip = 'C474 416 420 420 360 422 C300 424 262 422 252 412';
  s += tpShape('M268 404 C292 378 350 374 436 398 C380 396 320 398 268 404Z', 'walnut1', 'b', 2.4);
  for (const [cx, cy] of [[300, 392], [338, 384], [380, 388]]) s += ell(cx, cy, 7, 4, TP.walnut[0], 2, TP.ink);
  s += tpShape(`M252 412 C262 400 330 396 400 396 C440 396 470 398 482 406 ${lip}Z`, 'walnut', 'c', 3);
  s += tpShape('M258 410 C282 402 340 400 400 400 C440 400 466 402 476 406 C440 407 380 407 330 409 C300 410 276 411 258 412Z', 'walnut1', 'c', 0.01);
  s += `<clipPath id="p5c10ditch"><path d="M200 300 L540 300 L540 406 L482 406 ${lip} L200 412Z"/></clipPath>`;
  const ditcher = Object.assign({}, TP_DIGGERS[2], { tunic: 'weld1', fur: 'oat1' });
  s += g('', tpAt(380, 452, tpPerson(ditcher, { arms: 'dig', bend: 18, stride: .7, hold: g('translate(22,73) rotate(-17)', tpSpade()) }), 1, .46), { 'clip-path': 'url(#p5c10ditch)' });
  s += tpLine(`M482 406 ${lip}`, 3.2);
  // the road, mended (cobbled) as far as the mender
  s += tpLimb('M-20 470 C120 452 260 448 380 454 C480 458 560 470 700 466', 30, 'walnut1');
  for (let x = -6; x < 160; x += 22) for (const dy of [-8, 6]) s += ell(x + (dy > 0 ? 11 : 0), 462 + dy - x * .07, 9, 5, TP.oat[0], 2, TP.ink);
  const mender = TP_DIGGERS[4], mo = { arms: 'give', crouch: .6, bend: 34, stride: .9 };
  s += tpAt(178, 462, tpPerson(mender, Object.assign({ hold: g('translate(-8,-2)', tpBlock(-14, -10, 28, 18, 'oat')) }, mo)), 1, .5);
  const carter = Object.assign({}, TP_DIGGERS[1], { tunic: 'woad1', hair: 'walnut' }), co = { arms: 'push', stride: .7, lean: 4 };
  const ch = tpHandAt(560, 470, .5, carter, co);
  s += g(`translate(${f(ch[0])},470) scale(.68)`, tpBarrow((470 - ch[1]) / .68)) + tpAt(560, 470, tpPerson(carter, co), 1, .5);
  // the ground near at hand
  s += tpHills([[-20, 548], [300, 536], [640, 548], [900, 540], [1220, 546]], 'sage1', 'a', 14, 103);
  // the store, with a hatch in its wall; the storekeeper inside, a sack
  // pushed out on to the ledge
  s += tpStore(790, 704, 330, { hoist: false, beam: false });
  const hatch = 'M1000 574 L1084 574 L1084 634 L1000 634Z';
  s += `<clipPath id="p5c10hatch"><path d="${hatch}"/></clipPath>` + tpShape(hatch, 'walnut', 'c', 0.01);
  s += g('', tpAt(1032, 704, tpPerson(TP_FOLK[1], { arms: 'give', mouth: 'smile' }), 1, .72), { 'clip-path': 'url(#p5c10hatch)' });
  s += tpLine(hatch, 3.6) + tpShape('M996 574 L1088 574 L1098 548 L1006 548Z', 'walnut1', 'b', 3) + tpLimb('M1090 556 L1084 574', 3, 'walnut');
  s += tpShape('M990 634 L1094 634 L1098 646 L986 646Z', 'walnut1', 'c', 3);
  const sack = `<g class="sack10">${tpAt(1058, 636, tpSack(42, 50, 'oat'), 1, .9)}</g>`;
  // the raider at the hatch, his coin held out
  const H0 = TP_DIGGERS[0], ho = { arms: 'give', stride: .4, mouth: 'smile' }, hh = tpHandAt(1136, 706, .76, H0, ho, -1);
  s += `<g data-tap="hatch10" data-px="1044" data-py="560">${rct(984, 540, 200, 170, 'transparent', 0, 'none')}${sack}` +
    `${tpAt(1136, 706, tpPerson(H0, ho), -1, .76)}<g class="hcoin10">${tpCoinHeld(hh[0] - 4, hh[1] - 6)}</g></g>`;
  // the woman walking home with her sack
  s += tpAt(742, 706, tpPerson(TP_WOMAN, { arms: 'carry', stride: .7, lean: 6, mouth: 'smile', load: tpSack(56, 80, 'oat', false) }), -1, .8);
  // the youngest, biting his coin to see if it's real silver
  const Y = TP_DIGGERS[3], yo = { arms: 'bite', stride: .6, eyes: 'big' }, yh = tpHandAt(592, 708, .82, Y, yo);
  s += `<g data-tap="bite10" data-px="${f(yh[0])}" data-py="${f(yh[1] - 60)}"><g class="bite10">${tpAt(592, 708, tpPerson(Y, Object.assign({ hold: tpCoinHeld(3, -7, 8.5) }, yo)), 1, .82)}</g></g>`;
  // pay day: the king at his table, a coin from the chest for each raider;
  // the next one waits with his spade
  const P = TP_DIGGERS[1], po = { arms: 'give', stride: .4, lean: 4, eyes: 'big', mouth: 'smile' }, ph = tpHandAt(300, 708, .78, P, po);
  // (the king's hand is placed 30 to the right of the raider's; the
  // coin's drop to his palm, in the styles, is that far: 30 left, 22 down)
  const ko = { arms: 'give', bend: 10, mouth: 'smile' }, kh = tpHandAt(0, 708, .8, TP_KING2, ko, -1), kx = ph[0] + 30 - kh[0];
  let pay = tpAt(kx, 708, tpPerson(TP_KING2, ko), -1, .8);
  pay += tpTable(Math.round(ph[0] - 34), Math.round(kx + 120), 624, 708) + tpChest(Math.round(kx + 64), 626);
  s += `<g data-tap="pay10" data-px="${f(kx)}" data-py="520">${pay}${tpAt(300, 708, tpPerson(P, po), 1, .78)}<g class="pcoin10">${tpCoinHeld(ph[0] + 30, kh[1] - 6)}</g></g>`;
  s += tpAt(178, 708, tpPerson(TP_DIGGERS[2], { arms: 'down', hold: g('translate(8,70)', tpSpade()) }), 1, .78);
  // the robin, on the end of the table
  s += tpRobin(kx + 112, 606, .7, true);
  return s + tpBorder('coins', tpSunAt(10));
}
function tapPay10(c) {
  c.once(c.el, 'paying10', 1800);
  c.pop(+c.el.dataset.px - 40, 500, 'clink!', 32, 500);
}
function tapBite10(c) {
  c.once(c.el.querySelector('.bite10'), 'biting10', 1200);
  c.pop(+c.el.dataset.px + 30, +c.el.dataset.py, 'chomp!', 30);
  c.pop(+c.el.dataset.px + 60, +c.el.dataset.py - 50, 'real silver!', 26, 900);
}
function tapHatch10(c) {
  c.once(c.el, 'swapping10', 2000);
  c.pop(1120, 520, 'thump!', 32, 700);
}

// Beside page 20: why a coin is worth something. One coin is worth one
// sack, because the king's store is always full: put a coin in at the
// hatch, and a sack comes out. The store is drawn cut open, stacked with
// sacks to the roof.
function p5Vig10() {
  let s = vigSheet('What a Coin Is Worth', 510, 30);
  // one coin = one sack
  s += p5InkCoin(96, 150, 26) + note(150, 164, '=', 44, 'middle') + g('translate(206,184)', grainSack(50, 60));
  // the ground
  s += ln(40, 420, 560, 420, SEPIA, 2);
  for (const x of [60, 110, 240, 548]) s += pth(`M${x} 420 l4 -8 M${x + 6} 420 l2 -10 M${x + 12} 420 l-2 -8`, 'none', 1.2, SEPIA, { opacity: .7 });
  // the store, cut open: the back wall, sacks stacked to the roof
  let inside = rct(312, 214, 196, 206, '#efe0bf', 0, 'none') + pth('M302 220 L410 142 L518 220Z', '#efe0bf', 0, 'none');
  const rows = [[420, [336, 384, 432, 480]], [378, [348, 396, 444, 490]], [336, [336, 384, 432, 480]], [294, [348, 396, 444, 490]], [252, [336, 384, 432, 480]], [214, [364, 410, 456]], [178, [410]]];
  for (const [y, xs] of rows) for (const x of xs) inside += g(`translate(${x},${y})`, grainSack(y > 200 ? 42 : 36, y > 200 ? 42 : 32));
  // the walls and roof, cut through (hatched), and the hatch in the left
  // wall, its shutter propped open, a ledge under it
  const cut = (d) => pth(d, '#f6ead0', 1.8, SEPIA) + hatchFill(d, 'hatch', .5);
  let store = inside + cut('M300 420 L300 336 L312 336 L312 420Z') + cut('M300 296 L300 214 L312 214 L312 296Z') + cut('M508 214 L520 214 L520 420 L508 420Z');
  store += cut('M286 222 L410 128 L534 222 L518 222 L410 144 L302 222Z');
  store += pth('M300 296 L270 282 L272 276 L302 290Z', '#c9a46e', 1.6, SEPIA) + ln(286, 289, 296, 310, SEPIA, 1.4);
  store += rct(274, 336, 38, 7, '#c9a46e', 1.6, SEPIA);
  // the king's flag on the roof
  store += ln(410, 128, 410, 92, SEPIA, 2) + pth('M410 92 L446 98 L410 108Z', '#c96a5a', 1.4, SEPIA);
  s += g('translate(18,0)', store);
  // a raider outside, his coin held out; the sack he's swapped it for
  s += p5InkPerson(90, 420, 112, { tunic: '#c9b48a', fur: '#a87d53', give: true });
  s += p5InkCoin(128, 350, 9) + g('translate(232,420)', grainSack(40, 46));
  s += arrow(146, 340, 308, 312, 2.4) + note(212, 311, 'coin in', 24, 'middle', -10);
  s += arrow(296, 350, 254, 380, 2.4) + note(206, 398, 'sack out', 24, 'end');
  s += note(428, 456, 'always full', 28, 'middle');
  return s;
}

/* ---------- page 21 ---------- */

// A narrow tree, to split the page into scenes the way the old tapestries
// do: a straight trunk and a tall crown of leaves. Foot at (x, gy).
function tpDivider(x, gy, h = 290) {
  const top = gy - h, cy = top + 96;
  let s = tpShape(`M${x - 7} ${gy} L${x - 5} ${cy} L${x + 5} ${cy} L${x + 7} ${gy}Z`, 'walnut', 'c', 3);
  s += tpShape(`M${x} ${top} C${x + 46} ${top + 20} ${x + 48} ${cy + 70} ${x} ${cy + 96} C${x - 48} ${cy + 70} ${x - 46} ${top + 20} ${x} ${top}Z`, 'sage', 'a', 3.4);
  s += tpLine(`M${x} ${top + 24} L${x} ${cy + 80} M${x} ${top + 60} L${x - 22} ${top + 40} M${x} ${top + 60} L${x + 22} ${top + 40} M${x} ${top + 110} L${x - 26} ${top + 90} M${x} ${top + 110} L${x + 26} ${top + 90} M${x} ${top + 160} L${x - 24} ${top + 140} M${x} ${top + 160} L${x + 24} ${top + 140}`, 2);
  return s;
}

// Far off on the hill, the town: cottages, and a little market where
// everyone is buying and selling with coins now. pts: the hill's top.
function p5Village(pts) {
  let s = '';
  for (const [x, flip] of [[90, false], [220, true], [330, false], [930, false], [1060, true]]) s += tpCottage(x, yOn(pts, x) + 10, { k: .36, flip, smoke: x === 220 || x === 1060 });
  // two stalls, with striped awnings, and folk round them
  const stall = (x, gy, dye) => {
    let t = tpLimb(`M${x - 34} ${gy} L${x - 34} ${gy - 50} M${x + 34} ${gy} L${x + 34} ${gy - 50}`, 4, 'walnut');
    for (let i = 0; i < 4; i++) t += tpShape(`M${x - 40 + i * 20} ${gy - 56} L${x - 20 + i * 20} ${gy - 56} L${x - 20 + i * 20} ${gy - 44} L${x - 40 + i * 20} ${gy - 44}Z`, i % 2 ? 'snow' : dye, 'c', 1.8);
    return t + tpShape(`M${x - 36} ${gy - 22} L${x + 36} ${gy - 22} L${x + 36} ${gy - 14} L${x - 36} ${gy - 14}Z`, 'walnut1', 'a', 2);
  };
  const folk = (x, gy, sp, face) => tpAt(x, gy, tpPerson(sp, { arms: 'give' }), face, .3);
  [[560, 'madder', 0], [740, 'woad', 3]].forEach(([x, dye, n]) => {
    const gy = yOn(pts, x) + 14;
    s += stall(x, gy, dye) + folk(x - 56, gy, TP_FOLK[n], 1) + folk(x + 56, gy, TP_FOLK[n + 1], -1);
  });
  const gy = yOn(pts, 650) + 14;
  return s + folk(640, gy, TP_FOLK[2], 1) + folk(664, gy, TP_FOLK[4], -1);
}

// A coin goes from hand to hand, in three scenes split by trees. The woman
// mends the farmer's fence, and he pays her a coin; she spends it at the
// baker's on a loaf; the baker spends it at the smith's stall on a new
// spade.
function p5Page11() {
  let s = tpGround();
  s += tpCloud(200, 110, 140, 'snow') + tpCloud(620, 92, 120, 'snow') + tpCloud(1010, 118, 150, 'snow');
  s += tpHills([[-20, 330], [220, 296], [460, 322], [700, 290], [940, 318], [1220, 296]], 'sage1', 'a', 10, 111);
  const mid = [[-20, 470], [260, 446], [560, 468], [860, 444], [1220, 464]];
  s += tpHills(mid, 'sage', 'b', 8, 112);
  s += p5Village(mid);
  // the near field, where the sheep graze and the people stand
  s += tpHills([[-20, 612], [300, 600], [640, 614], [960, 602], [1220, 610]], 'sage1', 'a', 14, 113);
  const coins = [];

  // 1. The fence. The woman nails a new rail on; the farmer waits with
  // her coin. Her hammer up, and (when tapped) down: tap! tap!
  const W = TP_WOMAN, wk = .8, wx = 150, wy = 704, upO = { arms: 'stamp', stride: .5, mouth: 'line' }, dnO = { arms: 'stamped', stride: .5, mouth: 'line' };
  const wf = tpBodyPoint(wx, wy, wk, W, upO, tpArms(W, 'stamp').far.slice(2));
  const post = Math.round(wf[0] + 8), rail = wf[1] - 2, fgy = 694, fh = (fgy - rail + 4) / .78;
  s += tpSheep(96, 660, .7) + tpSheep(300, 650, .62, true) + tpSheep(196, 640, .5);
  s += tpFence(post - 140, post + 140, fgy, fh, { gap: post + 35 });
  // the broken rail, hanging down from the next post
  s += tpLimb(`M${post + 70} ${f(fgy - fh * .36)} L${post + 28} ${f(fgy - 8)}`, 7, 'walnut1');
  s += tpLine(`M${post + 30} ${f(fgy - 12)} l-6 4 M${post + 32} ${f(fgy - 6)} l-8 -2`, 2);
  const newRail = tpLimb(`M${post - 6} ${f(rail)} L${post + 76} ${f(rail)}`, 7, 'oat1');
  const upW = tpAt(wx, wy, tpPerson(W, Object.assign({ hold: g('rotate(-24)', tpSmithHammer(48)) }, upO)), 1, wk);
  const nh = tpBodyPoint(wx, wy, wk, W, dnO, tpArms(W, 'stamped').near.slice(2)), [rot, len] = tpAimHammer(nh, [post, rail - 4], wk);
  const dnW = tpAt(wx, wy, tpPerson(W, Object.assign({ hold: g(`rotate(${f(rot)})`, tpSmithHammer(len)) }, dnO, { eyes: 'shut' })), 1, wk);
  s += `<g data-tap="hammer11" data-px="${post}" data-py="${f(rail - 120)}">${rct(wx - 70, rail - 160, post - wx + 150, wy - rail + 170, 'transparent', 0, 'none')}${newRail}<g class="up11">${upW}</g><g class="down11">${dnW}</g></g>`;
  const F = TP_FOLK[2], fo = { arms: 'give', stride: .4, mouth: 'smile' }, fx = 360;
  s += tpAt(fx, 704, tpPerson(F, fo), -1, .8);
  coins.push(tpHandAt(fx, 704, .8, F, fo, -1));
  s += tpRobin(post - 140, f(fgy - fh - 8), .7, false);
  s += tpDivider(432, 708);

  // 2. The baker's. She gives the coin; he gives her a loaf, hot from the
  // oven.
  s += tpCottage(640, 606, { k: .7, smoke: true }) + tpAt(786, 596, tpOven(0, 0), 1, .48);
  const go = { arms: 'give', stride: .4, mouth: 'smile' }, wx2 = 500;
  const B = TP_BAKER, bo = { arms: 'give', stride: .3, mouth: 'smile' }, bx = 730;
  const wh = tpHandAt(wx2, 704, .8, W, go), bh = tpHandAt(bx, 704, .8, B, bo, -1);
  const t0 = Math.round(wh[0] + 6), t1 = Math.round(bh[0] - 6);
  let loaves = tpTable(t0, t1, 630, 706);
  const lx = [t0 + 34, (t0 + t1) / 2, t1 - 34];
  for (const x of lx) loaves += g(`translate(${f(x)},630)`, tpLoaf(40));
  loaves += tpSteam(lx[0], 610, .8) + tpSteam(lx[2] + 4, 612, .7);
  loaves += `<g class="steam11">${tpSteam(lx[1], 606, .9)}${tpSteam(lx[0] + 6, 600, .7)}${tpSteam(lx[2] - 4, 604, .8)}</g>`;
  s += tpAt(bx, 704, tpPerson(B, Object.assign({ hold: g('translate(4,6)', tpLoaf(36)) }, bo)), -1, .8);
  s += `<g data-tap="loaf11" data-px="${f((t0 + t1) / 2)}" data-py="560">${rct(t0, 560, t1 - t0, 146, 'transparent', 0, 'none')}${loaves}</g>`;
  s += tpAt(wx2, 704, tpPerson(W, go), 1, .8);
  coins.push(wh);
  s += tpDivider(840, 708);

  // 3. The smith's stall. The baker gives the coin; the smith gives him a
  // new spade.
  const sx0 = 990, sx1 = 1170;
  s += tpLimb(`M${sx0} 704 L${sx0} 480 M${sx1} 704 L${sx1} 480`, 8, 'walnut');
  for (let i = 0; i < 6; i++) {
    const x = sx0 - 10 + i * 33.3;
    s += tpShape(`M${f(x)} 470 L${f(x + 33.3)} 470 L${f(x + 33.3)} 506 Q${f(x + 16.6)} 518 ${f(x)} 506Z`, i % 2 ? 'snow' : 'madder', 'c', 2.6);
  }
  s += tpLimb(`M${sx0 - 14} 470 L${sx1 + 14} 470`, 6, 'walnut');
  // spades for sale, leaning on a rail
  s += tpLimb(`M1080 600 L${sx1} 600`, 5, 'walnut1');
  for (const [x, r] of [[1104, -8], [1130, -8], [1156, -8]]) s += g(`translate(${x},704) rotate(${r}) scale(.72)`, tpSpade());
  const B2o = { arms: 'give', stride: .4, mouth: 'smile' }, b2x = 896;
  const S = TP_SMITHS[1], so = { arms: 'give', stride: .3, mouth: 'smile' }, smx = 1050;
  const b2h = tpHandAt(b2x, 704, .8, B, B2o);
  s += tpAt(smx, 704, tpPerson(S, Object.assign({ hold: g('translate(6,92)', tpSpade()) }, so)), -1, .82);
  s += tpAt(b2x, 704, tpPerson(B, B2o), 1, .8);
  coins.push(b2h);

  // the coin, in three hands: when tapped it glints in each, one after
  // the other, as it goes along
  let cs = '';
  coins.forEach(([x, y], i) => {
    cs += circ(x, y - 6, 40, 'transparent', 0, 'none') + tpCoinHeld(x, y - 6, 8.5);
    cs += `<g class="gl11" style="animation-delay:${i * .5}s">${tpSpark(x + 10, y - 18, 13)}</g>`;
  });
  s += `<g data-tap="coin11" data-px="${f(coins[1][0])}" data-py="${f(coins[1][1] - 50)}">${cs}</g>`;
  return s + tpBorder('coins', tpSunAt(11));
}
function tapHammer11(c) {
  c.once(c.el, 'hammering11', 2400);
  const x = +c.el.dataset.px, y = +c.el.dataset.py;
  c.pop(x + 30, y, 'tap!', 30, 450);
  c.pop(x + 60, y - 30, 'tap!', 30, 1450);
}
function tapLoaf11(c) {
  c.once(c.el, 'steaming11', 2400);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 40, 'mmm!', 32, 300);
}
function tapCoin11(c) {
  c.once(c.el, 'glinting11', 2400);
  c.el.querySelectorAll('.gl11').forEach((el, i) => {
    const b = el.getBBox();
    c.pop(b.x + b.width / 2 + 10, b.y - 14, 'ting!', 26, i * 500);
  });
}

// Beside page 21: a coin is a favour saved for later. Help today, get a
// coin; keep it; tomorrow, spend it on bread or a tool. And the one you
// spend it with spends it again, on and on.
function p5Vig11() {
  let s = vigSheet('A Favour Saved for Later', 511, 30);
  s += note(120, 118, 'today', 24, 'middle') + note(480, 118, 'tomorrow', 24, 'middle');
  // 1: help: a fence mended, a hammer coming down on the new rail
  s += rct(42, 206, 72, 10, '#c9a46e', 1.6, SEPIA) + rct(42, 250, 140, 10, '#c9a46e', 1.6, SEPIA) + rct(104, 206, 78, 10, '#efe2c0', 1.6, SEPIA);
  for (const x of [52, 108, 164]) s += pth(`M${x - 5} 292 L${x - 5} 184 L${x} 176 L${x + 5} 184 L${x + 5} 292Z`, '#b58d5c', 1.6, SEPIA);
  s += circ(108, 211, 2.2, SEPIA, 0, 'none') + circ(164, 211, 2.2, SEPIA, 0, 'none');
  s += g('translate(176,186) rotate(-40)', ln(0, 0, 0, -50, '#8a6038', 4) + rct(-15, -62, 30, 13, '#9aa3a9', 1.6, SEPIA, { rx: 2 }));
  s += pth('M184 150 q8 -8 16 0 M188 162 q8 -8 16 0', 'none', 1.4, SEPIA, { opacity: .7 });
  s += ln(48, 292, 192, 292, SEPIA, 1.6);
  s += note(120, 330, 'help', 26, 'middle');
  // 2: the coin, kept
  s += arrow(200, 234, 232, 234, 2.4) + arrow(368, 234, 400, 234, 2.4);
  s += g('translate(300,226)', coinFace(56, 'crown')) + p5Glint(344, 178, 9);
  s += note(300, 330, 'a coin', 26, 'middle');
  // 3: bread or a tool
  s += pth('M412 268 C412 222 482 222 482 268Z', '#d9a860', 1.8, SEPIA) + pth('M428 248 l8 -10 M444 244 l8 -12 M462 248 l7 -9', 'none', 1.6, SEPIA);
  s += ln(412, 268, 482, 268, SEPIA, 1.6);
  s += ln(526, 156, 526, 238, '#8a6038', 4) + ln(514, 156, 538, 156, '#8a6038', 4) + pth('M512 238 L540 238 L538 282 Q526 294 514 282Z', '#b8bec4', 1.6, SEPIA);
  s += note(497, 259, 'or', 24, 'middle');
  s += note(480, 330, 'bread or a tool', 24, 'middle');
  // and back round: the one you spend it with spends it again
  s += pth('M480 350 C470 446 130 446 120 350', 'none', 2.2, SEPIA, { 'stroke-dasharray': '8 6' }) + arrowHead(120, 350, Math.atan2(-40, -8), 9, 2.2);
  s += g('translate(300,422)', coinFace(14, 'crown'));
  s += note(300, 466, 'and on it goes', 24, 'middle');
  return s;
}
