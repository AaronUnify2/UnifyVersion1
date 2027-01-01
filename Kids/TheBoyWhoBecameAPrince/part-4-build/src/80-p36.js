/* ---------- the end: Boots's plan ---------- */
// Boots has a plan. He drew it on a scroll in Part Two, and had another look at
// it at the end of Part Three: a coin, his boots and his bag, three gifts for
// the king, and a crown. Everything is ticked but the crown. Now the boy has a
// house: that goes on the plan too, and gets its tick. The crown doesn't: not
// yet. (That is for the very last page of Part Seven.)
const AT_N36 = { x: 386, y: 644, k: 1.84, sit: 1.86, plan: [482, 276, 1.2] };

// The plan, unrolled. It is drawn like Part Three's (planN42, and planAgain in
// Part Two), but it is unrolled one picture further, because there is a
// place on it for a house. The middle of it is at 0,0, about 480 wide.
// open: how far it is unrolled, 0 to 1; house: how much of the little house he
// has drawn, 0 to 1; done: how much of its tick.
function planN36(open = 1, house = 1, done = 1) {
  const gift = [
    g('translate(0,11) scale(.13)', roastTurkey()),
    g('translate(0,7) scale(.105)', fishPlatter({ still: true, lemon: true })),
    g('translate(0,4)', ell(-1, 2, 12, 8, '#8b8580', 1.5) + circ(10, 0, 6, '#8b8580', 1.5) + circ(8, -6, 3.6, '#e9a9ae', 1.1) + circ(13, -1, 1.2, INK, 0, 'none') + pth('M-12 4 C-22 6 -20 -6 -26 -3', 'none', 2, '#e08f98'))
  ];
  const tick = (x, y) => pth(`M${x} ${y} l7 8 l13 -19`, 'none', 5, '#3f7a35', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const ring = x => circ(x, 0, 32, '#f7edd3', 2, SEPIA), xs = [-192, -118, 0, 118, 192];
  let s = g('translate(-240,-58)', parchment(480, 116, 12));
  s += ring(xs[0]) + g(`translate(${xs[0]},0)`, goldCoin(18)) + tick(xs[0] + 10, 24);
  s += ring(xs[1]) + g(`translate(${xs[1]},0)`, g('translate(-10,17) scale(.36)', bootAlone(1)) + g('translate(12,-8) scale(.3)', sack(32, 66))) + tick(xs[1] + 10, 24);
  s += rct(-74, -34, 148, 68, '#f7edd3', 2, SEPIA, { rx: 32 });
  for (let i = 0; i < 3; i++) s += g(`translate(${(i - 1) * 46},-2)`, gift[i]) + tick((i - 1) * 46 + 4, 24);
  s += `<g class="houseN36">${houseN36(house, done)}</g>`;
  s += `<g class="crownN36">${ring(xs[4]) + g(`translate(${xs[4]},0)`, courtHat({ hat: 'crown' }, 0, 20, 21))}</g>`;
  // the two rollers, and only as much of the paper as there is between them
  const w = 244 * open;
  let roll = w < 16 ? rct(-16, -56, 32, 112, '#f3e6c4', 1.6, SEPIA) + rct(-16, -8, 32, 12, '#9e2b2f', 1.4, SEPIA) : '';
  for (const k of [-1, 1]) roll += rct(k * Math.max(16, w) - 8, -66, 16, 132, '#d9c39a', 2, SEPIA, { rx: 7 });
  return `<clipPath id="planN36"><rect class="openN36" x="${f(-w)}" y="-80" width="${f(w * 2)}" height="160"/></clipPath><g clip-path="url(#planN36)">${s}</g><g class="rollersN36">${roll}</g>`;
}
// The little house, as much of it as he has drawn: the ring, the walls, the
// roof, the chimney and the door, each a stroke of the pencil; then its colours.
function houseN36(part, done) {
  const lines = [
    'M118 -32 A32 32 0 0 1 118 32 A32 32 0 0 1 118 -32',
    'M102 -3 L102 17 L134 17 L134 -3',
    'M96 0 L118 -20 L140 0 Z',
    'M127 -12 L127 -22 L133 -22 L133 -6',
    'M113 17 L113 5 L123 5 L123 17'
  ];
  let s = '';
  const ink = Math.max(0, Math.min(1, part * 6 - 5));
  s += circ(118, 0, 31, '#f7edd3', 0, 'none', { opacity: f(ink) }) + `<g opacity="${f(ink)}">${rct(127, -22, 6, 16, '#b5603a', 0, 'none') + rct(102, -3, 32, 20, '#e9d9b4', 0, 'none') + pth('M96 0 L118 -20 L140 0Z', '#b5452f', 0, 'none') + rct(113, 5, 10, 12, '#7a4c22', 0, 'none')}</g>`;
  lines.forEach((d, i) => { const k = Math.max(0, Math.min(1, part * 6 - i)); if (k > 0) s += pth(d, 'none', 2, SEPIA, { pathLength: 1, 'stroke-dasharray': `${f2N33(k)} 2`, 'stroke-linejoin': 'round' }); });
  if (done > 0) s += pth('M128 24 l7 8 l13 -19', 'none', 5, '#3f7a35', { pathLength: 1, 'stroke-dasharray': `${f2N33(done)} 2`, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return s;
}
// Where the pencil's point is, on the plan, when that much is drawn.
function pointN36(part, done) {
  if (done > 0) return done < .35 ? [128 + 20 * done, 24 + 22 * done] : [135 + 20 * (done - .35), 32 - 29 * (done - .35)];
  const i = Math.min(4, Math.floor(part * 6)), k = Math.min(1, part * 6 - i), a = k * Math.PI * 2;
  return [[118 + 32 * Math.sin(a), -32 * Math.cos(a)], [102 + 32 * k, 17 - 20 * Math.abs(2 * k - 1)], [96 + 44 * k, -20 + 20 * Math.abs(2 * k - 1)], [127 + 6 * k, -18 - 4 * Math.sin(a / 2)], [113 + 10 * k, 17 - 12 * Math.sin(a / 2)]][i];
}

// Boots standing up with the plan: reaching down into his boot for it, and
// holding it up over his head in both paws. Like Part Three's holdN42; his tail
// is drawn apart, with the pencil in it.
BOOTS_POSES.holdN36 = Object.assign({}, BOOTS_POSES.stand, {
  arms: [[[-16, -98], [-46, -120], [-46, -158]], [[16, -98], [48, -120], [54, -158]]], tail: 'M0 -50 L0 -49'
});
BOOTS_POSES.restN36 = Object.assign({}, BOOTS_POSES.stand, { tail: 'M0 -50 L0 -49' });
BOOTS_POSES.boot36 = Object.assign({}, BOOTS_POSES.stand, {
  S: [5, -95], head: [13, -116, 12],
  arms: [[[-11, -90], [-30, -74], [-24, -56]], [[21, -88], [38, -62], [25, -38]]], tail: 'M0 -50 L0 -49'
});
// His tail, with the pencil held in the tip of it, its point at x, y (in Boots's
// own measure). out: 0 with no pencil, 1 with it.
function tailN36(x, y, out) {
  const turn = -24 * out, a = turn * Math.PI / 180, tx = x - Math.sin(a) * 33, ty = y + Math.cos(a) * 33;
  let s = catTail(`M14 -46 C${f(60 + (tx - 50) * .5)} ${f(-36)} ${f(tx + 34)} ${f(ty + 62)} ${f(tx)} ${f(ty)}`);
  if (out > .5) s += g(`translate(${f(tx)},${f(ty)}) rotate(${f(turn)})`, rct(-4, -20, 8, 42, '#b5452f', 1.8, INK, { rx: 1.5 }) + pth('M-4 -20 L0 -33 L4 -20Z', '#ecd2a0', 1.6) + pth('M-1.6 -28 L0 -33 L1.6 -28Z', INK, 1, INK) + rct(-4, 16, 8, 6, GOLD, 1.4));
  const tip = 'M-7 5 C-3 11 6 9 8 2', at = { transform: `translate(${f(tx)},${f(ty)})` };
  return s + pth(tip, 'none', 12, INK, at) + pth(tip, 'none', 8, CAT.dark, at);
}
// His eyes, looking any way at all; dx and dy from -1 to 1.
function eyesN36(hx, hy, dx, dy) {
  let s = '';
  for (const k of [-1, 1]) {
    const x = hx + k * 8.8, y = hy - 1.8;
    s += ell(x, y, 5.6, 5, CAT.eye, 1.2) + ell(x + dx * 2.8, y + dy * 2, 2, 2.9, INK, 0, 'none') + circ(x + dx * 2.8 + .9, y + dy * 2 - 1.2, .9, '#fff', 0, 'none');
  }
  return s;
}
// The plan rolled up, standing in the top of his boot.
const rolledN36 = () => rct(-2.4, -31, 4.8, 40, '#c9b088', 1.3, SEPIA, { rx: 2 }) + rct(-8, -25, 16, 32, '#f3e6c4', 1.6, SEPIA, { rx: 2 }) + ell(0, -25, 8, 2.6, '#e2d0a4', 1.4, SEPIA) + ln(4, -22, 4, 6, '#d9c39a', 1.6) + rct(-8.4, -14, 16.8, 4.4, '#9e2b2f', 1.1, SEPIA);

// Boots on the step: sitting, as he is drawn and printed; and a place for him
// to stand up with his plan.
function bootsPlanN36() {
  const { x, y, sit } = AT_N36;
  const seated = bootsSitSide4('smug', 'closed').replace(sideBoot4(4, .84), g('translate(-4,-27) rotate(-14)', rolledN36()) + sideBoot4(4, .84));
  return ell(x + 2, y + 8, 92, 8, 'rgba(40,25,15,.3)', 0, 'none') + `<g data-tap="planN36" data-px="${x + 4}" data-py="390">${rct(300, 410, 190, 246, 'transparent', 0, 'none')}` +
    `<g class="sitN36"><g class="purrE4">${g(`translate(${x},${y - 4}) scale(${sit})`, fineLines(seated, .8))}</g></g><g class="standN36"></g></g>`;
}
const WHEN_N36 = { up: 350, reach: 800, out: 1150, open: 1750, flat: 2350, draw: 2900, drawn: 4700, tick: 5000, ticked: 5350, crown: 6200, coach: 7400, no: 8700, back: 9300, roll: 9700, away: 10300, sit: 10700, end: 11000 };
// Boots, t milliseconds after he was tapped.
function planAtN36(t) {
  const W = WHEN_N36, { x, y, k } = AT_N36, [px, py, pk] = AT_N36.plan;
  // from standing, down to his boot, up over his head; and the other way again
  const down = easeN32(t, W.up, W.reach) - easeN32(t, W.out, W.out + 250) + easeN32(t, W.roll + 250, W.away) - easeN32(t, W.away + 100, W.sit), up = easeN32(t, W.out + 150, W.open) - easeN32(t, W.roll, W.roll + 350);
  const A = up > .001 ? 'restN36' : 'restN36', B = up > .001 ? 'holdN36' : 'boot36', n = up > .001 ? up : Math.max(0, down);
  const open = easeN32(t, W.open, W.flat) - easeN32(t, W.back, W.roll), part = Math.max(0, Math.min(1, (t - W.draw) / (W.drawn - W.draw))), done = Math.max(0, Math.min(1, (t - W.tick) / (W.ticked - W.tick)));
  // what he is looking at: his house, the crown, the coach far down the road
  const look = [[W.open, .2, -.4], [W.draw - 200, .9, -1], [W.crown - 300, 1, -1], [W.coach - 300, 1, .1], [W.no - 100, 1, .1], [W.no + 250, .6, -1], [W.back, 0, 0]];
  const dx = alongN32(t, [[W.out, 0]].concat(look.map(([a, b]) => [a + 200, b]))), dy = alongN32(t, [[W.out, .6]].concat(look.map(([a, , b]) => [a + 200, b])));
  // the pencil: on the house, then over the crown, nearer… and away again
  const toPlan = (u, v) => [(px + u * pk - x) / k, (py + v * pk - y) / k], rest = [76, -84];
  const line = pointN36(part, done), over = [186, 30 + 3 * Math.sin(t / 70)];
  const on = easeN32(t, W.draw - 450, W.draw) - easeN32(t, W.ticked + 150, W.ticked + 600), near = easeN32(t, W.crown - 100, W.crown + 400) - easeN32(t, W.no, W.no + 450);
  const P = toPlan(...line), C = toPlan(...over), at = i => rest[i] + (P[i] - rest[i]) * on + (C[i] - rest[i]) * near;
  const hasPencil = t > W.open && t < W.back + 200 ? 1 : 0;
  const tail = tailN36(at(0), at(1), hasPencil);
  // drawing him: the plan is behind his paws, his tail in front of it
  const no = t > W.no - 50 && t < W.no + 600 ? Math.sin((t - W.no + 50) / 650 * Math.PI * 3) * 6 : 0;
  const blend = {}, a = BOOTS_POSES[A], b = BOOTS_POSES[B], mix = (u, v) => typeof u === 'number' ? u + (v - u) * n : Array.isArray(u) ? u.map((w, i) => mix(w, v[i])) : u;
  for (const q in a) blend[q] = mix(a[q], b[q]);
  blend.head = [blend.head[0], blend.head[1], blend.head[2] + no];
  BOOTS_POSES.nowN36 = blend;
  const [hx, hy] = blend.head;
  const cat = bootsUp('nowN36', { eyes: 'bright' }).replace(/(<g class="chead">[\s\S]*?)(<\/g>)/, (m, p, q) => p + eyesN36(hx, hy, dx, dy) + q);
  // where the rolled plan is: in his boot, or in his paw, or over his head
  const inHand = t > W.reach - 40 && t < W.away - 120, paw = blend.arms[1][2];
  const at2 = inner => g(`translate(${x},${y}) scale(${k})`, inner);
  let scroll = '';
  const lift = easeN32(t, W.open - 250, W.open) - easeN32(t, W.roll, W.roll + 200);
  const from = [x + paw[0] * k, y + (paw[1] - 8) * k], sx = from[0] + (px - from[0]) * lift, sy = from[1] + (py - from[1]) * lift, size = .5 + (pk - .5) * lift;
  const held = g(`translate(${f(sx)},${f(sy)}) scale(${f2N33(size)})`, planN36(Math.max(.03, open), part, done));
  if (!inHand) scroll = at2(g('translate(17,-36) rotate(8)', rolledN36()));
  return ell(x, y + 6, 62, 7, 'rgba(40,25,15,.3)', 0, 'none') + (inHand && lift > .5 ? held : '') + (lift > .5 ? '' : at2(tail)) + (inHand ? '' : scroll) + at2(cat) + (inHand && lift <= .5 ? held + at2(catArm(...blend.arms[1])) : '') + (lift > .5 ? at2(tail) : '');
}
// Tap Boots: he gets up, pulls his plan out of his boot and unrolls it, and with
// the pencil in the end of his tail he draws a little house on it, scritch,
// scritch, and ticks it. Then he looks at the crown; and down the road, at the
// coach… not yet. And he rolls it up again.
function tapPlanN36(c) {
  const el = c.el, sit = el.querySelector('.sitN36'), stand = el.querySelector('.standN36'), W = WHEN_N36, coach = c.pg.querySelector('[data-tap="coachE4"]');
  const say = (t, x, y, w, size) => [t, () => c.pop(x, y, w, size)];
  playN32(el, c, W.end, t => {
    const on = t > W.up - 200 && t < W.sit;
    sit.setAttribute('opacity', on ? 0 : 1);
    stand.innerHTML = on ? planAtN36(t) : '';
  }, [
    say(W.draw + 100, 650, 176, 'scritch, scritch…', 38),
    say(W.tick + 150, 690, 180, 'tick!', 56),
    say(W.crown + 200, 880, 250, 'hmm…', 46),
    [W.coach, () => { if (coach) c.once(coach, 'comingE4', 2600); }],
    say(W.no - 100, 890, 250, 'not yet.', 56),
    [W.sit + 50, () => { c.once(el, 'purringE4', 1500); c.pop(440, 400, 'prrrrr…', 40); }]
  ], [W.flat + 100, W.ticked + 100, W.coach + 200]);
}
