/* ---------- page 31 ---------- */
// Page 31: “Very good,” said Boots, climbing down, “but I bet you can’t turn
// into something tiny, like a mouse.”
// The same room, a little closer. Boots hangs near the top of the curtain by
// one paw, looking at the claws of the other. Tap him and he slides all the
// way down, riiiip, a strip of curtain curling away above him; he lands, dusts
// himself off and looks at his claws; and then the curtain mends itself, zip,
// and takes him back up with it. The lion, who has just given the best roar of
// his life, follows him with his eyes, more and more offended. Tap the lion
// and he thinks about it: “Tiny?!” He counts on his claws, and scratches his
// mane.
// VIEW: where the room is in the picture. CUT: the rip, from y = top to
// wherever his claws have got to. The paw he hangs by is always at CUT.x.
const VIEW_N31 = { x: 60, y: -13, k: 1.3 };
const CUT_N31 = { x: 206, top: 86, start: 132, floor: 470, hem: 744, w: 17 };
const BOOTS_N31 = 1.94;
const LION_N31 = { x: 1228, y: 992, k: 1.95, head: [846, 348] };
const CLOTH_N31 = { fill: '#4f7c86', fold: '#386069', back: '#6d9aa3' };

// The ways he stands once he is down: brushing one shoulder, brushing his
// front, and leaning on the curtain to look at his claws.
BOOTS_POSES.dustaN31 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], [-35, -76], [-4, -84]], [[16, -98], [34, -82], [25, -62]]], head: [0, -127, 5] });
BOOTS_POSES.dustbN31 = Object.assign({}, BOOTS_POSES.stand, { arms: [[[-16, -98], [-34, -78], [-22, -62]], [[16, -98], [35, -74], [4, -70]]], head: [0, -127, -4] });
BOOTS_POSES.leanN31 = Object.assign({}, BOOTS_POSES.stand, {
  arms: [[[-16, -98], [-38, -82], [-44, -108]], [[16, -98], [31, -124], [26, -156]]], head: [-7, -128, -9],
  legs: [[[10, -56], [7, -33], [-5, -11]], [[-10, -56], [-9, -33], [-15, -10]]]
});
const clawsOutN31 = pth('M-51 -113 l-3 -6 M-46.5 -116 l-1 -7 M-41 -115.5 l1.5 -6.6 M-37 -112 l4 -5', 'none', 1.5);

// The edge of the rip, a little ragged: how far out it is at height y.
const raggedN31 = (y, side) => CUT_N31.w + 3.2 * Math.sin(y * .31 + side) + 2.4 * Math.sin(y * .83 + side * 2);
function cutShapeN31(to) {
  const { x, top } = CUT_N31, L = [], R = [];
  for (let y = top; y < to; y += 9) { const thin = Math.min(1, (to - y) / 30, (y - top + 8) / 16); L.push([x - raggedN31(y, 1) * thin, y]); R.unshift([x + raggedN31(y, 2) * thin, y]); }
  return `M${L.concat([[x, to]], R).map(pt).join(' L')}Z`;
}
// The strip that has come away: fixed at the bottom of the rip, and curling up
// at its loose end like a wood shaving. lean is how far over it has fallen:
// 0 standing up above him, 1 lying on the floor.
function stripN31(to, lean) {
  const long = to - CUT_N31.top;
  if (long < 4) return '';
  // the first part runs straight; all the rest is rolled up at the end
  const straight = Math.min(long * .6, mixN30(165, 104, lean)), roll = long - straight, r1 = 10 + Math.sqrt(roll) * 1.5;
  let x = CUT_N31.x, y = to, a = -1.45 + 1.3 * lean, pts = [[x, y]];
  const n1 = 8;
  for (let i = 0; i < n1; i++) { a += (.07 - .03 * lean) * Math.min(1, long / 80); x += Math.cos(a) * straight / n1; y += Math.sin(a) * straight / n1; pts.push([x, y]); }
  // rolling up, tighter and tighter (over to the right as it stands, back over
  // itself as it lies)
  const turns = Math.min(2.4, .35 + long / 190), steps = Math.ceil(turns * 14), way = lean > .5 ? -1 : 1;
  for (let i = 0; i < steps; i++) { const r = r1 * (1 - .68 * i / steps), da = turns * Math.PI * 2 / steps; a += way * da; x += Math.cos(a) * r * da; y += Math.sin(a) * r * da; pts.push([x, y]); }
  const d = smooth(pts), w = 20;
  return pth(d, 'none', w + 5, INK) + pth(d, 'none', w, CLOTH_N31.back) + pth(d, 'none', 2, CLOTH_N31.fold, { opacity: .8 });
}
// The curtain he comes down: loose since the roar, and hanging to the floor.
function curtainN31() {
  const y0 = CUT_N31.top - 8, y1 = CUT_N31.hem + 12;
  let d = `M128 ${y0} L302 ${y0} C306 250 300 480 312 ${y1}`;
  for (let i = 0; i < 6; i++) d += ' q-16 14 -32 0';
  let s = pth(d + ` C126 500 130 260 128 ${y0}Z`, CLOTH_N31.fill, 3);
  for (const [a, b] of [[152, 146], [176, 172], [240, 244], [262, 268], [284, 292]]) s += pth(`M${a} ${y0 + 4} C${a + 4} 260 ${b - 5} 480 ${b} ${y1 - 4}`, 'none', 2.4, CLOTH_N31.fold);
  return s;
}

// The lion's face without its eyes, which are drawn on their own so that they
// can follow Boots about, and with his bottom lip stuck out.
function lionFaceN31() {
  const h = lionHead({ mouth: 'hmph', eyes: 'aside' }), eye = ell(-34, -38, 15, 14, '#f6ecc0', 2.6);
  return h.slice(0, h.indexOf(eye)) + `<g class="pout_N31"></g><g class="eyes_N31">${lionEyesN31([1, -.37], .04, '')}</g></g>`;
}
// look: [x, y] from -1 to 1 (x is the other way round: he is drawn facing
// right, and turned over). hurt: how offended he is, 0 to 1. mood: 'think' looks
// up, with one brow raised.
function lionEyesN31([lx, ly], hurt, mood) {
  let s = '';
  for (const k of [-1, 1]) {
    const x = k * 34, y = -38, big = 1 + .16 * hurt;
    s += ell(x, y, 15 * big, 14 * big, '#f6ecc0', 2.6) + circ(x + lx * 7.5, y + ly * 6.5, 6, INK, 0, 'none') + circ(x + lx * 7.5 + 2, y + ly * 6.5 - 2, 1.9, '#fff', 0, 'none');
    // heavy lids at first, and wide-awake eyes by the end
    const low = -6 - 12 * hurt - (mood ? 7 : 0);
    if (low > -17) s += pth(`M${f(x - 17 * big)} ${y} Q${x} ${f(y - 21 * big)} ${f(x + 17 * big)} ${y} Q${x} ${f(y + low)} ${f(x - 17 * big)} ${y}Z`, LION.fur, 2.2);
  }
  // brows: haughty to begin with, then right down in the middle
  const inn = 16 * hurt, q = (a, b) => f(a + (b - a) * hurt);
  if (mood) s += pth('M-56 -62 Q-34 -66 -14 -56 M14 -74 Q36 -92 58 -74', 'none', 7.5, SELLER_INK);
  else s += pth(`M${q(-54, -60)} ${q(-64, -66)} Q-34 ${q(-72, -66)} -14 ${f(-62 + inn)} M14 ${f(-66 + inn)} Q36 ${q(-82, -68)} ${q(56, 60)} ${q(-68, -68)}`, 'none', 7.5, SELLER_INK);
  return s;
}
const lionPoutN31 = hurt => hurt < .05 ? '' : pth(`M${f(-17 - 5 * hurt)} ${f(56 - hurt)} Q0 ${f(48 - hurt)} ${f(17 + 5 * hurt)} ${f(56 - hurt)} Q${f(16 + 3 * hurt)} ${f(60 + 12 * hurt)} 0 ${f(60 + 12 * hurt)} Q${f(-16 - 3 * hurt)} ${f(60 + 12 * hurt)} ${f(-17 - 5 * hurt)} ${f(56 - hurt)}Z`, '#b5706a', 3) + pth(`M-9 ${f(58 + 5 * hurt)} q9 -4 18 0`, 'none', 1.8, '#8a4c48');

// His near front paw, held up with its soft side to us, for counting on. Its
// middle is at 0,0. n: how many claws are out.
function countPawN31(n) {
  const F = LION.fur, P = LION.nose;
  let s = '';
  [[-62, -40, -32], [-24, -70, -10], [24, -70, 10], [62, -40, 32]].forEach(([x, y, a], i) => {
    if (i < n) s += g(`translate(${x},${y}) rotate(${a})`, pth('M-10 -24 C-9 -46 -2 -60 10 -66 C12 -48 12 -36 10 -22Z', '#fbf6e6', 2.8));
    s += g(`translate(${x},${y}) rotate(${a})`, ell(0, 0, 27, 34, F, 3) + ell(0, -2, 15, 19, P, 2));
  });
  s += pth('M-74 6 C-80 -34 -40 -56 0 -54 C40 -56 80 -34 74 6 C72 48 42 66 0 66 C-42 66 -72 48 -74 6Z', F, 3);
  return s + pth('M-38 20 C-42 -4 -22 -24 0 -24 C22 -24 42 -4 38 20 C34 40 14 34 0 34 C-14 34 -34 40 -38 20Z', P, 2.4);
}

// What Boots, the curtain and the lion look like t seconds after the tap. At
// t = null, as they are drawn on the page.
const STEPS_N31 = { slide: .25, land: 2.1, hem: 2.4, dust: 2.6, claws: 3.75, zip: 5.1, top: 5.6, end: 6.3 };
function slideN31(t) {
  const C = CUT_N31, T = STEPS_N31;
  const rest = { cut: C.start, paw: C.start, lean: 0, pose: 'hang', turn: 0, squash: 1, hurt: .04, shake: 0 };
  if (t === null) return rest;
  const o = Object.assign({}, rest);
  // down, at the same steady pace all the way, as if on a stair
  const down = Math.max(0, Math.min(1, (t - T.slide) / (T.land - T.slide))), up = easeN30(t, T.zip, T.top) ;
  const fall = down < .12 ? down * down / .24 / .94 : (down - .06) / .94;
  o.paw = mixN30(C.start, C.floor, fall);
  o.cut = t < T.land ? o.paw : mixN30(C.floor, C.hem, easeN30(t, T.land, T.hem));
  o.lean = easeN30(t, T.hem - .2, T.hem + .35);
  if (t >= T.land) { o.pose = t < T.dust ? 'lean' : t < T.claws ? (Math.floor((t - T.dust) / .19) % 2 ? 'dusta' : 'dustb') : 'lean'; o.squash = 1 - .09 * Math.exp(-7 * (t - T.land)) * Math.cos((t - T.land) * 20); }
  if (t >= T.zip) {
    o.cut = mixN30(C.hem, C.start, up);
    o.lean = 1 - easeN30(t, T.zip, T.zip + .16);
    o.paw = Math.min(C.floor, o.cut);
    if (o.paw < C.floor) o.pose = 'hang';
    const a = t - T.top;
    if (a > 0) { const s = Math.exp(-4 * a) * (1 - easeN30(t, T.end - .2, T.end)); o.turn = -9 * s * Math.sin(a * 13); o.paw -= 16 * s * Math.sin(a * 11); o.cut = Math.max(C.start, o.cut); }
  }
  if (o.pose === 'hang' && t < T.land) o.turn = 2.4 * Math.sin(t * 9) * down;
  o.shake = (t > T.slide && t < T.hem ? 1 : 0) * 1.6 * Math.sin(t * 60);
  o.hurt = .04 + .96 * easeN30(t, .5, 3.4) * (1 - easeN30(t, T.end - .6, T.end));
  return o;
}
function poseN31(pg, t) {
  const o = slideN31(t), C = CUT_N31, one = sel => pg.querySelector(sel), B = BOOTS_N31;
  one('.holeN31').setAttribute('d', 'M90 40 H360 V800 H90Z ' + cutShapeN31(o.cut));
  one('.cutedge_N31').setAttribute('d', cutShapeN31(o.cut));
  one('.stripN31').innerHTML = stripN31(o.cut, o.lean);
  one('.clothN31').setAttribute('transform', `translate(${f(o.shake)},0)`);
  // Boots hangs from his paw, which is at (26, -156) in his own drawing
  const feet = o.paw + 156 * B, x = C.x - 26 * B;
  one('.bootsN31').setAttribute('transform', `translate(${f(x)},${f(feet)}) rotate(${f(o.turn)} ${f(26 * B)} ${f(-156 * B)}) scale(${B},${(B * o.squash).toFixed(3)})`);
  for (const p of ['hang', 'dusta', 'dustb', 'lean']) one('.b_' + p + 'N31').style.visibility = p === o.pose ? 'visible' : 'hidden';
  one('.shadowN31').style.opacity = f(Math.max(.15, Math.min(1, (feet - 500) / 270)));
  // the lion looks at Boots's face, and his own face goes down after him
  const L = LION_N31, low = (feet - 128 * B - 190) / 340;
  lionLooksN31(pg, [1, Math.max(-1, Math.min(1, -.35 + 1.25 * low))], o.hurt, '', t === null ? 0 : low, t || 0);
}
function lionLooksN31(pg, look, hurt, mood, low, t) {
  const head = pg.querySelector('.lionN31 .lionhead'), key = [look.map(v => v.toFixed(2)), hurt.toFixed(2), mood].join();
  if (head.keyN31 !== key) {
    head.keyN31 = key;
    head.querySelector('.eyes_N31').innerHTML = fineLines(lionEyesN31(look, hurt, mood), .68);
    head.querySelector('.pout_N31').innerHTML = fineLines(lionPoutN31(mood ? 0 : hurt), .68);
  }
  const huff = hurt > .8 ? 1.2 * Math.sin(t * 26) * (hurt - .8) * 5 : 0;
  head.setAttribute('transform', `translate(${f(12 * hurt + 4 * low)},${f(46 * low)}) rotate(${f((mood ? 9 : 7) + 9 * low + huff)}) scale(${(1 + .05 * hurt).toFixed(3)})`);
}

function pTinyN31() {
  const V = VIEW_N31, C = CUT_N31, L = LION_N31, B = BOOTS_N31;
  // the room, without its left-hand curtain
  const was = longCurtains(false, false), part = was.split('<g class="fall4">');
  let room = longRoom({ light: 'clear', noTable: true, noPortrait: true }).replace(was, () => part[0] + '<g class="fall4">' + part[2]);
  let s = g(`translate(${V.x},${V.y}) scale(${V.k})`, fineLines(room, .82));
  // the curtain, with a real hole in it where he has been
  s += `<clipPath id="ripN31"><path class="holeN31" clip-rule="evenodd" d="M90 40 H360 V800 H90Z ${cutShapeN31(C.start)}"/></clipPath>`;
  let rings = '';
  for (let i = 0; i < 6; i++) rings += circ(138 + i * 31, 78, 13, 'none', 6, INK) + circ(138 + i * 31, 78, 13, 'none', 3.2, '#d9b25a');
  s += `<g class="clothN31"><g clip-path="url(#ripN31)">${curtainN31()}</g>${pth(cutShapeN31(C.start), 'none', 2.4, INK, { class: 'cutedge_N31' })}</g>${rings}`;
  // the lion
  const lion31 = lion({ mouth: 'hmph', eyes: 'aside' }), face = lionHead({ mouth: 'hmph', eyes: 'aside' });
  s += `<g data-tap="tiny_N31" data-px="846" data-py="100"><g class="lionN31">${g(`translate(${L.x},${L.y}) scale(${-L.k},${L.k})`, fineLines(lion31.replace(face, lionFaceN31).replace('<g class="lionhead">', '<g class="lionhead" transform="rotate(7)">'), .7))}</g></g>`;
  s += '<g class="pawN31" style="pointer-events:none"></g>';
  // Boots and the strip
  s += `<g class="stripN31">${stripN31(C.start, 0)}</g>`;
  s += `<g class="shadowN31" style="opacity:.15">${ell(C.x - 26 * B, 774, 84, 10, 'rgba(30,20,10,.35)', 0, 'none')}</g>`;
  const fig = (name, svg, seen) => `<g class="b_${name}N31" style="visibility:${seen ? 'visible' : 'hidden'}">${fineLines(svg, .76)}</g>`, smug = { eyes: 'smug' };
  s += `<g class="bootsN31" style="pointer-events:none" transform="translate(${f(C.x - 26 * B)},${f(C.start + 156 * B)}) scale(${B})">`;
  s += fig('hang', bootsUp('dangle4', { eyes: 'smug', talk: true }) + clawsOutN31, true) + fig('dusta', bootsUp('dustaN31', smug)) + fig('dustb', bootsUp('dustbN31', smug)) + fig('lean', bootsUp('leanN31', smug) + clawsOutN31) + '</g>';
  return s + rct(50, 90, 282, 690, 'transparent', 0, 'none', { 'data-tap': 'slide_N31', 'data-px': 200, 'data-py': 200 });
}

/* ---- the taps ---- */
function runN31(c, end, frame, rest) {
  const pg = c.pg, t0 = performance.now();
  pg.busyN31 = true;
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t < end) { frame(t); requestAnimationFrame(step); return; }
    rest();
    pg.busyN31 = false;
  };
  step();
}
function startN31(c) { poseN31(c.pg, null); }
function tapSlideN31(c) {
  const pg = c.pg, T = STEPS_N31;
  if (pg.busyN31) return;
  if (reduceMotion.matches) {
    // no sliding: he is down, and then he is up again
    pg.busyN31 = true;
    c.pop(420, 300, 'riiiip!', 60);
    poseN31(pg, 4.5);
    c.later(() => { poseN31(pg, null); pg.busyN31 = false; }, 3000);
    return;
  }
  c.pop(420, 250, 'riiiii…', 54, T.slide * 1000 + 100);
  c.pop(420, 420, '…iiiii…', 62, T.slide * 1000 + 700);
  c.pop(420, 590, '…IIIP!', 76, T.slide * 1000 + 1300);
  for (const ms of [0, 380, 760]) c.later(() => c.sparks(160, 590, 5, ['#e6dcc4', '#cfc2a4'], 60, 2), T.dust * 1000 + ms);
  c.pop(92, 520, '✦', 54, T.claws * 1000 + 250);
  c.pop(800, 740, 'HARRUMPH!', 70, 3300);
  c.pop(420, 400, 'zzzip!', 70, T.zip * 1000);
  runN31(c, T.end, t => poseN31(pg, t), () => poseN31(pg, null));
}

// Tap the lion: “Tiny?!” One claw, two, three, four… he has no idea how tiny
// that is, and has to scratch his mane. Where his paw is, t seconds in:
// [x, y, turned by].
function pawAtN31(t) {
  const under = [560, 980, 0], count = [566, 560, -4], mane = [560, 316, 62];
  const mix = (a, b, u) => a.map((v, i) => mixN30(v, b[i], u));
  if (t < 3.2) return mix(under, count, easeN30(t, .5, 1));
  if (t < 4.9) { const p = mix(count, mane, easeN30(t, 3.2, 3.6)), s = easeN30(t, 3.55, 3.65) * (1 - easeN30(t, 4.75, 4.85)) * Math.sin(t * 34); return [p[0] + 15 * s, p[1] + 9 * s, p[2] + 8 * s]; }
  return mix(mane, under, easeN30(t, 4.9, 5.5));
}
function thinkN31(pg, t) {
  const box = pg.querySelector('.pawN31');
  if (t === null) { box.innerHTML = ''; poseN31(pg, null); return; }
  const claws = t < 1.15 ? 0 : t > 3.2 ? 4 : Math.min(4, 1 + Math.floor((t - 1.15) / .45));
  const scratching = t > 3.3 && t < 4.9, [x, y, turn] = pawAtN31(t), F = LION.fur;
  // the leg comes up from his own shoulder, below the picture, behind the paw
  const d = `M690 960 Q${f(x + 96)} ${f(mixN30(y, 960, .5))} ${f(x + 6)} ${f(y + 34)}`;
  box.innerHTML = t > .45 && t < 5.6 ? pth(d, 'none', 107, INK, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 100, F, { 'stroke-linecap': 'butt' }) + g(`translate(${f(x)},${f(y)}) rotate(${f(turn)}) scale(.92)`, countPawN31(claws)) : '';
  const shock = easeN30(t, 0, .15) * (1 - easeN30(t, .6, .9));
  if (t < .85) lionLooksN31(pg, [1, -.1], .04 + .96 * shock, '', -.1 * shock, t);
  else if (t < 3.3) lionLooksN31(pg, [.9, .8], .3, 'think', .1, t);
  else lionLooksN31(pg, [-.5 - .3 * Math.sin(t * 3), -.9], .3, 'think', scratching ? -.1 + .05 * Math.sin(t * 34) : 0, t);
}
function tapTinyN31(c) {
  const pg = c.pg;
  if (pg.busyN31) return;
  c.pop(800, 720, 'Tiny?!', 92);
  if (reduceMotion.matches) return;
  [[452, 492], [528, 430], [614, 430], [690, 488]].forEach(([x, y], i) => c.pop(x, y, i + 1, 54, 1150 + i * 450));
  c.pop(420, 190, 'scritch, scritch', 44, 3600);
  c.pop(830, 730, 'hmmm…', 64, 4000);
  runN31(c, 5.7, t => thinkN31(pg, t), () => thinkN31(pg, null));
}
const TAPS_N31 = { slide_N31: tapSlideN31, tiny_N31: tapTinyN31 };
