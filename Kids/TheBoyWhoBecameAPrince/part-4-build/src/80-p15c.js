/* =====================================================================
   PAGE 15c · three orders, and the king never gave one of them
   The detective page. The three notices lie side by side on a folding table
   in the carriage, next to the king's own seal, and we look down over it.
   Each tap is one step of detecting.
   - where everything is, as plain numbers (REST_N15c), and how the numbers
     become a picture (partsN15c)
   - the people, in pieces, so that they can lean, grab and tug
   - the page, and what happens when (STEPS_N15c)
   - beside the words: Spot the Difference
   - the corner
   ===================================================================== */

/* ---------- where everything is ----------
   Everything that can move is one number here. A step of detecting is a list
   of times and numbers, and the picture is worked out afresh from them for
   every frame, so that hands stay on what they hold.
     kx ky kr   the king's body: where it stands, and how far it leans
     hx hy hr hs   his head, from where it sits on his body; its tilt and size
     bs bx by   his beard: how stuck it is to the third seal (0 to 1), and how
                far its tip is thrown about when it is let go
     px py pr, qx qy qr   the prince (p) and the princess (q); ph.. and qh..
                their heads, as for the king
     lx ly, rx ry   the king's hands (left and right of the picture)
     lb rb      how far along his beard each has hold of it; lg: his left hand
                is on the magnifying glass
     a.. b..    the prince's two hands, c.. d.. the princess's; ak: he has hold of
                the king; cn, dn: she has hold of the third notice
                (cl: by its bottom corner)
     g...       the magnifying glass: its middle, its size, which way its handle
                points, and how many times bigger it makes things
     n2. n3.    the second and third notices: place, turn, size
     sx sy      the king's stamp; jump: everything on the table hops */
const REST_N15c = {
  kx: 454, ky: 813, kr: -3, hx: 0, hy: 10, hr: -1, hs: 1, bs: 0, bx: 0, by: 0, jam: 0, nose: 0, lick: 0,
  px: 160, py: 866, pr: 4, phx: 0, phy: 0, phr: 5, qx: 978, qy: 812, qr: -5, qhx: 0, qhy: 0, qhr: -5,
  lx: 0, ly: 0, rx: 752, ry: 400, lb: 0, rb: 0, lg: 1, rs: 1,
  ax: 142, ay: 424, bx2: 192, by2: 306, cx: 938, cy: 428, dx: 1030, dy: 430, ak: 0, cn: 0, dn: 0, cl: 0,
  gx: 139, gy: 658, gr: 68, ga: -43, gm: 1.5, eye: 0, blink: 0,
  n2x: 392, n2y: 568, n2r: 1, n2s: .95, n2q: .88, n2front: 0, n3x: 629, n3y: 568, n3r: -1, n3s: .95, n3q: .88, n3front: 0,
  sx: 752, sy: 462, sr: 0, jump: 0, mine: 0, berry: 0,
  kf: 'look', pf: 'look', qf: 'look'
};
const KING_K_N15c = 2.95, PRINCE_K_N15c = 3.08, PRINCESS_K_N15c = 2.97;
const CARD_N15c = [862, 568], FIRST_N15c = [135, 568];
// How long their arms are, shoulder to hand: no hand may ever be asked to
// reach further than this (the king, the prince, the princess).
const ARM_N15c = { king: 226, prince: 200, princess: 180 };
// What is drawn, and how: every moving piece has a name, and partsN15c gives
// that piece's attributes. movingN15c draws one as it is at first.
function movingN15c(at, name, inner = '', tag = 'g', extra = '') {
  const a = Object.entries(at[name] || {}).map(([k, v]) => ` ${k}="${v}"`).join('');
  return `<${tag} data-r="${name}"${a}${extra}>${inner}</${tag}>`;
}
// From somebody's own measurements (the floor between his feet is 0,0) to the
// picture's, when he stands at x, y, k times as big, leaning r degrees from the waist.
function spotN15c(x, y, k, r, [px, py]) {
  const a = r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), Y = py + 100;
  return [x + k * (px * c - Y * s), y + k * (px * s + Y * c - 100)];
}
const mixN15c = (a, b, t) => a + (b - a) * t, mix2N15c = (p, q, t) => [mixN15c(p[0], q[0], t), mixN15c(p[1], q[1], t)];
// Where the elbow of an arm is: out to one side and down, never up by the ear.
// (If the hand is close, the arm is bent towards us and looks shorter, so the
// elbow never sticks out further than most.)
function armN15c(S, H, long, side, most) {
  const dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy) || 1, out = d < long ? Math.min(most, Math.sqrt(long * long - d * d) / 2) : 0;
  const nx = -dy / d, ny = dx / d, way = nx * side + ny * 1.2 > 0 ? 1 : -1;
  return [(S[0] + H[0]) / 2 + nx * out * way, (S[1] + H[1]) / 2 + ny * out * way];
}
// Where a place on a notice is (measured on the notice), once it has been moved.
function onNoticeN15c(p, n, [x, y]) {
  const a = p[n + 'r'] * Math.PI / 180, X = x * p[n + 's'], Y = y * p[n + 'q'];
  return [p[n + 'x'] + X * Math.cos(a) - Y * Math.sin(a), p[n + 'y'] + X * Math.sin(a) + Y * Math.cos(a)];
}
const SEAL_SPOT_N15c = [4, 102];

function partsN15c(p) {
  const at = {}, show = (name, on) => { (at[name] = at[name] || {}).display = on ? 'inline' : 'none'; }, K = KING_K_N15c;
  const r1 = v => Math.round(v * 10) / 10, xy = ([x, y]) => `${r1(x)} ${r1(y)}`;
  const jump = p.jump;
  // ---- bodies and heads ----
  const body = (name, x, y, k, r) => { at[name] = { transform: `translate(${r1(x)},${r1(y)}) scale(${k}) rotate(${r1(r)} 0 -100)` }; };
  body('king', p.kx, p.ky, K, p.kr); at.kingCape = at.king; body('prince', p.px, p.py, PRINCE_K_N15c, p.pr); at.princeCape = at.prince; body('princess', p.qx, p.qy, PRINCESS_K_N15c, p.qr);
  // a head turns about its chin. Each gives back a way from the head's own
  // measurements (its middle is 0,0) to the picture's.
  const headAt = (names, neck, x, y, k, lean, tilt, chin) => {
    const a = (lean + tilt) * Math.PI / 180, c = Math.cos(a) * k, s = Math.sin(a) * k, X = neck[0] + x, Y = neck[1] + y;
    for (const n of names) at[n] = { transform: `translate(${r1(X)},${r1(Y)}) rotate(${r1(lean + tilt)}) scale(${r1(k * 100) / 100}) translate(0,${-chin})` };
    return { to: ([u, v]) => [X + u * c - (v - chin) * s, Y + u * s + (v - chin) * c], from: ([u, v]) => [((u - X) * c + (v - Y) * s) / k / k, (-(u - X) * s + (v - Y) * c) / k / k + chin] };
  };
  const kh = headAt(['kingHead', 'kingFront'], spotN15c(p.kx, p.ky, K, p.kr, [0, -184]), p.hx, p.hy, K * p.hs, p.kr, p.hr, 22);
  const ph = headAt(['princeHead'], spotN15c(p.px, p.py, PRINCE_K_N15c, p.pr, [0, -190.5]), p.phx, p.phy, PRINCE_K_N15c, p.pr, p.phr, 19);
  const qh = headAt(['princessHead', 'princessHair'], spotN15c(p.qx, p.qy, PRINCESS_K_N15c, p.qr, [0, -184]), p.qhx, p.qhy, PRINCESS_K_N15c, p.qr, p.qhr, 18);
  // a neck joins each head to its shoulders, however far it is stuck out
  const neck = (name, from, to) => { at[name] = at[name + 'Ink'] = { d: `M${xy(from)} L${xy(to)}` }; };
  neck('princeNeck', spotN15c(p.px, p.py, PRINCE_K_N15c, p.pr, [0, -176]), ph.to([0, 15])); neck('princessNeck', spotN15c(p.qx, p.qy, PRINCESS_K_N15c, p.qr, [0, -165]), qh.to([0, 14]));
  for (const [who, now] of [['king', p.kf], ['prince', p.pf], ['princess', p.qf]]) for (const f0 of Object.keys(FACES_N15c[who])) show(who + 'Face' + f0, f0 === now);

  // ---- the notices ----
  for (const n of ['n2', 'n3']) {
    const t = `translate(${r1(p[n + 'x'])},${r1(p[n + 'y'] + (p[n + 'front'] ? 0 : jump))}) rotate(${r1(p[n + 'r'])}) scale(${r1(p[n + 's'] * 100) / 100},${r1(p[n + 'q'] * 100) / 100})`;
    for (const q of ['Flat', 'Up']) { at[n + q] = { transform: t }; show(n + q, (q === 'Up') === !!p[n + 'front']); }
  }
  at.hop = { transform: `translate(0,${r1(jump)})` };
  const seal3 = onNoticeN15c(p, 'n3', SEAL_SPOT_N15c);

  // ---- his beard ----
  // Every point of it belongs more or less to its tip; the tip may be stuck.
  const R = 27, tip = kh.from(seal3), far = [p.bs * tip[0] / R + p.bx, p.bs * (tip[1] / R - 1.95) + p.by], long = Math.hypot(far[0], far[1]), thin = 1 / (1 + long * .16);
  const B = (u, v, w) => xy(kh.to([(u * (1 - w + w * thin) + far[0] * w) * R, (v + far[1] * w) * R]));
  at.beard = { d: `M${B(-.98, -.05, 0)} C${B(-1.1, 1.1, .16)} ${B(-.7, 1.7, .7)} ${B(-.3, 1.95, 1)} Q${B(-.15, 1.8, 1)} ${B(0, 2.05, 1)} Q${B(.15, 1.8, 1)} ${B(.3, 1.95, 1)} C${B(.7, 1.7, .7)} ${B(1.1, 1.1, .16)} ${B(.98, -.05, 0)} L${B(.76, .12, 0)} Q${B(.5, .66, 0)} ${B(0, .64, 0)} Q${B(-.5, .66, 0)} ${B(-.76, .12, 0)}Z` };
  at.strands = { d: `M${B(-.45, .9, .05)} C${B(-.4, 1.2, .3)} ${B(-.4, 1.4, .6)} ${B(-.3, 1.7, .9)} M${B(.45, .9, .05)} C${B(.4, 1.2, .3)} ${B(.4, 1.4, .6)} ${B(.3, 1.7, .9)} M${B(0, .85, .05)} C${B(0, 1.15, .3)} ${B(0, 1.4, .6)} ${B(0, 1.75, .92)}` };
  at.jammy = { d: `M${B(-.56, 1.74, .88)} C${B(-.5, 1.86, 1)} ${B(-.4, 1.92, 1)} ${B(-.3, 1.95, 1)} Q${B(-.15, 1.8, 1)} ${B(0, 2.05, 1)} Q${B(.15, 1.8, 1)} ${B(.3, 1.95, 1)} C${B(.4, 1.92, 1)} ${B(.5, 1.86, 1)} ${B(.56, 1.74, .88)} Q${B(.36, 1.52, .84)} ${B(.24, 1.68, .88)} Q${B(.08, 1.44, .8)} ${B(-.1, 1.66, .88)} Q${B(-.32, 1.46, .82)} ${B(-.56, 1.74, .88)}Z`, opacity: r1(p.jam) };
  const beardAt = t => { const w = Math.max(0, Math.min(1, t)), v = mixN15c(1, 1.9, w); return kh.to([far[0] * w * w * (3 - 2 * w) * R, (v + far[1] * w * w * (3 - 2 * w)) * R]); };
  at.nose = { opacity: r1(p.nose) }; show('tongue', p.lick > .02); at.tongue.transform = `translate(0,13) scale(1,${r1(Math.max(.05, p.lick) * 100) / 100})`;

  // ---- the magnifying glass: its ring, its handle and what it shows ----
  const ga = p.ga * Math.PI / 180, hs = .95 + p.gr * .0018, grip = [p.gx + Math.cos(ga) * (p.gr + hs * 92), p.gy + jump + Math.sin(ga) * (p.gr + hs * 92)], ring = 7 + p.gr * .045;
  at.glass = { transform: `translate(${r1(p.gx)},${r1(p.gy + jump)})` };
  at.lensHole = { r: r1(p.gr) }; at.lensInk = { r: r1(p.gr), 'stroke-width': r1(ring + 5) }; at.lensGold = { r: r1(p.gr), 'stroke-width': r1(ring) };
  at.handle = { transform: `rotate(${r1(p.ga)}) translate(${r1(p.gr)},0) scale(${r1(hs * 100) / 100})` };
  at.lensShine = { transform: `scale(${r1(p.gr) / 100})` };
  at.seen = { transform: `scale(${r1(p.gm * 100) / 100}) translate(${-GLASS_ON_N15c[0]},${-GLASS_ON_N15c[1]})` };
  show('seen', !p.eye); show('bigEye', p.eye); at.bigEye.transform = `scale(${r1(p.gr) / 100})`; show('lid', p.blink);

  // ---- arms and hands ----
  const arm = (name, S, H, reach, side, most) => {
    // (the sleeve stops at the cuff, at W; then comes the wrist)
    const E = armN15c(S, H, reach, side, most), l = Math.hypot(H[0] - E[0], H[1] - E[1]) || 1, W = mix2N15c(H, E, Math.min(.9, 27 / l)), d = `M${xy(S)} L${xy(mix2N15c(S, E, .62))} Q${xy(E)} ${xy(mix2N15c(E, W, .38))} L${xy(W)}`, turn = `rotate(${r1(Math.atan2(H[1] - E[1], H[0] - E[0]) * 180 / Math.PI)})`;
    at[name + 'Ink'] = { d }; at[name] = { d }; at[name + 'Top'] = { transform: `translate(${r1(S[0])},${r1(S[1])})` };
    at[name + 'Cuff'] = { transform: `translate(${r1(W[0])},${r1(W[1])}) ${turn}` }; at[name + 'Hand'] = { transform: `translate(${r1(H[0])},${r1(H[1])}) ${turn}` };
  };
  const ks = (x, y) => spotN15c(p.kx, p.ky, K, p.kr, [x, y]);
  const stampGrip = [p.sx, p.sy - 62 + (p.rs ? 0 : jump)];
  let L = mix2N15c([p.lx, p.ly], grip, p.lg), H = mix2N15c([p.rx, p.ry], stampGrip, p.rs);
  if (p.lb) L = mix2N15c(L, beardAt(.26), p.lb); if (p.rb) H = mix2N15c(H, beardAt(.52), p.rb);
  arm('kingL', ks(-39, -160), L, ARM_N15c.king, -1, 62); arm('kingR', ks(39, -160), H, ARM_N15c.king, 1, mixN15c(62, 36, p.rs));
  const ps = k => spotN15c(p.px, p.py, PRINCE_K_N15c, p.pr, [k * 27, -172]);
  arm('princeL', ps(-1), [p.ax, p.ay], ARM_N15c.prince, -1, 56); arm('princeR', ps(1), mix2N15c([p.bx2, p.by2], ks(-50, -152), p.ak), ARM_N15c.prince, 1, 90);
  // (she holds the notice by its edge, whichever way up it is)
  const sideways = Math.max(0, Math.min(1, (p.n3r - 15) / 60)), qs = k => spotN15c(p.qx, p.qy, PRINCESS_K_N15c, p.qr, [k * 33, -159]);
  arm('princessL', qs(-1), mix2N15c([p.cx, p.cy], onNoticeN15c(p, 'n3', mix2N15c(mix2N15c([114, -40], [92, -152], sideways), [96, 136], p.cl)), p.cn), ARM_N15c.princess, -1, 50); arm('princessR', qs(1), mix2N15c([p.dx, p.dy], onNoticeN15c(p, 'n3', mix2N15c([114, 40], [20, -152], sideways)), p.dn), ARM_N15c.princess, 1, 50);

  // ---- the stamp, his second seal, and the smell of strawberries ----
  at.stamp = at.stampBack = { transform: `translate(${r1(p.sx)},${r1(p.sy + (p.rs ? 0 : jump))}) rotate(${r1(p.sr)})` };
  at.stamp = Object.assign({}, at.stamp); at.stampBack = Object.assign({}, at.stampBack); show('stamp', p.rs); show('stampBack', !p.rs);
  at.mine = { opacity: r1(p.mine) };
  [0, 1, 2].forEach(i => { const t = Math.max(0, Math.min(1, p.berry * 1.5 - i * .25)), up = 1 - Math.pow(1 - t, 2); at['berry' + i] = { opacity: r1(Math.min(1, t * 5, (1.5 * 1.02 - p.berry * 1.5) * 4)), transform: `translate(${r1([362, 606, 712][i] + Math.sin(t * 7 + i) * 14)},${r1([290, 280, 250][i] - up * [170, 190, 110][i])}) rotate(${r1(Math.sin(t * 6 + i) * 16)}) scale(${r1((.5 + up * .8) * 100) / 100})` }; });
  return at;
}
const GLASS_ON_N15c = [139, 658];

/* ---------- the people, in pieces ---------- */
const FACES_N15c = {
  king: {
    look: { eyes: 'open', look: -1, lookDown: true, brows: 'worried', mouth: 'small' },
    look2: { eyes: 'open', look: -.6, lookDown: true, brows: 'puzzled', mouth: 'flat' },
    look3: { eyes: 'open', look: 1, lookDown: true, brows: 'puzzled', mouth: 'flat' },
    oh: { eyes: 'wide', brows: 'shock', mouth: 'O' },
    sniff: { eyes: 'closed', brows: 'shock', mouth: 'x' },
    think: { eyes: 'up', brows: 'puzzled', mouth: 'small' },
    pull: { eyes: 'closed', brows: 'cross', mouth: 'growl' },
    cross: { eyes: 'x', brows: 'shock', mouth: 'flat' },
    taste: { eyes: 'up', brows: 'shock', mouth: 'say' },
    yum: { eyes: 'wide', brows: 'shock', mouth: 'grin' },
    us: { eyes: 'open', look: .01, brows: 'worried', mouth: 'flat' }
  },
  prince: {
    look: { eyes: 'open', look: -.5, lookDown: true, brows: 'puzzled', mouth: 'flat' },
    king: { eyes: 'open', look: 1, brows: 'shock', mouth: 'small' },
    oh: { eyes: 'wide', brows: 'shock', mouth: 'O' },
    sniff: { eyes: 'closed', brows: 'shock', mouth: 'smile' },
    pull: { eyes: 'closed', brows: 'cross', mouth: 'growl' },
    glad: { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' },
    us: { eyes: 'open', look: .01, brows: 'puzzled', mouth: 'small' }
  },
  princess: {
    look: { eyes: 'open', look: -1, lookDown: true, brows: 'puzzled', mouth: 'small' },
    king: { eyes: 'open', look: -1, brows: 'shock', mouth: 'small' },
    oh: { eyes: 'wide', brows: 'shock', mouth: 'O' },
    sniff: { eyes: 'closed', brows: 'shock', mouth: 'smile' },
    pull: { eyes: 'closed', brows: 'cross', mouth: 'growl' },
    glad: { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' },
    us: { eyes: 'open', look: .01, brows: 'puzzled', mouth: 'small' }
  }
};
// One head with all its faces, only one of them showing. bare: the same
// person with no beard, when the beard is drawn by itself.
function headsN15c(at, who, bare) {
  const r = bare.headR, FINE = .62;
  // (the head first, with no face on it, and then the faces)
  const blank = head(bare, 0, 0, r, {}).replace(face(0, 0, r, {}), '<!--face-->'), [under, over] = blank.split('<!--face-->');
  const faces = Object.entries(FACES_N15c[who]).map(([n, e]) => {
    let s = face(0, 0, r, e.eyes === 'x' ? Object.assign({}, e, { eyes: 'wide' }) : e);
    // both eyes turned in, to look at what is on his own nose
    if (e.eyes === 'x') s = face(0, 0, r, Object.assign({}, e, { eyes: 'closed' })).replace(/<path[^>]*>/, '').replace(/<path[^>]*>(?=<path[^>]*><path[^>]*>$)/, '') + [-1, 1].map(k => ell(k * r * .36, r * .02, r * .17, r * .19, '#fff', 1.4) + circ(k * r * .28, r * .09, r * .08, INK, 0, 'none')).join('');
    return movingN15c(at, who + 'Face' + n, fineLines(s, FINE));
  }).join('');
  return fineLines(under, FINE) + faces + fineLines(over, FINE);
}
// An arm in two lines (ink, then sleeve), round at the shoulder, with its wrist
// and its cuff. The hand is by itself: hands are drawn later, on top of
// whatever they hold.
function sleeveN15c(at, name, w, col, cuff, skin) {
  const line = (n, c, wide) => movingN15c(at, n, '', 'path', ` fill="none" stroke="${c}" stroke-width="${wide}" stroke-linejoin="round"`), top = (c, wide) => movingN15c(at, name + 'Top', circ(0, 0, wide / 2, c, 0, 'none'));
  return line(name + 'Ink', INK, w + 7) + top(INK, w + 7) + line(name, col, w) + top(col, w) + movingN15c(at, name + 'Cuff', rct(-2, -w * .24, 30, w * .48, skin, 3, INK) + rct(-cuff[1], -w / 2 - 4, cuff[1] * 2, w + 8, cuff[0], 3, INK, { rx: 7 }));
}
// A closed hand, its knuckles away from the wrist, and its thumb.
const fistN15c = (at, name, r, skin) => movingN15c(at, name + 'Hand', circ(4, 0, r, skin, 3.4) + pth(`M${f(r * .5)} ${f(-r * .62)} q${f(r * .42)} ${f(r * .18)} ${f(r * .46)} ${f(r * .3)} M${f(r * .62)} ${f(-r * .1)} q${f(r * .3)} ${f(r * .06)} ${f(r * .44)} ${f(r * .12)} M${f(r * .5)} ${f(r * .42)} q${f(r * .32)} ${f(-r * .02)} ${f(r * .44)} 0`, 'none', 2.2, 'rgba(110,60,30,.7)'));

/* ---------- the things on the table ---------- */
// The magnifying glass's handle, pointing right from the ring.
const handleN15c = () => rct(2, -7, 16, 14, '#d9a844', 2.6) + pth('M16 -9 L108 -12 Q122 -12 122 0 Q122 12 108 12 L16 9Z', '#6b3f26', 3) + pth('M24 -4 L104 -6', 'none', 3, '#a8714a');
// The king's stamp, standing up, its brass end at 0,0.
const stampN15c = () => ell(0, 0, 32, 10, '#b5842f', 3) + pth('M-32 -14 L-32 0 A32 10 0 0 0 32 0 L32 -14Z', '#d9a844', 3) + ell(0, -14, 32, 10, '#f0cd6a', 2.6) + pth('M-9 -16 L-7 -32 L7 -32 L9 -16 Q0 -12 -9 -16Z', '#d9a844', 2.6) + pth('M-10 -32 C-22 -52 -20 -88 0 -92 C20 -88 22 -52 10 -32 Q0 -28 -10 -32Z', '#7a2430', 3) + pth('M-9 -46 C-13 -62 -10 -76 -4 -82', 'none', 3.4, '#b85562');
// A strawberry, about 60 tall, its middle at 0,0.
const berryN15c = () => pth('M0 34 C-30 16 -36 -14 -18 -22 C-8 -26 8 -26 18 -22 C36 -14 30 16 0 34Z', '#d8323c', 3) + pth('M-22 -8 C-22 -16 -16 -18 -10 -18', 'none', 3.4, '#f08a8a') + [[-10, -4], [6, -8], [18, -2], [-2, 8], [12, 10], [-14, 8], [2, 22]].map(([x, y]) => ell(x, y, 1.8, 2.8, '#ffe28a', 0, 'none')).join('') + pth('M0 -20 L-22 -22 L-10 -30 L-14 -42 L0 -33 L14 -42 L10 -30 L22 -22Z', '#4f8a3a', 2.4) + pth('M0 -32 Q2 -42 8 -46', 'none', 3.4, '#3f6d2e');
// The king's own card: his seal, and a drop of hot wax ready for another.
function cardN15c(at) {
  let s = pth('M-112 -150 L112 -150 L114 150 L-114 150Z', '#fffaf0', 2.8) + rct(-100, -138, 200, 276, 'none', 4, '#d9a844') + rct(-94, -132, 188, 264, 'none', 1.4, '#d9a844');
  s += `<text x="0" y="-92" font-family="${HAND}" font-size="33" font-style="italic" font-weight="bold" fill="${INK}" text-anchor="middle">My own seal</text>` + pth('M-78 -80 Q0 -86 78 -80', 'none', 2, '#9e2b2f');
  s += g('translate(0,78)', waxSealO4(1.14));
  // the wax, and what the stamp makes of it
  s += g('translate(0,-105)', pth('M-34 88 C-40 68 -18 58 0 62 C22 54 42 70 36 90 C40 108 14 116 -2 111 C-22 118 -40 106 -34 88Z', '#b8323a', 2.2, '#5f1418') + pth('M-22 80 C-16 70 -4 69 4 70', 'none', 4, '#e88a8c'));
  return s + movingN15c(at, 'mine', g('translate(0,-18)', waxSealO4(1.04)));
}
// One enormous eye, as it looks through the glass: the glass is 100 across its middle.
function bigEyeN15c(at) {
  let s = rct(-110, -110, 220, 220, KING.skin, 0, 'none') + circ(-88, 74, 46, '#e88f7e', 0, 'none', { opacity: .4 });
  s += pth('M-74 46 Q-10 84 66 50 M-60 62 Q-8 92 50 68', 'none', 3, '#c99a74');
  s += pth('M-76 6 C-52 -46 48 -50 78 4 C50 50 -48 52 -76 6Z', '#fffdf6', 5) + circ(4, 2, 37, '#6d4a2a', 4) + circ(4, 2, 36, 'none', 4, '#a87848') + circ(4, 2, 19, '#1e130b', 0, 'none') + circ(18, -14, 10, '#fff', 0, 'none') + circ(-8, 14, 4.5, '#fff', 0, 'none');
  s += pth('M-54 24 l-6 2 M-62 -12 C-40 -44 40 -48 66 -10', 'none', 4, INK);
  // his eyebrow, like a white hedge
  s += pth('M-84 -48 C-78 -74 -58 -72 -52 -82 C-38 -94 -20 -84 -8 -92 C10 -98 26 -84 40 -84 C58 -84 62 -66 84 -58 C66 -48 58 -58 44 -56 C26 -66 12 -58 0 -64 C-16 -58 -30 -66 -42 -56 C-58 -58 -66 -44 -84 -48Z', KING.hair, 4);
  return movingN15c(at, 'bigEye', s + movingN15c(at, 'lid', pth('M-80 6 C-54 -52 50 -54 82 4 C52 54 -50 56 -80 6Z', KING.skin, 0, 'none') + pth('M-76 8 C-46 42 46 42 78 6', 'none', 6) + pth('M-52 28 l-8 10 M-22 36 l-4 12 M12 37 l2 12 M44 28 l8 10', 'none', 4)));
}

/* ---------- the page ---------- */
// The carriage behind them, and evening at the windows.
function coachN15c() {
  let s = lighterN15b(g('translate(600,300) scale(1.5) translate(-600,-372)', coachInside4()));
  const sky = (x, y, w, h) => rct(x, y, w, h, 'url(#skyGold)', 0, 'none'), road = (x, y) => `<g class="passingN15c">${Array.from({ length: 9 }, (_, i) => g(`translate(${x + i * 60},${y}) scale(.56)`, bankBush4({ seed: 5 + (i % 2) }))).join('')}</g>`;
  const fields = sky(40, 40, 380, 300) + circ(330, 150, 110, 'url(#sunGlow)', 0, 'none') + circ(330, 150, 26, '#fff0b8', 0, 'none') + pth('M40 206 C140 176 280 196 420 170 L420 340 L40 340Z', '#b98f62', 2.4, '#8a6a3c') + pth('M40 232 C160 210 300 226 420 204 L420 340 L40 340Z', '#8a6339', 2.4, MUD4.edge) + road(10, 300);
  const hill = sky(780, 40, 400, 300) + northMountain(1076, 282, 400, 214, CUTTING.later, { wash: true }).replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '') + road(760, 306);
  s += lighterN15b(coachWindow4(62, 64, 300, 226, fields, .8) + coachWindow4(800, 64, 320, 226, hill, .8));
  return s + lighterN15b(velvetSeat4(-60, 1260, 620, 318, 800));
}
// The folding table, seen from above: it fills the bottom of the picture.
function tableN15c() {
  let s = pth('M30 424 L1170 424 L1260 830 L-60 830Z', 'rgba(30,8,20,.35)', 0, 'none', { transform: 'translate(0,-9)' });
  s += pth('M30 424 L1170 424 L1260 830 L-60 830Z', '#b67f4a', 3.4);
  for (const [y, a] of [[500, 14], [590, 34], [692, 56]]) s += pth(`M${30 - a} ${y} L${1170 + a} ${y}`, 'none', 2.2, '#8f5f33');
  s += pth('M120 462 q60 -9 130 0 M820 458 q70 8 150 0 M20 760 q80 -10 170 0 M1050 640 q50 -8 110 0 M420 770 q90 9 190 0 M250 548 q30 -6 60 0', 'none', 2, '#9a6838');
  s += pth('M30 424 L1170 424', 'none', 5, '#d9a66c', { transform: 'translate(0,5)' });
  // the evening light lying across it
  s += pth('M40 424 L300 424 L210 830 L-60 830Z M700 424 L900 424 L900 830 L640 830Z', '#ffe2a0', 0, 'none', { opacity: .2 });
  // brass corners, and the hinge it folds on
  for (const k of [-1, 1]) s += g(`translate(${600 + k * 570},424) scale(${k},1)`, pth('M0 0 L-46 0 L-44 9 L-6 12 L3 44 L10 44Z', '#e0b04a', 2.6) + circ(-32, 4.5, 2, INK, 0, 'none'));
  return s;
}

// Page 15c: “Three orders,” said the king, “and I never gave one of them.
// Somebody is pretending to be me.” The king in the middle with his magnifying
// glass over the first seal, the prince and the princess leaning in on either
// side, and on the table in front of us the three notices and the king's own
// seal. Tap, and he does one piece of detecting after another: see STEPS_N15c.
let LENS_N15c = 0;
function pageN15c() {
  const at = partsN15c(REST_N15c), M = (n, s, tag, extra) => movingN15c(at, n, s, tag, extra), FINE = .62;
  const bareKing = Object.assign({}, KING, { beard: null }), lens = 'lensN15c' + (++LENS_N15c);
  const shadow = (w, h, x, y) => pth(`M${-w / 2 + x} ${-h / 2 + y} h${w} v${h} h${-w}Z`, 'rgba(60,30,10,.28)', 0, 'none');
  // ---- bodies with no heads and no arms ----
  const kingAll = kingSeated({ arms: 'rest', face: { specs: false } }), kingBody = kingAll.slice(0, kingAll.indexOf('<path d="M-40 -164')).replace(head(KING, 0, -206, KING.headR, { specs: false }), '');
  const ladyAll = royalSeated(PRINCESS, { arms: 'rest', face: {} }), ladyBody = ladyAll.slice(0, ladyAll.indexOf('<path d="M-36 -162')).replace(head(PRINCESS, 0, -202, PRINCESS.headR, {}), '');
  EXTRA_POSES.noneN15c = ({ sx, sy }) => [[sx, sy], [sx, sy]];
  const H = PRINCE.H, hy = -H + PRINCE.headR * 1.15;
  let man = person(PRINCE, { arms: { L: 'noneN15c', R: 'noneN15c' }, face: {} }).replace(head(PRINCE, 0, hy, PRINCE.headR, {}), '');
  for (const k of [-1, 1]) man = man.replace(circ(k * H * .14 * .86, hy + PRINCE.headR * .92 + H * .06, H * .06 * .62, PRINCE.skin, 2.2), '');

  // (their necks are drawn by themselves: these are taken off)
  const shY = hy + PRINCE.headR * .95 - PRINCE.headR * .03 + H * .03, neckY = hy + PRINCE.headR * .92;
  man = man.replace(rct(-PRINCE.headR * .32, neckY - PRINCE.headR * .25, PRINCE.headR * .64, shY - neckY + PRINCE.headR * .3, PRINCE.skin, 2.5), '');
  const lady = ladyBody.replace(rct(-7, -188, 14, 23, PRINCESS.skin, 0, 'none') + pth('M-7 -188 L-7 -168 M7 -188 L7 -168', 'none', 2), '');
  const neck = (n, w, skin) => M(n + 'Ink', '', 'path', ` fill="none" stroke="${INK}" stroke-width="${w + 7}"`) + M(n, '', 'path', ` fill="none" stroke="${skin}" stroke-width="${w}" stroke-linecap="round"`);

  let s = coachN15c();
  s += M('prince', fineLines(man, FINE)) + neck('princeNeck', 42, PRINCE.skin);
  s += M('princessHair', fineLines(longHair4(PRINCESS, 0), FINE)) + M('princess', fineLines(lady, FINE)) + neck('princessNeck', 40, PRINCESS.skin);
  s += M('king', fineLines(kingBody, FINE));
  // ---- the table and what is on it ----
  s += g('translate(0,-24)', tableN15c());
  // a little candle, for melting the wax, and the stick of wax
  let things = g('translate(1108,568)', circ(0, -52, 96, 'url(#glowWarm)', 0, 'none', { opacity: .8 }) + ell(0, 2, 44, 15, '#c9952f', 3) + ell(0, -3, 34, 10, '#f0cd6a', 2.2) + pth('M-15 -4 L-15 -54 Q0 -60 15 -54 L15 -4 Q0 2 -15 -4Z', '#fbf2dc', 2.8) + pth('M-15 -46 q4 10 8 2 q3 12 8 0', 'none', 2, '#d8c49a') + ln(0, -56, 0, -66, INK, 3) + pth('M0 -62 C-14 -74 -4 -88 0 -102 C5 -88 15 -76 0 -62Z', '#ffb63a', 2, '#d9681a') + pth('M0 -65 C-5 -72 -1 -78 0 -84 C2 -78 6 -72 0 -65Z', '#fff3b8', 0, 'none'));
  things += g('translate(1060,660) rotate(-24)', shadow(96, 20, 4, 8) + rct(-48, -10, 96, 20, '#b8323a', 3, INK, { rx: 4 }) + pth('M44 -10 C58 -12 64 -2 58 6 C54 12 48 10 44 10Z', '#8f1f28', 2.4) + pth('M-38 -4 h62', 'none', 3, '#e07a7e'));
  things += g(`translate(${CARD_N15c}) scale(.95,.88)`, shadow(224, 300, 7, 10) + cardN15c(at));
  const first = g(`translate(${FIRST_N15c}) rotate(-2) scale(.95,.88)`, orderO4('steal'));
  s += M('hop', things + g(`translate(${FIRST_N15c}) rotate(-2) scale(.95,.88)`, shadow(236, 314, 7, 10)) + first);
  s += M('n2Flat', shadow(236, 314, 7, 10) + orderO4('coin')) + M('n3Flat', shadow(236, 314, 7, 10) + orderO4('trees'));
  // ---- arms, then heads, then whatever is held up, then hands ----
  s += sleeveN15c(at, 'princeL', 46, PRINCE.shirt, ['#fffaf0', 7], PRINCE.skin) + sleeveN15c(at, 'princeR', 46, PRINCE.shirt, ['#fffaf0', 7], PRINCE.skin);
  s += sleeveN15c(at, 'kingL', 62, '#9e2b2f', ['#fbf6ea', 12], KING.skin) + sleeveN15c(at, 'kingR', 62, '#9e2b2f', ['#fbf6ea', 12], KING.skin);
  // (their capes lie over the tops of their sleeves)
  const robe = kingBody.slice(kingBody.indexOf('<path d="M-52 -150')), G = { H, r: PRINCE.headR, headCY: hy, shY: hy + PRINCE.headR * .92 + H * .03, shW: H * .14, hipW: H * .112, tw: H * .121, waistY: hy + PRINCE.headR * .92 + H * (.03 + PRINCE.torso) }, trim = princeTrim(G), collar = trim.slice(trim.lastIndexOf('<path', trim.indexOf('#a3243a')));
  s += M('kingCape', fineLines(robe, FINE)) + M('princeCape', fineLines(collar, FINE));
  s += M('princeHead', headsN15c(at, 'prince', PRINCE));
  s += M('stampBack', stampN15c()) + M('n3Up', orderO4('trees'));
  s += M('kingHead', headsN15c(at, 'king', bareKing));
  s += sleeveN15c(at, 'princessL', 47, PRINCESS.shirt, [GOLD, 6], PRINCESS.skin) + sleeveN15c(at, 'princessR', 47, PRINCESS.shirt, [GOLD, 6], PRINCESS.skin) + M('princessHead', headsN15c(at, 'princess', PRINCESS));
  s += M('beard', '', 'path', ` fill="${KING.hair}" stroke="${INK}" stroke-width="4.2" stroke-linejoin="round"`) + M('strands', '', 'path', ' fill="none" stroke="rgba(120,110,95,.6)" stroke-width="2.4" stroke-linecap="round"') + M('jammy', '', 'path', ` fill="${JAM_O4}" stroke="${JAM_DARK_O4}" stroke-width="3" stroke-linejoin="round"`);
  // his moustache, the jam on his nose, and his tongue
  const R = KING.headR, tash = [-1, 1].map(k => pth(`M${f(k * R * .06)} ${f(R * .3)} C${f(k * R * .3)} ${f(R * .22)} ${f(k * R * .5)} ${f(R * .3)} ${f(k * R * .62)} ${f(R * .5)}`, 'none', R * .14, KING.hair)).join('');
  s += M('kingFront', tash + M('nose', g('translate(1,4) scale(.84)', pth('M-7 -1 C-9 -7 -3 -9 0 -7 C4 -10 9 -6 7.4 -1 C10 3 5 6 3.6 4.4 C3 9 -.6 9 -1 4.6 C-5 7 -9 3 -7 -1Z', JAM_O4, 1.3, JAM_DARK_O4) + pth('M-4 -3.6 q2 -2 4 -1.6', 'none', 1.3, JAM_LIGHT_O4))) +
    M('tongue', pth('M-4.4 1.5 C-6 -5 -6.4 -15 0 -15 C6.4 -15 6 -5 4.4 1.5 Q0 3 -4.4 1.5Z', '#e8747c', 0, 'none') + pth('M-4.4 1 C-6 -5 -6.4 -15 0 -15 C6.4 -15 6 -5 4.4 1', 'none', 1.4) + pth('M0 -2 V-10', 'none', 1, '#b84a56')));
  for (const i of [0, 1, 2]) s += M('berry' + i, berryN15c());
  s += M('n2Up', orderO4('coin'));
  s += fistN15c(at, 'princeL', 17.5, PRINCE.skin) + fistN15c(at, 'princeR', 17.5, PRINCE.skin) + fistN15c(at, 'princessL', 17, PRINCESS.skin) + fistN15c(at, 'princessR', 17, PRINCESS.skin);
  s += M('stamp', stampN15c());
  // ---- the magnifying glass ----
  const seen = M('seen', rct(-200, 380, 620, 460, '#b67f4a', 0, 'none') + first);
  s += M('glass', M('handle', handleN15c()) + `<clipPath id="${lens}">${M('lensHole', '', 'circle')}</clipPath><g clip-path="url(#${lens})">${rct(-240, -240, 480, 480, '#f6ead0', 0, 'none')}${seen}${bigEyeN15c(at)}</g>` +
    M('lensShine', pth('M-76 -34 C-66 -62 -42 -78 -16 -82', 'none', 9, 'rgba(255,255,255,.75)') + pth('M62 52 C54 62 44 70 34 74', 'none', 7, 'rgba(255,255,255,.5)')) +
    M('lensInk', '', 'circle', ` fill="none" stroke="${INK}"`) + M('lensGold', '', 'circle', ' fill="none" stroke="#e0b04a"'));
  s += fistN15c(at, 'kingL', 25, KING.skin) + fistN15c(at, 'kingR', 25, KING.skin);
  return `<g data-tap="clueN15c" data-px="600" data-py="400"><g class="rigN15c">${s}</g></g>`;
}

/* ---------- what happens, and when ----------
   Each step: how long it takes (ms); moves: for each number, when it should be
   what; faces: whose face, and when; says: what is said; still: the moment to
   show when things are not supposed to move. A move may end with how it goes:
   'in' (faster and faster), 'out' (fast, then slow), 'at once', or else it
   starts and stops gently. */
const STEPS_N15c = [
  // 1: the glass over the first seal. It swells up: a crown… and a PIE?
  { long: 5600, still: 2400,
    moves: {
      // (the second time round, he has to pick the glass up again)
      jam: [[300, 0]], mine: [[300, 0]], lg: [[220, 1]], kx: [[220, 454]], kr: [[220, -3], [700, 0], [5000, 0], [5500, -3]],
      gx: [[200, 139], [700, 226], [3000, 226], [3200, 290], [3500, 450], [4900, 450], [5100, 300], [5500, 139]], gy: [[200, 658], [700, 590], [3000, 590], [3200, 360], [3500, 214], [4900, 214], [5100, 330], [5500, 658]],
      gr: [[200, 68], [700, 196, 'out'], [3000, 196], [3200, 120], [4900, 120], [5200, 90], [5500, 68]], gm: [[200, 1.5], [700, 4, 'out'], [3000, 4], [3500, 3], [5500, 1.5]],
      ga: [[200, -43], [700, -24], [3120, -24], [3500, 105], [4900, 105], [5160, -20], [5500, -43]],
      eye: [[3260, 1, 'at once'], [5000, 0, 'at once']], blink: [[3850, 1, 'at once'], [3980, 0, 'at once'], [4240, 1, 'at once'], [4360, 0, 'at once']],
      hr: [[700, -5], [3000, -5], [3500, 0], [5000, 0], [5500, -1]], hy: [[1800, 10], [2000, -6, 'out'], [2300, 10]], pr: [[700, 7], [3000, 7], [3500, 4]], qx: [[700, 960], [3000, 960], [3500, 978]], cx: [[700, 918], [3000, 918], [3500, 938]], dx: [[700, 1008], [3000, 1008], [3500, 1030]]
    },
    faces: [[0, 'kf', 'look'], [0, 'pf', 'look'], [0, 'qf', 'look'], [1900, 'kf', 'oh'], [1900, 'pf', 'oh'], [1900, 'qf', 'oh'], [3200, 'kf', 'us'], [3300, 'pf', 'king'], [3300, 'qf', 'king'], [5300, 'kf', 'look2'], [5300, 'pf', 'look'], [5300, 'qf', 'look']],
    says: [[750, 710, 190, 'A crown…', 64], [1850, 330, 790, 'and… a PIE?', 84], [3600, 740, 170, 'A pie?', 92]] },
  // 2: the second. He picks it up and sniffs, and so does everybody
  { long: 5000, still: 2900,
    moves: {
      lg: [[260, 0]], lx: [[0, 261, 'at once'], [340, 284], [600, 280], [820, 342], [4100, 342], [4360, 280], [4660, 284], [5000, 261]], ly: [[0, 544, 'at once'], [340, 500], [600, 480], [820, 456], [4100, 456], [4360, 480], [4660, 500], [5000, 544]],
      rs: [[260, 0]], rx: [[0, 752, 'at once'], [340, 496], [600, 572], [820, 566], [4100, 566], [4360, 572], [4660, 496], [5000, 752]], ry: [[0, 400, 'at once'], [340, 490], [600, 480], [820, 456], [4100, 456], [4360, 480], [4660, 490], [5000, 400]],
      n2front: [[340, 1, 'at once'], [4660, 0, 'at once']], n2x: [[340, 392], [820, 454], [4100, 454], [4660, 392]], n2y: [[340, 568], [820, 412], [1020, 412], [1120, 402, 'out'], [1320, 412], [1620, 412], [1710, 402, 'out'], [1800, 412], [1890, 400, 'out'], [2080, 412], [4100, 412], [4660, 568]],
      n2r: [[340, 1], [860, 180], [4100, 180], [4660, 361]], n2q: [[340, .88], [820, .95], [4100, .95], [4660, .88]],
      kr: [[800, 0], [4200, 0], [5000, -4]], hy: [[820, 0], [1020, -4], [1120, 12, 'out'], [1320, 0], [1620, -4], [1710, 13, 'out'], [1800, 0], [1890, 15, 'out'], [2200, 0], [2500, -8], [3600, -8], [4200, 10]], hr: [[800, 0], [2100, 0], [2500, -8], [3000, 7], [3600, -5], [4200, -1]],
      px: [[900, 196], [2200, 196], [2700, 160]], pr: [[900, 8], [2200, 8], [2700, 4]], bx2: [[900, 240], [2200, 240], [2700, 192]], by2: [[900, 314], [2200, 314], [2700, 306]], ax: [[900, 158], [2200, 158], [2700, 142]],
      qx: [[900, 914], [2200, 914], [2700, 978]], qr: [[900, -8], [2200, -8], [2700, -5]], qhr: [[900, -8], [2200, -8], [2700, -5]], cx: [[900, 880], [2200, 880], [2700, 938]], dx: [[900, 972], [2200, 972], [2700, 1030]],
      berry: [[1900, 0], [4300, 1, 'even']]
    },
    faces: [[0, 'kf', 'look2'], [900, 'kf', 'sniff'], [1000, 'pf', 'sniff'], [1000, 'qf', 'sniff'], [2200, 'kf', 'think'], [2500, 'pf', 'king'], [2500, 'qf', 'king'], [4300, 'kf', 'look3'], [4300, 'pf', 'look'], [4300, 'qf', 'look']],
    says: [[950, 240, 110, 'sniff…', 54], [1550, 720, 120, 'sniff sniff…', 62], [2400, 600, 690, 'Strawberry?', 104]],
    end: { lg: 1, rs: 1, n2r: 1, berry: 0 } },
  // 3: the third. His beard gets stuck to it, and they all pull: pop!
  { long: 7000, still: 5500,
    moves: {
      cl: [[3300, 0], [3440, 1], [4400, 1], [4420, 0]],
      lg: [[150, 0]],
      cn: [[560, 0], [800, 1], [4100, 1], [4350, 0]], dn: [[1300, 0], [1560, 1], [3290, 1], [3420, 0]], cx: [[1600, 980], [3900, 980], [4700, 938]], dx: [[1600, 1080], [3900, 1080], [4700, 1030]],
      n3front: [[300, 1, 'at once'], [4860, 0, 'at once']], n3x: [[300, 629], [800, 690], [1250, 690], [1550, 790], [1900, 846, 'out'], [2200, 824], [2640, 882, 'out'], [3300, 890], [3460, 890, 'out'], [3900, 880], [4860, 629]],
      n3y: [[300, 568], [800, 424], [1250, 424], [1550, 350], [1900, 330], [2640, 326], [3300, 322], [3460, 250, 'out'], [3900, 258], [4860, 568]], n3r: [[300, -1], [800, 2], [1250, 2], [1550, 88], [1900, 94], [2640, 94], [3300, 92], [3460, 12, 'out'], [3900, 4], [4300, -7], [4860, -1]], n3q: [[300, .88], [800, .95], [3900, .95], [4860, .88]],
      bs: [[860, 0], [1000, 1, 'out'], [3300, 1], [3340, 0, 'at once']], jam: [[900, 0], [1000, 1]],
      bx: [[3300, 0], [3340, 5, 'at once'], [3470, -2.1, 'out'], [3620, 1.4], [3780, -.9], [3940, .5], [4100, 0]], by: [[3300, 0], [3340, -.6, 'at once'], [3470, -1.3, 'out'], [3620, -.4], [3800, .5], [4000, 0]],
      kx: [[800, 530], [1200, 530], [1550, 505], [1900, 470, 'out'], [2200, 490], [2640, 436, 'out'], [3300, 428], [3470, 396, 'out'], [3900, 412], [4500, 454]], kr: [[800, 9], [1200, 9], [1550, 0], [1900, -8, 'out'], [2200, -4], [2640, -12, 'out'], [3300, -14], [3470, -19, 'out'], [3900, -8], [4500, 0], [6600, 0], [7000, -3]],
      hx: [[800, 20], [1180, 20], [1480, 0]], hy: [[800, 44], [1180, 44], [1480, 0], [3900, 4], [7000, 10]], hr: [[800, 6], [1180, 6], [1500, -4], [1900, -6], [3300, -6], [3900, 0], [6600, 0], [7000, -1]],
      lx: [[0, 261, 'at once'], [700, 500], [1300, 500], [3470, 258], [4500, 262], [7000, 261]], ly: [[0, 544, 'at once'], [700, 450], [1300, 450], [3470, 536], [4500, 540], [7000, 544]], lb: [[1300, 0], [1560, 1], [3300, 1], [3380, 0]],
      rs: [[200, 0]], rx: [[0, 752, 'at once'], [300, 530], [800, 588], [1100, 588], [3470, 590, 'out'], [4200, 560], [4860, 511], [6400, 511], [7000, 752]], ry: [[0, 400, 'at once'], [300, 490], [800, 436], [1100, 436], [3470, 340, 'out'], [4200, 430], [4860, 442], [6400, 442], [7000, 400]], rb: [[1300, 0], [1560, 1], [3300, 1], [3380, 0]],
      ax: [[1400, 142], [1650, 150], [2640, 112], [3470, 92], [3900, 110], [4500, 142]], ak: [[1400, 0], [1650, 1], [3900, 1], [4200, 0]], px: [[1100, 160], [1600, 200], [1900, 184, 'out'], [2200, 194], [2640, 164, 'out'], [3300, 160], [3470, 146, 'out'], [3900, 150], [4500, 160]], pr: [[1100, 4], [1600, 3], [1900, -4, 'out'], [2200, -1], [2640, -7, 'out'], [3300, -8], [3470, -10, 'out'], [4500, 4]], phr: [[1100, 5], [1900, -4], [3300, -5], [4500, 5]],
      qx: [[300, 978], [800, 944], [1250, 944], [1600, 990], [1900, 1022, 'out'], [2200, 1002], [2640, 1046, 'out'], [3300, 1052], [3460, 1074, 'out'], [3900, 1062], [4700, 978]], qr: [[300, -5], [800, -4], [1600, 2], [1900, 5, 'out'], [2200, 3], [2640, 7, 'out'], [3300, 8], [3460, 11, 'out'], [4600, -5]], qhr: [[800, -4], [1600, 2], [3300, 5], [4600, -5]],
      nose: [[3560, 0], [3600, 1, 'at once'], [5080, 1], [5300, 0]], lick: [[4760, 0], [5000, 1, 'out'], [5120, .8], [5240, 1], [5480, 0]],
      ky: [[5480, 813], [5620, 794, 'out'], [5800, 813, 'in'], [5920, 800, 'out'], [6060, 813, 'in']]
    },
    faces: [[0, 'kf', 'look3'], [0, 'pf', 'look'], [0, 'qf', 'look'], [1120, 'kf', 'oh'], [1250, 'pf', 'oh'], [1250, 'qf', 'oh'], [1750, 'kf', 'pull'], [1750, 'pf', 'pull'], [1750, 'qf', 'pull'], [2200, 'kf', 'oh'], [2400, 'kf', 'pull'], [3320, 'kf', 'oh'], [3320, 'pf', 'oh'], [3320, 'qf', 'oh'], [3900, 'kf', 'cross'], [4400, 'pf', 'king'], [4500, 'qf', 'king'], [4760, 'kf', 'taste'], [5480, 'kf', 'yum'], [5700, 'pf', 'oh'], [5700, 'qf', 'oh'], [6600, 'kf', 'us'], [6600, 'pf', 'king'], [6600, 'qf', 'king']],
    says: [[1150, 620, 740, 'Stuck!', 84], [1850, 660, 120, 'Pull!', 84], [2500, 640, 680, 'PULL!', 130], [3330, 690, 220, 'POP!', 170], [4780, 720, 300, 'slurp…', 50], [5480, 600, 700, 'JAM!', 190]],
    end: { lg: 1, rs: 1, cn: 0, dn: 0, ak: 0, lb: 0, rb: 0 } },
  // 4: his own seal beside them: crown and book, the same every time. So who…?
  { long: 3600, still: 3500,
    moves: {
      lg: [[150, 0]],
      rs: [[0, 1]], sx: [[520, 862], [1300, 862], [1900, 752]], sy: [[520, 470, 'out'], [640, 470], [740, 560, 'in'], [1050, 560], [1300, 480], [1900, 462]], sr: [[500, 8], [740, 0], [1300, -6], [1900, 0]],
      kx: [[520, 640], [1300, 640], [1900, 454]], kr: [[520, 2], [740, 7, 'in'], [1300, 3], [1900, -3]], hr: [[520, 4], [740, 6, 'in'], [1900, 0], [2400, -3], [3500, -3]], hy: [[740, 10], [840, -12, 'out'], [980, 10, 'in']], lx: [[0, 261, 'at once'], [520, 510], [1300, 510], [1900, 261]], ly: [[0, 544, 'at once'], [520, 446], [1300, 446], [1900, 544]],
      jump: [[740, 0], [840, -26, 'out'], [960, 0, 'in'], [1030, -9, 'out'], [1100, 0, 'in']], mine: [[740, 0], [745, 1, 'at once']],
      py: [[740, 866], [850, 824, 'out'], [990, 866, 'in']], by2: [[740, 306], [850, 264, 'out'], [990, 306, 'in']], qy: [[740, 812], [850, 770, 'out'], [990, 812, 'in']], qx: [[500, 1030], [1400, 1030], [1900, 978]], phr: [[1900, 5], [2400, 8]], qhr: [[1900, -5], [2400, -8]],
      cx: [[500, 986], [1400, 986], [1900, 938]], cy: [[740, 428], [850, 400, 'out'], [990, 428, 'in']], dx: [[500, 1078], [1400, 1078], [1900, 1030]], dy: [[740, 430], [850, 402, 'out'], [990, 430, 'in']]
    },
    faces: [[0, 'kf', 'look3'], [0, 'pf', 'king'], [0, 'qf', 'king'], [740, 'pf', 'oh'], [740, 'qf', 'oh'], [1250, 'kf', 'look3'], [1400, 'qf', 'glad'], [1400, 'pf', 'glad'], [2150, 'kf', 'us'], [2250, 'pf', 'us'], [2250, 'qf', 'us']],
    says: [[740, 440, 640, 'THUMP!', 140], [1350, 852, 770, 'Mine!', 60], [2300, 772, 118, 'But… who?', 88]],
    end: { lg: 1 } }
];
const EASE_N15c = { in: t => t * t, out: t => 1 - (1 - t) * (1 - t), even: t => t, 'at once': t => t < 1 ? 0 : 1, gently: t => t * t * (3 - 2 * t) };
// Every number, at time t of a step that began with the numbers in from.
function poseN15c(step, from, t) {
  const p = Object.assign({}, from);
  for (const [n, keys] of Object.entries(step.moves)) {
    let t0 = 0, v0 = from[n];
    for (const [t1, v1, how] of keys) {
      if (t >= t1) { t0 = t1; v0 = v1; continue; }
      if (how !== 'at once') v0 = mixN15c(v0, v1, EASE_N15c[how || 'gently']((t - t0) / (t1 - t0)));
      break;
    }
    p[n] = v0;
  }
  for (const [when, who, what] of step.faces) if (t >= when) p[who] = what;
  return t >= step.long && step.end ? Object.assign(p, step.end) : p;
}
// Puts the picture as the numbers say.
function drawN15c(rig, p) {
  for (const [name, at] of Object.entries(partsN15c(p))) for (const [k, v] of Object.entries(at)) {
    const key = name + k;
    if (rig.was[key] === v) continue;
    rig.was[key] = v;
    for (const el of rig.el[name] || []) el.setAttribute(k, v);
  }
}
function tapClueN15c(c) {
  const pg = c.pg;
  let rig = pg.rigN15c;
  if (!rig) {
    rig = pg.rigN15c = { el: {}, was: {}, step: 0, now: Object.assign({}, REST_N15c), busy: false };
    for (const el of c.svg.querySelectorAll('[data-r]')) (rig.el[el.dataset.r] = rig.el[el.dataset.r] || []).push(el);
  }
  if (rig.busy) return;
  const step = STEPS_N15c[rig.step], from = rig.now, done = () => { rig.now = poseN15c(step, from, step.long); rig.step = (rig.step + 1) % STEPS_N15c.length; };
  if (reduceMotion.matches) { drawN15c(rig, poseN15c(step, from, step.still)); done(); return; }
  rig.busy = true;
  for (const [when, x, y, words, size] of step.says) c.later(() => c.pop(x, y, words, size), when);
  if (rig.step === 2) c.later(() => c.sparks(700, 320, 22, [JAM_O4, JAM_LIGHT_O4, JAM_O4, CRUST_O4], 300, 2.6), 3330);
  const began = performance.now();
  const frame = now => {
    if (!pg.isConnected) return;
    const t = Math.min(step.long, Math.max(0, now - began));
    drawN15c(rig, poseN15c(step, from, t));
    if (t < step.long) requestAnimationFrame(frame);
    else { done(); rig.busy = false; }
  };
  requestAnimationFrame(frame);
}

/* ---------- beside the words: Spot the Difference ----------
   The king's seal and the false one, as big as they will go. Each tap rings
   another difference on both (find1N15c, find2N15c, find3N15c), then comes
   the answer (find4N15c), and the next tap starts again. */
const SPOTS_N15c = [
  ['for reading', 'for eating!', [160, 262, 62, 35], [440, 256, 52, 31]],
  ['a tidy edge', 'drips!', [160, 236, 99, 99], [463, 326, 27, 36]],
  ['smooth, hard wax', 'sticky jam, with pips', [122, 186, 40, 33], [371, 268, 34, 44]]
];
function dv4SpotN15c() {
  let s = vigSheet('Spot the Difference', 1531, 34);
  const ring = ([x, y, a, b], i) => [['#fff6dc', 11], ['#e8761a', 6]].map(([c, w]) => `<ellipse class="ringN15c ring${i + 1}N15c" cx="${x}" cy="${y}" rx="${a}" ry="${b}" pathLength="1" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" transform="rotate(-3 ${x} ${y})"/>`).join('');
  for (const [x, t, c] of [[160, 'the king’s', '#fffaf0'], [440, 'not the king’s', '#f6ead0']]) s += pth(`M${x - 122} 132 L${x + 121} 129 L${x + 123} 363 L${x - 121} 365Z`, c, 2, '#b89a68') + note(x, 117, t, 26, 'middle');
  s += g('translate(160,236)', waxSealO4(2.12)) + `<g class="fakeN15c">${g('translate(440,236)', jamSealO4(1.72))}</g>`;
  s += note(160, 396, 'crown and book', 26, 'middle') + note(440, 396, 'crown and… pie?', 26, 'middle');
  SPOTS_N15c.forEach(([a, b, p, q], i) => { s += ring(p, i) + ring(q, i) + `<g class="foundN15c found${i + 1}N15c">${[[160, a], [440, b]].map(([x, t]) => note(x, 428, t, 25, 'middle').replace(`fill="${SEPIA}"`, 'fill="#b8480a" font-weight="bold"')).join('')}</g>`; });
  s += `<g class="askN15c">${note(300, 428, 'Can you find three?', 25, 'middle').replace(`fill="${SEPIA}"`, 'fill="#b8480a"')}</g><g class="foundN15c found4N15c">${note(300, 428, 'So the king never sent it!', 26, 'middle').replace(`fill="${SEPIA}"`, 'fill="#b8480a" font-weight="bold"')}</g>`;
  s += note(300, 466, 'Only the king has the king’s stamp.', 24, 'middle');
  return `<g data-tap="spotN15c" data-px="300" data-py="240">${s}</g>`;
}
function tapSpotN15c(c) {
  const el = c.el, was = el.seenN15c || 0, now = (was + 1) % 5;
  el.seenN15c = now;
  el.classList.toggle('seekingN15c', now > 0);
  for (let i = 1; i <= 4; i++) el.classList.toggle('find' + i + 'N15c', now === i);
  if (now === 4 && !reduceMotion.matches) c.once(el, 'wobbleN15c', 900);
}

/* ---------- the corner ----------
   Page 15c: nearly there. The old house is just over the hill, and somebody
   has dropped jam tarts all the way to its door. Boots has found one. Tap: up
   it goes, and down it goes. And here is another. */
const tartN15c = (k = 1) => g(`scale(${k})`, pth('M-13 -2 L-9 8 L9 8 L13 -2Z', '#e0b066', 2.3) + pth('M-15 -2 q3.5 -5 7.5 -2 q3.5 -5 7.5 -1 q4 -4 7.5 1 q4 -3 7.5 2 q-4 5 -7.5 1 q-4 4 -7.5 1 q-4 4 -7.5 1 q-4 3 -7.5 -3Z', JAM_O4, 2.1, JAM_DARK_O4));
Object.assign(CORNER_LIFE, {
  r15c: { h: 118, says: ['Nom!', 'Jam tart!', 'Ooh, another!'], draw: () => {
    const house = pth('M8 -17 C22 -30 42 -32 56 -27 L56 4 L2 4Z', '#8fb25c', 2.3) + rct(23, -62, 6, 15, '#a8563f', 2) + rct(42, -62, 6, 15, '#a8563f', 2) + pth('M18 -28 L18 -42 L53 -42 L53 -28Z', '#efe3c4', 2.2) + pth('M14 -42 L21 -54 L50 -54 L56 -42Z', '#6d6890', 2.2) +
      [24, 46].map(x => pth(`M${x - 7} -41 L${x} -53 L${x + 7} -41Z`, '#efe3c4', 2)).join('') + rct(32, -38, 7, 10, '#4d7a52', 1.8) + rct(21.5, -38, 6, 5.5, '#56708c', 1.5) + rct(43.5, -38, 6, 5.5, '#56708c', 1.5);
    const crumbs = [[44, -18, 2.2], [34, -12, 2.8], [45, -5, 3.4]].map(([x, y, r]) => circ(x, y, r, '#e0b066', 1.5)).join('') + g('translate(33,-3)', tartN15c(.52));
    const face = o => rdHead(-16, -76, 21, o);
    return house + crumbs + rdTail('M-28 -26 C-52 -26 -56 -46 -50 -58') + limb('M-24 -34 L-26 -22', 9, CAT.fur) + limb('M-8 -34 L-6 -22', 9, CAT.fur) + rdBootFront(-27, -6) + rdBootFront(-5, -6) +
      catTorso([-16, -34], [-16, -58], 15, 13, 0) + rdArm([-27, -54], [-40, -44], [-35, -31]) +
      rdDo('rdSniff15c', face({ look: [1, .5], tilt: 6 })) + rdDo('rdGape15c', face({ look: [.2, -1], talk: .95, tilt: -6 })) + rdDo('rdChew15c', face({ eyes: 'closed' }) + [-1, 1].map(k => circ(-16 + k * 15, -68, 8, CAT.fur, 2)).join('') + circ(-27, -62, 2.6, JAM_O4, 1, JAM_DARK_O4)) +
      g('translate(14,-66)', rdDo('rdTart15c', tartN15c(.92))) + rdArm([-5, -54], [10, -44], [14, -56]); } }
});
