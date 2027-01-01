/* ---------- page 32 ---------- */
// Hanging by one paw, ankles crossed, the other paw held up so that he can
// see whether his claws want filing. The paw he hangs by is at (26, -158).
BOOTS_POSES.dangle4 = {
  facing: 0, H: [0, -56], S: [0, -104], wh: 24, ws: 18, head: [-7, -128, -9],
  legs: [[[10, -56], [6, -32], [-7, -10]], [[-10, -56], [-4, -33], [12, -13]]],
  arms: [[[-16, -98], [-38, -82], [-44, -108]], [[16, -98], [31, -124], [26, -156]]],
  tail: 'M16 -46 C40 -40 60 -54 60 -78 C60 -96 46 -98 46 -86'
};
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
// A bronze bell hanging from 0,0, about w wide.
function dv4Bell(w) {
  const h = w * .82, b = w / 2;
  let s = pth(`M${f(-w * .1)} 0 V${f(-w * .08)} H${f(w * .1)} V0`, 'none', 3, SEPIA) + ln(0, 0, 0, w * .1, SEPIA, 3);
  s += pth(`M${f(-b * .5)} ${f(w * .1)} C${f(-b * .58)} ${f(h * .5)} ${f(-b * .7)} ${f(h * .8)} ${f(-b)} ${f(h)} Q0 ${f(h * 1.06)} ${f(b)} ${f(h)} C${f(b * .7)} ${f(h * .8)} ${f(b * .58)} ${f(h * .5)} ${f(b * .5)} ${f(w * .1)} Q0 ${f(w * .02)} ${f(-b * .5)} ${f(w * .1)}Z`, '#d1a24e', 2.6, SEPIA);
  s += pth(`M${f(b * .14)} ${f(w * .16)} C${f(b * .3)} ${f(h * .5)} ${f(b * .5)} ${f(h * .8)} ${f(b * .9)} ${f(h * .98)}`, 'none', w * .05, '#a87a2c', { opacity: .7 }) + pth(`M${f(-b * .3)} ${f(w * .2)} C${f(-b * .38)} ${f(h * .5)} ${f(-b * .5)} ${f(h * .7)} ${f(-b * .62)} ${f(h * .82)}`, 'none', w * .04, '#f4dc9a');
  s += pth(`M${f(-b * .92)} ${f(h * .92)} Q0 ${f(h * .99)} ${f(b * .92)} ${f(h * .92)}`, 'none', 1.6, SEPIA) + circ(0, h * 1.08, w * .07, '#8a6a3a', 2, SEPIA);
  return s;
}
