/* =====================================================================
   PAGE 48b · did I really say that?
   The old lord's table, from close by. The king goes through the notices
   the ogre nailed up in his name, and holds them up for us one at a time:
   “Did I say that? NO!”, and everybody shakes their head with him, Boots as
   well. But there is a fourth in the pile, in a cat's handwriting, sealed
   with a jammy paw. Each tap is the next step of the joke:
     1 to 3  a false order, “NO!”, and on to the heap with it. After the third
             comes the fourth, and the king looks at Boots over the top of it
     4       Boots sinks out of sight; “…did I say that?” “…no.”; they laugh
     5       the king mends it with his own pen and his own seal: ONE fish
   and the next tap begins again.
   It uses the close-up people of 80-p49.js and 80-p51.js, and the small
   helpers mixV45, partV45, playV45 and sayV45 of 80-p45.js.
   ===================================================================== */

/* ---------- Boots's own handwriting ---------- */

// Each letter in single strokes, as somebody writes who has only just
// learned: how wide it is, and its strokes, with the line it stands on at 0
// and the top of a capital at -1.
const LETTERS_V48B = {
  T: [.7, 'M0 -1 L.7 -1 M.35 -1 L.35 0'], h: [.5, 'M0 -1 L0 0 M0 -.38 C.1 -.68 .5 -.7 .5 -.3 L.5 0'], e: [.5, 'M.02 -.32 L.5 -.34 C.48 -.72 0 -.72 0 -.3 C0 .1 .4 .06 .5 -.12'],
  k: [.5, 'M0 -1 L0 0 M.46 -.62 L.02 -.28 L.5 0'], i: [.1, 'M.05 -.6 L.05 0 M.05 -.88 L.06 -.89'], n: [.5, 'M0 -.62 L0 0 M0 -.38 C.1 -.68 .5 -.7 .5 -.3 L.5 0'],
  g: [.5, 'M.48 -.45 C.35 -.72 0 -.65 0 -.3 C0 .06 .4 .05 .48 -.2 M.48 -.6 L.48 .14 C.48 .46 .1 .42 .02 .26'], s: [.42, 'M.4 -.5 C.3 -.7 .02 -.64 .05 -.45 C.08 -.28 .4 -.36 .4 -.14 C.4 .07 .08 .06 0 -.1'],
  a: [.52, 'M.48 -.45 C.35 -.72 0 -.65 0 -.3 C0 .06 .4 .05 .48 -.2 M.48 -.6 L.52 0'], d: [.5, 'M.48 -.45 C.35 -.72 0 -.65 0 -.3 C0 .06 .4 .05 .48 -.2 M.48 -1 L.5 0'], ':': [.12, 'M.06 -.5 L.07 -.51 M.06 -.06 L.07 -.07'],
  A: [.72, 'M0 0 L.36 -1 L.72 0 M.13 -.36 L.59 -.36'], L: [.5, 'M0 -1 L0 0 L.5 0'], t: [.4, 'M.18 -.9 L.18 -.14 C.2 .03 .32 .02 .4 -.05 M0 -.6 L.38 -.62'], f: [.4, 'M.42 -.9 C.3 -1.06 .16 -.98 .16 -.75 L.16 0 M0 -.55 L.36 -.57'],
  o: [.5, 'M.25 -.62 C-.08 -.62 -.08 .02 .25 .02 C.58 .02 .58 -.62 .25 -.62'], r: [.34, 'M0 -.62 L0 0 M0 -.34 C.05 -.6 .22 -.66 .34 -.56'], B: [.56, 'M0 -1 L0 0 M0 -1 C.62 -1.06 .6 -.54 0 -.54 C.72 -.6 .7 .02 0 0'], '!': [.12, 'M.06 -1 L.06 -.3 M.06 -.04 L.07 -.05'],
  O: [.74, 'M.37 -1 C-.12 -1 -.12 .02 .37 .02 C.86 .02 .86 -1 .37 -1'], N: [.62, 'M0 0 L0 -1 L.62 0 L.62 -1'], E: [.5, 'M.5 -1 L0 -1 L0 0 L.5 0 M0 -.52 L.4 -.52']
};
// A line of it, its middle at x, standing on y. size: how tall a capital is.
// wob: how much the letters hop about (the king's own do not).
function penV48b(text, x, y, size, col, sw, wob = 1) {
  const q = rng(480 + text.length), gap = .2, w = [...text].reduce((a, c) => a + (c === ' ' ? .42 : LETTERS_V48B[c][0] + gap), -gap) * size;
  let at = x - w / 2, s = '';
  for (const c of text) {
    if (c === ' ') { at += .42 * size; continue; }
    const [lw, d] = LETTERS_V48B[c], k = size * (1 + (q() - .5) * .22 * wob), r = (q() - .5) * 13 * wob, dy = (q() - .5) * size * .2 * wob;
    s += g(`translate(${f(at)},${f(y + dy)}) rotate(${f(r)})`, pth(d.replace(/-?\d*\.?\d+/g, v => f(+v * k)), 'none', sw, col, { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    at += (lw + gap) * size;
  }
  return s;
}

/* ---------- the fourth notice ---------- */

const fishV48b = (x, y, k, a) => g(`translate(${x},${y}) rotate(${a}) scale(${k})`, pth('M-34 0 C-22 -19 12 -19 24 -3 L42 -17 L39 1 L43 17 L24 4 C12 19 -22 19 -34 0Z', '#8fb9cf', 2.4) + circ(-21, -4, 2.8, INK, 0, 'none') + pth('M-12 -9 Q-6 0 -12 9 M0 -7 q5 7 0 14 M11 -5 q4 5 0 10', 'none', 1.8, '#4f7f9c'));
// A cat's face as a cat would draw it: himself, and very pleased.
const selfV48b = () => pth('M-27 -12 L-29 -41 L-9 -27 Q0 -30 10 -27 L29 -42 L28 -12 C36 14 20 29 0 29 C-21 29 -36 13 -27 -12Z', '#eda257', 2.8) + circ(-11, -5, 3.6, INK, 0, 'none') + circ(12, -6, 3.6, INK, 0, 'none') + pth('M-4 5 L5 5 L0 10Z', '#e9a0a0', 1.6) + pth('M-17 11 Q-8 24 0 12 Q8 24 18 10', 'none', 2.8) + pth('M-24 4 L-42 0 M-24 10 L-42 13 M25 3 L43 -2 M25 9 L43 11', 'none', 2) + pth('M-5 -25 L-4 -17 M5 -25 L4 -17', 'none', 2.4, '#b5612a');
// Where the seal goes: a big jammy paw, put down hard.
function pawSealV48b() {
  let s = pth('M-30 4 C-40 -10 -30 -22 -25 -23 C-24 -38 -8 -40 -4 -34 C2 -42 16 -39 17 -31 C30 -32 36 -18 29 -8 C40 4 34 20 24 20 C24 32 10 36 4 30 C-2 40 -16 36 -16 27 C-30 30 -38 16 -30 4Z', JAM_O4, 2.2, JAM_DARK_O4) + circ(41, -20, 3.6, JAM_O4, 1.4, JAM_DARK_O4) + circ(-42, 20, 4.4, JAM_O4, 1.4, JAM_DARK_O4) + circ(34, 31, 2.8, JAM_O4, 1.2, JAM_DARK_O4);
  s += pth('M0 -4 C10 -4 17 6 15 14 C12 22 5 17 0 17 C-5 17 -12 22 -15 14 C-17 6 -10 -4 0 -4Z', '#ffd9a8', 1.4, JAM_DARK_O4);
  for (const [x, y, a] of [[-18, -8, -24], [-7, -19, -8], [7, -19, 8], [18, -8, 24]]) s += g(`translate(${x},${y}) rotate(${a})`, ell(0, 0, 5, 6.6, '#ffd9a8', 1.4, JAM_DARK_O4));
  return s;
}
// Boots's order, 240 x 320 about its middle, like orderO4. mend: how far the
// king has got with putting it right: 0 nothing, 1 ALL crossed out, 2 ONE
// written over it, 3 his own seal on it. They are groups, shown one by one.
const KINGINK_V48B = '#27509c';
function bootsOrderV48b(mend = 0) {
  let s = pth('M-119 -157 C-60 -161 20 -154 118 -159 C121 -90 116 -20 120 40 C118 80 121 120 117 158 C60 155 -30 161 -118 157 C-121 90 -116 30 -120 -40Z', '#f6ead0', 2.6) + pth('M-108 -148 L-108 148 M108 -148 L108 148', 'none', 1, '#d8c294', { opacity: .6 }) + pth('M96 158 C104 146 110 142 118 140 L117 158Z', '#e2cf9f', 1.6);
  s += penV48b('The king said:', 0, -117, 26, INK, 3.6) + pth('M-94 -100 Q-40 -107 4 -101 T97 -104', 'none', 2.6, SEPIA);
  // all the fish there are, and who they are for
  s += fishV48b(-60, -79, .8, -9) + fishV48b(-72, -53, .8, 5) + fishV48b(-46, -29, .8, -3) + fatArrowO4(-4, -48, 32) + g('translate(72,-44) scale(.92)', selfV48b());
  s += g('translate(0,2)', penV48b('ALL', -58, 42, 27, INK, 4.4) + penV48b('the fish', 34, 42, 23, INK, 3.4) + penV48b('for Boots!', 2, 74, 23, INK, 3.4));
  const on = i => mend >= i ? '' : ' style="display:none"';
  s += `<g class="mend1V48b"${on(1)}>${pth('M-95 36 C-79 22 -47 44 -20 24 M-93 44 C-67 30 -47 42 -22 36', 'none', 4.4, KINGINK_V48B)}${pth('M-98 -88 L-22 -70 M-98 -70 L-24 -88 M-108 -61 L-36 -44 M-108 -44 L-38 -61', 'none', 4, KINGINK_V48B)}</g>`;
  s += `<g class="mend2V48b"${on(2)}>${g('rotate(-4 -60 10)', penV48b('ONE', -60, 15, 21, KINGINK_V48B, 4.4, .2))}</g>`;
  s += g('translate(-50,117) rotate(-12) scale(.92)', pawSealV48b());
  s += `<g class="mend3V48b"${on(3)}>${g('translate(56,117) rotate(5)', waxSealO4(.94))}</g>`;
  return s;
}

/* ---------- the people ---------- */

const KING_V48B = { x: 640, y: 190, r: 94 }, MAN_V48B = { x: 156, y: 290, r: 80 }, GIRL_V48B = { x: 1012, y: 352, r: 78 }, BOOTS_V48B = { x: 338, y: 542, r: 70 };
const EDGE_V48B = 628; // the far edge of the table

// The king's head from in front, its middle at 0,0. o: turn (to our right 1,
// to our left -1), look, lid, brow, cock (one eyebrow higher), smile, open,
// tilt, slip (how far his crown has slipped, in degrees).
function kingHeadV48b(r, o) {
  const T = o.turn * .15, X = u => f(u * r), Y = v => f(v * r), skin = KING.skin, hair = KING.hair, grey = '#bdb5a6', w = r * .055;
  // his white hair, down to his shoulders, and his ears
  let s = pth(`M${X(-.9)} ${Y(-.8)} C${X(-1.3)} ${Y(-.3)} ${X(-1.22)} ${Y(.5)} ${X(-1.3)} ${Y(1)} Q${X(-1.1)} ${Y(1.16)} ${X(-.96)} ${Y(1.02)} L${X(.96)} ${Y(1.02)} Q${X(1.1)} ${Y(1.16)} ${X(1.3)} ${Y(1)} C${X(1.22)} ${Y(.5)} ${X(1.3)} ${Y(-.3)} ${X(.9)} ${Y(-.8)}Z`, hair, w);
  for (const k of [-1, 1]) s += circ((k * .98 - T * .4) * r, r * .1, r * .2, skin, w) + pth(`M${X(k * 1.02 - T * .4)} ${Y(.02)} q${X(k * .08)} ${Y(.08)} ${X(-k * .03)} ${Y(.17)}`, 'none', r * .03, '#a8683f');
  s += circ(0, 0, r, skin, w);
  // his cheeks; his kind old eyes, and the lines that come from smiling
  for (const k of [-1, 1]) s += circ((k * .52 + T) * r, r * .29, r * .22, 'url(#blushV49)', 0, 'none', { opacity: .5 });
  for (const k of [-1, 1]) {
    const ex = (k * .36 + T) * r, ey = r * .04, far = k * T > 0 ? .93 : 1, b = -.1 * o.brow - (k > 0 ? .17 * o.cock : -.06 * o.cock);
    s += eyeV49(ex, ey, r * .165 * far, r * .2, o.look, o.lid, skin, '#4f7392');
    s += pth(`M${f(ex + k * r * .23)} ${Y(-.02)} l${X(k * .11)} ${Y(-.05)} M${f(ex + k * r * .23)} ${Y(.07)} l${X(k * .12)} ${Y(.03)}`, 'none', r * .022, '#a87850');
    s += pth(`M${f(ex + k * r * .25)} ${Y(-.2 + b)} C${f(ex + k * r * .14)} ${Y(-.4 + b)} ${f(ex - k * r * .1)} ${Y(-.42 + b)} ${f(ex - k * r * .22)} ${Y(-.25 + b)} C${f(ex - k * r * .08)} ${Y(-.3 + b)} ${f(ex + k * r * .1)} ${Y(-.28 + b)} ${f(ex + k * r * .25)} ${Y(-.2 + b)}Z`, '#fbf8f0', r * .034);
  }
  // his beard; it swings a little after his chin
  const B = T * .9, S = -T * .8;
  s += pth(`M${X(-.98)} ${Y(-.02)} C${X(-1.12)} ${Y(1.1)} ${X(-.72 + S)} ${Y(1.66)} ${X(-.32 + S)} ${Y(1.92)} Q${X(-.15 + S)} ${Y(1.78)} ${X(S)} ${Y(2.04)} Q${X(.15 + S)} ${Y(1.78)} ${X(.32 + S)} ${Y(1.92)} C${X(.72 + S)} ${Y(1.66)} ${X(1.12)} ${Y(1.1)} ${X(.98)} ${Y(-.02)} L${X(.78 + B * .4)} ${Y(.14)} Q${X(.5 + B)} ${Y(.56)} ${X(B)} ${Y(.52)} Q${X(-.5 + B)} ${Y(.56)} ${X(-.78 + B * .4)} ${Y(.14)}Z`, hair, w);
  s += pth(`M${X(-.5)} ${Y(.86)} q${X(.05)} ${Y(.45)} ${X(.06)} ${Y(.8)} M${X(.5)} ${Y(.86)} q${X(-.05)} ${Y(.45)} ${X(-.06)} ${Y(.8)} M${X(-.02)} ${Y(1.05)} l0 ${Y(.7)}`, 'none', r * .03, grey);
  // his mouth, under his moustache
  const mx = B * r, my = r * .6;
  if (o.open > .05) s += pth(`M${f(mx - r * .25)} ${f(my - r * .02)} Q${f(mx)} ${f(my + r * .05)} ${f(mx + r * .25)} ${f(my - r * .02)} C${f(mx + r * .24)} ${f(my + r * .36 * o.open)} ${f(mx + r * .1)} ${f(my + r * .46 * o.open)} ${f(mx)} ${f(my + r * .46 * o.open)} C${f(mx - r * .1)} ${f(my + r * .46 * o.open)} ${f(mx - r * .24)} ${f(my + r * .36 * o.open)} ${f(mx - r * .25)} ${f(my - r * .02)}Z`, '#7a2a24', r * .045) + (o.open > .4 ? ell(mx, my + r * .34 * o.open, r * .12, r * .07, '#d9776c', 0, 'none') : '');
  else s += pth(`M${f(mx - r * .17)} ${f(my + r * (.06 - .04 * o.smile))} Q${f(mx)} ${f(my + r * (.06 + .1 * o.smile))} ${f(mx + r * .17)} ${f(my + r * (.06 - .04 * o.smile))}`, 'none', r * .045, '#8a3a30');
  const M = k => `M${f(mx)} ${Y(.37)} C${f(mx + k * r * .22)} ${Y(.3)} ${f(mx + k * r * .5)} ${Y(.4)} ${f(mx + k * r * .64)} ${Y(.62 - .1 * o.smile)} C${f(mx + k * r * .42)} ${Y(.66)} ${f(mx + k * r * .14)} ${Y(.66)} ${f(mx)} ${Y(.54)}Z`;
  s += pth(M(-1), '#fbf8f0', r * .04) + pth(M(1), '#fbf8f0', r * .04);
  // his nose
  s += pth(`M${X(-.1 + T * 1.35)} ${Y(.16)} C${X(-.2 + T * 1.5)} ${Y(.34)} ${X(.2 + T * 1.5)} ${Y(.38)} ${X(.12 + T * 1.35)} ${Y(.16)}`, skin, r * .045);
  s += g(`rotate(${f(o.slip)} 0 ${f(-r * .7)})`, KING_CROWN_V48(r, 0).replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${f(Math.max(v * 1.4, r * .028))}"`));
  return g(`rotate(${f(o.tilt)} 0 ${f(r)})`, s);
}
// His shoulders, in ermine, and his robe behind the table.
function kingBodyV48b() {
  const { x, y, r } = KING_V48B, X = u => f(x + u), fur = '#fbf6ea', red = '#9e2b2f', t = y + r * 1.14;
  let s = pth(`M${X(-172)} ${t + 70} L${X(-150)} 660 L${X(150)} 660 L${X(172)} ${t + 70}Z`, red, 5.6);
  for (const k of [-90, -40, 40, 90]) s += pth(`M${X(k)} 480 L${X(k * .95)} 640`, 'none', 4.6, 'rgba(70,10,24,.55)');
  s += pth(`M${X(-60)} ${t - 16} C${X(-120)} ${t - 10} ${X(-178)} ${t + 14} ${X(-190)} ${t + 74} Q${X(-196)} ${t + 128} ${X(-184)} ${t + 150} Q${X(0)} ${t + 214} ${X(184)} ${t + 150} Q${X(196)} ${t + 128} ${X(190)} ${t + 74} C${X(178)} ${t + 14} ${X(120)} ${t - 10} ${X(60)} ${t - 16}Z`, fur, 5.6);
  for (const [a, b] of [[-140, 46], [-158, 108], [-104, 88], [-96, 142], [104, 88], [140, 46], [158, 108], [96, 142], [-52, 120], [52, 120], [0, 150]]) s += pth(`M${X(a)} ${t + b} l-6 17 M${X(a)} ${t + b} l6 17 M${X(a)} ${t + b} v20`, 'none', 3.8);
  return s;
}
// One of his arms, from his shoulder to a hand at h; k: -1 the one on our
// left, 1 on our right.
function kingArmV48b(h, k) {
  const a = [KING_V48B.x + k * 154, 352], d = Math.hypot(h[0] - a[0], h[1] - a[1]), e = elbowV51(a, h, Math.max(122, d / 2 + 5), -k), far = Math.hypot(h[0] - e[0], h[1] - e[1]), t = 1 - 40 / far, q = [mixV45(e[0], h[0], t), mixV45(e[1], h[1], t)];
  return armV51(`M${pt(a)} L${pt(e)} L${pt(q)}`, 54, KING.shirt) + g(`translate(${f(q[0])},${f(q[1])}) rotate(${f(Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI)})`, rct(-20, -38, 32, 76, '#fbf6ea', 5, INK, { rx: 13 }));
}
// His hand on the edge of a sheet of paper: the back of it is behind the
// paper, and his fingers come round the edge in front. part: 'back' or
// 'front'; k: -1 on the left edge, 1 on the right.
function kingHandV48b(h, k, part) {
  const [x, y] = h, skin = KING.skin;
  if (part === 'back') return pth(`M${f(x - k * 12)} ${f(y - 34)} C${f(x + k * 14)} ${f(y - 42)} ${f(x + k * 30)} ${f(y - 22)} ${f(x + k * 29)} ${f(y)} C${f(x + k * 29)} ${f(y + 26)} ${f(x + k * 12)} ${f(y + 42)} ${f(x - k * 12)} ${f(y + 36)}Z`, skin, 5);
  let s = '';
  [[-27, 21], [-9, 28], [9, 27], [26, 20]].forEach(([dy, l]) => { const d = `M${f(x + k * 9)} ${f(y + dy * .92)} L${f(x - k * l)} ${f(y + dy)}`; s += pth(d, 'none', 20, INK) + pth(d, 'none', 11.5, skin); });
  return s + ell(x + k * 13, y, 11, 32, skin, 0, 'none') + pth(`M${f(x + k * 4)} ${f(y - 18)} h${k * 9} M${f(x + k * 4)} ${f(y)} h${k * 10} M${f(x + k * 4)} ${f(y + 18)} h${k * 9}`, 'none', 2.6);
}

// The princess leans on the end of the table. Her head, in the same way as
// the young man's (youngHeadV49), with her long hair and her gold band.
function girlHeadV48b(r, o) {
  const T = o.turn * .15, X = u => f(u * r), Y = v => f(v * r), skin = PRINCESS.skin, hair = PRINCESS.hair, w = r * .06;
  let s = circ(0, 0, r, skin, w);
  for (const k of [-1, 1]) {
    const ex = (k * .36 + T) * r, ey = r * .05, far = k * T > 0 ? .92 : 1, by = (-.26 - .1 * o.up) * r;
    s += eyeV49(ex, ey, r * .17 * far, r * .2, o.look, o.lid, skin, '#4f8a5a');
    s += pth(`M${f(ex + k * r * .27)} ${f(ey - r * .15)} l${X(-k * .1)} ${Y(.05)}`, 'none', r * .05) + pth(`M${f(ex + k * r * .18)} ${f(by + r * .04)} Q${f(ex)} ${f(by - r * .07)} ${f(ex - k * r * .16)} ${f(by + r * .02)}`, 'none', r * .055, '#7a4818');
    s += circ((k * .55 + T * .9) * r, r * .38, r * .25, 'url(#blushV49)', 0, 'none', { opacity: .46 });
  }
  s += pth(`M${X(-.05 + T * 1.35)} ${Y(.18)} q${X(.06 + T * .2)} ${Y(.08)} ${X(.12)} ${Y(-.005)}`, 'none', r * .045);
  const mx = T * 1.1 * r, my = r * .47;
  if (o.open > .06) s += pth(`M${f(mx - r * .2)} ${f(my - r * .05)} Q${f(mx)} ${f(my + r * .03)} ${f(mx + r * .2)} ${f(my - r * .05)} C${f(mx + r * .18)} ${f(my + r * .3 * o.open)} ${f(mx - r * .18)} ${f(my + r * .3 * o.open)} ${f(mx - r * .2)} ${f(my - r * .05)}Z`, '#7a2a24', r * .05) + (o.open > .5 ? ell(mx, my + r * .12, r * .08, r * .04, '#d9776c', 0, 'none') : '');
  else s += pth(`M${f(mx - r * .18)} ${f(my - r * .05 * o.smile)} Q${f(mx)} ${f(my + r * .15 * o.smile)} ${f(mx + r * .18)} ${f(my - r * .05 * o.smile)}`, 'none', r * .055);
  const t = T * .5;
  s += pth(`M${X(-1.16)} ${Y(2.1)} C${X(-1.24)} ${Y(1.5)} ${X(-1.06)} ${Y(.8)} ${X(-1.1)} ${Y(.1)} C${X(-1.2)} ${Y(-1)} ${X(-.5)} ${Y(-1.32)} 0 ${Y(-1.22)} C${X(.5)} ${Y(-1.32)} ${X(1.2)} ${Y(-1)} ${X(1.1)} ${Y(.1)} C${X(1.06)} ${Y(.8)} ${X(1.24)} ${Y(1.5)} ${X(1.16)} ${Y(2.1)} Q${X(.96)} ${Y(2.3)} ${X(.78)} ${Y(2.06)} C${X(.94)} ${Y(1.5)} ${X(.84 + t * .4)} ${Y(1)} ${X(.86 + t * .4)} ${Y(.6)} C${X(.94 + t)} ${Y(-.1)} ${X(.62 + t)} ${Y(-.62)} ${X(.06 + t)} ${Y(-.74)} C${X(-.5 + t)} ${Y(-.62)} ${X(-.94 + t)} ${Y(-.1)} ${X(-.86 + t * .4)} ${Y(.6)} C${X(-.84 + t * .4)} ${Y(1)} ${X(-.94)} ${Y(1.5)} ${X(-.78)} ${Y(2.06)} Q${X(-.96)} ${Y(2.3)} ${X(-1.16)} ${Y(2.1)}Z`, hair, w);
  s += pth(`M${X(-.72)} ${Y(-.9)} q${X(-.3)} ${Y(.5)} ${X(-.24)} ${Y(1.5)} M${X(.72)} ${Y(-.9)} q${X(.3)} ${Y(.5)} ${X(.24)} ${Y(1.5)} M${X(.02)} ${Y(-1.2)} L${X(.04 + t)} ${Y(-.78)}`, 'none', r * .032, '#8a5320');
  s += pth(`M${X(-1.1)} ${Y(-.44)} Q${X(t)} ${Y(-.94)} ${X(1.1)} ${Y(-.44)}`, 'none', r * .15, INK, { 'stroke-linecap': 'butt' }) + pth(`M${X(-1.08)} ${Y(-.45)} Q${X(t)} ${Y(-.94)} ${X(1.08)} ${Y(-.45)}`, 'none', r * .085, '#e0b43c', { 'stroke-linecap': 'butt' }) + pth(`M${X(t * 1.4)} ${Y(-.9)} l${X(.1)} ${Y(.18)} l${X(-.1)} ${Y(.13)} l${X(-.1)} ${Y(-.13)}Z`, '#2f8f7e', r * .04);
  return g(`rotate(${f(o.tilt)} 0 ${f(r)})`, s);
}
function girlV48b(o) {
  const { x, y, r } = GIRL_V48B, X = u => f(x + u), hair = PRINCESS.hair, blue = PRINCESS.shirt;
  let s = pth(`M${X(-84)} ${y - 10} C${X(-104)} ${y + 120} ${X(-122)} 560 ${X(-112)} 660 L${X(112)} 660 C${X(122)} 560 ${X(104)} ${y + 120} ${X(84)} ${y - 10}Z`, hair, 4.6);
  s += pth(`M${X(-26)} ${y + r * .8} L${X(-28)} ${y + r + 26} L${X(28)} ${y + r + 26} L${X(26)} ${y + r * .8}Z`, '#e8c09c', 4.4);
  s += pth(`M${X(-34)} ${y + r + 10} C${X(-84)} ${y + r + 14} ${X(-104)} ${y + r + 40} ${X(-108)} ${y + r + 84} L${X(-96)} 660 L${X(96)} 660 L${X(108)} ${y + r + 84} C${X(104)} ${y + r + 40} ${X(84)} ${y + r + 14} ${X(34)} ${y + r + 10} Q${X(0)} ${y + r + 42} ${X(-34)} ${y + r + 10}Z`, blue, 5) + pth(`M${X(-34)} ${y + r + 12} Q${X(0)} ${y + r + 44} ${X(34)} ${y + r + 12}`, 'none', 8, INK) + pth(`M${X(-34)} ${y + r + 12} Q${X(0)} ${y + r + 44} ${X(34)} ${y + r + 12}`, 'none', 4.4, GOLD);
  return s + g(`translate(${f(x + o.turn * 4)},${f(y + o.dy)})`, girlHeadV48b(r, o));
}
// Her arms, folded on the table in front of her.
function girlArmsV48b() {
  const { x } = GIRL_V48B, X = u => f(x + u), blue = PRINCESS.shirt, skin = PRINCESS.skin, L = d => pth(d, 'none', 47, INK) + pth(d, 'none', 37, blue);
  const hand = (u, v, k) => pth(`M${X(u)} ${v - 15} C${X(u + k * 20)} ${v - 21} ${X(u + k * 46)} ${v - 14} ${X(u + k * 48)} ${v - 2} C${X(u + k * 48)} ${v + 14} ${X(u + k * 20)} ${v + 17} ${X(u)} ${v + 14}Z`, skin, 4.4) + pth(`M${X(u + k * 26)} ${v - 4} h${k * 20} M${X(u + k * 26)} ${v + 5} h${k * 18}`, 'none', 2.6) + rct(x + u - 8, v - 21, 15, 42, GOLD, 4, INK, { rx: 5 });
  return ell(x, 694, 150, 11, 'rgba(40,20,10,.3)', 0, 'none') + L(`M${X(90)} 500 Q${X(112)} 590 ${X(122)} 646 L${X(-36)} 646`) + hand(-54, 646, -1) + L(`M${X(-90)} 500 Q${X(-112)} 590 ${X(-122)} 656 L${X(40)} 676`) + hand(58, 678, 1);
}
// The young man, standing by, in his cape: as on page 51, in another place.
function manV48b(o) {
  const M = MAN_AT_V51, k = MAN_V48B.r / M.r, y1 = M.y + M.r * .92 + 20, sh = M.r * 236 / 23 * .14;
  return g(`translate(${f(MAN_V48B.x - M.x * k)},${f(MAN_V48B.y - M.y * k)}) scale(${f3(k)})`, capeV51([M.x - sh * 1.02, y1], [M.x + sh * 1.02, y1], 1) + youngStandV51(Object.assign({ on: 1, tall: 0, open: 0, lid: 0 }, o)));
}
// Boots, his chin on the edge of the table. o: look, eyes 'round' | 'shut' |
// 'glad', wide (how big his eyes are), ears (how flat, in degrees), turn, talk,
// tilt, sink (how far down he has gone: 1 leaves only his ears).
const SINK_V48B = 136;
function bootsV48b(o) {
  const { x, y, r } = BOOTS_V48B, all = catHead(0, 0, r, 'closed').match(/<[^>]+>/g), T = o.turn * r * .12, both = draw => draw(-1) + draw(1);
  let s = pth(`M-50 250 C-62 130 -50 62 0 58 C50 62 62 130 50 250Z`, CAT.fur, 6) + pth('M-24 250 C-32 110 32 110 24 250Z', CAT.white, 0, 'none');
  let h = both(k => g(`rotate(${f(k * o.ears)} ${f(k * r * .55)} ${f(-r * .5)})`, all[k < 0 ? 0 : 2] + all[k < 0 ? 1 : 3])) + all[4] + g(`translate(${f(T * .7)},0)`, all[5]);
  let face = all[6] + all[7];
  if (o.talk > .05) face += catLow(0, 0, r, o.talk);
  if (o.eyes === 'round') face += eyesV45(0, 0, o.look[0], o.look[1], r).replace(/stroke-width="[\d.]+"/g, 'stroke-width="4"');
  else if (o.eyes === 'glad') face += both(k => pth(`M${f(k * r * .4 - r * .22)} ${f(r * .02)} Q${f(k * r * .4)} ${f(-r * .3)} ${f(k * r * .4 + r * .22)} ${f(r * .02)}`, 'none', 6));
  else face += all[8] + all[9];
  face += (o.talk > .05 ? all[10] : all.slice(10, 12).join('')) + all.slice(12).join('');
  // a little jam on his chin. How did that get there?
  face += pth(`M${f(r * .2)} ${f(r * .5)} q8 -8 15 -1 q5 9 -4 12 q-3 9 -8 2 q-8 -4 -3 -13Z`, JAM_O4, 2.4, JAM_DARK_O4);
  s += g(`rotate(${f(o.tilt)} 0 ${f(r * .8)})`, h + g(`translate(${f(T)},0)`, face));
  return g(`translate(${x},${f(y + o.sink * SINK_V48B)})`, fineLines(s, .66));
}
// His paws on the table, one of them red with jam; they slide off the edge
// as he goes down.
function pawsV48b(o) {
  const k = clampV45(1 - (o.sink - .25) / .35);
  if (k < .03 || o.sink < -.12) return '';
  return [-1, 1].map(q => g(`translate(${BOOTS_V48B.x + q * 40},${EDGE_V48B - 5}) scale(1,${f3(k)})`, pth('M-21 2 C-22 -12 22 -12 21 2 C24 24 14 29 0 29 C-14 29 -24 24 -21 2Z', CAT.white, 4.4) + pth('M-7 28 V16 M7 28 V16', 'none', 3) + (q > 0 ? pth('M-20 12 C-12 6 -6 14 0 10 C8 6 14 12 21 9 C23 24 13 27.500 0 27.500 C-13 27.500 -22 24 -20 12Z', JAM_O4, 2.4, JAM_DARK_O4) + pth('M-7 27 V19 M7 27 V19', 'none', 3, JAM_DARK_O4) : ''))).join('');
}

/* ---------- the table and the papers ---------- */

// Where a paper is: [x, y, turn, size, how flat (1 upright, .34 on the table)].
const putPaperV48b = (el, p) => el && el.setAttribute('transform', `translate(${f(p[0])},${f(p[1])}) scale(1,${f3(p[4])}) rotate(${f(p[2])}) scale(${f3(p[3])})`);
const paperAtV48b = p => `translate(${p[0]},${p[1]}) scale(1,${p[4]}) rotate(${p[2]}) scale(${p[3]})`;
const KINDS_V48B = ['steal', 'coin', 'trees', 'fish'];
const HOLD_V48B = [640, 484, 0, 1.06, 1], UP_V48B = 96;
const PILE_V48B = [[412, 718, -3, .9, .34], [412, 723, 4, .9, .34], [408, 729, -6, .9, .34], [422, 737, 15, .9, .34]];
const HEAP_V48B = [[868, 746, 14, .9, .34], [884, 739, -9, .9, .34], [862, 733, 5, .9, .34]];
const DESK_V48B = [640, 728, 180, 1.06, .4];
const noticeV48b = k => k === 'fish' ? bootsOrderV48b() : orderO4(k);
// Somewhere between two places, over an arc.
function carryV48b(a, b, u, up = 0) { return a.map((v, i) => mixV45(v, b[i], u) - (i === 1 ? Math.sin(u * Math.PI) * up : 0)); }
// His stamp, standing on 0,0: a turned wooden handle and a brass foot.
const stampV48b = () => pth('M-27 0 L-25 -17 L25 -17 L27 0Z', GOLD, 4) + pth('M-9 -17 L-9 -32 C-22 -44 -19 -78 0 -79 C19 -78 22 -44 9 -32 L9 -17Z', '#8a4a2a', 4) + pth('M-8 -66 C-13 -58 -11 -48 -7 -43', 'none', 4, '#c98a5c');
// A goose feather pen, its point at 0,0.
const quillV48b = () => pth('M0 0 C4 -22 9 -44 20 -70', 'none', 5, INK) + pth('M8 -34 C-6 -66 6 -118 44 -142 C52 -100 44 -58 15 -40 L12 -52 L8 -34Z', '#fbf6ea', 4) + pth('M10 -40 C18 -76 28 -106 42 -136 M16 -66 L6 -76 M21 -84 L11 -96 M18 -64 L32 -74 M25 -86 L39 -98', 'none', 2.4, '#a89a84');
function tableV48b() {
  const E = EDGE_V48B, q = rng(4848);
  let s = rct(-10, E, 1220, 190, '#8a5730', 5) + rct(-10, E, 1220, 9, '#b57a48', 0, 'none') + `<g class="flickV48b" style="pointer-events:none">${rct(-10, E + 2, 1220, 190, 'url(#deskV48b)', 0, 'none')}</g>`;
  for (const [y, sp] of [[664, .2], [716, .55], [774, .9]]) s += pth(`M-10 ${y} H1210`, 'none', 2.4 + sp * 1.4, '#6a3f20');
  for (let i = 0; i < 16; i++) { const x = q() * 1150, y = E + 20 + q() * 140, l = 50 + q() * 90; s += pth(`M${f(x)} ${f(y)} q${f(l / 2)} ${f(-5 + q() * 10)} ${f(l)} 0`, 'none', 2, '#6a3f20', { opacity: .55 }); }
  return s;
}
// Small jammy paw prints, from Boots's paw to the pile. Look for them!
const printsV48b = () => [[392, 668, 30], [424, 680, 52], [462, 678, 74]].map(([x, y, a]) => g(`translate(${x},${y}) scale(1,.6) rotate(${a}) scale(1.7)`, ell(0, 2, 5.2, 4.2, JAM_O4, 0, 'none') + [[-6, -2.5], [-2.2, -6], [2.2, -6], [6, -2.5]].map(([b, c]) => circ(b, c, 2.1, JAM_O4, 0, 'none')).join(''))).join('');
// What stands on the table at the left: the candle, the ink and the seal.
const INK_V48B = [218, 764], SEAL_V48B = [132, 780];
function thingsV48b() {
  let s = ell(66, 786, 50, 9, 'rgba(40,20,10,.4)', 0, 'none') + g('translate(64,784) scale(2.3)', p5Candle(0, 0, 62).replace(/^<circle[^>]*>/, ''));
  s += ell(INK_V48B[0], 768, 42, 9, 'rgba(40,20,10,.4)', 0, 'none');
  return s;
}
const inkpotV48b = () => pth('M-30 0 C-36 -26 -26 -36 -15 -40 L-15 -50 L15 -50 L15 -40 C26 -36 36 -26 30 0Z', '#4d6f8c', 4.4) + ell(0, -50, 17, 5.4, '#1f2c48', 3.4) + pth('M-22 -12 C-24 -22 -20 -28 -14 -31', 'none', 4, '#a9c6d8');
// The king's chair: its two carved posts and its high back.
function chairV48b() {
  const wood = '#6f4526', { x } = KING_V48B;
  let s = rct(x - 168, 176, 336, 480, '#5b3820', 5) + rct(x - 138, 204, 276, 440, '#7c2733', 4.4);
  for (const [a, b] of [[-96, 250], [-96, 330], [96, 250], [96, 330], [-116, 420], [116, 420]]) s += circ(x + a, b, 4.4, GOLD, 2);
  for (const k of [-1, 1]) s += rct(x + k * 166 - 15, 158, 30, 500, wood, 5) + circ(x + k * 166, 142, 21, '#8a5a34', 5) + pth(`M${x + k * 166 - 11} 135 q5 -9 13 -9`, 'none', 4, '#c08a58');
  return s;
}

/* ---------- the picture ---------- */

// How everybody is, between one tap and the next.
const K0_V48B = { turn: -.2, look: [.1, .2], lid: .12, brow: .7, cock: .35, smile: .2, open: .32, tilt: -4, slip: 0, dy: 0 };
const M0_V48B = { down: .3, turn: .5, look: [.7, .35], lid: 0, brow: .45, up: .3, smile: .15, open: 0, pink: .24, tilt: 2 };
const G0_V48B = { turn: -.55, look: [-.75, -.1], lid: 0, up: .5, smile: .8, open: 0, tilt: 5, dy: 0 };
const B0_V48B = { look: [-.75, -.85], eyes: 'round', ears: 0, turn: -.4, talk: 0, tilt: -6, sink: 0 };
const CAUGHT_V48B = { look: [-1, .55], lid: .08, brow: .5, cock: 1, smile: 0, open: 0, tilt: -3, turn: -.5 };
// Five pictures, one after each tap. n: which paper he is holding; up: how
// far he has lifted it to hide behind; mend: see bootsOrderV48b.
const REST_V48B = [
  { n: 0, up: 0, mend: 0, k: K0_V48B, m: M0_V48B, g: G0_V48B, b: B0_V48B },
  { n: 1, up: 0, mend: 0, k: Object.assign({}, K0_V48B, { tilt: 4, turn: .2 }), m: Object.assign({}, M0_V48B, { pink: .32, down: .45 }), g: Object.assign({}, G0_V48B, { tilt: -3 }), b: Object.assign({}, B0_V48B, { look: [.6, .1], turn: .4, tilt: 4 }) },
  { n: 2, up: 0, mend: 0, k: K0_V48B, m: Object.assign({}, M0_V48B, { pink: .42, down: .6 }), g: G0_V48B, b: Object.assign({}, B0_V48B, { look: [-.3, -.95], turn: 0, tilt: -3 }) },
  { n: 3, up: 1, mend: 0, k: Object.assign({}, K0_V48B, CAUGHT_V48B), m: Object.assign({}, M0_V48B, { look: [.8, .9], turn: .9, up: .9, brow: .1, pink: .42, smile: .2 }), g: Object.assign({}, G0_V48B, { look: [-1, .5], up: 1, smile: .4, turn: -.9, tilt: 2 }), b: { look: [0, 0], eyes: 'round', ears: 26, turn: 0, talk: 0, tilt: 0, sink: 0 } },
  { n: 3, up: 0, mend: 0, k: Object.assign({}, K0_V48B, { look: [-.7, .4], lid: .3, smile: 1, open: .5, brow: .6, cock: 0, tilt: -6, turn: -.4 }), m: Object.assign({}, M0_V48B, { smile: .8, pink: .5, look: [.8, .7] }), g: Object.assign({}, G0_V48B, { lid: 0, open: .7, smile: 1 }), b: { look: [0, 0], eyes: 'round', ears: 3, turn: 0, talk: 0, tilt: 0, sink: 1 } },
  { n: 3, up: 0, mend: 3, k: Object.assign({}, K0_V48B, { look: [-.7, .35], lid: .25, smile: 1, open: .2, brow: .5, cock: 0, tilt: -5, turn: -.3 }), m: Object.assign({}, M0_V48B, { down: 1, turn: .1, look: [-.1, .85], lid: .12, brow: .85, smile: .05, pink: .74, up: .25 }), g: Object.assign({}, G0_V48B, { look: [-1, .25], smile: 1, lid: .1 }), b: { look: [0, 0], eyes: 'glad', ears: -3, turn: .2, talk: .3, tilt: 5, sink: -.14 } }
];
// Where his hands are on the paper he holds up.
const handsV48b = (up = 0) => [[HOLD_V48B[0] - 127, HOLD_V48B[1] + 104 - up * UP_V48B], [HOLD_V48B[0] + 127, HOLD_V48B[1] + 104 - up * UP_V48B]];

function pReallyV48b() {
  const R = REST_V48B[0], K = KING_V48B, B = BOOTS_V48B, H = handsV48b();
  let s = `<defs>${BLUSH_V49}<radialGradient id="glowV48b" gradientUnits="userSpaceOnUse" cx="200" cy="470" r="980"><stop offset="0" stop-color="#ffdc98" stop-opacity=".84"/><stop offset=".4" stop-color="#e6ae6c" stop-opacity=".54"/><stop offset=".76" stop-color="#b9794f" stop-opacity=".26"/><stop offset="1" stop-color="#8a5a4a" stop-opacity=".05"/></radialGradient><radialGradient id="deskV48b" gradientUnits="userSpaceOnUse" cx="120" cy="760" r="900"><stop offset="0" stop-color="#ffd58c" stop-opacity=".62"/><stop offset=".5" stop-color="#f0ab62" stop-opacity=".3"/><stop offset="1" stop-color="#b9794f" stop-opacity="0"/></radialGradient></defs>`;
  s += roomV49(540) + `<g class="flickV48b" style="pointer-events:none">${rct(-10, -10, 1220, 820, 'url(#glowV48b)', 0, 'none')}</g>`;
  s += g('translate(1088,14)', p5Night(g('rotate(-8)', lordPortrait(148)), .2));
  s += `<g data-tap="ordersV48b" data-px="640" data-py="430">${rct(0, 60, 1200, 740, 'transparent', 0, 'none')}${chairV48b()}`;
  s += `<g class="manV48b">${manV48b(R.m)}</g><g class="girlV48b">${girlV48b(R.g)}</g>` + kingBodyV48b() + `<g class="kingV48b" transform="translate(${K.x},${K.y})">${kingHeadV48b(K.r, R.k)}</g><g class="catV48b">${bootsV48b(R.b)}</g>`;
  s += tableV48b() + girlArmsV48b() + printsV48b() + `<g class="pawsV48b">${pawsV48b(R.b)}</g>` + thingsV48b();
  // the pile still to do, the fourth at the bottom of it with its corner out; and the heap of false ones
  s += `<g class="shadeV48b">${ell(416, 768, 130, 16, 'rgba(40,20,10,.35)', 0, 'none')}</g>` + [3, 2, 1, 0].map(i => `<g class="pile${i}V48b" transform="${paperAtV48b(PILE_V48B[i])}"${i ? '' : ' style="display:none"'}>${noticeV48b(KINDS_V48B[i])}</g>`).join('');
  s += HEAP_V48B.map((p, i) => `<g class="heap${i}V48b" transform="${paperAtV48b(p)}" style="display:none">${orderO4(KINDS_V48B[i])}</g>`).join('');
  s += g(`translate(${INK_V48B})`, `<g class="potquillV48b">${g('translate(-2,-44) scale(-1,1) rotate(2)', quillV48b())}</g>` + inkpotV48b()) + g(`translate(${SEAL_V48B})`, ell(0, 2, 34, 7, 'rgba(40,20,10,.4)', 0, 'none') + `<g class="sealV48b">${stampV48b()}</g>`);
  s += `<g style="pointer-events:none" class="flickV48b">${circ(64, 560, 190, 'url(#glowWarm)', 0, 'none')}</g>`;
  // his arms, and the paper between his hands and his fingers
  s += `<g class="armsV48b">${kingArmV48b(H[0], -1) + kingArmV48b(H[1], 1)}</g><g class="backsV48b">${kingHandV48b(H[0], -1, 'back') + kingHandV48b(H[1], 1, 'back')}</g>`;
  s += KINDS_V48B.map((k, i) => `<g class="held${i}V48b" transform="${paperAtV48b(HOLD_V48B)}"${i ? ' style="display:none"' : ''}>${noticeV48b(k)}</g>`).join('');
  s += `<g class="toolV48b"></g><g class="fingersV48b">${kingHandV48b(H[0], -1, 'front') + kingHandV48b(H[1], 1, 'front')}</g></g>`;
  return s;
}

/* ---------- putting everything where it is at one moment ---------- */

function partsV48b(pg) {
  return pg.partsV48b || (pg.partsV48b = (() => {
    const one = n => pg.querySelector(`.${n}V48b`), P = { was: {} };
    for (const n of ['man', 'girl', 'king', 'cat', 'paws', 'arms', 'backs', 'tool', 'fingers', 'potquill', 'seal', 'shade']) P[n] = one(n);
    P.pile = [0, 1, 2, 3].map(i => one('pile' + i)); P.heap = [0, 1, 2].map(i => one('heap' + i)); P.held = [0, 1, 2, 3].map(i => one('held' + i));
    P.mend = [1, 2, 3].map(i => P.held[3].querySelector(`.mend${i}V48b`));
    return P;
  })());
}
// Draws something again only if it has changed.
function againV48b(P, name, svg) { if (P.was[name] !== svg) { P.was[name] = svg; P[name].innerHTML = svg; } }
// o: k, m, g, b (the king, the young man, the princess, Boots), held: { which
// paper: where }, piled and heaped: lists of what lies there, L and R: his
// hands (the one on our left, and on our right), tool: 'quill' | 'seal' with
// at [x, y, turn], mend, under: [left, right] (a hand quite behind a paper, so
// that no fingers show), and bump (how far everything on the table jumps).
function setV48b(pg, o) {
  const P = partsV48b(pg), K = KING_V48B, j = o.bump || 0;
  againV48b(P, 'man', manV48b(o.m)); againV48b(P, 'girl', girlV48b(o.g)); againV48b(P, 'king', kingHeadV48b(K.r, o.k));
  P.king.setAttribute('transform', `translate(${f(K.x + o.k.turn * 4)},${f(K.y + o.k.dy)})`);
  againV48b(P, 'cat', bootsV48b(o.b)); againV48b(P, 'paws', pawsV48b(o.b));
  againV48b(P, 'arms', kingArmV48b(o.L, -1) + kingArmV48b(o.R, 1));
  againV48b(P, 'backs', kingHandV48b(o.L, -1, 'back') + kingHandV48b(o.R, 1, 'back')); againV48b(P, 'fingers', (o.under && o.under[0] ? '' : kingHandV48b(o.L, -1, 'front')) + (o.under && o.under[1] ? '' : kingHandV48b(o.R, 1, 'front')));
  againV48b(P, 'tool', o.tool ? g(`translate(${f(o.at[0])},${f(o.at[1])}) rotate(${f(o.at[2])})`, o.tool === 'quill' ? quillV48b() : stampV48b()) : '');
  P.pile.forEach((el, i) => { seenV45(el, o.piled.includes(i)); putPaperV48b(el, [PILE_V48B[i][0], PILE_V48B[i][1] - j * 8, ...PILE_V48B[i].slice(2)]); });
  seenV45(P.shade, o.piled.length > 0);
  P.heap.forEach((el, i) => { const h = HEAP_V48B[i], a = o.slide ? carryV48b(h, PILE_V48B[i], o.slide, 60) : h; seenV45(el, o.heaped.includes(i)); putPaperV48b(el, [a[0], a[1] - j * 8, ...a.slice(2)]); });
  P.held.forEach((el, i) => { seenV45(el, !!o.held[i]); if (o.held[i]) putPaperV48b(el, o.held[i]); });
  P.mend.forEach((el, i) => seenV45(el, o.mend > i));
  seenV45(P.potquill, o.tool !== 'quill'); seenV45(P.seal, o.tool !== 'seal');
  P.potquill.parentNode.setAttribute('transform', `translate(${INK_V48B[0]},${f(INK_V48B[1] - j * 9)})`);
}
const upToV48b = n => [0, 1, 2].filter(i => i < n), fromV48b = n => [0, 1, 2, 3].filter(i => i > n);
// The picture after n taps.
function restV48b(pg, n) {
  const R = REST_V48B[n], [L, Rr] = handsV48b(R.up);
  setV48b(pg, { k: R.k, m: R.m, g: R.g, b: R.b, held: { [R.n]: [HOLD_V48B[0], HOLD_V48B[1] - R.up * UP_V48B, ...HOLD_V48B.slice(2)] }, piled: fromV48b(R.n), heaped: upToV48b(R.n), L, R: Rr, mend: R.mend });
}

/* ---------- “Did I say that? NO!” ---------- */

// Times in seconds: he asks; everybody shakes their head; the paper goes to
// the heap; the next one comes up; the end.
const ASK_V48B = .25, SHAKE_V48B = [1.2, 2.25], TOSS_V48B = [2.1, 2.65], NEXT_V48B = [2.45, 3.05];
// Shaking a head: this way and that, and slower at the end.
const shakeV48b = (t, late = 0) => { const [a, b] = SHAKE_V48B, u = (t - a - late) / (b - a); return u <= 0 || u >= 1 ? 0 : Math.sin(u * Math.PI * 5) * Math.sin(Math.min(1, u * 5) * Math.PI / 2) * (1 - u * u * .5); };
// From picture n to picture n + 1 (n: 0, 1 or 2).
function noAtV48b(pg, n, t) {
  const A = REST_V48B[n], B = REST_V48B[Math.min(n + 1, 2)], [h1, h2] = handsV48b(), sh = shakeV48b(t), big = [1.1, 1.5, 1.9][n];
  const ask = { look: [0, .95], lid: .3, open: .1, brow: .4, cock: 0, tilt: 2, turn: 0 }, say = { look: [0, .1], lid: 0, open: .62, brow: 1, cock: .2, tilt: -3 }, no = { lid: .97, open: .78, brow: .3, cock: 0, tilt: 0, turn: 0 };
  const k = whenV49(A.k, [[.28, ask], [.5, say], [.72, { open: .25 }], [.9, { open: .7 }], [1.12, { open: .15 }], [1.28, no], [2.1, {}], [2.4, { lid: .1, open: .1, look: [.7, .8], tilt: 4 }], [2.75, { look: [-.5, .9] }], [3.1, B.k]], t);
  k.turn += sh * big; k.tilt += sh * 3 * big; k.slip = -sh * 4 * big; k.dy = -Math.abs(sh) * 3;
  const join = (o, late, far) => { const q = shakeV48b(t, late); o.turn = o.turn * (1 - partV45(t, 1.15, 1.3) * (1 - partV45(t, 2.3, 2.6))) + q * far; o.tilt += q * 3; return o; };
  const m = join(whenV49(A.m, [[1.15, {}], [1.3, { look: [.2, .2], down: .2 }], [2.3, {}], [2.7, { look: [.7, .8] }], [3.1, B.m]], t), .07, 1.2);
  const gl = join(whenV49(A.g, [[1.1, { look: [-.9, -.3] }], [1.25, { lid: .97, open: n ? .5 : 0 }], [2.25, {}], [2.45, { lid: 0, open: 0, look: [-.9, .6] }], [3.1, B.g]], t), .12, 1.3);
  // Boots shakes his head as well, the second time and the third: shocking!
  let b = whenV49(A.b, [[.5, { look: [1, .1], turn: .6 }], [1.3, {}], [2.5, {}], [3.1, B.b]], t);
  if (n && t > 1.25 && t < 2.45) b = Object.assign({}, b, { eyes: 'shut', turn: shakeV48b(t, .18) * 1.8, tilt: shakeV48b(t, .18) * 6 });
  // the paper flies to the heap, and his hand with it; the other hand fetches the next
  const u = partV45(t, ...TOSS_V48B), v = partV45(t, ...NEXT_V48B), held = {}, go = carryV48b(HOLD_V48B, HEAP_V48B[n], u, 46);
  if (u < 1) held[n] = go;
  if (v > 0) held[n + 1] = carryV48b(PILE_V48B[n + 1], HOLD_V48B, v, 60);
  const back = partV45(t, 2.65, 3.02), reach = partV45(t, 2.08, 2.45), R0 = [go[0] + mixV45(127, -26, u), go[1] + mixV45(104, -50, u)], come = v > 0 ? held[n + 1] : null;
  const L = come ? [come[0] + mixV45(478 - PILE_V48B[n + 1][0], -127, v), come[1] + mixV45(716 - PILE_V48B[n + 1][1], 104, v)] : [mixV45(h1[0], 478, reach), mixV45(h1[1], 716, reach)];
  const wave = sh * 7 * big;
  for (const i in held) if (+i === n && u === 0) held[i] = [go[0] + wave, go[1], go[2] + sh * 2 * big, go[3], go[4]];
  setV48b(pg, { k, m, g: gl, b, held, piled: fromV48b(v > 0 ? n + 1 : n), heaped: upToV48b(u < 1 ? n : n + 1), L: [L[0] + (u ? 0 : wave), L[1]], R: [mixV45(R0[0], h2[0], back) + (u ? 0 : wave), mixV45(R0[1], h2[1], back)], under: [v > .02 && v < .96, u > .06 && u < 1], mend: 0 });
}
// The third time it goes on: up comes the fourth. He has begun to say it
// before he sees what it is.
function fourthAtV48b(pg, t) {
  if (t < 3.05) { noAtV48b(pg, 2, t); return; }
  const A = REST_V48B[2], B = REST_V48B[3], up = partV45(t, 4.7, 5.15), [L, R] = handsV48b(up);
  const k = whenV49(A.k, [[3.05, { lid: .97, open: .2, brow: .8, smile: .8, tilt: 3, turn: 0 }], [3.25, { open: .7 }], [3.42, { open: .2 }], [3.6, { open: .6 }], [3.72, { open: .32 }], [3.95, { lid: .1, look: [0, 1], brow: .5 }], [4.25, { lid: 0, brow: 1.3, tilt: 0 }], [4.7, { open: .1 }], [5.15, { look: [-.1, .9], open: 0 }], [5.3, {}], [5.9, B.k], [6.3, {}]], t);
  const m = whenV49(A.m, [[3.9, { look: [.8, .6], turn: .8 }], [4.4, { up: 1, brow: .1 }], [5.5, {}], [5.8, B.m], [6.3, {}]], t), gl = whenV49(A.g, [[3.9, { look: [-.95, .3] }], [4.3, { up: 1, smile: .3 }], [5.55, {}], [5.85, B.g], [6.3, {}]], t);
  // Boots is still shaking his head, all by himself, long after everybody has stopped
  const q = Math.sin((t - 3.05) * 9) * (1 - evenV45(t, 3.9, 4.5));
  let b = t < 4.5 ? { look: [0, 0], eyes: 'shut', ears: 0, turn: q * 1.5, talk: 0, tilt: q * 5, sink: 0 } : whenV49({ look: [0, 0], eyes: 'round', ears: 0, turn: 0, talk: 0, tilt: 0, sink: 0 }, [[4.62, {}], [4.85, { look: [1, .1], turn: .5 }], [5.45, {}], [5.7, { look: [0, 0], turn: 0, ears: 26 }], [6.3, B.b]], t);
  setV48b(pg, { k, m, g: gl, b, held: { 3: [HOLD_V48B[0], HOLD_V48B[1] - up * UP_V48B, ...HOLD_V48B.slice(2)] }, piled: [], heaped: [0, 1, 2], L, R, mend: 0 });
}

/* ---------- “…did I say that?” “…no.” ---------- */

function sinkAtV48b(pg, t) {
  const A = REST_V48B[3], B = REST_V48B[4], down = partV45(t, 4.95, 5.35), laugh = t > 5.1 && t < 6.5 ? Math.sin(t * 19) * (1 - partV45(t, 5.9, 6.5)) : 0, [L, R] = handsV48b(1 - down);
  const k = whenV49(A.k, [[.5, { cock: 1.5, brow: .7 }], [1, {}], [2.9, { look: [-1, .8], tilt: -6 }], [3.9, {}], [4.7, { lid: .2 }], [5.05, { lid: .5, cock: 0, smile: 1 }], [5.3, { lid: .97, open: 1, tilt: 5, look: [-.7, .5] }], [6.1, {}], [6.6, B.k]], t);
  k.dy = -Math.abs(laugh) * 9; k.tilt += laugh * 2.5;
  const m = whenV49(A.m, [[5.1, {}], [5.45, { smile: 1, lid: .97, up: .6 }], [6.1, {}], [6.6, B.m]], t), gl = whenV49(A.g, [[2.8, { look: [-1, .9] }], [5.1, {}], [5.4, { lid: .97, open: 1, smile: 1 }], [6.1, {}], [6.6, B.g]], t);
  gl.dy = -Math.abs(laugh) * 6; m.tilt += laugh * 1.5;
  // down he goes, as if nobody could see it, and his eyes never leave the king
  let b = whenV49(A.b, [[.35, {}], [.7, { look: [.9, -.5] }], [1, { sink: .04 }], [2.9, { sink: 1 }], [6.6, B.b]], t);
  // his ears: one of them turns to listen; and they droop when he says it
  b = Object.assign({}, b, { ears: t > 3.3 && t < 3.9 ? 4 + 13 * Math.sin(t * 16) : mixV45(mixV45(26, 3, partV45(t, 1, 2.4)), 24, partV45(t, 4.2, 4.4) - partV45(t, 5, 5.3)), sink: b.sink + (t > 4.25 && t < 4.6 ? .06 * Math.sin((t - 4.25) / .35 * Math.PI) : 0) });
  setV48b(pg, { k, m, g: gl, b, held: { 3: [HOLD_V48B[0], HOLD_V48B[1] - (1 - down) * UP_V48B + laugh * 3, HOLD_V48B[2] + laugh, ...HOLD_V48B.slice(3)] }, piled: [], heaped: [0, 1, 2], L: [L[0], L[1] + laugh * 3], R: [R[0], R[1] + laugh * 3], mend: 0 });
}

/* ---------- his own pen, and his own seal ---------- */

// He lays it down in front of him, so that it is the right way up for him and
// upside down for us, and mends it; then he turns it round and holds it up.
const MEND_V48B = { down: .6, pen: .85, strike: 1.15, one: 1.6, seal: 2.15, thump: 2.75, lift: 3.15, show: 3.85, end: 5.6 };
function mendAtV48b(pg, t) {
  const A = REST_V48B[4], B = REST_V48B[5], T = MEND_V48B, [h1, h2] = handsV48b(), D = DESK_V48B, lay = partV45(t, .05, T.down), lift = partV45(t, T.lift, T.show), flat = lay - lift;
  const paper = t < T.lift ? carryV48b(HOLD_V48B, D, lay) : carryV48b(D, HOLD_V48B, lift, 20);
  const bump = t > T.thump ? Math.exp(-7 * (t - T.thump)) * Math.abs(Math.cos((t - T.thump) * 16)) * 1.4 : 0;
  const k = whenV49(A.k, [[.5, { look: [.1, 1], lid: .36, open: 0, smile: .8, tilt: 3, turn: 0 }], [2.2, {}], [2.5, { brow: 1.1, lid: .1 }], [T.thump, { brow: 0, lid: .5 }], [3.3, { lid: .3, brow: .6 }], [T.show, { look: [0, .1], lid: .04, brow: 1, tilt: -2 }], [4, { open: .8 }], [4.5, { open: .5 }], [5, { look: [-.8, .4] }], [T.end, B.k]], t);
  k.dy = 16 * flat - bump * 5;
  const m = whenV49(A.m, [[.6, { look: [.9, .8], smile: .4 }], [3.6, {}], [4.2, { smile: .5, look: [.8, .3] }], [4.8, {}], [T.end, B.m]], t), gl = whenV49(A.g, [[.5, { look: [-.9, .9], lid: .1, open: 0, tilt: 1 }], [T.thump - .05, {}], [T.thump + .1, { up: 1.2, lid: 0 }], [3.6, { look: [-1, .2] }], [4.4, { open: .8, smile: 1 }], [5, {}], [T.end, B.g]], t);
  // Boots: only his ears; then his eyes, when he hears the pen; then all of him
  let b = whenV49(A.b, [[1.2, { look: [1, .3] }], [1.7, { sink: .6, ears: 0 }], [T.thump, {}], [3.5, { look: [1, 0] }], [4, { sink: .5 }], [4.22, { sink: -.5, ears: -4 }], [4.55, { sink: 0 }], [4.8, { sink: -.3 }], [5.05, { sink: 0 }], [T.end, { sink: B.b.sink, tilt: B.b.tilt, turn: B.b.turn }]], t);
  if (t > 4.1) b = Object.assign({}, b, { eyes: 'glad', talk: mixV45(.75, B.b.talk, partV45(t, 4.6, 5.3)) });
  b.sink -= bump * .12;
  // the hand on our left writes, and stamps; the other holds the paper still
  const rest1 = [D[0] - 70, D[1] - 60], spot = [D[0] + 78, D[1] - 14], sealAt = [D[0] - 59, D[1] - 50];
  let L, tool = '', at = [0, 0, 0];
  const R = t < T.down ? [mixV45(h2[0], D[0] + 142, lay), mixV45(h2[1], D[1] - 6, lay)] : [mixV45(D[0] + 142, h2[0], lift), mixV45(D[1] - 6, h2[1], lift)];
  if (t < T.down) L = [mixV45(h1[0], INK_V48B[0] + 40, lay), mixV45(h1[1], INK_V48B[1] - 110, lay)];
  else if (t < T.pen) { const u = partV45(t, T.down, T.pen); tool = 'quill'; L = [mixV45(INK_V48B[0] + 40, spot[0] - 34, u), mixV45(INK_V48B[1] - 110, spot[1] - 44, u)]; }
  else if (t < T.seal - .25) { const w = evenV45(t, T.pen, T.seal - .25); tool = 'quill'; L = [spot[0] - 34 + Math.sin(t * 31) * 15 - w * 14, spot[1] - 44 + Math.cos(t * 23) * 7]; }
  else if (t < T.seal) { const u = partV45(t, T.seal - .25, T.seal); tool = 'quill'; L = [mixV45(spot[0] - 48, SEAL_V48B[0] + 20, u), mixV45(spot[1] - 44, SEAL_V48B[1] - 70, u)]; }
  else if (t < T.lift) {
    const u = partV45(t, T.seal, T.seal + .32), d = partV45(t, T.thump - .1, T.thump) - partV45(t, T.thump + .22, T.lift);
    tool = 'seal'; L = [mixV45(SEAL_V48B[0], sealAt[0], u), mixV45(SEAL_V48B[1] - 62, sealAt[1] - 168, u) + d * 112];
  } else L = [mixV45(rest1[0], h1[0], lift), mixV45(rest1[1], h1[1], lift)];
  if (tool === 'quill') at = [L[0] + 34, L[1] + 44, -28 + Math.sin(t * 31) * 4];
  if (tool === 'seal') at = [L[0], L[1] + 62, 0];
  setV48b(pg, { k, m, g: gl, b, held: { 3: [paper[0], paper[1] - bump * 8, ...paper.slice(2)] }, piled: [], heaped: [0, 1, 2], L, R, under: [lift > .04 && lift < .96, flat > .04 && flat < .96], tool, at, bump, mend: t > T.thump ? 3 : t > T.one ? 2 : t > T.strike ? 1 : 0 });
}
// Everything back on the pile, and the first one up again.
function againAtV48b(pg, t) {
  const A = REST_V48B[5], B = REST_V48B[0], [h1, h2] = handsV48b(), down = partV45(t, 0, .45), up = partV45(t, .55, .95), held = {};
  if (t < .5) held[3] = carryV48b(HOLD_V48B, PILE_V48B[3], down, 20); else held[0] = carryV48b(PILE_V48B[0], HOLD_V48B, up, 60);
  const p = held[3] || held[0], i = t < .5 ? 3 : 0, u = t < .5 ? down : 1 - up, b = whenV49(Object.assign({}, A.b, { eyes: 'round' }), [[.95, Object.assign({}, B.b)]], t);
  setV48b(pg, { k: whenV49(A.k, [[.95, B.k]], t), m: whenV49(A.m, [[.95, B.m]], t), g: whenV49(A.g, [[.95, B.g]], t), b, held, piled: t < .5 ? [] : [3, 2, 1], heaped: t < .5 ? [0, 1, 2] : [], slide: partV45(t, .05, .5), under: [down > .05 && up < .96, false], L: [p[0] + mixV45(-127, 478 - PILE_V48B[i][0], u), p[1] + mixV45(104, 716 - PILE_V48B[i][1], u)], R: h2, mend: 0 });
}

function tapOrdersV48b(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  const was = pg.stepV48b || 0, again = was === 5, n = again ? 0 : was, off = again ? 1 : 0, say = (...a) => sayV45(c, ...a);
  pg.stepV48b = n + 1;
  const secs = off + [3.15, 3.15, 6.3, 6.6, MEND_V48B.end][n], at = [t => noAtV48b(pg, 0, t), t => noAtV48b(pg, 1, t), t => fourthAtV48b(pg, t), t => sinkAtV48b(pg, t), t => mendAtV48b(pg, t)][n];
  playV45(pg, secs, t => { if (t < off) againAtV48b(pg, t); else at(t - off); }, () => restV48b(pg, n + 1));
  if (reduceMotion.matches) { c.pop(...[[296, 100, 'Did I say that? NO!', 52], [296, 100, 'Did I say that? NO!', 52], [296, 100, 'Did I say th…', 60], [BOOTS_V48B.x, 560, '…no.', 50], [268, 120, 'NOW I did!', 76]][n]); return; }
  if (n < 3) {
    say(296, 112, 'Did I say that?', 56, off + ASK_V48B);
    say(896, 262, ['No!', 'NO!', 'NO!'][n], [96, 110, 124][n], off + SHAKE_V48B[0]);
    say(1110, 286, 'No!', 46, off + SHAKE_V48B[0] + .3);
    say(150, 186, 'No!', 50, off + SHAKE_V48B[0] + .15);
    if (n) say(330, 430, 'No!', 46, off + SHAKE_V48B[0] + .45);
  }
  if (n === 2) { say(296, 112, 'Did I say th…', 56, 3.15); say(320, 420, 'no, no, no…', 36, 3.5); }
  if (n === 3) { say(300, 116, '…did I say that?', 52, 3.05); say(BOOTS_V48B.x, 556, '…no.', 46, 4.25); say(262, 110, 'Ha ha HA!', 80, 5.25); say(1020, 296, 'hee hee!', 40, 5.5); }
  if (n === 4) { say(640, 560, 'scritch, scratch…', 44, .95); say(640, 440, 'THUMP!', 96, MEND_V48B.thump); say(268, 120, 'NOW I did!', 80, 3.9); say(330, 400, 'purrrrr!', 48, 4.5); }
}

/* ---------- beside it: a whisper down a line ---------- */

// Five people in a line. The first says something to the second, and so on,
// and each time one word is heard a little wrong; until the last one has it
// quite wrong. (Each word rhymes with the one before, or nearly is it.) Then
// the last goes back and asks the first.
const WORDS_V48B = [['plant', 'a tree'], ['plant', 'a key'], ['paint', 'a key'], ['paint', 'a pea'], ['paint', 'a bee']];
const CHANGED_V48B = [-1, 1, 0, 1, 1];
const LINE_V48B = { x: i => 78 + i * 111, bub: 142, head: 262, r: 31, word: 352 };
const FOLK_V48B = [
  { skin: '#f4d3b2', hair: '#b8742e', hairStyle: 'long', shirt: '#4f8a5a' },
  { skin: '#e8b98c', hair: '#5a3a20', hairStyle: 'short', hat: 'straw', shirt: '#c98a3c' },
  { skin: '#f1cba6', hair: '#e6e0d4', hairStyle: 'updo', shirt: '#7c5a9a' },
  { skin: '#b57c52', hair: '#33261e', hairStyle: 'short', beard: 'short', shirt: '#a3443a' },
  { skin: '#f0c9a4', hair: '#8a4f22', hairStyle: 'tousled', shirt: '#2f6f9e' }
];
const spadeV48b = (x, y, a, k = 1) => g(`translate(${x},${y}) rotate(${a}) scale(${k})`, ln(0, -44, 0, -4, INK, 7) + ln(0, -44, 0, -4, '#b98550', 3.4) + pth('M-8 -46 H8', 'none', 7, INK) + pth('M-7 -46 H7', 'none', 3.4, '#b98550') + pth('M-9 -6 H9 L8 10 Q0 20 -8 10Z', '#b9c0c6', 2.4));
const brushV48b = (x, y, a, col) => g(`translate(${x},${y}) rotate(${a})`, rct(-4, -42, 8, 30, '#b98550', 2.2) + rct(-6, -14, 12, 8, '#b9c0c6', 2) + pth('M-6 -6 H6 C7 3 3 8 0 13 C-3 8 -7 3 -6 -6Z', col, 2.2));
const keyV48b = (col, half) => circ(-20, 0, 11, 'none', 11, INK) + circ(-20, 0, 11, 'none', 5.5, col) + pth('M-8 0 H30 M18 2 V13 M27 2 V13', 'none', 10.5, INK) + pth('M-8 0 H30 M18 2 V13 M27 2 V13', 'none', 5, col) + (half ? pth('M10 0 H30 M18 2 V13 M27 2 V13', 'none', 5, half) : '');
const groundV48b = () => pth('M-43 20 Q-20 12 -14 22 Q0 32 14 22 Q22 12 43 20 C41 32 34 37 12 37 L-12 37 C-34 37 -41 32 -43 20Z', '#8a5a34', 2.2);
const PICS_V48B = [
  () => pth('M4 24 C2 8 4 -4 4 -14', 'none', 6, '#7a5230') + circ(4, -20, 17, '#62a046', 2.4) + circ(-7, -12, 10, '#6fae50', 2.2) + circ(15, -11, 10, '#57913e', 2.2) + groundV48b() + spadeV48b(-30, 6, 12, .8),
  () => g('translate(8,-4) rotate(90) scale(.84)', keyV48b('#e0ae3c')) + groundV48b() + spadeV48b(-30, 6, 12, .8),
  () => g('translate(-4,12)', keyV48b('#e0ae3c', '#4a86c8')) + brushV48b(24, -6, 24, '#4a86c8'),
  () => circ(-8, 8, 19, '#7fb94a', 2.6) + `<clipPath id="peaV48b"><circle cx="-8" cy="8" r="18"/></clipPath><g clip-path="url(#peaV48b)">${rct(-2, -14, 30, 44, '#4a86c8', 0, 'none')}</g>` + circ(-8, 8, 19, 'none', 2.6) + pth('M-20 2 Q-18 -4 -13 -5', 'none', 3, '#d6efb0') + brushV48b(24, -6, 24, '#4a86c8'),
  () => g('translate(-8,10)', g('rotate(-24 -4 -12)', ell(-6, -19, 8, 14, '#dff0f8', 2.2)) + g('rotate(18 6 -12)', ell(7, -19, 8, 14, '#dff0f8', 2.2)) + ell(0, 0, 23, 15, '#f2c23a', 2.6) + pth('M-8 -14 Q-12 0 -8 14 M2 -15 Q-2 0 2 15', 'none', 5.5) + pth('M11 -13 Q7 0 11 13', 'none', 5.5, '#4a86c8') + circ(-16, -3, 2.4, INK, 0, 'none') + pth('M-18 -12 q-4 -8 -10 -8', 'none', 2.2)) + brushV48b(26, -8, 24, '#4a86c8')
];
// A speech bubble with a picture in it, its middle at 0,0, its tail below.
const bubbleV48b = (pic, col = '#fffdf4') => pth('M-51 -4 C-52 -42 -34 -46 0 -46 C34 -46 52 -42 51 -4 C52 34 34 40 12 40 L2 58 L-10 40 C-34 40 -52 34 -51 -4Z', col, 2.6, SEPIA) + PICS_V48B[pic]();
function personV48b(i, e) {
  const sp = FOLK_V48B[i], r = LINE_V48B.r;
  return pth(`M-${i === 2 ? 42 : 44} 64 C-44 40 -34 32 -14 31 L14 31 C34 32 44 40 44 64Z`, sp.shirt, 2.6) + rct(-8, 24, 16, 14, sp.skin, 2.2) + pth('M-14 31 Q0 44 14 31', 'none', 2.4) + head(sp, 0, 0, r, e);
}
// How they look as they stand: each of the first four has heard, and says it
// on; the last one is not so sure.
const FACES_V48B = [{ eyes: 'open', look: 1, mouth: 'smile' }, { eyes: 'open', look: 1, mouth: 'smile' }, { eyes: 'open', look: 1, mouth: 'smile' }, { eyes: 'open', look: 1, mouth: 'smile' }, { eyes: 'open', look: -1, brows: 'puzzled', mouth: 'puzzled' }];
function vPassItOnV48b() {
  const L = LINE_V48B;
  let s = vigSheet('Pass It On…', 484, 34), d = rct(30, 84, 540, 322, 'transparent', 0, 'none');
  // the way back to the first one
  d += `<g class="backV48b">${pth('M522 398 C504 430 420 428 300 428 C190 428 104 430 82 404', 'none', 4, '#9e2b2f', { 'stroke-dasharray': '11 8', 'stroke-linecap': 'round' }) + pth('M72 416 L79 395 L97 409Z', '#9e2b2f', 2, '#9e2b2f')}</g>`;
  for (let i = 0; i < 5; i++) {
    const x = L.x(i);
    d += `<g class="wordV48b">${WORDS_V48B[i].map((w, j) => note(x, L.word + j * 27, w, 26, 'middle').replace(/fill="[^"]*"/, CHANGED_V48B[i] === j ? 'fill="#b3262c" font-weight="bold"' : `fill="${SEPIA}"`)).join('')}</g>`;
    d += g(`translate(${x},${L.bub})`, `<g class="bubV48b">${bubbleV48b(i)}</g>`);
  }
  for (let i = 0; i < 5; i++) d += `<g class="whoV48b" transform="translate(${L.x(i)},${L.head})">${personV48b(i, FACES_V48B[i])}</g>`;
  d += g(`translate(${L.x(4)},${L.bub})`, `<g class="rightV48b" style="display:none">${bubbleV48b(0, '#eef7dc') + pth('M24 22 l10 12 l20 -27', 'none', 12, '#fffdf4') + pth('M24 22 l10 12 l20 -27', 'none', 7, '#3f7a35')}</g>`);
  s += `<g data-tap="passV48b" data-px="300" data-py="230">${d}</g>`;
  return s + note(300, 462, 'Not sure? Go back and ask the first one.', 25, 'middle');
}
const PASS_V48B = { step: .95, first: .75, wonder: 4.65, go: 5, there: 5.75, home: 6.5, back: 7.35, arrive: 8, end: 9.6 };
function passAtV48b(el, t) {
  const L = LINE_V48B, T = PASS_V48B, all = n => [...el.querySelectorAll(`.${n}V48b`)], bubs = all('bub'), words = all('word'), who = all('who'), pop = a => { const u = evenV45(t, a, a + .3); return u <= 0 ? 0 : 1 + Math.sin(u * Math.PI) * .22 - (1 - u) * (1 - u); };
  const fade = Math.max(1 - evenV45(t, 0, .3), evenV45(t, T.end - .5, T.end)), said = i => T.first + i * T.step, away = partV45(t, T.go, T.there) - partV45(t, T.home, T.back);
  bubs.forEach((b, i) => { const k = i ? pop(said(i - 1) + .45) : 1; b.setAttribute('transform', `translate(0,46) scale(${f3(t < .3 || t > T.end - .5 ? 1 : Math.max(.001, k))}) translate(0,-46)`); b.style.opacity = i === 0 ? 1 : t < .3 || t > T.end - .5 ? fade : i === 4 && t > T.go ? 1 - evenV45(t, T.go, T.go + .2) : 1; });
  words.forEach((w, i) => { w.style.opacity = f(100 * Math.max(fade, (i === 0 || t > said(i - 1) + .6 ? 1 : 0) * (1 - partV45(t, T.go - .2, T.go) * (1 - partV45(t, T.back, T.back + .3) * (i === 4 ? 0 : 1))))) / 100; });
  who.forEach((w, i) => {
    // he leans over to whisper; and the next one leans in to hear
    const on = a => partV45(t, a, a + .2) - partV45(t, a + .55, a + .8), tell = i < 4 ? on(said(i)) : 0, hear = i ? on(said(i - 1)) : 0;
    let x = L.x(i) + tell * 15 - hear * 11, y = L.head, k = 1, a = tell * 13 - hear * 12;
    if (i === 4) { x = mixV45(x, L.x(0) + 92, away); y += Math.sin(Math.min(1, away) * Math.PI / 2) * 74 - Math.abs(Math.sin(away * Math.PI * 4)) * 16; }
    // (who is asked nods: this is what I said)
    if (i === 0 && t > T.there && t < T.home) y += Math.abs(Math.sin((t - T.there) * 11)) * 6;
    w.setAttribute('transform', `translate(${f(x)},${f(y)}) rotate(${f(a)} 0 40) scale(${k})`);
  });
  const e = i => i === 4 ? t > T.wonder - .1 && t < T.there + .35 || t < .3 ? 'not sure' : t >= T.there + .35 && t < T.end - .5 ? 'glad' : t > T.end - .5 ? 'not sure' : 'hear' : t > said(i) && t < said(i) + .6 ? 'tell' : 'plain';
  who.forEach((w, i) => { const m = e(i); if (w.moodV48b !== m) { w.moodV48b = m; w.innerHTML = personV48b(i, { 'not sure': FACES_V48B[4], glad: { eyes: 'closed', mouth: 'grin' }, hear: { eyes: 'open', look: -1, mouth: 'smile' }, tell: { eyes: 'down', mouth: 'small' }, plain: FACES_V48B[Math.min(i, 3)] }[m]); } });
  const r = el.querySelector('.rightV48b'), q = pop(T.arrive); seenV45(r, q > 0 && t < T.end - .5); r.setAttribute('transform', `translate(0,46) scale(${f3(Math.max(.001, q))}) translate(0,-46)`);
  // the first bubble swells when it is asked about
  if (t > T.there && t < T.home) bubs[0].setAttribute('transform', `translate(0,46) scale(${f3(1 + .14 * Math.sin((t - T.there) / (T.home - T.there) * Math.PI))}) translate(0,-46)`);
  el.querySelector('.backV48b').style.opacity = f(100 * Math.max(fade, partV45(t, T.go - .3, T.go) * (1 - evenV45(t, T.back, T.back + .3)))) / 100;
}
function tapPassV48b(c) {
  const el = c.el, T = PASS_V48B;
  if (el.busyV48b || reduceMotion.matches) return;
  el.busyV48b = true;
  for (let i = 0; i < 4; i++) c.pop(LINE_V48B.x(i) + 56, 232, 'psst…', 27, (T.first + i * T.step) * 1000);
  c.pop(LINE_V48B.x(4), 226, '?!', 46, T.wonder * 1000);
  c.pop(236, 268, 'Really?', 30, (T.there - .05) * 1000);
  c.pop(LINE_V48B.x(4) - 30, 410, 'A TREE!', 34, T.arrive * 1000);
  const t0 = performance.now(), step = now => {
    if (!el.isConnected) return;
    const t = Math.max(0, (now - t0) / 1000);
    passAtV48b(el, Math.min(t, T.end));
    if (t < T.end) requestAnimationFrame(step); else el.busyV48b = false;
  };
  requestAnimationFrame(step);
}

/* ---------- the corner ---------- */

// Boots, and the last of the pie tins, the one from under the rug (tin48).
// There is some jam left in it, and he has a pen. Tap: SPLAT, and it is
// official; he holds it up; and then it is behind his back.
Object.assign(CORNER_LIFE, {
  tin48b: { h: 112, says: ['SPLAT!', 'Very official.', 'Who, me?'], draw: () => {
    const face = o => cbHHead(0, -76, 21, o), J = '#a3203f', print = (x, y, k) => tnBPrint(x, y, k, 0, J);
    const paper = (x, y, r, mark) => g(`translate(${x},${y}) rotate(${r})`, pth('M-15 -20 L15 -20 L15 20 L-15 20Z', '#f6ead0', 2.3) + pth('M-10 -13 H10 M-10 -7 H6', 'none', 2.4, '#6a5038') + (mark ? print(0, 8, 1.35) : ''));
    const jam = tnATin(-43, 7, 34, { crumbs: false, d: 12 }) + ell(-43, -5, 12, 2.6, J, 1.6, '#6f1029'), flatP = mark => pth('M8 -6 L44 -6 L51 6 L4 6Z', '#f6ead0', 2.3) + (mark ? g('translate(27,0) scale(1.25,.6)', print(0, 0, 1.2)) : pth('M14 -2 H36 M12 2 H28', 'none', 2, '#6a5038'));
    const body = rdTail('M-14 -26 C-36 -26 -46 -40 -40 -54') + cbHLeg(-1) + cbHLeg(1) + catTorso([0, -34], [0, -58], 15, 13, 0), desk = tnADome(28, 7, 52, { d: 12 });
    const jammy = (x, y) => circ(x, y, 6.4, J, 2.2, '#6f1029'), tongue = pth('M2 -65 q5 7 8 -1Z', '#e8858a', 1.8);
    const rest = body + face({ look: [.8, .9], tilt: 7, mouth: tongue }) + rdArm([-12, -54], [-34, -50], [-26, -34]);
    return jam + tnATurns(rest, [1000, body + face({ eyes: 'smug', tilt: -5 }) + rdArm([-12, -54], [-34, -50], [-26, -34])], [1480, body + face({ look: [-1, -.7], tilt: 4, mouth: tnBPout(0, -76, 21) }) + rdArm([-12, -54], [-32, -44], [-13, -34])]) +
      desk + g('translate(0,-7)', tnATurns(flatP(false), [330, flatP(true)], [1000, ''], [1900, ''])) +
      tnATurns(rdArm([12, -54], [32, -66], [30, -42]) + jammy(30, -42), [90, rdArm([12, -54], [38, -74], [33, -80]) + jammy(33, -80)], [310, rdArm([12, -54], [34, -44], [27, -14]) + jammy(27, -14)], [620, rdArm([12, -54], [34, -60], [40, -36]) + jammy(40, -36)], [1000, rdArm([12, -54], [30, -40], [30, -58]) + paper(34, -74, 7, true)], [1480, rdArm([12, -54], [32, -44], [13, -34])]) +
      tnAWhen(310, 300, tnAClang(27, -14, 24, 180, 360, 7));
  } }
});

const TAPS_V48B = { ordersV48b: tapOrdersV48b, passV48b: tapPassV48b };
const NOTE_V48B = 'The old lord’s long room, by the light of one candle. Now we sit across the table from the king. He is in the old lord’s great chair, large and near, and holds up one of the notices for us to see: “The king said: Hungry? Just take it!”, with the jam tart’s mark where his own seal should be. The prince stands on the left in his crimson cape, his cheeks a little pink; the princess leans on the table on the right; the robin is on the back of the chair, and the old lord looks on from his crooked frame. Boots has his chin on the edge of the table and looks at the ceiling. There is jam on his chin and on one paw, and three small jammy paw prints lead to the pile of notices that the king has not read yet. On the table stand a pot of ink with a feather pen, and the king’s own seal. Each tap is the next step. Tap: “Did I say that?” asks the king, “No!”, and he shakes his head so hard that his crown slips, and the prince and princess shake theirs with him; then the paper goes on to a heap of false ones, and he takes the next, the whole pile of boards for one coin. The second time, and the third, when it is the trees, Boots shakes his head too. But after the third comes a fourth, in a cat’s own handwriting: “The king said: ALL the fish for Boots!”, with fish, a happy cat’s face and a jammy paw print for a seal. “Did I say th…” says the king, and stops. He looks at it; he lifts it, and over the top of it he looks, for a long time, at Boots. Tap again, and Boots sinks slowly behind the table, until only his ears show. “…did I say that?” asks the king. “…no,” says a very small voice, and then the king laughs, and everybody with him. Tap again: he lays it down, crosses out ALL with his own pen and writes ONE, and puts his real seal on it, “THUMP!”. “NOW I did!”, and up comes Boots, delighted: one fish! Only the prince has stopped laughing. He looks down, and his cheeks are pinker than before. The next tap puts the notices back and begins again. Beside it, why it is best to ask the person who is meant to have said it: five people in a line, and what each of them heard, with a picture in the bubble and the word that changed in red: plant a tree, plant a key, paint a key, paint a pea, paint a bee. A red arrow goes from the last one back to the first. Tap it, and the whisper goes down the line, “psst…”, one by one; the last one wonders, “?!”, goes back to ask the first, “Really?”, and comes home with it right: “A TREE!”';
