/* =====================================================================
   PAGE 31: OVER THE EDGE OF THE MAP
   Night. On the left is the map, with home and the neighbours on it, and
   over it the old stars: the Plough and the North Star. The map is torn
   off short, and past the tear is a great black sea, a wave as high as a
   house, and stars nobody on board has ever seen. Tap: up, up, up the wave
   goes the ship; the old stars sink behind the edge of the world, the
   Southern Cross lights up, and down they slide on the other side.
   ===================================================================== */

// The sea: one long wave after another, each LONG_V31 from top to top. The
// first top is at x 1060.
const LONG_V31 = 1500, HIGH_V31 = 128, MID_V31 = 566, SHIP_V31 = 716;
function seaV31(x) { return MID_V31 - HIGH_V31 * Math.cos((x - 1104) * 2 * Math.PI / LONG_V31); }
// Two wavelengths of it, `down` lower, to the bottom of the picture.
function wavesV31(down, dye, k, extra) {
  const P = [];
  for (let x = -60; x <= 2760; x += 60) P.push([x, seaV31(x) + down]);
  const top = smooth(P);
  return pth(`${top} L2760 1000 L-60 1000Z`, tpFill(dye, k), 0, 'none') + extra(P) + tpLine(top, 5);
}
// Long stitched lines that follow the wave, and curls of foam down it.
function foamV31(down, seed) {
  const r = rng(seed);
  let d = '', c = '';
  for (let row = 1; row < 7; row++) {
    for (let x = -40 + r() * 120; x < 2700; x += 150 + r() * 130) {
      const y = q => seaV31(q) + down + row * 46, w = 80 + r() * 50;
      if (row % 2) d += `M${f(x)} ${f(y(x))} Q${f(x + w / 2)} ${f(y(x + w / 2) - 5)} ${f(x + w)} ${f(y(x + w))} `;
      else c += `M${f(x)} ${f(y(x))} Q${f(x + w / 2)} ${f(y(x + w / 2) - 16)} ${f(x + w)} ${f(y(x + w) - 4)} q14 -8 8 -20 q-8 -8 -18 0 `;
    }
  }
  return pth(d, 'none', 4, TP.woad[1], { opacity: .8 }) + pth(c, 'none', 11, TP.ink) + pth(c, 'none', 5.4, TP.snow[0]);
}
// The top of a great wave, curling over, all white fingers. Its foot is at
// (0,0), where the top of the wave is.
function crestV31() {
  let s = tpShape('M150 30 C140 -40 90 -104 6 -112 C-50 -116 -92 -84 -96 -44 C-74 -66 -46 -64 -36 -44 C-34 -14 -70 14 -150 40Z', 'woad', 'a', 4.8);
  s += pth('M110 20 C100 -36 64 -76 8 -84 M70 24 C62 -16 38 -46 4 -54 M26 28 C22 6 12 -12 -6 -24', 'none', 5, TP.woad[1]);
  s += tpShape('M150 30 C150 -62 84 -134 0 -134 C-64 -134 -116 -96 -118 -36 C-112 -46 -104 -50 -98 -48 C-102 -34 -98 -24 -90 -20 C-88 -34 -80 -44 -72 -46 C-74 -32 -68 -22 -58 -18 C-60 -32 -52 -44 -40 -44 C-50 -66 -28 -98 8 -96 C78 -92 118 -40 126 30Z', 'snow', 'a', 4.8);
  for (const [x, y, r] of [[-132, -20, 8], [-112, 4, 6], [-84, 4, 7], [-60, 4, 5], [-142, -52, 5]]) s += circ(x, y, r, TP.snow[0], 3, TP.ink);
  return s;
}

/* ---------- the map ---------- */

const TEAR_V31 = (() => {
  const r = rng(3101), P = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24; P.push([f(398 - 84 * t + 16 * Math.sin(t * 8) + (r() - .5) * 22), f(330 + t * 412)]); }
  return P;
})();
function mapV31() {
  const edge = TEAR_V31.map(p => p.join(' ')).join(' L');
  let s = pth(`M0 330 L${edge} L0 742Z`, tpFill('lime', 'a'), 0, 'none');
  for (const [x, y] of [[262, 372], [318, 420], [270, 470], [300, 556], [248, 606], [286, 664], [240, 712], [340, 360]]) s += pth(`M${x} ${y} q8 -7 16 0 q8 7 16 0`, 'none', 3, TP.woad[1]);
  const land = 'M0 346 C70 336 170 340 206 372 C232 400 176 424 184 462 C194 500 236 506 226 552 C216 592 166 596 172 640 C178 684 196 700 186 742 L0 742Z';
  s += pth(land, 'none', 17, TP.woad[1]) + tpShape(land, 'sage1', 'b', 4) + pth('M0 496 C60 476 120 490 186 470 M0 628 C60 606 110 620 170 632', 'none', 4, TP.walnut[0], { 'stroke-dasharray': '12 9' });
  s += placePastMaps5(84, 458, 1.7, 'castle', 'madder') + placePastMaps5(160, 578, 1.3, 'castle', 'weld') + placePastMaps5(66, 592, 1.25, 'farm') + placePastMaps5(92, 716, 1.3, 'spire');
  for (const [x, y, h] of [[28, 420, 52], [150, 410, 46], [30, 704, 52], [150, 716, 48]]) s += tpTree(x, y, h, 'sage', 'a');
  // the way he has come, in red stitches, past them all and off the edge
  s += pth('M150 436 C220 440 262 436 268 492 C274 548 236 604 260 648 C280 680 310 660 352 628', 'none', 6.4, TP.madder[0], { 'stroke-dasharray': '15 11' });
  const inner = TEAR_V31.map(([x, y], i) => `${f(x - 12 - (i % 3) * 4)} ${y}`).reverse().join(' L');
  return s + pth(`M${edge} L${inner}Z`, TP.snow[0], 0, 'none') + pth(`M${inner}`, 'none', 2, TP.inkLight) + tpLine(`M${edge}`, 4.4) + tpLine(`M0 330 L${TEAR_V31[0].join(' ')}`, 4.4);
}

/* ---------- the ship ---------- */

const KING_V31 = { sp: TP_KING3, x: 222, y: -98, k: 1.02, face: 1, l: [54, 52], w: 13.5 };
// Everything on board. Its water line is at y 0 and the middle of it at x 0.
function shipV31() {
  const hull = p5Ship({ id: 'shipV31', sail: 'slack', noAnchor: true }).front, sailors = TP_SAILORS;
  const S = 'M-158 -412 L112 -412 C196 -366 204 -288 158 -222 C66 -202 -68 -202 -140 -222 C-98 -286 -106 -366 -158 -412Z';
  let st = '';
  for (let i = 0; i < 9; i++) st += rct(-160 + i * 42, -420, 42, 230, tpFill(i % 2 ? 'woad' : 'snow', i % 2 ? 'c' : 'a'), 0, 'none') + ln(-160 + i * 42, -420, -160 + i * 42, -190, TP.inkLight, 2);
  let s = tpLine('M-20 -430 L-290 -176 M-20 -430 L300 -180', 3) + tpLimb('M-20 -60 L-20 -452', 15, 'walnut');
  s += `<g class="penV31">${tpShape('M-18 -452 C36 -466 84 -436 142 -450 L124 -438 L144 -422 C84 -412 36 -440 -18 -428Z', 'madder', 'c', 3.6)}</g>`;
  s += `<clipPath id="sailV31"><path d="${S}"/></clipPath>` + g('', st, { 'clip-path': 'url(#sailV31)' }) + tpLine(S, 4.6) + circ(20, -312, 42, tpFill('snow', 'b'), 3.8, TP.ink) + tpShape('M-8 -294 L-10 -330 L6 -314 L20 -338 L34 -314 L50 -330 L48 -294Z', 'weld', 'c', 3.6);
  s += tpLimb('M-178 -414 L134 -414', 11, 'walnut');
  // the old one steering, and one holding on tight
  s += tpAt(-214, -112, tpPerson(sailors[3], { arms: 'push', eyes: 'big', mouth: 'o' }), 1, .96) + tpLimb('M-196 -214 L-170 -130', 7, 'walnut');
  s += tpAt(-124, -52, tpPerson(sailors[0], { arms: 'chin', eyes: 'big', mouth: 'o' }), 1, .98);
  // the king at the front, his useless map in one hand
  const W = KING_V31, G = closeV20(W.sp, W.k);
  const map = g('rotate(8)', tpShape('M-8 -58 C18 -66 52 -52 82 -62 L78 36 C50 46 20 30 -12 40Z', 'lime', 'a', 3.6) + tpShape('M-7 -57 C4 -62 14 -62 22 -61 C28 -48 14 -42 16 -32 C16 -20 2 -18 -9 -18Z', 'sage1', 'b', 2.8) + pth('M6 -8 C22 4 36 -10 52 8', 'none', 3.4, TP.madder[0], { 'stroke-dasharray': '7 5' }) + pth('M52 -44 q8 -10 14 0 q2 8 -6 12 v8 M60 -14 v2', 'none', 3.6, TP.ink));
  s += g(`translate(${W.x},${W.y})`, `<g class="kLeanV31">${armV23(W, 'kf', [64, -104], null, { tool: map })}${G.legs}${G.body}${headV23(G, 'k', [{ eyes: 'big', mouth: 'o' }, { eyes: 'big', mouth: 'smile' }, { eyes: 'shut', mouth: 'o' }])}${armV23(W, 'kn', [62, -196])}</g>`);
  // the owl, hugging the mast, and not at all well
  const green = o => o.replace(/tp-sage1/g, 'tp-sage0') + ell(-54, -192, 24, 19, TP.sage[1], 3, TP.ink) + ell(54, -192, 24, 19, TP.sage[1], 3, TP.ink);
  const wing = tpShape('M-54 -186 C-82 -194 -112 -184 -138 -166 C-154 -172 -174 -164 -170 -152 C-182 -146 -180 -134 -168 -132 C-174 -122 -166 -112 -152 -116 C-128 -100 -88 -66 -48 -48 C-36 -92 -36 -146 -54 -186Z', 'walnut1', 'b', 4) + pth('M-164 -150 L-136 -146 M-164 -133 L-134 -130 M-150 -118 L-126 -120', 'none', 3, TP.walnut[0]) + tpFeathers([[-104, -160], [-78, -168], [-114, -134], [-88, -142], [-64, -148], [-94, -114], [-68, -122], [-72, -92], [-54, -98]], TP.walnut[0], 18, 2.8);
  s += g('translate(74,-58) rotate(-5) scale(.68)', `<g class="owlV31"><g class="owlAV31">${tpOwl({ sick: true, eyes: 'half' })}</g><g class="owlBV31" style="opacity:0">${green(tpOwl({ sick: true, eyes: 'shut' }))}</g>${wing}</g>`);
  return s + g('scale(1.16)', hull);
}

/* ---------- the picture ---------- */

function shipPoseV31(t) {
  // t: how far along they are, 0 to 1 (one whole wave)
  const x = SHIP_V31 + t * LONG_V31, slope = (seaV31(x + 120) - seaV31(x - 120)) / 240;
  return `translate(${SHIP_V31}px,${f(MID_V31 + 8 + .78 * (seaV31(x) - MID_V31))}px) rotate(${f(Math.atan(slope) * 180 / Math.PI * .62)}deg)`;
}
function pageV31() {
  let s = tpGround();
  s += rct(0, TP_TOP, 1200, TP_BOTTOM - TP_TOP, tpFill('woad', 'c'), 0, 'none') + rct(0, TP_TOP, 1200, TP_BOTTOM - TP_TOP, TP.ink, 0, 'none', { opacity: .46 });
  // stars here and there
  const C = CROSS_PastMaps5.slice(0, 5).map(([x, y, q]) => [x - 20, y + 4, q * 1.15]), keep = C.map(([x, y]) => [x, y, 50]).concat([[236, 112, 70], [1076, 188, 90]]), r = rng(3102);
  let stars = '';
  for (let i = 0, n = 0; i < 900 && n < 44; i++) {
    const x = 20 + r() * 1160, y = 76 + r() * 330;
    if (keep.some(([kx, ky, d]) => Math.hypot(x - kx, y - ky) < d) || (x < 330 && y > 220)) continue;
    keep.push([x, y, 52]);
    stars += tpStar(x, y, 5 + r() * 6, r() < .3 ? 'weld1' : 'snow');
    n++;
  }
  s += stars;
  // the old stars, over home: the North Star, and the Plough whose two end
  // stars point to it (its true shape, as on the other star pages)
  const P = [[293, 377], [295, 339], [222, 354], [235, 384], [184, 341], [155, 328], [108, 338]].map(([x, y]) => [236 + (x - 320) * .78, 112 + (y - 140) * .78]);
  let old = pth(`M${[P[0], P[1], P[2], P[3], P[0]].map(p => p.map(f).join(' ')).join(' L')} M${[P[2], P[4], P[5], P[6]].map(p => p.map(f).join(' ')).join(' L')}`, 'none', 3, TP.weld[1], { opacity: .7 });
  old += circ(236, 112, 46, TP.weld[1], 0, 'none', { opacity: .2 }) + tpStar(236, 112, 34, 'weld') + P.map(([x, y]) => tpStar(x, y, 15, 'snow')).join('');
  s += `<g class="oldV31">${old}</g>`;
  // the new ones: the Southern Cross
  const line = (a, b, n) => pth(`M${f(C[a][0])} ${f(C[a][1])} L${f(C[b][0])} ${f(C[b][1])}`, 'none', 7, TP.weld[1], { pathLength: 1, 'stroke-dasharray': '1 1', class: `line${n}V31`, style: 'stroke-dashoffset:1;opacity:0' });
  s += `<g class="glowV31">${C.map(([x, y, q]) => circ(x, y, q * 1.9, TP.weld[1], 0, 'none', { opacity: .22 })).join('')}</g>` + line(0, 1, 0) + line(3, 2, 1);
  C.forEach(([x, y, q], i) => { s += g(`translate(${f(x)},${f(y)})`, `<g class="newV31 new${i}V31">${tpStar(0, 0, q, i ? 'snow' : 'weld1')}</g>`); });
  // the sea far off; the great wave behind the ship, the ship, and the sea in front of it
  const tops = [0, 1].map(n => g(`translate(${1104 + n * LONG_V31},${MID_V31 - HIGH_V31 + 6})`, crestV31())).join('');
  s += rct(0, 446, 1200, 300, tpFill('woad', 'c'), 0, 'none') + tpLine('M0 446 H1200', 4) + p5WaveRow(486, 12, 110, 20, 'a') + p5WaveRow(532, 16, 140, 70, 'b') + p5WaveRow(590, 20, 170, 0, 'c');
  s += `<g class="seaV31"><g>${tops}</g>${wavesV31(0, 'woad', 'b', () => foamV31(0, 3103))}</g>`;
  s += `<g class="shipV31" style="transform:${shipPoseV31(0)}">${shipV31()}</g>`;
  s += `<g class="seaV31">${wavesV31(56, 'woad', 'a', () => foamV31(56, 3104))}</g>`;
  s += mapV31();
  for (let i = 0; i < 9; i++) s += `<g class="drop${i}V31" style="opacity:0;pointer-events:none">${circ(0, 0, 10 - i % 3 * 2, i % 3 ? TP.snow[0] : TP.woad[1], 3, TP.ink)}</g>`;
  s += tpRobin(352, 306, 1, true);
  return `<g data-tap="overV31">${s}</g>` + tpBorder('waves', tpSunAt(16.4));
}

/* ---------- the tap: over we go ---------- */

// How far along the wave they are at each moment: slowly up, a long look
// from the top, and whoosh, down and up to where they started.
const ALONG_V31 = [[0, [0]], [1500, [.235], 'out'], [2500, [.285]], [3400, [.56], 'in'], [4700, [1], 'out']];
function splatV31(c, t, x, y) {
  for (let i = 0; i < 9; i++) {
    const e = c.pg.querySelector(`.drop${i}V31`), a = -2.7 + i * .29, d = 150 + (i % 3) * 50, L = [];
    for (let j = 0; j <= 10; j++) { const u = j / 10; L.push([t + i * 12 + u * 760, `translate(${f(x + Math.cos(a) * d * u)}px,${f(y + Math.sin(a) * d * u + 190 * u * u)}px) scale(${f(1.3 - u * .6)})`]); }
    playV20(c.pg, e, 'transform', L);
    playV20(c.pg, e, 'opacity', [[t, 0, 'step-end'], [t + 10, 1], [t + 560, 1], [t + 760, 0]]);
  }
}
function overTapV31(c) {
  const pg = c.pg, q = k => pg.querySelector(k), A = betweenV20(ALONG_V31), W = KING_V31;
  const sea = A.map(([t, [u]]) => [t, `translate(${f(-u * LONG_V31)}px,0px)`]);
  sea.push([4710, 'translate(0px,0px)']); sea[sea.length - 2][2] = 'step-end';
  pg.querySelectorAll('.seaV31').forEach(e => playV20(pg, e, 'transform', sea));
  const ship = A.map(([t, [u]]) => [t, shipPoseV31(u)]);
  ship.push([4710, shipPoseV31(0)]);
  playV20(pg, q('.shipV31'), 'transform', ship);
  // the old stars go down behind the edge of the world, and come back
  playV20(pg, q('.oldV31'), 'transform', [[150, 'translate(0px,0px)', 'ease-in-out'], [1600, 'translate(-10px,330px)'], [3500, 'translate(-10px,330px)', 'ease-in-out'], [4700, 'translate(0px,0px)']]);
  c.soon(() => c.pop(214, 250, 'goodbye!', 54), 500);
  // the new ones light up, one after another, and then the lines
  for (let i = 0; i < 5; i++) playV20(pg, q(`.new${i}V31`), 'transform', [[1250 + i * 90, 'scale(1)', 'ease-out'], [1380 + i * 90, 'scale(2)', 'ease-in-out'], [1600 + i * 90, 'scale(1.25)'], [4000, 'scale(1.25)', 'ease-in-out'], [4600, 'scale(1)']]);
  for (const n of [0, 1]) {
    playV20(pg, q(`.line${n}V31`), 'opacity', [[1700 + n * 330, 0, 'step-end'], [1701 + n * 330, 1], [4000, 1], [4600, 0]]);
    playV20(pg, q(`.line${n}V31`), 'strokeDashoffset', [[1700 + n * 330, 1, 'ease-in-out'], [2030 + n * 330, 0], [4600, 0, 'step-end'], [4610, 1]]);
  }
  playV20(pg, q('.glowV31'), 'opacity', [[1200, 1], [1900, 2.4], [4000, 2.4], [4600, 1]]);
  c.soon(() => c.sparks(1076, 190, 22, ['#fff4c0', '#ffffff', '#eed27e'], 170, 6), 2250);
  c.soon(() => c.pop(600, 190, 'up… up… UP…', 66), 120);
  c.soon(() => c.pop(700, 140, 'new stars!', 84), 1950);
  c.soon(() => c.pop(740, 700, 'WHOOOOSH!', 110), 2650);
  // the king points at them, then hangs on to his crown
  moveV23(pg, W, 'kn', [[0, [62, -196]], [1300, [50, -130]], [1700, [66, -214], 'out'], [2500, [66, -214]], [2750, [26, -232]], [3900, [26, -232]], [4500, [62, -196]]]);
  faceV23(pg, 'k', [[0, 0], [1500, 1], [2600, 2], [3500, 1], [4600, 0], [4610, 0]]);
  playV20(pg, q('.kLeanV31'), 'transform', [[0, 'rotate(0deg)', 'ease-in-out'], [1200, 'rotate(9deg)', 'ease-in-out'], [2000, 'rotate(-3deg)', 'ease-in-out'], [2900, 'rotate(-12deg)', 'ease-in-out'], [3800, 'rotate(3deg)', 'ease-in-out'], [4600, 'rotate(0deg)']]);
  // and the poor owl
  pickV23(pg, ['owlAV31', 'owlBV31'], [[0, 0], [2600, 1], [4500, 0], [4501, 0]]);
  playV20(pg, q('.owlV31'), 'transform', [[0, 'scale(1,1)'], [1500, 'scale(.96,1.06)', 'ease-in-out'], [2500, 'scale(.94,1.1)', 'ease-in'], [3200, 'scale(1.12,.86)', 'ease-in-out'], [3600, 'scale(.96,1.05)', 'ease-in-out'], [3900, 'scale(1.06,.94)', 'ease-in-out'], [4500, 'scale(1,1)']]);
  c.soon(() => c.pop(780, 420, 'hoooo…', 66), 3300);
  // a great splash at the bottom
  splatV31(c, 3250, 930, 640);
  splatV31(c, 3420, 1000, 660);
  c.soon(() => c.pop(1010, 520, 'SPLASH!', 78), 3380);
}
const STEPS_V31 = [{ ms: 4800, go: overTapV31 }];

/* ---------- beside it: why the stars change ---------- */

// The ball of the Earth, with the North Star above the top of it. Each tap
// the ship sails a bit further down the side, and the picture of what they
// see from there comes alive: the star high up; then right down on the sea;
// then gone behind the edge of the Earth, and new stars coming up.
const EARTH_V31 = [146, 290, 100], STOPS_V31 = [44, 90, 130];
const turnV31 = a => `translate(${EARTH_V31[0]}px,${EARTH_V31[1]}px) rotate(${a}deg)`;
function sheetV31() {
  let s = vigSheet('New Stars in the South', 529, 34);
  const [cx, cy, R] = EARTH_V31;
  s += circ(cx, cy, R, '#8fb8dc', 2.6, SEPIA);
  const lands = g(`translate(${cx - 142},${cy - 298})`, (d => pth(d, '#d9c49a', 1.6, SEPIA) + hatchFill(d, 'hatch', .35))('M88 232 C104 214 134 210 146 224 C156 236 130 244 132 260 C134 276 108 282 96 268 C84 258 78 244 88 232Z M116 300 C138 292 160 306 158 326 C156 348 142 366 132 372 C124 358 122 340 112 326 C106 316 108 304 116 300Z'));
  s += lands + pth(`M${cx - R} ${cy} Q${cx} ${cy + 24} ${cx + R} ${cy}`, 'none', 1.8, SEPIA, { 'stroke-dasharray': '7 5' });
  s += ln(cx, cy - R, cx, 152, SEPIA, 2, { 'stroke-dasharray': '6 5' }) + `<g class="nStarV31">${star4(cx, 124, 24, GOLD)}</g>` + note(cx + 28, 118, 'North', 26) + note(cx + 28, 144, 'Star', 26);
  // the three places, and the ship at the first of them
  STOPS_V31.forEach((a, i) => { const t = (a - 90) * Math.PI / 180, q = R - 24; s += circ(cx + q * Math.cos(t), cy + q * Math.sin(t), 15, '#f7edd3', 1.6, SEPIA) + note(cx + q * Math.cos(t), cy + q * Math.sin(t) + 9, String(i + 1), 26, 'middle'); });
  s += `<g class="roundV31" style="transform:${turnV31(STOPS_V31[0])}">${g(`translate(0,${-R - 2}) scale(1.5)`, pth('M-15 -4 L15 -4 L10 4 L-11 4Z', '#a87d53', 1.4, SEPIA) + ln(0, -4, 0, -27, '#6a4327', 2) + pth('M-9 -24 L9 -24 C12 -17 12 -11 9 -7 L-9 -7 C-6 -11 -6 -17 -9 -24Z', '#f7edd3', 1.4, SEPIA))}</g>`;
  // what they see from each place
  const X = 318, W = 124, H = 98;
  [[158, ['up high']], [282, ['very low']], [406, ['gone! New', 'stars rise']]].forEach(([mid, words], i) => {
    const top = mid - H / 2, sea = 72;
    let p = rct(0, 0, W, H, '#33506e', 0, 'none');
    for (const [dx, dy] of [[12, 16], [106, 34], [26, 48], [110, 60], [92, 12]]) p += circ(dx, dy, 2, '#f7edd3', 0, 'none');
    if (i < 2) p += `<g class="see${i}V31">${star4(W / 2, i ? sea - 9 : 22, 15, '#f3d34a')}</g>`;
    else p += `<g class="see2V31">${pth('M66 8 L58 64 M40 36 L82 26', 'none', 2, '#f3d34a') + [[66, 9, 8], [58, 62, 9], [40, 36, 8], [82, 26, 8], [72, 44, 4]].map(([x, y, q]) => star4(x, y, q, '#f7edd3')).join('')}</g><g class="goneV31" style="opacity:0">${star4(W / 2, sea - 9, 15, '#f3d34a')}</g>`;
    p += rct(0, sea, W, H - sea, '#6d9cc6', 0, 'none') + ln(0, sea, W, sea, SEPIA, 2);
    s += `<clipPath id="seeV31${i}"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath>` + g(`translate(${X},${top})`, g('', p, { 'clip-path': `url(#seeV31${i})` }) + rct(0, 0, W, H, 'none', 2.4, SEPIA) + `<g class="ring${i}V31"${i ? ' style="opacity:0"' : ''}>${rct(-4, -4, W + 8, H + 8, 'none', 6, '#d4a22a', { rx: 4 })}</g>` + circ(0, 0, 16, '#f7edd3', 1.6, SEPIA) + note(0, 9, String(i + 1), 26, 'middle'));
    words.forEach((w, k) => { s += note(X + W + 14, mid + 8 + (k - (words.length - 1) / 2) * 30, w, 25); });
  });
  s += note(146, 434, 'the round', 26, 'middle') + note(146, 462, 'Earth hides it', 26, 'middle');
  return `<g data-tap="roundV31">${s}</g>`;
}
// Sail from stop a to stop b.
function sailToV31(c, a, b) {
  const pg = c.pg, q = k => pg.querySelector(k), down = y => `translate(0px,${y}px)`;
  const from = STOPS_V31[a], to = STOPS_V31[b], ms = b ? 1100 : 1300, rows = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20, e = easeV20(u); rows.push([u * ms, turnV31(f(from + (to - from) * e + Math.sin(u * Math.PI * 6) * 2.2))]); }
  playV20(pg, q('.roundV31'), 'transform', rows);
  pickV23(pg, [0, 1, 2].map(i => `ring${i}V31`), [[0, a], [ms - 300, b], [ms - 299, b]]);
  if (b === 0) { playV20(pg, q('.see0V31'), 'transform', [[ms - 300, down(66), 'ease-out'], [ms + 400, down(0)]]); c.soon(() => c.pop(494, 240, 'home again!', 34), ms - 100); }
  if (b === 1) { playV20(pg, q('.see1V31'), 'transform', [[ms - 300, down(-42), 'ease-in-out'], [ms + 700, down(0)]]); c.soon(() => c.pop(490, 240, 'down it goes…', 32), ms - 200); }
  if (b === 2) {
    playV20(pg, q('.goneV31'), 'opacity', [[ms - 301, 0, 'step-end'], [ms - 300, 1], [ms + 500, 1, 'step-end'], [ms + 510, 0], [ms + 511, 0]]);
    playV20(pg, q('.goneV31'), 'transform', [[ms - 300, down(0), 'ease-in'], [ms + 500, down(34)]]);
    playV20(pg, q('.see2V31'), 'transform', [[ms - 300, down(78)], [ms + 300, down(78), 'ease-out'], [ms + 1200, down(0)]]);
    c.soon(() => { c.pop(500, 364, 'hello!', 40); c.sparks(380, 390, 12, ['#fff4c0', '#ffffff'], 80, 4); }, ms + 900);
  }
}
const ROUND_V31 = [{ ms: 1900, go: c => sailToV31(c, 0, 1) }, { ms: 2400, go: c => sailToV31(c, 1, 2) }, { ms: 1750, go: c => sailToV31(c, 2, 0) }];
