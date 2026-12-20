/* =====================================================================
   PART SIX · PAGES 10 AND 11: THE PRINCESS VISITS, AND THE FIRST SAPLINGS
   ===================================================================== */

/* ---------- page 10: to check on the mountain, she said ---------- */
// At the manor's gate, mended now, on a summer afternoon. The princess's
// carriage has pulled up on the road; she steps down and looks straight at
// the prince, who has put on his cape (and has hay in his hair) and holds
// out his hand to her. Up on his box the coachman points up at the
// mountain, in flower behind them all. Nobody looks. Boots stands on the gatepost.
const COACH610 = { x: 230, y: 712, k: 1.8 };
const GATE610 = { x: 1004, y: 640, k: .86 };
const PRINCESS610 = { x: 206, y: 744, k: .92 }, PRINCE610 = { x: 352, y: 752, k: .93 };
// The gate, mended: Part Four's open gate, with its broken left-hand leaf
// hung back straight on new hinges.
function mendedGate610(reach) {
  return manorGate({ open: true, reach }).replace('rotate(13)', 'rotate(0)');
}
// The coachman on his box, as Part Three draws him (coachman()), but
// pointing up at the mountain with one hand, the reins and whip in the other.
// Coach units. Gives back [drawing, where his rein hand is].
function coachman610() {
  const sp = GUARD, sc = .5, x = 136, waist = -128;
  const r = sp.headR, shY = -sp.H + r * 1.15 + r * .92 + sp.H * .03, waistY = shY + sp.H * sp.torso;
  const ty = waist - waistY * sc;
  const whip = ln(0, 14, 10, -100, '#5a3a22', 3.4) + pth('M10 -100 C36 -126 66 -108 58 -70', 'none', 1.8, INK);
  const body = g(`translate(${x},${f(ty)}) scale(${sc})`, person(sp, { face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'O' }, arms: { L: 'hold', R: 'pointUp6' }, held: { L: whip } }));
  let s = pth('M150 -112 L178 -100 L178 -95 L150 -105Z', '#7a4a2a', 1.6);
  s += `<clipPath id="cw610"><rect x="${x - 80}" y="-330" width="160" height="${330 + waist + 4}"/></clipPath><g clip-path="url(#cw610)">${body}</g>`;
  s += limb(`M${x - 2} ${waist - 1} L${x + 24} ${waist + 1} L${x + 30} -104`, 10, sp.pants) + ell(x + 33, -102, 8, 3.8, sp.shoes, 1.6);
  const sy = shY + sp.H * .03, hand = [x - sp.H * .065 * sc, ty + (sy + sp.H * .2) * sc];
  return [s, hand];
}
// Two ribbons tied at the back of the princess's circlet, streaming out
// behind her (to the left). In her own units (feet at 0,0).
function ribbons610() {
  const sp = PRINCESS, r = sp.headR, cy = -sp.H + r * 1.15, ax = -r * .82, ay = cy - r * .55;
  const rib = (dx, dy, w) => pth(`M${f(ax)} ${f(ay)} C${f(ax - r * .8)} ${f(ay + r * .2)} ${f(ax - r * 1.1 + dx)} ${f(ay + r * 1.2 + dy)} ${f(ax - r * 2 + dx)} ${f(ay + r * 1.6 + dy)} L${f(ax - r * 1.7 + dx)} ${f(ay + r * 1.9 + dy)} C${f(ax - r * 1 + dx)} ${f(ay + r * 1.5 + dy)} ${f(ax - r * .5)} ${f(ay + r * .6)} ${f(ax + w)} ${f(ay + 2)}Z`, '#e08aa6', 1.6, SEPIA);
  return `<g class="ribbons610" style="transform-origin:${f(ax)}px ${f(ay)}px">${rib(0, 0, 3) + rib(-r * .5, r * .9, 2)}</g>` + circ(ax, ay, 4, '#e08aa6', 1.4, SEPIA);
}
// Boots on the gatepost, standing, and his gag: tap him and his eyes roll
// up (hmph), he covers them with his paws, peeks between his toes (peek),
// and the paws slide back down. Each step is its own drawing, shown in
// turn by the styles (style.css, page 10).
BOOTS_POSES.cover610 = Object.assign({}, BOOTS_POSES.stand, {
  arms: [[[-16, -98], [-36, -112], [-9, -129]], [[16, -98], [36, -112], [9, -129]]]
});
BOOTS_POSES.peek610 = Object.assign({}, BOOTS_POSES.stand, {
  arms: [[[-16, -98], [-36, -110], [-15, -125], true], [[16, -98], [36, -110], [15, -125], true]]
});
BOOTS_POSES.slide610 = Object.assign({}, BOOTS_POSES.stand, {
  arms: [[[-16, -98], [-36, -96], [-22, -84]], [[16, -98], [36, -96], [22, -84]]]
});
function bootsGag610() {
  const step = (cls, pose, eyes) => `<g class="${cls}">${bootsUp(pose, { eyes })}</g>`;
  return step('st610', 'stand', 'open') + step('roll610', 'stand', 'up') + step('cover610', 'cover610', 'closed') + step('peek610', 'peek610', 'wide') + step('slide610', 'slide610', 'open');
}
// A puff of breath from the horse's nose (the snort), in horse units.
function puff610() {
  return `<g class="puff610">${circ(116, -104, 7, 'rgba(255,255,255,.9)', 1.2, '#a8a8a8') + circ(128, -110, 9, 'rgba(255,255,255,.9)', 1.2, '#a8a8a8') + circ(142, -106, 6, 'rgba(255,255,255,.9)', 1.2, '#a8a8a8')}</g>`;
}
function p6Page10() {
  const C = COACH610, G = GATE610, Pc = PRINCESS610, Pr = PRINCE610;
  let s = `<linearGradient id="sky610" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78aee0"/><stop offset=".65" stop-color="#c6e0f0"/><stop offset="1" stop-color="#eef2e0"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#sky610)', 0, 'none') + cloud(860, 90, 140) + cloud(1120, 170, 90) + cloud(110, 80, 100);
  // the mountain in flower, behind them all
  s += mountain6('flowers', { cx: 690, by: 548, w: 780 });
  // the valley, and the hills beyond it to the right
  s += pth('M-10 470 Q120 430 260 452 Q330 466 360 548 L-10 548Z', '#a4b8a0', 2, '#7a9088') + pth('M1040 548 Q1080 440 1150 436 Q1190 434 1210 444 L1210 560Z', '#a4b8a0', 2, '#7a9088');
  s += pth('M-10 536 Q300 524 640 536 Q900 546 1210 530 L1210 650 L-10 650Z', '#9cc46a', 2, '#6e9a48');
  { let hedge = '';
    for (let x = -10; x < 1220; x += 16) hedge += ell(x, 548 + Math.sin(x * .03) * 3, 12, 8, x % 32 ? '#5a8a3e' : '#4f7a36', 0, 'none');
    s += hedge; }
  // the manor's garden behind its wall: lawn and trees
  s += pth('M760 600 Q900 590 1210 596 L1210 650 L760 650Z', '#8cbc58', 0, 'none');
  s += leafyTree(1160, 604, 250, 6102, 'summer') + farTree(840, 590, 70, '#5f8a4a') + farTree(1080, 592, 60, '#5f8a4a');
  // the wall and the mended gate, open, the WELCOME sign on it, the path in
  s += pth(`M${G.x - 90} ${G.y} L${G.x + 90} ${G.y} L${G.x + 60} 600 L${G.x - 60} 600Z`, '#cdbd94', 1.6, '#9a8a64');
  s += g(`translate(${G.x},${G.y}) scale(${G.k})`, mendedGate610(1300) + g('translate(141,-82)', `<g class="welcome610">${p5WelcomeSign()}</g>`));
  // the road, and the grass verge nearest us
  s += pth('M-10 650 Q600 636 1210 652 L1210 810 L-10 810Z', '#dcc496', 2, '#a8916a');
  s += pth('M-10 790 Q300 770 600 784 Q900 796 1210 776 L1210 810 L-10 810Z', '#86b452', 2, '#5f8a3e');
  { const r = rng(6104); for (let i = 0; i < 30; i++) { const x = 10 + i * 40 + r() * 24; s += grassTuft6(x + 14, 806, 22, '#6f9e46', 6110 + i) + flowerPlant6(['daisy', 'buttercup', 'clover', 'poppy', 'cornflower'][i % 5], x, 808, 44 + r() * 20); } }
  // the carriage, pulled up at the gate, its door open and its step down;
  // the coachman on his box, and the horse (tap it: it snorts)
  const [man, hand] = coachman610();
  const handH = [(hand[0] - 250) / .9, hand[1] / .9];
  s += ell(C.x + 200 * C.k, C.y + 4, 300 * C.k, 12, 'rgba(60,40,20,.25)', 0, 'none');
  s += g(`translate(${C.x},${C.y}) scale(${C.k})`, royalCarriage({ noHorse: true, king: false, princess: false, boots: '', doorOpen: true }) + man);
  const hx = C.x + 250 * C.k, hy = C.y;
  s += `<g data-tap="horse610" data-px="${f(hx + 90 * C.k * .9)}" data-py="${f(hy - 150 * C.k * .9)}">${rct(hx - 50 * C.k, hy - 140 * C.k * .9, 160 * C.k, 140 * C.k * .9, 'transparent', 0, 'none')}` +
    g(`translate(${f(hx)},${hy}) scale(${f(C.k * .9)})`, harnessBehind() + `<g class="horse610">${coachHorse() + harnessOver(handH)}</g>` + puff610()) + '</g>';
  // the princess, stepping down, looking only at the prince (tap her: her
  // ribbons flutter)
  s += ell(Pc.x, Pc.y + 2, 46, 7, 'rgba(60,40,20,.25)', 0, 'none') + ell(Pr.x, Pr.y + 2, 46, 7, 'rgba(60,40,20,.25)', 0, 'none');
  s += `<g data-tap="ribbon610" data-px="${f(Pc.x - 40)}" data-py="${f(Pc.y - 220 * Pc.k)}">${rct(Pc.x - 70, Pc.y - 240 * Pc.k, 120, 240 * Pc.k, 'transparent', 0, 'none')}` +
    g(`translate(${Pc.x},${Pc.y}) scale(${Pc.k})`, ribbons610() + longHair4(PRINCESS, -207) + person(PRINCESS, { arms: { L: 'down', R: 'reach' }, face: { eyes: 'open', look: 1, brows: 'normal', mouth: 'talk' } }) +
      [-1, 1].map(q => circ(q * 12.4, -PRINCESS.H + PRINCESS.headR * 1.47, 6, '#e0564a', 0, 'none', { opacity: .35 })).join('')) + '</g>';
  // the prince, cape on and hay in his hair, holding out his hand
  { const r = PRINCE.headR, top = -PRINCE.H + r * .15;
    s += g(`translate(${Pr.x},${Pr.y}) scale(${Pr.k})`, person(PRINCE, { arms: { L: 'reach', R: 'down' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } }) + strawBits64(4, top - 4, 5, 6105) +
      [-1, 1].map(q => circ(q * 13, -PRINCE.H + r * 1.47, 6, '#e0564a', 0, 'none', { opacity: .3 })).join('')); }
  // Boots on the gatepost (tap him)
  { const bx = G.x - 118 * G.k, by = G.y - 200 * G.k, k = 1.12;
    s += `<g data-tap="boots610" data-px="${f(bx)}" data-py="${f(by - 150 * k)}">${rct(bx - 40 * k, by - 160 * k, 80 * k, 160 * k, 'transparent', 0, 'none')}${g(`translate(${f(bx)},${f(by)}) scale(${k})`, bootsGag610())}</g>`; }
  return s;
}
// The robin stands on the carriage's front lamp.
const ROBIN610 = [Math.round(COACH610.x + 92 * COACH610.k), Math.round(COACH610.y - 178 * COACH610.k - 22 * .85), .85, false];
function tapHorse610(c) {
  if (c.el.classList.contains('snort610')) return;
  c.once(c.el, 'snort610', 1600);
  c.pop(+c.el.dataset.px + 20, +c.el.dataset.py, 'snort!', 32, 250);
}
function tapRibbon610(c) {
  if (c.el.classList.contains('flutter610')) return;
  c.once(c.el, 'flutter610', 2200);
}
// Boots's gag: about five seconds; a tap while it plays is ignored.
function tapBoots610(c) {
  if (c.el.classList.contains('hmph610')) return;
  c.once(c.el, 'hmph610', 5000);
  const x = +c.el.dataset.px, y = +c.el.dataset.py;
  c.pop(x - 60, y, 'hmph', 32, 300);
  c.pop(x + 50, y + 10, 'peek', 30, 2900);
}

/* ---------- page 11: the first saplings near the top ---------- */
// The top meadow in late autumn, on a golden afternoon. The prince and the
// princess kneel facing each other among the last flowers and the seed
// heads, patting the soil round a little fir; a watering can beside them,
// a basket of little firs and a spade. Behind them the great wheel at the
// head of the track, and beyond the brow the valley, gold, far below.
// Boots supervises from a stump.
const CAM611 = () => { const top = slopePt6(0, L6), D = drumAt6(L6); return cam6([6, top[1] + 1.6, D[2] + 14.8], [3.4, top[1] - 1.2, top[2] - 10], 900, 600, 400); };
// Where things stand on the meadow: [X, Z] (the meadow's height is the
// top of the slope). +X is to the left in the picture. The prince kneels
// left of the little fir and the princess right of it, each an arm's
// length away, so that their hands meet at it. Boots digs (in his gag) in
// front of the fir, on the prince's side.
const FIR611 = [6.3, 38.9];
const SPOT611 = {
  fir: FIR611, prince: [FIR611[0] + .72, FIR611[1]], princess: [FIR611[0] - .68, FIR611[1]], cape: [FIR611[0] - 2.2, FIR611[1] + .7],
  can: [FIR611[0] - .5, FIR611[1] + .55], dig: [FIR611[0] + .45, FIR611[1] + .62],
  stump: [FIR611[0] + .85, FIR611[1] + 1.5], basket: [FIR611[0] + 1.35, FIR611[1] - .9], spade: [FIR611[0] - 1.5, FIR611[1] - .55]
};
const at611 = ([X, Z], h = 0) => [X, slopePt6(0, L6)[1] + h, Z];
// The valley far below the brow, gold with stubble and turning trees: page
// 3's valley as it is a year on, the woodcutters' tents gone.
function valley611(P) {
  const r = rng(6111), haze = '#e6d6a8';
  const flat = (pts, col, w, ink) => { const c = clipNear6(P, pts); return c.length > 2 ? poly6(P, c, col, w, ink) : ''; };
  let s = flat([[-3000, 0, -2], [3000, 0, -2], [3000, 0, -3000], [-3000, 0, -3000]], haze, 0, 'none');
  const cols = ['#e0b860', '#c8a450', '#d8c070', '#a8a858', '#c89a4a', '#e6c878'];
  const trees = [];
  for (let j = 11; j >= 0; j--) for (let i = 0; i < 13; i++) {
    const x0 = -230 + i * 36 + (r() - .5) * 8, z0 = -24 - j * 44, w = 31 + r() * 6, d = 39 + r() * 6;
    const fade = Math.min(.75, j / 14), col = mix6(cols[(i * 3 + j * 2) % cols.length], haze, fade);
    s += flat([[x0, 0, z0], [x0 + w, 0, z0], [x0 + w, 0, z0 - d], [x0, 0, z0 - d]], col, .8, mix6('#8a6a34', haze, fade));
    if (r() < .5) trees.push([x0 + (r() < .5 ? 0 : w), z0 - r() * d, fade]);
  }
  const road = [[2, 0, -3], [3, 0, -30], [-6, 0, -90], [-18, 0, -200], [-24, 0, -300], [-26, 0, -330]].map(p => P(p));
  const rd = 'M' + road.map(q => `${f(q[0])} ${f(q[1])}`).join(' L');
  s += pth(rd, 'none', 6, '#8a6a40') + pth(rd, 'none', 3.6, '#e8c88e');
  const autumn = ['#c8702a', '#d8a030', '#b8502a', '#a89a40', '#e0b040'];
  trees.sort((a, b) => a[1] - b[1]).forEach(([x, z, fade], i) => { const q = P([x, 0, z]), h = P.px([x, 0, z]) * 6; if (z > -60) return; if (q[2] > 1 && h > 3) s += farTree(q[0], q[1], h, mix6(autumn[i % autumn.length], haze, fade)); });
  s += at3d6(P, [-27, 0, -334], manorHouse({}), .03);
  return s;
}
// A watering can, old style: a round-shouldered tin can with a long spout
// and a rose on its end, a handle over the top. Feet at 0,0, facing right;
// about 70 tall. Its handle's top is at (0, -69).
function wateringCan611() {
  let s = pth('M-30 0 L-32 -40 Q-30 -50 -18 -52 L18 -52 Q30 -50 32 -40 L30 0Z', '#9aa4a8', 2.2, INK);
  s += pth('M-30 -14 L30 -14', 'none', 1.4, '#6e787c') + pth('M-26 -40 Q0 -46 26 -40', 'none', 3, 'rgba(255,255,255,.5)');
  s += pth('M28 -16 L70 -58', 'none', 9, INK) + pth('M28 -16 L70 -58', 'none', 6, '#9aa4a8');
  s += ell(74, -62, 9, 5, '#b8c0c4', 1.8, INK, { transform: 'rotate(-45 74 -62)' });
  s += pth('M-22 -52 Q0 -86 22 -52', 'none', 8, INK) + pth('M-22 -52 Q0 -86 22 -52', 'none', 5, '#9aa4a8');
  return s;
}
// The fresh soil round the new fir, dark and crumbly, a little ring of it.
// wet: the darker soil after a drink.
function freshSoil611(P, p, wet) {
  const q = P(p), k = P.px(p);
  const a = wet ? '#3a2616' : '#6a4a2e', b = wet ? '#2a1a0e' : '#7a5838';
  let s = ell(q[0], q[1], k * .42, k * .1, a, 1.4, '#3e2a1c') + ell(q[0] - k * .06, q[1] - k * .01, k * .26, k * .05, b, 0, 'none');
  if (!wet) { const r = rng(6115); for (let i = 0; i < 14; i++) { const t = r() * Math.PI * 2, d = .3 + r() * .6; s += circ(q[0] + Math.cos(t) * k * .4 * d, q[1] + Math.sin(t) * k * .09 * d, k * (.008 + r() * .01), '#4e3420', 0, 'none'); } }
  return s;
}
// The old firs that were never cut, at the left edge of the top meadow,
// framing the picture; and on the meadow, the stumps of the felled ones,
// each with its little fir beside it, and a rowan sapling the birds sowed.
const FIRS611 = [[13.6, 28.2, 13], [16.5, 30.5, 15], [12.2, 30.9, 12], [15.2, 33.8, 14]];
const STUMPS611 = [[2.2, 31.6], [-2.6, 34.8], [9.4, 35.6], [4.4, 33.2], [-4.6, 31.2], [10.4, 38.2], [-1.2, 37.6]];
function oldFirs611(P) {
  const top = slopePt6(0, L6);
  return FIRS611.map(([X, Z, h]) => [[X, top[1], Z], h]).sort((a, b) => P(b[0])[2] - P(a[0])[2])
    .map(([p, h]) => { const q = P(p); return q[2] > 1 ? fir(q[0], q[1], P.px(p) * h) : ''; }).join('');
}
function stumps611(P) {
  const list = STUMPS611.map(p => at611(p)).sort((a, b) => P(b)[2] - P(a)[2]);
  let s = '';
  for (const p of list) {
    const q = P(p), k = P.px(p), x2 = P([p[0] - .45, p[1], p[2] + .1]);
    s += stump(q[0], q[1], k * .28) + littleFir6(x2[0], x2[1], k * .5);
  }
  { const p = at611([8.4, 31.4]), q = P(p); s += sapling6('rowan', q[0], q[1], P.px(p) * 1.4, 'autumn'); }
  return s;
}
// Tufts of autumn grass, seed heads and a few last flowers on the top
// meadow, kept clear of the fresh soil, the can, the stump and the head of
// the track. Returns [far, near]: those beyond the kneeling pair, and those
// in front of them, each far ones first.
function meadow611(P) {
  const top = slopePt6(0, L6), D = drumAt6(L6), r = rng(6114), pts = [];
  const clear = (p, [X, Z], d) => Math.hypot(p[0] - X, p[2] - Z) < d;
  while (pts.length < 240) {
    const p = [-14 + r() * 30, top[1], top[2] + .3 + r() * 14];
    if (P(p)[2] < 1.2) continue;
    if (Math.abs(p[0]) < 3.4 && p[2] < D[2] + 1.4) continue;
    if (clear(p, FIR611, .55) || clear(p, SPOT611.can, .3) || clear(p, SPOT611.stump, .4) || clear(p, SPOT611.basket, .3)) continue;
    pts.push([p, r(), r()]);
  }
  pts.sort((a, b) => P(b[0])[2] - P(a[0])[2]);
  const depth = P(at611(FIR611))[2], out = ['', ''];
  const kinds = ['daisy', 'clover', 'cornflower', 'buttercup'];
  for (const [p, q, q2] of pts) {
    const [x, y, z] = P(p), k = P.px(p);
    if (y > 830) continue;
    let s;
    if (q < .62) s = grassTuft6(x, y, k * (.18 + q2 * .12), q2 < .5 ? '#a89a52' : '#c2ae62', Math.round(x * 7 + y), '#6e6432');
    else if (q < .9) s = flowerPlant6(['poppy', 'cornflower', 'daisy', 'clover'][Math.floor(q2 * 4)], x, y, k * (.3 + q2 * .2), { seed: true, lean: (q2 - .5) * .3 });
    else s = flowerPlant6(kinds[Math.floor(q2 * 4)], x, y, k * (.22 + q2 * .12));
    out[z < depth ? 1 : 0] += s;
  }
  return out;
}
// A spade stood in the ground, leaning a little: its blade half in the
// soil. Feet at 0,0; about 150 tall. Its handle's top is at
// SPADE611.top, for the robin.
const SPADE611 = { len: 130, lean: -7 };
function spadeStuck611() {
  const { len, lean } = SPADE611;
  return g(`rotate(${lean})`, g(`translate(0,${f(-len * .42)})`, spade(len))) + ell(0, 0, 20, 6, '#6a4a2e', 1.6, '#3e2a1c') + ell(-6, -2, 8, 3, '#7a5838', 0, 'none');
}
// Boots's poses for page 11: sitting on his stump facing us with his arms
// folded (his hips on the stump's top, 40 above his feet); digging, with
// one paw then the other; and patting the soil flat.
BOOTS_POSES.sit611 = {
  facing: 0, H: [0, -40], S: [0, -88], wh: 25, ws: 19, head: [0, -111, 0],
  legs: [[[-10, -40], [-12, -35], [-12, -12]], [[10, -40], [12, -35], [12, -12]]],
  arms: [[[-16, -82], [-27, -62], [12, -62]], [[16, -82], [27, -60], [-12, -60]]],
  tail: 'M14 -38 C40 -38 46 -16 40 4 C38 12 46 16 50 10'
};
BOOTS_POSES.digA611 = Object.assign({}, BOOTS_POSES.crouch, { S: [32, -64], head: [52, -80, 26], arms: [[[26, -60], [44, -40], [66, -10]], [[34, -58], [48, -34], [46, -8]]] });
BOOTS_POSES.digB611 = Object.assign({}, BOOTS_POSES.digA611, { arms: [[[26, -60], [36, -36], [40, -8]], [[34, -58], [56, -40], [72, -12]]] });
BOOTS_POSES.patA611 = Object.assign({}, BOOTS_POSES.crouch, { S: [32, -66], head: [52, -84, 20], arms: [[[26, -62], [46, -40], [62, -8]], [[34, -60], [56, -38], [72, -8]]] });
BOOTS_POSES.patB611 = Object.assign({}, BOOTS_POSES.patA611, { arms: [[[26, -62], [44, -46], [60, -24]], [[34, -60], [56, -44], [72, -26]]] });
// Boots on his stump, and his gag: tap him and he hops down and digs at
// the fresh soil like a cat (scritch, scritch), flicking earth onto the
// prince's nose (hey!), then pats it flat (pat, pat… there) and is back on
// his stump. Each step is its own drawing, shown in turn by the styles
// (style.css, page 11). The stump itself is drawn with the meadow.
function bootsGag611(P) {
  const st = at611(SPOT611.stump), qs = P(st), ks = P.px(st), w = ks * .34;
  const kb = ks * M6 * 1.05, sx = qs[0], sy = qs[1] - w * .9 + 40 * kb;
  const pd = at611(SPOT611.dig), qd = P(pd), kd = P.px(pd) * M6 * .85;
  const pp = at611(SPOT611.prince), qp = P(pp), kp = P.px(pp) * M6;
  const at = (q, k, art) => g(`translate(${f(q[0])},${f(q[1])}) scale(${f(k)})`, art);
  let s = `<g class="st611">${at([sx, sy], kb, bootsUp('sit611', { eyes: 'smug' }))}</g>`;
  // digging: two drawings that take turns, inside a window that shows them
  s += `<g class="digW611">${at(qd, kd, `<g class="digA611">${bootsUp('digA611', { eyes: 'down' })}</g><g class="digB611">${bootsUp('digB611', { eyes: 'down' })}</g>`)}</g>`;
  s += `<g class="patW611">${at(qd, kd, `<g class="patA611">${bootsUp('patA611', { eyes: 'closed' })}</g><g class="patB611">${bootsUp('patB611', { eyes: 'closed' })}</g>`)}</g>`;
  // the earth he flicks, from under his paws, back and up in an arc onto
  // the end of the prince's nose
  const from = [qd[0] + 56 * kd, qd[1] - 8 * kd], nose = [qp[0] + 96 * kp, qp[1] - 112 * kp];
  [[0, 0, 1], [6, 4, .8], [-6, 6, .9]].forEach(([dx, dy, r], i) => {
    s += `<g class="clod611 clod611-${i}" style="--tx:${f(nose[0] + dx - from[0])}px;--ty:${f(nose[1] + dy - from[1])}px">${circ(from[0], from[1], 4 * r * kd, '#5a3c22', 1, '#3e2a1c')}</g>`;
  });
  // where it lands: a smudge of earth on his nose and cheek
  s += `<g class="smudge611">${ell(nose[0], nose[1], 5 * kp, 3.6 * kp, '#5a3c22', 0, 'none', { opacity: .9 }) + circ(nose[0] - 7 * kp, nose[1] + 5 * kp, 2 * kp, '#5a3c22', 0, 'none') + circ(nose[0] - 3 * kp, nose[1] + 9 * kp, 1.6 * kp, '#5a3c22', 0, 'none')}</g>`;
  const hit = rct(sx - 36 * kb, sy - 140 * kb, 72 * kb, 150 * kb, 'transparent', 0, 'none');
  return `<g data-tap="boots611" data-px="${f(sx)}" data-py="${f(sy - 130 * kb)}" data-hx="${f(qp[0] + 70 * kp)}" data-hy="${f(qp[1] - 150 * kp)}" data-dx="${f(qd[0] + 40 * kd)}" data-dy="${f(qd[1] - 135 * kd)}">${hit}${s}</g>`;
}
// The watering can, and its tap: it hops up, tips forward by itself and
// gives the little fir a long drink, then settles back. Drawn flipped, its spout
// towards the fir. The water and the darkened soil are on the page, not
// in the can's own drawing.
// tilt and lift are also in style.css (@keyframes tip611): keep them the same.
const CAN611 = { m: .34 / 70, tilt: 30, lift: 40, pivot: [30, 0] };
function canTap611(P) {
  const p = at611(SPOT611.can), q = P(p), k = P.px(p) * CAN611.m;
  const a = CAN611.tilt * Math.PI / 180, [px, py] = CAN611.pivot, rx = 74 - px, ry = -62 - py;
  const tx = px + rx * Math.cos(a) - ry * Math.sin(a), ty = py - CAN611.lift + rx * Math.sin(a) + ry * Math.cos(a);
  const rose = [q[0] - tx * k, q[1] + ty * k], soil = P(at611(FIR611)), ks = P.px(at611(FIR611));
  let water = '';
  [[-.16, 0], [-.06, 1], [.06, 2], [.16, 3]].forEach(([d, i]) => {
    const ex = soil[0] + d * ks, ey = soil[1] - ks * .01;
    water += pth(`M${f(rose[0])} ${f(rose[1])} Q${f((rose[0] + ex) / 2)} ${f(rose[1] - 4)} ${f(ex)} ${f(ey)}`, 'none', 2.8, '#6aaee0', { 'stroke-dasharray': '7 6', 'stroke-linecap': 'round', class: 'drops611', style: `animation-delay:${i * 40}ms` });
  });
  const can = `<g class="tip611" style="transform-origin:${px}px ${py}px">${wateringCan611()}</g>`;
  const hit = rct(q[0] - 100 * k, q[1] - 110 * k, 150 * k, 124 * k, 'transparent', 0, 'none');
  return `<g data-tap="can611" data-px="${f(q[0] + 30 * k)}" data-py="${f(q[1] - 170 * k)}">${hit}${ell(q[0], q[1] + 2, 36 * k, 7 * k, 'rgba(60,40,20,.25)', 0, 'none')}${g(`translate(${f(q[0])},${f(q[1])}) scale(${f(-k)},${f(k)})`, can)}${water}</g>`;
}
function p6Page11(P = CAM611()) {
  const L = L6, top = slopePt6(0, L), D = drumAt6(L);
  const fl = Math.hypot(P.fw[0], P.fw[2]), hz = P([P.eye[0] + P.fw[0] / fl * 4000, P.eye[1], P.eye[2] + P.fw[2] / fl * 4000])[1];
  let s = `<linearGradient id="sky611" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8eb0d0"/><stop offset=".7" stop-color="#f0d8a8"/><stop offset="1" stop-color="#f6e2b4"/></linearGradient>`;
  s += `<radialGradient id="sun611" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4cc" stop-opacity=".95"/><stop offset=".25" stop-color="#ffe6a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/></radialGradient>`;
  s += rct(-10, -10, 1220, hz + 30, 'url(#sky611)', 0, 'none');
  // the low autumn sun, over the far hills
  s += circ(470, hz - 70, 260, 'url(#sun611)', 0, 'none') + circ(470, hz - 70, 34, '#fff6d6', 0, 'none');
  s += cloud(200, hz - 150, 110) + cloud(980, hz - 190, 130);
  s += pth(`M-10 ${f(hz + 6)} C200 ${f(hz - 30)} 420 ${f(hz - 10)} 600 ${f(hz - 26)} C800 ${f(hz - 40)} 1000 ${f(hz - 12)} 1210 ${f(hz - 24)} L1210 ${f(hz + 30)} L-10 ${f(hz + 30)}Z`, '#b8aaa8', 2, '#8a7e8a');
  s += valley611(P);
  s += `<linearGradient id="haze611" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e2b8" stop-opacity=".7"/><stop offset="1" stop-color="#f4e2b8" stop-opacity=".1"/></linearGradient>`;
  s += rct(-10, hz - 2, 1220, 812 - hz, 'url(#haze611)', 0, 'none');
  s += inclineHill6(P, L, { W: 400, meadow: '#c2b468', valley: 'none', slope: '#a8a060' });
  // the head of the track: the drum on its trestles and the great wheel;
  // the track itself drops away out of sight over the brow
  { const brow = P(slopePt6(0, L)), bx = P(slopePt6(-6, L)), by2 = P(slopePt6(6, L));
    const cy = Math.max(bx[1], by2[1], brow[1]) + 1;
    s += `<clipPath id="brow611"><rect x="-10" y="-10" width="1220" height="${f(cy + 10)}"/></clipPath><g clip-path="url(#brow611)">${inclineModel6(P, L, { from: L - .8, carts: [L - 1.2, 2.8] })}</g>`; }
  // the stumps on the meadow, each with its little fir, and the old firs
  s += stumps611(P) + oldFirs611(P);
  const [far, near] = meadow611(P);
  s += far;
  // the basket of little firs still to plant, and the spade
  s += at3d6(P, at611(SPOT611.basket), firBasket6([-30, -50], [30, -50]), .46 / 90);
  s += at3d6(P, at611(SPOT611.spade), spadeStuck611(), 1 / 150);
  // the fresh soil round the new fir (it darkens when the can pours), the
  // fir, and the two of them kneeling either side of it
  { const p = at611(FIR611), q = P(p), k = P.px(p);
    s += freshSoil611(P, p) + `<g class="wet611">${freshSoil611(P, p, true)}</g>`;
    for (const [sp, x] of [[SPOT611.prince, -.12], [SPOT611.princess, .12]]) { const a = P(at611(sp)); s += ell(a[0] + x * k, a[1] + 2, k * .34, k * .05, 'rgba(60,40,20,.22)', 0, 'none'); }
    s += at3d6(P, at611(SPOT611.prince), princeKneel6(false), M6);
    s += at3d6(P, at611(SPOT611.princess), princessKneel6(), M6, true);
    s += littleFir6(q[0], q[1] + 1, k * .55); }
  s += near;
  // the prince's cape, folded on a stump out of the way, a little fir
  // planted beside it
  { const p = at611(SPOT611.cape), q = P(p), k = P.px(p), w = k * .3, f2 = P(at611([SPOT611.cape[0] - .5, SPOT611.cape[1] - .15]));
    s += littleFir6(f2[0], f2[1], P.px(at611([SPOT611.cape[0] - .5, SPOT611.cape[1] - .15])) * .5);
    s += stump(q[0], q[1], w) + g(`translate(${f(q[0])},${f(q[1] - w * .9 + w * .1)})`, capeFolded6(w * 1.7)); }
  // the stump Boots sits on, the can, and Boots
  { const p = at611(SPOT611.stump), q = P(p); s += stump(q[0], q[1], P.px(p) * .34); }
  s += canTap611(P);
  s += bootsGag611(P);
  return s;
}
// The robin stands on the top of the spade's handle.
const ROBIN611 = (() => {
  const P = CAM611(), p = at611(SPOT611.spade), q = P(p), k = P.px(p) / 150, a = SPADE611.lean * Math.PI / 180, h = SPADE611.len * .92;
  return [Math.round(q[0] + Math.sin(a) * h * k), Math.round(q[1] - Math.cos(a) * h * k - 22 * .8), .8, true];
})();
function tapCan611(c) {
  if (c.el.classList.contains('pour611')) return;
  c.once(c.el, 'pour611', 4400);
  for (const el of c.svg.querySelectorAll('.wet611')) c.once(el, 'soak611', 7000);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'a long drink', 28, 700);
}
// Boots's gag: six seconds; a tap while it plays is ignored.
function tapBoots611(c) {
  if (c.el.classList.contains('dig611')) return;
  c.once(c.el, 'dig611', 6000);
  const d = c.el.dataset;
  c.pop(+d.dx, +d.dy, 'scritch, scritch', 28, 400);
  c.pop(+d.hx, +d.hy, 'hey!', 32, 1500);
  c.pop(+d.dx, +d.dy, 'pat, pat… there', 28, 3000);
}
