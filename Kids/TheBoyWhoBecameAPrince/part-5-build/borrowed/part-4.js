/* =====================================================================
   BORROWED FROM PART FOUR: a copy, made by tools/borrow4.mjs from
   part-4.html at commit af4a049. Do not edit it here: Part Four is
   where these are drawn. Taken for Part Five: northCoach, bareMountain, longShadow, mist, northMap, coachInside4, velvetSeat4, coachWindow4, longHair4, princeCapeSeated4, fineLines, manorHouse, eveningSky4, windmillMill, swaleField4, ROBBER_TALL_BARE, ROBBER_SHORT_BARE, princeTurned4, princeBack4, keepOutSign, manorGate, longRoom, ogreHead, ogreClothes4, sellerHatOnly, logHeap4, ranAway422, rdCut, rdEdge, rdZed, rdDo, rdAt, rdBoot, rdBootFront, rdLeg, rdArm, rdTail, rdHead, rdRun, rdPuff, rdPeak, rdStone, rdLogEnd, rdPrint, rdAsleep, rdZeds, rdHen, rdSit, rdStand, rdFrog, cbHHead, cbHYawn, cbHNote, cbHTail, cbHLeg, cbHStars, cbHFingers, cbHThumb, cbHStool, ogre, lion, mouse, castKing, castPrincess, tin_N26b, tins_N26b, bootsUp, and what
   they need that Part Three doesn't already have.
   ===================================================================== */
/* =====================================================================
   PART FOUR · the ogre, the lion and the mouse
   All three are the sneaky seller. Whatever he turns into, he keeps his
   thin moustache, drawn here just as sellerHead draws it, so children can
   always tell it's him.
   ===================================================================== */

const SELLER_INK = '#1f1a1c', SELLER_PLUM = '#45324f', SELLER_HAT = '#2a2430';

// His thin moustache, curling up at both ends, centred at (x, y). r is the
// size of the face it is on: the seller's own is drawn with r = 21.
function thinMoustache(x, y, r, sw) {
  let s = '';
  for (const k of [-1, 1]) {
    s += pth(`M${f(x)} ${f(y)} C${f(x + k * r * .22)} ${f(y - r * .1)} ${f(x + k * r * .46)} ${f(y + r * .02)} ${f(x + k * r * .54)} ${f(y - r * .14)} C${f(x + k * r * .58)} ${f(y - r * .26)} ${f(x + k * r * .48)} ${f(y - r * .32)} ${f(x + k * r * .42)} ${f(y - r * .24)}`, 'none', sw || Math.max(1.6, r * .1), SELLER_INK);
  }
  return s;
}

// His hat on its own, the middle of its brim at 0,0. r as for a head; the
// seller's is r = 21. It never changes size, so on the ogre it is a thimble.
function sellerHatOnly(r) {
  return ell(0, 0, r * 1.5, r * .3, SELLER_HAT, 2.2) +
    pth(`M${f(-r * .8)} 0 C${f(-r * .86)} ${f(-r * .9)} ${f(-r * .5)} ${f(-r * 1.06)} 0 ${f(-r * 1.02)} C${f(r * .5)} ${f(-r * 1.06)} ${f(r * .86)} ${f(-r * .9)} ${f(r * .8)} 0 Q0 ${f(r * .14)} ${f(-r * .8)} 0Z`, SELLER_HAT, 2.2) +
    pth(`M${f(-r * .8)} ${f(-r * .04)} Q0 ${f(r * .1)} ${f(r * .8)} ${f(-r * .04)} L${f(r * .78)} ${f(-r * .26)} Q0 ${f(-r * .12)} ${f(-r * .78)} ${f(-r * .26)}Z`, '#8e2430', 1.4) +
    pth(`M${f(r * .5)} ${f(-r * .2)} C${f(r * .9)} ${f(-r * .5)} ${f(r * 1.3)} ${f(-r * .7)} ${f(r * 1.6)} ${f(-r * .62)} C${f(r * 1.3)} ${f(-r * .5)} ${f(r * .9)} ${f(-r * .26)} ${f(r * .5)} ${f(-r * .12)}Z`, '#c23a2e', 1.2);
}

/* ---------- the ogre ----------
   Big, foolish, arrogant and short-sighted: a great barrel of a body on
   short legs and enormous flat feet, a heavy jaw with two tusks, a very
   small forehead with a very small hat on it, and his chin always in the
   air. Big enough to frighten an old lord out of his own house; not clever
   enough to look after one. About 560 tall to the top of his head, feet at
   0,0, when the seller beside him is 304. */
const OGRE = { skin: '#9aa69a', shade: '#7c897f', light: '#b4beb0', nose: '#b58d84', nail: '#d8d2b8', shirt: '#dccda6', trousers: '#2a2430' };

// A torn edge between two points: zigzag teeth pointing down (or up).
function tornEdge(x0, y0, x1, y1, n, depth) {
  let d = '';
  for (let i = 1; i <= n; i++) {
    const t = (i - .5) / n, u = i / n, k = i % 2 ? 1 : .6;
    d += ` L${f(x0 + (x1 - x0) * t)} ${f(y0 + (y1 - y0) * t + depth * k)} L${f(x0 + (x1 - x0) * u)} ${f(y0 + (y1 - y0) * u)}`;
  }
  return d;
}

// One of his feet, flat on the floor, toes towards us. (x, 0) is its middle.
function ogreFoot(x, side) {
  const S = OGRE.skin;
  let s = pth(`M${f(x - 62)} 2 C${f(x - 74)} -26 ${f(x - 40)} -58 ${f(x)} -58 C${f(x + 40)} -58 ${f(x + 74)} -26 ${f(x + 62)} 2Z`, S, 3);
  for (const [dx, r] of [[-48, 15], [-18, 16], [13, 16], [side > 0 ? 46 : 46, 18]]) {
    s += circ(x + dx, -9, r, S, 2.6) + pth(`M${f(x + dx - r * .5)} -10 Q${f(x + dx)} ${f(-10 - r * .9)} ${f(x + dx + r * .5)} -10 Q${f(x + dx)} -4 ${f(x + dx - r * .5)} -10Z`, OGRE.nail, 1.4);
  }
  return s + pth(`M${f(x - 22)} -40 q10 -6 20 -1 M${f(x + 8)} -46 q8 -4 16 1`, 'none', 1.6, OGRE.shade);
}

// A big lumpy hand. kind: fist | open (palm up) | point | claw.
function ogreHand(x, y, side, kind) {
  const S = OGRE.skin;
  let s = '';
  if (kind === 'point') s += limb(`M${f(x)} ${f(y - 4)} L${f(x + side * 56)} ${f(y - 16)}`, 19, S) + ell(x + side * 60, y - 18, 6, 5, OGRE.nail, 1.3);
  if (kind === 'claw') for (const [dx, dy] of [[-30, -38], [-11, -50], [12, -50], [32, -36]]) s += limb(`M${f(x + dx * .5)} ${f(y - 12)} L${f(x + dx)} ${f(y + dy)}`, 17, S) + ell(x + dx * 1.08, y + dy - 6, 5, 7, OGRE.nail, 1.2);
  // palm up, with nothing in it: the fingers spread out to the side
  if (kind === 'open') {
    for (const [dx, dy] of [[46, -40], [66, -24], [72, -4], [62, 14]]) s += limb(`M${f(x + side * 10)} ${f(y + dy * .2)} L${f(x + side * dx)} ${f(y + dy)}`, 18, S) + ell(x + side * (dx + 5), y + dy - 3, 6, 5, OGRE.nail, 1.2);
    s += limb(`M${f(x - side * 14)} ${f(y - 8)} L${f(x - side * 22)} ${f(y - 38)}`, 18, S) + ell(x, y, 37, 26, S, 3) + ell(x + side * 10, y - 1, 24, 18, S, 0, 'none');
    return s + pth(`M${f(x - 20)} ${f(y - 4)} q20 13 42 -2 M${f(x - side * 12)} ${f(y - 16)} q${f(side * 8)} 10 ${f(side * 4)} 24`, 'none', 2, OGRE.shade);
  }
  s += circ(x, y, 31, S, 3);
  if (kind === 'fist' || !kind || kind === 'point') {
    for (let i = 0; i < (kind === 'point' ? 3 : 4); i++) s += ell(x + side * (4 - i * 2) - 20 + i * 13, y + 15 + (i === 0 || i === 3 ? -3 : 0), 8.5, 12, S, 2.2);
    s += limb(`M${f(x - side * 22)} ${f(y - 8)} L${f(x - side * 2)} ${f(y + 2)}`, 15, S);
  }
  if (kind === 'claw') s += circ(x, y - 8, 24, S, 0, 'none') + pth(`M${f(x - 16)} ${f(y - 2)} q16 12 32 -2 M${f(x - 12)} ${f(y + 10)} q12 6 24 0`, 'none', 1.8, OGRE.shade) + limb(`M${f(x - side * 24)} ${f(y + 4)} L${f(x - side * 42)} ${f(y - 14)}`, 15, S) + circ(x - side * 16, y + 4, 12, S, 0, 'none');
  return s;
}

// Where his elbows and hands go: [elbow, hand, kind of hand], for the arm on
// the right of the picture (mirrored for the left).
const OGRE_ARMS = {
  down: [[212, -262], [206, -146], 'fist'],
  hip: [[262, -286], [170, -206], 'fist'],
  chest: [[238, -268], [66, -322], 'fist'],
  up: [[256, -446], [240, -566], 'claw'],
  shrug: [[222, -262], [296, -352], 'open'],
  point: [[262, -392], [366, -452], 'point'],
  table: [[230, -262], [150, -176], 'fist']
};
function ogreArm(side, pose) {
  const [e, h, kind] = OGRE_ARMS[pose];
  return ogreArmAt(side, kind, [side * 142, -398], [side * e[0], e[1]], [side * h[0], h[1]]);
}
// The same arm from any shoulder, by any elbow, to any hand.
function ogreArmAt(side, kind, [sx, sy], [ex, ey], [hx, hy]) {
  const S = OGRE.skin;
  // the bare forearm, and the burst sleeve down to the elbow
  let s = limb(`M${f(ex)} ${f(ey)} L${f(hx)} ${f(hy)}`, 46, S);
  s += pth(`M${f(ex + (hx - ex) * .42 - 8)} ${f(ey + (hy - ey) * .42)} q8 5 16 0 M${f(ex + (hx - ex) * .6 - 6)} ${f(ey + (hy - ey) * .6)} q7 4 13 0`, 'none', 1.8, OGRE.shade);
  const u = unit([ex, ey], [hx, hy]), n = [-u[1], u[0]], c = along([ex, ey], u, 24);
  const a = along(c, n, 32), b = along(c, n, -32), a0 = along([ex, ey], n, 32), b0 = along([ex, ey], n, -32);
  let d = `M${pt(a0)} L${pt(a)}`;
  for (let i = 1; i <= 5; i++) {
    const t = (i - .5) / 5, q = i / 5, k = i % 2 ? 24 : 13;
    d += ` L${f(a[0] + (b[0] - a[0]) * t + u[0] * k)} ${f(a[1] + (b[1] - a[1]) * t + u[1] * k)} L${f(a[0] + (b[0] - a[0]) * q)} ${f(a[1] + (b[1] - a[1]) * q)}`;
  }
  s += pth(`${d} L${pt(b0)}Z`, SELLER_PLUM, 2.6);
  s += limb(`M${f(sx)} ${f(sy)} L${f(ex)} ${f(ey)}`, 64, SELLER_PLUM);
  s += pth(`M${f(ex)} ${f(ey)} L${pt(along(c, u, 4))}`, 'none', 61, SELLER_PLUM, { 'stroke-linecap': 'butt' });
  // creases where it bends
  s += pth(`M${pt(along(along([ex, ey], n, -side * 4), u, -6))} q${f(u[0] * 4 - n[0] * side * 8)} ${f(u[1] * 4 - n[1] * side * 8)} ${f(u[0] * 18)} ${f(u[1] * 18)}`, 'none', 2, '#2c2033');
  return s + ogreHand(hx, hy, side, kind);
}

// His head, its middle at 0,0, about 150 wide at the jaw and 150 tall: small
// on top, heavy below. eyes: smug | cross | wide | closed | side; mouth:
// smirk | roar | boast | flat | small; tilt is how far back his chin goes.
function ogreHead(o = {}) {
  const S = OGRE.skin, eyes = o.eyes || 'smug', mouth = o.mouth || 'smirk';
  let s = '';
  // ears: long, notched and drooping, each with a tuft of hair
  for (const k of [-1, 1]) {
    s += pth(`M${k * 62} -24 C${k * 92} -52 ${k * 128} -46 ${k * 136} -18 L${k * 118} -14 L${k * 124} 2 C${k * 104} 14 ${k * 78} 10 ${k * 66} 4Z`, S, 3);
    s += pth(`M${k * 74} -16 C${k * 92} -32 ${k * 110} -30 ${k * 118} -20 C${k * 104} -8 ${k * 88} -2 ${k * 74} -4Z`, OGRE.nose, 0, 'none', { opacity: .7 });
    s += pth(`M${k * 78} -8 l${k * 14} -12 M${k * 80} -6 l${k * 18} -6`, 'none', 2, SELLER_INK);
  }
  // the skull: a very small forehead and a very large jaw
  s += pth('M-34 -84 C-58 -78 -64 -48 -70 -18 C-92 2 -96 46 -70 66 C-48 84 48 84 70 66 C96 46 92 2 70 -18 C64 -48 58 -78 34 -84 C14 -92 -14 -92 -34 -84Z', S, 3.2);
  s += pth('M-78 18 C-84 44 -66 64 -42 70 C-62 54 -70 36 -66 14Z', OGRE.shade, 0, 'none', { opacity: .45 });
  s += pth('M30 -80 C52 -70 58 -44 62 -20 C52 -34 46 -58 30 -80Z', OGRE.light, 0, 'none', { opacity: .6 });
  // warts and lumps
  for (const [x, y, r] of [[50, 30, 5], [-56, 6, 4], [-30, -62, 4.5], [58, 14, 3]]) s += circ(x, y, r, OGRE.light, 1.5, OGRE.shade);
  // the mouth, below the moustache
  const my = 40;
  if (mouth === 'roar') {
    s += pth('M-54 30 C-40 20 40 20 54 30 C62 56 40 84 0 84 C-40 84 -62 56 -54 30Z', '#5a1f22', 3);
    s += pth('M-30 70 C-20 52 22 52 32 70 C18 82 -18 82 -30 70Z', '#c8656a', 1.6);
    for (const x of [-34, -18, 18, 34]) s += pth(`M${x - 7} 26 L${x} 38 L${x + 7} 25Z`, '#f4ecd2', 1.6);
    for (const k of [-1, 1]) s += pth(`M${k * 46} 66 C${k * 50} 48 ${k * 46} 38 ${k * 40} 34 C${k * 34} 44 ${k * 32} 58 ${k * 34} 72Z`, '#f4ecd2', 2);
  } else if (mouth === 'boast') {
    s += pth('M-50 34 Q0 46 52 28 C50 58 28 70 0 70 C-28 70 -46 58 -50 34Z', '#5a1f22', 2.8);
    s += pth('M-46 36 Q0 48 48 31 L46 42 Q0 58 -43 46Z', '#f4ecd2', 1.6) + pth('M-24 43 v8 M-4 45 v9 M18 43 v8 M34 38 v7', 'none', 1.4, '#8a7a5a');
    s += pth('M-16 66 C-8 56 14 56 20 66Z', '#c8656a', 1.2);
    for (const k of [-1, 1]) s += pth(`M${k * 44 - 6} 50 L${k * 46} 26 L${k * 44 + 8} 48Z`, '#f4ecd2', 1.8);
  } else if (mouth === 'flat') {
    s += pth('M-40 46 Q-14 40 0 46 T40 44', 'none', 4);
    for (const k of [-1, 1]) s += pth(`M${k * 32 - 7} 45 L${k * 33} 24 L${k * 32 + 7} 45Z`, '#f4ecd2', 1.8);
  } else if (mouth === 'small') {
    s += ell(0, my + 12, 12, 10, '#5a1f22', 2.6);
    for (const k of [-1, 1]) s += pth(`M${k * 28 - 6} 50 L${k * 29} 32 L${k * 28 + 6} 50Z`, '#f4ecd2', 1.8);
  } else {
    // a crooked, self-satisfied smirk
    s += pth('M-46 42 C-22 58 22 60 54 30', 'none', 4) + pth('M54 30 q8 -4 10 -12', 'none', 3);
    for (const [x, y, k] of [[-30, 52, 1], [32, 49, 1.15]]) s += pth(`M${x - 8} ${y} L${x + 1} ${f(y - 24 * k)} L${x + 8} ${y - 1}Z`, '#f4ecd2', 1.8);
  }
  // the little pointed beard he has always had
  s += pth('M-9 74 L1 102 L11 74Z', SELLER_INK, 1.6);
  // eyes: small and close together, under one heavy ridge of brow
  for (const k of [-1, 1]) {
    const x = k * 25, y = -26;
    if (eyes === 'closed') s += pth(`M${x - 13} ${y} Q${x} ${y + 9} ${x + 13} ${y}`, 'none', 3.4);
    else {
      const big = eyes === 'wide' ? 1.25 : 1, px = eyes === 'side' ? (o.look || -1) * 5 : 0, py = eyes === 'smug' ? 3 : eyes === 'side' ? o.down || 0 : 0;
      s += ell(x, y, 13 * big, 12 * big, '#f3edc8', 2.4) + circ(x + px, y + py, eyes === 'wide' ? 4 : 5.2, INK, 0, 'none') + circ(x + px + 1.8, y + py - 2, 1.6, '#fff', 0, 'none');
      if (eyes === 'smug' || eyes === 'side') s += pth(`M${x - 15} ${y + 1} Q${x} ${y - 20} ${x + 15} ${y + 1} Q${x} ${y - 5} ${x - 15} ${y + 1}Z`, OGRE.shade, 2);
      s += pth(`M${x - 9} ${y + 15} q9 5 18 0`, 'none', 1.6, OGRE.shade);
    }
  }
  if (eyes === 'cross') s += pth('M-46 -48 Q-24 -46 -6 -32 M46 -48 Q24 -46 6 -32', 'none', 9, SELLER_INK);
  else if (eyes === 'wide') s += pth('M-44 -54 Q-26 -62 -10 -54 M44 -56 Q26 -66 10 -56', 'none', 8, SELLER_INK);
  else s += pth('M-44 -42 Q-24 -50 -8 -42 M8 -50 Q28 -66 48 -52', 'none', 8, SELLER_INK);
  // the nose: round and red as a radish; then the moustache
  s += thinMoustache(0, 25, 92, 5.4);
  s += circ(0, 4, 21, OGRE.nose, 3) + ell(-6, -4, 6, 4, 'rgba(255,255,255,.4)', 0, 'none') + pth('M-12 14 q4 5 8 1 M12 14 q-4 5 -8 1', 'none', 2, '#7d544e');
  // slicked-down hair, and his hat, no bigger than it ever was
  s += pth('M-44 -66 C-40 -90 -16 -96 0 -95 C16 -96 40 -90 44 -66 C30 -78 14 -80 0 -78 C-14 -80 -30 -78 -44 -66Z', SELLER_INK, 2);
  if (!o.noHat) s += g('translate(6,-90) rotate(-9)', sellerHatOnly(21 * (o.hatK || 1)));
  return g(o.tilt ? `rotate(${o.tilt})` : '', s);
}

// The whole ogre. o.arms: { L, R } from OGRE_ARMS; o.eyes, o.mouth, o.tilt as
// for his head; o.noLegs: only from the belt up (behind a table).
function ogre(o = {}) {
  const arms = Object.assign({ L: 'hip', R: 'chest' }, o.arms || {}), S = OGRE.skin, P = SELLER_PLUM;
  let s = '';
  if (!o.noLegs) {
    s += ell(0, 4, 210, 16, 'rgba(40,25,15,.22)', 0, 'none');
    // the tails of his long coat, hanging behind
    s += pth(`M-150 -230 L-168 -78${tornEdge(-168, -78, -44, -72, 4, 22)} L-30 -150 L30 -150 L44 -72${tornEdge(44, -72, 168, -78, 4, 22)} L150 -230Z`, '#33253b', 2.8);
    for (const k of [-1, 1]) {
      s += limb(`M${k * 66} -150 L${k * 86} -34`, 54, S);
      // trousers, split at the shin
      s += pth(`M${k * 30} -170 L${k * 40} -92${tornEdge(k * 40, -92, k * 118, -90, 4, 18)} L${k * 112} -170Z`, OGRE.trousers, 2.8);
      s += ogreFoot(k * 92, k);
    }
  }
  // the great barrel of him: a shirt stretched tight, bare belly below it
  s += pth('M-128 -428 C-186 -380 -206 -290 -186 -216 C-170 -158 -96 -128 0 -128 C96 -128 170 -158 186 -216 C206 -290 186 -380 128 -428Z', OGRE.shirt, 3.2);
  s += pth('M-120 -196 C-70 -236 70 -236 120 -196 C92 -150 50 -134 0 -134 C-50 -134 -92 -150 -120 -196Z', S, 2.4) + circ(0, -176, 6, OGRE.shade, 1.8);
  s += pth('M-6 -410 C-14 -350 -14 -290 -8 -226 M-40 -396 q-12 50 -8 90 M44 -396 q12 50 8 90', 'none', 1.8, '#a8936a');
  // the last two buttons hanging on, and the gaps where the others were
  for (const [y, on] of [[-372, 1], [-332, 1], [-292, 0], [-254, 0]]) s += on ? circ(-9, y, 7, GOLD, 1.8) : '';
  s += pth('M-10 -312 C6 -302 6 -286 -9 -274 C-24 -286 -24 -302 -10 -312Z', S, 2.2) + pth('M-9 -272 C10 -260 10 -242 -8 -228 C-26 -242 -26 -260 -9 -272Z', S, 2.2);
  // his belt, let out to its last hole
  s += pth('M-176 -196 C-110 -150 110 -150 176 -196 L180 -176 C112 -128 -112 -128 -180 -176Z', '#5a3a24', 2.6) + rct(-18, -160, 36, 30, GOLD, 2.4, INK, { rx: 4 }) + rct(-9, -152, 18, 14, '#5a3a24', 1.6);
  // the coat, burst open: it can't reach across his middle any more
  for (const k of [-1, 1]) {
    s += pth(`M${k * 66} -436 C${k * 108} -430 ${k * 140} -424 ${k * 152} -404 C${k * 206} -350 ${k * 214} -270 ${k * 190} -196 L${k * 176} -168 C${k * 150} -186 ${k * 120} -232 ${k * 112} -292 C${k * 106} -350 ${k * 80} -400 ${k * 48} -418Z`, P, 3);
    // its collar, and a seam that has gone at the shoulder
    s += pth(`M${k * 40} -432 L${k * 78} -440 L${k * 92} -384 L${k * 62} -400Z`, '#5c4569', 2.2);
    s += pth(`M${k * 134} -412 l${k * 10} 12 l${k * -8} 8 l${k * 14} 10 l${k * -6} 10 l${k * 13} 10 l${k * -24} -8 l${k * 4} -12 l${k * -11} -8 l${k * 6} -12Z`, OGRE.shirt, 1.8);
    s += pth(`M${k * 130} -318 l${k * 10} 6 M${k * 134} -300 l${k * 10} 5 M${k * 142} -280 l${k * 9} 4`, 'none', 1.8, '#cbb98f');
  }
  if (o.behindHead) s += o.behindHead;
  // an arm held across his chest goes in front of him; the rest go at his sides
  s += `<g class="ogrearm">${ogreArm(-1, arms.L)}</g><g class="ogrearm">${ogreArm(1, arms.R)}</g>`;
  s += g('translate(0,-470)', `<g class="ogrehead">${ogreHead(o)}</g>`);
  return s;
}

/* ---------- the lion ----------
   Enormous and rather pleased with himself: a tawny body, seen from the
   side, under a great mane as black as the seller's hair, and his face
   turned to us, with the moustache. Paws at 0,0, facing right; about 470
   tall to the top of his mane and 640 long.
   o.mouth: roar | hmph | smile; o.eyes: cross | open | aside | closed. */
const LION = { fur: '#d9a04a', dark: '#b27a2c', light: '#f0c987', mane: '#2b2129', maneLight: '#4d3a52', nose: '#7a3f3a' };

function lionHead(o = {}) {
  const F = LION.fur, mouth = o.mouth || 'roar', eyes = o.eyes || 'cross';
  let s = '';
  // the mane: two rings of wavy locks, longest under his chin
  const q = rng(41), at = (r, t) => [Math.cos(t) * r, Math.sin(t) * r * .97 + 6];
  for (const [n, R, len, col] of [[21, 112, 48, LION.mane], [17, 84, 44, LION.maneLight]]) {
    for (let i = 0; i < n; i++) {
      const a = (i + q() * .3) / n * Math.PI * 2 - Math.PI / 2, w = Math.PI / n * 1.5, L = len * (.78 + q() * .5) + Math.max(0, Math.sin(a)) * 34, bend = (q() > .5 ? 1 : -1) * w * .5;
      const b0 = at(R * .55, a - w), b1 = at(R * .55, a + w), tip = at(R + L, a + bend * .9 + Math.cos(a) * .1), c0 = at(R + L * .35, a - w * 1.12), c1 = at(R + L * .28, a + w * 1.12);
      s += pth(`M${pt(b0)} C${pt(at(R * .9, a - w * 1.25))} ${pt(c0)} ${pt(tip)} C${pt(c1)} ${pt(at(R * .9, a + w * 1.25))} ${pt(b1)}Z`, col, 2.4);
    }
  }
  s += circ(0, 6, 92, LION.maneLight, 0, 'none');
  // ears
  for (const k of [-1, 1]) s += circ(k * 66, -70, 25, F, 3) + circ(k * 66, -66, 14, LION.nose, 0, 'none', { opacity: .55 });
  // the face
  s += pth('M-74 -22 C-76 -66 -36 -88 0 -88 C36 -88 76 -66 74 -22 C72 14 62 34 46 52 C28 70 -28 70 -46 52 C-62 34 -72 14 -74 -22Z', F, 3);
  s += pth('M-24 -82 C-20 -50 -22 -24 -20 2 L20 2 C22 -24 20 -50 24 -82Z', LION.light, 0, 'none', { opacity: .55 });
  // muzzle and mouth
  if (mouth === 'roar') {
    s += pth('M-56 36 C-44 22 44 22 56 36 C62 76 40 112 0 112 C-40 112 -62 76 -56 36Z', '#5a1f22', 3.2);
    s += pth('M-32 96 C-26 70 26 70 32 96 C18 112 -18 112 -32 96Z', '#d0727a', 1.8) + ln(0, 78, 0, 102, '#a8505a', 1.8);
    for (const x of [-36, 36]) s += pth(`M${x - 10} 28 L${x * .97} 62 L${x + 10} 28Z`, '#fbf6e6', 2) + pth(`M${x * .8 - 8} 104 L${x * .84} 80 L${x * .8 + 9} 102Z`, '#fbf6e6', 2);
    for (const x of [-16, -5, 6, 17]) s += pth(`M${x - 5} 30 L${x} 41 L${x + 6} 30Z`, '#fbf6e6', 1.4);
  }
  s += ell(-23, 24, 30, 23, LION.light, 2.6) + ell(23, 24, 30, 23, LION.light, 2.6);
  if (mouth === 'hmph') s += pth('M-26 54 Q0 42 26 54', 'none', 4) + pth('M-12 62 q12 -5 24 0', 'none', 2, LION.dark);
  if (mouth === 'smile') s += pth('M0 40 Q-4 54 -24 52 M0 40 Q4 54 24 52', 'none', 3);
  for (const k of [-1, 1]) for (const [x, y] of [[30, 20], [38, 28], [28, 33]]) s += circ(k * x, y, 1.8, LION.dark, 0, 'none');
  s += pth('M-24 -14 C-16 -22 16 -22 24 -14 C22 6 10 14 0 14 C-10 14 -22 6 -24 -14Z', LION.nose, 2.8) + ell(-8, -8, 6, 3, 'rgba(255,255,255,.4)', 0, 'none');
  // the same thin moustache
  s += thinMoustache(0, 24, 100, 5.4);
  // eyes and brows
  for (const k of [-1, 1]) {
    const x = k * 34, y = -38;
    if (eyes === 'closed') s += pth(`M${x - 14} ${y} Q${x} ${y + 9} ${x + 14} ${y}`, 'none', 3.4);
    else {
      const px = eyes === 'aside' ? (o.look || 1) * 6 : 0, py = eyes === 'aside' ? -2 : 0;
      s += ell(x, y, 15, 14, '#f6ecc0', 2.6) + circ(x + px, y + py, 6, INK, 0, 'none') + circ(x + px + 2, y + py - 2, 1.9, '#fff', 0, 'none');
      if (eyes === 'aside') s += pth(`M${x - 17} ${y} Q${x} ${y - 20} ${x + 17} ${y} Q${x} ${y - 7} ${x - 17} ${y}Z`, F, 2.2);
    }
  }
  if (eyes === 'cross') s += pth('M-58 -62 Q-34 -62 -14 -46 M58 -62 Q34 -62 14 -46', 'none', 8, SELLER_INK);
  else s += pth('M-54 -64 Q-34 -72 -16 -62 M16 -66 Q36 -82 56 -68', 'none', 7, SELLER_INK);
  return g(o.tilt ? `rotate(${o.tilt})` : '', s);
}
function lion(o = {}) {
  const F = LION.fur, D = LION.dark;
  // a leg that grows out of the body: filled all over, inked only down its
  // sides, with a big soft paw
  const paw = (x, col) => pth(`M${x - 40} 2 C${x - 50} -24 ${x - 28} -40 ${x} -40 C${x + 30} -40 ${x + 54} -26 ${x + 48} 2Z`, col, 3) + pth(`M${x - 4} 0 q-3 -10 0 -17 M${x + 18} 0 q-2 -9 1 -16`, 'none', 2.2);
  const hind = (dx, col) => pth(`M${dx - 244} -214 C${dx - 262} -140 ${dx - 252} -112 ${dx - 238} -80 C${dx - 232} -56 ${dx - 232} -36 ${dx - 230} -18 L${dx - 176} -18 C${dx - 178} -36 ${dx - 184} -54 ${dx - 172} -74 C${dx - 136} -100 ${dx - 112} -130 ${dx - 116} -186`, col, 3) + paw(dx - 200, col);
  const fore = (dx, col) => pth(`M${dx + 142} -200 C${dx + 136} -130 ${dx + 148} -70 ${dx + 150} -18 L${dx + 204} -18 C${dx + 208} -70 ${dx + 230} -130 ${dx + 236} -200`, col, 3) + paw(dx + 180, col);
  let s = ell(0, 4, 290, 17, 'rgba(40,25,15,.2)', 0, 'none');
  // the tail, with a black tuft
  s += `<g class="liontail">${limb('M-232 -252 C-304 -250 -326 -312 -300 -372', 16, F)}${pth('M-310 -356 C-338 -384 -330 -424 -292 -442 C-276 -412 -272 -378 -292 -354 C-298 -350 -304 -350 -310 -356Z', LION.mane, 2.8)}${pth('M-298 -366 q-8 -24 4 -48', 'none', 1.8, LION.maneLight)}</g>`;
  s += hind(66, D) + fore(-62, D);
  // a deep chest, a tucked-up belly and a round haunch
  s += pth('M-250 -206 C-262 -286 -204 -330 -134 -326 C-70 -322 -24 -300 46 -306 C108 -312 150 -340 202 -328 C252 -308 264 -222 242 -162 C226 -118 180 -98 130 -106 C62 -118 4 -142 -58 -148 C-96 -150 -128 -138 -160 -122 C-206 -110 -242 -140 -250 -206Z', F, 3.2);
  s += pth('M-40 -150 C30 -138 90 -110 160 -106 C110 -134 40 -156 -40 -150Z', LION.light, 0, 'none', { opacity: .75 });
  s += hind(0, F) + fore(0, F);
  // where the leg meets his side: the fur again, so no seam shows
  s += pth('M-236 -216 C-210 -262 -150 -262 -122 -190 L-160 -150 L-236 -170Z', F, 0, 'none') + pth('M146 -206 C160 -250 220 -250 232 -206 L226 -160 L150 -160Z', F, 0, 'none');
  s += pth('M-118 -178 C-112 -214 -132 -244 -162 -256 M-226 -286 q24 -18 52 -18', 'none', 2.4, D);
  s += g('translate(196,-330)', `<g class="lionhead">${lionHead(o)}</g>`);
  return s;
}

/* ---------- the mouse ----------
   Sitting up, paws on his hips, as proud as ever: small, grey and smug, his
   moustache wider than his face. About 100 tall at this size; the pages
   draw him at a fraction of it. o.eyes: smug | open | closed;
   o.pose: proud | bow. */
const MOUSE = { fur: '#aaa39c', dark: '#857d77', light: '#d8d2c8', pink: '#e6a9a6' };
function mouse(o = {}) {
  const F = MOUSE.fur, D = MOUSE.dark, eyes = o.eyes || 'smug';
  let s = ell(4, 2, 46, 6, 'rgba(40,25,15,.2)', 0, 'none');
  // his tail, curling round
  s += pth('M22 -8 C56 2 84 -8 80 -28 C78 -42 60 -42 60 -30', 'none', 7.4, INK) + pth('M22 -8 C56 2 84 -8 80 -28 C78 -42 60 -42 60 -30', 'none', 4.2, MOUSE.pink);
  // feet
  for (const k of [-1, 1]) s += ell(k * 16, -3, 15, 6, MOUSE.pink, 2) + pth(`M${k * 16 - 8} -3 l-3 3 M${k * 16} -2 l0 4 M${k * 16 + 8} -3 l3 3`, 'none', 1.2);
  // a pear of a body, with a pale tummy
  s += pth('M0 -66 C-18 -64 -32 -34 -30 -16 C-28 0 28 0 30 -16 C32 -34 18 -64 0 -66Z', F, 2.6);
  s += pth('M0 -50 C-11 -46 -19 -28 -18 -16 C-16 -4 16 -4 18 -16 C19 -28 11 -46 0 -50Z', MOUSE.light, 0, 'none');
  // arms: paws on his hips
  for (const k of [-1, 1]) s += limb(`M${k * 17} -46 L${k * 36} -34 L${k * 24} -22`, 5, F) + circ(k * 24, -22, 4.6, MOUSE.pink, 1.6);
  // ears
  let h = '';
  for (const k of [-1, 1]) h += circ(k * 26, -27, 20, F, 2.6) + circ(k * 26, -26, 13, MOUSE.pink, 0, 'none');
  // head, coming to a little pointed nose
  h += pth('M0 -26 C-22 -26 -30 -8 -26 6 C-20 18 -8 24 0 24 C8 24 20 18 26 6 C30 -8 22 -26 0 -26Z', F, 2.6);
  h += ell(0, 12, 13, 10, MOUSE.light, 0, 'none');
  for (const k of [-1, 1]) {
    const x = k * 11, y = -5;
    if (eyes === 'closed') h += pth(`M${x - 6} ${y} Q${x} ${y + 5} ${x + 6} ${y}`, 'none', 2);
    else {
      h += ell(x, y, 5.4, 6, '#fff', 1.6) + circ(x, y + .6, 2.8, INK, 0, 'none') + circ(x + 1, y - .6, .9, '#fff', 0, 'none');
      if (eyes === 'smug') h += pth(`M${x - 6.6} ${y - .5} Q${x} ${y - 9} ${x + 6.6} ${y - .5} Q${x} ${y - 3.4} ${x - 6.6} ${y - .5}Z`, D, 1.2);
    }
  }
  h += pth('M-18 -15 Q-11 -19 -5 -14 M5 -17 Q13 -24 19 -17', 'none', 2.6, SELLER_INK);
  h += pth('M-5 16 Q2 22 10 14', 'none', 1.8);
  h += g('translate(0,12) scale(1,.6)', thinMoustache(0, 0, 66, 3)) + ell(0, 5, 5, 4, MOUSE.pink, 1.6);
  s += g('translate(0,-80)', `<g class="mousehead">${h}</g>`);
  return o.pose === 'bow' ? g('rotate(14)', s) : s;
}

/* =====================================================================
   PART FOUR · the new people
   All of them are specs for person(), like everyone else in the book, with
   the costume hooks Part Three added (more, back, front).
   ===================================================================== */

/* ---------- the old lord ----------
   Clever, a little frail, and kind: a silver wig with a curl at each side,
   never quite straight; round spectacles; a moss-green coat and a lace
   cravat; and his badge, a small gold owl. He is only ever seen in his
   portrait and in the ogre's boasting. */
const LORD_GREEN = '#5f7350';
function owlBadge(x, y, k) {
  return g(`translate(${f(x)},${f(y)}) scale(${f(k)})`,
    pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', GOLD, 1.6) +
    circ(-4, -1, 3.4, '#fbf3dc', 1) + circ(4, -1, 3.4, '#fbf3dc', 1) + circ(-4, -1, 1.2, INK, 0, 'none') + circ(4, -1, 1.2, INK, 0, 'none') + pth('M-1.6 2.4 L0 5 L1.6 2.4Z', '#b07f27', .8));
}
// The wig, askew: powdered and parted in the middle, swept up off his brow
// in two soft puffs, with a pair of rolled curls at each side and a black
// ribbon behind.
function silverWig(cx, cy, r) {
  const W = '#e6e7e6', D = '#a3a8ad', at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
  let s = '';
  // the rolled curls over his ears, each with its spiral
  for (const k of [-1, 1]) for (const [y, q] of [[.5, .3], [.04, .34]]) {
    const x = k * 1.16;
    s += ell(cx + x * r, cy + y * r, r * q * 1.08, r * q * .8, W, 2.2);
    s += pth(`M${at(x - k * q * .7, y + .02)} C${at(x - k * q * .6, y - q * .62)} ${at(x + k * q * .75, y - q * .5)} ${at(x + k * q * .6, y + .04)} C${at(x + k * q * .46, y + q * .42)} ${at(x - k * q * .2, y + q * .36)} ${at(x - k * q * .12, y + .02)}`, 'none', 1.3, D);
  }
  // the two puffs, meeting at the parting
  for (const k of [-1, 1]) {
    s += pth(`M${at(k * .02, -.62)} C${at(k * .3, -.5)} ${at(k * .72, -.5)} ${at(k * .98, -.1)} C${at(k * 1.2, -.12)} ${at(k * 1.42, -.5)} ${at(k * 1.3, -.92)} C${at(k * 1.18, -1.44)} ${at(k * .5, -1.72)} ${at(k * .02, -1.34)}Z`, W, 2.4);
    // combed back from his brow in long sweeps
    for (const [x0, y0, x1, y1] of [[.2, -.6, .5, -1.4], [.48, -.52, .92, -1.2], [.76, -.36, 1.16, -.86]]) s += pth(`M${at(k * x0, y0)} Q${at(k * (x0 + .02), (y0 + y1) / 2 - .16)} ${at(k * x1, y1)}`, 'none', 1.3, D);
  }
  return s;
}
const OLD_LORD = {
  H: 250, headR: 22, torso: .31, skin: '#f0d3b4', hair: '#dfe0de', hairStyle: 'bald',
  shirt: LORD_GREEN, vest: LORD_GREEN, coat: true, pants: '#c9b98a', breeches: true, socks: '#f4efe2', shoes: '#3a2a1e',
  more: (cx, cy, r, e) => (e && e.red ? circ(cx - r * .52, cy + r * .32, r * .27, '#e0564a', 0, 'none', { opacity: .55 }) + circ(cx + r * .52, cy + r * .32, r * .27, '#e0564a', 0, 'none', { opacity: .55 }) : '') + g(`rotate(-9 ${f(cx)} ${f(cy)})`, silverWig(cx, cy, r)),
  back: G => { const y = G.headCY + G.r * .7; return pth(`M${f(G.r * .7)} ${f(y)} C${f(G.r * 1.5)} ${f(y + G.r * .3)} ${f(G.r * 1.5)} ${f(y + G.r * 1.6)} ${f(G.r * 1.1)} ${f(y + G.r * 2.1)} C${f(G.r * .9)} ${f(y + G.r * 1.4)} ${f(G.r * .7)} ${f(y + G.r * .9)} ${f(G.r * .3)} ${f(y + G.r * .5)}Z`, '#e6e7e6', 2) + pth(`M${f(G.r * 1.0)} ${f(y + G.r * .42)} l${f(G.r * .7)} ${f(-G.r * .26)} l${f(-G.r * .1)} ${f(G.r * .5)}Z M${f(G.r * 1.0)} ${f(y + G.r * .42)} l${f(G.r * .52)} ${f(G.r * .62)} l${f(-G.r * .42)} ${f(-G.r * .02)}Z`, SELLER_INK, 1.4); },
  front: G => {
    // the lace cravat, and his owl
    let s = pth(`M${f(-G.shW * .34)} ${f(G.shY - G.H * .012)} Q0 ${f(G.shY + G.H * .02)} ${f(G.shW * .34)} ${f(G.shY - G.H * .012)} L${f(G.shW * .26)} ${f(G.shY + G.H * .1)} l-4 -4 l-4 6 l-4 -5 l-4 5 l-4 -6 L${f(-G.shW * .26)} ${f(G.shY + G.H * .1)}Z`, '#fbf6ea', 1.8);
    return s + owlBadge(G.shW * .58, G.shY + G.H * .12, G.H / 300);
  }
};
const LORD_KIND = { eyes: 'open', brows: 'normal', mouth: 'smile', specs: true, old: true };
let LP_USES = 0;
function lordPortrait(w, o = {}) {
  const h = w * 1.26, id = 'lp' + (++LP_USES), k = w / 190;
  let s = ln(0, 0, -w * .3, 26 * k, '#5a4630', 2.4) + ln(0, 0, w * .3, 26 * k, '#5a4630', 2.4) + circ(0, 0, 4 * k, '#6d777e', 1.6);
  let q = rct(-w / 2, 0, w, h, '#a87a2a', 3) + rct(-w / 2 + 5 * k, 5 * k, w - 10 * k, h - 10 * k, GOLD, 2) + rct(-w / 2 + 17 * k, 17 * k, w - 34 * k, h - 34 * k, '#3b4636', 2.6);
  q += `<clipPath id="${id}"><rect x="${f(-w / 2 + 17 * k)}" y="${f(17 * k)}" width="${f(w - 34 * k)}" height="${f(h - 34 * k)}"/></clipPath>`;
  let pic = rct(-w / 2, 0, w, h, '#566049', 0, 'none') + circ(-w * .1, h * .4, w * .42, '#7c8463', 0, 'none', { opacity: .6 });
  // a shelf of books behind him
  pic += rct(-w / 2, h * .2, w, 4 * k, '#4a3420', 0, 'none');
  const r = rng(77), cols = ['#8e2f2a', '#2b4a8b', '#b8862f', '#6b3f7e', '#2f6b6b'];
  for (let x = -w * .42; x < w * .42;) { const bw = (7 + r() * 6) * k, bh = (18 + r() * 12) * k; pic += rct(x, h * .2 - bh, bw, bh, cols[Math.floor(r() * 5)], 1, '#2c2416'); x += bw; }
  pic += g(`translate(0,${f(h * .52 + OLD_LORD.H * 1.36 * k)}) scale(${f(1.7 * k)})`, person(o.who || OLD_LORD, { face: o.face || LORD_KIND, arms: { L: 'book', R: 'book' }, between: g('translate(0,-150)', closedBook(44, 54, '#8e2f2a')) }));
  q += `<g clip-path="url(#${id})">${pic}${rct(-w / 2, 0, w, h, 'rgba(90,60,20,.06)', 0, 'none')}</g>`;
  q += owlBadge(0, -4 * k, 1.5 * k);
  for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) q += circ(x * (w / 2 - 6 * k), 6 * k + y * (h - 12 * k), 7 * k, GOLD, 1.8);
  return s + g(`translate(0,${f(26 * k)})`, q);
}

/* ---------- the robbers without their hats ----------
   The same pair, bareheaded since the bridge. Standing still, the tall
   one's last few hairs are combed neatly over, which fools nobody. */
function combOver(cx, cy, r) {
  let s = '';
  for (const [y, b] of [[-.66, .42], [-.8, .34], [-.9, .2]]) s += pth(`M${f(cx - r * .74)} ${f(cy + r * (y + .18))} Q${f(cx)} ${f(cy + r * (y - b))} ${f(cx + r * .62)} ${f(cy + r * (y + .12))}`, 'none', 1.9, '#6a4a2a');
  return s + pth(`M${f(cx + r * .5)} ${f(cy - r * .82)} q${f(r * .3)} ${f(-r * .3)} ${f(r * .5)} ${f(-r * .16)}`, 'none', 1.7, '#6a4a2a');
}
const ROBBER_TALL_BARE = Object.assign({}, ROBBER_TALL, { hairStyle: 'bald', more: (cx, cy, r) => tallRobberFace(cx, cy, r) + combOver(cx, cy, r) });
const ROBBER_SHORT_BARE = RUNNER_SHORT;
// The king: crown, spectacles and long white beard.
function castKing(face) {
  return { svg: castBust(KING, { r: 21, x: -6, cut: 2.3, face: Object.assign({ eyes: 'open', brows: 'normal', mouth: 'smile', specs: true }, face) }), box: [-42, -104, 30] };
}
// The princess, peeping over the line.
function castPrincess(face) {
  return { svg: castBust(PRINCESS, { r: 23, x: -6, cut: 1.95, hands: true, face: Object.assign({ eyes: 'open', brows: 'normal', mouth: 'smile' }, face) }), box: [-40, -98, 28] };
}

/* =====================================================================
   PART FOUR · the corner, on the road
   While the prince mends things, Boots has his own journey in the corner,
   racing ahead to the old house. Onward is always to the right. He runs,
   he tires, he falls asleep on a log, the log is driven off the wrong way,
   and he has it all to run again. One small scene for each page, each with
   one tap that ends where it began. How things move is in
   14-corner-road.css; all its names begin with rd.
   ===================================================================== */

// Only what is left of right and above floor can be seen. rdEdge is for
// something going round the right-hand edge: it is hidden past the gold line.
let rdClipUses = 0;
function rdCut(right, inner, floor = 30) {
  const id = 'rdcut' + (++rdClipUses);
  return `<clipPath id="${id}"><rect x="-200" y="-300" width="${200 + right}" height="${300 + floor}"/></clipPath>` + g('', inner, { 'clip-path': `url(#${id})` });
}
const rdEdge = inner => rdCut(55.5, inner);
const rdZed = (x, y, r) => pth(`M${x - r} ${y - r} L${x + r} ${y - r} L${x - r} ${y + r} L${x + r} ${y + r}`, 'none', 2.6, '#4a5f96');

/* ---------- Boots, small and bold ---------- */
// The same Boots, side on, about 100 tall, with thick lines so that he
// reads when he is the size of a thumb.

const rdDo = (how, s) => `<g class="${how}">${s}</g>`;
// Something that turns or stretches about the point (x, y).
const rdAt = (x, y, how, s) => g(`translate(${x},${y})`, rdDo(how, g(`translate(${-x},${-y})`, s)));

// One boot. (x, y) is his ankle, and the sole is 6 below it; rot tips it
// (90: toe down, kicked out behind). Toe to the right.
const rdBoot = (x, y, rot = 0, k = 1) => g(`translate(${x},${y}) rotate(${rot}) scale(${k})`,
  pth('M-6 -14 L-6 3 L16 3 C17 -4 9 -6 6 -7 L6 -14Z', LEATHER.boot, 2.2) + pth('M-6 5 L16 5', 'none', 3.4, LEATHER.sole) +
  pth('M-10 -22 L10 -22 L7.5 -12 L-7.5 -12Z', LEATHER.cuff, 2.2) + rct(-2.6, -9, 5.4, 5.4, GOLD, 1.1));
// A boot seen from the front.
const rdBootFront = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`,
  pth('M-7 -14 L-7 0 C-10 2 -10 6 -6 6 L6 6 C10 6 10 2 7 0 L7 -14Z', LEATHER.boot, 2.2) + pth('M-8 6 L8 6', 'none', 3, LEATHER.sole) +
  pth('M-10 -22 L10 -22 L7.5 -12 L-7.5 -12Z', LEATHER.cuff, 2.2) + rct(-2.7, -9, 5.4, 5.4, GOLD, 1.1));
// A leg: hip, knee, and its boot [x, y, rot]. The fur goes into the boot's top.
function rdLeg(hip, knee, [x, y, rot = 0]) {
  const a = rot * Math.PI / 180, tx = x + Math.sin(a) * 17, ty = y - Math.cos(a) * 17;
  return limb(`M${hip[0]} ${hip[1]} Q${knee[0]} ${knee[1]} ${f(tx)} ${f(ty)}`, 9, CAT.fur) + rdBoot(x, y, rot);
}
// An arm: shoulder, elbow, and a white paw.
const rdArm = (sh, el, paw) => limb(`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${paw[0]} ${paw[1]}`, 7, CAT.fur) + circ(paw[0], paw[1], 5.6, CAT.white, 2);
const rdTail = d => limb(d, 7, CAT.fur) + pth(d, 'none', 7, CAT.dark, { 'stroke-dasharray': '3.5 8', 'stroke-dashoffset': '-5', 'stroke-linecap': 'butt' });
// His head. o.look: [x, y], which way his eyes are turned, each -1 to 1.
function rdHead(x, y, r, o = {}) {
  let s = catHead(x, y, r, o.eyes || 'open', false, o.talk);
  if (o.look) for (const k of [-1, 1]) {
    const ex = x + k * r * .4, ey = y - r * .12;
    s += ell(ex, ey, r * .27, r * .28, '#a5d465', 1.6) + ell(ex + o.look[0] * r * .12, ey + o.look[1] * r * .12, r * .12, r * .16, INK, 0, 'none') + circ(ex + o.look[0] * r * .12 + 1.2, ey + o.look[1] * r * .12 - 1.8, 1.1, '#fff', 0, 'none');
  }
  return o.tilt ? g(`rotate(${o.tilt} ${x} ${y + r * .8})`, s) : s;
}

// Boots running to the right, both boots off the ground. He is drawn with two
// sets of arms and legs, one each way round: rdStrideA shows, and rdStrideB
// takes turns with it when he is tapped, so his legs fly.
//   o.head: his head, if it is not his running one; o.hat: on top of it
//   o.legs: a class of their own for his legs (the wheel of boots hides them)
function rdRun(o = {}) {
  const A = s => rdDo('rdStrideA', s), B = s => rdDo('rdStrideB', s), leg = s => o.legs ? rdDo(o.legs, s) : s;
  const fore = hip => leg(rdLeg(hip, [18, -40], [29, -15, -38])), aft = hip => leg(rdLeg(hip, [-16, -22], [-40, -19, 72]));
  const up = sh => rdArm(sh, [26, -38], [36, -53]), back = sh => rdArm(sh, [-4, -38], [-17, -45]);
  const far = [-3, -34], near = [-9, -33], shF = [13, -54], shN = [5, -53];
  return A(up(shF)) + B(back(shF)) + A(aft(far)) + B(fore(far)) +
    rdAt(-16, -38, 'rdStream', rdTail('M-16 -38 C-30 -42 -36 -58 -52 -57')) +
    catTorso([-9, -35], [9, -58], 14, 12, 1) +
    A(fore(near)) + B(aft(near)) +
    rdAt(14, -58, 'rdNod', (o.head || rdHead(20, -76, 19, { tilt: 5, eyes: 'bright' })) + (o.hat || '')) +
    A(back(shN)) + B(up(shN));
}
// Puffs of dust kicked up behind him.
const rdPuff = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`, pth('M-10 4 C-16 3 -15 -5 -9 -5 C-8 -12 2 -12 4 -7 C11 -9 14 1 8 4Z', '#fbf1d6', 2, '#8a6a42'));

/* ---------- the things he passes ---------- */

// The Northern Mountain, very small: w wide, h tall, standing on (0,0).
const rdPeak = (w, h) => pth(`M${-w / 2} 0 C${-w * .28} ${-h * .3} ${-w * .12} ${-h * .96} 0 ${-h} C${w * .12} ${-h * .96} ${w * .28} ${-h * .3} ${w / 2} 0Z`, '#8f95b8', 2) +
  pth(`M${-w * .17} ${-h * .62} C${-w * .1} ${-h * .84} ${-w * .06} ${-h * .98} 0 ${-h} C${w * .06} ${-h * .98} ${w * .1} ${-h * .84} ${w * .17} ${-h * .62} L${w * .07} ${-h * .7} L0 ${-h * .56} L${-w * .07} ${-h * .7}Z`, '#fff', 1.4);
// The milestone: a round-topped stone with the mountain on it, and an arrow
// pointing onward. Standing on (0,0), 42 wide and 46 tall.
const rdStone = () => pth('M-21 2 L-21 -26 C-21 -50 21 -50 21 -26 L21 2Z', '#c9c4b6', 2.4) + pth('M-16 -2 L-16 -25 C-15 -36 -8 -40 -2 -41', 'none', 2, '#ece8dc') +
  g('translate(0,-18)', rdPeak(27, 18)) + pth('M-11 -9 L9 -9 M3 -14 L10 -9 L3 -4', 'none', 3, '#9e2b2f') +
  pth('M-25 3 q2 -8 4 -1 q2 -7 4 1 M14 3 q2 -8 4 -1 q3 -7 5 1', 'none', 2.2, '#5f8a3c');
// A log seen from its end.
const rdLogEnd = (x, y, r) => circ(x, y, r, '#dcae6c', 2.3) + circ(x, y, r * .62, 'none', 1.3, '#9a6a34') + circ(x, y, r * .26, 'none', 1.3, '#9a6a34');
// Someone's footprint, much too big, with four toes, pressed into the mud. It
// points to the right; (0,0) is the middle of it. Each toe is a group of its own.
const rdPrint = () => pth('M-53 -6 C-56 -24 -40 -28 -24 -23 C-12 -20 -6 -27 8 -27 C24 -26 27 8 12 12 C-2 14 -8 6 -20 9 C-38 13 -51 9 -53 -6Z', '#bd8d57', 2.4, '#5d3d22') +
  pth('M-47 -6 C-49 -19 -37 -22 -23 -18 C-11 -15 -4 -22 8 -21 C18 -19 20 5 11 7 C0 9 -9 2 -21 5 C-36 8 -46 5 -47 -6Z', '#83552f', 0, 'none') +
  [[28, -26, 10.5, 8], [42, -16.5, 9, 7], [47, -3, 8, 6.2], [40, 9, 7.4, 5.6]].map(([x, y, a, b], i) => rdAt(x, y, 'rdToe rdToe' + i, ell(x, y, a, b, '#bd8d57', 2.3, '#5d3d22') + ell(x, y + .6, a - 3.4, b - 2.8, '#83552f', 0, 'none'))).join('');

// Fast asleep along the top of a log, arms and boots hanging down, facing
// right. The top of the log is y = 0 and he is about 40 tall. rdSnore is his
// round back going up and down; rdBubble blows up out of his nose.
const rdAsleep = () => rdAt(-38, -14, 'rdDangleB', rdLeg([-30, -14], [-44, -18], [-52, 4, 20])) +
  rdTail('M-30 -18 C-46 -24 -46 -44 -32 -44') +
  rdAt(-4, 0, 'rdSnore', pth('M-40 -4 C-44 -24 -22 -34 -2 -32 C18 -31 30 -22 30 -8 C28 3 -36 4 -40 -4Z', CAT.fur, 2.4) + pth('M-24 -28 Q-19 -20 -23 -12 M-10 -31 Q-5 -22 -9 -13 M4 -31 Q9 -22 5 -13', 'none', 2.4, CAT.dark)) +
  rdAt(-22, -8, 'rdDangle', rdLeg([-24, -10], [-16, -4], [-20, 22, 4])) + rdAt(14, -6, 'rdDangle', rdArm([13, -6], [20, 2], [14, 16])) +
  rdHead(28, -15, 16.5, { tilt: 9, eyes: 'closed' }) +
  g('translate(33,-11)', rdDo('rdBubble', circ(7, -5, 7, 'rgba(190,225,240,.85)', 1.6) + pth('M3 -7 q1 -3 4 -3', 'none', 1.5, '#fff')));
const rdZeds = (x, y) => rdDo('rdZeds', rdZed(x, y, 4) + rdZed(x + 12, y - 14, 6));

// A white hen, her beak to the left, standing on (x, y); k = 1 is 48 tall.
// wing: false leaves her wing out, when she is using it for something else.
const rdHen = (x, y, k = 1, wing = true) => g(`translate(${x},${y}) scale(${k})`,
  pth('M-1 -8 L-1 -1 M-7 1 L-1 -1 L4 1 M8 -8 L8 -1 M2 1 L8 -1 L13 1', 'none', 3, '#c98a2a') +
  pth('M-20 -42 C-26 -50 -19 -54 -16 -49 C-16 -57 -9 -57 -9 -49 C-5 -53 -2 -47 -7 -42Z', '#d0342c', 2) + pth('M-20 -42 L-31 -38 L-20 -34Z', '#e8b030', 2) +
  pth('M-18 -32 C-25 -30 -22 -23 -18 -24 C-15 -25 -15 -30 -18 -32Z', '#d0342c', 1.8) +
  pth('M-21 -38 C-22 -49 -6 -49 -6 -38 C-6 -31 2 -29 9 -30 C15 -31 17 -38 24 -43 C25 -39 24 -37 23 -35 C27 -36 28 -36 30 -35 C31 -20 24 -8 12 -6 C0 -4 -12 -6 -17 -16 C-20 -23 -21 -30 -21 -38Z', '#fbf6ea', 2.4) +
  circ(-15, -39, 2, INK, 0, 'none') + (wing ? pth('M-4 -22 C-2 -10 14 -10 18 -22 C10 -20 4 -20 -4 -22Z', '#efe6d2', 2.2) : ''));

// Boots sitting, facing us, with no arms yet, (0,0) between his boots.
const rdSit = (tail = true) => cbBooted20on(tail ? undefined : '');

// Standing on two legs, facing us, his arms a little out from his sides.
const rdStand = (head, tail = 'M14 -26 C38 -26 44 -46 38 -58') => rdTail(tail) + limb('M-8 -34 L-10 -22', 9, CAT.fur) + limb('M8 -34 L10 -22', 9, CAT.fur) + rdBootFront(-11, -6) + rdBootFront(11, -6) +
  catTorso([0, -34], [0, -58], 15, 13, 0) + rdArm([-11, -54], [-26, -44], [-22, -30]) + rdArm([11, -54], [26, -44], [22, -30]) + head;
// A frog sitting, looking at us, its feet on (0,0), about 22 tall.
const rdFrog = () => ell(-10, -3, 6, 4, '#5f9a3c', 2) + ell(10, -3, 6, 4, '#5f9a3c', 2) + pth('M-12 -2 C-15 -14 -9 -18 0 -18 C9 -18 15 -14 12 -2 Q0 2 -12 -2Z', '#7dbb4e', 2.2) + pth('M-7 -8 Q0 -3 7 -8', 'none', 1.8) +
  [-6, 6].map(x => circ(x, -18, 4.6, '#7dbb4e', 2) + circ(x, -18.5, 2, INK, 0, 'none')).join('');

/* =====================================================================
   PART FOUR · the corner, in the ogre's house
   The second half of Boots's own story in the corner. The big picture shows
   what he does; the corner shows what he thinks about it. One small scene
   for each page, each with one tap that ends where it began. He is drawn
   with the helpers in 14-corner-road.js (rdHead, rdLeg, rdArm...). How
   things move is in 15-corner-house.css; all its names begin with cbH.
   ===================================================================== */

/* ---------- a few more faces ---------- */

// His head again, as rdHead draws it, but with parts that can be changed:
//   ears: [left, right], how far each is turned, in degrees (up is 0)
//   eyes: as for catHead, or 'tight' (squeezed shut), or 'huge'
//   look: [x, y], which way his eyes are turned, each -1 to 1
//   brow: how far his eyebrows slope: above 0 cross, below 0 worried
//   mouth: drawn in place of his own; whisk: whiskers in place of his own
//   talk: his mouth open, 0 to 1; under, over: drawn behind him, on top of him
function cbHHead(x, y, r, o = {}) {
  const parts = eyes => catHead(x, y, r, eyes).match(/<[^>]+>/g);
  // ears 0-3, face 4-7, the two shut eyes 8-9, his nose and mouth, and six whiskers
  const all = parts('closed'), nose = all.slice(10, -6), ears = o.ears || [0, 0];
  const ear = (side, i) => g(`rotate(${ears[side < 0 ? 0 : 1]} ${f(x + side * r * .55)} ${f(y - r * .5)})`, all[i] + all[i + 1]);
  const both = draw => draw(-1, x - r * .4, y - r * .12) + draw(1, x + r * .4, y - r * .12);
  let eyes;
  if (o.eyes === 'tight') eyes = both((k, ex, ey) => pth(`M${f(ex + k * r * .2)} ${f(ey - r * .17)} L${f(ex - k * r * .17)} ${f(ey)} L${f(ex + k * r * .2)} ${f(ey + r * .15)}`, 'none', 2.2));
  else if (o.look || o.eyes === 'huge') {
    const [lx, ly] = o.look || [0, 0], R = o.eyes === 'huge' ? .35 : .27;
    eyes = both((k, ex, ey) => ell(ex, ey, r * R, r * (R + .02), '#a5d465', 1.6) + ell(ex + lx * r * .12, ey + ly * r * .12, r * .12, r * .16, INK, 0, 'none') + circ(ex + lx * r * .12 + 1.2, ey + ly * r * .12 - 1.8, 1.1, '#fff', 0, 'none'));
  } else eyes = parts(o.eyes || 'open').slice(8, -6 - nose.length).join('');
  if (o.brow) eyes += both((k, ex, ey) => pth(`M${f(ex - k * r * .24)} ${f(ey - r * .3 + o.brow * r * .1)} L${f(ex + k * r * .26)} ${f(ey - r * .34 - o.brow * r * .1)}`, 'none', 2.6));
  const s = (o.under || '') + ear(-1, 0) + ear(1, 2) + all.slice(4, 8).join('') + (o.talk ? catLow(x, y, r, o.talk) : '') + eyes +
    (o.mouth ? nose[0] + o.mouth : nose.join('')) + (o.whisk === undefined ? all.slice(-6).join('') : o.whisk) + (o.over || '');
  return o.tilt ? g(`rotate(${o.tilt} ${x} ${f(y + r * .8)})`, s) : s;
}
// A yawn with a cat round it: ears back, eyes squeezed, and the rest is mouth.
function cbHYawn(x, y, r) {
  const X = v => f(x + v * r), Y = v => f(y + v * r), all = catHead(x, y, r, 'closed').match(/<[^>]+>/g);
  return [[-1, 0, -42], [1, 2, 42]].map(([k, i, a]) => g(`rotate(${a} ${X(k * .55)} ${Y(-.5)})`, all[i] + all[i + 1])).join('') +
    pth(`M${X(-1)} ${Y(-.1)} C${X(-1)} ${Y(-1.12)} ${X(1)} ${Y(-1.12)} ${X(1)} ${Y(-.1)} C${X(1)} ${Y(.7)} ${X(.8)} ${Y(1.56)} ${X(0)} ${Y(1.56)} C${X(-.8)} ${Y(1.56)} ${X(-1)} ${Y(.7)} ${X(-1)} ${Y(-.1)}Z`, CAT.fur, 2.3) + all[5] +
    pth(`M${X(0)} ${Y(-.32)} C${X(.86)} ${Y(-.3)} ${X(.9)} ${Y(1.44)} ${X(0)} ${Y(1.44)} C${X(-.9)} ${Y(1.44)} ${X(-.86)} ${Y(-.3)} ${X(0)} ${Y(-.32)}Z`, CAT.white, 0, 'none') +
    ell(x, y + r * .68, r * .52, r * .62, '#7a2a24', 1.8) + pth(`M${X(-.36)} ${Y(1.05)} C${X(-.3)} ${Y(.66)} ${X(-.06)} ${Y(.66)} ${X(0)} ${Y(.78)} C${X(.06)} ${Y(.66)} ${X(.3)} ${Y(.66)} ${X(.36)} ${Y(1.05)} Q${X(0)} ${Y(1.4)} ${X(-.36)} ${Y(1.05)}Z`, '#e8858a', 0, 'none') +
    [-1, 1].map(k => pth(`M${X(k * .36)} ${Y(.24)} L${X(k * .27)} ${Y(.46)} L${X(k * .15)} ${Y(.12)}Z`, '#fff', 1) + pth(`M${X(k * .68)} ${Y(-.5)} L${X(k * .28)} ${Y(-.38)} L${X(k * .66)} ${Y(-.26)}`, 'none', 2.2) +
      pth(`M${X(k * .66)} ${Y(.1)} L${X(k * 1.34)} ${Y(-.14)} M${X(k * .7)} ${Y(.22)} L${X(k * 1.4)} ${Y(.14)}`, 'none', .9)).join('') +
    pth(`M${X(-.14)} ${Y(-.12)} L${X(.14)} ${Y(-.12)} L${X(0)} ${Y(.03)}Z`, CAT.pink, 1.3);
}
// Lines of music, or anything else that floats up beside him.
const cbHNote = (x, y, k = 1) => g(`translate(${x},${y}) scale(${k})`, ell(-3, 0, 4, 3, INK, 0, 'none', { transform: 'rotate(-20 -3 0)' }) + pth('M.6 -1 L.6 -15 C2 -10 8 -11 7 -5', 'none', 2.2));
// His tail, as thick as you like.
const cbHTail = (d, w) => limb(d, w, CAT.fur) + pth(d, 'none', w, CAT.dark, { 'stroke-dasharray': '5 11', 'stroke-dashoffset': '-8', 'stroke-linecap': 'butt' });
// Half a boot-height of leg and a boot, seen from the front; side -1 or 1.
const cbHLeg = side => limb(`M${side * 8} -34 L${side * 10} -22`, 9, CAT.fur) + rdBootFront(side * 11, -6);
// A puff of dust, and little stars going round a bumped head.
const cbHStars = (x, y, w) => star4(x - w, y, 6, '#ffe28a') + star4(x, y - 6, 7, '#ffe28a') + star4(x + w, y, 6, '#ffe28a');

/* ---------- other people's hands and hats ---------- */

// The ogre's hand, reaching in from the right to pinch something at (0,0):
// the fingers go behind it and the thumb in front.
const cbHFingers = () => [[-20, -13], [-15, -3], [-11, 7]].map(([x, y], i) => limb(`M36 ${y * .8 - 4} Q10 ${y - 9} ${x} ${y}`, 12.5, OGRE.skin) + ell(x - 2.5, y + .5, 3.6, 4.4, OGRE.nail, 1.5)).join('');
const cbHThumb = () => pth('M20 -26 C36 -34 60 -30 96 -32 L96 24 C60 26 36 24 24 17 C12 8 10 -18 20 -26Z', OGRE.skin, 2.5) + limb('M34 14 C20 22 8 18 1 9', 13, OGRE.skin) + pth('M34 14 C38 11 40 8 44 8', 'none', 11, OGRE.skin) +
  ell(0, 7.5, 4, 4.4, OGRE.nail, 1.5) + pth('M26 -18 q7 3 6 9 M24 -8 q7 2 6 8', 'none', 2, OGRE.shade) +
  pth('M52 -40 L62 -30 L54 -18 L64 -6 L54 6 L64 16 L54 28 L100 34 L100 -44Z', SELLER_PLUM, 2.5);
// A three-legged stool, standing on (0,0), its seat 38 up.
const cbHStool = () => limb('M0 -32 L0 -2', 4.5, '#7d5430') + limb('M-22 -32 L-31 1', 4.5, '#9a6b3f') + limb('M22 -32 L31 1', 4.5, '#9a6b3f') + pth('M-34 -38 C-34 -43 34 -43 34 -38 L33 -32 C28 -28 -28 -28 -33 -32Z', '#b98550', 2.4);

/* =====================================================================
   PART FOUR · the windmill sawmill
   The woodcutters' mill on the lower slopes of the mountain: a tall tower
   of weathered timber on a stone foot, with four great cloth sails and an
   open saw shed built on to its side. Nothing like the kingdom's little
   red-capped grain mills. Parts Five and Six copy it.
   Foot of the tower at 0,0; about 560 tall to the tips of the sails' hub,
   the shed reaching out to the right as far as x = 400.
   o.still: the sails don't turn (a page with the class gusting48 whirls them); o.sawing: the saw turns and throws dust;
   o.broken: a tooth is gone from the cog in the open doorway; o.nocog: the
   cog has been taken out (page 9, which also needs a plain wall behind it); o.angle: how
   far round the sails have got (degrees).
   ===================================================================== */
const MILL4 = { hub: [0, -452], R: 262, saw: [268, -96], sawR: 66, cog: [0, -62] };
const TIMBER4 = { board: '#b39a7c', dark: '#8f7860', line: '#6f5c49', cap: '#57493f', beam: '#7c5f43' };

// One sail, pointing along +x from the hub: a lattice of laths on a long
// spar, with sailcloth laced over most of it, patched here and there.
function millSail(R, patched) {
  const x0 = R * .2, w = R * .2;
  let s = '';
  // the lattice
  s += rct(x0, 3, R - x0, w, '#e9ddc0', 2.4);
  for (let i = 1; i < 9; i++) s += ln(x0 + (R - x0) * i / 9, 3, x0 + (R - x0) * i / 9, w + 3, TIMBER4.line, 2);
  s += ln(x0, w * .52, R, w * .52, TIMBER4.line, 2);
  // the cloth, a little short of the tip and sagging between its ties
  let d = `M${f(x0 + 8)} 6 L${f(R - 26)} 6 L${f(R - 22)} ${f(w - 4)}`;
  for (let i = 0; i < 6; i++) { const a = R - 22 - (R - x0 - 30) * i / 6, b = R - 22 - (R - x0 - 30) * (i + 1) / 6; d += ` Q${f((a + b) / 2)} ${f(w - 13)} ${f(b)} ${f(w - 4)}`; }
  s += pth(d + 'Z', '#f3ead2', 2.2);
  for (let i = 1; i < 6; i++) s += ln(x0 + (R - x0) * i / 6.2, 10, x0 + (R - x0) * i / 6.2 - 3, w - 12, '#cdbf9c', 1.4);
  if (patched) s += g(`translate(${f(R * .62)},${f(w * .48)}) rotate(8)`, rct(-14, -11, 28, 22, '#c9a46a', 1.6) + rct(-11, -8, 22, 16, 'none', 1, SEPIA, { 'stroke-dasharray': '3 3' }));
  // the spar
  s += rct(0, -6, R + 4, 11, TIMBER4.beam, 2.4) + ln(8, 1.5, R, 1.5, 'rgba(30,18,8,.35)', 3);
  return s;
}
function millSails(o = {}) {
  let s = circ(0, 0, MILL4.R + 8, 'none', 0, 'none');
  for (let i = 0; i < 4; i++) s += g(`rotate(${i * 90 + (o.angle === undefined ? 22 : o.angle)})`, millSail(MILL4.R, i === 1));
  s += circ(0, 0, 21, TIMBER4.cap, 3) + circ(0, 0, 9, GOLD, 2);
  return `<g class="gust4">${circ(0, 0, MILL4.R + 8, 'none', 0, 'none')}<g class="${o.still ? '' : 'p4sails'}">${s}</g></g>`;
}

// The woodcutters' saw: a great round blade half sunk in its bench.
function millSaw(o = {}) {
  const [x, y] = MILL4.saw, R = MILL4.sawR;
  let s = g(`translate(${x},${y})`, `<g class="${o.sawing ? 'p4saw' : 'sawstill4'}">${sawBlade(R)}</g>`);
  // the bench in front of its lower half, and a log waiting on its rollers
  s += timber(146, y - 6, 250, 18, '#a88456');
  for (const px of [164, 372]) s += timber(px - 8, y + 12, 16, -y - 12, '#93734a');
  s += ln(164, -30, 372, -30, INK, 10) + ln(164, -30, 372, -30, '#93734a', 6);
  s += rct(312, y - 42, 118, 36, '#8a5a34', 2.8, INK, { rx: 16 }) + pth(`M326 ${y - 32} h70 M336 ${y - 20} h74`, 'none', 1.6, '#5f3d22') + ell(318, y - 24, 12, 18, '#e0b878', 2.6) + ell(318, y - 24, 7, 11, 'none', 1.2, '#a7783f') + circ(318, y - 24, 2.4, '#a7783f', 0, 'none');
  if (o.sawing) s += pth(`M220 0 Q262 -44 306 0Z`, '#ecd09a', 2);
  return s;
}

let MILL_USES = 0;
function windmillMill(o = {}) {
  const T = TIMBER4, w0 = 118, w1 = 70, top = -404;
  const side = (k, y) => k * (w0 + (w1 - w0) * (y + 44) / (top + 44));
  let s = ell(130, 4, 320, 18, 'rgba(40,40,20,.18)', 0, 'none');
  // ---- the saw shed, behind the tower's edge: posts, a plank roof ----
  s += pth('M96 -230 L416 -196 L416 0 L96 0Z', '#4b382a', 2.4);
  for (let x = 132; x < 416; x += 34) s += ln(x, -222 + (x - 96) * .1, x, 0, '#3a2a1e', 2);
  s += rct(96, -22, 322, 24, '#8d8676', 2.4) + pth('M150 -22 v24 M214 -22 v24 M282 -22 v24 M350 -22 v24', 'none', 1.6, '#5f594c');
  s += millSaw(o);
  for (const x of [128, 404]) s += timber(x - 8, -216 + (x > 300 ? 22 : 0), 16, 216 - (x > 300 ? 22 : 0), T.beam);
  // the shaft that brings the turning out to the saw
  s += rct(84, -70, 184, 12, '#9a7146', 2.2) + rct(84, -64, 184, 6, 'url(#hatch)', 0, 'none', { opacity: .8 });
  s += g('translate(268,-64)', circ(0, 0, 13, '#6d777e', 2.2) + circ(0, 0, 5, INK, 0, 'none'));
  s += pth('M74 -262 L438 -216 L444 -190 L74 -232Z', '#7b6a58', 3);
  for (let x = 96; x < 440; x += 27) s += ln(x, -259 + (x - 74) * .126, x + 1, -230 + (x - 74) * .113, '#4f4338', 1.6);
  // ---- the tower ----
  s += pth(`M${-w0} -44 L${-w1} ${top} L${w1} ${top} L${w0} -44Z`, T.board, 3.2);
  s += pth(`M${f(w1 * .34)} ${top} L${w1} ${top} L${w0} -44 L${f(w0 * .34)} -44Z`, T.dark, 0, 'none', { opacity: .55 });
  for (let y = -62, i = 0; y > top + 6; y -= 17, i++) {
    s += ln(side(-1, y), y, side(1, y), y, T.line, 1.8);
    for (const k of [-.62, -.1, .5]) { const x = side(1, y) * (k + (i % 3) * .13); s += ln(x, y, x * .995, y + 17, T.line, 1.2, { opacity: .7 }); }
  }
  for (const k of [-.34, .34]) s += ln(w0 * k, -44, w1 * k, top, T.line, 3);
  s += pth(`M${-w0} -44 L${-w1} ${top} M${w1} ${top} L${w0} -44`, 'none', 3.2);
  // its stone foot
  s += pth(`M${-w0 - 12} 2 L${-w0 - 4} -48 L${w0 + 4} -48 L${w0 + 12} 2Z`, '#a8a08e', 3);
  for (let i = 0; i < 2; i++) for (let x = -w0 + (i % 2) * 24 - 6; x < w0; x += 48) s += pth(`M${x} ${-48 + i * 25} v25`, 'none', 1.6, '#6f6959');
  s += ln(-w0 - 8, -23, w0 + 8, -23, '#6f6959', 1.8);
  // the open doorway, with the great cog inside it
  s += pth('M-54 0 L-54 -108 Q-54 -134 0 -136 Q54 -134 54 -108 L54 0Z', '#2f2219', 3);
  s += rct(-5, -134, 10, 134, '#9a7146', 2) + (o.nocog ? '' : g(`translate(${MILL4.cog[0]},${MILL4.cog[1]})`, g('scale(1.35)', cog(26, 12, WOOD, o.broken ? 8 : -1))));
  s += pth('M-60 0 L-60 -110 Q-60 -142 0 -144 Q60 -142 60 -110 L60 0', 'none', 11, INK) + pth('M-60 0 L-60 -110 Q-60 -142 0 -144 Q60 -142 60 -110 L60 0', 'none', 6.4, T.beam);
  // windows
  for (const [y, w] of o.nocog ? [[-342, 12]] : [[-272, 15], [-342, 12]]) s += rct(-w - 4, y - 4, w * 2 + 8, w * 2.6 + 8, T.beam, 2.4) + rct(-w, y, w * 2, w * 2.6, '#3b4a56', 1.8) + ln(0, y, 0, y + w * 2.6, T.beam, 3) + ln(-w, y + w * 1.3, w, y + w * 1.3, T.beam, 3);
  // the gallery round its middle
  const gy = -168, gx = side(1, gy) + 34;
  for (const x of [-gx + 14, -gx * .5, gx * .5, gx - 14]) s += pth(`M${f(x)} ${gy} L${f(x * .72)} ${gy + 38}`, 'none', 9, INK) + pth(`M${f(x)} ${gy} L${f(x * .72)} ${gy + 38}`, 'none', 5.4, T.beam);
  s += rct(-gx, gy - 8, gx * 2, 12, T.beam, 2.6);
  for (let i = 0; i <= 8; i++) s += ln(-gx + 5 + (gx * 2 - 10) * i / 8, gy - 8, -gx + 5 + (gx * 2 - 10) * i / 8, gy - 38, INK, 6) + ln(-gx + 5 + (gx * 2 - 10) * i / 8, gy - 8, -gx + 5 + (gx * 2 - 10) * i / 8, gy - 38, '#a88456', 3.2);
  s += ln(-gx, gy - 38, gx, gy - 38, INK, 8) + ln(-gx, gy - 38, gx, gy - 38, '#a88456', 4.6);
  // the cap: shingled, like an upturned boat
  s += pth(`M${-w1 - 16} ${top + 8} C${-w1 - 12} ${top - 64} -34 ${top - 104} 0 ${top - 106} C34 ${top - 104} ${w1 + 12} ${top - 64} ${w1 + 16} ${top + 8} Q0 ${top + 24} ${-w1 - 16} ${top + 8}Z`, T.cap, 3.2);
  s += `<clipPath id="capClip${++MILL_USES}"><path d="M${-w1 - 14} ${top + 8} C${-w1 - 10} ${top - 64} -34 ${top - 102} 0 ${top - 104} C34 ${top - 102} ${w1 + 10} ${top - 64} ${w1 + 14} ${top + 8} Q0 ${top + 22} ${-w1 - 14} ${top + 8}Z"/></clipPath>`;
  let sh = '';
  for (let i = 0; i < 6; i++) { let d = `M${-w1 - 18 - (i % 2) * 7} ${top + 4 - i * 18}`; for (let x = -w1 - 18; x < w1 + 26; x += 14) d += ' q7 8 14 0'; sh += pth(d, 'none', 1.8, '#392f28'); }
  s += `<g clip-path="url(#capClip${MILL_USES})">${sh}</g>`;
  s += ln(0, top - 106, 0, top - 126, INK, 5) + circ(0, top - 130, 7, GOLD, 2);
  // the sails
  s += g(`translate(${MILL4.hub[0]},${MILL4.hub[1]})`, circ(0, 0, 30, T.beam, 3) + millSails(o));
  return s;
}

/* =====================================================================
   PART FOUR · the old lord's house
   A grand old house of honey-coloured stone, three gables and tall brick
   chimneys, at the foot of the mountain. Parts Five, Six and Seven use it
   too, so it has two states: as the ogre has left it (o.ogre), and as it
   ought to be. The foot of the front steps at 0,0; about 800 wide and 470
   tall to the chimney tops.
   o.ogre: logs piled against it, garden trampled, a shutter hanging off;
   o.lit: lamps lit in the windows; o.flag: the old lord's flag flying
   (Part Four has only the empty pole).
   ===================================================================== */
const MANOR = { stone: '#dcc79d', shade: '#bda679', roof: '#6d6a80', roofDark: '#514e63', brick: '#a9593f', trim: '#efe3c6', door: '#4f6a50' };

// A stone window of n lights by m, leaded; (x, y) its top left corner.
function manorWindow(x, y, w, h, n, m, o = {}) {
  const pane = o.lit ? '#ffdf8e' : o.dark ? '#4b5560' : '#8fa9b8';
  let s = rct(x - 8, y - 8, w + 16, h + 16, MANOR.trim, 2.6) + rct(x, y, w, h, pane, 2.2) + rct(x, y, w, h, 'url(#leaded)', 0, 'none', { opacity: .35 });
  if (!o.lit) s += pth(`M${f(x + w * .1)} ${f(y + h * .5)} L${f(x + w * .44)} ${f(y + 4)} M${f(x + w * .2)} ${f(y + h * .62)} L${f(x + w * .6)} ${f(y + 8)}`, 'none', 2.4, 'rgba(255,255,255,.45)');
  for (let i = 1; i < n; i++) s += rct(x + w * i / n - 3, y, 6, h, MANOR.trim, 1.6);
  for (let i = 1; i < m; i++) s += rct(x, y + h * i / m - 2.5, w, 5, MANOR.trim, 1.6);
  return s + rct(x - 13, y + h + 7, w + 26, 8, MANOR.shade, 2);
}
// A cluster of tall brick chimneys, the middle of their foot at (x, y).
function manorChimney(x, y, h, n = 2) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const cx = x + (i - (n - 1) / 2) * 27;
    s += rct(cx - 11, y - h, 22, h, MANOR.brick, 2.6) + pth(`M${cx - 11} ${f(y - h * .72)} L${cx + 11} ${f(y - h * .52)} M${cx - 11} ${f(y - h * .48)} L${cx + 11} ${f(y - h * .28)} M${cx - 11} ${f(y - h * .9)} L${cx + 2} ${f(y - h * .78)}`, 'none', 2, '#7b3b28');
    s += rct(cx - 16, y - h - 9, 32, 11, '#c2745a', 2.4) + rct(cx - 8, y - h - 22, 16, 14, '#d08a6a', 2.2);
  }
  return s + rct(x - n * 16, y - 12, n * 32, 14, '#c2745a', 2.4);
}
// One gabled wing: its wall from x0 to x1, eaves at y1, the point at y2.
function manorGable(x0, x1, y1, y2) {
  const m = (x0 + x1) / 2;
  let s = pth(`M${x0} 0 L${x0} ${y1} L${m} ${y2} L${x1} ${y1} L${x1} 0Z`, MANOR.stone, 3) + pth(`M${x0} 0 L${x0} ${y1} L${m} ${y2} L${x1} ${y1} L${x1} 0Z`, 'url(#ashlar)', 0, 'none', { opacity: .3 });
  // coping stones up the slope, with a ball at the top and a step at each foot
  s += pth(`M${x0 - 10} ${y1 + 12} L${x0 - 10} ${y1 - 4} L${m} ${y2 - 14} L${x1 + 10} ${y1 - 4} L${x1 + 10} ${y1 + 12} L${x1 - 4} ${y1 + 12} L${m} ${y2 + 8} L${x0 + 4} ${y1 + 12}Z`, MANOR.trim, 2.8);
  return s + rct(m - 5, y2 - 26, 10, 14, MANOR.trim, 2.2) + circ(m, y2 - 33, 9, MANOR.trim, 2.4);
}
// Ivy climbing a wall: leaves scattered up a few stems.
function manorIvy(seed, pts, n) {
  const r = rng(seed); let s = pth(smooth(pts), 'none', 4, '#4a5a30');
  for (let i = 0; i < n; i++) {
    const t = r() * (pts.length - 1), k = Math.floor(t), u = t - k, a = pts[k], b = pts[Math.min(pts.length - 1, k + 1)];
    const x = a[0] + (b[0] - a[0]) * u + (r() - .5) * 46, y = a[1] + (b[1] - a[1]) * u + (r() - .5) * 26, q = 7 + r() * 5;
    s += pth(`M${f(x)} ${f(y + q)} C${f(x - q * 1.3)} ${f(y + q * .3)} ${f(x - q)} ${f(y - q)} ${f(x)} ${f(y - q * .5)} C${f(x + q)} ${f(y - q)} ${f(x + q * 1.3)} ${f(y + q * .3)} ${f(x)} ${f(y + q)}Z`, ['#5d7a3a', '#6f8c45', '#a8602e', '#4d6a33'][Math.floor(r() * 4)], 1.5);
  }
  return s;
}
// A long log lying on its side, cut end towards us at the left.
function longLog(x, y, len, r, rot = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${rot})`, rct(0, -r, len, r * 2, '#7f5732', 2.8, INK, { rx: r }) + pth(`M${r * 2} ${f(-r * .4)} H${f(len * .6)} M${f(len * .3)} ${f(r * .3)} H${f(len * .86)}`, 'none', 1.6, '#573a1f') +
    ell(r * .7, 0, r * .72, r * .96, '#dcae6e', 2.6) + ell(r * .7, 0, r * .42, r * .58, 'none', 1.3, '#a7783f') + circ(r * .7, 0, r * .14, '#a7783f', 0, 'none'));
}

let MANOR_USES = 0;
function manorHouse(o = {}) {
  const M = MANOR, W = { lit: o.lit, dark: o.ogre && !o.lit };
  let s = ell(0, 6, 440, 20, 'rgba(40,40,20,.2)', 0, 'none');
  // chimneys behind the roof
  s += manorChimney(-262, -300, 150, 2) + manorChimney(-96, -318, 128, 2) + manorChimney(250, -304, 152, 3);
  // the long slate roof
  s += pth('M-396 -232 L-336 -352 L336 -352 L396 -232Z', M.roof, 3.2);
  let tiles = '';
  for (let i = 0; i < 7; i++) { let d = `M${-414 + (i % 2) * 9} ${-342 + i * 17}`; for (let k = 0; k < 46; k++) d += ' q9 8 18 0'; tiles += d; }
  s += `<clipPath id="manorRoof${++MANOR_USES}"><path d="M-393 -234 L-334 -350 L334 -350 L393 -234Z"/></clipPath><g clip-path="url(#manorRoof${MANOR_USES})">${pth(tiles, 'none', 1.5, M.roofDark)}</g>`;
  // the wall, and its windows
  s += rct(-380, -234, 760, 234, M.stone, 3) + rct(-380, -234, 760, 234, 'url(#ashlar)', 0, 'none', { opacity: .3 });
  s += rct(-386, -240, 772, 12, M.trim, 2.6) + rct(-384, -122, 768, 8, M.trim, 2) + rct(-388, -14, 776, 16, M.shade, 2.6);
  for (const x of [-172, 122]) s += manorWindow(x, -212, 50, 66, 2, 2, W) + manorWindow(x, -100, 50, 70, 2, 2, W);
  // the side wings, coming forward
  for (const k of [-1, 1]) {
    const a = k < 0 ? -376 : 206, b = a + 170, m = a + 85;
    s += manorGable(a, b, -244, -374) + rct(a - 3, -124, 176, 8, M.trim, 2) + rct(a - 5, -14, 180, 16, M.shade, 2.6);
    s += manorWindow(m - 20, -318, 40, 44, 2, 1, W) + manorWindow(m - 48, -212, 96, 68, 3, 2, W) + manorWindow(m - 52, -102, 104, 74, 3, 2, W);
  }
  // the middle: a porch, the owl over the door, and a window above it
  s += manorGable(-84, 84, -262, -388) + rct(-87, -144, 174, 8, M.trim, 2) + manorWindow(-42, -236, 84, 66, 3, 2, W) + manorWindow(-16, -334, 32, 36, 2, 1, W);
  s += rct(-66, -136, 132, 124, M.stone, 2.8) + pth('M-78 -134 L0 -176 L78 -134Z', M.trim, 2.8) + g('translate(0,-146)', owlBadge(0, 0, 1.25));
  for (const k of [-1, 1]) s += rct(k * 54 - 9, -130, 18, 118, M.trim, 2.6) + rct(k * 54 - 13, -134, 26, 9, M.trim, 2.4) + rct(k * 54 - 13, -20, 26, 9, M.trim, 2.4);
  s += pth('M-36 -10 L-36 -92 Q-36 -118 0 -120 Q36 -118 36 -92 L36 -10Z', M.door, 3) + pth('M0 -119 V-10 M-18 -108 V-12 M18 -108 V-12', 'none', 1.8, '#2f4433') + circ(9, -58, 4.4, GOLD, 1.6) + pth('M-34 -84 h16 M-34 -34 h16 M34 -84 h-16 M34 -34 h-16', 'none', 4, '#2c2a2a');
  for (let i = 0; i < 3; i++) s += rct(-58 - i * 12, -12 + i * 6, 116 + i * 24, 8, '#cfc3a6', 2.4);
  // ivy up the left-hand wing
  s += manorIvy(5, [[-366, 0], [-372, -80], [-352, -150], [-366, -220], [-330, -270]], 62) + manorIvy(8, [[-352, -120], [-300, -130], [-262, -126]], 18);
  // the flagpole on the middle gable: empty, in this part
  s += ln(0, -420, 0, -540, INK, 7) + ln(0, -420, 0, -540, '#cfc3a6', 3.6) + circ(0, -544, 7, GOLD, 2) + pth('M3 -530 q10 40 2 96', 'none', 1.6, '#8a7a5a');
  if (o.flag) s += `<g class="flag">${pth('M3 -536 L92 -518 L3 -484Z', LORD_GREEN, 2.6) + owlBadge(30, -512, 1.2)}</g>`;
  if (o.ogre) {
    // a shutter hanging off, a cracked pane stuffed with a rag, soot
    s += g('translate(298,-212) rotate(17)', rct(52, 2, 22, 70, M.door, 2.4) + pth('M56 16 h14 M56 30 h14 M56 44 h14 M56 58 h14', 'none', 1.8, '#2f4433'));
    s += pth('M-316 -84 l10 14 l-8 8 l14 12 M-306 -70 l12 -4 M-300 -62 l10 8', 'none', 2, '#e8eef0') + pth('M-286 -56 C-296 -70 -276 -80 -268 -68 C-258 -62 -268 -46 -286 -56Z', '#a9593f', 2);
    // logs heaped against the walls, up over the lower windows
    const pile = (x, rows, n, r, seed) => { const q = rng(seed); let t = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < n - j; i++) t += g(`translate(${f(x + r + j * r + i * 2 * r + (q() - .5) * 3)},${f(-r - j * r * 1.74)})`, circ(0, 0, r, '#7a5230', 2.8) + circ(0, 0, r * .8, '#dcae6e', 1.6) + circ(0, 0, r * .52, 'none', 1.2, '#a7783f') + circ(0, 0, r * .22, 'none', 1.2, '#a7783f')); return t; };
    s += longLog(-452, -126, 190, 17, 5) + pile(-456, 5, 8, 18, 3) + longLog(208, -158, 220, 18, -7) + pile(190, 6, 8, 18, 9) + pile(-146, 2, 3, 15, 4);
    s += longLog(96, 2, 210, 15, 3) + longLog(-330, 8, 200, 14, -3);
  } else {
    // clipped bushes and flower beds either side of the steps
    for (const k of [-1, 1]) { s += pth(`M${k * 92} 0 C${k * 78} -46 ${k * 92} -92 ${k * 104} -96 C${k * 116} -92 ${k * 130} -46 ${k * 116} 0Z`, '#4f7a3a', 2.8) + pth(`M${k * 96} -30 q${k * 6} 6 ${k * 12} 2 M${k * 98} -58 q${k * 5} 5 ${k * 10} 1`, 'none', 1.8, '#31521f'); }
    const q = rng(31);
    for (const [a, b] of [[-360, -140], [140, 360]]) {
      s += pth(`M${a} 4 Q${(a + b) / 2} -26 ${b} 4Z`, '#5f8a42', 2.4);
      for (let x = a + 12; x < b - 8; x += 13) { const y = -4 - 11 * Math.sin((x - a) / (b - a) * Math.PI) - q() * 8; s += ln(x, 2, x, y, '#3f6a2c', 2) + circ(x, y, 5 + q() * 2, ['#d9534a', '#f0c04a', '#f4ecd6', '#8d6bb0'][Math.floor(q() * 4)], 1.5) + circ(x, y, 1.8, '#f6d24a', 0, 'none'); }
    }
  }
  return s;
}

// The front gate and garden wall, with the sign on it. (0,0) is the middle
// of the gateway at ground level. o.sign: the KEEP OUT sign, hanging by one
// nail (its group is .keepout, so it can creak); o.reach: how far the wall
// runs to each side; o.open: the gates standing open, and one of them broken.
function keepOutSign() {
  return circ(-44, -22, 4, '#6d777e', 1.6) + `<g class="keepout" style="transform-origin:-44px -22px">${g('rotate(13 -44 -22)', rct(-66, -34, 132, 62, '#c9a46c', 3, INK, { rx: 3 }) + pth('M-60 -14 h118 M-58 10 h114', 'none', 1.4, '#94713f') +
    `<text x="0" y="-6" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="25" fill="#7b1f1c">KEEP</text><text x="0" y="20" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="25" fill="#7b1f1c">OUT!</text>` + circ(-44, -22, 3.4, '#4d555b', 1) + circ(46, -24, 2.6, '#2c2016', 0, 'none'))}</g>`;
}
function manorGate(o = {}) {
  const R = o.reach || 620, w = 96;
  let s = '';
  for (const k of [-1, 1]) {
    s += rct(k < 0 ? -R : w + 20, -62, R - w - 20, 64, '#b7ab90', 3) + rct(k < 0 ? -R : w + 20, -62, R - w - 20, 64, 'url(#ashlar)', 0, 'none', { opacity: .6 }) + rct(k < 0 ? -R - 4 : w + 16, -72, R - w - 12, 13, '#d3c8ae', 2.6);
    // gateposts, each with a stone owl
    s += rct(k * (w + 22) - 24, -190, 48, 192, '#c6ba9d', 3) + rct(k * (w + 22) - 24, -190, 48, 192, 'url(#ashlar)', 0, 'none', { opacity: .35 }) + rct(k * (w + 22) - 31, -200, 62, 14, '#ddd2b8', 2.8) + rct(k * (w + 22) - 29, -8, 58, 12, '#ddd2b8', 2.6);
    s += g(`translate(${k * (w + 22)},-230)`, pth('M-17 30 C-24 4 -20 -18 -15 -28 L-9 -18 L0 -22 L9 -18 L15 -28 C20 -18 24 4 17 30Z', '#cfc4aa', 2.8) + circ(-7, -8, 6, '#e8dfca', 1.8) + circ(7, -8, 6, '#e8dfca', 1.8) + circ(-7, -8, 2, INK, 0, 'none') + circ(7, -8, 2, INK, 0, 'none') + pth('M-3 -1 L0 4 L3 -1Z', '#9a8e72', 1.4) + pth('M-8 12 q4 4 8 0 q4 4 8 0 M-6 20 q3 3 6 0 q3 3 6 0', 'none', 1.6, '#8f8468'));
  }
  // the wooden gates, shut, with a good gap underneath: just right for a cat
  const gap = o.gap === undefined ? 52 : o.gap;
  if (o.open) {
    // standing open: the right-hand one swung back against the wall, and the
    // left-hand one hanging by its bottom hinge
    for (const k of [-1, 1]) {
      let t = '';
      for (let i = 0; i < 5; i++) { const x = k * (8 + i * 9), h = 122 + (4 - i) * 8; t += pth(`M${x - 4} -14 L${x - 4} ${-h} L${x} ${-h - 9} L${x + 4} ${-h} L${x + 4} -14Z`, '#7d6142', 2.4); }
      t += pth(`M${k * 2} -30 L${k * 50} -30 M${k * 2} -108 L${k * 50} -108`, 'none', 10, INK, { 'stroke-linecap': 'butt' }) + pth(`M${k * 2} -30 L${k * 50} -30 M${k * 2} -108 L${k * 50} -108`, 'none', 6, '#94744c', { 'stroke-linecap': 'butt' });
      s += g(`translate(${k * (w + 4)},0) ${k < 0 ? 'rotate(13)' : ''} scale(${k < 0 ? -1 : 1},1)`, k < 0 ? g('scale(-1,1)', g('scale(-1,1)', t)) : g('scale(-1,1)', t));
    }
    return s;
  }
  for (const k of [-1, 1]) {
    for (let i = 0; i < 5; i++) { const x = k * (9 + i * 18), h = 122 + i * 8; s += pth(`M${x - 7} ${-gap} L${x - 7} ${-h} L${x} ${-h - 10} L${x + 7} ${-h} L${x + 7} ${-gap}Z`, '#7d6142', 2.4); }
    const a = -gap - 14, d = `M${k * 4} ${a} L${k * (w - 3)} ${a} M${k * 4} -112 L${k * (w - 3)} -112 M${k * 8} ${a} L${k * (w - 8)} -112`;
    s += pth(d, 'none', 10, INK, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 6, '#94744c', { 'stroke-linecap': 'butt' });
    s += rct(k * (w - 4) - 5, a - 6, 10, 12, '#4d555b', 1.6) + rct(k * (w - 4) - 5, -118, 10, 12, '#4d555b', 1.6);
  }
  if (o.sign) s += g('translate(8,-98)', keepOutSign());
  return s;
}

/* =====================================================================
   PART FOUR · the long room
   One room, always the same, for pages 21 to 35: from the left, the tall
   window with its long curtains; the stack of books nobody has opened; the
   old lord's portrait, hanging crooked; the long polished table; and the
   great fireplace, stone cold. Only the light and what is going on in it
   change. (Part Five comes back to it, in front of the portrait.)
   o.light: 'rain' (a grey, wet afternoon), 'clear' (the rain is over) or
   'gold' (the low evening sun pouring in); o.view: what is outside, drawn
   in the picture's own coordinates; o.behind: anything that stands between
   the table and the wall; o.noTable, o.noCoins, o.noBooks, o.noPortrait; o.portrait: options
   for lordPortrait; o.swing: how it hangs (-8, crooked).
   ===================================================================== */
const ROOM = { floor: 566, win: [116, 92, 300, 400], rail: 70, portrait: [640, 92, 168], table: [520, 1092, 520], hearth: [910, 1150], books: [452, 712] };

// Outside the long room: the mountain, bare halfway up, the woodlot gone to
// stumps, and the farmer's muddy field far below.
function roomView(light) {
  const gold = light === 'gold', rain = light === 'rain';
  let s = rct(60, 60, 420, 470, gold ? 'url(#skyGold)' : rain ? '#93a1ae' : 'url(#skyDay)', 0, 'none');
  if (!gold) for (const [x, y, w] of rain ? [[170, 130, 150], [330, 118, 170], [250, 160, 150]] : [[360, 150, 90]]) s += rain ? cloud(x, y, w).replace(/#fdfdfb/g, '#75838f').replace(/#8fa6c4/g, '#55626e').replace(/#b8c8dc/g, '#5f6d79') : cloud(x, y, w);
  s += northMountain(300, 404, 470, 250, CUTTING.later, { wash: true, track: true });
  s += pth('M40 400 C140 384 300 396 480 386 L480 560 L40 560Z', gold ? '#c2a95c' : '#a9a064', 2.4, '#6a6234');
  const q = rng(12);
  for (let i = 0; i < 26; i++) { const x = 100 + q() * 340, y = 410 + q() * 84, k = .5 + (y - 400) / 130; s += rct(x - 7 * k, y - 9 * k, 14 * k, 10 * k, '#7a5636', 1.4, '#4a2e18') + ell(x, y - 9 * k, 7 * k, 3 * k, '#e3c08a', 1.2, '#4a2e18'); }
  if (rain) { let d = ''; for (let i = 0; i < 46; i++) { const x = 90 + q() * 350, y = 80 + q() * 400; d += `M${f(x)} ${f(y)} l-5 20`; } s += pth(d, 'none', 1.8, 'rgba(225,238,248,.75)'); }
  return s;
}

let LR_USES = 0;
function longRoom(o = {}) {
  const light = o.light || 'rain', gold = light === 'gold', dim = light === 'rain', F = ROOM.floor, id = 'lr' + (++LR_USES);
  const [wx, wy, ww, wh] = ROOM.win;
  const wall = gold ? '#dcc190' : dim ? '#a2937f' : '#bfae8f', oak = gold ? '#8f6238' : dim ? '#65503f' : '#7a5a3d', oakD = gold ? '#6d4726' : dim ? '#493a2f' : '#5a412c';
  let s = rct(-200, -200, 1600, F + 200, wall, 0, 'none');
  // faded paper, with the old lord's owls on it, peeling in one corner
  for (let y = 100; y < 350; y += 62) for (let x = 20 + (y % 124 ? 46 : 0); x < 1200; x += 92) s += g(`translate(${x},${y}) scale(.9)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, gold ? '#b79555' : dim ? '#8a7b68' : '#a6946f', { opacity: .7 }));
  // oak panelling up to the height of a man's chest, and the skirting
  s += rct(-200, 374, 1600, F - 374, oak, 2.6) + rct(-200, 366, 1600, 12, oakD, 2.4) + rct(-200, F - 24, 1600, 26, oakD, 2.6);
  for (let x = 12; x < 1200; x += 88) s += rct(x, 396, 66, F - 440, 'none', 2.4, oakD) + rct(x + 7, 403, 52, F - 454, 'none', 1.4, 'rgba(0,0,0,.28)');
  // the ceiling beam
  s += rct(-200, -20, 1600, 58, oakD, 3) + ln(-200, 30, 1400, 30, 'rgba(0,0,0,.3)', 6);
  for (const x of [34, 560, 880, 1170]) s += pth(`M${x - 17} 36 L${x - 17} 64 Q${x - 17} 88 ${x} 92 Q${x + 17} 88 ${x + 17} 64 L${x + 17} 36Z`, oak, 2.6);
  // the floor: wide old boards, running away from us
  s += rct(-200, F, 1600, 800 - F + 200, gold ? '#b98548' : dim ? '#7f664c' : '#9b7750', 2.8);
  for (let i = -9; i <= 9; i++) s += ln(600 + i * 74, F, 600 + i * 152, 800, gold ? '#85592c' : '#5b4632', 2);
  const q = rng(3);
  for (let i = 0; i < 18; i++) { const k = Math.floor(q() * 18) - 9, t = q(), y = F + 14 + t * 200, xa = 600 + k * (74 + 78 * (y - F) / (800 - F)), xb = 600 + (k + 1) * (74 + 78 * (y - F) / (800 - F)); s += ln(xa, y, xb, y, gold ? '#85592c' : '#5b4632', 1.8); }
  // the evening sun: a soft beam, and the window lying across the floor
  if (gold) {
    const P = (u, v) => [430 + u * 330 + v * 150, F + 26 + v * 176];
    s += `<linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="${wx + ww * .5}" y1="${wy + wh * .4}" x2="680" y2="${F + 120}"><stop offset="0" stop-color="#ffedb0" stop-opacity=".7"/><stop offset="1" stop-color="#ffedb0" stop-opacity=".1"/></linearGradient>`;
    s += pth(`M${wx} ${wy} L${wx + ww} ${wy} L${pt(P(1, 0))} L${pt(P(1, 1))} L${pt(P(0, 1))} L${wx} ${wy + wh}Z`, `url(#${id}b)`, 0, 'none');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const u0 = i / 3 + .02, u1 = (i + 1) / 3 - .02, v0 = j ? .4 : .02, v1 = j ? .98 : .34;
      s += pth(`M${pt(P(u0, v0))} L${pt(P(u1, v0))} L${pt(P(u1, v1))} L${pt(P(u0, v1))}Z`, 'rgba(255,240,178,.62)', 0, 'none');
    }
  }
  // ---- the window ----
  s += rct(wx - 22, wy - 22, ww + 44, wh + 44, MANOR.trim, 3) + `<clipPath id="${id}"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath><g clip-path="url(#${id})">${o.view || roomView(light)}</g>`;
  s += rct(wx, wy, ww, wh, 'url(#leaded)', 0, 'none', { opacity: .16 }) + rct(wx, wy, ww, wh, 'none', 3);
  for (let i = 1; i < 3; i++) s += rct(wx + ww * i / 3 - 6, wy, 12, wh, MANOR.trim, 2.2);
  s += rct(wx, wy + wh * .34 - 6, ww, 12, MANOR.trim, 2.2) + rct(wx - 36, wy + wh + 14, ww + 72, 16, MANOR.trim, 2.6);
  // ---- the fireplace, cold, with a heap of ash and the ogre's rubbish ----
  const [hx, hx1] = ROOM.hearth, hm = (hx + hx1) / 2;
  s += rct(hx, 246, hx1 - hx, F - 246, '#b9ab93', 3) + rct(hx, 246, hx1 - hx, F - 246, 'url(#ashlar)', 0, 'none', { opacity: .55 }) + rct(hx - 18, 228, hx1 - hx + 36, 24, '#d3c7ad', 3);
  s += pth(`M${hx + 42} ${F} L${hx + 42} 380 Q${hx + 42} 330 ${hm} 326 Q${hx1 - 42} 330 ${hx1 - 42} 380 L${hx1 - 42} ${F}Z`, '#2a211c', 3) + pth(`M${hx + 60} ${F} Q${hm} ${F - 44} ${hx1 - 60} ${F}Z`, '#857d74', 2.4);
  s += g(`translate(${hm},286)`, owlBadge(0, 0, 1.7)) + pth(`M${hx + 52} 350 L${hx + 78} 336 M${hx + 46} 372 L${hx + 92} 336 M${hx + 48} 350 Q${hx + 62} 356 ${hx + 70} 342`, 'none', 1.3, 'rgba(235,235,230,.6)');
  s += rct(hx - 34, F - 4, hx1 - hx + 68, 22, '#a3967f', 2.8);
  // ---- the portrait ----
  const [px, py, pw] = ROOM.portrait;
  if (!o.noPortrait) s += `<g class="portrait">${g(`translate(${px},${py}) rotate(${o.swing === undefined ? -8 : o.swing})`, lordPortrait(pw, o.portrait || {}))}</g>`;
  // ---- the curtains: rail, rings, and two long falls of faded teal ----
  s += `<g class="curtains">${longCurtains(gold, dim)}</g>`;
  if (o.behind) s += o.behind;
  if (!o.noTable) s += longTable(o);
  if (!o.noBooks) s += g(`translate(${ROOM.books[0]},${ROOM.books[1]})`, unopenedBooks());
  // the light: grey and flat in the rain, pouring in across the floor later
  if (dim) s += rct(-200, -200, 1600, 1300, 'rgba(38,34,56,.2)', 0, 'none', { 'pointer-events': 'none' });
  return s;
}
function longCurtains(gold, dim) {
  const C = gold ? '#5e8f97' : dim ? '#43636c' : '#4f7c86', D = gold ? '#417078' : dim ? '#2f4b54' : '#386069', y = ROOM.rail, [wx, , ww] = ROOM.win;
  let s = `<g class="rail4">${ln(48, y, 486, y, INK, 13) + ln(48, y, 486, y, '#8a6038', 8.6) + circ(44, y, 10, GOLD, 2.4) + circ(490, y, 10, GOLD, 2.4)}</g>`;
  for (const [a, b, k] of [[58, 134, 1], [398, 476, -1]]) {
    const L = 590, waist = 400, m = k > 0 ? a : b, tie = m + k * 34;
    const x0 = k > 0 ? a : b, x1 = k > 0 ? b : a;
    let d = `M${x0} ${y + 8} L${x1} ${y + 8} C${x1 - k * 2} ${y + 130} ${tie + k * 22} ${waist - 70} ${tie} ${waist} C${tie + k * 14} ${waist + 60} ${tie + k * 22} ${L - 40} ${tie + k * 26} ${L}`;
    for (let i = 0; i < 3; i++) d += ` q${-k * 10} 9 ${-k * 20} 0`;
    s += `<g class="fall4">` + pth(d + ` L${x0} ${L} Z`, C, 3);
    for (const [u, v] of [[.28, .3], [.56, .56], [.82, .84]]) s += pth(`M${f(x0 + (x1 - x0) * u)} ${y + 12} C${f(x0 + (x1 - x0) * u)} ${y + 150} ${f(x0 + k * 34 * v)} ${waist - 70} ${f(x0 + k * 34 * v)} ${waist} C${f(x0 + k * 40 * v)} ${waist + 60} ${f(x0 + k * 56 * v)} ${L - 60} ${f(x0 + k * 58 * v)} ${L}`, 'none', 2.2, D);
    s += pth(`M${x0 - k * 3} ${waist - 9} Q${f(x0 + k * 18)} ${waist + 9} ${tie + k * 4} ${waist - 7} L${tie + k * 4} ${waist + 8} Q${f(x0 + k * 18)} ${waist + 23} ${x0 - k * 3} ${waist + 6}Z`, GOLD, 2.2) + '</g>';
    for (let i = 0; i < 4; i++) { const x = a + 8 + (b - a - 16) * i / 3; s += `<g class="ring4">${circ(x, y, 9.5, 'none', 5, INK) + circ(x, y, 9.5, 'none', 2.6, '#d9b25a')}</g>`; }
  }
  return s;
}
// A tall stack of the old lord's books, never opened since, with a letter
// to the king on top, never sent. Its foot at 0,0; o.n books.
function unopenedBooks(o = {}) {
  const r = rng(14), cols = ['#8e2f2a', '#2b4a8b', '#4f7d3a', '#b8862f', '#6b3f7e', '#2f6b6b'], n = o.n || 8;
  let s = ell(0, 2, 62, 8, 'rgba(30,20,10,.25)', 0, 'none'), y = 0;
  for (let i = 0; i < n; i++) {
    const w = 92 + r() * 22 - i * 1.5, h = 15 + r() * 8, dx = (r() - .5) * 14;
    s += rct(dx - w / 2, y - h, w, h, cols[i % 6], 2.2, INK, { rx: 2 }) + rct(dx + w / 2 - 12, y - h + 3, 10, h - 6, '#f4ecd6', 1) + rct(dx - w / 2 + 12, y - h + 2, 5, h - 4, GOLD, 0, 'none') + rct(dx - w / 2 + 24, y - h * .64, w * .36, 3, GOLD, 0, 'none');
    y -= h;
  }
  // dust, a cobweb, and the letter
  s += pth(`M-40 ${f(y)} q10 -5 20 0 q12 -6 24 0 q10 -4 20 0`, 'none', 2, 'rgba(240,238,230,.8)');
  if (!o.noLetter) s += g(`translate(6,${f(y - 5)}) rotate(-5)`, rct(-34, -9, 68, 12, '#fbf6e6', 2) + pth('M-34 -9 L0 -1 L34 -9', 'none', 1.5) + circ(2, -1, 6, '#b5342a', 1.6));
  return s;
}
// The long table, seen from the side, its top at y = ROOM.table[2].
function longTable(o = {}) {
  const [x0, x1, y] = ROOM.table, T = '#7d4d2c', D = '#56331c';
  let s = ell((x0 + x1) / 2, 752, (x1 - x0) * .56, 16, 'rgba(25,15,8,.3)', 0, 'none');
  for (const x of [x0 + 46, x1 - 46]) {
    s += pth(`M${x - 13} ${y + 34} L${x - 13} ${y + 62} Q${x - 34} ${y + 96} ${x - 15} ${y + 132} Q${x - 26} ${y + 166} ${x - 13} ${y + 196} L${x - 22} 748 L${x + 22} 748 L${x + 13} ${y + 196} Q${x + 26} ${y + 166} ${x + 15} ${y + 132} Q${x + 34} ${y + 96} ${x + 13} ${y + 62} L${x + 13} ${y + 34}Z`, T, 3);
    s += pth(`M${x - 17} ${y + 62} h34 M${x - 15} ${y + 132} h30 M${x - 13} ${y + 196} h26`, 'none', 3, D);
  }
  s += rct(x0 + 40, y + 200, x1 - x0 - 80, 14, T, 2.6);
  s += rct(x0 + 18, y + 14, x1 - x0 - 36, 30, D, 2.8) + pth(`M${x0 - 14} ${y} L${x1 + 14} ${y} L${x1 + 8} ${y + 18} L${x0 - 8} ${y + 18}Z`, '#95603a', 3) + ln(x0, y + 5, x1, y + 5, 'rgba(255,230,180,.4)', 3);
  if (!o.noCoins) s += tableCoins(o);
  return s;
}
// What is on it: coins in towers and drifts, and one candle.
function tableCoins(o = {}) {
  const [x0, x1, y] = ROOM.table, r = rng(6);
  let s = '';
  for (const [x, n, q, silver] of [[x0 + 30, 11, 15, 0], [x0 + 62, 15, 15, 1], [x0 + 95, 8, 15, 0], [x0 + 128, 5, 15, 1], [x1 - 40, 13, 15, 0], [x1 - 73, 17, 15, 0], [x1 - 106, 9, 15, 1], [x1 - 138, 6, 15, 0]]) s += coinStack(x, y + 5, n, q, !!silver);
  for (const [cx, w, n] of [[x0 + 196, 44, 20], [x1 - 196, 48, 24]]) for (let i = 0; i < n; i++) { const t = i / n, sp = w * (1 - t); s += coinTilt(cx + (r() - .5) * 2 * sp, y + 1 - t * 34 - r() * 4, 12, (r() - .5) * 60); }
  s += g(`translate(${x1 - 4},${y + 2})`, rct(-17, -7, 34, 7, GOLD, 2) + rct(-6, -46, 12, 40, '#f4ecd6', 2) + pth('M-6 -42 q-5 12 0 20 M6 -44 q5 8 1 18', 'none', 2.4, '#e2d6b4') + `<g class="flicker">${pth('M0 -46 C-9 -56 -3 -64 0 -74 C3 -64 9 -56 0 -46Z', '#ffcf5a', 1.8)}</g>` + circ(0, -60, 46, 'url(#glowWarm)', 0, 'none'));
  return s;
}
// A long cool morning shadow on the ground, falling away to the left.
function longShadow(x, y, len, h, o = .17) {
  return ell(x - len / 2, y, len / 2, h / 2, `rgba(48,56,104,${o})`, 0, 'none');
}
// A band of mist lying in the low ground.
function mist(x0, x1, y, h, o = .5) {
  const m = (x0 + x1) / 2, w = x1 - x0;
  return pth(`M${f(x0)} ${f(y)} C${f(x0 + w * .2)} ${f(y - h)} ${f(m - w * .1)} ${f(y - h * .4)} ${f(m)} ${f(y - h * .7)} C${f(m + w * .2)} ${f(y - h * 1.1)} ${f(x1 - w * .1)} ${f(y - h * .4)} ${f(x1)} ${f(y)} C${f(x1 - w * .2)} ${f(y + h * .5)} ${f(x0 + w * .2)} ${f(y + h * .5)} ${f(x0)} ${f(y)}Z`, `rgba(255,250,236,${o})`, 0, 'none');
}

/* ---------- the bare mountain ---------- */
// The Northern Mountain as it is all through Part Four, but without the
// felled trees lying on its slope: from close up they can seem to stick out
// of someone standing in front of them. o.logs puts them back.
function bareMountain(cx, by, w, h, o = {}) {
  const m = northMountain(cx, by, w, h, CUTTING.later, Object.assign({ wash: true, track: true }, o));
  return o.logs ? m : m.replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '');
}

/* ---------- roads and tracks ---------- */
// Points every so often along a smooth curve: [x, y, angle, how far along 0–1].
function alongCurve(pts, n) {
  const out = [], seg = pts.length - 1, at = i => pts[Math.max(0, Math.min(seg, i))];
  const pos = u => {
    const i = Math.min(seg - 1, Math.floor(u * seg)), t = u * seg - i, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const b = (a, c, d, e) => { const c1 = c + (d - a) / 6, c2 = d - (e - c) / 6, m = 1 - t; return m * m * m * c + 3 * m * m * t * c1 + 3 * m * t * t * c2 + t * t * t * d; };
    return [b(p0[0], p1[0], p2[0], p3[0]), b(p0[1], p1[1], p2[1], p3[1])];
  };
  for (let k = 0; k <= n; k++) {
    const u = k / n, p = pos(u), q = pos(Math.min(1, u + .004)), q0 = pos(Math.max(0, u - .004));
    out.push([p[0], p[1], Math.atan2(q[1] - q0[1], q[0] - q0[0]), u]);
  }
  return out;
}
// One paw print, pointing along ang; k is its size and flat squashes it, as
// when it is seen lying on the ground.
function pawPrint(x, y, ang, k, flat, col) {
  return g(`translate(${f(x)},${f(y)}) scale(1,${flat}) rotate(${f(ang * 180 / Math.PI + 90)}) scale(${f(k * 10) / 10})`,
    ell(0, 2, 4, 3.4, col, 0, 'none') + circ(-4.2, -3.2, 1.7, col, 0, 'none') + circ(-1.4, -5.2, 1.7, col, 0, 'none') + circ(1.6, -5.2, 1.7, col, 0, 'none') + circ(4.3, -3.2, 1.7, col, 0, 'none'));
}
// Paw prints all along a curve. size(u) and gap(u) say how big they are and
// how far apart, u being how far along (0 to 1), so they can shrink away
// into the distance.
function pawTrail(pts, size, gap, flat = 1, col = '#a0612e') {
  const c = alongCurve(pts, 260); let next = 0, run = 0, side = 1, s = '';
  for (let i = 1; i < c.length; i++) {
    run += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    if (run < next) continue;
    const [x, y, a, u] = c[i], k = size(u);
    s += pawPrint(x - Math.sin(a) * side * k * 5, y + Math.cos(a) * side * k * 5 * flat, a, k, flat, col);
    side = -side; next = run + gap(u);
  }
  return s;
}

/* ---------- the carriage on the north road ---------- */
// The same carriage as in Part Three, with everyone who is riding in it now.
// o.king: his face; o.flagCls, o.coachman as for royalCarriage.
function northCoach(o = {}) {
  return royalCarriage(Object.assign({ king: { eyes: 'open', mouth: 'smile' }, princess: false, boots: '', flagCls: 'flag31' }, o)) + (o.two === false ? '' : twoAtWindow(-56, -156, 42, 40));
}

/* ---------- page 1 ---------- */

/* ---------- the map of the north ---------- */
// Grown from Part Three's “Two Roads North”. The bridge on the left, the
// bare mountain in the middle, and the road running east round its foot:
// the turnip farm, the windmill, the muddy field, and the old lord's house.
// All flat parchment, 600 × 500, the same every time.
//   o.coach: how far along the road the carriage is (0 at the bridge, 1 at
//            the house); a red dotted line shows the way it has come
//   o.boots: how far along Boots is; his paw prints run all the way there
const NORTH_ROAD = [[86, 364], [160, 378], [232, 392], [306, 398], [380, 390], [446, 366], [506, 322]];
const MINI = {
  farm: () => pth('M-26 0 L-26 -22 L-30 -22 L-12 -42 L16 -42 L30 -22 L26 -22 L26 0Z', '#efe0b8', 2, SEPIA) + pth('M-33 -20 L-13 -44 L17 -44 L33 -20Z', '#c9a04b', 2, SEPIA) + rct(-6, -16, 12, 16, '#7a4d2b', 1.6, SEPIA) + rct(10, -52, 8, 12, '#b9aa90', 1.6, SEPIA),
  turnip: () => pth('M0 -16 C13 -18 15 -3 4 3 L0 11 L-4 3 C-15 -3 -13 -18 0 -16Z', '#f7f1e6', 1.8, SEPIA) + pth('M-11 -9 C-9 -18 9 -18 11 -9 C6 -6 -6 -6 -11 -9Z', '#a35c9a', 0, 'none') + pth('M0 -16 C-2 -24 -10 -28 -13 -28 M0 -16 C0 -26 2 -30 4 -33 M0 -16 C3 -24 10 -26 14 -26', 'none', 3.4, '#5f8a3a', { 'stroke-linecap': 'round' }),
  mill: () => pth('M-15 0 L-10 -48 L10 -48 L15 0Z', '#b98f5e', 2, SEPIA) + pth('M-13 -46 Q0 -66 13 -46Z', '#6a5a4a', 2, SEPIA) + rct(-5, -14, 10, 14, '#4a3526', 1.4, SEPIA) + g('translate(0,-50) rotate(24)', [0, 90, 180, 270].map(a => g(`rotate(${a})`, ln(0, 0, 0, -36, SEPIA, 3) + rct(2, -35, 10, 26, '#f7efdb', 1.5, SEPIA))).join('')) + circ(0, -50, 3.6, SEPIA, 0, 'none'),
  field: () => pth('M-40 0 L-24 -30 L38 -30 L34 0Z', '#a8794a', 2, SEPIA) + pth('M-14 -30 C-8 -20 -22 -12 -16 0 M6 -30 C14 -20 2 -12 8 0 M24 -30 C30 -20 18 -10 24 0', 'none', 3.4, '#6e4824', { 'stroke-linecap': 'round' }),
  house: () => pth('M-38 0 L-38 -32 L38 -32 L38 0Z', '#e0cda2', 2, SEPIA) + pth('M-43 -30 L-27 -56 L27 -56 L43 -30Z', '#7f6a78', 2, SEPIA) + pth('M-28 -28 L-16 -50 L-4 -28Z M4 -28 L16 -50 L28 -28Z', '#e0cda2', 2, SEPIA) + rct(-6, -19, 12, 19, '#5a3a24', 1.6, SEPIA) + rct(-29, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(18, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(-2, -72, 8, 18, '#a89a88', 1.6, SEPIA)
};
function northMap(title, seed, o = {}) {
  let s = vigSheet(title, seed, 30);
  s += g('translate(306,286) scale(1.16)', miniMountain(0, 0, true));
  // the muddy creek, down off the bare slope and under the bridge
  const creek = 'M184 282 C170 306 112 316 100 352 C92 388 96 420 72 468';
  s += pth(creek, 'none', 15, '#5a5a44') + pth(creek, 'none', 11, '#949680');
  s += pth('M134 316 q4 -3 8 0 M92 400 q4 -3 8 0 M84 436 q4 -3 8 0', 'none', 1.4, '#dfe6e0', { 'stroke-linecap': 'round' });
  // the road: in from the west, over the bridge, round the mountain's foot
  const all = [[28, 374], [56, 364]].concat(NORTH_ROAD);
  s += pth(smooth(all), 'none', 15, SEPIA, { opacity: .55 }) + pth(smooth(all), 'none', 12, '#ecd6a2');
  const at = t => { const c = alongCurve(NORTH_ROAD, 200); return c[Math.round(t * 200)]; };
  s += g('translate(98,366) rotate(6)', rct(-17, -12, 34, 24, '#b0844f', 2, SEPIA) + ln(-8, -12, -8, 12, SEPIA, 1.2) + ln(1, -12, 1, 12, SEPIA, 1.2) + ln(10, -12, 10, 12, SEPIA, 1.2) + ln(-20, -13, 20, -13, SEPIA, 3) + ln(-20, 13, 20, 13, SEPIA, 3));
  // the places along it
  const place = (x, y, k, inner, lx, ly, label, anchor = 'middle') => g(`translate(${x},${y}) scale(${k})`, inner) + note(lx, ly, label, 24, anchor);
  s += place(226, 368, .92, MINI.farm() + g('translate(44,-6) scale(1.05)', MINI.turnip()), 232, 436, 'farm');
  s += place(322, 374, .98, MINI.mill(), 322, 442, 'windmill');
  s += place(424, 358, .92, MINI.field(), 430, 428, 'field');
  s += place(512, 306, 1, MINI.house(), 508, 222, 'old house');
  s += note(62, 336, 'bridge', 24, 'middle');
  s += g('translate(534,436)', compassRose(26));
  // Boots's paw prints, then the carriage's dotted line, then the two of them
  const upTo = t => { const c = alongCurve(NORTH_ROAD, 40).filter(p => p[3] <= t); return c.map(p => [p[0], p[1]]); };
  if (o.boots) {
    s += pawTrail(upTo(o.boots), () => 1, () => 13, 1, '#b4551e');
    if (o.showBoots !== false) { const [x, y] = at(o.boots); s += g(`translate(${f(x + 14)},${f(y + 5)}) scale(.36)`, bootsDashN00()); }
  }
  const went = [[28, 374], [56, 364]].concat(upTo(o.coach || .001));
  s += pth(smooth(went), 'none', 4, '#9e2b2f', { 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' });
  const [cx, cy] = at(o.coach || 0);
  s += g(`translate(${f(cx)},${f(cy + 6)}) scale(.25)`, royalCoach());
  return s;
}

/* ---------- coming in close ---------- */
// The people are drawn with ink lines that look right at ordinary size. Seen
// from close up the lines would come out much too fat, so this thins every
// ink line in a drawing (k: how much) and leaves its arms, legs and ropes
// as thick as they were.
function fineLines(svg, k) {
  const pair = (m, a, d, w1, b, w2) => `${a}#${f(+w2 + (w1 - w2) * k)}${b}#${w2}"`;
  svg = svg.replace(/(<path d="([^"]*)" fill="none" stroke="[^"]*" stroke-width=")([\d.]+)("[^>]*\/><path d="\2" fill="none" stroke="[^"]*" stroke-width=")([\d.]+)"/g, pair);
  svg = svg.replace(/(<line (x1="[^"]*" y1="[^"]*" x2="[^"]*" y2="[^"]*") stroke="[^"]*" stroke-width=")([\d.]+)("[^>]*\/><line \2 stroke="[^"]*" stroke-width=")([\d.]+)"/g, pair);
  return svg.replace(/stroke-width="(#?)([\d.]+)"/g, (m, done, w) => `stroke-width="${done || +w > 4 ? w : Math.round(w * k * 100) / 100}"`);
}

/* =====================================================================
   THE WINDMILL · page 10, half the mountain
   ===================================================================== */

/* ---------- the prince from behind ----------
   Standing with his back to us in his crimson cape, his head turned to the
   right far enough to see his cheek, one eye and the end of his nose. arms:
   { L: [elbow, hand], R: [elbow, hand] }, in his own units. Feet at 0,0.
   talk: true opens his mouth, for when he is the one speaking. */
function princeBack4(arms, talk) {
  const sp = PRINCE, H = sp.H, r = sp.headR, cy = -H + r * 1.15, neckY = cy + r * .92, shY = neckY + H * .03, shW = H * .14, w = H * .06;
  let s = '';
  // legs and shoes
  for (const k of [-1, 1]) s += limb(`M${f(k * shW * .4)} ${f(-H * .34)} L${f(k * shW * .5)} ${f(-H * .03)}`, H * .07, sp.socks) + ell(k * shW * .52, -H * .016, H * .046, H * .028, sp.shoes, 2.5);
  s += pth(`M${f(-shW * .95)} ${f(shY + H * .1)} L${f(shW * .95)} ${f(shY + H * .1)} L${f(shW * 1.08)} ${f(-H * .26)} Q0 ${f(-H * .24)} ${f(-shW * 1.08)} ${f(-H * .26)}Z`, sp.vest, 2.5);
  // the arms come out from under the cape
  for (const k of [-1, 1]) {
    const [e, h] = k < 0 ? arms.L : arms.R, sx = k * shW * .84, sy = shY + H * .035;
    const arm = limb(`M${f(sx)} ${f(sy)} L${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, w * 1.08, sp.shirt);
    let hand = '';
    const a = Math.atan2(h[1] - e[1], h[0] - e[0]);
    for (const b of [-.42, -.1, .22]) hand += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(a + b) * w * 1.25)} ${f(h[1] + Math.sin(a + b) * w * 1.25)}`, w * .34, sp.skin);
    hand += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(a - 1.1) * w * .95)} ${f(h[1] + Math.sin(a - 1.1) * w * .95)}`, w * .34, sp.skin) + circ(h[0], h[1], w * .6, sp.skin, 2.2);
    s += arm + hand;
  }
  // the neck, and the cape from his shoulders to his heels, with its gold hem
  s += rct(-r * .34, neckY - r * .3, r * .68, r * .6, sp.skin, 2.5);
  const b = -H * .055, W = shW * 1.75;
  s += pth(`M${f(-shW * .62)} ${f(shY - H * .03)} Q${f(-shW * 1.12)} ${f(shY - H * .02)} ${f(-shW * 1.14)} ${f(shY + H * .05)} C${f(-shW * 1.2)} ${f(-H * .5)} ${f(-W * .92)} ${f(-H * .24)} ${f(-W)} ${f(b)} Q${f(-W * .5)} ${f(b + H * .035)} 0 ${f(b + H * .02)} Q${f(W * .5)} ${f(b + H * .04)} ${f(W)} ${f(b - H * .004)} C${f(W * .92)} ${f(-H * .24)} ${f(shW * 1.2)} ${f(-H * .5)} ${f(shW * 1.14)} ${f(shY + H * .05)} Q${f(shW * 1.12)} ${f(shY - H * .02)} ${f(shW * .62)} ${f(shY - H * .03)} Q0 ${f(shY + H * .01)} ${f(-shW * .62)} ${f(shY - H * .03)}Z`, '#a3243a', 2.5);
  s += pth(`M${f(-W + 3)} ${f(b - 4)} Q${f(-W * .5)} ${f(b + H * .018)} 0 ${f(b + H * .003)} Q${f(W * .5)} ${f(b + H * .022)} ${f(W - 3)} ${f(b - 5)}`, 'none', 4, GOLD);
  for (const [x0, x1, k] of [[-.5, -.95, 1], [-.12, -.3, .8], [.26, .42, 1], [.6, 1.16, .9]]) s += pth(`M${f(shW * x0)} ${f(shY + H * .06)} C${f(shW * x0)} ${f(-H * .5)} ${f(shW * x1)} ${f(-H * .34)} ${f(shW * x1)} ${f(b - H * .05)}`, 'none', 2 * k, 'rgba(70,10,24,.6)');
  s += pth(`M${f(-shW * .66)} ${f(shY - H * .026)} Q0 ${f(shY + H * .026)} ${f(shW * .66)} ${f(shY - H * .026)} L${f(shW * .5)} ${f(shY - H * .058)} Q0 ${f(shY - H * .02)} ${f(-shW * .5)} ${f(shY - H * .058)}Z`, '#8a1c30', 2.2) + pth(`M${f(-shW * .62)} ${f(shY - H * .024)} Q0 ${f(shY + H * .028)} ${f(shW * .62)} ${f(shY - H * .024)}`, 'none', 2.6, GOLD);
  // his head, turned to the right: a cheek, an eye and the tip of a nose
  const X = u => f(u * r), Y = v => f(cy + v * r);
  let hd = pth(`M${X(.55)} ${Y(-.86)} C${X(.86)} ${Y(-.6)} ${X(.94)} ${Y(-.34)} ${X(.96)} ${Y(-.06)} Q${X(1.2)} ${Y(.1)} ${X(1.14)} ${Y(.2)} Q${X(1.08)} ${Y(.28)} ${X(.96)} ${Y(.25)} C${X(.98)} ${Y(.5)} ${X(.86)} ${Y(.86)} ${X(.5)} ${Y(.97)} C${X(.1)} ${Y(1.08)} ${X(-.5)} ${Y(.9)} ${X(-.7)} ${Y(.6)} L${X(-.4)} ${Y(-.7)}Z`, sp.skin, 2.5);
  hd += circ(r * .58, cy + r * .38, r * .18, '#e88f7e', 0, 'none', { opacity: .45 });
  hd += ell(r * .74, cy + r * .02, r * .13, r * .16, '#fff', 1.4) + ell(r * .8, cy + r * .02, r * .075, r * .11, INK, 0, 'none') + pth(`M${X(.58)} ${Y(-.3)} Q${X(.74)} ${Y(-.42)} ${X(.88)} ${Y(-.27)}`, 'none', 1.8) + (talk ? ell(r * .68, cy + r * .58, r * .1, r * .1, '#7a2a24', 1.5) : pth(`M${X(.66)} ${Y(.6)} Q${X(.78)} ${Y(.52)} ${X(.9)} ${Y(.55)}`, 'none', 1.8));
  hd += pth(`M${X(.94)} ${Y(-.34)} L${X(.76)} ${Y(-.5)} L${X(.62)} ${Y(-.28)} L${X(.5)} ${Y(-.46)} L${X(.42)} ${Y(.06)} L${X(.26)} ${Y(-.06)} C${X(.1)} ${Y(.1)} ${X(.14)} ${Y(.5)} ${X(.2)} ${Y(.62)} L${X(.06)} ${Y(.82)} L${X(-.06)} ${Y(.7)} L${X(-.22)} ${Y(.98)} L${X(-.36)} ${Y(.78)} L${X(-.56)} ${Y(.96)} L${X(-.66)} ${Y(.66)} L${X(-.92)} ${Y(.62)} C${X(-1.26)} ${Y(-.1)} ${X(-1.1)} ${Y(-1.04)} ${X(-.34)} ${Y(-1.24)} L${X(-.2)} ${Y(-1.36)} L${X(-.04)} ${Y(-1.25)} C${X(.5)} ${Y(-1.28)} ${X(1.02)} ${Y(-.9)} ${X(.94)} ${Y(-.34)}Z`, sp.hair, 2.5);
  hd += pth(`M${X(-.62)} ${Y(-.7)} q${X(.3)} ${f(-r * .34)} ${X(.7)} ${f(-r * .26)} M${X(-.78)} ${Y(-.1)} q${X(.04)} ${f(r * .3)} ${X(.2)} ${f(r * .5)} M${X(-.3)} ${Y(-.2)} q${X(-.04)} ${f(r * .34)} ${X(.08)} ${f(r * .6)} M${X(.1)} ${Y(-.86)} q${X(.3)} ${f(r * .06)} ${X(.44)} ${f(r * .3)}`, 'none', 1.5, '#5a3418');
  hd += ell(r * .3, cy + r * .2, r * .16, r * .22, sp.skin, 2) + pth(`M${X(.27)} ${Y(.12)} q${X(.1)} ${f(r * .06)} ${X(.03)} ${f(r * .18)}`, 'none', 1.3, 'rgba(120,60,30,.7)');
  return s + hd;
}

/* ---------- mud, and the water's way down it ----------
   A channel the rain has cut: it follows the points, from w0 wide at the top
   to w1 at the bottom, with a little brown water still lying in it. */
const MUD4 = { far: '#a57f50', near: '#805a35', dark: '#5f4126', edge: '#4a2f1a', wet: '#94795a', shine: '#e6dcc2' };
// Seeds, lying here and there: [x, y] each, k: their size.
function seeds4(list, k = 1) {
  return pth(list.map(([x, y]) => `M${f(x - 4.2 * k)} ${f(y)} q${f(4.2 * k)} ${f(-4.6 * k)} ${f(8.4 * k)} 0 q${f(-4.2 * k)} ${f(4.6 * k)} ${f(-8.4 * k)} 0Z`).join(''), '#f4d98c', 1.4 * Math.min(1, k), '#8a5e22');
}

/* =====================================================================
   THE MUDDY FIELD · page 16, the swales catch the rain
   ===================================================================== */

/* ---------- the field with its swales ----------
   The hillside seen from high up. Five long ditches run right across it,
   following the hill, each with its bank on the downhill side.
   SWALES4: [how far down the picture, how much the hill bulges, how wide]. */
const SWALES4 = [[286, 34, 13], [358, 42, 18], [448, 50, 24], [562, 58, 31], [706, 66, 40]];
function swaleLine4(j, dy = 0) {
  const [y0, b] = SWALES4[j], pts = [];
  for (let x = -40; x <= 1240; x += 64) pts.push([x, y0 + dy - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9)]);
  return pts;
}
// The middle of swale j, at x.
function swaleAt4(j, x) {
  const [y0, b] = SWALES4[j];
  return y0 - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9);
}
// o.full: the ditches brimming with silver water; o.rows: neat rows sown on
// the ground between them; o.from: where the rows start on the ground
// below the fourth swale, if something is standing at its left-hand end.
function swaleField4(o = {}) {
  let s = '';
  for (let j = 0; j < SWALES4.length; j++) {
    const w = SWALES4[j][2], mid = smooth(swaleLine4(j)), bank = smooth(swaleLine4(j, w * 1.02));
    // the damp soil below, where the water is soaking in
    if (o.full) s += pth(smooth(swaleLine4(j, w * 1.9)), 'none', w * 1.9, '#5f4128', { opacity: .5 });
    // the bank, the ditch, and the water in it
    s += pth(bank, 'none', w * 1.12 + 5, MUD4.edge) + pth(bank, 'none', w * 1.12, '#b98f5e') + pth(smooth(swaleLine4(j, w * .84)), 'none', w * .26, '#d0a975');
    s += pth(mid, 'none', w + 5, MUD4.edge) + pth(mid, 'none', w, o.full ? '#8fb1c6' : MUD4.dark);
    if (o.full) s += pth(smooth(swaleLine4(j, -w * .06)), 'none', w * .64, '#c9dde8') + pth(smooth(swaleLine4(j, -w * .14)), 'none', w * .2, '#f4fafc', { 'stroke-dasharray': `${f(w * 4.4)} ${f(w * 1.6)} ${f(w * 1.8)} ${f(w * 2.4)}` });
    if (o.rows && j < SWALES4.length) {
      const gap = (j + 1 < SWALES4.length ? SWALES4[j + 1][0] : 860) - SWALES4[j][0], n = j < 2 ? 1 : 2;
      for (let q = 0; q < n; q++) {
        const dy = w * 1.75 + (gap - w * 2.6) * (q + .8) / (n + .5), line = swaleLine4(j, dy);
        s += pth(smooth(line), 'none', 3 + j, '#6b4728', { opacity: .75 });
        const dots = []; for (let x = Math.max(20 + j * 9 + q * 13, o.from && j === 3 ? o.from : 0); x < 1200; x += 30 + j * 9) dots.push([x, swaleAt4(j, x) + dy - 1]);
        s += seeds4(dots, .62 + j * .2);
      }
    }
  }
  return s;
}

/* =====================================================================
   INSIDE THE CARRIAGE · page 18 (and Part Five uses it again)
   Purple velvet seats, facing each other, as on Part Three's page 43: the
   king on the left, the princess and the prince side by side on the right.
   ===================================================================== */
const VELVET4 = { seat: '#7a5288', back: '#694577', dark: '#4b2f58', lit: '#9a72a8', wall: '#8c2a33', wallDark: '#6e1f28' };
// A padded seat, x0 to x1, its cushion's top at y, its back going up to top.
function velvetSeat4(x0, x1, y, top, floor) {
  const w = x1 - x0, n = Math.round(w / 62), V = VELVET4; let s = '';
  s += pth(`M${x0} ${y + 30} L${x0} ${top + 34} Q${x0} ${top} ${x0 + 34} ${top} L${x1 - 34} ${top} Q${x1} ${top} ${x1} ${top + 34} L${x1} ${y + 30}Z`, V.back, 3) + pth(`M${x0 + 10} ${y} L${x0 + 10} ${top + 36} Q${x0 + 10} ${top + 10} ${x0 + 36} ${top + 10} L${x1 - 36} ${top + 10} Q${x1 - 10} ${top + 10} ${x1 - 10} ${top + 36} L${x1 - 10} ${y}`, 'none', 3.4, GOLD);
  // buttoned padding
  for (let j = 0; j < 4; j++) for (let i = 0; i <= n - (j % 2); i++) { const bx = x0 + 32 + (w - 64) * (i + (j % 2) * .5) / n, by = top + 46 + j * 52; if (by > y - 16) continue; s += pth(`M${f(bx - 16)} ${by - 18} Q${f(bx - 5)} ${by - 5} ${f(bx)} ${by} Q${f(bx + 5)} ${by - 5} ${f(bx + 16)} ${by - 18} M${f(bx - 16)} ${by + 18} Q${f(bx - 5)} ${by + 5} ${f(bx)} ${by} Q${f(bx + 5)} ${by + 5} ${f(bx + 16)} ${by + 18}`, 'none', 1.8, V.dark, { opacity: .7 }) + circ(f(bx), by, 4, GOLD, 1.2); }
  // the cushion, and the front of the seat down to the floor
  s += rct(x0 + 6, y + 34, w - 12, floor - y - 34, V.dark, 3) + rct(x0 - 6, y, w + 12, 44, V.seat, 3, INK, { rx: 16 }) + pth(`M${x0 + 12} ${y + 11} H${x1 - 12}`, 'none', 7, V.lit, { opacity: .7 });
  return s;
}
// A carriage window: a gold frame, purple curtains tied back, and whatever is
// going past outside. view: what can be seen, drawn in the picture's units;
// q: how far the curtains reach in.
let WINDOW_USES4 = 0;
function coachWindow4(x, y, w, h, view, q = 1) {
  const id = 'cwin4' + (++WINDOW_USES4), V = VELVET4;
  let s = rct(x - 10, y - 10, w + 20, h + 20, GOLD, 3, INK, { rx: 16 });
  s += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/></clipPath><g clip-path="url(#${id})">${view}</g>` + rct(x, y, w, h, 'none', 2.6, INK, { rx: 9 });
  for (const k of [-1, 1]) { const X = k < 0 ? x - 16 : x + w + 16, c = -k * q; s += pth(`M${X} ${y - 16} L${X + c * 46} ${y - 16} C${X + c * 44} ${f(y + h * .3)} ${X + c * 26} ${f(y + h * .5)} ${X + c * 12} ${f(y + h * .6)} C${X + c * 26} ${f(y + h * .74)} ${X + c * 28} ${f(y + h * .9)} ${X + c * 26} ${y + h + 16} L${X - c * 6} ${y + h + 16} C${X - c * 2} ${f(y + h * .8)} ${X - c * 4} ${f(y + h * .3)} ${X} ${y - 16}Z`, V.seat, 2.6) + pth(`M${X + c * 14} ${y - 12} C${X + c * 14} ${f(y + h * .3)} ${X + c * 10} ${f(y + h * .46)} ${X + c * 6} ${f(y + h * .56)} M${X + c * 30} ${y - 12} C${X + c * 28} ${f(y + h * .28)} ${X + c * 18} ${f(y + h * .46)} ${X + c * 10} ${f(y + h * .56)} M${X + c * 12} ${f(y + h * .68)} C${X + c * 16} ${f(y + h * .8)} ${X + c * 14} ${y + h} ${X + c * 12} ${y + h + 12}`, 'none', 1.6, V.dark) + pth(`M${X - c * 5} ${f(y + h * .585)} Q${X + c * 6} ${f(y + h * .64)} ${X + c * 17} ${f(y + h * .585)}`, 'none', 6, INK) + pth(`M${X - c * 5} ${f(y + h * .585)} Q${X + c * 6} ${f(y + h * .64)} ${X + c * 17} ${f(y + h * .585)}`, 'none', 3.4, '#e0b04a'); }
  return s + pth(`M${x - 24} ${y - 20} H${x + w + 24}`, 'none', 10, INK) + pth(`M${x - 24} ${y - 20} H${x + w + 24}`, 'none', 6, '#d9a844') + circ(x - 26, y - 20, 7, GOLD, 2) + circ(x + w + 26, y - 20, 7, GOLD, 2);
}
// The carriage itself: padded red walls, a gold-ribbed roof, a lamp on a chain
// and a carpet. The seats and the people go in front of it.
function coachInside4() {
  const V = VELVET4;
  let s = rct(0, 0, 1200, 800, V.wall, 0, 'none'), d = '', b = '';
  for (let y = 186, j = 0; y < 640; y += 48, j++) for (let x = (j % 2) * 42 - 10; x < 1240; x += 84) { d += `M${x} ${y} l42 48 M${x} ${y} l-42 48`; b += circ(x, y, 2.8, '#d9a844', 0, 'none'); }
  s += pth(d, 'none', 2, V.wallDark, { opacity: .75 }) + b;
  s += pth('M-10 -10 H1210 V184 C900 160 300 160 -10 184Z', '#5d1a22', 3) + pth('M-10 184 C300 160 900 160 1210 184', 'none', 13, INK) + pth('M-10 184 C300 160 900 160 1210 184', 'none', 8, '#d9a844');
  for (const x of [200, 400, 600, 800, 1000]) s += pth(`M${x} 100 Q${x + (x - 600) * .02} 136 ${x + (x - 600) * .04} 168`, 'none', 6, '#b5842f');
  s += pth('M-10 700 C300 690 900 690 1210 700 L1210 810 L-10 810Z', '#4d3a6b', 3) + pth('M-10 722 C300 712 900 712 1210 722', 'none', 5, '#d9a844') + pth('M-10 734 C300 724 900 724 1210 734', 'none', 2, '#d9a844');
  return s;
}

/* ---------- page 18 ---------- */
// The prince's head, turned right away to the window: the same as from
// behind, on page 10, put on his shoulders as he sits.
function princeTurned4(seatH, arms) {
  const sp = PRINCE, face = { eyes: 'open', mouth: 'smile' }, r = sp.headR, cy = -sp.H + r * 1.15;
  const plain = seated(sp, { arms, face }, seatH), usual = head(sp, 0, cy, r, face);
  const from = princeBack4({ L: [[0, 0], [0, 0]], R: [[0, 0], [0, 0]] }), turned = from.slice(from.lastIndexOf('<path', from.indexOf('#e88f7e'))).replace(/M([\d.-]+) ([\d.-]+) Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)" fill="none" stroke="#3a2617" stroke-width="1.8"([^>]*)>(?!.*stroke-width="1.8")/, (m, a, b, c, e, g1, h) => `M${a} ${f(+b - 2)} Q${c} ${f(+e + 4.4)} ${g1} ${f(+h - 2)}" fill="none" stroke="#3a2617" stroke-width="1.8"/>`);
  return plain.replace(usual, turned);
}
// Long hair, falling behind the shoulders of someone sitting down (cy: the
// middle of her head), as person() draws it for someone standing.
function longHair4(sp, cy) {
  const r = sp.headR;
  return pth(`M${f(-r * 1.12)} ${f(cy - r * .2)} C${f(-r * 1.45)} ${f(cy + r * 1.2)} ${f(-r * 1.9)} ${f(cy + r * 2.7)} ${f(-r * 1.5)} ${f(cy + r * 3.5)} Q${f(-r * .6)} ${f(cy + r * 3.2)} 0 ${f(cy + r * 3.6)} Q${f(r * .6)} ${f(cy + r * 3.2)} ${f(r * 1.5)} ${f(cy + r * 3.5)} C${f(r * 1.9)} ${f(cy + r * 2.7)} ${f(r * 1.45)} ${f(cy + r * 1.2)} ${f(r * 1.12)} ${f(cy - r * .2)}Z`, sp.hair, 2.5);
}
// His cape, spread on the seat behind him.
function princeCapeSeated4() {
  return pth('M-34 -186 C-58 -160 -64 -120 -66 -92 L66 -92 C64 -120 58 -160 34 -186Z', '#a3243a', 2.5) + pth('M-64 -96 Q0 -86 64 -96', 'none', 4, GOLD);
}
// The old lord leaving home: a running step, his arms round a pile of books.
function runningLord4() {
  const pile = g('translate(0,-146)', rct(-27, 6, 54, 12, '#8e2f2a', 2) + rct(-24, -6, 50, 12, '#2b4a8b', 2) + rct(-28, -18, 52, 12, '#b8862f', 2) + rct(18, 9, 8, 6, '#f4ecd6', 0, 'none') + rct(16, -3, 8, 6, '#f4ecd6', 0, 'none') + rct(14, -15, 8, 6, '#f4ecd6', 0, 'none'));
  return person(OLD_LORD, { face: { eyes: 'wide', brows: 'worried', mouth: 'small', specs: true, old: true }, arms: { L: 'book', R: 'book' }, legs: 'stride', between: pile });
}
function ranAway422(cx, cy, R) {
  let s = rct(-R, -R, R * 2, R * 2, 'url(#skyDay)', 0, 'none') + cloud(-60, -118, 70);
  s += g('translate(60,14) scale(.5)', northMountain(0, 0, 520, 250));
  s += pth(`M${-R} 18 C-80 0 20 14 ${R} 2 L${R} ${R} L${-R} ${R}Z`, '#b3b060', 2.2, '#7a7a3a');
  for (const [x, y, h] of [[-140, 26, 62], [-112, 20, 50], [132, 22, 66]]) s += autumnTree4(x, y, h);
  s += g('translate(58,38) scale(.19)', fineLines(manorHouse({ flag: true }), 1.5));
  s += pth(`M52 40 L64 40 C70 62 10 74 -30 96 C-70 118 -120 120 ${-R - 6} 122 L${-R - 6} ${R} L60 ${R} C90 120 80 80 52 40Z`, '#e3cf9e', 2.2, '#a8894e');
  // a book on the road behind him, and puffs of dust at his heels
  s += `<g class="drop422">${g('translate(34,136) rotate(-12)', rct(-15, -5, 30, 10, '#2f6b4a', 1.8) + rct(8, -3, 5, 6, '#f4ecd6', 0, 'none'))}</g>`;
  s += `<g class="ran422">${g('translate(-34,140) rotate(-6) scale(-.78,.78)', fineLines(`<g class="nod">${runningLord4()}</g>`, .9))}</g>`;
  for (const [x, y, r] of [[24, 120, 8], [42, 112, 6], [58, 106, 4.4]]) s += circ(x, y, r, '#f3e6c4', 1.6, '#a8894e');
  return g(`translate(${cx},${cy})`, `<clipPath id="ran422c"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#ran422c)">${s}</g>` + circ(0, 0, R + 5, 'none', 11, GOLD) + circ(0, 0, R + 11, 'none', 2, INK) + circ(0, 0, R - 1, 'none', 2, INK));
}
// A small round tree turning gold.
function autumnTree4(x, y, h) {
  return rct(x - h * .05, y - h * .4, h * .1, h * .4, '#7a4d2b', 1.6) + circ(x, y - h * .62, h * .34, '#d98b35', 2) + circ(x - h * .16, y - h * .5, h * .18, '#c9702c', 0, 'none') + circ(x + h * .12, y - h * .74, h * .12, '#e9ae4e', 0, 'none');
}
// Some logs, end on, stacked in a heap: n of them, its foot at (x, y).
function logHeap4(x, y, n, r) {
  let s = '', left = n, w = 1;
  while (w * (w + 1) / 2 < n) w++;
  const rows = []; for (let k = w; left > 0; k--) { rows.push(Math.min(k, left)); left -= k; }
  rows.forEach((m, j) => { for (let i = 0; i < m; i++) { const X = x + (i - (m - 1) / 2) * r * 2.06 + (m < w - j ? -(w - j - m) * r * 1.03 : 0), Y = y - r - j * r * 1.78; s += circ(X, Y, r, '#e3c08a', 1.8, SEPIA) + circ(X, Y, r * .5, 'none', 1.2, '#a87a42'); } });
  return s;
}

/* ---------- page 31 ---------- */
// What the ogre leaves on the floor: his long coat in a heap, his belt, and
// (unless o.noHat) his hat, still no bigger than it ever was. Its foot at 0,0, about 250 wide.
function ogreClothes4(o = {}) {
  const P = SELLER_PLUM, D = '#2c2033';
  let s = ell(0, 2, 140, 12, 'rgba(40,25,15,.28)', 0, 'none');
  s += pth(`M-128 0 C-136 -18 -112 -34 -92 -30 C-84 -54 -46 -66 -22 -56 C4 -76 52 -70 64 -48 C92 -54 124 -32 120 -14 C134 -10 136 2 122 4${tornEdge(122, 4, -128, 2, 9, 9)}Z`, P, 3);
  s += pth('M-92 -30 C-70 -24 -60 -10 -62 2 M-22 -56 C-30 -34 -18 -14 -24 2 M64 -48 C46 -34 46 -14 56 0 M20 -60 C10 -40 24 -24 14 -4', 'none', 2.2, D);
  s += pth('M-60 -42 C-48 -56 -18 -60 -4 -50 C-14 -38 -42 -32 -60 -42Z', OGRE.shirt, 2.2) + pth('M-70 -38 L-46 -58 L-34 -44 L-56 -30Z', '#5c4569', 2.2);
  s += pth('M70 -30 C92 -36 120 -22 136 -6 C140 2 130 4 126 -2 C112 -16 92 -24 72 -18Z', '#5a3a24', 2.2) + g('translate(72,-24) rotate(-8)', rct(-9, -10, 18, 20, GOLD, 2, INK, { rx: 3 }));
  for (const [x, y] of [[-92, -10], [98, -4]]) s += circ(x, y, 5, GOLD, 1.6);
  return o.noHat ? s : s + g('translate(26,-66) rotate(-7)', sellerHatOnly(21));
}

/* ---------- the end ---------- */
// The seven o'clock sky: gold along the hills, and the first star.
function eveningSky4() {
  return `<linearGradient id="skyEve4" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="470"><stop offset="0" stop-color="#4c5a94"/><stop offset=".42" stop-color="#b98fa6"/><stop offset=".74" stop-color="#f2b277"/><stop offset="1" stop-color="#ffdf9a"/></linearGradient>` + rct(-10, -10, 1220, 500, 'url(#skyEve4)', 0, 'none');
}

/* ---------- Boots, running, with his own two boots on ---------- */
// The same as bootsDash(), but with boots on his back feet only, as he wears
// them everywhere else: his front paws are bare and white.
function bootsDashN00() {
  return bootsDash().replace(/<ellipse cx="(-?\d+)" cy="(-?\d+)" rx="10" ry="7" fill="#3a2a1e"[^>]*>/g, (m, x, y) => (+x < 0 ? ell(+x, +y, 11, 7.5, '#7a4a22', 2) : ell(+x, +y, 9.5, 7, CAT.white, 2) + pth(`M${+x + 3} ${+y - 3} h5 M${+x + 3} ${+y + 1.5} h5`, 'none', 1.2)));
}

/* ---------- things ---------- */
// The tin a pie comes in, empty (the same one it has in Part Three). Foot at 0,0.
function tin_N26b() {
  return pth('M-44 -14 L-36 0 L36 0 L44 -14Z', '#9aa3aa', 2.4) + ell(0, -14, 45, 6, '#c8ced2', 2.2) + ell(2, -13, 34, 3.4, '#7f888f', 0, 'none') + pth('M-22 -13 l7 -3 l6 3Z M8 -12 l6 -3 l8 3Z', '#dca04a', 1.2);
}
// n of them, one inside another, leaning about a little.
function tins_N26b(n, seed = 0) {
  let s = '';
  for (let i = 0; i < n; i++) s += g(`translate(${f(Math.sin(i * 1.7 + seed) * 4)},${-i * 8}) rotate(${f(Math.sin(i * 2.3 + seed) * 3)})`, tin_N26b());
  return s;
}
