/* =====================================================================
   PAGE 26 · the first lords and ladies
   From the lion's back, looking out over a wide new valley. The king throws
   a flag, and where it lands a house grows, and a garden, and children run
   out. The last flag is for the shaggiest raider of all.
   The king has been a king for many years by now, and his hair and his beard
   are going grey.
   (The people who can move are from 80-p17.js.)
   ===================================================================== */

// The plots: where the door of each house will be, how big it looks from
// here, which way round it is, and its flag. The last is the raider's own.
const PLOTS_V26 = [
  { x: 566, y: 262, k: .5, flag: ['weld', 'star'], garden: 'sage', kids: [1, 0], flip: false },
  { x: 872, y: 296, k: .58, flag: ['sage', 'sheaf'], garden: 'weld1', kids: [0, 2], flip: true },
  { x: 716, y: 394, k: .72, flag: ['woad1', 'fish'], garden: 'madder1', kids: [2, 1], flip: false },
  { x: 704, y: 566, k: .98, flag: ['madder', 'star'], garden: 'sage', kids: [1, 2], flip: true }
];
const KIDS_V26 = [FAMILY_Sacks5.small, { H: 138, skin: TP_SKIN[2], hair: 'walnut', tunic: 'weld', k: 'a', hose: 'woad' }, { H: 138, skin: TP_SKIN[0], hair: 'weld', tunic: 'woad', k: 'b', hose: 'walnut1' }];
// A plot before anybody lives there: a patch of bare earth, pegged out with string.
function plotV26() {
  let s = tpShape('M-150 0 L-116 -34 L108 -34 L140 0Z', 'walnut1', 'c', 3);
  for (const [x, y] of [[-150, 2], [-116, -32], [108, -32], [140, 2]]) s += tpLimb(`M${x} ${y} L${x} ${y - 20}`, 4, 'walnut');
  return s + pth('M-150 -14 L140 -14 L108 -48 L-116 -48Z', 'none', 2.2, TP.snow[0]);
}
// The garden in front of a house: two rows of something good to eat.
function gardenV26(dye) {
  let s = tpShape('M-150 4 L-164 38 L40 38 L30 4Z', 'walnut', 'c', 3);
  for (const [y, n] of [[16, 7], [33, 7]]) for (let i = 0; i < n; i++) { const x = -140 + i * 26 - (y > 20 ? 6 : 0); s += tpShape(`M${x - 10} ${y} C${x - 14} ${y - 20} ${x + 14} ${y - 20} ${x + 10} ${y}Z`, i % 3 === 2 ? 'madder' : dye, 'a', 2.6); }
  return s;
}
const flagV26 = ([dye, mark], dir = 1) => tpFlag(dye, mark, dir);
// Everything on plot i. grow: [flag, house, garden], each from 0 to 1 (a
// little over 1 while it springs); kids: how far the children have run, 0 to 1.
function homeV26(i, grow, kids, t = 0) {
  const P = PLOTS_V26[i], [fl, ho, ga] = grow, up = (q, s) => q <= 0 ? '' : g(`scale(${f(.5 + q * .5)},${Math.round(q * 1000) / 1000})`, s);
  let s = plotV26();
  s += up(ho, tpCottage(0, -6, { smoke: ho === 1, k: 1, flip: P.flip })) + up(ga, gardenV26(P.garden));
  if (fl > 0) s += g(`translate(${P.flip ? 122 : -126},-14) rotate(${f((fl - 1) * 60)}) scale(1.15)`, g('translate(0,-38)', flagV26(P.flag, P.flip ? 1 : -1)));
  if (kids > 0) P.kids.forEach((n, j) => {
    const way = j ? 1 : -1, q = Math.max(0, Math.min(1, kids * 1.25 - j * .25));
    if (q <= 0) return;
    const door = P.flip ? -42 : 42, x = door + ((j ? 150 : 74) - door) * q * (P.flip && !j ? -.2 : 1), y = 6 + 34 * q, run = q < 1;
    s += tpAt(x, y - (run ? Math.abs(Math.sin(t / 70 + j)) * 16 : 0), tpPerson(KIDS_V26[n], { arms: run || j ? 'wave' : 'wave2', stride: run ? 1.4 : .3, eyes: 'big', mouth: 'smile' }), j && run ? 1 : way, .6);
  });
  return s;
}

/* ---------- the king, from behind, on the lion's back ---------- */
const KINGAT_V26 = { x: 322, y: 800, k: 2.1 };
const RESTHAND_V26 = [494, 512];
// hand: where his right hand is; item: what is in it; turn: 0 looks out over
// the valley, 1 looks round to the right; left: how many flags are still in his quiver.
function kingBackV26(hand, item, turn, left, o = {}) {
  const sp = TP_KING2_GREY, H = sp.H, r = H * .11, cy = -H + r, sy = -H + 2 * r + 3, wy = -H * .5, hy = -H * .27, k = KINGAT_V26.k;
  const loc = ([X, Y]) => [(X - KINGAT_V26.x) / k, (Y - KINGAT_V26.y) / k], u = H / 190;
  // his legs, one down each side of the lion
  let s = '';
  for (const m of [-1, 1]) s += tpLimb(`M${m * 16} ${f(hy - 14)} Q${m * 46} ${f(hy - 10)} ${m * 58} ${f(hy + 44)}`, 17, sp.hose);
  const arm = (S, T, bend, shape, turnBy) => { const E = jointV17(S, T, 42 * u, bend), q = turnBy !== undefined ? turnBy : Math.atan2(T[1] - E[1], T[0] - E[0]) * 180 / Math.PI, c = q * Math.PI / 180;
    return tpLimb(`M${f(S[0])} ${f(S[1])} L${f(E[0])} ${f(E[1])} L${f(T[0] - Math.cos(c) * 9 * u)} ${f(T[1] - Math.sin(c) * 9 * u)}`, 13, sp.tunic) + g(`translate(${f(T[0])},${f(T[1])}) rotate(${f(q)}) scale(${f(u)})`, handV17(shape, sp.skin)); };
  s += arm([-17, sy + 14], [-52, hy - 18], 1, 'fist');
  s += tpShape(`M-20 ${f(sy)} C-27 ${f(sy + 6)} -27 ${f(wy)} -37 ${f(hy + 4)} L37 ${f(hy + 4)} C27 ${f(wy)} 27 ${f(sy + 6)} 20 ${f(sy)} Q0 ${f(sy - 8)} -20 ${f(sy)}Z`, sp.tunic, 'a', 3.6);
  s += tpShape(`M-35.5 ${f(hy - 7)} L35.5 ${f(hy - 7)} L37 ${f(hy + 4)} L-37 ${f(hy + 4)}Z`, sp.trim, 'c', 2.6) + tpShape(`M-28 ${f(wy - 5)} L28 ${f(wy - 5)} L29 ${f(wy + 5)} L-29 ${f(wy + 5)}Z`, 'walnut', 'c', 2.6);
  // the quiver of flags, slung on his back
  let q = '';
  PLOTS_V26.slice(4 - left).forEach((P, i) => { const n = i + 4 - left; q += g(`translate(${-9 + n * 6},-14) rotate(${-14 + n * 7}) scale(.44)`, flagV26(P.flag, -1)); });
  s += g(`translate(-5,${f(sy + 30)}) rotate(-20)`, q + tpShape('M-16 -12 L16 -12 L12 42 L-12 42Z', 'walnut1', 'c', 3.2) + tpLine('M-15 0 L15 0 M-13 30 L13 30', 2.4));
  s += tpLimb(`M-19 ${f(sy + 2)} Q4 ${f(sy + 40)} 27 ${f(wy - 8)}`, 4, 'walnut');
  s += rct(-r * .36, cy + r * .5, r * .72, r * .9, sp.skin, 2.6, TP.ink);
  // his head: from behind, only hair, two ears and a crown
  let h;
  if (turn > .5) h = sideHeadV17(sp, 0, cy, r, o) + crownV17(sp, 0, cy, r);
  else {
    h = [-1, 1].map(m => ell(m * r * 1, cy + r * .12, r * .17, r * .26, sp.skin, 2.6, TP.ink)).join('');
    h += tpShape(`M${f(-r * 1.02)} ${f(cy)} C${f(-r * 1.1)} ${f(cy - r * 1.36)} ${f(r * 1.1)} ${f(cy - r * 1.36)} ${f(r * 1.02)} ${f(cy)} C${f(r * 1.04)} ${f(cy + r * .7)} ${f(r * .8)} ${f(cy + r * 1.06)} ${f(r * .5)} ${f(cy + r * .98)} L${f(-r * .5)} ${f(cy + r * .98)} C${f(-r * .8)} ${f(cy + r * 1.06)} ${f(-r * 1.04)} ${f(cy + r * .7)} ${f(-r * 1.02)} ${f(cy)}Z`, sp.hair, 'c', 3.4);
    h += tpLine(`M${f(-r * .5)} ${f(cy - r * .3)} L${f(-r * .56)} ${f(cy + r * .7)} M0 ${f(cy - r * .36)} L0 ${f(cy + r * .78)} M${f(r * .5)} ${f(cy - r * .3)} L${f(r * .56)} ${f(cy + r * .7)}`, 2.2) + frontCrownV17(sp, 0, cy, r);
  }
  s += g(`rotate(${f(o.nod || 0)} 0 ${f(sy)})`, h);
  const T = loc(hand);
  s += arm([18, sy + 14], T, 1, 'grip', o.turnHand);
  return `<g transform="translate(${KINGAT_V26.x},${KINGAT_V26.y}) scale(${k})">${nearV17((item ? g(`translate(${f(T[0])},${f(T[1])}) rotate(${f(o.itemTurn || 0)})`, item) : '') + s)}</g>`;
}
// The lion from behind: two ears, a great deal of mane, looking at the view,
// and his tail coming up beside us. flick: how far the tail has swung.
function lionBackV26(flick = 0) {
  let s = '';
  for (const m of [-1, 1]) s += g(`translate(${322 + m * 172},540) rotate(${m * 24 + flick * .25})`, tpShape('M-46 50 C-56 0 -44 -50 0 -54 C44 -50 56 0 46 50Z', 'weld1', 'c', 5) + tpShape('M-30 50 C-36 10 -26 -22 0 -25 C26 -22 36 10 30 50Z', 'tawny', 'b', 3.4));
  s += g('translate(322,742) scale(1.3)', circ(0, 0, 150, TP.walnut[0], 0, 'none') + tpManeRing(26, 120, 212, 'tawny', 'a', 3.4) + tpManeRing(26, 92, 172, 'tawny1', 'b', 3, .5) + tpManeRing(20, 60, 136, 'weld', 'a', 3) + tpManeRing(14, 10, 96, 'tawny1', 'b', 3, .5));
  s += tpShape('M96 760 C110 690 210 662 322 662 C434 662 534 690 548 760Z', 'weld1', 'a', 5) + pth('M322 672 V742 M250 690 q-6 20 -8 40 M394 690 q6 20 8 40', 'none', 3, TP.walnut[1]);
  let tuft = '';
  for (const q of [-50, -25, 25, 50, 0]) tuft += g(`rotate(${q})`, tpShape('M-13 6 C-24 -30 -10 -62 0 -78 C10 -62 24 -30 13 6Z', q % 50 ? 'tawny1' : 'tawny', 'a', 3.4));
  const x = 62 + flick, y = 560 + Math.abs(flick) * .3;
  return s + tpLimb(`M112 770 C40 720 ${f(108 + flick * .4)} 640 ${f(x)} ${f(y)}`, 22, 'weld1') + g(`translate(${f(x)},${f(y)}) rotate(${f(-20 + flick * 1.1)})`, tuft);
}

/* ---------- the raider, and his flower ---------- */
const MAN_V26 = TP_DIGGERS[0], MANAT_V26 = { x: 1030, y: 872, k: 2.5 };
const standV26 = more => Object.assign({}, MANAT_V26, { face: -1, eyes: 'open', look: [.6, -.3], mouth: 'smile', brow: 'up', lean: 2 }, more);
// A flower: grown from 0 (a little drooping bud) to 1. Foot at (0,0).
function flowerV26(q) {
  const h = 34 + 62 * q, lean = (1 - q) * 26, tx = lean, ty = -h;
  let s = tpLimb(`M0 0 Q${f(-4 * q)} ${f(-h * .7)} ${f(tx * .6)} ${f(ty)}`, 5, 'sage') + tpShape(`M0 -10 C-${f(14 + 18 * q)} ${f(-16 - 10 * q)} -${f(22 + 14 * q)} ${f(-30 - 14 * q)} -${f(20 + 14 * q)} ${f(-34 - 14 * q)} C-8 -34 0 -22 0 -10Z`, 'sage', 'a', 3) + tpShape(`M0 -14 C${f(12 + 18 * q)} ${f(-20 - 10 * q)} ${f(18 + 16 * q)} ${f(-36 - 10 * q)} ${f(16 + 16 * q)} ${f(-40 - 10 * q)} C6 -38 0 -26 0 -14Z`, 'sage', 'b', 3);
  let b = '';
  if (q < .35) b = tpShape('M-9 4 C-14 -12 -6 -24 0 -28 C6 -24 14 -12 9 4Z', 'madder1', 'c', 3) + tpShape('M-10 6 C-10 -4 -4 -6 0 2 C4 -6 10 -4 10 6Z', 'sage', 'c', 2.6);
  else { for (let i = 0; i < 8; i++) b += g(`rotate(${i * 45})`, tpShape('M-8 -12 C-16 -36 16 -36 8 -12Z', 'madder1', 'c', 3)); b = g(`scale(${f(.4 + .75 * q)})`, b + circ(0, 0, 13, tpFill('weld', 'c'), 3.4, TP.ink)); }
  return nearV17(s + g(`translate(${f(tx * .6)},${f(ty)}) rotate(${f((1 - q) * 70)})`, b), .9);
}
const FLOWER_V26 = [846, 716];
// Happy tears: an arc of drops out of each eye, one over to the flower.
function tearsV26(t, up) {
  let s = '';
  const run = (x0, y0, x1, y1, h, n) => { for (let i = 0; i < n; i++) { const q = ((t / 620 + i / n) % 1), x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q * q - h * 4 * q * (1 - q) * .8, a = Math.atan2((y1 - y0) * 2 * q - h * 3.2 * (1 - 2 * q), x1 - x0) * 180 / Math.PI; if (t / 620 > i / n * .6) s += g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, tpShape('M-16 0 C-6 -9 10 -9 11 0 C10 9 -6 9 -16 0Z', 'woad1', 'c', 3)); } };
  run(1002, 424 - up, FLOWER_V26[0] - 4, FLOWER_V26[1] - 70, 62, 8);
  run(1054, 424 - up, 1172, 690, 50, 6);
  return nearV17(s, .9);
}

/* ---------- the picture ---------- */
function pValleyV26() {
  let s = tpGround() + tpCloud(430, 96, 120, 'snow') + tpCloud(1010, 92, 150, 'snow');
  // far hills, and the valley floor in front of them, very wide
  s += tpHills([[-20, 176], [130, 138], [270, 168], [420, 126], [600, 164], [780, 122], [960, 160], [1100, 132], [1220, 156]], 'sage', 'b', 0, 261);
  s += tpHills([[-20, 212], [200, 196], [460, 206], [720, 190], [960, 204], [1220, 188]], 'sage1', 'a', 0, 262);
  // fields, like a patchwork, already ploughed by the ones who came first
  const fld = [[[[34, 318], [150, 306], [158, 352], [26, 366]], 'weld1', 'a'], [[[930, 214], [1010, 208], [1022, 236], [930, 242]], 'weld1', 'a'], [[[420, 232], [480, 228], [482, 254], [416, 260]], 'oat1', 'b'], [[[690, 222], [770, 216], [776, 246], [690, 250]], 'weld1', 'c'], [[[978, 320], [1180, 306], [1200, 372], [984, 378]], 'walnut1', 'c'], [[[20, 380], [150, 366], [160, 424], [12, 440]], 'sage', 'b'], [[[860, 400], [1000, 392], [1010, 452], [850, 460]], 'weld1', 'b']];
  s += fld.map(([p, d, k]) => tpField(p, d, k, 5)).join('');
  // the river, coming a long way from the hills
  const river = 'M606 186 C640 214 560 250 640 300 C700 334 560 356 540 420 C520 486 600 560 560 700 L470 700 C500 560 430 490 470 410 C500 344 620 340 592 306 C520 262 602 220 590 186Z';
  s += tpShape(river, 'woad', 'c', 3.4) + pth('M598 216 q-8 16 -14 26 M610 296 q14 12 10 26 M520 392 q-20 20 -24 44 M516 500 q14 40 16 70 M500 470 q-6 -20 0 -34', 'none', 3, TP.woad[1]);
  // the king's town, with its walls, and the road out of it
  s += tpLimb('M176 290 C250 330 330 330 420 322 C470 318 500 326 530 330 C640 344 820 340 960 300', 11, 'walnut1');
  s += tpShape('M534 318 Q590 300 648 322 L648 346 Q590 326 534 344Z', 'walnut', 'c', 3.4) + tpLine('M560 314 V334 M590 311 V331 M620 314 V336', 2.4);
  s += tpTownFar(176, 292, .27);
  for (const [x, y, h] of [[40, 246, 46], [376, 250, 50], [400, 262, 54], [820, 226, 44], [846, 234, 50], [1120, 300, 60], [930, 372, 70], [610, 470, 84], [836, 480, 84], [446, 330, 64]]) s += tpTree(x, y, h, x % 4 ? 'sage' : 'sage', 'b');
  // the first lady is there already, in her blue, waving
  s += tpCottage(1092, 228, { k: .44, smoke: true }) + g('translate(1038,226) scale(.5)', g('translate(0,-38)', flagV26(['woad', 'sheaf'], -1))) + tpAt(1152, 246, tpPerson(TP_LADY1, { arms: 'wave', mouth: 'smile' }), -1, .34);
  // the plots
  s += PLOTS_V26.map((P, i) => `<g transform="translate(${P.x},${P.y}) scale(${P.k})"><g class="home${i}V26">${homeV26(i, [0, 0, 0], 0)}</g></g>`).join('');
  // the hilltop we are all standing on
  s += tpHills([[430, 742], [560, 668], [720, 636], [900, 652], [1060, 626], [1220, 640]], 'sage', 'a', 9, 263);
  s += `<g data-tap="flagV26" data-px="600" data-py="300">${rct(20, 180, 1160, 560, 'transparent', 0, 'none')}<g class="lionV26">${nearV17(lionBackV26(), .95)}</g>`;
  s += `<g class="kingV26">${kingBackV26(RESTHAND_V26, g('translate(0,-4)', flagV26(PLOTS_V26[0].flag, 1)), 0, 3)}</g>`;
  s += manV17('manV26', MAN_V26, standV26()) + `<g class="flowerV26" transform="translate(${FLOWER_V26})">${flowerV26(0)}</g><g class="tearsV26"></g></g><g class="flyV26" opacity="0"></g>`;
  s += tpRobin(694, 640, .95, false);
  return s + tpBorder('coins', tpSunAt(12));
}

// A thing springing up: a little too far, and back.
const springV26 = (t, t0) => t < t0 ? 0 : t > t0 + 620 ? 1 : keyV17(t, [[t0, .02], [t0 + 300, 1.2], [t0 + 460, .92], [t0 + 620, 1]]);

function tapFlagV26(c) {
  const svg = c.svg, $ = q => svg.querySelector('.' + q), n = svg.flagV26 || 0;
  const home = (i, ...a) => setV17($(`home${i}V26`), { html: homeV26(i, ...a) });
  const man = more => moveV17(svg, 'manV26', MAN_V26, standV26(more));
  const king = (...a) => setV17($('kingV26'), { html: kingBackV26(...a) });
  const inHand = i => i < 4 ? g('translate(0,-4)', flagV26(PLOTS_V26[i].flag, 1)) : '';
  const fly = (i, t, t0, t1, from, to, k0, k1, h, spins) => {
    const p = throwV17(t, t0, t1, from, to, h), q = Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
    setV17($('flyV26'), { op: t > t0 && t < t1 ? 1 : 0, html: nearV17(flagV26(PLOTS_V26[i].flag, 1)), at: `translate(${f(p[0])},${f(p[1])}) rotate(${f(360 * spins * q)}) scale(${f(k0 + (k1 - k0) * q)})` });
  };

  if (n < 3) {
    // once every flag has found its place, they start again with a bare valley
    const pre = svg.fullV26 ? 800 : 0, P = PLOTS_V26[n], to = [P.x + (P.flip ? 122 : -126) * P.k, P.y - 40 * P.k];
    const ok = playV17(c, pre + 3300, pre + 3300, T => {
      if (T < pre) {
        const q = Math.max(0, 1 - T / 600);
        PLOTS_V26.forEach((_, i) => home(i, [q, q, q], 0));
        setV17($('flowerV26'), { html: flowerV26(q) });
        king(RESTHAND_V26, inHand(0), 0, 3); man({});
        return;
      }
      const t = T - pre;
      // he swings back, and throws
      const h = keyV17(t, [[0, RESTHAND_V26], [260, [430, 300]], [420, [520, 380]], [900, [420, 520]], [1400, [420, 520]], [2000, RESTHAND_V26]]), held = t < 400 || t > 1400;
      king(h, held ? inHand(t < 400 ? n : n + 1) : '', 0, t < 1300 ? 3 - n : 2 - n, { nod: t > 400 && t < 900 ? 4 : 0, itemTurn: keyV17(t, [[0, 0], [260, -40], [400, 20], [1400, 0]]) });
      fly(n, t, 400, 1050, [520, 380], to, 2, P.k * 1.15, 130, 1);
      const quake = t > 1050 && t < 1500 ? Math.sin((t - 1050) / 50) * .35 * (1 - (t - 1050) / 450) : 0;
      home(n, [t > 1050 ? 1 + quake : 0, springV26(t, 1300), springV26(t, 1750)], keyV17(t, [[2100, 0], [3200, 1]]), t);
      const seen = t > 1050;
      setV17($('lionV26'), { html: nearV17(lionBackV26(t > 900 && t < 2900 ? Math.sin((t - 900) / 2000 * Math.PI * 4) * 26 : 0), .95) });
      man({ look: seen ? [.7, -.2] : [.5, -.8], eyes: seen && t > 2200 ? 'happy' : 'wide', mouth: t > 1350 ? 'grin' : 'o', head: keyV17(t, [[400, 0], [700, -8], [1050, 0]]), near: t > 1400 && t < 2900 ? { rest: [30 + Math.sin(t / 90) * 8, -136], hand: 'fist' } : undefined });
      if (T >= pre + 3300) { svg.flagV26 = n + 1; svg.fullV26 = false; }
    });
    if (ok) { c.pop(to[0], Math.max(140, to[1] - 150 * P.k), 'thunk!', 34, pre + 1030); c.pop(P.x + 20, P.y + 90 * P.k, 'hurray!', 32, pre + 2500); }
    return;
  }
  // the last flag of all
  const P = PLOTS_V26[3], catchAt = [888, 470];
  const ok = playV17(c, 7000, 5200, t => {
    const h = keyV17(t, [[0, RESTHAND_V26], [400, [524, 452]], [2500, [524, 452]], [2750, [450, 400]], [2900, [526, 430]], [3500, [420, 560]], [6300, [420, 560]], [6900, RESTHAND_V26]]);
    king(h, t < 2880 ? inHand(3) : '', t > 150 && t < 4200 ? 1 : 0, 0, { eyes: t > 1700 && t < 2500 ? 'happy' : 'open', mouth: t > 1000 ? 'grin' : 'smile', brow: 'up', look: [.7, .1], nod: t > 1700 && t < 2450 ? Math.abs(Math.sin((t - 1700) / 375 * Math.PI)) * 12 : 0, itemTurn: keyV17(t, [[0, 0], [400, 24], [2500, 24], [2880, 0]]) });
    const own = t > 3350, cry = t > 3700 && t < 6300, hop = cry ? Math.abs(Math.sin(t / 150)) * 10 : 0;
    fly(3, t, 2880, 3350, [526, 430], catchAt, 2, 2.3, 70, 1);
    // he looks behind him to see who it is for. There is nobody there.
    const hold = { at: [catchAt[0], catchAt[1] - hop], hand: 'grip', turn: -90, item: g('scale(-1,1)', flagV26(P.flag, 1)) };
    if (t < 1300) man({ turn: stepV17(t, [[0, 1], [500, -.3], [600, -.7], [700, -1], [1150, -.4], [1230, .6]]), eyes: 'wide', mouth: 'line', look: [.6, 0] });
    else if (t < 2850) man({ turn: t < 1400 ? .8 : 1, eyes: 'wide', mouth: t < 2300 ? 'o' : 'smile', look: [.7, .1], near: { rest: [keyV17(t, [[1300, 44], [1600, 36]]), keyV17(t, [[1300, -90], [1600, -112]]) + (t > 1700 && t < 2300 ? Math.sin(t / 60) * 3 : 0)], hand: 'point', turn: 214 } });
    else man({ up: hop, turn: own && t > 3600 ? 0 : 1, lean: 0, eyes: own ? 'happy' : 'wide', mouth: own ? 'grin' : 'o', brow: t > 3600 ? 'sad' : 'up', blush: own ? .8 : 0, near: own ? hold : { at: keyV17(t, [[2850, [940, 620]], [3350, catchAt]]), hand: 'open' }, far: cry ? { rest: [34, -96], hand: 'fist' } : undefined });
    setV17($('tearsV26'), { html: cry ? tearsV26(t - 3700, hop) : '' });
    setV17($('flowerV26'), { html: flowerV26(keyV17(t, [[4300, 0], [5900, 1]])) });
    home(3, [0, springV26(t, 4600), springV26(t, 5200)], keyV17(t, [[5500, 0], [6700, 1]]), t);
    if (t >= 7000) { svg.flagV26 = 0; svg.fullV26 = true; }
  });
  if (ok) { c.pop(900, 330, 'Me?', 64, 1450); c.pop(150, 250, 'Yes, you!', 50, 2100); c.pop(700, 120, 'waaah! thank you!', 48, 3800); }
}

/* ---------- the picture beside it: how trust grows ---------- */
// Three steps up: one sack to carry, then a whole cart, then the key.
function vTrustV26() {
  let s = vigSheet('How Trust Grows', 300, 34);
  const stair = [[40, 212, 404], [212, 384, 334], [384, 560, 264]];
  s += pth('M40 440 V404 H212 V334 H384 V264 H560 V440Z', '#e2d0a6', 2.6, SEPIA) + hatchFill('M40 440 V404 H212 V334 H384 V264 H560 V440Z', 'hatch', .22);
  // one sack
  s += p5InkPerson(92, 404, 108, { tunic: '#c9b48a', fur: '#a87d53', give: true }) + g('translate(152,404)', grainSack(50, 58));
  // a cart with a heap of sacks in it
  s += p5InkPerson(240, 334, 108, { tunic: '#c9b48a', fur: '#a87d53', give: true });
  s += g('translate(300,296)', grainSack(40, 46)) + g('translate(340,296)', grainSack(40, 46)) + g('translate(320,258)', grainSack(40, 46));
  s += ln(262, 268, 284, 290, SEPIA, 6) + ln(262, 268, 284, 290, '#b0844f', 3) + pth('M276 290 H366 L358 314 H284Z', '#b0844f', 2.2, SEPIA) + circ(320, 318, 16, '#d9c49a', 2.6, SEPIA) + circ(320, 318, 4, SEPIA) + ln(320, 302, 320, 334, SEPIA, 1.8) + ln(304, 318, 336, 318, SEPIA, 1.8);
  // the key, and it is a big one
  s += p5InkPerson(424, 264, 108, { tunic: '#c9b48a', fur: '#a87d53', give: true });
  s += g('translate(462,192)', pth('M0 -7 H62 V16 H50 V6 H42 V12 H30 V7 H0Z', '#e0b43c', 2.4, SEPIA) + circ(-2, 0, 20, '#e0b43c', 2.4, SEPIA) + circ(-2, 0, 9, '#f6ead0', 2.2, SEPIA));
  s += note(126, 274, 'one sack', 27, 'middle') + note(298, 186, 'a cartful', 27, 'middle') + note(478, 130, 'the key!', 27, 'middle');
  return s;
}
