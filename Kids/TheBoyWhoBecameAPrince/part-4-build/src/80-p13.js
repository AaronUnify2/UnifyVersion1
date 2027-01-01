/* =====================================================================
   PAGE 13 · as level as a tabletop
   The prince remembers his books: dig long ditches across the hill, as level
   as a tabletop. We are down low by the line he is scratching in the mud with
   his stick, and everybody is watching him do it: the farmer's boy, the king,
   the farmer, his wife and his girl.
   Each tap scratches one more stretch, and when the line is right across the
   page the boy puts a turnip on it. It wobbles, and it does not roll: that
   is what level means. The next tap starts again.
   Tap the boy before that, and he puts his turnip down on the hill instead,
   and away it rolls.
   ===================================================================== */

const LINE_N13 = 672;                                  // how far down the picture the line is
const TIPS_N13 = [430, 640, 850, 1080, 1360];          // where the stick gets to, tap by tap
const PRINCE_N13 = { y: 776, k: 1.85, tip: 230 };      // the stick's end is this far to his right
const BOY_N13 = { x: 520, y: 652, k: 1.72 }, BASKET_N13 = [610, 650];

// The measurements of anybody: shoulders, waist, and so on (feet at 0,0).
function fitN13(sp) {
  const H = sp.H, r = sp.headR, head = -H + r * 1.15, sh = head + r * .92 + H * .03, hip = H * .14 * .8;
  return { H, r, head, sh, sy: sh + H * .03, waist: sh + H * sp.torso, hip, tw: hip * 1.08 };
}
// A turnip as round as a ball, its middle at 0,0, with a tuft of leaf.
function ballTurnipN13() {
  let s = [-34, 4, 38].map((a, i) => g(`translate(0,-18) rotate(${a})`, pth('M0 2 C-9 -6 -9 -18 0 -25 C9 -18 9 -6 0 2Z', ['#5f8f3a', '#78a848', '#6a9a40'][i], 2))).join('');
  s += circ(0, 0, 23, '#f6efe0', 2.6) + pth('M-22.4 4 C-26 -14 -14 -23 0 -23 C14 -23 26 -14 22.4 4 C16 9 12 1 6 5 C0 9 -4 2 -10 6 C-15 9 -19 6 -22.4 4Z', '#a8578f', 0, 'none') + circ(0, 0, 23, 'none', 2.6);
  return s + pth('M-14 -9 q4 -7 11 -8', 'none', 3, 'rgba(255,255,255,.7)') + pth('M-3 15 q5 3 9 -1', 'none', 1.6, '#b9a98e');
}
// The farmer's boy, squatting at the line. hands: where his two hands are.
function squatBoyN13(hands, face) {
  const sp = FIELD_BOY, F = fitN13(sp), H = F.H, drop = -H * .2 - F.waist;
  let s = '';
  for (const k of [-1, 1]) {
    const hip = [k * H * .05, -H * .18], knee = [k * H * .23, -H * .27], foot = [k * H * .19, -H * .03];
    s += limb(`M${f(knee[0])} ${f(knee[1])} L${f(foot[0])} ${f(foot[1])}`, H * .072, sp.socks) + limb(`M${f(hip[0])} ${f(hip[1])} L${f(knee[0])} ${f(knee[1])}`, H * .095, sp.pants) + ell(foot[0] + k * H * .03, -H * .02, H * .066, H * .034, sp.shoes, 2.5);
  }
  HANDS_N12 = hands.map(([x, y]) => [x, y - drop]);
  // (his standing legs come first in the drawing: ten pieces)
  return fineLines(s + g(`translate(0,${f(drop)})`, person(sp, { arms: { L: 'handsN12', R: 'handsN12' }, face }).replace(/^(<[^>]*\/>){10}/, '')), .8);
}
// His hands, in his own measure: round the turnip, or reaching to the basket.
const HUG_N13 = [[-15, -44], [15, -44]];

/* ---------- the people watching ---------- */
// Each one: who, where, how big, and how they look at it. look: -1 to 1,
// which way their eyes go; mood: 'wait', 'hush' or 'wow'.
const CROWD_N13 = [
  { sp: KING, x: 674, y: 640, k: 1.36, arms: { L: 'hip', R: 'beard' } },
  { sp: FIELD_FARMER, x: 884, y: 632, k: 1.38, arms: { L: 'scratch', R: 'hip' } },
  { sp: FIELD_WIFE, x: 1038, y: 640, k: 1.34, arms: { L: 'hip', R: 'hip' } },
  { sp: FIELD_GIRL, x: 786, y: 650, k: 1.5, arms: { L: 'clasp4', R: 'clasp4' } }
];
const MOODS_N13 = { wait: { brows: 'puzzled', mouth: 'small' }, hush: { brows: 'shock', mouth: 'O' }, wow: { brows: 'normal', mouth: 'grin' } };
function watcherN13(i, look, mood) {
  const w = CROWD_N13[i], face = Object.assign({ eyes: 'open', look: look || .01, lookDown: true }, MOODS_N13[mood]);
  const arms = mood === 'wow' && i ? { L: 'up', R: 'up' } : w.arms;
  return g(`translate(${w.x},${w.y}) scale(${w.k})`, fineLines(person(w.sp, { arms, face }) + (w.sp === KING ? beardHand(KING, 1) : ''), .8));
}

/* ---------- the picture ---------- */
// The scratched line, from x0 to x1, and the crumbs of earth beside it.
function grooveN13(x0, x1) {
  const r = rng(1313); let d = `M${x0} ${LINE_N13}`, crumbs = '';
  for (let x = x0 + 20; x <= x1; x += 20) d += ` L${x} ${f(LINE_N13 + 1.6 * Math.sin(x / 13))}`;
  for (let x = x0; x < x1; x += 13 + r() * 12) crumbs += ell(x, LINE_N13 + 15 + r() * 7, 5 + r() * 5, 3.4 + r() * 2, '#b98f5e', 1.3, MUD4.edge);
  return pth(d, 'none', 17, MUD4.edge) + pth(d, 'none', 10, '#3c2616') + crumbs;
}
function pLineN13() {
  const r = rng(1314), top = x => 262 - 30 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 6 * Math.sin(x / 66), K = PRINCE_N13;
  let s = greySky4('skyN13', .62, 380);
  s += northMountain(780, 380, 1380, 300) + rainCloud4(980, 56, 520, 1) + rainCloud4(560, 30, 460, 1);
  s += bareSlope4(top, 430, 1350);
  s += `<defs><linearGradient id="mudN13" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient></defs>`;
  s += pth('M-10 438 C200 426 420 440 640 432 C860 424 1040 436 1210 424 L1210 810 L-10 810Z', 'url(#mudN13)', 2.6, MUD4.edge);
  s += oldFurrows4([[464, 80, 4], [500, 96, 5], [546, 116, 6], [600, 140, 7], [748, 190, 9]], 1315);
  s += channels4([[[[196, 262], [222, 330], [186, 410], [228, 520], [180, 640], [214, 840]], 5, 64], [[[586, 236], [562, 320], [600, 400], [566, 520], [618, 640], [570, 840]], 5, 62], [[[776, 236], [800, 320], [764, 410], [806, 520], [764, 640], [812, 840]], 5, 62], [[[1066, 252], [1042, 330], [1076, 420], [1040, 520], [1078, 640], [1030, 840]], 5, 62]], { shine: 2 });
  for (let i = 0; i < 14; i++) { const x = r() * 1200, y = 520 + r() * 260, k = .6 + (y - 520) / 260; if (Math.abs(y - LINE_N13) < 34) continue; s += ell(x, y, 20 * k, 6 * k, MUD4.near, 1.4, MUD4.edge, { opacity: .75 }) + ell(x - 3 * k, y - 2.4 * k, 10 * k, 2 * k, '#c9b48f', 0, 'none', { opacity: .6 }); }
  // where the line is going, and as much of it as he has scratched
  s += pth(`M0 ${LINE_N13} H1210`, 'none', 5, '#f4e6bd', { 'stroke-dasharray': '17 14' });
  s += `<clipPath id="doneN13"><rect class="done_N13" x="-20" y="640" width="${TIPS_N13[0] + 20}" height="70"/></clipPath><g clip-path="url(#doneN13)">${grooveN13(-10, 1220)}</g>`;
  // everybody watching, on the uphill side of it
  CROWD_N13.forEach((w, i) => { s += ell(w.x, w.y + 2, 70, 9, MUD4.dark, 0, 'none', { opacity: .45 }) + `<g class="who${i}_N13">${watcherN13(i, -1, 'wait')}</g>`; });
  // the boy, his basket of turnips, and the one in his hands
  s += `<g data-tap="boyN13" data-px="${BOY_N13.x}" data-py="440">${rct(BOY_N13.x - 66, 470, 180, 196, 'transparent', 0, 'none')}${ell(BOY_N13.x, BOY_N13.y + 2, 66, 9, MUD4.dark, 0, 'none', { opacity: .5 })}`;
  s += g(`translate(${BASKET_N13[0]},${BASKET_N13[1]})`, g('translate(-16,-42) scale(.72)', ballTurnipN13()) + g('translate(14,-44) rotate(20) scale(.72)', ballTurnipN13()) + pth('M-36 -38 L36 -38 L28 0 Q0 7 -28 0Z', '#c9a05a', 2.6) + pth('M-34 -26 Q0 -18 34 -26 M-31 -13 Q0 -6 31 -13 M-18 -37 L-14 2 M0 -36 V4 M18 -37 L14 2', 'none', 2, '#8a6430') + pth('M-38 -38 Q0 -30 38 -38', 'none', 6, '#a8803e'));
  s += `<g class="boy_N13" transform="translate(${BOY_N13.x},${BOY_N13.y}) scale(${BOY_N13.k})">${squatBoyN13(HUG_N13, boyFaceN13(-1, 'wait'))}</g></g>`;
  s += `<g data-tap="boyN13" data-hint="no"><g class="ball_N13" transform="${ballAtN13()}">${ballTurnipN13()}</g>`;
  // the boy's hands again, in front of the turnip he is holding
  s += `<g class="mitts_N13">${mittsN13(HUG_N13)}</g></g>`;
  // what the prince is remembering
  s += `<g class="book_N13">${[[196, 306, 8], [176, 272, 11]].map(([x, y, q]) => circ(x, y, q, '#fbf3dc', 2.2)).join('') + bookMemory4(124, 156, 92)}</g>`;
  // and the prince himself, with his stick, his other arm as flat as a tabletop
  const [, h] = armAt(PRINCE, 'scratchLine4', 1), hx = h[0] * K.k, hy = h[1] * K.k, ty = LINE_N13 - 2 - K.y, back = [hx - (K.tip - hx) * .5, hy - (ty - hy) * .5];
  const stick = `M${f(back[0])} ${f(back[1])} L${K.tip} ${ty}`;
  s += `<g class="prince_N13" transform="translate(${TIPS_N13[0] - K.tip},${K.y})">${ell(0, 4, 112, 12, 'rgba(40,24,10,.35)', 0, 'none')}<g class="step_N13">${pth(stick, 'none', 13, INK) + pth(stick, 'none', 8, '#9a7346')}<g class="pface_N13">${princeN13('say')}</g></g></g>`;
  return `<g data-tap="lineN13" data-px="600" data-py="600" data-hint="no">${s}</g><g data-tap="lineN13" data-px="600" data-py="600">${rct(640, 650, 380, 60, 'transparent', 0, 'none')}</g>`;
}
const ROBIN_N13 = [1122, 300, .85, true];
function princeN13(mouth) {
  const face = mouth === 'hush' ? { eyes: 'open', look: -1, lookDown: true, brows: 'shock', mouth: 'small' } : mouth === 'wow' ? { eyes: 'down', brows: 'normal', mouth: 'grin' } : { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth };
  return g(`scale(${PRINCE_N13.k})`, fineLines(person(PRINCE, { arms: { L: 'flat4', R: 'scratchLine4' }, face }), .7));
}
const boyFaceN13 = (look, mood) => Object.assign({ eyes: 'open', look: look || .01, lookDown: true }, { wait: { mouth: 'smile' }, hush: { brows: 'shock', mouth: 'O' }, wow: { mouth: 'grin' } }[mood]);
// The turnip in the boy's hands, in the picture's measure.
function ballAtN13(x = BOY_N13.x, y = BOY_N13.y - 48 * BOY_N13.k, k = 1, turn = 0) { return `translate(${f(x)},${f(y)}) rotate(${f(turn)}) scale(${f(k * 100) / 100})`; }
function mittsN13(hands) {
  return hands.map(([x, y]) => circ(BOY_N13.x + x * BOY_N13.k, BOY_N13.y + y * BOY_N13.k, FIELD_BOY.H * .037 * BOY_N13.k, FIELD_BOY.skin, 2.6)).join('');
}

/* ---------- what happens, and when ---------- */
// How the picture stands when n stretches are done (n = 4: the turnip is on
// the line).
function restN13(n) {
  const on = n === 4;
  return { tip: TIPS_N13[n], step: 0, hands: on ? [[-24, -6], [24, -6]] : HUG_N13, ball: on ? [BOY_N13.x, LINE_N13 - 25, 1, 0] : null, mood: on ? 'wow' : 'wait', eye: on ? BOY_N13.x : TIPS_N13[n], book: n === 0, mitts: !on, prince: on ? 'wow' : 'say' };
}
// One more stretch; and if it is the last one, the turnip.
function scratchN13(n, t) {
  const s = restN13(Math.min(3, n)), e = easeN12, last = n === 3;
  s.tip = mixN12(TIPS_N13[n], TIPS_N13[n + 1], e(t, .1, 1.3)); s.eye = s.tip; s.book = false;
  s.step = t < 1.35 ? t : 0; s.prince = 'small';
  if (!last || t < 1.3) return s;
  // down it goes, oh so gently; they all hold their breath; and nothing
  const down = e(t, 1.6, 2.2), up = e(t, 2.3, 2.6), b = t - 2.25;
  const low = [[-15, -6], [15, -6]];
  s.hands = HUG_N13.map(([x, y], i) => [mixN12(mixN12(x, low[i][0], down), (i ? 1 : -1) * 24, up), mixN12(y, low[i][1], down)]);
  s.ball = [BOY_N13.x, mixN12(BOY_N13.y - 48 * BOY_N13.k, LINE_N13 - 25, down), 1, b > 0 ? 15 * Math.exp(-1.7 * b) * Math.sin(b * 8) : 0];
  s.eye = BOY_N13.x; s.mitts = t < 2.3;
  s.mood = t < 1.7 ? 'wait' : t < 4.1 ? 'hush' : 'wow'; s.prince = t < 1.6 ? 'small' : t < 4.1 ? 'hush' : 'wow';
  return s;
}
// Back to the beginning: he hurries backwards and rubs it out as he goes.
function rubOutN13(t) {
  const s = restN13(0), u = easeN12(t, 0, 1.2);
  s.tip = mixN12(TIPS_N13[4], TIPS_N13[0], u); s.eye = s.tip; s.step = t; s.book = false; s.prince = 'small';
  s.hands = HUG_N13; return s;
}
// The turnip put down on the hill instead: away it rolls.
function rollN13(n, t) {
  const s = restN13(n), e = easeN12, down = e(t, .05, .4), X = BOY_N13.x, Y = BOY_N13.y, u = Math.max(0, (t - .45) / 1.45), v = u * u * .7 + u * .3;
  const fetch = e(t, 1.9, 2.3) * (1 - e(t, 2.45, 2.9)), side = [[18, -34], [50, -30]];
  s.hands = HUG_N13.map(([x, y], i) => [mixN12(x, side[i][0], fetch), mixN12(mixN12(y, 2, down * (1 - e(t, .7, 1.1))), side[i][1], fetch)]);
  if (t < 1.9) s.ball = [X + 210 * v, mixN12(mixN12(Y - 48 * BOY_N13.k, LINE_N13 + 18, down), 890, v) - 20 * Math.abs(Math.sin(u * 9)) * (1 - u * .4) * (u > 0 ? 1 : 0), 1 + 1.3 * v, 700 * v];
  else s.ball = [X + (s.hands[0][0] + s.hands[1][0]) / 2 * BOY_N13.k, Y + ((s.hands[0][1] + s.hands[1][1]) / 2 - 4) * BOY_N13.k, t > 2.35 ? 1 : 0, 0];
  s.mitts = t < .4 || t > 2.3; s.book = n === 0;
  s.eye = t < 1.9 ? X + 210 * v : s.tip; s.boy = t > .5 && t < 2.3 ? 'hush' : 'wait';
  return s;
}
function poseN13(pg, s) {
  const q = c => pg.querySelector(`.${c}_N13`), again = (el, key, draw) => { if (el.dataset.now !== key) { el.dataset.now = key; el.innerHTML = draw(); } };
  if (!q('prince')) return;
  q('prince').setAttribute('transform', `translate(${f(s.tip - PRINCE_N13.tip)},${PRINCE_N13.y})`);
  q('step').setAttribute('transform', s.step ? `translate(${f(3 * Math.sin(s.step * 31))},${f(-9 * Math.abs(Math.sin(s.step * 8)))})` : '');
  q('done').setAttribute('width', f(s.tip + 20));
  if (s.book) q('book').removeAttribute('display'); else q('book').setAttribute('display', 'none');
  const look = x => Math.round(Math.max(-1, Math.min(1, (s.eye - x) / 120)) * 3) / 3;
  CROWD_N13.forEach((w, i) => { const l = look(w.x); again(q('who' + i), l + s.mood, () => watcherN13(i, l, s.mood)); });
  const h = s.hands.map(p => p.map(v => Math.round(v))), m = s.boy || s.mood, l = s.ball ? 0 : look(BOY_N13.x);
  again(q('boy'), JSON.stringify(h) + m + l, () => squatBoyN13(h, boyFaceN13(l, m)));
  again(q('mitts'), s.mitts ? JSON.stringify(h) : 'none', () => s.mitts ? mittsN13(h) : '');
  q('ball').setAttribute('transform', s.ball ? ballAtN13(...s.ball) : ballAtN13());
  again(q('pface'), s.prince, () => princeN13(s.prince));
}
function runN13(c, secs, at, end, then) {
  const pg = c.pg, t0 = performance.now(), D = pg.lineN13;
  D.busy = true;
  const stop = () => { D.busy = false; D.n = end; poseN13(pg, restN13(end)); if (then) then(); };
  if (reduceMotion.matches) return stop();
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= secs) return stop();
    poseN13(pg, at(t));
    requestAnimationFrame(step);
  };
  step();
}
function tapLineN13(c) {
  const D = c.pg.lineN13 || (c.pg.lineN13 = { n: 0, busy: false }), n = D.n, calm = reduceMotion.matches;
  // a tap that comes too soon is kept, and does the next stretch
  if (D.busy) { if (n < 3) D.more = true; return; }
  const next = () => { if (D.more) { D.more = false; tapLineN13(c); } };
  if (n === 4) return runN13(c, 1.25, rubOutN13, 0, next);
  runN13(c, n === 3 ? 5 : 1.4, t => scratchN13(n, t), n + 1, next);
  c.pop(Math.min(1060, (TIPS_N13[n] + TIPS_N13[n + 1]) / 2 + 30), 756, ['scraaatch…', 'scritch…', 'scraaaape…', 'scratch!'][n], 46, 150);
  if (n < 3) return;
  if (calm) return c.pop(640, 590, 'It doesn’t roll!', 56);
  c.later(() => c.pop(BOY_N13.x, 760, 'shh…', 44), 2400);
  c.later(() => { c.pop(600, 190, 'It doesn’t roll!', 72); c.sparks(BOY_N13.x, LINE_N13 - 30, 14, ['#fff4c0', '#f0d47a', '#ffffff'], 110, 2); }, 4100);
}
function tapBoyN13(c) {
  const D = c.pg.lineN13 || (c.pg.lineN13 = { n: 0, busy: false });
  if (D.busy || D.n === 4 || reduceMotion.matches) return tapLineN13(c);
  runN13(c, 3, t => rollN13(D.n, t), D.n);
  c.pop(900, 740, 'bump, bump, bump…', 46, 600);
  c.pop(BOY_N13.x, 440, 'oh!', 44, 1000);
}

/* ---------- beside the words: is it level? ----------
   Two ditches, seen from the side and cut open all the way along, with the
   same jugful of water in each. In the tilted one it has all run to one end.
   In the level one it lies still and even, and every sprout gets a drink.
   Tap it, and the jugs pour it in again. */
const TROUGH_N13 = { x0: 74, x1: 534, lean: 82, full: 7360 };
function jugN13() {
  return pth('M-20 -44 C-30 -24 -28 -8 -20 0 L20 0 C28 -8 30 -24 20 -44Z', '#c9774a', 2.6, SEPIA) + pth('M-20 -44 L-27 -52 L24 -52 L20 -44Z', '#b5653a', 2.4, SEPIA) + pth('M22 -40 C42 -40 42 -12 24 -12', 'none', 5, '#8a4a28') + pth('M-22 -26 Q0 -20 24 -26', 'none', 3, '#f0d8a8');
}
function sproutN13(x, y, dry) {
  return dry ? pth(`M${x} ${y} q-1 -12 6 -16 q7 -2 9 6`, 'none', 2.8, '#9a8f4a') + pth(`M${x + 14} ${y - 11} q-7 2 -7 10 q7 0 9 -8Z`, '#b3a552', 1.6, '#7d7434')
    : pth(`M${x} ${y} V${y - 20}`, 'none', 2.8, '#4f7d2f') + pth(`M${x} ${y - 16} q-14 -2 -15 -13 q14 -1 15 13Z M${x} ${y - 18} q12 -4 12 -15 q-13 1 -12 15Z`, '#78a848', 1.7, '#3f6a24');
}
// The water in the tilted ditch (a: how much), lying at its low end; and in
// the level one, spread as far as front.
function wedgeN13(top, a, t) {
  const { x0, x1, lean } = TROUGH_N13, m = lean / (x1 - x0), d = Math.sqrt(2 * a * m), y = top + 16 + lean - d, x = x1 - d / m;
  if (a < 30) return '';
  return `M${f(x)} ${f(y)} Q${f((x + x1) / 2)} ${f(y + 5 * Math.sin(t * 9) * Math.exp(-t * .8) * (t ? 1 : 0))} ${x1} ${f(y)} L${x1} ${top + 16 + lean}Z`;
}
function layerN13(top, a, front, t) {
  const { x0 } = TROUGH_N13, h = a / (front - x0), y = top + 50 - h;
  if (a < 30) return '';
  let d = `M${x0} ${top + 50}`; for (let i = 0; i <= 12; i++) { const x = mixN12(x0, front, i / 12); d += ` L${f(x)} ${f(y + (t ? 4 * Math.exp(-t * .9) * Math.sin(x / 26 - t * 8) : 0))}`; }
  return d + ` L${f(front)} ${top + 50}Z`;
}
const TOPS_N13 = [138, 328];
function vLevelN13() {
  const { x0, x1, lean, full } = TROUGH_N13, [A, B] = TOPS_N13;
  let s = vigSheet('Is It Level?', 1313, 32);
  s += `<g data-tap="pourN13" data-px="300" data-py="200">${rct(30, 88, 540, 384, 'transparent', 0, 'none')}`;
  const soil = (top, deep) => pth(`M44 ${top} H${x0} L${x0} ${top + deep[0]} L${x1} ${top + deep[1]} V${top} H556 V${top + 116 - (top === B ? 34 : 0)} H44Z`, SOIL4, 2.6, SEPIA) + hatchFill(`M44 ${top} H${x0} L${x0} ${top + deep[0]} L${x1} ${top + deep[1]} V${top} H556 V${top + 116 - (top === B ? 34 : 0)} H44Z`, 'crossHatch', .16);
  // the far side of each ditch, which the sprouts are growing on
  s += pth(`M${x0} ${A} H${x1} V${A + 16 + lean} L${x0} ${A + 16}Z`, '#c3a273', 2, SEPIA) + rct(x0, B, x1 - x0, 50, '#c3a273', 2, SEPIA);
  s += `<path class="wedge_N13" d="${wedgeN13(A, full, 0)}" fill="#8fc0dc" stroke="#4a6f8e" stroke-width="2.4" stroke-linejoin="round"/><path class="run_N13" d="" fill="none" stroke="#8fc0dc" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path class="layer_N13" d="${layerN13(B, full, x1, 0)}" fill="#8fc0dc" stroke="#4a6f8e" stroke-width="2.4" stroke-linejoin="round"/>`;
  s += [...Array(2).keys()].map(i => `<path class="fall${i}_N13" d="" fill="none" stroke="#8fc0dc" stroke-width="9" stroke-linecap="round"/>`).join('');
  s += soil(A, [16, 16 + lean]) + soil(B, [50, 50]);
  // a dashed line to show what level would be, and an arrow down the tilted floor
  s += ln(x0 + 4, A + 16, x1 - 4, A + 16, '#4a6f8e', 2.6, { 'stroke-dasharray': '9 7', opacity: .7 });
  const q = Math.atan(lean / (x1 - x0)) * 180 / Math.PI;
  s += g(`translate(150,${f(A + 16 + lean * (150 - x0) / (x1 - x0) + 17)}) rotate(${f(q)})`, straightArrow4(0, 0, 150, 0, 6));
  // the sprouts along the top of each
  s += `<g>${[190, 290, 390, 470, 546].map((x, i) => sproutN13(x, A, i < 2)).join('') + [190, 290, 390, 470, 546].map(x => sproutN13(x, B, false)).join('')}</g>`.replace(/<g>/, '<g class="green_N13">');
  TOPS_N13.forEach((y, i) => { s += g(`translate(64,${y})`, `<g class="jug${i}_N13">${g('scale(-.78,.78)', jugN13())}</g>`); });
  s += note(310, A + 142, 'tilted: it all runs to one end', 25, 'middle') + note(310, B + 110, 'level: it lies still and even', 25, 'middle');
  return s + note(300, 470, 'Water always shows you.', 25, 'middle') + '</g>';
}
function posePourN13(pg, t) {
  const q = c => pg.querySelector(`.${c}_N13`), e = easeN12, { x0, x1, lean, full } = TROUGH_N13, [A, B] = TOPS_N13, off = t === undefined;
  if (!q('wedge')) return;
  const T = off ? 9 : t, old = 1 - e(T, 0, .5), pour = e(T, .9, 2.6), a = full * (T < .9 ? old : pour), calm = T < .9 ? 0 : Math.max(.01, T - 2);
  q('wedge').setAttribute('d', wedgeN13(A, a, off ? 0 : calm));
  const front = T < .9 ? x1 : mixN12(x0 + 90, x1, e(T, .9, 2.1));
  q('layer').setAttribute('d', layerN13(B, a, front, off ? 0 : calm));
  const on = T > .75 && T < 2.6;
  // down the tilted floor, in a hurry
  const r0 = mixN12(x0 + 40, x1 - 10, e(T, 2.4, 3)), r1 = mixN12(x0 + 40, x1 - 10, e(T, .9, 1.35)), yy = x => A + 12 + lean * (x - x0) / (x1 - x0);
  q('run').setAttribute('d', T > .9 && T < 3 ? `M${f(r0)} ${f(yy(r0))} L${f(r1)} ${f(yy(r1))}` : '');
  [[A, 16 + lean * .08], [B, 44]].forEach(([y, deep], i) => q('fall' + i).setAttribute('d', on ? `M106 ${y - 34} Q112 ${y - 28} 112 ${f(mixN12(y - 20, y + deep, e(T, .75, .95)))}` : ''));
  const tip = off ? 0 : e(t, .4, .75) * (1 - e(t, 2.6, 3));
  for (const i of [0, 1]) q('jug' + i).setAttribute('transform', tip ? `translate(${f(8 * tip)},${f(-20 * tip)}) rotate(${f(62 * tip)})` : '');
}
function tapPourN13(c) {
  const pg = c.pg;
  if (pg.pourN13 || reduceMotion.matches) return;
  pg.pourN13 = true;
  const t0 = performance.now(), step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t > 5) { pg.pourN13 = false; return posePourN13(pg); }
    posePourN13(pg, t);
    requestAnimationFrame(step);
  };
  step();
}
const TAPS_N13 = { lineN13: tapLineN13, boyN13: tapBoyN13, pourN13: tapPourN13 };
