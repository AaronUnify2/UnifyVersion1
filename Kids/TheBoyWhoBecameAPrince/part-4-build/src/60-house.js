/* =====================================================================
   THE OGRE'S HOUSE · pages 19 and 21
   ===================================================================== */

/* ---------- the foreman's muddy boots ----------
   A tall black pair, caked with mud and standing on somebody else's polished
   table. The table's top at y = 0; about 110 wide. */
function muddyBoots4() {
  const one = (x, k, lean) => g(`translate(${x},0) rotate(${lean}) scale(${k})`, pth('M-17 -78 C-18 -50 -15 -34 -18 -16 L-18 -4 L34 -4 C38 -18 28 -26 14 -28 C12 -44 16 -60 17 -78Z', '#2c2730', 2.6) + pth('M-19 -84 Q0 -92 19 -84 L17 -70 Q0 -62 -17 -70Z', '#463f4c', 2.4) + ell(0, -84, 18, 5, '#15121a', 1.8) + rct(-20, -6, 57, 7, '#1a1410', 1.8, INK, { rx: 2 }) +
    pth('M-19 -22 C-8 -30 2 -18 12 -24 C24 -28 36 -20 37 -6 L-19 -6Z', '#7a5632', 1.6, '#4a2f1a') + pth('M-12 -40 q5 -5 9 1 q-2 8 -9 -1 M4 -52 q5 -3 7 2 q-3 5 -7 -2', '#7a5632', 1.4, '#4a2f1a') + pth('M-11 -74 C-12 -58 -10 -46 -12 -34', 'none', 2.2, 'rgba(255,255,255,.3)'));
  let s = pth('M-52 4 C-62 -3 -34 -8 -16 -5 C6 -9 34 -8 50 -4 C66 -2 62 6 44 7 C10 10 -36 10 -52 4Z', '#7a5632', 1.8, '#4a2f1a');
  s += one(-24, 1, -3) + one(22, .98, 4);
  return s + pth('M-40 7 C-42 16 -36 22 -35 12 M30 7 C28 20 35 26 35 12', '#7a5632', 1.4, '#4a2f1a');
}
// Boots's little prints, one behind the other, from far to near.
function bootPrints4(list) {
  return list.map(([x, y, k, a]) => g(`translate(${x},${y}) rotate(${a}) scale(${k})`, pth('M-5 -9 C-6 -16 6 -16 5 -9 L4 -1 H-4Z M-3.6 2 H3.6 L3.4 7 Q0 9 -3.4 7Z', 'rgba(70,45,20,.55)', 0, 'none'))).join('');
}

/* ---------- page 19 ---------- */
const LOG419 = { x: 226, y: 590, r: 30 };
// Page 19: Meanwhile, Boots had reached a grand old house at the foot of the
// mountain, where the foreman of the woodcutters now lived. Straight on from
// the gate, under a sky that is clouding over. It is a handsome old place, with
// gables and tall chimneys and a stone owl on each gatepost; but logs are
// heaped up to its windows, the flower beds are trampled flat and a sign says
// KEEP OUT. There is no flag on the flagpole. Boots marches up the path, tail
// high. In a round gold picture, what he can see through the window: muddy
// boots standing on a polished table, and a portrait hanging crooked. Tap the
// sign and it creaks; tap the window and the portrait tips; tap the logs and
// the top one rolls off; tap Boots.
function p4Page19() {
  const r = rng(4190);
  let s = greySky4('skyP4p19', .42, 440);
  s += northMountain(640, 470, 1280, 440) + rainCloud4(330, 64, 300, 0) + rainCloud4(1060, 100, 330, 0);
  s += bareSlope4(x => 330 - 34 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 6 * Math.sin(x / 58), 480, 4191);
  // what used to be the lawn, all ruts and mud, and a few poor flowers
  s += pth('M-10 474 C260 458 520 470 760 462 C960 458 1100 466 1210 456 L1210 810 L-10 810Z', '#9d9a62', 2.4, '#6f6c40');
  for (const [x, y, w, k] of [[170, 606, 150, 1], [1010, 598, 170, -1], [330, 640, 90, 1], [900, 636, 110, -1]]) s += pth(`M${x - w} ${y + 6} q${w} ${-16 * k} ${w * 2} ${-4 * k} M${x - w + 12} ${y + 22} q${w} ${-16 * k} ${w * 2} ${-4 * k}`, 'none', 6, '#7d6138', { opacity: .5, 'stroke-linecap': 'round' });
  s += g('translate(600,572) scale(.98)', manorHouse({ ogre: true }));
  // the path, from the steps to the gate and out to us
  s += pth('M556 576 L644 576 L690 740 L510 740Z', '#cdb98a', 2.2, '#9a8658');
  // garden wall and gates
  s += pth('M-10 742 C300 734 900 734 1210 742 L1210 810 L-10 810Z', '#a7a26a', 2.2, '#6f6c40') + pth('M498 742 L702 742 L790 812 L410 812Z', '#d8c596', 2.2, '#9a8658');
  // Boots on the far side of the gate, going and coming back: only in the joke
  s += `<g class="in419"><g class="path419">${ell(0, 0, 36, 5, 'rgba(40,30,10,.3)', 0, 'none')}<g class="sway419"><g class="back419">${g('scale(1.18)', bootsBehind4())}</g><g class="front419">${bootsUp('stand', { eyes: 'wide' })}</g></g></g></g>`;
  s += g('translate(600,744) scale(1.12)', manorGate({ reach: 620 }));
  s += `<g data-tap="sign419" data-px="600" data-py="560">${rct(512, 572, 180, 150, 'transparent', 0, 'none')}${g('translate(609,634) scale(1.12)', keepOutSign().replace('class="keepout"', 'class="keepout sign419"'))}</g>`;
  // what is left of the flowers by the gate, trodden flat
  for (const [x, y, c, d] of [[392, 776, '#d9534a', 1], [424, 792, '#f0c04a', -1], [366, 794, '#f4ecd6', 1], [716, 778, '#8d6bb0', 1], [744, 796, '#f0c04a', 1], [926, 762, '#d9534a', -1], [970, 758, '#f4ecd6', 1]])
    s += pth(`M${x} ${y} q${d * 8} -15 ${d * 24} -9 M${x} ${y} q${-d * 8} -8 ${-d * 15} -3`, 'none', 3.2, '#4f6130', { 'stroke-linecap': 'round' }) + g(`translate(${x + d * 28},${y - 6})`, [0, 72, 144, 216, 288].map(a => g(`rotate(${a})`, ell(0, -6, 3.8, 5, c, 1.4))).join('') + circ(0, 0, 3.2, '#f6d24a', 1));
  // the logs stacked outside, with one on top that isn't at all steady
  const end = (x, y, q) => circ(x, y, q, '#7a5230', 3) + circ(x, y, q * .8, '#dcae6e', 1.8) + circ(x, y, q * .54, 'none', 1.5, '#a7783f') + circ(x, y, q * .26, 'none', 1.4, '#a7783f') + ln(x, y, x + q * .62, y - q * .24, '#a7783f', 1.5);
  const q0 = LOG419.r;
  s += ell(196, 796, 190, 12, 'rgba(40,30,10,.3)', 0, 'none');
  s += `<g data-tap="log419" data-px="200" data-py="560">${rct(30, 556, 330, 240, 'transparent', 0, 'none')}`;
  for (const [x, y] of [[58, 766], [118, 766], [178, 766], [238, 766], [298, 766], [88, 714], [148, 714], [208, 714], [268, 714], [118, 662], [178, 662], [238, 662]]) s += end(x, y, q0);
  s += `<g class="log419">${g(`translate(208,610)`, `<g class="logspin419">${end(0, 0, q0)}</g>`)}</g></g>`;
  // an axe in a stump, and chips all round it
  s += ell(1066, 790, 70, 9, 'rgba(40,30,10,.3)', 0, 'none') + g('translate(0,0)', stump(1066, 788, 44)) + g('translate(1070,742) rotate(28)', ln(0, 4, 0, -92, INK, 11) + ln(0, 4, 0, -92, '#a87a4a', 7) + pth('M-8 2 L-10 -22 L10 -22 L26 -28 C32 -14 32 4 24 14 L10 0Z', 'url(#steel)', 2.4));
  for (let i = 0; i < 12; i++) s += g(`translate(${f(968 + r() * 190)},${f(780 + r() * 22)}) rotate(${f(r() * 180)})`, rct(-7, -3, 14, 6, '#e3c08a', 1.3, SEPIA));
  // Boots, marching up to it, with his prints behind him
  s += bootPrints4([[1010, 776, 1, -78], [972, 784, 1, -80], [934, 776, 1, -78], [898, 784, 1, -80]]);
  const at = d => g('translate(824,788) scale(-1.16,1.16)', d);
  s += `<g class="gone419"><g class="go419">${ell(826, 788, 44, 7, 'rgba(40,30,10,.35)', 0, 'none')}<g data-tap="boots419" data-px="820" data-py="610">${rct(764, 604, 124, 190, 'transparent', 0, 'none')}<g class="duck419">` +
    `<g class="walkA419">${at(`<g class="strut419"><g class="tilt419">${bootsUp('march', { eyes: 'bright' })}</g><g class="look419">${bootsUp('march', { eyes: 'wide' })}</g></g>`)}</g><g class="walkB419">${at(bootsUp('marchB', { eyes: 'bright' }))}</g><g class="reach419">${at(bootsUp('reach', { eyes: 'bright' }))}</g></g></g></g></g>`;
  // through the window
  const cx = 128, cy = 140, R = 112, k = .43;
  s += pth(`M273 365 L${cx + 10} ${cy + R} M367 365 L${cx + R - 5} ${cy + 36}`, 'none', 5, INK) + pth(`M273 365 L${cx + 10} ${cy + R} M367 365 L${cx + R - 5} ${cy + 36}`, 'none', 2.4, '#e9c766');
  s += `<g data-tap="peer419" data-px="${cx}" data-py="${cy + 60}"><clipPath id="peer419"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#peer419)">${g(`translate(${cx},${cy}) scale(${k}) translate(-634,-336)`, longRoom({ light: 'rain', noBooks: true, noCoins: true }) + g('translate(566,524) scale(1.3)', muddyBoots4()) + [[672, 9], [704, 13], [736, 6], [820, 10]].map(([x, n]) => coinStack(x, 526, n, 16, x === 704)).join(''))}</g>`;
  s += circ(cx, cy, R + 5, 'none', 11, GOLD) + circ(cx, cy, R + 11, 'none', 2, INK) + circ(cx, cy, R - 1, 'none', 2, INK) + '</g>';
  return s;
}
// The first joke. The sign creaks; Boots reads it, strolls in under the gate
// all the same, and then comes back, because he can't leave it crooked. The
// times are in gags.py. A tap while it is playing is ignored.
function tapSign419(c) {
  if (c.pg.classList.contains('gag419')) return;
  c.pop(600, 570, 'creeeak…', 38);
  if (reduceMotion.matches) return;
  c.once(c.pg, 'gag419', 6650);
  c.pop(812, 590, 'hmm?', 38, 750);
  c.pop(592, 486, 'la la la…', 38, 2450);
  c.pop(690, 566, 'oh!', 42, 3400);
  c.pop(770, 600, 'there.', 38, 4800);
  c.pop(600, 570, 'creeeak…', 38, 5850);
}
function tapPeer419(c) {
  c.once(c.el, 'tipping419', 2200);
  c.pop(140, 290, 'clonk!', 36, 350);
}
function tapLog419(c) {
  c.once(c.el, 'rolling419', 3400);
  c.pop(250, 560, 'rumble…', 34);
  c.pop(420, 700, 'bonk!', 36, 1050);
}
function tapBoots419(c) {
  c.once(c.el, 'strutting419', 1800);
  c.pop(826, 600, 'mrrow!', 34);
}
// Page 19, beside the words, polished: as the crow flies. The map of the
// north again, bolder. The coach keeps to the road, round the foot of the
// mountain, and stops three times (the farm, the windmill and the field).
// Boots goes straight across country, and gets there first. Below, the two
// ways measured off the map, as you would with a piece of string: a straight
// line is the shortest way.
function dv4Crow(k) {
  return g(`scale(${k})`, pth('M-30 2 C-20 -6 -8 -4 0 0 C6 -16 20 -26 34 -26 C24 -18 16 -6 10 2 C18 2 26 6 30 10 C20 10 10 8 2 8 C-6 12 -20 10 -30 2Z', '#2a2a30', 2, INK) + pth('M0 0 C-4 -14 -12 -24 -24 -28 C-18 -16 -14 -6 -10 2Z', '#3a3a44', 2, INK) + circ(-22, 1, 1.8, '#f2d060', 0, 'none') + pth('M-30 2 L-38 4 L-30 6Z', '#c9a04b', 1, INK));
}
function dv4CrowFlies() {
  let s = vigSheet('As the Crow Flies', 419, 30);
  const B = [68, 270], H = [530, 258];
  s += g('translate(300,226) scale(.84)', miniMountain(0, 0, true));
  // the creek under the bridge
  const creek = 'M74 246 C78 262 74 278 68 292 C62 320 70 334 64 356';
  s += pth(creek, 'none', 12, '#5a5a44') + pth(creek, 'none', 8, '#949680');
  // the road, round the foot of the mountain, and its three stops
  const road = [B, [92, 306], [124, 340], [166, 356], [214, 346], [252, 362], [298, 378], [344, 370], [382, 350], [428, 360], [472, 346], [502, 308], H];
  s += pth(smooth([[30, 264]].concat(road)), 'none', 17, SEPIA, { opacity: .55 }) + pth(smooth([[30, 264]].concat(road)), 'none', 13, '#ecd6a2');
  s += g(`translate(${B[0]},${B[1]}) rotate(8)`, rct(-17, -12, 34, 24, '#b0844f', 2, SEPIA) + ln(-8, -12, -8, 12, SEPIA, 1.2) + ln(1, -12, 1, 12, SEPIA, 1.2) + ln(10, -12, 10, 12, SEPIA, 1.2) + ln(-20, -13, 20, -13, SEPIA, 3) + ln(-20, 13, 20, 13, SEPIA, 3));
  s += g('translate(160,330) scale(.84)', MINI.farm() + g('translate(44,-6) scale(1.05)', MINI.turnip())) + g('translate(298,350) scale(.78)', MINI.mill()) + g('translate(436,336) scale(.8)', MINI.field());
  s += stepTag(166, 358, 1) + stepTag(298, 380, 2) + stepTag(428, 362, 3) + g('translate(376,352) scale(.19)', royalCoach());
  s += note(300, 422, 'the coach: by road, 3 stops', 25, 'middle');
  // the old house, and Boots's way to it: straight across
  s += g(`translate(${H[0]},${H[1]}) scale(1.05)`, MINI.house()) + note(570, 160, 'the old house', 24, 'end');
  s += pth(`M${B[0] + 18} ${B[1] - 2} L${H[0] - 50} ${H[1] - 2}`, 'none', 3, '#b4551e', { 'stroke-dasharray': '2 8' });
  s += pawTrail([[B[0] + 24, B[1] - 2], [(B[0] + H[0]) / 2 - 30, (B[1] + H[1]) / 2 - 3], [H[0] - 96, H[1] - 3]], () => 1.15, () => 22, 1, '#b4551e');
  s += g(`translate(${H[0] - 66},${H[1] - 2}) scale(.26)`, bootsDashN00());
  s += note(36, 212, 'Boots:', 25) + note(36, 240, 'straight across', 25);
  s += g('translate(118,150) rotate(4) scale(-1,1)', dv4Crow(1.05));
  return s + note(300, 474, 'A straight line is the shortest way.', 24, 'middle');
}

/* ---------- page 21 ---------- */
// Page 21: Boots marched straight in, and there sat the foreman, counting his
// coins: the very same sneaky seller from the market! We have come in at the
// door behind Boots, and are looking over his shoulder down the whole long
// room. Grey rain runs down the tall window; nobody has lit the fire. At the
// far end, behind great walls of coins, with one candle, sits a thin man in a
// tall black hat and a plum-coloured coat, holding a coin up to the light. We
// have seen that moustache before. Tap the coins and they clink; tap him and
// he twirls it; tap the candle and it gutters; tap Boots and his ears go up.
function p4Page20() {
  // the foreman, between the table and the wall
  const X = 834, seller = person(SELLER, { arms: { L: 'coin420', R: 'twirl' }, face: Object.assign({ look: -1 }, SELLER_FACE), altFace: { eyes: 'down', brows: 'cross', mouth: 'grin' } });
  const hand = armAt(SELLER, 'coin420', -1)[1];
  let behind = `<g data-tap="twirl420" data-px="${X}" data-py="230">${rct(X - 100, 250, 200, 270, 'transparent', 0, 'none')}`;
  // the old lord's carved chair, much too grand for him
  for (const x of [X - 72, X + 72]) behind += pth(`M${x - 9} 590 L${x - 6} 728 L${x + 6} 728 L${x + 9} 590Z`, '#4c301e', 2.6);
  behind += pth(`M${X - 86} 600 L${X - 86} 288 Q${X - 86} 238 ${X} 224 Q${X + 86} 238 ${X + 86} 288 L${X + 86} 600Z`, '#5d3c26', 3) + pth(`M${X - 68} 590 L${X - 68} 296 Q${X - 66} 258 ${X} 246 Q${X + 66} 258 ${X + 68} 296 L${X + 68} 590Z`, '#7b3440', 2.4) + g(`translate(${X},222)`, owlBadge(0, 0, 1.5));
  for (const [x, y] of [[-34, 320], [34, 320], [0, 290]]) behind += circ(X + x, y, 3.4, '#c9a04b', 1.4);
  // he sits in it in his socks: his boots are on the table
  for (const d of [-1, 1]) behind += limb(`M${X + d * 25} 596 L${X + d * 27} 700`, 30, '#2a2430') + pth(`M${X + d * 27 - 12} 690 L${X + d * 27 + 12} 690 L${X + d * 27 + 14} 716 Q${X + d * 27} 728 ${X + d * 27 - 14} 716Z`, '#b9b2a4', 2.4) + ln(X + d * 27 - 12, 698, X + d * 27 + 12, 698, '#8d2f36', 4);
  behind += circ(X + 31, 715, 4.4, '#ecd2b4', 1.6);
  behind += pth(`M${X - 62} 540 L${X - 66} 606 Q${X - 34} 626 ${X} 606 Q${X + 34} 626 ${X + 66} 606 L${X + 62} 540Z`, '#45324f', 2.6) + ln(X, 560, X, 606, INK, 1.6) + rct(X - 88, 602, 176, 15, '#6e482d', 2.6, INK, { rx: 4 });
  behind += `<clipPath id="sit420"><rect x="500" y="100" width="700" height="470"/></clipPath><g clip-path="url(#sit420)">` + g(`translate(${X},776) scale(1.46)`, fineLines(`<g class="nod">${seller}</g>` + g(`translate(${f(hand[0] - 2)},${f(hand[1] - 13)})`, circ(0, 0, 9.5, '#f0c94e', 1.8) + circ(0, 0, 6.2, 'none', 1.2, '#b8902e') + star4(8, -8, 7, '#fff8d8')), .8)) + '</g></g>';
  let s = longRoom({ light: 'rain', behind, noCoins: true });
  // his walls of coins, and the one candle
  const T = ROOM.table[2] + 6, rr = rng(420);
  let wall = '';
  const stack = [[640, 13], [672, 20], [704, 15], [736, 7], [932, 7], [964, 14], [996, 22], [1028, 17]];
  stack.forEach(([x, n], i) => { wall += `<g class="stack420" style="animation-delay:${i * 60}ms">${coinStack(x, T, n, 16, i % 3 === 1)}</g>`; });
  for (const cx of [786, 882]) for (let i = 0; i < 13; i++) { const t = i / 13; wall += coinTilt(cx + (rr() - .5) * 60 * (1 - t), T - 4 - t * 22 - rr() * 3, 11, (rr() - .5) * 50); }
  s += circ(1074, 452, 210, 'url(#glowWarm)', 0, 'none', { opacity: .8 });
  s += `<g data-tap="clink420" data-px="690" data-py="400">${rct(624, 410, 126, 120, 'transparent', 0, 'none')}${rct(916, 400, 126, 130, 'transparent', 0, 'none')}${wall}</g>`;
  // his muddy boots, as we saw them through the window
  s += g('translate(566,524) scale(1.16)', muddyBoots4());
  s += `<g data-tap="candle420" data-px="1076" data-py="400">${rct(1012, 372, 160, 160, 'transparent', 0, 'none')}${g('translate(1078,524) scale(1.3)', rct(-17, -7, 34, 7, GOLD, 2) + rct(-6, -46, 12, 40, '#f4ecd6', 2) + pth('M-6 -42 q-5 12 0 20 M6 -44 q5 8 1 18', 'none', 2.4, '#e2d6b4') + `<g class="flame420">${pth('M0 -46 C-9 -56 -3 -64 0 -76 C3 -64 9 -56 0 -46Z', '#ffcf5a', 1.8)}</g>`)}</g>`;
  // Boots, close to us, from behind
  s += ell(238, 786, 150, 16, 'rgba(10,6,16,.45)', 0, 'none');
  s += `<g data-tap="ears420" data-px="240" data-py="440">${g('translate(238,790) scale(3.02)', fineLines(bootsBehind4(), .62))}</g>`;
  return s;
}
// Counting: one hand up by his shoulder with a coin between finger and thumb.
EXTRA_POSES.coin420 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .1, sy - H * .06]];
// Boots standing on two legs, seen from behind, looking a little to the right:
// tall ears, a broad striped back, his tail up, and his boots. About 124 tall.
function bootsBehind4() {
  const F = CAT.fur, D = CAT.dark;
  let s = limb('M14 -34 C40 -30 52 -54 44 -78 C40 -92 28 -92 30 -80', 10, F) + pth('M28 -39 L31 -29.5 M38.5 -50 L47 -45 M41 -66 L50.6 -67 M36 -80 L43 -86', 'none', 2.6, D);
  // his legs, in their boots
  for (const x of [-12, 12]) s += limb(`M${x} -40 L${x} -20`, 12, F) + limb(`M${x} -22 L${x} -8`, 14, LEATHER.boot) + ell(x, -4, 11, 5.4, LEATHER.boot, 2.4) + pth(`M${x - 11} -30 L${x + 11} -30 L${x + 8} -19 L${x - 8} -19Z`, LEATHER.cuff, 2.2);
  // his back, with its stripes, and his arms, paws on hips
  s += limb('M-18 -82 L-31 -64 L-18 -52', 9.4, F) + limb('M18 -82 L31 -64 L18 -52', 9.4, F);
  s += pth('M-17 -90 C-24 -78 -27 -52 -24 -40 Q0 -28 24 -40 C27 -52 24 -78 17 -90Z', F, 2.4) + pth('M-8 -78 Q0 -72 8 -78 M-12 -66 Q0 -59 12 -66 M-13 -53 Q0 -46 13 -53', 'none', 2.6, D);
  // the back of his head, his ears and a glimpse of whisker
  let h = '';
  for (const d of [-1, 1]) h += `<g class="ear420">${pth(`M${d * 21} -106 L${d * 21.5} -134 L${d * 4} -119Z`, F, 2.3) + pth(`M${d * 19.6} -121 L${d * 13} -116`, 'none', 2.2, D)}</g>`;
  h += pth('M24 -97 l16 -4 M24 -94 l17 1 M23 -91 l15 6 M-23 -95 l-13 -3 M-23 -92 l-13 3', 'none', 1.2, '#fbf6ea') + pth('M18 -102 C27 -102 31 -95 26 -90 Q22 -86 14 -88Z', '#fbf6ea', 2) + ell(0, -103, 24, 21, F, 2.4) + pth('M-9 -120 Q0 -113 9 -120 M-13 -110 Q0 -101 13 -110 M-11 -99 Q0 -91 11 -99', 'none', 2.6, D);
  return s + h;
}
function tapClink420(c) {
  c.once(c.el, 'clinking420', 1300);
  c.pop(606, 396, 'clink, clink!', 32);
}
function tapTwirl420(c) {
  c.once(c.el, 'cheer', 2200);
  c.pop(838, 216, 'all mine…', 32);
}
function tapCandle420(c) {
  c.once(c.el, 'guttering420', 1600);
  c.pop(1060, 400, 'fffft…', 30);
}
function tapEars420(c) {
  c.once(c.el, 'pricking420', 1500);
  c.pop(300, 400, 'prrp?', 38);
}

// The places he has been seen in, each about 170 wide round 0,0, with his hat
// ringed in red.
const hatHim4 = (k, x, y, o) => g(`translate(${x},${y}) scale(${k})`, person(SELLER, o));
const hatRing4 = (x, y) => ell(x, y, 30, 25, 'none', 4.4, '#c0302a');
// the market, where he sold a whole pile for one coin
const hatMarket4 = () => rct(-90, -90, 180, 160, '#bfe0ee', 0, 'none') + rct(-90, 30, 180, 60, '#d9c79a', 1.6, SEPIA) + boardHeap(6, 54, 74, 6, 10, 2001) + hatHim4(.37, -36, 64, { arms: { L: 'down', R: 'gesture' }, face: SELLER_FACE }) + hatRing4(-36, -46);
// the mountain, where he pointed at the next tree
const hatMountain4 = () => rct(-90, -90, 180, 160, '#cfe6f2', 0, 'none') + pth('M-90 70 L-90 0 L-30 -50 L20 -20 L90 -70 L90 70Z', '#a796ab', 1.8, '#5a5270') + pth('M-90 70 L-90 30 Q0 -6 90 14 L90 70Z', '#c9ab78', 1.8, '#8a6a3c') + fir(-52, 40, 92) + stump(66, 58, 10) + stump(-14, 64, 9) + hatHim4(.37, 34, 64, { arms: { L: 'point', R: 'down' }, face: SELLER_FACE }) + hatRing4(34, -46);

// Page 21, beside the words: a true coin rings. Traders tested a coin by
// dropping it on stone. Real silver rings, a long clear "ting"; a fake, made
// of cheap metal with only a skin of silver, lands with a dull thud. That is
// where "to ring true" comes from.
// A coin seen at a slant, its face up: r across, t thick; tilt in degrees.
function dv4Coin(x, y, r, tilt, o = {}) {
  const ry = r * .5, t = o.t || 7, face = o.face || '#dfe3e7', edge = o.edge || '#9aa2aa';
  let s = pth(`M${-r} 0 L${-r} ${t} A${r} ${ry} 0 0 0 ${r} ${t} L${r} 0Z`, edge, 2, SEPIA) + ell(0, 0, r, ry, face, 2.2, SEPIA);
  // the king's crown stamped on it, squashed by the slant
  s += ell(0, 0, r * .78, ry * .78, 'none', 1.4, SEPIA, { opacity: .55 }) + g(`scale(1,.5)`, pth(`M${f(-r * .38)} ${f(r * .2)} L${f(-r * .42)} ${f(-r * .22)} L${f(-r * .2)} 0 L0 ${f(-r * .3)} L${f(r * .2)} 0 L${f(r * .42)} ${f(-r * .22)} L${f(r * .38)} ${f(r * .2)}Z`, 'none', 2.2 * 1.4, SEPIA, { opacity: .7 }));
  s += ell(-r * .34, -ry * .36, r * .26, ry * .16, 'rgba(255,255,255,.8)', 0, 'none');
  return g(`translate(${f(x)},${f(y)}) rotate(${tilt})`, s);
}
// Sound going out both ways from x, y: n arcs, gap apart.
function dv4Rings(x, y, n, gap, col) {
  let s = '';
  for (let i = 1; i <= n; i++) for (const k of [-1, 1]) {
    const r = 34 + i * gap, a = 40 * Math.PI / 180;
    s += pth(`M${f(x + k * Math.cos(a) * r)} ${f(y - Math.sin(a) * r)} A${r} ${r} 0 0 ${k > 0 ? 1 : 0} ${f(x + k * Math.cos(a) * r)} ${f(y + Math.sin(a) * r)}`, 'none', 3.4, col, { opacity: f(1 - i * .12) });
  }
  return s;
}
function dv4CoinRing() {
  let s = vigSheet('A True Coin Rings', 420, 32);
  // the stone step: its worn top and its front, with chisel marks
  s += pth('M30 330 L570 330 L566 346 L34 346Z', '#dcd6c8', 2.4, SEPIA) + rct(34, 346, 532, 52, '#bdb5a3', 2.4, SEPIA) + rct(34, 346, 532, 52, 'url(#hatch)', 0, 'none', { opacity: .35 });
  for (const x of [120, 236, 352, 470]) s += ln(x, 346, x + 4, 398, SEPIA, 1.6, { opacity: .6 });
  // real silver, just bouncing off it, ringing out
  s += dv4Rings(160, 246, 4, 24, '#4f7fb0') + dv4Coin(160, 246, 44, -18);
  s += pth('M138 326 l-10 -10 M160 324 v-13 M182 326 l10 -10', 'none', 2.4, SEPIA);
  s += note(160, 140, 'ting-g-g-g!', 30, 'middle');
  // a fake, flat on the step where it fell
  s += dv4Coin(440, 322, 44, 0, { face: '#d7dadd', edge: '#8a8f96' });
  s += pth('M384 316 h-20 M386 302 l-14 -8', 'none', 2.6, SEPIA) + note(430, 290, 'thud.', 30, 'middle');
  // and the fake cut in half: only a skin of silver, cheap metal inside
  const cx = 440, cy = 162, r = 66, t = 30;
  s += pth(`M${cx - r} ${cy} A${r} ${r * .5} 0 0 1 ${cx + r} ${cy}Z`, '#d7dadd', 2.2, SEPIA) + pth(`M${cx - r * .78} ${cy} A${r * .78} ${r * .39} 0 0 1 ${cx + r * .78} ${cy}`, 'none', 1.4, SEPIA, { opacity: .55 });
  s += rct(cx - r, cy, 2 * r, t, '#d7dadd', 2.2, SEPIA) + rct(cx - r + 6, cy + 5, 2 * r - 12, t - 10, '#7d7f80', 1.4, SEPIA) + rct(cx - r + 6, cy + 5, 2 * r - 12, t - 10, 'url(#hatch)', 0, 'none', { opacity: .5 });
  s += note(cx - 8, cy + t + 32, 'cheap metal inside', 24, 'middle') + pth(`M${cx + r + 8} ${cy + 16} C${cx + r + 46} ${cy + 36} ${cx + r + 46} ${cy + 104} ${cx + r + 2} ${cy + 136}`, 'none', 2, SEPIA, { 'stroke-dasharray': '5 6' });
  s += note(160, 432, 'real silver', 26, 'middle') + note(440, 432, 'a fake', 26, 'middle');
  return s + note(300, 470, 'Drop it on stone: a true coin rings true.', 24, 'middle');
}
