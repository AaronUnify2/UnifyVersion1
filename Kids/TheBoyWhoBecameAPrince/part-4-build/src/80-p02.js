/* =====================================================================
   PART FOUR · page 2: caught!
   First light in the turnip patch. The two robbers are creeping away on
   tiptoe with their arms full, and the farmer has woken up just long enough
   to catch them. He is so tired that he leans, and his dog, who is fast
   asleep as well, props him up. In the soil in front of them is one enormous
   footprint with four round toes, with squashed turnips in it. Nobody says
   whose it is.
   The three taps are worked out moment by moment: a pose function says where
   everything is at a given second, and the little player below runs it.
   ===================================================================== */

/* ---------- the player (page 3 uses it too) ---------- */
// How far t has got from a to b, as 0 to 1, starting and stopping softly.
function softN02(t, a, b) {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
// A value that changes with time: keys is a list of [second, value].
function keysN02(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * softN02(t, keys[i - 1][0], keys[i][0]);
  return keys[keys.length - 1][1];
}
// Plays one scene: pose(part, t) for secs seconds, then pose(part, 0), which is
// the picture as it was first drawn. Only one scene at a time on a page, and
// taps in the middle of one are ignored. With reduced motion it simply shows
// the scene at still seconds for a moment. words: [second, x, y, text, size].
function playN02(c, secs, pose, still, words) {
  const pg = c.pg;
  if (pg.playingN02) return;
  pg.playingN02 = true;
  const found = {}, part = name => found[name] || (found[name] = pg.querySelectorAll(`[data-part="${name}"]`));
  const on = () => pg.isConnected && pg.classList.contains('current');
  const stop = () => { pose(part, 0); pg.playingN02 = false; };
  if (reduceMotion.matches) {
    pose(part, still);
    const w = words.filter(q => q[0] <= still).pop();
    if (w) c.pop(w[1], w[2], w[3], w[4]);
    setTimeout(stop, 2200);
    return;
  }
  for (const [at, x, y, text, size] of words) c.pop(x, y, text, size, Math.round(at * 1000));
  const t0 = performance.now();
  const step = () => {
    const t = (performance.now() - t0) / 1000;
    if (!on() || t >= secs) return stop();
    pose(part, t);
    requestAnimationFrame(step);
  };
  step();
}
const f3N02 = n => Math.round(n * 1000) / 1000;
function moveN02(part, name, transform) { part(name).forEach(el => el.setAttribute('transform', transform)); }
function seeN02(part, name, yes) { part(name).forEach(el => el.setAttribute('visibility', yes ? 'inherit' : 'hidden')); }
// A piece of the picture that a pose can move.
function partN02(name, inner, transform = '') { return `<g data-part="${name}"${transform ? ` transform="${transform}"` : ''}>${inner}</g>`; }

/* ---------- people in pieces ---------- */
// person() draws the head last, all in one go. This takes it off again, so
// that it can be drawn by itself and turned: [the body, where the head is].
function headlessN02(sp, svg, face) {
  const cy = -sp.H + sp.headR * 1.15, h = head(sp, 0, cy, sp.headR, face);
  return [svg.replace(h, ''), cy];
}
// Eyes that can look anywhere: the whites, and the pupils as one piece.
function eyesN02(name, cy, r, x = 0, y = 0) {
  let w = '', p = '';
  for (const k of [-1, 1]) {
    w += ell(k * r * .36, cy + r * .02, r * .19, r * .21, '#fff', r * .055);
    p += ell(k * r * .36, cy + r * .02, r * .1, r * .125, INK, 0, 'none') + circ(k * r * .36 + r * .03, cy - r * .02, r * .03, '#fff', 0, 'none');
  }
  return w + partN02(name, p, `translate(${f(x * r * .09)},${f(y * r * .09)})`);
}
function lookN02(part, name, r, x, y) { moveN02(part, name, `translate(${f(x * r * .09)},${f(y * r * .09)})`); }

/* ---------- the robbers on tiptoe ---------- */
// Where the knee goes, when a leg of two equal halves reaches from the hip to
// the ankle. The knee always bends the way they are going.
function kneeN02(hx, hy, ax, ay, L) {
  const dx = ax - hx, dy = ay - hy, d = Math.min(Math.hypot(dx, dy), L * 1.99), m = Math.sqrt(L * L - d * d / 4), n = Math.hypot(dx, dy) || 1;
  return [hx + dx / 2 + dy / n * m, hy + dy / 2 - dx / n * m];
}
// The legs of someone tiptoeing. step counts their steps: at every whole
// number they are balanced on one set of toes with the other knee up high.
// o.stride: how far one step goes, as a part of their height; o.lift: how much
// more the foot in the air is waggled.
function tipLegsN02(sp, step, o = {}) {
  const H = sp.H, r = sp.headR, waist = -H + r * 2.07 + H * .03 + H * sp.torso, st = o.stride, hipW = H * .112, L = (-waist - H * .05) * .53, w = H * .09;
  const way = [[0, [.135, waist / H * .4, 48]], [.16, [-.085 + st, -.055, 16]], [.5, [-.085, -.07, 38]], [.68, [-.07, waist / H * .26, 62]], [1, [.135, waist / H * .4, 48]]];
  const at = u => [0, 1, 2].map(i => keysN02(u, way.map(([q, v]) => [q, v[i]])));
  const leg = (u, side) => {
    const [x, y, a] = at(((u % 1) + 1) % 1), ax = x * H, ay = y * H, up = y < -.1 ? (o.lift || 0) : 0, hx = side * hipW * .4, [kx, ky] = kneeN02(hx, waist, ax, ay, L);
    const foot = g(`translate(${f(-ax)},${f(ay)}) rotate(${f(-a + up)}) translate(${f(-H * .035)},${f(H * .03)})`, ell(-H * .012, 0, H * .062, H * .03, sp.shoes, 2));
    return foot + limb(`M${f(-hx)} ${f(waist)} L${f(-kx)} ${f(ky)} L${f(-ax)} ${f(ay)}`, w, sp.pants);
  };
  return leg(step / 2 + .5, -1) + leg(step / 2, 1);
}
// How far along they are after so many steps.
function tipFarN02(sp, step, stride) {
  const whole = Math.floor(step + 1e-6), part = Math.max(0, step - whole);
  return (whole + Math.max(0, Math.min(1, (part - .32) / .68))) * stride * sp.H;
}
// What each robber is carrying: where each turnip is in his arms, its turn and
// its size.
const TALL_N02 = { sp: ROBBER_TALL_BARE, id: 'tallN02', x: 316, y: 654, k: 1.5, stride: .12, steps: [2, 3],
  load: [[-44, -190, -70, .74], [44, -192, 68, .74], [-20, -212, -18, .82], [22, -214, 20, .8], [1, -236, 4, .84]] };
const SHORT_N02 = { sp: ROBBER_SHORT_BARE, id: 'shortN02', x: 540, y: 656, k: 1.52, stride: .16, steps: [3, 5],
  load: [[-36, -98, -78, .62], [36, -100, 76, .62], [-15, -113, -22, .7], [16, -115, 20, .7]] };
function robberN02(R) {
  const { sp, id } = R, H = sp.H, r = sp.headR, waist = -H + r * 2.07 + H * .03 + H * sp.torso, cut = sp.coat ? waist + H * .2 : waist + H * .03;
  const caught = { eyes: 'open', brows: 'shock', mouth: 'small' }, sly = { eyes: 'open', brows: 'normal', mouth: 'smile' }, yawn = { eyes: 'closed', brows: 'worried', mouth: 'flat' };
  const load = R.load.map(([x, y, a, k], i) => partN02(`${id}load${i}`, g(`translate(${x},${y}) rotate(${a}) scale(${k})`, turnip({ limp: Math.abs(a) > 40 })))).join('');
  const [body, cy] = headlessN02(sp, person(sp, { face: caught, arms: { L: 'armful4', R: 'armful4' }, between: load }), caught);
  const faceOf = e => head(sp, 0, cy, r, e);
  const mouth = pth(`M${f(-r * .26)} ${f(cy + r * .42)} C${f(-r * .3)} ${f(cy + r * .2)} ${f(r * .3)} ${f(cy + r * .2)} ${f(r * .26)} ${f(cy + r * .42)} C${f(r * .3)} ${f(cy + r * .98)} ${f(-r * .3)} ${f(cy + r * .98)} ${f(-r * .26)} ${f(cy + r * .42)}Z`, '#6e2420', 2) + ell(0, cy + r * .72, r * .15, r * .1, '#d9776c', 0, 'none');
  const heads = partN02(id + 'caught', faceOf(caught)) + partN02(id + 'sly', faceOf(sly)).replace('<g ', '<g visibility="hidden" ') + partN02(id + 'eyes', eyesN02(id + 'pupils', cy, r, 1, .1)) + partN02(id + 'yawn', faceOf(yawn) + mouth).replace('<g ', '<g visibility="hidden" ');
  const who = partN02(id + 'legs', tipLegsN02(sp, 0, R)) +
    `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 1.6)}" width="${2 * H}" height="${f(H * 1.6 + cut + 3)}"/><rect x="${-H}" y="${f(cut)}" width="${f(H - sp.H * .15)}" height="40"/><rect x="${f(sp.H * .15)}" y="${f(cut)}" width="${f(H - sp.H * .15)}" height="40"/></clipPath>` + partN02(id + 'top', `<g clip-path="url(#${id})">${body}</g>` + partN02(id + 'head', heads));
  return g(`translate(${R.x},${R.y}) scale(${R.k})`, partN02(id, ell(6, 0, H * .15, H * .024, 'rgba(48,40,60,.3)', 0, 'none') + fineLines(who, .8)));
}
// One robber at one moment. o.step: how many tiptoe steps he has gone; o.look:
// where his eyes are; o.face; o.bow: his head bent down; o.shake; o.lift.
function setRobberN02(part, R, o) {
  const { sp, id } = R, r = sp.headR, neck = -sp.H + r * 2.1, far = tipFarN02(sp, o.step, R.stride);
  moveN02(part, id, `translate(${f(-far)},0)`);
  const legs = fineLines(tipLegsN02(sp, o.step, { stride: R.stride, lift: o.lift }), .8);
  part(id + 'legs').forEach(el => { if (el.was !== legs) { el.innerHTML = legs; el.was = legs; } });
  const bob = Math.abs(Math.sin(o.step * Math.PI)) * 5, rock = o.rock || 0;
  moveN02(part, id + 'top', `translate(0,${f(-bob)}) rotate(${f(rock)} 0 ${f(-sp.H * .45)})`);
  moveN02(part, id + 'head', `translate(${f(o.shake || 0)},${f((o.bow || 0) * r * .32)}) rotate(${f(o.tilt || 0)} 0 ${f(neck)})`);
  lookN02(part, id + 'pupils', r, o.look[0], o.look[1]);
  seeN02(part, id + 'caught', o.face === 'caught');
  seeN02(part, id + 'sly', o.face === 'sly');
  seeN02(part, id + 'eyes', o.face !== 'yawn');
  seeN02(part, id + 'yawn', o.face === 'yawn');
}
const STILL_N02 = { step: 0, look: [1, .1], face: 'caught' };

/* ---------- the farmer, and the dog who props him up ---------- */
// The same shaggy hound as sleepyDog(), sitting up and still fast asleep, his
// head resting on whoever is leaning on him. Ground at 0, about 175 high.
function sittingDogN02() {
  const F = '#8f6b48', D = '#6b4d32', W = '#f1e6d2';
  let s = ell(4, 1, 74, 9, 'rgba(40,40,20,.25)', 0, 'none') + limb('M44 -12 C70 -6 84 -14 92 -28', 10, F);
  let b = pth('M-40 0 C-62 -30 -48 -84 -30 -110 C-14 -124 14 -124 30 -110 C48 -84 62 -30 40 0Z', F, 2.8);
  b += pth('M14 -116 C34 -108 46 -78 50 -50 C38 -62 24 -84 14 -116Z', D, 0, 'none');
  b += pth('M-17 -108 C-27 -78 -22 -46 -2 -38 C18 -46 24 -78 15 -108Z', W, 2) + pth('M-10 -62 l5 9 l5 -8 l5 8 l5 -9 M-11 -80 l5 8 l5 -8 l5 8', 'none', 1.7, '#b8a78c');
  for (const k of [-1, 1]) b += pth(`M${k * 50} 0 C${k * 66} -14 ${k * 56} -38 ${k * 38} -38 C${k * 24} -36 ${k * 22} -12 ${k * 28} 0Z`, F, 2.4) + ell(k * 40, -1, 16, 7.5, W, 2.2) + pth(`M${k * 40 - 5} -4 v6 M${k * 40 + 4} -4 v6`, 'none', 1.5);
  for (const k of [-1, 1]) b += limb(`M${k * 13} -52 L${k * 14} -8`, 15, F) + ell(k * 15, -3, 12, 7.5, W, 2.2) + pth(`M${k * 15 - 4} -6 v6 M${k * 15 + 3} -6 v6`, 'none', 1.5);
  // the head, asleep, with its long ears
  let h = pth('M-26 -22 C-50 -18 -52 10 -44 26 C-38 38 -26 32 -24 16Z', D, 2.6) + pth('M26 -22 C50 -18 52 10 44 26 C38 38 26 32 24 16Z', D, 2.6);
  h += pth('M-30 -8 C-32 -34 -16 -42 0 -42 C16 -42 32 -34 30 -8 C30 12 20 26 0 27 C-20 26 -30 12 -30 -8Z', F, 2.8) + pth('M-6 -40 C-5 -24 -18 -8 -20 8 C-18 22 -8 26 0 26 C8 26 18 22 20 8 C18 -8 5 -24 6 -40Z', W, 0, 'none') + pth('M-30 -8 C-32 -34 -16 -42 0 -42 C16 -42 32 -34 30 -8 C30 12 20 26 0 27 C-20 26 -30 12 -30 -8Z', 'none', 2.8);
  h += ell(0, 4, 8.5, 6.5, INK, 0, 'none') + circ(-3, 2, 1.8, 'rgba(255,255,255,.6)', 0, 'none') + pth('M0 10 v4 M0 14 q-6 6 -12 1 M0 14 q6 6 12 1', 'none', 2);
  h += pth('M-21 -9 q6 6 12 1 M9 -8 q6 5 12 -1', 'none', 2.6) + pth('M-22 -19 q6 -6 12 -2 M10 -21 q6 -4 12 2', 'none', 2, D);
  return s + partN02('dogbodyN02', b) + g('translate(-4,-128)', partN02('dogheadN02', h, 'rotate(-17)'));
}
const MAN_N02 = { x: 876, y: 656, k: 1.72, foot: 20, lean: 8 };
const DOG_N02 = { x: 1050, y: 668, k: 1.84 };
// His jaw and his mouth; wide: how big the yawn is (1 is an ordinary one).
function yawnN02(r, wide) {
  const at = (x, y) => `${f(x * r)} ${f(y * r)}`, j = .96 + .5 * (wide - 1), w = .3 + .1 * (wide - 1);
  const jaw = `M${at(-.9, .3)} C${at(-.86, .7)} ${at(-.7, j + .16)} ${at(0, j + .2)} C${at(.7, j + .16)} ${at(.86, .7)} ${at(.9, .3)}`;
  return pth(jaw, TURNIP_FARMER.skin, 2.5) + pth(`M${at(-w, .42)} C${at(-w - .06, .14)} ${at(w + .06, .14)} ${at(w, .42)} C${at(w + .08, j)} ${at(-w - .08, j)} ${at(-w, .42)}Z`, '#6e2420', 2) +
    pth(`M${at(-w * .62, .3)} Q${at(0, .2)} ${at(w * .62, .3)} L${at(w * .56, .38)} Q${at(0, .3)} ${at(-w * .56, .38)}Z`, '#fffdf4', 1) + ell(0, r * (.42 + .34 * wide * .9), r * w * .6, r * .1 * wide, '#d9776c', 0, 'none') +
    circ(-r * .6, r * .36, r * .17, '#e88f7e', 0, 'none', { opacity: .45 }) + circ(r * .6, r * .36, r * .17, '#e88f7e', 0, 'none', { opacity: .45 });
}
// The farmer, in pieces: his body, his arm with the lantern, and two heads, one
// asleep in the middle of a yawn and one that has just come round.
EXTRA_POSES.lampN02 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .08], [sx + side * H * .22, sy - H * .01]];
function farmerN02() {
  const sp = TURNIP_FARMER, r = sp.headR, nod = { eyes: 'closed', brows: 'worried', mouth: 'flat' }, woke = { eyes: 'open', brows: 'cross', mouth: 'frown' };
  const lamp = partN02('lampN02', circ(0, 40, 62, 'url(#glowWarm)', 0, 'none', { opacity: .75 }) + g('scale(1.5)', lantern()), `rotate(${-MAN_N02.lean})`);
  const [body, cy] = headlessN02(sp, person(sp, { face: nod, arms: { L: 'lampN02', R: 'down' }, held: { L: lamp } }), nod);
  const heads = partN02('nodN02', head(sp, 0, cy, r, nod) + g(`translate(0,${f(cy)})`, partN02('jawN02', yawnN02(r, 1.25)))) +
    partN02('wokeN02', head(sp, 0, cy, r, woke) + eyesN02('wokeeyesN02', cy, r, -1, .2)).replace('<g ', '<g visibility="hidden" ');
  return g(`translate(${MAN_N02.x},${MAN_N02.y}) scale(${MAN_N02.k})`, ell(0, 0, 60, 7, 'rgba(48,40,60,.3)', 0, 'none') +
    partN02('manN02', fineLines(partN02('mantopN02', body) + partN02('manheadN02', heads, `translate(0,0) rotate(6 0 ${f(-sp.H + r * 2)})`), .8), `rotate(${MAN_N02.lean} ${MAN_N02.foot} 0)`));
}
// The farmer and his dog at one moment. o.lean: how far over he is; o.wide: his
// yawn; o.woke: his head has come round; o.nod: the tilt of his head; o.push: how
// far over the dog is; o.squash: how hard the dog is being leaned on.
function setFarmerN02(part, o) {
  const sp = TURNIP_FARMER;
  moveN02(part, 'manN02', `rotate(${f(o.lean)} ${MAN_N02.foot} 0)`);
  moveN02(part, 'mantopN02', o.puff ? `scale(${f3N02(1 + o.puff * .1)},${f3N02(1 + o.puff * .05)})` : '');
  moveN02(part, 'manheadN02', `translate(${f(o.turn || 0)},${f(-(o.puff || 0) * 8)}) rotate(${f(o.nod)} 0 ${f(-sp.H + sp.headR * 2)})`);
  moveN02(part, 'lampN02', `rotate(${f(-o.lean + (o.swing || 0))})`);
  seeN02(part, 'nodN02', !o.woke);
  seeN02(part, 'wokeN02', o.woke);
  if (!o.woke) { const j = fineLines(yawnN02(sp.headR, o.wide), .8); part('jawN02').forEach(el => { if (el.was !== j) { el.innerHTML = j; el.was = j; } }); }
  const q = o.squash || 0;
  moveN02(part, 'dogN02', `skewX(${f(-(o.push || 0))}) scale(${f3N02(1 + q * .12)},${f3N02(1 - q * .16)})`);
  moveN02(part, 'dogheadN02', `translate(${f(o.dogX || 0)},${f(o.dogY || 0)}) rotate(${f(-17 + (o.dogNod || 0))})`);
}

/* ---------- the footprint ---------- */
// One print of an enormous bare foot, four round toes and as big as a bath, in
// the soft soil, and the turnips that were in the way.
const PRINT_N02 = [598, 722, 1.08, 3, 1];
function squashedN02(x, y, k, a) {
  let s = ell(0, 3, 40, 12, '#3a2414', 0, 'none', { opacity: .6 });
  for (const [b, q, c] of [[-100, .9, 3], [-82, 1.02, 0], [-66, .84, 2], [98, .94, 1], [80, 1.04, 4], [62, .8, 0]]) s += g(`scale(1,.5) rotate(${b}) translate(0,-16) scale(${q})`, turnipLeaf(LEAF_G[c]));
  s += pth('M-31 0 C-33 -12 -14 -15 2 -14 C20 -15 35 -10 32 1 C31 11 14 13 0 12 C-16 14 -30 10 -31 0Z', TURNIP_W, 2.4) + pth('M-31 -1 C-33 -12 -14 -15 2 -14 C20 -15 35 -10 32 0 C24 5 16 -1 8 3 C0 6 -8 0 -16 3 C-22 5 -28 2 -31 -1Z', TURNIP_P, 0, 'none');
  s += pth('M-31 0 C-33 -12 -14 -15 2 -14 C20 -15 35 -10 32 1 C31 11 14 13 0 12 C-16 14 -30 10 -31 0Z', 'none', 2.4) + pth('M-8 -12 l4 7 l-5 5 l6 8 M14 -12 l-3 6 l5 4', 'none', 1.8, '#4b2350') + pth('M-22 -7 q5 -4 11 -4', 'none', 2.2, 'rgba(255,255,255,.6)');
  return g(`translate(${x},${y}) rotate(${a}) scale(${k})`, s);
}
function printN02() {
  const P = PRINT_N02, low = [P[0], P[1] + 7, P[2] * .97, P[3], P[4]];
  let s = onGroundFootprint3(P, footShapeFootprint3('#4f331c', 34, '#4f331c') + footShapeFootprint3('#b98a55', 27, '#b98a55') + footShapeFootprint3('#3f2614', 7, '#3f2614'));
  s += onGroundFootprint3(low, footShapeFootprint3('#56371c'));
  // light along the near side of the hollow, where the morning reaches in
  s += onGroundFootprint3(low, pth('M-112 40 C-70 42 -20 44 24 66 C54 76 78 66 92 40', 'none', 10, '#8a5c34') + TOES_Footprint3.map(([x, y, r]) => pth(`M${f(x - r * .55)} ${f(y + r * .45)} q${f(r * .6)} ${f(r * .5)} ${f(r * 1.1)} 0`, 'none', 6, '#8a5c34')).join(''));
  // clods thrown out round it
  const q = rng(4202);
  for (let i = 0; i < 30; i++) {
    const a = q() * 6.28, [x, y] = atFootprint3(P, 16 + Math.cos(a) * (186 + q() * 26), Math.sin(a) * (118 + q() * 30)), r = 4 + q() * 7;
    const inToe = TOES_Footprint3.some(([u, v, w]) => { const [tx, ty] = atFootprint3(P, u, v); return Math.hypot(x - tx, (y - ty) * 2) < (w + 26) * P[2]; });
    if (y < 796 && y > 664 && !inToe) s += pth(`M${f(x - r)} ${f(y)} q${f(r * .3)} ${f(-r)} ${f(r)} ${f(-r * .9)} q${f(r * .9)} ${f(r * .1)} ${f(r)} ${f(r * .8)} q${f(-r)} ${f(r * .6)} ${f(-r * 2)} ${f(r * .1)}Z`, '#9a6c3e', 1.8, '#4f331c');
  }
  return s + partN02('squashA', squashedN02(510, 728, .95, -8)) + partN02('squashB', squashedN02(622, 717, 1.1, 5));
}

// The notice on a post at the edge of the patch: what the robbers say the king
// said (page 2b is about it). They tiptoe straight past it.
function orderPostN02() {
  return ell(90, 700, 34, 7, 'rgba(48,40,60,.3)', 0, 'none') + timber(80, 480, 20, 220, '#8a6038') + pth('M68 702 q8 -12 18 -5 q8 -9 16 0 q9 -6 14 5Z', '#9a6c3e', 1.8, '#4f331c') +
    g('translate(91,572) rotate(-3) scale(.6)', fineLines(orderO4('steal') + nailO4(), 1));
}

/* ---------- the page ---------- */
function pCaughtN02() {
  const coach = `<g data-tap="whoaN02" data-px="700" data-py="250">${g('translate(668,436) scale(.64)', `<g class="joltN02">${northCoach({ king: { eyes: 'wide', brows: 'shock', mouth: 'small' } })}</g>`)}</g>`;
  let s = turnipFarm({ road: longShadow(742, 438, 240, 12, .16) + [[0, 536], [1, 590]].map(([n, x]) => g(`translate(${x},440) scale(.44)`, guardP4(n, 1, { look: n ? 1 : -1 }))).join('') + coach });
  s += turnipRow(514, .5, 431, [3, 9, 10, 17, 24, 30]) + turnipRow(560, .68, 432, [5, 7, 8, 13, 19]) + turnipRow(608, .88, 433, [3, 4, 5, 8, 9, 15]);
  // the path between the rows, all in soft soil
  s += pth('M-10 630 C300 622 800 622 1210 626 L1210 810 L-10 810Z', '#84572f', 1.6, '#5a3a20') + pth('M30 690 q30 -6 60 0 M170 734 q36 -6 70 0 M1120 716 q30 -6 60 0 M60 776 q40 -7 84 0 M980 764 q36 -6 72 0', 'none', 2.6, '#a87a4a', { 'stroke-linecap': 'round' });
  s += `<g data-tap="printN02" data-px="690" data-py="640">${printN02()}</g>`;
  s += longShadow(250, 656, 200, 16, .22) + longShadow(520, 658, 130, 14, .22) + longShadow(880, 660, 170, 18, .22);
  s += orderPostN02();
  s += `<g data-tap="yawnN02" data-px="880" data-py="260">${farmerN02()}${g(`translate(${DOG_N02.x},${DOG_N02.y}) scale(${DOG_N02.k})`, partN02('dogN02', fineLines(sittingDogN02(), .8)))}</g>`;
  s += `<g data-tap="sneakN02" data-px="400" data-py="150">${robberN02(SHORT_N02)}${robberN02(TALL_N02)}</g>`;
  // the same turnips again, for when they fly about (see flyN02)
  s += `<g style="pointer-events:none">`;
  for (const R of [TALL_N02, SHORT_N02]) s += R.load.map(([x, y, a, k], i) => partN02(`${R.id}fly${i}`, g(`scale(${f3N02(k * R.k)})`, fineLines(turnip({ limp: Math.abs(a) > 40 }), .8))).replace('<g ', '<g visibility="hidden" ')).join('');
  s += '</g>';
  s += g('translate(44,812) scale(1.5)', turnipPlant(4310)) + g('translate(150,826) scale(1.5)', turnipPlant(4311)) + g('translate(1164,812) scale(1.5)', turnipPlant(4313));
  return s;
}

/* ---------- tap the robbers: tiptoe… freeze… tiptoe… oh no ---------- */
const DROP_N02 = 3.15;
// Where each turnip comes down on its way round the patch and back: two
// bounces each, as [x, y] on the ground. The heights are worked out from them.
const BOUNCE_N02 = {
  tallN02: [[[60, 760], [180, 720]], [[250, 770], [420, 740]], [[120, 700], [330, 780]], [[400, 700], [690, 742]], [[1046, 372], [620, 700]]],
  shortN02: [[[200, 780], [380, 700]], [[560, 790], [760, 760]], [[870, 330], [700, 720]], [[440, 760], [480, 690]]]
};
function flyN02(part, R, i, t) {
  const [x, y, a] = R.load[i], far = tipFarN02(R.sp, R.steps[1], R.stride) * R.k, t0 = DROP_N02 + i * .05, t3 = 5 + i * .1 + (R === SHORT_N02 ? .06 : 0), on = t >= t0 && t < t3;
  seeN02(part, `${R.id}fly${i}`, on);
  seeN02(part, `${R.id}load${i}`, !on);
  if (!on) return;
  const home = [R.x + x * R.k, R.y + y * R.k], [b1, b2] = BOUNCE_N02[R.id][i];
  const stops = [[t0, home[0] - far, home[1]], [t0 + (t3 - t0) * .36, ...b1], [t0 + (t3 - t0) * .68, ...b2], [t3, ...home]];
  const n = t < stops[1][0] ? 0 : t < stops[2][0] ? 1 : 2, [A, B] = [stops[n], stops[n + 1]], u = (t - A[0]) / (B[0] - A[0]);
  // up and over and down again
  const high = [150, 210, 90][n] + (n < 2 ? Math.abs(A[2] - B[2]) * .25 : 0);
  const spin = (t - t0) / (t3 - t0) * 720 * (i % 2 ? 1 : -1);
  moveN02(part, `${R.id}fly${i}`, `translate(${f(A[1] + (B[1] - A[1]) * u)},${f(A[2] + (B[2] - A[2]) * u - 4 * high * u * (1 - u))}) rotate(${f(a + spin)})`);
}
function poseSneakN02(part, t) {
  for (const R of [TALL_N02, SHORT_N02]) {
    const late = R === SHORT_N02 ? .1 : 0, [one, two] = R.steps;
    const step = keysN02(t, [[.45 + late, 0], [1.35, one], [2.45 + late, one], [3.05, two], [3.5, two], [5.1, 0]]);
    const freeze = (t > 1.35 && t < 2.2) || (t > 3.02 && t < 3.3), away = t > .2 && !freeze && t < DROP_N02, lost = t > 3.3 && t < 5.1;
    const look = lost ? [Math.sin(t * 9 + late * 20), -1.3] : [keysN02(t, [[.15, 1], [.35, -1], [1.35, -1], [1.5, 1], [2.25, 1], [2.45, -1], [3.02, -1], [3.1, 1], [5.1, 1]]), .1];
    const wob = freeze ? Math.sin(t * 42) * 1.6 : lost ? Math.sin(t * 15 + late * 9) * 6 : 0;
    setRobberN02(part, R, { step, look, face: away ? 'sly' : 'caught', rock: wob, tilt: away ? -4 : lost ? wob : 0 });
    R.load.forEach((q, i) => flyN02(part, R, i, t));
  }
  // the farmer's head comes round, twice, and each time it is too heavy for him
  const woke = (t > 1.3 && t < 2.15) || (t > 2.98 && t < 3.9);
  const up = Math.max(keysN02(t, [[1.15, 0], [1.35, 1], [2.05, 1], [2.45, 0]]), keysN02(t, [[2.85, 0], [3.0, 1], [3.8, 1], [4.3, 0]]));
  const plonk = Math.max(0, 1 - Math.abs(t - 3.94) / .22);
  setFarmerN02(part, { lean: MAN_N02.lean * (1 - up * .8), nod: 6 - up * 15 + (t > 0 && !woke ? Math.sin(Math.min(t, 1.1) / 1.1 * Math.PI) * 4 : 0), turn: -up * 7, woke, wide: woke ? 1 : keysN02(t, [[0, 1.25], [.5, .8], [4, .8], [5.3, 1.25]]), swing: Math.sin(t * 9) * up * 9, dogNod: up * 5, dogY: plonk * 9, squash: plonk * .4 });
}
function tapSneakN02(c) {
  playN02(c, 5.6, poseSneakN02, 1.6, [[.55, 330, 120, 'tip…', 34], [.95, 210, 130, 'toe…', 34], [1.35, 760, 250, 'hm?', 46], [2.5, 190, 120, 'tip-tip-toe…', 34], [3.0, 740, 240, 'HM??', 62], [3.25, 500, 150, 'whoops!', 60], [3.9, 1060, 250, 'bonk!', 42], [5.05, 420, 130, 'phew…', 44]]);
}

/* ---------- tap the farmer: an enormous yawn ---------- */
function poseYawnN02(part, t) {
  const wide = keysN02(t, [[0, 1.25], [1.1, 2.5], [1.9, 2.6], [2.5, .8], [3.5, .8], [4.5, 1.25]]);
  // up he goes as he breathes in; then over, and over… until the dog shoves back
  const lean = keysN02(t, [[0, 8], [1.0, -4], [1.7, -3], [2.6, 31], [3.05, 33], [3.3, -9], [3.65, 13], [4.0, 5], [4.5, 8]]);
  const down = Math.max(0, (lean - 8) / 25), shake = t > 1.1 && t < 1.95 ? Math.sin(t * 60) * .9 : 0;
  setFarmerN02(part, { lean: lean + shake, wide, nod: keysN02(t, [[0, 6], [1, -12], [1.8, -12], [2.5, 16], [3.05, 18], [3.3, -10], [3.7, 10], [4.5, 6]]), puff: keysN02(t, [[0, 0], [1.1, 1], [1.8, 1], [2.3, 0]]), swing: Math.sin(t * 8) * keysN02(t, [[0, 0], [1, 6], [3.2, 16], [4.5, 0]]),
    push: down * 15, squash: down, dogNod: keysN02(t, [[0, 0], [1, -12], [1.9, -12], [2.5, 8], [3.1, 10], [3.3, -10], [3.7, 4], [4.5, 0]]), dogX: keysN02(t, [[0, 0], [1, -6], [1.9, -6], [2.4, 0]]) });
  // yawns are catching
  for (const [R, a] of [[SHORT_N02, 1.35], [TALL_N02, 1.75]]) {
    const on = t > a && t < a + 1.3;
    setRobberN02(part, R, on ? { step: 0, look: [0, 0], face: 'yawn', tilt: Math.sin((t - a) / 1.3 * Math.PI) * -10 } : STILL_N02);
  }
}
function tapYawnN02(c) {
  playN02(c, 4.6, poseYawnN02, 1.5, [[.2, 660, 226, 'yaaaa…', 44], [.95, 800, 150, 'AAAAWN!', 80], [1.5, 560, 270, 'yawn…', 32], [1.9, 320, 120, 'yawn…', 36], [3.1, 1040, 330, 'oof!', 50]]);
}

/* ---------- tap the footprint: “Not us!” ---------- */
function posePrintN02(part, t) {
  const still = t <= 0 || t > 4.3;
  for (const [R, side, late] of [[TALL_N02, .9, 0], [SHORT_N02, .5, .12]]) {
    const u = t - late, no = u > 2.55 && u < 3.75 ? Math.sin((u - 2.55) * 15.7) : 0;
    if (still) { setRobberN02(part, R, STILL_N02); continue; }
    // at the print; then at their own feet; then at the farmer
    const look = [keysN02(u, [[0, 1], [.3, side], [1.25, side], [1.45, -.7], [2.4, -.7], [2.6, 1], [4, 1]]), keysN02(u, [[0, .1], [.3, 1], [2.4, 1.1], [2.6, .1]])];
    setRobberN02(part, R, { step: 0, look, face: 'caught', bow: keysN02(u, [[0, 0], [.35, 1], [1.2, 1], [1.35, .6], [1.5, 1], [2.35, 1], [2.55, 0]]), tilt: keysN02(u, [[0, 0], [.35, 9], [1.2, 9], [1.5, -10], [2.35, -10], [2.6, 0]]) + no * 9, shake: no * 7, lift: u > 1.5 && u < 2.4 ? Math.sin((u - 1.5) * 21) * 24 : 0 });
  }
  // the squashed turnips give a tired little squelch
  const sq = Math.max(0, Math.sin(Math.min(t, .6) / .6 * Math.PI)) * .16;
  moveN02(part, 'squashA', `translate(510,728) scale(${f3N02(1 + sq)},${f3N02(1 - sq)}) translate(-510,-728)`);
  moveN02(part, 'squashB', `translate(622,717) scale(${f3N02(1 + sq)},${f3N02(1 - sq)}) translate(-622,-717)`);
}
function tapPrintN02(c) {
  playN02(c, 4.4, posePrintN02, 3, [[.05, 600, 690, 'squelch…', 38], [.55, 470, 200, '?', 64], [1.5, 200, 740, 'wiggle, wiggle', 32], [2.65, 450, 130, 'Not us!', 66]]);
}
function tapWhoaN02(c) {
  c.once(c.el, 'whoaingN02', 1500);
  c.pop(690, 236, 'whoa!', 32);
}

/* ---------- beside the words: reading tracks ---------- */
// The patch from above, as in dv4Tracks: the tall robber's big prints, far
// apart, outside, and the short one's little prints, close together, inside.
// Tap it and every turnip is back in its place; then the prints come one at a
// time, both of them setting off together, and the turnips go as they pass.
const LAP_N02 = 5;   // seconds for once round
function stepsN02(pts, stepLen, k, col, wide) {
  const c = alongCurve(pts.concat([pts[0]]), 600);
  let total = 0; for (let i = 1; i < c.length; i++) total += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
  const n = Math.round(total / stepLen / 2) * 2, gap = total / n; let run = 0, next = gap / 2, side = 1, s = '';
  for (let i = 1, j = 0; i < c.length; i++) {
    run += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    if (run < next) continue;
    const [x, y, a] = c[i];
    s += `<g class="stepN02" style="animation-delay:${f3N02(.3 + j++ / n * LAP_N02)}s">${bootPrint4(x - Math.sin(a) * side * wide, y + Math.cos(a) * side * wide, a, k, col, side < 0)}</g>`;
    side = -side; next += gap;
  }
  return [s, n];
}
function trackRingsN02() {
  return [stepsN02(dv4RoundRect(76, 114, 524, 338, 40), 54, 1.25, TALL_PRINT, 10), stepsN02(dv4RoundRect(110, 146, 490, 306, 30), 34, .8, SHORT_PRINT, 7)];
}
function vTracksN02() {
  let s = vigSheet('Round and Round the Turnips', 402, 30), t = rct(42, 84, 516, 284, '#d3a772', 3, SEPIA, { rx: 18 });
  for (let i = 0; i < 4; i++) t += pth(`M138 ${f(160 + i * 46)} q81 -5 162 0 t162 0`, 'none', 2.2, '#b5834c');
  // the holes, and when each turnip went: the top row on the way out, the
  // rest on the way home
  const gone = { 1: .1, 4: .28, 8: .6, 7: .68, 12: .74 };
  for (let i = 0; i < 15; i++) {
    const x = 160 + (i % 5) * 70, y = 184 + Math.floor(i / 5) * 44, plant = g(`translate(${x},${y})`, turnipAbove(.72, 70 + i));
    t += i in gone ? ell(x, y, 19, 15, '#b5834c', 2, '#7a5230') + ell(x, y + 2, 13, 10, '#5d3d22', 0, 'none') + `<g class="goneN02" style="animation-delay:${f3N02(.3 + gone[i] * LAP_N02)}s">${ell(x, y + 1, 21, 17, '#d3a772', 0, 'none')}${plant}</g>` : plant;
  }
  const [[tall], [short]] = trackRingsN02();
  s += `<g data-tap="tracksN02">${t}${tall}${short}</g>`;
  s += bootPrint4(58, 403, 0, 1.25, TALL_PRINT) + bootPrint4(112, 393, 0, 1.25, TALL_PRINT, true) + note(150, 406, 'the tall one', 25);
  s += bootPrint4(324, 402, 0, .8, SHORT_PRINT) + bootPrint4(358, 395, 0, .8, SHORT_PRINT, true) + note(390, 406, 'the short one', 25);
  s += ell(186, 430, 19, 15, '#b5834c', 2, '#7a5230') + ell(186, 432, 13, 10, '#5d3d22', 0, 'none') + note(214, 438, 'where a turnip was', 25);
  return s + note(300, 474, 'Bigger feet, longer steps.', 24, 'middle');
}
function tapTracksN02(c) {
  if (c.svg.classList.contains('walkingN02')) return;
  const [[, tall], [, short]] = trackRingsN02();
  c.once(c.svg, 'walkingN02', reduceMotion.matches ? 2200 : 7400);
  const done = reduceMotion.matches ? 0 : LAP_N02 * 1000 + 300;
  c.pop(216, 388, `${tall} steps!`, 32, done);
  c.pop(460, 388, `${short} steps!`, 32, done + 400);
}
const TAPS_N02 = { sneakN02: tapSneakN02, yawnN02: tapYawnN02, printN02: tapPrintN02, whoaN02: tapWhoaN02, tracksN02: tapTracksN02 };
