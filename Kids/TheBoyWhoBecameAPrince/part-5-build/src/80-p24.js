/* =====================================================================
   PAGE 24: A COIN A WEEK
   One man twice over, in one room with a post up the middle: young on the
   left with his first coin, old on the right with bread and a fire. Every
   tap drops one more coin in the young man's pot, and the years go by: the
   coins rise, the tree outside grows, flowers and has apples, his beard
   grows long and then white, and one day a grandchild comes for an apple. When the pot is full
   the old man wiggles his toes. Then it all runs back to the beginning.
   ===================================================================== */

const MAN_V24 = { sp: TP_DIGGERS[0], x: 142, y: 738, k: 2.15, face: 1, l: [92, 90], w: 24 };
const POT_V24 = { x: 300, y: 664 }, DROP_V24 = [156, -356], PURSE_V24 = [52, -222];
// How high the coins are after each one.
const LEVEL_V24 = n => n < 8 ? -22 - (n - 1) * 18.5 : -196;

// The clay pot, cut away in front so that you can see the coins rising in
// it. Foot at (0,0), 186 high. coins: what is in it.
function potV24(coins) {
  const inside = 'M-46 -166 C-78 -138 -80 -36 -52 -14 L52 -14 C80 -36 78 -138 46 -166Z';
  let s = tpShape('M-52 -168 C-94 -140 -98 -30 -60 0 L60 0 C98 -30 94 -140 52 -168Z', 'madder', 'c', 4.6);
  s += pth(inside, TP.walnut[0], 3.4, TP.ink);
  s += ell(0, -180, 54, 12, TP.walnut[0], 3.4, TP.ink) + coins;
  // the front of the rim goes over them
  s += pth('M-58 -182 C-50 -164 50 -164 58 -182 L54 -162 Q0 -146 -54 -162Z', tpFill('madder1', 'a'), 4, TP.ink);
  return s + pth('M-74 -60 C-72 -36 -66 -22 -56 -10 M74 -60 C72 -36 66 -22 56 -10', 'none', 2.6, TP.madder[1]);
}
function layerV24(n) {
  const y = LEVEL_V24(n);
  if (n === 8) return [[-32, -184], [0, -188], [32, -184], [-16, -196], [17, -196], [0, -206]].map(([x, yy]) => flatV21(x, yy, 18)).join('');
  return (n % 2 ? [-40, 0, 40] : [-20, 20]).concat(n % 2 || n === 2 ? [] : [-56, 56]).map(x => flatV21(x, y, 19)).join('');
}

// The apple tree outside, at each age. Foot at (0,0).
const APPLES_V24 = [[-46, -196], [-12, -232], [30, -212], [-30, -150], [12, -168], [48, -160], [4, -268]];
function treeV24(n) {
  if (n === 0) return g('scale(.95)', tpYoungTree());
  if (n === 1) return g('scale(1.5)', tpYoungTree());
  const h = [0, 0, 210, 256, 290, 300, 306, 306, 306][n], dye = n === 8 ? 'weld' : n === 4 ? 'sage1' : 'sage';
  let s = g('scale(.88,1)', tpTree(0, 0, h, dye, 'a'));
  if (n === 4) for (const [x, y] of APPLES_V24.concat([[-60, -168], [20, -250], [-34, -256], [58, -196], [-6, -198], [-16, -126], [28, -134]])) {
    for (let a = 0; a < 360; a += 72) s += g(`translate(${x},${y}) rotate(${a})`, ell(0, -7, 5, 6.4, '#f4d3cd', 1.8, TP.ink));
    s += circ(x, y, 3.6, TP.weld[0], 1.4, TP.ink);
  }
  if (n >= 5) APPLES_V24.forEach(([x, y], i) => {
    if (n >= 7 && i === 3) return;
    const r = n === 5 ? 7 : 13;
    s += circ(x, y, r, n === 5 ? TP.lime[1] : TP.madder[0], 2.8, TP.ink) + pth(`M${x} ${y - r + 2} q1 -6 5 -8`, 'none', 2.4, TP.ink) + (n > 5 ? pth(`M${x - 7} ${y - 2} q1 -5 5 -6`, 'none', 2.4, '#f0b0a0') : '');
  });
  return s;
}
function appleV24(bitten) {
  let s = pth(bitten ? 'M-16 -2 C-16 -18 -4 -17 0 -13 C3 -16 6 -17 9 -16 C4 -12 6 -7 11 -6 C5 -2 7 5 12 7 C9 14 4 16 0 13 C-6 17 -16 12 -16 -2Z' : 'M-17 -2 C-17 -19 -4 -18 0 -14 C4 -18 17 -19 17 -2 C17 12 6 17 0 14 C-6 17 -17 12 -17 -2Z', TP.madder[0], 3.2, TP.ink);
  return s + pth('M0 -13 q1 -8 6 -11', 'none', 3, TP.ink);
}

// The old man's grandchild: on his knee on the right, and on the left coming
// to the door for an apple.
const KID_V24 = Object.assign({}, TP_CHILD, { hair: 'madder', skin: TP_SKIN[1], tunic: 'weld1', hose: 'sage' });
const KIDAT_V24 = { x: 466, y: 654, k: 1.12 };
// Where the grandchild's hand is, in the picture, for a pose.
function kidHandV24(arms) { const h = tpArms(KID_V24, arms).near; return [KIDAT_V24.x + h[2] * KIDAT_V24.k, KIDAT_V24.y + h[3] * KIDAT_V24.k]; }

function pageV24() {
  const W = MAN_V24, G = closeV20(W.sp, W.k, { stride: .3 });
  let s = tpGround() + tpRoomDamp5();
  // the doorway they share, with a post up the middle: it is spring on his
  // young side and winter on his old side
  const door = 'M418 660 L418 236 Q574 160 730 236 L730 660Z';
  let left = rct(410, 150, 170, 520, 'url(#tp-linen)', 0, 'none') + tpSun(446, 262, 17) + tpHills([[400, 520], [480, 500], [580, 512]], 'sage1', 'a', 0, 2401) + tpHills([[400, 604], [490, 594], [580, 602]], 'sage', 'b', 4, 2402);
  left += g('translate(490,624)', [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => `<g class="tree${n}V24" style="opacity:${n ? 0 : 1}">${treeV24(n)}</g>`).join(''));
  let right = rct(574, 150, 170, 520, tpFill('woad1', 'a'), 0, 'none') + tpHills([[570, 512], [650, 498], [740, 514]], 'snow1', 'a', 0, 2403) + tpHills([[570, 602], [650, 592], [740, 606]], 'snow', 'b', 0, 2404);
  right += g('translate(660,624) scale(.88,1)', tpTree(0, 0, 306, 'sage', 'a')) + tpShape('M566 404 C576 330 616 314 660 314 C706 314 744 330 752 404 C734 386 722 402 706 388 C692 402 678 386 660 398 C644 386 628 402 612 388 C598 402 584 388 566 404Z', 'snow', 'a', 3.4) + tpSnowKnots(2405, 594, 722, 200, 620, 16, 6);
  s += `<clipPath id="doorV24"><path d="${door}"/></clipPath><clipPath id="doorV24l"><rect x="400" y="140" width="174" height="530"/></clipPath><clipPath id="doorV24r"><rect x="574" y="140" width="170" height="530"/></clipPath>`;
  s += g('', g('', left, { 'clip-path': 'url(#doorV24l)' }) + g('', right, { 'clip-path': 'url(#doorV24r)' }), { 'clip-path': 'url(#doorV24)' });
  s += pth(door, 'none', 22, TP.ink) + pth(door, 'none', 14, TP.walnut[1]);
  s += tpShape('M552 126 L596 126 L596 726 L552 726Z', 'walnut1', 'c', 4.4);
  // a notch for every week, all the way up it
  let cuts = '';
  for (let y = 142; y < 700; y += 36) cuts += `M562 ${y} v19 M569 ${y} v19 M576 ${y} v19 M583 ${y} v19 M558 ${y + 17} l31 -14 `;
  s += pth(cuts, 'none', 2.8, TP.walnut[0]);

  // ---- young: a bare room, a shelf with one bowl on it, his spade
  s += tpShape('M30 262 L196 262 L196 276 L30 276Z', 'walnut1', 'a', 4) + tpShape('M60 262 C52 248 50 236 50 230 L118 230 C118 236 114 250 106 262Z', 'woad', 'c', 4);
  s += g('translate(38,740) rotate(-5) scale(1.9)', tpSpade());
  const foot = POT_V24.y;
  s += tpLimb(`M248 742 L258 ${foot + 12} M352 742 L342 ${foot + 12}`, 11, 'walnut') + tpShape(`M218 ${foot} L382 ${foot} L382 ${foot + 17} L218 ${foot + 17}Z`, 'walnut1', 'a', 4.4);
  const coins = [1, 2, 3, 4, 5, 6, 7, 8].map(n => `<g class="lay${n}V24" style="opacity:0">${layerV24(n)}</g>`).join('');
  const falling = g(`translate(0,${0})`, `<g class="coinV24" style="transform:translate(0px,-282px);opacity:0">${coinV21(22)}</g>`);
  s += g(`translate(${POT_V24.x},${foot})`, potV24(coins + falling));
  // himself; the older faces wait their turn
  const older = [Object.assign({}, W.sp, { beard: 'long' }), Object.assign({}, W.sp, { beard: 'long', hair: 'slate1' }), Object.assign({}, W.sp, { beard: 'long', hair: 'snow1' })];
  const heads = [W.sp].concat(older).map((sp, i) => `<g class="ageF${i}V23"${i ? ' style="opacity:0"' : ''}>${closeV20(sp, W.k).head({ eyes: 'open', mouth: 'smile' })}</g>`).join('');
  s += g(`translate(${W.x},${W.y})`, `${armV23(W, 'mf', [48, -218])}${G.legs}${G.body}${g(`translate(${f(G.neck[0])},${f(G.neck[1])})`, `<g class="nodV24">${g(`translate(${f(-G.neck[0])},${f(-G.neck[1])})`, heads)}</g>`)}${armV23(W, 'mn', DROP_V24, { fist: fistV20(15, W.sp.skin), palm: palmV23(15, W.sp.skin) }, { tool: `<g class="heldV24">${g('translate(4,16)', coinV21(20))}</g>` })}`);

  // ---- old: a fire in the hearth, and something good on every shelf
  s += tpStones(1092, 1220, 126, 740, 36) + tpLine('M1092 740 L1092 126', 4.4) + tpShape('M1060 372 L1220 372 L1220 396 L1060 396Z', 'walnut', 'a', 4.2);
  s += tpShape('M1122 740 L1122 560 Q1160 486 1220 500 L1220 740Z', 'walnut', 'c', 4.6);
  s += tpLimb('M1136 728 L1216 708 M1136 708 L1216 730', 13, 'walnut1');
  s += g('translate(1172,716) scale(1.04,1.1)', `<g class="oldraider5-fire">${flamesV21(1, ['madder', 'tawny', 'weld'])}</g>`);
  s += tpRobin(1100, 346, 1.02, true) + g('translate(1164,372) scale(.34)', loafV23(0));
  s += tpShape('M770 320 L1000 320 L1000 334 L770 334Z', 'walnut1', 'a', 4) + g('translate(820,320) scale(.44)', loafV23(0)) + g('translate(868,320) scale(.3)', loafV23(0));
  s += tpShape('M904 290 L966 290 C964 308 952 320 935 320 C918 320 906 308 904 290Z', 'woad', 'c', 4) + ell(935, 290, 31, 7, tpFill('weld', 'a'), 3.4, TP.ink) + tpSteam(924, 276, 1) + tpSteam(946, 274, .8);
  // the man himself, in his chair, with his feet up and a child on his knee
  const SX = 926, SY = 634;
  let old = tpLimb(`M${SX - 40} 716 L${SX - 46} 506 M${SX + 34} 716 L${SX + 32} 650`, 9, 'walnut') + tpShape(`M${SX - 52} 516 L${SX - 36} 516 L${SX - 32} 640 L${SX - 48} 640Z`, 'madder', 'c', 3) + tpShape(`M${SX - 48} 640 L${SX + 46} 640 L${SX + 46} 654 L${SX - 48} 654Z`, 'walnut1', 'a', 3);
  old += tpLimb('M1032 716 L1038 660 M1074 716 L1068 660', 6, 'walnut') + tpShape('M1020 648 L1084 648 L1084 662 L1020 662Z', 'madder1', 'a', 3);
  old += g(`translate(${SX},${SY})`, tpSitOldRaider5(TP_OLD_OldRaider5, { arms: 'give', mouth: 'smile', eyes: 'shut', lean: -4 }, 'sitV24a'));
  old += g(`translate(${SX + 48},${SY - 24}) scale(.82)`, tpSitOldRaider5(KID_V24, { arms: 'point', mouth: 'smile', eyes: 'big', dangle: true }, 'sitV24b'));
  s += g('translate(880,616) scale(1.48) translate(-926,-634)', old);
  // the very same pot, beside his chair, full
  s += g('translate(776,738) scale(.74)', potV24([1, 2, 3, 4, 5, 6, 7, 8].map(layerV24).join('')));

  // his grandchild, who comes to the doorstep when there are apples: one hand
  // out to catch it, and then a good big bite
  const kid = (o, held) => g(`translate(${KIDAT_V24.x},${KIDAT_V24.y}) scale(${KIDAT_V24.k})`, tpPerson(KID_V24, Object.assign({ stride: .3 }, o))) + held, bite = kidHandV24('bite');
  s += `<g clip-path="url(#doorV24)"><g class="kidV24" style="opacity:0;pointer-events:none"><g class="kidHopV24"><g class="kid0V24">${kid({ arms: 'show', eyes: 'big', mouth: 'smile' }, '')}</g><g class="kid1V24" style="opacity:0">${kid({ arms: 'bite', eyes: 'shut', mouth: 'smile' }, g(`translate(${f(bite[0] + 8)},${f(bite[1] - 8)}) scale(.8)`, appleV24(true)))}</g></g></g></g>`;
  s += `<g class="appleV24" style="opacity:0;transform:translate(460px,474px)">${appleV24(false)}</g>`;
  return `<g data-tap="potV24" data-hint="no">${s}</g>` + readyV24() + tpBorder('coins', tpSunAt(11));
}
// A few gold sparkles round the pot: tap here.
function readyV24() { return g(`translate(${POT_V24.x},${POT_V24.y - 100})`, `<g style="pointer-events:none">${readyV21(104, 112)}</g>`); }

/* ---------- the coins ---------- */

function coinTapV24(c, n) {
  const pg = c.pg, q = k => pg.querySelector(k), W = MAN_V24, D = DROP_V24, top = LEVEL_V24(n) - (n === 8 ? 14 : 4), ty = y => `translate(0px,${f(y)}px)`;
  // he lets go; it drops in; and he feels in his pouch for the next one
  pickV23(pg, ['mnH_fistV23', 'mnH_palmV23'], [[0, 0], [140, 1], [500, 0], [501, 0]]);
  moveV23(pg, W, 'mn', n < 8 ? [[0, D.concat([0])], [90, [D[0], D[1] - 10, 0]], [180, D.concat([0])], [480, PURSE_V24.concat([0])], [600, PURSE_V24.concat([0])], [900, D.concat([0])]] : [[0, D.concat([0])], [90, [D[0], D[1] - 10, 0]], [180, D.concat([0])], [600, [120, -290, 0]]]);
  playV20(pg, q('.coinV24'), 'transform', [[140, ty(-282), 'ease-in'], [300, ty(top)], [310, ty(top)]]);
  playV20(pg, q('.coinV24'), 'opacity', [[149, 0, 'step-end'], [150, 1], [300, 0, 'step-end'], [301, 0]]);
  playV20(pg, q('.heldV24'), 'opacity', n < 8 ? [[0, 1, 'step-end'], [150, 0], [560, 0, 'step-end'], [561, 1]] : [[0, 1, 'step-end'], [150, 0], [151, 0]]);
  playV20(pg, q(`.lay${n}V24`), 'opacity', [[0, 0, 'step-end'], [290, 1], [291, 1]]);
  playV20(pg, q('.nodV24'), 'transform', [[0, 'rotate(0deg)', 'ease-out'], [300, 'rotate(7deg)', 'ease-in-out'], [700, 'rotate(0deg)']]);
  // a year or two older
  const ages = [0, 0, 0, 1, 1, 2, 2, 3, 3];
  pickV23(pg, [0, 1, 2, 3].map(i => `ageF${i}V23`), [[0, ages[n - 1]], [420, ages[n]], [421, ages[n]]]);
  // and the tree is, too
  treeStepV24(pg, n - 1, n, 360);
  c.soon(() => { c.pop(316, 346, 'clink!', 56); c.sparks(POT_V24.x, POT_V24.y + top, 8, ['#f8f5ec', '#d9dfe2', '#ffffff'], 70, 3); }, 280);
  if (n === 4) c.soon(() => c.sparks(490, 420, 14, ['#f4d3cd', '#ffffff', '#f4d3cd'], 110, 4), 500);
  if (n === 7) kidV24(c);
  if (n === 8) {
    // full up! and a long warm wiggle by the fire
    pickV23(pg, ['kid0V24', 'kid1V24'], [[0, 0], [500, 1], [501, 1]]);
    playV20(pg, q('.kidHopV24'), 'transform', [[500, 'translate(0px,0px)', 'ease-out'], [600, 'translate(0px,-12px)', 'ease-in'], [700, 'translate(0px,0px)']]);
    playV20(pg, q('.appleV24'), 'opacity', [[0, 1, 'step-end'], [500, 0], [501, 0]]);
    c.soon(() => c.pop(474, 470, 'crunch!', 46), 500);
    c.soon(() => c.once(c.svg, 'oldraider5-wiggle', 2600), 900);
    c.soon(() => c.pop(1030, 470, 'wiggle, wiggle!', 50), 1000);
    c.soon(() => c.pop(900, 392, 'aaah!', 64), 2200);
  }
}
function treeStepV24(pg, from, to, t) {
  for (let i = 0; i <= 8; i++) if (i !== from && i !== to) pg.querySelector(`.tree${i}V24`).style.opacity = 0;
  const a = pg.querySelector(`.tree${from}V24`), b = pg.querySelector(`.tree${to}V24`);
  playV20(pg, a, 'opacity', [[t - 1, 1, 'step-end'], [t, 0], [t + 1, 0]]);
  playV20(pg, b, 'opacity', [[t - 1, 0, 'step-end'], [t, 1], [t + 1, 1]]);
  playV20(pg, b, 'transform', [[t, 'scale(.86,.78)', 'ease-out'], [t + 200, 'scale(1.03,1.07)', 'ease-in-out'], [t + 340, 'scale(1,1)']]);
}
// The grandchild runs up to the door, an apple comes off the tree, and there is
// a hand under it.
function kidV24(c) {
  const pg = c.pg, q = k => pg.querySelector(k), [hx, hy] = kidHandV24('show'), at = y => `translate(${f(hx)}px,${f(hy - 13 + y)}px)`;
  playV20(pg, q('.kidV24'), 'opacity', [[380, 0, 'step-end'], [400, 1], [401, 1]]);
  playV20(pg, q('.kidHopV24'), 'transform', [[400, 'translate(-96px,0px)', 'ease-out'], [500, 'translate(-64px,-16px)', 'ease-in'], [600, 'translate(-32px,0px)', 'ease-out'], [700, 'translate(-12px,-12px)', 'ease-in'], [790, 'translate(0px,0px)'], [960, 'translate(0px,0px)', 'ease-out'], [1040, 'translate(0px,5px)', 'ease-in-out'], [1100, 'translate(0px,0px)']]);
  playV20(pg, q('.appleV24'), 'opacity', [[360, 0, 'step-end'], [370, 1], [371, 1]]);
  playV20(pg, q('.appleV24'), 'transform', [[370, 'translate(460px,474px)'], [560, `translate(${f(hx)}px,430px)`, 'ease-in'], [960, at(0), 'ease-out'], [1040, at(6)], [1100, at(0)]]);
  c.soon(() => c.pop(486, 424, 'got it!', 46), 980);
}
// Everything runs backwards, much too fast, to the very first coin.
function againV24(c) {
  const pg = c.pg, q = k => pg.querySelector(k);
  for (let n = 8; n > 0; n--) {
    const t = (8 - n) * 110;
    playV20(pg, q(`.lay${n}V24`), 'opacity', [[t, 1, 'step-end'], [t + 60, 0], [t + 61, 0]]);
  }
  const trees = [], ages = [];
  for (let n = 8; n >= 0; n--) { trees.push([(8 - n) * 110, n]); ages.push([(8 - n) * 110, [0, 0, 0, 1, 1, 2, 2, 3, 3][n]]); }
  pickV23(pg, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `tree${i}V24`), trees);
  pickV23(pg, [0, 1, 2, 3].map(i => `ageF${i}V23`), ages);
  playV20(pg, q('.kidHopV24'), 'transform', [[0, 'translate(0px,0px)', 'ease-out'], [150, 'translate(-50px,-16px)', 'ease-in'], [320, 'translate(-110px,0px)', 'step-end'], [330, 'translate(0px,0px)']]);
  playV20(pg, q('.kidV24'), 'opacity', [[0, 1, 'step-end'], [320, 0], [321, 0]]);
  pickV23(pg, ['kid0V24', 'kid1V24'], [[0, 1], [330, 0], [331, 0]]);
  q('.appleV24').style.transform = 'translate(460px,474px)';
  moveV23(pg, MAN_V24, 'mn', [[0, [120, -290, 0]], [500, PURSE_V24.concat([0])], [700, PURSE_V24.concat([0])], [1000, DROP_V24.concat([0])]]);
  playV20(pg, q('.heldV24'), 'opacity', [[0, 0, 'step-end'], [600, 1], [601, 1]]);
  c.soon(() => c.pop(316, 346, 'again!', 58), 700);
}
const STEPS_V24 = [1, 2, 3, 4, 5, 6, 7].map(n => ({ ms: n === 7 ? 1250 : 760, go: c => coinTapV24(c, n) })).concat([{ ms: 2600, go: c => coinTapV24(c, 8) }, { ms: 1050, go: againV24 }]);
