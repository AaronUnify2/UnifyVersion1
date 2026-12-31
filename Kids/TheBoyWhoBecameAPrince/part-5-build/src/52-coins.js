/* =====================================================================
   PART FIVE, new pages (30 December 2026): KEEPING WHAT YOU EARN
   (pages 17, 22 and 23)
   Grain spoils, but a coin keeps; so a man who saves a little while he is
   young has bread and a fire when he is old; and strong walls and brave
   farmers keep what everyone has saved.
   ===================================================================== */

/* ---------- page 17: Damp5 ---------- */

// The raider's wife, a raider from the hills too: a green gown, red hair,
// and her furs still on.
const TP_WIFE_Damp5 = { H: 182, skin: TP_SKIN[0], hair: 'madder', hairStyle: 'shaggy', tunic: 'sage1', k: 'b', hose: 'walnut1', fur: 'oat1', gown: true, trim: 'madder1' };
// A fat little mouse, facing left, with an ear of wheat over its shoulder.
// Feet at (0,0), about 60 long.
function tpMouseDamp5(wheat = true) {
  let s = tpLimb('M22 -8 C38 -4 44 -18 58 -10', 2.6, 'madder1');
  s += tpShape('M-30 -8 C-22 -26 2 -36 18 -24 C30 -14 26 -2 14 0 L-14 0 C-22 -2 -28 -4 -30 -8Z', 'slate1', 'a', 3);
  if (wheat) s += g('translate(-8,-14) rotate(66)', pth('M0 8 L0 -26', 'none', 4.6, TP.ink) + pth('M0 8 L0 -26', 'none', 2, TP.weld[0]) + g('translate(0,-24)', tpWheatEar()));
  s += tpShape('M-8 -24 C-14 -38 4 -40 2 -26Z', 'madder1', 'c', 2.4) + circ(-19, -14, 2.6, TP.ink, 0, 'none') + circ(-30, -8, 2.8, TP.madder[0], 1.4, TP.ink);
  return s + pth('M-26 -8 l-8 5 M-24 -6 l-5 7 M-10 0 l-4 3 M8 0 l-4 3', 'none', 1.8, TP.ink);
}
// Green shoots growing out of something damp. Foot at (0,0), h tall.
function tpSproutDamp5(h, lean = 0) {
  return tpLimb(`M0 0 C${f(-lean * .3)} ${f(-h * .4)} ${f(lean * .4)} ${f(-h * .6)} ${f(lean)} ${f(-h)}`, 3, 'sage') +
    tpShape(`M${f(lean)} ${f(-h)} C${f(lean - 6)} ${f(-h - 14)} ${f(lean - 22)} ${f(-h - 16)} ${f(lean - 26)} ${f(-h - 10)} C${f(lean - 18)} ${f(-h + 2)} ${f(lean - 8)} ${f(-h + 4)} ${f(lean)} ${f(-h)}Z`, 'sage', 'a', 2.2) +
    tpShape(`M${f(lean)} ${f(-h)} C${f(lean + 4)} ${f(-h - 18)} ${f(lean + 16)} ${f(-h - 24)} ${f(lean + 24)} ${f(-h - 20)} C${f(lean + 20)} ${f(-h - 4)} ${f(lean + 10)} ${f(-h + 2)} ${f(lean)} ${f(-h)}Z`, 'sage1', 'b', 2.2);
}
// The inside of a cottage: lime-washed walls, a floor of beaten earth, and
// the thatch and its rafters overhead.
function tpRoomDamp5(FL = 646) {
  let s = rct(0, 58, 1200, FL - 58, tpFill('lime', 'b'), 0, 'none');
  // the underside of the thatch, and the rafters
  s += tpShape('M-10 50 L1210 50 L1210 176 L1010 104 L190 104 L-10 176Z', 'weld1', 'c', 3.4);
  for (let x = 30; x < 1200; x += 34) s += ln(x, 60, x + (x < 600 ? -8 : 8), x < 190 || x > 1010 ? 118 : 100, tpDarker(TP.weld[1], .35), 2);
  for (const [a, b, c, d] of [[-10, 186, 210, 58], [1210, 186, 990, 58]]) s += tpLimb(`M${a} ${b} L${c} ${d}`, 13, 'walnut');
  s += tpShape('M-10 106 L1210 106 L1210 126 L-10 126Z', 'walnut', 'a', 3.2);
  s += rct(0, FL, 1200, 742 - FL, tpFill('oat1', 'b'), 0, 'none') + tpLine(`M0 ${FL} L1200 ${FL}`, 3.4);
  return s;
}
function pDamp5() {
  const GY = 706;
  let s = tpGround() + tpRoomDamp5();
  // the open door, and spring outside: green hills, a lamb and a tree in
  // blossom
  const door = 'M58 646 L58 296 Q148 250 238 296 L238 646Z';
  let out = rct(50, 240, 200, 420, 'url(#tp-linen)', 0, 'none') + tpSun(196, 336, 18);
  out += tpHills([[40, 500], [120, 470], [250, 492]], 'sage1', 'a', 0, 1701) + tpHills([[40, 580], [150, 566], [250, 580]], 'sage', 'b', 4, 1702);
  out += tpTree(104, 600, 190, 'madder1', 'a');
  for (const [x, y] of [[74, 444], [100, 426], [128, 442], [92, 466], [122, 474], [146, 462]]) out += circ(x, y, 5, TP.snow[0], 1.6, TP.ink);
  out += tpSheep(200, 628, .62, true);
  s += `<clipPath id="damp5dr"><path d="${door}"/></clipPath>` + g('', out, { 'clip-path': 'url(#damp5dr)' }) + pth(door, 'none', 15, TP.ink) + pth(door, 'none', 9, TP.walnut[1]);
  // a shelf with a cup and a bowl, and his fur cape on its peg
  s += tpShape('M300 300 L444 300 L444 312 L300 312Z', 'walnut1', 'a', 2.8) + g('translate(332,300) scale(.7)', tpPot()) + tpShape('M382 300 C376 290 374 280 374 276 L422 276 C422 280 420 290 414 300Z', 'woad', 'c', 2.6);

  // the winter's pay: sacks heaped up to the rafters
  const sack = (x, y, dye, k = 1) => tpAt(x, y, tpSack(92, 100, dye), 1, k);
  const heap = [[646, [858, 946, 1034, 1122, 1206]], [562, [830, 918, 1006, 1094, 1180]], [478, [866, 952, 1040, 1128, 1212]], [394, [908, 996, 1084, 1172]], [310, [952, 1040, 1128, 1210]], [226, [1000, 1088, 1176]]];
  heap.forEach(([y, xs], r) => xs.forEach((x, i) => { s += sack(x, y + 4, (r * 3 + i) % 4 === 1 ? 'oat1' : 'oat'); }));
  // rain has got in through the thatch: drips, and green patches where the
  // sacks have gone damp
  for (const [x, y] of [[884, 150], [884, 206], [890, 262]]) s += tpShape(`M${x} ${y - 12} C${x - 9} ${y + 2} ${x - 7} ${y + 10} ${x} ${y + 10} C${x + 7} ${y + 10} ${x + 9} ${y + 2} ${x} ${y - 12}Z`, 'woad1', 'c', 2.4);
  for (const [x, y, w] of [[906, 366, 24], [872, 452, 26], [842, 530, 28], [1150, 610, 24], [960, 612, 20]]) s += ell(x, y, w, w * .7, tpFill('sage1', 'b'), 0, 'none') + ell(x, y, w, w * .7, 'none', 2, TP.sage[0], { 'stroke-dasharray': '4 5' });
  for (const [x, y, h, l] of [[1000, 134, 0, 0], [908, 312, 20, -6], [836, 476, 24, -8], [956, 312, 16, 5]]) if (h) s += g(`translate(${x},${y})`, tpSproutDamp5(h, l));

  // the damp sack, right at the front: green, soggy and sprouting (tap it)
  let damp = ell(1052, 722, 96, 12, tpFill('woad1', 'c'), 2.4, TP.ink);
  const shoots = [[-46, -108, 40, -16], [-24, -128, 52, -8], [6, -134, 62, 6], [34, -122, 46, 14], [58, -92, 36, 20], [-66, -70, 30, -20]].map(([x, y, h, l]) => g(`translate(${x},${y + 12})`, tpSproutDamp5(h, l))).join('');
  damp += g('translate(1052,722)', `<g class="damp5-sack">${shoots}${tpSack(146, 152, 'sage1')}${ell(-26, -56, 24, 18, tpFill('sage', 'a'), 0, 'none')}${ell(28, -34, 28, 16, tpFill('sage', 'a'), 0, 'none')}${ell(30, -88, 14, 11, tpFill('sage', 'a'), 0, 'none')}</g>`);
  let puff = '';
  for (const [x, y, r] of [[-60, -200, 34], [-16, -232, 44], [40, -222, 38], [76, -186, 28], [6, -186, 40]]) puff += circ(1052 + x, 722 + y, r, tpFill('sage1', 'c'), 3, TP.ink);
  damp += `<g class="damp5-puff">${puff}</g>`;
  s += `<g data-tap="damp5sack" data-px="1052" data-py="540">${rct(960, 520, 190, 222, 'transparent', 0, 'none')}${damp}</g>`;

  // the sack with a hole in it, and the grain running out
  s += tpAt(850, 716, tpSack(112, 122, 'oat'), 1, 1) + tpShape('M800 672 L812 660 L826 668 L824 684 L808 690Z', 'walnut', 'c', 2.8);
  s += tpShape('M806 684 C792 696 776 708 752 718 L842 720 C834 706 826 694 822 682Z', 'weld', 'b', 2.8);

  // the raider and his wife, hands on their heads
  s += tpAt(590, GY - 6, tpPerson(TP_DIGGERS[0], { arms: 'windup', mouth: 'o', eyes: 'big', stride: .6, lean: -4 }), 1, 1.24);
  s += tpAt(708, GY - 6, tpPerson(TP_WIFE_Damp5, { arms: 'windup', mouth: 'o', eyes: 'big', stride: .3 }), 1, 1.24);
  // the squirrel, who has come to visit, and can't believe his eyes
  s += tpAt(396, GY - 8, tpSquirrel({ pose: 'stand', eyes: 'big' }) + ell(48, -138, 13, 9, tpFill('lime', 'c'), 0, 'none') + ell(50, -135, 6.5, 8.5, TP.ink, 0, 'none'), 1, 1.2);

  // a string of mice, off out of the door with the grain (tap them)
  let mice = rct(80, 624, 700, 118, 'transparent', 0, 'none');
  [742, 640, 538, 436, 334, 232, 146].forEach((x, i) => { mice += g(`translate(${x},${i % 2 ? 736 : 732}) scale(1.08)`, `<g class="damp5-hop" style="animation-delay:${(i % 3) * .1}s">${tpMouseDamp5(i !== 0)}</g>`); });
  s += `<clipPath id="damp5fl"><rect x="0" y="600" width="1200" height="142"/></clipPath>`;
  s += `<g data-tap="damp5mice" data-px="440" data-py="660"><g clip-path="url(#damp5fl)"><g class="damp5-mice">${mice}</g></g></g>`;
  // the robin, on the shelf
  s += tpRobin(424, 262, .62, true);
  return s + tpBorder('coins', tpSunAt(8));
}
const ROBIN_Damp5 = null;
const TAPS_Damp5 = {
  // they freeze; then off they scamper out of the door, and creep back in
  damp5mice(c) {
    c.once(c.svg, 'damp5-scamper', 4600);
    c.pop(440, 650, '…!', 46, 60);
    c.pop(300, 640, 'squeak, squeak, squeak!', 32, 1000);
  },
  damp5sack(c) {
    c.once(c.svg, 'damp5-puffing', 1900);
    c.pop(1040, 470, 'pfffff!', 44, 250);
  }
};
const NOTE_Damp5 = 'Tapestry: inside a raider’s cottage in spring, with a lamb and a tree in blossom outside the door. All the sacks of grain he was paid are heaped up to the rafters, but rain has dripped in through the thatch, and green patches and little shoots are spreading over them. The biggest sack, at the front, is green, soggy and sprouting. The one beside it has a hole in it, and a long string of mice carries the grain away, right across the floor and out of the door. The raider and his wife have their hands on their heads, and the first king’s squirrel, who has come to visit, can’t believe his eyes. The crowned robin sits on the shelf. Tap the mice: they freeze, “…!”, then scamper out of the door, “squeak, squeak, squeak!”, and creep back in. Tap the green sack: “pfffff!”, a green puff. Beside it, a sack of grain and a silver coin, left in the same damp place: the sack is sprouting and mouldy after a year and only dust after ten, while the coin is still a coin, and still buys a loaf.';

// Beside page 17: why a coin is a better way to keep your work than a sack
// of grain. (Grain kept bone dry lasts for years, so the sack here is
// left in the damp.)
function vDamp5() {
  let s = vigSheet('A Sack and a Coin, Ten Years Later', 517, 31);
  const xs = [118, 300, 482];
  ['new', '1 year', '10 years'].forEach((t, i) => { s += note(xs[i], 116, t, 27, 'middle'); });
  for (const x of [209, 391]) s += ln(x, 98, x, 402, SEPIA, 1.4, { 'stroke-dasharray': '5 7', opacity: .6 });
  s += ln(44, 252, 556, 252, SEPIA, 1.8) + ln(44, 402, 556, 402, SEPIA, 1.8);
  // the sack: plump; damp and sprouting, with a mouse; and then only dust
  s += g(`translate(${xs[0]},251)`, grainSack(92, 108));
  s += g(`translate(${xs[1]},251)`, grainSack(92, 96, '#b5bd8a', 'sheaf'));
  for (const [x, y, r] of [[-22, -34, 11], [16, -22, 13], [20, -58, 8], [-8, -66, 7]]) s += circ(xs[1] + x, 251 + y, r, '#6f8a4e', 0, 'none', { opacity: .75 });
  for (const [x, y, d] of [[-18, 160, -1], [0, 156, 1], [18, 160, 1]]) s += pth(`M${xs[1] + x} ${y} q${d * 3} -12 ${d * 2} -20`, 'none', 2.4, '#4f7d3a') + ell(xs[1] + x + d * 9, y - 23, 8, 4, '#7ea85e', 1.4, SEPIA, { transform: `rotate(${d * -24} ${xs[1] + x + d * 9} ${y - 23})` });
  // the mouse, and the hole he made
  s += g(`translate(${xs[1] + 60},250)`, pth('M-16 0 C-22 -4 -20 -10 -14 -12 C-4 -24 16 -20 16 0Z', '#b8bec4', 1.8, SEPIA) + circ(-6, -17, 5, '#e6b8a8', 1.4, SEPIA) + circ(-12, -8, 1.8, SEPIA, 0, 'none') + pth('M16 -2 q8 -2 10 -10', 'none', 1.8, SEPIA));
  s += pth(`M${xs[2] - 62} 251 C${xs[2] - 40} 238 ${xs[2] - 24} 226 ${xs[2] - 4} 224 C${xs[2] + 20} 224 ${xs[2] + 40} 240 ${xs[2] + 62} 251Z`, '#a89a84', 1.8, SEPIA) + pth(`M${xs[2] - 44} 247 l14 -16 l12 5 l10 -17 l16 11 l14 -4 l16 22 l-20 -4 l-16 5 l-20 -6Z`, '#8d7f6a', 1.6, SEPIA);
  for (const [x, y, r] of [[-30, 206, 3], [-8, 196, 2.4], [18, 204, 3], [38, 218, 2.4]]) s += circ(xs[2] + x, y, r, '#a89a84', 1, SEPIA);
  // the coin: the same, the same, the same
  s += p5InkCoin(xs[0], 336, 44) + p5InkCoin(xs[1], 336, 44) + p5InkCoin(xs[2], 336, 44) + p5Glint(xs[0] + 32, 306, 10) + p5Glint(xs[1] + 32, 306, 10) + p5Glint(xs[2] + 32, 306, 10);
  s += note(300, 436, 'Left in the damp, the grain has gone.', 27, 'middle') + note(300, 466, 'The coin still buys a loaf.', 27, 'middle');
  return s;
}

/* ---------- page 22: OldRaider5 ---------- */

// The same man, young and old: the first raider, and then his hair and his
// long beard gone white.
const TP_OLD_OldRaider5 = Object.assign({}, TP_DIGGERS[0], { hair: 'snow1', beard: 'long', ragged: false, trim: 'madder1' });
// The clay pot, the same one in both halves, with a coin painted on it.
// Foot at (0,0). full: heaped with coins.
function tpPotOldRaider5(full) {
  let s = '';
  if (full) for (const [x, y] of [[-14, -62], [2, -63], [14, -61], [-8, -68], [8, -69], [0, -75]]) s += tpCoinFlat(x, y, 11);
  s += tpPot();
  // (the pot's dark mouth, filled with silver)
  if (full) { for (const [x, y] of [[-10, -56], [4, -57], [-2, -62], [11, -61], [-13, -63], [2, -68]]) s += tpCoinFlat(x, y, 10); s += tpShape('M-20 -46 L-22 -53 L22 -53 L20 -46Z', 'madder1', 'a', 2.6); }
  return s + circ(0, -30, 9, TP.snow[0], 2, TP.ink) + circ(0, -30, 5, 'none', 1.2, TP.inkLight);
}
// Someone sitting, facing right, his hips at (0,0): the top half is
// tpPerson's, and the legs are stretched out in front (or, for a child on
// a knee, dangling). o.toes: bare feet, with toes to wiggle.
function tpSitOldRaider5(sp, o, id) {
  const hem = sp.H * .27, leg = d => tpLimb(d, 12, sp.hose);
  let s = '';
  const foot = (x, y, cls) => {
    // a bare foot, sole towards the fire, and five toes on the top of it
    let q = tpShape(`M${x - 12} ${y + 6} C${x - 14} ${y - 12} ${x - 8} ${y - 26} ${x - 6} ${y - 36} L${x + 12} ${y - 36} C${x + 12} ${y - 20} ${x + 10} ${y} ${x + 4} ${y + 8} C${x} ${y + 12} ${x - 10} ${y + 12} ${x - 12} ${y + 6}Z`, 'oat', 'c', 3).replace(/fill="url[^"]*"/, `fill="${sp.skin}"`);
    let t = '';
    [[-9, 6.4], [-1, 5], [6, 4.6], [12, 4], [17, 3.4]].forEach(([dx, r], i) => { t += circ(x + dx, y - 39 + i * 2.2, r, sp.skin, 2.4, TP.ink); });
    return q + `<g class="${cls}">${t}</g>`;
  };
  if (o.dangle) s += leg('M4 -8 L42 -10 L48 30') + ell(54, 34, 12, 6.5, TP.walnut[0], 2.6, TP.ink);
  else s += leg('M4 -10 Q66 -30 132 -4') + foot(136, -4, 'oldraider5-toes');
  s += `<clipPath id="${id}"><rect x="-90" y="-400" width="220" height="${f(400 + 2)}"/></clipPath>`;
  s += g('', g(`translate(0,${f(hem)})`, tpPerson(sp, o)), { 'clip-path': `url(#${id})` });
  if (o.dangle) s += leg('M8 -8 L32 -8 L36 32') + ell(42, 36, 12, 6.5, TP.walnut[0], 2.6, TP.ink);
  else s += leg('M8 -6 Q60 -18 112 4') + foot(116, 6, 'oldraider5-toes oldraider5-toes2');
  // the tunic, over his lap
  s += tpShape(`M-27 -20 Q0 -30 30 -26 L${o.dangle ? 34 : 60} -26 L${o.dangle ? 36 : 62} 2 Q20 12 -26 6Z`, sp.tunic, sp.k || 'a');
  return s;
}
function pOldRaider5() {
  const GY = 706;
  let s = tpGround() + tpRoomDamp5();
  // the doorway they share, with a post up the middle: on his young side
  // it's spring and the tree is a sapling; on his old side it's winter, and
  // the tree is tall
  const door = 'M486 646 L486 260 Q600 200 714 260 L714 646Z';
  let out = rct(480, 200, 240, 460, 'url(#tp-linen)', 0, 'none');
  out += tpSun(536, 306, 18) + tpHills([[480, 500], [540, 480], [600, 490]], 'sage1', 'a', 0, 2201) + tpHills([[480, 590], [540, 580], [600, 588]], 'sage', 'b', 3, 2202);
  out += g('translate(546,606) scale(.9)', tpYoungTree());
  let win = rct(600, 200, 130, 460, tpFill('woad1', 'a'), 0, 'none') + tpHills([[600, 490], [660, 476], [730, 494]], 'snow1', 'a', 0, 2203) + tpHills([[600, 588], [660, 578], [730, 590]], 'snow', 'b', 0, 2204);
  win += tpTree(662, 606, 290, 'sage', 'a') + tpShape('M584 366 C600 316 628 306 664 312 C704 306 730 326 742 366 C726 352 716 366 702 352 C690 366 678 350 662 360 C648 350 634 366 622 352 C608 364 598 354 584 366Z', 'snow', 'a', 3) + tpSnowKnots(2205, 610, 706, 240, 600, 12, 5);
  out += `<clipPath id="oldraider5w"><rect x="600" y="190" width="140" height="470"/></clipPath>` + g('', win, { 'clip-path': 'url(#oldraider5w)' });
  s += `<clipPath id="oldraider5d"><path d="${door}"/></clipPath>` + g('', out, { 'clip-path': 'url(#oldraider5d)' }) + pth(door, 'none', 16, TP.ink) + pth(door, 'none', 10, TP.walnut[1]);
  s += tpShape('M582 126 L618 126 L618 706 L582 706Z', 'walnut1', 'c', 3.6);
  // a notch cut in the post for every week: four and a stroke, all the way
  let cuts = '';
  for (let y = 160, i = 0; y < 680; y += 30, i++) cuts += `M590 ${y} l0 16 M596 ${y} l0 16 M602 ${y} l0 16 M608 ${y} l0 16 M587 ${y + 14} l25 -12 `;
  s += pth(cuts, 'none', 2.4, TP.walnut[0]);

  // ---- young: a bare room, his spade by the door, and one coin
  s += tpShape('M60 330 L200 330 L200 342 L60 342Z', 'walnut1', 'a', 2.8) + tpShape('M98 330 C92 320 90 310 90 306 L138 306 C138 310 136 320 130 330Z', 'woad', 'c', 2.6);
  // his bed of straw
  s += tpShape('M30 684 C30 652 180 652 196 684Z', 'weld1', 'c', 3) + tpShape('M74 684 C78 650 178 652 198 684Z', 'madder1', 'a', 3) + tpShape('M32 676 C30 650 78 648 80 672Z', 'oat', 'b', 2.6);
  s += tpShape('M20 682 L206 682 L206 696 L20 696Z', 'walnut1', 'a', 3) + tpLimb('M26 712 L26 640 M200 712 L200 668', 7, 'walnut');
  s += g('translate(444,706) rotate(7) scale(1.06)', tpSpade());
  for (const [x, y] of [[418, 716], [452, 722], [474, 714]]) s += ell(x, y, 9, 4.4, TP.walnut[0], 2, TP.ink);
  const Y = TP_DIGGERS[0], oY = { arms: 'give', stride: .4, mouth: 'smile', lean: 4 }, yk = 1.12, hand = tpHandAt(262, GY, yk, Y, oY), px = hand[0] + 8;
  const stool = x => tpLimb(`M${x - 26} ${GY + 8} L${x - 20} ${GY - 18} M${x + 26} ${GY + 8} L${x + 20} ${GY - 18}`, 6, 'walnut') + tpShape(`M${x - 36} ${GY - 28} L${x + 36} ${GY - 28} L${x + 36} ${GY - 16} L${x - 36} ${GY - 16}Z`, 'walnut1', 'a', 3);
  let pot = rct(px - 60, 520, 120, 210, 'transparent', 0, 'none');
  pot += stool(px) + `<g class="oldraider5-coin">${tpCoinHeld(px, hand[1] - 10, 11)}</g>` + g(`translate(${f(px)},${GY - 27}) scale(1.02)`, tpPotOldRaider5(false));
  s += tpAt(262, GY, tpPerson(Y, oY), 1, yk);
  s += `<g data-tap="oldraider5pot" data-px="${f(px)}" data-py="540">${pot}</g>`;

  // ---- old: a fire in the hearth
  s += tpStones(1052, 1220, 126, 706, 36) + tpLine('M1052 706 L1052 126', 3.6) + tpShape('M1030 392 L1220 392 L1220 412 L1030 412Z', 'walnut', 'a', 3.2);
  s += tpShape('M1092 706 L1092 520 Q1150 462 1220 496 L1220 706Z', 'walnut', 'c', 3.6);
  s += tpLimb('M1112 696 L1196 680 M1112 680 L1198 698', 10, 'walnut1');
  let fire = '';
  for (const [x, h, dye] of [[1120, 90, 'madder'], [1150, 128, 'madder'], [1182, 100, 'madder'], [1128, 54, 'weld'], [1152, 80, 'weld'], [1178, 58, 'weld']]) fire += tpShape(`M${x - 17} 686 C${x - 22} ${686 - h * .5} ${x - 2} ${686 - h * .5} ${x + 2} ${686 - h} C${x + 8} ${686 - h * .5} ${x + 24} ${686 - h * .4} ${x + 17} 686Z`, dye, 'c', 2.6);
  s += `<g class="oldraider5-fire">${fire}</g>`;
  s += tpRobin(1130, 392 - 17, .74, true) + g('translate(1078,392) scale(.72)', tpPot()) + tpLoafRowOldRaider5();
  // onions and herbs from the beam
  for (const [x, n] of [[790, 4], [838, 5]]) { s += tpLine(`M${x} 126 L${x} ${150 + n * 24}`, 2.2); for (let i = 0; i < n; i++) s += circ(x + (i % 2 ? 8 : -8), 158 + i * 24, 12, tpFill(x === 790 ? 'madder1' : 'weld', 'a'), 2.6, TP.ink); }
  // his table: bread, and hot soup
  s += tpTable(734, 872, 604, 706);
  s += g('translate(776,604)', tpLoaf(66)) + tpShape('M816 584 L864 584 C862 598 852 604 840 604 C828 604 818 598 816 584Z', 'woad', 'c', 2.8) + ell(840, 584, 24, 5, tpFill('weld', 'a'), 2.4, TP.ink) + tpSteam(832, 574, .8) + tpSteam(850, 572, .66);
  // the pot beside him, the very same one, full to the brim
  s += `<g data-tap="oldraider5pot2" data-px="790" data-py="600">${rct(740, 620, 100, 116, 'transparent', 0, 'none')}<g class="oldraider5-pot">${g('translate(790,728) scale(1.1)', tpPotOldRaider5(true))}</g></g>`;
  // his chair, his footstool, and himself with a grandchild on his knee
  const SX = 926, SY = 634;
  s += tpLimb(`M${SX - 40} 716 L${SX - 46} 506 M${SX + 34} 716 L${SX + 32} 650`, 9, 'walnut') + tpShape(`M${SX - 52} 516 L${SX - 36} 516 L${SX - 32} 640 L${SX - 48} 640Z`, 'madder', 'c', 3) + tpShape(`M${SX - 48} 640 L${SX + 46} 640 L${SX + 46} 654 L${SX - 48} 654Z`, 'walnut1', 'a', 3);
  s += tpLimb('M1032 716 L1038 660 M1074 716 L1068 660', 6, 'walnut') + tpShape('M1020 648 L1084 648 L1084 662 L1020 662Z', 'madder1', 'a', 3);
  let old = rct(SX - 60, 440, 200, 280, 'transparent', 0, 'none');
  old += g(`translate(${SX},${SY})`, tpSitOldRaider5(TP_OLD_OldRaider5, { arms: 'give', mouth: 'smile', eyes: 'shut', lean: -4 }, 'oldraider5a'));
  old += g(`translate(${SX + 48},${SY - 24}) scale(.82)`, tpSitOldRaider5(Object.assign({}, TP_CHILD, { hair: 'madder', skin: TP_SKIN[1], tunic: 'weld1', hose: 'sage' }), { arms: 'point', mouth: 'smile', eyes: 'big', dangle: true }, 'oldraider5b'));
  s += `<g data-tap="oldraider5toes" data-px="1010" data-py="560">${old}</g>`;
  return s + tpBorder('coins', tpSunAt(11));
}
// Good things on a shelf in the old man's room: a cheese, a jug, a loaf.
function tpLoafRowOldRaider5() {
  let s = tpShape('M880 330 L1020 330 L1020 342 L880 342Z', 'walnut1', 'a', 2.8);
  s += tpShape('M892 330 L892 306 L944 306 L944 330Z', 'weld', 'b', 2.8) + tpShape('M918 306 L944 306 L944 318Z', 'weld1', 'c', 2);
  return s + tpShape('M966 330 C958 318 960 302 970 296 L968 284 L992 284 L990 296 C1000 302 1002 318 994 330Z', 'woad1', 'a', 2.8) + pth('M993 298 q16 4 5 20', 'none', 3, TP.ink);
}
const ROBIN_OldRaider5 = null;
const TAPS_OldRaider5 = {
  oldraider5pot(c) {
    c.once(c.svg, 'oldraider5-drop', 1700);
    c.pop(+c.el.dataset.px + 40, 530, 'clink!', 44, 500);
  },
  oldraider5pot2(c) {
    c.once(c.svg, 'oldraider5-jingle', 1400);
    c.pop(800, 560, 'jingle, jingle!', 36, 100);
    c.sparks(790, 660, 10, ['#f8f5ec', '#d9dfe2', '#ffffff'], 80, 2);
  },
  oldraider5toes(c) {
    c.once(c.svg, 'oldraider5-wiggle', 2600);
    c.pop(1060, 540, 'wiggle, wiggle…', 34, 150);
    c.pop(930, 440, 'aaah!', 40, 1200);
  }
};
const NOTE_OldRaider5 = 'Tapestry: one man’s life in two halves, joined by one doorway with a post up the middle. On the left he is young, just in from a day’s digging, his spade by the door; his room is nearly bare, and he drops one coin in a clay pot. Through his half of the doorway it’s spring, and a sapling has just been planted. On the right he is old, with a long white beard. It’s winter outside, and the same tree has grown tall. He sits with his bare feet up by a roaring fire and a grandchild on his knee, with bread and hot soup on the table, cheese on the shelf, and the very same pot beside him, full of coins. All the way up the post he has cut a notch for every week. The crowned robin sits on the mantelpiece, by the fire. Tap the young man’s pot: the coin drops in, “clink!”. Tap the old man’s pot: “jingle, jingle!”. Tap the old man: he wiggles his toes at the fire, “wiggle, wiggle… aaah!”. Beside it, a coin a week, with every coin drawn: one in a week, 52 in a year, and 520 in ten years, in 52 little stacks of ten.';

// Beside page 22: one coin a week, with every one drawn: 1, then 52 (five
// stacks of ten, and two), then 520 (fifty-two stacks of ten).
function vOldRaider5() {
  let s = vigSheet('A Coin a Week', 522, 34);
  // n coins in a stack, its foot at (x, y); w wide, each h thick
  const stack = (x, y, n, w, h) => {
    let q = '';
    for (let i = 0; i < n; i++) {
      const yy = y - i * h;
      q += pth(`M${f(x - w / 2)} ${f(yy - h)} L${f(x - w / 2)} ${f(yy)} A${f(w / 2)} ${f(w * .16)} 0 0 0 ${f(x + w / 2)} ${f(yy)} L${f(x + w / 2)} ${f(yy - h)}Z`, '#d3dade', 1.1, SEPIA);
    }
    return q + ell(x, y - n * h, w / 2, w * .16, '#f3f6f8', 1.1, SEPIA);
  };
  // one week
  s += note(52, 128, 'one week', 28) + note(548, 128, '1 coin', 28, 'end') + stack(300, 126, 1, 34, 5.6);
  s += ln(44, 148, 556, 148, SEPIA, 1.4, { opacity: .6 });
  // one year
  s += note(52, 214, 'one year', 28) + note(548, 214, '52 coins', 28, 'end');
  for (let i = 0; i < 6; i++) s += stack(202 + i * 40, 224, i < 5 ? 10 : 2, 34, 5.6);
  s += ln(44, 242, 556, 242, SEPIA, 1.4, { opacity: .6 });
  // ten years: ten times as many
  s += note(52, 282, 'ten years', 28) + note(548, 282, '520 coins', 28, 'end');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 26; i++) s += stack(66 + i * 18.7, 356 + r * 66, 10, 16.6, 4.6);
  s += note(300, 464, 'A little, every week, grows and grows.', 27, 'middle');
  return s;
}

/* ---------- page 23: Safe5 ---------- */

// A market stall with its striped awning, packed up for the night. Feet at
// y, from x0 to x1.
function tpStallSafe5(x0, x1, y, dye) {
  const w = (x1 - x0 + 20) / 6;
  let s = tpLimb(`M${x0} ${y} L${x0} ${y - 150} M${x1} ${y} L${x1} ${y - 150}`, 7, 'walnut') + tpTable(x0 + 4, x1 - 4, y - 56, y);
  for (let i = 0; i < 6; i++) { const x = x0 - 10 + i * w; s += tpShape(`M${f(x)} ${y - 162} L${f(x + w)} ${y - 162} L${f(x + w)} ${y - 128} Q${f(x + w / 2)} ${y - 116} ${f(x)} ${y - 128}Z`, i % 2 ? 'snow' : dye, 'c', 2.6); }
  return s + tpLimb(`M${x0 - 14} ${y - 162} L${x1 + 14} ${y - 162}`, 5, 'walnut');
}
// A farmer on guard: his spear in one hand and his round shield on the
// other arm.
function tpGuardSafe5(sp, x, y, face, k, shield) {
  const spear = tpLimb('M0 74 L0 -116', 5, 'walnut1') + tpShape('M-8 -114 L0 -146 L8 -114Z', 'slate1', 'c', 2.6);
  const sh = circ(0, 0, 31, tpFill(shield, 'a'), 3.4, TP.ink) + circ(0, 0, 21, 'none', 2, TP.ink) + circ(0, 0, 8, TP.weld[0], 2.6, TP.ink);
  return tpAt(x, y, tpPerson(sp, { arms: 'give', hold: spear, stride: .3 }) + g(`translate(-4,${f(-sp.H * .56)})`, sh), face, k);
}
// An old teapot with a chipped spout and a daisy on it. About 90 tall, its
// foot at (0,0).
function tpTeapotSafe5() {
  let s = pth('M-34 -52 C-64 -58 -64 -18 -32 -20', 'none', 13, TP.ink) + pth('M-34 -52 C-64 -58 -64 -18 -32 -20', 'none', 6, TP.woad[0]);
  s += tpShape('M30 -30 C46 -28 44 -52 60 -60 L66 -52 L70 -58 C62 -36 56 -10 28 -12Z', 'woad', 'c', 3);
  s += tpShape('M-24 0 L24 0 C48 -12 46 -56 18 -64 L-18 -64 C-46 -56 -48 -12 -24 0Z', 'woad', 'a', 3.4);
  s += tpShape('M-22 -64 C-16 -80 16 -80 22 -64Z', 'woad1', 'b', 3) + circ(0, -82, 6, TP.weld[0], 2.6, TP.ink);
  for (let a = 0; a < 360; a += 60) s += g(`translate(0,-32) rotate(${a})`, ell(0, -11, 5, 8, TP.snow[0], 1.6, TP.ink));
  return s + circ(0, -32, 5, TP.weld[0], 1.8, TP.ink);
}
function pSafe5() {
  const TOP = 356, GY = 706;
  let s = tpGround();
  // the sunset, woven in bands, and the sun going down behind the wall
  s += rct(0, 58, 1200, 90, tpFill('woad1', 'c'), 0, 'none') + pth('M0 140 C200 126 420 152 640 138 C860 126 1040 150 1200 136 L1200 400 L0 400Z', tpFill('weld1', 'c'), 0, 'none') + pth('M0 236 C220 222 420 250 640 232 C860 220 1020 246 1200 230 L1200 400 L0 400Z', tpFill('madder1', 'c'), 0, 'none');
  s += tpSun(948, 288, 62) + tpCloud(400, 176, 160, 'madder1') + tpCloud(1100, 118, 120, 'snow') + tpCloud(120, 118, 130, 'snow');
  for (const [x, y, r] of [[330, 88, 7], [640, 96, 6], [840, 84, 7]]) s += tpSpark(x, y, r, 'snow');
  // the farmers on guard, along the wall, black against the evening
  for (const [sp, x, face, d] of [[TP_FOLK[2], 90, -1, 'madder'], [TP_FOLK[0], 300, -1, 'woad'], [TP_FOLK[4], 720, 1, 'weld'], [TP_FOLK[1], 1090, 1, 'madder']]) s += tpGuardSafe5(sp, x, TOP + 14, face, .82, d);
  s += tpWall(-20, 1220, TOP, 620) + tpTower(498, 640, 236, 620, [569]);
  s += tpLimb('M569 236 L569 166', 5, 'walnut') + tpShape('M569 166 L640 176 L622 188 L640 202 L569 200Z', 'madder', 'b', 2.8);
  // the market square, and the stalls, shut for the night
  s += rct(0, 606, 1200, 136, tpFill('oat', 'b'), 0, 'none') + tpLine('M0 606 L1200 606', 3.2);
  for (const [x, y] of [[60, 726], [250, 722], [420, 732], [600, 726], [1010, 634], [820, 640], [1090, 728]]) s += ell(x, y, 16, 5, tpFill('oat1', 'c'), 1.8, TP.inkLight);
  s += tpStallSafe5(756, 906, 632, 'woad') + tpStallSafe5(988, 1150, 632, 'madder');
  s += tpAt(832, 576, tpSack(40, 46, 'oat'), 1, 1) + g('translate(1040,576)', tpLoaf(44)) + g('translate(1092,576)', tpLoaf(44));

  // the lion, asleep under the wall with one eye open (tap him)
  const LX = 382, LK = .94, at = o => tpAt(LX, GY, tpLion(Object.assign({ pose: 'lie' }, o)), 1, LK);
  let lion = `<g class="safe5-la">${at({ eyes: 'one' })}</g><g class="safe5-lb">${at({ eyes: 'shut' })}</g>`;
  // the other eye: the same eyes, turned over
  s += '<clipPath id="safe5eyes"><ellipse cx="40" cy="-17" rx="24" ry="17"/></clipPath>';
  lion += `<g class="safe5-lc">${at({ eyes: 'shut' })}${tpAt(LX, GY, g('translate(220,-168) scale(-.8,.8)', g('', tpLionHead({ eyes: 'one' }), { 'clip-path': 'url(#safe5eyes)' })), 1, LK)}</g>`;
  s += `<g data-tap="safe5lion" data-px="590" data-py="400">${lion}</g>`;
  s += tpRobin(150, GY - 226 * LK - 6, .72, false);

  // the squirrel's mounds, and what's in them; he pats the last one down,
  // looking about
  const mound = (x, y, w) => tpShape(`M${x - w} ${y} C${x - w * .7} ${y - w * .75} ${x + w * .7} ${y - w * .8} ${x + w} ${y}Z`, 'walnut1', 'b', 3.2) + pth(`M${x - w * .4} ${y - w * .28} l6 5 M${x + w * .1} ${y - w * .4} l7 4 M${x + w * .4} ${y - w * .2} l5 4`, 'none', 2.4, TP.walnut[0]);
  let digs = rct(746, 600, 454, 140, 'transparent', 0, 'none');
  digs += `<g clip-path="url(#safe5gr)"><g class="safe5-up safe5-u1">${tpCoinHeld(772, 656, 30)}${tpSpark(800, 628, 13)}</g></g>` + mound(772, 730, 38) + mound(930, 724, 36);
  const sq = o => tpAt(1016, 712, tpSquirrel(Object.assign({ pose: 'bury' }, o)), -1, .98);
  digs += `<g class="safe5-sa"><g class="safe5-pat">${sq({ eyes: 'side' })}</g></g><g class="safe5-sb">${sq({ eyes: 'big' })}</g>`;
  s += '<clipPath id="safe5gr"><rect x="700" y="400" width="500" height="328"/></clipPath>';
  // (the nut and the teapot come up in front of him)
  digs += `<g clip-path="url(#safe5gr)"><g class="safe5-up safe5-u2">${g('translate(858,660) scale(2.1)', tpNut())}</g></g>` + mound(858, 734, 38);
  digs += `<g clip-path="url(#safe5gr)"><g class="safe5-up safe5-u3">${g('translate(1122,698)', tpTeapotSafe5())}</g></g>` + mound(1134, 734, 46);
  s += `<g data-tap="safe5digs" data-px="940" data-py="560">${digs}</g>`;
  return s + tpBorder('coins', tpSunAt(12));
}
const ROBIN_Safe5 = null;
const TAPS_Safe5 = {
  safe5digs(c) {
    c.once(c.svg, 'safe5-digging', 4400);
    c.pop(790, 590, 'a coin!', 36, 300);
    c.pop(870, 570, 'a nut!', 36, 1450);
    c.pop(1070, 570, 'a teapot?!', 40, 2650);
  },
  safe5lion(c) {
    c.once(c.svg, 'safe5-winking', 3400);
    c.pop(640, 380, 'zzz…', 42, 300);
    c.pop(700, 400, 'hmm?', 36, 1500);
  }
};
const NOTE_Safe5 = 'Tapestry: the market square inside the walls, at sunset. The stalls are shut for the night. High on the wall, farmers stand guard with their spears and round shields, two looking each way. Below them the second king’s enormous lion lies asleep, with one eye open, and the crowned robin sits on his back. At the front, the squirrel pats down the earth over something he has buried, and looks about to see if anyone noticed. Tap his little mounds: up pops a coin, “a coin!”, then a nut, “a nut!”, and then, to his surprise, “a teapot?!”. Tap the lion: “zzz…”, his open eye closes, and the other one opens, “hmm?”. Beside it, how a town kept its savings long ago: a heavy chest with three different locks, and three people with one key each, so the lid only lifts when all three of them are there.';

// Beside page 23: how towns, guilds and churches really kept their money
// long ago: one chest, three locks, and three people with a key each. (The
// brief's coin tests are already in Part Four, page 20.)
function vSafe5() {
  let s = vigSheet('Three Locks, Three Keys', 523, 34);
  const cols = ['#c96a5a', '#d4a22a', '#4f7d9a'], xs = [124, 300, 476];
  const key = (x, y, c, bit) => circ(x, y - 22, 13, 'none', 10, SEPIA) + circ(x, y - 22, 13, 'none', 6, c) + ln(x, y - 9, x, y + 32, SEPIA, 9) + ln(x, y - 9, x, y + 32, c, 5) + pth(bit === 0 ? `M${x + 3} ${y + 18} h13 v9 h-13Z` : bit === 1 ? `M${x + 3} ${y + 12} h12 v6 h-6 v6 h6 v6 h-12Z` : `M${x + 3} ${y + 12} h15 v18 h-5 v-9 h-10Z`, c, 1.8, SEPIA);
  // the three keepers, each with a key of his or her own
  const who = [{ tunic: '#c96a5a' }, { tunic: '#d4a22a' }, { tunic: '#7da2c5' }];
  xs.forEach((x, i) => {
    s += p5InkPerson(x - 26, 212, 112, Object.assign({ give: true }, who[i]));
    s += key(x + 28, 160, cols[i], i);
  });
  // the chest, bound with iron, and its three locks
  s += pth('M96 316 C96 262 120 256 150 256 L450 256 C480 256 504 262 504 316Z', '#b58d5c', 2.4, SEPIA) + rct(90, 314, 420, 116, '#c9a46e', 2.4, SEPIA);
  for (const y of [352, 392]) s += ln(92, y, 508, y, SEPIA, 1.4);
  for (const x of [102, 212, 388, 498]) s += pth(`M${x - 9} 430 L${x - 9} ${x === 102 || x === 498 ? 300 : 257} L${x + 9} ${x === 102 || x === 498 ? 300 : 257} L${x + 9} 430Z`, '#9aa3a9', 1.8, SEPIA) + [326, 366, 412].map(y => circ(x, y, 2.6, SEPIA, 0, 'none')).join('');
  xs.forEach((x, i) => {
    const lx = [158, 300, 442][i];
    s += rct(lx - 8, 296, 16, 32, '#9aa3a9', 1.8, SEPIA) + rct(lx - 25, 324, 50, 52, cols[i], 2.2, SEPIA, { rx: 6 }) + circ(lx, 344, 6.5, SEPIA, 0, 'none') + pth(`M${lx - 3} 346 L${lx + 3} 346 L${lx + 5} 364 L${lx - 5} 364Z`, SEPIA, 0, 'none');
    s += arrow(x + (i === 0 ? 30 : i === 2 ? -14 : 24), 214, lx + (i === 1 ? 14 : 0), 288, 3);
  });
  s += note(300, 464, 'It only opens if all three agree.', 28, 'middle');
  return s;
}
