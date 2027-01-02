/* =====================================================================
   PAGE 20: SILVER!
   Deep in the quarry by lantern light. Tap, tap, tap: tink, tink, CRACK,
   and a great slab of rock falls away from a wall of silver.
   The first half of this file is a close-up way of drawing the tapestry's
   people, with arms that bend at the elbow; page 21 uses it too.
   ===================================================================== */

/* ---------- people close up, with arms that move ---------- */

// Every number in a path made k times as big. The lines and the stitches
// stay as fine as they are everywhere else, which is why the people are
// not simply scaled up.
function bigV20(d, k) { return d.replace(/-?\d*\.?\d+/g, n => f(n * k)); }

// A fist, r across its half, closed round a handle that runs up and down
// through (0,0). Its fingers are to the right.
function fistV20(r, skin) {
  return pth(bigV20('M-.9 -.7 C-.9 -1.15 .1 -1.15 .6 -1 C1.15 -.9 1.2 -.4 1.05 -.1 C1.2 .3 1.1 .95 .6 1.02 C0 1.15 -.9 1.1 -.95 .6Z', r), skin, 3.6, TP.ink) +
    pth(bigV20('M.2 -.42 L1 -.4 M.15 .1 L1.05 .1 M.2 .6 L.95 .6', r), 'none', 2.4, TP.ink);
}
// An arm that hangs straight down from the shoulder at (0,0), in two joints:
// the whole arm turns about the shoulder (class name + 'A') and the forearm
// about the elbow (name + 'B'). o: l1, l2 (the two lengths), w (how thick),
// pose: [turn at the shoulder, turn at the elbow], hand: what is drawn at
// the end of it (a fist if left out).
function armV20(sp, name, o) {
  const skinArm = sp.sleeves === 'rolled', w = o.w, r = w * .62;
  const low = `M0 0 L0 ${f(o.l2 - r * .5)}`;
  // the forearm, its cuff, and the hand over the end of it
  const fore = (skinArm ? pth(low, 'none', w + 5, TP.ink) + pth(low, 'none', w - 2, sp.skin) : tpLimb(low, w, sp.tunic)) +
    (skinArm ? pth(`M${f(-w * .62)} 4 L${f(w * .62)} 4`, 'none', 14, TP.ink) + pth(`M${f(-w * .6)} 4 L${f(w * .6)} 4`, 'none', 8, TP.weld[1]) : pth(`M${f(-w * .5)} ${f(o.l2 - r * 1.7)} L${f(w * .5)} ${f(o.l2 - r * 1.7)}`, 'none', 3, TP.ink)) +
    g(`translate(0,${f(o.l2)})`, o.hand || fistV20(r, sp.skin));
  return `<g class="${name}A" style="transform:rotate(${f(o.pose[0])}deg)">${tpLimb(`M0 0 L0 ${f(o.l1)}`, w, sp.tunic)}` +
    g(`translate(0,${f(o.l1)})`, `<g class="${name}B" style="transform:rotate(${f(o.pose[1])}deg)">${fore}</g>`) + '</g>';
}
// How far to turn the shoulder and the elbow for the hand to reach (x, y),
// measured from the shoulder. way: 1 keeps the elbow low, -1 high.
function reachV20(x, y, l1, l2, way = 1) {
  const deg = 180 / Math.PI, d = Math.min(Math.hypot(x, y), l1 + l2 - 1);
  const a = Math.atan2(-x, y) + way * Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ex = -Math.sin(a) * l1, ey = Math.cos(a) * l1;
  let b = (Math.atan2(-(x - ex), y - ey) - a) * deg;
  while (b > 180) b -= 360;
  while (b < -180) b += 360;
  return [a * deg, b];
}
// Somebody close up, facing right, feet at (0,0), k times tpPerson's size.
// What comes back is in pieces, so that arms and tools can go between them:
// legs, body (with the neck), head; S: the shoulder, neck: where the head
// turns, r: the head's radius.
function closeV20(sp, k, o = {}) {
  const H = sp.H, r = H * .11, cx = r * .12, cy = -H + r, sy = -H + r * 2 + 3, wy = -H * .5, hy = -H * .27, st = o.stride ?? .5;
  const P = d => bigV20(d, k);
  let legs = '';
  for (const [hx, fx, kx] of [[-5, -st * 20 - 4, -10], [9, st * 24 + 8, 17]]) {
    legs += tpLimb(P(`M${hx} ${hy - 8} Q${kx} ${-H * .13} ${fx} -8`), 12 * k, sp.hose);
    legs += g(`translate(${f(fx * k)},0)`, tpShape(P('M-9 -17 C-4 -14 5 -14 9 -18 C11 -11 25 -12 26 -2 L26 0 L-10 0Z'), 'walnut', 'c', 4) + pth(P('M-9 -4 L25 -4'), 'none', 2.4, TP.inkLight));
  }
  let body = '', hem = ` L31 ${hy}`;
  if (sp.ragged) { hem = ''; for (let i = 0; i <= 6; i++) hem += ` L${-27 + i * 58 / 6} ${hy + (i % 2 ? 7 : -2)}`; }
  body += tpShape(P(`M-13 ${sy} Q-21 ${wy} -27 ${hy}${hem} Q22 ${wy} 16 ${sy} Q2 ${sy - 7} -13 ${sy}Z`), sp.tunic, sp.k || 'a', 4.4);
  // folds in the cloth below the belt
  body += pth(P(`M-12 ${wy + 12} Q-14 ${wy + 26} -17 ${hy - 6} M4 ${wy + 12} Q5 ${wy + 26} 4 ${hy - 8} M15 ${wy + 14} Q18 ${wy + 26} 20 ${hy - 8}`), 'none', 2.6, tpDarker(TP[sp.tunic.replace(/\d$/, '')][+(sp.tunic.slice(-1) === '1')], .42));
  if (sp.trim) body += tpShape(P(`M-26 ${hy - 9} L30 ${hy - 9} L31 ${hy} L-27 ${hy}Z`), sp.trim, 'c', 3.4);
  body += tpShape(P(`M-19.5 ${wy - 4} L20 ${wy - 4} L21 ${wy + 4} L-20.5 ${wy + 4}Z`), 'walnut', 'c', 3.4);
  if (sp.apron) body += tpShape(P(`M4 ${sy + 12} L18 ${sy + 12} Q25 ${wy} 33 ${hy + 10} L-2 ${hy + 10} Q1 ${wy} 4 ${sy + 12}Z`), sp.apron, 'c', 3.6) + tpLine(P(`M5 ${sy + 12} L1 ${sy - 1}`), 3);
  else body += pth(P(`M10 ${wy - 5.5} L17 ${wy - 5.5} L17 ${wy + 5.5} L10 ${wy + 5.5}Z`), 'none', 6, TP.ink) + pth(P(`M10 ${wy - 5.5} L17 ${wy - 5.5} L17 ${wy + 5.5} L10 ${wy + 5.5}Z`), 'none', 2.6, TP.weld[0]);
  body += pth(P(`M${cx - r * .34} ${cy + r * .6} L${cx - r * .36} ${sy + 2} L${cx + r * .36} ${sy + 2} L${cx + r * .32} ${cy + r * .6}Z`), sp.skin, 0, 'none') + pth(P(`M${cx - r * .34} ${cy + r * .8} L${cx - r * .36} ${sy - 1} M${cx + r * .33} ${cy + r * .9} L${cx + r * .36} ${sy - 1}`), 'none', 3.4, TP.ink);
  if (sp.fur) {
    let edge = '';
    for (let i = 1; i <= 9; i++) { const t = i / 9, x = 24 - t * 56, y = sy + 32 + t * (wy + 12 - sy - 32); edge += ` L${x + (i % 2 ? 4 : -2)} ${y + (i % 2 ? 9 : -1)}`; }
    body += tpShape(P(`M10 ${sy - 5} C21 ${sy - 3} 27 ${sy + 6} 26 ${sy + 20} L24 ${sy + 32}${edge} C-38 ${wy - 14} -30 ${sy + 8} -12 ${sy - 5}Z`), sp.fur, 'b', 4);
    let tufts = '';
    for (const [x, y] of [[-14, 10], [-2, 4], [10, 2], [-22, 26], [-9, 20], [6, 16], [18, 14], [-26, 42], [-14, 36], [-2, 30]]) tufts += `M${x} ${sy + y} L${x + 3} ${sy + y + 6} M${x + 4} ${sy + y - 1} L${x + 7} ${sy + y + 5} `;
    body += pth(P(tufts), 'none', 2.6, TP.inkLight);
  }
  return { legs, body, S: [4 * k, (sy + 9) * k], neck: [cx * k, (cy + r * .9) * k], c: [cx * k, cy * k], r: r * k, hip: [2 * k, hy * k], head: q => faceV20(sp, cx * k, cy * k, r * k, q) };
}
// tpHead, with what you can only see from close by: an eyebrow, a nostril
// and a rosy cheek. o.brow: how far up the brow is lifted.
function faceV20(sp, cx, cy, r, o = {}) {
  let s = tpHead(sp, cx, cy, r, o);
  const up = (o.brow || 0) * r;
  if (o.eyes !== 'big') s += pth(`M${f(cx + r * .28)} ${f(cy - r * .36 - up)} Q${f(cx + r * .5)} ${f(cy - r * .5 - up)} ${f(cx + r * .76)} ${f(cy - r * .36 - up)}`, 'none', r * .11, sp.hair === 'snow1' ? TP.slate[0] : tpDarker(TP[sp.hair.replace(/\d$/, '')][0], .25));
  // the nose again, without the line of the cheek showing through it
  s += g(`translate(${f(cx)},${f(cy)})`, pth(bigV20('M.84 -.27 L.97 -.27 L1.2 .18 L.94 .33 L.84 .33Z', r), sp.skin, 0, 'none') + pth(bigV20('M.955 -.29 L1.24 .2 L.935 .34', r), 'none', 3.6, TP.ink));
  s += pth(`M${f(cx + r * .98)} ${f(cy + r * .17)} q${f(r * .07)} ${f(-r * .05)} ${f(r * .12)} 0`, 'none', 2.6, TP.ink);
  return s + ell(cx + r * .34, cy + r * .2, r * .15, r * .1, TP.madder[1], 0, 'none', { opacity: .5 });
}

/* ---------- making things move ---------- */

// Moves something along a list of [milliseconds, value] for one property
// ('transform' or 'opacity'). It is put in its last place straight away and
// the moving is laid on top, so a movement that is cut short by the next tap
// simply finishes. Give each thing one list for each property in each tap.
function playV20(pg, el, prop, list, ease) {
  if (!el) return;
  const end = list[list.length - 1];
  el.style[prop] = end[1];
  if (reduceMotion.matches || !el.animate) return;
  const from = list[0][0], ms = Math.max(1, end[0] - from);
  const a = el.animate(list.map(([t, v, e]) => ({ offset: (t - from) / ms, [prop]: v, easing: e || ease || 'linear' })), { duration: ms, delay: from, fill: 'backwards' });
  a.playbackRate = pg._speedV20 || 1;
  (pg._playingV20 = pg._playingV20 || []).push(a);
}
// A gentle slide between two numbers; how: 'in' speeds up, 'out' slows down.
function easeV20(t, how) { return how === 'in' ? t * t * t : how === 'out' ? 1 - (1 - t) * (1 - t) : t * t * (3 - 2 * t); }
// The places in between a few key places, every 25 milliseconds, so that two
// hands and the tool they hold can all be worked out together.
// keys: [milliseconds, [numbers…], how]
function betweenV20(keys) {
  const out = [];
  for (let i = 1; i < keys.length; i++) {
    const [t0, a] = keys[i - 1], [t1, b, how] = keys[i], n = Math.max(1, Math.round((t1 - t0) / 25));
    for (let j = i === 1 ? 0 : 1; j <= n; j++) out.push([t0 + (t1 - t0) * j / n, a.map((v, q) => v + (b[q] - v) * easeV20(j / n, how))]);
  }
  return out;
}
// Does something later in this step. It is forgotten if the next step has
// started by then, and comes sooner if he is tapping fast.
function soonV20(pg, fn, ms) {
  const job = { fn, due: performance.now() + ms / pg._speedV20 };
  const run = () => { pg._jobsV20 = pg._jobsV20.filter(j => j !== job); if (pg.classList.contains('current')) fn(); };
  job.run = run;
  job.timer = setTimeout(run, ms / pg._speedV20);
  pg._jobsV20.push(job);
}
// One tap, one step, however fast they come. Each step has a moment to be
// seen (steps[i].ms). A tap that comes sooner waits its turn, two at most,
// and makes the whole step go faster, so quick taps drive the page quickly.
function stepV20(c, steps) {
  const pg = c.pg;
  if (pg._busyV20) {
    pg._waitingV20 = Math.min(2, (pg._waitingV20 || 0) + 1);
    if (pg._speedV20 === 1) {
      const now = performance.now();
      pg._speedV20 = 1.8;
      pg._playingV20.forEach(a => { a.playbackRate = 1.8; });
      pg._jobsV20.forEach(j => { clearTimeout(j.timer); j.timer = setTimeout(j.run, Math.max(0, j.due - now) / 1.8); });
    }
    return;
  }
  (pg._playingV20 || []).forEach(a => a.cancel());
  (pg._jobsV20 || []).forEach(j => clearTimeout(j.timer));
  pg._playingV20 = [];
  pg._jobsV20 = [];
  pg._speedV20 = 1;
  pg._busyV20 = true;
  const step = steps[pg._atV20 || 0], ms = typeof step.ms === 'function' ? step.ms(pg) : step.ms;
  pg._atV20 = ((pg._atV20 || 0) + 1) % steps.length;
  c.soon = (fn, t) => soonV20(pg, fn, t);
  step.go(c);
  soonV20(pg, () => {
    pg._busyV20 = false;
    if (pg._waitingV20) { pg._waitingV20--; stepV20(c, steps); }
  }, ms);
}

/* ---------- the picture ---------- */

const MINER_V20 = { x: 335, y: 725, k: 2.35, sp: 0, l1: 103, l2: 100 };
// The slab: its outline, and the line along the floor that it falls about.
const SLAB_V20 = 'M566 696 L556 590 L568 486 L552 392 L570 268 L560 160 L612 96 L744 84 L868 92 L982 84 L1032 132 L1024 262 L1040 400 L1026 540 L1034 696Z';
const SLABFOOT_V20 = 696;

// A miner's pick. The near hand holds it at (0,0); the handle goes up.
function pickV20() {
  return tpLimb('M0 34 L0 -146', 11, 'walnut1') + tpShape('M-82 -122 C-54 -154 -24 -168 0 -168 C24 -168 54 -154 82 -122 C54 -138 26 -142 0 -142 C-26 -142 -54 -138 -82 -122Z', 'slate1', 'c', 4) +
    tpShape('M-15 -172 L15 -172 L13 -136 L-13 -136Z', 'slate', 'a', 3.4);
}
// Where the far hand is on the handle, when the near hand is at (x, y) and
// the pick is turned a degrees.
function farOnV20(x, y, a) { const t = a * Math.PI / 180; return [x + Math.sin(t) * 46, y - Math.cos(t) * 46]; }

// Silver growing through the rock in branches, as it really does. Each
// branch is a bent line that gets thinner; all the dark edges are drawn
// first and the silver after, so that they join like a tree's.
function silverTreeV20(seed, roots) {
  const r = rng(seed), lines = [];
  const grow = (x, y, a, w, n) => {
    let px = x, py = y;
    for (let i = 0; i < n; i++) {
      a += (r() - .5) * .7;
      const l = 34 + r() * 22, nx = px + Math.cos(a) * l, ny = py + Math.sin(a) * l, w2 = Math.max(6, w * .88);
      lines.push([px, py, nx, ny, w]);
      if (w > 9 && n > 2 && i % 2 === 0) grow(nx, ny, a + (i % 4 ? -1 : 1) * (.6 + r() * .5), w * .6, Math.ceil(n * .5));
      px = nx; py = ny; w = w2;
    }
  };
  for (const [x, y, a, w, n] of roots) grow(x, y, a, w, n);
  const seg = (extra, col) => lines.map(([a, b, x, y, w]) => ln(a, b, x, y, col, w + extra)).join('');
  return { s: seg(9, TP.ink) + seg(0, '#e3eaee') + lines.map(([a, b, x, y, w]) => w > 7 ? ln(a - w * .18, b - w * .18, x - w * .18, y - w * .18, '#ffffff', w * .38) : '').join(''), lines };
}
// The wall behind the slab: dark rock, silver all through it, and three
// flat faces of silver as smooth as looking-glasses.
function silverWallV20(faces) {
  let s = pth(SLAB_V20, tpFill('walnut', 'b'), 0, 'none');
  for (const [d, dye] of [['M552 330 L1040 290 L1040 350 L552 392Z', 'walnut1'], ['M556 560 L1040 530 L1040 570 L556 610Z', 'walnut1']]) s += pth(d, tpFill(dye, 'a'), 0, 'none', { opacity: .5 });
  const t = silverTreeV20(23, [[812, 704, -1.55, 44, 12], [640, 704, -1.75, 30, 6], [966, 704, -1.1, 24, 5], [1040, 400, 3.5, 30, 6], [552, 190, .1, 26, 6], [800, 84, 1.9, 22, 4], [858, 500, -2.1, 26, 6], [880, 470, -.9, 20, 4], [560, 560, -.2, 24, 4]]);
  s += t.s;
  const r = rng(5);
  let tw = '';
  for (let i = 0; i < 20; i++) { const q = t.lines[Math.floor(r() * t.lines.length)]; tw += g(`translate(${f(q[2])},${f(q[3])})`, `<g class="twV20" style="animation-delay:${f(r() * -2)}s">${tpSpark(0, 0, 11 + r() * 13)}</g>`); }
  return `<clipPath id="wallV20"><path d="${SLAB_V20}"/></clipPath><g clip-path="url(#wallV20)">${s}${tw}${faces}</g>` + tpLine(SLAB_V20, 5);
}
// One looking-glass of silver, with somebody in it.
function glassV20(id, d, who) {
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${pth(d, '#eef2f4', 0, 'none')}${who}${pth(d, '#dfe8ee', 0, 'none', { opacity: .3 })}${pth('M560 700 L760 60 L800 60 L600 700Z M830 700 L1030 60 L1046 60 L846 700Z', '#ffffff', 0, 'none', { opacity: .4 })}</g>` + tpLine(d, 5);
}
// A crack: a jagged dark line that can be made to run along itself.
function crackV20(cls, d, w) { return pth(d, 'none', w, TP.ink, { class: cls, pathLength: 1, 'stroke-dasharray': '1 2', style: 'stroke-dashoffset:1' }); }

// One enormous eye: the lion, looking down the hole to see how they are
// getting on. Centre (0,0), about 330 across.
function lionEyeV20() {
  let s = pth('M-260 -120 H280 V120 H-260Z', tpFill('weld1', 'c'), 0, 'none');
  // his brow, and the fur round his eye
  s += tpShape('M-150 -42 C-110 -92 60 -104 150 -52 C96 -66 -40 -66 -150 -42Z', 'walnut', 'a', 4);
  s += pth('M-176 20 q-22 4 -36 14 M-168 36 q-18 8 -28 22 M150 12 q22 2 38 12 M142 30 q18 6 30 18 M-60 72 q0 12 -6 22 M-10 76 q2 12 0 24 M44 70 q6 10 8 22', 'none', 4, TP.walnut[1]);
  s += pth('M-136 14 C-84 -62 72 -66 132 -4 C86 66 -74 74 -136 14Z', TP.snow[0], 5, TP.ink);
  s += `<clipPath id="eyeV20"><path d="M-136 14 C-84 -62 72 -66 132 -4 C86 66 -74 74 -136 14Z"/></clipPath><g clip-path="url(#eyeV20)"><g class="lionlookV20">`;
  s += circ(8, 6, 56, tpFill('weld', 'a'), 5, TP.ink) + circ(8, 6, 40, 'none', 3, TP.walnut[1], { 'stroke-dasharray': '4 7' });
  s += `<g transform="translate(8,6)"><g class="lionpupilV20">${circ(0, 0, 27, TP.ink, 0, 'none')}${circ(12, -12, 8, TP.snow[0], 0, 'none')}</g></g></g>`;
  // the lid, kept up out of sight until he shuts it
  s += `<g class="lionlidV20" style="transform:translate(0px,-132px)">${pth('M-170 -160 H170 V40 C80 84 -80 84 -170 40Z', tpFill('weld1', 'c'), 5, TP.ink)}</g></g>`;
  return s + pth('M-136 14 C-84 -62 72 -66 132 -4', 'none', 8, TP.ink);
}
// The mole, with big pink digging hands that lift. Foot at (0,0).
function moleV20(name) {
  const hand = `<g class="${name}handsV20">` + [-1, 1].map(d => `<g class="${name}hand${d > 0 ? 'R' : 'L'}V20">` + g(`translate(${d * 34},-44) scale(${d},1)`, tpLimb('M-8 4 L8 -2', 15, 'slate') + tpShape('M2 -12 C10 -20 20 -20 22 -12 C30 -14 32 -6 27 -2 C32 4 26 11 20 8 C14 14 2 10 0 2Z', 'madder1', 'c', 3.2)) + '</g>').join('') + '</g>';
  return ell(-20, 8, 17, 8, TP.madder[1], 3.2, TP.ink) + ell(20, 8, 17, 8, TP.madder[1], 3.2, TP.ink) + tpShape('M-46 6 C-58 -66 -36 -112 0 -112 C36 -112 58 -66 46 6Z', 'slate', 'a', 4) + tpShape('M-28 6 C-34 -40 -18 -58 0 -58 C18 -58 34 -40 28 6Z', 'slate1', 'c', .01) +
    `<g class="${name}eyesV20">${circ(-14, -76, 4.4, TP.ink, 0, 'none') + circ(14, -76, 4.4, TP.ink, 0, 'none')}</g>` +
    ell(0, -62, 12, 8.5, TP.madder[1], 3, TP.ink) + pth('M14 -62 l24 -7 M14 -57 l24 4 M-14 -62 l-24 -7 M-14 -57 l-24 4', 'none', 2, TP.ink) + pth('M-8 -44 q8 7 16 0', 'none', 3, TP.ink) + hand;
}
// A ring of fresh earth round a mole hole: the back of it, or the front.
function molehillV20(front) {
  return front ? tpShape('M-74 16 C-66 -8 -44 -14 -30 -4 C-14 4 14 4 30 -4 C46 -14 68 -6 74 16Z', 'walnut', 'b', 4) + pth('M-46 4 l7 -3 M-12 10 l8 0 M36 4 l8 2', 'none', 3, TP.walnut[1]) : ell(0, -4, 54, 13, TP.ink, 0, 'none');
}
// A puff of dust or steam, for the middle of (0,0).
function puffV20(w, dye) {
  return tpShape(bigV20('M-.5 .2 C-.66 0 -.5 -.24 -.32 -.18 C-.24 -.46 .12 -.48 .18 -.24 C.4 -.38 .62 -.1 .48 .1 C.56 .28 .3 .4 .16 .28 C.02 .44 -.2 .42 -.26 .28 C-.36 .36 -.5 .32 -.5 .2Z', w), dye, 'c', 3.4);
}

function pageV20() {
  const M = MINER_V20, D = TP_DIGGERS[0], G = closeV20(D, M.k, { stride: .75 }), W = TP_DIGGERS[1], Q = closeV20(W, 2.3, { stride: .35 });
  let s = tpGround();
  // the hollow in the hill: dark rock in layers
  s += rct(0, 58, 1200, 684, tpFill('walnut1', 'b'), 0, 'none');
  for (const [y0, y1, dye] of [[250, 312, 'oat1'], [430, 470, 'walnut'], [560, 640, 'oat1']]) {
    const a = [[0, y0], [180, y0 - 12], [360, y0 + 8], [580, y0 - 6], [860, y0 - 20], [1200, y0 - 8]], b = [[0, y1], [180, y1 + 6], [360, y1 - 6], [580, y1 + 4], [860, y1 - 14], [1200, y1]];
    s += pth(smooth(a) + ' ' + smooth(b.slice().reverse()).replace('M', 'L') + 'Z', tpFill(dye, 'a'), 0, 'none') + pth(smooth(a), 'none', 2.2, TP.inkLight) + pth(smooth(b), 'none', 2.2, TP.inkLight);
  }
  const r = rng(20);
  let marks = '';
  for (let i = 0; i < 34; i++) { const x = r() * 540, y = 240 + r() * 400; marks += `M${f(x)} ${f(y)} l9 -13 M${f(x + 10)} ${f(y + 3)} l9 -13 `; }
  for (let i = 0; i < 14; i++) { const x = 1050 + r() * 130, y = 200 + r() * 460; marks += `M${f(x)} ${f(y)} l9 -13 M${f(x + 10)} ${f(y + 3)} l9 -13 `; }
  s += pth(marks, 'none', 2.6, TP.inkLight);
  // the miner's shadow on the wall behind him, thrown there by the lantern:
  // it does everything he does
  s += `<g class="shadeSwingV20">${g('translate(168,712) scale(1.06)', `<g class="shadeV20">${shadowV20(minerPartsV20(G, D, { eyes: 'shut' }))}</g>`)}</g>`;
  // the way out, high up: and somebody filling it
  const hole = 'M34 58 L46 118 L30 164 L92 206 L196 196 L282 216 L376 194 L438 158 L424 104 L444 58Z';
  s += `<clipPath id="holeV20"><path d="${hole}"/></clipPath><g data-tap="lionV20" data-hint="no" clip-path="url(#holeV20)">${g('translate(236,122) scale(.98)', lionEyeV20())}</g>` + tpLine(hole.replace('Z', ''), 6);
  s += pth('M92 206 l8 16 M196 196 l-4 20 M282 216 l6 14 M376 194 l-2 18', 'none', 3, TP.ink);
  // the floor
  s += pth('M0 668 L140 662 L420 670 L700 664 L1200 670 L1200 742 L0 742Z', tpFill('oat1', 'c'), 0, 'none') + tpLine('M0 668 L140 662 L420 670 L700 664 L1200 670', 4);
  for (const [x, y, w] of [[40, 730, 34], [300, 738, 24], [1060, 736, 30], [1180, 712, 36], [566, 734, 22]]) s += tpRock(x, y, w, 'walnut1');
  // the timbers that hold the roof up, and the lantern
  s += tpLimb('M468 70 L1230 70', 24, 'walnut') + tpLimb('M1168 742 L1168 84', 26, 'walnut') + tpLimb('M1044 150 L1220 150', 17, 'walnut') + pth('M1160 200 L1162 300 M1174 360 L1172 480 M1162 540 L1164 640', 'none', 2.6, TP.inkLight);

  // the silver, with everybody in it; then the slab that hides it
  const me = closeV20(D, 2.5, {}), mirrorMole = moleV20('c');
  const big = 'M606 452 L622 262 L704 214 L800 246 L822 372 L792 486 L690 506Z', low = 'M856 636 L850 520 L916 470 L994 500 L1004 610 L940 656Z', top = 'M826 196 L846 130 L932 112 L1000 138 L988 212 L900 232Z';
  const faces = glassV20('g1V20', big, g(`translate(736,${f(-me.c[1] + 352)}) scale(-1,1)`, `<g class="mirrorV20"><g class="seenV20">${me.body}${me.head({ eyes: 'big', mouth: 'smile' })}</g></g>`)) +
    glassV20('g2V20', low, g('translate(926,650) scale(-1.3,1.3)', `<g class="seenV20">${mirrorMole}</g>`)) + glassV20('g3V20', top, g('translate(914,172) scale(-.52,.52)', `<g class="seenV20">${lionEyeV20().replace(/eyeV20/g, 'eye2V20').replace(/lion(look|pupil|lid)V20/g, 'lion2$1V20')}</g>`));
  s += `<g data-tap="pickV20">${silverWallV20(faces)}`;
  // the blaze of light that comes out of it
  let rays = '';
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + .1, b = a + .15; rays += `M${f(800 + Math.cos(a) * 90)} ${f(400 + Math.sin(a) * 90)} L${f(800 + Math.cos(a) * 1100)} ${f(400 + Math.sin(a) * 1100)} L${f(800 + Math.cos(b) * 1100)} ${f(400 + Math.sin(b) * 1100)} L${f(800 + Math.cos(b) * 90)} ${f(400 + Math.sin(b) * 90)}Z `; }
  s += `<g class="raysV20" style="opacity:0;pointer-events:none">${pth(rays, TP.snow[0], 0, 'none', { opacity: .55 })}</g>`;
  // the slab
  let slab = pth(SLAB_V20, tpFill('oat1', 'a'), 0, 'none');
  slab += `<clipPath id="slabV20"><path d="${SLAB_V20}"/></clipPath><g clip-path="url(#slabV20)">`;
  slab += pth('M540 214 L760 190 L1050 220 L1050 300 L780 272 L540 300Z', tpFill('walnut1', 'b'), 0, 'none') + pth('M540 430 L800 456 L1050 420 L1050 456 L800 496 L540 468Z', tpFill('oat', 'c'), 0, 'none') + pth('M540 560 L780 590 L1050 556 L1050 640 L780 660 L540 636Z', tpFill('walnut1', 'b'), 0, 'none');
  slab += pth('M540 214 L760 190 L1050 220 M540 300 L780 272 L1050 300 M540 430 L800 456 L1050 420 M540 468 L800 496 L1050 456 M540 560 L780 590 L1050 556 M540 636 L780 660 L1050 640', 'none', 2.4, TP.inkLight);
  // the thickness of its top and its right side, and the marks of the picks
  slab += pth('M560 160 L612 96 L744 84 L868 92 L982 84 L1032 132 L974 118 L870 124 L746 116 L626 128Z', tpFill('oat', 'c'), 2.6, TP.inkLight) + pth('M1032 132 L974 118 L984 262 L1000 400 L986 540 L990 696 L1040 696Z', tpFill('walnut1', 'a'), 2.6, TP.inkLight);
  let cm = '';
  for (let i = 0; i < 40; i++) { const x = 590 + r() * 370, y = 150 + r() * 520; cm += `M${f(x)} ${f(y)} l10 -14 M${f(x + 11)} ${f(y + 3)} l10 -14 `; }
  slab += pth(cm, 'none', 2.6, TP.inkLight) + '</g>' + tpLine(SLAB_V20, 5.4);
  slab += crackV20('crack1V20', 'M604 372 L634 360 L650 388 L690 374 L706 402', 6) + crackV20('crack1V20', 'M604 376 L622 404 L612 430', 4);
  slab += crackV20('crack2V20', 'M704 400 L744 388 L768 424 L822 410 L846 440 L900 428', 7) + crackV20('crack2V20', 'M690 374 L712 336 L704 300 L734 268', 5) + crackV20('crack2V20', 'M744 390 L760 446 L746 482 L772 524', 5);
  slab += crackV20('crack3V20', 'M898 428 L932 452 L966 436 L1034 452', 9) + crackV20('crack3V20', 'M734 268 L724 220 L752 176 L742 118', 8) + crackV20('crack3V20', 'M772 524 L756 580 L784 626 L770 694', 8) + crackV20('crack3V20', 'M846 440 L868 380 L856 320 L892 262 L884 196', 6) + crackV20('crack3V20', 'M612 430 L596 500 L616 560 L600 640', 6);
  // the one glint that gives it away
  slab += g('translate(606,374)', `<g class="glintV20"><g class="twV20">${tpSpark(0, 0, 17)}</g></g>`);
  s += g(`translate(0,${SLABFOOT_V20})`, `<g class="slabV20">${g(`translate(0,${-SLABFOOT_V20})`, slab)}</g>`);
  s += '</g>';

  // everybody, from the back to the front. First the barrow for the stone
  // they have cut
  let a = `<g class="hopV20">${g('translate(126,728)', `<g class="barrowV20">${barrowV20()}</g>`)}</g>`;
  // the one on the right, leaning on her spade
  const QA = { l1: 92, l2: 92, w: 27 }, grip = reachV20(70 - Q.S[0], -250 - Q.S[1], 92, 92), low2 = reachV20(74 - Q.S[0], -196 - Q.S[1], 92, 92);
  const spade = tpLimb('M0 -296 L0 -60', 11, 'walnut1') + tpLimb('M-22 -298 L22 -298', 9, 'walnut1') + tpShape('M-26 -74 L26 -74 L24 -16 Q0 16 -24 -16Z', 'slate1', 'c', 4);
  a += `<g class="hopV20">${g('translate(1108,728) scale(-1,1)', Q.legs + g(`translate(${f(Q.S[0])},${f(Q.S[1])})`, armV20(W, 'qf', Object.assign({ pose: low2 }, QA))) + Q.body +
    headsV20(Q, 'q', { eyes: 'open', mouth: 'line' }) + g('translate(72,-4)', spade) + g(`translate(${f(Q.S[0])},${f(Q.S[1])})`, armV20(W, 'qn', Object.assign({ pose: grip }, QA))))}</g>`;
  // the miner
  a += `<g class="hopV20">${g(`translate(${M.x},${M.y})`, minerPartsV20(G, D))}</g>`;
  // the mole, up to see what all the tapping is
  a += g('translate(474,724)', molehillV20(false) + `<clipPath id="moleV20"><path d="M-90 -190 H90 V2 H-90Z"/></clipPath><g clip-path="url(#moleV20)"><g class="moleAV20">${moleV20('a')}</g></g>` + molehillV20(true));
  s += `<g data-tap="pickV20" data-hint="no">${a}</g>`;
  // the lantern, on its hook
  const lan = tpLimb('M0 0 L0 26', 4, 'walnut') + tpShape('M-26 50 L0 22 L26 50Z', 'walnut', 'c', 4) + tpShape('M-22 50 L22 50 L28 112 L-28 112Z', 'weld1', 'c', 4) + tpShape('M0 62 C12 78 16 90 8 102 C4 106 -4 106 -8 102 C-16 90 -8 80 0 62Z', 'madder', 'a', 3) + tpShape('M0 82 C6 90 6 98 0 103 C-6 98 -6 90 0 82Z', 'weld', 'c', .01) +
    pth('M-9 50 L-12 112 M9 50 L12 112', 'none', 2.6, TP.ink) + tpShape('M-34 112 L34 112 L32 124 L-32 124Z', 'walnut', 'c', 4);
  s += g('translate(508,80)', `<g class="lampSwingV20" data-tap="lampV20" data-hint="no"><g class="lampV20">${rct(-44, -6, 88, 140, 'transparent', 0, 'none')}${lan}</g></g>`);
  // the dark, in two steps, with the lantern's light cut out of it
  const ringed = R => `M-90 58 H1290 V742 H-90Z M${508 - R} 250 A${R} ${R} 0 1 0 ${508 + R} 250 A${R} ${R} 0 1 0 ${508 - R} 250Z`;
  s += `<g class="darkV20" style="pointer-events:none"><g class="poolSwingV20">${pth(ringed(330), '#2a1c2e', 0, 'none', { opacity: .3, 'fill-rule': 'evenodd' }) + pth(ringed(540), '#2a1c2e', 0, 'none', { opacity: .28, 'fill-rule': 'evenodd' })}</g></g>`;
  // the mole again, in front of the slab, for when he puts it back; the
  // dust, the chips; and the robin, who has a wing for her eyes
  s += `<clipPath id="mole2V20"><path d="M600 400 H1000 V742 H600Z"/></clipPath><g clip-path="url(#mole2V20)">${g('translate(800,742)', `<g class="moleBV20" style="transform:translate(0px,150px)">${moleV20('b')}</g>`)}</g>`;
  for (const [x, y, w, i] of [[560, 700, 130, 0], [690, 716, 170, 1], [840, 712, 190, 2], [980, 716, 150, 3], [1070, 694, 110, 4]]) s += g(`translate(${x},${y})`, `<g class="dust${i}V20" style="opacity:0;pointer-events:none">${puffV20(w, 'oat')}</g>`);
  for (const i of [0, 1, 2, 3]) s += g('translate(606,372)', `<g class="chip${i}V20" style="opacity:0;pointer-events:none">${tpRock(0, 0, [26, 18, 22, 15][i], i % 2 ? 'oat1' : 'oat')}</g>`);
  s += `<g class="hopV20">${tpRobin(1094, 116, 1.1, true)}${g('translate(1094,116) scale(-1.1,1.1)', `<g class="wingV20" style="opacity:0;pointer-events:none">${tpShape('M-8 2 C-4 -12 4 -22 18 -22 C22 -16 18 -8 10 -2 C4 4 -4 8 -8 2Z', 'walnut', 'a', 2.4) + pth('M0 -4 l12 -10 M3 0 l12 -9', 'none', 1.8, TP.ink)}</g>`)}</g>`;
  return s + tpBorder('coins', tpSunAt(8));
}
// The miner: his legs, and then, leaning from the hips, his pick, his two arms,
// his body and his head.
function minerPartsV20(G, D, plain) {
  const M = MINER_V20, A = { l1: M.l1, l2: M.l2, w: 27 }, n = reachV20(REST_V20[0] - G.S[0], REST_V20[1] - G.S[1], A.l1, A.l2), fp = farOnV20(...REST_V20), fr = reachV20(fp[0] - G.S[0], fp[1] - G.S[1], A.l1, A.l2);
  return G.legs + g(`translate(${f(G.hip[0])},${f(G.hip[1])})`, `<g class="leanV20">${g(`translate(${f(-G.hip[0])},${f(-G.hip[1])})`,
    `<g class="toolV20" style="transform:${pickAtV20(REST_V20)}">${pickV20()}</g>` + g(`translate(${f(G.S[0])},${f(G.S[1])})`, armV20(D, 'mf', Object.assign({ pose: fr }, A))) + G.body + (plain ? G.head(plain) : headsV20(G, 'm', { eyes: 'open', mouth: 'line' })) +
    g(`translate(${f(G.S[0])},${f(G.S[1])})`, armV20(D, 'mn', Object.assign({ pose: n }, A))))}</g>`);
}
// Somebody's shadow: the same drawing, all in one dark colour.
function shadowV20(s) { return s.replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="#2a1c2e"'); }
// A wheelbarrow heaped with stone, its wheel to the left, standing on its legs.
// Foot at (0,0), about 230 long.
function barrowV20() {
  let s = tpLimb('M44 -40 L62 -4 M62 -4 L78 -4', 9, 'walnut') + tpLimb('M-70 -34 L124 -78', 10, 'walnut1');
  // the stones, in the barrow
  s += `<g class="stonesV20">${tpShape('M-66 -92 L-56 -128 L-22 -140 L-4 -112 L-8 -88Z', 'oat1', 'b', 4) + tpShape('M-18 -92 L-10 -134 L26 -150 L52 -126 L52 -90Z', 'oat', 'a', 4) + tpShape('M38 -90 L46 -118 L72 -122 L84 -92Z', 'walnut1', 'c', 4) + pth('M-44 -116 l10 -8 M8 -126 l12 -8 M14 -112 l12 -6 M60 -108 l8 -4', 'none', 2.8, TP.inkLight)}</g>`;
  s += tpShape('M-92 -98 L100 -98 L72 -34 L-56 -34Z', 'walnut1', 'a', 4.4) + tpLine('M-82 -76 L90 -76 M-70 -55 L82 -55', 2.6) + pth('M-60 -90 v46 M62 -90 v46', 'none', 7, TP.walnut[0]);
  return s + circ(-76, -28, 28, tpFill('walnut', 'c'), 5, TP.ink) + circ(-76, -28, 17, tpFill('walnut1', 'a'), 3, TP.ink) + pth('M-76 -46 V-10 M-94 -28 H-58', 'none', 4, TP.ink) + circ(-76, -28, 5, TP.slate[1], 3, TP.ink);
}
// Three faces for one head, one showing at a time: as usual, eyes shut, and
// amazed. The head turns about the neck (class name + 'HeadV20').
function headsV20(G, name, usual) {
  const faces = [usual, { eyes: 'shut', mouth: 'o' }, { eyes: 'big', mouth: 'smile' }];
  return g(`translate(${f(G.neck[0])},${f(G.neck[1])})`, `<g class="${name}HeadV20">${g(`translate(${f(-G.neck[0])},${f(-G.neck[1])})`, faces.map((q, i) => `<g class="${name}Face${i}V20"${i ? ' style="opacity:0"' : ''}>${G.head(q)}</g>`).join(''))}</g>`);
}
// Which face shows when. list: [milliseconds, which]
function facesV20(pg, name, list) {
  for (const i of [0, 1, 2]) playV20(pg, pg.querySelector(`.${name}Face${i}V20`), 'opacity', list.map(([t, w]) => [t, w === i ? 1 : 0, 'step-end']));
}

// Where the near hand is, and how far the pick is turned: ready, swung back
// over his head, on the rock, and lowered out of the way.
const REST_V20 = [104, -292, 14], BACK_V20 = [-10, -478, -66], HIT_V20 = [112, -318, 42], DOWN_V20 = [46, -196, 158];
function pickAtV20([x, y, a]) { return `translate(${f(x)}px,${f(y)}px) rotate(${f(a)}deg)`; }
// Moves the pick and both the miner's hands along a list of places (and his
// shadow's with them). near:
// where the near hand goes when it lets go of the pick (the same list of
// milliseconds), or nothing if it keeps hold.
function minerV20(pg, keys, near) {
  const M = MINER_V20, S = closeV20(TP_DIGGERS[0], M.k).S, both = (k, list) => pg.querySelectorAll(k).forEach(e => playV20(pg, e, 'transform', list)), path = betweenV20(keys);
  both('.toolV20', path.map(([t, p]) => [t, pickAtV20(p)]));
  const arm = (name, pts) => {
    let last = null;
    const list = pts.map(([t, [x, y]]) => {
      const a = reachV20(x - S[0], y - S[1], M.l1, M.l2);
      // never the long way round
      if (last) while (a[0] - last > 180) a[0] -= 360;
      if (last) while (a[0] - last < -180) a[0] += 360;
      last = a[0];
      return [t, a];
    });
    both(`.${name}A`, list.map(([t, a]) => [t, `rotate(${f(a[0])}deg)`]));
    both(`.${name}B`, list.map(([t, a]) => [t, `rotate(${f(a[1])}deg)`]));
  };
  arm('mf', path.map(([t, p]) => [t, farOnV20(...p)]));
  arm('mn', near ? betweenV20(near) : path);
}
// He leans from the hips, and so does his shadow.
function leanV20(pg, list) { pg.querySelectorAll('.leanV20').forEach(e => playV20(pg, e, 'transform', list)); }
const swingV20 = [[0, REST_V20], [190, BACK_V20, 'out'], [310, HIT_V20, 'in'], [390, HIT_V20], [700, REST_V20]];

// tink: a chip flies off and the crack runs a bit further
function tinkV20(c, which) {
  const pg = c.pg, q = k => pg.querySelector(k);
  minerV20(pg, swingV20);
  leanV20(pg, [[0, 'rotate(0deg)', 'ease-out'], [190, 'rotate(-7deg)', 'ease-in'], [310, 'rotate(7deg)'], [390, 'rotate(7deg)', 'ease-in-out'], [700, 'rotate(0deg)']]);
  facesV20(pg, 'm', [[0, 0], [290, 1], [460, 0], [470, 0]]);
  pg.querySelectorAll(which === 1 ? '.crack1V20' : '.crack2V20').forEach(e => playV20(pg, e, 'strokeDashoffset', [[310, '1', 'ease-out'], [620, '0']]));
  // one chip goes over his head, and into the barrow
  chipsV20(pg, which === 1 ? [[0, -480, 130, 222], [1, -110, 340]] : [[2, -500, 100, 222], [3, -60, 350], [0, -150, 320]]);
  rattleV20(pg, which === 1 ? 820 : 760, which);
  playV20(pg, q('.lampV20'), 'transform', [[310, 'rotate(0deg)', 'ease-out'], [450, 'rotate(9deg)', 'ease-in-out'], [700, 'rotate(-7deg)', 'ease-in-out'], [950, 'rotate(4deg)', 'ease-in-out'], [1200, 'rotate(0deg)']]);
  playV20(pg, q('.moleAV20'), 'transform', [[310, 'translate(0px,0px)', 'ease-out'], [380, 'translate(0px,-16px)', 'ease-in'], [470, 'translate(0px,0px)']]);
  playV20(pg, q('.glintV20'), 'transform', [[310, 'scale(1)', 'ease-out'], [420, `scale(${which + 1.4})`, 'ease-in-out'], [800, `scale(${1 + which * .35})`]]);
  c.soon(() => { c.pop(which === 1 ? 650 : 690, which === 1 ? 300 : 250, 'tink!', which === 1 ? 50 : 62); c.sparks(606, 372, 9, ['#fff4c0', '#ffffff', '#eed27e'], 90, 3); }, 300);
}
// Chips of rock: [which, how far across, how high, how far down it lands].
function chipsV20(pg, list) {
  for (const [i, dx, up, down = 350] of list) {
    const e = pg.querySelector(`.chip${i}V20`);
    playV20(pg, e, 'transform', [[310, 'translate(0px,0px) rotate(0deg)', 'cubic-bezier(.1,.6,.5,1)'], [560, `translate(${dx * .5}px,${up - 440}px) rotate(200deg)`, 'cubic-bezier(.5,0,.9,.5)'], [down < 350 ? 760 : 900, `translate(${dx}px,${down}px) rotate(430deg)`]]);
    playV20(pg, e, 'opacity', [[300, 0, 'step-end'], [310, 1], [down < 350 ? 760 : 900, 1, 'step-end'], [down < 350 ? 765 : 1100, 0]]);
  }
}
// The stones in the barrow rattle, and settle: how hard, 1 to 3.
function rattleV20(pg, t, hard) {
  const y = n => `translate(0px,${f(-n * (4 + hard * 2))}px)`;
  playV20(pg, pg.querySelector('.stonesV20'), 'transform', [[t, y(0), 'ease-out'], [t + 60, y(1), 'ease-in'], [t + 130, y(0), 'ease-out'], [t + 180, y(.5), 'ease-in'], [t + 240, y(0)]]);
  playV20(pg, pg.querySelector('.barrowV20'), 'transform', [[t, 'rotate(0deg)'], [t + 60, `rotate(${-hard * .7}deg)`], [t + 150, `rotate(${hard * .4}deg)`], [t + 240, 'rotate(0deg)']]);
}
// CRACK: the slab falls flat, and there is the silver
function crackTapV20(c) {
  const pg = c.pg, q = k => pg.querySelector(k), S = closeV20(TP_DIGGERS[0], MINER_V20.k), eye = [S.c[0] + S.r * .62, S.c[1] - S.r * .05];
  // he hits it, steps back, drops the pick's head to the floor, and covers
  // his eyes; then he has a look at himself
  minerV20(pg, [[0, REST_V20], [190, BACK_V20, 'out'], [310, HIT_V20, 'in'], [460, HIT_V20], [760, REST_V20], [1120, REST_V20], [1420, DOWN_V20], [1430, DOWN_V20]],
    [[0, REST_V20], [190, BACK_V20, 'out'], [310, HIT_V20, 'in'], [460, HIT_V20], [760, REST_V20], [1180, REST_V20], [1380, eye, 'out'], [2900, eye], [3200, [92, -330]], [3450, [60, -372]], [3650, [68, -352]], [3850, [60, -374]], [4050, [68, -352]], [4250, [60, -370]]]);
  leanV20(pg, [[0, 'rotate(0deg)', 'ease-out'], [190, 'rotate(-8deg)', 'ease-in'], [310, 'rotate(8deg)'], [460, 'rotate(8deg)', 'ease-in-out'], [760, 'rotate(0deg)'], [1180, 'rotate(0deg)', 'ease-out'], [1400, 'rotate(-10deg)'], [2900, 'rotate(-8deg)', 'ease-in-out'], [3250, 'rotate(6deg)']]);
  facesV20(pg, 'm', [[0, 0], [290, 1], [460, 0], [800, 2], [1260, 1], [2950, 2], [2960, 2]]);
  facesV20(pg, 'q', [[0, 0], [700, 2], [1260, 1], [3050, 2], [3060, 2]]);
  const Q = closeV20(TP_DIGGERS[1], 2.3), up = reachV20(Q.c[0] + Q.r * .6 - Q.S[0], Q.c[1] - Q.S[1], 92, 92), was = reachV20(70 - Q.S[0], -250 - Q.S[1], 92, 92);
  for (const [k, i] of [['.qnA', 0], ['.qnB', 1]]) playV20(pg, q(k), 'transform', [[1200, `rotate(${f(was[i])}deg)`, 'ease-out'], [1400, `rotate(${f(up[i])}deg)`], [3000, `rotate(${f(up[i])}deg)`, 'ease-in-out'], [3300, `rotate(${f(was[i])}deg)`]]);
  chipsV20(pg, [[0, -260, 220], [1, -90, 260], [2, -190, 190], [3, -40, 330]]);
  pg.querySelectorAll('.crack3V20').forEach(e => playV20(pg, e, 'strokeDashoffset', [[310, '1', 'ease-out'], [700, '0']]));
  // the slab shivers, leans out, and comes down flat towards us
  playV20(pg, q('.slabV20'), 'transform', [[310, 'rotate(0deg) scale(1,1)'], [400, 'rotate(.9deg) scale(1,1)'], [480, 'rotate(-.8deg) scale(1,1)'], [560, 'rotate(.9deg) scale(1,1)'], [640, 'rotate(-.7deg) scale(1,1)'], [720, 'rotate(.6deg) scale(1,1)'], [820, 'rotate(0deg) scale(1,1)', 'cubic-bezier(.7,0,.95,.6)'], [1340, 'rotate(0deg) scale(1.04,-.07)', 'ease-out'], [1410, 'rotate(0deg) scale(1.04,-.045)', 'ease-in'], [1480, 'rotate(0deg) scale(1.04,-.07)']]);
  playV20(pg, q('.darkV20'), 'opacity', [[880, 1, 'ease-in'], [1260, 0]]);
  playV20(pg, q('.raysV20'), 'opacity', [[880, 0, 'ease-in'], [1260, 1], [2500, 1, 'ease-in-out'], [3300, .45]]);
  const dust = [[-90, -60], [-50, -120], [20, -150], [60, -110], [60, -50]];
  dust.forEach(([x, y], i) => {
    const e = q(`.dust${i}V20`);
    playV20(pg, e, 'transform', [[1340, 'translate(0px,10px) scale(.3)', 'ease-out'], [2300, `translate(${x}px,${y}px) scale(1.25)`]]);
    playV20(pg, e, 'opacity', [[1330, 0, 'step-end'], [1340, 1], [1700, .9, 'ease-in'], [2300, 0]]);
  });
  // everybody jumps when it lands
  pg.querySelectorAll('.hopV20').forEach((e, i) => playV20(pg, e, 'transform', [[1340, 'translate(0px,0px)', 'ease-out'], [1440 + i * 15, `translate(0px,${-26 - i * 5}px)`, 'ease-in'], [1580 + i * 25, 'translate(0px,0px)']]));
  playV20(pg, q('.lampV20'), 'transform', [[1340, 'rotate(0deg)', 'ease-out'], [1500, 'rotate(20deg)', 'ease-in-out'], [1800, 'rotate(-15deg)', 'ease-in-out'], [2100, 'rotate(9deg)', 'ease-in-out'], [2400, 'rotate(-4deg)', 'ease-in-out'], [2700, 'rotate(0deg)']]);
  // in the light from the silver his shadow leaps up the wall, and stays there
  playV20(pg, q('.shadeV20'), 'transform', [[880, 'scale(1)', 'ease-in'], [1300, 'scale(1.16)'], [2500, 'scale(1.16)', 'ease-in-out'], [3300, 'scale(1.1)']]);
  rattleV20(pg, 1340, 3);
  // a wing over the eyes, two pink hands, an enormous eyelid
  playV20(pg, q('.wingV20'), 'opacity', [[1230, 0, 'step-end'], [1240, 1], [3000, 1, 'step-end'], [3010, 0]]);
  playV20(pg, q('.moleAV20'), 'transform', [[310, 'translate(0px,0px)', 'ease-out'], [380, 'translate(0px,-16px)', 'ease-in'], [470, 'translate(0px,0px)'], [1340, 'translate(0px,0px)', 'ease-out'], [1450, 'translate(0px,-44px)', 'ease-in'], [1580, 'translate(0px,0px)']]);
  for (const [k, d] of [['L', 1], ['R', -1]]) playV20(pg, q(`.ahand${k}V20`), 'transform', [[1230, 'translate(0px,0px)', 'ease-out'], [1360, `translate(${d * 34}px,-32px)`], [3000, `translate(${d * 34}px,-32px)`, 'ease-in-out'], [3250, 'translate(0px,0px)']]);
  playV20(pg, q('.lionlidV20'), 'transform', [[1160, 'translate(0px,-132px)', 'ease-in'], [1330, 'translate(0px,0px)'], [2700, 'translate(0px,0px)', 'ease-in-out'], [3200, 'translate(0px,-58px)'], [3600, 'translate(0px,-58px)', 'ease-in-out'], [4000, 'translate(0px,-132px)']]);
  playV20(pg, q('.lionpupilV20'), 'transform', [[1300, 'scale(1)', 'step-end'], [1330, 'scale(.42)'], [3600, 'scale(.42)', 'ease-in-out'], [4200, 'scale(.7)']]);
  // at first the silver is too bright to see anything in it
  pg.querySelectorAll('.seenV20').forEach(e => playV20(pg, e, 'opacity', [[300, 0], [2700, 0, 'ease-in-out'], [3300, 1]]));
  playV20(pg, q('.mirrorV20'), 'transform', [[3000, 'translate(-26px,0px)', 'ease-in-out'], [3350, 'translate(6px,0px)']]);
  c.soon(() => { c.pop(770, 260, 'CRRRACK!', 96); c.sparks(606, 372, 14, ['#fff4c0', '#ffffff', '#eed27e'], 130, 3); }, 300);
  c.soon(() => c.pop(800, 640, 'WHUMP!', 70), 1340);
  c.soon(() => c.sparks(800, 400, 26, ['#ffffff', '#d9dfe2', '#fff4c0'], 330, 6), 1400);
  c.soon(() => c.pop(506, 330, 'ooooh!', 62), 3150);
}
// The mole puts it back. All of it. By himself.
function backV20(c) {
  const pg = c.pg, q = k => pg.querySelector(k);
  playV20(pg, q('.moleAV20'), 'transform', [[0, 'translate(0px,0px)', 'ease-in'], [180, 'translate(0px,140px)'], [1900, 'translate(0px,140px)', 'ease-out'], [2120, 'translate(0px,0px)']]);
  playV20(pg, q('.moleBV20'), 'transform', [[260, 'translate(0px,150px)', 'ease-out'], [440, 'translate(0px,0px)'], [560, 'translate(0px,26px)', 'ease-out'], [1180, 'translate(0px,-14px)'], [1380, 'translate(0px,0px)'], [1660, 'translate(0px,0px)', 'ease-in'], [1840, 'translate(0px,150px)']]);
  playV20(pg, q('.bhandsV20'), 'transform', [[440, 'translate(0px,0px)', 'ease-out'], [560, 'translate(0px,-30px)'], [1180, 'translate(0px,-62px)', 'ease-in-out'], [1400, 'translate(0px,0px)'], [1480, 'translate(0px,-10px)'], [1560, 'translate(0px,0px)']]);
  playV20(pg, q('.slabV20'), 'transform', [[500, 'rotate(0deg) scale(1.04,-.07)', 'ease-in'], [640, 'rotate(.4deg) scale(1.04,.06)'], [760, 'rotate(-.5deg) scale(1.03,.12)'], [860, 'rotate(.4deg) scale(1.03,.1)', 'ease-in'], [1180, 'rotate(0deg) scale(1,1)'], [1240, 'rotate(.5deg) scale(1,1)'], [1320, 'rotate(0deg) scale(1,1)']]);
  playV20(pg, q('.darkV20'), 'opacity', [[760, 0, 'ease-in'], [1180, 1]]);
  playV20(pg, q('.raysV20'), 'opacity', [[760, .45, 'ease-in'], [1100, 0]]);
  pg.querySelectorAll('.crack1V20, .crack2V20, .crack3V20').forEach(e => { playV20(pg, e, 'strokeDashoffset', [[1500, '0', 'step-end'], [1510, '1']]); playV20(pg, e, 'opacity', [[1180, 1], [1480, 0], [1520, 0, 'step-end'], [1530, 1]]); });
  playV20(pg, q('.glintV20'), 'transform', [[1180, 'scale(.2)', 'ease-out'], [1500, 'scale(1)']]);
  minerV20(pg, [[700, DOWN_V20], [1200, REST_V20]], [[700, [60, -370]], [950, [80, -300]], [1200, REST_V20]]);
  leanV20(pg, [[700, 'rotate(6deg)', 'ease-in-out'], [1200, 'rotate(0deg)']]);
  facesV20(pg, 'm', [[0, 2], [1300, 0], [1310, 0]]);
  facesV20(pg, 'q', [[0, 2], [1350, 0], [1360, 0]]);
  playV20(pg, q('.shadeV20'), 'transform', [[760, 'scale(1.1)', 'ease-in-out'], [1180, 'scale(1)']]);
  playV20(pg, q('.lionpupilV20'), 'transform', [[900, 'scale(.7)', 'ease-in-out'], [1300, 'scale(1)']]);
  c.soon(() => c.pop(800, 560, 'hup!', 54), 480);
  c.soon(() => c.pop(1010, 620, 'there.', 44), 1420);
}
const STEPS_V20 = [
  { ms: 340, go: c => tinkV20(c, 1) },
  { ms: 340, go: c => tinkV20(c, 2) },
  { ms: 1700, go: crackTapV20 },
  { ms: 1400, go: backV20 }
];
// The lantern swings on its hook, its pool of light goes with it, and the
// miner's shadow sways along the wall the other way, near and far. The mole
// looks up, and follows it.
function lampTapV20(c) {
  c.once(c.svg, 'swingingV20', 4200);
  c.pop(508, 250, 'creeeak…', 40, 150);
}
// A slow, enormous wink.
function lionTapV20(c) {
  c.once(c.el.querySelector('.lionlookV20'), 'rollV20', 1500);
  c.pop(236, 250, 'mmmm?', 46, 300);
}

/* ---------- beside page 20: metal under the ground ---------- */

// The hill cut in half, bigger and plainer: grass, soil, rock, and silver
// in the cracks, where hot water left it long ago.
function vigV20() {
  let s = vigSheet('Metal Under the Ground', 508, 32);
  const gy = 392, bot = 428;
  const top = `M40 ${gy} L84 ${gy} C150 ${gy} 176 130 326 128 C470 130 486 ${gy} 520 ${gy} L560 ${gy}`;
  const wave = (y, seed) => { const r = rng(seed), pts = []; for (let x = 30; x <= 570; x += 60) pts.push([x, y + (r() - .5) * 14]); return pts; };
  const cols = ['#dcc9a4', '#c4a57c', '#d6bf96', '#b39470', '#ccb08a', '#bea07a'], ys = [90, 214, 262, 304, 348, 394, 440];
  let d = '';
  for (let i = 0; i < cols.length; i++) {
    const a = wave(ys[i], 80 + i), b = wave(ys[i + 1], 81 + i);
    d += pth(smooth(a) + ' ' + smooth(b.reverse()).replace('M', 'L') + 'Z', cols[i], 0, 'none');
    if (i) d += pth(smooth(a), 'none', 1.4, SEPIA, { opacity: .55 });
  }
  d += pth(top, 'none', 58, '#8f6c48') + pth(top, 'none', 17, '#7f9a4a');
  // the miners' tunnel, in from the side to the silver
  d += pth('M512 380 C476 374 450 352 408 342', 'none', 30, '#4a3020');
  for (const [x, y] of [[482, 368], [454, 356], [428, 346]]) d += ln(x, y - 15, x, y + 15, '#b0844f', 4);
  // the silver, in cracks that branch
  const vein = ['M214 424 C236 380 262 372 300 352 C340 332 360 356 408 338', 'M300 352 C310 318 300 296 322 262 C330 246 326 230 336 214', 'M262 372 C254 346 240 340 232 318', 'M322 262 C340 250 352 252 366 238'], wide = [15, 10, 7, 6];
  vein.forEach((p, i) => { d += pth(p, 'none', wide[i] + 4, SEPIA); });
  vein.forEach((p, i) => { d += pth(p, 'none', wide[i], P5_SILVER); });
  s += `<clipPath id="vhillV20"><path d="${top} L560 ${bot} L40 ${bot}Z"/></clipPath>` + g('', d, { 'clip-path': 'url(#vhillV20)' });
  s += pth(top, 'none', 2.6, SEPIA) + pth(`M40 ${gy} L40 ${bot} L560 ${bot} L560 ${gy}`, 'none', 1.8, SEPIA);
  for (const [x, y, r] of [[300, 350, 12], [376, 346, 10], [326, 256, 10], [238, 388, 10]]) s += p5Glint(x, y, r);
  for (const [x, y] of [[60, gy], [140, 330], [176, 250], [262, 142], [392, 144], [456, 236], [486, 316], [544, gy]]) s += pth(`M${x - 5} ${y} l-3 -10 M${x} ${y} l0 -12 M${x + 5} ${y} l3 -10`, 'none', 1.8, '#6f8a3a');
  s += p5InkPerson(530, gy, 62, { tunic: '#a6b97c', fur: '#a87d53', pick: true, flip: true });
  const label = (x, y, tx, ty, text) => ln(x + 4, y - 8, tx, ty, SEPIA, 1.8) + circ(tx, ty, 3.4, SEPIA, 0, 'none') + note(x - 4, y, text, 29, 'end');
  s += label(128, 150, 226, 172, 'grass') + label(128, 210, 212, 232, 'soil') + label(128, 270, 226, 296, 'rock') ;
  s += ln(440, 148, 346, 224, SEPIA, 1.8) + circ(343, 226, 3.4, SEPIA, 0, 'none') + note(446, 146, 'silver', 29);
  return s + note(300, 464, 'Hot water left it in the cracks, long ago.', 27, 'middle');
}
