/* =====================================================================
   THE WINDMILL · page 11, the prince's way
   ===================================================================== */

/* ---------- two hands, reaching out to shake ----------
   Seen from very close: an open hand with its thumb up, pointing right (dir
   1) or left (dir -1). Its wrist is at 0,0 and its fingers reach to 92.
   part: 'palm' draws the whole hand; 'fingers' only the fingers, to go round
   the front of the other hand once the two have met. */
function openHand4(dir, skin, part) {
  let fingers = '', s = '';
  for (const [x, y, l] of [[34, -15, 52], [38, -3, 54], [36, 9, 50], [30, 20, 40]]) fingers += limb(`M${x} ${y} L${f(x + l * .55)} ${y + 1} L${x + l} ${y + 3}`, 12.4, skin);
  if (part === 'palm') {
    s += limb('M12 -14 L24 -36 L36 -48', 14, skin) + fingers;
    s += pth('M-8 -17 C4 -24 22 -27 36 -24 C46 -21 48 -12 47 0 C48 14 44 25 34 28 C20 31 4 27 -8 18Z', skin, 2) + pth('M15 -13 C23 -6 25 4 20 14', 'none', 1.6, 'rgba(120,60,30,.55)') + pth('M32 -20 C41 -17 44 -10 43 2 C44 12 40 21 33 25', 'none', 8, skin);
  } else s = fingers;
  return g(`scale(${dir * 1.4},1.4)`, s);
}
// Reaching out from the shoulder, close up: these only say where the elbow
// goes, since the rest of each arm is drawn separately.
EXTRA_POSES.offerA4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .19], [sx + side * H * .2, sy + H * .2]];
EXTRA_POSES.offerB4 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .2], [sx + side * H * .2, sy + H * .2]];

/* ---------- page 11 ---------- */
// Page 11: “Never sell a tree for less than it’s worth,” said the prince. “Do
// things my way, and I’ll get your mill turning again.” Close on two hands
// just about to meet: the prince's, in its white cuff, and the biggest
// woodcutter's, broad and hairy. Over them peer the other three, hardly
// daring to hope, and beyond them all the mill stands waiting with its sails
// going round. Tap the hands and they shake; tap the faces and they nod, one
// after another; tap the mill and a gust spins its sails.
function p4Page11() {
  let s = middaySky('skyP4p11', 470);
  s += cloud(404, 66, 96) + cloud(806, 92, 84);
  s += bareMountain(700, 420, 1300, 330, { track: false });
  s += pth('M-10 396 C200 372 420 384 600 372 C820 358 1040 372 1210 360 L1210 810 L-10 810Z', '#cdb483', 2.4, '#9a7f4e');
  for (const [x, y, w] of [[380, 400, 9], [446, 412, 10], [724, 392, 9], [800, 404, 10], [424, 452, 14], [760, 448, 13], [826, 470, 15], [352, 500, 17], [690, 420, 10], [508, 396, 8]]) s += stump(x, y, w);
  s += pth('M-10 560 C260 536 480 552 700 540 C900 530 1060 538 1210 528 L1210 810 L-10 810Z', '#dcc797', 0, 'none');
  // the mill, waiting
  s += `<g data-tap="mill411" data-px="600" data-py="60">${g('translate(586,384) scale(.62)', fineLines(windmillMill({ gust: true, nocog: true }), 1))}</g>`;
  // the three who are watching, between the other two
  const K = 1.9, HOPING = { eyes: 'open', brows: 'worried', mouth: 'smile' };
  s += '<g data-tap="nod411" data-px="600" data-py="300">';
  [[CUTTER_THIN, 716, 836, -1, 3], [WOODCUTTER, 482, 812, 1, -3], [CUTTER_YOUNG, 602, 800, 1, 0]].forEach(([sp, x, y, look, tilt], i) => {
    s += `<g class="nod411" style="animation-delay:${[300, 0, 600][i]}ms">${g(`translate(${x},${y}) scale(${K})`, fineLines(person(sp, { arms: sp === CUTTER_YOUNG ? { L: 'clap', R: 'clap' } : { L: 'down', R: 'down' }, face: Object.assign({ look }, HOPING), altFace: { eyes: 'open', look, brows: 'normal', mouth: 'grin' }, tilt }), .72))}</g>`;
  });
  s += '</g>';
  // the prince on the left and the biggest woodcutter on the right, each in a
  // group of his own, so that they can step in to shake hands
  const pk = 3.3, px = 186, py = 912, bk = 3.02, bx = 1014, by = 950, fine = .52, hy = 572;
  s += `<g class="leanA411">${g(`translate(${px},${py}) scale(${pk})`, fineLines(person(PRINCE, { arms: { L: 'hip', R: 'offerA4' }, noFore: 'R', face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'smile' } }), fine))}</g>`;
  s += `<g class="leanB411">${g(`translate(${bx},${by}) scale(${f(bk * 108) / 100},${bk})`, fineLines(person(CUTTER_BIG, { arms: { L: 'offerB4', R: 'down' }, noFore: 'L', face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'smile' } }), fine))}</g>`;
  // their forearms and hands
  const A = armAt(PRINCE, 'offerA4', 1)[0], B = armAt(CUTTER_BIG, 'offerB4', -1)[0];
  const ea = [px + A[0] * pk, py + A[1] * pk], eb = [bx + B[0] * bk * 1.08, by + B[1] * bk], wa = [455, hy - 4], wb = [745, hy - 4];
  const pw = PRINCE.H * .06 * pk, bw = CUTTER_BIG.H * .06 * bk;
  const hand = (w, dir, skin, part) => g(`translate(${w[0]},${w[1]}) rotate(${dir * 4})`, openHand4(dir, skin, part));
  const fore = (e, w, aw, col) => limb(`M${f(e[0])} ${f(e[1])} L${w[0]} ${w[1]}`, aw, col);
  const ta = Math.atan2(wa[1] - ea[1], wa[0] - ea[0]) * 180 / Math.PI;
  const cuff = g(`translate(${wa[0]},${wa[1]}) rotate(${f(ta)})`, pth(`M-26 ${f(-pw * .62)} Q-19 0 -26 ${f(pw * .62)} L6 ${f(pw * .6)} Q13 0 6 ${f(-pw * .6)}Z`, '#fffaf0', 2.8) + circ(-6, pw * .34, 3.6, GOLD, 1.2));
  const hairs = [.3, .46, .62, .78].map((t, i) => { const x = eb[0] + (wb[0] - eb[0]) * t, y = eb[1] + (wb[1] - eb[1]) * t + [-12, 8, -8, 12][i]; return `M${f(x)} ${f(y)} l-11 5`; }).join('');
  s += `<g data-tap="shake411" data-px="600" data-py="470">${rct(400, 478, 400, 190, 'transparent', 0, 'none')}`;
  s += `<g class="handB411">${fore(eb, wb, bw, CUTTER_BIG.skin)}${pth(hairs, 'none', 2.2, 'rgba(150,70,20,.6)')}${hand(wb, -1, CUTTER_BIG.skin, 'palm')}${ln(wb[0] + (eb[0] - wb[0]) * .22, wb[1] + (eb[1] - wb[1]) * .22, wb[0] - 14, wb[1] + 3, CUTTER_BIG.skin, bw * .78)}</g>`;
  s += `<g class="handA411">${fore(ea, wa, pw, PRINCE.shirt)}${hand(wa, 1, PRINCE.skin, 'palm')}${cuff}</g>`;
  s += `<g class="over411"><g class="handB411">${hand(wb, -1, CUTTER_BIG.skin, 'fingers')}</g></g></g>`;
  return s;
}
function tapShake411(c) {
  c.once(c.pg, 'shaking411', 2800);
  c.pop(600, 730, 'deal!', 48, 600);
}
function tapNod411(c) {
  c.once(c.el, 'nodding411', 2600);
  c.once(c.el, 'cheer', 2600);
  c.pop(600, 300, 'yes… yes!', 36, 200);
}
function tapMill411(c) {
  c.once(c.pg, 'gusting48', 3000);
  c.pop(414, 236, 'whoooosh!', 38);
}

// Page 11, beside the words: the prince's two rules, each with a tick. A fair
// price: one board, one coin, as in Part One. And cut one, plant one: a stump,
// a new little fir beside it, and one day a tall one again.
function ruleTick4(x, y) {
  return rct(x - 19, y - 19, 38, 38, '#fffaf0', 2.2, SEPIA, { rx: 5 }) + pth(`M${x - 11} ${y} L${x - 3} ${y + 10} L${x + 17} ${y - 18}`, 'none', 6, '#3f7d3a');
}
function p4Vig11() {
  let s = vigSheet('The Prince’s Way', 411, 32);
  s += ruleTick4(74, 122) + note(112, 131, 'a fair price', 30);
  s += ln(52, 268, 548, 268, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .55 });
  s += ruleTick4(74, 306) + note(112, 315, 'cut one, plant one', 30);
  // one board, one coin
  s += plank(84, 186, 226, 34, '#e3c08a') + straightArrow4(334, 203, 398, 203) + marketCoin(456, 203, 35, 'silver');
  // a stump, a little one planted, a tall one
  const gy = 446;
  s += ln(52, gy, 548, gy, SEPIA, 2.2) + hatchFill(`M52 ${gy} h496 v9 h-496Z`, 'hatch', .5);
  s += bigStump(124, gy - 2, 34) + straightArrow4(196, gy - 34, 240, gy - 34) + ell(290, gy, 26, 7, '#7a5a3a', 1.6, SEPIA) + fir(290, gy - 2, 52) + straightArrow4(346, gy - 34, 390, gy - 34) + fir(466, gy, 152);
  return s;
}
