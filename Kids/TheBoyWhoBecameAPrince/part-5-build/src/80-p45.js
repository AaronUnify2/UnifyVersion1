/* =====================================================================
   PAGE 45 · the castle of pie tins
   “At that very moment, that very cat was supposed to be tidying up.”
   Boots has built a castle out of the ogre's empty pie tins, and stands on
   top of it. Each tap is one more tin under his feet, and the king's coach
   is nearer. After four, its lamps shine in at the window, and CRASH. A
   blur of cat, and there is not a tin to be seen; but one cupboard door is
   bulging. The next tap lets them all out again.

   Everything that moves is placed by poseV45(page, scene, seconds), so any
   moment of it can be drawn on its own, and nothing is left half done.
   ===================================================================== */

/* ---------- small helpers, used by pages 45 to 48 ---------- */

const clampV45 = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mixV45 = (a, b, t) => a + (b - a) * t;
// How far along we are, 0 to 1, between two moments, starting and ending gently.
const partV45 = (t, a, b) => { const u = clampV45((t - a) / (b - a)); return u * u * (3 - 2 * u); };
// The same, but at an even speed.
const evenV45 = (t, a, b) => clampV45((t - a) / (b - a));
const putV45 = (el, x, y, rot = 0, sx = 1, sy = sx) => el && el.setAttribute('transform', `translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${(+sx).toFixed(3)},${(+sy).toFixed(3)})`);
const seenV45 = (el, on) => { if (el) el.style.display = on ? '' : 'none'; };
// Plays a little scene: at(t) draws the moment t seconds in, and rest() the
// picture it ends with. A tap while it is playing is ignored (playingV45).
function playV45(pg, secs, at, rest) {
  if (reduceMotion.matches) { rest(); return; }
  pg.playingV45 = true;
  const t0 = performance.now();
  const step = now => {
    if (!pg.isConnected) return;
    const t = (now - t0) / 1000;
    if (t >= secs) { pg.playingV45 = false; rest(); return; }
    at(Math.max(0, t));
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// A word that comes at a moment in the scene (seconds).
const sayV45 = (c, x, y, word, size, at) => c.later(() => c.pop(x, y, word, size), reduceMotion.matches ? 0 : at * 1000);

/* ---------- the tins ---------- */

const TIN_V45 = { rim: '#e3e9ec', inside: '#7d8994', flat: '#c3ccd2', ink: INK };
const TIN_DEFS_V45 = '<linearGradient id="tinV45"><stop offset="0" stop-color="#5d6b7a"/><stop offset=".16" stop-color="#9fabb4"/><stop offset=".3" stop-color="#fff6dc"/><stop offset=".42" stop-color="#a9b4bc"/><stop offset=".72" stop-color="#7b8894"/><stop offset=".88" stop-color="#d8cfb4"/><stop offset="1" stop-color="#56626f"/></linearGradient>' +
  '<radialGradient id="tinfaceV45" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff6dc"/><stop offset=".34" stop-color="#bcc6cc"/><stop offset="1" stop-color="#6d7a87"/></radialGradient>';
// An empty pie tin, w wide, standing on its bottom at 0,0. o.over: upside
// down; o.crumbs: what is left of the pie.
function tinV45(w, o = {}) {
  const h = w * .2, a = w / 2, b = w * .39, ry = w * .07;
  if (o.over) {
    return pth(`M${f(-b)} ${f(-h)} L${f(-a)} 0 Q0 ${f(ry * 2)} ${f(a)} 0 L${f(b)} ${f(-h)}Z`, 'url(#tinV45)', 2.4) + pth(`M${f(-a)} 0 Q0 ${f(ry * 2)} ${f(a)} 0`, 'none', 5, INK) + pth(`M${f(-a)} 0 Q0 ${f(ry * 2)} ${f(a)} 0`, 'none', 2, TIN_V45.rim) +
      ell(0, -h, b, ry * .8, TIN_V45.flat, 2.2) + ell(-b * .2, -h, b * .5, ry * .36, '#eef2f4', 0, 'none');
  }
  let s = pth(`M${f(-a)} ${f(-h)} L${f(-b)} 0 Q0 ${f(ry * 1.5)} ${f(b)} 0 L${f(a)} ${f(-h)}Z`, 'url(#tinV45)', 2.4);
  s += ell(0, -h, a, ry, TIN_V45.rim, 2.4) + ell(0, -h + 1, a * .85, ry * .66, TIN_V45.inside, 0, 'none') + pth(`M${f(-a * .7)} ${f(-h + ry * .3)} Q0 ${f(-h + ry * 1.1)} ${f(a * .7)} ${f(-h + ry * .3)}`, 'none', 1.8, '#c9d2d8');
  if (o.crumbs) s += pth(`M${f(-a * .5)} ${f(-h + 2)} l${f(w * .07)} ${f(-w * .05)} l${f(w * .07)} ${f(w * .05)}Z M${f(a * .16)} ${f(-h + 3)} l${f(w * .06)} ${f(-w * .045)} l${f(w * .08)} ${f(w * .045)}Z`, '#dca04a', 1.4);
  return s;
}
// A tin seen full on, like a shield: r is its radius, its middle at 0,0.
function tinFaceV45(r) {
  let s = circ(0, 0, r, TIN_V45.rim, 2.6), d = '';
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; d += `M${f(Math.cos(a) * r * .8)} ${f(Math.sin(a) * r * .8)} L${f(Math.cos(a) * r * .95)} ${f(Math.sin(a) * r * .95)} `; }
  s += pth(d, 'none', 1.8, '#8a96a0') + circ(0, 0, r * .77, 'url(#tinfaceV45)', 2);
  return s + pth(`M${f(-r * .3)} ${f(r * .36)} l${f(r * .14)} ${f(-r * .12)} l${f(r * .14)} ${f(r * .1)}Z M${f(r * .22)} ${f(-r * .1)} l${f(r * .12)} ${f(-r * .1)} l${f(r * .12)} ${f(r * .1)}Z`, '#dca04a', 1.4) + pth(`M${f(-r * .55)} ${f(-r * .1)} Q${f(-r * .5)} ${f(-r * .5)} ${f(-r * .08)} ${f(-r * .56)}`, 'none', r * .09, 'rgba(255,255,255,.8)');
}
// Boots's crown: a little fluted tart tin. The bottom of it at 0,0.
function tartCrownV45() {
  return pth('M-15 0 L-21 -21 L-14 -16 L-9 -25 L-3 -17 L3 -26 L8 -17 L14 -24 L16 -15 L22 -20 L15 0 Q0 5 -15 0Z', 'url(#tinV45)', 2.2) + pth('M-10 0 L-13 -15 M-4 2 L-4 -16 M4 2 L5 -16 M10 0 L13 -14', 'none', 1.3, '#56626f');
}

/* ---------- where every tin goes ---------- */

// Each tin: where it stands in the castle (x, y, w, rot, and how it is drawn),
// and where it ends up on the floor after the crash (fx, fy, frot). They are
// drawn in this order, so the ones that end up nearest to us are drawn last.
const KEEP_V45 = { x: 965, y: 428, step: 16, w: 112, col: 7 };
const PILE_V45 = { x: 410, y: 772 };
const TINS_V45 = (() => {
  const q = rng(45), L = [], lean = () => (q() - .5) * 5;
  const stack = (x, y, w, n, step, o = {}) => { for (let i = 0; i < n; i++) L.push(Object.assign({ x: x + (q() - .5) * w * .05, y: y - i * step, w, rot: lean() * .7, crumbs: i === n - 1 }, o)); };
  // the keep at the back: wide at the bottom, then not so wide
  stack(965, 766, 196, 10, 25);
  stack(965, 516, 150, 5, 19);
  // the bridge over to it from the left-hand tower, with little tins along it
  for (const x of [812, 840, 868]) L.push({ x, y: 548, w: 30, rot: 0, over: true, still: true });
  // the left-hand tower and its roof
  stack(725, 776, 146, 15, 20);
  L.push({ x: 725, y: 474, w: 172, rot: -1, over: true }, { x: 726, y: 441, w: 108, rot: 1, over: true }, { x: 725, y: 420, w: 62, rot: 0, over: true });
  // the right-hand tower, with three little turrets on it
  stack(1118, 780, 132, 12, 19);
  L.push({ x: 1118, y: 548, w: 150, rot: 1, over: true });
  for (const x of [1072, 1118, 1164]) L.push({ x, y: 519, w: 36, rot: 0 });
  // two small gate towers, each with a hat on
  stack(868, 788, 78, 9, 13); stack(1032, 790, 78, 9, 13);
  L.push({ x: 868, y: 668, w: 92, rot: -2, over: true }, { x: 1032, y: 670, w: 92, rot: 2, over: true });
  // and shields, leaning
  L.push({ x: 668, y: 742, w: 92, rot: -12, face: true }, { x: 762, y: 752, w: 80, rot: 8, face: true });
  const n = L.length;
  L.forEach((t, i) => { t.fx = 40 + q() * 1120; t.fy = mixV45(606, 786, i / n) + q() * 8; t.frot = (q() - .5) * 26; t.up = 130 + q() * 330; t.turn = (q() > .5 ? 1 : -1) * 360 * Math.ceil(q() * 2); t.q = q(); });
  return L;
})();
// The column under his feet: seven tins to begin with, and up to four more.
// 0 to 6 are there already, 7 is the one in his paw, 8 to 11 are on the floor.
const COLUMN_V45 = (() => {
  const q = rng(8), L = [];
  for (let i = 0; i < 12; i++) L.push({ w: KEEP_V45.w, dx: (q() - .5) * 9, rot: (q() - .5) * 6, fx: 330 + q() * 560, fy: 690 + i * 8, frot: (q() - .5) * 30, up: 60 + q() * 200, turn: (q() > .5 ? 1 : -1) * 360, q: q() });
  return L;
})();

/* ---------- the room ---------- */

// Out of the window: night, and the road winding down the hill and away. The
// king's coach is coming up it, seen from the front, with a lamp either side;
// it is drawn big and made small (its colours are written as rgb() so that the
// night leaves them alone). The lamps themselves are in lampsV45.
function coachV45() {
  const W = 'rgb(84,34,58)', D = 'rgb(44,20,38)', E = 'rgb(170,128,58)', H = 'rgb(176,178,200)', S = 'rgb(120,122,150)', N = 'rgb(24,22,44)';
  let s = '';
  for (const k of [-1, 1]) s += circ(k * 62, -38, 34, 'none', 9, N);
  s += pth('M-58 -44 C-76 -130 -66 -172 -44 -182 L44 -182 C66 -172 76 -130 58 -44Z', W, 4, N) + pth('M-50 -182 Q0 -204 50 -182', 'none', 9, E) + rct(-32, -160, 64, 44, 'rgb(226,178,104)', 4, E, { rx: 8 });
  // the coachman
  s += pth('M-24 -130 C-26 -166 -14 -176 0 -176 C14 -176 26 -166 24 -130Z', D, 3, N) + circ(0, -188, 14, 'rgb(196,150,120)', 3, N) + pth('M-22 -194 L22 -194 L14 -218 L-14 -218Z', N, 0, 'none');
  for (const k of [-1, 1]) s += ln(k * 58, -126, k * 84, -126, N, 6);
  // two pale horses, trotting towards us
  for (const k of [-1, 1]) {
    const x = k * 27, X = d => f(x + d);
    s += pth(`M${X(-15)} -40 L${X(-12)} 4 L${X(-3)} 4 L${X(-2)} -34 L${X(2)} -34 L${X(3)} ${k > 0 ? -12 : 4} L${X(12)} ${k > 0 ? -12 : 4} L${X(15)} -40Z`, S, 3, N);
    s += pth(`M${X(-22)} -50 C${X(-24)} -84 ${X(-16)} -96 ${X(0)} -96 C${X(16)} -96 ${X(24)} -84 ${X(22)} -50 C${X(18)} -32 ${X(-18)} -32 ${X(-22)} -50Z`, H, 3, N) + pth(`M${X(-20)} -66 Q${X(0)} -50 ${X(20)} -66`, 'none', 5, W);
    s += pth(`M${X(-11)} -122 L${X(-13)} -138 L${X(-4)} -128 L${X(4)} -128 L${X(13)} -138 L${X(11)} -122 L${X(8)} -84 Q${X(0)} -74 ${X(-8)} -84Z`, H, 3, N) + circ(x - 6, -113, 2.4, N, 0, 'none') + circ(x + 6, -113, 2.4, N, 0, 'none') + circ(x - 3, -84, 1.6, N, 0, 'none') + circ(x + 3, -84, 1.6, N, 0, 'none');
  }
  return s;
}
// The two lamps, and their glow, drawn over the night so that they are bright.
function lampsV45() {
  return [-1, 1].map(k => circ(k * 88, -124, 118, 'url(#lampV45)', 0, 'none') + circ(k * 88, -124, 19, 'rgb(255,250,220)', 3, 'rgb(190,140,50)')).join('');
}
function viewV45() {
  let s = p5NightSky('skyV45', 380) + p5Star(150, 120, 4) + p5Star(250, 108, 3) + p5Star(392, 190, 4) + p5Star(300, 176, 3) + p5Moon(174, 176, 15);
  s += p5Night(bareMountain(330, 352, 420, 170), .6);
  s += pth('M40 346 C140 330 300 344 480 332 L480 560 L40 560Z', '#57603f', 0, 'none') + pth('M40 410 C150 384 320 392 480 410 L480 560 L40 560Z', '#4c553a', 0, 'none');
  // the road, coming up the hill to the house
  s += pth('M372 338 C330 352 392 362 352 376 C300 394 240 396 268 424 C284 440 250 470 210 520 L352 520 C340 470 330 440 318 420 C306 400 352 396 384 380 C420 360 358 354 380 338Z', '#b9a67c', 0, 'none');
  return s + `<g class="coachgV45"><g class="coachV45">${coachV45()}</g></g>`;
}
// The old oak cupboard at the near end of the room. Three pictures of it: shut;
// open, with the broom in it, which nobody has touched; and shut on far too much.
function cupboardV45() {
  const O = '#6f4e34', D = '#46301f', P = '#835f3f', knob = (x, y) => circ(x, y, 6, GOLD, 2);
  const door = (x0, x1) => rct(x0, 268, x1 - x0, 300, P, 2.8) + rct(x0 + 12, 284, x1 - x0 - 24, 116, 'none', 2.2, D) + rct(x0 + 12, 418, x1 - x0 - 24, 134, 'none', 2.2, D);
  let s = ell(108, 612, 108, 12, 'rgba(10,8,24,.5)', 0, 'none') + rct(20, 250, 176, 346, O, 3) + pth('M8 250 L20 226 L196 226 L208 250Z', P, 3) + rct(14, 584, 188, 24, O, 3);
  s += `<g class="cshutV45">${door(32, 106)}${door(110, 184)}${knob(98, 418)}${knob(118, 418)}</g>`;
  s += `<g class="copenV45" style="display:none">${rct(32, 268, 152, 300, '#1d1420', 2.8)}${pth('M34 440 H182', 'none', 5, D)}<g class="cbroomV45">${g('translate(118,566) rotate(6) scale(.92)', broomV45(1))}</g>${pth('M34 270 Q62 278 70 304 M34 290 Q50 288 58 272 M34 306 Q62 300 78 270', 'none', 1.4, 'rgba(235,235,230,.7)')}${pth('M184 268 L228 250 L228 590 L184 568Z', P, 2.8) + pth('M192 286 L220 276 L220 406 L192 400Z M192 420 L220 426 L220 566 L192 552Z', 'none', 2.2, D) + circ(222, 420, 5, GOLD, 2)}${pth('M32 268 L2 252 L2 592 L32 568Z', P, 2.8)}</g>`;
  // bulging: the door bent like a sail, and rims showing all the way down the crack
  let rims = '';
  for (let i = 0; i < 9; i++) rims += g(`translate(${i % 2 ? 116 : 104},${316 + i * 30}) rotate(${i % 2 ? 12 : -9})`, ell(0, 0, 34, 8, TIN_V45.rim, 2.2) + ell(0, 1, 27, 4.6, TIN_V45.inside, 0, 'none'));
  s += `<g class="cfullV45" style="display:none">${rct(32, 268, 152, 300, '#1d1420', 2.8)}${door(32, 92)}${rims}<g class="bulgeV45">${pth('M184 268 L120 262 C158 340 168 480 126 574 L184 568 C226 470 222 356 184 268Z', P, 3) + pth('M176 288 L138 284 C160 320 166 360 165 396 L198 398 C196 350 190 314 176 288Z M198 418 L165 416 C164 470 156 520 142 552 L176 548 C192 512 198 466 198 418Z', 'none', 2.2, D) + circ(150, 420, 6, GOLD, 2)}</g>${pth('M90 418 q30 -14 60 2', 'none', 4, '#c9a46a') + pth('M214 330 q12 10 8 26 M226 440 q10 12 2 28 M212 300 l12 -10', 'none', 3, '#f4ecd6')}</g>`;
  return s;
}
// A broom, the end of its bristles at 0,0, 160 tall.
function broomV45(k = 1) {
  return g(`scale(${k})`, limb('M0 -40 L0 -262', 7, '#b98550') + pth('M-9 -62 C-26 -44 -32 -20 -34 0 Q0 9 34 0 C32 -20 26 -44 9 -62Z', '#d9b25a', 2.6) + pth('M-18 -32 L-23 0 M-8 -38 L-9 3 M2 -40 L3 4 M12 -36 L16 2', 'none', 1.6, '#8a6a2a') + rct(-11, -68, 22, 12, '#9e2b2f', 2.2));
}

/* ---------- Boots, in everything he does here ---------- */

BOOTS_POSES.proudV45 = Object.assign({}, BOOTS_POSES.stand, { head: [0, -127, -3], arms: [[[-16, -98], [-38, -84], [-23, -64]], [[16, -98], [44, -104], [70, -132]]] });
BOOTS_POSES.onefootV45 = Object.assign({}, BOOTS_POSES.stand, { head: [0, -127, 6], legs: [[[-10, -56], [-7, -32], [-4, -10]], [[10, -56], [36, -54], [36, -30]]], arms: [[[-16, -98], [-42, -104], [-64, -92]], [[16, -98], [44, -106], [70, -134]]] });
BOOTS_POSES.leapV45 = Object.assign({}, BOOTS_POSES.stand, { head: [0, -129, 0], legs: [[[-10, -56], [-32, -48], [-26, -26]], [[10, -56], [32, -48], [26, -26]]], arms: [[[-16, -98], [-38, -116], [-50, -138]], [[16, -98], [38, -116], [50, -138]]] });
BOOTS_POSES.yikesV45 = Object.assign({}, BOOTS_POSES.stand, { head: [0, -126, 0], legs: [[[-10, -56], [-7, -32], [-4, -10]], [[10, -56], [32, -48], [38, -26]]], arms: [[[-16, -98], [-44, -104], [-60, -128]], [[16, -98], [44, -106], [70, -134]]] });
BOOTS_POSES.broomV45 = Object.assign({}, BOOTS_POSES.stand, { head: [-2, -127, -7], legs: [[[10, -56], [14, -32], [14, -10]], [[-10, -56], [8, -34], [33, -11]]], arms: [[[-16, -98], [-38, -82], [-22, -63]], [[16, -98], [42, -88], [68, -108]]] });
// Big round eyes looking (dx, dy) his own way, over a head drawn with its eyes shut.
function eyesV45(hx, hy, dx, dy, r = 22) {
  let s = '';
  for (const k of [-1, 1]) s += ell(hx + k * r * .4, hy - r * .1, r * .27, r * .31, '#fff', 1.6) + ell(hx + k * r * .4 + dx * r * .1, hy - r * .1 + dy * r * .12, r * .17, r * .2, CAT.eye, 1) + ell(hx + k * r * .4 + dx * r * .12, hy - r * .1 + dy * r * .14, r * .09, r * .13, INK, 0, 'none') + circ(hx + k * r * .4 + dx * r * .1 + 2, hy - r * .2 + dy * r * .1, 1.4, '#fff', 0, 'none');
  return s;
}
// One pose of him, with his crown on. o.look: [dx, dy] for big round eyes.
function bootsTopV45(pose, o = {}) {
  const q = BOOTS_POSES[pose], [hx, hy, tilt] = q.head, R = `rotate(${tilt} ${hx} ${hy + 18})`;
  let s = bootsUp(pose, { eyes: o.look ? 'closed' : o.eyes || 'bright', talk: o.talk });
  if (o.look) s += g(R, eyesV45(hx, hy, ...o.look));
  if (!o.bare) s += g(R, g(`translate(${hx},${hy - 17})`, tartCrownV45()));
  return s + (o.more || '');
}
const POSES_V45 = ['proud', 'foot', 'footB', 'leap', 'look', 'us', 'sit', 'broom'];
function bootsAllV45() {
  const B = {
    proud: bootsTopV45('proudV45', { eyes: 'smug' }),
    foot: bootsTopV45('onefootV45', { eyes: 'bright' }),
    footB: bootsTopV45('yikesV45', { look: [0, .6], talk: .3 }),
    leap: bootsTopV45('leapV45', { eyes: 'bright', talk: .5 }),
    look: bootsTopV45('yikesV45', { look: [-1, .5] }),
    us: bootsTopV45('yikesV45', { look: [0, 0], talk: .16 }),
    sit: bootsCat('sit', { eyes: 'wide', boots: true }) + g('translate(-2,-92) rotate(-9)', tinV45(66, { over: true })),
    // leaning on the broom, whistling, as if nothing had ever happened
    broom: g('translate(52,2) rotate(9)', broomV45(.72)) + bootsTopV45('broomV45', { eyes: 'up', bare: true, more: g('rotate(-7 -2 -109)', ell(-2, -116.5, 4.4, 4.2, CAT.white, 0, 'none') + ell(-2, -117, 2.8, 3, '#7a2a24', 1.3)) })
  };
  return POSES_V45.map(n => `<g class="b${n}V45"${n === 'proud' ? '' : ' style="display:none"'}>${B[n]}</g>`).join('');
}
// The blur that is Boots, tidying: going left, about 420 long. Streaks that
// fade away behind him, his face pulled out long with the speed, and the
// broom going in front.
function blurV45() {
  const streak = (x, y, len, w, c, o = 1) => pth(`M${x} ${y} C${x + len * .1} ${y - w} ${x + len * .5} ${f(y - w * .8)} ${x + len} ${y - 6} C${x + len * .5} ${f(y + w * .7)} ${x + len * .1} ${y + w} ${x} ${y}Z`, c, 0, 'none', { opacity: o });
  let s = '';
  for (const [x, y, r] of [[250, 24, 34], [320, 6, 27], [196, 36, 24], [390, 26, 20], [140, 34, 16]]) s += circ(x, y, r, 'rgba(214,202,184,.6)', 2, 'rgba(90,70,50,.45)');
  s += streak(-10, -14, 380, 26, LEATHER.boot, .55) + streak(-60, -66, 520, 50, 'url(#fadeV45)') + streak(-50, -38, 430, 26, CAT.dark, .55) + streak(-54, -96, 470, 17, 'url(#fadeV45)') + streak(-40, -60, 360, 11, '#fbf6ea', .75) + streak(-30, -118, 400, 8, '#fbf6ea', .6) + streak(0, -84, 420, 7, CAT.dark, .6);
  // his boots, going round like wheels
  for (const [x, r] of [[2, 44], [96, 36]]) s += g(`translate(${x},-2)`, ell(0, 0, r, r * .7, 'rgba(124,63,28,.35)', 0, 'none') + pth(`M${-r} 0 A${r} ${f(r * .7)} 0 0 1 ${f(r * .5)} ${f(-r * .6)} M${r} 4 A${r} ${f(r * .7)} 0 0 1 ${f(-r * .5)} ${f(r * .62)}`, 'none', 10, LEATHER.boot) + pth(`M${f(-r * .5)} 6 A${f(r * .55)} ${f(r * .36)} 0 0 1 ${f(r * .4)} -8`, 'none', 7, LEATHER.cuff));
  // his face, three times over, the last one the clearest
  for (const [x, o] of [[64, .25], [14, .45], [-44, 1]]) s += g(`translate(${x},-84) skewX(-14) scale(1.25,.94)`, catHead(0, 0, 38, 'closed') + eyesV45(0, 0, -1, .2, 38), { opacity: o });
  s += pth('M150 -160 H360 M230 -70 H470 M200 40 H430 M250 -196 H390', 'none', 5, '#f4ecd6', { opacity: .8 });
  return s + g('translate(-178,16) rotate(38)', broomV45(.72)) + pth('M-214 -18 q-16 14 -10 32 M-232 -8 q-12 10 -8 24', 'none', 4, '#f4ecd6', { opacity: .8 });
}

/* ---------- the picture ---------- */

function pTinsV45() {
  const tin = t => t.face ? tinFaceV45(t.w / 2) : tinV45(t.w, t);
  let s = `<defs>${TIN_DEFS_V45}<radialGradient id="lampV45"><stop offset="0" stop-color="rgb(255,236,170)" stop-opacity=".95"/><stop offset=".3" stop-color="rgb(255,223,143)" stop-opacity=".5"/><stop offset="1" stop-color="rgb(255,223,143)" stop-opacity="0"/></radialGradient><linearGradient id="beamgV45" gradientUnits="userSpaceOnUse" x1="300" y1="200" x2="1000" y2="640"><stop offset="0" stop-color="#ffecaa" stop-opacity=".62"/><stop offset=".5" stop-color="#ffecaa" stop-opacity=".24"/><stop offset="1" stop-color="#ffecaa" stop-opacity=".04"/></linearGradient><linearGradient id="fadeV45"><stop offset="0" stop-color="#e0893a"/><stop offset=".45" stop-color="#e0893a" stop-opacity=".85"/><stop offset="1" stop-color="#e0893a" stop-opacity="0"/></linearGradient><radialGradient id="darkV45" gradientUnits="userSpaceOnUse" cx="840" cy="520" r="860"><stop offset="0" stop-color="#120f30" stop-opacity="0"/><stop offset=".45" stop-color="#120f30" stop-opacity=".16"/><stop offset="1" stop-color="#120f30" stop-opacity=".6"/></radialGradient></defs>`;
  s += g('translate(150,0)', p5Night(longRoom({ light: 'clear', noTable: true, view: viewV45() }), .6).replace('url(#leaded)"', 'url(#leaded)" pointer-events="none"'));
  s += `<g data-tap="windowV45" data-px="416" data-py="200">${rct(262, 84, 308, 408, 'transparent', 0, 'none')}</g>`;
  s += g('translate(150,0)', p5Candle(1108, 228));
  s += rct(-10, -10, 1220, 820, 'url(#darkV45)', 0, 'none', { 'pointer-events': 'none' });
  const panes = [272, 372, 472].map(x => rct(x, 98, 88, 124, '#000', 0, 'none') + rct(x, 236, 88, 250, '#000', 0, 'none')).join('');
  s += `<clipPath id="panesV45">${panes}</clipPath><g clip-path="url(#panesV45)" style="pointer-events:none"><g class="trotgV45"><g class="lampsV45">${lampsV45()}</g></g></g>`;
  s += `<g data-tap="cupV45" data-px="108" data-py="200">${p5Night(cupboardV45(), .28)}</g>`;
  // the lamp's light, and (when they come) the coach lamps' light
  s += `<g style="pointer-events:none">${circ(560, 720, 300, 'url(#glowWarm)', 0, 'none', { opacity: .7 })}${ell(930, 560, 430, 330, 'url(#glowWarm)', 0, 'none', { opacity: .55 })}</g>`;
  s += `<g class="beamV45" style="display:none;pointer-events:none">${[[0, .4], [26, .3], [52, .3]].map(([d, o]) => pth(`M${266 + d} ${92 + d} L566 ${92 + d * .4} L1240 ${260 + d * 2} L1240 830 L${420 + d * 2.4} 830Z`, 'url(#beamgV45)', 0, 'none', { opacity: o })).join('')}${pth('M640 640 L830 640 L960 790 L730 790Z M850 640 L1040 640 L1210 790 L1000 790Z', 'rgba(255,240,190,.4)', 0, 'none')}</g>`;
  s += `<g data-tap="castleV45" data-px="965" data-py="330">${rct(620, 340, 580, 460, 'transparent', 0, 'none')}${ell(930, 784, 300, 16, 'rgba(10,8,24,.45)', 0, 'none', { class: 'shadeV45' })}`;
  // the board that is the bridge, the cooling rack that is the gate, and the flag
  TINS_V45.forEach((t, i) => {
    if (i === 15) s += `<g class="propV45">${rct(778, 548, 120, 12, '#b98550', 2.6, INK, { rx: 4 })}</g>`;
    if (i === 33) s += `<g class="propV45">${limb('M725 408 L725 356', 6, '#b98550') + ell(725, 350, 11, 15, '#c99a58', 2.4)}<g class="flagV45">${pth('M729 370 C752 360 764 382 796 372 L786 388 L798 404 C766 412 752 394 729 404Z', '#c8453a', 2.4) + pth('M739 367 C741 380 741 390 740 401 M754 369 C756 382 756 392 755 399 M770 374 C772 386 771 396 770 404 M784 374 L783 403 M730 378 C752 370 766 389 790 380 M730 394 C752 384 766 403 790 395', 'none', 4.4, 'rgba(255,250,236,.8)')}</g></g>`;
    if (i === TINS_V45.length - 22) s += `<g class="propV45">${pth('M914 786 L914 690 Q914 640 950 636 Q986 640 986 690 L986 786Z', '#1d1420', 3.4) + pth('M932 786 V648 M950 786 V638 M968 786 V648 M914 690 H986 M914 722 H986 M914 754 H986', 'none', 4, '#c3ccd2') + pth('M914 786 L914 690 Q914 640 950 636 Q986 640 986 690 L986 786', 'none', 5, '#c3ccd2')}</g>`;
    s += `<g class="tV45">${tin(t)}</g>`;
  });
  s += COLUMN_V45.map((t, i) => `<g class="kV45">${tinV45(t.w, { crumbs: i > 6 })}</g>`).join('');
  s += `<g class="bootsV45">${bootsAllV45()}</g></g>`;
  // two that go rolling, and the one that spins
  s += `<g style="pointer-events:none">${[0, 1, 2].map(() => `<g class="rollV45" style="display:none">${tinFaceV45(50)}</g>`).join('')}<g class="blurV45" style="display:none">${blurV45()}</g></g>`;
  s += `<g class="lampgV45">${ell(560, 776, 40, 7, 'rgba(10,8,24,.45)', 0, 'none') + g('translate(560,712) scale(1.7)', lantern())}</g>`;
  s += `<g class="birdV45">${crownRobin(0, 0, 1.05, false)}</g>`;
  s += [[668, 470, 15], [1092, 700, 12], [880, 560, 13], [790, 610, 9], [1160, 590, 11]].map(([x, y, r], i) => g(`translate(${x},${y})`, star4(0, 0, r, '#fffbe6', { class: 'glintV45', style: `animation-delay:${i * .7}s`, 'stroke-width': .8 }))).join('');
  // put every tin in its place for the still picture
  return placeV45(s);
}
// The still picture: the same poses, worked out here and written into it.
function placeV45(s) {
  const at = p => `transform="translate(${f(p[0])},${f(p[1])}) rotate(${f(p[2])}) scale(${f(p[3])})"`;
  let i = 0, k = 0;
  s = s.replace(/<g class="tV45">/g, () => `<g class="tV45" ${at(homeV45(TINS_V45[i++]))}>`);
  s = s.replace(/<g class="kV45">/g, () => `<g class="kV45" ${at(columnV45(k++, 0, 0))}>`);
  const top = topV45(0, 0), c = nearV45(0);
  return s.replace('<g class="bootsV45">', `<g class="bootsV45" ${at([top[0], top[1], top[2], BK_V45])}>`).replace('<g class="coachV45">', `<g class="coachV45" ${at(c)}>`).replace('<g class="lampsV45">', `<g class="lampsV45" ${at([c[0] + 150, c[1], 0, .13])}>`).replace('<g class="birdV45">', `<g class="birdV45" ${at([PERCH_V45[0], PERCH_V45[1], 0, 1])}>`);
}

/* ---------- how it all moves ---------- */

const BK_V45 = 1.2;                 // how big Boots is, up there
const PERCH_V45 = [1118, 484];      // the robin's place, on the right-hand tower
const LEANS_V45 = [0, 5, -7, 9, -15];  // how far over it leans after each tin
const homeV45 = t => [t.x, t.y, t.rot, 1];
// The column bends like a reed: where its j-th place is when it leans this much.
function bendV45(j, lean) {
  const up = j * KEEP_V45.step, u = up / (11 * KEEP_V45.step), a = lean * Math.PI / 180;
  return [KEEP_V45.x + Math.sin(a) * up * (.35 + u * .9), KEEP_V45.y - up * (1 - Math.abs(Math.sin(a)) * .12), lean * (.25 + u * .9)];
}
const topV45 = (n, lean) => bendV45(KEEP_V45.col + n, lean);
// Where his paw with the tin in it is, for someone standing at p.
function pawV45(p) {
  const a = p[2] * Math.PI / 180, x = 70 * BK_V45, y = -139 * BK_V45;
  return [p[0] + x * Math.cos(a) - y * Math.sin(a), p[1] + x * Math.sin(a) + y * Math.cos(a), p[2], 1];
}
// The i-th column tin at rest, when n have been added.
function columnV45(i, n, lean) {
  const c = COLUMN_V45[i];
  if (i < 7 + n) { const p = bendV45(i, lean); return [p[0] + c.dx, p[1], p[2] + c.rot * .5, 1]; }
  if (i === 7 + n) return pawV45(topV45(n, lean));
  const j = 11 - i;
  return [PILE_V45.x + c.dx, PILE_V45.y - j * 20, c.rot * .5, 1];
}
// How near the coach is: 0 far down the hill, 4 at the gate, 5 right outside.
const ROAD_V45 = [[374, 342, .05], [366, 366, .1], [318, 388, .18], [286, 424, .34], [270, 470, .62], [266, 520, 1.1]];
function nearV45(s) {
  const i = Math.min(4, Math.floor(clampV45(s, 0, 5))), u = clampV45(s, 0, 5) - i, a = ROAD_V45[i], b = ROAD_V45[i + 1];
  return [mixV45(a[0], b[0], u), mixV45(a[1], b[1], u), 0, a[2] * Math.pow(b[2] / a[2], u)];
}
// From one place to another through the air, over the top.
function arcV45(a, b, u, up, turn = 0) {
  return [mixV45(a[0], b[0], u), mixV45(a[1], b[1], u) - up * 4 * u * (1 - u), mixV45(a[2], b[2], u) + turn * u, mixV45(a[3], b[3], u)];
}
function partsV45(pg) {
  return pg.partsV45 || (pg.partsV45 = (() => {
    const all = s => [...pg.querySelectorAll(s)], one = s => pg.querySelector(s);
    const P = { tins: all('.tV45'), col: all('.kV45'), props: all('.propV45'), rolls: all('.rollV45'), boots: one('.bootsV45'), coach: one('.coachV45'), lamps: one('.lampsV45'), beam: one('.beamV45'), bird: one('.birdV45'), blur: one('.blurV45'), shade: one('.shadeV45'), shut: one('.cshutV45'), open: one('.copenV45'), full: one('.cfullV45'), cbroom: one('.cbroomV45'), glints: all('.glintV45') };
    for (const n of POSES_V45) P[n] = one(`.b${n}V45`);
    return P;
  })());
}
const put4V45 = (el, p) => putV45(el, p[0], p[1], p[2], p[3]);
function wearV45(P, name) { for (const n of POSES_V45) seenV45(P[n], n === name); }
function cupV45(P, how) { seenV45(P.shut, how === 'shut'); seenV45(P.open, how === 'open'); seenV45(P.full, how === 'full'); }
function lightV45(P, near) {
  const p = nearV45(near);
  put4V45(P.coach, p); putV45(P.lamps, p[0] + 150, p[1], 0, Math.max(.13, p[3]));
  const b = clampV45(near - 4.1, 0, .9) / .9;
  seenV45(P.beam, b > 0); P.beam.style.opacity = b.toFixed(2);
}
const poseAtV45 = n => ['proud', 'foot', 'foot', 'footB', 'footB'][n];
const BROOM_AT_V45 = [860, 768, 0, 2.5], CUP_V45 = [112, 420];

// The castle standing, n tins added.
function standV45(pg, n) {
  const P = partsV45(pg), lean = LEANS_V45[n], top = topV45(n, lean);
  P.tins.forEach((el, i) => { seenV45(el, true); put4V45(el, homeV45(TINS_V45[i])); });
  P.col.forEach((el, i) => { seenV45(el, true); put4V45(el, columnV45(i, n, lean)); });
  for (const el of P.props) { seenV45(el, true); el.removeAttribute('transform'); el.style.opacity = ''; }
  for (const el of P.glints) seenV45(el, true);
  for (const el of P.rolls) seenV45(el, false);
  seenV45(P.blur, false); seenV45(P.shade, true); seenV45(P.cbroom, true);
  putV45(P.boots, top[0], top[1], top[2], BK_V45); wearV45(P, poseAtV45(n));
  putV45(P.bird, ...PERCH_V45); cupV45(P, 'shut'); lightV45(P, n);
}
// Not a tin to be seen.
function cleanV45(pg) {
  const P = partsV45(pg);
  for (const el of [...P.tins, ...P.col, ...P.props, ...P.rolls, ...P.glints, P.blur, P.shade]) seenV45(el, false);
  put4V45(P.boots, BROOM_AT_V45); wearV45(P, 'broom'); cupV45(P, 'full'); lightV45(P, 5);
  putV45(P.bird, 108, 203);
}
// One more tin: up he jumps, under it goes, and the robin brings another.
const ADD_V45 = 2.7;
function addV45(pg, n, t) {
  const P = partsV45(pg), m = n + 1, land = .72, amp = 6 + n * 4;
  const after = Math.max(0, t - land), wob = amp * Math.exp(-1.7 * after) * Math.sin(after * 9) * (n % 2 ? -1 : 1);
  const lean = mixV45(LEANS_V45[n], LEANS_V45[m], partV45(t, land, land + .8)) + (t > land ? wob : 0);
  // the jump
  const from = topV45(n, lean), to = topV45(m, lean), u = evenV45(t, .2, land), squash = t < .2 ? 1 - .16 * Math.sin(t / .2 * Math.PI / 2) : t < land ? 1.06 : 1 - .2 * Math.exp(-9 * after) * Math.cos(after * 22);
  const b = t < .2 ? from : t < land ? arcV45([...from, 1], [...to, 1], u, 74) : to;
  putV45(P.boots, b[0], b[1], b[2], BK_V45 * (2 - squash), BK_V45 * squash);
  wearV45(P, t > .2 && t < land ? 'leap' : t < .2 ? poseAtV45(n) : t < land + .9 && m > 1 ? 'footB' : poseAtV45(m));
  P.col.forEach((el, i) => {
    if (i < 7 + n) put4V45(el, columnV45(i, n, lean));
    else if (i === 7 + n) put4V45(el, t < .2 ? pawV45(from) : arcV45(pawV45(from), columnV45(i, m, lean), evenV45(t, .2, land - .06), 20, n % 2 ? 360 : -360));
    else if (i === 8 + n) {
      // on the floor, then under the robin's feet, then in Boots's paw
      const a = columnV45(i, n, 0), z = pawV45(to);
      put4V45(el, t < .95 ? a : arcV45(a, z, partV45(t, .95, 2.05), 90));
    } else put4V45(el, columnV45(i, m, 0));
  });
  // the robin: down to the pile, back with a tin three times his own size, and home
  const pile = columnV45(Math.min(11, 8 + n), n, 0), carry = Math.min(11, 8 + n), flap = Math.sin(t * 42) * 5;
  let r;
  if (t < .9) r = arcV45([...PERCH_V45, 0, 1], [pile[0], pile[1] - 44, 0, 1], partV45(t, .05, .9), 60);
  else if (t < 2.05) { const a = arcV45(columnV45(carry, n, 0), pawV45(to), partV45(t, .95, 2.05), 90); r = [a[0], a[1] - 44 + Math.abs(flap) * .6, 0, 1]; }
  else { const z = pawV45(to); r = arcV45([z[0], z[1] - 44, 0, 1], [...PERCH_V45, 0, 1], partV45(t, 2.05, 2.65), 30); }
  const left = t < .9;
  putV45(P.bird, r[0], r[1] + flap, left ? -8 : 8, left ? -1 : 1, 1);
  lightV45(P, mixV45(n, m, partV45(t, .1, 2.2)));
}
// The lamps are at the window. He looks at it. He looks at us. CRASH.
const CRASH_V45 = { look: .55, us: 1.05, tink: 1.5, go: 1.62, land: 2.5, ting: 4.35, tidy: 4.5, end: 5.95, stop: 6.3 };
function crashV45(pg, t) {
  const P = partsV45(pg), K = CRASH_V45, n = 4, L0 = LEANS_V45[4];
  lightV45(P, mixV45(4, 5, partV45(t, 0, .5)));
  seenV45(P.shade, t < K.go + .3);
  for (const el of P.glints) seenV45(el, t < K.go);
  const fall = partV45(t, K.go - .1, K.go + .45), lean = L0 - 34 * fall * fall + (t < K.go ? Math.sin(t * 7) * 1.5 : 0), top = topV45(n, lean);
  const gone = K.go + .36;
  // all the tins: where they stood, then through the air, then on the floor
  const fly = (el, a, t0, d, c) => {
    const u = evenV45(t, t0, t0 + d), z = [c.fx, c.fy, c.frot, 1];
    const hop = t > t0 + d ? Math.abs(Math.sin((t - t0 - d) * 11)) * 26 * Math.exp(-5 * (t - t0 - d)) : 0;
    const p = arcV45(a, z, u, c.up * (.4 + .6 * (c.fy - a[1] < 150 ? 1 : .35)), c.turn);
    put4V45(el, [p[0], p[1] - hop, p[2], 1]);
  };
  P.tins.forEach((el, i) => { const c = TINS_V45[i]; fly(el, homeV45(c), gone - .1 + c.q * .2 + (c.y > 640 ? .12 : 0), .5 + c.q * .4, c); });
  P.col.forEach((el, i) => { const c = COLUMN_V45[i], a = columnV45(i, n, lean); if (t < gone) put4V45(el, a); else fly(el, columnV45(i, n, L0 - 34), gone, .45 + c.q * .3, c); });
  P.props.forEach((el, i) => { const u = evenV45(t, gone, gone + .7); el.setAttribute('transform', `translate(${f([60, -160, 90][i] * u)},${f([190, 330, 20][i] * u * u)})`); el.style.opacity = (1 - partV45(t, K.land, K.land + .5)).toFixed(2); });
  // Boots goes with it, and sits down in the middle of it all
  const sit = [700, 772, 0, 2];
  if (t < gone) { put4V45(P.boots, [top[0], top[1], top[2], BK_V45]); wearV45(P, t < K.look ? 'footB' : t < K.us ? 'look' : 'us'); }
  else {
    const u = evenV45(t, gone, K.land), a = topV45(n, L0 - 34), after = Math.max(0, t - K.land), sq = 1 - .24 * Math.exp(-7 * after) * Math.cos(after * 20) * (after > 0 ? 1 : 0);
    const p = arcV45([a[0], a[1], a[2], BK_V45], sit, u, 60, 0);
    putV45(P.boots, p[0], p[1], u < 1 ? p[2] : 0, p[3] * (2 - sq), p[3] * sq); wearV45(P, u < 1 ? 'leap' : 'sit');
  }
  // the robin lands on the very top, as light as a feather: tink
  const paw = pawV45(top), perch = [paw[0], paw[1] - 46];
  if (t < gone) { const r = arcV45([...PERCH_V45, 0, 1], [...perch, 0, 1], partV45(t, .7, K.tink), 50); putV45(P.bird, r[0], r[1], t > K.tink ? lean * .5 : 0, t < K.tink ? -1 : 1, 1); }
  else { const r = arcV45([...perch, 0, 1], [108, 203, 0, 1], partV45(t, gone, gone + 1.3), 40); putV45(P.bird, r[0], r[1] + Math.sin(t * 40) * 5 * (1 - partV45(t, gone + 1, gone + 1.3)), 0, t < gone + 1.3 ? -1 : 1, 1); }
  // two roll right across the floor, and one spins on its rim, slower and slower
  P.rolls.forEach((el, i) => {
    seenV45(el, t > gone + .1 && t < K.tidy + .2);
    const u = evenV45(t, gone + .1, [3.6, 4.1][i] || 9);
    if (i < 2) { const x = i ? mixV45(880, -120, u) : mixV45(820, 1330, u), y = (i ? 738 : 700) - Math.abs(Math.sin(u * 16)) * 60 * (1 - u) * (u < .4 ? 1 : .2); putV45(el, x, y, (i ? -1 : 1) * u * (i ? 1150 : 640), i ? 1.1 : .9); }
    else {
      const w = clampV45((t - K.land + .3) / (K.ting - K.land + .3)), drop = partV45(t, gone + .1, K.land - .3), down = Math.pow(w, 3);
      // it turns like a coin: wide, thin, wide; and lies lower and lower
      const spin = Math.cos(34 * (w - w * w * .32)), flat = mixV45(1, .17, down), wide = mixV45(Math.max(.1, Math.abs(spin)), 1, down);
      const x = mixV45(880, 430, drop) + Math.cos(w * 26) * 26 * (1 - w), y = mixV45(360, 716, drop * drop);
      putV45(el, x, y + 62 * down, Math.sin(w * 44) * 16 * (1 - w) * (w > .05 ? 1 : 0), 1.3 * wide, 1.3 * flat);
    }
  });
  // and then a blur of cat: off to the right, all the way across to the
  // cupboard, back again, and into place
  const v = t - K.tidy, going = v > 0;
  seenV45(P.blur, going && t < K.end);
  cupV45(P, v < .2 ? 'shut' : v < .86 ? 'open' : 'full'); seenV45(P.cbroom, v < 0);
  if (going) {
    const x = v < .22 ? mixV45(700, 1180, v / .22) : v < .7 ? mixV45(1180, 200, (v - .22) / .48) : v < 1.1 ? mixV45(200, 1150, (v - .7) / .4) : mixV45(1150, 860, (v - 1.1) / .35), left = (v >= .22 && v < .7) || v >= 1.1;
    putV45(P.blur, x, 730 + Math.sin(v * 30) * 12, 0, left ? 1.25 : -1.25, 1.25);
    wearV45(P, t < K.end - .1 ? '' : 'broom');
    if (t >= K.end - .1) put4V45(P.boots, BROOM_AT_V45);
    // what he has swept up goes along with him, and into the cupboard
    const sweep = (el, c, j) => {
      const got = v < .22 ? c.fx > 700 && c.fx < x : c.fx > 700 || c.fx > x || v >= .7;
      if (!got) return;
      seenV45(el, v < .78); put4V45(el, [x + (left ? -60 : 60) + (c.q - .5) * 170, 650 - (j % 12) * 17, c.q * 300 + v * 900, .8]);
    };
    P.tins.forEach((el, i) => sweep(el, TINS_V45[i], i)); P.col.forEach((el, i) => sweep(el, COLUMN_V45[i], i));
    for (const el of P.props) seenV45(el, false);
    seenV45(P.rolls[2], v < .5);
  }
}
// The door gives way, they all come out, and by the time they have finished
// it is a castle again, and the coach is where it was, far down the hill.
const BACK_V45 = 2.9;
function backV45(pg, t) {
  const P = partsV45(pg), out = .5;
  cupV45(P, t < out ? 'full' : t < 2.5 ? 'open' : 'shut'); seenV45(P.cbroom, t > 1.7);
  lightV45(P, mixV45(5, 0, partV45(t, .3, 2.3)));
  const come = (el, z, t0, c) => {
    seenV45(el, t > t0);
    const p = arcV45([CUP_V45[0], CUP_V45[1] + (c.q - .5) * 200, 0, .5], z, partV45(t, t0, t0 + .75), 60 + c.q * 190, c.turn);
    put4V45(el, p);
  };
  const N = TINS_V45.length;
  P.tins.forEach((el, i) => come(el, homeV45(TINS_V45[i]), out + i / N * .95, TINS_V45[i]));
  P.col.forEach((el, i) => come(el, columnV45(i, 0, 0), i > 7 ? out + .5 + i * .04 : out + .95 + i * .05, COLUMN_V45[i]));
  P.props.forEach((el, i) => { const u = partV45(t, 1.3 + i * .1, 1.75 + i * .1); seenV45(el, u > 0); el.setAttribute('transform', `translate(0,${f(-240 * (1 - u))})`); el.style.opacity = u.toFixed(2); });
  seenV45(P.shade, t > 1.2);
  // he had hoped it would hold
  const top = topV45(0, 0), j = evenV45(t, 1.55, 2.25);
  if (t < out) { put4V45(P.boots, BROOM_AT_V45); wearV45(P, 'broom'); }
  else if (t < 1.55) { putV45(P.boots, 860, 768 - Math.abs(Math.sin((t - out) * 7)) * 40, 0, 2); wearV45(P, 'us'); }
  else { const p = arcV45([860, 768, 0, 2], [top[0], top[1], 0, BK_V45], j, 130); put4V45(P.boots, p); wearV45(P, j < 1 ? 'leap' : 'proud'); }
  const r = arcV45([108, 203, 0, 1], [...PERCH_V45, 0, 1], partV45(t, out, 2.4), 110);
  putV45(P.bird, r[0], r[1] + (t > out && t < 2.3 ? Math.sin(t * 40) * 5 : 0), 0, 1);
}

/* ---------- beside it: why a tall tower falls ---------- */

// Two towers of the same six blocks, each stuck together: three, two, one,
// and the other way up. Both are pushed over by the same 20 degrees about the
// corner of their foot. The middle of the first is 1.17 blocks up and its foot
// reaches 1.5 blocks out, so it would have to lean 52 degrees to fall; the
// middle of the second is 1.83 up and its foot reaches only half a block, so
// it goes at 15.
const BLK_V45 = 47, PUSH_V45 = 20;
// (When it goes, its wider rows come down on their edge at 63 degrees.)
const FLAT_V45 = 63.4;
const TOWERS_V45 = [{ x: 190, rows: [3, 2, 1], up: 7 / 6 }, { x: 402, rows: [1, 2, 3], up: 11 / 6 }];
function blocksV45(rows) {
  const b = BLK_V45, cols = ['#c8553f', '#e0b04a', '#5f8f9a', '#7d9c55', '#b7723f', '#8a6aa0'];
  let s = '', i = 0;
  rows.forEach((n, r) => { for (let j = 0; j < n; j++) { const x = (j - n / 2) * b, y = -(r + 1) * b; s += rct(x, y, b, b, cols[i++], 2.6, INK, { rx: 4 }) + pth(`M${f(x + 9)} ${y + 13} h${b - 22}`, 'none', 2.4, 'rgba(255,255,255,.45)'); } });
  return s;
}
const midDotV45 = () => circ(0, 0, 11, '#fffbe9', 2.8) + circ(0, 0, 5, '#b3262c', 0, 'none');
// A hand with its finger out, pushing to the right; the fingertip at 0,0.
function pushHandV45() {
  const S = '#f3cfa8';
  return limb('M-82 24 L-60 14', 24, '#4f7d3a') + pth('M-56 -8 C-40 -14 -28 -10 -26 -7 L-4 -7 Q4 0 -4 7 L-26 8 C-26 26 -40 32 -58 28Z', S, 2.6) + pth('M-28 8 q-10 4 -18 0 M-28 16 q-10 4 -18 1', 'none', 1.8, '#a9744a');
}
function vTowersV45() {
  const b = BLK_V45, gy = 334;
  let s = vigSheet('Why a Tall Tower Falls', 5145, 30);
  s += pth(`M40 ${gy} H560`, 'none', 3.4, SEPIA) + ln(300, 96, 300, 408, '#c9b083', 2, { 'stroke-dasharray': '3 8' });
  let d = rct(36, 90, 528, 250, 'transparent', 0, 'none');
  TOWERS_V45.forEach((T, i) => {
    const w = T.rows[0] * b;
    // its foot, marked on the ground
    d += rct(T.x - w / 2, gy + 3, w, 11, i ? '#c8453a' : '#4f8a3f', 2, INK, { rx: 3 });
    d += `<g class="ghostV45">${g(`translate(${T.x},${gy})`, blocksV45(T.rows).replace(/fill="[^"]*"/g, 'fill="none"').replace(/stroke="[^"]*"/g, `stroke="${SEPIA}"`), { opacity: .28 })}</g>`;
    d += `<g class="towV45" transform="translate(${T.x + w / 2},${gy}) rotate(${PUSH_V45})">${g(`translate(${-w / 2},0)`, blocksV45(T.rows))}</g>`;
    d += `<g class="plumbV45">${plumbV45(i, PUSH_V45)}</g>`;
    d += `<g class="handV45" style="display:none">${pushHandV45()}</g>`;
  });
  s += `<g data-tap="towersV45" data-px="300" data-py="200">${d}</g>`;
  // what happens next
  s += `<g class="nextV45">${pth('M278 168 C254 132 214 118 178 124', 'none', 4, '#4f8a3f') + pth('M192 112 L174 125 L194 136', 'none', 4, '#4f8a3f') + pth('M520 190 C546 214 552 250 540 288', 'none', 4, '#c8453a') + pth('M528 272 L539 292 L554 277', 'none', 4, '#c8453a')}</g>`;
  s += note(160, 378, 'wide foot:', 25, 'middle') + note(160, 405, 'back it comes', 25, 'middle') + note(436, 378, 'narrow foot:', 25, 'middle') + note(436, 405, 'over it goes', 25, 'middle');
  s += g('translate(74,448)', midDotV45()) + note(94, 443, 'When its middle leans out past its foot,', 24) + note(94, 469, 'a tower falls.', 24);
  return s;
}
// The middle of tower i when it leans a degrees, and the line straight down from it.
function plumbV45(i, a) {
  const T = TOWERS_V45[i], b = BLK_V45, w = T.rows[0] * b, gy = 334, r = a * Math.PI / 180, x0 = -w / 2, y0 = -T.up * b;
  const x = T.x + w / 2 + x0 * Math.cos(r) - y0 * Math.sin(r), y = gy + x0 * Math.sin(r) + y0 * Math.cos(r);
  return pth(`M${f(x)} ${f(y)} L${f(x)} ${gy + 8}`, 'none', 7, '#fffbe9') + pth(`M${f(x)} ${f(y)} L${f(x)} ${gy + 8}`, 'none', 3, INK, { 'stroke-dasharray': '7 7' }) + g(`translate(${f(x)},${f(y)})`, midDotV45());
}
// Push them both, just as hard: one rocks back, and the other goes right over.
function towersAtV45(c, t) {
  const q = s => [...c.svg.querySelectorAll(s)], tow = q('.towV45'), pl = q('.plumbV45'), hands = q('.handV45');
  const push = partV45(t, .5, 1.3), again = partV45(t, 3.6, 4.2);
  TOWERS_V45.forEach((T, i) => {
    const w = T.rows[0] * BLK_V45, set = partV45(t, 0, .35);
    let a = PUSH_V45 * (1 - set) + PUSH_V45 * push;
    if (t > 1.3) {
      const u = t - 1.3;
      if (i) { a = PUSH_V45 + (FLAT_V45 - PUSH_V45) * Math.min(1, u * u / .36); if (u > .6) a -= Math.abs(Math.sin((u - .6) * 9)) * 7 * Math.exp(-4 * (u - .6)); a = mixV45(a, PUSH_V45, again); }
      else { a = PUSH_V45 * Math.cos(u * 5) * Math.exp(-1.5 * u); if (a < 0) a *= -.35; a = mixV45(a, PUSH_V45, again); }
    }
    tow[i].setAttribute('transform', `translate(${T.x + w / 2},334) rotate(${f(a)})`);
    seenV45(pl[i], !i || t < 1.75 || t > 4); if (t > 4 || t < 1.75 || !i) pl[i].innerHTML = plumbV45(i, a);
    // the hand pushes at the top, on the left
    const H = (i ? 2.5 : 1.5) * BLK_V45, L = (i ? 3 : 2) * BLK_V45, r = Math.min(a, PUSH_V45) * Math.PI / 180, lx = -w / 2 - L / 2, hx = lx * Math.cos(r) + H * Math.sin(r), hy = lx * Math.sin(r) - H * Math.cos(r);
    seenV45(hands[i], t > .3 && t < 1.7);
    putV45(hands[i], T.x + w / 2 + hx - 2 - 40 * (1 - partV45(t, .3, .5)) - 50 * partV45(t, 1.32, 1.7), 334 + hy, 0, 1);
  });
  for (const el of q('.nextV45')) el.style.opacity = t > .2 && t < 4.1 ? 0 : 1;
}
function tapTowersV45(c) {
  const el = c.el;
  if (el.busyV45 || reduceMotion.matches) return;
  el.busyV45 = true;
  const t0 = performance.now(), step = now => {
    const t = (now - t0) / 1000;
    if (!el.isConnected) return;
    towersAtV45(c, Math.min(t, 4.3));
    if (t < 4.3) requestAnimationFrame(step); else el.busyV45 = false;
  };
  requestAnimationFrame(step);
  c.pop(470, 300, 'crash!', 44, 1900);
}

function tapCastleV45(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  const n = pg.tinsV45 || 0;
  if (n < 4) {
    pg.tinsV45 = n + 1;
    playV45(pg, ADD_V45, t => addV45(pg, n, t), () => standV45(pg, n + 1));
    sayV45(c, 1110, 388, ['clank!', 'clonk!', 'CLANK!', 'CLONK!'][n], 46 + n * 8, .72);
    if (n) sayV45(c, 760, 300 - n * 20, ['', 'ooh…', 'whoa…', 'whoooOOOAA…'][n], 40 + n * 6, 1.15);
  } else if (n === 4) {
    pg.tinsV45 = 5;
    playV45(pg, CRASH_V45.stop, t => crashV45(pg, t), () => cleanV45(pg));
    if (!reduceMotion.matches) {
      sayV45(c, 416, 540, 'clip, clop…', 46, .05);
      sayV45(c, 1000, 60, 'tink.', 34, CRASH_V45.tink);
      sayV45(c, 620, 330, 'CRASH!', 170, CRASH_V45.go + .5);
      sayV45(c, 430, 620, 'wubba wubba wubba', 36, 2.7);
      sayV45(c, 430, 690, 'ting.', 46, CRASH_V45.ting);
      sayV45(c, 620, 470, 'WHOOSH!', 90, CRASH_V45.tidy + .15);
    }
    sayV45(c, 1010, 400, '♪', 54, CRASH_V45.end); sayV45(c, 1070, 350, '♫', 46, CRASH_V45.end + .4);
  } else {
    pg.tinsV45 = 0;
    playV45(pg, BACK_V45, t => backV45(pg, t), () => standV45(pg, 0));
    sayV45(c, 250, 230, 'creeeak…', 44, 0); sayV45(c, 330, 330, 'SPROING!', 90, .5); sayV45(c, 1060, 300, 'clang!', 54, 2.25);
  }
}
// The cupboard: he could start by taking out the broom. (When it is full,
// touching it at all is a mistake.)
function tapCupV45(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  if (pg.tinsV45 === 5) { tapCastleV45(c); return; }
  const P = partsV45(pg);
  cupV45(P, 'open');
  c.pop(150, 210, 'creak…', 40);
  clearTimeout(pg.cupV45);
  pg.cupV45 = setTimeout(() => { if (!pg.playingV45 && pg.tinsV45 !== 5) cupV45(P, 'shut'); }, 1900);
}
// The window: how far off are they now?
function tapWindowV45(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  const n = pg.tinsV45 || 0;
  for (const q of ['.coachgV45', '.trotgV45']) c.once(c.svg.querySelector(q), 'trotV45', 1500);
  c.pop(416, 540, n === 5 ? 'Neigh!' : 'clip, clop…', 24 + n * 9);
}
const TAPS_V45 = { castleV45: tapCastleV45, cupV45: tapCupV45, windowV45: tapWindowV45, towersV45: tapTowersV45 };
const NOTE_V45 = 'The long room at night, by the light of a lantern. Boots was supposed to be tidying up. He has built an enormous castle out of the ogre’s empty pie tins instead: two towers, a gate made of a cooling rack, a bridge, a wooden spoon with a napkin for a flag; and he stands on top of it with a tart tin for a crown, holding one more. Far down the hill, in the big dark window, are two tiny coach lamps. Each tap adds one more tin: he jumps, it goes under his feet, the tower leans further, he ends up on one foot, and the robin brings him another from the pile on the floor; and each time the lamps are nearer. The fifth time they shine straight in at the window. He looks at it, he looks at us, the robin lands on the very top, and CRASH: tins everywhere, rolling, one spinning round and round on its rim, slower, slower, ting. Then there is a blur of cat, not one tin is to be seen, and he is leaning on a broom, whistling; but one cupboard door is bulging. The next tap lets them all out, and the castle is back. Tap the cupboard, and there is the broom, with a cobweb on it; tap the window to hear how far off they are. Beside it, why a tall tower falls: two towers of the same six blocks, pushed just as far. The one that is wide at the bottom has its middle still over its foot, and comes back up; the one that is narrow at the bottom has its middle out past its foot, and over it goes. Tap it to push them both.';
