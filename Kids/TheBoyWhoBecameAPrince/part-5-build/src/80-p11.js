/* =====================================================================
   PAGE 11: the farmers train
   “But a wall is only as strong as the people who stand on it. So the farmers
   trained with spear and shield and bow, until they were as fierce as they
   were hard-working.”
   - people seen from the front, who can move (frontV11)
   - the king from behind, the hens, and the arrow
   - the page: each tap they try again, and get better
   - beside the words: How a Bow Stores Your Strength
   (the player is in 80-line-puppets.js)
   ===================================================================== */

/* ---------- a person from the front ---------- */

// Measured like POSE_V16, from the front. rh: the hand on the left of the
// picture, with the spear or the bow in it; lh: the other one, with the shield.
const FRONT_V11 = {
  x: 0, y: 0, k: 1.9, turn: 0, drop: 0, feet: 14, lift: 0,
  rh: [-37, 52], lh: [22, 44], head: 0, nod: 0, look: 0, lookY: 0, eyes: 'open', brow: 0, up: 0, mouth: 'line',
  hatY: 0, hatA: 0,            // how far the hat has slipped
  spear: 0, stuck: false,      // how the spear leans; an arrow in its turnip
  sx: 17, sy: 52, back: false, // where the shield is; held the wrong way round
  bow: 0, pull: 0, nock: false // how the bow is turned, how far it is drawn, and if there is an arrow on it
};
// The face: the same as tpFaceTrain5 draws it, with parts that can move.
function faceV11(sp, r, q) {
  const X = v => f(r * v), P = (x, y) => `${X(x)} ${X(y)}`, n = q.nod * .2, dx = q.look * .1;
  let s = '';
  if (sp.hat === 'cloth') s += shapeV16(`M${P(-1.02, -.3)} L${P(-1.16, 1.3)} L${P(1.16, 1.3)} L${P(1.02, -.3)}Z`, sp.hair, 'b', 2.1);
  if (sp.hat === 'lid') for (const m of [-1, 1]) s += limbV16(`M${P(m * .9, .2)} Q${P(m * 1.5, .9)} ${P(m * 1.3, 1.7)}`, r * .3, sp.hair) + inkV16(`M${P(m * 1.16, .9)} L${P(m * 1.42, .8)} M${P(m * 1.2, 1.3)} L${P(m * 1.46, 1.2)}`, 1.6);
  for (const m of [-1, 1]) s += ell(m * r * .98, r * .1, r * .2, r * .3, sp.skin, 2, TP.ink);
  s += circ(0, 0, r, sp.skin, 2.4, TP.ink);
  s += shapeV16(`M${P(-1.02, .02)} C${P(-1.2, -1.36)} ${P(1.2, -1.36)} ${P(1.02, .02)} C${P(.8, -.6 + n)} ${P(.3, -.66 + n)} ${P(0, -.62 + n)} C${P(-.3, -.66 + n)} ${P(-.8, -.6 + n)} ${P(-1.02, .02)}Z`, sp.hair, 'b', 2.1);
  if (sp.beard) s += shapeV16(`M${P(-1, .06)} C${P(-.96, 1.6)} ${P(.96, 1.6)} ${P(1, .06)} Q${P(.66, .46)} ${P(0, .4)} Q${P(-.66, .46)} ${P(-1, .06)}Z`, sp.hair, 'c', 2.1);
  // everything on the face slides a little when he looks up, down or aside
  let t = '';
  for (const m of [-1, 1]) {
    const ex = m * .4;
    if (q.eyes === 'shut') t += inkV16(`M${P(ex - .24, -.04)} Q${P(ex, .14)} ${P(ex + .24, -.04)}`, 2.2);
    else if (q.eyes === 'glad') t += inkV16(`M${P(ex - .24, .02)} Q${P(ex, -.24)} ${P(ex + .24, .02)}`, 2.3);
    else {
      // (cross: both eyes look at the end of his own nose)
      const lx = q.eyes === 'cross' ? -m * .14 : q.look * .13, ly = q.eyes === 'cross' ? .08 : q.lookY * .12;
      t += ell(r * ex, -r * .06, r * .28, r * .27, TP.snow[0], 1.7, TP.ink) + circ(r * (ex + lx), r * (-.05 + ly), r * .13, TP.ink, 0, 'none');
    }
    const by = -.42 - q.up * .16;
    t += inkV16(`M${P(ex - m * .26, by + q.brow * .14)} L${P(ex + m * .3, by - q.brow * .12)}`, 2.7);
  }
  t += pth(`M${P(-.13, .2)} Q${P(0, .44)} ${P(.13, .2)}`, sp.skin, 2, TP.ink);
  if (sp.beard) t += ell(0, r * .68, r * .36, r * (q.mouth === 'huh' ? .32 : .14), sp.skin, 0, 'none');
  if (q.mouth === 'huh') t += pth(`M${P(-.26, .56)} Q${P(0, .48)} ${P(.26, .56)} Q${P(.3, .9)} ${P(0, .94)} Q${P(-.3, .9)} ${P(-.26, .56)}Z`, TP.madder[0], 2, TP.ink) + pth(`M${P(-.2, .6)} Q${P(0, .55)} ${P(.2, .6)}`, 'none', 2.6, TP.snow[0]);
  else if (q.mouth === 'o') t += ell(0, r * .7, r * .13, r * .15, TP.ink, 0, 'none');
  else if (q.mouth === 'smile') t += inkV16(`M${P(-.3, .58)} Q${P(0, .84)} ${P(.3, .58)}`, 2.3);
  else if (q.mouth === 'wobble') t += inkV16(`M${P(-.28, .7)} q${X(.09)} ${X(-.14)} ${X(.18)} 0 q${X(.1)} ${X(.13)} ${X(.19)} 0 q${X(.09)} ${X(-.14)} ${X(.19)} 0`, 2.1);
  else t += inkV16(`M${P(-.26, .68)} L${P(.26, .68)}`, 2.3);
  s += g(`translate(${f(r * dx)},${f(r * n)})`, t);
  return s + g(`translate(0,${f(r * (q.hatY + Math.max(0, n) * .6))}) rotate(${f(q.hatA)})`, hatOnV11(sp, r));
}
// What they have found to put on their heads.
function hatOnV11(sp, r) {
  const X = v => f(r * v), P = (x, y) => `${X(x)} ${X(y)}`;
  if (sp.hat === 'iron') return shapeV16(`M${P(-1.08, -.36)} C${P(-.98, -1.6)} ${P(.98, -1.6)} ${P(1.08, -.36)}Z`, 'snow1', 'c', 2.2) + inkV16(`M${P(0, -1.24)} V${X(-.4)}`, 1.6);
  if (sp.hat === 'cloth') return shapeV16(`M${P(-1.1, .2)} C${P(-1.3, -1.54)} ${P(1.3, -1.54)} ${P(1.1, .2)} C${P(.86, -.62)} ${P(-.86, -.62)} ${P(-1.1, .2)}Z`, sp.hatDye, 'c', 2.2);
  if (sp.hat === 'straw') return shapeV16(`M${P(-.8, -.5)} C${P(-.8, -1.5)} ${P(.8, -1.5)} ${P(.8, -.5)}Z`, 'weld1', 'a', 2.2) + inkV16(`M${P(-.8, -.66)} Q${P(0, -.86)} ${P(.8, -.66)}`, 3.4, TP.madder[0]) + shapeV16(`M${P(-1.6, -.4)} Q${P(0, -.84)} ${P(1.6, -.4)} Q${P(0, -.16)} ${P(-1.6, -.4)}Z`, 'weld1', 'c', 2.2);
  if (sp.hat === 'pot') return pth(`M${P(1, -.84)} C${P(1.7, -.94)} ${P(1.7, -.3)} ${P(1, -.44)}`, 'none', 3, TP.ink) + pth(`M${P(-1, -.84)} C${P(-1.7, -.94)} ${P(-1.7, -.3)} ${P(-1, -.44)}`, 'none', 3, TP.ink) + shapeV16(`M${P(-1.04, -.36)} L${P(-.96, -1.4)} Q${P(0, -1.6)} ${P(.96, -1.4)} L${P(1.04, -.36)}Z`, 'slate', 'c', 2.2) + shapeV16(`M${P(-1.16, -.28)} L${P(-1.16, -.5)} L${P(1.16, -.5)} L${P(1.16, -.28)}Z`, 'slate1', 'a', 1.9);
  return '';
}
// A spear with a turnip pushed on its point, so that nobody gets hurt. Held at
// 0,0. stuck: an arrow has come down in the turnip.
function spearV11(stuck) {
  const foot = 86, top = -152;
  let s = limbV16(`M0 ${foot} V${top + 22}`, 4.4, 'walnut1');
  for (const a of [-28, 0, 28]) s += g(`translate(0,${top + 2}) rotate(${a})`, shapeV16('M-3 0 Q-8 -14 0 -21 Q8 -14 3 0Z', 'sage', 'b', 1.7));
  if (stuck) s += g(`translate(5,${top + 16}) rotate(97) scale(.62)`, fineV16(tpArrowTrain5(), .8));
  return s + shapeV16(`M-4 ${top + 38} C-22 ${top + 32} -22 ${top + 2} 0 ${top + 2} C22 ${top + 2} 22 ${top + 32} 4 ${top + 38}Z`, 'snow', 'a', 2.1) + pth(`M-15 ${top + 14} C-11 ${top} 11 ${top} 15 ${top + 14} Q0 ${top + 20} -15 ${top + 14}Z`, fillV16('madder1', 'c'), 0, 'none');
}
// A bow, held by its middle at 0,0, for shooting to the right. pull: 0 to 1.
function bowV11(pull, nock) {
  const tx = -16 - pull * 15, ty = 66 - pull * 9, sx = tx - pull * 48;
  const d = `M${f(tx)} ${f(-ty)} Q12 ${f(-ty * .5)} 0 0 Q12 ${f(ty * .5)} ${f(tx)} ${f(ty)}`;
  return limbV16(d, 5, 'walnut1') + inkV16(`M${f(tx)} ${f(-ty)} L${f(sx)} 0 L${f(tx)} ${f(ty)}`, 1.7) + (nock ? g(`translate(${f(sx + 74)},0)`, fineV16(tpArrowTrain5(), .7)) : '');
}
// The back of a shield: bare planks and the strap his arm goes through.
function shieldBackV11(r) {
  let s = circ(0, 0, r, fillV16('walnut1', 'c'), 2.4, TP.ink);
  for (const x of [-.5, 0, .5]) s += inkV16(`M${f(r * x)} ${f(-r * Math.sqrt(1 - x * x))} V${f(r * Math.sqrt(1 - x * x))}`, 1.5);
  return s + limbV16(`M${f(-r * .84)} ${f(-r * .3)} H${f(r * .84)}`, 5, 'walnut') + limbV16('M-9 -22 Q-16 0 -9 22 M9 -22 Q16 0 9 22', 3.4, 'oat1');
}
function frontV11(sp, q) {
  const H = sp.H, r = H * .11 * (sp.headK || 1), sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27, a = sp.armK || H / 190;
  let s = '', legs = '';
  for (const m of [-1, 1]) legs += limbV16(`M${m * 10} ${f(hy - 6 + q.drop)} L${f(m * q.feet * .95)} -8`, 12, sp.hose) + shapeV16(`M${f(m * q.feet - 11)} 1 Q${f(m * q.feet - 11)} -11 ${f(m * q.feet)} -11 Q${f(m * q.feet + 11)} -11 ${f(m * q.feet + 11)} 1Z`, 'walnut', 'c', 2);
  const arm = (m, to, kind) => {
    const S = [m * 18, sy + 11], [ex, ey, hx, hy2] = jointV16(S, [to[0], sy + to[1]], 41 * a, 43 * a, -m);
    return { s: limbV16(`M${f(S[0])} ${f(S[1])} L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy2)}`, 11.5, sp.tunic, 'b') + handV16(hx, hy2, Math.atan2(hy2 - ey, hx - ex) * 180 / Math.PI, sp.skin, kind || 'fist'), x: hx, y: hy2 };
  };
  const R = arm(-1, q.rh), L = arm(1, q.lh, q.lopen ? 'open' : 'fist');
  s += shapeV16(`M-20 ${f(sy)} Q-22 ${f(wy)} ${sp.gown ? -38 : -31} ${f(hy)} L${sp.gown ? 38 : 31} ${f(hy)} Q22 ${f(wy)} 20 ${f(sy)} Q0 ${f(sy - 9)} -20 ${f(sy)}Z`, sp.tunic, sp.k || 'a');
  if (sp.trim) s += shapeV16(`M-30 ${f(hy - 9)} L30 ${f(hy - 9)} L31 ${f(hy)} L-31 ${f(hy)}Z`, sp.trim, 'c', 1.8);
  s += shapeV16(`M-23 ${f(wy - 4)} L23 ${f(wy - 4)} L24 ${f(wy + 4)} L-24 ${f(wy + 4)}Z`, 'walnut', 'c', 1.8);
  s += pth(`M-8 ${f(sy - 12)} L-9 ${f(sy - 3)} Q0 ${f(sy + 6)} 9 ${f(sy - 3)} L8 ${f(sy - 12)}Z`, sp.skin, 2, TP.ink);
  const held = sp.weapon === 'bow' ? bowV11(q.pull, q.nock) : sp.weapon === 'spoon' ? g('scale(1.3)', spoonV16(0)) : spearV11(q.stuck);
  const weapon = g(`translate(${f(R.x)},${f(R.y)}) rotate(${f(sp.weapon === 'bow' ? q.bow : q.spear)})`, held);
  // (held in front of him, except for a bow that is held over his head)
  const head = g(`translate(0,${f(-H + r + q.nod * 2)}) rotate(${f(q.head)} 0 ${f(r)})`, faceV11(sp, r, q));
  const aiming = sp.weapon === 'bow' && q.rh[1] < 0;
  s += aiming ? head + R.s + weapon + handV16(R.x, R.y, -90, sp.skin) + L.s : head + weapon + R.s + L.s;
  if (sp.shield !== undefined) {
    const face = sp.weapon === 'spoon' ? lidV16() : q.back ? shieldBackV11(46) : fineV16(tpShieldTrain5(sp.shield, 46));
    s += g(`translate(${f(q.sx)},${f(sy + q.sy)})`, face) + (q.back ? g(`translate(${f(q.sx)},${f(sy + q.sy)})`, limbV16('M-2 -4 L8 2', 11, sp.tunic) + handV16(14, 2, 0, sp.skin)) : '');
  }
  return g(`translate(0,${f(-q.lift)}) rotate(${f(q.turn)})`, legs + g(`translate(0,${f(q.drop)})`, s));
}
const frontDrawV11 = (q, sp) => frontV11(sp, q);

/* ---------- the king's back, the hens, and the arrow ---------- */

// We are standing just behind the king. His crown, his red hair and one arm:
// he is showing them when. hand: where that hand is, from his shoulder.
function kingBackV11(q) {
  let s = shapeV16('M-150 330 C-146 130 -128 70 -58 52 L58 52 C128 70 146 130 150 330Z', 'madder', 'a', 4);
  s += inkV16('M-64 120 C-74 190 -78 260 -78 330 M4 110 C2 190 4 260 6 330 M70 130 C78 190 84 260 86 330', 2.6, tpDarker(TP.madder[0], .35));
  s += shapeV16('M-76 58 Q0 26 76 58 L84 82 Q0 50 -84 82Z', 'weld', 'c', 3.4);
  // head from behind, ears and all, and the crown of little towers
  for (const m of [-1, 1]) s += ell(m * 62, -18, 12, 18, TP_KING2.skin, 3.2, TP.ink);
  s += shapeV16('M-60 -40 C-64 20 -52 56 0 60 C52 56 64 20 60 -40 C50 -80 -50 -80 -60 -40Z', 'madder1', 'b', 3.8);
  s += inkV16('M-40 0 Q-36 30 -28 48 M-16 4 Q-14 36 -10 54 M12 4 Q12 36 10 54 M38 0 Q36 30 28 46', 2.6, TP.madder[0]);
  s += g(`rotate(${f(q.nod)} 0 40)`, shapeV16('M-64 -30 Q0 -8 64 -30 L62 -66 Q0 -48 -62 -66Z', 'snow1', 'c', 3.6) + [-46, 0, 46].map(x => { const y = -62 + (x ? 0 : 7); return shapeV16(`M${x - 17} ${y + 4} V${y - 36} H${x - 6} V${y - 26} H${x + 6} V${y - 36} H${x + 17} V${y + 4}Z`, 'snow1', 'c', 3.2) + pth(`M${x - 3} ${y - 4} V${y - 14} Q${x} ${y - 19} ${x + 3} ${y - 14} V${y - 4}Z`, TP.walnut[0], 0, 'none'); }).join(''));
  // the arm
  const [ex, ey, hx, hy] = jointV16([104, 96], [104 + q.hand[0], 96 + q.hand[1]], 92, 92, -1);
  s += pth(`M104 96 L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}`, 'none', 52, TP.ink) + pth(`M104 96 L${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}`, 'none', 44, fillV16('madder', 'b'));
  const a = Math.atan2(hy - ey, hx - ex) * 180 / Math.PI;
  return s + g(`translate(${f(hx)},${f(hy)}) rotate(${f(a)})`, shapeV16('M-12 -25 H6 V25 H-12Z', 'weld', 'c', 3.2)) + g(`translate(${f(hx + Math.cos(a / 57.3) * 16)},${f(hy + Math.sin(a / 57.3) * 16)}) scale(2.4)`, handV16(0, 0, a, TP_KING2.skin, 'open'));
}
// A hen. Her feet at 0,0, facing right. peck: 0 head up, 1 beak on the ground;
// proud: as tall as she will go.
function henV11(q, sp) {
  const p = q.peck, t = q.proud, hx = 20 + p * 12 - t * 2, hy = -58 - t * 15 + p * 48, leg = TP.weld[0];
  let s = inkV16(`M-5 -14 L-7 -1 M7 -14 L7 -1`, 5) + pth('M-5 -14 L-7 -1 M7 -14 L7 -1', 'none', 2.4, leg) + inkV16('M-14 0 L-7 -3 L0 0 M0 0 L7 -3 L15 0', 2.4);
  s += shapeV16('M-30 -28 C-46 -40 -50 -56 -44 -66 C-36 -60 -34 -60 -30 -66 C-26 -56 -22 -50 -16 -46Z', sp.tail, 'b', 2.2);
  s += shapeV16(`M${f(hx - 12)} ${f(hy + 4)} C${f(4 - p * 2)} -44 -14 -48 -32 -44 C-36 -20 -18 -8 2 -8 C20 -8 ${f(28 + p * 4)} -24 ${f(hx + 8)} ${f(hy + 8)}Z`, sp.dye, 'a', 2.3);
  s += shapeV16('M-22 -36 C-8 -44 6 -36 6 -26 C-2 -16 -18 -18 -26 -26Z', sp.tail, 'c', 1.9);
  let h = circ(0, 0, 11, fillV16(sp.dye, 'a'), 2.2, TP.ink) + shapeV16('M-8 -8 C-12 -18 -4 -20 -3 -14 C-1 -22 7 -20 5 -13 C10 -18 14 -12 8 -7Z', 'madder', 'c', 1.8) + pth('M9 -3 L21 1 L9 5Z', TP.weld[0], 1.8, TP.ink) + pth('M8 6 q5 6 1 10 q-6 -2 -4 -10Z', TP.madder[0], 1.4, TP.ink) + circ(3, -2, 2.2, TP.ink, 0, 'none');
  return s + g(`translate(${f(hx)},${f(hy)}) rotate(${f(p * 62 - t * 8)})`, h);
}
const ARROW_V11 = () => g('rotate(-90)', fineV16(tpArrowTrain5(), .7));

/* ---------- who stands where, each time they try ---------- */

const GY_V11 = 694;
const LINE_V11 = {
  ned: Object.assign({}, TP_LINE_Train5[0], { shield: 0 }),
  meg: Object.assign({}, TP_LINE_Train5[1], { shield: 1, gown: true }),
  bow: Object.assign({}, TP_LINE_Train5[2], { weapon: 'bow' }),
  pot: Object.assign({}, TP_LINE_Train5[3], { shield: 3 }),
  kid: { H: 138, headK: 1.3, armK: .8, skin: TP_SKIN[1], hair: 'weld', tunic: 'madder1', k: 'b', hose: 'walnut1', hat: 'lid', weapon: 'spoon', shield: 9 }
};
// Three pictures of the same five people. easy: before they start, and in a
// muddle; nearly: not bad at all; sharp: one line.
const TRY_V11 = {
  easy: {
    ned: { x: 356, turn: -3, spear: -9, rh: [-40, 48], back: true, sx: 20, sy: 60, look: 1, head: 6, mouth: 'line', brow: 0, up: .6, eyes: 'open', lookY: 0, hatY: 0, hatA: -10 },
    meg: { x: 540, turn: 2, spear: 180, rh: [-42, 14], sx: 30, sy: 82, lh: [34, 74], look: -1, lookY: .7, head: -7, mouth: 'wobble', brow: -.6, up: .5, eyes: 'open' },
    bow: { x: 706, turn: 0, rh: [-40, 50], bow: 8, pull: 0, nock: false, lh: [33, 80], lopen: true, look: -.6, lookY: -.5, head: -9, mouth: 'wobble', brow: -.5, up: .6, eyes: 'open', hatA: 8 },
    pot: { x: 874, turn: 3, spear: 13, rh: [-42, 44], sx: 26, sy: 70, lh: [30, 64], head: 5, hatY: .62, hatA: 7, mouth: 'o', eyes: 'open', lookY: -.6, look: 0, brow: -.5 },
    kid: { x: 1016, turn: 0, rh: [-34, 20], spear: 0, sx: 15, sy: 44, lh: [20, 40], look: -.4, lookY: -.2, head: 0, mouth: 'line', brow: .9, up: 0, eyes: 'open' },
    hen0: { x: 300, face: 1, peck: 0, proud: 0 }, hen1: { x: 408, face: 1, peck: 0, proud: 0 }, hen2: { x: 606, face: -1, peck: 1, proud: 0 }, hen3: { x: 800, face: 1, peck: 1, proud: 0 }, hen4: { x: 1108, face: 1, peck: 0, proud: 0 }
  },
  nearly: {
    ned: { x: 352, turn: 0, spear: -4, rh: [-38, 50], back: false, sx: 18, sy: 54, look: -.6, head: 0, mouth: 'line', brow: .5, up: 0, eyes: 'open', lookY: 0, hatA: 0, lift: 0 },
    meg: { x: 524, turn: 0, spear: 5, rh: [-38, 50], sx: 20, sy: 50, lh: [22, 44], look: -.4, lookY: 0, head: 0, mouth: 'line', brow: .5, up: 0, eyes: 'open' },
    bow: { x: 690, turn: -1, rh: [-39, 50], bow: 0, pull: 0, nock: false, lh: [32, 84], lopen: false, look: -.4, lookY: 0, head: 0, mouth: 'line', brow: .4, up: 0, eyes: 'open', hatA: 0 },
    pot: { x: 866, turn: 3, spear: 8, rh: [-40, 48], sx: 24, sy: 62, lh: [26, 52], head: 3, hatY: .2, hatA: 5, mouth: 'line', eyes: 'open', look: 1, lookY: 0, brow: 0, up: .4 },
    kid: { x: 1016, turn: 0, rh: [-34, 20], spear: 0, look: -.6, lookY: 0, mouth: 'line', brow: .9, up: 0, eyes: 'open', lift: 0 },
    hen0: { x: 322, face: -1, peck: 0, proud: .4 }, hen1: { x: 470, face: -1, peck: 0, proud: .4 }, hen2: { x: 614, face: -1, peck: .9, proud: 0 }, hen3: { x: 780, face: 1, peck: 0, proud: 0 }, hen4: { x: 1020, face: -1, peck: 0, proud: .3 }
  },
  sharp: {
    ned: { x: 360, turn: 0, spear: 0, rh: [-37, 52], back: false, sx: 17, sy: 52, look: 0, head: 0, mouth: 'line', brow: 1, up: 0, eyes: 'open', lookY: 0, hatY: 0, hatA: 0, lift: 0, feet: 17 },
    meg: { x: 524, turn: 0, spear: 0, rh: [-37, 52], sx: 17, sy: 52, lh: [22, 44], look: 0, lookY: 0, head: 0, mouth: 'line', brow: 1, up: 0, eyes: 'open', lift: 0, feet: 17 },
    bow: { x: 688, turn: 0, rh: [-37, 52], bow: 0, pull: 0, lh: [30, 86], lopen: false, look: 0, lookY: 0, head: 0, mouth: 'line', brow: 1, up: 0, eyes: 'open', hatA: 0, lift: 0, feet: 17 },
    pot: { x: 852, turn: 0, spear: 0, rh: [-37, 52], sx: 17, sy: 52, lh: [22, 44], head: 0, hatY: 0, hatA: 0, mouth: 'line', eyes: 'open', look: 0, lookY: 0, brow: 1, up: 0, lift: 0, feet: 17 },
    kid: { x: 1006, turn: 0, rh: [-34, 20], spear: 0, look: 0, lookY: 0, mouth: 'line', brow: 1, up: 0, eyes: 'open', lift: 0, feet: 15 },
    hen0: { x: 360, face: -1, peck: 0, proud: 1 }, hen1: { x: 524, face: -1, peck: 0, proud: 1 }, hen2: { x: 688, face: -1, peck: 0, proud: 1 }, hen3: { x: 852, face: -1, peck: 0, proud: 1 }, hen4: { x: 1006, face: -1, peck: 0, proud: 1 }
  }
};
const PEOPLE_V11 = ['ned', 'meg', 'bow', 'pot', 'kid'], HENS_V11 = ['hen0', 'hen1', 'hen2', 'hen3', 'hen4'];
const HEN_DYES_V11 = [{ dye: 'snow', tail: 'slate1' }, { dye: 'tawny', tail: 'walnut' }, { dye: 'weld1', tail: 'tawny' }, { dye: 'walnut1', tail: 'walnut' }, { dye: 'snow', tail: 'tawny1' }];
function makeCastV11() {
  const cast = {
    kingback: { draw: kingBackV11, pose: { x: 104, y: 474, k: 1, hand: [74, 44], nod: 0 } },
    arrow: { draw: ARROW_V11, pose: { show: false, x: 706, y: 300, k: 1.3, turn: 0 } },
    fall: { draw: () => g('rotate(90)', fineV16(tpArrowTrain5(), .7)), pose: { show: false, x: 300, y: 40, k: 1.2 } }
  };
  for (const n of PEOPLE_V11) cast[n] = { draw: frontDrawV11, sp: LINE_V11[n], pose: Object.assign({}, FRONT_V11, { y: GY_V11, k: n === 'kid' ? 1.62 : 1.9 }, TRY_V11.easy[n]) };
  HENS_V11.forEach((n, i) => { cast[n] = { draw: henV11, sp: HEN_DYES_V11[i], pose: Object.assign({ y: 734, k: 1.12 }, TRY_V11.easy[n]) }; });
  return cast;
}

/* ---------- the page ---------- */

function pageV11() {
  let s = tpGround() + tpCloud(330, 112, 170, 'snow') + tpCloud(930, 120, 140, 'snow');
  s += tpHills([[-20, 262], [200, 226], [440, 252], [700, 214], [960, 240], [1220, 210]], 'sage1', 'a', 6, 1101);
  for (const [x, flip] of [[330, false], [560, true], [890, false]]) s += tpCottage(x, 318, { smoke: true, k: .72, flip });
  // the new walls, close behind them
  s += tpWall(-10, 1210, 356, 540, { mw: 46, gw: 30, mh: 34 }) + tpTower(1050, 1216, 236, 540, [1120]);
  // the stubble after the harvest
  s += pth('M-10 532 Q300 522 620 534 Q940 522 1210 530 V742 H-10Z', tpFill('weld1', 'c'), 0, 'none') + tpLine('M-10 532 Q300 522 620 534 Q940 522 1210 530', 3.6);
  for (let row = 0; row < 5; row++) {
    const y = 566 + row * 42;
    let d = '';
    for (let x = (row % 2) * 17; x < 1200; x += 34) d += `M${x} ${y} l-4 -11 M${x + 6} ${y} l3 -12`;
    s += pth(d, 'none', 2.6, tpDarker(TP.weld[1], .3));
  }
  // somebody's hat on a post, with an arrow through it: that was yesterday
  s += limbV16('M1138 700 V500', 11, 'walnut');
  s += g('translate(1138,498) rotate(6) scale(1.75)', fineV16(tpShape('M-19 2 C-19 -30 19 -30 19 2Z', 'weld1', 'a', 3) + tpShape('M-38 4 Q0 -8 38 4 Q0 14 -38 4Z', 'weld1', 'c', 3)) + pth('M-18 -5 Q0 -11 18 -5', 'none', 4, TP.madder[0]));
  s += `<clipPath id="hatV11"><path d="M1040 420 H1112 V520 H1040Z M1164 420 H1200 V520 H1164Z"/></clipPath><g clip-path="url(#hatV11)">${g('translate(1194,474) rotate(4) scale(1.5)', fineV16(tpArrowTrain5(), .7))}</g>`;
  s += tpRobin(1136, 430, .95, true);
  const cast = castV16(makeCastV11), put = n => actorV16(n, cast[n]);
  s += `<g data-tap="tryV11" data-px="620" data-py="260">${rct(0, 58, 1200, 684, 'transparent', 0, 'none')}<clipPath id="sceneV11"><rect x="0" y="58" width="1200" height="684"/></clipPath><g clip-path="url(#sceneV11)"><g class="sceneV11">${PEOPLE_V11.map(put).join('')}${put('arrow')}${put('fall')}${HENS_V11.map(put).join('')}${put('kingback')}</g></g></g>`;
  // (the robin again on top, so that he can still be tapped)
  return s + tpBorder('stones', tpSunAt(6.2));
}

/* ---------- what the taps do ---------- */

const TRIES_V11 = [muddleV11, betterV11, sharpV11, restV11];
function tapTryV11(c) {
  const pg = c.pg;
  if (pg._busyV11) return;
  pg._busyV11 = true;
  pg._castV11 = pg._castV11 || castV16(makeCastV11);
  const n = pg._tryV11 || 0;
  pg._tryV11 = (n + 1) % TRIES_V11.length;
  TRIES_V11[n](c, pg._castV11, () => { pg._busyV11 = false; });
}
const dustV11 = (c, xs) => xs.forEach(x => c.sparks(x, GY_V11 - 4, 5, [TP.weld[1], TP.oat[1]], 70));

// The first try. Ned turns round to see and bumps into Meg, Meg bumps into the
// man with the bow, and up goes his arrow. Everybody watches it. Down it comes.
function muddleV11(c, cast, done) {
  const up = t => [t, t + 260, { nod: -1, lookY: -1, look: 0, up: 1, mouth: 'o', brow: -.4 }], follow = t => [t, t + 260, { nod: 0, lookY: -.7, look: -1, up: 1 }];
  const m = {
    kingback: [[0, 380, { hand: [60, -120] }, 'out'], [620, 760, { hand: [110, -20] }, 'in'], [1900, 2200, { hand: [70, 80], nod: -4 }], [3600, 3800, { hand: [-10, -112], nod: 7 }]],
    ned: [[640, 820, { turn: 9, x: 392, spear: 2, sx: 30 }, 'in'], [820, 1100, { turn: -3, x: 352 }, 'out'], up(1500), [1500, 1800, { spear: 0, rh: [-36, 48], turn: 0 }], [2500, 2700, { look: -.7 }], [2950, 2950, { stuck: true, eyes: 'cross', mouth: 'o' }], [2950, 3020, { drop: 12 }], [3020, 3260, { drop: 0 }, 'back'], [3350, 3600, { nod: 0, mouth: 'wobble', lookY: -.4 }]],
    meg: [[820, 980, { turn: 10, x: 574, spear: 196 }, 'out'], [1000, 1300, { turn: 0, x: 536 }], up(1550), [1550, 1900, { spear: 184 }], follow(2450), [3000, 3120, { eyes: 'big', turn: 5, up: 1 }], [3400, 3700, { nod: 0, lookY: 0, look: -.8, mouth: 'wobble' }]],
    bow: [[150, 640, { rh: [-2, -66], bow: -90, lh: [5, -6], lopen: false, head: 0, look: .1, lookY: -1, nock: true, mouth: 'line' }], [500, 900, { pull: 1, lh: [3, 22] }], [960, 1010, { turn: 8, x: 726, pull: 0, nock: false, mouth: 'o', up: 1 }, 'out'], [1060, 1300, { turn: -2, x: 706 }], [1350, 1700, { rh: [-40, 50], bow: 6, lh: [30, 80] }], up(1500), follow(2450), [3400, 3700, { nod: 0, lookY: .3, look: -.6, mouth: 'wobble', brow: -1, hatA: 10 }]],
    pot: [[700, 900, { hatY: .1, lookY: 0, look: -1 }], [900, 980, { turn: -4 }], up(1600), follow(2500), [2980, 3100, { hatY: .7, hatA: 9, nod: 0, turn: 5 }, 'in'], [3100, 3300, { turn: 2, mouth: 'o', lookY: -.5 }]],
    kid: [[640, 760, { lift: 16, mouth: 'huh' }, 'out'], [760, 880, { lift: 0 }, 'in'], [1100, 1100, { mouth: 'line' }], up(1550), follow(2450), [3350, 3600, { nod: 0, lookY: 0, look: -1, brow: 1, up: 0, mouth: 'line' }]],
    arrow: [[960, 960, { show: true }], [960, 1500, { y: -60 }, 'out'], [1500, 1500, { show: false }]],
    fall: [[2600, 2600, { show: true, y: -20 }], [2600, 2940, { y: 272 }, 'in'], [2945, 2945, { show: false }]],
    hen0: [[3000, 3100, { y: 716, face: 1, peck: 0 }, 'out'], [3100, 3220, { y: 734 }, 'in']], hen1: [[1000, 1120, { y: 714 }, 'out'], [1120, 1240, { y: 734, face: -1 }, 'in']],
    hen2: [[1040, 1160, { y: 712, peck: 0 }, 'out'], [1160, 1280, { y: 734, face: 1 }, 'in']], hen3: [[1500, 1700, { peck: 0 }]], hen4: [[1500, 1700, { face: -1 }]]
  };
  playV16(c, c.pg, cast, m, [
    [700, () => c.pop(1030, 400, 'HUH!', 44)], [820, () => { c.pop(470, 300, 'oof!', 44); }], [980, () => c.pop(632, 196, 'twang!', 50)],
    [2945, () => { c.pop(440, 208, 'THUNK!', 62); c.sparks(282, 288, 9, [TP.snow[0], TP.madder[1], TP.sage[0]], 90); }], [3120, () => c.pop(986, 336, 'bonk!', 40)]
  ], 3900, done);
}
// The second try. Nearly! But they all shout when they feel like it.
function betterV11(c, cast, done) {
  const N = TRY_V11.nearly, m = { kingback: [[0, 380, { hand: [60, -120], nod: 0 }, 'out'], [1150, 1280, { hand: [110, -20] }, 'in'], [2700, 3000, { hand: [60, 30] }]] };
  const starts = { ned: 200, meg: 350, bow: 260, pot: 800, kid: 100 }, shouts = { ned: 1350, meg: 1560, bow: 1800, pot: 2450, kid: 1300 };
  for (const n of PEOPLE_V11) {
    const t = starts[n], h = shouts[n];
    m[n] = [[t, t + 620, Object.assign({ stuck: false, nod: 0 }, N[n])], [h, h + 110, { lift: 15, mouth: 'huh' }, 'out'], [h + 110, h + 210, { lift: 0 }, 'in'], [h + 420, h + 420, { mouth: n === 'pot' ? 'smile' : 'line' }]];
    if (n !== 'pot' && n !== 'kid') m[n].push([2560, 2760, { look: 1 }], [3200, 3400, { look: N[n].look }]);
  }
  HENS_V11.forEach((n, i) => { m[n] = [[600 + i * 140, 1200 + i * 140, N[n]]]; });
  const says = { ned: [372, 236, 44], meg: [560, 226, 44], bow: [690, 272, 44], pot: [970, 330, 46], kid: [1020, 408, 34] };
  playV16(c, c.pg, cast, m, PEOPLE_V11.map(n => [shouts[n] + 40, () => { c.pop(says[n][0] + 10, says[n][1], n === 'pot' ? '…huh?' : 'huh!', says[n][2]); dustV11(c, [says[n][0]]); }]), 3450, done);
}
// The third try. One line, one stamp, one shout: and the hens as well.
function sharpV11(c, cast, done) {
  const S = TRY_V11.sharp, m = { kingback: [[0, 420, { hand: [60, -130], nod: 0 }, 'out'], [1000, 1110, { hand: [118, 0] }, 'in'], [2500, 2800, { hand: [60, 90] }], [2250, 2500, { nod: 5 }], [2500, 2700, { nod: -3 }], [2700, 2900, { nod: 0 }]] };
  for (const n of PEOPLE_V11) m[n] = [[300, 620, S[n]], [1040, 1180, { lift: 30, mouth: 'huh', sy: n === 'kid' ? 34 : 40 }, 'out'], [1180, 1280, { lift: 0, drop: 7, sy: n === 'kid' ? 46 : 56 }, 'in'], [1280, 1520, { drop: 0, sy: n === 'kid' ? 44 : 52 }, 'back'], [2050, 2050, { mouth: 'line' }]];
  HENS_V11.forEach((n, i) => { m[n] = [[380, 900, S[n]], [1560 + i * 20, 1680, { y: 708 }, 'out'], [1680, 1780, { y: 734 }, 'in']]; });
  playV16(c, c.pg, cast, m, [[1110, () => c.pop(620, 236, 'HUH!', 150)], [1280, () => dustV11(c, [330, 390, 500, 560, 660, 720, 830, 890, 1006])], [1720, () => c.pop(690, 640, 'BUK!', 64)]], 2950, done);
}
// And then somebody breathes out, and it all goes to pieces again.
function restV11(c, cast, done) {
  const E = TRY_V11.easy, m = { kingback: [[200, 700, { hand: [74, 44] }]] };
  PEOPLE_V11.forEach((n, i) => { const t = [350, 500, 420, 120, 250][i]; m[n] = [[t - 120, t, { mouth: n === 'kid' ? 'line' : 'smile', eyes: n === 'kid' ? 'open' : 'glad', drop: n === 'kid' ? 0 : 6 }], [t + 260, t + 820, Object.assign({ drop: 0, feet: 14, sx: FRONT_V11.sx, sy: FRONT_V11.sy, hatY: 0, hatA: 0 }, E[n])]]; });
  HENS_V11.forEach((n, i) => { m[n] = [[300 + i * 90, 900 + i * 90, E[n]]]; });
  playV16(c, c.pg, cast, m, [[240, () => c.pop(700, 250, 'phew…', 54)], [620, () => c.pop(986, 336, 'clonk!', 40)]], 1450, () => {
    c.pg._castV11 = null;
    const fresh = castV16(makeCastV11);
    for (const n in fresh) { const el = c.pg.querySelector('.cast-' + n); el.setAttribute('transform', placeV16(fresh[n].pose)); el.innerHTML = drawnV16(fresh[n]); }
    done();
  });
}

/* ---------- beside the words: How a Bow Stores Your Strength ---------- */

// Standing still: the same bow twice, drawn and let go. With a tap the two
// give way to one archer, who draws slowly (the bow fills with colour as his
// strength goes into it) and lets go; then the two come back.
const bowLimbV11 = (d, hot) => pth(d, 'none', 17, SEPIA) + pth(d, 'none', 13, '#b98a52') + pth(d, 'none', 13, '#e07a30', { opacity: f(hot) }) + pth(d, 'none', 2, '#ecd09a', { 'stroke-dasharray': '16 9' });
const arrowInkV11 = (x, y) => ln(x - 160, y, x - 8, y, SEPIA, 6) + ln(x - 160, y, x - 8, y, '#c9a068', 3) + pth(`M${f(x - 18)} ${y - 9} L${f(x + 4)} ${y} L${f(x - 18)} ${y + 9}Z`, '#b8bec4', 1.8, SEPIA) + pth(`M${f(x - 158)} ${y - 11} L${f(x - 134)} ${y - 11} L${f(x - 122)} ${y} L${f(x - 134)} ${y + 11} L${f(x - 158)} ${y + 11} L${f(x - 148)} ${y}Z`, '#9e2b2f', 1.6, SEPIA);
const fistV11 = (x, y) => pth(`M${f(x - 13)} ${y - 15} Q${f(x + 14)} ${y - 20} ${f(x + 14)} ${y - 6} L${f(x + 14)} ${y + 12} Q${f(x + 8)} ${y + 20} ${f(x - 13)} ${y + 15}Z`, '#e8c9a0', 2, SEPIA) + pth(`M${f(x)} ${y - 7} H${f(x + 14)} M${f(x)} ${y + 1} H${f(x + 14)} M${f(x)} ${y + 9} H${f(x + 13)}`, 'none', 1.4, SEPIA);
function twoBowsV11(q) {
  const cy = 262;
  let s = ln(302, 100, 302, 420, SEPIA, 1.4, { 'stroke-dasharray': '6 7', opacity: .7 });
  // bent: the tips pulled back, the string in a V to the hand
  s += pth(`M174 ${cy - 112} L82 ${cy} L174 ${cy + 112}`, 'none', 2.6, SEPIA) + bowLimbV11(`M174 ${cy - 112} C216 ${cy - 92} 236 ${cy - 46} 236 ${cy} C236 ${cy + 46} 216 ${cy + 92} 174 ${cy + 112}`, .9);
  s += arrowInkV11(262, cy) + fistV11(236, cy) + fistV11(84, cy) + arrow(122, 172, 54, 172, 4.4) + note(90, 150, 'pull…', 28, 'middle') + note(158, 416, 'strength goes in', 25, 'middle');
  // let go: nearly straight, the string trembling, the arrow away
  s += pth(`M352 ${cy - 124} L352 ${cy + 124}`, 'none', 2.6, SEPIA) + pth(`M352 ${cy - 90} Q343 ${cy} 352 ${cy + 90} M352 ${cy - 90} Q361 ${cy} 352 ${cy + 90}`, 'none', 1.3, SEPIA, { opacity: .7 });
  s += bowLimbV11(`M352 ${cy - 124} C382 ${cy - 84} 386 ${cy - 40} 386 ${cy} C386 ${cy + 40} 382 ${cy + 84} 352 ${cy + 124}`, 0) + fistV11(386, cy) + arrowInkV11(560, cy) + pth(`M444 ${cy - 26} H500 M430 ${cy + 26} H486`, 'none', 2, SEPIA, { opacity: .7 });
  s += note(466, 128, 'let go!', 28, 'middle') + note(446, 416, 'it all comes out at once', 24, 'middle');
  return `<g opacity="${f(q.seen)}">${s}</g>`;
}
// The archer. pull: how far he has drawn it; fly: how far the arrow has gone;
// hum: how much the string trembles; sayA, sayB: how clear the words are.
function archerV11(q) {
  if (!q.seen) return '';
  const cy = 262, bx = 336, p = q.pull, tipX = 304 - p * 34, tipY = 124 - p * 14, hx = 304 - p * 104 + q.slip, sx = 304 - p * 104;
  const sleeve = d => pth(d, 'none', 31, SEPIA) + pth(d, 'none', 26, '#7da2c5');
  const [ex, ey] = jointV16([136, 250], [hx - 14, cy], 76, 76, 1);
  let s = pth('M140 360 L126 436 M166 360 L184 436', 'none', 25, SEPIA) + pth('M140 360 L126 436 M166 360 L184 436', 'none', 20, '#8a6038') + pth('M112 440 h34 v-12 h-34Z M170 440 h36 v-12 h-36Z', '#6b4a2c', 2, SEPIA);
  // the arm that holds the bow: it stays straight
  s += sleeve(`M168 250 L${bx - 18} ${cy + 3}`);
  s += pth('M116 236 Q152 216 186 236 L196 372 H106Z', '#7da2c5', 2.4, SEPIA) + hatchFill('M116 236 L140 228 L136 372 H106Z', 'hatch', .5) + pth('M109 318 H192 V330 H108Z', '#6b4a2c', 1.8, SEPIA);
  const ef = p * .5;
  s += pth('M140 226 V206 H164 V228 Q152 236 140 226Z', '#e8c9a0', 2, SEPIA) + circ(154, 180, 32, mixV11(p * .5 * (q.slip ? 0 : 1)), 2.4, SEPIA) + pth('M184 174 L195 185 L184 189', '#e8c9a0', 2, SEPIA) + circ(171, 174, 3.2, SEPIA, 0, 'none') + pth(`M163 ${f(162 - ef * 4)} L178 ${f(162 + ef * 6)}`, 'none', 3, SEPIA);
  s += (q.slip ? pth('M166 192 Q174 202 182 192', 'none', 2.4, SEPIA) : pth('M168 197 H182', 'none', 2.4, SEPIA)) + pth('M122 172 C118 128 190 128 186 160 Q154 148 140 168 L136 190 Q124 188 122 172Z', '#8a5a30', 2.2, SEPIA);
  s += pth(`M${f(tipX)} ${f(cy - tipY)} L${f(sx)} ${cy} L${f(tipX)} ${f(cy + tipY)}`, 'none', 2.6, SEPIA);
  if (q.hum > .02) { const h = 14 * q.hum; s += pth(`M304 ${cy - 92} Q${f(304 - h)} ${cy} 304 ${cy + 92} M304 ${cy - 92} Q${f(304 + h)} ${cy} 304 ${cy + 92}`, 'none', 1.3, SEPIA, { opacity: .7 }); }
  const mid = bx - p * 2;
  s += bowLimbV11(`M${f(tipX)} ${f(cy - tipY)} C${f(tipX + 32)} ${f(cy - 88)} ${f(mid)} ${cy - 42} ${f(mid)} ${cy} C${f(mid)} ${cy + 42} ${f(tipX + 32)} ${f(cy + 88)} ${f(tipX)} ${f(cy + tipY)}`, p);
  const ax = sx + 178 + q.fly;
  if (ax < 760) s += arrowInkV11(ax, cy);
  s += fistV11(mid, cy) + sleeve(`M136 250 L${f(ex)} ${f(ey)} L${f(hx - 14)} ${cy}`) + fistV11(hx, cy);
  if (q.fly > 60 && ax < 900) s += pth(`M${f(ax - 300)} ${cy - 24} h90 M${f(ax - 320)} ${cy + 24} h90`, 'none', 2, SEPIA, { opacity: .7 });
  s += `<g opacity="${f(q.sayA)}">${note(446, 148, 'strength goes in…', 29, 'middle')}</g><g opacity="${f(q.sayB)}">${note(446, 396, 'it all comes', 29, 'middle')}${note(446, 430, 'out at once!', 29, 'middle')}</g>`;
  return `<g opacity="${f(q.seen)}" transform="translate(0,-20)">${s}</g>`;
}
// his cheeks, redder the harder he pulls
const mixV11 = k => { const a = [232, 201, 160], b = [222, 120, 92]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`; };
const bowCastV11 = () => ({
  bowsV11: { draw: twoBowsV11, pose: { seen: 1 } },
  archerV11: { draw: archerV11, pose: { seen: 0, pull: 0, fly: 0, hum: 0, slip: 0, sayA: 0, sayB: 0 } }
});
function vigV11() {
  const cast = bowCastV11();
  let s = vigSheet('How a Bow Stores Your Strength', 110, 29);
  s += `<g data-tap="bowV11" data-px="470" data-py="330">${rct(26, 86, 548, 386, 'transparent', 0, 'none')}<clipPath id="bowClipV11"><rect x="18" y="80" width="566" height="400"/></clipPath><g clip-path="url(#bowClipV11)">${actorV16('bowsV11', cast.bowsV11)}${actorV16('archerV11', cast.archerV11)}</g>`;
  return s + note(300, 462, 'Bent wood wants to spring straight again.', 25, 'middle') + '</g>';
}
function tapBowV11(c) {
  const pg = c.pg;
  if (pg._bowBusyV11) return;
  pg._bowBusyV11 = true;
  playV16(c, pg, bowCastV11(), {
    bowsV11: [[0, 250, { seen: 0 }], [4500, 4800, { seen: 1 }]],
    archerV11: [[200, 450, { seen: 1 }], [600, 2400, { pull: 1 }], [700, 1100, { sayA: 1 }],
      [2850, 2910, { pull: 0 }, 'in'], [2850, 2960, { slip: -118 }, 'out'], [2850, 2850, { hum: 1 }], [2900, 3500, { hum: 0 }], [2880, 3280, { fly: 620 }, 'line'], [2850, 3000, { sayA: .35 }], [2900, 3080, { sayB: 1 }], [4300, 4550, { seen: 0 }]]
  }, [[2880, () => c.pop(446, 226, 'twang!', 52)]], 4820, () => { pg._bowBusyV11 = false; });
}
const TAPS_V11 = { tryV11: tapTryV11, bowV11: tapBowV11 };
