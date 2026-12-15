/* =====================================================================
   THE TAPESTRY'S PEOPLE: flat and in profile, with big heads and hands,
   as old tapestries draw them. Each faces right, feet at (0,0); flip with
   tpAt(…, -1). A person is described once (sp) and posed on each page.
   ===================================================================== */

// sp: H (height), skin, hair (a dye), tunic and hose (dyes), k (the angle
//     of the tunic's stitches), trim (a dye for the hem), beard
//     ('short' | 'long' | null, in the hair's dye unless beardDye),
//     crown ('iron' | 'gold' | null), sleeves ('rolled' to show the
//     forearms), cap (a dye, for a little round cap).
// o: arms ('down' | 'carry' | 'haul' | 'lift' | 'pick' | 'point' | 'give'),
//    stride (0 standing, 1 a long step), lean (degrees forward),
//    eyes ('open' | 'shut'), mouth ('smile' | 'o' | 'line'),
//    hold (drawn at the near hand), load (drawn on the back when carrying).
// Where a person's shoulder and arms are, for a pose: the shoulder S, then
// [elbow x, elbow y, hand x, hand y] for the far arm and the near arm.
// The page can use these to put a rope or a tool in the right place.
function tpArms(sp, arms = 'down') {
  const r = sp.H * .11, sy = -sp.H + r * 2 + 3;
  const S = [4, sy + 9];
  const POSE = {
    down: [[-3, sy + 48, -1, sy + 86], [9, sy + 48, 13, sy + 86]],
    carry: [[-10, sy + 46, -18, sy + 80], [16, sy + 42, 14, sy + 14]],
    haul: [[16, sy + 34, 28, sy + 12], [22, sy + 40, 34, sy + 16]],
    lift: [[12, sy - 22, 8, sy - 58], [20, sy - 20, 18, sy - 58]],
    pick: [[-2, sy + 46, 4, sy + 84], [18, sy - 24, -2, sy - 54]],
    point: [[-3, sy + 48, -1, sy + 86], [26, sy + 6, 56, sy - 6]],
    give: [[-3, sy + 48, -1, sy + 86], [20, sy + 34, 44, sy + 40]]
  }[arms];
  return { S, far: POSE[0], near: POSE[1] };
}
// A point on a person drawn with tpAt(x, y, tpPerson(sp, {lean}), 1, k),
// in the picture's own coordinates.
function tpPointAt(x, y, k, lean, [px, py]) {
  const a = (lean || 0) * Math.PI / 180;
  return [x + k * (px * Math.cos(a) - py * Math.sin(a)), y + k * (px * Math.sin(a) + py * Math.cos(a))];
}
function tpPerson(sp, o = {}) {
  const H = sp.H, r = H * .11, cx = r * .12, cy = -H + r;
  const sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27, st = o.stride ?? .4;
  const arms = o.arms || 'down';
  const skinArm = sp.sleeves === 'rolled';
  const { S, far, near } = tpArms(sp, arms), POSE = [far, near];
  const arm = ([ex, ey, hx, hy2], near) => {
    const up = `M${S[0]} ${S[1]} L${ex} ${ey}`, low = `M${ex} ${ey} L${hx} ${hy2}`;
    let s = tpLimb(up, 11, sp.tunic) + tpLimb(low, skinArm ? 9 : 11, skinArm ? 'oat' : sp.tunic);
    if (skinArm) s += pth(low, 'none', 9, sp.skin) + circ(ex, ey, 6.5, TP.weld[1], 2.2, TP.ink);
    s += circ(hx, hy2, 6.5, sp.skin, 2.6, TP.ink);
    return s;
  };
  let s = '';
  // a load carried on the back hangs behind everything; its neck comes over
  // the shoulder and the near hand holds it at the chest (drawn below)
  if (o.load) s += g(`translate(${f(-r * 1.3)},${f(sy + 70)}) rotate(-8)`, o.load);
  s += arm(POSE[0], false);
  // legs in hose, the back one first, and shoes
  const legs = [[-4, -st * 20 - 4, -10], [8, st * 24 + 8, 16]];
  for (const [hx, fx, kx] of legs) {
    s += tpLimb(`M${hx} ${f(hy - 8)} Q${kx} ${f(-H * .13)} ${f(fx)} -7`, 12, sp.hose);
    s += ell(fx + 7, -5, 12, 6.5, TP.walnut[0], 2.6, TP.ink);
  }
  // the tunic, belted, with a band at the hem
  const tunic = `M-13 ${f(sy)} Q-21 ${f(wy)} -27 ${f(hy)} L31 ${f(hy)} Q22 ${f(wy)} 16 ${f(sy)} Q2 ${f(sy - 7)} -13 ${f(sy)}Z`;
  s += tpShape(tunic, sp.tunic, sp.k || 'a');
  if (sp.trim) s += tpShape(`M-26 ${f(hy - 9)} L30 ${f(hy - 9)} L31 ${f(hy)} L-27 ${f(hy)}Z`, sp.trim, 'c', 2.6);
  s += tpShape(`M-19 ${f(wy - 4)} L20 ${f(wy - 4)} L21 ${f(wy + 4)} L-20 ${f(wy + 4)}Z`, 'walnut', 'c', 2.4);
  // neck and head
  s += rct(cx - r * .32, cy + r * .6, r * .62, sy - cy - r * .4, sp.skin, 0, 'none');
  s += tpHead(sp, cx, cy, r, o);
  if (o.load && arms === 'carry') {
    // the sack's twisted neck, over the shoulder to the near hand
    s += tpLimb(`M${f(-r * 1.6)} ${f(sy + 4)} Q${f(-r * .3)} ${f(sy - 18)} ${f(POSE[1][2] + 2)} ${f(POSE[1][3] - 2)}`, 9, o.loadDye || 'oat');
  }
  s += arm(POSE[1], true);
  if (o.hold) s += g(`translate(${POSE[1][2]},${POSE[1][3]})`, o.hold);
  return o.lean ? g(`rotate(${o.lean})`, s) : s;
}
// A head in profile, facing right: the face, a nose, an eye and a mouth,
// hair, and a beard or crown if he has one.
function tpHead(sp, cx, cy, r, o = {}) {
  let s = circ(cx, cy, r, sp.skin, 0, 'none');
  // nose
  s += pth(`M${f(cx + r * .88)} ${f(cy - r * .22)} L${f(cx + r * 1.24)} ${f(cy + r * .2)} L${f(cx + r * .9)} ${f(cy + r * .3)}`, sp.skin, 3, TP.ink);
  s += circ(cx, cy, r, 'none', 3.4, TP.ink);
  s += pth(`M${f(cx + r * .86)} ${f(cy - r * .2)} L${f(cx + r * .86)} ${f(cy + r * .28)}`, 'none', 4, sp.skin);
  // hair: a cap of it, from the brow over the top to the nape
  const hair = `M${f(cx + r * .7)} ${f(cy - r * .72)} C${f(cx + r * .2)} ${f(cy - r * 1.28)} ${f(cx - r * 1.16)} ${f(cy - r * 1.02)} ${f(cx - r * 1.06)} ${f(cy + r * .1)} C${f(cx - r * 1)} ${f(cy + r * .6)} ${f(cx - r * .6)} ${f(cy + r * .7)} ${f(cx - r * .4)} ${f(cy + r * .38)} C${f(cx - r * .34)} ${f(cy - r * .18)} ${f(cx + r * .12)} ${f(cy - r * .5)} ${f(cx + r * .7)} ${f(cy - r * .72)}Z`;
  s += tpShape(hair, sp.hair, 'b', 3);
  // the ear
  s += pth(`M${f(cx - r * .2)} ${f(cy - r * .08)} C${f(cx - r * .44)} ${f(cy - r * .12)} ${f(cx - r * .44)} ${f(cy + r * .3)} ${f(cx - r * .2)} ${f(cy + r * .28)}`, sp.skin, 2.4, TP.ink);
  if (sp.beard) {
    const low = sp.beard === 'long' ? 1.9 : 1.2;
    const d = `M${f(cx - r * .3)} ${f(cy + r * .05)} C${f(cx - r * .36)} ${f(cy + r * low)} ${f(cx + r * .5)} ${f(cy + r * (low + .2))} ${f(cx + r * .98)} ${f(cy + r * .58)} L${f(cx + r * .86)} ${f(cy + r * .4)} C${f(cx + r * .56)} ${f(cy + r * .58)} ${f(cx + r * .22)} ${f(cy + r * .5)} ${f(cx + r * .02)} ${f(cy + r * .06)}Z`;
    s += tpShape(d, sp.beardDye || sp.hair, 'c', 3);
  }
  // eye and mouth
  if (o.eyes === 'shut') s += pth(`M${f(cx + r * .34)} ${f(cy - r * .1)} Q${f(cx + r * .5)} ${f(cy + r * .02)} ${f(cx + r * .66)} ${f(cy - r * .1)}`, 'none', 2.6, TP.ink);
  else s += circ(cx + r * .5, cy - r * .12, r * .13, TP.ink, 0, 'none');
  const m = o.mouth || 'line';
  if (m === 'o') s += circ(cx + r * .72, cy + r * .5, r * .12, TP.ink, 0, 'none');
  else if (m === 'smile') s += pth(`M${f(cx + r * .5)} ${f(cy + r * .42)} Q${f(cx + r * .66)} ${f(cy + r * .58)} ${f(cx + r * .84)} ${f(cy + r * .44)}`, 'none', 2.6, TP.ink);
  else s += ln(cx + r * .54, cy + r * .48, cx + r * .8, cy + r * .46, TP.ink, 2.6);
  if (sp.cap) s += tpShape(`M${f(cx - r * 1.02)} ${f(cy - r * .4)} C${f(cx - r * .9)} ${f(cy - r * 1.4)} ${f(cx + r * .8)} ${f(cy - r * 1.36)} ${f(cx + r * .84)} ${f(cy - r * .56)}Z`, sp.cap, 'c', 3);
  if (sp.crown) {
    const band = sp.crown === 'gold' ? 'weld' : 'walnut', pts = sp.crown === 'gold' ? 'weld' : 'weld1';
    s += tpShape(`M${f(cx - r * .96)} ${f(cy - r * .56)} L${f(cx + r * .8)} ${f(cy - r * .66)} L${f(cx + r * .76)} ${f(cy - r * 1.02)} L${f(cx - r * .92)} ${f(cy - r * .94)}Z`, band, 'c', 3);
    for (const px of [-.62, .06, .64]) {
      const bx = cx + r * px, by = cy - r * (.96 + px * -.05);
      s += tpShape(`M${f(bx - r * .2)} ${f(by)} L${f(bx)} ${f(by - r * .46)} L${f(bx + r * .2)} ${f(by)}Z`, pts, 'c', 2.6);
    }
    if (sp.crown === 'iron') for (const px of [-.5, .1, .6]) s += circ(cx + r * px, cy - r * (.8 + px * -.05), 2.4, TP.oat[0], 1.2, TP.ink);
  }
  return s;
}
// Places a tapestry drawing: feet at (x, y), k times its size, facing
// right (1) or left (-1).
function tpAt(x, y, inner, face = 1, k = 1) {
  return g(`translate(${f(x)},${f(y)}) scale(${f(face * k)},${f(k)})`, inner);
}

/* ---------- the three kings ---------- */

// The first king built the grain store: stout and strong, sleeves rolled
// up, a short brown beard, and a plain iron band for a crown.
const TP_KING1 = { H: 214, skin: TP_SKIN[0], hair: 'walnut', beard: 'short', crown: 'iron', tunic: 'walnut', k: 'b', trim: 'weld', hose: 'madder', sleeves: 'rolled' };
