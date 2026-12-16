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
