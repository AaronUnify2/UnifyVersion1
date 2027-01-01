/* =====================================================================
   PAGE 14 · will it work? The swales are dug, and here comes the rain
   ===================================================================== */

/* The hillside, close to. Three long ditches lie right across it, each as
   level as a tabletop, each with its bank on the downhill side. Water always
   lies level, so it is drawn with a flat top, and rises in the ditch.
   rim: the ditch's far edge; crest: the top of its bank; toe: the bank's
   foot; spill: where the bank is a little lower, so that a ditch that is full
   tips its water gently into the next one down. */
const SWALES_N14 = [
  { rim: 332, crest: 364, toe: 396, spill: 566 },
  { rim: 446, crest: 488, toe: 530, spill: 176 },
  { rim: 584, crest: 644, toe: 706, spill: null }
];
const WATER_N14 = { deep: '#5f97c2', body: '#82b6da', light: '#b9dcf0', white: '#f6fbff' };
const rimN14 = (w, x) => w.rim + 2.2 * Math.sin(x / 70 + w.rim);
const crestN14 = (w, x) => w.crest + 2.6 * Math.sin(x / 84 + w.rim) + (w.spill ? (w.crest - w.rim) * .46 * Math.exp(-(((x - w.spill) / 30) ** 4)) : 0);
function edgeN14(fn, x0 = -20, x1 = 1220, step = 12) {
  const p = []; for (let x = x0; x <= x1; x += step) p.push(`${x} ${f(fn(x))}`); return p;
}
// A sheet of water for ditch w, wider than the picture, with a round nose in
// front (dir 1: it runs from left to right, -1: from right to left).
function waterSheetN14(w, dir) {
  const W = WATER_N14, h = w.crest - w.rim, y = w.rim + 3, b = w.crest + h * .7, N = 210;
  let s = pth(`M-1400 ${y} H1260 C${1260 + N * .5} ${y} ${1260 + N * .8} ${f(y + h * .5)} ${1260 + N} ${b} H-1400Z`, W.body, 2.4, '#3f6f96');
  s += pth(`M-1400 ${f(y + h * .1)} H1250 C${1250 + N * .4} ${f(y + h * .1)} ${1250 + N * .6} ${f(y + h * .3)} ${1250 + N * .74} ${f(y + h * .56)} H-1400Z`, W.light, 0, 'none', { opacity: .8 });
  for (let i = 0; i < 5; i++) s += circ(1268 + N * (.3 + i * .15), y + h * (.14 + i * .2), h * (.2 - i * .012), W.white, 1.4, '#7fa9c6');
  // long bright streaks, that run along while the water runs
  for (const [q, sw, dash] of [[.3, .1, '90 40 30 70'], [.56, .075, '50 60 120 50'], [.84, .09, '70 90 34 40']]) s += pth(`M-1390 ${f(y + h * q)} H1300`, 'none', h * sw, W.white, { 'stroke-dasharray': dash, class: 'streakN14' });
  return dir > 0 ? s : g('translate(1200,0) scale(-1,1)', s);
}
// The dug ditch: its far wall, dark, with the marks of the spades in it; and
// its water, which only shows inside the ditch.
function ditchN14(j) {
  const w = SWALES_N14[j], h = w.crest - w.rim, r = rng(1400 + j), dir = j === 1 ? -1 : 1;
  const hole = `M${edgeN14(x => rimN14(w, x)).join(' L')} L${edgeN14(x => crestN14(w, x) + 3).reverse().join(' L')}Z`;
  let s = pth(hole, '#573820', 3, MUD4.edge), marks = '';
  for (let x = 6; x < 1210; x += 19 + r() * 20) marks += `M${f(x)} ${f(rimN14(w, x) + 4)} l${f(-3 + r() * 6)} ${f(h * (.3 + r() * .32))}`;
  s += pth(marks, 'none', 2, '#7d5735') + pth(`M${edgeN14(x => rimN14(w, x) + 1).join(' L')}`, 'none', 3.4, '#b48b5a');
  return s + `<clipPath id="holeN14${j}"><path d="${hole}"/></clipPath><g clip-path="url(#holeN14${j})"><g class="riseN14 rise${j}N14" style="--d:${f(h * 1.5 + 8)}px"><g class="run${j}N14">${waterSheetN14(w, dir)}</g></g></g>`;
}
// Its bank: the soil that came out of it, patted down.
function bankN14(j) {
  const w = SWALES_N14[j], h = w.toe - w.crest, r = rng(1410 + j);
  const toe = x => w.toe + 4 * Math.sin(x / 46 + j * 2) + 2 * Math.sin(x / 19);
  let s = pth(`M${edgeN14(x => crestN14(w, x)).join(' L')} L${edgeN14(toe).reverse().join(' L')}Z`, '#b98f5e', 3, MUD4.edge);
  s += pth(`M${edgeN14(x => crestN14(w, x) + h * .2).join(' L')}`, 'none', h * .2, '#d3ad7a');
  let d = '', lumps = '';
  for (let x = 4; x < 1200; x += 30 + r() * 34) d += `M${f(x)} ${f(w.crest + h * (.46 + r() * .3))} q${f(8 + h * .1)} ${f(h * .12)} ${f(18 + h * .2)} 0`;
  for (let x = 20; x < 1200; x += 60 + r() * 60) lumps += ell(x, w.crest + h * (.5 + r() * .36), 3 + h * .06, 2 + h * .035, '#9a7246', 1.2, MUD4.edge);
  return s + pth(d, 'none', 2, '#8d673e') + lumps;
}
// Water running down a groove: it comes in at the top, and its tail runs out
// at the bottom. d: the groove's shape; y0, y1: its top and bottom; lines: the
// streaks in it.
function runnelN14(id, d, y0, y1, lines, cls) {
  const W = WATER_N14;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><g class="pourdownN14 ${cls}" style="--h:${Math.round(y1 - y0 + 30)}px">` +
    pth(d, W.body, 0, 'none') + lines.map(([p, sw], i) => pth(p, 'none', sw, i % 2 ? W.white : W.light, { 'stroke-dasharray': '34 16 12 20', class: 'fallN14' })).join('') + pth(d, 'none', 4, '#3f6f96') + '</g></g>';
}
// The gullies on the bare mountain: a big one and four small ones.
const GULLIES_N14 = [
  [[[372, 128], [318, 166], [350, 210], [262, 262], [244, 346]], 12, 62],
  [[[96, 142], [118, 190], [70, 240], [64, 342]], 5, 18],
  [[[560, 126], [520, 180], [556, 240], [500, 338]], 5, 22],
  [[[760, 132], [800, 190], [746, 250], [770, 338]], 5, 20],
  [[[1010, 146], [980, 200], [1030, 260], [1006, 340]], 5, 18]
];
// Where the bank is lower: a shallow groove from ditch j down to the next,
// with a few flat stones beside it.
function spillN14(j) {
  const w = SWALES_N14[j], n = SWALES_N14[j + 1], x = w.spill, y0 = w.crest + (w.crest - w.rim) * .4, y1 = n.rim + (n.crest - n.rim) * .46, q = 26 + j * 8, k = j ? 1 : -1;
  const d = `M${x - q} ${f(y0 - 4)} C${x - q} ${f(y0 + 34)} ${x - q * 1.2 + k * 10} ${f(y1 - 44)} ${x - q * 1.2 + k * 8} ${f(y1)} Q${x + k * 8} ${f(y1 + 10)} ${x + q * 1.2 + k * 8} ${f(y1)} C${x + q * 1.2 + k * 10} ${f(y1 - 44)} ${x + q} ${f(y0 + 34)} ${x + q} ${f(y0 - 4)} Q${x} ${f(y0 + 5)} ${x - q} ${f(y0 - 4)}Z`;
  const line = u => `M${f(x + u * q)} ${f(y0 - 6)} C${f(x + u * q)} ${f(y0 + 34)} ${f(x + u * q * 1.2 + k * 10)} ${f(y1 - 44)} ${f(x + u * q * 1.2 + k * 8)} ${f(y1 + 8)}`;
  let s = pth(d, '#7b5532', 2.6, MUD4.edge) + pth(line(-.5) + line(.1) + line(.6), 'none', 2, '#5f4126', { opacity: .7 });
  s += runnelN14('spillN14' + j, d, y0, y1, [[line(-.62), q * .36], [line(-.2), q * .22], [line(.24), q * .36], [line(.66), q * .2]], 'spill' + j + 'N14');
  for (const [dx, dy, a, b] of [[-q - 9, 4, 12, 8], [q + 10, 6, 13, 8], [-q - 14, 22, 9, 6], [q + 15, 25, 10, 6]]) s += ell(x + dx, y0 + dy, a, b, '#a9a79c', 2, '#55534a') + ell(x + dx - 2, y0 + dy - 2, a * .5, b * .36, '#cbc9be', 0, 'none');
  // where it lands, white
  return s + `<g class="foamN14 foam${j + 1}N14">${foamN14(x + k * 8, y1, q * 1.5)}</g>`;
}
function foamN14(x, y, w) {
  let s = '';
  for (const [u, v, r] of [[-.9, .1, .2], [-.5, .2, .27], [0, .26, .31], [.5, .2, .26], [.92, .08, .19]]) s += circ(x + u * w, y + v * w * .5, r * w, '#ffffff', 2, '#8db4cd');
  return `<g class="froth1N14">${s}</g>` + `<g class="froth2N14">${[[-.7, -.5, 5], [-.2, -.9, 6], [.35, -.7, 5], [.8, -.4, 4]].map(([u, v, r]) => circ(x + u * w, y + v * w * .6, r, WATER_N14.light, 1.6, '#4f83aa')).join('')}</g>`;
}
// One tiny umbrella: the princess's parasol, all frills. Its handle is held
// at 0,0; its top is 150 up.
function parasolN14() {
  const P = ['#e88fa6', '#fbeef0'];
  let s = ln(0, 34, 0, -138, INK, 8) + ln(0, 34, 0, -138, '#c9a04b', 4.6) + pth('M0 34 q0 14 12 12', 'none', 8, INK) + pth('M0 34 q0 14 12 12', 'none', 4.6, '#c9a04b');
  const rib = [-92, -56, -19, 19, 56, 92];
  for (let i = 0; i < 5; i++) { const a = rib[i], b = rib[i + 1]; s += pth(`M0 -142 C${f(a * .5)} -140 ${f(a * .96)} -114 ${a} -76 Q${f((a + b) / 2)} -86 ${b} -76 C${f(b * .96)} -114 ${f(b * .5)} -140 0 -142Z`, P[i % 2], 2.4); }
  for (let i = 0; i < 10; i++) { const x = -83 + i * 18.4; s += circ(x, -73 - 4 * Math.sin((i % 2) * 3.1), 10, '#ffffff', 1.8, '#a8596d'); }
  return s + circ(0, -146, 6, GOLD, 2);
}
// Two little fingers, crossed for luck, on top of a hand at 0,0.
const LUCK_N14 = limb('M-3 -4 L3 -19', 5.4, PRINCE.skin) + limb('M4 -4 L-3 -19', 5.4, PRINCE.skin);
EXTRA_POSES.aloftN14 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .05], [sx + side * H * .07, sy - H * .1]];
EXTRA_POSES.joinN14 = ({ sx, sy, side, H }) => [[sx + side * H * .05, sy + H * .12], [sx + side * H * .05, sy - H * .02]];
EXTRA_POSES.luckN14 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .12], [sx + side * H * .09, sy - H * .03]];

// Everybody, squashed under it, looking at the top ditch: nobody knows yet.
// dance: the same seven, dancing in the rain.
function crowdN14(dance) {
  const at = (sp, x, y, k, o, i) => {
    const mid = 905, dx = Math.round((mid - x) * .13);
    return ell(x, y + 2, sp.H * .16 * k, 7, 'rgba(40,24,10,.35)', 0, 'none') + `<g transform="translate(${x},${y})"><g class="${dance ? 'danceN14' : 'huddleN14'}" style="--dx:${dx}px;animation-delay:${dance ? -i * 130 : i * 40}ms">${g(`scale(${k})`, fineLines(person(sp, o), .9))}</g></g>`;
  };
  const K = 1.4;
  if (dance) {
    const J = { eyes: 'closed', brows: 'normal', mouth: 'grin' }, W = { eyes: 'open', brows: 'normal', mouth: 'talk' };
    return at(FIELD_FARMER, 640, 758, K, { arms: { L: 'up', R: 'up' }, legs: 'stride', face: W }, 0) + at(FIELD_WIFE, 760, 760, K, { arms: { L: 'hip', R: 'up' }, face: J }, 1) +
      at(KING, 1074, 760, K, { arms: { L: 'up', R: 'up' }, face: W }, 2) +
      at(PRINCE, 858, 780, 1.44, { arms: { L: 'hip', R: 'joinN14' }, legs: 'hop', face: J }, 3) + at(PRINCESS, 968, 780, 1.44, { arms: { L: 'joinN14', R: 'up' }, face: W }, 4) +
      at(FIELD_BOY, 708, 792, 1.5, { arms: { L: 'up', R: 'up' }, legs: 'hop', face: W }, 5) + at(FIELD_GIRL, 1126, 792, 1.42, { arms: { L: 'wave', R: 'up' }, face: J }, 6);
  }
  const A = (o = {}) => Object.assign({ eyes: 'open', look: -1, brows: 'worried', mouth: 'small' }, o), gasp = { eyes: 'wide', brows: 'shock', mouth: 'O' };
  const [, h] = armAt(KING, 'aloftN14', 1);
  let s = at(FIELD_FARMER, 776, 758, K, { arms: { L: 'tie', R: 'tie' }, face: A({ mouth: 'flat' }), altFace: gasp, tilt: 4 }, 0);
  s += at(FIELD_WIFE, 1046, 760, K, { arms: { L: 'clap', R: 'clap' }, face: A(), altFace: gasp, tilt: -5 }, 1);
  // the king has the parasol, and most of the dry place too
  s += at(KING, 902, 762, K, { arms: { L: 'heart', R: 'aloftN14' }, held: { R: g('scale(1)', parasolN14()) }, face: A({ mouth: 'flat' }), altFace: gasp }, 2);
  s += at(FIELD_GIRL, 706, 788, 1.42, { arms: { L: 'down', R: 'hold' }, face: A(), altFace: gasp, tilt: 3 }, 3);
  s += at(PRINCE, 834, 782, 1.44, { arms: { L: 'luckN14', R: 'heart' }, held: { L: LUCK_N14 }, face: A(), altFace: gasp }, 4);
  s += at(PRINCESS, 962, 782, 1.44, { arms: { L: 'hold', R: 'hold' }, face: A(), altFace: gasp }, 5);
  s += at(FIELD_BOY, 1072, 792, 1.5, { arms: { L: 'whisper', R: 'whisper' }, face: A({ mouth: 'O' }), altFace: gasp, tilt: -4 }, 6);
  return s;
}
// A little green shoot, with two leaves, its foot at 0,0.
function shootN14() {
  return limb('M0 4 C-2 -8 2 -16 0 -30', 4.4, '#6fae3f') + pth('M0 -28 C-6 -46 -26 -48 -34 -40 C-26 -26 -10 -22 0 -28Z', '#86c650', 2.4, '#33561f') + pth('M0 -28 C6 -48 26 -52 36 -44 C28 -28 12 -22 0 -28Z', '#9bd662', 2.4, '#33561f') + pth('M-6 -31 Q-16 -38 -26 -38 M7 -32 Q18 -40 28 -42', 'none', 1.6, '#4d7d2c');
}
// Where the shoots come up, one more for every rain: the first is just where
// the last drop wobbled.
const SHOOTS_N14 = [[388, 772], [244, 766], [520, 770], [104, 772], [318, 764], [452, 764], [176, 774]];
const LIP_N14 = 388;

/* ---------- page 14 ---------- */
// Page 14: When the next rain came, the swales caught the water, and it
// soaked slowly into the ground instead of washing the field away. The ditches
// are dug and quite empty, and the first drops are falling. Nobody knows yet
// whether it will work. All seven of them are squashed under one tiny frilly
// parasol, looking up at the mountain. Tap the cloud, the mountain or the
// ditches: the rain pours, the water rushes down the mountain, the first ditch
// catches it, fills, and tips over gently into the second, and the second into
// the third. The very last drop wobbles on the edge of the bank, over the
// seeds, and stays. Everybody dances; the water soaks away into the ground;
// and a green shoot comes up. Tap the people: budge up!
function pageN14() {
  let s = greySky4('skyN14', 1, 240);
  // the bare mountain, with the gullies the water always comes down
  const top = x => 138 - 20 * Math.sin(Math.max(0, Math.min(1, (x + 30) / 1260)) * Math.PI) + 5 * Math.sin(x / 62);
  s += `<g data-tap="rainN14" data-px="330" data-py="210">`;
  s += pth(`M-10 ${f(top(0))} ` + Array.from({ length: 51 }, (_, i) => `L${i * 24} ${f(top(i * 24))}`).join(' ') + ' L1220 420 L-10 420Z', '#c9ab78', 2, '#7c5f36');
  const near = (x, y) => GULLIES_N14.some(([p, , b]) => alongCurve(p, 20).some(([u, v]) => Math.abs(u - x) < b * .62 + 9 && Math.abs(v - y) < 16));
  s += stumpRows4(top, (x, y) => y < 322 && !near(x, y), 4164);
  s += channels4(GULLIES_N14, { shine: 1.4, col: '#7d5f3e', shineCol: '#a98a5e' });
  GULLIES_N14.forEach(([p, a, b], i) => {
    const c = alongCurve(p, 22), side = u => smooth(c.map(([x, y, t, q]) => [x - Math.sin(t) * (a + (b - a) * q) * u, y + Math.cos(t) * (a + (b - a) * q) * u * .6]));
    s += runnelN14('gullyN14' + i, channelShape4(p, a * 1.1, b * 1.1, .86), p[0][1], p[p.length - 1][1], i ? [[smooth(p), b * .2]] : [[side(-.24), 12], [side(-.06), 6], [side(.12), 12], [side(.28), 6]], 'gullyN14');
  });
  // the field below it: bare, brushed earth, with the three ditches across it
  s += `<defs><linearGradient id="mudN14" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="800"><stop offset="0" stop-color="#a07844"/><stop offset="1" stop-color="#8a6237"/></linearGradient></defs>`;
  s += pth(`M${edgeN14(x => rimN14(SWALES_N14[0], x) - 3).join(' L')} L1220 810 L-20 810Z`, 'url(#mudN14)', 2.4, MUD4.edge);
  // the rows of seed between them
  const row = (y, k, x0, gap) => { const p = []; for (let x = x0; x < 1210; x += gap) p.push([x, y + 2 * Math.sin(x / 40)]); return pth(`M-20 ${y + 7 * k} Q600 ${y + 3 * k} 1220 ${y + 7 * k}`, 'none', 3.4 * k, '#6f4a29', { opacity: .7 }) + seeds4(p, k); };
  s += row(422, .8, 12, 44) + row(556, 1.05, 30, 56);
  // the damp, spreading down from each ditch as the water soaks away
  s += SWALES_N14.map((w, j) => { const y = w.toe - 6, e = j < 2 ? SWALES_N14[j + 1].rim : 806; return `<g class="dampN14 damp${j}N14"><path d="M-20 ${y} H1220 V${e - 12} ${Array.from({ length: 16 }, (_, i) => `Q${1220 - i * 78 - 39} ${e + 8} ${1220 - (i + 1) * 78} ${e - 12}`).join(' ')}Z" fill="#4a2f1a" opacity=".62"/></g>`; }).join('');
  for (let j = 0; j < 3; j++) {
    s += ditchN14(j);
    s += j ? spillN14(j - 1) : `<g class="foamN14 foam0N14">${foamN14(244, 346, 44)}${[64, 500, 770, 1006].map(x => foamN14(x, 344, 17)).join('')}</g>`;
    s += bankN14(j);
  }
  s += '</g>';
  // the last row of seed, just below the last bank
  s += row(748, 1.5, 24, 72);
  s += SHOOTS_N14.map(([x, y], i) => `<g transform="translate(${x},${y})"><g class="shootN14" data-n="${i}">${ell(0, 4, 20, 6, '#5d3d22', 1.8, MUD4.edge)}${g('scale(1.25)', shootN14())}</g></g>`).join('');
  // the brim of the last ditch, as full as it can be, and the last drop
  const w3 = SWALES_N14[2];
  s += `<g class="brimN14">${pth(`M${edgeN14(x => crestN14(w3, x) - 1).join(' L')}`, 'none', 9, '#3f6f96')}${pth(`M${edgeN14(x => crestN14(w3, x) - 2).join(' L')}`, 'none', 6, WATER_N14.light)}</g>`;
  s += `<g transform="translate(${LIP_N14},${f(crestN14(w3, LIP_N14) - 2)})"><g class="lastdropN14">${pth('M-22 -9 C-15 8 -33 20 -33 40 C-33 60 -18 72 0 72 C18 72 33 60 33 40 C33 20 15 8 22 -9Z', WATER_N14.body, 0, 'none')}${pth('M-24 -4 C-15 8 -33 20 -33 40 C-33 60 -18 72 0 72 C18 72 33 60 33 40 C33 20 15 8 24 -4', 'none', 3.4, '#2f6089')}${pth('M-20 36 C-22 48 -16 57 -8 61', 'none', 7, '#ffffff')}${circ(13, 32, 5, '#ffffff', 0, 'none')}</g></g>`;
  // a spade stuck in the bank, now that the digging is done
  s += g('translate(54,716) rotate(-7)', pth('M-15 -24 H15 V4 H-15Z', '#8d9499', 2.6) + ln(0, -126, 0, -16, INK, 9) + ln(0, -126, 0, -16, '#b0844f', 5.4) + pth('M-15 -126 h30', 'none', 10, INK) + pth('M-15 -126 h30', 'none', 6, '#b0844f') + pth('M-32 8 Q-24 -10 -8 -8 Q4 -14 16 -6 Q28 -5 32 8 Q0 16 -32 8Z', '#b98f5e', 2.2, MUD4.edge));
  // the people
  s += `<g data-tap="budgeN14" data-px="902" data-py="330">${rct(650, 300, 500, 490, 'transparent', 0, 'none')}<g class="waitingN14">${crowdN14(false)}</g></g><g class="dancingN14">${crowdN14(true)}<g transform="translate(960,240)"><g class="flyN14">${parasolN14()}</g></g></g>`;
  // the cloud, and the rain: only the first drops, till it is tapped
  s += `<g data-tap="rainN14" data-px="600" data-py="70"><g class="cloudN14">${rainCloud4(150, -6, 560, 1) + rainCloud4(1050, -8, 580, 1) + rainCloud4(600, -14, 600, 1)}</g></g>`;
  s += g('', rainfall4(4161, 46, 40, 2.6, 'drizzleN14', .75) + `<g class="heavyN14">${rainfall4(4162, 120, 78, 3.4, 'pourN14', .8)}${rainfall4(4163, 90, 56, 2.4, 'pourN14', .6)}</g>`, { 'pointer-events': 'none' });
  return s;
}

// The great rain. Every part of it is timed in 80-p14.css, from the one class.
function tapRainN14(c) {
  const pg = c.pg;
  if (pg.classList.contains('rainingN14')) return;
  const shoots = [...c.svg.querySelectorAll('.shootN14')], up = shoots.filter(x => x.classList.contains('upN14')).length;
  if (up === shoots.length) shoots.forEach(x => x.classList.remove('upN14'));
  const next = shoots[up % shoots.length], [sx, sy] = SHOOTS_N14[up % shoots.length];
  c.once(pg, 'rainingN14', 8900);
  if (reduceMotion.matches) { next.classList.add('upN14'); return; }
  c.pop(600, 130, 'here it comes…', 52);
  c.pop(390, 300, 'whoosh!', 50, 600);
  c.pop(400, 440, 'glug, glug…', 42, 1400);
  c.pop(330, 560, 'glug, glug…', 46, 2400);
  c.pop(530, 742, 'will it…?', 48, 3750);
  c.later(() => c.pop(640, 250, 'IT WORKED!', 88), 5150);
  c.later(() => c.sparks(LIP_N14, 620, 16, ['#ffffff', '#b9dcf0', GOLD], 190), 5150);
  c.later(() => c.pop(330, 690, 'soak… soak…', 44), 6200);
  c.later(() => { next.classList.add('upN14'); c.pop(sx, sy - 70, 'pop!', 46); }, 7500);
}
function tapBudgeN14(c) {
  if (c.pg.classList.contains('rainingN14')) return;
  c.once(c.el, 'budgingN14', 1700);
  c.pop(900, 280, 'budge up!', 48);
  c.pop(1090, 560, 'drip!', 34, 700);
}

/* ---------- beside page 14: the same rain on two hills ----------
   Without swales the water runs straight down and carries the seeds and the
   soil away with it. With swales every ditch is a pool, and the water sinks
   in under it. A tap makes it rain on both, and shows it happening. */
function hillN14(x, swales) {
  const w = 250, y0 = 206, y1 = 346, at4 = [34, 112, 190], C = cutHill4(x, y0, x + w, y1, 412, swales ? at4.map(u => x + u) : [], 21, 25), BLUE = '#4a6f8e';
  let s = [[30, 166], [86, 184], [146, 204], [206, 228]].map(([u, y], i) => `<g class="dropN14" style="animation-delay:${i * 130}ms">${rainDrop4(x + u, y)}</g>`).join('');
  s += pth(C.ground, SOIL4, 2.4, SEPIA) + hatchFill(C.ground, 'crossHatch', .16);
  if (swales) {
    s += C.banks.map(d => pth(d, '#b98f5e', 1.8, SEPIA)).join('');
    C.pools.forEach((d, i) => { s += `<clipPath id="poolN14${i}"><path d="${d}"/></clipPath><g clip-path="url(#poolN14${i})"><g class="poolN14" style="animation-delay:${i * 260}ms">${pth(d, '#9cc3e0', 4.4, BLUE)}</g></g>`; });
    at4.forEach((u, i) => {
      const a = C.at(x + u) + 18;
      s += `<g class="soakN14" style="animation-delay:${i * 260}ms">${[[-9, 42], [12, 48]].map(([k, l]) => { const b = Math.min(a + l, 396); return ln(x + u + k, a + 4, x + u + k, b, BLUE, 3.6, { 'stroke-dasharray': '8 5' }) + pth(`M${x + u + k - 7} ${f(b - 7)} L${x + u + k} ${f(b + 3)} L${x + u + k + 7} ${f(b - 7)}`, 'none', 3.6, BLUE); }).join('')}</g>`;
    });
    return s + seeds4([10, 84, 162, 240].map(u => [x + u, C.at(x + u) - 1]), 1.2);
  }
  const d = `M${x + 6} ${f(C.at(x + 6) - 8)} L${x + w - 26} ${f(C.at(x + w - 26) - 8)}`, a = Math.atan2(y1 - y0, w) * 180 / Math.PI;
  // everything that moves is cut off at the edges of this hill
  s += `<clipPath id="leftN14"><path d="M${x - 8} 150 H${x + w + 12} V420 H${x - 8}Z"/></clipPath><g clip-path="url(#leftN14)">`;
  s += `<g class="bandN14">${pth(d, 'none', 17, BLUE)}${pth(d, 'none', 12.4, '#9cc3e0')}${g(`translate(${x + w - 22},${f(C.at(x + w - 22) - 8)}) rotate(${f(a)})`, pth('M-8 -18 L24 0 L-8 18Z', '#9cc3e0', 2.4, BLUE))}</g>`;
  s += `<g class="sweptN14">${[34, 74, 118, 162, 200].map(u => circ(x + u, C.at(x + u) - 9, 4, '#7a5230', 1.2, SEPIA)).join('')}${seeds4([54, 96, 140, 182].map(u => [x + u, C.at(x + u) - 7]), 1.2)}</g></g>`;
  return s;
}
function vigN14() {
  let s = vigSheet('Without and With', 416, 32);
  s += `<g data-tap="hillsN14" data-px="300" data-py="150">${rct(26, 96, 548, 384, 'transparent', 0, 'none')}${ln(300, 104, 300, 470, SEPIA, 1.6, { 'stroke-dasharray': '7 7', opacity: .6 })}${hillN14(34, false)}${hillN14(316, true)}</g>`;
  return s + note(159, 442, 'without swales:', 25, 'middle') + note(159, 468, 'washed away', 25, 'middle') + note(441, 442, 'with swales:', 25, 'middle') + note(441, 468, 'it soaks in', 25, 'middle');
}
function tapHillsN14(c) {
  if (c.el.classList.contains('hillrainN14')) return;
  c.once(c.el, 'hillrainN14', 4600);
  c.pop(214, 168, 'whoosh!', 34, 1100);
  c.pop(478, 176, 'glug… soak…', 34, 2300);
}
