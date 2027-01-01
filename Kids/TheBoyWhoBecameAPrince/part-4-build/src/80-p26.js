/* =====================================================================
   PAGE 26 · every tree in the woodlot
   “I had my woodcutters cut down every tree in the woodlot, and plant none.
   And when those were gone, I sent them up the mountain!” Over the ogre's
   shoulder, out of the big window: stumps and stumps, and along the top the
   last of the trees. Tap him, and wherever his big finger points, trees fall:
   tock, tock, tock, until there is only one little tree left. It looks about,
   and tiptoes behind a rock, and… tock. Then they are all back.
   ===================================================================== */
const OGRE_N26 = { x: 944, y: 1128, k: 1.72 };
const mine_N26 = (x, y) => [(x - OGRE_N26.x) / OGRE_N26.k, (y - OGRE_N26.y) / OGRE_N26.k];
const SMALL_N26 = { x: 408, y: 424, h: 82, k: 1.4 }, ROCK_N26 = { x: 236, y: 428, k: 1.12 };
// His pointing hand when nothing is happening, and what it points at.
const POINT_N26 = { hand: [590, 306], at: [470, 262] };

// The top edge of what has been cut already.
const edge_N26 = x => cutTop425(x) - 36;
// The trees along the top, from left to right: [x, foot, height]. The taller
// one at 330 is the one the woodcutters are at.
const TREES_N26 = (() => {
  const r = rng(4263), list = [[330, edge_N26(330) + 22, 158]];
  for (let x = 108; x < 1180; x += 40 + r() * 14) { const h = 96 + r() * 40; if (Math.abs(x - 330) > 44) list.push([x, edge_N26(x) + 6 + r() * 16, h]); }
  return list.sort((a, b) => a[0] - b[0]);
})();
// When each comes down: one at a time to begin with, then faster and faster.
const FALL_N26 = (() => { let t = .55, gap = .44; return TREES_N26.map(([x]) => { const now = t; t += gap; gap = x > 780 ? .04 : Math.max(.15, gap * .9); return now; }); })();
const LAST_N26 = FALL_N26[FALL_N26.length - 1];
const TIMES_N26 = { eyes: LAST_N26 + .75, walk: LAST_N26 + 1.75, hid: LAST_N26 + 3.3, tock: LAST_N26 + 4.25, back: LAST_N26 + 5.4, end: LAST_N26 + 6.3 };

// The little tree. Its eyes and feet are only there when it needs them.
function small_N26() {
  let s = `<g class="feetN26" visibility="hidden">${g('translate(-9,0)', `<g class="footLN26">${ell(-2, -3, 9, 4.6, '#5a3d27', 2)}</g>`) + g('translate(9,0)', `<g class="footRN26">${ell(2, -3, 9, 4.6, '#5a3d27', 2)}</g>`)}</g>`;
  s += fir(0, 0, SMALL_N26.h).split('#2f5d4a').join('#3f7a56');
  s += `<g class="eyesN26" visibility="hidden">`;
  for (const k of [-1, 1]) s += ell(k * 7, -33, 6, 7.4, '#fff', 1.8);
  return s + `<g class="pupilsN26">${circ(-7, -32, 2.8, INK, 0, 'none') + circ(7, -32, 2.8, INK, 0, 'none')}</g><path d="M-3 -21 q3 -3 6 0" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></g>`;
}
// What he is so proud of (the same mountain, clouds and woodlot as cutView425,
// but every tree can fall).
function view_N26() {
  let s = greySky4('skyN26', .5, 330);
  s += `<linearGradient id="clearN26" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#fff0bd"/><stop offset=".42" stop-color="#fbe6b4" stop-opacity=".55"/><stop offset=".7" stop-color="#fbe6b4" stop-opacity="0"/></linearGradient>` + rct(0, 40, 1200, 330, 'url(#clearN26)', 0, 'none');
  s += northMountain(520, 362, 1180, 282, CUTTING.later, { wash: true }) + rainCloud4(1070, 150, 380, .3) + rainCloud4(862, 92, 380, 0);
  // the lower slopes behind, bare already
  let far = `M-10 ${f(edge_N26(0) - 30)}`;
  for (let x = 20; x <= 1220; x += 40) far += ` L${x} ${f(edge_N26(x) - 42 - 9 * Math.sin(x / 90))}`;
  s += pth(far + ' L1220 340 L-10 340Z', '#b9a47c', 2, '#8a7448');
  for (let x = 30; x < 1200; x += 23) for (const dy of [30, 16]) s += stump(x + (dy === 16 ? 11 : 0), edge_N26(x) - dy - 6 * Math.sin(x / 90), 3.4);
  const tree = ([x, y, h], i) => g(`translate(${f(x)},${f(y)})`, `<g class="cutN26" visibility="hidden">${stump(0, 0, h * .09)}</g><g class="treeN26" data-i="${i}">${fir(0, 0, h)}</g>`);
  const big = TREES_N26.findIndex(t => t[0] === 330);
  TREES_N26.forEach((t, i) => { if (i !== big) s += tree(t, i); });
  s += bareSlope4(edge_N26, 470, 4252);
  // the woodcutters, either side of the next one
  const [tx, ty] = TREES_N26[big];
  s += tree(TREES_N26[big], big) + `<g class="axesN26">${g(`translate(${tx - 44},${f(ty + 18)}) scale(.27)`, fineLines(axeman(WOODCUTTER), 1.4)) + g(`translate(${tx + 44},${f(ty + 22)}) scale(-.27,.27)`, fineLines(axeman(WOODCUTTER2), 1.4))}</g>`;
  // the one little tree they have missed, and a rock
  const { x: lx, y: ly } = SMALL_N26, { x: rx, y: ry } = ROCK_N26;
  s += ell(lx, ly + 1, 26, 5, 'rgba(60,50,20,.3)', 0, 'none', { class: 'shadeN26' });
  s += g(`translate(${lx},${ly})`, `<g class="smallN26">${g(`scale(${SMALL_N26.k})`, fineLines(small_N26(), .8))}</g>`);
  s += `<g transform="translate(${rx},${ry}) scale(${ROCK_N26.k}) translate(${-rx},${-ry})">` + ell(rx, ry + 2, 78, 8, 'rgba(60,50,20,.3)', 0, 'none') + pth(`M${rx - 66} ${ry} C${rx - 76} ${ry - 24} ${rx - 50} ${ry - 48} ${rx - 26} ${ry - 54} C${rx - 8} ${ry - 66} ${rx + 30} ${ry - 62} ${rx + 44} ${ry - 42} C${rx + 66} ${ry - 34} ${rx + 72} ${ry - 12} ${rx + 64} ${ry}Z`, '#9c978c', 2.8) + pth(`M${rx - 66} ${ry} C${rx - 40} ${ry - 12} ${rx + 30} ${ry - 8} ${rx + 64} ${ry}Z`, '#7f7a70', 0, 'none') + pth(`M${rx - 30} ${ry - 50} C${rx - 18} ${ry - 38} ${rx - 24} ${ry - 26} ${rx - 12} ${ry - 18} M${rx + 20} ${ry - 54} q-4 12 6 18`, 'none', 2, '#6a655c') + ell(rx - 40, ry - 30, 10, 5, '#b9b5aa', 0, 'none') + '</g>';
  // the woodlot: a fence round nothing but stumps
  s += pth('M-10 470 C240 452 620 462 1210 450 L1210 810 L-10 810Z', '#a79f63', 2.4, '#6f6c40');
  for (let x = 20; x < 1200; x += 74) s += timber(x, 436 - x * .008, 8, 34, '#8a7a63');
  for (const y of [446, 458]) s += ln(10, y, 1200, y - 10, INK, 6) + ln(10, y, 1200, y - 10, '#a39277', 3.4);
  for (const [x, y, a, b] of [[170, 640, 90, 12], [470, 560, 70, 8], [560, 676, 110, 13]]) s += ell(x, y, a, b, '#8a7546', 2, '#6b5a34') + ell(x - 4, y - 1, a * .86, b * .7, '#c3cdd0', 0, 'none') + pth(`M${x - a * .5} ${y - 2} h${a * .5}`, 'none', 2, 'rgba(255,255,255,.8)');
  const q = rng(4253);
  [[494, 11, 62], [526, 15, 84], [568, 20, 110], [622, 27, 144], [690, 35, 182]].forEach(([y, w, gap], j) => {
    for (let x = 40 + (j % 2) * gap * .5; x < 1180; x += gap) { const X = x + (q() - .5) * gap * .22, Y = y + (q() - .5) * w * .7; s += ell(X + 4, Y + 1, w * 1.5, w * .3, 'rgba(60,50,20,.25)', 0, 'none') + fineLines(stump(X, Y, w), Math.min(1, .5 + w / 50)); }
  });
  return s;
}
// His arm, with his finger pointing from the hand straight at a place.
function pointArm_N26(hand, at) {
  const S = mine_N26(712, 462), H = mine_N26(...hand), T = mine_N26(...at), E = elbow_N24(S, H, mine_N26(640, 486));
  const a = Math.atan2(T[1] - H[1], T[0] - H[0]) * 180 / Math.PI - Math.atan2(-18, -60) * 180 / Math.PI;
  return ogreArmAt(-1, 'bare', S, E, H) + g(`translate(${f(H[0])},${f(H[1])}) rotate(${f(a)})`, ogreHand(0, 0, -1, 'point'));
}
function p26_N26() {
  const W = { x: 92, y: 52, w: 1016, h: 632 };
  let s = rct(-10, -10, 1220, 820, '#8a7d6c', 0, 'none') + `<clipPath id="winN26"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><g data-tap="fellN26" data-hint="no" clip-path="url(#winN26)">${view_N26()}</g>`;
  // the window frame, the two halves of the window folded back, and the sill
  s += pth(`M${W.x - 26} ${W.y - 26} H${W.x + W.w + 26} V${W.y + W.h} H${W.x + W.w} V${W.y} H${W.x} V${W.y + W.h} H${W.x - 26}Z`, MANOR.trim, 3.2);
  s += pth(`M${W.x} ${W.y} L${W.x + 74} ${W.y + 34} L${W.x + 74} ${W.y + W.h - 40} L${W.x} ${W.y + W.h}Z`, 'rgba(214,228,232,.42)', 3) + pth(`M${W.x + 8} ${W.y + 16} L${W.x + 66} ${W.y + 42} L${W.x + 66} ${W.y + W.h - 50} L${W.x + 8} ${W.y + W.h - 14}Z`, 'none', 9, MANOR.trim) + pth(`M${W.x + 4} ${W.y + 8} L${W.x + 70} ${W.y + 38} L${W.x + 70} ${W.y + W.h - 44} L${W.x + 4} ${W.y + W.h - 6}Z`, 'none', 1.6) + ln(W.x + 10, W.y + 226, W.x + 64, W.y + 232, MANOR.trim, 9);
  // the curtains
  for (const k of [-1, 1]) {
    const e = k < 0 ? -10 : 1210, m = k < 0 ? 78 : 1122;
    s += pth(`M${e} -10 L${m} -10 C${m + k * 4} 200 ${m - k * -20} 420 ${m + k * 24} 560 C${m + k * 10} 660 ${m} 740 ${m - k * 4} 810 L${e} 810Z`, '#4f7c86', 3.2) + pth(`M${m + k * 22} -10 C${m + k * 24} 240 ${m + k * 40} 460 ${m + k * 40} 560 C${m + k * 34} 680 ${m + k * 26} 740 ${m + k * 24} 810 M${m + k * 52} -10 C${m + k * 54} 300 ${m + k * 58} 520 ${m + k * 58} 810`, 'none', 2.6, '#386069');
  }
  s += rct(40, W.y + W.h, 1120, 26, MANOR.trim, 3.2) + rct(52, W.y + W.h + 26, 1096, 12, '#b8ad96', 2.6) + rct(-10, W.y + W.h + 38, 1220, 100, '#7a5a3d', 3);
  for (let x = 20; x < 1200; x += 150) s += rct(x, W.y + W.h + 54, 116, 90, 'none', 2.6, '#5a412c');
  // Boots, up on the sill
  s += ell(236, 692, 64, 8, 'rgba(30,20,10,.35)', 0, 'none') + `<g data-tap="sill425" data-px="236" data-py="480">${rct(160, 484, 160, 206, 'transparent', 0, 'none')}<g class="bootsN26">${g('translate(236,692) scale(1.5)', bootsBehind4())}</g></g>`;
  // the ogre, showing it all off
  const { x, y, k } = OGRE_N26;
  return s + `<g data-tap="fellN26" data-px="900" data-py="130">${g(`translate(${x},${y}) scale(${k})`, `<g class="armN26">${fineLines(pointArm_N26(POINT_N26.hand, POINT_N26.at), .74)}</g>` + fineLines(ogreBack4(), .74))}</g>`;
}

/* ---------- making it move ---------- */
// Where he is pointing at t. His hand follows, as far as his arm will let it.
function aim_N26(t) {
  const e = ease_N24, T = TIMES_N26, top = i => { const [x, y, h] = TREES_N26[i]; return [Math.min(655, x), y - h * .5]; };
  const home = POINT_N26.at, hide = [ROCK_N26.x + 10, ROCK_N26.y - 96];
  if (t <= LAST_N26) {
    let i = 0;
    while (i < FALL_N26.length - 1 && FALL_N26[i + 1] <= t) i++;
    if (t < FALL_N26[0]) return mix_N24(home, top(0), e(t, .05, FALL_N26[0] - .05));
    const n = Math.min(i + 1, FALL_N26.length - 1);
    return mix_N24(top(i), top(n), e(t, FALL_N26[i] + .06, FALL_N26[n]));
  }
  const last = [655, 240], rest = [560, 300];
  if (t < T.eyes) return mix_N24(last, rest, e(t, LAST_N26 + .3, T.eyes));
  // he looks for one more: along, and back, and there it is
  if (t < T.hid) return [560 + 90 * Math.sin((t - T.eyes) * 1.9), 300 - 20 * Math.sin((t - T.eyes) * 3.8)];
  const was = [560 + 90 * Math.sin((T.hid - T.eyes) * 1.9), 300 - 20 * Math.sin((T.hid - T.eyes) * 3.8)];
  if (t < T.tock) return mix_N24(was, hide, e(t, T.hid + .3, T.tock - .15));
  return mix_N24(hide, home, e(t, T.back, T.back + .6));
}
function handFor_N26(at) {
  const S = [712, 462], d = Math.hypot(at[0] - S[0], at[1] - S[1]), u = unit(S, at);
  return along(S, u, Math.max(150, Math.min(300, d - 130)));
}
// t seconds since the tap; 0 is how everything stands at rest.
function pose_N26(pg, t) {
  const e = ease_N24, T = TIMES_N26, q = c => pg.querySelector(`.${c}N26`), see = (el, on) => el.setAttribute('visibility', on ? 'visible' : 'hidden');
  const arm = q('arm');
  if (!arm) return;
  const at = aim_N26(t), free = e(t, 0, .35) * (1 - e(t, T.back + .2, T.back + .7));
  const jab = t > T.tock - .12 && t < T.tock + .2 ? -16 * Math.sin(Math.PI * (t - T.tock + .12) / .32) : 0;
  const hand = mix_N24(POINT_N26.hand, handFor_N26(at), free);
  arm.innerHTML = fineLines(pointArm_N26([hand[0] + jab, hand[1]], at), .74);
  const head = pg.querySelector('[data-tap="fellN26"] .ogrehead');
  if (head) head.setAttribute('transform', `rotate(${f(free * (at[0] - 480) / 60)})`);
  // the trees: over they go, and only a stump is left; then up they come again
  const stumps = pg.querySelectorAll('.cutN26');
  pg.querySelectorAll('.treeN26').forEach((el, n) => {
    const i = +el.dataset.i, a = t - FALL_N26[i], up = t - T.back - i * .012, side = i % 3 ? 1 : -1;
    see(stumps[n], a > .05 && up < .3);
    if (a <= 0 || up > .5) { see(el, true); el.removeAttribute('transform'); return; }
    if (up > 0) { const u = e(up, 0, .42); see(el, true); el.setAttribute('transform', `scale(${f((u + .18 * Math.sin(Math.PI * u)) * 100) / 100})`); return; }
    see(el, a < .55);
    const d = Math.min(1, a / .38);
    el.setAttribute('transform', `rotate(${f(side * 84 * d * d)}) scale(${f((1 - .5 * e(a, .4, .55)) * 100) / 100})`);
  });
  // the little one: it looks this way and that, and creeps off behind the rock
  const el = q('small'), alone = t > T.eyes && t < T.back, walk = e(t, T.walk, T.hid), moving = t > T.walk && t < T.hid, a = t - T.tock;
  see(q('eyes'), alone && a < .2); see(q('feet'), alone && a < 0);
  q('pupils').setAttribute('transform', `translate(${t < T.eyes + .35 ? 3 : t < T.walk - .2 ? -3 : t < T.hid ? (Math.floor((t - T.walk) / .5) % 2 ? 2.6 : -2.6) : 2.6},0)`);
  const step = moving ? Math.sin((t - T.walk) * 20) : 0, x = (ROCK_N26.x + 4 - SMALL_N26.x) * walk, pop = alone && t < T.eyes + .25 ? -14 * Math.sin(Math.PI * (t - T.eyes) / .25) : 0;
  q('footL').setAttribute('transform', `translate(0,${f(moving ? -9 * Math.max(0, step) : 0)})`); q('footR').setAttribute('transform', `translate(0,${f(moving ? -9 * Math.max(0, -step) : 0)})`);
  const up = t - T.back;
  see(q('shade'), walk < .05 || up > .2);
  if (up > 0) { const u = e(up, .1, .5); see(el, u > .02); el.setAttribute('transform', `scale(${f((u + .18 * Math.sin(Math.PI * u)) * 100) / 100})`); }
  else if (a > 0) { see(el, a < .7); const d = Math.min(1, a / .4); el.setAttribute('transform', `translate(${f(x)},0) rotate(${f(78 * d * d)}) scale(${f((1 - .5 * e(a, .5, .7)) * 100) / 100})`); }
  else if (t > T.eyes) { see(el, true); el.setAttribute('transform', `translate(${f(x)},${f(pop - 5 * Math.abs(step))}) rotate(${f(5 * step)})`); }
  else { see(el, true); el.removeAttribute('transform'); }
}
function tapFell_N26(c) {
  const pg = c.pg, T = TIMES_N26;
  if (pg.playing_N24) return;
  play_N24(pg, T.end, t => pose_N26(pg, t), () => pose_N26(pg, 0), T.walk - .1);
  if (reduceMotion.matches) { c.pop(560, 160, 'tock, tock, tock!', 60); return; }
  const axes = pg.querySelector('.axesN26');
  c.once(axes, 'chopping', 2000); c.later(() => c.once(axes, 'chopping', 2000), 2000);
  const say = (x, y, w, size, s) => c.pop(x, y, w, size, s * 1000);
  // the words come as the trees go: the first few each have their own
  const seen = TREES_N26.map(([x, y, h], i) => [x, y - h, FALL_N26[i]]).filter(q => q[0] > 130 && q[0] < 800);
  seen.forEach(([x, y, at], i) => { quick_N24(c, Math.min(740, Math.max(150, x)), Math.max(106, y - 4 - (i % 2) * 40), 'tock', 42, at, 620); });
  say(400, 516, 'tiptoe, tiptoe…', 42, T.walk + .1);
  say(262, 300, 'tock.', 64, T.tock);
  c.later(() => c.once(pg.querySelector('.bootsN26'), 'pricking420', 1500), T.tock * 1000);
}

/* ---------- beside the words ----------
   Plant it now. A child and an apple tree, side by side, all to one scale (50
   to the metre): 1.2 metres and a tree up to the waist; ten years later,
   nearly grown, and a tree of three metres; then a bit over four; and then
   five, with a child of the next lot underneath. Each tap ten years pass.
   Shown all in a row to begin with and at the end. */
const KID_N26 = Object.assign({}, BOY, { hair: '#7a3f1e', shirt: '#c8553d', pants: '#4f6b8a' });
const BIG_N26 = { H: 285, headR: 24, torso: .31, skin: BOY.skin, hair: '#7a3f1e', hairStyle: 'short', shirt: '#c8553d', pants: '#4f6b8a', shoes: '#3a2a1e' };
const STAGES_N26 = [
  { x: 56, tree: 36, label: 'now', who: 66, sp: KID_N26, tall: 60, arms: { L: 'down', R: 'hip' } },
  { x: 158, tree: 156, label: '10 years', who: 204, sp: Object.assign({}, BOY_OLDER, { hair: '#7a3f1e', shirt: '#c8553d', pants: '#4f6b8a' }), tall: 82, arms: { L: 'hip', R: 'down' } },
  { x: 294, tree: 214, label: '20 years', who: 346, sp: BIG_N26, tall: 88, arms: { L: 'hip', R: 'down' } },
  { x: 470, tree: 254, label: '30 years', who: 522, sp: BIG_N26, tall: 88, arms: { L: 'down', R: 'hip' } }
];
const GROUND_N26 = 400;
// An apple tree h tall, its foot at 0,0. Only a grown one has apples on it.
function apple_N26(h, n) {
  if (!n) return pth('M0 0 C1 -10 -1 -20 0 -30', 'none', 5, SEPIA) + pth('M0 0 C1 -10 -1 -20 0 -30', 'none', 2.6, '#7a5636') + [[-6, -15, -32], [7, -19, 30], [-5, -28, -36], [5, -32, 24]].map(([x, y, a]) => g(`translate(${x},${y}) rotate(${a})`, ell(0, 0, 4, 7, '#6fa04a', 1.6))).join('');
  let s = trunk(0, 0, h * .05 + 1, h * .52) + canopy(0, -h * .67, h * .35, h * .32, 2600 + n, 'summer');
  const r = rng(2610 + n);
  for (let i = 0; i < n * 5; i++) { const a = i / (n * 5) * Math.PI * 2 + r(), d = .35 + r() * .5; s += circ(Math.cos(a) * h * .33 * d, -h * .67 + Math.sin(a) * h * .29 * d, 5, '#c8392f', 1.4, SEPIA); }
  return s;
}
function vPlant_N26() {
  let s = vigSheet('Plant It Now', 4126, 36) + rct(36, 84, 530, 352, 'transparent', 0, 'none');
  s += ln(36, GROUND_N26, 566, GROUND_N26, SEPIA, 2.6) + hatchFill(`M36 ${GROUND_N26} h530 v8 h-530Z`, 'hatch', .5);
  STAGES_N26.forEach((q, n) => {
    const k = q.tall / q.sp.H;
    let p = g(`scale(${f(k * 1000) / 1000})`, fineLines(person(q.sp, { arms: q.arms, face: { eyes: 'open', look: n === 3 ? 0 : -1, mouth: 'smile' } }), 1.5));
    s += `<g class="stageN26" data-n="${n}"><g class="growN26" transform="translate(${n ? q.x : 98},${GROUND_N26})">${fineLines(apple_N26(q.tree, n), 1)}</g>`;
    if (n === 3) s += `<g class="nextN26">${g(`translate(424,${GROUND_N26}) scale(${f(60 / BOY.H * 1000) / 1000})`, fineLines(person(Object.assign({}, BOY, { hair: '#c98a3a', shirt: '#5d8f4e' }), { arms: { L: 'wave', R: 'down' }, face: { eyes: 'up', mouth: 'grin' } }), 1.5))}</g>`;
    s += `<g class="manN26" transform="translate(${n ? q.who : 60},${GROUND_N26})">${p}</g>` + `<g class="yearsN26">${note(n ? q.x + [0, 8, 8, 8][n] : 74, 430, q.label, 25, 'middle')}</g></g>`;
  });
  return `<g data-tap="plantN26">${s}</g>` + note(300, 464, 'You grow up. So does the tree, if you plant it.', 25, 'middle');
}
const spotN26 = n => n ? [STAGES_N26[n].x, STAGES_N26[n].who] : [98, 60];
// Each tap: ten years. (If nobody goes on, the rest of the row comes back.)
function tapPlant_N26(c) {
  const el = c.el, all = [...el.querySelectorAll('.stageN26')];
  if (el.playing_N24) return;
  const show = last => all.forEach((q, n) => q.setAttribute('visibility', n <= last ? 'visible' : 'hidden'));
  const was = el.grown_N26 === undefined ? 3 : el.grown_N26, n = was === 3 ? 1 : was + 1, from = was === 3 ? .7 : 0;
  clearTimeout(el.later_N26);
  el.grown_N26 = n;
  if (n < 3) el.later_N26 = setTimeout(() => { if (el.isConnected) { show(3); el.grown_N26 = 3; } }, 9000);
  if (reduceMotion.matches) { show(n); return; }
  show(n - 1);
  const q = all[n], tree = q.querySelector('.growN26'), man = q.querySelector('.manN26'), rest = [q.querySelector('.yearsN26'), q.querySelector('.nextN26')].filter(Boolean);
  const [x0, w0] = spotN26(n - 1), [x1, w1] = spotN26(n), A = STAGES_N26[n - 1], B = STAGES_N26[n];
  const at = t => {
    const u = ease_N24(t, from, from + 1.3), k = (A.tree + (B.tree - A.tree) * u) / B.tree, m = (A.tall + (B.tall - A.tall) * u) / B.tall, step = u > 0 && u < 1 ? -5 * Math.abs(Math.sin(t * 11)) : 0;
    q.setAttribute('visibility', t >= from ? 'visible' : 'hidden');
    tree.setAttribute('transform', `translate(${f(x0 + (x1 - x0) * u)},${GROUND_N26}) scale(${f(k * 1000) / 1000})`);
    man.setAttribute('transform', `translate(${f(w0 + (w1 - w0) * u)},${f(GROUND_N26 + step)}) scale(${f(m * 1000) / 1000})`);
    rest.forEach(r => r.setAttribute('opacity', u < 1 ? 0 : 1));
  };
  play_N24(el, from + 1.4, at, () => at(99));
  c.pop(n === 3 ? 250 : 420, 150, 'ten years…', 40, from * 1000);
}
const NOTE_N26 = 'Over the ogre’s shoulder, out of the big window: the woodlot, nothing but stumps behind its fence, and up on the slope the last row of trees, two woodcutters at work among them, and one little tree by itself near a rock. Boots stands on the sill and looks. Tap the ogre, or the view, and wherever his big finger points the trees fall: tock, tock, tock, faster and faster, until there is only the little one left. It opens its eyes, looks this way and that, and tiptoes off behind the rock. His finger comes looking for it, and… tock. Then they are all back. Tap Boots and he says “oh.” Beside it, plant it now: a child and a knee-high apple tree, then the two of them ten, twenty and thirty years later, both growing, until a grown-up stands with a child under a big tree; each tap is ten years.';
