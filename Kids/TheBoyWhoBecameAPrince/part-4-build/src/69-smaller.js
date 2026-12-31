/* ---------- page 33 ---------- */
// The ogre as a mouse, drawn big: the same mouse as mouse() in
// 11-lion-mouse.js, with the same ears, tummy, brows and moustache, at five
// times the size, so there is room for tufts of fur, whiskers and their
// shadows. His feet at 0,0; about 635 tall to the tops of his ears.
// o.pose: hips | muscles | star; o.lw: how thick the lines are (thicker when he
// is to be shown small); o.noTail for a tail drawn on its own.

// A furry outline through a ring of points, with a tuft standing out from it
// every so often, combed downwards. from and to say where round the ring the
// tufts are (0 to 1).
function furRingSmaller4(pts, tufts, L, seed) {
  const n = pts.length, q = rng(seed), ring = [], steps = 20;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [pts[(i + n - 1) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    for (let j = 0; j < steps; j++) {
      const t = j / steps, w = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      ring.push([w(0), w(1)]);
    }
  }
  const N = ring.length, starts = tufts.map(u => Math.round(u * N) % N), size = 6;
  let d = `M${pt(ring[0])}`;
  for (let i = 1; i <= N; i++) {
    const at = i % N;
    if (starts.includes(at) && i + size < N) {
      const a = ring[at], b = ring[i + size], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / len, ny = -(b[0] - a[0]) / len, l = L * (.75 + q() * .5);
      // whichever end is lower is where the tip hangs
      const down = b[1] >= a[1], low = down ? b : a, mid = [(a[0] + b[0]) / 2 + nx * l * .75, (a[1] + b[1]) / 2 + ny * l * .75];
      const tip = [low[0] + nx * l, low[1] + ny * l * .7 + l * .5], inner = [low[0] + nx * l * .4, low[1] + ny * l * .4 + l * .1];
      d += ` L${pt(a)} Q${pt(down ? mid : inner)} ${pt(tip)} Q${pt(down ? inner : mid)} ${pt(b)}`;
      i += size;
    } else d += ` L${pt(ring[at])}`;
  }
  return d + 'Z';
}
// A line with an inked edge, w wide.
const inkedSmaller4 = (d, w, col, lw) => pth(d, 'none', w + 6.4 * lw, INK) + pth(d, 'none', w, col);

// His head, its middle at 0,0. face: smug (a toothy, very satisfied smile),
// beam (saying "ta-daaa!") or yawn (he has caught it from Boots).
function mouseHeadSmaller4(face, lw = 1) {
  const F = MOUSE.fur, D = MOUSE.dark, P = MOUSE.pink, L = MOUSE.light, q = rng(33), fine = lw < 1.4;
  let s = '';
  for (const k of [-1, 1]) {
    s += circ(k * 130, -135, 100, F, 3.2 * lw) + circ(k * 130, -129, 68, P, 2 * lw, '#b87a78');
    s += pth(`M${k * 172} -164 A56 56 0 0 1 ${k * 158} -82`, 'none', 9, '#d48f8e', { opacity: .8 });
    // long soft hairs inside his ears
    let hair = '';
    for (let i = 0; i < 6; i++) hair += `M${k * (74 + i * 11)} ${-94 + i * 6} q${k * (6 + i * 2)} -18 ${k * (14 + i * 3)} ${-34 - i * 3} `;
    if (fine) s += pth(hair, 'none', 3, L);
  }
  s += pth(furRingSmaller4([[0, -134], [-74, -114], [-124, -50], [-136, 14], [-104, 74], [-46, 112], [0, 120], [46, 112], [104, 74], [136, 14], [124, -50], [74, -114]], fine ? [.24, .275, .31, .345, .38, .6, .635, .67, .705, .74] : [.3, .37, .6, .67], fine ? 17 : 26, 5), F, 3.2 * lw);
  // the darker crown, the pale muzzle, and a few hairs standing up on top
  s += pth('M-34 -127 C-26 -96 -14 -74 0 -52 C14 -74 26 -96 34 -127 C16 -131 -16 -131 -34 -127Z', D, 0, 'none', { opacity: .4 });
  s += ell(0, 62, 68, 50, L, 0, 'none');
  s += pth('M-10 -128 C-16 -146 -26 -152 -38 -154 M0 -129 C0 -150 4 -160 12 -168 M10 -128 C18 -142 26 -146 38 -146', 'none', 3 * lw);
  if (fine) {
    let hair = '';
    for (const k of [-1, 1]) for (const [x, y] of [[100, -30], [110, -4], [96, 26], [84, 50], [64, -92], [82, -76]]) hair += `M${k * x} ${y} q${k * 8} 8 ${k * 10} 19 `;
    s += pth(hair, 'none', 2.6, D);
  }
  // his mouth
  if (face === 'yawn') {
    s += pth('M-54 48 C-66 118 -40 164 0 164 C40 164 66 118 54 48Z', L, 3 * lw) + pth('M-42 52 C-52 112 -32 148 0 148 C32 148 52 112 42 52Z', '#5a1f22', 2.8 * lw);
    s += pth('M-28 132 C-24 100 24 100 28 132 C16 148 -16 148 -28 132Z', '#d0727a', 1.8 * lw);
  } else if (face === 'beam') {
    s += pth('M-48 66 C-20 78 20 78 48 66 C50 104 26 126 0 126 C-26 126 -50 104 -48 66Z', '#5a1f22', 2.8 * lw);
    s += pth('M-26 116 C-20 96 20 96 26 116 C14 128 -14 128 -26 116Z', '#d0727a', 1.6 * lw);
  } else s += pth('M-54 62 C-34 104 34 108 60 54', 'none', 3.4 * lw);
  // two fine front teeth
  s += pth('M-17 76 L-15 100 Q-8 104 -1 100 L0 78Z M0 78 L1 100 Q8 104 15 100 L17 76Z', '#fbf6e6', 2 * lw);
  // whiskers, each with a soft shadow under it
  for (const k of [-1, 1]) {
    const w = [[60, 44, 150, 4, 236, 14], [64, 56, 160, 44, 248, 66], [60, 68, 148, 86, 222, 122]].map(([a, b, c, d, e, h]) => `M${k * a} ${b} Q${k * c} ${d} ${k * e} ${h}`).join(' ');
    if (fine) s += pth(w, 'none', 5, 'rgba(50,35,30,.2)', { transform: 'translate(4,12)' });
    s += pth(w, 'none', 2.2 * lw, '#2a2220');
    if (fine) for (const [x, y] of [[44, 46], [50, 58], [42, 68], [30, 56]]) s += circ(k * x, y, 2.6, D, 0, 'none');
  }
  // eyes, brows
  for (const k of [-1, 1]) {
    const x = k * 55, y = -25;
    if (face === 'yawn') s += pth(`M${x - 30} ${y + 4} Q${x} ${y - 20} ${x + 30} ${y + 4} M${x - 24} ${y + 14} l${-8} 8 M${x + 24} ${y + 14} l8 8`, 'none', 4 * lw);
    else {
      s += ell(x, y, 28, 31, '#fff', 2.6 * lw) + circ(x + 2, y + 5, 15, INK, 0, 'none') + circ(x + 8, y - 1, 5, '#fff', 0, 'none');
      // heavy, self-satisfied lids
      if (face === 'smug') s += pth(`M${x - 33} ${y - 1} Q${x} ${y - 46} ${x + 33} ${y - 1} Q${x} ${y - 13} ${x - 33} ${y - 1}Z`, D, 2.4 * lw) + pth(`M${x - 17} ${y + 30} q17 8 34 0`, 'none', 2 * lw, D);
    }
  }
  s += face === 'beam' ? pth('M-92 -82 Q-58 -106 -26 -84 M26 -84 Q58 -106 92 -82', 'none', 12, SELLER_INK, { 'stroke-linecap': 'round' }) : pth('M-90 -73 Q-55 -96 -25 -70 M25 -86 Q64 -122 96 -86', 'none', 12, SELLER_INK, { 'stroke-linecap': 'round' });
  // that same thin moustache, and his nose
  s += pth('M0 26 L0 74', 'none', 2.6 * lw) + g('translate(0,54) scale(1,.7)', thinMoustache(0, 0, 330, Math.max(12, 9 * lw)));
  s += pth('M-28 20 C-24 2 24 2 28 20 C26 38 12 48 0 48 C-12 48 -26 38 -28 20Z', P, 3 * lw) + ell(-9, 17, 9, 5, '#fbe3e0', 0, 'none');
  return s;
}
// One paw at x, y: four pink fingers, pointing the way a says.
function mousePawSmaller4(x, y, a, lw) {
  let s = '';
  for (const t of [-48, -16, 16, 48]) s += g(`rotate(${t})`, ell(0, -24, 8, 15, MOUSE.pink, 2.6 * lw));
  return g(`translate(${x},${y}) rotate(${a})`, s + circ(0, 0, 21, MOUSE.pink, 2.8 * lw) + circ(0, -2, 17, MOUSE.pink, 0, 'none'));
}
// His tail, as thick as a rope, ringed all the way along and curled at the end.
function mouseTailSmaller4(lw = 1) {
  const d = 'M96 -44 C210 24 330 14 396 -34 C452 -78 440 -164 372 -164 C322 -162 312 -100 356 -96';
  return pth('M110 6 C220 40 340 34 420 -4', 'none', 26, 'rgba(40,25,15,.18)') + inkedSmaller4(d, 24, MOUSE.pink, lw) + (lw < 1.4 ? pth(d, 'none', 24, 'rgba(150,80,80,.4)', { 'stroke-dasharray': '2.6 13', 'stroke-linecap': 'butt' }) : '') + pth('M120 -44 C214 8 322 2 386 -42', 'none', 4, '#f6d2cf', { opacity: .8 });
}
function bigMouseSmaller4(o = {}) {
  const F = MOUSE.fur, D = MOUSE.dark, L = MOUSE.light, P = MOUSE.pink, lw = o.lw || 1, pose = o.pose || 'hips', fine = lw < 1.4;
  let s = ell(10, 8, 220, 24, 'rgba(40,25,15,.26)', 0, 'none', { 'pointer-events': 'none' });
  if (!o.noTail) s += mouseTailSmaller4(lw);
  // his long pink feet: in a star he is balancing on one of them
  const foot = (x, y, a) => {
    let t = pth('M-70 8 C-82 -12 -66 -34 -34 -36 C0 -44 44 -40 62 -22 C76 -6 70 10 56 10Z', P, 3 * lw);
    for (const dx of [-62, -34, -4]) t += ell(dx, -6, 17, 14, P, 2.6 * lw);
    return g(`translate(${x},${y}) rotate(${a})`, t);
  };
  if (pose === 'star') s += inkedSmaller4('M70 -80 L150 -60', 54, F, lw) + g('translate(176,-66) scale(-1,1) rotate(62)', foot(0, 0, 0));
  // the pear of his body, and his pale, very stuck-out tummy
  s += pth(furRingSmaller4([[0, -340], [-84, -304], [-136, -200], [-158, -96], [-112, -14], [0, -2], [112, -14], [158, -96], [136, -200], [84, -304]], fine ? [.16, .2, .24, .28, .32, .36, .4, .57, .61, .65, .69, .73, .77, .81] : [.2, .33, .62, .75], fine ? 17 : 26, 9), F, 3.2 * lw);
  s += pth(furRingSmaller4([[0, -276], [-58, -236], [-96, -140], [-92, -62], [0, -24], [92, -62], [96, -140], [58, -236]], fine ? [.14, .2, .26, .32, .38, .58, .64, .7, .76, .82] : [], 11, 3), L, 0, 'none');
  if (fine) {
    let hair = '';
    for (const [x, y] of [[-20, -214], [22, -196], [-50, -156], [44, -140], [-6, -150], [-30, -96], [30, -84], [0, -60], [62, -92], [-66, -88]]) hair += `M${x - 8} ${y} q8 12 16 0 `;
    s += pth(hair, 'none', 2.4, '#b7afa3');
    hair = '';
    for (const k of [-1, 1]) for (const [x, y] of [[112, -190], [128, -150], [124, -100], [136, -72], [104, -236], [112, -54]]) hair += `M${k * x} ${y} q${k * 6} 9 ${k * 7} 20 `;
    s += pth(hair, 'none', 2.6, D) + pth('M-5 -112 q5 5 10 0', 'none', 3, '#9b9287');
  }
  s += foot(-84, 0, 0) + (pose === 'star' ? '' : g('scale(-1,1)', foot(-84, 0, 0)));
  // his arms, growing out of his shoulders
  if (pose === 'hips') for (const k of [-1, 1]) {
    s += inkedSmaller4(`M${k * 88} -246 Q${k * 196} -210 ${k * 202} -172 Q${k * 180} -134 ${k * 132} -122`, 34, F, lw) + mousePawSmaller4(k * 126, -118, k * -118, lw);
    s += pth(`M${k * 210} -194 l${k * 20} -4 l${k * -10} 14 l${k * 20} 6 l${k * -20} 10`, F, 2.8 * lw);
  } else if (pose === 'muscles') for (const k of [-1, 1]) {
    s += inkedSmaller4(`M${k * 84} -240 L${k * 196} -232 L${k * 206} -330`, 34, F, lw) + ell(k * 146, -256, 40, 25, F, 3 * lw) + ell(k * 146, -246, 38, 18, F, 0, 'none') + mousePawSmaller4(k * 206, -342, k * -24, lw);
  } else for (const k of [-1, 1]) s += inkedSmaller4(`M${k * 84} -244 Q${k * 150} -240 ${k * 226} -330`, 34, F, lw) + mousePawSmaller4(k * 234, -342, k * 40, lw);
  for (const k of [-1, 1]) s += circ(k * 74, -243, 18, F, 0, 'none');
  const tilt = pose === 'star' ? -7 : 0;
  s += g(`translate(0,-400)${tilt ? ` rotate(${tilt})` : ''}`, `<g class="mheadSmaller4">${mouseHeadSmaller4(pose === 'hips' ? 'smug' : 'beam', lw)}</g>${pose === 'hips' ? `<g class="mbeamSmaller4">${mouseHeadSmaller4('beam', lw)}</g>` : ''}<g class="myawnSmaller4">${mouseHeadSmaller4('yawn', lw)}</g>`);
  return s;
}

// The cow at the window. She only wondered what the noise was. The same face
// as cow()'s, her chin at 0,0; her eyes go rounder than any cow's should.
function cowPeepSmaller4() {
  const W = '#fbf8f0', P = '#f0b4a8', B = '#6b4a2e';
  let s = pth('M-20 -30 C-46 -20 -60 -6 -64 20 L64 20 C60 -6 46 -20 20 -30Z', W, 1.2) + pth('M34 -10 C46 -8 54 4 50 20 L36 20 C28 8 27 -4 34 -10Z', B, 0, 'none');
  for (const k of [-1, 1]) {
    s += `<g class="cowearSmaller4">${g(`translate(${k * 23},-34) rotate(${k * 14})`, ell(0, 0, 13, 7, W, 1.2) + ell(-k, 0, 8.4, 4, P, 0, 'none'))}</g>`;
    const horn = `M${k * 10} -46 Q${k * 17} -57 ${k * 9} -62`;
    s += pth(horn, 'none', 5, INK) + pth(horn, 'none', 3, '#efe4c8');
  }
  s += pth('M-17 -44 Q0 -53 17 -44 Q21 -22 14 -10 L-14 -10 Q-21 -22 -17 -44Z', W, 1.3) + pth('M1 -49 Q17 -47 18 -30 Q8 -26 1 -49Z', B, 0, 'none') + pth('M-6 -48 q2 7 5 4 q2 7 6 0', W, 1);
  s += ell(0, -10, 16, 11, P, 1.3) + ell(-6, -13, 2, 2.6, '#8a4a40', 0, 'none') + ell(6, -13, 2, 2.6, '#8a4a40', 0, 'none') + `<g class="mooSmaller4">${ell(0, -4, 4.4, 3.4, '#5a1f22', 1.1)}</g>`;
  for (const k of [-1, 1]) s += ell(k * 8, -31, 5.6, 6.6, '#fff', 1.2) + circ(k * 8 + 1.6, -31, 2.5, INK, 0, 'none') + circ(k * 8 + 2.4, -32, .8, '#fff', 0, 'none');
  return s;
}

// Boots, looking at his claws, one paw on his hip: he has seen bigger mice.
BOOTS_POSES.clawsSmaller4 = Object.assign({}, BOOTS_POSES.stand, {
  head: [-2, -127, -7],
  arms: [[[-16, -98], [-42, -86], [-45, -114]], [[16, -98], [36, -82], [21, -64]]]
});
// A yawn, drawn over catHead: his eyes screwed up, his jaw down as far as it
// will go. size 1 is a small yawn, 2 a big one and 3 takes up most of the cat.
function catYawnSmaller4(hx, hy, r, size) {
  const w = r * [.3, .42, .62][size - 1], h = r * [.62, .98, 1.5][size - 1], y = hy + r * (size === 3 ? .16 : .3), jaw = r * .17;
  let s = catHead(hx, hy, r, 'closed');
  s += pth(`M${f(hx - w - jaw)} ${f(y - r * .02)} C${f(hx - w - jaw * 1.5)} ${f(y + h * .8)} ${f(hx - w * .7)} ${f(y + h + jaw)} ${f(hx)} ${f(y + h + jaw)} C${f(hx + w * .7)} ${f(y + h + jaw)} ${f(hx + w + jaw * 1.5)} ${f(y + h * .8)} ${f(hx + w + jaw)} ${f(y - r * .02)}Z`, CAT.white, 2);
  s += pth(`M${f(hx - w)} ${f(y + h * .1)} C${f(hx - w * .8)} ${f(y - h * .08)} ${f(hx + w * .8)} ${f(y - h * .08)} ${f(hx + w)} ${f(y + h * .1)} C${f(hx + w * 1.15)} ${f(y + h * .8)} ${f(hx + w * .6)} ${f(y + h)} ${f(hx)} ${f(y + h)} C${f(hx - w * .6)} ${f(y + h)} ${f(hx - w * 1.15)} ${f(y + h * .8)} ${f(hx - w)} ${f(y + h * .1)}Z`, '#6e2222', 1.8);
  // his tongue, curling up at the tip, and four small teeth
  s += pth(`M${f(hx - w * .6)} ${f(y + h * .9)} C${f(hx - w * .6)} ${f(y + h * .45)} ${f(hx + w * .6)} ${f(y + h * .45)} ${f(hx + w * .6)} ${f(y + h * .9)} C${f(hx + w * .3)} ${f(y + h * .99)} ${f(hx - w * .3)} ${f(y + h * .99)} ${f(hx - w * .6)} ${f(y + h * .9)}Z`, '#e8858a', 1.1) + ln(hx, y + h * .64, hx, y + h * .92, '#b5585e', 1);
  for (const k of [-1, 1]) s += pth(`M${f(hx + k * w * .78)} ${f(y + h * .05)} L${f(hx + k * w * .6)} ${f(y + h * .26)} L${f(hx + k * w * .42)} ${f(y + h * .02)}Z`, '#fff', 1);
  // his nose, pushed up, and his eyes screwed shut
  s += pth(`M${f(hx - r * .13)} ${f(y - r * .17)} L${f(hx + r * .13)} ${f(y - r * .17)} L${f(hx)} ${f(y - r * .04)}Z`, CAT.pink, 1);
  if (size > 1) for (const k of [-1, 1]) s += pth(`M${f(hx + k * r * .2)} ${f(hy - r * .26)} L${f(hx + k * r * .42)} ${f(hy - r * .1)} L${f(hx + k * r * .66)} ${f(hy - r * .16)}`, 'none', 1.8);
  return s;
}
// yawn: 0 for his usual face, with every yawn waiting; or 1 to 3 for one that
// is always showing.
function bootsClawsSmaller4(yawn) {
  const o = BOOTS_POSES.clawsSmaller4, [hx, hy, tilt] = o.head, R = `rotate(${tilt} ${hx} ${hy + 18})`;
  let s = bootsUp('clawsSmaller4', { eyes: 'smug', altEyes: 'closed', talk: true }) + pth('M-52 -119 l-3 -6 M-47.5 -122 l-1 -7 M-42 -121.5 l1.5 -6.6 M-38 -118 l4 -5', 'none', 1.5);
  if (yawn) return s + g(R, catYawnSmaller4(hx, hy, 22, yawn));
  for (const n of [1, 2, 3]) s += `<g class="yawn${n}Smaller4"><g class="gapeSmaller4">${g(R, catYawnSmaller4(hx, hy, 22, n))}</g></g>`;
  return s;
}

// A pumpkin, w wide, its foot at 0,0.
function pumpkinSmaller4(w, sw) {
  const h = w * .76;
  let s = ell(0, 0, w * .5, w * .06, 'rgba(40,25,15,.25)', 0, 'none');
  for (const [dx, rx, col] of [[.34, .16, '#d2691c'], [-.34, .16, '#e88728'], [.18, .18, '#e07a22'], [-.18, .18, '#ee8f2c'], [0, .15, '#f39a34']]) s += ell(dx * w, -h * .48, rx * w, h * .48 * (1 - Math.abs(dx) * .3), col, sw);
  s += pth(`M${f(-w * .4)} ${f(-h * .6)} Q${f(-w * .42)} ${f(-h * .4)} ${f(-w * .36)} ${f(-h * .26)} M${f(-w * .05)} ${f(-h * .8)} Q${f(-w * .1)} ${f(-h * .5)} ${f(-w * .06)} ${f(-h * .3)}`, 'none', sw * 1.6, 'rgba(255,226,150,.6)');
  return s + pth(`M${f(-w * .06)} ${f(-h * .9)} Q0 ${f(-h * 1.1)} ${f(-w * .06)} ${f(-h * 1.24)} L${f(w * .05)} ${f(-h * 1.28)} Q${f(w * .07)} ${f(-h * 1.08)} ${f(w * .08)} ${f(-h * .9)}Z`, '#6a8a3a', sw);
}
// The second POOF!, in a round gold picture: the mouse now no bigger than a
// pumpkin, and Boots yawning at him.
function nextPoofSmaller4(cx, cy, R) {
  let s = rct(-R, -R, R * 2, R * 2, '#bfae8f', 0, 'none');
  for (let y = -150; y < -40; y += 46) for (let x = -160 + (y % 92 ? 34 : 0); x < 190; x += 68) s += g(`translate(${x},${y}) scale(.68)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 2, '#a6946f'));
  s += rct(-R, -34, R * 2, 100, '#7a5a3d', 2.4) + rct(-R, -40, R * 2, 10, '#5a412c', 2);
  for (let x = -166; x < R; x += 66) s += rct(x, -18, 48, 60, 'none', 2, '#5a412c');
  s += rct(-R, 54, R * 2, R, '#9b7750', 2.6);
  for (let i = -5; i <= 5; i++) s += ln(i * 46, 54, i * 82, R, '#5b4632', 1.8);
  // the last of the smoke
  s += floorSmoke4([[66, 60, .92, .74], [-8, 100, .3, .2], [140, 112, .4, .28]]);
  s += g('translate(-98,142) scale(1.42)', fineLines(bootsClawsSmaller4(2), .9));
  s += g('translate(103,146) scale(.88)', pumpkinSmaller4(104, 2.4));
  s += `<g class="tinyupSmaller4">${g('translate(8,140) scale(.185)', bigMouseSmaller4({ pose: 'star', lw: 2.5, noTail: true }))}</g>`;
  return g(`translate(${cx},${cy})`, `<clipPath id="nextSmaller4"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#nextSmaller4)">${s}</g>` + circ(0, 0, R + 5, 'none', 11, GOLD) + circ(0, 0, R + 11, 'none', 2, INK) + circ(0, 0, R - 1, 'none', 2, INK));
}

// The three sizes he comes in when he is tapped: where he stands and how big.
const SIZES_Smaller4 = [{ k: 1.11, pose: 'hips', lw: 1 }, { k: .56, pose: 'muscles', lw: 1.35 }, { k: .25, pose: 'star', lw: 2.2 }];
const AT_Smaller4 = [520, 742];
// Page 33: POOF! There stood a mouse as big as a cow. “Smaller,” said Boots.
// POOF! A mouse as big as a pumpkin. “Smaller,” yawned Boots. The long room,
// with the ogre's coat still on the floor, and in the middle of it a colossal
// mouse, paws on hips, ears brushing the beams, the floorboards giving way
// under him. A cow has looked in at the window, and he is bigger than she is.
// Boots stands in front looking at his claws. In a round picture, what came
// next: the mouse as big as a pumpkin, and a yawn. Tap the mouse and, POOF! he
// is smaller, and smaller again, and then puffs himself back up; tap Boots and
// he yawns, and it is catching; tap the tail, the floorboard, the cow, or the
// round picture.
function pSmaller4() {
  const [x, y] = AT_Smaller4;
  // the cow stands outside, behind the glass and the glazing bars
  const cow4 = `<g data-tap="cowSmaller4" data-px="166" data-py="300"><g class="cowupSmaller4">${g('translate(166,470) scale(2.1)', cowPeepSmaller4())}</g>${rct(112, 290, 150, 200, 'transparent', 0, 'none')}</g>`;
  let s = longRoom({ light: 'clear', noTable: true, view: roomView('clear') + cow4 }).replace("url(#leaded)\"", "url(#leaded)\" pointer-events=\"none\"");
  // the floor, bending under him, and one board that has had enough
  s += `<g class="heavySmaller4">` + ell(x, y + 6, 300, 44, 'rgba(40,24,12,.3)', 0, 'none') + pth(`M${x - 250} ${y + 6} l38 -9 l-10 13 l44 3 M${x + 236} ${y + 8} l-34 -11 l6 13 l-36 5 M${x - 130} ${y + 50} l22 -13 l4 14 l26 -10`, 'none', 2.8, '#3a2817') + '</g>';
  s += `<g data-tap="boardSmaller4" data-px="560" data-py="740">${rct(430, 742, 260, 58, 'transparent', 0, 'none')}${pth('M446 764 L652 764 L668 788 L434 788Z', '#2a1a10', 2.6)}<g class="boardSmaller4">${pth('M448 762 L650 748 L668 772 L436 788Z', '#b98c5c', 2.8) + pth('M436 788 L668 772 L668 780 L436 796Z', '#7d5a38', 2.6) + pth('M470 772 Q540 764 640 758 M474 780 Q560 774 600 770', 'none', 1.8, '#7d5a38') + circ(466, 776, 3.6, '#5d5a58', 1.4)}<g class="nailSmaller4">${pth('M642 758 L646 734', 'none', 5, INK) + pth('M642 758 L646 734', 'none', 2.4, '#b9b5ae') + pth('M638 733 L655 735', 'none', 5, INK)}</g></g></g>`;
  // the mouse, in all three of his sizes, one showing at a time
  s += `<g class="wobbleSmaller4">`;
  s += `<g class="m0Smaller4" data-tap="tailSmaller4" data-px="850" data-py="560">${g(`translate(${x},${y}) scale(${SIZES_Smaller4[0].k})`, `<g class="tailgSmaller4">${mouseTailSmaller4()}</g>` + pth('M130 -30 C260 40 340 -40 380 -130', 'none', 80, 'transparent'))}</g>`;
  s += `<g data-tap="mouseSmaller4" data-px="520" data-py="120">` + SIZES_Smaller4.map((m, i) => `<g class="m${i}Smaller4"><g class="poseSmaller4">${g(`translate(${x},${y}) scale(${m.k})`, (i ? rct(-420, -620, 840, 640, 'transparent', 0, 'none') : '') + bigMouseSmaller4({ pose: m.pose, lw: m.lw, noTail: !i }))}</g></g>`).join('') + '</g></g>';
  // his toes are part of the floorboard, as far as tapping goes
  s += `<g class="heavySmaller4" data-tap="boardSmaller4" data-hint="no" data-px="560" data-py="740">${rct(350, 640, 350, 160, 'transparent', 0, 'none')}</g>`;
  s += '<g style="pointer-events:none">' + g(`translate(${PLACE427.clothes[0] + 44},${PLACE427.clothes[1]})`, ogreClothes4()) + '</g>';
  // the smoke of the first POOF!, still rolling away
  s += floorSmoke4([[352, 768, .5, .24], [722, 752, .46, .28]]);
  s += `<g style="pointer-events:none"><g class="puff421 poofSmaller4">${g(`translate(${x},420) scale(5,4.2)`, fineLines(bigPuff4(), .34))}</g><g class="puff421 poof2Smaller4">${g(`translate(${x},580) scale(2.8,2.3)`, fineLines(bigPuff4(), .5))}</g></g>`;
  // what came next
  s += [[812, 604, .24], [846, 574, .32]].map(([a, b, k]) => g(`translate(${a},${b}) scale(${k})`, fineLines(bigPuff4(), 2))).join('');
  s += `<g data-tap="nextSmaller4" data-px="985" data-py="190">${nextPoofSmaller4(985, 380, 180)}</g>`;
  // Boots
  s += ell(192, 780, 84, 10, 'rgba(30,20,10,.32)', 0, 'none') + `<g data-tap="bootsSmaller4" data-px="200" data-py="500">${rct(96, 510, 190, 280, 'transparent', 0, 'none')}${g('translate(192,776) scale(1.76)', fineLines(bootsClawsSmaller4(0), .85))}</g>`;
  return s;
}

/* What the taps do. The page's class says which size he is: none (as big as
   a cow), at1Smaller4, or at2Smaller4 (as big as a pumpkin). */
// Several things can be going on at once here (a yawn, and then the mouse
// catching it), so each class on the page has a clock of its own.
function showSmaller4(c, cls, ms) {
  const pg = c.pg, clocks = pg._clocksSmaller4 || (pg._clocksSmaller4 = {});
  clearTimeout(clocks[cls]);
  pg.classList.remove(cls);
  void pg.getBoundingClientRect();
  pg.classList.add(cls);
  clocks[cls] = setTimeout(() => pg.classList.remove(cls), ms);
}
const TADA_Smaller4 = [['Ta-DAAAAA!', 96], ['Ta-daaa!', 62], ['ta-da!', 38]];
function changeSmaller4(c, n) {
  const p = c.pg.classList, q = sel => c.pg.querySelector(sel);
  const swap = () => {
    p.remove('at1Smaller4', 'at2Smaller4');
    if (n) p.add(`at${n}Smaller4`);
    p.remove('caughtSmaller4');
    showSmaller4(c, 'proudSmaller4', 900);
    if (!n) showSmaller4(c, 'saysSmaller4', 2200);
  };
  c.pg._busySmaller4 = true;
  clearTimeout(c.pg._backSmaller4);
  if (reduceMotion.matches) swap();
  else {
    c.once(q(n === 2 ? '.poof2Smaller4' : '.poofSmaller4'), 'go', 900);
    setTimeout(swap, 260);
  }
  c.pop(520, [600, 210, 410][n], 'POOF!', n === 2 ? 84 : 130);
  setTimeout(() => { c.pg._busySmaller4 = false; }, 1150);
  const [words, size] = TADA_Smaller4[n], y = [150, 350, 550][n];
  c.pop(520, y, words, size, 650);
}
// Say "smaller", with a yawn that gets bigger every time.
function sayYawnSmaller4(c, n, word) {
  c.pg.classList.remove('y1Smaller4', 'y2Smaller4', 'y3Smaller4');
  showSmaller4(c, `y${n}Smaller4`, 1900);
  c.pop(200, 486, word, 40 + n * 4);
}
function tapMouseSmaller4(c) {
  const p = c.pg.classList;
  if (c.pg._busySmaller4) return;
  const now = p.contains('at2Smaller4') ? 2 : p.contains('at1Smaller4') ? 1 : 0, n = (now + 1) % 3;
  changeSmaller4(c, n);
  if (n) {
    c.later(() => sayYawnSmaller4(c, n + 1, n === 1 ? 'smaller.' : 'smaaallerrr…'), 1250);
    // left alone, he can't bear being small for long
    c.pg._backSmaller4 = setTimeout(() => { if (c.pg.isConnected) { changeSmaller4(c, 0); c.later(() => c.pop(200, 486, 'no. smaller.', 42), 1250); } }, 4000);
  } else c.later(() => c.pop(200, 486, 'no. smaller.', 42), 1250);
}
// An enormous yawn; and yawns are catching, whoever you are.
function tapBootsSmaller4(c) {
  sayYawnSmaller4(c, 3, 'yaaaAAAWN');
  c.later(() => {
    showSmaller4(c, 'caughtSmaller4', 1700);
    const n = c.pg.classList.contains('at2Smaller4') ? 2 : c.pg.classList.contains('at1Smaller4') ? 1 : 0;
    c.pop(520, [130, 400, 560][n], ['YAAAAAWN', 'yaaaawn', 'yawn'][n], [84, 54, 36][n]);
  }, 1300);
}
function tapTailSmaller4(c) {
  showSmaller4(c, 'swishSmaller4', 1500);
  showSmaller4(c, 'saysSmaller4', 1900);
  c.pop(840, 720, 'swish, THUMP!', 46);
  c.pop(520, 130, 'hee hee!', 60, 500);
}
function tapBoardSmaller4(c) {
  showSmaller4(c, 'creakSmaller4', 1700);
  c.pop(560, 730, 'creeeeak…', 48);
  c.pop(660, 640, 'ping!', 44, 700);
}
function tapCowSmaller4(c) {
  c.once(c.el, 'mooingSmaller4', 1700);
  c.pop(180, 330, 'moo?!', 54);
}
function tapNextSmaller4(c) {
  c.once(c.el, 'hopSmaller4', 1500);
  c.pop(1040, 440, 'ta-da!', 36);
  c.pop(930, 330, 'smaaaller…', 36, 700);
}

// Beside the words: how many times must you fold a ribbon as long as a cow
// before it is as short as a mouse? Only five. A big cow is about 2.4 metres
// long. Folded in half: 1.2 metres; 60 centimetres; 30, a good pumpkin; 15;
// and 7.5, which is a house mouse without its tail. Everything is to scale.
function vSmaller4() {
  let s = vigSheet('From a Cow to a Mouse in Five Folds', 433, 29);
  const x0 = 62, W = 330, gy = 302, m = W / 2.4, k = W / 173, y = i => 326 + i * 25;
  s += ln(44, gy, 556, gy, SEPIA, 2.2);
  s += fineLines(cow(x0 + 95 * k, gy, k), .8);
  s += note(492, 150, 'one cow:', 26, 'middle') + note(492, 180, '2.4 metres', 26, 'middle');
  s += g(`translate(494,${gy}) scale(.72)`, fineLines(bootsCat('sit', { eyes: 'smug' }), 1.1));
  // the ribbon, folded in half, and in half again
  for (let i = 0; i <= 5; i++) {
    const w = W / 2 ** i, yy = y(i);
    s += rct(x0, yy - 7, w, 14, '#c0453a', 1.8, SEPIA, i > 3 ? {} : { rx: 2 });
    if (i < 5) s += ln(x0 + w / 2, yy - 6, x0 + w / 2, yy + 6, '#f6d9c8', 2, { 'stroke-dasharray': '3 3' });
    // the half that has been folded over, and the number of folds so far
    if (i) s += rct(x0 + w, yy - 7, w, 14, 'rgba(192,69,58,.1)', 1.4, SEPIA, { 'stroke-dasharray': '4 4' }) + note(50, yy + 8, String(i), 24, 'end');
  }
  s += g(`translate(${x0 + W / 4 + 30},${y(3) + 8})`, pumpkinSmaller4(.3 * m, 1.6));
  s += note(204, y(3) + 6, '3 folds: a pumpkin', 26);
  s += note(204, y(5) + 6, '5 folds: a mouse', 26);
  // the mouse, too small to see, and a glass to see it with
  const mx = x0 + W / 16 + 12, my = y(5) + 8, gx = 482, gz = 392, R = 52;
  s += g(`translate(${f(mx)},${my}) scale(.115)`, mouse());
  s += pth(`M${gx + 36} ${gz + 38} L${gx + 58} ${gz + 60}`, "none", 13, SEPIA) + pth(`M${gx + 36} ${gz + 38} L${gx + 58} ${gz + 60}`, "none", 8, "#8a6038") + circ(gx, gz, R, "#fdf8ea", 9, SEPIA) + circ(gx, gz, R, "none", 5, "#c9a04b") + g(`translate(${gx - 6},${gz + 37}) scale(.64)`, fineLines(mouse(), .9));
  return s;
}
const ROBIN_Smaller4 = [322, 504, .9, true];
const TAPS_Smaller4 = { mouseSmaller4: tapMouseSmaller4, bootsSmaller4: tapBootsSmaller4, tailSmaller4: tapTailSmaller4, boardSmaller4: tapBoardSmaller4, cowSmaller4: tapCowSmaller4, nextSmaller4: tapNextSmaller4 };
const NOTE_Smaller4 = 'The long room again, and in the middle of it a colossal grey mouse, paws on hips, ears brushing the beam, with the same thin moustache and a very satisfied smile. A floorboard is giving way under his feet, the ogre’s coat lies on his tail, and a cow has looked in at the window to find a mouse bigger than she is. Boots stands in front, looking at his claws. In a round gold picture is the next POOF!: the mouse, arms flung wide, no bigger than the pumpkin beside him, and Boots yawning. Tap the mouse and he goes POOF! smaller, and smaller again, with a new pose and a higher ta-da each time, while Boots says “smaller” with a bigger yawn; then he puffs himself back up. Tap Boots for an enormous yawn, and the mouse catches it; tap the tail, the floorboard or the mouse’s toes, the cow, or the round picture. Beside it, a ribbon as long as a cow, folded in half: after three folds it is as long as a pumpkin, and after five, a mouse.';
