/* =====================================================================
   PART FIVE · the corner, and the pie tins: second half
   It goes on from 24-corner-a.js, with the same helpers. The mop water has
   run all over the floor, so he sails across it in the biggest tin while the
   third king sails the sea (28 to 36); he builds the tallest tower, breaks
   his mop and looks up in a book how to mend it (37 to 40); he writes a
   sign (41, 42), and tidies at last (43 to 46). From then on he is in the
   big picture too, and the corner shows what he really thinks.
   Names here begin with tnB. The stub of chalk is behind his ear up to 42.
   ===================================================================== */

/* ---------- water, and the ship ---------- */
const TNSEA = { fill: '#9fd0ea', line: '#4b87ab', glint: '#e8f6fc' };
// Water on the floor from x0 to x1, its wavy top at y.
function tnBSea(y = -4, x0 = -61, x1 = 54, low = 11) {
  const n = Math.round((x1 - x0 - 10) / 21), w = (x1 - x0 - 10) / n;
  let top = '';
  for (let i = 0; i < n; i++) top += ` q${f(w / 4)} -5 ${f(w / 2)} 0 q${f(w / 4)} 5 ${f(w / 2)} 0`;
  return pth(`M${x0} ${y + 7} Q${x0} ${y} ${x0 + 5} ${y}${top} Q${x1} ${y} ${x1} ${y + 7} Q${x1 + 1} ${low} ${x1 - 9} ${low} L${x0 + 9} ${low} Q${x0 - 1} ${low} ${x0} ${y + 7}Z`, TNSEA.fill, 2.3, TNSEA.line) +
    pth(`M${x0 + 14} ${y + 7} q5 -3 10 0 M${f((x0 + x1) / 2)} ${y + 8} q6 -3 12 0 M${x1 - 26} ${y + 6} q5 -3 10 0`, 'none', 2, TNSEA.glint);
}
// The mop's woolly head, hanging down from (x, y); turn it over with rot.
const tnBWool = (x, y, rot = 0, k = 1) => g(`translate(${x},${y}) rotate(${rot}) scale(${k})`, pth('M-6 -3 C-13 2 -15 8 -18 12 L-9 10 L-5 15 L0 10 L6 15 L9 10 L18 12 C15 5 12 1 6 -3Z', '#f3ead6', 2.4) + pth('M-5 2 L-8 7 M0 2 L0 7 M5 2 L8 7', 'none', 1.6, '#b9a888') + rct(-7, -6, 14, 6, '#8d979e', 2));
// The mop: its handle goes from up above (x, y) to down below it, the wool is
// on the lower end.
const tnBMop = (x, y, up, down, rot = 0) => g(`translate(${x},${y}) rotate(${rot})`, limb(`M0 ${-up} L0 ${down - 4}`, 4.4, '#c08a4c') + tnBWool(0, down));
// A dishcloth with a red check, for a sail. full: the wind is in it.
const tnBCloth = (x, y, full) => g(`translate(${x},${y})`, full ?
  pth('M-24 0 L24 0 C29 14 29 30 23 44 C12 50 -12 50 -23 44 C-29 30 -29 14 -24 0Z', '#fffdf4', 2.5) + pth('M-27 14 C-10 20 10 20 27 14 M-26.500 31 C-10 37 10 37 26.500 31 M-9 1 C-12 16 -12 32 -8 47 M9 1 C12 16 12 32 8 47', 'none', 3.6, '#cf5a4a') :
  pth('M-18 0 L18 0 C14 14 19 26 14 42 C10 50 7 40 3 47 C-1 42 -5 51 -10 44 C-17 30 -12 14 -18 0Z', '#fffdf4', 2.5) + pth('M-15.500 15 C-8 19 8 19 15.500 15 M-13.500 31 C-6 35 8 35 15.500 30 M-6 1 C-3 16 -7 32 -4 45 M7 1 C4 16 9 30 6 42', 'none', 3.2, '#cf5a4a'));
// The ship: one big tin, the mop for a mast and a dishcloth for a sail, with
// whoever is in it. (x, y) is the middle of its base; mast is where the mop
// stands, from there.
const tnBShip = (x, y, w, d, mast, top, sail, who) => tnABigTin(x, y, w, d, limb(`M${mast} ${-d + 6} L${mast} ${top + 8}`, 4.4, '#c08a4c') + tnBWool(mast, top + 7, 180, .9) + limb(`M${mast - sail[0]} ${top + 14} L${mast + sail[0]} ${top + 14}`, 2.6, '#c08a4c') + sail[1] + who);
// His cheeks puffed out as far as k, for a head at (x, y) of size r.
const tnBCheeks = (x, y, r, k = 1) => [-1, 1].map(s => g(`translate(${f(x + s * r * .5)},${f(y + r * .45)}) scale(${f(s * k * r / 21)},${f(k * r / 21)})`, pth('M-4 -9 C4 -15 24 -15 24 1 C24 15 2 15 -5 4', CAT.fur, 2.3) + pth('M-4 -8 C2 -11 9 -9 8 -2 C7 6 1 7 -4 3Z', CAT.white, 0, 'none') + pth('M12 -3 L30 -7 M13 2 L31 3', 'none', 1.3))).join('');
// A face of another colour (a seasick one).
const tnBTint = (s, fur, dark, white) => s.replaceAll(CAT.fur, fur).replaceAll(CAT.dark, dark).replaceAll(CAT.white, white);
// Small round mouth, as for blowing, whistling or "oh", on a head at (x, y).
const tnBPout = (x, y, r, k = 1) => ell(x, y + r * .58, 3 * k, 3.6 * k, '#7a2a24', 2);
// The print of a paw, and an inky (or clean) paw with its pads showing.
const tnBPrint = (x, y, k = 1, rot = 0, col = '#33406a') => g(`translate(${f(x)},${f(y)}) rotate(${rot}) scale(${k})`, ell(0, 2, 5.2, 4.2, col, 0, 'none') + [[-6, -2.5], [-2.2, -6], [2.2, -6], [6, -2.5]].map(([a, b]) => circ(a, b, 2.1, col, 0, 'none')).join(''));
const tnBPalm = (x, y, ink = '#33406a') => circ(x, y, 7.6, ink || CAT.white, 2.1) + tnBPrint(x, y + .6, .68, 0, ink ? '#8c9ac4' : CAT.pink);
// Wind, or a breath: lines going to the right from (x, y), l long.
const tnBWind = (x, y, l) => pth(`M${x} ${y} q${f(l / 4)} -5 ${f(l / 2)} 0 t${f(l / 2)} 0`, 'none', 3, '#7d99a8');

/* ---------- the mop, broken and mended, the sign, and a robin face on ---------- */
// A piece of its handle, from up above (x, y) to down below it; jag: which end
// is broken off ('up' or 'down').
const tnBStick = (x, y, up, down, jag, rot = 0) => g(`translate(${x},${y}) rotate(${rot})`, limb(`M0 ${-up} L0 ${down}`, 4.4, '#c08a4c') +
  (jag === 'up' ? pth(`M-5 ${3 - up} L-5 ${-5 - up} L-1.500 ${-1 - up} L0 ${-9 - up} L2 ${-2 - up} L5 ${-6 - up} L5 ${3 - up}Z`, '#f0d09a', 2) : pth(`M-5 ${down - 3} L-5 ${down + 6} L-2 ${down + 2} L0 ${down + 9} L2 ${down + 1} L5 ${down + 5} L5 ${down - 3}Z`, '#f0d09a', 2)));
// A big red bow.
const tnBBow = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`, pth('M-3 3 L-11 17 L-5 15 L-2 19 L2 5Z M3 3 L11 17 L5 15 L2 19 L-2 5Z', '#b3262c', 2) + pth('M0 0 C-6 -12 -19 -13 -19 -3 C-19 8 -7 8 0 0Z M0 0 C6 -12 19 -13 19 -3 C19 8 7 8 0 0Z', '#d9363c', 2.300) + pth('M-6 -2 L-13 -4 M6 -2 L13 -4', 'none', 1.8, '#8d1d22') + circ(0, 0, 4.200, '#d9363c', 2.200));
// Small gold spectacles for a head at (x, y) of size r.
const tnBSpecs = (x, y, r) => [-1, 1].map(s => circ(x + s * r * .4, y - r * .1, r * .36, 'none', 3.800) + circ(x + s * r * .4, y - r * .1, r * .36, 'none', 1.6, '#e8b93e')).join('') + pth(`M${f(x - r * .06)} ${f(y - r * .14)} L${f(x + r * .06)} ${f(y - r * .14)}`, 'none', 2.400);
// Capital letters in chalk, h high, the first one's top left corner at (x, y).
const TNLETTER = { W: [.72, 'M0 0 L.18 1 L.36 .35 L.54 1 L.72 0'], E: [.46, 'M.46 0 L0 0 L0 1 L.46 1 M0 .5 L.38 .5'], L: [.44, 'M0 0 L0 1 L.44 1'], C: [.54, 'M.54 .14 C.3 -.12 0 .08 0 .5 C0 .92 .3 1.12 .54 .86'], O: [.6, 'M.3 0 C-.1 0 -.1 1 .3 1 C.7 1 .7 0 .3 0'], M: [.7, 'M0 1 L.06 0 L.35 .6 L.64 0 L.7 1'] };
function tnBWord(word, x, y, h, sw = 3) {
  return [...word].map(c => { const [w, d] = TNLETTER[c], n = [x, y]; let i = 0; x += (w + .27) * h; return pth(d.replace(/-?\d*\.?\d+/g, v => f(+v * h + n[i++ % 2])), 'none', sw, '#fffdf4'); }).join('');
}
// The robin from the front, 44 tall when k = 1, its feet on (x, y). o.wings:
// 'down', 'ears' (over its ears) or 'out'; o.eyes: 'shut', 'dizzy', or [a, b],
// where each eye looks, as [x, y]; o.look: eyes drawn in some other way;
// o.hat: a tin for a helmet; o.turn: a function that moves its head.
function tnBRobin(x, y, k = 1, o = {}) {
  const B = '#8f6440', R = '#e2602c', w = v => f(v / k), wing = { down: 'M17 -27 C25 -22 24 -9 15 -5 C11 -12 12 -20 17 -27Z', ears: 'M17 -11 C26 -14 27 -28 20 -38 C15 -39 11 -35 12 -30 C13 -24 13 -17 17 -11Z', out: 'M14 -23 C19 -33 28 -35 33 -31 C33 -21 25 -14 15 -13Z' }[o.wings || 'down'];
  const eyes = o.look || [-1, 1].map((s, i) => o.eyes === 'dizzy' ? circ(s * 7, -31, 5, '#fff', w(2.4)) + pth(`M${s * 7} -31 q1.800 -1.600 2 .5 q-.5 2.600 -3 1.800 q-2.800 -1.600 -1.400 -4.200`, 'none', w(2)) : o.eyes === 'shut' || (o.eyes && o.eyes[i] === 'shut') ? pth(`M${s * 7 - 3.500} -31 q3.500 3.500 7 0`, 'none', w(2.800)) :
    circ(s * 7, -31, 4.400, '#fff', w(2.300)) + circ(s * 7 + (o.eyes ? o.eyes[i][0] : 0) * 1.7, -31 + (o.eyes ? o.eyes[i][1] : 0) * 1.7, 2.500, INK, 0, 'none')).join('');
  // the red goes from his face down over his chest, so his chin has no edge
  const head = ell(0, -31, 15.500, 13.500, B, w(2.700)) + pth('M-12.500 -31 C-11 -40 11 -40 12.500 -31 C15 -22 12 -12 0 -11 C-12 -12 -15 -22 -12.500 -31Z', R, 0, 'none') + eyes + pth('M-4 -28 L4 -28 L0 -21.500Z', '#e0a21e', w(2.300));
  return g(`translate(${x},${y}) scale(${k})`, pth('M-5 -4 L-5 0 M-10 0 L0 0 M5 -4 L5 0 M0 0 L10 0', 'none', w(3.600), '#7a4f22') + ell(0, -17, 18, 15, B, w(2.700)) + pth('M-12 -8.500 C-7 -12 7 -12 12 -8.500 C7 -2.800 -7 -2.800 -12 -8.500Z', '#f3e6cf', 0, 'none') +
    (o.turn ? o.turn(head) : head) + (o.hat || '') + [-1, 1].map(s => g(`scale(${s},1)`, pth(wing, '#6e4a30', w(2.700)))).join(''));
}

/* ---------- the story ---------- */
Object.assign(CORNER_LIFE, {
  // page 28: the king has fallen asleep, and so has he. The mop water is still rising. Tap: he is afloat
  tin28: { h: 92, says: ['Zzz… splish.', 'Zzz… blub.', 'Zzzzz…'], draw: () => {
    const face = o => tnAHead(-29, -50, 20, Object.assign({ eyes: 'closed', tilt: -13 }, o));
    return tnAGo(60, 1800, { y: -15 }, tnASway(200, 1560, 2, { r: 7, p: [0, 0] }, tnABigTin(-1, 4, 102, 33,
        tnABeat(0, 1900, 2, { ky: 1.06, p: [0, -30] }, pth('M-34 -24 C-32 -50 -10 -66 12 -65 C34 -64 46 -48 42 -24Z', CAT.fur, 2.5) + pth('M0 -64 Q6 -54 2 -43 M14 -65 Q20 -54 16 -43 M28 -60 Q33 -51 29 -42', 'none', 2.5, CAT.dark))) +
        rdBoot(38, -40, -14) + rdTail('M20 -38 C26 -18 2 -12 -6 -21') + ell(-43, -32, 8.500, 5.400, CAT.white, 2) + ell(-19, -28, 8.500, 5.400, CAT.white, 2) + tnABeat(100, 1700, 2, { r: 3, p: [-29, -34] }, face({})))) +
      tnAGone(0, 1900, rdZed(-4, -84, 4) + rdZed(8, -96, 5.500)) + tnAWhen(0, 1900, rdDo('rdZeds', rdZed(-4, -84, 4) + rdZed(8, -96, 5.500))) +
      tnAGo(60, 1800, { ky: 2.1, p: [0, 11] }, tnBSea(-3)) + tnAWhen(450, 1000, tnABeat(450, 1000, 3, { y: -5 }, cbDrop(-54, -30, 1.1) + cbDrop(50, -34, 1.1))); } },

  // page 29: the third king sails out to sea, and Boots sails over the kitchen floor. Tap: land ahoy!
  tin29: { h: 124, says: ['Land ahoy!', 'Splosh!', 'Full steam ahead!'], draw: () => {
    const face = o => tnAHead(3, -75, 20, o);
    return tnABeat(0, 1900, 3, { x: -5, y: 2 }, tnBSea(-9, -61, 54, 8)) + tnASway(60, 1780, 2, { r: -7, y: -7, p: [0, 0] }, tnBShip(-6, 4, 98, 29, 27, -123, [25, tnABeat(300, 1400, 4, { kx: 1.08, p: [27, -84] }, tnBCloth(29, -106, true))],
        g('translate(-20,-2)', tnASide(tnATurns(face({ look: [1, -.1], tilt: 3 }), [350, face({ look: [1, 0], eyes: 'huge', tilt: 3 })], [650, face({ eyes: 'bright', talk: .6, tilt: -5 })], [1650])) +
          rdArm([-6, -54], [-24, -48], [-15, -36]) + tnATurns(rdArm([5, -55], [40, -60], [19, -91]), [650, rdArm([5, -55], [20, -58], [33, -66])], [1650])))) +
      tnABeat(0, 1900, 4, { x: 6, y: -2 }, tnBSea(-1)) + [500, 1380].map(at => tnAWhen(at, 300, [[42, -32, 1.5], [51, -22, 1.1], [33, -40, 1.1]].map(([x, y, k]) => cbDrop(x, y, k)).join(''))).join(''); } },

  // page 30: the wind drops, and he makes his own. Tap: puff! …and the tin goes one inch, backwards
  tin30: { h: 122, says: ['Pfffff…', 'Puff! …Oh.', 'Backwards?'], draw: () => {
    const X = -24, Y = -73, r = 22, face = o => tnAHead(X, Y, r, Object.assign({ tilt: 7 }, o)), pout = tnBPout(X, Y, r);
    const puffed = (k, o) => face(Object.assign({ over: tnBCheeks(X, Y, r, k) + pout, mouth: '', whisk: '' }, o));
    const body = catTorso([X - 2, -32], [X - 1, -56], 16, 13, 1) + rdArm([X - 10, -54], [X - 28, -44], [X - 16, -33]);
    return tnABeat(0, 1900, 2, { y: 2 }, tnBSea(-9, -61, 54, 8)) + tnAGo(820, 980, { x: -11, r: -5 }, tnBShip(-3, 4, 104, 28, 33, -119, [17, tnATurns(tnBCloth(33, -102), [860, g('translate(4,0) rotate(-7 29 -102)', tnBCloth(25, -102, true))], [1290])], g('translate(3,0)',
        rdTail(`M${X - 10} -34 C${X - 26} -34 ${X - 34} -50 ${X - 27} -62`) + body +
        tnATurns(puffed(.72, { look: [1, -.3] }), [140, tnABeat(140, 1380, 1, { kx: 1.07, ky: 1.04, p: [X, -60] }, puffed(1, { look: [1, -.3], eyes: 'huge' }))], [480, puffed(1.34, { eyes: 'tight', ears: [-22, 22] })],
          [850, tnAGo(850, 440, { x: 4, r: 5, p: [X, -40] }, face({ eyes: 'tight', mouth: tnBPout(X, Y, r, 1.5) }))], [1290, face({ look: [-.9, .8], eyes: 'huge', tilt: -4 })], [1740])))) +
      tnAWhen(860, 430, tnABeat(860, 430, 2, { x: 5 }, tnBWind(-2, -76, 20) + tnBWind(0, -66, 24) + tnBWind(-3, -56, 18))) + tnBSea(-1); } },

  // page 31: he steers by the stars, and the stars go up and down. Tap: and up, and down
  tin31: { h: 120, says: ['Urrrp…', 'Ooooh dear.', 'Is it far?'], draw: () => {
    const X = -27, Y = -62, r = 21, sick = ['#b5b552', '#7f8a35', '#eef3cf'], worse = ['#9dbb57', '#6d8a35', '#e6f2c4'];
    const face = (c, o) => tnBTint(tnAHead(X, Y, r, Object.assign({ brow: -1, tilt: -16, mouth: pth(`M${X - 6} ${Y + 12.500} q3 -4 6 0 t6 0`, 'none', 2.2) }, o)), ...c);
    return star4(-12, -112, 9, '#fff3b0') + star4(36, -76, 6, '#fff3b0') + tnAWhen(200, 1500, tnABeat(200, 1500, 3, { r: 40, p: [-12, -112] }, star4(-12, -112, 11, '#fff3b0'))) + pth('M34 -116 C22 -112 20 -96 32 -90 C22 -88 11 -96 13 -107 C15 -117 26 -121 34 -116Z', '#ffe28a', 2.3) +
      tnABeat(0, 1900, 3, { x: 5, y: 2 }, tnBSea(-9, -61, 54, 8)) + tnASway(60, 1780, 2, { r: 11, y: -5, p: [0, 0] }, tnABigTin(1, 4, 100, 33, limb('M22 -30 L30 -78', 4.400, '#c08a4c') + tnBWool(30.500, -80, 189, .9) + g('translate(25,-50) rotate(10)', pth('M-7 -14 C4 -18 9 -12 6 -4 C10 4 8 12 3 15 C-4 18 -9 12 -6 4 C-10 -2 -10 -10 -7 -14Z', '#fffdf4', 2.3) + pth('M-8 -6 L7 -9 M-7 6 L8 3', 'none', 3, '#cf5a4a')) +
          rdTail('M8 -32 C24 -36 18 -56 8 -62') + catTorso([1, -32], [-14, -52], 16, 13, -1)) +
        rdArm([-22, -46], [-44, -44], [-45, -20]) + tnATurns(face(sick, { look: [-.3, .7] }), [260, face(worse, { look: [-1, 0], eyes: 'huge', ears: [-20, 20] })], [560, face(worse, { look: [1, 0], eyes: 'huge', ears: [-20, 20] })], [860, face(worse, { eyes: 'tight', ears: [-44, 44], mouth: '', whisk: '', over: tnBTint(tnBCheeks(X, Y, r, 1.1), ...worse) + pth(`M${X - 5} ${Y + 12} q2.500 -3 5 0 t5 0`, 'none', 2.2) })], [1560]) +
        rdArm([-8, -46], [22, -40], [-2, -35])) + tnABeat(0, 1900, 4, { x: -6, y: -2 }, tnBSea(-1)); } },

  // page 32: he watches how they do things there, through a rolled-up rug. Tap: somebody is watching him
  tin32: { h: 108, says: ['An eye!', 'Who’s there?', 'Cheep?'], draw: () => {
    const face = o => tnAHead(3, -75, 20, o);
    const rug = pth('M0 -8.500 L46 -10.500 L46 10.500 L0 8.500Z', '#b9473f', 2.500) + pth('M6 -8 L6 8 M39 -10 L39 10', 'none', 3, '#f3d9a0') + pth('M15 -2 L22 -7 L29 -2 L22 4Z', '#f3d9a0', 1.7) + pth('M1 6 L45 8', 'none', 1.8, '#7c2b27') + ell(46, 0, 4.500, 10.500, '#d98a7a', 2.400) + pth('M46 -6 C49 -5 49 5 46 5.500 C44 5 44 -2 46 -2', 'none', 1.8, '#7c2b27') + ell(0, 0, 2.600, 8.500, '#7c2b27', 2);
    return tnADome(36, 6, 42, { d: 14 }) + tnADome(36, -8, 40, { d: 14 }) + tnADome(36, -22, 38, { d: 13 }) +
      rdEdge(g('translate(43,-34)', rdDo('tnBPeer32', tnATurns(tnAFlying(0, 0, .84, true), [470, tnABeat(470, 860, 3, { r: -7 }, tnARobin(0, 0, .84, true))], [1330])))) +
      g('translate(-35,0)', tnASide('') + tnAGo(560, 1000, { x: -5, r: -7, p: [0, -50] }, tnATurns(face({ eyes: 'wink', tilt: 2 }), [560, face({ eyes: 'huge', look: [1, 0], ears: [-20, 20], talk: .3 })], [1560])) +
        tnAGo(560, 1000, { y: 15, r: 9, p: [20, -60] }, g('translate(13,-77) rotate(6)', rug))) +
      tnAGo(560, 1000, { y: 13 }, rdArm([-39, -54], [-20, -42], [-12, -65]) + rdArm([-30, -55], [-6, -50], [6, -63])); } },

  // page 33: whole pages are printed there. And here, a whole floor. Tap: oh no… and now look at him
  tin33: { h: 114, says: ['Oh no!', 'Not me!', 'Who did this?'], draw: () => {
    const Y = -70, face = o => tnAHead(0, Y, 21, o), marks = tnBPrint(-15, Y + 7, 1.15, -14) + tnBPrint(15, Y + 7, 1.15, 14);
    return pth('M-58 10 L-50 -14 L50 -14 L56 10Z', '#cfe3ea', 0, 'none') + pth('M-46 3 l10 -9 M-38 4 l7 -6 M34 8 l10 -9', 'none', 2.400, '#fff') +
      [[-49, 6, 1, -20], [-34, -8, .8, 15], [-29, 8, 1, 5], [30, 7, 1, -10], [47, 5, 1, 20], [38, -8, .8, -15], [3, 8, 1, 30], [-46, -9, .7, -30]].map(p => tnBPrint(...p)).join('') +
      g('translate(0,-10)', g('translate(0,4)', tnABody('M14 -26 C34 -26 40 -40 50 -56')) + tnATurns(face({ look: [-.8, 1], tilt: -6, brow: -1 }), [150, face({ look: [.8, 1], tilt: 6, brow: -1 })], [480, face({ look: [0, 0], eyes: 'huge', brow: -1, talk: .5 })], [1080, face({ look: [0, 0], eyes: 'huge', over: marks })], [1780]) +
        tnATurns(rdArm([-11, -50], [-34, -36], [-31, -50]) + tnBPalm(-31, -52) + rdArm([11, -50], [34, -36], [31, -50]) + tnBPalm(31, -52), [480, rdArm([-11, -50], [-36, -44], [-15, -64]) + circ(-15, Y + 7, 7, '#33406a', 2.1) + rdArm([11, -50], [36, -44], [15, -64]) + circ(15, Y + 7, 7, '#33406a', 2.1)], [1080, rdArm([-11, -50], [-34, -36], [-31, -50]) + tnBPalm(-31, -52) + rdArm([11, -50], [34, -36], [31, -50]) + tnBPalm(31, -52)])); } },

  // page 34: a port that smells of pepper. Ah… ah… Tap: CHOO!
  tin34: { h: 110, says: ['ah… ah… CHOO!', 'AAA-CHOO!', 'Bless me!'], draw: () => {
    const Y = -72, r = 22, face = o => tnAHead(0, Y, r, o), dots = [[-38, -50], [-30, -56], [-27, -44], [-36, -66], [-25, -66]].map(([x, y]) => circ(x, y, 1.9, '#4a3a2e', 0, 'none')).join('');
    const pot = pth('M-9 4 L-7 -16 L7 -16 L9 4Z', '#c08a4c', 2.400) + pth('M-9 -16 C-9 -28 9 -28 9 -16Z', TINCOL.side, 2.400) + circ(-3, -20, 1.3, INK, 0, 'none') + circ(3, -20, 1.3, INK, 0, 'none') + circ(0, -23, 1.3, INK, 0, 'none') + pth('M-7.500 -6 L7.500 -6', 'none', 2, '#8a6038');
    const up = (at, y, r0, p, s) => tnAGo(at, 560, { y, r: r0, p }, s);
    return up(820, -13, 0, [0, 0], rdTail('M-22 -6 C-44 -6 -52 -22 -44 -36')) + up(840, -30, 30, [-45, -6], g('translate(-45,4) rotate(-8)', pot)) + tnABeat(0, 800, 2, { x: 4, y: -4 }, tnAGone(800, 900, dots)) +
      up(840, -14, -4, [38, 4], tnATin(39, 6, 32)) + up(860, -28, 12, [38, -8], tnATin(39, -5, 31)) + up(880, -44, -20, [38, -18], tnATin(39, -16, 30)) +
      up(820, -13, 0, [0, 0], g('scale(.95)', cbBooted20on('')) + tnATurns(tnABeat(60, 740, 2, { y: -5, r: -4, p: [0, -50] }, face({ eyes: 'closed', brow: -1, talk: .45, tilt: -9 })),
          [480, face({ eyes: 'tight', talk: .9, tilt: -18, ears: [-20, 0] })], [820, g('translate(0,7)', g(`translate(0,${Y}) scale(1.12) translate(0,${-Y})`, face({ eyes: 'tight', talk: .7, tilt: 5, ears: [-58, 58] })))], [1260, face({ look: [0, 0], eyes: 'huge', ears: [-36, 36] })], [1740]) +
        rdArm([-14, -47], [-38, -38], [-18, -24]) + tnATurns(rdArm([14, -47], [37, -44], [24, -60]), [820, rdArm([14, -47], [38, -50], [44, -62])], [1260])) +
      tnAWhen(820, 340, tnAClang(0, -58, 52, 0, 360, 12)); } },

  // page 35: they copied books by lamplight. He is reading one too. Nearly. Tap: and over goes the page
  tin35: { h: 88, says: ['Zzz… flap!', 'One more page…', 'Zzzzz…'], draw: () => {
    const half = s => g(`scale(${s},1)`, pth('M0 2 C14 -8 36 -9 52 -4 L56 7 C38 2 16 3 0 12Z', '#9e2b2f', 2.300) + pth('M0 -3 C14 -14 34 -15 49 -10 L53 3 C36 -2 16 -1 0 8Z', '#fffdf4', 2.300) + pth('M9 -3 C20 -9 34 -9 45 -7 M10 2 C20 -3 34 -5 47 -2', 'none', 1.7, '#b9a888'));
    const face = o => tnAHead(-3, -33, 21, Object.assign({ eyes: 'closed', tilt: 13 }, o));
    return tnABeat(0, 1900, 2, { ky: 1.06, p: [0, 0] }, rdTail('M24 -10 C48 -12 52 -34 42 -48') + pth('M-26 0 C-32 -30 -14 -54 10 -54 C32 -52 38 -24 30 0Z', CAT.fur, 2.500) + pth('M12 -54 Q17 -46 14 -38 M23 -48 Q27 -41 23 -34', 'none', 2.500, CAT.dark)) +
      g('translate(-1,2)', half(-1) + half(1)) + tnABeat(0, 1900, 2, { y: -2 }, face({})) + rdArm([-16, -18], [-30, -26], [-37, -9]) + rdArm([14, -16], [28, -24], [34, -8]) +
      rdDo('tnBPage35', pth('M0 8 C14 -1 36 -2 52 2 L50 -42 C36 -48 14 -46 0 -38Z', '#fffdf4', 2.300) + pth('M9 -34 C20 -39 34 -39 43 -37 M9 -25 C20 -30 34 -30 44 -28 M9 -16 C20 -21 34 -21 45 -19 M9 -7 C20 -12 34 -12 46 -10', 'none', 1.8, '#b9a888')) +
      tnADome(-46, -4, 24, { d: 9 }) + g('translate(-46,-14)', circ(0, -23, 15, 'rgba(255,226,138,.5)', 0, 'none') + tnABeat(0, 1900, 6, { kx: .8, ky: 1.15, p: [0, -14] }, pth('M0 -34 C7 -25 7 -17 0 -14 C-7 -17 -7 -25 0 -34Z', '#ffc84a', 2.200)) + rct(-4, -13, 8, 14, '#fff8e0', 2.200)) +
      rdZed(22, -66, 4) + rdZed(33, -78, 5.500); } },

  // page 36: the ship sails home, and the tin bumps into a stool. Something is in his boot. Tap: out it comes
  tin36: { h: 116, says: ['Sploosh!', 'A fish!', 'Hello, fish.'], draw: () => {
    const face = o => tnAHead(5, -88, 19, o), W = TNSEA.fill;
    const fish = (x, y, rot = 0) => g(`translate(${x},${y}) rotate(${rot})`, pth('M-6 0 L-15 -7 L-13 0 L-15 7Z', '#e9a13c', 2) + pth('M-8 0 C-3 -9 9 -8 13 0 C9 8 -3 9 -8 0Z', '#f2b84e', 2.200) + circ(7, -1.500, 1.7, INK, 0, 'none'));
    return tnBSea(-5, -61, 14) + g('translate(-36,4) rotate(-7)', tnABigTin(0, 0, 48, 20, tnAWhen(960, 800, tnABeat(960, 800, 3, { y: -5 }, fish(2, -24, -24))))) + tnBSea(3, -61, 14, 12) +
      limb('M14 -30 L8 4', 5, '#8a6038') + limb('M38 -30 L46 4', 5, '#8a6038') + limb('M27 -30 L27 7', 5, '#8a6038') + rct(6, -37, 42, 8, '#c08a4c', 2.400, INK, { rx: 3 }) +
      g('translate(28,0) scale(-1,1)', rdTail('M-10 -42 C-24 -40 -26 -24 -18 -14') + tnABeat(900, 800, 3, { r: -7, p: [4, -44] }, limb('M4 -44 Q20 -52 32 -38', 9, CAT.fur) + ell(36, -35, 9, 6, CAT.white, 2.200, INK, { transform: 'rotate(24 36 -35)' })) + catTorso([-2, -46], [1, -70], 14, 12, 1) + rdLeg([0, -43], [19, -46], [17, -14]) +
        tnATurns(face({ look: [1, .5], tilt: 5, brow: -.6 }), [250, face({ look: [1, .9], tilt: 7 })], [560, face({ look: [1, 1], eyes: 'huge', tilt: 7 })], [1000, face({ look: [1, 1], eyes: 'huge', talk: .5, tilt: 7 })], [1720])) +
      tnAWhen(420, 480, pth('M-22 -42 C-26 -36 -27 -20 -28 -8', 'none', 10, TNSEA.line) + pth('M-22 -42 C-26 -36 -27 -20 -28 -8', 'none', 6.400, W)) + tnAWhen(520, 440, g('translate(-24,-46)', rdDo('tnBDrop36', fish(0, 0, 100)))) +
      rdAt(-12, -62, 'tnBPour36', tnAGone(420, 1300, g('translate(-10,-84)', pth('M-3 6 L-3 0 L-10 -8 L0 -5 L10 -9 L3 0 L3 6Z', '#e9a13c', 2))) + g('translate(-10,-57) scale(-1,1)', rdBoot(0, 0)) + tnAGone(420, 1300, ell(-10, -79, 9, 3, W, 1.8, TNSEA.line) + cbDrop(-21, -64, 1))) +
      rdArm([24, -66], [12, -50], [-2, -58]) + rdArm([30, -66], [14, -78], [-3, -68]); } },
  // page 37: the king builds the tall tower. So does he, and he is on top of it. Tap: it sways
  tin37: { h: 130, says: ['Wo-o-oah!', 'Don’t look down!', 'I can see the sea!'], draw: () => {
    const face = o => tnAHead(0, -75, 21, o), sway = (k, r, y, s) => tnASway(80, 1740, 2, { x: k * 15, r: r * k, p: [0, y] }, s);
    const at = [[0, 7, 50], [2, -4, 46], [-2, -15, 46], [2, -26, 42], [-1, -37, 42], [2, -48, 38]];
    return at.map(([x, y, w], i) => sway((i / 6) ** 1.500, 7, y, tnADome(x, y, w, { d: 11, e: 3.500 }))).join('') +
      sway(1, 9, -58, g('translate(0,-60) scale(.66)', rdTail('M14 -26 C36 -24 42 -44 34 -56') + limb('M-7 -34 L-7 -22', 9, CAT.fur) + rdBootFront(-7, -6) + catTorso([0, -34], [0, -58], 15, 13, 0) +
        tnATurns(limb('M8 -34 L12 -22', 9, CAT.fur) + rdBootFront(12, -6), [150, rdLeg([8, -34], [26, -36], [27, -20, 12])], [1700]) +
        tnATurns(face({ look: [0, 1], brow: -1 }), [150, face({ look: [0, 1], eyes: 'huge', talk: .5, ears: [-20, 20] })], [1250, face({ eyes: 'tight', ears: [-30, 30] })], [1600]) +
        tnATurns(rdArm([-11, -54], [-30, -58], [-42, -50]) + rdArm([11, -54], [30, -58], [42, -50]), [150, tnABeat(150, 1550, 6, { r: 32, p: [-11, -54] }, rdArm([-11, -54], [-30, -52], [-43, -46])) + tnABeat(280, 1420, 5, { r: -32, p: [11, -54] }, rdArm([11, -54], [30, -52], [43, -46]))], [1700]))); } },

  // page 38: the mill has stopped, and nobody can mend it. Snap. So has his mop. Tap: there, good as… bonk
  tin38: { h: 110, says: ['All fixed! …Bonk.', 'Ow!', 'Who can mend it?'], draw: () => {
    const face = o => tnAHead(-3, -75, 21, o), low = tnBStick(33, -20, 20, 20, 'up') + tnBWool(33, 0), top = rot => tnBStick(33, -56, 44, 8, 'down', rot);
    return tnABody('M-14 -26 C-38 -24 -46 -44 -38 -58') +
      tnATurns(face({ look: [-.9, .3], tilt: -7, brow: -1 }), [160, face({ look: [.9, .8], tilt: 7, brow: -1 })], [500, face({ eyes: 'bright', talk: .45, tilt: 4 })], [1160, face({ eyes: 'tight', ears: [-40, 40], tilt: -8 })], [1680]) +
      tnATurns(tnBStick(-36, -48, 34, 26, 'down', -6) + rdArm([-13, -54], [-28, -40], [-36, -49]) + low + rdArm([9, -54], [26, -50], [33, -24]),
        [500, low + top(0) + rdArm([-13, -52], [4, -36], [32, -42]) + rdArm([9, -54], [28, -54], [33, -58])], [880, low + tnAGo(1000, 900, { r: -43, p: [33, -44] }, top(0)) + rdArm([-13, -54], [-32, -56], [-34, -72]) + rdArm([9, -54], [20, -42], [4, -38])], [1680]) +
      tnAWhen(1180, 480, cbHStars(-4, -108, 12)) + tnAWhen(1160, 200, tnAClang(2, -92, 22, 200, 340, 6)); } },

  // page 39: somebody solved it long ago, and wrote it down. M is for mop. Tap: over the page. Oh! Pie!
  tin39: { h: 122, says: ['Mmmm… pie.', 'Wrong page!', 'Mop, mop, mop…'], draw: () => {
    const face = o => tnAHead(3, -75, 20, Object.assign({}, o, { over: (o.over || '') + tnBSpecs(3, -75, 20) }));
    const pie = g('translate(36,-52)', pth('M-5 -26 q4 -5 0 -10 M4 -26 q4 -5 0 -10', 'none', 2.600, '#8a7a5a') + pth('M-13 -7 C-12 -22 12 -22 13 -7Z', '#e0a550', 2.200) + pth('M-4 -13 l3 -3 M3 -13 l3 -3', 'none', 1.8) + pth('M-15 -7 L-10 5 L10 5 L15 -7Z', TINCOL.side, 2.200));
    const page = (s, back) => pth(back ? 'M18 -106 C26 -112 42 -112 52 -107 L52 -3 C42 -8 26 -8 18 -2Z' : 'M18 -106 C10 -112 -6 -112 -14 -107 L-14 -3 C-6 -8 10 -8 18 -2Z', '#fffdf4', 2.300) + s;
    return pth('M18 -104 C8 -113 -8 -113 -19 -108 L-19 2 C-8 -3 8 -3 18 6 C28 -3 42 -3 55 2 L55 -108 C42 -113 28 -113 18 -104Z', '#9e2b2f', 2.500) +
      page(tnBStick(-2, -74, 20, 4, 'down', 14) + tnBStick(4, -36, 10, 14, 'up', -12) + tnBWool(7, -19, -12, .7)) + page(pie, true) +
      g('translate(18,0)', rdDo('tnBLeaf39', g('translate(-18,0)', page(limb('M36 -98 L36 -26', 3.600, '#c08a4c') + tnBWool(36, -24, 0, .82) + tnBBow(36, -64, .68), true)))) +
      g('translate(-39,0)', tnASide(tnATurns(face({ look: [1, .2], tilt: 3 }), [560, face({ eyes: 'bright', tilt: -3, over: tnATongue(3, -75, 20, 12) })], [1400]), { tail: 'M-12 -32 C-22 -30 -24 -44 -18 -56' }) + rdArm([-4, -54], [-18, -44], [-10, -34])) +
      tnATurns(rdArm([-34, -54], [-20, -40], [-7, -49]), [560, tnABeat(560, 840, 3, { y: -5 }, rdArm([-34, -54], [-18, -48], [-10, -64]))], [1400]); } },

  // page 40: clunk, click, WHIRR! The mill goes, and the mop is mended, with a bow. Tap: whirr!
  tin40: { h: 116, says: ['WHIRRR!', 'Good as new!', 'Ta-daa!'], draw: () => {
    const face = o => tnAHead(4, -75, 21, o), smile = pth('M-3 -62 Q4 -57 11 -62', 'none', 2.200), mop = tnBMop(0, 0, 50, 45), bow = tnBBow(0, -8, 1.15);
    return g('translate(4,0)', tnABody()) + tnATurns(face({ eyes: 'closed', tilt: -7, mouth: smile }), [140, face({ look: [-.6, .6], eyes: 'huge' })], [620, face({ eyes: 'bright', talk: .5, tilt: 4 })], [1560, face({ eyes: 'closed', tilt: -7, mouth: smile })]) +
      rdArm([15, -54], [36, -46], [19, -37]) + tnATurns(g('translate(-36,-47)', mop) + rdArm([-7, -53], [-20, -36], [-36, -30]) + g('translate(-36,-47)', bow), [140, rdArm([-7, -54], [-22, -36], [-9, -46]) + g('translate(-9,-46)', rdDo('tnBTwirl40', mop + bow)) + circ(-9, -46, 5.600, CAT.white, 2)], [1560]) +
      tnAWhen(1560, 330, star4(-50, -98, 9, '#fff3b0') + star4(-18, -112, 7, '#fff3b0') + star4(44, -96, 8, '#fff3b0')); } },

  // page 41: the king could do anything. Boots does four jobs at once: he mops, dusts, scrubs, and writes with his tail. Tap: faster!
  tin41: { h: 124, says: ['Busy, busy!', 'Mop, dust, scrub!', 'Nearly done!'], draw: () => {
    const face = o => cbHHead(-19, -73, 20, o), q = (n, to, s) => tnABeat(40, 1800, n, to, s);
    const duster = g('translate(13,-38) rotate(118)', limb('M0 4 L0 -12', 3.400, '#c08a4c') + pth('M-3 -11 C-13 -14 -14 -24 -7 -27 C-7 -34 7 -34 7 -27 C14 -24 13 -14 3 -11Z', '#7d6bb0', 2.300) + pth('M0 -14 L0 -25 M-4 -16 L-7 -22 M4 -16 L7 -22', 'none', 1.8, '#564a80'));
    return pth('M12 -104 L31 -121 L50 -104', 'none', 2.200, '#7a5632') + circ(31, -121, 3, GOLD, 1.8) + rct(7, -106, 47, 32, '#8a5a33', 2.500) + rct(10.500, -102.500, 40, 25, '#4c5a56', 1.8) + tnBWord('WEL', 14, -98, 14.500, 3) +
      tnADome(39, 6, 30, { d: 12 }) + tnADome(39, -6, 28, { d: 12 }) +
      q(7, { r: 7, p: [-6, -30] }, rdTail('M-8 -28 C26 -32 54 -40 49 -65') + g('translate(47,-74) rotate(-8)', pth('M-3 -6 L3 -6 L3 7 L-3 7Z', '#fffdf4', 2))) +
      limb('M-27 -34 L-29 -22', 9, CAT.fur) + rdBootFront(-30, -6) + catTorso([-19, -34], [-19, -57], 15, 13, 0) +
      q(6, { x: 9 }, limb('M-11 -34 L-8 -26', 9, CAT.fur) + rdBootFront(-8, -11) + rct(-20, -5, 25, 7, '#c08a4c', 2.200, INK, { rx: 3 }) + pth('M-17 3 L-17 7 M-12 3 L-12 7 M-7 3 L-7 7 M-2 3 L-2 7 M3 3 L3 7', 'none', 2.600)) + [[-20, 8, 3.400], [8, 6, 4.200], [14, 1, 2.800]].map(([x, y, r]) => circ(x, y, r, '#f2fbff', 1.7, TNSEA.line)).join('') + tnAWhen(100, 1700, tnAGo(100, 1700, { y: -36, x: 6 }, circ(12, -6, 4, '#f2fbff', 1.7, TNSEA.line) + circ(-46, 0, 3.400, '#f2fbff', 1.7, TNSEA.line) + circ(20, 4, 3, '#f2fbff', 1.7, TNSEA.line))) +
      q(5, { r: 10, p: [-48, -62] }, tnBMop(-48, -44, 42, 44) + tnBBow(-48, -60, .5) + rdArm([-30, -53], [-44, -56], [-48, -40])) + q(9, { r: 16, p: [-8, -53] }, duster + rdArm([-8, -53], [12, -56], [12, -38])) +
      tnATurns(face({ look: [1, -.6], tilt: 5, over: tnATongue(-16, -73, 20, 6) }), [200, face({ look: [-1, .7], tilt: -7, eyes: 'huge' })], [620, face({ look: [1, .8], tilt: 7, eyes: 'huge' })], [1040, face({ look: [0, 1], eyes: 'huge' })], [1420, face({ look: [1, -.8], tilt: 7, eyes: 'huge' })], [1800]); } },

  // page 42: the hardest questions go to somebody wise. How do you spell it? Tap: the robin knows
  tin42: { h: 108, says: ['One more letter!', 'Cheep! E!', 'I knew that.'], draw: () => {
    const face = o => tnAHead(-12, -71, 21, o), rob = o => tnARobin(0, 0, .72, true, o);
    return g('translate(-12,0)', limb('M-8 -30 L-10 -22', 9, CAT.fur) + limb('M8 -30 L10 -22', 9, CAT.fur) + rdBootFront(-11, -3) + rdBootFront(11, -3) + rdTail('M-12 -28 C-36 -26 -46 -48 -38 -62') + catTorso([0, -34], [0, -56], 15, 13, 0)) +
      tnATurns(face({ look: [1, .2], tilt: 6, brow: -.8 }), [420, face({ look: [1, .6], tilt: 8, eyes: 'huge' })], [760, face({ look: [1, 1], eyes: 'huge', tilt: 4, talk: .4 })], [1260, face({ eyes: 'closed', tilt: -7, mouth: pth('M-18 -58.500 Q-12 -54 -6 -58.500', 'none', 2.200) })], [1780]) +
      rct(-61, -43, 114, 32, '#8a5a33', 2.500) + rct(-57, -39, 106, 24, '#4c5a56', 1.8) + tnBWord('WELCOM', -49, -35, 16, 3) + tnAWhen(760, 1020, tnABeat(760, 300, 1, { kx: 1.25, ky: 1.25, p: [36, -27] }, tnBWord('E', 32.300, -35, 16, 3))) +
      [-38, 14].map(x => circ(x, -43, 5.800, CAT.white, 2)).join('') +
      g('translate(35,-43)', rdDo('tnBSpell42', tnATurns(rob({}), [300, rob({ beak: 'open', wing: 'out' })], [560, rob({})], [1020, tnABeat(1020, 720, 3, { y: -5 }, rob({ eye: 'glad', wing: 'out' }))], [1780]))); } },

  // page 43: food, coins and wisdom, one on top of the other. Tidying, at last! Tap: left a bit… right a bit…
  tin43: { h: 130, says: ['Left a bit…', 'Whoops! Got it.', 'Nobody move!'], draw: () => {
    const face = o => cbHHead(-16, -72, 21, o), n = 8, lean = [0, 1, -1, 2, -1, 1, 3, 1];
    return tnASway(80, 1740, 2, { x: 5 }, rdTail('M-14 -28 C-38 -26 -50 -44 -42 -60') + tnABeat(80, 440, 4, { y: -9 }, g('translate(-5,0)', cbHLeg(-1))) + tnABeat(300, 440, 3, { y: -9 }, g('translate(-5,0)', cbHLeg(1))) + catTorso([-5, -34], [-6, -57], 15, 13, 0) +
        tnATurns(face({ look: [.7, -.9], tilt: -10, brow: -1 }), [200, face({ look: [.9, -1], tilt: -12, eyes: 'huge', talk: .25 })], [900, face({ look: [-.3, -1], tilt: -4, eyes: 'huge', talk: .25 })], [1400, face({ eyes: 'tight', tilt: -10 })], [1740])) +
      lean.map((x, i) => tnASway(100 + i * 12, 1700, 2, { x: 5 + (i / n) ** 1.400 * 20, r: i * 2.200, p: [13, -36 - i * 10.500] }, tnATin(13 + x, -33 - i * 10.500, 42 - i * .6, { d: 11, e: 3.400, crumbs: i === n - 1 }))).join('') +
      tnASway(80, 1740, 2, { x: 5 }, rdArm([-17, -53], [-32, -28], [-2, -31]) + rdArm([6, -50], [38, -44], [31, -31])); } },

  // page 44: wheels! Nobody breathe. Tap: clink
  tin44: { h: 126, says: ['…clink.', 'Shhh!', 'Wheels!'], draw: () => {
    const Y = -72, face = o => cbHHead(0, Y, 21, Object.assign({ eyes: 'huge', ears: [9, -9], mouth: pth(`M-4 ${Y + 12.500} L4 ${Y + 12.500}`, 'none', 2.200) }, o));
    const drop = tnAWhen(900, 840, tnAPass(900, 840, { y: 17 }, cbDrop(25, -76, 1.2)));
    return cbHTail('M12 -28 C36 -24 50 -22 48 -42', 8) + tnATin(47, -46, 24, { d: 9 }) + limb('M-6 -34 L-7 -22', 9, CAT.fur) + rdBootFront(-7, -6) + catTorso([0, -34], [0, -56], 15, 13, 0) + rdLeg([8, -34], [26, -34], [24, -14, 8]) +
      tnATurns(face({ look: [1, 0] }), [430, face({ look: [-1, -.2] })], [1000, face({ look: [0, 0] })], [1380, face({ look: [1, 0] })]) + tnATin(0, Y - 15, 40, { d: 12 }) + tnATin(1, Y - 25, 34, { d: 10 }) +
      rdArm([-11, -53], [-34, -44], [-44, -62]) + tnATin(-44, -67, 30, { d: 10 }) + tnABeat(260, 360, 2, { r: 17, y: -3, p: [-54, -76] }, tnATin(-43, -76, 28, { d: 10 })) + tnAWhen(400, 260, tnAClang(-44, -76, 24, 210, 330, 4)) +
      rdArm([11, -53], [34, -50], [38, -72]) + tnATin(38, -77, 28, { d: 10 }) + drop; } },

  // page 45: he is in the big picture, with a castle of tins. Only the robin is here, and it is not looking. Tap: is it over?
  tin45: { h: 98, says: ['Cheep?', 'Is it over?', 'Eeep!'], draw: () => {
    const hat = tnAGo(60, 560, { y: -9, r: 9, p: [0, -38] }, g('translate(0,-37.500) scale(.571) rotate(-4)', tnADome(0, 0, 52, { d: 24 }))), rob = eyes => tnBRobin(0, 0, 1.75, { wings: 'ears', eyes, hat });
    return tnADome(-42, 6, 30, { d: 12 }) + tnATin(41, 6, 30, { rot: -5 }) +
      tnAWhen(60, 560, pth('M-46 -58 l-10 -5 M-46 -46 l-12 0 M46 -58 l9 -5 M46 -46 l9 0', 'none', 3, '#e0a21e')) +
      g('translate(0,5)', tnABeat(60, 540, 5, { x: 3, y: -4 }, tnATurns(rob('shut'), [760, rob([[-1, .2], 'shut'])], [1120, rob(['shut', [1, .2]])], [1480, rob('shut')]))); } },
  // page 46: the house is tidy, and here he is on the doorstep, very neat, in the mop's own bow. Every tin has gone. Tap: nearly every tin
  tin46: { h: 112, says: ['Plonk.', 'Who put the light out?', 'Ahem. Good evening!'], draw: () => {
    const Y = -72, smile = pth(`M-7 ${Y + 12} Q0 ${Y + 17.500} 7 ${Y + 12}`, 'none', 2.200), face = o => cbHHead(0, Y, 21, Object.assign({ mouth: smile }, o));
    return rct(-56, 6, 108, 7, '#a9a196', 2.300, INK, { rx: 2 }) + rct(-46, -1, 90, 8, '#c6beb0', 2.300, INK, { rx: 2 }) +
      g('translate(0,-2)', rdArm([-10, -54], [-32, -46], [-14, -36]) + rdArm([10, -54], [32, -46], [14, -36]) + rdTail('M13 -27 C32 -28 42 -12 30 -6 C24 -3 20 -4 16 -5') + cbHLeg(-1) + cbHLeg(1) + catTorso([0, -34], [0, -57], 16, 14, 0) +
        tnATurns(face({ eyes: 'bright' }), [340, face({ mouth: pth(`M-4 ${Y + 12} L4 ${Y + 12}`, 'none', 2.200) })], [1420, face({ eyes: 'bright' })]) + tnBBow(0, -46, .68) +
        g(`translate(0,${Y - 15})`, rdDo('tnBSlip46', tnADome(0, 0, 32, { d: 15, rot: 4 }))) +
        tnAWhen(1000, 560, tnAGo(1000, 560, { y: -17 }, rdArm([12, -54], [38, -54], [25, -66])))); } },

  // page 47: in the big picture he shows the king, in shadows, what he did. Here he practises. Tap: a rabbit… a bird…
  tin47: { h: 122, says: ['A rabbit!', 'Flap, flap!', 'Look, no paws!'], draw: () => {
    const face = o => cbHHead(3, -75, 20, o), S = '#8a7454';
    const ear = (x, r, at) => tnABeat(at, 620, 2, { r: r < 0 ? -16 : 20, p: [x, -84] }, g(`translate(${x},-82) rotate(${r})`, pth('M-4 2 C-9 -12 -7 -30 0 -36 C7 -30 8 -12 4 2Z', S, 0, 'none')));
    const rabbit = ear(27, -12, 120) + ear(36, 14, 220) + pth('M18 -78 C17 -90 30 -95 39 -89 C48 -85 52 -76 47 -69 C44 -64 40 -62 39 -52 L24 -52 C25 -60 18 -68 18 -78Z', S, 0, 'none') + circ(40, -79, 2.800, '#fff1c2', 0, 'none');
    const bird = (a, b) => pth(`M32 -70 C26 -78 ${18} ${-84 - a} ${6} ${-86 - a} C8 ${-74 - a * .5} 18 -62 29 -61 L26 -52 L38 -52 L35 -61 C46 -62 55 ${-74 - a * .5} 57 ${-86 - a} C46 ${-84 - a} 38 -78 32 -70Z`, S, 0, 'none') + circ(32, -76, 6.500, S, 0, 'none') + pth('M34 -81 L44 -79 L36 -74Z', S, 0, 'none');
    const fingers = pth('M4 -66 L2 -73 M12 -67 L15 -74', 'none', 7, INK) + pth('M4 -66 L2 -73 M12 -67 L15 -74', 'none', 3.400, CAT.white);
    return rdEdge(circ(32, -84, 36, '#fff1c2', 0, 'none') + tnATurns(rabbit, [780, tnAFlap(bird(12), bird(-16))], [1640])) +
      tnADome(10, 7, 32, { d: 11 }) + tnABeat(0, 1900, 7, { kx: .82, ky: 1.14, p: [10, -16] }, pth('M10 -38 C17 -28 17 -20 10 -16 C3 -20 3 -28 10 -38Z', '#ffc84a', 2.200)) + rct(6, -16, 8, 13, '#fff8e0', 2.200) +
      g('translate(-34,0)', tnASide(tnATurns(face({ look: [1, -.5], tilt: -3, mouth: pth('M-2 -62 Q4 -57 10 -62', 'none', 2.200) }), [780, face({ eyes: 'bright', talk: .4, tilt: -6 })], [1640]), { tail: 'M-12 -32 C-24 -30 -29 -44 -23 -56' })) +
      tnATurns(rdArm([-38, -54], [-14, -40], [4, -62]) + rdArm([-29, -54], [-6, -46], [12, -62]) + fingers, [780, tnABeat(780, 860, 4, { y: -3 }, rdArm([-38, -54], [-14, -38], [1, -58]) + rdArm([-29, -54], [-2, -44], [13, -58]) + pth('M-3 -61 L-9 -66 M16 -61 L23 -66', 'none', 7, INK) + pth('M-3 -61 L-9 -66 M16 -61 L23 -66', 'none', 3.400, CAT.white))], [1640]); } },

  // page 48: one tin left! Under the rug with it. Nobody will ever know. Tap: unless he sits down
  tin48: { h: 110, says: ['CLANG!', 'What tin?', 'Tum-te-tum…'], draw: () => {
    const face = o => cbHHead(-16, -74, 21, o), sat = o => cbHHead(0, -74, 22, o);
    const rug = flat => pth(`M-58 -3 L8 -3 L13 ${flat ? -9 : -19} L45 ${flat ? -9 : -19} L50 -3 L53 -3 L57 9 L-61 9Z`, '#b9473f', 2.500) + pth(`M-52 3 L10 3 L15 ${flat ? -3 : -12} L43 ${flat ? -3 : -12} L48 3 L53 3`, 'none', 2.600, '#f3d9a0') + pth('M-61 9 L-61 13 M-53 9 L-53 13 M-45 9 L-45 13 M-37 9 L-37 13 M-29 9 L-29 13 M-21 9 L-21 13 M-13 9 L-13 13 M-5 9 L-5 13 M3 9 L3 13 M11 9 L11 13 M19 9 L19 13 M27 9 L27 13 M35 9 L35 13 M43 9 L43 13 M51 9 L51 13', 'none', 2, '#7c2b27');
    const sitting = s => g('translate(27,-8) scale(.82)', g('scale(-1,1)', cbTail()) + cbBooted20on('') + s);
    return tnATurns(rug(false), [420, rug(true)], [760, rug(false)], [1120, rug(true)], [1560]) +
      tnATurns(rdArm([-26, -54], [-44, -46], [-29, -36]) + rdArm([-6, -54], [14, -46], [-3, -36]) + rdTail('M-28 -27 C-50 -26 -56 -42 -50 -56') + g('translate(-16,0)', cbHLeg(-1)) + catTorso([-16, -34], [-16, -57], 15, 13, 0) + tnABeat(40, 250, 1, { y: -5 }, rdLeg([-8, -34], [18, -44], [25, -25, 6])) + face({ look: [-1, -.7], tilt: -7, mouth: tnBPout(-16, -74, 21) }) + cbHNote(-46, -84, 1.1),
        [300, sitting(sat({ eyes: 'smug', tilt: -5 }) + rdArm([-14, -47], [-34, -36], [-18, -28]) + rdArm([14, -47], [34, -36], [18, -28]))],
        [760, tnABeat(760, 380, 1, { y: -24 }, sitting(sat({ eyes: 'huge', talk: .8, ears: [-30, 30] }) + rdArm([-14, -47], [-34, -56], [-40, -74]) + rdArm([14, -47], [30, -56], [33, -74])))],
        [1140, sitting(sat({ look: [-1, 0], tilt: -3, mouth: pth('M-4 -61 L4 -61', 'none', 2.200) }) + rdArm([-14, -47], [-34, -36], [-18, -28]) + rdArm([14, -47], [34, -36], [18, -28]))], [1560]) +
      tnAWhen(760, 300, tnAClang(29, -10, 44, 180, 360, 9)); } },

  // page 49: “I'm not really a prince.” Nobody was ever meant to know that. Tap: creak…
  tin49: { h: 112, says: ['Gulp.', 'Creeeak!', 'Uh-oh.'], draw: () => {
    const face = o => cbHHead(9, -75, 21, Object.assign({ eyes: 'huge', look: [0, 0], ears: [-12, 12] }, o)), flat = pth('M5 -62 L13 -62', 'none', 2.200);
    return g('translate(6,0) scale(-1,1)', rdTail('M-12 -33 C-26 -34 -34 -48 -30 -66 C-29 -74 -36 -78 -40 -74') + tnAMove('tnBCreep49', 0, 1900, {}, rdLeg([5, -34], [24, -44], [33, -24, -12])) + rdLeg([-6, -33], [-10, -24], [-8, -6]) + catTorso([-3, -34], [5, -57], 14, 12, 1) +
        tnABeat(1000, 500, 5, { x: 2 }, tnATurns(face({ mouth: flat }), [420, face({ look: [.2, 1], mouth: flat })], [980, face({ look: [0, 0], talk: .4, brow: -1, ears: [-34, 34] })], [1560])) +
        rdArm([1, -54], [18, -44], [25, -58]) + rdArm([9, -54], [30, -44], [37, -56])) +
      tnAWhen(960, 420, pth('M-44 2 l-9 -6 M-46 8 l-11 0 M-10 2 l6 -7', 'none', 3, '#e0a21e')) + tnAWhen(200, 760, tnAPass(200, 760, { y: 24 }, cbDrop(22, -88, 1.3))); } },

  // page 50: in the big picture Boots is chasing his own tail. Only the robin is here, and it is watching him: round, and round, and round… Tap: and round
  tin50: { h: 96, says: ['Round and round…', 'Cheeeeep…', 'Plop.'], draw: () => {
    const eye = (s, a) => circ(s * 7, -31, 4.800, '#fff', 1.400) + g(`translate(${s * 7},-31)`, rdDo('tnBRoll50', circ(2 * Math.cos(a), 2 * Math.sin(a), 2.500, INK, 0, 'none')));
    const rob = o => tnBRobin(0, 0, 1.65, Object.assign({ wings: 'out' }, o)), lean = h => rdAt(0, -20, 'tnBHead50', g('rotate(11 0 -20)', h));
    return tnAGone(0, 1900, pth('M-37 -70 C-39 -84 -28 -96 -14 -98 M-20 -103 L-12 -98 L-19 -92 M38 -70 C40 -82 34 -92 24 -97', 'none', 3, '#b58a3c')) +
      g('translate(0,5)', tnAGo(1180, 620, { y: 3, r: -13, kx: 1.06, ky: .9, p: [0, 0] }, tnATurns(rob({ look: eye(-1, -.9) + eye(1, -.9), turn: lean }), [1080, rob({ eyes: 'dizzy', turn: h => tnASway(1080, 720, 2, { r: 10, p: [0, -20] }, h) })], [1800]))) +
      tnAWhen(1120, 680, tnASway(1120, 680, 2, { x: 9 }, cbHStars(-4, -92, 17))); } },

  // page 51: “What would you call that?” A hero, thinks Boots. They mean him, of course. Tap: taller
  tin51: { h: 124, says: ['That’s me!', 'A hero!', 'And handsome!'], draw: () => {
    const face = o => cbHHead(0, -90, 20, o), smile = pth('M-7 -79 Q0 -73.500 7 -79', 'none', 2.200), foot = s => limb(`M${s * 8} -36 L${s * 9} -20`, 9, CAT.fur) + tnAGo(150, 1500, { ky: 1.28, p: [s * 10, 0] }, rdBootFront(s * 10, -6));
    return foot(-1) + foot(1) + tnABeat(600, 660, 4, { x: 2 }, tnAGo(150, 1500, { y: -9 }, rdTail('M14 -32 C34 -28 44 -50 38 -70 C36 -78 42 -84 46 -80') + limb('M-8 -36 L-9 -28', 9, CAT.fur) + limb('M8 -36 L9 -28', 9, CAT.fur) +
      catTorso([0, -36], [0, -69], 15, 18, 0) + rdArm([-15, -68], [-42, -56], [-15, -42]) + rdArm([15, -68], [42, -56], [15, -42]) +
      pth('M-9 -72 L0 -56 L9 -72', 'none', 7.500, INK) + pth('M-9 -72 L0 -56 L9 -72', 'none', 4, '#b3262c') + tnADisc(0, -52, 10) + star4(0, -52, 6, GOLD) +
      tnATurns(face({ eyes: 'closed', tilt: -8, mouth: smile }), [620, face({ look: [-.9, .7], tilt: -8, mouth: smile })], [1050, face({ eyes: 'closed', tilt: -10, mouth: smile })], [1700]))); } },

  // page 52: a house! It was in his plan from the start (the plan from Parts Two, Three and Four). Tap: told you
  tin52: { h: 126, says: ['Told you.', 'House: done!', 'One to go…'], draw: () => {
    const face = o => cbHHead(3, -75, 20, o), P = '#f3e6c4', ring = (y, s) => circ(0, y, 15.500, '#fbf4de', 1.800, '#8a6a42') + g(`translate(0,${y})`, s), tick = y => pth(`M5 ${y + 8} l5 6 l10 -15`, 'none', 7.500, '#fbf4de') + pth(`M5 ${y + 8} l5 6 l10 -15`, 'none', 4.600, '#3f7a35');
    const house = pth('M-9 -1 L-9 10 L9 10 L9 -1Z', '#f0d9a8', 2) + pth('M5 -5 L5 -12 L9 -12 L9 -2', '#a98a6a', 1.800) + pth('M-13 0 L0 -11 L13 0Z', '#b9473f', 2.200) + rct(-3, 3, 6, 7, '#7a5632', 1.800);
    const crown = pth('M-10 8 L-11 -6 L-5 0 L0 -10 L5 0 L11 -6 L10 8Z', '#f0bf3c', 2.200) + circ(0, 3, 2.200, '#b3262c', 1);
    const roller = y => rct(-26, y - 4, 52, 8, '#d9c39a', 2.300, INK, { rx: 4 });
    return g('translate(28,-108)', rdDo('tnBPlan52', pth('M-21 0 L21 0 L21 106 L-21 106Z', P, 2.300) + ring(20, g('translate(-2,9) scale(.82)', rdBoot(0, 0))) + tick(20) + tnABeat(1000, 700, 2, { kx: 1.2, ky: 1.2, p: [0, 54] }, ring(54, house) + tick(54)) + ring(88, crown)) + rdDo('tnBRoller52', roller(108)) + roller(0)) +
      g('translate(-38,0)', tnASide(tnATurns(face({ look: [.9, 0], tilt: -4, mouth: pth('M-2 -62 Q4 -57 10 -62', 'none', 2.200) }), [130, face({ look: [1, 0], eyes: 'huge', ears: [-24, 24] })], [820, face({ eyes: 'smug', tilt: -7, mouth: pth('M-3 -62 Q4 -56 11 -62', 'none', 2.200) })], [1740]), { tail: 'M-12 -32 C-22 -30 -25 -44 -20 -56' })) +
      rdArm([-31, -54], [-4, -52], [4, -102]) + tnATurns(rdArm([-42, -54], [-20, -40], [1, -53]), [130, rdArm([-42, -54], [-26, -40], [-16, -54])], [900, tnABeat(900, 840, 3, { x: 4 }, rdArm([-42, -54], [-20, -40], [0, -53]))], [1740]); } },

  // the end: night, and the tin fits him exactly. The robin fits him exactly too. Tap: a blanket
  tinEnd: { h: 92, says: ['Zzz… cheep.', 'Night night.', 'Purrrrr.'], draw: () => {
    const X = 9, face = cbHHead(-9, -31, 16, { eyes: 'closed', tilt: -24 }), rob = tnARobin(0, 0, .62, true, { eye: 'shut', legs: false });
    return g('translate(-50,2)', rdBoot(0, 0)) + g('translate(-40,7)', rdBoot(0, 0)) +
      g(`translate(${X},6)`, tnABeat(0, 1900, 2, { y: -4.500 }, g('translate(10,-57)', rob)) +
        tnABigTin(0, 0, 86, 23, tnABeat(0, 1900, 2, { kx: 1.02, ky: 1.09, p: [0, -14] }, pth('M-38 -18 C-44 -46 -22 -62 4 -61 C30 -60 44 -42 38 -18Z', CAT.fur, 2.500) + pth('M6 -60 Q12 -52 9 -43 M20 -57 Q25 -49 21 -40 M31 -48 Q34 -42 31 -35', 'none', 2.500, CAT.dark))) + tnABeat(0, 1900, 2, { y: -2 }, face) + tnATurns(cbHTail('M33 -30 C40 -14 10 -10 -8 -17', 8), [420, cbHTail('M36 -30 C50 -50 40 -78 14 -74 C4 -72 0 -66 2 -60', 8)], [1560])) +
      tnAGone(0, 1900, rdZed(-20, -64, 4) + rdZed(-10, -78, 5.500)) + tnAWhen(0, 1900, rdDo('rdZeds', rdZed(-20, -64, 4) + rdZed(-10, -78, 5.500))); } },
});
