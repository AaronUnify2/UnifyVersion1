/* ---------- Part Two's staircase of faces ----------
   “Who Do You Ask?” from Part Two, page 13, drawn just the same: the farmer,
   the miller, somebody on the third step, and the king. Only the third step
   changes. o.third: draws whoever is there, at (x, y, r); o.name: what he is
   called; o.broken: his step has fallen away, and everyone below is grey;
   o.extra: anything to go on top. */
function p4Staircase(title, seed, o) {
  let s = vigSheet(title, seed, 32);
  if (!o.broken) s += pth('M64 456 L64 410 L184 410 L184 340 L304 340 L304 270 L424 270 L424 200 L544 200 L544 456Z', '#eadcb8', 2, SEPIA);
  else {
    s += pth('M64 456 L64 410 L184 410 L184 340 L296 340 L304 358 L294 372 L308 392 L298 410 L312 428 L304 456Z', '#cfcac0', 2, SEPIA) + pth('M424 200 L544 200 L544 456 L420 456 L430 432 L416 412 L428 388 L414 366 L430 342 L418 318 L432 290 L420 262 L424 240Z', '#eadcb8', 2, SEPIA);
  }
  const who = [[FARMWIFE, 'the farmer'], [MILLER, 'the miller'], null, [KING, 'the king']];
  who.forEach((w, i) => {
    const x = 124 + i * 120, top = 410 - i * 70;
    let q = w ? head(w[0], x, top - 40, 26, i === 3 ? { eyes: 'open', mouth: 'grin' } : { eyes: 'open', brows: o.broken ? 'worried' : 'puzzled', mouth: 'small' }) : o.third(x, top - 40, 26);
    if (w || !o.broken) q += note(x, top + 32, w ? w[1] : o.name, 24, 'middle');
    // each of them asks the next one up; the third asks nobody
    if (i < 2) {
      const ax = x + 30, ay = top - 76, bx = x + 86, by = top - 118;
      q += pth(`M${ax} ${ay} Q${ax + 20} ${by - 14} ${bx} ${by}`, 'none', 2, SEPIA, { 'stroke-dasharray': '4 5' }) + pth(`M${bx - 10} ${by - 7} L${bx} ${by} L${bx - 11} ${by + 5}`, 'none', 2, SEPIA) + bigMark(ax + 14, ay - 18, '?', 28);
    }
    s += o.broken && i < 2 ? g('', q).replace('<g', '<g opacity=".5"') : q;
  });
  return s + bigMark(540, 150, '!', 52) + (o.extra || '');
}
// A golden chain, link by link, along a list of points.
function goldChain4(pts, k = 1) {
  let s = '', i = 0;
  for (let j = 1; j < pts.length; j++) {
    const [x0, y0] = pts[j - 1], [x1, y1] = pts[j], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / (13 * k))), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    for (let m = 0; m < n; m++, i++) {
      const t = (m + .5) / n;
      s += g(`translate(${f(x0 + (x1 - x0) * t)},${f(y0 + (y1 - y0) * t)}) rotate(${f(a)}) scale(${k})`, i % 2 ? rct(-9, -2.6, 18, 5.2, '#f0c94e', 1.6, '#7a5a12', { rx: 2.6 }) : ell(0, 0, 9, 6, 'none', 5.4, '#7a5a12') + ell(0, 0, 9, 6, 'none', 2.8, '#f0c94e'));
    }
  }
  return s;
}

/* ---------- page 23 ---------- */
// Boots standing, seen from the front, with his ears going back flat.
function bootsEarsBack4(eyes) {
  const X = 0, Y = -127, R = 22, plain = catHead(X, Y, R, eyes), F = CAT.fur;
  const noEars = plain.replace(/^(?:<path[^>]*\/>){4}/, '');
  let ears = '';
  for (const k of [-1, 1]) ears += `<g class="earback423">${pth(`M${k * 6} ${Y - 18} C${k * 14} ${Y - 25} ${k * 26} ${Y - 27} ${k * 38} ${Y - 21} C${k * 34} ${Y - 14} ${k * 27} ${Y - 8} ${k * 20} ${Y - 5}Z`, F, 2.2) + pth(`M${k * 14} ${Y - 18} C${k * 20} ${Y - 22} ${k * 26} ${Y - 22} ${k * 32} ${Y - 19} C${k * 28} ${Y - 14} ${k * 24} ${Y - 12} ${k * 20} ${Y - 10}Z`, CAT.pink, 0, 'none')}</g>`;
  return bootsUp('stand', { eyes }).replace(plain, ears + noEars + pth(`M-14 ${Y - 8} l9 2.4 M14 ${Y - 8} l-9 2.4`, 'none', 2, CAT.dark));
}
// The letter he never sent: to the king, sealed, w wide.
function unsentLetter4(w) {
  const k = w / 100;
  return g(`scale(${f(k)})`, rct(-50, -31, 100, 62, '#fdf8ea', 2.2) + pth('M-50 -31 L0 6 L50 -31', 'none', 1.8, '#a89468') + pth('M-9 18 L-11 4 L-5 10 L0 2 L5 10 L11 4 L9 18Z', GOLD, 1.5, '#7a5a12') + circ(0, -2, 8, '#b5342a', 1.8));
}
// A haycock as big as a cottage, its foot at 0,0 and about 300 wide.
function hayHeap4() {
  const C = '#e0bf63', D = '#a9843a', q = rng(423);
  let s = ell(6, 2, 176, 14, 'rgba(60,50,10,.28)', 0, 'none');
  let d = 'M-158 0';
  // a shaggy outline
  const edge = [[-160, -40], [-152, -92], [-134, -146], [-106, -196], [-66, -234], [-16, -252], [34, -246], [80, -220], [116, -176], [140, -122], [154, -64], [158, 0]];
  let [px, py] = [-158, 0];
  for (const [x, y] of edge) { const mx = (px + x) / 2, my = (py + y) / 2, nx = (py - y), ny = (x - px), L = Math.hypot(nx, ny) || 1; d += ` L${f(mx - nx / L * -9)} ${f(my - ny / L * 9)} L${x} ${y}`; px = x; py = y; }
  s += pth(d + 'Z', C, 3);
  s += pth('M40 -246 C92 -214 138 -130 150 0 L70 0 C86 -90 78 -190 40 -246Z', '#c9a44a', 0, 'none', { opacity: .6 });
  let st = '';
  for (let i = 0; i < 74; i++) { const y = -10 - q() * 222, half = 150 * Math.sqrt(1 - Math.pow(-y / 256, 2)) * .9, x = (q() * 2 - 1) * half, l = 16 + q() * 18, t = (x / 160) * .8 + (q() - .5) * .5; st += `M${f(x)} ${f(y)} l${f(t * l)} ${f(l * .9)} `; }
  s += pth(st, 'none', 1.8, D);
  return s + pth('M-150 -28 l-22 8 M-146 -70 l-24 -2 M-120 -170 l-20 -10 M-40 -246 l-10 -18 M24 -250 l12 -18 M132 -140 l22 -10 M154 -40 l24 4', 'none', 2.4, C) + pth('M-152 -26 l-20 7 M-148 -71 l-20 -2 M152 -40 l22 4', 'none', 1, D);
}
OGRE_ARMS.at423 = [[236, -240], [214, -146], 'point'];
// Page 23: “And he was far too embarrassed to ask the king for help,”
// chuckled the ogre. The ogre looms over Boots, very pleased with his story,
// and Boots's ears go flat back. Most of the picture is what the ogre is
// telling: in a great round gold frame, the old lord hiding behind a haycock,
// red to the ears, hugging a letter to the king that he never sent. Far, far
// away down the road is the king's palace. Tap the old lord and he ducks;
// tap Boots and his ears twitch; tap the ogre and he chuckles.
function p4Page23() {
  let s = g('translate(-60,-60) scale(1.5)', fineLines(longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true }), .8));
  const O = 'translate(226,905) scale(1.48)';
  s += `<g data-tap="heh423" data-px="230" data-py="140">${g(O, `<g class="heh423">${fineLines(ogre({ arms: { L: 'hip', R: 'at423' }, eyes: 'side', look: 1, down: 2, mouth: 'boast', tilt: 5, noLegs: true }), .85)}</g>`)}</g>`;
  // what he is telling Boots about
  s += `<g data-tap="duck423" data-px="760" data-py="330">${shyLord423(786, 376, 334)}</g>`;
  // his finger, pointing the poor old man out
  s += `<g class="jab423" pointer-events="none">${g(O, fineLines(ogreArm(1, 'at423'), .85))}</g>`;
  // Boots
  s += `<g data-tap="flat423" data-px="150" data-py="560">${g('translate(150,956) scale(3.1)', fineLines(bootsEarsBack4('upRight'), .62))}</g>`;
  return s;
}
function shyLord423(cx, cy, R) {
  let s = rct(-R, -R, R * 2, R * 2, 'url(#skyDay)', 0, 'none') + cloud(-210, -190, 120) + cloud(120, -262, 100);
  // far hills, and the palace on the furthest
  s += pth(`M${-R} -66 C-260 -96 -220 -104 -170 -100 C-110 -96 -60 -74 0 -80 C90 -90 180 -110 ${R} -78 L${R} 40 L${-R} 40Z`, '#a9c3ad', 2, '#6f8f78');
  s += farPalace(-186, -98, .34);
  s += pth(`M${-R} -30 C-220 -52 -100 -24 10 -36 C130 -50 230 -40 ${R} -50 L${R} ${R} L${-R} ${R}Z`, '#b9c274', 2.2, '#7d8a3f');
  for (const [x, y, h] of [[-292, -30, 40], [-262, -34, 32], [-70, -30, 34], [-44, -32, 42], [236, -42, 46], [270, -44, 36]]) s += autumnTree4(x, y, h);
  // the road, all the way there, with nobody on it
  s += pth(`M-186 -98 C-176 -84 -206 -70 -196 -56 C-178 -36 -120 -26 -132 2 C-150 40 -270 60 -262 130 C-254 200 -190 250 -170 ${R} L-36 ${R} C-70 250 -150 190 -156 140 C-160 90 -70 50 -84 4 C-94 -28 -164 -40 -184 -58 C-196 -70 -172 -84 -182 -98Z`, '#ead8a8', 2.2, '#a8894e');
  s += pth(`M${-R} 86 C-310 80 -290 84 -268 92 L-262 130 C-256 190 -206 240 -186 ${R} L${-R} ${R}Z M-150 110 C-60 78 120 70 ${R} 60 L${R} ${R} L-50 ${R} C-84 250 -154 190 -156 140Z`, '#d0b95c', 2.2, '#8f7a30');
  // stubble
  let st = ''; const q = rng(77);
  for (let i = 0; i < 60; i++) { const x = -90 + q() * 400, y = 110 + q() * 210; st += `M${f(x)} ${f(y)} l-2 -9 M${f(x + 5)} ${f(y)} l2 -8 `; }
  s += pth(st, 'none', 1.8, '#9a8236');
  s += g('translate(262,104) scale(.34)', hayHeap4()) + g('translate(-296,140) scale(.26)', hayHeap4());
  // the old lord, red to the ears
  const face = { eyes: 'open', look: -1, brows: 'worried', mouth: 'small', specs: true, old: true, red: true };
  let lord = person(Object.assign({}, OLD_LORD, { skin: '#f2b9a2' }), { face, arms: { L: 'book', R: 'book' }, between: g('translate(-9,-150) rotate(-7)', unsentLetter4(58)) });
  s += `<g class="duck423">${g('translate(-62,384) rotate(-4) scale(1.9)', fineLines(lord, .85))}</g>`;
  s += g('translate(96,346) scale(1.34)', fineLines(hayHeap4(), .85));
  return g(`translate(${cx},${cy})`, `<clipPath id="shy423"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#shy423)">${s}</g>` + circ(0, 0, R + 7, 'none', 16, GOLD) + circ(0, 0, R + 15, 'none', 2.6, INK) + circ(0, 0, R - 1, 'none', 2.6, INK));
}
function tapDuck423(c) {
  c.once(c.el, 'ducking423', 2600);
  c.pop(760, 150, 'oh dear…', 38, 1500);
}
function tapFlat423(c) {
  c.once(c.el, 'twitching423', 1300);
  c.pop(150, 470, 'hmm.', 38);
}
function tapHeh423(c) {
  c.once(c.pg, 'chuckling423', 1500);
  c.pop(330, 440, 'heh, heh, heh', 38);
}
// Page 23, beside the words: who do you ask? The old lord has the question,
// and the king would have had the answer; but there is no arrow between them.
function p4Vig23() {
  const third = (x, y, r) => {
    const spec = Object.assign({}, OLD_LORD, { skin: '#f2b9a2' }), e = { eyes: 'down', brows: 'worried', mouth: 'small', specs: true, old: true, red: true };
    return head(spec, x, y, r, e) + spec.more(x, y, r, e) + bigMark(x, y - 52, '?', 34);
  };
  return p4Staircase('Who Do You Ask?', 423, { third, name: 'the lord', extra: pth('M398 182 Q410 138 452 128', 'none', 2.4, '#b9a98a', { 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }) });
}

// Page 23, beside the words, redrawn: a letter never gets tired. A horse can
// only gallop so far. So the rider stops at every inn, leaves the tired horse
// to rest, and rides on with the letter on a fresh one.
// A horse side on, going right, feet at y = 0. A tired one hangs its head.
function dv4PostHorse(col, tired) {
  let s = '';
  for (const [x, k] of [[-30, -1], [-18, 1], [30, -1], [42, 1]]) s += ln(x, -50, x + k * 4, -2, INK, 9) + ln(x, -50, x + k * 4, -2, col, 6) + rct(x + k * 4 - 5, -6, 10, 6, '#3a2a1e', 0, 'none');
  s += pth('M-44 -70 C-60 -66 -64 -50 -58 -36', 'none', 6, '#5a3a22');
  s += pth('M-44 -52 C-48 -80 -20 -90 10 -88 C40 -90 58 -78 56 -52 C50 -40 -38 -40 -44 -52Z', col, 2.4);
  if (tired) {
    s += pth('M36 -86 C54 -90 72 -80 88 -62 L72 -44 C66 -54 58 -58 50 -56Z', col, 2.2);
    s += pth('M80 -68 C92 -66 102 -46 98 -34 C95 -27 86 -29 83 -37 C80 -46 76 -56 80 -68Z', col, 2) + pth('M85 -53 q4 3 8 0', 'none', 1.8, INK);
    s += pth('M40 -88 C56 -90 70 -82 82 -70', 'none', 6, '#5a3a22') + pth('M80 -70 l-8 -8 l12 0', col, 1.4);
    for (const [x, y, r] of [[108, -22, 6], [120, -30, 8], [135, -26, 6]]) s += circ(x, y, r, '#fffaf0', 1.6, SEPIA);
    s += pth('M20 -100 q-3 6 0 9 q3 -3 0 -9 M-6 -102 q-3 6 0 9 q3 -3 0 -9', '#9cc4dc', 1.2, SEPIA);
  } else {
    s += pth('M40 -82 C50 -104 62 -120 78 -124 L92 -106 C80 -100 66 -86 58 -64Z', col, 2.2);
    s += pth('M76 -126 C88 -130 106 -118 104 -106 C102 -100 94 -100 88 -104Z', col, 2) + circ(86, -116, 2.4, INK, 0, 'none');
    s += pth('M44 -86 C52 -108 64 -122 76 -128', 'none', 6, '#5a3a22') + pth('M70 -128 l4 -12 l6 10', col, 1.4);
  }
  return s;
}
// The post rider on a horse, the sealed letter held up; feet of the horse at y = 0.
const POST_RIDER4 = Object.assign({}, GUARD, { beard: false, hatCol: '#2b4a8b' });
function dv4PostRider(col) {
  let s = g('rotate(-4)', dv4PostHorse(col)) + pth('M-24 -90 L24 -90 L20 -62 L-20 -62Z', '#2b4a8b', 1.8, SEPIA);
  const rider = person(POST_RIDER4, { arms: { L: 'down', R: 'up' }, face: { eyes: 'open', mouth: 'grin' }, held: { R: unsentLetter4(74) } });
  s += `<clipPath id="dv4RiderClip"><rect x="-90" y="-300" width="200" height="214"/></clipPath>`;
  s += `<g clip-path="url(#dv4RiderClip)">${g('translate(-2,-30) scale(.5)', rider)}</g>`;
  s += pth('M2 -86 Q16 -72 13 -52', 'none', 13, INK) + pth('M2 -86 Q16 -72 13 -52', 'none', 9, '#3a3a4a') + ell(17, -48, 11, 6.5, '#3a2a1e', 1.8);
  return s;
}
// A little inn: a house with a sign hanging out on a beam. Foot at 0,0, k is its size.
function dv4Inn(k) {
  return g(`scale(${k})`, rct(-30, -40, 60, 40, '#f3ead2', 2, SEPIA) + pth('M-38 -38 L-22 -70 L22 -70 L38 -38Z', '#b9873f', 2, SEPIA) + rct(8, -92, 10, 24, '#b98252', 1.6, SEPIA) +
    rct(-8, -24, 16, 24, '#6b4a2e', 1.6, SEPIA) + rct(-25, -32, 11, 11, '#f4d58a', 1.4, SEPIA) + rct(14, -32, 11, 11, '#f4d58a', 1.4, SEPIA) +
    ln(30, -46, 54, -46, SEPIA, 2.6) + ln(46, -46, 46, -40, SEPIA, 1.4) + rct(38, -40, 16, 14, '#9e2b2f', 1.4, SEPIA));
}
function dv4Letter() {
  let s = vigSheet('A Letter Never Gets Tired', 423, 30);
  // the whole road, small: the manor, three inns, and the king's palace far away
  s += pth('M96 150 H500', 'none', 3, '#8a6a3c', { 'stroke-dasharray': '8 6' });
  s += g('translate(66,152) scale(.085)', manorHouse()) + farPalace(536, 152, .36);
  for (const x of [190, 300, 410]) s += g(`translate(${x},152)`, dv4Inn(.62));
  for (const x of [136, 246, 356, 466]) s += arrowHead(x + 8, 150, 0, 11, 2.6);
  // one inn, close up
  const gy = 392;
  s += ln(34, gy, 566, gy, SEPIA, 2.4) + hatchFill(`M34 ${gy} h532 v8 h-532Z`, 'hatch', .5);
  s += g(`translate(72,${gy})`, dv4Inn(1.3));
  // the horse that has just come in, puffing, left behind to rest
  s += g(`translate(204,${gy}) scale(.92)`, dv4PostHorse('#b07c4c', true));
  // the rider, away again on a fresh one
  s += pth('M392 306 h-24 M388 334 h-32 M394 362 h-22', 'none', 2.6, SEPIA, { 'stroke-linecap': 'round' });
  s += g(`translate(462,${gy}) scale(.95)`, dv4PostRider('#f4efe6'));
  s += note(322, 212, 'the letter rides on', 24, 'middle') + arrow(414, 204, 448, 204, 2.4);
  s += note(214, 426, 'tired horse rests', 24, 'middle') + note(472, 426, 'fresh horse', 24, 'middle');
  return s + note(300, 466, 'Change horses at each inn: the letter travels all day.', 24, 'middle');
}

/* ---------- page 24 ---------- */
// The sole of one of his feet, heel down at 0,0 and toes up, about 190 wide
// and 330 tall. inn: 1 if his big toe is on the right, -1 on the left.
function ogreSole4(inn) {
  const S = OGRE.skin, L = OGRE.light, D = OGRE.shade, k = inn;
  let s = '';
  // the toes, their nails just showing over the top
  for (const [x, y, r, i] of [[k * 58, -292, 36, 0], [k * 0, -304, 28, 1], [k * -48, -294, 25, 2], [k * -86, -268, 21, 3]]) {
    s += `<g class="toe424" style="animation-delay:${i * 80}ms">${pth(`M${f(x - r * .6)} ${f(y - r * .72)} Q${x} ${f(y - r * 1.72)} ${f(x + r * .6)} ${f(y - r * .72)}Z`, OGRE.nail, 2.2) + circ(x, y, r, S, 3.2) + ell(x, y + r * .08, r * .62, r * .56, L, 0, 'none', { opacity: .75 })}</g>`;
  }
  s += pth(`M-60 -22 C-66 14 66 14 60 -22 C64 -70 ${k > 0 ? 46 : 62} -112 ${k > 0 ? 64 : 78} -160 C${k > 0 ? 88 : 104} -200 ${k > 0 ? 104 : 112} -236 ${k > 0 ? 92 : 98} -262 C70 -286 -70 -286 ${k > 0 ? -98 : -92} -262 C${k > 0 ? -112 : -104} -236 ${k > 0 ? -104 : -88} -200 ${k > 0 ? -78 : -64} -160 C${k > 0 ? -62 : -46} -112 -64 -70 -60 -22Z`, S, 3.4);
  // the pads, the creases and the dirt
  s += pth(`M-84 -232 C-60 -262 60 -262 84 -232 C92 -200 60 -186 ${k * 8} -190 C-60 -184 -92 -200 -84 -232Z`, L, 0, 'none', { opacity: .7 }) + ell(0, -34, 42, 28, L, 0, 'none', { opacity: .7 });
  s += pth(`M${-k * 70} -170 C${-k * 30} -158 ${k * 20} -164 ${k * 46} -176 M${-k * 48} -128 q${k * 34} 12 ${k * 70} 2 M-40 -72 q40 10 78 0`, 'none', 2.4, D);
  s += pth('M-44 -20 C-30 -2 30 -2 46 -22 C36 4 -36 6 -44 -20Z', '#6a4c32', 0, 'none', { opacity: .55 });
  for (const [x, y, a, b] of [[-38, -214, 22, 9], [30, -224, 16, 7], [18, -52, 14, 6], [-20, -104, 10, 5], [50, -200, 10, 6]]) s += ell(x, y, a, b, '#6a4c32', 0, 'none', { opacity: .4 });
  return s;
}
// The books nobody has opened, close to: seven fat ones, each with its name
// on its back, and a cobweb. Foot at 0,0.
const BOOKS424 = [['Roads and Bridges', '#8e2f2a', 334, 62], ['Good Farming', '#4f7d3a', 306, 56], ['Mills and Cogs', '#2b4a8b', 322, 60], ['Rain and Rivers', '#2f6b6b', 300, 56], ['All About Trees', '#8a5a24', 316, 60], ['The King’s Law', '#6b3f7e', 308, 60]];
function bigBooks424() {
  // three parts, so that one can be pulled out from under the others: the ones
  // below it (with the dark of the gap), the one itself, and the ones above
  let low = ell(0, 2, 200, 14, 'rgba(20,12,8,.35)', 0, 'none') + rct(-140, -238, 284, 62, '#2a1d18', 0, 'none'), mid = '', s = '', y = 0;
  const shift = [4, -8, 10, -4, 8, -6];
  BOOKS424.forEach(([t, col, w, h], i) => {
    const x = shift[i];
    let b = rct(x - w / 2, y - h, w, h, col, 3, INK, { rx: 5 }) + rct(x - w / 2 + 3, y - h + 4, w - 6, 8, 'rgba(255,255,255,.16)', 0, 'none');
    for (const e of [16, w - 24]) b += rct(x - w / 2 + e, y - h + 2, 8, h - 4, GOLD, 1.4);
    b += `<text x="${x}" y="${f(y - h / 2 + 10)}" font-family="${HAND}" font-size="31" fill="#f6e3a8" text-anchor="middle">${t}</text>`;
    // the dust along the top of each
    b += pth(`M${x - w / 2 + 8} ${y - h} q12 -6 24 0 q16 -7 30 0 M${x + w / 2 - 70} ${y - h} q14 -6 28 0 q12 -5 22 0`, 'none', 2.6, 'rgba(240,236,224,.75)');
    if (i < 3) low += b; else if (i === 3) mid = `<g class="pull424"><g class="book424">${b}</g></g>`; else s += b;
    y -= h;
  });
  // a cobweb, from the pile to the leg of the chair
  s += pth('M158 -250 L198 -206 M158 -250 L208 -150 M158 -250 L212 -96 M158 -250 L166 -118 M180 -225 Q176 -206 178 -210 Q172 -196 162 -202 M190 -214 Q184 -186 187 -192 Q176 -168 163 -176 M198 -206 Q196 -172 198 -170 Q184 -140 165 -146', 'none', 1.5, 'rgba(240,238,230,.7)');
  return { low, mid, high: s, top: y };
}
// Boots sitting on the floor in his little glasses, reading the book about
// rain and rivers. shh: looking up over it, with a paw to his lips.
function bootsRead4(shh) {
  const body = bootsCat('read', { boots: true }).split('<g class="chead">')[0], W = CAT.white;
  return body + catHead(0, -74, 22, shh ? 'upRight' : 'down', true) + g('translate(0,-34)', openBook(25, '#2f6b6b')) + circ(-27, -36, 6.4, W, 1.8) +
    (shh ? limb('M21 -44 L34 -42 L13 -59', 9, CAT.fur) + circ(9, -62, 6.4, W, 1.8) + limb('M8 -62 L6 -69', 4.6, W) : circ(27, -36, 6.4, W, 1.8));
}
// The ogre's legs with his feet on the floor, as we see them from in front:
// X is the middle of him and G is the floor.
function ogreLegsDown4(X, G) {
  let s = '';
  for (const k of [-1, 1]) {
    const x = X + k * 214;
    s += ell(x, G + 6, 112, 9, 'rgba(20,12,8,.35)', 0, 'none') + limb(`M${x} ${G - 120} L${x} ${G - 46}`, 66, OGRE.skin);
    s += pth(`M${x - 62} ${G - 208} C${x - 64} ${G - 278} ${x + 64} ${G - 278} ${x + 62} ${G - 208} L${x + 58} ${G - 96}${tornEdge(x + 58, G - 96, x - 58, G - 96, 4, 20)}Z`, OGRE.trousers, 3) + pth(`M${x - 30} ${G - 232} q28 -14 58 2 M${x - 22} ${G - 216} q20 -8 42 1`, 'none', 2, '#120e12');
    s += g(`translate(${x},${G}) scale(1.28)`, ogreFoot(0, k));
  }
  return s;
}
// Page 24: “Don’t you ask the king for help either?” asked Boots. “Me? I know
// best!” boomed the ogre. From down on the floor. The soles of the ogre's
// enormous feet are the biggest things in the room, and they are resting on
// the old lord's books: the ones about trees, and rain, and mills, and roads.
// Under one heel is the letter to the king that was never sent. Between his
// toes we can see his face, with his chin in the air. Boots is up on tiptoe,
// reading the backs of the books. Tap the books and one slides out; tap a
// foot and the toes wiggle; tap the ogre and he booms; tap Boots.
function p4Page24() {
  let s = '<g class="jolt424">' + lowRoom421('rain', -20);
  const X = 706, G = 776;
  // the old lord's chair, tipped right back, with the ogre filling it
  s += pth(`M${X - 190} 530 L${X - 226} 752 L${X - 204} 752 L${X - 160} 540Z M${X + 190} 530 L${X + 226} 752 L${X + 204} 752 L${X + 160} 540Z`, '#4c301e', 3);
  s += pth(`M${X - 206} 560 L${X - 196} 90 Q${X} 10 ${X + 196} 90 L${X + 206} 560Z`, '#5d3c26', 3.2) + pth(`M${X - 178} 560 L${X - 170} 108 Q${X} 40 ${X + 170} 108 L${X + 178} 560Z`, '#7b3440', 2.6);
  s += `<g data-tap="best424" data-px="${X}" data-py="130">${rct(X - 90, 60, 180, 160, 'transparent', 0, 'none')}`;
  // elbows out, hands behind his head
  for (const k of [-1, 1]) s += pth(`M${X + k * 60} 330 C${X + k * 150} 320 ${X + k * 250} 250 ${X + k * 262} 190 C${X + k * 262} 150 ${X + k * 220} 140 ${X + k * 190} 160 L${X + k * 70} 210Z`, SELLER_PLUM, 3.2);
  s += pth(`M${X - 190} 420 C${X - 190} 300 ${X - 110} 250 ${X} 250 C${X + 110} 250 ${X + 190} 300 ${X + 190} 420 C${X + 190} 540 ${X + 110} 590 ${X} 590 C${X - 110} 590 ${X - 190} 540 ${X - 190} 420Z`, OGRE.shirt, 3.4);
  for (const k of [-1, 1]) s += pth(`M${X + k * 70} 262 C${X + k * 150} 280 ${X + k * 210} 340 ${X + k * 212} 430 C${X + k * 214} 520 ${X + k * 204} 610 ${X + k * 226} 690 L${X + k * 170} 676 L${X + k * 158} 700 L${X + k * 130} 560 C${X + k * 150} 460 ${X + k * 130} 340 ${X + k * 70} 262Z`, SELLER_PLUM, 3.2);
  s += `<g class="best424">${g(`translate(${X},176) scale(.98)`, ogreHead({ eyes: 'smug', mouth: 'boast', tilt: -3 }) + `<g class="cross424">${ogreHead({ eyes: 'cross', mouth: 'flat', tilt: -3 })}</g><g class="hush424">${ogreHead({ eyes: 'wide', mouth: 'small', tilt: -3 })}</g>`)}</g></g>`;
  // the books, the letter and the feet
  const pile = bigBooks424(), top = G + pile.top;
  const at = d => g(`translate(${X},${G})`, d);
  s += `<g data-tap="books424" data-px="${X}" data-py="560">${at(pile.low)}${at(pile.mid)}<g class="up424">${at(pile.high)}</g></g>`;
  s += `<g class="up424">${g(`translate(${X + 4},${f(top + 24)}) rotate(4)`, unsentLetter4(116))}<g class="soles424">`;
  for (const k of [-1, 1]) s += `<g data-tap="toes424" data-px="${X + k * 150}" data-py="180">${g(`translate(${X + k * 92},${f(top - 6)}) rotate(${k * 19})`, `<g class="foot${k < 0 ? 'L' : 'R'}424">${ogreSole4(-k)}${k > 0 ? g('translate(-24,-118) rotate(20)', ell(0, 0, 15, 14, '#f0c94e', 2.2) + ell(0, 0, 10, 9, 'none', 1.4, '#b8902e')) : g('translate(26,-92) rotate(30)', pth('M0 -16 C12 -10 12 8 0 18 C-12 8 -12 -10 0 -16Z', '#d0702c', 2) + ln(0, -12, 0, 24, '#8a4318', 1.8))}</g>`)}</g>`;
  // in the joke, his feet come down on the floor
  s += `</g></g><g class="legs424"><g class="land424">${ogreLegsDown4(X, G)}</g></g>`;
  // the table, with his boots and his coins, over by the cold fireplace
  let coins = '';
  for (const [a, n, sil] of [[664, 11, 0], [698, 15, 1], [732, 9, 0]]) coins += coinStack(a, 526, n, 16, !!sil);
  s += g('translate(522,140) scale(.85)', longTable({ noCoins: true }) + g('translate(566,524) scale(1.16)', muddyBoots4()) + coins) + '</g>';
  // Boots, up on his toes to read them
  s += `<g class="tiptoe424"><g class="step424">${ell(404, 780, 64, 8, 'rgba(20,12,8,.35)', 0, 'none')}<g data-tap="read424" data-px="400" data-py="470">${rct(330, 460, 190, 320, 'transparent', 0, 'none')}${g('translate(394,796) scale(2)', fineLines(bootsUp('reach', { eyes: 'bright', altEyes: 'down', talk: true }), .75))}</g></g></g>`;
  // and, in the joke, sitting down with one of them
  const sat = d => g('translate(286,788) scale(2.4)', fineLines(d, .75));
  s += `<g class="sat424" style="pointer-events:none">${ell(292, 786, 110, 10, 'rgba(20,12,8,.35)', 0, 'none')}<g class="hop424"><g class="reading424">${sat(bootsRead4())}</g><g class="shh424">${sat(bootsRead4(true))}</g></g></g>`;
  return s;
}
// The third joke. Boots slides out the book he wants and sits down with it,
// and everything above drops into the gap and wobbles, until the ogre's feet
// come down: THUMP! Boots says "shh", as you would in a library, and puts the
// book back. The times are in gags.py.
function tapBooks424(c) {
  if (c.pg.classList.contains('gag424')) return;
  c.pop(250, 500, 'ooh!', 46);
  if (reduceMotion.matches) return;
  c.once(c.pg, 'gag424', 6450);
  c.pop(990, 420, 'wobble…', 42, 950);
  c.pop(440, 470, 'wobble…', 42, 1650);
  c.pop(706, 420, 'THUMP!', 88, 2880);
  c.pop(330, 520, 'shh.', 50, 3700);
  c.pop(706, 400, 'hmph!', 52, 5450);
}
function tapToes424(c) {
  c.once(c.pg, 'wiggling424', 1400);
  c.pop(706, 330, 'wiggle, wiggle', 36);
}
function tapBest424(c) {
  c.once(c.el, 'booming424', 1500);
  c.pop(706, 340, 'ME!', 76);
}
function tapRead424(c) {
  c.once(c.el, 'winking', 900);
  c.pop(380, 440, 'trees… rain…', 36);
}
// Page 24, beside the words, polished for a sideways tablet: Part Two's
// staircase again, bigger and bolder, with the ogre's step fallen out of it.
// The king knows the answer, and his golden chain of help comes down as far as
// the gap, and stops. Below the gap, the farmer and the miller go grey: their
// questions can't get up, and the help can't get down. (Aaron's idea.)
function dv4BrokenStep() {
  let s = vigSheet('The Broken Step', 424, 30);
  const B = 444, run = 125, x0 = 40, tops = [392, 330, 268, 206], xs = [0, 1, 2, 3].map(i => x0 + i * run);
  // the king's step, whole; the farmer's and the miller's, grey, broken off
  s += pth(`M${xs[3] + 6} ${tops[3]} L560 ${tops[3]} L560 ${B} L${xs[3] - 4} ${B} L${xs[3] + 8} ${B - 26} L${xs[3] - 6} ${B - 52} L${xs[3] + 8} ${B - 84} L${xs[3] - 8} ${B - 116} L${xs[3] + 10} ${B - 150} L${xs[3] - 4} ${B - 182} L${xs[3] + 8} ${B - 206}Z`, '#eadcb8', 3, SEPIA);
  s += pth(`M${x0} ${B} L${x0} ${tops[0]} L${xs[1]} ${tops[0]} L${xs[1]} ${tops[1]} L${xs[2] - 6} ${tops[1]} L${xs[2] + 6} ${tops[1] + 20} L${xs[2] - 8} ${tops[1] + 44} L${xs[2] + 8} ${tops[1] + 70} L${xs[2] - 6} ${tops[1] + 92} L${xs[2] + 6} ${B}Z`, '#cfcac0', 3, SEPIA);
  // the rubble of the ogre's step, and two stones still falling
  for (const [x, y, w, h, q] of [[316, 430, 44, 26, -12], [366, 433, 54, 22, 6], [398, 424, 28, 20, -26], [312, 392, 22, 16, 24], [404, 378, 18, 14, -30]]) s += g(`translate(${x},${y}) rotate(${q})`, rct(-w / 2, -h / 2, w, h, '#d8caa6', 2.6, SEPIA));
  s += pth('M310 374 l-6 -12 M410 362 l6 -12', 'none', 2.6, SEPIA);
  // the farmer and the miller, asking, in grey
  let grey = '';
  [[FARMWIFE, 'the farmer'], [MILLER, 'the miller']].forEach(([sp, name], i) => {
    const x = xs[i] + run / 2, top = tops[i];
    grey += head(sp, x, top - 44, 32, { eyes: 'open', brows: 'worried', mouth: 'small' }) + note(x, top + 36, name, 26, 'middle');
    const ax = x + 36, ay = top - 90, bx = x + 100, by = top - 132;
    grey += pth(`M${ax} ${ay} Q${ax + 24} ${by - 16} ${bx} ${by}`, 'none', 3, SEPIA, { 'stroke-dasharray': '5 7' }) + pth(`M${bx - 12} ${by - 8} L${bx} ${by} L${bx - 13} ${by + 6}`, 'none', 3, SEPIA) + bigMark(ax + 14, ay - 20, '?', 36);
  });
  s += g('', grey, { opacity: .5 });
  // the ogre, where his step should be, very pleased with himself
  s += g('translate(346,328) scale(.46)', ogreHead({ eyes: 'smug', mouth: 'boast', tilt: -4 })) + haloNote(300, 410, 'the ogre', 26);
  // the king, who knows; and his golden chain, down to the gap and no further
  const kx = xs[3] + 70;
  s += head(KING, kx, tops[3] - 66, 32, { eyes: 'open', mouth: 'grin' }) + note(kx, tops[3] + 40, 'the king', 26, 'middle') + bigMark(kx + 60, tops[3] - 76, '!', 56);
  s += goldChain4([[xs[3] + 30, tops[3] - 2], [xs[3] + 8, tops[3] + 14], [xs[3] - 6, tops[3] + 38], [xs[3] - 10, tops[3] + 62]], 1.35);
  s += g(`translate(${xs[3] - 10},${tops[3] + 80}) rotate(84) scale(1.35)`, pth('M-9 0 a9 6 0 0 1 14 -5 M-9 2 a9 6 0 0 0 10 4', 'none', 5.4, '#7a5a12') + pth('M-9 0 a9 6 0 0 1 14 -5 M-9 2 a9 6 0 0 0 10 4', 'none', 2.8, '#f0c94e'));
  return s + note(300, 474, 'The king’s help stops at the broken step.', 24, 'middle');
}
