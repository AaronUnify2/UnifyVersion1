/* ---------- page 31 ---------- */
// Boots sitting down, in his boots, licking a paw.
function bootsLick4() {
  const leg = ln(-9, -34, -9, -3, INK, 11);
  return bootsCat('lick').replace(leg, sitBoot(-1) + sitBoot(1) + leg);
}
// Boots again, for the joke: his head and his paw can change, and the ogre's
// moustache can turn up on his lip.
function bootsHic431() {
  const [body, rest] = bootsLick4().split('<g class="chead">'), F = CAT.fur, W = CAT.white;
  const leg = ln(9, -34, 9, -3, INK, 11) + ln(9, -34, 9, -3, F, 7.5) + ln(9, -14, 9, -3, W, 7.5) + ln(7, -1, 7, -5, INK, 1) + ln(11, -1, 11, -5, INK, 1);
  const head = e => catHead(0, -74, 22, e);
  const paw = limb('M12 -40 C24 -44 22 -56 13 -63', 8, F) + ell(11, -64, 7.8, 6.8, W, 1.6) + pth('M7 -68 l0 -3 M11 -69 l0 -3 M15 -68 l0 -3', 'none', 1, INK);
  return body + `<g class="licks431"><g class="chead">${rest}</g>` +
    `<g class="wide431">${leg}${head('wide')}</g><g class="vain431">${leg}${head('smug')}</g><g class="polite431">${leg}<g class="nod431">${head('closed')}</g></g><g class="wipe431">${head('down')}</g>` +
    `<g class="lip431"><g class="tache431">${thinMoustache(0, -65, 40, 2.9)}</g></g><g class="wipe431"><g class="sweep431">${paw}</g></g>`;
}
// Page 31: …and GULP! That was the end of the ogre. The long room again, as we
// saw it from the doorway on page 20; but the rain has gone, and the low sun
// is pouring in across the floor. There is nobody in it but Boots, who is
// sitting on the ogre's coat, licking a paw, with that little hat squashed
// beside him. The old lord's portrait still hangs crooked: the king will look
// up at it in Part Five. Tap Boots, or the hat; tap the sunbeam and the dust
// twinkles in it.
function p4Page31() {
  let s = longRoom({ light: 'gold', noTable: true });
  s += clawMarks4(78, 566, 120, 4283, '#3c6a72');
  // dust, turning over in the sunlight
  const q = rng(431);
  let dust = '';
  for (let i = 0; i < 34; i++) {
    const t = q(), x = 250 + t * 520 + (q() - .5) * 190, y = 190 + t * 400 + (q() - .5) * 210;
    dust += `<g class="mote431" style="animation-delay:${f(-q() * 6)}s">${i % 4 ? circ(x, y, 1.8 + q() * 2, '#fff6cf', 0, 'none') : star4(x, y, 5 + q() * 4, '#fff6cf')}</g>`;
  }
  s += `<g data-tap="dust431" data-px="440" data-py="300">${pth('M140 110 L410 110 L900 600 L470 600Z', 'transparent', 0, 'none')}${dust}</g>`;
  // the coat, and Boots on it
  const [x, y] = PLACE427.clothes;
  s += g(`translate(${x - 106},${y - 18}) scale(1.22)`, ogreClothes4({ noHat: true }));
  s += `<g data-tap="lick431" data-px="${x - 110}" data-py="500">${rct(x - 196, 520, 150, 210, 'transparent', 0, 'none')}${g(`translate(${x - 118},${y - 72}) scale(1.82)`, fineLines(`<g class="hic431"><g class="lick431">${bootsHic431()}</g></g>`, .8))}</g>`;
  s += `<g data-tap="hat431" data-px="${x - 6}" data-py="650">${rct(x - 44, 640, 150, 150, 'transparent', 0, 'none')}${g(`translate(${x - 2},${y - 60})`, `<g class="hat431">${g('translate(0,8) rotate(17) scale(1.2,.92)', sellerHatOnly(21))}</g>`)}</g>`;
  // the last there ever was of the ogre: a squeak in a bubble
  s += g(`translate(${x - 118},${y - 72})`, `<g class="bubble431" style="pointer-events:none">${circ(0, 0, 54, 'rgba(255,252,240,.82)', 2.6, '#7fa3ae') + pth('M-40 -18 C-34 -34 -22 -42 -8 -44', 'none', 4, '#ffffff', { 'stroke-linecap': 'round' }) + pth('M36 24 C30 32 24 36 16 39', 'none', 2.6, '#ffffff', { 'stroke-linecap': 'round' })}<text y="9" text-anchor="middle" font-family="${HAND}" font-style="italic" font-size="29" fill="${SEPIA}">squeak!</text></g>`);
  return s;
}
// The fifth joke. Lick, lick… HIC! Out comes one tiny squeak, and the hat
// jumps; and there on Boots's lip is the ogre's moustache. He rather likes it;
// then he wipes it off. "Pardon me." The times are in gags.py.
function tapLick431(c) {
  if (c.pg.classList.contains('gag431')) return;
  c.pop(736, 500, 'lick, lick…', 40);
  if (reduceMotion.matches) return;
  c.once(c.pg, 'gag431', 6350);
  c.pop(540, 500, 'HIC!', 88, 1500);
  c.pop(736, 500, 'pardon me.', 44, 4800);
}
const tapHat431 = tapLick431;
function tapDust431(c) {
  c.once(c.el, 'twinkling431', 2400);
  c.sparks(480, 360, 16, ['#fff6cf', '#ffe9a0', '#ffffff'], 190, true);
}
// Page 31, beside the words: the house's troubles. Four of them this morning;
// and now only three, which is what Part Five is for.
function p4Vig31() {
  let s = vigSheet('The House’s Troubles', 431, 32);
  const card = (x, y, inner, label, id) => g(`translate(${x},${y})`, `<clipPath id="tr431${id}"><rect x="-112" y="-82" width="224" height="122" rx="6"/></clipPath>` + rct(-112, -82, 224, 122, '#fffaf0', 0, 'none', { rx: 6 }) + `<g clip-path="url(#tr431${id})">${inner}</g>` + rct(-112, -82, 224, 122, 'none', 2.2, SEPIA, { rx: 6 }) + rct(-104, 50, 24, 24, '#fffaf0', 2.2, SEPIA, { rx: 3 }) + note(-68, 71, label, 26));
  // muddy floor
  let mud = rct(-112, -82, 224, 122, '#c79a64', 0, 'none');
  for (let i = -6; i <= 6; i++) mud += ln(i * 22, -82, i * 46, 40, '#8a6238', 1.8);
  for (const [x, y, k, a] of [[-84, 14, 1.15, 74], [-42, -16, 1.08, 74], [0, 6, 1.02, 74], [38, -26, .95, 74], [74, -6, .9, 74]]) mud += g(`translate(${x},${y}) rotate(${a}) scale(${k})`, pth('M-9 -22 C-12 -38 12 -38 10 -22 L7 -4 H-6Z M-6 2 H7 L6 12 Q0 17 -5 12Z', '#6a4526', 1.4, '#4a2f1a'));
  // broken gate
  let gate = rct(-112, -82, 224, 122, '#dbe6ea', 0, 'none') + rct(-112, 16, 224, 30, '#a9a868', 0, 'none');
  for (const k of [-1, 1]) gate += rct(k * 74 - 13, -56, 26, 78, '#c6ba9d', 2.4) + rct(k * 74 - 18, -64, 36, 11, '#ddd2b8', 2.2);
  const leaf = [0, 1, 2, 3].map(i => rct(i * 15, -44 - (i % 2) * 4, 9, 60, '#8b6a45', 2)).join('') + rct(-3, -34, 62, 8, '#a5804f', 2) + rct(-3, 0, 62, 8, '#a5804f', 2);
  gate += g('translate(-56,6) rotate(19)', leaf) + g('translate(10,30) rotate(-4) scale(1,.42)', leaf);
  // too many logs
  let logs = rct(-112, -82, 224, 122, '#e7dfc4', 0, 'none') + rct(-112, 26, 224, 20, '#a9a868', 0, 'none') + logHeap4(0, 34, 21, 10.6) + logHeap4(-84, 34, 6, 10.6) + logHeap4(84, 34, 6, 10.6);
  const ogreCard = rct(-112, -82, 224, 122, '#cfc3ac', 0, 'none') + g('translate(0,-16) scale(.56)', ogreHead({ eyes: 'smug', mouth: 'smirk' }));
  s += card(168, 190, mud, 'muddy floor', 'a') + card(432, 190, gate, 'broken gate', 'b') + card(168, 382, logs, 'too many logs', 'c') + card(432, 382, ogreCard, 'ogre', 'd');
  // and one of them is dealt with
  s += pth('M336 312 L528 410 M528 312 L336 410', 'none', 9, '#c0302a', { opacity: .88 }) + pth('M332 446 L340 455 L356 430', 'none', 5.4, '#2f7d3a');
  return s + ln(362, 448, 420, 448, '#c0302a', 4);
}

/* ---------- the end ---------- */
// The seven o'clock sky: gold along the hills, and the first star.
function eveningSky4() {
  return `<linearGradient id="skyEve4" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="470"><stop offset="0" stop-color="#4c5a94"/><stop offset=".42" stop-color="#b98fa6"/><stop offset=".74" stop-color="#f2b277"/><stop offset="1" stop-color="#ffdf9a"/></linearGradient>` + rct(-10, -10, 1220, 500, 'url(#skyEve4)', 0, 'none');
}
// The end: the day is nearly over. Boots has settled down on the doorstep,
// and the KEEP OUT sign is gone from the gate. Beyond it the road runs away
// through the old lord's lands, past the muddy field with its silver swales,
// and the windmill, and the turnip farm with a light in its window; and far
// off, no bigger than a ladybird, with both its lamps lit, comes the carriage.
// Tap the carriage; tap the windmill and its sails go round; tap Boots.
function p4EndScene() {
  const r = rng(432);
  let s = eveningSky4();
  s += circ(1010, 440, 200, 'url(#glowWarm)', 0, 'none') + circ(1010, 440, 46, '#fff0bd', 0, 'none');
  for (const [x, y, w] of [[600, 188, 250], [940, 240, 300], [720, 318, 220], [1080, 150, 170]]) s += pth(`M${x - w / 2} ${y} Q${x - w / 4} ${y - 15} ${x} ${y - 6} Q${x + w / 4} ${y - 18} ${x + w / 2} ${y} Q${x} ${y + 12} ${x - w / 2} ${y}Z`, '#f7cf9c', 0, 'none', { opacity: .75 });
  s += `<g class="twinkle">${star4(470, 92, 15, '#fff6d0')}</g>` + star4(640, 54, 7, '#fff6d0') + star4(880, 84, 8, '#fff6d0') + star4(1140, 48, 7, '#fff6d0');
  // far hills, the sun going down behind them
  s += pth('M-10 452 C160 420 300 446 430 428 C560 410 660 448 790 440 C930 432 1060 408 1210 430 L1210 560 L-10 560Z', '#8c7b8f', 2, '#665a6e');
  s += pth('M-10 486 C200 458 380 486 560 466 C740 448 900 480 1210 458 L1210 640 L-10 640Z', '#a88f62', 2.2, '#776238');
  // the field, with three silver lines of water along it
  for (const [y, a, b] of [[478, 1030, 1180], [488, 1010, 1190], [500, 1000, 1200]]) s += pth(`M${a} ${y + 4} Q${(a + b) / 2} ${y - 6} ${b} ${y}`, 'none', 5, '#6b4f30') + pth(`M${a} ${y + 2} Q${(a + b) / 2} ${y - 8} ${b} ${y - 2}`, 'none', 2.4, '#f6e7c4');
  // the windmill, small against the light
  s += `<g data-tap="sailsE4" data-px="612" data-py="390">${rct(540, 344, 136, 146, 'transparent', 0, 'none')}${g('translate(-78,0)', pth('M676 466 L682 420 Q690 410 698 420 L704 466Z', '#5c4a4c', 2) + rct(700, 450, 26, 16, '#5c4a4c', 1.8) + rct(687, 440, 6, 8, '#ffd772', 0, 'none'))}<g class="sailsE4" style="transform-origin:612px 424px">${g('translate(612,424)', [20, 110, 200, 290].map(a => g(`rotate(${a})`, ln(0, 0, 0, -34, '#4a3a3c', 2.4) + rct(1, -33, 8, 24, '#f3dfb4', 1.2, '#4a3a3c'))).join('') + circ(0, 0, 3, '#4a3a3c', 0, 'none'))}</g></g>`;
  // the turnip farm: a roof, a chimney and one warm window
  s += g('translate(-36,2)', pth('M540 470 L540 452 L558 438 L582 438 L596 452 L596 470Z', '#5c4a4c', 1.8) + rct(584, 430, 6, 14, '#5c4a4c', 1.4) + rct(552, 455, 8, 8, '#ffd772', 0, 'none') + rct(572, 455, 8, 8, '#ffd772', 0, 'none') + circ(566, 458, 26, 'url(#glowWarm)', 0, 'none'));
  // nearer ground, all stumps, with the road winding down through it
  s += pth('M-10 540 C240 510 520 536 780 522 C960 512 1100 530 1210 520 L1210 810 L-10 810Z', '#93844f', 2.4, '#655a30');
  s += pth('M824 468 C846 480 822 488 800 496 C764 508 792 524 822 540 C860 562 800 596 762 630 L700 712 L900 712 C906 660 940 610 922 568 C908 542 850 524 852 510 C854 498 888 488 866 474 C856 466 842 464 832 464Z', '#e0c68f', 2.2, '#9a8050');
  for (let i = 0; i < 46; i++) {
    const t = Math.sqrt(r()), y = 536 + t * 90, x = 470 + r() * 730, w = 6 + t * 11;
    const road = 836;
    if (Math.abs(x - road) < 120 + t * 20) continue;
    s += stump(x, y, w);
  }
  // the carriage, far away, with its lamps lit
  s += `<g data-tap="coachE4" data-px="800" data-py="410">${rct(732, 404, 156, 140, 'transparent', 0, 'none')}<g class="crawlE4">${g('translate(822,502) scale(-.15,.15)', royalCarriage({ king: false, princess: false, boots: '' }))}<g class="lampsE4">${[806, 836].map(x => circ(x, 477, 20, 'url(#glowWarm)', 0, 'none') + circ(x, 477, 3.2, '#fff6c8', 0, 'none')).join('')}</g></g></g>`;
  // the garden: trodden grass, the path, and the gate standing open
  s += pth('M-10 690 C300 676 800 684 1210 672 L1210 810 L-10 810Z', '#7d7a45', 2.4, '#55532b');
  s += pth('M700 700 L900 700 L820 810 L470 810Z', '#d9c08c', 2.2, '#9a8050');
  s += g('translate(800,706) scale(.92)', manorGate({ open: true, reach: 560 }));
  // the nail where the sign was
  s += logHeap4(1096, 796, 10, 25).replace(/#e3c08a/g, '#d3a669');
  // the house: the corner of the porch, the open door, and the step
  s += rct(-10, -10, 284, 700, MANOR.stone, 3) + rct(-10, -10, 284, 700, 'url(#ashlar)', 0, 'none', { opacity: .4 });
  s += pth('M-10 652 L-10 196 Q40 128 112 128 Q190 134 190 214 L190 652Z', MANOR.trim, 3) + pth('M-10 652 L-10 226 Q44 154 108 154 Q164 158 164 226 L164 652Z', '#7a4c22', 3) + pth('M-10 652 L-10 226 Q44 154 108 154 Q164 158 164 226 L164 652Z', 'url(#glowWarm)', 0, 'none');
  s += pth('M-10 652 L-10 232 Q10 200 34 190 L34 652Z', MANOR.door, 3) + pth('M12 214 V652', 'none', 2, '#2f4433') + circ(24, 440, 6, GOLD, 2);
  s += rct(232, -10, 50, 662, MANOR.trim, 3) + rct(224, 40, 66, 22, MANOR.trim, 3) + rct(222, 628, 70, 24, MANOR.trim, 3) + pth('M246 62 V628 M266 62 V628', 'none', 2, MANOR.shade);
  s += manorIvy(4321, [[214, 650], [222, 540], [206, 430], [220, 320], [208, 230]], 30);
  // a lantern by the door
  s += pth('M282 214 L330 214 L330 226', 'none', 6) + circ(330, 262, 70, 'url(#glowWarm)', 0, 'none') + g('translate(330,226) scale(1.5)', lantern());
  // the doorstep
  for (const [w, y, h] of [[620, 722, 60], [548, 686, 40], [476, 650, 40]]) s += rct(-10, y, w, h, '#cfc3a6', 3) + rct(-10, y, w, 11, '#e6dcc2', 2.4);
  // Boots, watching the road
  s += ell(388, 652, 92, 8, 'rgba(40,25,15,.3)', 0, 'none') + `<g data-tap="purrE4" data-px="390" data-py="390">${rct(300, 410, 190, 246, 'transparent', 0, 'none')}<g class="purrE4">${g('translate(386,640) scale(1.86)', fineLines(bootsSitSide4('smug', 'closed'), .8))}</g></g>`;
  return s;
}
function tapCoachE4(c) {
  c.once(c.el, 'comingE4', 2600);
  c.pop(806, 440, 'clip-clop…', 30);
}
function tapSailsE4(c) {
  c.once(c.el, 'turningE4', 3600);
  c.pop(612, 372, 'creak, whoosh…', 28);
}
function tapPurrE4(c) {
  c.once(c.el, 'purringE4', 2200);
  c.once(c.el, 'winking', 900);
  c.pop(420, 400, 'prrrrr…', 40);
}
// The end, beside the words: one hat, four times.
function p4VigEnd() {
  let s = vigSheet('One Hat, Four Times', 432, 32);
  const card = (x, y, rot, inner, label, id) => g(`translate(${x},${y}) rotate(${rot})`, rct(-100, -82, 208, 172, 'rgba(60,35,10,.25)', 0, 'none') + rct(-104, -87, 208, 172, '#fffaf0', 2, SEPIA) + `<clipPath id="hatE${id}"><rect x="-95" y="-78" width="190" height="126"/></clipPath><g clip-path="url(#hatE${id})">${inner}</g>` + rct(-95, -78, 190, 126, 'none', 1.8, SEPIA) + note(0, 75, label, 26, 'middle'));
  const ogreHat = rct(-100, -90, 200, 160, '#a2937f', 0, 'none') + g('translate(0,26) scale(.74)', ogreHead({ eyes: 'smug', mouth: 'smirk' })) + hatRing4(4, -52);
  const under = rct(-100, -90, 200, 160, '#dcc190', 0, 'none') + rct(-100, 18, 200, 60, '#b98548', 1.8, SEPIA) + g('translate(-14,44) scale(.62)', ogreClothes4({ noHat: true })) + g('translate(-22,18) scale(.86)', fineLines(bootsLick4(), 1.1)) + g('translate(44,20) rotate(17) scale(.95,.74)', sellerHatOnly(21)) + hatRing4(46, 14);
  s += card(166, 188, -2, g('scale(1.06)', hatMarket4()), 'at the market', 'a') + card(434, 188, 2, g('scale(1.06)', hatMountain4()), 'on the mountain', 'b') + card(166, 382, 2, ogreHat, 'on the ogre', 'c') + card(434, 382, -2, under, 'under the cat', 'd');
  return s;
}
