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
// Page 31, beside the words: a cat's tongue is a comb. After the gulp, Boots
// licks his paw clean. Seen close up, his tongue is covered in tiny hooks,
// hard like his claws and all pointing back towards his throat, so that when
// he licks they pull through his fur like the teeth of a comb.
// One of the tongue's hooks, its foot at 0,0, its tip curving back (left).
function dv4Hook(k = 1) {
  return g(`scale(${k})`, pth('M-9 0 C-8 -8 -9 -15 -17 -20 C-5 -20 5 -12 9 0Z', '#f7ecdc', 1.6, '#8a4a44') + pth('M-3 -2 C-3 -8 -6 -13 -11 -16', 'none', 1.2, '#d8b8a8'));
}
// A comb, its back along y = 0 and its teeth hanging down, w wide.
function dv4Comb(w) {
  let s = '';
  for (let x = -w / 2 + 6; x <= w / 2 - 6; x += 9) s += rct(x - 2.6, 10, 5.2, 36, '#c9a06a', 1.4, SEPIA, { rx: 2.4 });
  return s + rct(-w / 2, -8, w, 22, '#b98a52', 2.2, SEPIA, { rx: 6 }) + ln(-w / 2 + 10, -1, w / 2 - 10, -1, '#e0bf8a', 2.4);
}
function dv4CatTongue() {
  let s = vigSheet('A Cat’s Tongue Is a Comb', 431, 30);
  // Boots, licking his paw: his tongue at tx, ty
  const k = 2.1, bx = 128, by = 434, tx = bx + 4.6 * k, ty = by - 62 * k;
  const tongue = pth('M1.4 -62.6 C2.4 -59 6.6 -58.4 8.4 -61.4 C7.8 -64.6 3.4 -65.2 1.4 -62.6Z', '#e8858a', 1.1, INK) + pth('M3 -62 Q5 -61 7 -62', 'none', .7, '#b5585e');
  s += ell(bx, by, 70, 8, 'rgba(40,25,15,.18)', 0, 'none') + g(`translate(${bx},${by}) scale(${k})`, fineLines(bootsLick4() + tongue, .75));
  // up close: the tongue's top, all hooks
  const cx = 420, cy = 196, R = 96;
  s += pth(`M${f(tx + 6)} ${f(ty - 9)} L${f(cx - R * .8)} ${f(cy - R * .6)} M${f(tx + 8)} ${f(ty + 6)} L${f(cx - R * .5)} ${f(cy + R * .87)}`, 'none', 2.2, SEPIA, { 'stroke-dasharray': '6 6' }) + circ(tx, ty, 11, 'none', 2.4, SEPIA);
  let in_ = rct(cx - R, cy - R, 2 * R, 2 * R, '#e48f8a', 0, 'none');
  for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) {
    const x = cx - R + 4 + i * 26 + (row % 2) * 13, y = cy - R + 30 + row * 27;
    in_ += ell(x - 2, y + 1, 11, 3.4, '#c86e6a', 0, 'none') + g(`translate(${x},${y})`, dv4Hook(1.05));
  }
  s += `<clipPath id="dv4tongue"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#dv4tongue)">${in_}</g>` + circ(cx, cy, R, 'none', 9, SEPIA) + circ(cx, cy, R, 'none', 5.4, '#c9a04b');
  s += note(cx, cy + R + 34, 'tiny hooks, all pointing back', 24, 'middle');
  // and a comb, pulling through fur the same way
  let fur = '';
  for (let i = 0; i < 15; i++) { const x = 388 + i * 11; fur += pth(`M${x} 438 C${x - 4} 420 ${x + 6} 410 ${x - 2} 392`, 'none', 7, CAT.dark) + pth(`M${x} 438 C${x - 4} 420 ${x + 6} 410 ${x - 2} 392`, 'none', 4, CAT.fur); }
  s += fur + g('translate(466,370)', dv4Comb(146)) + arrow(546, 370, 568, 370, 2.4);
  s += note(262, 404, 'like a comb', 24, 'start');
  return s + note(300, 472, 'His tongue combs his fur clean.', 24, 'middle');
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
// The end, beside the words: red sky at night. The end picture is a glowing
// sunset. Here is why it glows. A shepherd on a hill, under the thin skin of
// air round the curve of the land. At noon the sun's light comes straight down
// through only a little air: some of its blue is scattered about, and that is
// the blue sky. At sunset it comes in from the side, on a long trip through
// the air: by the time it reaches him the blue has all been scattered away,
// and only the orange and red get through. (In England the weather mostly
// comes from the west, so a red sunset means clear skies coming: shepherd's
// delight.)
// A small sheep, facing right, its feet at 0,0.
function dv4Sheep() {
  let s = '';
  for (const x of [-9, -3, 7, 12]) s += ln(x, -10, x, 0, INK, 3);
  for (const [x, y, r] of [[-12, -16, 7], [-4, -20, 8], [5, -19, 8], [12, -15, 7], [-6, -12, 7], [6, -11, 7]]) s += circ(x, y, r, '#f4efe2', 1.6, SEPIA);
  return s + ell(19, -18, 5, 6.4, '#3a2c26', 1.4, INK) + ell(15, -22, 3, 1.6, '#3a2c26', 0, 'none');
}
function dv4RedSky() {
  let s = vigSheet('Red Sky at Night', 432, 32);
  const C = [300, 720], Rg = 420, Ra = 500, hy = 300, ey = 266, base = 404;
  const yAt = (r, x) => C[1] - Math.sqrt(r * r - (x - C[0]) ** 2);
  const arc = (r, x0, x1) => { let d = ''; for (let x = x0; x <= x1; x += 8) d += `${d ? 'L' : 'M'}${x} ${f(yAt(r, x))}`; return d; };
  // the thin skin of air over the curve of the land (much thicker than it
  // really is, so that it can be seen)
  s += pth(`${arc(Ra, 36, 564)} L564 ${base} L36 ${base}Z`, '#d9eaf6', 2, '#7fa7c9');
  s += pth(`${arc(Rg, 36, 564)} L564 ${base} L36 ${base}Z`, '#a3ad6c', 2.4, SEPIA) + pth(arc(Rg - 14, 60, 540), 'none', 1.6, '#7f8a4c', { opacity: .7 });
  s += note(78, 352, 'air', 24, 'middle').replace(`fill="${SEPIA}"`, 'fill="#3f6c96"');
  s += `<linearGradient id="dv4noon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#fff1b8"/></linearGradient><linearGradient id="dv4dusk" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffd66a"/><stop offset=".65" stop-color="#f2913c"/><stop offset="1" stop-color="#d8412c"/></linearGradient>`;
  // noon: the sun straight overhead, a short trip down through the air
  s += circ(300, 116, 24, '#ffe27a', 2.4, '#c9902a');
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += ln(300 + Math.cos(a) * 30, 116 + Math.sin(a) * 30, 300 + Math.cos(a) * 40, 116 + Math.sin(a) * 40, '#c9902a', 2.6); }
  s += rct(293, 146, 14, ey - 152, 'url(#dv4noon)', 1.6, '#c9902a');
  for (const [x, y] of [[278, 234], [322, 230], [280, 256]]) s += circ(x, y, 4, '#4f7fb0', 0, 'none');
  s += note(278, 170, 'noon:', 24, 'end') + note(278, 196, 'a short trip', 24, 'end');
  // sunset: the sun low in the west, a long trip in from the side, losing its
  // blue all the way
  s += circ(548, ey, 18, '#f7b04a', 2.4, '#c06a2a') + pth(`M530 ${ey - 7} L312 ${ey - 7} L312 ${ey + 7} L530 ${ey + 7}Z`, 'url(#dv4dusk)', 1.6, '#c06a2a');
  for (const [x, a] of [[500, -1], [476, 1], [450, -1], [424, 1], [398, -1], [372, 1]]) { const y = ey + a * 20; s += circ(x, y, 4, '#4f7fb0', 0, 'none') + arrowHead(x, y + a * 10, a * Math.PI / 2, 7, 2); }
  s += note(560, 196, 'sunset: a long trip,', 24, 'end') + note(560, 222, 'its blue scatters away', 24, 'end');
  // the shepherd and his sheep on the hill, in the red light
  s += g(`translate(${hy - 4},${hy + 1}) scale(.17)`, person(FIELD_FARMER, { face: { eyes: 'open', mouth: 'smile' }, arms: { L: 'down', R: 'down' } }));
  s += pth(`M${hy + 9} ${hy + 1} L${hy + 9} ${hy - 50} Q${hy + 9} ${hy - 58} ${hy + 15} ${hy - 58} Q${hy + 21} ${hy - 58} ${hy + 20} ${hy - 52}`, 'none', 2.6, '#6a4a2c');
  s += g('translate(236,306) scale(1.1)', dv4Sheep()) + g('translate(262,303) scale(1)', dv4Sheep());
  s += note(300, 354, 'red gets through', 24, 'middle');
  return s + note(300, 440, 'Red sky at night, shepherd’s delight:', 24, 'middle') + note(300, 468, 'clear skies in the west, coming our way.', 24, 'middle');
}
