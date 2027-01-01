/* =====================================================================
   PAGE 51 · what would you call that?
   A fire has been lit. We look up from Boots's height: the king stands
   behind the young man and holds the crimson cape wide open, ready to put it
   back on him; and in the light of the fire are the three things he mended
   in one day. Each tap plays one of them, from broken to mended. When all
   three are mended, the cape goes back on his shoulders. The next tap
   begins again. (The close-up people are in 80-p49.js.)
   ===================================================================== */

/* ---------- the three things he mended, from broken (0) to mended (1) ---------- */

// The farm: the fence goes up, and the turnips come up one after another.
function farmV51(u) {
  let s = rct(-95, -95, 190, 190, tintV49('#d9c69a', '#fbe3a6', u), 0, 'none') + circ(-52, -56, 14, '#fff3c4', 0, 'none');
  s += pth('M-95 -6 Q-40 -30 10 -16 T95 -20 L95 95 L-95 95Z', tintV49('#b3a878', '#a9c465', u), 1.6, '#6f8a3a');
  s += g('translate(34,-8) scale(.37)', rct(48, -236, 24, 70, '#b9a58a', 3) + rct(-100, -96, 200, 96, '#f4ead2', 3.4) + pth('M-132 -88 L-60 -196 L74 -196 L134 -88 Q0 -76 -132 -88Z', '#dcb456', 3.6) + pth('M-100 -96 L-50 -184 M-40 -92 L-14 -190 M24 -92 L20 -190 M84 -94 L52 -188', 'none', 2.4, '#a87c2a') + pth('M-20 0 L-20 -44 Q0 -66 20 -44 L20 0Z', '#4f7d3a', 3) + rct(-76, -62, 34, 30, '#ffd77a', 3) + rct(46, -62, 34, 30, '#ffd77a', 3));
  // the fence: its rails lying anyhow, and then each in its place
  const P = (a, b) => partV45(u, a, b);
  [[-66, 20, 34], [-22, -14, -26], [22, 24, 18], [66, -12, -40]].forEach(([x, dy, a], i) => { const q = 1 - P(.05 + i * .05, .25 + i * .05); s += g(`translate(${x},${f(10 + dy * .2 * q)}) rotate(${f(a * q)})`, rct(-4, -24, 8, 32, '#a87c4c', 2)); });
  for (const [y, x, a, t] of [[-7, -6, 17, .22], [5, 10, -13, .3]]) { const q = 1 - P(t, t + .16); s += g(`translate(${f(x * q)},${f(y + 12 * q)}) rotate(${f(a * q)})`, rct(-88, -3.5, 176, 7, '#c49a63', 2)); }
  // the patch, robbed bare; and then it is full again
  s += pth('M-95 24 Q0 14 95 22 L95 95 L-95 95Z', '#80562f', 1.6, '#5a3a1e') + pth('M-95 50 Q0 40 95 48', 'none', 2, '#5a3a1e');
  [[-60, 46, .46], [-22, 43, .46], [18, 43, .46], [58, 46, .46], [-44, 74, .68], [2, 77, .72], [47, 74, .68]].forEach(([x, y, k], i) => {
    const a = .44 + i * .065, q = clampV45((u - a) / .14), up = q <= 0 ? 0 : 1 + Math.sin(q * Math.PI) * .32 - (1 - q) * (1 - q);
    s += ell(x, y - 2, 17 * k, 6 * k, '#4f3018', 1.4, '#3a2412');
    if (up > .02) s += g(`translate(${x},${y}) scale(${f(k * 100 * (1 + (1 - Math.min(1, up)) * .2)) / 100},${f(k * up * 100) / 100})`, turnipWhatCall5());
  });
  return s;
}
// The mill: the cog he carved drops into the gap, and round go the sails and the saw.
function millV51(u, turn) {
  let s = rct(-95, -95, 190, 190, tintV49('#cfc0a4', '#f9d99a', u), 0, 'none') + pth('M-95 40 L-70 2 L-50 14 L-24 -20 L24 40Z', '#b9a2a8', 1.4, '#8a7480');
  s += pth('M-95 54 Q0 38 95 52 L95 95 L-95 95Z', '#b8b060', 1.6, '#7a7a3a');
  let m = '';
  m += pth('M-60 72 L-46 -24 L-14 -24 L0 72Z', '#b39a7c', 2.2) + pth('M-24 -24 L-14 -24 L0 72 L-16 72Z', '#8f7860', 0, 'none', { opacity: .6 }) + pth('M-50 -6 h40 M-52 12 h45 M-54 30 h49', 'none', 1.2, '#6f5c49');
  m += pth('M-64 80 L-60 62 L0 62 L4 80Z', '#a8a08e', 1.8) + pth('M-48 -22 Q-44 -46 -30 -48 Q-16 -46 -12 -22Z', '#57493f', 2.2);
  const a = turn * 220;
  let sails = '';
  for (let i = 0; i < 4; i++) sails += g(`rotate(${i * 90 + 24})`, rct(12, 1.4, 44, 13, '#f3ead2', 1.6) + pth('M21 2 v12 M30 2 v12 M39 2 v12 M48 2 v12', 'none', 1, '#a8926e') + rct(0, -2, 58, 4, '#7c5f43', 1.4));
  m += g(`translate(-30,-30) rotate(${f(a)})`, sails + circ(0, 0, 5, GOLD, 1.6));
  // the works, seen through the open side of the shed: a big wheel, a gap, and the saw
  m += pth('M2 24 L90 14 L96 30 L0 40Z', '#8a7360', 2) + rct(6, 36, 84, 50, '#5d4130', 2.2);
  const wheel = (x, y, r, n, col, rot) => { let d = ''; for (let i = 0; i < n * 2; i++) { const q = (i + .5) * Math.PI / n, R = i % 2 ? r : r * 1.24, w = Math.PI / n * .36; d += `${i ? 'L' : 'M'}${f(Math.cos(q - w) * R)} ${f(Math.sin(q - w) * R)} L${f(Math.cos(q + w) * R)} ${f(Math.sin(q + w) * R)}`; } return g(`translate(${x},${f(y)}) rotate(${f(rot)})`, pth(d + 'Z', col, 1.6) + circ(0, 0, r * .3, '#3a2617', 0, 'none')); };
  const drop = partV45(u, .08, .34), on = u > .33;
  m += wheel(22, 62, 14, 8, '#a87c4c', a) ;
  m += g(`translate(75,60) rotate(${f(on ? a * 2 : 0)})`, pth('M0 -19 L6 -15 L13 -14 L14 -7 L19 0 L14 7 L13 14 L6 15 L0 19 L-6 15 L-13 14 L-14 7 L-19 0 L-14 -7 L-13 -14 L-6 -15Z', '#d5dbe0', 1.8) + circ(0, 0, 4, '#6d777e', 1));
  // (the new cog is paler: it has only just been carved)
  m += wheel(48, mixV45(-40, 61, drop * drop), 9.5, 7, '#f0d29a', on ? -a * 1.4 + 20 : 20 + (1 - drop) * 90);
  if (on) for (let i = 0; i < 5; i++) { const q = (turn * 3 + i * .2) % 1; s += circ(92 + q * 10 - 4, 70 + q * q * 20, 2.4, '#f0d29a', .8, '#a87c4c', { opacity: f(1 - q) }); }
  return s + g('translate(-19,-4)', m);
}
// The field: rain comes down the hill; the swales catch it, and it turns green.
function fieldV51(u) {
  const P = (a, b) => partV45(u, a, b), rain = P(.02, .1) * (1 - P(.56, .7)), fill = P(.14, .5), green = P(.5, .86);
  let s = rct(-95, -95, 190, 190, tintV49(tintV49('#d8c8a8', '#9aa6b4', rain), '#fbdfa2', green), 0, 'none') + pth('M-95 -14 L-30 -70 L-8 -52 L18 -66 L95 0Z', '#b7a0ac', 1.4, '#8a7480') + pth('M-46 -56 L-30 -70 L-14 -57 L-24 -52 L-32 -58Z', '#fbf6ee', 1, '#8a7480');
  s += pth('M-95 -10 Q0 -34 95 -10 L95 95 L-95 95Z', tintV49('#8a6238', '#8fb64c', green), 1.8, '#5b4a2a');
  // the rows of wheat, coming up
  if (green > .05) for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) { const y = [12, 44, 84][j], x = -84 + i * 21 + (j % 2) * 9, h = [13, 18, 24][j] * clampV45(green * 1.6 - i * .05); s += pth(`M${x} ${f(y - 8 * Math.cos(x / 62))} q-2 ${f(-h * .6)} -5 ${f(-h)} m5 ${f(h)} q0 ${f(-h * .7)} 0 ${f(-h * 1.15)} m0 ${f(h * 1.15)} q2 ${f(-h * .6)} 5 ${f(-h)}`, 'none', 2, j % 2 ? '#4f8a3c' : '#62a046'); }
  [[-2, 9], [28, 13], [64, 17]].forEach(([y, w], j) => {
    const d = dy => `M-100 ${f(y + dy)} Q0 ${f(y + dy - 24)} 100 ${f(y + dy)}`, q = clampV45(fill * 3 - j);
    s += pth(d(w * .95), 'none', w * .9 + 3, '#4f3a1e') + pth(d(w * .95), 'none', w * .9, tintV49('#9a7246', '#7aa648', green)) + pth(d(0), 'none', w + 3, '#4a2e18') + pth(d(0), 'none', w, '#6e4a2c');
    if (q > .03) s += pth(d(w * .5 * (1 - q)), 'none', w * q, '#6db3d6') + pth(d(w * .5 * (1 - q) - w * .15 * q), 'none', w * .24 * q, '#e8f7fc', { 'stroke-dasharray': '34 16 12 22' });
    if (green > .3) for (let i = 0; i < 4; i++) { const x = -72 + i * 46 + j * 8, k = (.55 + j * .22) * clampV45(green * 2 - .6 - i * .1); s += g(`translate(${x},${f(y + w * .9 - 11 * (1 - (x / 100) ** 2))}) scale(${f(k * 100) / 100})`, circ(-7, -4, 8, '#5f8f3c', 1.6) + circ(7, -4, 8, '#6fa046', 1.6) + circ(0, -11, 9, '#7ab050', 1.6) + circ(-4, -8, 2.2, '#d8453a', 0, 'none') + circ(6, -5, 2.2, '#d8453a', 0, 'none')); }
  });
  if (rain > .02) { s += g('translate(-10,-72) scale(.9)', cloud(0, 0, 120).replace(/#fdfdfb/g, '#8793a0').replace(/#8fa6c4/g, '#5f6d79').replace(/#b8c8dc/g, '#6c7a87'), { opacity: f(rain) }); let d = ''; for (let i = 0; i < 26; i++) { const x = -90 + (i * 47) % 184, y = ((i * 61 + u * 900) % 150) - 60; d += `M${f(x)} ${f(y)} l-4 15`; } s += pth(d, 'none', 2, '#dcebf5', { opacity: f(rain * .85) }); }
  return s;
}
const VISIONS_V51 = [{ key: 'farmV51', x: 748, y: 158, draw: u => farmV51(u), turn: 0, word: ['pop, pop, pop!', 1.7] }, { key: 'millV51', x: 1044, y: 158, draw: (u, t) => millV51(u, t), word: ['click!', 1] }, { key: 'fieldV51', x: 896, y: 420, draw: u => fieldV51(u), word: ['glug, glug…', 1.1] }];
const R_V51 = 130;
// Its picture, and its ring: pale at first, and bright gold when he has looked at it.
function ringV51(lit) { return circ(0, 0, R_V51 + 4, 'none', mixV45(8, 14, lit), lit > .5 ? '#ffe08a' : 'rgba(255,224,140,.55)') + circ(0, 0, R_V51, 'none', 3.4, lit > .5 ? '#a8741c' : '#fff0c0'); }

/* ---------- the king, the cape and the young man ---------- */

const KING_V51 = { x: 312, y: 912, k: 2.5 }, MAN_AT_V51 = { x: 366, y: 414, r: 68 };
// An arm with a middle joint: shoulder a, hand b, each half len long; out: which way the elbow goes.
function elbowV51(a, b, len, out) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, len * len - d * d / 4));
  return [a[0] + dx / 2 - out * dy / d * h, a[1] + dy / 2 + out * dx / d * h];
}
const armV51 = (d, w, col) => pth(d, 'none', w + 10, INK) + pth(d, 'none', w, col);
EXTRA_POSES.noneV51 = ({ sx, sy }) => [[sx, sy], [sx, sy]];
// The king from in front. o: look [x, y], lid, brow, smile; mouth.
function kingFrontV51(o) {
  const { x, y, k } = KING_V51, r = KING.headR, cy = -KING.H + r * 1.15;
  let eyes = [-1, 1].map(q => circ(q * r * .5, cy + r * .27, r * .2, 'url(#blushV49)', 0, 'none', { opacity: .5 })).join('');
  for (const q of [-1, 1]) {
    const ex = q * r * .36, ey = cy + r * .04;
    eyes += pth(`M${f(ex - r * .24)} ${f(cy - r * .46)} L${f(ex + r * .24)} ${f(cy - r * .46)} L${f(ex + r * .2)} ${f(ey + r * .2)} L${f(ex - r * .2)} ${f(ey + r * .2)}Z`, KING.skin, 0, 'none') + eyeV49(ex, ey, r * .17, r * .2, o.look, o.lid, KING.skin, '#4f7392');
    eyes += pth(`M${f(ex + q * r * .24)} ${f(cy - r * (.22 + .1 * o.brow))} Q${f(ex + q * r * .06)} ${f(cy - r * (.44 + .1 * o.brow))} ${f(ex - q * r * .19)} ${f(cy - r * (.3 + .1 * o.brow))} Q${f(ex + q * r * .04)} ${f(cy - r * (.28 + .1 * o.brow))} ${f(ex + q * r * .24)} ${f(cy - r * (.22 + .1 * o.brow))}Z`, '#fbf8f0', r * .04);
  }
  const body = person(KING, { arms: { L: 'noneV51', R: 'noneV51' }, face: { eyes: 'closed', brows: 'normal', mouth: o.mouth } }).replace(/<circle[^>]* r="(14|11.2)"[^>]*\/>/g, '').replace(/<circle[^>]*#e88f7e[^>]*\/>/g, '');
  // his head tips to one side, to see round the young man
  const at = body.lastIndexOf(`<circle cx="${f(-r * .98)}"`);
  return g(`translate(${x},${y}) scale(${k})`, fineLines(body.slice(0, at), .9) + g(`rotate(${f(o.tilt)} 0 ${f(cy + r)})`, fineLines(body.slice(at), .9) + eyes));
}
// The cape: its two top corners a and b, and how far it is on (0 held wide, 1 on).
function capeV51(a, b, u) {
  const m = (a[0] + b[0]) / 2, w = (b[0] - a[0]) / 2, W = mixV45(w + 26, 172, u), top = mixV45(34, -6, u), F = 832, V = '#a3243a', D = '#7a1a2a';
  let s = pth(`M${pt(a)} Q${f(m)} ${f(a[1] + top * 2)} ${pt(b)} C${f(b[0] + mixV45(20, 44, u))} ${f(a[1] + 130)} ${f(m + W)} ${f(F - 190)} ${f(m + W)} ${F} L${f(m - W)} ${F} C${f(m - W)} ${f(F - 190)} ${f(a[0] - mixV45(20, 44, u))} ${f(a[1] + 130)} ${pt(a)}Z`, V, 6);
  for (const q of [-.78, -.52, -.2, .2, .52, .78]) s += pth(`M${f(m + w * q)} ${f(a[1] + top * (1 - q * q) + 26)} C${f(m + w * q * 1.05)} ${f(a[1] + 170)} ${f(m + W * q)} ${f(F - 180)} ${f(m + W * q * 1.02)} ${F}`, 'none', 4.6, D);
  s += pth(`M${f(a[0] + 2)} ${f(a[1] + 8)} Q${f(m)} ${f(a[1] + top * 2 + 10)} ${f(b[0] - 2)} ${f(b[1] + 8)}`, 'none', 9, GOLD);
  return s;
}
// One of the king's hands, holding a corner of it, or lying on a shoulder.
function gripV51(x, y, q) {
  const skin = KING.skin;
  let s = pth(`M${f(x + q * 24)} ${f(y - 20)} C${f(x + q * 4)} ${f(y - 32)} ${f(x - q * 20)} ${f(y - 22)} ${f(x - q * 22)} ${f(y - 4)} C${f(x - q * 20)} ${f(y + 14)} ${f(x + q * 8)} ${f(y + 24)} ${f(x + q * 24)} ${f(y + 16)} Q${f(x + q * 33)} ${f(y - 2)} ${f(x + q * 24)} ${f(y - 20)}Z`, skin, 5);
  for (const [a, b] of [[-25, 10], [-15, 21], [-3, 26], [9, 25]]) s += pth(`M${f(x - q * -2 + q * a * .2)} ${f(y + b * .1)} L${f(x + q * a)} ${f(y + b)}`, 'none', 17, INK) + pth(`M${f(x - q * -2 + q * a * .2)} ${f(y + b * .1)} L${f(x + q * a)} ${f(y + b)}`, 'none', 9.5, skin);
  return s + ell(x + q * 5, y - 7, 17, 11, skin, 0, 'none');
}
// The young man standing, seen from a little below, in his blue coat. tall: he stands up straighter.
function youngStandV51(o) {
  const { x, r } = MAN_AT_V51, y = MAN_AT_V51.y - o.tall * 16, H = r * 236 / 23, sh = H * .14, ny = y + r * .92, sy = ny + H * .03 - o.tall * 3, X = u => f(x + u), arm = H * .06, skin = PRINCE.skin;
  let s = pth(`M${X(-r * .33)} ${f(ny - 16)} L${X(-r * .35)} ${f(sy + 8)} L${X(r * .35)} ${f(sy + 8)} L${X(r * .33)} ${f(ny - 16)}Z`, '#eabf98', 4.4);
  s += pth(`M${X(-sh)} ${f(sy + 14)} Q${X(-sh)} ${f(sy - 8)} ${X(-sh * .68)} ${f(sy - 8)} L${X(sh * .68)} ${f(sy - 8)} Q${X(sh)} ${f(sy - 8)} ${X(sh)} ${f(sy + 14)} L${X(sh * .84)} ${f(sy + 200)} L${X(sh * 1.1)} 840 L${X(-sh * 1.1)} 840 L${X(-sh * .84)} ${f(sy + 200)}Z`, PRINCE.vest, 5);
  s += pth(`M${X(-sh * .44)} ${f(sy - 7)} L${X(0)} ${f(sy + 66)} L${X(sh * .44)} ${f(sy - 7)}Z`, PRINCE.shirt, 4) + pth(`M${X(-sh * .44)} ${f(sy - 8)} L${X(-sh * .2)} ${f(sy + 30)} L${X(0)} ${f(sy + 8)} L${X(sh * .2)} ${f(sy + 30)} L${X(sh * .44)} ${f(sy - 8)}`, PRINCE.shirt, 4);
  s += ln(x, sy + 68, x, 830, INK, 3.4);
  for (let i = 0; i < 3; i++) s += circ(x, sy + 90 + i * 33, 7, GOLD, 2.6);
  s += rct(x - sh * .88, sy + 192, sh * 1.76, 26, GOLD, 3.6) + rct(x - 16, sy + 186, 32, 38, '#f3d34a', 3.4, INK, { rx: 5 });
  // one arm down, and the other hand up at his middle, a little shy still
  const L = [x - sh * .86, sy + 20], R = [x + sh * .86, sy + 20], le = [x - sh * 1.14, sy + 122], lh = [x - sh * 1.1, sy + 214], re = [x + sh * 1.14, sy + 122], rh = [x + sh * 1.1, sy + 214];
  for (const [a, e, h, q] of [[L, le, lh, 1], [R, re, rh, -1]]) {
    s += armV51(`M${pt(a)} L${pt(e)} L${pt(h)}`, arm * 1.08, PRINCE.shirt);
    const [hx, hy] = h;
    s += pth(`M${f(hx - 17)} ${f(hy + 8)} C${f(hx - 22)} ${f(hy + 30)} ${f(hx - 16)} ${f(hy + 52)} ${f(hx - 2)} ${f(hy + 56)} C${f(hx + 14)} ${f(hy + 54)} ${f(hx + 20)} ${f(hy + 30)} ${f(hx + 17)} ${f(hy + 8)}Z`, skin, 4.4) + pth(`M${f(hx - 7)} ${f(hy + 52)} l1 -16 M${f(hx + 4)} ${f(hy + 53)} l0 -17`, 'none', 2.8) + pth(`M${f(hx + q * 14)} ${f(hy + 14)} q${q * 12} 10 ${q * 6} 26`, 'none', 14, INK) + pth(`M${f(hx + q * 14)} ${f(hy + 14)} q${q * 12} 10 ${q * 6} 26`, 'none', 8, skin);
    s += circ(hx - 5, hy + 26, 3, '#8a6238', 0, 'none', { opacity: .7 }) + rct(hx - 21, hy - 8, 42, 18, '#fbf6ea', 4, INK, { rx: 6 });
  }
  let head = g(`translate(${f(x + o.turn * 3)},${f(y + o.down * 6)})`, youngHeadV49(r, o));
  // the cape over his shoulders, done up with its clasps, when it is on
  let on = '';
  if (o.on > .02) {
    on = pth(`M${X(-sh * 1.13)} ${f(sy + 34)} Q${X(-sh * 1.14)} ${f(sy - 18)} ${X(-sh * .42)} ${f(sy - 15)} Q${X(0)} ${f(sy + 2)} ${X(sh * .42)} ${f(sy - 15)} Q${X(sh * 1.14)} ${f(sy - 18)} ${X(sh * 1.13)} ${f(sy + 34)} C${X(sh * 1.04)} ${f(sy + 90)} ${X(sh * .96)} ${f(sy + 60)} ${X(sh * .62)} ${f(sy + 32)} Q${X(0)} ${f(sy + 16)} ${X(-sh * .62)} ${f(sy + 32)} C${X(-sh * .96)} ${f(sy + 60)} ${X(-sh * 1.04)} ${f(sy + 90)} ${X(-sh * 1.13)} ${f(sy + 34)}Z`, '#a3243a', 5);
    on += pth(`M${X(-sh * .42)} ${f(sy + 16)} Q${X(0)} ${f(sy + 44)} ${X(sh * .42)} ${f(sy + 16)}`, 'none', 5, GOLD) + circ(x - sh * .42, sy + 14, 9.5, GOLD, 3) + circ(x + sh * .42, sy + 14, 9.5, GOLD, 3);
    // (it comes down over his shoulders from behind)
    on = g(`translate(0,${f(sy - 15)}) scale(1,${f(o.on * 100) / 100}) translate(0,${f(15 - sy)})`, on);
  }
  return s + on + head;
}
const PAIR_V51 = { cape: 0, turn: .8, look: [.75, -.45], lid: 0, brow: .55, up: .5, smile: .15, open: .3, pink: .5, tilt: 3, down: .25, tall: 0, klook: [.3, .55], klid: .18, kbrow: .2, ktilt: -5 };
const DONE_V51 = Object.assign({}, PAIR_V51, { cape: 1, turn: 0, look: [0, .05], brow: .1, up: .7, smile: .9, open: 0, pink: .3, tilt: 0, down: 0, tall: 1, klook: [.1, .2], klid: .24, kbrow: .5, ktilt: -4 });
function pairV51(o) {
  const M = MAN_AT_V51, K = KING_V51, u = o.cape, sh = M.r * 236 / 23 * .14, y1 = M.y + M.r * .92 + 28 - o.tall * 17;
  // where the corners are: wide, up and over, and down on his shoulders
  const lift = Math.sin(u * Math.PI) * 46, a = [mixV45(64, M.x - sh * 1.02, u), mixV45(392, y1, u) - lift], b = [mixV45(618, M.x + sh * 1.02, u), mixV45(392, y1, u) - lift];
  const ks = [-1, 1].map(q => [K.x + q * 36 * K.k, K.y - 226 * K.k]), hands = [a, b];
  let s = kingFrontV51({ look: o.klook, lid: o.klid, brow: o.kbrow, tilt: o.ktilt, mouth: u > .5 ? 'grin' : 'talk' });
  s += capeV51(a, b, u);
  const cuffs = hands.map((h, i) => {
    const q = i ? 1 : -1, far = Math.hypot(h[0] - ks[i][0], h[1] - ks[i][1]), e = elbowV51(ks[i], h, mixV45(far * .5 + 9, 118, partV45(u, .25, .8)), -q), w = [mixV45(e[0], h[0], .78), mixV45(e[1], h[1], .78)];
    return [armV51(`M${pt(ks[i])} L${pt(e)} L${pt(w)}`, 46, KING.shirt), circ(w[0], w[1], 31, '#fbf6ea', 4.6) + gripV51(h[0], h[1], q)];
  });
  return s + cuffs[0][0] + cuffs[1][0] + youngStandV51(Object.assign({}, o, { on: clampV45((u - .8) / .15) })) + cuffs[0][1] + cuffs[1][1];
}

/* ---------- the picture ---------- */

// The hearth with a good fire in it, x0 to x1, its shelf at y.
function hearthV51(x0, x1, y) {
  const m = (x0 + x1) / 2, F = 764;
  let s = rct(x0, y, x1 - x0, F - y, '#a8927c', 4) + pth(`M${x0 + 8} ${y + 64} h${x1 - x0 - 16} M${x0 + 8} ${y + 118} h38 M${x1 - 46} ${y + 118} h38 M${x0 + 30} ${y + 24} v40 M${x1 - 30} ${y + 24} v40 M${m - 90} ${y + 24} v24 M${m + 90} ${y + 24} v24`, 'none', 2.6, '#7d6a58') + rct(x0 - 22, y - 14, x1 - x0 + 44, 28, '#c9b193', 4);
  s += pth(`M${x0 + 52} ${F} L${x0 + 52} ${y + 92} Q${x0 + 56} ${y + 48} ${m} ${y + 44} Q${x1 - 56} ${y + 48} ${x1 - 52} ${y + 92} L${x1 - 52} ${F}Z`, '#3a1d16', 4.6) + ell(m, F - 30, 150, 70, '#c2471f', 0, 'none', { opacity: .55 });
  const flame = (x, w, h, c, d) => `<g class="flameV51" style="animation-delay:${d}s">${pth(`M${x} ${F - 22} C${x - w} ${F - 30} ${x - w * .9} ${F - h * .5} ${x - w * .25} ${F - h * .72} C${x - w * .2} ${F - h * .5} ${x + w * .1} ${F - h * .6} ${x} ${F - h} C${x + w * .6} ${F - h * .7} ${x + w} ${F - h * .4} ${x} ${F - 22}Z`, c, 0, 'none')}</g>`;
  s += flame(m - 52, 46, 96, '#f0742a', 0) + flame(m + 54, 46, 104, '#f0742a', -.5) + flame(m, 60, 140, '#f58a2e', -.9) + flame(m - 24, 34, 84, '#ffc24a', -.3) + flame(m + 26, 34, 92, '#ffc24a', -.7) + flame(m, 24, 62, '#fff0b0', -.2);
  for (const [x, yy, a] of [[m - 30, F - 16, 7], [m + 34, F - 14, -8]]) s += g(`translate(${x},${yy}) rotate(${a})`, rct(-74, -15, 148, 28, '#7c5230', 4, INK, { rx: 12 }) + ell(74, -1, 10, 14, '#d9a86a', 3.4) + pth('M-56 -6 h40 M-4 4 h46', 'none', 2.6, '#573619'));
  return s + rct(x0 - 30, F - 4, x1 - x0 + 60, 20, '#8f7c68', 4);
}
function pCapeV51() {
  const B = { x: 1112, y: 792, k: 1.9 };
  let s = `<defs>${BLUSH_V49}<radialGradient id="fireV51" gradientUnits="userSpaceOnUse" cx="896" cy="700" r="900"><stop offset="0" stop-color="#ffd58a" stop-opacity=".95"/><stop offset=".4" stop-color="#f7b566" stop-opacity=".62"/><stop offset=".75" stop-color="#cf8450" stop-opacity=".28"/><stop offset="1" stop-color="#8a5a4a" stop-opacity="0"/></radialGradient></defs>`;
  s += roomV49(560, 1) + rct(-10, 752, 1220, 60, '#7a5444', 4);
  s += g('translate(92,26)', p5Night(g('rotate(-8)', lordPortrait(150)), .16));
  s += `<g class="fireglowV51" style="pointer-events:none">${rct(-10, -10, 1220, 820, 'url(#fireV51)', 0, 'none')}</g>`;
  s += hearthV51(676, 1074, 574);
  s += `<g class="fireglowV51" style="pointer-events:none">${ell(886, 400, 420, 480, 'url(#glowWarm)', 0, 'none', { opacity: .7 })}</g>`;
  for (const V of VISIONS_V51) s += `<g data-tap="${V.key}" data-px="${V.x}" data-py="${V.y - 20}">${circ(V.x, V.y, R_V51 * 1.16, 'url(#glowWarm)', 0, 'none')}<clipPath id="c${V.key}"><circle r="${R_V51}"/></clipPath><g transform="translate(${V.x},${V.y})"><g clip-path="url(#c${V.key})"><g class="in${V.key}" transform="scale(1.48)">${V.draw(1, 0)}</g></g><g class="ring${V.key}">${ringV51(0)}</g></g></g>`;
  for (const [x, y, r] of [[896, 70, 8], [1184, 300, 7], [690, 330, 7], [1092, 560, 6], [740, 540, 6]]) s += star4(x, y, r, '#fff0b8', { stroke: '#d9a948', 'stroke-width': 1 });
  s += `<g data-tap="pairV51" data-px="360" data-py="120"><g class="pairV51">${pairV51(PAIR_V51)}</g></g>`;
  // Boots, as near to the fire as a cat can get
  s += ell(B.x + 4, B.y, 76, 9, 'rgba(40,16,10,.4)', 0, 'none');
  s += `<g data-tap="cat" data-hint="no" data-px="${B.x - 10}" data-py="${B.y - 220}">${rct(B.x - 66, B.y - 200, 140, 200, 'transparent', 0, 'none')}<g class="shutV51">${g(`translate(${B.x},${B.y}) scale(${B.k})`, fineLines(bootsCat('sit', { eyes: 'closed', boots: true }), .8))}</g><g class="wideV51" style="display:none">${g(`translate(${B.x},${B.y}) scale(${B.k})`, fineLines(bootsCat('sit', { eyes: 'bright', boots: true }), .8))}</g></g>`;
  return s;
}

/* ---------- what happens ---------- */

const pairAtV51 = (pg, o) => { pg.querySelector('.pairV51').innerHTML = pairV51(o); };
function ringAtV51(pg, V, lit) { pg.querySelector('.ring' + V.key).innerHTML = ringV51(lit); }
function visionAtV51(pg, V, u, turn) { pg.querySelector('.in' + V.key).innerHTML = V.draw(u, turn); }
// The cape goes on: he stands up straighter, and looks at us.
const ON_V51 = [[.3, { klook: [.2, .6], look: [.3, -.3], open: 0 }], [1.5, { cape: 1, smile: .3, up: .4 }], [1.9, { lid: .96, pink: .7 }], [2.3, { lid: 0 }], [3.1, DONE_V51]];
function tapVisionV51(c, i) {
  const pg = c.pg, V = VISIONS_V51[i];
  if (pg.playingV45) return;
  const done = pg.doneV51 || (pg.doneV51 = new Set());
  // all three were mended, and the cape is on: begin again
  const again = done.size === 3;
  if (again) { done.clear(); VISIONS_V51.forEach(v => ringAtV51(pg, v, 0)); bootsLookV51(pg, false); }
  done.add(V.key);
  const last = done.size === 3, rest = last ? DONE_V51 : PAIR_V51, t1 = 3.7, off = again ? .9 : 0;
  const end = () => { visionAtV51(pg, V, 1, 0); ringAtV51(pg, V, 1); pairAtV51(pg, rest); bootsLookV51(pg, last); };
  if (reduceMotion.matches) { end(); return; }
  const dx = V.x > 1000 ? 1 : .85, dy = V.y > 300 ? .25 : -.5;
  const watch = Object.assign({}, PAIR_V51, { look: [dx, dy], klook: [dx, dy], smile: .5, kbrow: .8, open: .5, klid: 0 });
  const from = again ? [[.9, Object.assign({}, PAIR_V51, { open: 0 })]] : [];
  const list = [...from, [off + .4, watch], [off + 3.1, {}], [off + 3.6, Object.assign({}, PAIR_V51, last ? { open: 0 } : {})]];
  const secs = off + (last ? t1 + 3.4 : t1);
  playV45(pg, secs, t => {
    const q = t - off;
    if (q < t1) {
      // first as it was that morning; then he mends it
      const back = partV45(q, 0, .35), u = q < .35 ? 1 - back : clampV45((q - .55) / 2.5);
      const el = pg.querySelector('.in' + V.key);
      visionAtV51(pg, V, q < .35 ? (q < .18 ? 1 : 0) : u, Math.max(0, q - 1.3) * partV45(q, 1.3, 2) * (1 - .85 * partV45(q, 3, t1)) * .9);
      el.style.opacity = q < .35 ? f(Math.abs(q - .18) / .18) : 1;
      ringAtV51(pg, V, q > 3 ? 1 : 0);
      pairAtV51(pg, whenV49(again ? DONE_V51 : PAIR_V51, list, t));
    } else {
      el1V51(pg, V);
      pairAtV51(pg, whenV49(Object.assign({}, PAIR_V51, { open: 0 }), ON_V51, q - t1));
      bootsLookV51(pg, q - t1 > 1.6);
    }
  }, end);
  sayV45(c, V.x, V.y + R_V51 - 4, V.word[0], 42, off + V.word[1]);
}
// The one just mended is left still, and lit.
function el1V51(pg, V) { if (pg.stillV51 !== V.key) { pg.stillV51 = V.key; visionAtV51(pg, V, 1, 0); ringAtV51(pg, V, 1); } }
function bootsLookV51(pg, wide) { seenV45(pg.querySelector('.shutV51'), !wide); seenV45(pg.querySelector('.wideV51'), wide); }
// Tap the two of them, and it is the next thing he mended.
function tapPairV51(c) {
  const done = c.pg.doneV51, i = !done || done.size === 3 ? 0 : VISIONS_V51.findIndex(v => !done.has(v.key));
  tapVisionV51(c, i);
}
const TAPS_V51 = { farmV51: c => tapVisionV51(c, 0), millV51: c => tapVisionV51(c, 1), fieldV51: c => tapVisionV51(c, 2), pairV51: tapPairV51, jointV51: c => tapJointV51(c) };
const NOTE_V51 = 'The long room again, and lighter: a good fire has been lit. The king stands behind the young man and holds the crimson cape wide open, ready to put it back on him. Over the fire, in its golden light, float three big round pictures of what he mended in a single day: the farm, the mill and the field. Boots sits by the fire, as near as a cat can get, purring; the robin is on the mantelpiece, and the old lord looks on from his crooked frame. Tap the farm: for a moment it is as it was that morning, its fence down and its turnip patch robbed bare; then the fence goes up, rail by rail, and the turnips come up one after another, “pop, pop, pop!”. Tap the mill: the cog he carved drops into the gap, “click!”, and round go the wheels, the sails and the saw. Tap the field: rain comes down the hill, the long ditches catch it, “glug, glug…”, and the whole field turns green. Each one that has been tapped has a bright gold ring. After the third, the king brings the cape up and round, and puts it on the young man’s shoulders with his own hands; the young man shuts his eyes, stands up straighter, and looks at us, as if he were asking YOU. The next tap begins again. (Tap the two of them, and it is the next thing he mended.) Beside it, what makes a good joint: two posts cut open to show the slot, and the tongue of a rail in it. Cut to fit and pegged, it holds up a bucket of water; cut too loose, it has tipped and fallen out, bucket and all. Tap it, and both are put together again, “knock!”, to see which one holds.';

/* ---------- beside it: what makes a good joint ---------- */

// A post cut open, so that you can see the slot in it and the tongue of the
// rail in the slot, and a bucket of water hung on the rail. Above, cut to
// fit; below, cut too loose. Seconds after the tap, or JOINT_V51 at rest.
const JOINT_V51 = 4.2;
function jointV51(good, t) {
  const C = WOOD_WhatCall5, P = (a, b) => partV45(t, a, b), slotH = good ? 30 : 50, grain = (x, y, w, h) => pth(`M${x + 6} ${f(y + h * .3)} q${w / 2} 5 ${w - 12} 0 M${x + 6} ${f(y + h * .68)} q${w / 2} -5 ${w - 12} 0`, 'none', 1.3, C.grain);
  let s = rct(0, -62, 62, 146, C.face, 2.8) + pth('M12 -54 q6 60 -2 130 M50 -54 q-4 16 2 22 M52 42 q-4 16 0 34', 'none', 1.3, C.grain) + pth(`M62 ${-slotH / 2} L14 ${-slotH / 2} L14 ${slotH / 2} L62 ${slotH / 2}`, C.hole, 2.4);
  // the rail: out to the right, then into the slot; the loose one tips, and slides out
  const slide = 66 * (1 - P(.5, 1.05)), hang = P(1.75, 2.05), tip = good ? .8 * hang : 9 * P(2.0, 2.3) + 11 * P(2.55, 2.9), out = good ? 0 : 50 * P(2.5, 2.9), fall = good ? 0 : 25 * P(2.55, 3) ** 2;
  const rail = rct(62, -22, 112, 44, C.face, 2.8) + grain(62, -22, 112, 44) + rct(16, -15, 48, 30, C.top, 2.4) + grain(16, -15, 48, 30) + circ(150, 4, 4, '#6d777e', 1.8);
  s += g(`translate(${f(slide + out)},${f(fall)}) rotate(${f(tip)} 62 15)`, rail + (good ? g(`translate(39,0) scale(${f(1 + 1.4 * (1 - P(1.2, 1.5)))})`, circ(0, 0, 8, C.peg, 2.4) + circ(0, 0, 3.4, 'none', 1.2, '#5a3a1e'), { opacity: f(P(1.2, 1.3)) }) : ''));
  // the bucket, its handle on a nail; or on the ground, and its water with it
  const bucket = (x, y, a, full) => g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth('M-15 28 Q-14 2 0 0 Q14 2 15 28', 'none', 2.6, '#6d777e') + pth('M-18 28 L18 28 L14 58 L-14 58Z', '#b98550', 2.6) + pth('M-16.500 37 L16.500 37 M-15 49 L15 49', 'none', 2.4, '#6d777e') + ell(0, 28, 17, 4.6, full ? '#6db3d6' : '#4a3020', 2));
  if (t > 1.6) {
    const q = good ? 0 : clampV45((t - 2.55) / .42), a = tip * Math.PI / 180, x = 62 + 88 * Math.cos(a), y = 15 + 88 * Math.sin(a) - 10;
    if (q > .85) s += pth('M232 84 C236 74 262 76 274 80 C284 84 268 92 252 90 C240 92 230 90 232 84Z', '#6db3d6', 2, '#3f7f9f');
    s += g('', q ? bucket(mixV45(x, 276, q), mixV45(y, 64, q * q), 86 * q, q < .6) : bucket(x, mixV45(y - 40, y, hang), 0, true), { opacity: f(P(1.6, 1.8)) });
  }
  return s;
}
function jointPicV51(t) { return g('translate(60,154)', jointV51(true, t)) + g('translate(60,338)', jointV51(false, t)); }
function vJointV51() {
  let s = vigSheet('What Makes a Good Joint', 148, 30);
  s += `<g data-tap="jointV51" data-px="210" data-py="110">${rct(34, 84, 532, 350, 'transparent', 0, 'none')}${ln(44, 239, 336, 239, SEPIA, 2.6) + ln(44, 423, 336, 423, SEPIA, 2.6)}<g class="jointV51">${jointPicV51(JOINT_V51)}</g></g>`;
  s += note(352, 134, 'cut to fit:', 27) + note(352, 166, 'the tongue fills', 25) + note(352, 194, 'the slot, and a peg', 25) + note(352, 222, 'locks it. It holds.', 25);
  s += note(352, 312, 'cut too loose:', 27) + note(352, 344, 'it wobbles, tips', 25) + note(352, 372, 'and falls out.', 25);
  s += note(300, 468, 'A good one can hold up a roof for hundreds of years.', 24, 'middle');
  return s;
}
function tapJointV51(c) {
  const el = c.el;
  if (el.busyV51 || reduceMotion.matches) return;
  el.busyV51 = true;
  const t0 = performance.now(), box = el.querySelector('.jointV51');
  const step = now => {
    if (!el.isConnected) return;
    const t = Math.max(0, (now - t0) / 1000);
    box.innerHTML = jointPicV51(Math.min(t, JOINT_V51));
    if (t < JOINT_V51) requestAnimationFrame(step); else el.busyV51 = false;
  };
  requestAnimationFrame(step);
  c.pop(292, 222, 'knock!', 30, 1000);
  c.pop(262, 318, 'clatter!', 30, 2900);
}
