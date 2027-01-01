/* =====================================================================
   PAGES 11, 15 AND 16: tapestry people close to, who can really move
   - finer lines and finer stitches, for people drawn twice as big
   - manV16: a tapestry person in profile whose every joint is a number, so
     that he can be moved little by little
   - playV16: plays a small scene: who moves, from when to when, to where
   The names end in V16 because page 16 uses them most; page 11 and the
   second pictures of 11, 13 and 15 use the same player.
   ===================================================================== */

/* ---------- finer stitches ---------- */

// The same stitched fill as tpFill, with the stitches half the size: seen
// close to, the ordinary ones come out as thick as string. Each is made from
// the ordinary one the first time it is wanted.
function fineIdV16(id) {
  const fine = id + '-v16', was = document.getElementById(id);
  if (was && !document.getElementById(fine)) {
    const now = was.cloneNode(true);
    now.id = fine;
    now.setAttribute('patternTransform', was.getAttribute('patternTransform') + ' scale(.56)');
    was.parentNode.appendChild(now);
  }
  return fine;
}
function fillV16(dye, k = 'a') { return `url(#${fineIdV16(tpFill(dye, k).slice(5, -1))})`; }
// Any tapestry drawing made for the ordinary size, with finer lines and
// stitches, to be drawn about twice as big.
function fineV16(svg, k = .6) {
  return fineLines(svg, k).replace(/url\(#(tp-[a-z]+\d[abc])\)/g, (m, id) => `url(#${fineIdV16(id)})`);
}
function shapeV16(d, dye, k = 'a', sw = 2.3) {
  return pth(d, fillV16(dye, k), sw, TP.ink) + pth(d, 'none', f(sw * .26), TP.inkLight, { 'stroke-dasharray': '2.6 2' });
}
function limbV16(d, w, dye, k = 'c') {
  return pth(d, 'none', w + 4.4, TP.ink) + pth(d, 'none', w, fillV16(dye, k));
}
function inkV16(d, sw = 2, col = TP.ink) { return pth(d, 'none', sw, col); }

/* ---------- joints ---------- */

// The elbow (or knee) between a and b, for two bones l1 and l2 long. side
// says which way it bends. Gives [elbow x, elbow y, hand x, hand y]: the hand
// stops short if b is further than the arm can reach.
function jointV16([ax, ay], [bx, by], l1, l2, side) {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .01;
  const most = (l1 + l2) * .998;
  if (d > most) { bx = ax + dx * most / d; by = ay + dy * most / d; dx = bx - ax; dy = by - ay; d = most; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [ax + dx * a / d - side * dy * h / d, ay + dy * a / d + side * dx * h / d, bx, by];
}
// A hand at the end of an arm, turned a degrees: 'fist' round something, or
// 'open' with its thumb up.
function handV16(x, y, a, skin, kind = 'fist') {
  const s = kind === 'open'
    ? pth('M-5 -6 C0 -8.4 6 -8.4 14 -7 C18.4 -6 18 -2.4 15 -2 C19.4 -1 19 2.6 15 2.6 C17.6 4.4 15 7.6 11 7 C5 8.6 -2 8 -5 5.6Z', skin, 2, TP.ink) + pth('M0 -6 C1 -12 6 -15 9 -13 C10.4 -10 7.4 -8.6 6.4 -5.4', skin, 2, TP.ink) + inkV16('M8 -2.2 L14.4 -2 M8.4 2.4 L14.4 2.6', 1.3)
    : pth('M-5.4 -6 C0 -9 9 -9 11 -3.4 C12.6 1 11.4 7 5 8 C0 8.8 -5 7.4 -5.4 5Z', skin, 2, TP.ink) + inkV16('M5.4 -1.6 L10.8 -1.2 M5.4 2.6 L10.6 3.2', 1.3) + pth('M-1 -6.4 C3 -9.4 8 -8 7.4 -4.6 C6 -2.4 2 -3 0 -2.6', skin, 1.8, TP.ink);
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, s);
}

/* ---------- a head in profile ---------- */

// The same head as tpHead, with a face that can act. q.look and q.lookY: where
// the eyes look (-1 to 1); q.eyes 'open' | 'shut' | 'glad' | 'big';
// q.brow: -1 worried, 0 level, 1 stern; q.up: how far the brows are raised
// (0 to 1); q.mouth 'line' | 'smile' | 'sad' | 'o' | 'grin' | 'press' |
// 'say'; q.pink: a glow on the cheek (0 to 1).
function headV16(sp, cx, cy, r, q) {
  const X = v => f(cx + r * v), Y = v => f(cy + r * v), P = (x, y) => `${X(x)} ${Y(y)}`;
  let s = '';
  // long hair down the back, under a cloth or loose
  if (sp.plait) s += limbV16(`M${P(-.7, .3)} Q${P(-1.3, 1.1)} ${P(-.9, 2)}`, r * .3, sp.hair) + inkV16(`M${P(-1.1, .9)} L${P(-.8, 1.1)} M${P(-1.14, 1.3)} L${P(-.84, 1.5)}`, 1.6);
  s += circ(cx, cy, r, sp.skin, 2.3, TP.ink);
  // nose
  const n = sp.nose || 1;
  s += pth(`M${P(.9, -.2)} C${P(.98, -.02)} ${P(1.02 + .1 * n, .06)} ${P(1.02 + .22 * n, .2)} C${P(1.06 + .2 * n, .36)} ${P(1, .34)} ${P(.88, .3)}`, sp.skin, 2.3, TP.ink) + pth(`M${P(.84, -.24)} L${P(.82, .3)}`, 'none', 3.4, sp.skin);
  if (q.pink) s += ell(cx + r * .34, cy + r * .3, r * .22, r * .17, TP.madder[1], 0, 'none', { opacity: f(q.pink * .75) });
  if (sp.mud) s += pth(`M${P(.02, .42)} q${f(r * .08)} ${f(-r * .16)} ${f(r * .2)} ${f(-r * .06)} q${f(r * .12)} ${f(r * .1)} ${f(-r * .02)} ${f(r * .16)} q${f(-r * .14)} ${f(r * .06)} ${f(-r * .18)} ${f(-r * .1)}Z`, TP.walnut[1], 0, 'none');
  // hair, as on every other page
  const hair = `M${P(.72, -.72)} C${P(.2, -1.28)} ${P(-1.16, -1.02)} ${P(-1.06, .1)} C${P(-1, .6)} ${P(-.6, .7)} ${P(-.4, .38)} C${P(-.34, -.18)} ${P(.12, -.5)} ${P(.72, -.72)}Z`;
  if (!sp.bald) s += shapeV16(hair, sp.hair, 'b');
  if (sp.hairStyle === 'shaggy') {
    // (only the outside edge has a line, so that they belong to the rest)
    const locks = `M${P(-.74, -.8)} L${P(-1.42, -.34)} L${P(-1.04, -.12)} L${P(-1.5, .24)} L${P(-1, .36)} L${P(-1.26, .86)} L${P(-.56, .56)} L${P(-.42, .3)}`, fringe = `M${P(.16, -.74)} L${P(.34, -.56)} L${P(.42, -.76)} L${P(.6, -.56)} L${P(.66, -.78)} L${P(.84, -.6)} L${P(.76, -.86)}`;
    s += pth(`${locks} L${P(-.5, -.4)}Z`, fillV16(sp.hair, 'b'), 0, 'none') + inkV16(locks, 2.2);
    s += pth(`${fringe} L${P(.4, -1)} L${P(-.1, -.9)}Z`, fillV16(sp.hair, 'b'), 0, 'none') + inkV16(fringe, 1.9);
  }
  if (sp.bun) s += shapeV16(`M${P(-.86, -.5)} C${P(-1.5, -1)} ${P(-1.9, -.3)} ${P(-1.5, 0)} C${P(-1.3, .2)} ${P(-1, .06)} ${P(-.94, -.1)}Z`, sp.hair, 'a', 2);
  // the ear
  s += pth(`M${P(-.18, -.1)} C${P(-.5, -.16)} ${P(-.5, .34)} ${P(-.18, .28)}`, sp.skin, 1.9, TP.ink);
  if (sp.beard === 'square') s += shapeV16(`M${P(-.3, .05)} L${P(-.3, 1.22)} L${P(.9, 1.22)} L${P(.98, .58)} L${P(.86, .4)} C${P(.56, .58)} ${P(.22, .5)} ${P(.02, .06)}Z`, sp.beardDye || sp.hair, 'c', 2.1);
  else if (sp.beard) {
    const low = sp.beard === 'long' ? 1.9 : 1.2;
    s += shapeV16(`M${P(-.3, .05)} C${P(-.36, low)} ${P(.5, low + .2)} ${P(.98, .62)} L${P(.86, .4)} C${P(.56, .58)} ${P(.22, .5)} ${P(.02, .06)}Z`, sp.beardDye || sp.hair, 'c', 2.1);
  }
  // the eye and its brow
  const ex = .46, ey = -.12;
  if (q.eyes === 'shut') s += inkV16(`M${P(ex - .2, ey - .02)} Q${P(ex, ey + .16)} ${P(ex + .22, ey - .02)}`, 2.2);
  else if (q.eyes === 'glad') s += inkV16(`M${P(ex - .2, ey + .08)} Q${P(ex, ey - .2)} ${P(ex + .22, ey + .08)}`, 2.3);
  else {
    const b = q.eyes === 'big' ? 1.18 : .94;
    s += ell(cx + r * ex, cy + r * ey, r * .25 * b, r * .28 * b, TP.snow[0], 1.8, TP.ink);
    s += circ(cx + r * (ex + .1 * q.look * b), cy + r * (ey + .12 * q.lookY * b), r * .125, TP.ink, 0, 'none');
  }
  const by = ey - .44 - .2 * q.up, t = q.brow * .15;
  s += inkV16(`M${P(ex - .25, by - t * .7)} Q${P(ex, by - .1 + Math.abs(t) * .3)} ${P(ex + .28, by + t)}`, 2.6);
  // the mouth
  const m = q.mouth;
  if (m === 'o') s += ell(cx + r * .7, cy + r * .54, r * .12, r * .15, TP.ink, 0, 'none');
  else if (m === 'say') s += pth(`M${P(.46, .44)} Q${P(.68, .4)} ${P(.88, .42)} Q${P(.84, .7)} ${P(.64, .68)} Q${P(.5, .62)} ${P(.46, .44)}Z`, TP.madder[0], 1.8, TP.ink);
  else if (m === 'grin') s += pth(`M${P(.36, .36)} Q${P(.64, .5)} ${P(.9, .36)} Q${P(.88, .76)} ${P(.62, .74)} Q${P(.4, .66)} ${P(.36, .36)}Z`, TP.madder[0], 1.9, TP.ink) + pth(`M${P(.42, .42)} Q${P(.64, .54)} ${P(.87, .42)}`, 'none', 2.6, TP.snow[0]);
  else if (m === 'sad') s += inkV16(`M${P(.46, .6)} Q${P(.66, .4)} ${P(.86, .56)}`, 2.3);
  else if (m === 'smile') s += inkV16(`M${P(.42, .38)} Q${P(.64, .64)} ${P(.86, .4)}`, 2.3);
  else if (m === 'press') s += inkV16(`M${P(.52, .52)} L${P(.84, .46)} M${P(.5, .44)} L${P(.52, .58)}`, 2.2);
  else s += inkV16(`M${P(.5, .5)} L${P(.84, .47)}`, 2.2);
  if (sp.specs) s += circ(cx + r * (ex + .02), cy + r * ey, r * .36, TP.snow[0], 1.8, TP.ink, { 'fill-opacity': .25 }) + inkV16(`M${P(ex + .38, ey - .02)} L${P(.96, ey)} M${P(ex - .34, ey)} L${P(-.2, ey + .04)}`, 1.7);
  if (sp.kerchief) s += shapeV16(`M${P(.84, -.58)} C${P(.3, -1.38)} ${P(-1.26, -1.22)} ${P(-1.18, .2)} L${P(-1.36, 1.34)} L${P(-.52, 1.12)} L${P(-.46, .3)} C${P(-.32, -.3)} ${P(.2, -.56)} ${P(.84, -.58)}Z`, sp.kerchief, 'c', 2.2);
  if (sp.cap) s += shapeV16(`M${P(-1.04, -.4)} C${P(-.9, -1.42)} ${P(.8, -1.38)} ${P(.86, -.56)}Z`, sp.cap, 'c', 2.2);
  if (sp.pot) {
    // a cooking pot, upside down: as good as a helmet
    s += pth(`M${P(-.9, -.7)} C${P(-1.7, -.9)} ${P(-1.7, -.3)} ${P(-1, -.36)}`, 'none', 3, TP.ink);
    s += shapeV16(`M${P(-1.02, -.4)} L${P(-.92, -1.44)} Q${P(0, -1.64)} ${P(.84, -1.46)} L${P(.94, -.5)}Z`, 'slate', 'c', 2.2) + shapeV16(`M${P(-1.16, -.32)} L${P(-1.14, -.54)} L${P(1.04, -.64)} L${P(1.04, -.42)}Z`, 'slate1', 'a', 2);
  }
  return s;
}

/* ---------- a whole person ---------- */

// How somebody stands when nobody has said anything else. Everything is
// measured in his own size (a grown-up is about 190 tall), facing right, with
// his feet on the ground at 0,0. Hands are measured from the shoulders.
const POSE_V16 = {
  x: 0, y: 0, k: 1, face: 1,   // where he is, his size, and which way he faces
  turn: 0,                     // the whole of him tipped, in degrees
  bend: 0, drop: 0,            // bent at the waist (degrees); sunk down
  fh: [-4, 84], nh: [12, 84],  // the far hand and the near hand
  fb: 1, nb: 1,                // which way each elbow bends
  ff: [-8, 0], nf: [12, 0],    // the far foot and the near foot
  fa: 0, na: 0,                // how each foot is tipped
  walk: 0, step: 0,            // how much he is walking; how many steps so far
  head: 0, look: .4, lookY: 0, eyes: 'open', brow: 0, up: 0, mouth: 'line', pink: 0,
  fist: 'fist', farFist: 'fist',
  // what is in the near hand, in the far hand, in the far hand but in front of
  // him, between the two hands, on his belt, and on his back
  hold: '', far: '', fore: '', mid: '', belt: '', load: ''
};
function manV16(sp, q) {
  const H = sp.H, r = H * .11 * (sp.headK || 1), cx = H * .013, cy = -H + r, sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27;
  const tk = sp.thin ? .8 : sp.wide || 1, X = v => f(v * tk), lw = sp.thin ? 9.5 : 11.5, K = H / 190;
  let drop = q.drop, ff = q.ff, nf = q.nf, fa = q.fa, na = q.na;
  if (q.walk) {
    // each foot goes back along the ground, then lifts and swings forward
    const foot = p => { const u = ((p % 1) + 1) % 1, s = 27 * q.walk; return u < .5 ? [s - 4 * s * u, 0, 0] : [-s + 4 * s * (u - .5), -15 * q.walk * Math.sin((u - .5) * 2 * Math.PI), 26 * q.walk * Math.cos((u - .5) * Math.PI)]; };
    const a = foot(q.step), b = foot(q.step + .5), mix = (w, p) => [w[0] * (1 - q.walk) + p[0], w[1] * (1 - q.walk) + p[1]];
    nf = mix([nf[0] - 4, nf[1]], [a[0] + 4, a[1]]); ff = mix([ff[0] + 2, ff[1]], [b[0], b[1]]); na = a[2]; fa = b[2];
    drop += (Math.abs(Math.sin(q.step * 2 * Math.PI)) * 5 - 1) * q.walk;
  }
  // legs and shoes, the far one first
  const hip = hy - 8 + drop, thigh = -hy * .5 + .5;
  const leg = (hx, [fx, fy], a) => {
    const [kx, ky, ax, ay] = jointV16([hx, hip], [fx, fy - 8], thigh, thigh, -1);
    return limbV16(`M${f(hx)} ${f(hip)} L${f(kx)} ${f(ky)} L${f(ax)} ${f(ay)}`, lw, sp.hose) +
      g(`translate(${f(ax)},${f(ay)}) rotate(${f(a)})`, shapeV16('M-7 -4 C-8 4 -8 8 -6 8.4 L17 8.4 C22 8 20 1 12 0 C6 -2 4 -5 3 -6Z', 'walnut', 'c', 2));
  };
  const legs = leg(-4, ff, fa) + leg(7, nf, na);
  // everything above the waist
  const S = [3, sy + 10], L1 = 41 * (sp.armK || K), L2 = 43 * (sp.armK || K);
  const arm = (to, side, kind) => {
    const [ex, ey, hx, hy2] = jointV16(S, [to[0], sy + to[1]], L1, L2, side), a = Math.atan2(hy2 - ey, hx - ex) * 180 / Math.PI;
    const bare = sp.sleeves === 'rolled';
    let s = limbV16(`M${f(S[0])} ${f(S[1])} L${f(ex)} ${f(ey)}${bare ? '' : ` L${f(hx)} ${f(hy2)}`}`, lw, sp.tunic, 'b');
    if (bare) s += pth(`M${f(ex)} ${f(ey)} L${f(hx)} ${f(hy2)}`, 'none', 12.4, TP.ink) + pth(`M${f(ex)} ${f(ey)} L${f(hx)} ${f(hy2)}`, 'none', 8.4, sp.skin) + circ(ex, ey, 7, fillV16(sp.tunic, 'b'), 2, TP.ink);
    return { s: s + handV16(hx, hy2, a, sp.skin, kind), x: hx, y: hy2, a };
  };
  const A = arm(q.fh, q.fb, q.farFist), B = arm(q.nh, q.nb, q.fist);
  let s = '';
  if (q.load) s += g(`translate(${f(-r * 1.1)},${f(sy)})`, q.load);
  if (q.far) s += g(`translate(${f(A.x)},${f(A.y)})`, q.far);
  s += A.s;
  const hemY = sp.gown ? -H * .05 - drop : hy, G = v => f(v * tk * (sp.gown ? 1.2 : 1));
  let hem = ` L${G(31)} ${f(hemY)}`;
  if (sp.ragged) { hem = ''; for (let k = 0; k <= 6; k++) hem += ` L${X(-27 + k * 58 / 6)} ${f(hy + (k % 2 ? 8 : -2))}`; }
  s += shapeV16(`M${X(-13)} ${f(sy)} Q${X(-21)} ${f(wy)} ${G(-27)} ${f(hemY)}${hem} Q${X(22)} ${f(wy)} ${X(16)} ${f(sy)} Q2 ${f(sy - 7)} ${X(-13)} ${f(sy)}Z`, sp.tunic, sp.k || 'a');
  if (sp.trim) s += shapeV16(`M${G(-26)} ${f(hemY - 9)} L${G(30)} ${f(hemY - 9)} L${G(31)} ${f(hemY)} L${G(-27)} ${f(hemY)}Z`, sp.trim, 'c', 1.8);
  s += shapeV16(`M${X(-19)} ${f(wy - 4)} L${X(20)} ${f(wy - 4)} L${X(21)} ${f(wy + 4)} L${X(-20)} ${f(wy + 4)}Z`, sp.ragged ? 'oat1' : 'walnut', 'c', 1.7);
  if (sp.apron) s += shapeV16(`M${X(5)} ${f(wy + 2)} L${X(21)} ${f(wy + 2)} Q${G(26)} ${f(wy + 30)} ${G(29)} ${f(hemY - 14)} L${G(4)} ${f(hemY - 14)} Q${X(2)} ${f(wy + 30)} ${X(5)} ${f(wy + 2)}Z`, sp.apron, 'c', 1.8);
  if (sp.mud) s += pth(`M${X(-12)} ${f(wy + 24)} q3 -5 6 -2 q4 -5 6 1 q6 1 2 5 q-1 5 -6 3 q-6 4 -7 -1 q-5 -2 -1 -6Z M${X(12)} ${f(hy - 10)} q2 -4 5 -1 q5 0 2 4 q-1 4 -5 2 q-4 0 -2 -5Z M${X(4)} ${f(wy + 20)} l2 1 M${X(-4)} ${f(hy - 5)} l2 1`, TP.walnut[1], 1.6, TP.walnut[1]);
  // the neck
  const nk = sp.fur ? r * .36 : r * .4;
  const neck = pth(`M${f(cx - nk - 1)} ${f(sy + 1)} L${f(cx - nk)} ${f(cy + r * .5)} L${f(cx + nk)} ${f(cy + r * .5)} L${f(cx + nk + 1)} ${f(sy + 1)} Q${f(cx)} ${f(sy + 7)} ${f(cx - nk - 1)} ${f(sy + 1)}Z`, sp.skin, 2.1, TP.ink);
  s += neck;
  if (sp.fur) {
    let edge = '';
    for (let k = 1; k <= 7; k++) { const t = k / 7; edge += ` L${f(24 - t * 56 + (k % 2 ? 4 : -2))} ${f(sy + 34 + t * (wy + 12 - sy - 34) + (k % 2 ? 9 : -1))}`; }
    s += shapeV16(`M11 ${f(sy - 4)} C21 ${f(sy - 2)} 27 ${f(sy + 6)} 26 ${f(sy + 22)} L24 ${f(sy + 34)}${edge} C-38 ${f(wy - 14)} -30 ${f(sy + 8)} -12 ${f(sy - 4)} Q0 ${f(sy + 4)} 11 ${f(sy - 4)}Z`, sp.fur, 'b', 2.1);
    for (const [x, y] of [[-16, 16], [-4, 8], [-24, 36], [-6, 28], [10, 22]]) s += inkV16(`M${x} ${f(sy + y)} l3 7 M${x + 6} ${f(sy + y - 2)} l3 7`, 1.5, TP.inkLight);
  }
  if (sp.shawl) s += shapeV16(`M13 ${f(sy - 3)} C24 ${f(sy + 8)} 24 ${f(sy + 26)} 15 ${f(sy + 46)} L-4 ${f(sy + 34)} L-30 ${f(sy + 50)} C-36 ${f(sy + 24)} -28 ${f(sy + 6)} -12 ${f(sy - 3)} Q0 ${f(sy + 5)} 13 ${f(sy - 3)}Z`, sp.shawl, 'b', 2.1);
  if (q.belt) s += g(`translate(${X(20)},${f(wy + 10)})`, q.belt);
  if (q.fore) s += g(`translate(${f(A.x)},${f(A.y)})`, q.fore);
  if (q.mid) s += g(`translate(${f((A.x + B.x) / 2)},${f((A.y + B.y) / 2)})`, q.mid);
  s += g(`rotate(${f(q.head)} ${f(cx)} ${f(cy + r * .95)})`, headV16(sp, cx, cy, r, q));
  // the sack's twisted neck, over the shoulder to the near hand
  if (q.load) s += limbV16(`M${f(-r * 1.3)} ${f(sy + 2)} Q${f(r * .1)} ${f(sy - 3)} ${f(B.x - 1)} ${f(B.y + 1)}`, 9, 'oat');
  if (q.hold) s += g(`translate(${f(B.x)},${f(B.y)})`, q.hold);
  s += B.s;
  const all = legs + g(`translate(0,${f(drop)}) rotate(${f(q.bend)} 2 ${f(hy)})`, s);
  return q.turn ? g(`rotate(${f(q.turn)})`, all) : all;
}

/* ---------- the player ---------- */

// Who or what is in a scene: { name: { sp, draw, move, pose } }. draw(q, sp) gives
// the drawing for a pose; people use manV16. Each is drawn in a group of his
// own, which the player finds again by name.
function actorV16(name, a) {
  return `<g class="cast-${name}" transform="${placeV16(a.pose)}">${drawnV16(a)}</g>`;
}
// (show: false while he is not in the picture)
function drawnV16(a) { return a.pose.show === false ? '' : (a.draw || manDrawV16)(a.pose, a.sp); }
const manDrawV16 = (q, sp) => manV16(sp, q);
function placeV16(q) { const k = q.k === undefined ? 1 : q.k; return `translate(${f(q.x || 0)},${f(q.y || 0)}) scale(${Math.round(k * (q.face === undefined ? 1 : q.face) * 1000) / 1000},${Math.round(k * 1000) / 1000})`; }
const poseV16 = o => Object.assign({}, POSE_V16, o);
// A fresh copy of a cast, so that one showing of the page can't change the next.
function castV16(make) {
  const cast = make();
  for (const n in cast) cast[n].pose = Object.assign({}, cast[n].sp ? POSE_V16 : {}, cast[n].pose);
  return cast;
}
const EASE_V16 = {
  both: t => .5 - Math.cos(t * Math.PI) / 2, line: t => t, in: t => t * t, out: t => 1 - (1 - t) * (1 - t),
  // goes a little too far, and comes back
  back: t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2)
};
// Plays a scene for ms milliseconds.
// moves: { name: [[from, to, { what: where }, ease], …] }: between those two
//   times that part of the pose moves to its new place. Words (a mouth, what
//   is in a hand) change at once, at the first of the two times.
// cues: [[when, fn], …]: a word, a puff of dust. done: at the end.
// c.quickV16: how much faster than that to play it, if it is wanted faster.
// With reduced motion it goes straight to the last picture.
function playV16(c, root, cast, moves, cues, ms, done) {
  const live = [];
  for (const name in moves) {
    const a = cast[name], el = root.querySelector('.cast-' + name), now = Object.assign({}, a.pose), steps = [];
    for (const [t0, t1, to, ease] of moves[name].slice().sort((p, q) => p[0] - q[0])) for (const key in to) {
      steps.push({ t0, t1, key, from: now[key], to: to[key], ease: EASE_V16[ease || 'both'] });
      now[key] = to[key];
    }
    live.push({ a, el, steps, seen: -1 });
  }
  const waiting = cues.slice().sort((p, q) => p[0] - q[0]);
  const at = t => {
    for (const L of live) {
      if (!L.steps.some(s => s.t0 <= t && s.t1 >= L.seen)) { L.seen = t; continue; }
      L.seen = t;
      const q = L.a.pose;
      for (const s of L.steps) {
        if (t < s.t0) continue;
        const u = s.t1 > s.t0 ? Math.min(1, (t - s.t0) / (s.t1 - s.t0)) : 1, e = s.ease(u);
        q[s.key] = typeof s.to === 'number' ? s.from + (s.to - s.from) * e : Array.isArray(s.to) ? s.to.map((v, i) => s.from[i] + (v - s.from[i]) * e) : s.to;
      }
      // (something like the whole lane is only moved, not drawn again)
      if (L.a.move) { L.a.move(q, root); continue; }
      L.el.setAttribute('transform', placeV16(q));
      L.el.innerHTML = drawnV16(L.a);
    }
    while (waiting.length && waiting[0][0] <= t) waiting.shift()[1]();
  };
  const end = () => { at(ms); if (done) done(); };
  if (reduceMotion.matches) return end();
  const t0 = performance.now();
  const frame = now => {
    if (!c.pg.isConnected) return;
    const t = (now - t0) * (c.quickV16 || 1);
    if (t >= ms) return end();
    at(Math.max(0, t));
    requestAnimationFrame(frame);
  };
  at(0);
  requestAnimationFrame(frame);
}
