/* =====================================================================
   PAGE 1: at sunset, on the last stretch of road
   - the coach, in parts that can move: wheels, body, heads, the horse's legs
   - its long evening shadow, which bends over every bump it crosses
   - the page; what a tap on the coach does
   The sky, the mountain, the house and its flagpole are as they were
   (25-carriage.js), and so are the taps on the king and on the flagpole.
   ===================================================================== */

// Where the coach stands (x, and the road under its wheels, y), and its size.
const COACH_V1 = { x: 330, y: 606, k: 1.46 };
// The low sun throws every shadow away to the right and a little towards us:
// for each bit of height, how far along, and how far down the picture.
const SUN_V1 = { along: 1.2, down: .5 };

/* ---------- the coach, in parts ---------- */

// One face at a window, as windowFace draws it, but free to bob about behind
// the glass. heads: what is behind the glass.
function windowV1(x, who, heads) {
  const id = 'winV1' + who, y = -156, w = 42, h = 40;
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath><g clip-path="url(#${id})">${rct(x, y, w, h, '#ffe2a0', 0, 'none')}<g class="bobV1" data-who="${who}">${heads}</g></g>` + rct(x, y, w, h, 'none', 2, INK, { rx: 4 });
}
// The three false orders (they are in 56-orders.js), very small, on the sill
// of the king's window: he has been reading them all the way.
function ordersV1() {
  const one = (x, y, a, marks) => g(`translate(${x},${y}) rotate(${a})`, rct(-7, -9.5, 14, 19, '#f6ead0', 1.3, INK, { rx: .6 }) + pth('M-4.4 -6.4 H4.4', 'none', 1.3, SEPIA) + marks + circ(0, 5.4, 2.5, JAM_O4, .8, JAM_DARK_O4));
  return one(27.5, -109, -13, pth('M-4 -.6 h3.4 M1 -.6 h3', 'none', 1.6, '#a8703c')) + one(46.5, -109, 13, pth('M-3.6 .6 h2.6 M2.4 1.4 L2.4 -3.4 M.4 -.6 L2.4 -3.6 L4.4 -.6', 'none', 1.2, '#3f7a4c')) + one(37, -107.5, -1, circ(-3, -1.4, 1.9, '#f0c9a4', .8) + circ(3, -1, 1.6, TURNIP_P, .8));
}
// The coach and horse, as northCoach draws them, in groups that the tap can
// move by themselves: the body on its springs, the wheels, the horse and its
// four legs.
function coachPartsV1() {
  const whole = royalCoach(), wheelsAt = whole.indexOf('<g transform="translate(-70,-40)">');
  const body = whole.slice(0, wheelsAt), wheels = whole.slice(wheelsAt);
  const [man, h] = coachman({ eyes: 'open', brows: 'normal', mouth: 'smile' });
  const king = versionsV0('kingV1', {
    quiet: head(KING, 35, -129.6, 11.5, { eyes: 'open', look: 1, lookDown: true, brows: 'worried', mouth: 'flat' }),
    hmm: head(KING, 35, -129.6, 11.5, { eyes: 'open', look: -1, brows: 'puzzled', mouth: 'puzzled' }),
    oop: head(KING, 35, -129.6, 11.5, { eyes: 'wide', brows: 'shock', mouth: 'O' })
  });
  const two = versionsV0('twoV1', {
    quiet: head(PRINCESS, -43.4, -129.6, 9, { eyes: 'open', look: 1, mouth: 'smile' }) + head(PRINCE, -24.9, -130.4, 9, { eyes: 'open', look: 1, mouth: 'smile' }),
    oop: head(PRINCESS, -43.4, -129.6, 9, { eyes: 'closed', mouth: 'grin' }) + head(PRINCE, -24.9, -130.4, 9, { eyes: 'wide', brows: 'shock', mouth: 'grin' })
  });
  let flags = '';
  for (const x of [-58, 58]) flags += ln(x, -184, x, -252, INK, 2.6) + `<g class="flag31">${pth(`M${x} -252 L${x + 34} -243 L${x} -232Z`, '#9e2b2f', 1.4, INK)}</g>`;
  const lamps = [-92, 92].map(x => circ(x, -163, 30, 'url(#glowWarm)', 0, 'none') + circ(x, -163, 3.4, '#fff6c8', 0, 'none')).join('');
  // an iron arm on each side of the coach holds its lamp up
  const arms = [-1, 1].map(k => pth(`M${k * 72} -136 C${k * 86} -130 ${k * 92} -136 ${k * 92} -148`, 'none', 3.4, INK)).join('');
  // the horse without the legs coachHorse gives him: his own are drawn by
  // legsV1, so that they can trot
  const horse = coachHorse(), legless = horse.slice(horse.indexOf('<path'));
  const leg = i => {
    const [x, stand] = LEGS_V1[i], d = `M${x} -50 L${f(x + stand / 2)} -26 L${x + stand} -2`;
    return `<g class="legV1">${pth(d, 'none', 9, INK) + pth(d, 'none', 6, '#f4efe6')}<g transform="translate(${x + stand},0)">${rct(-5, -6, 10, 6, '#3a2a1e', 0, 'none')}</g></g>`;
  };
  const team = g('translate(250,0) scale(.9)', harnessBehind() + [0, 1, 2, 3].map(leg).join('') + `<g class="horseV1">${legless}${harnessOver([(h[0] - 250) / .9, h[1] / .9])}</g>`);
  // (the people at the windows are lit by the lamp inside, not by the evening)
  return `<g class="bodyV1">${p5Evening(arms + body + man + flags)}${windowV1(-56, 'two', two)}${windowV1(14, 'king', king)}${ordersV1()}</g>` + p5Evening(wheels + team) + `<g class="lampsV1">${lamps}</g>`;
}
// Puts the horse's four legs where they are after he has trotted dist, in his
// own measure. go: 0 standing still, to 1 trotting. The legs go in pairs, one
// in front with the opposite one behind.
const LEGS_V1 = [[-30, -4, 0], [-18, 4, .5], [30, -4, .5], [42, 4, 0]];
function legsV1(svg, dist, go) {
  svg.querySelectorAll('.legV1').forEach((e, i) => {
    const [x, stand, part] = LEGS_V1[i], a = (dist / 104 + part) * Math.PI * 2, lift = Math.max(0, Math.sin(a)) * go;
    const hx = x + stand * (1 - go) + Math.cos(a) * 24 * go, hy = -2 - lift * 15, kx = (x + hx) / 2 + lift * (i < 2 ? -5 : 11), ky = (-50 + hy) / 2 - lift * 3;
    const d = `M${x} -50 L${f(kx)} ${f(ky)} L${f(hx)} ${f(hy)}`;
    for (const p of e.querySelectorAll('path')) p.setAttribute('d', d);
    e.lastElementChild.setAttribute('transform', `translate(${f(hx)},${f(hy + 2)}) rotate(${f(lift * 34)})`);
  });
}

/* ---------- the shadow ---------- */

// The ploughed ground in front of the road: its ridges, from the road down
// to the bottom of the picture, and a few soft humps.
const RIDGES_V1 = [662, 690, 724, 766];
const ridgeV1 = (i, x) => RIDGES_V1[i] + 6 * Math.sin(x / 190 + i * 1.7);
const HUMPS_V1 = [[905, 706, 62, 20], [470, 742, 56, 18]];
// The stumps in front of the road: where each stands, and how wide it is.
const STUMPS_V1 = [[640, 748, 34], [792, 700, 27], [250, 760, 32], [1104, 764, 34]];
// How high the ground is at (x, y).
function bumpV1(x, y) {
  let b = 0;
  for (let i = 0; i < 4; i++) b += 6 * Math.exp(-(((y - ridgeV1(i, x)) / 7) ** 2));
  for (const [hx, hy, w, h] of HUMPS_V1) b += h * Math.exp(-(((x - hx) / w) ** 2) - (((y - hy) / 18) ** 2));
  return b;
}
// Where the shadow falls of a point h high above the ground at (x, y): along
// and down by the height; and where the ground is raised, sooner and higher.
function castV1(x, y, h) {
  const gx = x + h * SUN_V1.along, gy = y + h * SUN_V1.down, b = bumpV1(gx, gy);
  return `${f(gx - b * SUN_V1.along)} ${f(gy - b * (1 + SUN_V1.down))}`;
}
// The coach's outline, in its own measure, as loops of [x, height]. turn: how
// far round the wheels have gone (degrees); dist: for the horse's legs.
function outlineV1(turn, dist, go) {
  const ring = (cx, cy, r, back) => Array.from({ length: 27 }, (_, i) => { const a = (back ? -1 : 1) * i / 26 * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const bar = (x0, y0, x1, y1, w) => { const l = Math.hypot(x1 - x0, y1 - y0) || 1, a = -(y1 - y0) / l * w / 2, b = (x1 - x0) / l * w / 2; return [[x0 + a, y0 + b], [x1 + a, y1 + b], [x1 - a, y1 - b], [x0 - a, y0 - b]]; };
  const H = (x, y) => [250 + x * .9, y * .9];
  const list = [
    // the body, the roof and the crown on it
    [[-84, 82], [-91, 120], [-84, 152], [-62, 172], [-60, 185], [-30, 185], [-36, 216], [-18, 200], [0, 222], [18, 200], [36, 216], [30, 185], [60, 185], [62, 172], [84, 152], [91, 120], [84, 82], [0, 72]],
    bar(-70, 40, 70, 32, 8), bar(-58, 180, -58, 254, 5), bar(58, 180, 58, 254, 5), [[-58, 254], [-24, 243], [-58, 232]], [[58, 254], [92, 243], [58, 232]],
    // the coachman, his seat and his feet
    bar(84, 90, 152, 124, 16), [[120, 122], [116, 160], [122, 176], [150, 176], [156, 160], [152, 122]], ring(136, 190, 15), bar(140, 126, 168, 104, 12),
    // the horse, the shafts, and his legs
    [H(-44, 52), H(-46, 74), H(-20, 88), H(10, 88), H(40, 86), H(60, 112), H(76, 128), H(90, 127), H(104, 108), H(98, 101), H(84, 104), H(64, 78), H(56, 52), H(0, 42)], bar(98, 46, 306, 60, 5),
    bar(H(-44, 66)[0], H(0, 66)[1], H(-60, 38)[0], H(0, 38)[1], 7)
  ];
  for (const [x, stand, part] of LEGS_V1) {
    const a = (dist / 104 + part) * Math.PI * 2, lift = Math.max(0, Math.sin(a)) * go, hx = x + stand * (1 - go) + Math.cos(a) * 24 * go;
    list.push(bar(H(x, 0)[0], H(0, 52)[1], H(hx, 0)[0], H(0, 2 + lift * 15)[1], 7));
  }
  const wheels = [[-70, 40, 40, 6], [70, 32, 32, 5]].map(([cx, cy, r, n]) => {
    const parts = [ring(cx, cy, r), ring(cx, cy, r * .8, true)];
    for (let i = 0; i < n; i++) { const a = (i / n * 180 - turn) * Math.PI / 180; parts.push(bar(cx - Math.cos(a) * r * .9, cy - Math.sin(a) * r * .9, cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9, 3.6)); }
    return parts;
  });
  return { list, wheels };
}
// The whole shadow, as the drawing instructions of one shape, for the coach
// standing at x with its body lifted by up.
function shadowV1(x, turn = 0, dist = 0, go = 0, up = 0) {
  const { y, k } = COACH_V1, O = outlineV1(turn, dist, go);
  const loop = pts => {
    let d = '';
    pts.forEach((p, i) => {
      // a long edge is taken in short steps, so that it can bend
      const q = pts[(i + 1) % pts.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 7));
      for (let j = 0; j < n; j++) { const u = j / n, h = p[1] + (q[1] - p[1]) * u; d += (d ? 'L' : 'M') + castV1(x + k * (p[0] + (q[0] - p[0]) * u), y, k * h + (h > 80 ? up : 0)); }
    });
    return d + 'Z';
  };
  return O.list.map(loop).join('') + O.wheels.map(w => w.map(loop).join('')).join('');
}
// The shadow of something small and still: a stump or a post.
function shadowOfV1(x, y, w, h) {
  const pts = [];
  for (let i = 0; i <= 8; i++) pts.push([x - w, h * i / 8]);
  for (let i = 8; i >= 0; i--) pts.push([x + w, h * i / 8]);
  return 'M' + pts.map(([px, ph]) => castV1(px, y, ph)).join('L') + 'Z';
}
const SHADE_V1 = '#3a2440';

/* ---------- the page ---------- */

// Page 1: “At sunset, on the last stretch of road, the king grew quiet.”
// The sun is going down behind the coach and its shadow lies long across the
// ploughed field in front of it, bending over ridges and stumps. Ahead the
// road goes out of the picture, round, and back along to the old lord's house
// at the foot of the bare mountain. Tap the coach: off it rolls, everybody
// inside bobbing, out of the picture and in again on the other side, its
// shadow coming in first. Tap the king's window: “hmm…”. Tap the flagpole:
// its empty rope clinks.
function p5Page1V1() {
  const r = rng(5011), C = COACH_V1;
  let s = eveningSky4() + p5PuddleSky();
  // the sun, going down behind the hills
  s += circ(150, 456, 270, 'url(#glowWarm)', 0, 'none') + circ(150, 456, 50, '#fff0bd', 0, 'none');
  for (const [x, y, w] of [[340, 156, 300], [720, 92, 230], [1030, 200, 250], [560, 270, 210], [180, 318, 180], [880, 330, 160]]) s += p5SunsetCloud(x, y, w);
  s += star4(1096, 62, 7, '#fff6d0') + star4(944, 38, 5, '#fff6d0');
  // the far hills, the bare mountain, and the far fields under it
  s += pth('M-10 478 C110 452 240 470 360 458 C460 448 540 470 640 466 C780 460 900 440 1040 452 C1110 458 1160 448 1210 452 L1210 560 L-10 560Z', '#8c7b8f', 2, '#665a6e');
  s += p5Evening(bareMountain(610, 506, 900, 384), .3);
  s += pth('M-10 486 C200 474 420 494 640 488 C840 482 1000 496 1210 488 L1210 560 L-10 560Z', '#97805e', 2, '#6e5a3e');
  s += p5FarHouse();
  const px = P5_POLE1[0], py = P5_POLE1[2];
  s += `<g data-tap="clink1" data-px="${px}" data-py="${f(py - 30)}">${rct(px - 70, f(py - 30), 140, 150, 'transparent', 0, 'none')}${p5Flagpole1()}</g>`;
  // the muddy fields, all stumps
  s += pth('M-10 512 C240 500 520 522 780 510 C940 502 1080 512 1210 506 L1210 810 L-10 810Z', '#86653f', 2.4, '#5e4426');
  for (const [y, a, b] of [[530, 560, 900], [544, 600, 960], [528, 120, 420], [542, 60, 470], [560, 0, 500]]) s += pth(`M${a} ${y + 4} Q${(a + b) / 2} ${y - 6} ${b} ${y}`, 'none', 2.4, '#6b4c2c', { opacity: .7 });
  [[250, 548, 40], [470, 536, 26], [800, 540, 30], [80, 556, 34], [700, 528, 20]].forEach(([x, y, w], i) => { s += p5Puddle(x, y, w, 5020 + i); });
  // the road going back along to the house, and the near stretch of it
  s += pth('M1210 556 C1150 553 1084 538 1062 506 L1088 506 C1106 524 1160 532 1210 535Z', '#d8b47e', 2.2, '#8a6a40');
  s += pth('M-10 578 C240 571 760 568 1210 570 L1210 634 C760 632 240 636 -10 642Z', '#d8b47e', 2.2, '#8a6a40');
  s += pth('M-10 588 C300 582 800 579 1210 581 M-10 616 C300 610 800 606 1210 608', 'none', 4, 'rgba(140,100,60,.35)', { 'stroke-linecap': 'round' });
  s += p5OldFence([[850, 566, 36, -6], [898, 565, 34, 4], [944, 564, 32, -12], [988, 563, 28, 20]]);
  for (let i = 0; i < 34; i++) {
    const t = r(), y = 518 + t * 44, x = r() * 1200, w = 7 + t * 5;
    // not on the far road, nor in front of the house
    if (x > 1000) continue;
    s += stump(x, y, w);
  }
  // the ploughed ground in front: each ridge with the low sun on its far side
  s += pth('M-10 642 C240 636 760 632 1210 634 L1210 810 L-10 810Z', '#7c5b38', 2.2, '#5e4426');
  for (let i = 0; i < 4; i++) {
    let top = '', under = '';
    for (let x = -10; x <= 1210; x += 20) { const y = ridgeV1(i, x); top += `${top ? 'L' : 'M'}${x} ${f(y - 7)}`; under += `${under ? 'L' : 'M'}${x} ${f(y + 2)}`; }
    s += pth(under, 'none', 8 + i * 2, '#66482a') + pth(top, 'none', 4 + i, '#b98a55');
  }
  for (const [x, y, w, h] of HUMPS_V1) s += pth(`M${x - w * 1.5} ${y + 9} C${x - w * .7} ${y + 4} ${x - w * .6} ${f(y - h * 1.1)} ${x} ${f(y - h * 1.1)} C${x + w * .6} ${f(y - h * 1.1)} ${x + w * .7} ${y + 4} ${x + w * 1.5} ${y + 9}Z`, '#8d6840', 0, 'none') + pth(`M${x - w * .9} ${y - 2} C${f(x - w * .5)} ${f(y - h * 1.15)} ${f(x - w * .2)} ${f(y - h * 1.15)} ${f(x + w * .3)} ${f(y - h)}`, 'none', 3.4, '#c99a62');
  // the long shadows: first of the stumps, then of the coach; then the stumps
  // themselves, with the coach's shadow climbing over them
  s += `<defs><path id="shadeV1" d="${shadowV1(C.x)}"/></defs>`;
  s += g('', STUMPS_V1.map(([x, y, w]) => pth(shadowOfV1(x, y - 2, w * .9, w * .9), SHADE_V1, 0, 'none')).join('') + '<use href="#shadeV1"/>', { opacity: .5, fill: SHADE_V1 });
  STUMPS_V1.forEach(([x, y, w], i) => {
    const h = w * .9, up = (q) => `translate(${f(-h * q * SUN_V1.along)},${f(-h * q * (1 + SUN_V1.down))})`;
    s += stump(x, y, w) + `<clipPath id="stV1a${i}"><path d="M${f(x - w)} ${f(y)} L${f(x - w * .86)} ${f(y - h)} L${f(x + w * .86)} ${f(y - h)} L${f(x + w)} ${f(y)}Z"/></clipPath><clipPath id="stV1b${i}"><ellipse cx="${x}" cy="${f(y - h)}" rx="${f(w * .86)}" ry="${f(w * .3)}"/></clipPath>` +
      `<g opacity=".5" fill="${SHADE_V1}"><g clip-path="url(#stV1a${i})"><use href="#shadeV1" transform="${up(.5)}"/></g><g clip-path="url(#stV1b${i})"><use href="#shadeV1" transform="${up(1)}"/></g></g>`;
  });
  // stones in the road, for the wheels to bump over
  for (const [x, w] of STONES_V1) s += pth(`M${x - w} ${C.y + 3} C${x - w} ${C.y - w * .7} ${x - w * .3} ${f(C.y - w)} ${x + w * .2} ${f(C.y - w * .9)} C${x + w * .9} ${f(C.y - w * .7)} ${x + w} ${C.y} ${x + w} ${C.y + 3}Z`, '#a8957a', 1.8, '#5e4a34');
  // the coach
  s += `<g data-tap="rollV1" data-px="270" data-py="330"><g class="coachV1" transform="translate(${C.x},${C.y}) scale(${C.k})">${rct(-112, -262, 230, 262, 'transparent', 0, 'none') + rct(118, -222, 240, 222, 'transparent', 0, 'none') + coachPartsV1()}</g></g>`;
  // the king's own window
  s += `<g class="kingTapV1" data-tap="hmmV1" data-px="${f(C.x + 35 * C.k)}" data-py="${f(C.y - 136 * C.k)}">${rct(f(C.x + 7 * C.k), f(C.y - 163 * C.k), f(58 * C.k), f(54 * C.k), 'transparent', 0, 'none')}</g>`;
  // the grass in the corners
  return s + longGrass(40, 806, 200, 60, 5012, '#7a7a3a') + longGrass(960, 806, 110, 40, 5013, '#7a7a3a');
}
// The stones in the road: where, and how big.
const STONES_V1 = [[870, 11], [1100, 9], [76, 10]];

/* ---------- what a tap on the coach does ---------- */

// Tap the coach: it rolls off along the road, out of the picture on the right
// and in again on the left, and stops where it began. Over each stone it
// gives a jolt, and everybody inside hops in their seat.
function tapRollV1(c) {
  const svg = c.svg, C = COACH_V1, q = a => svg.querySelector(a), ms = 6000;
  const coach = q('.coachV1'), body = q('.bodyV1'), lamps = q('.lampsV1'), horse = q('.horseV1'), shade = q('#shadeV1');
  const wheels = coach.querySelectorAll('.wheel'), bobs = coach.querySelectorAll('.bobV1'), flags = coach.querySelectorAll('.flag31');
  // it goes out at OUT and comes in at IN: far enough off for its shadow too
  const OUT = 1370, IN = -700, LONG = OUT - C.x + C.x - IN;
  // getting up speed for the first part of the time, and slowing for the last
  const ramp = .2, far = u => (u < ramp ? u * u / (2 * ramp) : u > 1 - ramp ? 1 - ramp - (1 - u) * (1 - u) / (2 * ramp) : u - ramp / 2) / (1 - ramp);
  const fast = u => Math.min(1, u / ramp, (1 - u) / ramp);
  const put = (x, dist, go) => {
    // how each stone has shaken the coach: a jolt, and then less and less
    let jolt = 0, tip = 0;
    const rise = [0, 0];
    for (const [sx, w] of STONES_V1) for (const [wheel, k] of [[-70, 1], [70, -1]]) {
      const d = x + wheel * C.k - sx;
      // the wheel itself goes up over the stone and down again
      rise[k < 0 ? 1 : 0] += w / C.k * Math.max(0, 1 - (d / 30) ** 2);
      if (d > -12) { const j = w * Math.exp(-Math.max(0, d) / 70) * Math.cos(d / 24) * Math.min(1, (d + 12) / 12); jolt += j * .75; tip += j * k * .16; }
    }
    jolt = (jolt + 1.2 * Math.abs(Math.sin(dist / 50))) * go;
    coach.setAttribute('transform', `translate(${f(x)},${C.y}) scale(${C.k})`);
    const lift = `translate(0,${f(-jolt)}) rotate(${f(tip * go)} 0 -40)`;
    body.setAttribute('transform', lift); lamps.setAttribute('transform', lift);
    bobs.forEach((b, i) => b.setAttribute('transform', `translate(0,${f(-Math.min(8, jolt * .8 + 2.4 * go * Math.abs(Math.sin(dist / 34 + i * 1.1))))})`));
    const turn = dist / C.k;
    [40, 32].forEach((r, i) => { wheels[i].style.transform = `translate(0,${f(-rise[i])}px) rotate(${f(turn / r * 57.3)}deg)`; });
    flags.forEach((e, i) => { e.style.transform = `scaleX(${f(1 - .22 * go * (1 + Math.sin(dist / 17 + i)))}) skewY(${f(8 * go * Math.sin(dist / 21 + i))}deg)`; });
    horse.setAttribute('transform', `translate(0,${f(-2.6 * go * Math.abs(Math.sin(dist / 42)))})`);
    legsV1(svg, turn / .9, go);
    shade.setAttribute('d', shadowV1(x, turn / 40 * 57.3, turn / .9, go, jolt * C.k));
  };
  let bumped = false;
  sceneV0(c, ms, t => {
    const u = t / ms, dist = LONG * far(u), x = dist < OUT - C.x ? C.x + dist : IN + dist - (OUT - C.x);
    put(x, dist, fast(u));
    // their faces while it bumps
    const now = STONES_V1.some(([sx]) => x + 70 * C.k > sx && x - 70 * C.k < sx + 150);
    if (now !== bumped) { bumped = now; pickV0(svg, 'kingV1', now ? 'oop' : 'quiet'); pickV0(svg, 'twoV1', now ? 'oop' : 'quiet'); }
  }, [
    [250, () => c.pop(600, 226, 'giddy-up!', 40), true]
  ], () => {
    put(C.x, 0, 0);
    wheels.forEach(w => { w.style.transform = ''; }); flags.forEach(e => { e.style.transform = ''; });
    pickV0(svg, 'kingV1', 'quiet'); pickV0(svg, 'twoV1', 'quiet');
  }, 0);
}
// Tap the king's window: “hmm…” He looks about, puzzled.
function tapHmmV1(c) {
  const svg = c.svg, king = svg.querySelector('.bobV1[data-who="king"]');
  sceneV0(c, 2600, t => { king.setAttribute('transform', `rotate(${f(trackV0(t, [[0, 0], [300, -7], [1100, -7], [1500, 6], [2100, 6], [2500, 0]]))} 35 -116)`); }, [
    [60, () => { pickV0(svg, 'kingV1', 'hmm'); c.pop(390, 290, 'hmm…', 44); }, true]
  ], () => { king.setAttribute('transform', ''); pickV0(svg, 'kingV1', 'quiet'); }, 400);
}
