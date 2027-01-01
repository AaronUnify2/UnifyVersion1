/* =====================================================================
   THE TURNIP FARM · pages 2 to 7
   Everything here is drawn once and stands in the same place on every page:
   the cottage on the left, the henhouse beside it, a hedge with the road
   behind it, and the turnip patch in front.
   - turnips: pulled up, growing, and seen from above
   - the cottage, the henhouse, the hedge and the patch
   - the robbers creeping on tiptoe, with their arms full
   - page 2
   ===================================================================== */

/* ---------- turnips ---------- */
const TURNIP_P = '#9c4f92', TURNIP_W = '#f8f2e4';
// One turnip leaf, its foot at 0,0, growing straight up, about 56 long.
function turnipLeaf(col, rib = '#dfe8b8') {
  return pth('M-1.6 0 C-3 -8 -3 -14 -3 -18 C-8 -17 -11 -21 -9 -25 C-15 -27 -16 -35 -11 -38 C-13 -46 -6 -55 0 -58 C6 -55 13 -46 11 -38 C16 -35 15 -27 9 -25 C11 -21 8 -17 3 -18 C3 -14 3 -8 1.6 0Z', col, 1.8) + pth('M0 -2 C1 -20 0 -36 0 -50 M0 -28 l-6 -5 M0 -28 l6 -5 M0 -38 l-6 -5 M0 -38 l6 -5', 'none', 1.3, rib);
}
const LEAF_G = ['#4f8a3c', '#62a046', '#78b254', '#57923f', '#6ca84c'];
// A turnip pulled out of the ground. Its crown at 0,0, its root hanging down
// about 50; o.limp: the leaves flop over to the sides, as when it is carried.
function turnip(o = {}) {
  let s = '';
  for (const [a, k, c] of o.limp ? [[-96, .8, 3], [88, .86, 0], [-58, .9, 1], [52, .92, 2], [-14, .8, 4]] : [[-44, .84, 3], [42, .86, 0], [-20, 1, 1], [20, .98, 2], [0, 1.06, 4]]) s += g(`rotate(${a}) scale(${k})`, turnipLeaf(LEAF_G[c]));
  s += pth('M0 -1 C16 -3 26 8 23 22 C20 34 8 38 3 46 C1 51 -2 56 -4 60 C-3 52 -3 49 -5 45 C-10 37 -21 34 -23 21 C-25 8 -16 -3 0 -1Z', TURNIP_W, 2.4);
  s += pth('M0 -1 C16 -3 26 8 23.6 20 C18 23 14 18 9 22 C4 25 0 19 -5 22 C-11 25 -16 19 -23.4 19 C-25 8 -16 -3 0 -1Z', TURNIP_P, 0, 'none') + pth('M-15 6 C-12 2 -8 1 -4 1', 'none', 2.4, 'rgba(255,255,255,.6)', { 'stroke-linecap': 'round' });
  s += pth('M0 -1 C16 -3 26 8 23 22 C20 34 8 38 3 46 C1 51 -2 56 -4 60 C-3 52 -3 49 -5 45 C-10 37 -21 34 -23 21 C-25 8 -16 -3 0 -1Z', 'none', 2.4) + pth('M-8 34 q7 3 13 -1 M2 44 q-4 2 -6 0', 'none', 1.2, '#b9a98e');
  return s;
}
// A turnip growing: its purple shoulders above the soil, the ground at 0.
function turnipPlant(seed) {
  const r = rng(seed), lean = (r() - .5) * 8;
  let s = ell(0, 1, 27, 7, '#5d3d22', 0, 'none');
  const fan = [[-58, .74, 3], [56, .76, 0], [-36, .94, 1], [34, .92, 4], [-12, 1.06, 2], [13, 1.0, 0]];
  for (const [a, k, c] of fan) s += g(`translate(${f(a * .05)},-15) rotate(${f(a + lean + (r() - .5) * 10)}) scale(${f((k + (r() - .5) * .14) * 100) / 100})`, turnipLeaf(LEAF_G[(c + Math.floor(r() * 2)) % 5]));
  s += pth('M-20 2 C-24 -12 -12 -19 0 -18 C12 -19 24 -12 20 2 Q0 8 -20 2Z', TURNIP_W, 2.2) + pth('M-21 -3 C-22 -14 -12 -19 0 -18 C12 -19 22 -14 21 -3 C14 0 10 -4 4 -2 C-2 1 -8 -4 -21 -3Z', TURNIP_P, 0, 'none');
  s += pth('M-20 2 C-24 -12 -12 -19 0 -18 C12 -19 24 -12 20 2', 'none', 2.2) + pth('M-13 -10 q4 -4 9 -4', 'none', 2.2, 'rgba(255,255,255,.55)', { 'stroke-linecap': 'round' });
  return s + pth('M-28 3 q7 -5 13 0 t13 0 t13 0 t15 0 L24 8 L-24 8Z', '#7a5230', 0, 'none');
}
// Where a turnip was: a hole, with the soil thrown up round it.
function turnipHole() {
  return pth('M-30 4 C-28 -5 -12 -8 0 -7 C14 -8 28 -4 30 4 C20 9 -20 9 -30 4Z', '#8f6238', 1.6, '#4f331c') + ell(0, 0, 18, 4.6, '#3d2614', 0, 'none') + circ(-34, 5, 3, '#8f6238', 1, '#4f331c') + circ(36, 3, 2.4, '#8f6238', 1, '#4f331c');
}

/* ---------- the farm, piece by piece ---------- */
// The turnip farmer's cottage: low and whitewashed, its straw roof patched
// and pulled down over its eyes, with a round-topped green door and a
// crooked chimney. Its middle at 0 and the ground at 0; about 270 wide and
// 230 high. o.smoke: smoke from the chimney; o.lit: a light in the window.
const COTTAGE4 = { w: 112, wall: 92, ridge: 196 };
function turnipCottage(o = {}) {
  const W = COTTAGE4.w, H = COTTAGE4.wall;
  let s = '';
  if (o.smoke !== false) s += `<g class="smoke4">${pth('M62 -236 C50 -256 80 -270 66 -294 C54 -314 84 -328 72 -352', 'none', 10, 'rgba(240,238,232,.8)', { 'stroke-linecap': 'round' })}</g>`;
  s += pth('M44 -150 L48 -226 L78 -224 L80 -140Z', '#b9ad98', 2.6) + pth('M43 -226 L82 -223 L81 -234 L44 -237Z', '#9d917d', 2.2) + pth('M47 -204 h30 M46 -184 h32 M60 -204 v20 M54 -226 v22', 'none', 1.2, '#857a68');
  s += rct(-W, -H, W * 2, H, '#f3ead6', 2.8);
  // the stones showing through where the whitewash has worn away
  for (const [x, y] of [[-104, -18], [-78, -12], [74, -14], [98, -22], [-98, -72], [90, -74]]) s += rct(x - 11, y - 7, 24, 12, '#d6c8ab', 1.2, '#a8987a', { rx: 4 });
  s += pth(`M${-W} -8 Q0 -3 ${W} -8 L${W} 0 L${-W} 0Z`, '#8f9a5c', 0, 'none');
  // the door, its top half open, and the window with turnip-purple shutters
  s += pth('M-52 0 L-52 -60 Q-30 -88 -8 -60 L-8 0Z', '#6b4a2e', 2.4) + pth('M-47 0 L-47 -58 Q-30 -80 -13 -58 L-13 0Z', '#2f2018', 2) + rct(-47, -34, 34, 34, '#5b7f4a', 2) + ln(-36, -34, -36, 0, '#3f5c34', 1.4) + ln(-25, -34, -25, 0, '#3f5c34', 1.4) + circ(-18, -18, 2.4, GOLD, 1);
  s += rct(-60, -3, 60, 8, '#a9a08e', 2, INK, { rx: 3 });
  s += rct(34, -66, 40, 36, o.lit ? 'url(#winLight)' : '#56708c', 2.4) + ln(54, -66, 54, -30, INK, 2.2) + ln(34, -48, 74, -48, INK, 2.2) + (o.lit ? '' : pth('M39 -36 L50 -62', 'none', 2, 'rgba(255,255,255,.45)'));
  for (const x of [18, 76]) s += rct(x, -68, 14, 40, TURNIP_P, 2) + ln(x + 4, -58, x + 10, -58, '#6f3468', 1.4) + ln(x + 4, -40, x + 10, -40, '#6f3468', 1.4);
  // the roof: old straw, sagging a little in the middle, with two patches
  const roof = `M${-W - 24} -80 C${-W + 6} -128 -84 -180 -66 -${COTTAGE4.ridge} Q0 -184 64 -${COTTAGE4.ridge - 2} C86 -178 ${W - 4} -128 ${W + 24} -80 Q${W * .5} -94 0 -86 Q${-W * .5} -94 ${-W - 24} -80Z`;
  s += pth(roof, '#cfa957', 3);
  let straw = '';
  for (let i = 1; i < 16; i++) { const t = i / 16; straw += `M${f(-62 + t * 124)} -188 Q${f(-92 + t * 184)} -140 ${f(-W - 16 + t * (W * 2 + 32))} -90 `; }
  s += pth(straw, 'none', 1.3, '#a17f38') + pth('M-68 -194 Q0 -182 66 -193 L72 -180 Q0 -168 -74 -180Z', '#b48f43', 2.2) + pth('M-58 -186 l8 8 l8 -8 l8 9 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8 l8 -9 l8 8 l8 -8 l8 8', 'none', 1.4, '#7d5f28');
  s += g('translate(-62,-124) rotate(-10)', rct(-17, -13, 34, 26, '#e3c678', 1.6) + pth('M-10 -13 v26 M-2 -13 v26 M6 -13 v26', 'none', 1, '#a17f38')) + g('translate(88,-112) rotate(16)', rct(-12, -10, 24, 20, '#e3c678', 1.6) + pth('M-5 -10 v20 M3 -10 v20', 'none', 1, '#a17f38'));
  s += pth(`M${-W - 24} -80 Q${-W * .5} -94 0 -86 Q${W * .5} -94 ${W + 24} -80`, 'none', 7, '#b48f43') + pth(`M${-W - 24} -77 Q${-W * .5} -90 0 -82 Q${W * .5} -90 ${W + 24} -77`, 'none', 2.2);
  return s;
}
// The henhouse: a wooden box on legs with a little ramp. Ground at 0, its
// middle at 0; about 110 wide and 104 high.
function henHouse(o = {}) {
  let s = ell(4, 2, 62, 7, 'rgba(48,56,104,.15)', 0, 'none');
  for (const x of [-38, 38]) s += timber(x - 4, -30, 8, 30, '#6e4c2c');
  s += rct(-48, -76, 96, 48, '#a9794a', 2.6);
  for (let x = -36; x < 48; x += 12) s += ln(x, -75, x, -29, SEPIA, 1.1, { opacity: .6 });
  s += pth('M-58 -70 L-6 -104 L58 -72 L54 -64 L-6 -93 L-54 -62Z', '#8d4a36', 2.4) + pth('M-50 -66 L-6 -96 L50 -68 L48 -60 L-48 -60Z', '#a9794a', 0, 'none') + pth('M-24 -80 V-62 M-12 -88 V-62 M0 -88 V-62 M12 -84 V-62 M24 -78 V-62', 'none', 1.1, SEPIA, { opacity: .6 }) + pth('M-58 -70 L-6 -104 L58 -72 L54 -64 L-6 -93 L-54 -62Z', '#8d4a36', 2.4);
  s += pth('M-20 -29 L-20 -52 Q-8 -66 4 -52 L4 -29Z', '#3a261a', 2) + (o.hen === false ? '' : `<clipPath id="hh${++HEN_USES}"><path d="M-20 -29 L-20 -52 Q-8 -66 4 -52 L4 -29Z"/></clipPath><g clip-path="url(#hh${HEN_USES})">${hen(-11, -29, .74, false)}</g>`);
  s += rct(20, -58, 18, 14, '#3a261a', 1.8) + ln(29, -58, 29, -44, '#a9794a', 2);
  s += pth('M-20 -29 L2 -29 L-30 2 L-54 2Z', '#b98a55', 2.2) + pth('M-23 -22 L-3 -22 M-32 -13 L-13 -13 M-41 -5 L-22 -5', 'none', 2.2, '#7a5630');
  return s;
}
let HEN_USES = 0;
// The hedge along the road: hawthorn, turning for autumn, with red berries.
function farmHedge(x0, x1, gy, h, seed) {
  const r = rng(seed), bl = [];
  for (let x = x0; x <= x1; x += h * .3) bl.push([x + (r() - .5) * 6, gy - h * (.62 + r() * .16), h * (.28 + r() * .08)], [x + h * .12, gy - h * (.3 + r() * .08), h * (.3 + r() * .06)]);
  bl.sort((a, b) => a[1] - b[1]);
  const id = 'hdg' + seed; let s = `<clipPath id="${id}"><rect x="${f(x0 - h)}" y="${f(gy - h * 2)}" width="${f(x1 - x0 + h * 2)}" height="${f(h * 2)}"/></clipPath><g clip-path="url(#${id})">`;
  for (const [x, y, q] of bl) s += circ(x, y, q + 2.6, INK, 0, 'none');
  s += rct(x0, gy - h * .4, x1 - x0, h * .4, '#4c6e34', 0, 'none');
  bl.forEach(([x, y, q], i) => { const c = i % 7 === 3 ? ['#a8652c', '#c98a3a'] : i % 5 === 1 ? ['#6f7a30', '#97a046'] : ['#4c6e34', '#6f9447']; s += circ(x, y, q, c[0], 0, 'none') + circ(x - q * .25, y - q * .28, q * .5, c[1], 0, 'none'); });
  for (const [x, y, q] of bl) { const a = r() * 6.3; if (r() < .55) s += circ(x + Math.cos(a) * q * .5, y + Math.sin(a) * q * .5, h * .035 + 1.2, '#c4302b', .8, '#6e1c1e'); s += pth(`M${f(x - 4)} ${f(y + q * .3)} q4 4 8 0`, 'none', 1.4, '#334d24'); }
  return s + '</g>';
}
// The turnip patch: ridges of dark soil running across, nearer and bigger
// towards us, with turnips growing along them. rows: [ground, size, seed,
// [the places along the row that have been robbed]], x from x0 to x1.
function turnipRow(y, k, seed, gone = [], x0 = -20, x1 = 1220) {
  const step = 66 * k, r = rng(seed); let s = '', n = Math.ceil((x1 - x0) / step);
  // the ridge, lit along its top
  let top = `M${f(x0)} ${f(y + 3 * k)}`;
  for (let i = 0; i < n; i++) top += ` q${f(step * .5)} ${f(-9 * k)} ${f(step)} 0`;
  s += pth(top + ` L${f(x1 + step)} ${f(y + 24 * k)} L${f(x0)} ${f(y + 24 * k)}Z`, '#8a5c34', 1.6, '#5a3a20') + pth(top, 'none', 3 * k, '#a87a4a', { transform: `translate(0,${f(4 * k)})` });
  for (let i = 0; i < n; i++) {
    const x = x0 + step * (i + .5) + (r() - .5) * step * .14;
    s += g(`translate(${f(x)},${f(y)}) scale(${k})`, gone.includes(i) ? turnipHole() : turnipPlant(seed * 31 + i));
  }
  return s;
}
// The farm behind the patch, on a clear early morning: the bare mountain,
// the road and what is on it (o.road), the hedge, the cottage and the
// henhouse, and the soil of the patch itself.
function turnipFarm(o = {}) {
  const look = FARM_LOOK.autumn;
  let s = morningSky('skyP4farm' + (++FARM4_USES), 400);
  s += circ(1150, 250, 240, 'url(#sunGlow)', 0, 'none', { opacity: .95 });
  s += cloud(420, 84, 96) + cloud(1060, 70, 70);
  s += bareMountain(700, 350, 980, 304);
  s += pth('M-10 344 C200 332 420 352 640 344 C860 338 1040 350 1210 338 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668') + mist(340, 1230, 362, 20, .6) + mist(-60, 420, 368, 16, .5);
  s += pth('M-10 388 C300 378 800 384 1210 376 L1210 810 L-10 810Z', look.ground, 2, look.edge);
  // the road, behind the hedge
  s += pth('M-10 412 C300 404 800 408 1210 400 L1210 440 C800 446 300 446 -10 450Z', '#dcc592', 1.5, '#a8916a');
  s += o.road || '';
  s += farmHedge(356, 1230, 470, 58, 421);
  s += meadow(422, 360, 1200, 468, 482, 34, '#5f7a2c');
  // the yard: the cottage, with its woodpile, and the henhouse
  s += pth('M-10 452 C120 446 300 448 360 462 L360 520 L-10 520Z', '#b5bd6a', 0, 'none');
  s += longShadow(220, 474, 260, 16, .15) + g('translate(112,470) scale(.94)', o.cottage || turnipCottage());
  s += g('translate(286,474) scale(.94)', o.henHouse || henHouse());
  // the soil, dark and damp
  s += pth('M-10 488 C200 478 420 482 640 480 C860 478 1040 482 1210 478 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c');
  return s;
}
let FARM4_USES = 0;

/* ---------- the robbers, creeping ---------- */
// Both arms wrapped round something big, the hands meeting underneath it.
EXTRA_POSES.armful4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .15], [side * H * .075, sy + H * .23]];
// A hand stretched out to take hold of someone by the scruff of the neck.
EXTRA_POSES.scruff4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .04], [sx + side * H * .27, sy + H * .01]];
// An armful of turnips, held against someone's chest: [x, y, turn, size].
function armful(list) {
  return list.map(([x, y, a, k]) => g(`translate(${x},${y}) rotate(${a}) scale(${k})`, turnip({ limp: Math.abs(a) > 40 }))).join('');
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

/* ---------- page 2 ---------- */

// Page 2's second picture: the patch from above, and whose feet have been
// round and round it (dv4Tracks, below).
// A print of a boot, its toe pointing along ang; k = 1 is about 30 long.
function bootPrint4(x, y, ang, k, col, left) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(ang * 180 / Math.PI + 90)}) scale(${f((left ? -1 : 1) * k * 100) / 100},${k})`,
    pth('M-6 3 C-9 -5 -8 -15 -1 -16 C7 -16 8 -6 5 3 Q0 6 -6 3Z', col, 0, 'none') + pth('M-5 7 Q0 9 5 7 C6 12 4 16 0 16 C-4 16 -6 12 -5 7Z', col, 0, 'none'));
}
// A turnip seen from straight above: a ring of leaves round its purple top.
function turnipAbove(k, seed) {
  const r = rng(seed); let s = circ(0, 0, 16, 'rgba(60,36,16,.25)', 0, 'none');
  for (const ring of [[7, .56, 0], [5, .42, .4]]) for (let i = 0; i < ring[0]; i++) s += g(`rotate(${f((i + ring[2]) * 360 / ring[0] + r() * 14)}) translate(0,-4) scale(${f((ring[1] + r() * .06) * 100) / 100})`, turnipLeaf(LEAF_G[Math.floor(r() * 5)]));
  return g(`scale(${k})`, s + circ(0, 0, 10, TURNIP_P, 1.8) + circ(-2, -2, 2.4, 'rgba(255,255,255,.5)', 0, 'none'));
}
const TALL_PRINT = '#3c4a6b', SHORT_PRINT = '#8e2f22';
// Page 2, beside the words, polished: reading tracks. The patch from above,
// and two rings of boot prints round it. The tall robber (336 tall, against
// the short one's 214) has feet and steps about half as long again, so his
// prints are bigger and further apart; the holes are where turnips were.
function dv4RoundRect(x0, y0, x1, y1, c) {
  return [[x0 + c, y0], [(x0 + x1) / 2, y0], [x1 - c, y0], [x1, y0 + c], [x1, (y0 + y1) / 2], [x1, y1 - c], [x1 - c, y1], [(x0 + x1) / 2, y1], [x0 + c, y1], [x0, y1 - c], [x0, (y0 + y1) / 2], [x0, y0 + c]];
}
