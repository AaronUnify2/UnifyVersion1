/* =====================================================================
   THE TAPESTRY'S PEOPLE: flat and in profile, with big heads and hands,
   as old tapestries draw them. Each faces right, feet at (0,0); flip with
   tpAt(…, -1). A person is described once (sp) and posed on each page.
   ===================================================================== */

// sp: H (height), skin, hair (a dye), tunic and hose (dyes), k (the angle
//     of the tunic's stitches), trim (a dye for the hem), beard
//     ('short' | 'long' | 'square' | null, in the hair's dye unless
//     beardDye), crown ('gold' | null: see tpCrownSide;
//     band of little castle towers, in crownDye), sleeves ('rolled' to show the
//     forearms), cap (a dye, for a little round cap), apron (a dye, for
//     a smith's leather apron), kerchief (a dye, for a cloth over the
//     head, tied at the back), gown (a long tunic, down to the ankles),
//     hairStyle ('shaggy'),
//     thin (a narrower body), ragged (a torn hem), fur (a dye, for a
//     shaggy cape over the shoulders), stripes (a dye, for a sailor's
//     striped top), specs (little round spectacles).
// o: arms ('down' | 'carry' | 'haul' | 'lift' | 'pick' | 'point' | 'give' |
//    'dig' | 'creep' | 'shush' | 'clutch' | 'rub' | 'bite' | 'windup' |
//    'show' | 'beckon' | 'push' | 'stamp' | 'stamped' | 'wave' | 'wave2' |
//    'chin' | 'skyward' | 'payout' | 'read'), stride (0 standing, 1 a
//    long step), lean (degrees forward), crouch (0 to 1, bending low),
//    tiptoe (the back heel up), kneel (down on the back knee, the front
//    knee up), bend (degrees forward at the waist), eyes
//    ('open' | 'shut' | 'big'), mouth ('smile' | 'o' | 'line' | 'sad'),
//    hold (drawn at the near hand), farHold (at the far hand, behind), load
//    (drawn on the back when carrying).

// Where a person's shoulder and arms are, for a pose: the shoulder S, then
// [elbow x, elbow y, hand x, hand y] for the far arm and the near arm.
// The page can use these to put a rope or a tool in the right place.
function tpArms(sp, arms = 'down') {
  const r = sp.H * .11, sy = -sp.H + r * 2 + 3, cx = r * .12, cy = -sp.H + r, wy = -sp.H * .5;
  const S = [4, sy + 9];
  const POSE = {
    down: [[-3, sy + 48, -1, sy + 86], [9, sy + 48, 13, sy + 86]],
    carry: [[-10, sy + 46, -18, sy + 80], [16, sy + 42, 14, sy + 14]],
    haul: [[16, sy + 34, 28, sy + 12], [22, sy + 40, 34, sy + 16]],
    lift: [[12, sy - 22, 8, sy - 58], [20, sy - 20, 18, sy - 58]],
    pick: [[-2, sy + 46, 4, sy + 84], [18, sy - 24, -2, sy - 54]],
    point: [[-3, sy + 48, -1, sy + 86], [26, sy + 6, 56, sy - 6]],
    give: [[-3, sy + 48, -1, sy + 86], [20, sy + 34, 44, sy + 40]],
    // both hands low on a digging stick
    dig: [[16, sy + 40, 30, sy + 70], [22, sy + 44, 38, sy + 78]],
    // creeping: the far hand trails an empty sack, the near one is held up
    // in front, fingers ready, the way you creep in a story
    creep: [[-12, sy + 40, -26, sy + 66], [26, sy + 30, 46, sy + 18]],
    // a finger to the lips: shh!
    shush: [[-3, sy + 48, -1, sy + 86], [26, sy + 40, cx + r * 1.3, cy + r * .62]],
    // a hand on a rumbling tummy
    clutch: [[-2, sy + 44, 8, wy + 6], [24, sy + 32, 22, wy + 2]],
    // rubbing a sore nose
    rub: [[-3, sy + 48, -1, sy + 86], [24, sy + 28, cx + r * 1.12, cy + r * .2]],
    // a hand up at the mouth, biting a coin to see if it's real
    bite: [[-3, sy + 48, -1, sy + 86], [26, sy + 30, cx + r * 1.34, cy + r * .56]],
    // both hands up behind the head, swinging a pick or a hammer back
    // (behind, so the face still shows)
    windup: [[-6, sy - 12, -14, sy - 42], [-4, sy - 16, -10, sy - 46]],
    // holding something up in front of the face, to show it off
    show: [[-3, sy + 48, -1, sy + 86], [26, sy + 16, 48, sy - 28]],
    // a hand raised in front, calling someone in
    beckon: [[-3, sy + 48, -1, sy + 86], [26, sy + 22, 50, sy - 8]],
    // both hands low in front, on a barrow's handles
    push: [[16, sy + 44, 36, sy + 70], [22, sy + 46, 44, sy + 72]],
    // the far hand low in front holding something steady (a punch), the
    // near one raised high with a hammer; then the hammer brought down
    stamp: [[24, sy + 42, 50, sy + 64], [-6, sy - 16, -16, sy - 48]],
    stamped: [[24, sy + 42, 50, sy + 64], [24, sy + 20, 20, sy + 46]],
    // the near hand held up high, waving: wave and wave2 are the hand
    // tipped back and forward, for a wave that moves
    wave: [[-3, sy + 48, -1, sy + 86], [22, sy - 6, 30, sy - 50]],
    wave2: [[-3, sy + 48, -1, sy + 86], [28, sy - 2, 52, sy - 36]],
    // the near hand propped under the chin, nodding off
    chin: [[-3, sy + 48, -1, sy + 86], [26, sy + 40, cx + r * .9, cy + r * 1.16]],
    // the far hand held in front at the belt (holding a compass), the near
    // one raised, pointing up at the sky with one finger
    skyward: [[18, sy + 44, 34, sy + 60], [32, sy + 4, 56, sy - 34]],
    // the far hand the same, the near one held out in front at the chest,
    // letting a rope run out through it
    payout: [[18, sy + 44, 34, sy + 60], [26, sy + 30, 54, sy + 30]],
    // both hands up in front of the chest, holding a book open to read
    read: [[16, sy + 40, 34, sy + 36], [22, sy + 42, 44, sy + 34]]
  }[arms];
  return { S, far: POSE[0], near: POSE[1] };
}
// How far a crouch lowers the body.
function tpDrop(sp, o) { return o.kneel ? sp.H * .14 : (o.crouch || 0) * sp.H * .16; }
// A point on a person drawn with tpAt(x, y, tpPerson(sp, o), 1, k), in the
// picture's own coordinates. drop: tpDrop(sp, o), for points on the body.
function tpPointAt(x, y, k, lean, [px, py], drop = 0) {
  const a = (lean || 0) * Math.PI / 180;
  py += drop;
  return [x + k * (px * Math.cos(a) - py * Math.sin(a)), y + k * (px * Math.sin(a) + py * Math.cos(a))];
}
// The same for a point on the body of tpAt(x, y, tpPerson(sp, o), 1, k),
// allowing for o's bend at the waist, crouch and lean.
function tpBodyPoint(x, y, k, sp, o, [px, py]) {
  const b = (o.bend || 0) * Math.PI / 180, hx = 2, hy = -sp.H * .27;
  const qx = hx + (px - hx) * Math.cos(b) - (py - hy) * Math.sin(b), qy = hy + (px - hx) * Math.sin(b) + (py - hy) * Math.cos(b);
  return tpPointAt(x, y, k, o.lean, [qx, qy], tpDrop(sp, o));
}
function tpPerson(sp, o = {}) {
  const H = sp.H, r = H * .11, cx = r * .12, cy = -H + r;
  const sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27, st = o.stride ?? .4;
  const arms = o.arms || 'down', drop = tpDrop(sp, o), tk = sp.thin ? .78 : 1;
  const skinArm = sp.sleeves === 'rolled';
  const { S, far, near } = tpArms(sp, arms), POSE = [far, near];
  const arm = ([ex, ey, hx, hy2]) => {
    const up = `M${S[0]} ${S[1]} L${ex} ${ey}`, low = `M${ex} ${ey} L${hx} ${hy2}`;
    let s = tpLimb(up, sp.thin ? 9 : 11, sp.tunic) + tpLimb(low, skinArm ? 9 : sp.thin ? 9 : 11, skinArm ? 'oat' : sp.tunic);
    if (skinArm) s += pth(low, 'none', 9, sp.skin) + circ(ex, ey, 6.5, TP.weld[1], 2.2, TP.ink);
    s += circ(hx, hy2, 6.5, sp.skin, 2.6, TP.ink);
    return s;
  };
  // legs in hose, the back one first, and shoes. A crouch bends the knees
  // forward; on tiptoe the back heel lifts.
  let legs = '';
  if (o.kneel) {
    // down on the back knee, its shin flat along the ground and the toes
    // tucked under; the front knee up and that foot flat
    const lw = sp.thin ? 10 : 12, hipY = hy - 8 + drop;
    legs += tpLimb(`M-4 ${f(hipY)} L-8 -12 L-38 -10`, lw, sp.hose) + ell(-42, -11, 10, 6, TP.walnut[0], 2.6, TP.ink, { transform: 'rotate(-62 -42 -11)' });
    legs += tpLimb(`M8 ${f(hipY)} L34 ${f(hipY - 2)} L36 -7`, lw, sp.hose) + ell(43, -5, 12, 6.5, TP.walnut[0], 2.6, TP.ink);
  } else for (const [i, hx, fx, kx] of [[0, -4, -st * 20 - 4, -10], [1, 8, st * 24 + 8, 16]]) {
    const ky = -H * .13 + drop * .2, kxx = kx + drop * 1.1;
    legs += tpLimb(`M${hx} ${f(hy - 8 + drop)} Q${f(kxx)} ${f(ky)} ${f(fx)} -7`, sp.thin ? 10 : 12, sp.hose);
    legs += i === 0 && o.tiptoe ? ell(fx + 6, -10, 11, 6, TP.walnut[0], 2.6, TP.ink, { transform: `rotate(-38 ${f(fx)} -7)` }) : ell(fx + 7, -5, 12, 6.5, TP.walnut[0], 2.6, TP.ink);
  }
  // the body, lowered by a crouch
  let s = '';
  // a load carried on the back hangs behind everything; its neck comes over
  // the shoulder and the near hand holds it at the chest (drawn below)
  if (o.load) s += g(`translate(${f(-r * 1.3)},${f(sy + 70)}) rotate(-8)`, o.load);
  if (o.farHold) s += g(`translate(${POSE[0][2]},${POSE[0][3]})`, o.farHold);
  s += arm(POSE[0]);
  // the tunic, belted, with a band at the hem (or a ragged hem)
  const X = v => f(v * tk);
  // a gown comes down to the ankles, a little wider at the hem
  const hemY = sp.gown ? -H * .05 : hy, G = v => f(v * tk * (sp.gown ? 1.18 : 1));
  let hem = `L${X(31)} ${f(hy)}`;
  if (sp.ragged) {
    hem = '';
    for (let k = 0; k <= 6; k++) hem += ` L${X(-27 + k * 58 / 6)} ${f(hy + (k % 2 ? 8 : -2))}`;
    hem = hem.replace(/^ L/, ' L');
  }
  const tunic = sp.ragged
    ? `M${X(-13)} ${f(sy)} Q${X(-21)} ${f(wy)} ${X(-27)} ${f(hy)}${hem} Q${X(22)} ${f(wy)} ${X(16)} ${f(sy)} Q2 ${f(sy - 7)} ${X(-13)} ${f(sy)}Z`
    : `M${X(-13)} ${f(sy)} Q${X(-21)} ${f(wy)} ${G(-27)} ${f(hemY)} L${G(31)} ${f(hemY)} Q${X(22)} ${f(wy)} ${X(16)} ${f(sy)} Q2 ${f(sy - 7)} ${X(-13)} ${f(sy)}Z`;
  s += tpShape(tunic, sp.tunic, sp.k || 'a');
  if (sp.stripes) {
    // a sailor's striped top: bands across it from the shoulders to the
    // hem, each stopping just inside the tunic's curved sides
    const edge = (x0, x1, x2, y) => {
      let best = x0, bd = 1e9;
      for (let t = 0; t <= 1.0001; t += .02) {
        const yy = (1 - t) * (1 - t) * sy + 2 * t * (1 - t) * wy + t * t * hemY, d = Math.abs(yy - y);
        if (d < bd) { bd = d; best = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * x1 + t * t * x2; }
      }
      return best;
    };
    const col = TP[sp.stripes.replace(/\d$/, '')][+(sp.stripes.slice(-1) === '1')];
    for (let y = sy + 12; y < hemY - 6; y += 14) {
      const xl = edge(-13, -21, -27, y) * tk + 3, xr = edge(16, 22, 31, y) * tk - 3;
      s += pth(`M${f(xl)} ${f(y)} L${f(xr)} ${f(y)}`, 'none', 5.5, col);
    }
  }
  if (sp.trim) s += tpShape(`M${G(-26)} ${f(hemY - 9)} L${G(30)} ${f(hemY - 9)} L${G(31)} ${f(hemY)} L${G(-27)} ${f(hemY)}Z`, sp.trim, 'c', 2.6);
  s += tpShape(`M${X(-19)} ${f(wy - 4)} L${X(20)} ${f(wy - 4)} L${X(21)} ${f(wy + 4)} L${X(-20)} ${f(wy + 4)}Z`, sp.ragged ? 'oat1' : 'walnut', 'c', 2.4);
  // a leather apron over the front, hung from a strap round the neck
  if (sp.apron) s += tpShape(`M${X(4)} ${f(sy + 12)} L${X(19)} ${f(sy + 12)} Q${X(26)} ${f(wy)} ${X(34)} ${f(hy + 8)} L${X(0)} ${f(hy + 8)} Q${X(2)} ${f(wy)} ${X(4)} ${f(sy + 12)}Z`, sp.apron, 'c', 2.6) + tpLine(`M${X(5)} ${f(sy + 12)} L${X(2)} ${f(sy)}`, 2);
  // neck and head
  s += rct(cx - r * .32, cy + r * .6, r * .62, sy - cy - r * .4, sp.skin, 0, 'none');
  if (sp.fur) {
    // a shaggy cape of fur over the shoulders, ragged at the edge
    let edge = '';
    for (let k = 1; k <= 7; k++) {
      const t = k / 7, x = 24 - t * 56, y = sy + 34 + t * (wy + 12 - sy - 34);
      edge += ` L${f(x + (k % 2 ? 4 : -2))} ${f(y + (k % 2 ? 9 : -1))}`;
    }
    s += tpShape(`M10 ${f(sy - 5)} C21 ${f(sy - 3)} 27 ${f(sy + 6)} 26 ${f(sy + 22)} L24 ${f(sy + 34)}${edge} C-38 ${f(wy - 14)} -30 ${f(sy + 8)} -12 ${f(sy - 5)}Z`, sp.fur, 'b', 3);
    for (const [x, y] of [[-14, sy + 14], [6, sy + 6], [-22, sy + 34], [-4, sy + 26]]) s += pth(`M${x} ${f(y)} l4 7 M${x + 7} ${f(y - 2)} l4 7`, 'none', 2, TP.inkLight);
  }
  s += tpHead(sp, cx, cy, r, o);
  if (o.load && arms === 'carry') {
    // the sack's twisted neck, over the shoulder to the near hand
    s += tpLimb(`M${f(-r * 1.6)} ${f(sy + 4)} Q${f(-r * .3)} ${f(sy - 18)} ${f(POSE[1][2] + 2)} ${f(POSE[1][3] - 2)}`, 9, o.loadDye || 'oat');
  }
  s += arm(POSE[1]);
  if (arms === 'skyward') {
    // the pointing finger, straight on along the forearm
    const [ex, ey, hx, hy2] = POSE[1], l = Math.hypot(hx - ex, hy2 - ey), fx = hx + (hx - ex) / l * r * .7, fy = hy2 + (hy2 - ey) / l * r * .7;
    s += tpLimb(`M${f(hx)} ${f(hy2)} L${f(fx)} ${f(fy)}`, 3.6, 'oat') + pth(`M${f(hx)} ${f(hy2)} L${f(fx)} ${f(fy)}`, 'none', 3.6, sp.skin) + circ(hx, hy2, 6.5, sp.skin, 2.6, TP.ink);
  }
  if (arms === 'shush') s += tpLimb(`M${f(POSE[1][2])} ${f(POSE[1][3])} L${f(POSE[1][2] + 1)} ${f(POSE[1][3] - r * .62)}`, 3.6, 'oat') + pth(`M${f(POSE[1][2])} ${f(POSE[1][3])} L${f(POSE[1][2] + 1)} ${f(POSE[1][3] - r * .62)}`, 'none', 3.6, sp.skin);
  if (o.hold) s += g(`translate(${POSE[1][2]},${POSE[1][3]})`, o.hold);
  // a bend at the waist turns the body forward about the hips
  const body = drop || o.bend ? g(`translate(0,${f(drop)})${o.bend ? ` rotate(${o.bend} 2 ${f(hy)})` : ''}`, s) : s;
  const all = legs + body;
  return o.lean ? g(`rotate(${o.lean})`, all) : all;
}
// An empty sack, hanging limp from a hand at (0,0).
function tpEmptySack(dye = 'oat1') {
  return tpShape('M-7 0 C-12 12 -20 30 -18 50 C-8 56 8 56 18 50 C16 30 12 12 7 0Z', dye, 'c', 2.8) +
    tpLine('M-6 18 Q-2 30 -8 44 M6 22 Q2 34 8 46', 1.8) + tpLimb('M-8 2 L8 2', 2.4, 'walnut');
}
// Someone sitting huddled in a blanket against the cold, facing right.
// Foot of the blanket centred at (0,0); about H × .62 tall.
// o: blanket (a dye), eyes and mouth as for tpPerson.
function tpHuddle(sp, o = {}) {
  const k = sp.H / 190, r = sp.H * .11, cx = 10 * k, cy = -114 * k;
  let s = tpShape(`M${f(-46 * k)} 0 C${f(-54 * k)} ${f(-50 * k)} ${f(-40 * k)} ${f(-92 * k)} ${f(-6 * k)} ${f(-100 * k)} C${f(26 * k)} ${f(-104 * k)} ${f(46 * k)} ${f(-74 * k)} ${f(44 * k)} ${f(-40 * k)} C${f(58 * k)} ${f(-36 * k)} ${f(62 * k)} ${f(-10 * k)} ${f(56 * k)} 0Z`, o.blanket || 'woad1', 'a', 3);
  // a stripe woven into the blanket
  s += pth(`M${f(-46 * k)} ${f(-26 * k)} C${f(-20 * k)} ${f(-16 * k)} ${f(20 * k)} ${f(-18 * k)} ${f(52 * k)} ${f(-26 * k)}`, 'none', 6 * k, TP.madder[1]);
  s += tpHead(sp, cx, cy, r, o);
  // the blanket pulled up over the head like a hood
  s += tpShape(`M${f(cx + r * .56)} ${f(cy - r * 1.06)} C${f(cx - r * .3)} ${f(cy - r * 1.7)} ${f(cx - r * 1.8)} ${f(cy - r * 1)} ${f(cx - r * 1.5)} ${f(cy + r * .7)} C${f(cx - r * 1.3)} ${f(cy + r * 1.3)} ${f(cx - r * .4)} ${f(cy + r * 1.5)} ${f(cx + r * .3)} ${f(cy + r * 1.3)} L${f(cx - r * .1)} ${f(cy + r * .7)} C${f(cx - r * .8)} ${f(cy + r * .5)} ${f(cx - r * .9)} ${f(cy - r * .8)} ${f(cx + r * .36)} ${f(cy - r * .86)}Z`, o.blanket || 'woad1', 'b', 3);
  // two hands holding the blanket closed
  s += circ(28 * k, -66 * k, 6.5, sp.skin, 2.6, TP.ink) + circ(36 * k, -54 * k, 6.5, sp.skin, 2.6, TP.ink);
  return s;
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
  if (sp.hairStyle === 'shaggy') {
    // long untidy locks at the back of the neck, and a ragged fringe
    s += tpShape(`M${f(cx - r * .86)} ${f(cy - r * .66)} L${f(cx - r * 1.42)} ${f(cy - r * .34)} L${f(cx - r * 1.04)} ${f(cy - r * .12)} L${f(cx - r * 1.5)} ${f(cy + r * .24)} L${f(cx - r * 1.0)} ${f(cy + r * .36)} L${f(cx - r * 1.26)} ${f(cy + r * .86)} L${f(cx - r * .56)} ${f(cy + r * .56)} L${f(cx - r * .44)} ${f(cy + r * .2)}Z`, sp.hair, 'b', 3);
    s += tpShape(`M${f(cx + r * .1)} ${f(cy - r * .96)} L${f(cx + r * .5)} ${f(cy - r * .5)} L${f(cx + r * .44)} ${f(cy - r * .78)} L${f(cx + r * .76)} ${f(cy - r * .48)} L${f(cx + r * .74)} ${f(cy - r * .84)}Z`, sp.hair, 'b', 2.4);
  }
  // the ear
  s += pth(`M${f(cx - r * .2)} ${f(cy - r * .08)} C${f(cx - r * .44)} ${f(cy - r * .12)} ${f(cx - r * .44)} ${f(cy + r * .3)} ${f(cx - r * .2)} ${f(cy + r * .28)}`, sp.skin, 2.4, TP.ink);
  if (sp.beard === 'square') {
    // a square-cut beard, flat along the bottom
    const d = `M${f(cx - r * .3)} ${f(cy + r * .05)} L${f(cx - r * .3)} ${f(cy + r * 1.22)} L${f(cx + r * .9)} ${f(cy + r * 1.22)} L${f(cx + r * .98)} ${f(cy + r * .58)} L${f(cx + r * .86)} ${f(cy + r * .4)} C${f(cx + r * .56)} ${f(cy + r * .58)} ${f(cx + r * .22)} ${f(cy + r * .5)} ${f(cx + r * .02)} ${f(cy + r * .06)}Z`;
    s += tpShape(d, sp.beardDye || sp.hair, 'c', 3);
  } else if (sp.beard) {
    const low = sp.beard === 'long' ? 1.9 : 1.2;
    const d = `M${f(cx - r * .3)} ${f(cy + r * .05)} C${f(cx - r * .36)} ${f(cy + r * low)} ${f(cx + r * .5)} ${f(cy + r * (low + .2))} ${f(cx + r * .98)} ${f(cy + r * .58)} L${f(cx + r * .86)} ${f(cy + r * .4)} C${f(cx + r * .56)} ${f(cy + r * .58)} ${f(cx + r * .22)} ${f(cy + r * .5)} ${f(cx + r * .02)} ${f(cy + r * .06)}Z`;
    s += tpShape(d, sp.beardDye || sp.hair, 'c', 3);
  }
  // eye and mouth
  if (o.eyes === 'big') {
    s += circ(cx + r * .46, cy - r * .14, r * .27, TP.snow[0], 2.2, TP.ink) + circ(cx + r * .58, cy - r * .12, r * .13, TP.ink, 0, 'none');
    s += pth(`M${f(cx + r * .22)} ${f(cy - r * .5)} Q${f(cx + r * .46)} ${f(cy - r * .66)} ${f(cx + r * .7)} ${f(cy - r * .5)}`, 'none', 2.4, TP.ink);
  } else if (o.eyes === 'shut') s += pth(`M${f(cx + r * .34)} ${f(cy - r * .1)} Q${f(cx + r * .5)} ${f(cy + r * .02)} ${f(cx + r * .66)} ${f(cy - r * .1)}`, 'none', 2.6, TP.ink);
  else s += circ(cx + r * .5, cy - r * .12, r * .13, TP.ink, 0, 'none');
  if (sp.specs) {
    // little round spectacles: a lens over the eye, a bridge to the nose,
    // and an arm back to the ear
    s += circ(cx + r * .52, cy - r * .12, r * .26, TP.snow[0], 2.2, TP.ink, { 'fill-opacity': .45 });
    s += pth(`M${f(cx + r * .78)} ${f(cy - r * .16)} L${f(cx + r * .9)} ${f(cy - r * .2)} M${f(cx + r * .26)} ${f(cy - r * .14)} L${f(cx - r * .2)} ${f(cy - r * .06)}`, 'none', 2, TP.ink);
  }
  const m = o.mouth || 'line';
  if (m === 'o') s += circ(cx + r * .72, cy + r * .5, r * .12, TP.ink, 0, 'none');
  else if (m === 'sad') s += pth(`M${f(cx + r * .48)} ${f(cy + r * .58)} Q${f(cx + r * .66)} ${f(cy + r * .42)} ${f(cx + r * .84)} ${f(cy + r * .56)}`, 'none', 2.6, TP.ink);
  else if (m === 'smile') s += pth(`M${f(cx + r * .5)} ${f(cy + r * .42)} Q${f(cx + r * .66)} ${f(cy + r * .58)} ${f(cx + r * .84)} ${f(cy + r * .44)}`, 'none', 2.6, TP.ink);
  else s += ln(cx + r * .54, cy + r * .48, cx + r * .8, cy + r * .46, TP.ink, 2.6);
  if (sp.kerchief) {
    // a cloth over the head, its ends hanging down the back of the neck
    s += tpShape(`M${f(cx + r * .82)} ${f(cy - r * .6)} C${f(cx + r * .3)} ${f(cy - r * 1.36)} ${f(cx - r * 1.24)} ${f(cy - r * 1.2)} ${f(cx - r * 1.16)} ${f(cy + r * .2)} L${f(cx - r * 1.34)} ${f(cy + r * 1.34)} L${f(cx - r * .52)} ${f(cy + r * 1.12)} L${f(cx - r * .46)} ${f(cy + r * .3)} C${f(cx - r * .32)} ${f(cy - r * .3)} ${f(cx + r * .2)} ${f(cy - r * .56)} ${f(cx + r * .82)} ${f(cy - r * .6)}Z`, sp.kerchief, 'c', 3);
  }
  if (sp.cap) s += tpShape(`M${f(cx - r * 1.02)} ${f(cy - r * .4)} C${f(cx - r * .9)} ${f(cy - r * 1.4)} ${f(cx + r * .8)} ${f(cy - r * 1.36)} ${f(cx + r * .84)} ${f(cy - r * .56)}Z`, sp.cap, 'c', 3);
  if (sp.crown) s += tpCrownSide(sp, cx, cy, r);
  return s;
}
// THE CROWN. There is only one: the first king's, handed down to his son and
// then to his son's son, so all three wear the same one: a gold band with
// points. cx, cy, r: the head it sits on. sp.crownDye: the band and the points,
// where it has to be something else, as on a silver coin.
function tpCrownSide(sp, cx, cy, r) {
  const dye = sp.crownDye || 'weld';
  let s = tpShape(`M${f(cx - r * .96)} ${f(cy - r * .56)} L${f(cx + r * .8)} ${f(cy - r * .66)} L${f(cx + r * .76)} ${f(cy - r * 1.02)} L${f(cx - r * .92)} ${f(cy - r * .94)}Z`, dye, 'c', 3);
  for (const px of [-.62, .06, .64]) {
    const bx = cx + r * px, by = cy - r * (.96 + px * -.05);
    s += tpShape(`M${f(bx - r * .2)} ${f(by)} L${f(bx)} ${f(by - r * .46)} L${f(bx + r * .2)} ${f(by)}Z`, dye, 'c', 2.6);
  }
  return s;
}
// The same crown from the front, or from behind.
function tpCrownFront(cx, cy, r) {
  let s = tpShape(`M${f(cx - r * .96)} ${f(cy - r * .52)} L${f(cx - r * .94)} ${f(cy - r * .94)} L${f(cx + r * .94)} ${f(cy - r * .94)} L${f(cx + r * .96)} ${f(cy - r * .52)}Z`, 'weld', 'c', 3);
  for (const px of [-.66, 0, .66]) {
    const x = cx + r * px, y = cy - r * .93;
    s += tpShape(`M${f(x - r * .22)} ${f(y)} L${f(x)} ${f(y - r * .5)} L${f(x + r * .22)} ${f(y)}Z`, 'weld', 'c', 2.6);
  }
  return s;
}
// Places a tapestry drawing: feet at (x, y), k times its size, facing
// right (1) or left (-1).
function tpAt(x, y, inner, face = 1, k = 1) {
  return g(`translate(${f(x)},${f(y)}) scale(${f(face * k)},${f(k)})`, inner);
}

/* ---------- the three kings ---------- */

// Grandfather, father and son. Each is drawn at more than one age, so that
// the years can be seen passing: a plain name is the king in his prime.
// The first king built the grain store: stout and strong, his sleeves rolled
// up, with a short brown beard; brown.
const TP_KING1 = { H: 214, skin: TP_SKIN[1], hair: 'walnut', beard: 'short', crown: 'gold', tunic: 'walnut', k: 'b', trim: 'weld', hose: 'madder', sleeves: 'rolled' };
const TP_KING1_OLD = Object.assign({}, TP_KING1, { hair: 'snow1', beard: 'long' });
