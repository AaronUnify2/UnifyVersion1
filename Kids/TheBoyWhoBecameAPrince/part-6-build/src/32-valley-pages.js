/* ---------- page 14: down below, the fields full of crops ---------- */
// The year after, at harvest, looking down from the mountain's lower
// slopes: young firs and a rowan in front of us, then, below, the farmer's
// field (Part Four's swaleField4, the same field page 5 looked up from) gold
// with wheat between its swales, the bushes on their banks grown big, and
// the family reaping: the farmer with his sickle, his wife binding, the
// children standing the sheaves in stooks. Beyond the field, the windmill
// turns, sawing slowly beside a modest stack of boards and its fair-price
// sign. In a round inset, far off at the market, the sawmill brother sells
// his boards at a fair price again.
// The field is drawn by FIELD614: y on the page = y in the field × k + dy.
const FIELD614 = { k: .5, dy: 250 };
const fieldY614 = y => y * FIELD614.k + FIELD614.dy;
// The middle of swale j's bank at x, on the page (t: how far below the
// ditch's middle, in ditch widths).
const bankY614 = (j, x, t = 1.5) => fieldY614(swaleAt4(j, x) + SWALES4[j][2] * t);
// How far the reaping has got along the nearest strip, from the left.
const REAP614 = 610;
// Where the mountain's slope in front of us ends and the drop to the field
// begins: the brow's y at x.
const brow614 = x => 672 - 16 * Math.sin(x / 210 + .6) - 10 * Math.sin(x / 90 + 2);
// The people at work, in the nearest strip: [x, feet y, scale].
const FAMILY614 = { farmer: [586, 652, .42], wife: [478, 650, .42], boy: [384, 656, .42], girl: [272, 652, .42] };
// The windmill, beyond the field: foot of its tower and its scale.
const MILL614 = { x: 930, gy: 336, k: .3 };
// The market inset: its middle and radius.
const INSET614 = { x: 176, y: 168, R: 112 };

// A sickle, held by its handle at (0, 0), its blade curving up and right.
function sickle614() {
  return rct(-4, -4, 8, 26, '#8a6038', 1.6, INK, { rx: 3 }) +
    pth('M0 -4 C-4 -30 14 -54 40 -52 C30 -46 12 -36 8 -4Z', '#c2c9ce', 1.8, INK) + pth('M4 -10 C4 -30 18 -46 34 -50', 'none', 1.2, '#eef2f4');
}
// The arm held out to the side, the hand at waist height: for a sickle
// swung into the wheat, and for holding out a coin or a board.
EXTRA_POSES.out614 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .23, sy + H * .1]];
// The same, the hand lower: held out over a counter for the money.
EXTRA_POSES.give614 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .15], [sx + side * H * .22, sy + H * .27]];

// The valley beyond the field: hills on the skyline, a patchwork of fields
// and hedges, the old lord's house among its trees, the road and the creek.
function valley614() {
  let s = pth('M-10 214 C120 186 260 196 380 204 C520 182 700 178 820 196 C940 184 1080 190 1210 202 L1210 260 L-10 260Z', '#a9bcd0', 1.6, '#8a9db4');
  s += pth('M-10 230 C200 214 420 226 600 220 C800 214 1000 224 1210 218 L1210 340 L-10 340Z', '#c2c98e', 1.6, '#8e9a62');
  // the patchwork: rows of fields between hedges, nearer rows taller
  const rows = [222, 238, 258, 282, 310, 340], cols = ['#d8c070', '#a9bf6e', '#e2cf8c', '#93b060', '#cdb062', '#b8c878'], r = rng(6141);
  for (let i = 0; i < rows.length - 1; i++) {
    let x = -10 - r() * 60;
    while (x < 1210) {
      const w = 70 + r() * 90 + i * 30, x2 = x + w, y0 = rows[i], y1 = rows[i + 1], sl = (i + 1) * 4;
      s += pth(`M${f(x)} ${y0} L${f(x2)} ${y0} L${f(x2 + sl)} ${y1} L${f(x - sl)} ${y1}Z`, cols[Math.floor(r() * cols.length)], 1, '#7f8a52');
      x = x2;
    }
    // the hedge along the row's foot, dotted with trees
    s += ln(-10, rows[i + 1], 1210, rows[i + 1], '#5f7a3e', 2 + i * .6);
    for (let k = 0; k < 6 + i; k++) { const tx = r() * 1200; s += farTree(tx, rows[i + 1] + 1, 10 + i * 4, ['#5f8a3e', '#6f9a48', '#4f7a34'][k % 3]); }
  }
  // the road, from the old lord's house away to the right
  s += pth('M470 300 C560 296 640 286 760 280 C880 274 1000 266 1210 262', 'none', 5, '#e8dcb8', { opacity: .9 });
  // the creek winding down the valley towards us
  const creek = [[1210, 236], [1100, 246], [980, 258], [900, 270], [760, 290], [620, 304], [470, 318], [300, 330], [140, 338], [-10, 342]];
  s += pth(smooth(creek), 'none', 7, '#5f7f8e') + pth(smooth(creek), 'none', 4.4, '#b4d8e8');
  // the old lord's house, small among its trees
  for (const [x, h] of [[388, 34], [404, 40], [548, 36], [566, 30]]) s += farTree(x, 300, h, '#4f7a34');
  s += g('translate(470,302) scale(.1)', manorHouse());
  return s;
}

// The swales a year on: their ditches and banks grassed over, a thread
// of water still lying in each from the last rain. In the field's own
// coordinates (drawn inside FIELD614's transform), as swaleField4 is.
function swales614() {
  let s = '';
  for (let j = 0; j < SWALES4.length; j++) {
    const w = SWALES4[j][2], mid = smooth(swaleLine4(j)), bank = smooth(swaleLine4(j, w * 1.02));
    s += pth(bank, 'none', w * 1.12 + 5, '#6f8e3e') + pth(bank, 'none', w * 1.12, '#a3c466') + pth(smooth(swaleLine4(j, w * .84)), 'none', w * .26, '#bfd684');
    s += pth(mid, 'none', w + 5, '#5f7a3e') + pth(mid, 'none', w, '#86ac52');
    s += pth(smooth(swaleLine4(j, w * .1)), 'none', w * .36, '#a8cfe0') + pth(smooth(swaleLine4(j, w * .04)), 'none', w * .12, '#eef7fa', { 'stroke-dasharray': `${f(w * 4.4)} ${f(w * 1.6)} ${f(w * 1.8)} ${f(w * 2.4)}` });
  }
  return s;
}
// The wheat between the swales: rows of ears, each row one path whose
// dashes are the ears (a thick stroke cut into short dashes stands each
// ear up across the row). Far rows small, near rows big. The nearest strip
// is reaped from the left as far as REAP614.
function wheat614() {
  const W = j => SWALES4[j][2];
  const bands = [
    [x => 150, x => swaleAt4(0, x) - W(0) * .8, 4],
    ...[0, 1, 2, 3].map(j => [x => swaleAt4(j, x) + W(j) * 2.2, x => swaleAt4(j + 1, x) - W(j + 1) * .8, j < 2 ? 4 : 5]),
    [x => swaleAt4(4, x) + W(4) * 2.2, x => 880, 8]
  ];
  let s = '';
  bands.forEach(([top, bot, n], b) => {
    const last = b === bands.length - 1;
    for (let q = 0; q < n; q++) {
      const pts = [];
      for (let x = last ? REAP614 + (q % 2) * 10 : -10; x <= 1210; x += 40) pts.push([x, fieldY614(top(x) + (bot(x) - top(x)) * (q + .5) / n)]);
      const y = pts[Math.floor(pts.length / 2)][1], d = Math.max(0, Math.min(1, (y - 320) / 330));
      // an ear: eh tall and ew wide, one every P along the row; under it its
      // stalk, sw wide
      const eh = 4 + d * 11, ew = 1.3 + d * 1.7, P = ew * 2.5, sw = .7 + d * .5, line = smooth(pts), off = q * P * .37;
      // (butt ends, so that each dash is a neat upright ear, not a bead)
      const dash = (w, o) => ({ 'stroke-dasharray': `${f(w)} ${f(P - w)}`, 'stroke-dashoffset': f(off + o), 'stroke-linecap': 'butt' });
      s += pth(line, 'none', eh * 1.1, '#b8903a', Object.assign(dash(sw, -(ew - sw) / 2), { transform: `translate(0,${f(eh * .8)})` }));
      s += pth(line, 'none', eh + 1.6, '#9a6e22', dash(ew + 1.2, .6));
      s += pth(line, 'none', eh, q % 2 ? '#e8c254' : '#deb246', dash(ew, 0));
      s += pth(line, 'none', eh * .45, '#f6dc8a', Object.assign(dash(ew * .45, -ew * .1), { transform: `translate(0,${f(-eh * .2)})` }));
    }
  });
  return `<g class="ears614">${s}</g>`;
}
// The reaped part of the nearest strip: pale stubble, the stooks in rows.
function stubble614() {
  const top = x => bankY614(4, x, 2.1) - 2, r = rng(6143);
  let d = `M-10 ${f(top(-10))}`;
  for (let x = 20; x <= REAP614; x += 30) d += ` L${x} ${f(top(x))}`;
  d += ` L${REAP614 + 14} 700 L-10 700Z`;
  let s = pth(d, '#ecd9a2', 0, 'none');
  let ticks = '';
  for (let i = 0; i < 360; i++) { const x = r() * REAP614, y = top(x) + 4 + r() * (700 - top(x)); ticks += `M${f(x)} ${f(y)}l${f(r() * 2 - 1)} -5`; }
  s += pth(ticks, 'none', 1.2, '#c4a45c');
  // the stooks, two rows of them, staggered
  for (const [x0, dy, k] of [[44, 24, .5], [92, 50, .54]]) {
    for (let x = x0; x < REAP614 - 150; x += 112) {
      if (Math.abs(x - FAMILY614.girl[0]) < 40 || Math.abs(x - FAMILY614.boy[0]) < 40) continue;
      s += stook(x, top(x) + dy, k);
    }
  }
  return s;
}
// The family at the harvest.
function family614() {
  const F = FAMILY614, face = { eyes: 'open', mouth: 'smile' };
  let s = '';
  for (const [x, gy, k] of Object.values(F)) s += ell(x, gy + 2, 70 * k, 9 * k, 'rgba(90,70,20,.22)', 0, 'none');
  // the girl stands one more sheaf into the stook beside her
  { const [x, gy, k] = F.girl;
    s += stook(x + 56, gy - 2, .54);
    s += g(`translate(${x},${gy}) scale(${k})`, person(FIELD_GIRL, { arms: { L: 'down', R: 'out614' }, face: Object.assign({ look: 1 }, face) })); }
  // the boy carries a sheaf up on his shoulder
  { const [x, gy, k] = F.boy;
    s += g(`translate(${x},${gy}) scale(${k})`, worker6(FIELD_BOY, { arms: { L: 'up', R: 'up' }, face: { eyes: 'open', mouth: 'grin', look: -1 }, tool: h => g(`translate(${f((h.L[0] + h.R[0]) / 2)},${f((h.L[1] + h.R[1]) / 2 + 30)}) rotate(-70) scale(.8)`, sheaf()) })); }
  // the farmer's wife ties a sheaf, held against her in both arms
  { const [x, gy, k] = F.wife;
    s += g(`translate(${x},${gy}) scale(${k})`, worker6(FIELD_WIFE, { arms: { L: 'carry', R: 'carry' }, face: Object.assign({ look: 1 }, face), tool: h => g(`translate(${f((h.L[0] + h.R[0]) / 2)},${f((h.L[1] + h.R[1]) / 2 + 48)}) scale(.9)`, sheaf()) })); }
  // the farmer swings his sickle into the standing wheat
  { const [x, gy, k] = F.farmer;
    s += g(`translate(${x},${gy}) scale(${k})`, person(FIELD_FARMER, { arms: { L: 'hip', R: 'out614' }, held: { R: g('rotate(70)', sickle614()) }, face: Object.assign({ look: 1 }, face) })); }
  return s;
}
// The bushes on the swales' banks, grown big now, with red berries.
function bushes614() {
  let s = '';
  for (let j = 1; j < 5; j++) {
    const k = [0, .2, .27, .36, .46][j];
    for (let x = 40 + j * 23; x < 1220; x += 110 + j * 36) {
      if (j === 4 && Math.abs(x - FAMILY614.farmer[0]) < 60) continue;
      s += g(`translate(${f(x)},${f(bankY614(j, x, 1.3))}) scale(${k})`, bankBush4({ seed: x + j * 7 }));
    }
  }
  return s;
}
// The windmill beyond the field, its sails turning (tap: a gust whirls
// them, and the saw rasps), its modest stack of boards and its sign.
function mill614() {
  const M = MILL614;
  let s = g(`translate(${M.x},${M.gy}) scale(${M.k})`, windmillMill({ sawing: true }));
  // a modest stack of boards in front of the shed, and the sign by it
  for (let i = 0; i < 4; i++) s += plank(990 + (i % 2) * 4, M.gy - 8 - i * 7, 76 - i * 6, 7, ['#e3c08a', '#d9b27a', '#e8c894'][i % 3]);
  s += ln(1104, M.gy + 2, 1104, M.gy - 52, '#6b4a2e', 4) + rct(1068, M.gy - 70, 76, 30, '#f2e6c4', 1.8, SEPIA, { rx: 3 });
  s += `<text x="1106" y="${M.gy - 50}" text-anchor="middle" font-size="13" font-weight="bold" fill="#5c3a1e" font-family="Georgia,serif">FAIR PRICE</text>`;
  const hub = [M.x + MILL4.hub[0] * M.k, M.gy + MILL4.hub[1] * M.k], R = (MILL4.R + 8) * M.k;
  return `<g data-tap="mill614" data-px="${f(hub[0])}" data-py="${f(hub[1] - R - 10)}" data-sx="${f(M.x + MILL4.saw[0] * M.k)}" data-sy="${f(M.gy + MILL4.saw[1] * M.k - 40)}">${circ(hub[0], hub[1], R, 'transparent', 0, 'none')}${rct(M.x - 60, hub[1], 200, M.gy - hub[1], 'transparent', 0, 'none')}${s}</g>`;
}
// The market, far off, in a round inset: the sawmill brother behind his
// stall of boards, a townsman paying him (tap: the coin changes hands).
// Drawn in a person's own units, feet on 0, then scaled into the circle.
const INSET614_K = .44;
function market614() {
  const I = INSET614, K = INSET614_K;
  let inner = rct(I.x - I.R, I.y - I.R, I.R * 2, I.R * 2, '#f3dfae', 0, 'none');
  inner += cloud(I.x + 40, I.y - 70, 60);
  // the town's houses behind, then the square
  let town = '';
  for (const [x, w, h, c] of [[-260, 120, 250, '#d9c39a'], [-140, 110, 300, '#c9a88a'], [-30, 130, 230, '#e2d2a8'], [100, 120, 280, '#d0b48c'], [220, 120, 240, '#dccaa0']]) {
    town += rct(x, -170 - h, w, h, c, 2, SEPIA) + pth(`M${x - 8} ${-170 - h} L${x + w / 2} ${-230 - h} L${x + w + 8} ${-170 - h}Z`, '#a0614a', 2, SEPIA);
    for (let i = 0; i < 2; i++) town += rct(x + 20 + i * (w - 60), -130 - h, 22, 30, '#6b7a8a', 1.4, SEPIA);
  }
  town += rct(-300, -170, 620, 200, '#d8c8a0', 0, 'none') + ln(-300, -170, 320, -170, SEPIA, 2);
  // the sawmill brother behind his stall, holding out his hand for the coin
  const sx = -70, sgy = -40, cx = 130, cgy = 20;
  town += g(`translate(${sx},${sgy})`, person(SAWYER, { arms: { L: 'hip', R: 'give614' }, face: { eyes: 'open', mouth: 'grin', look: 1 } }));
  let goods = '';
  for (let i = 0; i < 5; i++) goods += plank(-160 + (i % 2) * 6, sgy - 78 - i * 13, 180 - i * 8, 12, ['#e3c08a', '#d9b27a', '#e8c894'][i % 3]);
  town += stall(sx, sgy + 10, 220, '#2b4a8b', '#f4ecd6', goods, 60);
  // the townsman paying, a board under his arm
  town += g(`translate(${cx},${cgy})`, person(TOWNMAN, { arms: { L: 'out614', R: 'down' }, face: { eyes: 'open', mouth: 'smile', look: -1 } }));
  town += g(`translate(${cx + 34},${cgy - 160}) rotate(-62)`, plank(-90, -6, 180, 12, '#e3c08a'));
  // the coin: in the townsman's hand, and (tap) over to the sawmill brother's
  const hc = armAt6(TOWNMAN, 'out614', -1)[1], hs = armAt6(SAWYER, 'give614', 1)[1];
  const c0 = [cx + hc[0], cgy + hc[1] - 10], c1 = [sx + hs[0], sgy + hs[1] - 10];
  town += `<g class="coin614" style="--cx:${f(c1[0] - c0[0])}px;--cy:${f(c1[1] - c0[1])}px">${coinTilt(c0[0], c0[1], 16)}</g>`;
  inner += g(`translate(${I.x},${I.y + I.R * .62}) scale(${K})`, town);
  let s = `<clipPath id="inset614"><circle cx="${I.x}" cy="${I.y}" r="${I.R}"/></clipPath><g clip-path="url(#inset614)">${inner}</g>`;
  s += circ(I.x, I.y, I.R + 7, 'none', 14, GOLD) + circ(I.x, I.y, I.R, 'none', 2, SEPIA) + circ(I.x, I.y, I.R + 14, 'none', 2, SEPIA);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += circ(I.x + Math.cos(a) * (I.R + 7), I.y + Math.sin(a) * (I.R + 7), 3.4, i % 2 ? '#9e2b2f' : '#2b4a8b', 1); }
  return `<g data-tap="inset614" data-px="${I.x}" data-py="${I.y - I.R + 30}">${s}</g>`;
}
// The slope in front of us: grass, the young firs by their stumps (a year
// on, knee to waist high), late flowers.
const FORE614 = [[292, 734, 118], [560, 776, 150], [800, 722, 112], [1010, 752, 138], [1180, 726, 116]];
// The young fir the robin sits on, at the front on the left: [x, gy, h].
const ROBINFIR614 = [118, 796, 196];
function fore614() {
  let s = '';
  const pts = []; for (let x = -10; x <= 1210; x += 40) pts.push([x, brow614(x)]);
  s += pth(`${smooth(pts)} L1210 820 L-10 820Z`, '#9ebc5c', 2.4, '#6f8e3e');
  const r = rng(6144); let d = '', d2 = '';
  for (let i = 0; i < 300; i++) { const x = r() * 1220 - 10, gy = brow614(x) + 6 + r() * (810 - brow614(x)), h = 6 + (gy - 660) * .12; const t = `M${f(x - h * .3)} ${f(gy)}l${f(h * .1)} ${f(-h)}M${f(x)} ${f(gy)}l${f(h * .2)} ${f(-h * 1.1)}M${f(x + h * .3)} ${f(gy)}l${f(h * .3)} ${f(-h * .8)}`; if (i % 2) d += t; else d2 += t; }
  s += pth(d, 'none', 2, '#6e9a3a', { 'stroke-linecap': 'round' }) + pth(d2, 'none', 2, '#c2cc78', { 'stroke-linecap': 'round' });
  for (let i = 0; i < 40; i++) { const x = r() * 1200, gy = brow614(x) + 14 + r() * 110; s += flowerPlant6(['clover', 'daisy', 'buttercup'][i % 3], x, gy, 22 + (gy - 680) * .2, { lean: (i % 5 - 2) * .06 }); }
  for (const [x, gy, h] of FORE614) s += stump(x, gy, h * .22) + littleFir6(x + h * .45, gy + 2, h);
  { const [x, gy, h] = ROBINFIR614; s += stump(x - h * .42, gy - 4, h * .2) + littleFir6(x, gy, h); }
  return s;
}
function p6Page14() {
  let s = `<linearGradient id="sky614" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86b6de"/><stop offset=".6" stop-color="#d6e4ec"/><stop offset="1" stop-color="#f4ead0"/></linearGradient>`;
  s += rct(-10, -10, 1220, 360, 'url(#sky614)', 0, 'none') + cloud(560, 80, 120) + cloud(760, 130, 90);
  s += valley614();
  s += mill614();
  // the field, its hedge along the far side
  { const fieldTop = fieldY614(150);
    s += pth(`M-10 ${f(fieldTop + 6)} C300 ${f(fieldTop - 4)} 800 ${f(fieldTop - 6)} 1210 ${f(fieldTop + 4)} L1210 720 L-10 720Z`, '#dcb752', 2, '#9a7a2a');
    s += pth(`M-10 ${f(fieldTop + 6)} C300 ${f(fieldTop - 4)} 800 ${f(fieldTop - 6)} 1210 ${f(fieldTop + 4)}`, 'none', 7, '#5f7a3e');
    const r = rng(6145); for (let i = 0; i < 26; i++) { const x = r() * 1220 - 10; s += farTree(x, fieldTop + 4, 14 + r() * 10, ['#5f8a3e', '#4f7a34'][i % 2]); } }
  s += stubble614();
  // the swales, grassed over, a thread of water in each; then the wheat
  // (tap the wheat: a wave of wind runs across it)
  s += g(`translate(0,${FIELD614.dy}) scale(1,${FIELD614.k})`, swales614());
  s += `<g data-tap="wheat614" data-px="900" data-py="420">${rct(-10, 330, 1220, 330, 'transparent', 0, 'none')}${wheat614()}<g class="sheen614">${rct(-200, 320, 260, 360, 'url(#sheen614)', 0, 'none')}</g></g>`;
  s += `<linearGradient id="sheen614" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d8" stop-opacity="0"/><stop offset=".5" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient>`;
  s += bushes614();
  s += family614();
  s += fore614();
  s += market614();
  return s;
}
// The robin on the leader of the young fir at the front.
const ROBIN614 = (() => { const [x, gy, h] = ROBINFIR614; return [x, Math.round(gy - h * 1.02 - 22 * .9 + 4), .9, false]; })();
function tapMill614(c) {
  if (c.el.classList.contains('whirl614')) return;
  c.once(c.el, 'whirl614', 3000);
  const d = c.el.dataset;
  c.pop(+d.px, +d.py, 'whoosh!', 28);
  c.pop(+d.sx, +d.sy, 'rasp, rasp', 24, 900);
}
function tapWheat614(c) {
  if (c.el.classList.contains('wave614')) return;
  c.once(c.el, 'wave614', 2600);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'whisper…', 26, 300);
}
function tapInset614(c) {
  if (c.el.classList.contains('pay614')) return;
  c.once(c.el, 'pay614', 3000);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'a fair price!', 26, 900);
}

/* ---------- page 15: the robbers at work, and reading ---------- */
// The turnip farm at midday, the summer after: the cottage and the
// henhouse by the hedge, the mountain green behind, and in front a new
// post-and-rail fence going up along the turnip patch. The tall robber
// holds the new top rail against its post while the short one hammers in
// the nail; behind them, rows of young turnips. The turnip farmer comes
// across with their lunch in a basket, wide awake now, his sleepy dog
// flat out behind him. Both robbers wear new hats: the same shapes as the
// ones they lost at the bridge (the tall one's floppy hat, the short one's
// huge dark one), but clean and new, with no patch. A round inset: the
// evening, under a big tree, the tall one reading aloud and the short one
// following the line with his finger.

// The tall robber's new hat: the shape of his old floppy one, fresh green,
// with no patch, and a band. Its brim centred on (0, 0), as floppyHat's.
function newFloppyHat615(r) {
  return pth(`M${f(-r * 1.05)} 0 C${f(-r * .9)} ${f(-r * 1.2)} ${f(-r * .5)} ${f(-r * 2.1)} ${f(r * .1)} ${f(-r * 2.3)} C${f(r * .7)} ${f(-r * 2.5)} ${f(r * 1.5)} ${f(-r * 2.1)} ${f(r * 1.8)} ${f(-r * 1.5)} C${f(r * 1.6)} ${f(-r * 1.6)} ${f(r * 1.1)} ${f(-r * 1.8)} ${f(r * .7)} ${f(-r * 1.6)} C${f(r * .9)} ${f(-r * 1.0)} ${f(r * 1.0)} ${f(-r * .5)} ${f(r * 1.05)} 0 Q0 ${f(r * .2)} ${f(-r * 1.05)} 0Z`, '#6f8a42', 2.4) +
    pth(`M${f(-r * .7)} ${f(-r * 1.2)} Q${f(-r * .2)} ${f(-r * 1.5)} ${f(r * .4)} ${f(-r * 1.4)}`, 'none', 1.4, '#4e6a2c') +
    pth(`M${f(-r * 1.0)} ${f(-r * .3)} Q0 ${f(-r * .12)} ${f(r * 1.0)} ${f(-r * .3)}`, 'none', r * .2, '#c9a24a') +
    ell(0, 0, r * 1.38, r * .26, '#5e7838', 2.2);
}
// The short robber's new hat: his old huge dark one, new. Drawn on a head
// of radius r whose middle is at (0, 0), as bigHatHead draws it.
function newBigHat615(r) {
  const hat = pth(`M${f(-r * .96)} 0 C${f(-r * 1.0)} ${f(-r * 1.3)} ${f(r * 1.0)} ${f(-r * 1.3)} ${f(r * .96)} 0Z`, '#4a4038', 2.4) +
    pth(`M${f(-r * .5)} ${f(-r * .8)} Q${f(-r * .2)} ${f(-r * 1.0)} ${f(r * .2)} ${f(-r * .95)}`, 'none', r * .1, 'rgba(255,255,255,.25)') +
    pth(`M${f(-r * .96)} ${f(-r * .06)} Q0 ${f(r * .1)} ${f(r * .96)} ${f(-r * .06)} L${f(r * .94)} ${f(-r * .3)} Q0 ${f(-r * .16)} ${f(-r * .94)} ${f(-r * .3)}Z`, '#b0503a', 1.4) +
    pth(`M${f(-r * 2.0)} ${f(r * .06)} C${f(-r * 1.6)} ${f(-r * .34)} ${f(r * 1.6)} ${f(-r * .34)} ${f(r * 2.0)} ${f(r * .06)} C${f(r * 1.6)} ${f(r * .4)} ${f(-r * 1.6)} ${f(r * .4)} ${f(-r * 2.0)} ${f(r * .06)}Z`, '#564c42', 2.4) +
    pth(`M${f(-r * 1.5)} ${f(r * .2)} Q0 ${f(r * .4)} ${f(r * 1.5)} ${f(r * .2)}`, 'none', 1.2, '#2a2622');
  return g(`translate(0,${f(-r * .5)})`, hat);
}
const ROBBER_TALL_HAT615 = Object.assign({}, ROBBER_TALL_BARE, { more: (cx, cy, r) => tallRobberFace(cx, cy, r) + g(`translate(${f(cx)},${f(cy - r * .62)})`, newFloppyHat615(r)) });
const ROBBER_SHORT_HAT615 = Object.assign({}, ROBBER_SHORT_BARE, { more: (cx, cy, r) => g(`translate(${f(cx)},${f(cy)})`, newBigHat615(r)) });
// A hammer, held at (0, 0) by its handle, its head at the top.
function hammer615() {
  return ln(0, 14, 0, -46, INK, 7) + ln(0, 14, 0, -46, '#b0844f', 4) + rct(-16, -58, 32, 13, '#6d777e', 2.2, INK, { rx: 2 }) + ln(-12, -54, 10, -54, '#a8b0b6', 1.4);
}
// The arm reaching up to the hat's brim, to tip it; and the tall robber's
// hands holding the rail at his side.
EXTRA_POSES.tip615 = ({ side, H, r, headCY }) => [[side * H * .16, headCY + H * .2], [side * r * 1.5, headCY - r * .5]];
EXTRA_POSES.rail615 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .16], [sx + side * H * .09, sy + H * .3]];
// The fence: posts along the ground at FENCE615.gy, two rails, the top
// one between the last two posts the new one being nailed on.
const FENCE615 = { gy: 700, posts: [40, 210, 380, 560, 740], top: 150, low: 82 };
const TALL615 = [800, 690, .95], SHORT615 = [628, 714, .95], TFARM615 = [1040, 744, .98], DOG615 = [930, 772, .62];
const INSET615 = { x: 178, y: 172, R: 120 };
function post615(x, gy, h) {
  return rct(x - 9, gy - h - 6, 18, h + 6, '#a07a4a', 2.2, INK) + pth(`M${x - 9} ${gy - h - 6} L${x} ${gy - h - 14} L${x + 9} ${gy - h - 6}Z`, '#8a6038', 2, INK) + ln(x - 3, gy - h + 4, x - 3, gy - 6, '#7a5a34', 1.2);
}
function rail615(x0, x1, y, col = '#c09a64') {
  return rct(x0, y - 7, x1 - x0, 14, col, 2.2, INK, { rx: 3 }) + ln(x0 + 6, y - 1, x1 - 6, y - 2, '#9a7848', 1.2);
}
// The lunch basket: a loaf, a jug, a pot with its lid, under a checked
// cloth; steam rises from the pot when it is tapped. Its foot at (0, 0).
function lunchBasket615() {
  let s = pth('M-42 -34 Q0 -88 42 -34', 'none', 5, '#8a5a2e') + pth('M-42 -34 Q0 -88 42 -34', 'none', 2.4, '#b8844a');
  s += ell(-14, -40, 18, 11, '#c98a3a', 2, INK) + pth('M-26 -42 q6 -4 10 0 M-14 -46 q6 -4 10 0', 'none', 1.4, '#8a5a22');
  s += rct(10, -58, 20, 26, '#d9d0bc', 2, INK, { rx: 6 }) + pth('M30 -52 q8 2 0 12', 'none', 2.2, INK);
  s += pth('M-40 -36 L40 -36 L34 0 L-34 0Z', '#c9a064', 2.4, INK);
  for (let i = 0; i < 4; i++) s += ln(-38 + i * 1.5, -28 + i * 8, 38 - i * 1.5, -28 + i * 8, '#8a6a3a', 1.2);
  s += pth('M-44 -38 L44 -38 L40 -28 L-40 -28Z', '#f4ecd8', 1.8, INK) + pth('M-34 -38 v10 M-20 -38 v10 M-6 -38 v10 M8 -38 v10 M22 -38 v10 M36 -38 v10', 'none', 3, '#c8392f', { opacity: .7 });
  return s;
}
function steam615() {
  // (from the pot, curling away to the right; a grey edge so that it shows
  // against his white shirt)
  return [[16, 0], [24, 300], [20, 600]].map(([dx, d]) => {
    const w = `M${dx} -62 C${dx - 6} -76 ${dx + 14} -86 ${dx + 12} -100 C${dx + 8} -112 ${dx + 26} -120 ${dx + 26} -132`;
    return `<g class="steam615" style="animation-delay:${d}ms">${pth(w, 'none', 7, 'rgba(120,130,140,.45)', { 'stroke-linecap': 'round' }) + pth(w, 'none', 4, 'rgba(255,255,255,.95)', { 'stroke-linecap': 'round' })}</g>`;
  }).join('');
}
// The evening under the big tree, in its round inset: the two of them on
// a log, the tall one reading aloud, the short one's finger on the line.
function reading615() {
  const I = INSET615;
  let inner = `<linearGradient id="dusk615" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9a25a"/><stop offset=".6" stop-color="#f6d08a"/><stop offset="1" stop-color="#f8e2b0"/></linearGradient>`;
  inner += rct(I.x - I.R, I.y - I.R, I.R * 2, I.R * 2, 'url(#dusk615)', 0, 'none') + circ(I.x - 60, I.y + 14, 26, '#fbe7a6', 0, 'none');
  inner += pth(`M${I.x - I.R} ${I.y + 40} Q${I.x} ${I.y + 26} ${I.x + I.R} ${I.y + 36} L${I.x + I.R} ${I.y + I.R} L${I.x - I.R} ${I.y + I.R}Z`, '#8aa04e', 1.6, '#5f7a34');
  // the big tree over them
  inner += g(`translate(${I.x + 64},${I.y + 70})`, leafyTree(0, 0, 230, 615, 'summer'));
  // the log, and the two of them on it
  const K = .36, gy = I.y + 96, lx = I.x + 6;
  let pair = rct(-150, -58, 300, 50, '#8a6038', 2.4, INK, { rx: 22 }) + ell(150, -33, 14, 25, '#c9a064', 2, INK);
  const [bL, bR] = [armAt6(ROBBER_TALL_HAT615, 'book', -1)[1], armAt6(ROBBER_TALL_HAT615, 'book', 1)[1]];
  const G = poseGeo6(ROBBER_TALL_HAT615), lift = -58 - G.waistY;
  const book = g(`translate(${f((bL[0] + bR[0]) / 2)},${f((bL[1] + bR[1]) / 2 - 18)})`, openBook(44, '#2b4a8b'));
  pair += g('translate(64,0)', seated(ROBBER_TALL_HAT615, { arms: { L: 'book', R: 'book' }, between: book, face: { eyes: 'open', mouth: 'O', look: -1 } }, 58));
  pair += g('translate(-62,0)', seated(ROBBER_SHORT_HAT615, { arms: { L: 'hip', R: 'point' }, face: { eyes: 'open', mouth: 'smile', look: 1 } }, 58));
  inner += g(`translate(${lx},${gy}) scale(${K})`, pair);
  let s = `<clipPath id="inset615"><circle cx="${I.x}" cy="${I.y}" r="${I.R}"/></clipPath><g clip-path="url(#inset615)">${inner}</g>`;
  s += circ(I.x, I.y, I.R + 7, 'none', 14, GOLD) + circ(I.x, I.y, I.R, 'none', 2, SEPIA) + circ(I.x, I.y, I.R + 14, 'none', 2, SEPIA);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; s += circ(I.x + Math.cos(a) * (I.R + 7), I.y + Math.sin(a) * (I.R + 7), 3.4, i % 2 ? '#9e2b2f' : '#2b4a8b', 1); }
  const head = [lx + 64 * K, gy + (lift + G.headCY) * K];
  return `<g data-tap="read615" data-px="${f(head[0] + 10)}" data-py="${f(head[1] - 40)}">${s}</g>`;
}
function p6Page15() {
  let s = `<linearGradient id="sky615" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8dc"/><stop offset=".7" stop-color="#cfe4f2"/><stop offset="1" stop-color="#eef4e4"/></linearGradient>`;
  s += rct(-10, -10, 1220, 480, 'url(#sky615)', 0, 'none') + cloud(560, 90, 110) + cloud(960, 64, 90);
  // the mountain, green with its young trees, behind the far hills
  s += mountain6('saplings', { season: 'summer', cx: 820, by: 430, w: 760 });
  s += pth('M-10 420 C200 400 400 414 600 420 C800 426 1000 410 1210 418 L1210 480 L-10 480Z', '#9fbf72', 1.6, '#6f8e48');
  s += pth('M-10 446 C300 438 800 444 1210 436 L1210 820 L-10 820Z', '#b2cf7c', 2, '#7f9e52');
  // the hedge, the henhouse and the cottage
  s += farmHedge(380, 1230, 476, 52, 615);
  s += g('translate(872,486) scale(.8)', henHouse());
  s += g('translate(1080,488) scale(.86)', turnipCottage());
  // the turnip patch: rows of young turnips behind the fence
  s += pth('M-10 490 C300 484 700 488 1210 486 L1210 700 L-10 700Z', '#7a5030', 2.2, '#4f331c');
  s += turnipRow(508, .24, 6151) + turnipRow(542, .3, 6152) + turnipRow(584, .37, 6153) + turnipRow(634, .45, 6154);
  s += pth('M-10 690 C300 684 700 690 1210 684 L1210 820 L-10 820Z', '#a9c873', 2, '#7f9e52');
  { const r = rng(6155); let d = ''; for (let i = 0; i < 160; i++) { const x = r() * 1220 - 10, y = 694 + r() * 120, h = 8 + (y - 690) * .1; d += `M${f(x - h * .3)} ${f(y)}l${f(h * .1)} ${f(-h)}M${f(x)} ${f(y)}l${f(h * .2)} ${f(-h * 1.1)}M${f(x + h * .3)} ${f(y)}l${f(h * .3)} ${f(-h * .8)}`; } s += pth(d, 'none', 2, '#6e9a3a', { 'stroke-linecap': 'round' }); }
  // the tall robber, just behind the fence, holding the new rail to its post
  const F = FENCE615, P = F.posts;
  { const [x, gy, k] = TALL615;
    s += ell(x, gy + 2, 60 * k, 8 * k, 'rgba(40,50,20,.22)', 0, 'none');
    s += g(`translate(${x},${gy}) scale(${k})`, person(ROBBER_TALL_HAT615, { arms: { L: 'rail615', R: 'hip' }, face: { eyes: 'open', mouth: 'smile', look: -1 } })); }
  // the fence: the posts, the rails, the new top rail held up at its end
  for (let i = 0; i < P.length - 1; i++) s += rail615(P[i] - 6, P[i + 1] + 6, F.gy - F.low);
  for (let i = 0; i < P.length - 2; i++) s += rail615(P[i] - 6, P[i + 1] + 6, F.gy - F.top);
  for (const x of P) s += post615(x, F.gy, F.top + 14);
  s += rail615(P[3] - 6, P[4] + 10, F.gy - F.top, '#dcbc84');
  // the tall robber's hand over the rail's end
  { const [x, gy, k] = TALL615, h = armAt6(ROBBER_TALL_HAT615, 'rail615', -1)[1]; s += circ(x + h[0] * k, gy + h[1] * k, ROBBER_TALL_HAT615.H * .06 * .62 * k, ROBBER_TALL_HAT615.skin, 2.2); }
  // the short robber, hammering in the nail (tap him: he tips his new hat,
  // and it stays on)
  { const [x, gy, k] = SHORT615, sp = ROBBER_SHORT_BARE, G = poseGeo6(sp);
    const work = person(sp, { arms: { L: 'hammer', R: 'hip' }, held: { L: g('rotate(-30)', hammer615()) }, face: { eyes: 'open', mouth: 'grin', look: -1 } });
    const tip = person(sp, { arms: { L: 'down', R: 'tip615' }, held: { L: g('rotate(-10)', hammer615()) }, face: { eyes: 'open', mouth: 'grin', look: 0 } });
    const hat = `<g class="hat615" style="transform-origin:${f(G.r * 1.8)}px ${f(G.headCY - G.r * .5)}px">${g(`translate(0,${f(G.headCY)})`, newBigHat615(G.r))}</g>`;
    const art = `<g class="work615">${work}</g><g class="tip615">${tip}</g>${hat}`;
    s += ell(x, gy + 2, 50 * k, 7 * k, 'rgba(40,50,20,.22)', 0, 'none');
    s += `<g data-tap="hat615" data-px="${f(x)}" data-py="${f(gy + (G.headCY - G.r * 2.4) * k)}">${rct(x - 50 * k, gy - sp.H * k * 1.08, 110 * k, sp.H * k * 1.1, 'transparent', 0, 'none')}${g(`translate(${x},${gy}) scale(${k})`, art)}</g>`; }
  // the turnip farmer's dog, flat out asleep, and the farmer with lunch
  { const [x, gy, k] = DOG615; s += g(`translate(${x},${gy}) scale(${k})`, sleepyDog()); }
  { const [x, gy, k] = TFARM615, sp = TURNIP_FARMER;
    const [hL, hR] = [armAt6(sp, 'carry', -1)[1], armAt6(sp, 'carry', 1)[1]], bx = (hL[0] + hR[0]) / 2, by = (hL[1] + hR[1]) / 2 + 40;
    s += ell(x, gy + 2, 56 * k, 8 * k, 'rgba(40,50,20,.22)', 0, 'none');
    const man = worker6(sp, { arms: { L: 'carry', R: 'carry' }, face: { eyes: 'open', brows: 'normal', mouth: 'grin', look: -1 }, tool: () => g(`translate(${f(bx)},${f(by)})`, lunchBasket615()) });
    s += `<g data-tap="lunch615" data-px="${f(x + bx * k)}" data-py="${f(gy + (by - 150) * k)}">${g(`translate(${x},${gy}) scale(${k})`, man + g(`translate(${f(bx)},${f(by)})`, steam615()))}</g>`; }
  s += reading615();
  return s;
}
// The robin on the finished top rail, between the second and third posts.
const ROBIN615 = [300, FENCE615.gy - FENCE615.top - 7 - Math.round(22 * .9) + 3, .9, false];
function tapHat615(c) {
  if (c.el.classList.contains('tipping615')) return;
  c.once(c.el, 'tipping615', 2400);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'Good day!', 28, 400);
}
function tapLunch615(c) {
  if (c.el.classList.contains('lunching615')) return;
  c.once(c.el, 'lunching615', 2800);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'lunch!', 28, 600);
}
function tapRead615(c) {
  if (c.el.classList.contains('reading615')) return;
  c.once(c.el, 'reading615', 2600);
  const x = +c.el.dataset.px, y = +c.el.dataset.py;
  c.pop(x - 56, y + 6, 'h…', 24, 0);
  c.pop(x, y - 6, 'a…', 24, 500);
  c.pop(x + 56, y + 6, 't…', 24, 1000);
  c.pop(x, y - 58, 'hat!', 30, 1600);
}
