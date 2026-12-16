/* ---------- page 21 ---------- */
OGRE_ARMS.brace = [[268, -412], [262, -540], 'claw'];
// The long room from Boots's height: the floor a thin strip, the wall going
// up and up, and the beams of the ceiling running out over our heads.
function lowRoom421(light = 'rain', dx = 60) {
  const dy = 128, vx = 600, vy = 700;
  let s = g(`translate(${dx},${dy})`, longRoom({ light, noTable: true, noBooks: true }));
  // the ceiling boards
  const out = (x, y0, y1) => vx + (x - vx) * (vy - y1) / (vy - y0);
  s += rct(-10, -10, 1220, 120, '#4a3c33', 0, 'none');
  for (let x = -60; x <= 1260; x += 60) s += ln(x, 110, out(x, 110, -10), -10, '#2f2520', 2.4);
  s += ln(-10, 109, 1210, 109, INK, 3);
  // and the beams, each sitting on its bracket
  for (const b of [34, 560, 880, 1170]) {
    const x = b + dx, side = x < vx ? 1 : -1, a = x - 21, c = x + 21, e = side > 0 ? c : a;
    s += pth(`M${e} 162 L${e} 110 L${f(out(e, 110, -10))} -10 L${f(out(e, 162, -10))} -10Z`, '#33271f', 2.6);
    s += pth(`M${a} 162 L${c} 162 L${f(out(c, 162, -10))} -10 L${f(out(a, 162, -10))} -10Z`, '#5b4536', 3) + pth(`M${x - 8} 160 L${f(out(x - 8, 162, -10))} -10 M${x + 7} 160 L${f(out(x + 7, 162, 60))} 60`, 'none', 1.8, '#3f2f25');
  }
  return s;
}
// A great round puff of smoke, its middle at 0,0, about 2 x 100 across.
function bigPuff4() {
  const list = [[-62, 14, 44], [-40, -42, 46], [8, -60, 46], [52, -34, 44], [68, 18, 40], [38, 54, 42], [-14, 62, 44], [-50, 48, 34], [0, 0, 62]];
  return list.map(([x, y, r]) => circ(x, y, r + 1.2, INK, 0, 'none')).join('') + list.map(([x, y, r]) => circ(x, y, r, '#efe4cb', 0, 'none')).join('') +
    list.slice(0, 7).map(([x, y, r]) => pth(`M${f(x - r * .5)} ${f(y + r * .1)} q${f(r * .4)} ${f(-r * .5)} ${f(r * .9)} ${f(-r * .1)}`, 'none', 2, '#c3ad84')).join('');
}
const OGRE421 = { x: 664, y: 782, k: 1.28 };
// His coat button, 36 across, for when it comes off.
function coatButton4() {
  return circ(0, 0, 18, GOLD, 2.8) + circ(0, 0, 12.5, 'none', 1.6, '#8a6420') + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([x, y]) => circ(x, y, 2.2, INK, 0, 'none')).join('') + pth('M-13 -7 Q-9 -14 -2 -15', 'none', 2.4, '#fff3c0', { 'stroke-linecap': 'round' });
}
// Boots standing with his arms anywhere: [elbow, paw] for his left-hand side of
// the picture and for his right. And without a head, for one that moves.
function bootsArms4(L, R) {
  BOOTS_POSES.arms4 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], ...L], [[16, -98], ...R]] });
  return bootsUp('arms4').replace(/<g class="chead">.*?<\/g>/s, '');
}
// His head in the middle of an enormous yawn, in the same place as bootsUp's.
function bootsYawnHead4(n) {
  return catHead(0, -127, 22, 'closed') + `<g class="maw${n}">` + pth('M-12 -121 C-15 -100 -9 -93 0 -93 C9 -93 15 -100 12 -121Z', CAT.white, 2) + pth('M-8.5 -119.5 C-11 -103 -6 -97 0 -97 C6 -97 11 -103 8.5 -119.5 Q0 -124 -8.5 -119.5Z', '#6e2222', 1.6) +
    pth('M-6 -102 Q0 -110 6 -102 Q3 -98 0 -98 Q-3 -98 -6 -102Z', CAT.pink, .8) + pth('M-7 -120.4 L-5 -114 L-3.2 -121.6 M7 -120.4 L5 -114 L3.2 -121.6', '#fff', .8) + '</g>' + pth('M-3 -124 L3 -124 L0 -120.6Z', CAT.pink, .9);
}
// Page 21: But when he stood up, he grew, and grew, and grew… for the foreman
// was really an ogre! We are down on the floor beside Boots, looking up. The
// page opens on the sneaky seller on his feet; a puff, and he is bigger;
// another, and he is bigger still; a third, and there stands an ogre, with
// one great hand against the ceiling and his hat squashed on the beam, no
// bigger than it ever was. His muddy boots still stand on the table, and what
// is left of one sock lies on the floor. Boots, hands on hips, isn't
// impressed. Tap the ogre and he roars; tap his feet and he grows all over
// again; tap the beam and it creaks; tap the coins and they jump; tap Boots.
function p4Page21() {
  const { x, y, k } = OGRE421;
  let s = lowRoom421() + `<g data-tap="beam421" data-px="430" data-py="120">${rct(90, 0, 470, 190, 'transparent', 0, 'none')}</g>`;
  // cracks in the boards, where his head and his hand are
  s += `<g class="after421">` + pth('M620 90 L584 58 L560 66 L526 30 M560 66 L530 84 L500 76 M700 80 L742 44 L764 54 L800 18 M764 54 L796 78 L826 70 M980 60 L930 44 L912 56 L876 30 M912 56 L886 80 M1010 60 L1066 40 L1088 54 L1124 22 M1088 54 L1116 82', 'none', 3, '#1c1411', { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  // dust shaken down off the beam
  s += `<g class="dust421">${[[500, 110], [520, 170], [486, 210], [540, 96], [466, 150], [862, 92], [880, 150], [850, 206], [896, 210], [1084, 130], [1102, 190], [1078, 236], [890, 112], [506, 244]].map(([a, b], i) => circ(a, b, 3 + (i % 3) * 1.2, '#d9c8a2', 1.2, '#7a684c')).join('')}</g></g>`;
  // the old lord's books, and his chair, knocked flat
  s += g('translate(432,742) scale(.96)', unopenedBooks());
  // the table he was sitting at, shoved aside, and everything on it jumping
  const T = 'translate(520,140) scale(.85)', rr = rng(421);
  s += g(T, longTable({ noCoins: true }) + g('translate(566,524) scale(1.16)', muddyBoots4()));
  let coins = '';
  for (const [a, n, sil, lean] of [[650, 9, 0, -5], [684, 14, 1, 3], [718, 11, 0, 7], [752, 16, 0, -3], [786, 8, 1, 2]]) coins += g(`rotate(${lean} ${a} 526)`, coinStack(a, 526, n, 16, !!sil));
  coins += '<g class="after421">';
  for (const [a, b, q] of [[640, 376, 20], [742, 336, -30], [716, 392, 40], [606, 404, 64], [778, 380, -12]]) coins += g(`translate(${a},${b}) rotate(${q})`, ell(0, 2.4, 12, 8, '#a9822a', 1.6) + ell(0, 0, 12, 8, '#f0c94e', 1.8) + ell(-3, -2, 4, 2, '#fff3c0', 0, 'none'));
  coins += '</g>';
  s += `<g data-tap="jump421" data-px="1150" data-py="440">${rct(1050, 400, 150, 190, 'transparent', 0, 'none')}${g(T, `<g class="jump421">${coins}</g>`)}</g>`;
  // coins that have rolled off along the floor
  for (const [a, b] of [[968, 776], [1004, 788], [1148, 786]]) s += ell(a, b + 2, 13, 5.6, '#a9822a', 1.6) + ell(a, b, 13, 5.6, '#f0c94e', 1.8);
  // before: the sneaky seller, on his feet
  s += `<g class="small421">${g(`translate(${x},${y - 10}) scale(${k})`, ell(0, 2, 60, 8, 'rgba(20,12,8,.3)', 0, 'none') + person(SELLER, { arms: { L: 'down', R: 'twirl' }, face: Object.assign({ look: -1 }, SELLER_FACE), legs: 0 }))}</g>`;
  // and after
  const big = ogre({ arms: { L: 'hip', R: 'brace' }, eyes: 'side', look: -1, down: 4, mouth: 'boast', tilt: -7, noHat: true });
  s += `<g class="big421"><g data-tap="roar421" data-px="${x}" data-py="200">${g(`translate(${x},${y}) scale(${k})`, `<g class="shake421">${big}` +
    // for the joke: where the button was, and two more faces for him
    `<g class="hole421">${circ(-9, -332, 8.4, OGRE.shirt, 0, 'none')}${pth('M-9 -356 C8 -346 8 -326 -9 -315 C-25 -326 -25 -346 -9 -356Z', OGRE.skin, 2.2)}</g>` +
    `<g class="roarface421">${g('translate(0,-470)', ogreHead({ eyes: 'cross', mouth: 'roar', tilt: -7, noHat: true }))}</g><g class="downface421">${g('translate(0,-470)', ogreHead({ eyes: 'side', look: -.2, down: 7, mouth: 'small', tilt: -7, noHat: true }))}</g>` +
    `${g('translate(-6,-566) rotate(-6) scale(1.06,.72)', sellerHatOnly(21))}</g>`)}</g>`;
  // what is left of a sock
  s += g('translate(916,786) rotate(6)', pth('M-24 -4 L-18 -22 L-10 -16 L-4 -26 L4 -17 L12 -24 L14 -8 Q34 -8 34 2 Q10 8 -22 5Z', '#b9b2a4', 2.2) + pth('M-20 -12 L14 -12', 'none', 3.6, '#8d2f36'));
  s += `<g data-tap="feet421" data-px="${x}" data-py="640">${rct(x - 210, 642, 420, 158, 'transparent', 0, 'none')}</g></g>`;
  // the three puffs of smoke
  s += `<g class="puffs421">${[[1, x, 548, 1.9, 2.6], [2, x, 505, 2.8, 3], [3, 694, 400, 4, 4.3]].map(([n, a, b, kx, ky]) => g(`translate(${a},${b}) scale(${kx},${ky})`, `<g class="puff421 p${n}">${fineLines(bigPuff4(), .4)}</g>`)).join('')}</g>`;
  // Boots, not at all impressed
  s += ell(196, 786, 76, 10, 'rgba(20,12,8,.35)', 0, 'none') + `<g data-tap="huh421" data-px="196" data-py="520">${rct(120, 530, 160, 260, 'transparent', 0, 'none')}<g class="still421">${g('translate(196,786) scale(1.6)', fineLines(bootsUp('stand', { eyes: 'upRight' }), .85))}</g>`;
  // and yawning: hands on hips, then one great stretch
  const [hipL, hipR] = BOOTS_POSES.stand.arms.map(a => a.slice(1));
  s += `<g class="yawn421">${g('translate(196,786) scale(1.6)', fineLines(`<g class="armsA421">${bootsArms4(hipL, hipR)}</g><g class="armsB421">${bootsArms4([[-36, -98], [-55, -92]], [[36, -98], [55, -92]])}</g><g class="armsC421">${bootsArms4([[-35, -110], [-42, -136]], [[35, -110], [42, -136]])}</g><g class="nod421">${bootsYawnHead4(421)}</g>`, .85))}</g></g>`;
  s += `<g class="fly421" style="pointer-events:none"><g class="flyx421"><g class="flyy421"><g class="spin421">${coatButton4()}</g></g></g></g>`;
  return s;
}
// Small, bigger, bigger still, and then the ogre.
function grow421(c) {
  const p = c.pg.classList;
  p.remove('mid421a', 'mid421b'); p.add('pre421');
  const puff = n => { const e = c.pg.querySelector(`.puff421.p${n}`); if (e) c.once(e, 'go', 900); };
  c.later(() => { puff(1); c.pop(330, 480, 'he grew…', 40); }, 700);
  c.later(() => p.add('mid421a'), 950);
  c.later(() => { puff(2); c.pop(330, 372, 'and grew…', 52); }, 1900);
  c.later(() => p.add('mid421b'), 2150);
  c.later(() => { puff(3); c.pop(300, 250, 'and GREW!', 66); }, 3100);
  c.later(() => { p.remove('pre421', 'mid421a', 'mid421b'); }, 3400);
}
function start421(c) {
  if (reduceMotion.matches) { c.pg.classList.remove('pre421'); return; }
  grow421(c);
}
function tapFeet421(c) {
  if (c.pg.classList.contains('pre421') || c.pg.classList.contains('gag421')) return;
  if (reduceMotion.matches) return;
  grow421(c);
}
// The second joke. He roars so hard that a button flies off his coat. It
// bounces over to Boots, who is in the middle of a yawn, and as he stretches
// he bats it straight back where it came from. The times are in gags.py.
function tapRoar421(c) {
  const p = c.pg.classList;
  if (p.contains('pre421') || p.contains('gag421')) return;
  c.pop(330, 250, 'RAAAH!', 70);
  if (reduceMotion.matches) return;
  c.once(c.pg, 'gag421', 4850);
  c.pop(500, 430, 'ping!', 46, 380);
  c.pop(232, 492, 'aaaaah…', 46, 1150);
  c.pop(384, 600, 'bap!', 48, 2400);
  c.pop(730, 330, 'plink!', 44, 2790);
  c.later(() => c.sparks(652, 357, 10, ['#f0c94e', '#fff3c0', '#d9c8a2'], 90, 2), 2790);
  c.pop(890, 300, 'huh?', 48, 3150);
  c.pop(220, 500, 'hmph.', 38, 3700);
}
function tapBeam421(c) {
  c.once(c.pg, 'creaking421', 1700);
  c.pop(360, 170, 'creeeak…', 38);
}
function tapJump421(c) {
  c.once(c.el, 'jumping421', 1000);
  c.pop(1010, 476, 'jingle!', 34);
}
const tapHuh421 = tapRoar421;

// Page 21, beside the words: the foreman, measured in cats. Four Bootses,
// standing one on top of another, and a line across at every ear-tip.
function p4Vig21() {
  let s = vigSheet('The Foreman, Measured', 421, 30);
  const gy = 438, k = .53, cat = 160 * k;
  for (let i = 1; i <= 4; i++) s += ln(48, gy - i * cat, 556, gy - i * cat, SEPIA, 1.4, { opacity: .5, 'stroke-dasharray': '5 6' });
  s += ln(34, gy, 566, gy, SEPIA, 2.4);
  const mark = (x0, x1, h) => ln(x0, gy - h * k, x1, gy - h * k, '#b5342a', 3.6);
  s += mark(164, 264, 320) + mark(340, 508, 562);
  for (let i = 0; i < 4; i++) s += g(`translate(98,${f(gy - i * cat)}) scale(${k})`, fineLines(bootsUp('stand', { eyes: i === 3 ? 'wide' : 'open' }), 1.15)) + stepTag(46, gy - i * cat - cat * .5, i + 1);
  s += g(`translate(214,${gy}) scale(${k})`, fineLines(person(SELLER, { arms: { L: 'down', R: 'twirl' }, face: SELLER_FACE }), 1.1));
  s += g(`translate(424,${gy}) scale(${k})`, ogre({ arms: { L: 'hip', R: 'chest' }, eyes: 'smug', mouth: 'smirk' }));
  s += note(214, 472, '2 cats', 26, 'middle') + note(424, 472, '3½ cats!', 26, 'middle');
  return s;
}

/* ---------- page 22 ---------- */
// His head from the side, facing left. The middle of his skull at 0,0; the
// same size as ogreHead. o.mouth: 'roar', or else shut in a smug smile, looking
// down his nose.
function ogreSideHead4(o = {}) {
  const S = OGRE.skin, L = OGRE.light, D = OGRE.shade, roar = o.mouth === 'roar';
  let s = '';
  if (!roar) {
    // the jaw, shut, with one tusk up over his lip and the little beard
    s += pth('M-70 14 C-84 34 -88 58 -76 78 C-58 98 -8 102 34 88 C70 74 86 40 78 2Z', S, 3.2) + pth('M-76 66 C-56 90 10 90 48 66 C66 54 72 40 74 24 C76 66 40 90 0 94 C-40 98 -70 88 -76 66Z', D, 0, 'none', { opacity: .4 });
    s += pth('M-78 82 L-92 112 L-54 94Z', SELLER_INK, 1.8);
  } else {
  // the far ear, and inside of his mouth
  s += pth('M-70 12 L10 18 L26 52 L-4 92 L-62 92 C-40 70 -44 40 -70 12Z', '#5a1f22', 3);
  s += pth('M-50 84 C-44 58 -14 50 8 62 C10 76 -2 90 -20 94 L-52 94Z', '#c8656a', 2);
  // the far tusk, then the jaw, dropped as far as it will go
  s += pth('M-40 88 C-44 72 -40 62 -32 54 C-30 66 -26 76 -26 88Z', '#e3d9ba', 2);
  s += pth('M30 30 C30 62 14 84 -14 88 C-34 90 -56 86 -70 80 C-80 90 -78 108 -62 116 C-30 128 22 126 52 104 C80 84 88 40 76 0 L40 0Z', S, 3.2);
  s += pth('M-60 112 C-28 120 18 118 46 98 C62 86 72 66 74 40 C64 66 50 82 24 92 C0 102 -40 106 -66 98Z', D, 0, 'none', { opacity: .4 });
  s += pth('M-66 84 C-72 64 -66 50 -56 42 C-52 56 -46 70 -44 86Z', '#f4ecd2', 2.2) + pth('M-28 88 l6 -12 l7 12Z M-8 86 l5 -10 l7 8Z', '#f4ecd2', 1.8);
  }
  // the skull: a very small forehead, a ridge of brow, and the upper lip curled up
  s += pth('M82 20 C88 -26 76 -66 40 -84 C18 -94 -12 -92 -28 -82 C-44 -74 -52 -62 -58 -50 C-74 -46 -78 -34 -68 -26 C-66 -20 -66 -12 -70 -4 C-84 2 -92 14 -84 24 C-70 32 -54 22 -38 24 C-16 28 0 34 14 44 C28 54 44 52 56 44Z', S, 3.2);
  s += pth('M30 -80 C58 -66 72 -36 72 -4 C60 -30 48 -56 30 -80Z', L, 0, 'none', { opacity: .55 });
  if (roar) for (const x of [-74, -56, -34, -14]) s += pth(`M${x - 6} ${x < -60 ? 24 : 23} L${x} ${x === -56 ? 42 : 37} L${x + 7} ${x < -60 ? 24 : 25}Z`, '#f4ecd2', 1.8);
  else s += pth('M-66 20 C-52 32 -30 44 4 40 C18 38 26 30 28 20', 'none', 3.6) + pth('M28 20 q7 -2 10 -8', 'none', 2.6) + pth('M-58 40 C-60 24 -56 10 -48 2 C-44 14 -42 28 -42 42Z', '#f4ecd2', 2.2);
  // creases from the roar
  s += pth(roar ? 'M-44 8 C-30 2 -16 6 -6 20 M-50 -8 q10 -6 18 -2 M24 48 q10 -2 14 -12' : 'M30 34 q12 4 18 14 M-50 -8 q10 -6 18 -2', 'none', 2.2, D);
  for (const [x, y, r] of [[34, -26, 4.5], [22, 22, 3.6], [56, 64, 5], [4, -64, 4]]) s += circ(x, y, r, L, 1.5, D);
  // the little pointed beard
  if (roar) s += pth('M-70 108 L-84 138 L-46 118Z', SELLER_INK, 1.8);
  // eye and brow
  if (roar) s += ell(-34, -30, 12.5, 12, '#f3edc8', 2.4) + circ(-39, -30, 5, INK, 0, 'none') + circ(-37.4, -32, 1.6, '#fff', 0, 'none') + pth('M-46 -18 q12 8 24 2', 'none', 1.8, D);
  else s += ell(-34, -30, 12.5, 12, '#f3edc8', 2.4) + circ(-40, -25, 5, INK, 0, 'none') + circ(-38.6, -27, 1.6, '#fff', 0, 'none') + pth('M-49 -29 Q-34 -50 -20 -29 Q-34 -34 -49 -29Z', D, 2) + pth('M-44 -16 q10 6 20 0', 'none', 1.8, D);
  s += pth(roar ? 'M-62 -36 Q-38 -44 -8 -62' : 'M-60 -50 Q-40 -66 -10 -54', 'none', roar ? 10 : 9, SELLER_INK);
  // moustache, its curl blown back; then the nose
  s += pth('M-74 12 C-54 2 -34 14 -14 4 C0 -4 2 -18 -8 -20 C-16 -20 -16 -10 -10 -9', 'none', 6, SELLER_INK);
  s += circ(-76, -8, 21, OGRE.nose, 3) + ell(-82, -16, 6, 4, 'rgba(255,255,255,.4)', 0, 'none') + pth('M-70 6 q6 2 9 -4', 'none', 2.2, '#7d544e');
  // hair and ear
  s += pth('M-38 -76 C-28 -96 8 -102 34 -90 C62 -78 80 -50 84 -16 C72 -30 66 -44 54 -56 C34 -72 0 -78 -38 -76Z', SELLER_INK, 2);
  s += `<g class="ear422">${pth('M34 -22 C54 -50 96 -62 132 -50 L118 -40 L130 -28 C110 -6 72 10 42 8 C30 2 28 -12 34 -22Z', S, 3) + pth('M48 -16 C62 -34 88 -44 108 -42 C98 -26 72 -8 52 -4Z', OGRE.nose, 0, 'none', { opacity: .7 }) + pth('M50 -8 l16 -10 M52 -5 l20 -6', 'none', 2, SELLER_INK)}</g>`;
  return s + `<g class="hat422">${g('translate(8,-92) rotate(14)', sellerHatOnly(21))}</g>`;
}
const ogreRoarSide4 = () => ogreSideHead4({ mouth: 'roar' });
// Page 22: “Where is the lord of this house?” asked Boots. The ogre laughed.
// “He was clever, but he wasn’t strong. One roar, and away he ran!” Up
// beside the portrait. Boots has climbed on to the table and points to it; and
// from the right, as big as a haystack, the ogre leans in and shows him just
// how he did it. The picture swings on its nail and the painted wig blows
// back. In a round gold picture, the day it happened, when the mountain still
// had its trees: the old lord running off down the road with his arms full of
// books. Tap the portrait and it trembles; tap the old lord and he goes
// back for the book he dropped, and drops it again; tap the ogre and he roars; tap Boots.
function p4Page22() {
  const K = 1.45, tx = -408, ty = -30, at = (a, b) => [a * K + tx, b * K + ty];
  let s = g(`translate(${tx},${ty}) scale(${K})`, fineLines(longRoom({ light: 'rain', noTable: true, noBooks: true, swing: 0, portrait: { who: BLOWN_LORD, face: { eyes: 'wide', brows: 'worried', mouth: 'small', specs: true, old: true } } }), .8)).replace('<g class="portrait"><g transform="translate(640,92) rotate(0)">', '<g class="portrait"><g data-tap="frame422" data-px="640" data-py="150"><g transform="translate(640,92) rotate(9)"><g class="frame422">').replace('</g></g><g class="curtains">', '</g></g></g></g><g class="curtains">');
  // the ogre, leaning in
  const O = 1.72, big = [];
  big.push(ogreArmAt(-1, 'claw', [20, 130], [-34, 236], [-104, 158]));
  // belly and shirt, bursting out in front
  big.push(pth('M-4 70 C-44 96 -70 150 -64 200 C-60 244 -44 270 -30 310 L110 310 L80 60Z', OGRE.shirt, 3.2) + pth('M-30 110 C-44 150 -46 190 -36 236 M0 90 C-10 140 -10 190 -2 240', 'none', 2, '#a8936a'));
  big.push(circ(-46, 128, 7, GOLD, 1.8) + pth('M-60 166 C-46 158 -40 176 -50 192 C-64 188 -68 176 -60 166Z', OGRE.skin, 2));
  // the great hump of his back
  big.push(pth('M36 -40 C66 -104 140 -126 230 -96 L230 320 L54 320 C76 230 70 140 18 84 C8 70 10 40 36 -40Z', SELLER_PLUM, 3.2) + pth('M18 84 C4 92 -2 104 -6 118 L40 146 C44 120 38 100 18 84Z', '#5c4569', 2.4));
  big.push(pth('M86 -70 C120 -90 160 -94 200 -86 M170 -50 C186 -54 200 -52 212 -46', 'none', 2.4, '#2c2033') + pth('M120 -50 C98 -20 92 14 98 52', 'none', 2, '#2c2033') + pth('M112 -36 l10 5 M104 -18 l11 4 M98 2 l12 2 M96 22 l12 0 M97 42 l12 -2', 'none', 2, '#cbb98f'));
  big.push(`<g class="rhead422">${ogreRoarSide4()}</g>`);
  big.push(ogreArmAt(-1, 'fist', [142, 70], [168, 190], [62, 226]));
  s += `<g data-tap="roar422" data-px="900" data-py="180">${g(`translate(872,300) scale(${O})`, fineLines(big.join(''), .72))}</g>`;
  // the roar itself
  s += `<g class="blast422">${[[724, 352, 682, 360, 644, 342], [722, 382, 676, 398, 626, 388], [726, 412, 682, 436, 634, 438], [722, 324, 692, 314, 668, 294]].map(([a, b, c, d, e, h]) => pth(`M${a} ${b} Q${c} ${d} ${e} ${h}`, 'none', 5, 'rgba(255,250,232,.85)', { 'stroke-linecap': 'round' })).join('')}</g>`;
  // the table, with Boots on it
  s += g(`translate(${tx},${ty}) scale(${K})`, fineLines(longTable({ noCoins: true }), .8));
  const [, tableY] = at(0, 523);
  for (const [x, n, sil] of [[1128, 7, 0], [1172, 11, 1], [560, 4, 0], [604, 6, 1]]) s += coinStack(x, tableY, n, 22, !!sil);
  s += coinTilt(690, tableY - 4, 16, 10) + coinTilt(730, tableY - 3, 16, -14) + coinTilt(764, tableY - 4, 16, 20);
  s += ell(424, tableY + 2, 62, 7, 'rgba(20,12,8,.35)', 0, 'none') + `<g data-tap="ask422" data-px="420" data-py="480">${rct(350, 506, 160, 220, 'transparent', 0, 'none')}${g(`translate(424,${f(tableY)}) scale(1.3)`, bootsUp('explain', { eyes: 'upRight', altEyes: 'squint' }))}</g>`;
  // the day it happened
  s += `<g data-tap="ran422" data-px="180" data-py="250">${ranAway422(184, 200, 158)}</g>`;
  return s;
}
// The old lord leaving home: a running step, his arms round a pile of books.
function runningLord4() {
  const pile = g('translate(0,-146)', rct(-27, 6, 54, 12, '#8e2f2a', 2) + rct(-24, -6, 50, 12, '#2b4a8b', 2) + rct(-28, -18, 52, 12, '#b8862f', 2) + rct(18, 9, 8, 6, '#f4ecd6', 0, 'none') + rct(16, -3, 8, 6, '#f4ecd6', 0, 'none') + rct(14, -15, 8, 6, '#f4ecd6', 0, 'none'));
  return person(OLD_LORD, { face: { eyes: 'wide', brows: 'worried', mouth: 'small', specs: true, old: true }, arms: { L: 'book', R: 'book' }, legs: 'stride', between: pile });
}
function ranAway422(cx, cy, R) {
  let s = rct(-R, -R, R * 2, R * 2, 'url(#skyDay)', 0, 'none') + cloud(-60, -118, 70);
  s += g('translate(60,14) scale(.5)', northMountain(0, 0, 520, 250));
  s += pth(`M${-R} 18 C-80 0 20 14 ${R} 2 L${R} ${R} L${-R} ${R}Z`, '#b3b060', 2.2, '#7a7a3a');
  for (const [x, y, h] of [[-140, 26, 62], [-112, 20, 50], [132, 22, 66]]) s += autumnTree4(x, y, h);
  s += g('translate(58,38) scale(.19)', fineLines(manorHouse({ flag: true }), 1.5));
  s += pth(`M52 40 L64 40 C70 62 10 74 -30 96 C-70 118 -120 120 ${-R - 6} 122 L${-R - 6} ${R} L60 ${R} C90 120 80 80 52 40Z`, '#e3cf9e', 2.2, '#a8894e');
  // a book on the road behind him, and puffs of dust at his heels
  s += `<g class="drop422">${g('translate(34,136) rotate(-12)', rct(-15, -5, 30, 10, '#2f6b4a', 1.8) + rct(8, -3, 5, 6, '#f4ecd6', 0, 'none'))}</g>`;
  s += `<g class="ran422">${g('translate(-34,140) rotate(-6) scale(-.78,.78)', fineLines(`<g class="nod">${runningLord4()}</g>`, .9))}</g>`;
  for (const [x, y, r] of [[24, 120, 8], [42, 112, 6], [58, 106, 4.4]]) s += circ(x, y, r, '#f3e6c4', 1.6, '#a8894e');
  return g(`translate(${cx},${cy})`, `<clipPath id="ran422c"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#ran422c)">${s}</g>` + circ(0, 0, R + 5, 'none', 11, GOLD) + circ(0, 0, R + 11, 'none', 2, INK) + circ(0, 0, R - 1, 'none', 2, INK));
}
// A small round tree turning gold.
function autumnTree4(x, y, h) {
  return rct(x - h * .05, y - h * .4, h * .1, h * .4, '#7a4d2b', 1.6) + circ(x, y - h * .62, h * .34, '#d98b35', 2) + circ(x - h * .16, y - h * .5, h * .18, '#c9702c', 0, 'none') + circ(x + h * .12, y - h * .74, h * .12, '#e9ae4e', 0, 'none');
}
function tapFrame422(c) {
  c.once(c.el, 'trembling422', 1500);
  c.pop(524, 90, 'rattle, rattle', 32);
}
function tapRan422(c) {
  c.once(c.el, 'dropping422', 3600);
  c.pop(190, 70, 'oh dear, oh dear…', 30);
  c.pop(250, 410, 'flump!', 32, 2900);
}
function tapRoar422(c) {
  c.once(c.pg, 'roaring422', 1500);
  c.pop(690, 600, 'RAAAAH!', 76);
}
function tapAsk422(c) {
  c.once(c.el, 'winking', 900);
  c.pop(420, 500, 'where is he?', 34);
}
// Page 22, beside the words: page 6's balance again, tipped right over.
// Everything clever in one pan, and nothing at all in the other, where there
// ought to have been some help.
function p4Vig22() {
  const books = g('translate(0,4) scale(1.02)', unopenedBooks({ n: 6, noLetter: true }));
  const help = rct(-56, -62, 112, 60, 'none', 3, '#8a6a3c', { rx: 10, 'stroke-dasharray': '9 7' }) + note(0, -22, 'help', 32, 'middle');
  return p4Balance('Clever and Strong', 422, { left: books, right: help, labels: ['clever', 'strong'], tip: -15 });
}
