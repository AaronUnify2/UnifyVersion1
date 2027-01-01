/* =====================================================================
   PAGE 3: every winter, it ran out
   One village by the river, with its big tree in the middle: on the left
   of the tree it is summer, and on the right, winter. Tap the tree, and
   winter comes across the whole picture, and the pots go empty one by one.
   (the jointed people, dollV3 and the rest, are in 80-p03-dolls.js)
   ===================================================================== */

const BANK_V3 = 612;
const DIGGER_V3 = TP_FIRST[0], BOY_V3 = Object.assign({}, TP_FIRST[3], { H: 150 });
const SMALL_V3 = { H: 150, skin: TP_SKIN[2], hair: 'walnut', tunic: 'oat1', hose: 'walnut' };
const DIG_V3 = [236, 536, 1.9], FISHER_V3 = [84, BANK_V3 + 38, 1.95];
// The pots on the near bank: three in the summer half, three in the winter.
const POTS_V3 = [[330, 640], [424, 634], [516, 642]];

// A fish, facing left, about 90 long, its middle at (0,0). asleep: for the
// ones under the ice.
function fishV3(dye, asleep) {
  return tpShape('M30 0 C42 -10 52 -22 60 -22 C56 -8 56 8 60 22 C50 20 42 10 30 0Z', dye, 'b', 3) + tpShape('M-46 2 C-34 -24 10 -26 36 -2 C12 24 -32 24 -46 2Z', dye, 'c', 3.2) + tpShape('M-8 -18 C0 -32 14 -32 20 -28 L16 -13Z', dye, 'a', 2.6) +
    pth('M-22 -15 Q-12 0 -22 16 M-4 -8 q7 6 0 13 M9 -8 q7 6 0 12', 'none', 2.2, TP.ink) + (asleep ? pth('M-37 -3 q4 4 8 0', 'none', 2.4, TP.ink) : circ(-32, -4, 4.6, TP.snow[0], 1.8, TP.ink) + circ(-33, -4, 2.2, TP.ink, 0, 'none')) + pth('M-44 5 q5 3 9 1', 'none', 2, TP.ink);
}
// A pot with its foot at (0,0), and the grain in it on its own, so that it
// can sink. level: how full, 0 to 1.
function potV3(level, cls = '') {
  const empty = closeV3(tpPot({ empty: true }), 1.3);
  return `<g class="potV3 ${cls}">${empty}<clipPath id="potV3c"><path d="M-19 -90 H19 V-54 Q0 -49 -19 -54Z"/></clipPath><g clip-path="url(#potV3c)"><g class="grainV3" transform="translate(0,${f(24 * (1 - level))})">${closeV3(tpShape('M-20 -48 C-16 -74 16 -74 20 -48Z', 'weld', 'b', 2.4) + pth('M-8 -61 l4 -3 M2 -64 l5 2 M-3 -56 l5 -1 M8 -57 l4 1', 'none', 2, tpDarker(TP.weld[0], .35)), 1.3)}</g></g>` +
    pth('M-20 -54 Q0 -48.5 20 -54', 'none', 2, TP.ink) + '</g>';
}
// The wheat, a patch of it, ripe and standing. Feet along y, from x0 to x1.
function wheatV3(x0, x1, y, h, seed) {
  const r = rng(seed); let s = '';
  for (let x = x0; x < x1; x += 15) {
    const a = (r() - .5) * 16, hh = h * (.85 + r() * .3);
    s += g(`translate(${f(x)},${f(y + r() * 8)}) rotate(${f(a)})`, tpLimb(`M0 0 L0 ${f(-hh)}`, 2, 'weld') + [0, 1, 2].map(i => ell(-4.5, -hh + i * 9, 4, 7, TP.weld[1], 1.6, TP.ink, { transform: `rotate(24 -4.5 ${f(-hh + i * 9)})` }) + ell(4.5, -hh + i * 9, 4, 7, TP.weld[1], 1.6, TP.ink, { transform: `rotate(-24 4.5 ${f(-hh + i * 9)})` })).join('') + ell(0, -hh - 9, 4, 8, TP.weld[1], 1.6, TP.ink));
  }
  return s;
}

/* ---------- the same place, twice ---------- */
const FAR_V3 = [[-20, 268], [180, 226], [420, 262], [640, 240], [860, 268], [1060, 230], [1220, 250]];
const NEAR_V3 = [[-20, 420], [240, 396], [600, 420], [940, 398], [1220, 418]];
const LAND_V3 = `M-20 520 C240 506 420 528 600 516 C800 506 1000 528 1220 512 L1220 ${BANK_V3 + 44} L-20 ${BANK_V3 + 44}Z`;
// Summer: behind the tree, and in front of it.
function summerBackV3() {
  let s = tpSun(96, 138, 38) + tpHills(FAR_V3, 'sage1', 'a', 20, 301) + tpTree(40, 258, 90, 'sage', 'b') + tpTree(404, 262, 84, 'sage', 'a');
  s += tpHills(NEAR_V3, 'sage', 'b', 24, 302) + tpCottage(196, 434, { smoke: true, k: 1.36 }) + wheatV3(330, 590, 470, 74, 303) + wheatV3(322, 590, 494, 74, 304);
  return s + pth(LAND_V3, tpFill('sage1', 'a'), 0, 'none') + tpLine('M-20 520 C240 506 420 528 600 516 C800 506 1000 528 1220 512', 3.4);
}
function summerFrontV3() {
  const [dx, dy, dk] = DIG_V3, [bx, by, bk] = FISHER_V3;
  // the soil he is scratching, and the man with his digging stick
  let s = tpShape('M196 542 C280 530 480 532 584 546 L584 578 C470 586 300 588 214 578Z', 'walnut1', 'c', 3.2);
  for (const x of [268, 300, 480, 530, 566]) s += tpLimb(`M${x} 560 Q${x - 4} 546 ${x + 2} 538`, 2.4, 'sage') + ell(x + 7, 540, 7, 4, TP.sage[0], 1.6, TP.ink, { transform: `rotate(-30 ${x + 7} 540)` });
  const pose = { bend: 38, head: -12, drop: 10, lean: 0, N: [30, 0, 0], F: [-26, 0, 0], n: [62, -72, 1], f: [48, -98, 1], elbowF: -1, eyes: 'open', look: [.6, .8], mouth: 'smile' };
  s += tpAt(dx, dy, tpLimb('M44 -106 L104 14', 6, 'walnut') + dollV3(DIGGER_V3, pose, { k: dk }), 1, dk) + tpAt(dx, dy, tpLimb('M56 -83 L104 14', 6, 'walnut') + g('translate(62,-72) rotate(30)', closeV3(handV3(DIGGER_V3), dk)), 1, dk);
  // the river, full of fish
  s += tpRiver(BANK_V3 + 40, TP_BOTTOM, 305);
  s += g('translate(58,714) scale(.8)', fishV3('madder1')) + g('translate(470,700) scale(-.86,.86)', fishV3('weld'));
  s += `<g class="swimV3"><g class="leapV3">${g('translate(346,698)', fishV3('tawny1'))}</g></g>`;
  // the three pots, full
  for (const [x, y] of POTS_V3) s += tpAt(x, y, potV3(1), 1, 1.35);
  // a boy with his feet in the water, and his line
  s += tpAt(bx, by, `<g class="fisherV3">${dollV3(BOY_V3, FISHING_V3, { k: bk })}</g>`, 1, bk) + `<g class="rodV3">${tpLimb('M130 560 L274 470', 5, 'walnut') + g('translate(154,546)', closeV3(g(`scale(${bk})`, handV3(BOY_V3)), 1))}</g>` + pth('M274 470 Q268 580 264 672', 'none', 2.2, TP.ink) + circ(264, 672, 7, TP.madder[0], 2.4, TP.ink);
  return s;
}
const FISHING_V3 = { drop: 40, bend: 4, eyes: 'big', look: [.8, .8], mouth: 'smile', n: [36, -53, 1], f: [28, -45, 1], N: [50, -14, 30], F: [38, -20, 36] };
const COLD_V3 = { drop: 40, bend: 8, head: 6, eyes: 'big', look: [1, .7], mouth: 'wobble', n: [34, -50, 1], f: [28, -44, 1], N: [52, 0, -50], F: [42, -4, -44] };
// Winter: the same hills, the same cottages with no smoke, the same people.
function winterBackV3() {
  let s = tpCloud(180, 128, 190) + tpCloud(884, 112, 190) + tpCloud(1080, 150, 160) + tpHills(FAR_V3, 'snow1', 'a', 0, 306) + tpBareBush(50, 256, .8) + tpBareBush(404, 262, .8) + tpBareBush(840, 266, .8);
  s += tpHills(NEAR_V3, 'snow', 'b', 0, 307) + tpCottage(196, 434, { snow: true, k: 1.36 }) + tpCottage(1000, 436, { snow: true, k: 1.36, flip: true });
  for (let x = 340; x < 580; x += 26) s += tpLimb(`M${x} 484 l${x % 3 - 1} -16`, 2, 'weld1');
  return s + pth(LAND_V3, tpFill('snow', 'a'), 0, 'none') + tpLine('M-20 520 C240 506 420 528 600 516 C800 506 1000 528 1220 512', 3.4) + tpSnowKnots(308, 0, 1200, 64, 500, 90, 5);
}
function winterFrontV3() {
  const [dx, dy, dk] = DIG_V3, [bx, by, bk] = FISHER_V3, cold = (sp, x, y, k, o) => tpAt(x, y, closeV3(tpHuddle(sp, o), k), o.face || 1, k);
  let s = `<g class="shiverV3">${tpAt(dx, dy, dollV3(DIGGER_V3, { bend: 10, drop: 8, head: 8, N: [14, 0, 0], F: [-6, 0, 0], n: [-6, -116], f: [26, -112], eyes: 'big', look: [1, .8], mouth: 'eek' }, { k: dk }), 1, dk)}</g>`;
  // the river: a lid of ice on it, and the fish asleep down at the bottom
  s += tpRiver(BANK_V3 + 40, TP_BOTTOM, 305) + rct(0, BANK_V3 + 40, 1200, 36, tpFill('snow1', 'b'), 0, 'none') + tpLine(`M0 ${BANK_V3 + 40} H1200 M0 ${BANK_V3 + 76} H1200`, 3.4);
  for (const x of [40, 300, 470, 700, 860, 1030, 1150]) s += pth(`M${x} ${BANK_V3 + 44} l16 12 l-6 10 l12 8 M${x + 16} ${BANK_V3 + 56} l22 -4`, 'none', 2.2, TP.slate[0]);
  for (const [x, k, d, c] of [[58, .74, 1, 'madder1'], [470, .74, -1, 'weld'], [820, .74, 1, 'madder1'], [1010, .7, -1, 'tawny1']]) s += g(`translate(${x},715) scale(${k * d},${k})`, fishV3(c, true));
  s += `<g class="bumpV3">${g('translate(346,714) scale(.76)', fishV3('tawny1'))}</g>`;
  // the three pots again: full to begin with, until they are empty
  POTS_V3.forEach(([x, y], i) => { s += tpAt(x, y, potV3(1, `store${i}V3`), 1, 1.35); });
  // the boy, on the ice, his line frozen in
  s += `<g class="shiverV3">${tpAt(bx, by, dollV3(BOY_V3, COLD_V3, { k: bk }), 1, bk)}</g>` + tpLimb('M126 566 L262 492', 5, 'walnut') + g('translate(150,553)', closeV3(g(`scale(${bk})`, handV3(BOY_V3)), 1)) + pth(`M262 492 L256 ${BANK_V3 + 42}`, 'none', 2.2, TP.ink) + pth(`M247 ${BANK_V3 + 42} h18 l-4 -11 l-5 4 l-5 -5Z`, TP.snow[0], 2.2, TP.ink);
  for (const [x, y, h] of [[178, 541, 14], [204, 527, 20], [234, 511, 14]]) s += pth(`M${x - 4} ${y} L${x} ${y + h} L${x + 4} ${y}Z`, TP.snow[1], 1.8, TP.ink);
  // on the other side of the tree: a family in their blankets, and what is
  // left to eat
  s += cold(TP_FIRST[1], 770, 622, 2.35, { blanket: 'woad1', mouth: 'sad', eyes: 'big' }) + cold(TP_FIRST[2], 1100, 626, 2.3, { blanket: 'sage1', mouth: 'sad', eyes: 'big', face: -1 });
  s += cold(SMALL_V3, 872, 646, 1.9, { blanket: 'madder1', mouth: 'sad', eyes: 'big' });
  s += `<g data-tap="tonkV3" data-px="988" data-py="470">${g('translate(988,646)', `<g class="lastV3">${g('scale(1.6)', potV3(0))}</g><g class="crumbV3">${ell(0, -84, 6, 4.4, TP.weld[0], 2, TP.ink)}</g>`)}</g>`;
  s += tpAt(1150, 650, closeV3(tpPot({ empty: true, tipped: true }), 1.3), 1, 1.15);
  return s;
}
// The tree, bare: a stout trunk, and its branches to both sides.
const BRANCHES_V3 = [[[592, 330], [520, 250], [452, 214], 15], [[548, 276], [520, 200], [524, 132], 11], [[500, 236], [470, 250], [434, 268], 8], [[596, 260], [590, 170], [562, 92], 13], [[612, 330], [690, 262], [752, 210], 15], [[652, 288], [690, 210], [680, 130], 11], [[706, 246], [744, 250], [776, 268], 8], [[606, 250], [624, 160], [640, 92], 12]];
function treeV3() {
  let s = '';
  for (const [a, b, c, w] of BRANCHES_V3) s += tpLimb(`M${a} Q${b} ${c}`, w, 'walnut');
  return s + tpShape('M560 604 C576 560 578 440 574 336 C586 306 590 250 594 226 L612 226 C616 250 622 306 630 336 C626 440 630 560 648 604 C620 594 588 594 560 604Z', 'walnut', 'c', 3.8) + pth('M592 560 C598 500 594 420 598 350 M616 540 C612 480 616 430 612 380', 'none', 2.6, TP.walnut[1]);
}
const CROWN_V3 = 'M396 262 C352 236 364 168 412 164 C410 112 476 84 512 112 C534 62 628 56 656 100 C704 74 780 104 782 160 C836 166 848 238 800 262 C790 312 716 322 690 288 C660 322 560 322 530 288 C500 322 412 314 396 262Z';
// A leaf, and a snowflake, for the wind to carry.
const leafV3 = dye => tpShape('M0 -14 C11 -8 10 7 0 13 C-10 7 -11 -8 0 -14Z', dye, 'c', 2.2) + ln(0, -8, 0, 18, TP.ink, 1.6);
const LEAVES_V3 = (() => { const r = rng(309), l = []; for (let i = 0; i < 30; i++) l.push([400 + r() * 200, 130 + r() * 150, 260 + r() * 340, 60 + r() * 300, r() * 700, ['sage', 'weld', 'tawny', 'madder1'][i % 4]]); return l; })();

function pV3() {
  const half = (c, cls, s) => `<g clip-path="url(#${c})" class="${cls}">${s}</g>`;
  let s = tpGround() + '<clipPath id="sumV3"><rect class="sumV3" x="-20" y="0" width="622" height="800"/></clipPath><clipPath id="winV3"><rect class="winV3" x="602" y="0" width="1230" height="800"/></clipPath>';
  s += half('sumV3', '', summerBackV3()) + half('winV3', '', winterBackV3());
  // the tree: it is the same tree; its leaves are in the summer half, and the
  // snow on its branches in the winter half
  s += `<g data-tap="treeV3" data-px="600" data-py="150">` + treeV3();
  let snow = '';
  for (const [x, y, w, a] of [[706, 236, 50, -32], [662, 250, 36, -44], [744, 250, 40, 12], [690, 176, 22, -74], [628, 168, 22, -80], [500, 236, 46, 24], [540, 272, 40, 34], [470, 250, 40, -14], [520, 180, 22, 84], [584, 160, 22, 78]]) snow += g(`translate(${x},${y - 5}) rotate(${a})`, lumpV10(w, 11));
  s += half('winV3', '', snow + tpRobin(752, 184, .95, true));
  let crown = tpShape(CROWN_V3, 'sage', 'a', 4);
  for (const [x, y] of [[440, 210], [486, 158], [470, 268], [540, 220], [566, 142], [600, 262], [520, 286], [590, 190], [640, 150], [680, 230], [740, 190]]) crown += pth(`M${x - 22} ${y} C${x - 22} ${y - 27} ${x + 22} ${y - 27} ${x + 22} ${y}`, 'none', 3, TP.sage[1]);
  s += half('sumV3', 'crownV3', crown) + '</g>';
  s += half('winV3', 'winFrontV3', winterFrontV3()) + half('sumV3', 'sumFrontV3', `<g data-tap="fishV3" data-px="300" data-py="600">${rct(0, 480, 560, 260, 'transparent', 0, 'none')}${summerFrontV3()}</g>`);
  // the foot of the tree, over the place where the two meet
  s += tpShape(`M560 604 C574 590 566 580 572 560 L640 560 C644 580 634 590 650 606 C640 ${BANK_V3 + 4} 622 ${BANK_V3 - 8} 606 ${BANK_V3 + 42} C596 ${BANK_V3 - 4} 576 ${BANK_V3 + 6} 560 604Z`, 'walnut', 'c', 0.01) + tpLine(`M574 540 C574 580 572 590 560 604 C576 ${BANK_V3 + 6} 596 ${BANK_V3 - 4} 606 ${BANK_V3 + 42} C622 ${BANK_V3 - 8} 640 ${BANK_V3 + 4} 650 606 C636 590 634 580 632 540`, 3.8);
  // reeds at the water's edge, where the two rivers meet
  for (const [x, y, t, k] of [[574, 742, 668, 0], [590, 744, 640, 1], [602, 744, 624, 1], [616, 744, 650, 1], [630, 742, 672, 0]]) s += tpLimb(`M${x} ${y} Q${x + (x - 602) * .3} ${(y + t) / 2} ${x + (x - 602) * .7} ${t}`, 3.4, 'sage') + (k ? ell(x + (x - 602) * .7, t + 4, 6.4, 15, TP.walnut[0], 2.6, TP.ink) : '');
  // the wind that brings the winter in, and the leaves it takes
  let wind = '';
  for (const [y, l] of [[130, 1], [250, 1.3], [380, .9], [500, 1.2], [650, 1]]) wind += g(`translate(0,${y}) scale(${l},1)`, pth('M-10 0 C40 -20 90 14 140 -6 C172 -20 160 -48 138 -42 C124 -38 128 -22 142 -24 M6 20 C40 8 70 26 104 16', 'none', 4, TP.snow[0]) + pth('M-10 0 C40 -20 90 14 140 -6', 'none', 1.6, TP.inkLight));
  s += `<g class="windV3" opacity="0">${wind}${tpSnowKnots(310, -40, 130, 70, 730, 46, 6)}</g><g class="leavesV3" opacity="0">${LEAVES_V3.map(l => `<g>${leafV3(l[5])}</g>`).join('')}</g>`;
  return s + tpBorder('reeds', tpSunAt(3));
}

/* ---------- winter comes, and goes ---------- */
const EMPTY_V3 = [1900, 2500, 3100];
function tapTreeV3(c) {
  const all = x => c.svg.querySelectorAll(x), sum = all('.sumV3')[0], win = all('.winV3')[0], wind = all('.windV3')[0], leaves = all('.leavesV3')[0], bits = [...leaves.children], pots = POTS_V3.map((p, i) => all(`.store${i}V3`)[0]), bump = all('.bumpV3')[0], shiver = [...all('.shiverV3')];
  const long = 6300, ran = sceneV3(c, long, t => {
    const come = easeV3(goV3(t, 100, 1600)), go = easeV3(goV3(t, 4700, 6250)), x = 602 - 622 * come + 622 * go, moving = (t > 100 && t < 1600) || (t > 4700 && t < 6250);
    sum.setAttribute('width', f(Math.max(0, x + 20))); win.setAttribute('x', f(x)); win.setAttribute('width', f(1230 - x));
    // the wind at the edge of it
    wind.setAttribute('opacity', moving ? 1 : 0); wind.setAttribute('transform', `translate(${f(x - 20)},${f(Math.sin(t / 110) * 8)})`);
    // the leaves go, as the edge gets to each
    leaves.setAttribute('opacity', t > 150 && t < 2900 ? 1 : 0);
    LEAVES_V3.forEach(([lx, ly, dx, dy, late], i) => {
      const t0 = 150 + (600 - lx) * 2 + late * .5, u = goV3(t, t0, t0 + 1500);
      bits[i].setAttribute('transform', `translate(${f(lx - dx * u * 1.4)},${f(ly + dy * u * u + Math.sin(u * 9 + i) * 22)}) rotate(${f(u * 700 + i * 50)})`);
      bits[i].setAttribute('opacity', u > 0 && u < 1 ? 1 : 0);
    });
    // the pots: the food goes down, and each rings as it empties
    pots.forEach((p, i) => {
      const e = EMPTY_V3[i], low = easeV3(goV3(t, e - 480, e)), q = goV3(t, e, e + 620), rock = q > 0 && q < 1 ? 15 * Math.sin(q * Math.PI * 5) * (1 - q) : 0;
      p.setAttribute('transform', `rotate(${f(rock)})`); p.querySelector('.grainV3').setAttribute('transform', `translate(0,${f(t >= long ? 0 : 26 * low)})`);
    });
    // everybody shivers; and a fish comes up, and bumps his nose on the ice
    shiver.forEach((s, i) => s.setAttribute('transform', t > 700 && t < 5600 ? `translate(${f(Math.sin(t / 26 + i) * 2.2)},0)` : ''));
    const up = goV3(t, 3500, 3800) * (1 - goV3(t, 3950, 4500));
    bump.setAttribute('transform', `translate(0,${f(-13 * up)}) rotate(${f(12 * up)} 346 714)`);
  });
  if (!ran) return;
  if (reduceMotion.matches) { c.pop(424, 470, 'tonk, tonk, tonk', 40); return; }
  c.pop(330, 130, 'whoooosh', 64, 500);
  EMPTY_V3.forEach((e, i) => c.pop(POTS_V3[i][0], [552, 500, 552][i], 'tonk!', 46, e));
  c.pop(258, 728, 'bup?', 38, 3800); c.pop(160, 300, 'brrr…', 40, 3300);
  c.pop(330, 150, 'spring!', 56, 5300);
}
// A fish jumps right over his line, and he gets wet.
function tapFishV3(c) {
  if (c.svg.busyV3) return;
  const fish = c.svg.querySelector('.leapV3'), boy = c.svg.querySelector('.fisherV3'), [, , k] = FISHER_V3;
  const ran = sceneV3(c, 2600, t => {
    const u = goV3(t, 150, 1150), back = goV3(t, 1500, 2500);
    // up, over the top of the rod, and in again by his feet; then he swims home
    const x = u < 1 ? -142 * u : -142 * (1 - easeV3(back)), y = u < 1 ? -350 * Math.sin(u * Math.PI) : 14 * Math.sin(back * Math.PI), turn = u < 1 ? 56 - 112 * u : 0;
    fish.setAttribute('transform', t >= 2600 ? '' : `translate(${f(346 + x)},${f(698 + y)}) scale(${back > 0 && back < 1 ? -1 : 1},1) scale(${u > 0 && u < 1 ? 1.2 : 1}) rotate(${f(turn)}) translate(-346,-698)`);
    const P = Object.assign({}, FISHING_V3);
    if (t > 150 && t < 2300) { P.eyes = t > 1250 ? 'glad' : 'big'; P.look = [1, u < .8 ? -1 : .6]; P.mouth = t > 1250 ? 'grin' : 'O'; P.head = -14 * Math.sin(Math.min(1, u * 1.2) * Math.PI); P.bend = 4 - 12 * Math.sin(goV3(t, 150, 2300) * Math.PI); P.N = [40 + 6 * Math.sin(t / 70), -24, 24]; P.F = [30 - 6 * Math.sin(t / 70), -28, 30]; }
    poseV3(boy, BOY_V3, k, P);
  });
  if (!ran) return;
  const blue = [TP.woad[1], TP.snow[0], TP.woad[0]];
  c.pop(500, 230, 'wheee!', 48, 350);
  if (reduceMotion.matches) return;
  c.later(() => c.sparks(346, 670, 16, blue, 120), 180); c.later(() => c.sparks(196, 660, 26, blue, 190), 1130); c.pop(250, 610, 'splosh!', 46, 1150);
}
// The last pot: he knocks on it, and one grain is left.
function tapTonkV3(c) {
  c.once(c.el, 'tonkingV3', 2600);
  c.pop(988, 510, 'tonk!', 50); c.pop(972, 440, 'one left…', 38, 1350);
}

/* ---------- beside it: Food Runs Out ---------- */
// One pot, cut open to show how much is left, at harvest and in each season
// after it; and under each, the field at that moment. In spring the new corn
// is up, but it is green: nothing to eat until it is ripe. That is the hungry
// gap. (Seasons, not months: it is the same in both halves of the world.)
function vV3() {
  let s = vigSheet('Food Runs Out', 5103, 32) + '<g transform="translate(0,-14)">';
  const xs = [104, 234, 364, 494], gl = 316, r = rng(3103);
  // the ground, cut through, and the field on it
  s += rct(40, gl, 520, 62, '#c9a878', 0, 'none') + hatchFill(`M40 ${gl} H560 V${gl + 62} H40Z`, 'hatch', .45) + ln(40, gl, 560, gl, SEPIA, 2.4);
  for (let i = 1; i < 4; i++) s += ln(39 + i * 130, 96, 39 + i * 130, gl + 62, SEPIA, 1.4, { 'stroke-dasharray': '5 7', opacity: .6 });
  // ripe corn
  for (let i = 0; i < 9; i++) {
    const x = 52 + i * 13, h = 52 + r() * 10; s += ln(x, gl, x + 2, gl - h, '#b8862f', 2.2);
    for (let k = 0; k < 3; k++) s += ell(x - 2.6, gl - h + k * 7, 3, 5.4, '#e8c25a', 1, SEPIA, { transform: `rotate(24 ${x - 2.6} ${f(gl - h + k * 7)})` }) + ell(x + 6, gl - h + k * 7, 3, 5.4, '#e8c25a', 1, SEPIA, { transform: `rotate(-24 ${x + 6} ${f(gl - h + k * 7)})` });
  }
  // stubble, and next year's seeds just under it
  for (let i = 0; i < 9; i++) s += ln(182 + i * 13, gl, 182 + i * 13 + (i % 2 ? 2 : -2), gl - 12, '#b8862f', 2.4);
  for (let i = 0; i < 7; i++) s += ell(188 + i * 16, gl + 18 + (i % 2) * 7, 5, 3.4, '#e8c25a', 1.3, SEPIA);
  // snow
  s += pth(`M304 ${gl + 1} C316 ${gl - 20} 342 ${gl - 14} 358 ${gl - 20} C380 ${gl - 24} 408 ${gl - 8} 424 ${gl + 1}Z`, '#fdfcf8', 2, SEPIA);
  for (let i = 0; i < 7; i++) s += ell(316 + i * 16, gl + 18 + (i % 2) * 7, 5, 3.4, '#e8c25a', 1.3, SEPIA) + pth(`M${316 + i * 16} ${gl + 21 + (i % 2) * 7} q-3 8 1 15`, 'none', 1.5, SEPIA);
  // green shoots
  for (let i = 0; i < 8; i++) { const x = 440 + i * 15; s += pth(`M${x} ${gl} q-1 -14 -7 -24 M${x} ${gl} q0 -18 1 -32 M${x} ${gl} q2 -14 8 -22`, 'none', 3, '#6f9a3a') + pth(`M${x} ${gl} q-3 12 1 24 M${x} ${gl + 6} l-6 9 M${x} ${gl + 8} l6 9`, 'none', 1.4, SEPIA); }
  // the pots, cut open
  const pot = 'M-22 -96 C-58 -84 -62 -18 -34 0 L34 0 C62 -18 58 -84 22 -96Z';
  [.94, .6, .26, 0].forEach((lv, i) => {
    const y = -2 - 90 * lv;
    let p = pth(pot, '#f3e3c0', 0, 'none');
    if (lv) {
      p += `<clipPath id="potcutV3${i}"><path d="${pot}"/></clipPath><g clip-path="url(#potcutV3${i})">` + pth(`M-70 2 V${f(y)} Q-20 ${f(y - 9)} 0 ${f(y - 4)} T70 ${f(y)} V2Z`, '#e8c25a', 1.8, SEPIA);
      for (let k = 0; k < 70 * lv; k++) p += ell((r() - .5) * 104, y + 10 + r() * (-y - 8), 3.6, 2.3, '#f2d98a', .9, '#a87a2c');
      p += '</g>';
    } else p += pth('M-10 -7 q4 -4 9 0 M8 -5 h5', 'none', 2, SEPIA);
    p += pth(pot, 'none', 7, SEPIA) + pth(pot, 'none', 3.6, '#c0573f') + pth('M-26 -96 L-29 -108 L29 -108 L26 -96Z', '#c0573f', 2, SEPIA);
    s += g(`translate(${xs[i]},236)`, p);
  });
  s += pth('M444 242 v12 h100 v-12', 'none', 3, '#9e2b2f');
  ['harvest', 'autumn', 'winter', 'spring'].forEach((t, i) => { s += note(xs[i], 408, t, 28, 'middle'); });
  return s + note(300, 448, 'The hungry gap: nothing left,', 26, 'middle') + note(300, 474, 'and the new wheat is not ripe yet.', 26, 'middle') + '</g>';
}
const TAPS_V3 = { treeV3: tapTreeV3, fishV3: tapFishV3, tonkV3: tapTonkV3 };
const NOTE_V3 = 'Tapestry, close up: one village by the river, with its big tree in the middle. On the left of the tree it is summer: the tree is in leaf, smoke curls from the cottage, a man digs his patch beside the ripe wheat, three pots are full to the top, and a boy sits with his feet in the river, fishing, with fish all round his line. On the right it is winter: the branches are bare, the river has a lid of ice with the fish asleep under it, no smoke comes from the cottage, and a family sits huddled in blankets round an empty pot. The robin is on the bare branch. Tap the tree: whoooosh! winter slides right across the picture, the leaves blow off, the river freezes, the man and the boy shiver, and the three pots go empty, tonk, tonk, tonk; a fish bumps his nose on the ice; then spring slides it all back. Tap the boy or the river: a fish jumps right over his rod and soaks him, splosh. Tap the family’s pot: tonk, and the one last grain hops out and in again. Beside it, why food runs out: a pot cut open, full at harvest, lower in autumn, nearly empty in winter and empty in spring, and under each the field, so you can see that in the hungry gap the new wheat is up but still green.';
