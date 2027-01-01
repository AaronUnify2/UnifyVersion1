/* ---------- page 32 ---------- */
// Hanging by one paw, ankles crossed, the other paw held up so that he can
// see whether his claws want filing. The paw he hangs by is at (26, -158).
BOOTS_POSES.dangle4 = {
  facing: 0, H: [0, -56], S: [0, -104], wh: 24, ws: 18, head: [-7, -128, -9],
  legs: [[[10, -56], [6, -32], [-7, -10]], [[-10, -56], [-4, -33], [12, -13]]],
  arms: [[[-16, -98], [-38, -82], [-44, -108]], [[16, -98], [31, -124], [26, -156]]],
  tail: 'M16 -46 C40 -40 60 -54 60 -78 C60 -96 46 -98 46 -86'
};
function bootsDangle4() {
  let s = bootsUp('dangle4', { eyes: 'smug', altEyes: 'closed', talk: true });
  // the claws he is looking at
  return s + pth('M-51 -113 l-3 -6 M-46.5 -116 l-1 -7 M-41 -115.5 l1.5 -6.6 M-37 -112 l4 -5', 'none', 1.5);
}
// Page 32: “Very good,” said Boots, climbing down, “but I bet you can’t turn
// into something tiny, like a mouse.” Closer in. Boots is coming down the
// curtain by one paw, in no hurry at all, his ankles crossed and his eyes half
// shut, looking at his claws. The lion, who has just given the best roar of
// his life, is deeply offended. Tap the lion and he harrumphs; tap Boots and
// he polishes a claw; tap the curtain and it sways.
function p4Page29() {
  const K = 2, at = (x, y) => [x * K + 34, y * K - 62];
  let s = g(`translate(34,-62) scale(${K})`, fineLines(longRoom({ light: 'clear', noTable: true, noPortrait: true }), .72)).replace('<g class="curtains">', '<g class="curtains29" data-tap="sway429" data-px="260" data-py="640">');
  // all the way down the curtain, the rips from his claws
  const [cx] = at(92, 0);
  s += clawMarks4(cx - 34, 700, 156, 4291, '#2b4e57') + clawMarks4(cx - 34, 812, 800, 4293, '#2b4e57') + clawMarks4(cx + 22, 250, 160, 4292, '#2b4e57');
  // the lion
  s += `<g data-tap="offended429" data-px="880" data-py="140"><g class="lion429">${g('translate(1290,1130) scale(-2.1,2.1)', fineLines(lion({ mouth: 'hmph', eyes: 'aside', look: 1, tilt: 7 }), .68))}</g></g>`;
  // Boots
  s += `<g data-tap="claws429" data-px="250" data-py="200">${rct(120, 190, 260, 420, 'transparent', 0, 'none')}<g class="dangle429">${g(`translate(${cx - 66},600) scale(2.5)`, fineLines(bootsDangle4(), .72))}</g></g>`;
  return s;
}
function tapOffended429(c) {
  c.once(c.el, 'huffing429', 1900);
  c.pop(870, 730, 'HARRUMPH!', 70);
}
function tapClaws429(c) {
  c.once(c.el, 'polishing429', 1900);
  c.once(c.el, 'winking', 900);
  c.pop(62, 292, '✦', 60, 250);
  c.pop(300, 170, 'something tiny…', 36);
}
function tapSway429(c) {
  c.once(c.pg, 'swaying429', 2400);
  c.pop(330, 700, 'swish…', 36);
}
// Page 32, beside the words: a mouse and a paw, to scale. A mouse is about
// eight centimetres long without its tail, and a cat's paw about three across;
// and at twenty-odd grams, it takes two hundred of them to weigh as much as
// one cat.
function p4Vig29() {
  let s = vigSheet('A Mouse and a Paw', 429, 32);
  const gy = 304;
  s += ln(60, gy, 540, gy, SEPIA, 2.4);
  // the paw, soft side towards us, its leg fading away upwards. A big cat's
  // paw is about half as wide as a mouse sitting up is tall.
  s += `<linearGradient id="leg429" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="0" y2="130"><stop offset="0" stop-color="#f6ecd0"/><stop offset=".2" stop-color="#f6ecd0"/><stop offset="1" stop-color="#f6ecd0" stop-opacity="0"/></linearGradient>`;
  let p = limb('M206 70 L206 250', 62, CAT.fur) + pth('M178 120 q14 8 28 8 M176 160 q14 8 30 8 M236 140 q-14 8 -26 8', 'none', 4, CAT.dark) + rct(166, 30, 80, 102, 'url(#leg429)', 0, 'none');
  p += pth('M160 262 C150 222 262 222 252 262 C254 296 238 304 206 304 C174 304 158 296 160 262Z', CAT.white, 2.6);
  for (const [x, y, r] of [[174, 264, 9], [194, 254, 10], [218, 254, 10], [238, 264, 9]]) p += ell(x, y, r * .8, r, CAT.pink, 1.6);
  p += pth('M188 284 C190 272 222 272 224 284 C226 296 214 294 206 294 C198 294 186 296 188 284Z', CAT.pink, 1.6);
  s += g(`translate(206,${gy}) scale(.86) translate(-206,${-gy})`, p);
  s += g(`translate(400,${gy}) scale(1.2)`, mouse());
  s += ln(84, 100, 84, gy, SEPIA, 0);
  s += note(300, 346, 'one cat weighs as much as two hundred mice:', 24, 'middle');
  // two hundred mice: ears, face and nose
  let ears = '', face = '', nose = '';
  for (let i = 0; i < 200; i++) {
    const x = 66 + (i % 25) * 19.5, y = 372 + Math.floor(i / 25) * 13.4, c = (a, b, r) => `M${f(a - r)} ${f(b)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    ears += c(x - 4, y - 3.6, 2.9) + c(x + 4, y - 3.6, 2.9); face += c(x, y, 4.4); nose += c(x, y + 2.4, 1);
  }
  return s + pth(ears, MOUSE.pink, 1, SEPIA) + pth(face, MOUSE.fur, 1, SEPIA) + pth(nose, SEPIA, 0, 'none');
}

/* ---------- page 34 ---------- */
// Page 34: “Easy!” squeaked the ogre, and there on the floor sat a tiny
// mouse… We are right down on the boards. In the middle of a great bare floor,
// in a patch of sun, stands the mouse, paws on hips and very pleased with
// himself, with the same thin moustache. He hasn't looked behind him. Behind
// him, filling the whole top of the page, is Boots, and the mouse is in both
// his eyes. Tap the mouse and he bows; tap Boots's eyes and they grow rounder
// still; tap his whiskers and they twitch.
function p4Page30() {
  const hy = 300;
  // the wall, with the foot of the curtain and the books on one side and the
  // cold hearth on the other
  let s = rct(-10, -10, 1220, hy + 20, '#7a5a3d', 0, 'none');
  for (let x = -40; x < 1220; x += 176) s += rct(x, -10, 132, hy - 62, 'none', 3, '#5a412c') + rct(x + 12, -10, 108, hy - 76, 'none', 1.8, 'rgba(0,0,0,.25)');
  s += rct(-10, hy - 46, 1220, 50, '#5a412c', 3);
  s += rct(1010, -10, 220, hy + 4, '#b9ab93', 3) + rct(1062, -10, 180, hy + 4, '#2a211c', 3);
  // the floor
  s += rct(-10, hy, 1220, 520, '#a57d50', 3);
  for (let i = -16; i <= 16; i++) s += ln(600 + i * 70, hy, 600 + i * 232, 810, '#5b4632', 2.4);
  const q = rng(430);
  for (let i = 0; i < 22; i++) { const k = Math.floor(q() * 18) - 9, t = .08 + q() * .9, y = hy + t * 510, X = n => 600 + n * (70 + 162 * t); s += ln(X(k), y, X(k + 1), y, '#5b4632', 2.2); }
  // a patch of sun, and he has found the middle of it
  for (const [a, b, c, d] of [[.02, .31, .03, .42], [.35, .64, .03, .42], [.68, .97, .03, .42], [.02, .31, .5, .97], [.35, .64, .5, .97], [.68, .97, .5, .97]]) {
    const P = (u, v) => `${f(250 + u * 600 + v * 150 - (1 - v) * 20 + (u - .5) * v * 190)} ${f(560 + v * 214)}`;
    s += pth(`M${P(a, c)} L${P(b, c)} L${P(b, d)} L${P(a, d)}Z`, 'rgba(255,240,180,.5)', 0, 'none');
  }
  // what is left of the ogre and the lion
  s += g('translate(1030,470) scale(1.1)', ogreClothes4()) + g('translate(110,430) scale(1.35)', fineLines(unopenedBooks(), .85));
  // Boots, right behind him
  const R = 262, X = 600, Y = 196;
  s += ell(X, 470, 350, 26, 'rgba(40,25,15,.28)', 0, 'none');
  s += `<g data-tap="eyes430" data-px="600" data-py="90">${catHead(X, Y, R, 'open').replace(/<line[^>]*>/g, '').replace(new RegExp(`stroke="${INK}" stroke-width="([\\d.]+)"`, 'g'), (m, w) => `stroke="${INK}" stroke-width="${f(Math.max(4.5, w * .25))}"`)}`;
  for (const k of [-1, 1]) {
    const ex = X + k * R * .4, ey = Y - R * .08;
    s += ell(ex, ey, 66, 72, CAT.eye, 6) + `<clipPath id="eye430${k > 0 ? 'b' : 'a'}"><ellipse cx="${f(ex)}" cy="${f(ey)}" rx="63" ry="69"/></clipPath><g clip-path="url(#eye430${k > 0 ? 'b' : 'a'})">` + ell(ex, ey - 8, 60, 56, 'rgba(255,255,220,.22)', 0, 'none');
    s += `<g class="pupil430">${ell(ex - k * 4, ey + 12, 38, 50, '#1b1310', 0, 'none')}</g>`;
    // the mouse, in his eye
    s += `<g class="mouse430">${g(`translate(${f(ex - k * 4)},${f(ey + 46)}) scale(.46)`, fineLines(mouse(), .9))}</g>` + circ(ex + 20, ey - 26, 13, '#fff', 0, 'none') + circ(ex - 24, ey + 30, 6, 'rgba(255,255,255,.8)', 0, 'none') + '</g>';
  }
  s += '</g>';
  // his paws, quite still
  for (const k of [-1, 1]) s += ell(X + k * 214, 452, 78, 44, CAT.white, 6) + pth(`M${X + k * 214 - 28} 494 q-6 -22 0 -36 M${X + k * 214 + 2} 496 q-4 -22 1 -38 M${X + k * 214 + 32} 493 q0 -20 4 -34`, 'none', 4);
  s += `<g data-tap="twitch430" data-px="300" data-py="300">${rct(216, 220, 170, 160, 'transparent', 0, 'none')}${rct(814, 220, 170, 160, 'transparent', 0, 'none')}<g class="whisk430">`;
  for (const k of [-1, 1]) for (let i = 0; i < 3; i++) s += pth(`M${X + k * 108} ${272 + i * 18} Q${X + k * 230} ${236 + i * 40} ${X + k * 372} ${238 + i * 56}`, 'none', 3.4, '#2a1c14');
  s += '</g></g>';
  // and the mouse
  s += `<g class="mouse430"><g data-tap="bow430" data-px="606" data-py="560">${rct(530, 560, 170, 150, 'transparent', 0, 'none')}<g class="bow430">${g('translate(606,690) scale(.98)', mouse())}</g></g></g>`;
  return s + `<g class="puffs421">${g('translate(606,600) scale(3.4,2.5)', `<g class="puff421 p430">${fineLines(bigPuff4(), .4)}</g>`)}</g>`;
}
function start430(c) {
  if (reduceMotion.matches) { c.pg.classList.remove('pre430'); return; }
  c.pg.classList.add('pre430');
  c.later(() => { const e = c.pg.querySelector('.p430'); if (e) c.once(e, 'go', 900); }, 250);
  c.later(() => c.pg.classList.remove('pre430'), 560);
}
function tapBow430(c) {
  c.once(c.el, 'bowing430', 1700);
  c.pop(720, 600, 'squeak!', 34);
}
function tapEyes430(c) {
  c.once(c.el, 'staring430', 2200);
}
function tapTwitch430(c) {
  c.once(c.pg, 'twitching430', 1500);
  c.pop(300, 520, 'twitch', 32);
}
// Page 34, beside the words: big roar, little squeak. The ogre's voice went
// from ROAR to squeak as he shrank. Big animals make low sounds and small ones
// high, because a big voice box shakes slowly and a small one fast; and bells
// are the same. Each column: the animal, the shape of its sound (the same
// width of time: a few slow waves, or many fast ones), and a bell that rings
// at about that pitch.
// One wave across w, n times over, h high, centred on x, y.
function dv4Wave(x, y, w, n, h, col) {
  let d = '';
  for (let i = 0; i <= 120; i++) { const t = i / 120; d += `${i ? 'L' : 'M'}${f(x - w / 2 + t * w)} ${f(y - Math.sin(t * n * Math.PI * 2) * h)}`; }
  return pth(d, 'none', 3.6, col);
}
// A bronze bell hanging from 0,0, about w wide.
function dv4Bell(w) {
  const h = w * .82, b = w / 2;
  let s = pth(`M${f(-w * .1)} 0 V${f(-w * .08)} H${f(w * .1)} V0`, 'none', 3, SEPIA) + ln(0, 0, 0, w * .1, SEPIA, 3);
  s += pth(`M${f(-b * .5)} ${f(w * .1)} C${f(-b * .58)} ${f(h * .5)} ${f(-b * .7)} ${f(h * .8)} ${f(-b)} ${f(h)} Q0 ${f(h * 1.06)} ${f(b)} ${f(h)} C${f(b * .7)} ${f(h * .8)} ${f(b * .58)} ${f(h * .5)} ${f(b * .5)} ${f(w * .1)} Q0 ${f(w * .02)} ${f(-b * .5)} ${f(w * .1)}Z`, '#d1a24e', 2.6, SEPIA);
  s += pth(`M${f(b * .14)} ${f(w * .16)} C${f(b * .3)} ${f(h * .5)} ${f(b * .5)} ${f(h * .8)} ${f(b * .9)} ${f(h * .98)}`, 'none', w * .05, '#a87a2c', { opacity: .7 }) + pth(`M${f(-b * .3)} ${f(w * .2)} C${f(-b * .38)} ${f(h * .5)} ${f(-b * .5)} ${f(h * .7)} ${f(-b * .62)} ${f(h * .82)}`, 'none', w * .04, '#f4dc9a');
  s += pth(`M${f(-b * .92)} ${f(h * .92)} Q0 ${f(h * .99)} ${f(b * .92)} ${f(h * .92)}`, 'none', 1.6, SEPIA) + circ(0, h * 1.08, w * .07, '#8a6a3a', 2, SEPIA);
  return s;
}
function dv4RoarSqueak() {
  let s = vigSheet('Big Roar, Little Squeak', 430, 32);
  const gy = 222, xs = [132, 328, 490], blue = '#4f7fb0';
  s += ln(40, gy, 560, gy, SEPIA, 2.2);
  // the three animals, biggest to smallest, and what each one says
  s += g(`translate(${xs[0] + 14},${gy}) scale(.215)`, fineLines(lion({ mouth: 'roar', eyes: 'cross' }), 1.9));
  s += g(`translate(${xs[1] - 4},${gy}) scale(.56)`, fineLines(bootsCat('walk'), 1.2));
  s += g(`translate(${xs[2]},${gy}) scale(.3)`, fineLines(mouse({ eyes: 'open' }), 1.5));
  s += note(xs[0] + 58, 118, 'ROAR!', 28, 'middle') + note(xs[1] + 4, 146, 'miaow', 26, 'middle') + note(xs[2] + 2, 174, 'squeak', 24, 'middle');
  // the shape of each sound, over the same stretch of time
  [[1.5, xs[0]], [3.5, xs[1]], [8, xs[2]]].forEach(([n, x]) => { s += dv4Wave(x, 258, 124, n, 17, blue); });
  // bells, big to small, on one beam
  s += rct(40, 290, 520, 12, '#8a6038', 2.2, SEPIA);
  s += g(`translate(${xs[0]},302)`, dv4Bell(104)) + g(`translate(${xs[1]},302)`, dv4Bell(68)) + g(`translate(${xs[2]},302)`, dv4Bell(42));
  s += note(xs[0], 438, 'big: low', 24, 'middle') + note(xs[2] - 6, 438, 'small: high', 24, 'middle') + arrow(214, 430, 404, 430, 2.4);
  return s + note(300, 470, 'Big things sound low; small things, high.', 24, 'middle');
}
