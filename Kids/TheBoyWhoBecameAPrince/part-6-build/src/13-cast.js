/* =====================================================================
   PART SIX · THE NEW CAST
   The prince at work (cape and coat off, sleeves rolled), the princess
   kneeling to plant, the woodcutters with forks, spades and baskets, at
   the wheel and with the tally board, the cape put by, and the birds that
   come to the mountain once there is seed on it.
   Everyone is drawn with Part Three's person() at their own height (feet
   at 0,0): the prince 236, the princess 232; Part Four's woodcutters as
   they were. The tools are drawn between the upper arms and the forearms,
   so the hands grip over them.
   ===================================================================== */

/* ---------- where a person's hands go ----------
   person() works out its shoulders and arms from the spec; these give the
   same numbers, so a tool can be put in the hands. */
function poseGeo6(sp) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, neckY = headCY + r * .92, shY = neckY + H * .03;
  const shW = H * .14, waistY = shY + H * sp.torso, hipW = shW * .8;
  return { H, r, headCY, shY, shW, waistY, tw: hipW * 1.08, armW: H * .06, sy: shY + H * .03 };
}
// The elbow and hand of one arm (side -1: the arm on the left of the
// picture) in a pose: Part Three's extra poses, and the few of person()'s
// own that the workers use.
function armAt6(sp, pose, side) {
  const G = poseGeo6(sp), H = G.H, sx = side * G.shW * .86, sy = G.sy;
  if (EXTRA_POSES[pose]) return EXTRA_POSES[pose]({ sx, sy, side, H, r: G.r, headCY: G.headCY, shW: G.shW, tw: G.tw, waistY: G.waistY });
  if (pose === 'point') return [[sx + side * H * .12, sy + H * .02], [sx + side * H * .27, sy - H * .03]];
  if (pose === 'hip') return [[sx + side * H * .12, sy + H * .13], [side * (G.tw + H * .005), G.waistY - H * .005]];
  if (pose === 'carry') return [[sx + side * H * .1, sy + H * .14], [side * H * .2, sy + H * .24]];
  if (pose === 'book') return [[sx + side * H * .04, sy + H * .16], [side * H * .07, sy + H * .14]];
  if (pose === 'up') return [[sx + side * H * .06, sy - H * .13], [sx + side * H * .09, sy - H * .32]];
  if (pose === 'wave') return [[sx + side * H * .1, sy - H * .02], [sx + side * H * .14, sy - H * .17]];
  return [[sx + side * H * .03, sy + H * .15], [sx + side * H * .035, sy + H * .29]];
}

/* ---------- new arm poses (each gives [elbow, hand] for one arm) ---------- */
// rolling up a sleeve: this arm bent, its forearm raised...
EXTRA_POSES.rollArm6 = ({ sx, sy, side, H }) => [[sx + side * H * .11, sy + H * .15], [sx + side * H * .05, sy - H * .01]];
// ...and this hand reaching across to push the sleeve up past its elbow
EXTRA_POSES.rollGrip6 = ({ sx, sy, side, H, shW }) => [[sx + side * H * .02, sy + H * .2], [-side * (shW * .86 + H * .1), sy + H * .1]];
// pointing up and away, at the mountain
EXTRA_POSES.pointUp6 = ({ sx, sy, side, H }) => [[sx + side * H * .11, sy - H * .03], [sx + side * H * .22, sy - H * .17]];
// sowing: the arm swung out wide and low, the hand opening as it goes
EXTRA_POSES.sow6 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .1], [sx + side * H * .27, sy + H * .1]];
// a hand on the rim of the seed basket at the front of the waist
EXTRA_POSES.lip6 = ({ sx, sy, side, H, waistY }) => [[sx + side * H * .05, sy + H * .17], [side * H * .02, waistY + H * .01]];
// a pitchfork held across the body: the lower hand forward, the upper back
EXTRA_POSES.pitchLow6 = ({ sx, sy, side, H }) => [[sx + side * H * .03, sy + H * .15], [-side * H * .02, sy + H * .25]];
EXTRA_POSES.pitchHigh6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .14, sy - H * .02]];
// digging: one hand on the spade's grip, the other low on its handle
EXTRA_POSES.digTop6 = ({ sx, sy, side, H }) => [[sx + side * H * .09, sy + H * .13], [side * H * .12, sy + H * .06]];
EXTRA_POSES.digLow6 = ({ sx, sy, side, H }) => [[sx - side * H * .06, sy + H * .2], [-side * H * .107, sy + H * .26]];
// both hands up on the handles of the winding wheel, pulling down
// (standing beside the wheel, it on their right: one hand high on a
// handle, the other reaching across to the handle below)
EXTRA_POSES.gripHigh6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy - H * .12], [side * H * .05, sy - H * .33]];
EXTRA_POSES.gripAcross6 = ({ sx, sy, side, H }) => [[sx - side * H * .02, sy + H * .17], [-side * H * .06, sy + H * .135]];
// writing on a board held in the other arm
EXTRA_POSES.chalk6 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [-side * H * .01, sy + H * .09]];

/* ---------- the prince at work ---------- */
// A plain brown belt with a small gold buckle: the coat and its gold belt
// are off.
function princeBelt6(G) {
  return rct(-G.tw * 1.02, G.waistY - G.H * .02, G.tw * 2.04, G.H * .03, '#5a3a22', 1.6) +
    rct(-G.H * .017, G.waistY - G.H * .026, G.H * .034, G.H * .042, GOLD, 1.3, INK, { rx: 2 });
}
// The prince in his shirtsleeves: the cream shirt rolled to the elbow, the
// blue waistcoat and the crimson breeches. No cape, no coat.
const PRINCE_WORK6 = Object.assign({}, PRINCE, { coat: false, back: null, front: princeBelt6, rolled: true, cuffs6: true });

// His forearms, a little warmer than his face from working outdoors, and
// the rolled sleeve: a clear band of shirt at the elbow, a shade darker
// than the sleeve, with the fold of the roll on it.
const FOREARM6 = '#eebb8c', CUFF6 = '#e6d8b8';
function cuff6(sp, e, h) {
  const w = sp.H * .06, a = Math.atan2(h[1] - e[1], h[0] - e[0]), L = w * .7;
  const x1 = e[0] + Math.cos(a) * L, y1 = e[1] + Math.sin(a) * L;
  const nx = -Math.sin(a) * w * .66, ny = Math.cos(a) * w * .66;
  let s = limb(`M${f(e[0])} ${f(e[1])} L${f(x1)} ${f(y1)}`, w * 1.42, CUFF6);
  for (const t of [.38, .72]) { const mx = e[0] + Math.cos(a) * L * t, my = e[1] + Math.sin(a) * L * t; s += ln(mx - nx, my - ny, mx + nx, my + ny, '#b8a67e', 1.6); }
  return s;
}
// The bare forearm and hand, drawn again over person()'s, warmer.
function forearm6(sp, e, h) {
  const w = sp.H * .06;
  return limb(`M${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, w, FOREARM6) + circ(h[0], h[1], w * .62, sp.skin, 2.2);
}
// A worker: person() with the tools in the hands. o.tool(hands) draws the
// tool, given the hands { L: [x, y], R: [x, y] }; it goes behind the
// forearms. A spec with cuffs6 gets rolled-up sleeves.
function worker6(sp, o = {}) {
  const arms = Object.assign({ L: 'down', R: 'down' }, o.arms || {});
  const at = { L: armAt6(sp, arms.L, -1), R: armAt6(sp, arms.R, 1) };
  const hands = { L: at.L[1], R: at.R[1] };
  let s = person(sp, Object.assign({}, o, { between: (o.between || '') + (o.tool ? o.tool(hands, at) : '') }));
  if (sp.cuffs6) for (const k of ['L', 'R']) if (o.noFore !== k) s += forearm6(sp, at[k][0], at[k][1]) + cuff6(sp, at[k][0], at[k][1]);
  return s;
}

// The prince's drawing of the track, on a board: two tracks up a slope,
// the drum and the wheel. Its middle at (0, 0), w across.
function drawingBoard6(w, tilt = -8) {
  const h = w * .72;
  let s = rct(-w / 2, -h / 2, w, h, '#c9a46a', 2, INK, { rx: 3 }) + rct(-w * .44, -h * .42, w * .88, h * .84, '#f6ecd2', 1, '#9a7a4a');
  s += pth(`M${f(-w * .36)} ${f(h * .3)} L${f(w * .22)} ${f(-h * .2)} M${f(-w * .26)} ${f(h * .34)} L${f(w * .3)} ${f(-h * .14)}`, 'none', 1.6, SEPIA);
  s += rct(w * .14, -h * .34, w * .24, h * .1, 'none', 1.4, SEPIA, { rx: 2 }) + circ(w * .36, -h * .29, h * .12, 'none', 1.4, SEPIA);
  s += pth(`M${f(-w * .2)} ${f(h * .2)} l${f(w * .06)} ${f(-h * .05)}`, 'none', 3, SEPIA);
  return g(`rotate(${tilt})`, s);
}
// A seedlip: the sower's basket, a shallow tub worn at the front on a
// strap over one shoulder, heaped with seed. Its front rim's middle at (0, 0).
function seedlip6(w) {
  const h = w * .42;
  let s = pth(`M${f(-w / 2)} ${f(-h * .3)} Q${f(-w / 2)} ${f(h * .7)} 0 ${f(h * .72)} Q${f(w / 2)} ${f(h * .7)} ${f(w / 2)} ${f(-h * .3)}Z`, '#b08758', 2, INK);
  for (let i = 1; i < 5; i++) s += pth(`M${f(-w / 2 + i * w / 5)} ${f(-h * .2)} Q${f(-w / 2 + i * w / 5 + (i - 2.5) * 2)} ${f(h * .4)} ${f(-w / 2 + i * w / 5 + (i - 2.5) * 4)} ${f(h * .64)}`, 'none', 1, '#7a5a34');
  s += pth(`M${f(-w / 2)} ${f(h * .12)} Q0 ${f(h * .34)} ${f(w / 2)} ${f(h * .12)}`, 'none', 1, '#7a5a34');
  s += ell(0, -h * .3, w / 2, h * .26, '#e2c47a', 2, INK) + dotBox6(rng(w), 40, -w * .42, -h * .46, w * .84, h * .28, 1.6, '#b8913c');
  return s;
}
// Many small dots in a box, in one path.
function dotBox6(r, n, x, y, w, h, sw, col) {
  let d = '';
  for (let i = 0; i < n; i++) d += `M${f(x + r() * w)} ${f(y + r() * h)}l.01 0`;
  return pth(d, 'none', sw, col, { 'stroke-linecap': 'round' });
}
// Seed thrown from the hand (hx, hy), fanning out to one side (dir 1:
// right) and falling.
function seedFan6(hx, hy, dir, len) {
  const r = rng(Math.round(hx * 7 + len));
  let d = '';
  for (let i = 0; i < 110; i++) {
    const t = Math.pow(r(), .7), a = -.7 + r() * 1.5;
    const x = hx + dir * (12 + t * len * Math.cos(a * .5)), y = hy + t * len * .32 * Math.sin(a) + t * t * len * .3;
    d += `M${f(x)} ${f(y)}l.01 0`;
  }
  return pth(d, 'none', 5.6, '#7a5a24', { 'stroke-linecap': 'round' }) + pth(d, 'none', 3.4, '#efd27e', { 'stroke-linecap': 'round' });
}

// The prince at work, standing, feet at (0, 0). pose:
//   roll:  rolling up a sleeve (page 1)
//   point: his drawing on a board, pointing up the mountain (page 2)
//   sow:   sowing from the seedlip, his arm swung out, seed fanning (page 4)
//   look:  hands on hips, looking up at the work
// o.face: his expression.
function princeAtWork6(pose, o = {}) {
  const sp = PRINCE_WORK6, G = poseGeo6(sp), face = o.face || { eyes: 'open', mouth: 'smile' };
  if (pose === 'roll') return worker6(sp, { arms: { L: 'rollArm6', R: 'rollGrip6' }, face: o.face || { eyes: 'open', look: -1, mouth: 'smile' } });
  if (pose === 'point') return worker6(sp, { arms: { L: 'book', R: 'pointUp6' }, face, tool: (h) => g(`translate(${f(h.L[0] + sp.H * .02)},${f(h.L[1] - sp.H * .03)})`, drawingBoard6(sp.H * .3, -10)) });
  if (pose === 'sow') {
    const strap = pth(`M${f(G.shW * .62)} ${f(G.shY - G.H * .01)} L${f(-G.tw * .9)} ${f(G.waistY + G.H * .02)}`, 'none', 7, INK) + pth(`M${f(G.shW * .62)} ${f(G.shY - G.H * .01)} L${f(-G.tw * .9)} ${f(G.waistY + G.H * .02)}`, 'none', 4, '#8a6038');
    const s = worker6(sp, { arms: { L: 'lip6', R: 'sow6' }, face, between: strap, tool: () => g(`translate(0,${f(G.waistY + G.H * .02)})`, seedlip6(G.H * .34)) });
    const [, hand] = armAt6(sp, 'sow6', 1);
    return s + seedFan6(hand[0] + 6, hand[1], 1, sp.H * .55);
  }
  return worker6(sp, { arms: { L: 'hip', R: 'hip' }, face });
}

// The prince kneeling to plant, side on, facing right: Part One's
// boyKneel, grown to the prince's height, in his shirtsleeves. Feet (well,
// knees) on the ground at y = 0, the far hand steadying a sapling about
// 90 to his right and the near hand firming the soil. spread: the far arm
// reaches further.
function princeKneel6(spread, face) {
  const sp = PRINCE_WORK6, k = sp.H / BOY.H;
  let s = '';
  for (const dx of [8, 0]) {
    s += limb(`M${16 + dx} -8 L${-30 + dx} -6`, 15, sp.socks) + ell(-40 + dx, -8, 12, 7, sp.shoes, 2.5);
    s += limb(`M${-6 + dx} -46 L${16 + dx} -8`, 19, sp.pants) + circ(16 + dx, -9, 9.5, sp.pants, 2.5);
  }
  // the far arm steadies the sapling
  const far = spread ? [[40, -80], [66, -54], [90, -26]] : [[40, -80], [58, -50], [80, -36]];
  s += limb(`M${far[0]} L${far[1]}`, 12, sp.shirt) + limb(`M${far[1]} L${far[2]}`, 10.5, FOREARM6) + circ(far[2][0], far[2][1], 7.5, sp.skin, 2.2);
  s += cuffAt6(far[1], far[2], 12);
  // the body, leaning forward, with the belt
  s += pth('M-16 -63 Q8 -86 38 -94 Q52 -86 58 -60 Q30 -40 4 -29 Q-16 -36 -16 -63Z', sp.vest, 2.5);
  s += pth('M-12 -40 Q14 -42 40 -54 L44 -48 Q18 -34 -8 -32Z', '#5a3a22', 1.4) + rct(10, -46, 7, 9, GOLD, 1, INK, { rx: 1.5, transform: 'rotate(-22 13 -41)' });
  s += pth('M40 -92 L50 -74 L56 -64', 'none', 2, sp.shirt);
  for (let i = 0; i < 3; i++) s += circ(18 + i * 10, -58 + i * 6, 2.2, GOLD, 1);
  s += limb('M50 -84 L60 -92', 12, sp.skin);
  // the near arm firms the soil
  s += limb('M48 -78 L66 -46', 12, sp.shirt) + limb('M66 -46 L70 -14', 10.5, FOREARM6) + circ(70, -13, 7.5, sp.skin, 2.2);
  s += cuffAt6([66, -46], [70, -14], 12);
  s += g('rotate(14 70 -78)', head(sp, 66, -100, sp.headR / k, face || { eyes: 'down', mouth: 'smile' }));
  return g(`scale(${f(k)})`, s);
}
// A rolled sleeve on an arm drawn by hand: from elbow e towards hand h, w
// the width of the sleeve.
function cuffAt6(e, h, w) {
  const a = Math.atan2(h[1] - e[1], h[0] - e[0]), L = w * .7, nx = -Math.sin(a) * w * .66, ny = Math.cos(a) * w * .66;
  let s = limb(`M${f(e[0])} ${f(e[1])} L${f(e[0] + Math.cos(a) * L)} ${f(e[1] + Math.sin(a) * L)}`, w * 1.42, CUFF6);
  for (const t of [.38, .72]) { const mx = e[0] + Math.cos(a) * L * t, my = e[1] + Math.sin(a) * L * t; s += ln(mx - nx, my - ny, mx + nx, my + ny, '#b8a67e', 1.2); }
  return s;
}

/* ---------- the princess kneeling ---------- */
// Kneeling on the grass to plant, side on, facing right, her blue gown
// spread round her; her hands reach forward to pat the soil about 80 to
// her right. Ground at y = 0. Drawn at her own height (232).
function princessKneel6(face) {
  const sp = PRINCESS, r = sp.headR, D = sp.shirt, Dd = '#4a76b0';
  const hx = 34, hy = -150;
  let s = '';
  // the gown spread on the ground
  s += pth('M-86 2 C-92 -16 -70 -40 -40 -62 L18 -66 C34 -48 56 -22 74 0 Q0 9 -86 2Z', D, 2.5);
  s += pth('M-84 -2 Q0 6 72 -3 L74 0 Q0 9 -86 2Z', sp.trim, 1.2);
  s += pth('M-50 -46 Q-60 -20 -58 -1 M-18 -56 Q-24 -28 -22 1 M20 -52 Q30 -26 36 0', 'none', 1.6, Dd);
  // the far arm, reaching down to the soil
  s += limb('M22 -118 L52 -80', 15, D) + limb('M52 -80 L86 -24', 13, D) + circ(88, -20, 8, sp.skin, 2.2) + pth('M76 -26 L88 -34', 'none', 3, sp.trim);
  // her long hair down her back
  s += pth(`M${hx - r * 1.08} ${hy - 6} C${hx - r * 1.7} ${hy + 30} ${hx - r * 2.2} ${hy + 70} ${hx - r * 2.6} ${hy + 92} Q${hx - r * 1.4} ${hy + 100} ${hx - r * .4} ${hy + 60} L${hx + r * .6} ${hy + 10}Z`, sp.hair, 2.5);
  // the bodice, upright, leaning a little towards her work
  s += pth('M-4 -122 Q12 -134 30 -130 Q44 -120 40 -96 Q30 -74 22 -64 L-30 -62 Q-26 -96 -4 -122Z', D, 2.5);
  s += pth('M-32 -70 Q-4 -74 24 -70 L22 -60 Q-4 -64 -34 -60Z', sp.sash, 1.4);
  s += pth('M12 -130 Q22 -122 30 -128', 'none', 2, sp.trim);
  // the neck and head, looking down at the soil
  s += limb(`M${hx - 10} ${hy + 22} L${hx - 6} ${hy + 8}`, 12, sp.skin);
  s += g(`rotate(16 ${hx} ${hy + r})`, head(sp, hx, hy, r, face || { eyes: 'down', mouth: 'smile' }));
  // the near arm, patting the soil
  s += limb('M6 -116 L34 -76', 15, D) + limb('M34 -76 L68 -20', 13, D) + circ(70, -16, 8, sp.skin, 2.2) + pth('M58 -22 L70 -30', 'none', 3, sp.trim);
  return s;
}

/* ---------- the cape put by ---------- */
// The crimson cape folded on a stump (or a step): its middle at (0, 0) on
// the top it lies on, w across.
function capeFolded6(w) {
  const h = w * .32;
  let s = pth(`M${f(-w / 2)} 0 Q${f(-w / 2 - 4)} ${f(-h * .9)} ${f(-w * .3)} ${f(-h)} L${f(w * .34)} ${f(-h * 1.04)} Q${f(w / 2 + 4)} ${f(-h * .8)} ${f(w / 2)} 0 Q0 ${f(h * .14)} ${f(-w / 2)} 0Z`, '#a3243a', 2.2);
  s += pth(`M${f(-w * .46)} ${f(-h * .48)} Q0 ${f(-h * .36)} ${f(w * .47)} ${f(-h * .5)}`, 'none', 1.4, '#7a1a2a');
  s += pth(`M${f(-w * .48)} ${f(-h * .14)} Q0 ${f(-h * .02)} ${f(w * .49)} ${f(-h * .16)}`, 'none', 3, GOLD);
  s += circ(w * .3, -h * .7, w * .045, GOLD, 1.2);
  return s;
}
// The cape hanging from a hook on a door: the hook at (0, 0), h long.
function capeOnHook6(h) {
  const w = h * .42;
  let s = pth(`M-6 -4 Q0 -14 8 -6`, 'none', 4, INK);
  s += pth(`M${f(-w * .2)} 2 C${f(-w * .5)} ${f(h * .4)} ${f(-w * .62)} ${f(h * .8)} ${f(-w * .5)} ${f(h)} Q0 ${f(h * 1.06)} ${f(w * .5)} ${f(h)} C${f(w * .62)} ${f(h * .8)} ${f(w * .5)} ${f(h * .4)} ${f(w * .2)} 2Z`, '#a3243a', 2.2);
  s += pth(`M${f(-w * .48)} ${f(h * .97)} Q0 ${f(h * 1.03)} ${f(w * .48)} ${f(h * .97)}`, 'none', 3.4, GOLD);
  for (const k of [-.5, 0, .5]) s += pth(`M${f(k * w * .2)} ${f(h * .08)} Q${f(k * w * .5)} ${f(h * .5)} ${f(k * w * .7)} ${f(h * .94)}`, 'none', 1.3, '#7a1a2a');
  s += circ(-w * .16, 8, 4, GOLD, 1.2) + circ(w * .16, 8, 4, GOLD, 1.2);
  return s;
}

/* ---------- the woodcutters at work ---------- */
// A pitchfork between two hands a and b (the tines beyond b), with a
// forkful of hay on it if hay.
function pitchfork6(a, b, hay) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const p0 = [a[0] - ux * 64, a[1] - uy * 64], p1 = [b[0] + ux * 34, b[1] + uy * 34];
  let s = ln(p0[0], p0[1], p1[0], p1[1], INK, 7.5) + ln(p0[0], p0[1], p1[0], p1[1], '#b0844f', 4.5);
  const a2 = Math.atan2(uy, ux) * 180 / Math.PI;
  let t = 'M0 -12 L0 12';
  for (const y of [-11, 0, 11]) t += ` M0 ${y} Q30 ${y * 1.1} 46 ${y * 1.2 - 6}`;
  s += g(`translate(${f(p1[0])},${f(p1[1])}) rotate(${f(a2)})`, pth(t, 'none', 3, '#6d777e') + (hay ? hayClump6(30, -14, 46) : ''));
  return s;
}
// A clump of hay, (x, y) its middle, w across.
function hayClump6(x, y, w) {
  const r = rng(Math.round(w * 3 + x));
  let s = pth(`M${f(x - w / 2)} ${f(y + w * .2)} Q${f(x - w * .4)} ${f(y - w * .34)} ${f(x)} ${f(y - w * .36)} Q${f(x + w * .5)} ${f(y - w * .3)} ${f(x + w / 2)} ${f(y + w * .22)} Q${f(x)} ${f(y + w * .34)} ${f(x - w / 2)} ${f(y + w * .2)}Z`, '#dcc173', 1.8, '#8a6a2a');
  let d = '';
  for (let i = 0; i < 16; i++) { const sx = x - w * .5 + r() * w, sy = y - w * .28 + r() * w * .5, a = -.8 + r() * 1.6, l = w * (.2 + r() * .3); d += `M${f(sx)} ${f(sy)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l * .5)}`; }
  return s + pth(d, 'none', 1.2, '#a8873c') + pth(d.replace(/M([\d.-]+) ([\d.-]+)/g, (m, a, b) => `M${f(+a + 2)} ${f(+b + 1)}`), 'none', .8, '#f1de9a');
}
// A wicker basket of little firs, each with its roots in a ball of soil:
// the basket's rim from hand a to hand b.
function firBasket6(a, b) {
  const w = Math.abs(b[0] - a[0]) + 30, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, h = w * .5;
  let s = '';
  for (const [dx, hh] of [[-.26, .9], [.04, 1.1], [.3, .8], [-.08, .75]]) s += littleFir6(x + dx * w, y - 4, h * hh);
  s += pth(`M${f(x - w / 2)} ${f(y)} L${f(x + w / 2)} ${f(y)} L${f(x + w * .4)} ${f(y + h)} Q${f(x)} ${f(y + h * 1.08)} ${f(x - w * .4)} ${f(y + h)}Z`, '#b8925a', 2.2, INK);
  for (let i = 1; i < 4; i++) s += pth(`M${f(x - w * (.5 - i * .02))} ${f(y + i * h / 4)} Q${f(x)} ${f(y + i * h / 4 + 4)} ${f(x + w * (.5 - i * .02))} ${f(y + i * h / 4)}`, 'none', 1.2, '#7a5a34');
  for (let i = 1; i < 7; i++) s += ln(x - w / 2 + i * w / 7, y + 2, x - w * .4 + i * w * .8 / 7, y + h - 2, '#8a6a40', 1);
  s += ell(x, y, w / 2, 5, '#9a7444', 2, INK);
  return s;
}
// The foreman's tally board: a board with chalk marks in fives, (0, 0) its
// middle, w across. n: the loads so far.
function tallyBoard6(w, n = 13) {
  const h = w * .66;
  let s = rct(-w / 2, -h / 2, w, h, '#3c3a36', 2.2, INK, { rx: 4 }) + rct(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 'none', 5, '#8a6038', { rx: 6 });
  let d = '';
  for (let i = 0; i < n; i++) {
    const grp = Math.floor(i / 5), j = i % 5, gx = -w * .38 + (grp % 3) * w * .28, gy = -h * .2 + Math.floor(grp / 3) * h * .42;
    if (j < 4) d += `M${f(gx + j * w * .045)} ${f(gy - h * .14)} l1 ${f(h * .28)}`;
    else d += `M${f(gx - w * .02)} ${f(gy + h * .1)} L${f(gx + w * .18)} ${f(gy - h * .1)}`;
  }
  return s + pth(d, 'none', 2.6, '#f2efe4', { 'stroke-linecap': 'round' });
}

// A woodcutter at work, feet at (0, 0). who: a spec (CUTTER_BIG and so on);
// job: 'hay' (forking hay), 'dig' (a spade), 'basket' (a basket of little
// firs), 'bale' (carrying a bale of hay), 'wheel' (both hands on the wheel's handles, the wheel on his
// right: put him so his hands meet the rim), 'tally' (the
// foreman's board and chalk).
function cutterAtWork6(who, job, o = {}) {
  const face = o.face || { eyes: 'open', mouth: 'smile' };
  if (job === 'hay') return worker6(who, { arms: { L: 'pitchLow6', R: 'pitchHigh6' }, face, tool: h => pitchfork6(h.L, h.R, true) });
  if (job === 'dig') return worker6(who, { arms: { L: 'digLow6', R: 'digTop6' }, face, tool: h => {
    const top = h.R, foot = [who.H * .07, 4], len = Math.hypot(top[0] - foot[0], top[1] - foot[1]) / 1.04;
    const a = Math.atan2(foot[1] - top[1], foot[0] - top[0]) * 180 / Math.PI - 90;
    return g(`translate(${f(top[0])},${f(top[1])}) rotate(${f(a)}) translate(0,${f(len * .5)})`, spade(len));
  }, }) + pth(`M${f(who.H * .07 - 34)} 2 Q${f(who.H * .07 - 20)} -16 ${f(who.H * .07)} -12 Q${f(who.H * .07 + 22)} -14 ${f(who.H * .07 + 36)} 2Z`, '#8a6a44', 2, INK);
  if (job === 'basket') return worker6(who, { arms: { L: 'carry', R: 'carry' }, face, tool: h => firBasket6(h.L, h.R) });
  if (job === 'bale') return worker6(who, { arms: { L: 'carry', R: 'carry' }, face, tool: h => strawBale(h.L[0] - 16, h.L[1] + 34, h.R[0] - h.L[0] + 32, 58, 71) });
  if (job === 'wheel') return worker6(who, { arms: { L: 'gripAcross6', R: 'gripHigh6' }, face: o.face || { eyes: 'closed', mouth: 'grin' } });
  if (job === 'tally') return worker6(who, { arms: { L: 'book', R: 'chalk6' }, face, tool: h => g(`translate(${f(h.L[0] + who.H * .03)},${f(h.L[1] - who.H * .04)}) rotate(-6)`, tallyBoard6(who.H * .3)) });
  return person(who, { face });
}

/* ---------- birds ----------
   Side on, facing right, drawn round a body the robin's size (crownRobin):
   its middle at (0, 0), its feet at y = 22. sz: how big beside the robin. */
const BIRDS6 = {
  chaffinch: { sz: 1.04, back: '#9a6a48', breast: '#d98a6a', head: '#7a8ea8', wing: '#5a4a3a', bars: '#fbf6ea', tail: '#5a4a3a', beak: '#9aa0a8', thick: true },
  sparrow: { sz: 1.06, back: '#8a6a48', breast: '#c9c0a8', head: '#8a8a88', wing: '#7a5a3a', bars: '#efe8d8', tail: '#6a5038', beak: '#3a3430', thick: true, bib: true },
  thrush: { sz: 1.5, back: '#8a6a48', breast: '#f2e6c8', head: '#8a6a48', wing: '#7a5a3a', tail: '#7a5a3a', beak: '#5a4a3a', spots: true },
  blackbird: { sz: 1.65, back: '#2c2622', breast: '#3a322c', head: '#2c2622', wing: '#221c18', tail: '#221c18', beak: '#f0a020', ring: '#f0a020', long: true },
  skylark: { sz: 1.25, back: '#a8885a', breast: '#e6d6b0', head: '#a8885a', wing: '#8a6a44', tail: '#7a5a3a', beak: '#6a5a44', streaks: true, crest: true, long: true },
  woodpigeon: { sz: 2.4, back: '#9aa0b0', breast: '#c9a0a8', head: '#8a92a6', wing: '#8a90a2', bars: '#fbf6ea', tail: '#7a8092', beak: '#e0a050', pigeon: true }
};
// pose: 'perch', 'peck' (head down to the ground), 'fly'. berry: a red
// berry in its beak.
function bird6(kind, pose = 'perch', o = {}) {
  const B = BIRDS6[kind], hr = B.pigeon ? 6 : 8, fly = pose === 'fly';
  let s = '';
  // the tail
  // the tail: a long one slants down behind a perched bird, and streams
  // straight out behind a flying one
  if (B.pigeon) s += fly ? pth('M-16 -6 L-36 -6 L-36 6 L-14 7Z', B.tail, 1.4, SEPIA) + pth('M-36 -6 L-32 -6 L-32 6 L-36 6Z', '#3a3a44', 0, 'none')
    : pth('M-16 -6 L-36 4 L-33 12 L-13 8Z', B.tail, 1.4, SEPIA) + pth('M-36 4 L-32 2.6 L-29.6 10.6 L-33 12Z', '#3a3a44', 0, 'none');
  else if (B.long) s += pth(fly ? 'M-14 -6 L-32 -4 L-32 3 L-12 6Z' : 'M-14 -6 L-31 3 L-28 9 L-12 6Z', B.tail, 1.4, SEPIA);
  else s += pth('M-29 -4 L-14 -6 L-12 6Z', B.tail, 1.4, SEPIA);
  // the far wing, up, when flying
  if (fly) s += pth('M2 -8 C0 -22 -8 -36 -24 -48 L-22 -42 L-28 -41 L-24 -35 L-29 -32 C-20 -22 -14 -12 -8 -4Z', B.wing, 1.4, SEPIA);
  // the body and breast
  s += pth(B.pigeon ? 'M-16 4 C-18 -10 -6 -18 8 -15 C20 -12 22 0 16 8 C10 15 -6 15 -16 4Z' : 'M-14 4 C-16 -8 -6 -16 6 -14 C16 -12 20 -2 16 6 C10 14 -6 14 -14 4Z', B.back, 1.6, SEPIA);
  s += pth('M2 -10 C12 -8 16 0 12 8 C6 10 0 6 -1 -2Z', B.breast, 0, 'none');
  if (B.spots) for (const [x, y] of [[6, -6], [10, -3], [5, -1], [9, 2], [12, -7], [7, 4], [11, 6]]) s += pth(`M${x} ${y} l1.4 2.2 l-2.8 0Z`, '#4a3a2a', 0, 'none');
  if (B.streaks) s += pth('M5 -8 l1 3 M9 -6 l1 3 M6 -2 l1 3 M10 0 l1 3', 'none', 1.2, '#6a5034');
  // the near wing
  if (fly) s += pth('M8 -6 C6 -24 -6 -42 -30 -56 L-28 -49 L-35 -48 L-31 -41 L-38 -39 L-33 -33 L-38 -29 C-26 -20 -16 -10 -6 -2Z', B.wing, 1.6, SEPIA) + pth('M2 -12 C-2 -26 -12 -38 -26 -48 M-4 -10 C-10 -20 -20 -28 -32 -34', 'none', 1, B.bars || '#c9b996');
  else s += pth('M8 -6 C0 -10 -14 -6 -22 2 C-12 5 0 3 8 -1Z', B.wing, 1.4, SEPIA);
  if (B.bars && !fly) s += pth('M-2 -5 l-6 5 M-8 -4 l-6 5', 'none', 1.6, B.bars);
  // the head
  const hy = pose === 'peck' ? -2 : -15, hx = pose === 'peck' ? 16 : 9;
  s += circ(hx, hy, hr, B.head, 1.6, SEPIA);
  if (kind === 'chaffinch') s += pth(`M${hx - 2} ${hy + 4} C${hx + 4} ${hy + 6} ${hx + 7} ${hy + 3} ${hx + 7} ${hy}`, 'none', 3, B.breast);
  if (kind === 'sparrow') s += pth(`M${hx - 7} ${hy - 1} Q${hx - 2} ${hy - 6} ${hx + 5} ${hy - 4}`, 'none', 2.6, '#8a5a3a') + circ(hx + 2, hy + 3, 3, '#e6e0d0', 0, 'none');
  if (B.bib) s += pth(`M${hx + 4} ${hy + 3} q3 6 -2 9 q-2 -4 2 -9Z`, '#2a2420', 0, 'none');
  if (B.pigeon) s += pth(`M${hx - 6} ${hy + 6} q4 4 9 3`, 'none', 2.6, '#fbf6ea') + pth(`M${hx - 6} ${hy + 3} q4 3 8 2`, 'none', 1.6, '#5a9a7a');
  if (B.crest) s += pth(`M${hx - 6} ${hy - 5} L${hx - 9} ${hy - 13} L${hx - 1} ${hy - 8}Z`, B.head, 1.2, SEPIA);
  // the beak and the eye
  const bx = hx + hr - 1;
  s += B.thick ? pth(`M${bx - .5} ${hy - 3} L${bx + 6.5} ${hy + .5} L${bx - .5} ${hy + 3.5}Z`, B.beak, 1, SEPIA) : pth(`M${bx} ${hy - 1.5} L${bx + 7} ${hy + .6} L${bx} ${hy + 2.5}Z`, B.beak, 1, SEPIA);
  if (B.ring) s += circ(hx + 2, hy - 2, 2.8, B.ring, 0, 'none');
  s += circ(hx + 2, hy - 2, 1.7, INK, 0, 'none');
  if (o.berry) s += circ(bx + 8, hy + 2, 3.4, '#c8302a', 1, SEPIA) + circ(bx + 7, hy + 1, 1, 'rgba(255,255,255,.7)', 0, 'none');
  // legs
  if (!fly) s += ln(1, 11, -1, 22, SEPIA, 1.5) + ln(6, 11, 6, 22, SEPIA, 1.5) + (B.long && kind === 'skylark' ? ln(-1, 22, -6, 22, SEPIA, 1.2) : '');
  return s;
}
// A bird drawn at (x, y) (its middle), sc times the robin, flip to face left.
function birdAt6(kind, x, y, sc, flip, pose, o) {
  const k = sc * BIRDS6[kind].sz;
  return g(`translate(${f(x)},${f(y)}) scale(${f(flip ? -k : k)},${f(k)})`, bird6(kind, pose, o));
}
// A bird far off, flying: a little dark 'v', w across.
function birdFar6(x, y, w, up) {
  return pth(`M${f(x - w / 2)} ${f(y - (up ? w * .3 : 0))} Q${f(x - w / 4)} ${f(y - w * .28)} ${f(x)} ${f(y)} Q${f(x + w / 4)} ${f(y - w * .28)} ${f(x + w / 2)} ${f(y - (up ? w * .3 : 0))}`, 'none', Math.max(1.2, w * .08), '#3a3430');
}
