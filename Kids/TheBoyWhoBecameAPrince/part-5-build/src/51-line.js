/* =====================================================================
   PART FIVE, new pages (30 December 2026): THE LINE
   Page 10 the farmers train, page 12 the raiders come whooping, page 13
   the farmers stand, page 14 the raiders fall into line, page 16 the
   promise. Nobody fights and nobody is hurt: a scribble meets a line.
   ===================================================================== */

/* ---------- people: small additions to tpPerson, used on all five ---------- */

// An arm exactly as tpPerson draws one, but with the elbow and hand anywhere.
function tpArmTrain5(sp, S, [ex, ey, hx, hy]) {
  const up = `M${S[0]} ${S[1]} L${ex} ${ey}`, low = `M${ex} ${ey} L${hx} ${hy}`, skinArm = sp.sleeves === 'rolled';
  let s = tpLimb(up, sp.thin ? 9 : 11, sp.tunic) + tpLimb(low, skinArm ? 9 : sp.thin ? 9 : 11, skinArm ? 'oat' : sp.tunic);
  if (skinArm) s += pth(low, 'none', 9, sp.skin) + circ(ex, ey, 6.5, TP.weld[1], 2.2, TP.ink);
  return s + circ(hx, hy, 6.5, sp.skin, 2.6, TP.ink);
}
// tpPerson, with some more ways to pose. In o, as well as its own options:
// far, near: [elbow x, elbow y, hand x, hand y], measured from the shoulder
//   line (sy), to put an arm where none of tpArms's poses does;
// farItem, nearItem: drawn at that hand (farItem behind the arm);
// nearClass, headClass: a class on the near arm or the head, to move it;
// head: degrees the head is tipped (negative looks up); hat: on the head.
function tpPosedTrain5(sp, o) {
  const r = sp.H * .11, sy = -sp.H + r * 2 + 3, cx = r * .12, cy = -sp.H + r, A = tpArms(sp, o.arms || 'down');
  const at = a => [a[0], sy + a[1], a[2], sy + a[3]];
  const wrap = (c, s) => c ? `<g class="${c}">${s}</g>` : s;
  let s = tpPerson(sp, o);
  const swap = (was, now) => { const i = s.indexOf(was); if (i >= 0) s = s.slice(0, i) + now + s.slice(i + was.length); };
  if (o.far || o.farItem) {
    const a = o.far ? at(o.far) : A.far;
    swap(tpArmTrain5(sp, A.S, A.far), (o.farItem ? g(`translate(${f(a[2])},${f(a[3])})`, o.farItem) : '') + tpArmTrain5(sp, A.S, a));
  }
  if (o.near || o.nearItem || o.nearClass) {
    const a = o.near ? at(o.near) : A.near;
    swap(tpArmTrain5(sp, A.S, A.near), wrap(o.nearClass, (o.nearItem ? g(`translate(${f(a[2])},${f(a[3])})`, o.nearItem) : '') + tpArmTrain5(sp, A.S, a)));
  }
  if (o.head || o.hat || o.headClass) {
    const h = tpHead(sp, cx, cy, r, o);
    swap(h, g(o.head ? `rotate(${o.head} ${f(cx)} ${f(cy + r * .9)})` : '', wrap(o.headClass, h + (o.hat ? g(`translate(${f(cx)},${f(cy - r * .5)}) scale(${f(r / 21)}) rotate(-6)`, o.hat) : ''))));
  }
  return s;
}
// A raider's shaggy fur hat. The middle of its brim is at (0,0).
function tpFurHatTrain5(dye = 'walnut1') {
  return tpShape('M-21 1 C-24 -26 -8 -33 2 -31 C16 -31 24 -20 21 1Z', dye, 'b', 3) +
    tpShape('M-26 5 L-24 -7 L-14 -4 L-8 -9 L0 -4 L8 -9 L14 -4 L24 -8 L26 4 L18 8 L10 4 L2 9 L-6 4 L-14 9Z', 'oat', 'a', 2.6);
}
// A raider's club, knobbly at the big end. Held at (0,0), pointing up.
function tpClubTrain5(a = 0) {
  return g(`rotate(${a})`, tpShape('M-4 14 L-9 -48 Q-15 -58 -9 -68 Q-6 -80 3 -79 Q14 -78 12 -66 Q17 -56 9 -46 L5 14Z', 'walnut1', 'c', 3) +
    circ(-2, -62, 3, 'none', 1.8, TP.ink) + tpLine('M4 -52 L1 -30', 1.6));
}

/* ---------- the farmers in their line, seen from the front ---------- */

// The farmers who stand in the line: the same ones on pages 10, 13 and 14,
// each in the working clothes they wear on the other pages. hat: 'iron' (a
// plain iron cap), 'pot' (a cooking pot, upside down), 'straw' or 'cloth'.
const TP_LINE_Train5 = [
  Object.assign({}, TP_FOLK[0], { H: 190, hat: 'iron' }),
  Object.assign({}, TP_FOLK[3], { H: 190, hat: 'cloth', hatDye: 'madder' }),
  Object.assign({}, TP_FOLK[2], { H: 190, hat: 'straw' }),
  Object.assign({}, TP_FOLK[1], { H: 190, hat: 'pot' }),
  Object.assign({}, TP_FOLK[4], { H: 190, hat: 'cloth', hatDye: 'weld1' }),
  { H: 190, skin: TP_SKIN[0], hair: 'walnut1', beard: 'short', tunic: 'oat1', k: 'b', hose: 'walnut', hat: 'iron' },
  { H: 190, skin: TP_SKIN[2], hair: 'walnut', tunic: 'madder', k: 'a', hose: 'oat1', hat: 'cloth', hatDye: 'woad1' }
];
// A head seen from the front. The pupils are in a group of their own.
function tpFaceTrain5(sp, r, o = {}) {
  let s = '';
  // hair behind, long at the sides if it is under a cloth
  if (sp.hat === 'cloth') s += tpShape(`M${f(-r * 1.02)} ${f(-r * .3)} L${f(-r * 1.16)} ${f(r * 1.3)} L${f(r * 1.16)} ${f(r * 1.3)} L${f(r * 1.02)} ${f(-r * .3)}Z`, sp.hair, 'b', 3);
  for (const m of [-1, 1]) s += ell(m * r * .98, r * .1, r * .2, r * .3, sp.skin, 2.6, TP.ink);
  s += circ(0, 0, r, sp.skin, 3.4, TP.ink);
  s += tpShape(`M${f(-r * 1.02)} ${f(r * .02)} C${f(-r * 1.2)} ${f(-r * 1.36)} ${f(r * 1.2)} ${f(-r * 1.36)} ${f(r * 1.02)} ${f(r * .02)} C${f(r * .8)} ${f(-r * .6)} ${f(r * .3)} ${f(-r * .66)} 0 ${f(-r * .62)} C${f(-r * .3)} ${f(-r * .66)} ${f(-r * .8)} ${f(-r * .6)} ${f(-r * 1.02)} ${f(r * .02)}Z`, sp.hair, 'b', 3);
  if (sp.beard === 'square') s += tpShape(`M${f(-r)} ${f(r * .06)} L${f(-r * .8)} ${f(r * 1.36)} L${f(r * .8)} ${f(r * 1.36)} L${f(r)} ${f(r * .06)} Q${f(r * .7)} ${f(r * .42)} 0 ${f(r * .36)} Q${f(-r * .7)} ${f(r * .42)} ${f(-r)} ${f(r * .06)}Z`, sp.hair, 'c', 3);
  else if (sp.beard) s += tpShape(`M${f(-r)} ${f(r * .06)} C${f(-r * .96)} ${f(r * 1.6)} ${f(r * .96)} ${f(r * 1.6)} ${f(r)} ${f(r * .06)} Q${f(r * .66)} ${f(r * .46)} 0 ${f(r * .4)} Q${f(-r * .66)} ${f(r * .46)} ${f(-r)} ${f(r * .06)}Z`, sp.hair, 'c', 3);
  // eyes, level brows, nose and a firm mouth
  let pupils = '';
  for (const m of [-1, 1]) {
    s += ell(m * r * .4, -r * .06, r * .29, r * .25, TP.snow[0], 1.8, TP.ink) + ln(m * r * .14, -r * .36, m * r * .72, -r * .4, TP.ink, 2.6);
    pupils += circ(m * r * .4, -r * .05, r * .13, TP.ink, 0, 'none');
  }
  s += `<g class="${o.pupils || 'pupilLine5'}">${pupils}</g>`;
  s += pth(`M${f(-r * .13)} ${f(r * .2)} Q0 ${f(r * .42)} ${f(r * .13)} ${f(r * .2)}`, sp.skin, 2.6, TP.ink);
  if (o.mouth === 'o') s += ell(0, r * .68, r * .2, r * .2, TP.ink, 0, 'none');
  else s += (sp.beard ? ell(0, r * .66, r * .32, r * .12, sp.skin, 0, 'none') : '') + ln(-r * .24, r * .66, r * .24, r * .66, TP.ink, 2.6);
  if (o.shout) s += `<g class="${o.shout}">${ell(0, r * .68, r * .24, r * .24, TP.ink, 0, 'none')}</g>`;
  // what is on the head
  if (sp.hat === 'iron') s += tpShape(`M${f(-r * 1.08)} ${f(-r * .36)} C${f(-r * .98)} ${f(-r * 1.6)} ${f(r * .98)} ${f(-r * 1.6)} ${f(r * 1.08)} ${f(-r * .36)}Z`, 'snow1', 'c', 3) + tpLine(`M0 ${f(-r * 1.26)} L0 ${f(-r * .4)}`, 2);
  if (sp.hat === 'cloth') s += tpShape(`M${f(-r * 1.1)} ${f(r * .2)} C${f(-r * 1.3)} ${f(-r * 1.54)} ${f(r * 1.3)} ${f(-r * 1.54)} ${f(r * 1.1)} ${f(r * .2)} C${f(r * .86)} ${f(-r * .6)} ${f(-r * .86)} ${f(-r * .6)} ${f(-r * 1.1)} ${f(r * .2)}Z`, sp.hatDye, 'c', 3);
  if (sp.hat === 'straw') s += tpShape(`M${f(-r * .8)} ${f(-r * .5)} C${f(-r * .8)} ${f(-r * 1.5)} ${f(r * .8)} ${f(-r * 1.5)} ${f(r * .8)} ${f(-r * .5)}Z`, 'weld1', 'a', 3) + tpShape(`M${f(-r * 1.6)} ${f(-r * .4)} Q0 ${f(-r * .84)} ${f(r * 1.6)} ${f(-r * .4)} Q0 ${f(-r * .16)} ${f(-r * 1.6)} ${f(-r * .4)}Z`, 'weld1', 'c', 3);
  if (sp.hat === 'pot') s += pth(`M${f(r)} ${f(-r * .8)} C${f(r * 1.7)} ${f(-r * .9)} ${f(r * 1.7)} ${f(-r * .3)} ${f(r)} ${f(-r * .44)}`, 'none', 4, TP.ink) + tpShape(`M${f(-r * 1.04)} ${f(-r * .36)} L${f(-r * .96)} ${f(-r * 1.4)} Q0 ${f(-r * 1.6)} ${f(r * .96)} ${f(-r * 1.4)} L${f(r * 1.04)} ${f(-r * .36)}Z`, 'slate', 'c', 3) + tpShape(`M${f(-r * 1.16)} ${f(-r * .28)} L${f(-r * 1.16)} ${f(-r * .5)} L${f(r * 1.16)} ${f(-r * .5)} L${f(r * 1.16)} ${f(-r * .28)}Z`, 'slate1', 'a', 2.4);
  if (sp.crown === 'towers') {
    // the second king's crown of little towers, from the front
    s += tpShape(`M${f(-r * .96)} ${f(-r * .5)} L${f(-r * .92)} ${f(-r * .96)} L${f(r * .92)} ${f(-r * .96)} L${f(r * .96)} ${f(-r * .5)}Z`, 'snow1', 'c', 3);
    for (const px of [-.68, 0, .68]) {
      const x = r * px, y = -r * .94, w = r * .22, h = r * .52, n = r * .07;
      s += tpShape(`M${f(x - w)} ${f(y)} L${f(x - w)} ${f(y - h)} L${f(x - n)} ${f(y - h)} L${f(x - n)} ${f(y - h + 3)} L${f(x + n)} ${f(y - h + 3)} L${f(x + n)} ${f(y - h)} L${f(x + w)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, 'snow1', 'c', 2.4);
    }
  }
  // snow that has settled, because nobody has moved
  if (o.snow) {
    const y = sp.crown ? -r * 1.44 : sp.hat === 'pot' ? -r * 1.42 : -r * 1.12, w = sp.crown ? .24 : .62;
    s += tpShape(`M${f(-r * w)} ${f(y + 3)} Q0 ${f(y - r * .5)} ${f(r * w)} ${f(y + 3)} Q0 ${f(y + r * .1)} ${f(-r * w)} ${f(y + 3)}Z`, 'snow', 'a', 2);
  }
  return s;
}
// Someone standing straight, seen from the front, feet at (0,0): legs, tunic,
// arms and head, the same sizes as tpPerson. o.snow: snow on the shoulders.
function tpFrontTrain5(sp, o = {}) {
  const H = sp.H, r = H * .11, sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27;
  let s = '';
  for (const m of [-1, 1]) s += tpLimb(`M${m * 11} ${f(hy - 6)} L${m * 12} -8`, 12, sp.hose) + ell(m * 14, -4, 10, 6.5, TP.walnut[0], 2.6, TP.ink);
  for (const m of [-1, 1]) s += tpLimb(`M${m * 19} ${f(sy + 10)} L${m * 31} ${f(sy + 46)} L${m * 30} ${f(sy + 70)}`, 11, sp.tunic) + circ(m * 30, sy + 74, 6.5, sp.skin, 2.6, TP.ink);
  s += tpShape(`M-20 ${f(sy)} Q-22 ${f(wy)} -31 ${f(hy)} L31 ${f(hy)} Q22 ${f(wy)} 20 ${f(sy)} Q0 ${f(sy - 9)} -20 ${f(sy)}Z`, sp.tunic, sp.k || 'a');
  if (sp.trim) s += tpShape(`M-30 ${f(hy - 9)} L30 ${f(hy - 9)} L31 ${f(hy)} L-31 ${f(hy)}Z`, sp.trim, 'c', 2.6);
  s += tpShape(`M-23 ${f(wy - 4)} L23 ${f(wy - 4)} L24 ${f(wy + 4)} L-24 ${f(wy + 4)}Z`, 'walnut', 'c', 2.4);
  if (o.snow) for (const m of [-1, 1]) s += pth(`M${m * 10} ${f(sy - 1)} Q${m * 20} ${f(sy - 9)} ${m * 27} ${f(sy + 7)} Q${m * 18} ${f(sy + 3)} ${m * 10} ${f(sy - 1)}Z`, TP.snow[0], 2, TP.ink);
  return s + g(`translate(0,${f(-H + r)})`, tpFaceTrain5(sp, r, o));
}
// A round wooden shield, its middle at (0,0), painted one of six ways.
const TP_SHIELDS_Train5 = [['madder', 'weld1', 'wheel'], ['woad', 'oat', 'half'], ['weld', 'madder', 'ring'], ['sage', 'oat', 'wheel'], ['madder1', 'woad', 'half'], ['oat', 'sage', 'ring']];
function tpShieldTrain5(i, r = 46) {
  const [a, b, kind] = TP_SHIELDS_Train5[i % TP_SHIELDS_Train5.length], ring = q => `M${-q} 0 A${q} ${q} 0 1 1 ${q} 0 A${q} ${q} 0 1 1 ${-q} 0Z`;
  const k = r * .88, wedge = t => `M0 0 L${f(k * Math.cos(t))} ${f(k * Math.sin(t))} A${f(k)} ${f(k)} 0 0 1 ${f(k * Math.cos(t + Math.PI / 4))} ${f(k * Math.sin(t + Math.PI / 4))}Z`;
  let s = tpShape(ring(r), 'walnut1', 'c', 3.6) + tpShape(ring(k), a, 'a', 2);
  if (kind === 'wheel') for (let j = 0; j < 4; j++) s += tpShape(wedge(j * Math.PI / 2), b, 'c', 1.8);
  if (kind === 'half') s += tpShape(`M0 ${f(-k)} A${f(k)} ${f(k)} 0 0 1 0 ${f(k)}Z`, b, 'c', 2);
  if (kind === 'ring') s += tpShape(ring(r * .66), b, 'c', 2) + tpShape(ring(r * .44), a, 'a', 2);
  return s + circ(0, 0, r * .24, tpFill('snow1', 'c'), 3, TP.ink);
}
// The king's own shield: madder, with one of his towers on it.
function tpKingShieldTrain5(r = 50) {
  const ring = q => `M${-q} 0 A${q} ${q} 0 1 1 ${q} 0 A${q} ${q} 0 1 1 ${-q} 0Z`;
  return tpShape(ring(r), 'weld', 'c', 3.6) + tpShape(ring(r * .84), 'madder', 'a', 2.4) +
    tpShape('M-17 25 L-14 -10 L-19 -10 L-19 -25 L-9 -25 L-9 -18 L-4 -18 L-4 -25 L4 -25 L4 -18 L9 -18 L9 -25 L19 -25 L19 -10 L14 -10 L17 25Z', 'snow1', 'c', 2.8) +
    tpShape('M-6 25 L-6 10 Q0 2 6 10 L6 25Z', 'walnut', 'c', 2);
}
// A spear standing on its end, foot at (0,0), h tall. o.turnip: its point
// pushed into a turnip, so that nobody gets hurt while they practise.
function tpSpearTrain5(h, turnip) {
  let s = tpLimb(`M0 0 L0 ${-h + 24}`, 4, 'walnut1');
  if (!turnip) return s + tpShape(`M-7 ${-h + 26} L-8 ${-h + 16} L0 ${-h} L8 ${-h + 16} L7 ${-h + 26}Z`, 'snow1', 'c', 2.4);
  for (const a of [-26, 0, 26]) s += g(`translate(0,${-h + 8}) rotate(${a})`, tpShape('M-3 0 Q-8 -16 0 -22 Q8 -16 3 0Z', 'sage', 'b', 2));
  return s + tpShape(`M-4 ${-h + 38} C-20 ${-h + 32} -20 ${-h + 6} 0 ${-h + 6} C20 ${-h + 6} 20 ${-h + 32} 4 ${-h + 38}Z`, 'snow', 'a', 2.6) + pth(`M-14 ${-h + 17} C-10 ${-h + 4} 10 ${-h + 4} 14 ${-h + 17} Q0 ${-h + 22} -14 ${-h + 17}Z`, tpFill('madder1', 'c'), 0, 'none');
}
// A row of them, shoulder to shoulder: xs, where each stands, all on one
// level (gy). Everyone's shield is on the left arm (our right), so it covers
// half of the next one along. o.king: the x where the king stands.
function tpRowTrain5(xs, gy, o = {}) {
  let spears = '', bodies = '', shields = '';
  xs.forEach((x, i) => {
    const king = x === o.king, n = i + (o.first || 0);
    const sp = king ? Object.assign({}, TP_KING2, { hat: null }) : TP_LINE_Train5[n % TP_LINE_Train5.length];
    if (!king && x > 34) spears += tpAt(x - 32, gy - 6, tpSpearTrain5(o.spear || 276, o.turnip));
    bodies += tpAt(x, gy, tpFrontTrain5(sp, { snow: o.snow, shout: o.shout, pupils: o.pupils && o.pupils(i) }));
    shields += tpAt(x + 17, gy - 92, king ? tpKingShieldTrain5() : tpShieldTrain5(n));
  });
  return spears + bodies + `<g class="${o.shieldClass || 'shieldsLine5'}">${shields}</g>`;
}

/* ---------- page 10: Train5 ---------- */
// “But a wall is only as strong as the people who stand on it. So the farmers trained with spear and shield and bow, until they were as fierce as they were hard-working.”

// An arrow pointing right, its point at (0,0), 76 long.
function tpArrowTrain5() {
  return tpLimb('M-72 0 L-8 0', 2.4, 'walnut1') + tpShape('M-12 -5 L0 0 L-12 5Z', 'snow1', 'c', 2) + tpShape('M-76 -7 L-60 -7 L-54 0 L-60 7 L-76 7 L-70 0Z', 'madder', 'c', 1.8);
}

/* ---------- page 12: Whoop5 ---------- */
// “The next winter, the raiders came whooping down from the hills, every one running his own way.”

// More raiders, so there are enough for a muddle.
const TP_MORE_Whoop5 = [
  { H: 190, skin: TP_SKIN[2], hair: 'walnut', hairStyle: 'shaggy', tunic: 'weld1', k: 'b', hose: 'walnut', fur: 'oat1', thin: true, ragged: true },
  { H: 200, skin: TP_SKIN[0], hair: 'weld', hairStyle: 'shaggy', beard: 'short', tunic: 'madder1', k: 'a', hose: 'walnut1', fur: 'walnut', thin: true, ragged: true },
  { H: 182, skin: TP_SKIN[1], hair: 'walnut1', hairStyle: 'shaggy', tunic: 'woad1', k: 'b', hose: 'walnut', fur: 'walnut1', thin: true, ragged: true }
];
// Footprints along a curly path through the points: one raider's muddle.
function tpTracksWhoop5(pts, gap = 20) {
  let s = '', left = 0, side = 1, last = null;
  for (let i = 0; i < pts.length - 1; i++) {
    const p = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    for (let t = 0; t < 1; t += .02) {
      const q = [0, 1].map(j => .5 * (2 * p[1][j] + (p[2][j] - p[0][j]) * t + (2 * p[0][j] - 5 * p[1][j] + 4 * p[2][j] - p[3][j]) * t * t + (3 * p[1][j] - p[0][j] - 3 * p[2][j] + p[3][j]) * t * t * t));
      if (last) {
        const dx = q[0] - last[0], dy = q[1] - last[1], l = Math.hypot(dx, dy) || 1;
        left += l;
        if (left > gap) {
          left = 0; side = -side;
          const x = q[0] - dy / l * 6 * side, y = q[1] + dx / l * 6 * side;
          s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="6" ry="4" transform="rotate(${f(Math.atan2(dy, dx) * 180 / Math.PI)} ${f(x)} ${f(y)})" fill="#8d9ba8"/>`;
        }
      }
      last = q;
    }
  }
  return s;
}
// A raider running flat out, arms anyhow, club in the air.
function tpRunnerWhoop5(sp, o = {}) {
  return tpPosedTrain5(sp, Object.assign({ stride: 1.7, lean: 16, eyes: 'big', mouth: 'o', tiptoe: true, far: [-24, 26, -44, 6], near: [26, -8, 38, -46], nearItem: tpClubTrain5(24), hat: tpFurHatTrain5(sp.fur === 'walnut1' ? 'walnut' : 'walnut1') }, o));
}
// A raider sitting on his bottom, legs out in front and arms in the air: the
// top of him as tpPerson draws him, down to the hem, and legs of his own.
// The seat of his tunic is at (0,0).
function tpSlidingWhoop5(sp) {
  const hy = -sp.H * .27;
  let s = '';
  for (const [x0, y0, x1, y1, a] of [[0, -12, 62, -30, -76], [4, -4, 72, -10, -82]]) s += tpLimb(`M${x0} ${y0} L${x1} ${y1}`, 12, sp.hose) + ell(x1 + 4, y1 - 8, 14, 7, TP.walnut[0], 2.6, TP.ink, { transform: `rotate(${a} ${x1 + 4} ${y1 - 8})` });
  return s + `<clipPath id="seatWhoop5"><rect x="-90" y="-300" width="200" height="${f(300 + hy + 7)}"/></clipPath>` +
    g(`rotate(-14) translate(0,${f(-hy - 4)})`, `<g clip-path="url(#seatWhoop5)">${tpPosedTrain5(sp, { eyes: 'big', mouth: 'o', far: [-14, -20, -30, -54], near: [24, -18, 34, -54], hat: tpFurHatTrain5() })}</g>`);
}
function pWhoop5() {
  let s = tpGround();
  s += g('rotate(-9 230 130)', tpCloud(230, 128, 200)) + g('rotate(11 1010 130)', tpCloud(990, 124, 190));
  // the hills, all at a slant
  s += tpHills([[-20, 270], [130, 196], [330, 268], [540, 176], [730, 270], [930, 190], [1220, 292]], 'snow1', 'a', 0, 121);
  s += tpCottage(132, 214, { snow: true, poor: true, k: .44 }) + tpCottage(930, 206, { snow: true, poor: true, k: .44, flip: true });
  s += tpHills([[-20, 640], [260, 560], [520, 466], [780, 396], [1000, 330], [1220, 246]], 'snow', 'b', 0, 122);
  s += tpHills([[-20, 338], [150, 402], [330, 474], [520, 566], [720, 632], [940, 664], [1220, 690]], 'snow1', 'a', 0, 123);
  // snow on the wind, slanting every way
  const r = rng(124);
  let wind = '';
  for (let i = 0; i < 26; i++) { const x = r() * 1180, y = 70 + r() * 300, l = 14 + r() * 16, m = r() < .5 ? 1 : -1; wind += `M${f(x)} ${f(y)} l${f(l)} ${f(l * .7 * m)} `; }
  s += pth(wind, 'none', 3, TP.snow[0]) + tpSnowKnots(125, 0, 1200, 64, 380, 34, 4);
  // everybody's footprints, in one great scribble
  s += tpTracksWhoop5([[1160, 300], [1000, 420], [860, 380], [800, 500], [920, 540], [980, 440], [860, 440], [700, 480]]);
  s += tpTracksWhoop5([[20, 380], [150, 480], [330, 600], [250, 690], [120, 620], [210, 520], [360, 560], [470, 690], [620, 700], [660, 640]]);
  s += tpTracksWhoop5([[330, 500], [450, 600], [380, 710], [560, 720], [720, 690], [820, 720], [960, 700], [1000, 726], [1100, 712]]);
  // two far away on the ridge, running opposite ways
  s += tpAt(596, 208, tpRunnerWhoop5(TP_RAIDERS[3], { lean: 22 }), -1, .42) + tpAt(676, 244, tpRunnerWhoop5(TP_MORE_Whoop5[0]), 1, .42);
  // one going entirely the wrong way, back up the hill
  const whoop = (x, y, w, inner) => `<g data-tap="whoopWhoop5" data-px="${x}" data-py="${y}">${circ(x, y + w, w, 'transparent', 0, 'none')}<g class="runWhoop5">${inner}</g></g>`;
  s += whoop(170, 268, 76, tpAt(182, 420, tpRunnerWhoop5(TP_RAIDERS[2], { lean: 24, nearItem: tpClubTrain5(-30) }), -1, .74));
  // one who has rolled himself into a snowball
  const bx = 392, by = 432, limb = (d, dye, end) => tpLimb(d, 10, dye) + end;
  s += `<g data-tap="rollWhoop5" data-px="${bx}" data-py="${by - 80}"><g class="ballWhoop5">` +
    limb(`M${bx - 30} ${by - 40} L${bx - 60} ${by - 78}`, 'walnut1', ell(bx - 66, by - 84, 14, 8, TP.walnut[0], 2.6, TP.ink, { transform: `rotate(-60 ${bx - 66} ${by - 84})` })) +
    limb(`M${bx - 44} ${by + 16} L${bx - 84} ${by + 2}`, 'walnut1', ell(bx - 88, by - 2, 14, 8, TP.walnut[0], 2.6, TP.ink, { transform: `rotate(74 ${bx - 88} ${by - 2})` })) +
    limb(`M${bx + 40} ${by - 30} L${bx + 78} ${by - 58}`, 'sage1', circ(bx + 82, by - 62, 7, TP_SKIN[0], 2.6, TP.ink)) +
    limb(`M${bx + 30} ${by + 44} L${bx + 54} ${by + 78}`, 'sage1', circ(bx + 57, by + 83, 7, TP_SKIN[0], 2.6, TP.ink)) +
    circ(bx, by, 60, tpFill('snow', 'b'), 3.6, TP.ink) + pth(`M${bx - 40} ${by + 6} A40 40 0 0 0 ${bx + 2} ${by + 42} M${bx - 22} ${by + 2} A22 22 0 0 0 ${bx} ${by + 22}`, 'none', 2.6, '#a9b4bd') +
    g(`translate(${bx + 22},${by - 18}) rotate(38) scale(1.05)`, tpHead(TP_RAIDERS[1], 0, 0, 20, { eyes: 'big', mouth: 'o' })) + '</g></g>';
  // one tripping over his own club
  s += whoop(770, 300, 70, tpAt(706, 458, tpPosedTrain5(TP_RAIDERS[4], { lean: 62, stride: 2, tiptoe: true, eyes: 'big', mouth: 'o', far: [20, -8, 40, -40], near: [30, 14, 50, -18] }), 1, .76) + tpAt(742, 460, tpClubTrain5(74), 1, .76) + g('translate(872,330) rotate(34)', tpFurHatTrain5('walnut')));
  // one running with his own sack over his head
  const blind = TP_MORE_Whoop5[1], br = blind.H * .11;
  s += whoop(1010, 292, 72, tpAt(1020, 456, tpPosedTrain5(blind, { stride: 1.5, lean: 8, far: [24, 22, 58, 14], near: [28, 26, 60, 30] }) +
    g(`rotate(8) translate(2,${f(-blind.H + br)})`, tpShape('M-27 40 C-34 0 -28 -34 -12 -40 L18 -40 C32 -30 34 6 27 40 Q0 32 -27 40Z', 'oat1', 'c', 3) + tpLine('M-14 -20 Q-20 6 -14 28 M14 -22 Q20 4 15 28', 2)), -1, .78));
  // two about to run into each other
  s += `<g data-tap="oofWhoop5" data-px="190" data-py="500">${rct(40, 520, 300, 210, 'transparent', 0, 'none')}<g class="bumpLWhoop5">${tpAt(104, 716, tpRunnerWhoop5(TP_RAIDERS[0], { lean: 8, nearItem: tpClubTrain5(-24), near: [-12, -14, -26, -50] }), 1, .84)}</g><g class="bumpRWhoop5">${tpAt(292, 720, tpRunnerWhoop5(TP_MORE_Whoop5[2], { lean: 10, near: [-12, -14, -26, -50], nearItem: tpClubTrain5(-30) }), -1, .84)}</g><g class="starsWhoop5">${tpBonk(196, 566) + tpBonk(180, 590)}</g></g>`;
  // the loudest, right in the middle
  s += whoop(556, 452, 100, tpAt(540, 722, tpRunnerWhoop5(TP_MORE_Whoop5[0], { lean: 12, far: [-14, -20, -34, -54], near: [26, -14, 34, -56], nearItem: tpClubTrain5(38) }), 1, 1));
  // one sliding down on his bottom
  s += pth('M640 648 Q740 682 842 706 L838 718 Q730 694 634 660Z', '#c3cdd4', 2, '#8d9ba8');
  s += `<g data-tap="wheeWhoop5" data-px="830" data-py="520">${rct(744, 540, 180, 180, 'transparent', 0, 'none')}<g class="slideWhoop5">${tpAt(846, 726, tpSlidingWhoop5(TP_RAIDERS[3]), 1, .92)}</g></g>`;
  // and one head first in a snowdrift, with only his legs to be seen
  s += `<g data-tap="mmfWhoop5" data-px="1090" data-py="520">${rct(1010, 520, 170, 200, 'transparent', 0, 'none')}<g class="kickWhoop5">` +
    tpLimb('M1078 664 Q1056 610 1062 572', 13, 'oat1') + ell(1052, 566, 15, 8, TP.walnut[0], 2.6, TP.ink, { transform: 'rotate(18 1052 566)' }) +
    tpLimb('M1098 664 Q1132 624 1118 586', 13, 'oat1') + ell(1126, 578, 15, 8, TP.walnut[0], 2.6, TP.ink, { transform: 'rotate(-34 1126 578)' }) +
    tpShape('M1060 690 L1066 642 L1078 650 L1088 640 L1098 650 L1110 640 L1118 690Z', 'woad1', 'a', 3) + '</g>' +
    pth('M990 730 C1006 676 1050 660 1076 672 C1100 658 1160 672 1186 730Z', tpFill('snow', 'b'), 0, 'none') + tpLine('M990 730 C1006 676 1050 660 1076 672 C1100 658 1160 672 1186 730', 3) + g('translate(1020,716) rotate(-24)', tpFurHatTrain5('walnut')) + '</g>';
  // the robin, keeping well out of it on a bare bush
  s += tpBareBush(1172, 420, 1) + tpRobin(1160, 346, .8, true);
  return s + tpBorder('stones', tpSunAt(6.4));
}
function tapWhoopWhoop5(c) {
  c.once(c.el.querySelector('.runWhoop5'), 'circlingWhoop5', 1700);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'whoop!', 44);
}
function tapOofWhoop5(c) {
  c.once(c.el, 'bumpingWhoop5', 1700);
  c.pop(196, 500, 'oof!', 48, 420);
}
function tapRollWhoop5(c) {
  c.once(c.el.querySelector('.ballWhoop5'), 'rollingWhoop5', 1900);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 20, 'whoa-oa-oa!', 34);
}
function tapWheeWhoop5(c) {
  c.once(c.el.querySelector('.slideWhoop5'), 'slidingWhoop5', 1900);
  c.pop(860, 530, 'wheeee!', 40);
}
function tapMmfWhoop5(c) {
  c.once(c.el.querySelector('.kickWhoop5'), 'kickingWhoop5', 1300);
  c.pop(1090, 540, 'mmf!', 36);
}

const ROBIN_Whoop5 = null;
const TAPS_Whoop5 = { whoopWhoop5: tapWhoopWhoop5, oofWhoop5: tapOofWhoop5, rollWhoop5: tapRollWhoop5, wheeWhoop5: tapWheeWhoop5, mmfWhoop5: tapMmfWhoop5 };

/* ---------- page 13: Line5 ---------- */
// “But there stood the farmers, shoulder to shoulder and shield to shield, with the king in the middle. Not one of them moved.”

// One long level line right across the picture and off both edges.
const LINE_XS_Line5 = [-48, 24, 96, 168, 240, 312, 384, 456, 528, 604, 684, 756, 828, 900, 972, 1044, 1116, 1188];
function pLine5() {
  let s = tpGround();
  // flat snow to a level horizon, and nothing else
  s += pth('M0 520 H1200 V742 H0Z', tpFill('snow1', 'c'), 0, 'none') + tpLine('M0 520 H1200', 3.6);
  // the lion, behind his king
  const lion = eyes => tpAt(604, 692, tpLion({ pose: 'sit', eyes, mouth: 'calm' }));
  s += `<g data-tap="lionLine5"><g class="awakeLine5">${lion('open')}</g><g class="blinkLine5">${lion('shut')}</g></g>`;
  // the line. One farmer has eyes of his own, for the snowflake
  const nose = 3;
  s += `<g data-tap="lineLine5">${tpRowTrain5(LINE_XS_Line5, 698, { king: 604, snow: true, first: 5, pupils: i => i === nose ? 'pupilLine5 crossLine5' : 'pupilLine5' })}</g>`;
  // the snow in front, not a footprint in it, heaped a little over their feet
  s += pth('M0 696 H1200 V742 H0Z', tpFill('snow', 'c'), 0, 'none') + tpLine('M0 696 H1200', 3);
  // a few flakes hanging in the still air, in level rows
  for (const [x, y] of [[90, 150], [330, 150], [890, 150], [1130, 150], [210, 250], [1010, 250], [90, 350], [1130, 350]]) s += circ(x, y, 5, TP.snow[0], 1.8, TP.inkLight);
  // and one big one, about to land on somebody's nose
  let flake = '';
  for (let k = 0; k < 6; k++) flake += g(`rotate(${k * 60})`, pth('M0 0 V-19 M0 -11 L-6 -17 M0 -11 L6 -17', 'none', 7, TP.ink) + pth('M0 0 V-19 M0 -11 L-6 -17 M0 -11 L6 -17', 'none', 3.6, TP.snow[0]));
  s += `<g data-tap="flakeLine5" data-px="168" data-py="380">${circ(168, 370, 56, 'transparent', 0, 'none')}<g class="flakeLine5">${g('translate(168,370)', flake)}</g></g>`;
  // the robin, in the line too, as still as anybody
  s += tpRobin(646, 703, .9, false);
  return s + tpBorder('stones', tpSunAt(6.6));
}
function tapLineLine5(c) {
  c.once(c.el, 'glancingLine5', 2400);
}
function tapFlakeLine5(c) {
  c.once(c.svg, 'landingLine5', 3600);
  c.pop(168, 430, '…', 50, 1500);
}
function tapLionLine5(c) {
  c.once(c.el, 'blinkingLine5', 900);
}

// Beside page 13: a shield is on the left arm, so half of it covers you and
// half covers the friend beside you. Take one person out, and there is a gap.
function vLine5() {
  let s = vigSheet('Each Shield Guards a Friend', 113, 30);
  const cols = ['#c9635a', '#7da2c5', '#e0c068', '#a6b97c', '#c08a5a'], step = 78;
  const row = (y, out, hot) => {
    let b = '', sh = '';
    for (let i = 0; i < 5; i++) {
      if (i === out) continue;
      const x = 130 + i * step;
      // a person from the front, in ink
      b += pth(`M${x - 11} ${y - 40} V${y - 3} M${x + 11} ${y - 40} V${y - 3}`, 'none', 5, SEPIA);
      b += pth(`M${x - 24} ${y - 96} Q${x} ${y - 106} ${x + 24} ${y - 96} L${x + 28} ${y - 34} H${x - 28}Z`, '#e6d3a8', 1.8, SEPIA) + circ(x, y - 116, 16, '#e8c9a0', 1.8, SEPIA) + circ(x - 6, y - 117, 1.8, SEPIA, 0, 'none') + circ(x + 6, y - 117, 1.8, SEPIA, 0, 'none') + pth(`M${x - 17} ${y - 121} Q${x} ${y - 148} ${x + 17} ${y - 121}Z`, '#b8bec4', 1.6, SEPIA);
      const cx = x + step / 2 - 4, cy = y - 62;
      sh += circ(cx, cy, 43, cols[i], i === hot ? 4 : 2, i === hot ? '#9e2b2f' : SEPIA) + circ(cx, cy, 36, 'none', 1.2, SEPIA) + circ(cx, cy, 9, '#b8bec4', 1.6, SEPIA);
    }
    return b + sh;
  };
  s += ln(60, 228, 540, 228, SEPIA, 1.8) + row(228, -1, 1);
  // one shield, and the two people it covers
  const bx = 130 + step + step / 2 - 4;
  s += pth(`M${bx - 44} 236 V246 H${bx - 3} V236 M${bx + 3} 236 V246 H${bx + 44} V236`, 'none', 2.6, '#9e2b2f');
  s += note(bx - 14, 272, 'half for me', 25, 'end') + note(bx + 12, 272, 'half for my friend', 25);
  s += ln(60, 426, 540, 426, SEPIA, 1.8) + row(426, 2, -1);
  // the gap: the friend's place, empty, and nobody covering the next one
  const gx = 130 + 2 * step;
  s += pth(`M${gx + 22} 312 V372`, 'none', 5, '#9e2b2f') + pth(`M${gx + 8} 368 L${gx + 22} 394 L${gx + 36} 368Z`, '#9e2b2f', 1.4, SEPIA);
  s += note(300, 462, 'One missing: a gap!', 28, 'middle');
  return s;
}
const ROBIN_Line5 = null;
const TAPS_Line5 = { lineLine5: tapLineLine5, flakeLine5: tapFlakeLine5, lionLine5: tapLionLine5 };
const NOTE_Line5 = 'Tapestry: the opposite of the page before. One long, level, perfectly still line of farmers across flat snow and off both edges of the picture, looking straight at us, their round shields overlapping and their spears upright and even. They have stood so still that snow has settled on their hats and shoulders, and there is not a footprint in front of them. The second king stands in the middle with them, a tower on his shield, and behind him sits his lion, huge and calm. The robin stands in line too. Tap the line: only their eyes move. Tap the big snowflake: it lands on a farmer’s nose, her eyes cross, and she doesn’t twitch. Tap the lion: he blinks, slowly. Beside it, a row of shields from the front: each one covers half of the person holding it and half of the friend beside them; with one person missing, there is a gap.';

/* ---------- page 14: Fell5 ---------- */
// “The raiders slowed. They stopped. One by one, they put down their clubs. And they fell into line.”

function pFell5() {
  let s = tpGround();
  // the same flat snow, the same level horizon as the page before
  s += pth('M0 520 H1200 V742 H0Z', tpFill('snow1', 'c'), 0, 'none') + tpLine('M0 520 H1200', 3.6);
  // the way they came: a scribble of footprints that turns into a straight line
  s += tpTracksWhoop5([[20, 534], [150, 580], [90, 640], [30, 580], [160, 546], [240, 600], [170, 660], [60, 690], [180, 716], [330, 712], [470, 712], [610, 712]], 22);
  // the lion, calm; then, tapped, a great yawn
  const lx = 926, lion = (cls, o) => `<g class="${cls}">${tpAt(lx, 692, tpLion(Object.assign({ pose: 'sit', eyes: 'open', mouth: 'calm' }, o)))}</g>`;
  s += `<g data-tap="yawnFell5">${lion('calmFell5', {})}${lion('yawnFell5', { eyes: 'shut', mouth: 'yawn' })}</g>`;
  s += `<g class="puffFell5">${pth('M700 330 C620 300 560 350 480 320 M690 372 C600 350 540 400 430 366 M700 412 C620 400 560 446 460 420', 'none', 9, TP.ink) + pth('M700 330 C620 300 560 350 480 320 M690 372 C600 350 540 400 430 366 M700 412 C620 400 560 446 460 420', 'none', 4.5, TP.snow[0])}</g>`;
  // the farmers, exactly as they were
  s += tpRowTrain5([774, 846, 926, 1006, 1078, 1150, 1222], 698, { king: lx, snow: true, first: 6 });
  // the clubs, put down in a tidy heap
  for (const [x, y, a] of [[618, 690, 82], [628, 692, 98], [622, 672, 86], [634, 674, 94], [626, 655, 90]]) s += tpAt(x + (a > 90 ? 40 : -34), y, tpClubTrain5(a > 90 ? -88 : 88), 1, .9);
  // the raiders, one behind another on the very same level: the first putting
  // his club down, each of the others looking a little higher up the lion
  const queue = [TP_RAIDERS[0], TP_RAIDERS[3], TP_RAIDERS[2], TP_MORE_Whoop5[0], TP_RAIDERS[4], TP_RAIDERS[1]];
  const hats = ['walnut', 'walnut1', 'walnut', 'walnut1', 'walnut1', 'walnut1'];
  queue.forEach((sp, i) => {
    const x = 546 - i * 78, first = i === 0;
    const hat = `<g class="hatFell5" style="animation-delay:${i * 70}ms">${g('translate(14,2) rotate(12) scale(.82)', tpFurHatTrain5(hats[i]))}</g>`;
    const o = first ? { arms: 'down', bend: 20, eyes: 'open', mouth: 'line', near: [26, 34, 48, 58], nearItem: tpClubTrain5(100), far: [-10, 40, -14, 70], farItem: hat, stride: .5 }
      : { eyes: 'big', mouth: i % 2 ? 'o' : 'line', far: [12, 38, 22, 50], near: [14, 42, 24, 55], nearItem: hat, head: [0, 0, -12, -20, -27, -33][i], stride: .15 };
    s += `<g class="raiderFell5">${tpAt(x, 698, tpPosedTrain5(sp, o))}</g>`;
  });
  // the last one, not quite in line yet, his club still behind his back
  s += `<g data-tap="sorryFell5" data-px="96" data-py="470">${rct(4, 500, 112, 230, 'transparent', 0, 'none')}<g class="lastFell5">${tpAt(52, 726, tpPosedTrain5(TP_MORE_Whoop5[2], { eyes: 'big', mouth: 'sad', far: [-16, 38, -20, 66], farItem: tpClubTrain5(-150), near: [16, 42, 32, 56], nearItem: g('translate(2,4) rotate(8) scale(.95)', tpFurHatTrain5('walnut')), head: -10, stride: .3 }))}</g></g>`;
  for (const [x, y] of [[90, 150], [330, 150], [570, 150], [210, 250], [450, 250], [90, 350], [330, 350]]) s += circ(x, y, 5, TP.snow[0], 1.8, TP.inkLight);
  // the robin, on the heap of clubs
  s += tpRobin(636, 620, .8, true);
  return s + tpBorder('stones', tpSunAt(6.8));
}
function tapYawnFell5(c) {
  c.once(c.svg, 'yawningFell5', 3000);
  c.pop(590, 250, 'yaaaaawn…', 52);
}
function tapSorryFell5(c) {
  c.once(c.el.querySelector('.lastFell5'), 'shufflingFell5', 3000);
  c.pop(100, 480, 'sorry…', 36, 700);
}

const ROBIN_Fell5 = null;
const TAPS_Fell5 = { yawnFell5: tapYawnFell5, sorryFell5: tapSorryFell5 };

/* ---------- page 16: Promise5 ---------- */
// “‘Keep the peace,’ said the king, ‘and these walls will guard you too.’ And the king kept the rules as well, for a promise only works if everyone keeps it.”

const ROBIN_Promise5 = null;
