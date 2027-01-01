/* ---------- page 23: the three clues ----------
   So it was him all along! Three round pictures bring back the pies, the
   footprint and the rumble from Part Three, each drawn from the same pieces as
   its own page there. Behind them stands the ogre, caught. */

// The gold frame. key: its tap; inner: the picture, its middle at 0,0.
const R_Clue4 = 182;
function roundClue4(key, cx, cy, inner, px, py) {
  const R = R_Clue4;
  return `<g data-tap="${key}" data-px="${px}" data-py="${py}">${g(`translate(${cx},${cy})`, circ(5, 8, R + 12, 'rgba(20,12,8,.35)', 0, 'none') + `<clipPath id="${key}Clip"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#${key}Clip)">${inner}</g>` +
    circ(0, 0, R + 5, 'none', 12, GOLD) + circ(0, 0, R + 11, 'none', 2.2, INK) + circ(0, 0, R - 1, 'none', 2.2, INK))}</g>`;
}
// Drawings borrowed from Part Three's pages bring their own taps; not here.
const untapClue4 = s => s.replace(/ data-(tap|px|py)="[^"]*"/g, '');

// His head, sheepish: his eyebrows go up in the middle and his cheeks go pink.
function headClue4(o) {
  const h = ogreHead(Object.assign({ eyes: 'side', mouth: 'flat' }, o));
  const brows = pth('M-50 -44 Q-32 -52 -9 -66 M50 -44 Q32 -52 9 -66', 'none', 8, SELLER_INK);
  const blush = [-1, 1].map(k => ell(k * 58, 20, 17, 10, '#d08a80', 0, 'none', { opacity: .55 })).join('');
  // the proud eyebrows come off; the others go on
  return h.replace(pth('M-44 -42 Q-24 -50 -8 -42 M8 -50 Q28 -66 48 -52', 'none', 8, SELLER_INK), brows).replace(pth('M-44 -54 Q-26 -62 -10 -54 M44 -56 Q26 -66 10 -56', 'none', 8, SELLER_INK), brows).replace(circ(0, 4, 21, OGRE.nose, 3), blush + circ(0, 4, 21, OGRE.nose, 3));
}

/* ---- clue one: who ate the plates ---- */
OGRE_ARMS.biteClue4 = [[238, -300], [104, -392], 'fist'];
function piesClue4() {
  let s = rct(380, 60, 740, 700, 'url(#skyDay)', 0, 'none') + cloud(520, 170, 90);
  s += pth('M380 436 C480 424 600 430 700 424 L700 520 L380 520Z', '#b3cd8f', 2, '#7d9a60');
  s += townhouse(398, 480, 130, 196, '#c9634a') + townhouse(528, 480, 112, 170, '#8a5f36');
  s += rct(370, 478, 760, 330, '#d6c49c', 2.4, SEPIA) + untapClue4(pieShopPies3());
  // the stranger, eating a plate; and the same stranger, all of him
  const full = { eyes: 'open', look: -1, brows: 'puzzled', mouth: 'none' };
  s += `<g class="wasClue4">${g('translate(742,792) scale(1.45)', person(SELLER_Pies3, { arms: { L: 'tablePies3', R: 'bitePies3' }, face: full, held: { R: g('translate(20,-16) scale(.7)', bittenPies3()) } }))}</g>`;
  const o = { arms: { L: 'table', R: 'biteClue4' }, eyes: 'wide', mouth: 'roar', noLegs: true }, shut = ogreHead({ eyes: 'closed', mouth: 'flat' });
  const arm = ogreArm(1, 'biteClue4');
  let big = ogre(o).replace(`<g class="ogrearm">${arm}</g>`, '');
  big = big.replace(ogreHead(o), `<g class="openClue4">${ogreHead(o)}</g><g class="shutClue4">${shut}</g>`);
  big += `<g class="armBiteClue4"><g class="plateClue4">${g('translate(66,-428) rotate(-20) scale(1.25)', bittenPies3())}</g>${arm}</g>`;
  s += `<g class="nowClue4">${g('translate(742,846) scale(1.16)', `<g class="swellClue4">${big}</g>`)}</g>`;
  // the table, the towers of pies, and the plates
  s += pth('M340 556 L1130 556 L1130 592 L340 592Z', '#fbf3e0', 2.4, SEPIA) + rct(340, 592, 790, 200, '#fbf3e0', 2.4, SEPIA);
  for (let x = 356; x < 1130; x += 29) s += ln(x, 592, x, 790, '#c8574a', 5, { opacity: .55 });
  s += ln(340, 640, 1130, 640, '#c8574a', 5, { opacity: .55 });
  let pies = '', plates = '';
  for (const [x, n] of [[486, 4], [590, 3]]) for (let i = 0; i < n; i++) pies += g(`translate(${x + [0, 4, -3, 5][i]},${584 - i * 33}) rotate(${[0, 2, -2, 3][i]})`, piePies3());
  for (const [x, n] of [[878, 15], [984, 11]]) for (let i = 0; i < n; i++) plates += g(`translate(${f(x + Math.sin(i * 1.7 + x) * 6)},${584 - i * 9})`, platePies3());
  s += `<g class="rattleClue4">${pies}${plates}</g>`;
  s += [1, 2].map(n => `<g class="puffClue4 p${n}">${g('translate(742,420) scale(2.7,2.9)', fineLines(bigPuff4(), .4))}</g>`).join('');
  return g('scale(.56) translate(-742,-424)', s);
}

/* ---- clue two: who left the footprint ---- */
// His foot, in the very same print: the print's own shape, thick, with a toe
// nail on each toe, and his leg going up and away out of the picture.
function footClue4(B) {
  let s = '';
  for (let i = 0; i < 7; i++) s += onGroundFootprint3([B[0], B[1] + 8 - i * 6, B[2] * .97, B[3], B[4]], pth(solePathFootprint3(), i ? OGRE.shade : INK, i ? 0 : 6, i ? 'none' : INK));
  const T = [B[0], B[1] - 32, B[2] * .95, B[3], B[4]], S = OGRE.skin;
  s += onGroundFootprint3(T, pth(solePathFootprint3(), S, 3.4, INK));
  const [hx, hy] = atFootprint3(T, -74, 0);
  // the leg, the instep, and the end of a torn trouser leg
  s += pth(`M${f(hx - 62)} ${f(hy - 10)} C${f(hx - 74)} ${f(hy - 80)} ${f(hx - 64)} ${f(hy - 200)} ${f(hx - 64)} -400 L${f(hx + 70)} -400 C${f(hx + 70)} ${f(hy - 200)} ${f(hx + 64)} ${f(hy - 100)} ${f(hx + 176)} ${f(hy - 44)} C${f(hx + 120)} ${f(hy + 4)} ${f(hx - 20)} ${f(hy + 26)} ${f(hx - 62)} ${f(hy - 10)}Z`, S, 0, 'none');
  s += pth(`M${f(hx - 62)} ${f(hy - 10)} C${f(hx - 74)} ${f(hy - 80)} ${f(hx - 64)} ${f(hy - 200)} ${f(hx - 64)} -400 M${f(hx + 70)} -400 C${f(hx + 70)} ${f(hy - 200)} ${f(hx + 64)} ${f(hy - 100)} ${f(hx + 176)} ${f(hy - 44)}`, 'none', 5, INK);
  s += pth(`M${f(hx + 20)} ${f(hy - 58)} q20 14 44 10 M${f(hx + 30)} ${f(hy - 84)} q14 8 26 6`, 'none', 3.4, OGRE.shade);
  const cy = hy - 176;
  s += pth(`M${f(hx - 86)} ${f(cy)}${tornEdge(hx - 86, cy, hx + 92, cy + 4, 5, 34)} L${f(hx + 100)} -400 L${f(hx - 92)} -400Z`, OGRE.trousers, 4);
  // four round toes, each in its own hole, each with a nail
  for (const [u, v, r] of TOES_Footprint3) {
    const [x, y] = atFootprint3(B, u, v), q = r * 1.42;
    s += ell(x, y - q * .34, q, q * .94, S, 5) + ell(x + q * .3, y - q * .52, q * .52, q * .42, OGRE.nail, 2.8) + pth(`M${f(x - q * .6)} ${f(y - q * .7)} q${f(q * .2)} ${f(-q * .22)} ${f(q * .44)} ${f(-q * .26)}`, 'none', 3, OGRE.light);
  }
  return s;
}
function footprintClue4() {
  const B = BIG_Footprint3, r = 182 / .6;
  let s = `<defs><linearGradient id="duskClue4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a68a4"/><stop offset=".5" stop-color="#eaa592"/><stop offset="1" stop-color="#f6cf96"/></linearGradient></defs>`;
  s += rct(280, 270, 680, 190, 'url(#duskClue4)', 0, 'none') + northMountain(770, 440, 300, 128, CUTTING.p13[2]);
  s += pth('M260 440 C420 424 560 440 700 430 C800 424 900 434 970 428 L970 950 L260 950Z', '#86a45c', 2.4, '#4f6a38');
  s += g('translate(330,474) scale(.3)', farmstead({ season: 'summer', lit: true, path: false }));
  s += pth('M250 590 C420 536 620 520 760 500 C830 490 850 470 838 446 L866 444 C884 474 960 480 990 500 L990 960 L250 960Z', '#a27a4e', 2.6, '#5c3a1e');
  s += pth('M340 800 q120 30 240 8 M700 820 q90 -10 160 -40 M360 610 q60 -22 120 -30', 'none', 3, '#86602f', { opacity: .55 });
  // the next few prints, going away
  for (const p of [[858, 474, .17, -40, -1], [846, 512, .32, -34, 1]]) s += onGroundFootprint3(p, footShapeFootprint3('#7d5830', 22, '#7d5830') + footShapeFootprint3('#4e3520', 8, '#4e3520') + footShapeFootprint3('#a58fb0'));
  // the print: rim, deep side, and the evening sky lying in the water
  s += onGroundFootprint3(B, footShapeFootprint3('#c39a66', 34, '#c39a66') + footShapeFootprint3('#7d5830', 20, '#7d5830') + footShapeFootprint3('#4e3520', 10, '#4e3520'));
  s += onGroundFootprint3([B[0], B[1] + 9, B[2] * .97, B[3], B[4]], footShapeFootprint3('#a58fb0'));
  const [hx, hy] = atFootprint3(B, -70, 24);
  s += ripples([[hx, hy, 90], [hx + 60, hy + 22, 60], [B[0] + 96, B[1] + 44, 64]], '#f3c896', 3);
  // the duck in its bath and the frog in his toe, with his foot between them
  // and the water when it comes
  const [dx, dy] = atFootprint3(B, 14, 6), [fx, fy] = atFootprint3(B, TOES_Footprint3[1][0], TOES_Footprint3[1][1]);
  s += g(`translate(${f(dx)},${f(dy)}) scale(1.1)`, foamFootprint3()) + `<g class="footClue4">${footClue4(B)}</g>`;
  s += `<g class="duckClue4">${g(`translate(${f(dx)},${f(dy)}) scale(1.1)`, duckFootprint3() + `<g class="foamClue4">${foamFootprint3()}</g>`)}</g>`;
  s += `<g class="frogClue4">${g(`translate(${f(fx)},${f(fy + 10)}) scale(.98)`, frog())}</g>`;
  // the splash
  s += `<g class="splashClue4">${[[-190, 30, -50], [-120, 56, -24], [-20, 66, -6], [90, 60, 10], [200, 60, 26], [262, 10, 46], [-216, -20, -66]].map(([x, y, a]) => g(`translate(${B[0] + x},${B[1] + y}) rotate(${a})`, pth('M0 -128 C8 -84 24 -44 16 -10 C10 8 -10 8 -16 -10 C-24 -44 -8 -84 0 -128Z', '#b9a6cc', 3, '#6d5a86') + pth('M-6 -16 C-10 -40 -3 -60 -1 -80', 'none', 4, '#e6dcee') + circ(-14, -140, 9, '#b9a6cc', 3, '#6d5a86') + circ(20, -112, 6, '#b9a6cc', 3, '#6d5a86'))).join('')}</g>`;
  return g('scale(.6) translate(-616,-590)', s);
}

/* ---- clue three: the rumble ---- */
// The ogre asleep on his back, in exactly the shape of the hill.
function sleeperClue4() {
  const S = OGRE.skin, P = SELLER_PLUM;
  let s = '';
  const foot = (x, k) => g(`translate(${x},0) scale(${k})`, pth('M4 4 C-2 -30 2 -62 6 -84 L66 -92 C64 -62 56 -34 62 4Z', S, 2.6) + pth('M14 -20 q18 6 36 0 M12 -44 q20 6 40 0', 'none', 2, OGRE.shade) +
    [[11, -88, 11], [26, -95, 11], [41, -99, 12], [60, -99, 15]].map(([a, b, q]) => circ(a, b, q, S, 2.6) + ell(a, b - q * .3, q * .55, q * .42, OGRE.nail, 1.4)).join('') + pth('M9 -76 C24 -82 46 -86 61 -86 L60 -74 L10 -66Z', S, 0, 'none'));
  s += foot(62, .84) + foot(14, 1);
  s += pth('M52 4 C64 -22 92 -34 124 -40 L132 4Z', S, 2.6) + pth(`M124 -42 L112 -30 L122 -22 L108 -12 L120 4 L214 4 L214 -50 C176 -50 150 -48 124 -42Z`, OGRE.trousers, 2.6);
  // his tummy, going up and down
  let tum = pth('M168 4 C172 -70 208 -128 268 -130 C326 -130 356 -84 366 -40 L376 4Z', OGRE.shirt, 2.8);
  tum += pth('M168 4 C170 -34 182 -72 202 -98 C222 -84 232 -40 226 4Z', S, 2.2) + circ(190, -72, 3.6, OGRE.shade, 1.6) + pth('M176 -34 C194 -30 218 -30 230 -36 L230 -20 C212 -14 190 -14 172 -20Z', '#5a3a24', 2) + rct(192, -36, 18, 20, GOLD, 1.8, INK, { rx: 3 });
  tum += circ(264, -130, 5, GOLD, 1.8) + circ(300, -125, 5, GOLD, 1.8) + pth('M250 -100 q10 40 4 84 M290 -100 q12 36 6 70', 'none', 1.8, '#a8936a');
  tum += pth('M330 -108 C300 -80 290 -30 296 4 L384 4 C384 -46 362 -90 330 -108Z', P, 2.8);
  s += `<g class="tumClue4">${tum}</g>`;
  // his head: on its side to begin with, then turned to face us
  let h = pth('M352 0 C352 -34 366 -50 384 -52 C388 -66 398 -74 410 -72 C416 -78 424 -80 430 -76 C428 -100 462 -106 466 -80 C476 -88 494 -86 502 -72 C520 -58 528 -28 530 0Z', S, 2.8);
  h += pth('M486 -86 C516 -78 534 -40 532 2 L504 2 C516 -30 508 -62 486 -86Z', SELLER_INK, 1.6);
  h += circ(447, -86, 17, OGRE.nose, 2.4) + ell(442, -92, 5, 3.4, 'rgba(255,255,255,.4)', 0, 'none');
  h += pth('M394 -68 L399 -92 L408 -70Z', '#f4ecd2', 1.8) + pth('M400 -66 q14 8 28 -2', 'none', 2.8);
  h += pth('M430 -72 C420 -84 412 -84 408 -94 C406 -102 414 -106 417 -99', 'none', 4, SELLER_INK) + pth('M384 -54 L362 -62 L378 -42Z', SELLER_INK, 1.6);
  h += pth('M470 -66 q9 9 20 1', 'none', 3.2) + pth('M468 -82 q12 -10 28 0', 'none', 6, SELLER_INK);
  h += pth('M450 -14 C456 -46 486 -76 528 -78 L518 -64 L532 -56 C522 -26 490 -2 462 -2Z', S, 2.6) + pth('M464 -16 C474 -40 494 -56 516 -64 C508 -36 486 -18 464 -16Z', OGRE.nose, 0, 'none', { opacity: .75 });
  s += `<g class="backClue4">${h}</g>`;
  s += `<g class="sideClue4">${g('translate(446,-50) rotate(84) scale(.62)', ogreHead({ eyes: 'closed', mouth: 'small', noHat: true }))}</g>`;
  // the arm that comes round to scratch
  s += `<g class="scratchClue4">${limb('M352 -60 L322 -152', 34, P) + limb('M322 -152 L262 -146', 26, S) + pth('M322 -152 L304 -150', 'none', 33, P, { 'stroke-linecap': 'butt' }) + [[-20, 20], [-8, 25], [5, 25], [17, 20]].map(([a, b]) => limb(`M${256 + a * .5} -142 L${254 + a} ${-142 + b}`, 9, S)).join('') + circ(256, -146, 18, S, 2.4)}</g>`;
  // the same little firs along the front of him
  let firs = ''; const r = rng(3517);
  for (let i = 0; i < 62; i++) { const x = 6 + i * 8.8 + r() * 5, y = 5 - r() * 8; firs += `M${f(x)} ${f(y - 11 - r() * 5)} l5 14 l-10 0Z`; }
  return s + pth(firs, '#1f3029', .8, '#16241f');
}
function rumbleClue4() {
  let s = `<defs><linearGradient id="nightClue4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1a40"/><stop offset=".6" stop-color="#2b4282"/><stop offset="1" stop-color="#5a6ca6"/></linearGradient></defs>`;
  s += rct(-60, -350, 680, 370, 'url(#nightClue4)', 0, 'none');
  const r = rng(3519);
  for (let i = 0; i < 40; i++) s += star4(-30 + r() * 620, -330 + r() * 230, 4 + r() * 5, '#fff3c0', i % 3 ? {} : { class: 'twinkle', style: `animation-delay:${f(r() * 2.4)}s` });
  s += `<g class="moonClue4">${g('translate(-690,-316)', pth('M1076 62 A48 48 0 1 0 1132 136 A38 38 0 1 1 1076 62Z', GOLD, 2.4))}</g>`;
  s += northMountain(96, 6, 470, 262, CUTTING.later, { night: true });
  s += rct(-60, -350, 700, 380, 'rgba(22,24,74,.34)', 0, 'none');
  s += `<g class="hillClue4">${untapClue4(ridgeRumble3())}</g>`;
  s += pth('M-60 4 C100 -4 400 6 640 0 L640 340 L-60 340Z', '#3f5a48', 2, '#22382e');
  for (const [x, y, h] of [[334, 46, 50], [560, 48, 54]]) s += leafyTree(x, y, h, x, 'autumn');
  s += pth('M-60 112 C120 102 380 116 640 106 L640 340 L-60 340Z', '#5d7a4a', 2.4, '#2f4a34') + fence(-50, 130, 640);
  s += rct(-60, 2, 700, 348, 'rgba(22,24,74,.26)', 0, 'none');
  // the farm, with a light in the window
  s += circ(120, 150, 130, 'url(#glowWarm)', 0, 'none', { opacity: .5 }) + g('translate(120,214) scale(.5)', fir(-190, -20, 210, false) + farmhouse({ night: true }));
  // the turkeys on their roost
  const T = [370, 262, 210], w = roostW(T[2]);
  s += turkeyRoost(T[0], T[1], T[2]);
  [[1, .28, 1], [1, .84, -1], [2, .5, 1], [3, .2, 1]].forEach(([i, u, dir], n) => {
    s += g(`translate(${f(T[0] + w * u)},${f(T[1] - T[2] * ROOST_RUNGS[i] - 3)}) scale(${dir * .27},.27)`, `<g class="hopClue4" style="animation-delay:${1.5 + n * .1}s">${turkeyFull({ eyes: 'open' })}</g>`);
  });
  s += `<g class="sleepClue4"><g class="rockClue4">${sleeperClue4()}</g></g>`;
  return g('scale(.585) translate(-276,-26)', s);
}

/* ---- the ogre, caught ---- */
OGRE_ARMS.hideClue4 = [[256, -290], [186, -214], 'fist'];
function caughtClue4() {
  const o = { arms: { L: 'hideClue4', R: 'chest' }, eyes: 'side', mouth: 'flat' };
  const down = headClue4({ look: -1, down: 4 }), who = headClue4({ eyes: 'wide', mouth: 'small' });
  let s = ogre(o).replace(`<g class="ogrearm">${ogreArm(-1, 'hideClue4')}</g>`, '').replace(`<g class="ogrearm">${ogreArm(1, 'chest')}</g>`, '');
  // a piece of plate stuck to his chin, and crumbs of pie down his shirt
  const bit = pth('M-66 50 L-42 46 L-32 64 L-52 74Z', '#fbf8f0', 2.6) + pth('M-60 56 L-40 53', 'none', 2, '#4a6fa0');
  s = s.replace(ogreHead(o), `<g class="shyClue4">${down}${bit}</g><g class="whoClue4">${who}${bit}</g>`);
  for (const [x, y, r] of [[40, -350, 5], [62, -322, 4], [30, -300, 4.4], [-46, -338, 4.6], [-62, -300, 4], [52, -262, 4.4], [-40, -262, 3.6]]) s += circ(x, y, r, '#c98a3a', 1.6, '#7d4a1a');
  // one arm behind his back, with a bitten plate that isn't quite hidden
  const hidden = `<g class="hidClue4">${g('translate(-246,-226) rotate(-150) scale(1.5)', bittenPies3())}</g>` + ogreArm(-1, 'hideClue4');
  // the other: a finger to his lips
  const S = OGRE.skin, hx = 74, hy = -366;
  let arm = ogreArmAt(1, 'shh', [142, -398], [232, -290], [hx, hy]);
  arm += limb(`M${hx - 14} ${hy - 12} L20 -414`, 18, S) + ell(17, -418, 6, 7, OGRE.nail, 1.3);
  for (let i = 0; i < 3; i++) arm += limb(`M${hx + 10 - i * 3} ${hy - 6 + i * 13} L${hx - 18 - i * 1} ${hy + 1 + i * 12}`, 13, S);
  return hidden + s + `<g class="shhClue4">${arm}</g>`;
}
// Boots, counting on his claws: one paw up with three claws out, and a very
// plain look.
function countingClue4() {
  BOOTS_POSES.countClue4 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], [-38, -84], [-46, -108]], [[16, -98], [33, -80], [22, -63]]] });
  const claws = [[-54, -114, -24], [-46, -118, 0], [-38, -114, 24]].map(([x, y, a], i) => g(`translate(${x},${y}) rotate(${a})`, `<g class="clawClue4 c${i + 1}">${pth('M-3.6 4 C-4 -6 -2 -12 1 -17 C4 -11 4 -4 3.6 4Z', '#fffdf4', 1.6)}</g>`)).join('');
  let s = bootsUp('countClue4', { eyes: 'smug' });
  s += claws + circ(-46, -108, 9.5, CAT.white, 1.8) + pth('M-49 -115 v6 M-43 -115 v6', 'none', 1.4);
  return s + `<g class="sayClue4 catstill">${catHead(0, -127, 22, 'smug', false, true)}</g>`;
}

// Page 23: “So that was who ate the plates! That was who left the footprint!
// And that rumble in the night was never thunder at all.”
function pClue4() {
  let s = g('translate(-60,-60) scale(1.5)', fineLines(longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true }), .8));
  s += ell(596, 792, 270, 16, 'rgba(20,12,8,.35)', 0, 'none');
  s += `<g data-tap="meClue4" data-px="596" data-py="90">${g('translate(596,786) scale(1.26)', `<g class="squirmClue4">${fineLines(caughtClue4(), .9)}</g>`)}</g>`;
  s += roundClue4('piesClue4', 200, 200, fineLines(piesClue4(), 1.15), 200, 60);
  s += roundClue4('footprintClue4', 1000, 200, fineLines(footprintClue4(), 1.15), 1000, 60);
  s += roundClue4('rumbleClue4', 1000, 602, fineLines(rumbleClue4(), 1.15), 1000, 470);
  s += ell(176, 790, 96, 10, 'rgba(20,12,8,.35)', 0, 'none') + `<g data-tap="countClue4" data-px="200" data-py="480">${g('translate(176,790) scale(2.4)', fineLines(countingClue4(), .7))}</g>`;
  return s;
}

/* ---- taps ---- */
// The stranger swells up into the ogre, crunches a plate, and burps.
function tapPiesClue4(c) {
  if (c.el.classList.contains('eatingClue4')) return;
  c.once(c.el, 'eatingClue4', 5000);
  c.pop(210, 90, 'CRUNCH!', 60, 1250);
  c.later(() => c.sparks(212, 190, 14, ['#fbf8f0', '#cfd8e6', '#c98a3a'], 110, 2), 1250);
  c.pop(250, 330, 'BUUURP!', 66, 2700);
}
// Down comes his foot, into its own print.
function tapFootprintClue4(c) {
  if (c.el.classList.contains('stampingClue4')) return;
  c.once(c.el, 'stampingClue4', 4600);
  c.pop(1000, 350, 'SPLOSH!', 64, 800);
  c.pop(1040, 90, 'quack!', 38, 1500);
  c.pop(990, 376, 'it fits!', 44, 2500);
}
// The hill is him. He snores, rolls over and scratches.
function tapRumbleClue4(c) {
  if (c.el.classList.contains('snoringClue4')) return;
  c.once(c.el, 'snoringClue4', 6000);
  c.pop(1064, 520, 'z', 34, 500);
  c.pop(1090, 490, 'Z', 46, 850);
  c.pop(990, 700, 'rrrRUMBLE!', 62, 1400);
  c.pop(1010, 710, 'scratch, scratch', 38, 3300);
}
function tapMeClue4(c) {
  if (c.pg.classList.contains('guiltyClue4')) return;
  c.once(c.pg, 'guiltyClue4', 2400);
  c.pop(596, 360, 'who, me?', 60, 150);
}
function tapCountClue4(c) {
  if (c.el.classList.contains('tallyClue4')) return;
  c.once(c.el, 'tallyClue4', 3900);
  c.pop(110, 480, 'one…', 44, 500);
  c.pop(200, 440, 'two…', 44, 1300);
  c.pop(300, 480, 'three.', 48, 2100);
}
const TAPS_Clue4 = { piesClue4: tapPiesClue4, footprintClue4: tapFootprintClue4, rumbleClue4: tapRumbleClue4, meClue4: tapMeClue4, countClue4: tapCountClue4 };
const ROBIN_Clue4 = [792, 398, 1.1, true];

/* ---- the second picture ---- */
// A bear's head, from the front, about 90 wide.
function bearClue4() {
  let s = '';
  for (const k of [-1, 1]) s += circ(k * 32, -32, 15, '#8a5a34', 2.4, SEPIA) + circ(k * 32, -31, 7, '#c99a6a', 0, 'none');
  s += ell(0, 0, 46, 42, '#8a5a34', 2.6, SEPIA) + ell(0, 14, 24, 19, '#d9b283', 2, SEPIA);
  s += ell(0, 5, 9, 6.5, '#2c201a', 0, 'none') + pth('M0 11 v6 M-12 16 Q-6 24 0 17 Q6 24 12 16', 'none', 2.4, SEPIA);
  for (const k of [-1, 1]) s += circ(k * 18, -10, 4.4, INK, 0, 'none') + circ(k * 18 + 1.4, -11.6, 1.4, '#fff', 0, 'none');
  return s;
}
// A hen, side on, facing right, with her toes well spread: three in front of
// each foot and one behind. Her feet are at y = 0.
function henClue4() {
  let s = '';
  for (const x of [-8, 16]) s += pth(`M${x} -26 L${x} -8 M${x} -8 L${x + 17} -1 M${x} -8 L${x + 9} 4 M${x} -8 L${x - 3} 5 M${x} -8 L${x - 13} -4`, 'none', 4.4, '#c98a2a', { 'stroke-linecap': 'round' });
  s += pth('M24 -80 C20 -92 28 -98 32 -90 C34 -102 44 -100 43 -89 C50 -96 56 -88 50 -78Z', '#d0342c', 2, SEPIA);
  s += pth('M-28 -44 C-46 -58 -54 -76 -50 -92 C-40 -90 -32 -82 -26 -72 C-10 -66 6 -66 18 -76 C20 -90 48 -92 52 -74 C54 -62 46 -56 44 -46 C40 -28 20 -20 0 -20 C-14 -20 -24 -30 -28 -44Z', '#fbf6ea', 2.6, SEPIA);
  s += pth('M52 -77 L68 -70 L51 -65Z', '#e8b030', 2, SEPIA) + pth('M50 -64 q8 8 1 15 q-8 -4 -1 -15Z', '#d0342c', 1.8, SEPIA) + circ(39, -74, 3.2, INK, 0, 'none');
  return s + pth('M-18 -50 C-10 -30 12 -30 20 -50 C8 -46 -6 -46 -18 -50Z', '#ece4d2', 2, SEPIA);
}
// Three rings. In each, something else that the clue could have meant; and in
// the middle, where all three rings cross, the only one it could be.
function vClue4() {
  let s = vigSheet('Three Clues, One Answer', 1423, 30);
  const R = 128, rings = [[226, 212, '#d98a4a'], [374, 212, '#6f9a4c'], [300, 318, '#5f7fb8']];
  for (const [x, y, col] of rings) s += circ(x, y, R, col, 0, 'none', { opacity: .26 });
  for (const [x, y, col] of rings) s += circ(x, y, R, 'none', 4, col);
  s += g('translate(164,200) scale(1.02)', bearClue4());
  s += g('translate(436,244) scale(.92)', henClue4());
  s += pth('M262 414 C240 414 238 386 260 384 C262 362 294 356 304 372 C322 360 346 372 342 388 C362 390 360 414 340 414Z', '#8d97a8', 2.6, SEPIA) + pth('M304 398 L286 422 L300 421 L290 442 L318 414 L304 415 L314 398Z', '#f3c93a', 2, SEPIA);
  s += circ(300, 250, 50, '#fff6d8', 3, GOLD) + g('translate(300,252) scale(.44)', fineLines(ogreHead({ noHat: true }), 1.5));
  s += note(92, 104, 'eats a lot', 25, 'middle') + note(510, 104, 'four toes', 25, 'middle') + note(424, 412, 'rumbles', 25);
  return s + note(300, 472, 'One clue fits many. All three fit only one.', 24, 'middle');
}
const NOTE_Clue4 = 'The ogre, caught out: sheepish and pink in the cheeks, a finger to his lips, a piece of plate stuck to his chin and a bitten plate not quite hidden behind his back. Around him are three round gold pictures from Part Three: the stranger eating plates at the pie shop, with a big-eared shadow behind him; the giant four-toed footprint with the duck having a bath in it; and the hill by the mountain, at night, that looked like somebody asleep. Boots has three claws up, one for each. Tap the pies and the stranger swells into the ogre, crunches a plate and burps; tap the footprint and the ogre’s foot comes down and fits it exactly; tap the night picture and the hill turns out to be the ogre, who snores, rolls over and scratches his tummy; tap the ogre and he says “who, me?”; tap Boots and he counts to five, and for four and five two small round pictures pop up, from Part Three too: the purple sleeve with the hanging carp, till he leans out from behind the mill holding it, and the somebody in the flowery tablecloth, till the cloth flies up and there he is; then they go. Beside it, three rings that cross: a bear eats a lot, a hen has four toes and thunder rumbles, but only the ogre fits all three.';
