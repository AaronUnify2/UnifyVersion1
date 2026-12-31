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

// An archer, facing right: drawn (the string pulled back to her cheek) or
// just after letting go. Feet at (0,0).
function tpArcherTrain5(sp, drawn, o = {}) {
  const r = sp.H * .11, sy = -sp.H + r * 2 + 3, bx = 64, by = sy + 2, hx = r * 1.02, hy = by;
  const tip = drawn ? [bx - 26, 74] : [bx - 12, 82];
  const bow = `M${tip[0]} ${f(by - tip[1])} Q${bx + 14} ${f(by - 44)} ${bx} ${f(by)} Q${bx + 14} ${f(by + 44)} ${tip[0]} ${f(by + tip[1])}`;
  const string = drawn ? `M${tip[0]} ${f(by - tip[1])} L${f(hx)} ${f(hy)} L${tip[0]} ${f(by + tip[1])}` : `M${tip[0]} ${f(by - tip[1])} L${tip[0]} ${f(by + tip[1])}`;
  let s = tpPosedTrain5(sp, Object.assign({ stride: 1.1, far: [34, 6, bx, 2], near: drawn ? [-22, 6, hx, 2] : [-24, 0, -4, -8] }, o));
  s = tpLimb(bow, 5, 'walnut1') + pth(string, 'none', 2.4, TP.ink) + s;
  // over the body again: the bow in the hand, the string and the arrow
  s += tpLimb(`M${bx} ${f(by - 16)} L${bx} ${f(by + 16)}`, 5, 'walnut') + circ(bx, by, 6.5, sp.skin, 2.6, TP.ink);
  if (drawn) s += pth(string, 'none', 2, TP.ink) + g(`translate(${f(hx + 74)},${f(hy)})`, tpArrowTrain5()) + circ(hx, hy, 6.5, sp.skin, 2.6, TP.ink);
  return s;
}
// An arrow pointing right, its point at (0,0), 76 long.
function tpArrowTrain5() {
  return tpLimb('M-72 0 L-8 0', 2.4, 'walnut1') + tpShape('M-12 -5 L0 0 L-12 5Z', 'snow1', 'c', 2) + tpShape('M-76 -7 L-60 -7 L-54 0 L-60 7 L-76 7 L-70 0Z', 'madder', 'c', 1.8);
}
// The farmers' smallest: a girl with a pot lid for a shield and a wooden
// spoon for a spear, half a beat behind the rest.
const TP_KID_Train5 = { H: 128, skin: TP_SKIN[1], hair: 'weld', tunic: 'madder1', k: 'b', hose: 'walnut1' };

function pTrain5() {
  let s = tpGround();
  s += tpCloud(330, 122, 170, 'snow') + tpCloud(930, 108, 140, 'snow');
  s += tpHills([[-20, 300], [200, 262], [440, 286], [700, 250], [960, 276], [1220, 246]], 'sage1', 'a', 10, 101);
  // the walls they are learning to stand on, and the cottages inside
  for (const [x, flip] of [[190, false], [330, true], [560, false]]) s += tpCottage(x, 352, { smoke: true, k: .5, flip });
  s += tpWall(60, 700, 372, 470, { mw: 30, gw: 20, mh: 22 }) + tpTower(0, 96, 306, 470) + tpTower(664, 762, 306, 470);
  s += tpTree(850, 440, 130, 'sage', 'b') + tpTree(1150, 436, 110, 'sage1', 'a');
  // the stubble field after the harvest, in rows, with sheaves stood to dry
  s += tpHills([[-20, 466], [300, 456], [640, 468], [940, 452], [1220, 464]], 'weld1', 'c', 0, 102);
  for (let row = 0; row < 7; row++) {
    const y = 492 + row * 37;
    let d = '';
    for (let x = (row % 2) * 13; x < 1200; x += 26) d += `M${x} ${y} l-3 -8 M${x + 4} ${y} l2 -9`;
    s += pth(d, 'none', 2, tpDarker(TP.weld[1], .3));
  }
  for (const [x, y] of [[590, 526], [646, 530], [884, 530]]) s += tpStook(x, y, .8);
  // the king, walking along the line
  s += tpAt(66, 706, tpPerson(TP_KING2, { arms: 'point', stride: .9, mouth: 'smile' }), 1, .94);
  // the shield row, turnips on their spears, and the smallest at the end
  const kidSpoon = tpLimb('M0 26 L0 -40', 4, 'walnut1') + tpShape('M-9 -52 C-9 -70 9 -70 9 -52 C9 -40 -9 -40 -9 -52Z', 'walnut1', 'a', 2.6);
  s += `<g data-tap="huhTrain5" data-px="370" data-py="430"><g class="rowTrain5">${tpRowTrain5([212, 284, 356, 428, 500], 700, { turnip: true, spear: 268, shout: 'shoutTrain5', shieldClass: 'thrustTrain5' })}</g>` +
    `<g class="kidTrain5">${tpAt(592, 706, tpAt(-34, -58, kidSpoon) + tpFrontTrain5(TP_KID_Train5, { shout: 'shoutTrain5' }) + tpAt(12, -56, circ(0, 0, 31, tpFill('slate1', 'c'), 3.6, TP.ink) + circ(0, 0, 23, 'none', 2, TP.ink) + tpShape('M-6 6 L-6 -6 L6 -6 L6 6Z', 'walnut', 'c', 2.4)))}</g></g>`;
  // the straw target, on its legs, with two arrows already in it
  const tx = 1010, ty = 566, ring = q => `M${tx - q * .5} ${ty} A${q * .5} ${q} 0 1 1 ${tx + q * .5} ${ty} A${q * .5} ${q} 0 1 1 ${tx - q * .5} ${ty}Z`;
  s += `<g class="targetTrain5">${tpLimb(`M${tx + 8} ${ty - 40} L${tx + 50} 706`, 7, 'walnut') + tpLimb(`M${tx + 6} ${ty} L${tx - 24} 710`, 7, 'walnut')}` +
    pth(`M${tx} ${ty - 78} L${tx + 20} ${ty - 78} A39 78 0 0 1 ${tx + 20} ${ty + 78} L${tx} ${ty + 78}Z`, tpFill('weld', 'a'), 3.6, TP.ink) +
    tpShape(ring(78), 'weld1', 'c') + tpShape(ring(56), 'madder', 'a', 2.4) + tpShape(ring(35), 'oat', 'c', 2.4) + tpShape(ring(15), 'madder', 'a', 2.4) +
    g(`translate(${tx + 8},${ty + 44}) rotate(6)`, tpArrowTrain5()) + g(`translate(${tx - 4},${ty - 52}) rotate(10)`, tpArrowTrain5()) +
    `<g class="stuckTrain5">${g(`translate(${tx + 8},${ty - 3})`, tpArrowTrain5())}</g></g>`;
  // the farmer's hat on a post, with an arrow through it: oh dear
  s += tpLimb('M1128 706 L1128 500', 8, 'walnut');
  s += g('translate(1128,500) rotate(7) scale(1.35)', tpShape('M-19 2 C-19 -30 19 -30 19 2Z', 'weld1', 'a', 3) + tpShape('M-38 4 Q0 -8 38 4 Q0 14 -38 4Z', 'weld1', 'c', 3) + pth('M-18 -5 Q0 -11 18 -5', 'none', 4, TP.madder[0]));
  // (the arrow's tail on one side of the hat, its point on the other)
  s += `<clipPath id="hatTrain5"><path d="M1040 440 H1112 V520 H1040Z M1144 440 H1200 V520 H1144Z"/></clipPath><g clip-path="url(#hatTrain5)">${g('translate(1178,484) rotate(4) scale(1.3)', tpArrowTrain5())}</g>`;
  // the archers: one waiting her turn, one with his bow drawn
  const waiter = Object.assign({}, TP_FOLK[3], { kerchief: 'woad1' }), bowDown = pth('M-20 -78 Q18 -40 6 0 Q18 40 -20 78', 'none', 11, TP.ink) + pth('M-20 -78 Q18 -40 6 0 Q18 40 -20 78', 'none', 5, TP.walnut[1]) + ln(-20, -78, -20, 78, TP.ink, 2);
  s += tpAt(700, 640, tpPosedTrain5(waiter, { near: [22, 42, 38, 62], nearItem: g('translate(-2,0) rotate(24)', bowDown), mouth: 'smile' }), 1, .88);
  s += `<g data-tap="thunkTrain5" data-px="820" data-py="480">${rct(745, 480, 150, 240, 'transparent', 0, 'none')}<g class="drawnTrain5">${tpAt(792, 706, tpArcherTrain5(TP_FOLK[2], true), 1, .94)}</g><g class="loosedTrain5">${tpAt(792, 706, tpArcherTrain5(TP_FOLK[2], false, { mouth: 'o', eyes: 'big' }), 1, .94)}</g></g>`;
  s += `<g class="flyTrain5">${g('translate(884,563)', tpArrowTrain5())}</g>`;
  // the robin, on top of the target, which is brave of him
  s += tpRobin(1016, 471, .8, true);
  return s + tpBorder('stones', tpSunAt(6.2));
}
function tapHuhTrain5(c) {
  c.once(c.el.querySelector('.rowTrain5'), 'huhingTrain5', 1300);
  c.once(c.el.querySelector('.kidTrain5'), 'kiddingTrain5', 1900);
  c.pop(370, 440, 'HUH!', 60, 250);
  c.pop(612, 540, 'huh!', 30, 900);
}
function tapThunkTrain5(c) {
  c.once(c.svg, 'shootingTrain5', 2600);
  c.pop(1000, 440, 'thunk!', 38, 420);
}

// Beside page 10: how a bow stores your strength. The same bow twice: bent,
// with your pull saved up in the wood; and let go, the wood springing
// straight and the arrow gone.
function vTrain5() {
  let s = vigSheet('How a Bow Stores Your Strength', 110, 29);
  const cy = 262;
  const limb = (d, hot) => pth(d, 'none', 17, SEPIA) + pth(d, 'none', 13, hot ? '#d9803f' : '#b98a52') + pth(d, 'none', 2, hot ? '#f6d9a0' : '#d9b27a', { 'stroke-dasharray': '16 9' });
  const arrowAt = (x, y) => ln(x - 160, y, x - 8, y, SEPIA, 6) + ln(x - 160, y, x - 8, y, '#c9a068', 3) + pth(`M${x - 18} ${y - 9} L${x + 4} ${y} L${x - 18} ${y + 9}Z`, '#b8bec4', 1.8, SEPIA) + pth(`M${x - 158} ${y - 11} L${x - 134} ${y - 11} L${x - 122} ${y} L${x - 134} ${y + 11} L${x - 158} ${y + 11} L${x - 148} ${y}Z`, '#9e2b2f', 1.6, SEPIA);
  // a fist, holding the bow or the string
  const fist = (x, y) => pth(`M${x - 13} ${y - 15} Q${x + 14} ${y - 20} ${x + 14} ${y - 6} L${x + 14} ${y + 12} Q${x + 8} ${y + 20} ${x - 13} ${y + 15}Z`, '#e8c9a0', 2, SEPIA) + pth(`M${x} ${y - 7} H${x + 14} M${x} ${y + 1} H${x + 14} M${x} ${y + 9} H${x + 13}`, 'none', 1.4, SEPIA);
  s += ln(302, 100, 302, 420, SEPIA, 1.4, { 'stroke-dasharray': '6 7', opacity: .7 });
  // bent: the tips pulled back, the string in a V to the hand
  s += pth(`M174 ${cy - 112} L82 ${cy} L174 ${cy + 112}`, 'none', 2.6, SEPIA);
  s += limb(`M174 ${cy - 112} C216 ${cy - 92} 236 ${cy - 46} 236 ${cy} C236 ${cy + 46} 216 ${cy + 92} 174 ${cy + 112}`, true);
  s += arrowAt(262, cy) + fist(236, cy) + fist(84, cy);
  s += arrow(122, 172, 54, 172, 4.4);
  s += note(90, 150, 'pull…', 28, 'middle') + note(158, 416, 'strength goes in', 25, 'middle');
  // let go: nearly straight, the string trembling, the arrow away
  s += pth(`M352 ${cy - 124} L352 ${cy + 124}`, 'none', 2.6, SEPIA) + pth(`M352 ${cy - 90} Q343 ${cy} 352 ${cy + 90} M352 ${cy - 90} Q361 ${cy} 352 ${cy + 90}`, 'none', 1.3, SEPIA, { opacity: .7 });
  s += limb(`M352 ${cy - 124} C382 ${cy - 84} 386 ${cy - 40} 386 ${cy} C386 ${cy + 40} 382 ${cy + 84} 352 ${cy + 124}`, false) + fist(386, cy);
  s += arrowAt(560, cy);
  s += pth(`M444 ${cy - 26} H500 M430 ${cy + 26} H486`, 'none', 2, SEPIA, { opacity: .7 });
  s += note(466, 128, 'let go!', 28, 'middle') + note(446, 416, 'it all comes out at once', 24, 'middle');
  s += note(300, 456, 'Bent wood wants to spring straight again.', 25, 'middle');
  return s;
}
const ROBIN_Train5 = null;
const TAPS_Train5 = { huhTrain5: tapHuhTrain5, thunkTrain5: tapThunkTrain5 };
const NOTE_Train5 = 'Tapestry: training in the stubble after the harvest, with the new walls behind. Five farmers, men and women, stand in a row with round painted shields; one wears a cooking pot for a helmet, and every spear has a turnip stuck on its point so nobody gets hurt. At the end is the smallest, with a pot lid and a wooden spoon. The second king walks along the line. On the right a farmer draws his bow at a straw target while a woman waits her turn, and beyond the target somebody’s hat hangs on a post with an arrow through it. The robin sits on the target. Tap the row: they stamp, “HUH!”, and the smallest does it too, a bit late. Tap the archer: the arrow flies, “thunk!”. Beside it, the same bow twice: pulled, with your strength saved up in the bent wood, and let go, when it all comes out at once and the arrow flies.';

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

// Beside page 12: six people and one cart stuck in the mud. Three pulling
// each way: the pulls cancel out, and it stays put. All six the same way:
// the pulls add up, and out it comes.
function vWhoop5() {
  let s = vigSheet('Pull Together', 112, 32);
  const cols = ['#c9635a', '#7da2c5', '#e0c068', '#a6b97c', '#c9b48a', '#a87d53'];
  // someone leaning into a rope, pulling right (or left)
  const puller = (x, gy, i, left) => g(`translate(${x},${gy}) scale(${left ? -1 : 1},1) rotate(16)`, p5InkPerson(0, 0, 74, { tunic: cols[i] }) + ln(1, -52, -20, -42, SEPIA, 2.6) + ln(1, -52, 14, -44, SEPIA, 2.6));
  const cart = (x, gy, sink) => {
    const y = gy + sink;
    let c = pth(`M${x - 50} ${y - 62} L${x + 50} ${y - 62} L${x + 42} ${y - 26} L${x - 42} ${y - 26}Z`, '#b98a52', 2.2, SEPIA) + hatchFill(`M${x - 50} ${y - 62} L${x + 50} ${y - 62} L${x + 42} ${y - 26} L${x - 42} ${y - 26}Z`, 'hatch', .4);
    for (const [dx, dy] of [[-24, -62], [22, -62], [0, -84]]) c += g(`translate(${x + dx},${y + dy}) scale(.9)`, grainSack(42, 40));
    c += circ(x, y - 22, 24, '#8a6038', 2.4, SEPIA) + circ(x, y - 22, 17, '#efe2c0', 1.6, SEPIA);
    for (let k = 0; k < 4; k++) c += ln(x - 17 * Math.cos(k * Math.PI / 4), y - 22 - 17 * Math.sin(k * Math.PI / 4), x + 17 * Math.cos(k * Math.PI / 4), y - 22 + 17 * Math.sin(k * Math.PI / 4), SEPIA, 2.4);
    return c + circ(x, y - 22, 5, '#8a6038', 1.6, SEPIA);
  };
  const big = (x0, x1, y) => pth(`M${x0} ${y - 6} L${x1 - Math.sign(x1 - x0) * 20} ${y - 6} L${x1 - Math.sign(x1 - x0) * 20} ${y - 15} L${x1} ${y} L${x1 - Math.sign(x1 - x0) * 20} ${y + 15} L${x1 - Math.sign(x1 - x0) * 20} ${y + 6} L${x0} ${y + 6}Z`, '#9e2b2f', 1.6, SEPIA);
  // half one way, half the other
  const g1 = 222, g2 = 398;
  s += ln(48, g1, 552, g1, SEPIA, 2);
  s += ln(62, g1 - 45, 538, g1 - 45, '#8a6038', 3.4) + cart(300, g1, 9);
  s += pth(`M250 ${g1} Q300 ${g1 - 12} 350 ${g1} Q340 ${g1 + 16} 300 ${g1 + 16} Q258 ${g1 + 16} 250 ${g1}Z`, '#7a5c3c', 1.6, SEPIA);
  [[84, 0], [142, 1], [200, 2]].forEach(([x, i]) => { s += puller(x, g1, i, true); });
  [[400, 3], [458, 4], [516, 5]].forEach(([x, i]) => { s += puller(x, g1, i); });
  s += big(200, 92, 122) + big(400, 508, 122) + note(300, 262, 'half each way: stuck', 26, 'middle');
  // all the same way
  s += ln(48, g2, 552, g2, SEPIA, 2);
  s += pth(`M56 ${g2} Q98 ${g2 - 5} 140 ${g2} Q130 ${g2 + 13} 98 ${g2 + 13} Q64 ${g2 + 13} 56 ${g2}Z`, '#7a5c3c', 1.6, SEPIA) + pth(`M76 ${g2 - 64} H102 M66 ${g2 - 46} H98`, 'none', 2, SEPIA, { opacity: .7 });
  s += ln(160, g2 - 45, 546, g2 - 45, '#8a6038', 3.4) + cart(166, g2, 0);
  for (let i = 0; i < 6; i++) s += puller(250 + i * 55, g2, i);
  s += big(262, 520, 300) + note(300, 446, 'all one way: out it comes!', 26, 'middle');
  return s;
}
const ROBIN_Whoop5 = null;
const TAPS_Whoop5 = { whoopWhoop5: tapWhoopWhoop5, oofWhoop5: tapOofWhoop5, rollWhoop5: tapRollWhoop5, wheeWhoop5: tapWheeWhoop5, mmfWhoop5: tapMmfWhoop5 };
const NOTE_Whoop5 = 'Tapestry: snowy hills all at a slant, and the raiders a scribble all over them, in fur hats, clubs waving, their footprints looping through each other in a great tangle. One runs the wrong way entirely, back up the hill; one has rolled himself into a snowball; one is tripping over his own club; one has his sack over his head; two are about to run into each other; one slides down on his bottom; and one is head first in a snowdrift, with only his legs showing. The robin keeps out of it on a bare bush. Tap a running raider: “whoop!” and he runs in a circle. Tap the two on the left: they bump, “oof!”. The snowball rolls, the slider slides (“wheeee!”), and the legs in the snowdrift kick (“mmf!”). Beside it, six people and a cart stuck in the mud: three pulling each way, and it stays put; all six pulling one way, and out it comes.';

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

// Beside page 14: one stick snaps; ten tied together don't.
function vFell5() {
  let s = vigSheet('One Stick, Ten Sticks', 114, 32);
  // a hand gripping from above or below, its arm coming in from the side (m:
  // -1 from the left, 1 from the right), turned a degrees
  const hand = (x, y, m, a, h) => g(`translate(${x},${y}) scale(${-m},1) rotate(${a})`,
    pth(`M-96 ${-20} L-18 ${-15} L-18 17 L-96 24Z`, '#7da2c5', 2, SEPIA) + hatchFill('M-96 4 L-18 4 L-18 17 L-96 24Z', 'hatch', .5) +
    pth(`M-20 -14 C-8 ${-h / 2 - 12} 20 ${-h / 2 - 12} 26 ${-h / 2} L26 ${h / 2 - 2} C22 ${h / 2 + 10} -6 ${h / 2 + 10} -20 14Z`, '#e8c9a0', 2.2, SEPIA) +
    pth(`M4 ${-h / 2 - 8} V${h / 2 + 5} M15 ${-h / 2 - 8} V${h / 2 + 4}`, 'none', 1.6, SEPIA) + pth(`M-14 ${-h / 2} C4 ${-h / 2 - 24} 30 ${-h / 2 - 20} 30 ${-h / 2 - 8} C24 ${-h / 2} 6 ${-h / 2 - 2} -8 -4`, '#e8c9a0', 2, SEPIA));
  const stick = (x0, y0, x1, y1) => ln(x0, y0, x1, y1, SEPIA, 13) + ln(x0, y0, x1, y1, '#b98a52', 9) + ln(x0, y0 - 2, x1, y1 - 2, '#dcb67e', 2);
  // one: snapped upwards in the middle, with splinters
  const y1 = 188;
  s += stick(138, y1 + 24, 286, y1 - 20) + stick(462, y1 + 24, 314, y1 - 20);
  s += pth(`M280 ${y1 - 26} L294 ${y1 - 30} L286 ${y1 - 21} L298 ${y1 - 18} L284 ${y1 - 13}Z M320 ${y1 - 26} L306 ${y1 - 31} L313 ${y1 - 21} L303 ${y1 - 15} L317 ${y1 - 13}Z`, '#f0d6a0', 1.6, SEPIA);
  s += pth(`M300 ${y1 - 46} V${y1 - 66} M280 ${y1 - 42} L268 ${y1 - 58} M320 ${y1 - 42} L332 ${y1 - 58}`, 'none', 3, '#9e2b2f');
  s += hand(168, y1 + 15, -1, -14, 18) + hand(432, y1 + 15, 1, -14, 18);
  s += note(300, y1 + 58, 'One: snap!', 28, 'middle');
  s += ln(110, 272, 490, 272, SEPIA, 1.3, { 'stroke-dasharray': '6 7', opacity: .6 });
  // ten: a bundle, tied twice, dead straight
  const y2 = 350;
  for (const [dy, n] of [[-24, 0], [-12, 1], [0, 0], [12, 1], [24, 0]]) s += stick(116 + n * 8, y2 + dy, 484 - n * 6, y2 + dy);
  for (const x of [236, 364]) for (const d of [-7, 0, 7]) s += pth(`M${x + d} ${y2 - 32} Q${x + d + 5} ${y2} ${x + d} ${y2 + 32}`, 'none', 6, SEPIA) + pth(`M${x + d} ${y2 - 32} Q${x + d + 5} ${y2} ${x + d} ${y2 + 32}`, 'none', 3.4, '#e6d3a8');
  s += hand(168, y2, -1, 0, 64) + hand(432, y2, 1, 0, 64);
  s += note(300, y2 + 74, 'Ten, tied together: no snap!', 28, 'middle');
  s += note(300, y2 + 108, 'Each one helps to hold the others.', 25, 'middle');
  return s;
}
const ROBIN_Fell5 = null;
const TAPS_Fell5 = { yawnFell5: tapYawnFell5, sorryFell5: tapSorryFell5 };
const NOTE_Fell5 = 'Tapestry: the same flat, quiet snow. On the right the farmers stand exactly as they were, the king in the middle of them and the huge lion behind. On the left the raiders have made a neat, sheepish queue on the very same level, so that the two lines are nearly one: fur hats in their hands, the first one adding his club to a tidy heap, and each one behind looking a little higher up at the lion. Behind them their scribble of footprints runs out into a straight line. Nobody has fought and nobody is hurt. The last raider is not quite in line yet. The robin sits on the clubs. Tap the lion: he yawns an enormous yawn, and the hats blow out of the raiders’ hands. Tap the last raider: he shuffles into line, “sorry…”. Beside it, one stick snaps in two hands, but ten tied together don’t snap, because each one helps to hold the others.';

/* ---------- page 16: Promise5 ---------- */
// “‘Keep the peace,’ said the king, ‘and these walls will guard you too.’ And the king kept the rules as well, for a promise only works if everyone keeps it.”

// Two scenes side by side, as on page 21, with a tree between them: the
// promise at the gate, and the king keeping it, waiting his turn.
function pPromise5() {
  let s = tpGround();
  s += tpCloud(700, 116, 150, 'snow');
  const inside = [[-20, 330], [240, 300], [520, 322], [820, 296], [1220, 318]];
  s += tpHills(inside, 'sage1', 'a', 12, 161);
  // the lion, sitting behind the wall, looking over the top of the gate
  const ax = 290, ar = 128, gy = 640, aTop = 416;
  s += `<g data-tap="prrPromise5"><g class="lionPromise5">${tpAt(ax, 262, tpLion({ pose: 'head', eyes: 'open', mouth: 'calm' }))}</g><g class="lionShutPromise5">${tpAt(ax, 262, tpLion({ pose: 'head', eyes: 'shut', mouth: 'calm' }))}</g></g>`;
  // the wall, running on behind the store, with cottages looking over it
  for (const [x, flip] of [[760, false], [900, true]]) s += tpCottage(x, 420, { smoke: true, k: .56, flip });
  s += tpWall(500, 1200, 430, gy) + tpWall(0, 80, 430, gy) + tpTower(62, 518, 372, gy, [102, 478]);
  // the great arch: its opening, then its ring of cut stones
  const arch = `M${ax - ar} ${gy} L${ax - ar} ${aTop + ar} A${ar} ${ar} 0 0 1 ${ax + ar} ${aTop + ar} L${ax + ar} ${gy}Z`;
  s += `<clipPath id="archPromise5"><path d="${arch}"/></clipPath><g clip-path="url(#archPromise5)">${tpGround()}${tpHills([[-20, 540], [200, 520], [400, 544], [640, 520]], 'sage', 'b', 0, 162)}${pth(`M0 600 H600 V${gy} H0Z`, tpFill('sage1', 'a'), 0, 'none')}${tpCottage(226, 604, { k: .5, smoke: true })}</g>`;
  for (let k = 0; k < 11; k++) {
    const a0 = Math.PI * (1 + k / 11), a1 = Math.PI * (1 + (k + 1) / 11), cy = aTop + ar, R = ar + 28, p = (q, a) => `${f(ax + q * Math.cos(a))} ${f(cy + q * Math.sin(a))}`;
    s += tpShape(`M${p(ar, a0)} L${p(R, a0)} L${p(R, a1)} L${p(ar, a1)}Z`, k === 5 ? 'weld1' : k % 2 ? 'oat' : 'oat1', 'c', 2.6);
  }
  s += tpLine(arch, 3.8);
  s += pth(`M0 ${gy} H1200 V742 H0Z`, tpFill('sage1', 'a'), 0, 'none') + tpLine(`M0 ${gy} H1200`, 3.6);
  // the king and the raiders' leader, shaking hands on it
  s += `<g data-tap="shakePromise5" data-px="290" data-py="450">${rct(190, 460, 200, 240, 'transparent', 0, 'none')}` +
    tpAt(236, 700, tpPosedTrain5(TP_RAIDERS[0], { mouth: 'smile', near: [28, 34, 57, 26], nearClass: 'armPromise5', farItem: tpFurHatTrain5('walnut'), eyes: 'big' }), 1, .92) +
    tpAt(342, 700, tpPosedTrain5(TP_KING2, { mouth: 'o', near: [28, 56, 57, 48], nearClass: 'armPromise5' }), -1, .92) + '</g>';
  // two more raiders, come to see, with their hats off
  s += tpAt(96, 706, tpPosedTrain5(TP_RAIDERS[3], { mouth: 'smile', near: [16, 42, 32, 56], nearItem: g('translate(2,4)', tpFurHatTrain5()) }), 1, .88);
  s += tpAt(30, 702, tpPosedTrain5(TP_RAIDERS[2], { mouth: 'smile', near: [16, 42, 32, 56], nearItem: g('translate(2,4)', tpFurHatTrain5('walnut')) }), 1, .88);
  // the tree between the two scenes
  s += tpTree(588, 700, 270, 'sage', 'b');
  // the store, its hatch open, and the keeper with a sack
  const sx = 1030, hatch = `M${sx + 18} 520 H${sx + 118} V610 H${sx + 18}Z`;
  s += tpStones(sx, 1200, 430, 700) + tpLine(`M${sx} 430 V700 H1200`, 3.8);
  s += tpShape(`M${sx - 28} 440 L${sx + 44} 316 L1200 316 L1200 440Z`, 'walnut1', 'c', 3.8) + tpLine(`M${sx + 24} 350 H1200 M${sx + 4} 384 H1200 M${sx - 14} 414 H1200`, 2.2);
  s += pth(hatch, tpFill('walnut', 'c'), 0, 'none') + `<clipPath id="hatchPromise5"><path d="M${sx - 60} 440 H${sx + 118} V610 H${sx - 60}Z"/></clipPath>`;
  s += `<g clip-path="url(#hatchPromise5)">${tpAt(sx + 84, 700, tpPosedTrain5(TP_FOLK[1], { mouth: 'smile', near: [24, 36, 46, 34], nearItem: g('translate(4,14) scale(.8)', tpSack(46, 56)) }), -1, .92)}</g>`;
  s += tpLine(hatch, 3.8) + tpShape(`M${sx + 4} 608 H${sx + 130} V620 H${sx + 4}Z`, 'walnut1', 'a', 3);
  // the queue: a very small boy first, then the king, then everybody else
  const boy = { H: 122, skin: TP_SKIN[0], hair: 'madder', tunic: 'woad1', k: 'b', hose: 'walnut1' }, bag = tpEmptySack('oat');
  s += tpAt(702, 704, tpPosedTrain5(Object.assign({}, TP_FOLK[3], { kerchief: 'woad' }), { mouth: 'smile', nearItem: bag }), 1, .92);
  s += tpAt(790, 704, tpPosedTrain5(TP_RAIDERS[4], { nearItem: bag, mouth: 'smile' }), 1, .92);
  s += `<g data-tap="queuePromise5" data-px="880" data-py="450">${rct(836, 470, 176, 240, 'transparent', 0, 'none')}` +
    tpAt(884, 704, tpPosedTrain5(TP_KING2, { nearItem: bag, mouth: 'smile', headClass: 'noPromise5' }), 1, .92) +
    `<g class="boyPromise5"><g class="boyAPromise5">${tpAt(976, 704, tpPosedTrain5(boy, { nearItem: g('scale(.72)', bag), mouth: 'smile', far: [-4, 24, -4, 42], near: [8, 26, 12, 44] }), 1, .92)}</g><g class="boyBPromise5">${tpAt(976, 704, tpPosedTrain5(boy, { mouth: 'o', far: [-4, 24, -4, 42], near: [18, 18, 38, 14], farItem: g('scale(.72)', bag) }), -1, .92)}</g></g></g>`;
  // the robin, waiting his turn as well
  s += tpRobin(640, 682, .84, false);
  return s + tpBorder('stones', tpSunAt(7.4));
}
function tapShakePromise5(c) {
  c.once(c.el, 'shakingPromise5', 1500);
  c.pop(290, 470, 'shake, shake!', 32);
}
function tapQueuePromise5(c) {
  c.once(c.el, 'askingPromise5', 3000);
  c.pop(990, 566, 'You first?', 28);
  c.pop(880, 470, 'No, no!', 34, 1100);
}
function tapPrrPromise5(c) {
  c.once(c.el, 'purringPromise5', 1800);
  c.pop(600, 250, 'prrrrrrr…', 48);
}

// Beside page 16: a stone arch. Every stone leans on the ones beside it, so
// they all stay up, with no glue at all; take one away, and down they come.
function vPromise5() {
  let s = vigSheet('Every Stone Holds the Others', 116, 30);
  const cy = 300, r0 = 62, r1 = 104, n = 9, foot = 372;
  const stone = (cx, k, dx = 0, dy = 0, turn = 0, fill = '#ddcca6') => {
    const a0 = Math.PI * (1 + k / n), a1 = Math.PI * (1 + (k + 1) / n), p = (q, a) => `${f(cx + q * Math.cos(a))} ${f(cy + q * Math.sin(a))}`;
    const d = `M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`, am = (a0 + a1) / 2, mx = cx + 83 * Math.cos(am), my = cy + 83 * Math.sin(am);
    return g(`translate(${dx},${dy}) rotate(${turn} ${f(mx)} ${f(my)})`, pth(d, fill, 2, SEPIA) + hatchFill(d, 'hatch', .22));
  };
  const piers = cx => [-1, 1].map(m => { const x = m < 0 ? cx - r1 : cx + r0; return rct(x, cy, 42, 36, '#cdb68e', 2, SEPIA) + rct(x - 3, cy + 36, 48, 36, '#cdb68e', 2, SEPIA); }).join('');
  s += ln(44, foot, 556, foot, SEPIA, 2);
  // whole: the pushes run round from stone to stone, down into the ground
  const A = 170, B = 430;
  s += piers(A);
  for (let k = 0; k < n; k++) s += stone(A, k, 0, 0, 0, k === 4 ? '#e8c25a' : '#ddcca6');
  for (const m of [-1, 1]) {
    const q = (r, a) => [A + m * r * Math.sin(a), cy - r * Math.cos(a)];
    const a = q(122, .3), b = q(122, 1.36), c = q(122, .84);
    s += pth(`M${f(a[0])} ${f(a[1])} A122 122 0 0 ${m > 0 ? 1 : 0} ${f(b[0])} ${f(b[1])}`, 'none', 4, '#9e2b2f') + pth(`M${f(b[0] - 10)} ${f(b[1] - 4)} L${f(b[0] + m * 3)} ${f(b[1] + 18)} L${f(b[0] + 11)} ${f(b[1] - 6)}Z`, '#9e2b2f', 1.2, SEPIA);
  }
  s += note(A, 150, 'each leans on the next', 24, 'middle') + note(A, 412, 'It stands!', 28, 'middle');
  // the same arch with the gold stone gone: the rest tumbling in
  s += piers(B);
  s += stone(B, 0) + stone(B, 8) + stone(B, 1, 10, 3, 9) + stone(B, 7, -10, 3, -9) + stone(B, 2, 22, 28, 26) + stone(B, 6, -24, 34, -30) + stone(B, 3, 14, 104, 48) + stone(B, 5, -4, 126, -72);
  s += pth(`M${B - 26} 226 V250 M${B + 6} 220 V250 M${B + 30} 230 V256`, 'none', 2, SEPIA, { opacity: .7 });
  // the missing one, taken away
  s += stone(B, 4, 0, -34, 0, '#e8c25a') + pth(`M${B} 152 V128`, 'none', 4, '#9e2b2f') + pth(`M${B - 10} 131 L${B} 112 L${B + 10} 131Z`, '#9e2b2f', 1.2, SEPIA);
  s += note(B, 412, 'One gone: crash!', 28, 'middle');
  s += note(300, 452, 'No glue: only every stone doing its bit.', 25, 'middle');
  return s;
}
const ROBIN_Promise5 = null;
const TAPS_Promise5 = { shakePromise5: tapShakePromise5, queuePromise5: tapQueuePromise5, prrPromise5: tapPrrPromise5 };
const NOTE_Promise5 = 'Tapestry, in two scenes with a tree between them. On the left, under the great gate arch, the second king and the raiders’ leader shake hands, with two more raiders looking on, their hats in their hands. The lion sits behind the wall, his enormous head looking over the top of the gate, being very good. On the right, the king keeps his own rules: he is queueing for grain at the store’s hatch with his empty sack, behind a very small boy, with a raider and a farmer behind him. The robin is waiting his turn too. Tap the hands: they shake. Tap the king in the queue: the boy offers him his place, and the king shakes his head, “No, no!”. Tap the lion: he shuts his eyes and purrs. Beside it, a stone arch twice: whole, each stone leaning on the next, and then with the top stone taken away and all the others tumbling down.';
