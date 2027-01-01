/* =====================================================================
   PART FOUR · page 20: the hall
   The old lord's front hall, once very grand. It is a wet afternoon, and the
   front door stands open behind us on the left. Somebody has walked in with
   mud on his feet, over the polished tiles, to the door on the right, where
   there is candlelight and a clinking of coins. We don't say who he is until
   page 22; but he is so tall that he has knocked a hole over the front door
   with his head and his ears, and set the chandelier crooked.
   ===================================================================== */
const MUD_Hall4 = { rim: '#8a6238', dark: '#3f2a18', wet: '#5f4226', shine: '#a98a68' };
// The prints, from the front door to the far one: x, y, size, turn and which
// foot. The same print as Part Three's "puddle". The third is the deep one.
const STEPS_Hall4 = [[386, 550, .57, 12, 1], [514, 630, .8, 12, -1], [868, 714, 1.22, -5, 1], [1082, 602, .7, -60, -1], [990, 550, .54, -97, 1]];
const HOME_Hall4 = [142, 776, 1.5];   // where Boots stands, and his size
const DEEP_Hall4 = [852, 722];        // where he sinks

// Boots with one paw on his hip and the other held out at the mess.
BOOTS_POSES.messHall4 = {
  facing: 0, H: [0, -56], S: [0, -104], wh: 25, ws: 19, head: [0, -127, 5],
  legs: [[[-10, -56], [-12, -32], [-13, -10]], [[10, -56], [12, -32], [13, -10]]],
  arms: [[[-16, -98], [-33, -80], [-22, -63]], [[16, -98], [36, -86], [60, -92], true]],
  tail: 'M-16 -46 C-42 -46 -56 -70 -50 -96 C-46 -112 -32 -110 -36 -100'
};
// Falling through the air, paws and boots flung out.
BOOTS_POSES.flingHall4 = {
  facing: 0, H: [0, -56], S: [0, -104], wh: 25, ws: 19, head: [0, -127, 0],
  legs: [[[-10, -56], [-30, -44], [-40, -26]], [[10, -56], [30, -44], [40, -26]]],
  arms: [[[-16, -98], [-36, -108], [-46, -126]], [[16, -98], [36, -108], [46, -126]]],
  tail: 'M-16 -46 C-42 -46 -56 -70 -50 -96 C-46 -112 -32 -110 -36 -100'
};
// Muddy from top to toe: every colour but his eyes turned to mud.
function mudCatHall4(svg) {
  const M = { [CAT.fur]: '#7d5830', [CAT.dark]: '#5a3d20', [CAT.white]: '#94703f', [CAT.pink]: '#6b4a2a', [LEATHER.boot]: '#6a4826', [LEATHER.cuff]: '#7d5830', [LEATHER.shine]: '#94703f', [LEATHER.strap]: '#4a3018', [GOLD]: '#8a6238' };
  for (const k in M) svg = svg.split(k).join(M[k]);
  return svg;
}
// One raised eyebrow, over his left eye (on the right of the picture).
function browHall4() {
  return g('rotate(5 0 -109)', pth('M3 -140 Q9 -150 17 -143', 'none', 2.6) + pth('M-14 -136 Q-9 -138 -4 -135', 'none', 2.4));
}

// One muddy print on the polished floor.
function printHall4(p) {
  const M = MUD_Hall4, up = [p[0], p[1] + 7 * p[2], p[2] * .96, p[3], p[4]];
  let s = onGroundFootprint3(p, footShapeFootprint3(M.dark, 32, M.dark) + footShapeFootprint3(M.rim, 25, M.rim) + footShapeFootprint3(M.dark, 5, M.dark));
  s += onGroundFootprint3(up, footShapeFootprint3(M.wet));
  // wet light along the far side of the sole, and in each toe
  s += onGroundFootprint3(up, pth('M-116 -8 C-104 -30 -80 -38 -50 -34 M10 -44 C34 -58 60 -62 78 -46', 'none', 9, M.shine, { 'stroke-linecap': 'round' }) + TOES_Footprint3.map(([x, y, r]) => pth(`M${x - r * .5} ${y - r * .3} q${f(r * .4)} ${f(-r * .5)} ${f(r * .9)} -2`, 'none', 6, M.shine)).join(''));
  return s;
}
// Splashes of mud thrown out round a print.
function splatsHall4() {
  const r = rng(6720); let s = '';
  for (const p of STEPS_Hall4) for (let i = 0; i < 9; i++) {
    const a = r() * 6.28, d = 175 + r() * 60, [x, y] = atFootprint3(p, Math.cos(a) * d, Math.sin(a) * d * .8), q = (4 + r() * 8) * p[2];
    if (y > 512 && y < 792) s += ell(x, y, q * 1.5, q * .7, MUD_Hall4.rim, 1.4, MUD_Hall4.dark);
  }
  return s;
}

// Somebody's head from the front, with nothing in it: a small skull, a big
// jaw and two long ears. Its middle at 0,0, about 270 across the ears.
function headPathHall4() {
  const ear = k => `M${k * 60} -30 C${k * 92} -52 ${k * 128} -46 ${k * 136} -18 L${k * 118} -14 L${k * 124} 2 C${k * 104} 14 ${k * 78} 10 ${k * 60} 6Z`;
  return 'M-34 -84 C-58 -78 -64 -48 -70 -18 C-92 2 -96 46 -70 66 C-48 84 48 84 70 66 C96 46 92 2 70 -18 C64 -48 58 -78 34 -84 C14 -92 -14 -92 -34 -84Z ' + ear(-1) + ' ' + ear(1);
}

// The wet afternoon, through the front door: the path, the gate and the logs.
function outsideHall4() {
  let s = rct(60, 40, 330, 480, '#93a1ae', 0, 'none');
  for (const [x, y, w] of [[120, 176, 90], [312, 200, 84], [236, 270, 120], [226, 140, 70]]) s += cloud(x, y, w).replace(/#fdfdfb/g, '#75838f').replace(/#8fa6c4/g, '#55626e').replace(/#b8c8dc/g, '#5f6d79');
  s += pth('M60 420 C150 396 290 404 400 392 L400 520 L60 520Z', '#a9a064', 2.4, '#6a6234');
  s += pth('M196 424 L244 424 L300 520 L140 520Z', '#cbb98c', 2, '#8f7d52');
  s += g('translate(220,446) scale(.36)', manorGate({ reach: 420 }));
  s += longLog(256, 494, 120, 13, 0) + longLog(270, 470, 110, 13, 0);
  const q = rng(672); let d = '';
  for (let i = 0; i < 44; i++) d += `M${f(70 + q() * 310)} ${f(60 + q() * 430)} l-5 22`;
  return s + pth(d, 'none', 2, 'rgba(225,238,248,.8)');
}

// The chandelier, hanging from 0,0: a gold ring of candles, all unlit. It was
// knocked by something very tall: one arm is bent.
function chandelierHall4() {
  const C = '#a9873f';
  let s = ln(0, 0, 0, 62, INK, 5) + ln(0, 0, 0, 62, C, 2.4) + ell(0, 118, 92, 20, 'none', 9) + ell(0, 118, 92, 20, 'none', 5, C);
  s += pth('M0 60 C-12 74 -12 92 0 104 C12 92 12 74 0 60Z', C, 2.4) + circ(0, 134, 8, C, 2.2);
  for (const x of [-88, 0, 88]) s += pth(`M0 78 Q${x * .7} 78 ${x} 112`, 'none', 5.5) + pth(`M0 78 Q${x * .7} 78 ${x} 112`, 'none', 2.6, C);
  for (const [x, y, a] of [[-88, 114, 0], [-50, 132, 0], [44, 134, 0], [92, 114, 62]]) s += g(`translate(${x},${y}) rotate(${a})`, rct(-5, -34, 10, 32, '#e6dcc2', 2) + ln(0, -34, 0, -40, INK, 2) + ell(0, 0, 11, 4.5, C, 2));
  return s + pth('M-60 124 Q-30 150 0 136 Q34 152 62 122', 'none', 1.4, 'rgba(240,238,230,.8)');
}

// A coat-stand that somebody has leaned on. Its foot at 0,0, about 200 tall.
function coatStandHall4() {
  const d = 'M0 -8 C6 -70 8 -110 -6 -136 C-22 -164 -52 -160 -58 -128', W = '#6d4427';
  let s = pth('M0 -20 L-26 0 M0 -20 L26 0 M0 -20 L4 2', 'none', 10) + pth('M0 -20 L-26 0 M0 -20 L26 0 M0 -20 L4 2', 'none', 5.6, W);
  s += pth(d, 'none', 12) + pth(d, 'none', 7.4, W);
  for (const [x, y, u, v] of [[-58, -128, -20, -8], [-58, -128, 18, -6], [-40, -157, -12, -18], [-10, -142, 16, -14]]) s += pth(`M${x} ${y} q${u} ${v * .2} ${u} ${v}`, 'none', 8) + pth(`M${x} ${y} q${u} ${v * .2} ${u} ${v}`, 'none', 4, W);
  return s + circ(-58, -122, 8, GOLD, 2.2) + pth('M3 -92 l9 -5 M4 -84 l10 -2', 'none', 2, '#d9b58a');
}

function pHall4() {
  const F = 500, oak = '#6b5340', oakD = '#4a3a2e';
  let s = rct(-10, -10, 1220, F + 20, '#a8957b', 0, 'none');
  // the old lord's owls on the wallpaper, as in the long room
  for (let y = 96; y < 330; y += 62) for (let x = 20 + (y % 124 ? 46 : 0); x < 1200; x += 92) s += g(`translate(${x},${y}) scale(.9)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#8a7b68', { opacity: .6 }));
  s += rct(-10, 352, 1220, F - 352, oak, 2.6) + rct(-10, 344, 1220, 12, oakD, 2.4);
  for (let x = 340; x < 880; x += 74) s += rct(x, 372, 54, 100, 'none', 2.2, oakD);
  for (const x of [2, 1126]) s += rct(x, 372, 62, 100, 'none', 2.2, oakD);
  s += rct(-10, F - 20, 1220, 22, oakD, 2.6);
  s += rct(-10, -10, 1220, 48, oakD, 3);

  // ---- the floor: polished tiles, running away from us ----
  const V = [600, 330], at = (u, y) => V[0] + u * (y - V[1]);
  const rows = [F, 522, 551, 590, 644, 716, 812], T = .42;
  s += rct(-10, F, 1220, 310, '#c9b690', 2.8);
  let dark = '';
  for (let j = 0; j < rows.length - 1; j++) for (let i = -10; i < 10; i++) if ((i + j) % 2) {
    const [a, b] = [rows[j], rows[j + 1]];
    dark += `M${f(at(i * T, a))} ${a} L${f(at((i + 1) * T, a))} ${a} L${f(at((i + 1) * T, b))} ${b} L${f(at(i * T, b))} ${b}Z `;
  }
  s += pth(dark, '#a5937a', 0, 'none');
  let lines = '';
  for (let i = -10; i <= 10; i++) lines += `M${f(at(i * T, F))} ${F} L${f(at(i * T, 812))} 812 `;
  for (const y of rows.slice(1)) lines += `M-10 ${y} H1210 `;
  s += pth(lines, 'none', 1.6, '#83725a');
  // the shine on it: grey daylight, and the light from the other room
  s += pth('M112 502 L328 502 L470 640 L150 640Z', 'rgba(225,236,242,.42)', 0, 'none') + pth('M500 502 L720 502 L744 580 L476 580Z', 'rgba(90,30,30,.13)', 0, 'none');

  // ---- the stairs, and the tall window on the landing ----
  s += rct(544, 128, 132, 176, MANOR.trim, 3) + rct(556, 140, 108, 164, '#8795a2', 2.4) + rct(556, 140, 108, 164, 'url(#leaded)', 0, 'none', { opacity: .45 }) + rct(605, 140, 9, 164, MANOR.trim, 2) + rct(556, 206, 108, 9, MANOR.trim, 2);
  s += rct(516, 300, 188, 14, oakD, 2.4);
  for (let i = 0; i < 9; i++) {
    const y = 314 + i * 20.7, w = 94 + i * 3.4;
    s += rct(610 - w, y, w * 2, 20.7, i % 2 ? '#7d5c41' : '#856347', 2.2) + rct(610 - w * .56, y, w * 1.12, 20.7, '#8d3236', 1.8) + ln(610 - w * .56, y + 17, 610 + w * .56, y + 17, '#c9a04b', 2.4);
  }
  for (const k of [-1, 1]) {
    const X = t => 610 + k * (96 + 34 * t), Y = t => 244 + 176 * t;
    for (let i = 1; i < 7; i++) s += rct(X(i / 7) - 4, Y(i / 7), 8, 72, '#8a6545', 1.8);
    s += limb(`M${f(X(0))} ${Y(0)} L${f(X(1))} ${Y(1)}`, 11, '#6d4427');
    s += rct(X(1) - 13, Y(1) - 6, 26, 88, '#6d4427', 2.8) + rct(X(1) - 18, Y(1) - 14, 36, 12, '#8a6545', 2.4) + g(`translate(${f(X(1))},${Y(1) - 36}) scale(.74)`, pth('M-17 30 C-24 4 -20 -18 -15 -28 L-9 -18 L0 -22 L9 -18 L15 -28 C20 -18 24 4 17 30Z', '#a9873f', 2.8) + circ(-7, -8, 6, '#e8dfca', 1.8) + circ(7, -8, 6, '#e8dfca', 1.8) + circ(-7, -8, 2, INK, 0, 'none') + circ(7, -8, 2, INK, 0, 'none') + pth('M-3 -1 L0 4 L3 -1Z', '#6d4427', 1.4));
  }

  // ---- the front door, and the hole over it ----
  const arch = 'M116 502 L116 300 Q116 206 220 202 Q324 206 324 300 L324 502Z';
  s += pth('M92 502 L92 296 Q92 182 220 178 Q348 182 348 296 L348 502Z', MANOR.trim, 3) + pth('M92 420 h24 M92 340 h24 M324 420 h24 M324 340 h24', 'none', 2, MANOR.shade);
  // the hole: broken brick all round it, then the wet afternoon through it.
  // (The skull and the ears are three shapes, so three pieces of clip.)
  const parts = headPathHall4().split(/(?<=Z) /), hole = d => g('translate(220,178) scale(.98)', d);
  s += hole([[INK, 28], ['#b8694c', 21], [INK, 6]].map(([col, w]) => parts.map(d => pth(d, col, w, col)).join('')).join('')) + pth(arch, 'none', 6);
  s += `<clipPath id="doorHall4"><path d="${arch}"/>${parts.map(d => `<path d="${d}" transform="translate(220,178) scale(.98)"/>`).join('')}</clipPath><g clip-path="url(#doorHall4)">${outsideHall4()}</g>`;
  s += pth('M352 132 l16 -12 l4 -14 M364 176 l18 6 l10 -5 M84 136 l-16 -10 l-2 -14 M76 178 l-18 8 M262 82 l10 -14 l-3 -12', 'none', 2.4, '#55442f');
  // the door itself, swung back against the wall
  s += pth('M92 502 L92 296 Q90 262 78 240 L44 262 L44 520Z', MANOR.door, 3) + pth('M60 254 V512 M76 242 V506', 'none', 1.8, '#2f4433') + circ(54, 400, 5.5, GOLD, 1.8);
  s += rct(108, 496, 224, 11, '#cfc3a6', 2.6);
  // bits of brick and plaster on the floor
  for (const [x, y, a] of [[84, 524, 12], [352, 516, -20], [104, 536, 40]]) s += g(`translate(${x},${y}) rotate(${a})`, rct(-11, -6, 22, 12, '#b8694c', 2));

  // ---- the doormat: tiny, spotless, and right in the way ----
  let mat = pth('M176 517 L264 517 L276 545 L164 545Z', '#d9b46a', 2.8) + pth('M184 522 L256 522 L264 540 L176 540Z', 'none', 2.2, '#8d3236');
  mat += pth('M176 517 l-3 -5 M190 517 l-1 -5 M205 517 v-5 M220 517 v-5 M235 517 v-5 M250 517 l1 -5 M264 517 l3 -5 M164 545 l-3 6 M182 545 l-2 6 M201 545 l-1 6 M220 545 v6 M239 545 l1 6 M258 545 l2 6 M276 545 l3 6', 'none', 2.4, '#8f6d2e');
  mat += `<text x="220" y="538" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="17" fill="#7b1f1c">WIPE!</text>`;
  mat += `<g class="gleamHall4">${star4(180, 520, 13, '#fff8d8') + star4(262, 540, 15, '#fff8d8') + star4(222, 512, 10, '#fff8d8')}</g>`;
  s += `<g data-tap="matHall4" data-px="220" data-py="470">${rct(136, 362, 192, 196, 'transparent', 0, 'none')}<g class="matHall4">${g('translate(46,0) scale(.86,1)', mat)}</g></g>`;

  s += g('translate(826,508) scale(.86)', coatStandHall4());

  // ---- the big door, not quite shut ----
  const X0 = 884, X1 = 1096, Y0 = 92;
  s += rct(X0 - 26, Y0 - 26, X1 - X0 + 52, F - Y0 + 28, MANOR.trim, 3) + rct(X0 - 38, Y0 - 42, X1 - X0 + 76, 22, MANOR.trim, 3);
  // the lintel, bumped
  s += pth('M956 50 L966 66 L980 60 L992 74 L1006 60 L1018 68 L1028 50Z', '#a8957b', 0, 'none') + pth('M956 50 L966 66 L980 60 L992 74 L1006 60 L1018 68 L1028 50', 'none', 2.6) + pth('M992 74 l-5 9 l4 8 M966 66 l-8 8', 'none', 2.2, '#55442f');
  let inside = rct(X0, Y0, X1 - X0, F - Y0, '#e3a548', 0, 'none') + circ(990, 420, 260, 'url(#glowWarm)', 0, 'none');
  // on the far wall, somebody's shadow, with a coin
  const K = '#4a2a1c';
  inside += `<g class="shadeHall4">${g('translate(987,288) scale(.66)', parts.map(d => pth(d, K, 0, 'none')).join('') + pth('M-150 260 C-150 120 -96 70 0 66 C96 70 150 120 150 260 V400 H-150Z', K, 0, 'none') + pth('M-60 42 C-90 66 -128 62 -126 42 C-124 30 -108 34 -111 45 M60 42 C90 66 128 62 126 42 C124 30 108 34 111 45', 'none', 7, K, { 'stroke-linecap': 'round' }))}</g>`;
  s += `<clipPath id="gapHall4"><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${F - Y0}"/></clipPath><g clip-path="url(#gapHall4)">${inside}</g>`;
  const leaf = (x, w, k) => {
    let t = rct(x, Y0, w, F - Y0, '#75492c', 3);
    for (const [y, h] of [[Y0 + 18, 96], [Y0 + 132, 128], [Y0 + 278, 112]]) t += rct(x + 14, y, w - 28, h, '#855535', 2.4, '#4a2c18') + rct(x + 22, y + 8, w - 44, h - 16, 'none', 1.6, '#4a2c18');
    return t + circ(k > 0 ? x + 9 : x + w - 9, 318, 7, GOLD, 2.2);
  };
  const doors = `<g class="leafLHall4">${leaf(X0, 88, -1)}</g><g class="leafRHall4">${leaf(990, 106, 1)}</g>` + rct(X0, Y0, X1 - X0, F - Y0, 'none', 3);
  // the light it lets out across the floor
  s += `<g class="spillHall4">${pth('M970 502 L992 502 L960 640 L880 640Z', 'rgba(255,205,100,.6)', 0, 'none')}</g><g class="wideHall4">${pth('M912 502 L1040 502 L1090 690 L800 690Z', 'rgba(255,205,100,.5)', 0, 'none')}</g>`;
  s += `<g data-tap="doorHall4" data-px="990" data-py="250">${doors}</g>` + `<g class="glowHall4" style="pointer-events:none">${circ(981, 330, 96, 'url(#glowWarm)', 0, 'none', { opacity: .5 })}</g>`;

  // ---- the prints ----
  s += splatsHall4();
  let prints = '';
  [4, 0, 1, 3, 2].forEach(i => {
    const p = STEPS_Hall4[i];
    prints += `<g class="printHall4" style="animation-delay:${f(i * .5)}s;transform-origin:${p[0]}px ${p[1]}px">${printHall4(p)}<g class="lightHall4" style="animation-delay:${f(i * .5)}s">${onGroundFootprint3([p[0], p[1] + 7 * p[2], p[2] * .96, p[3], p[4]], footShapeFootprint3('#ffd772', 7, '#fff3c0'))}</g></g>`;
  });
  s += `<g data-tap="squelchHall4" data-px="700" data-py="560">${prints}</g>`;

  s += `<g class="chandHall4" style="transform-origin:610px 38px">${g('translate(610,38) rotate(11)', chandelierHall4())}</g>`;
  s += rct(-10, -10, 1220, 830, 'rgba(38,34,56,.15)', 0, 'none', { 'pointer-events': 'none' });

  // ---- Boots, and Boots up to his ears ----
  const [bx, by, bk] = HOME_Hall4, say = bootsUp('messHall4', { eyes: 'open', talk: true }) + browHall4();
  s += ell(bx, by + 2, 66, 9, 'rgba(30,20,10,.35)', 0, 'none', { class: 'footHall4' });
  s += `<g data-tap="hopHall4" data-px="160" data-py="520">${rct(bx - 90, by - 236, 200, 246, 'transparent', 0, 'none')}<g class="pathHall4">${g(`translate(${bx},${by})`, `<g class="hopHall4">${g(`scale(${bk})`, `<g class="cleanHall4">${say}</g><g class="flyHall4">${mudCatHall4(bootsUp('flingHall4', { eyes: 'wide', talk: true }))}</g><g class="muddyHall4"><g class="shakeHall4">${mudCatHall4(bootsUp('messHall4', { eyes: 'closed' }))}</g></g>`)}</g>`)}</g></g>`;
  const [dx, dy] = DEEP_Hall4;
  s += `<clipPath id="mudHall4"><path d="M${dx - 160} 300 H${dx + 160} V${dy} Q${dx} ${dy + 14} ${dx - 160} ${dy}Z"/></clipPath>`;
  s += `<g class="deepHall4" style="pointer-events:none"><g clip-path="url(#mudHall4)">${g(`translate(${dx},${dy})`, `<g class="sinkHall4">${g('scale(1.36)', bootsUp('stand', { eyes: 'wide' }))}</g>`)}</g>` +
    pth(`M${dx - 74} ${dy + 2} Q${dx} ${dy + 24} ${dx + 74} ${dy + 2} M${dx - 100} ${dy + 9} Q${dx} ${dy + 38} ${dx + 100} ${dy + 9}`, 'none', 4, MUD_Hall4.shine, { 'stroke-linecap': 'round' }) +
    [[-34, 13, 9], [40, 12, 7], [58, 22, 5]].map(([x, y, r]) => circ(dx + x, dy + y, r, MUD_Hall4.rim, 2, MUD_Hall4.dark)).join('') + '</g>';
  return s;
}

// Boots hops from print to print, and the last one is deeper than it looks.
// Gloop! Up to his ears. Then POP! he shoots out, flies all the way back to
// where he began, brown from top to toe, and shakes himself clean.
function tapHopHall4(c) {
  if (c.pg.classList.contains('hopsHall4')) return;
  if (reduceMotion.matches) {
    // no hopping: just Boots in the mud for a moment, and back
    c.once(c.pg, 'hopsHall4', 2200);
    c.pop(850, 500, 'gloop!', 60);
    return;
  }
  c.once(c.pg, 'hopsHall4', 7600);
  c.pop(400, 390, 'hop!', 40, 450);
  c.pop(540, 440, 'hop!', 46, 1150);
  c.pop(850, 480, 'gloop!', 66, 2050);
  c.pop(850, 510, 'POP!', 110, 3900);
  c.later(() => c.sparks(850, 700, 18, [MUD_Hall4.rim, MUD_Hall4.wet, '#7d5830'], 230, 1), 3900);
  c.pop(230, 480, 'shake, shake!', 46, 5000);
  for (const t of [5150, 5500, 5850]) c.later(() => c.sparks(142, 640, 14, [MUD_Hall4.rim, MUD_Hall4.wet, '#7d5830'], 210, 2.6), t);
}
// The prints squelch, one by one, across the hall to the far door.
function tapSquelchHall4(c) {
  if (c.pg.classList.contains('squelchHall4') || c.pg.classList.contains('hopsHall4')) return;
  c.once(c.pg, 'squelchHall4', 3700);
  [[390, 500, 'squelch…', 36], [500, 570, 'squelch…', 44], [850, 630, 'squelch…', 56], [1020, 556, 'SQUELCH…', 54], [930, 450, 'SQUELCH!', 86]].forEach(([x, y, w, k], i) => c.pop(x, y, w, k, 80 + i * 500));
}
// The far door creaks open a little way. Clink, clink: and who is that?
function tapDoorHall4(c) {
  if (c.pg.classList.contains('peepHall4')) return;
  c.once(c.pg, 'peepHall4', 4200);
  c.pop(850, 190, 'creeeak…', 36);
  c.pop(860, 440, 'clink,', 48, 1250);
  c.pop(1110, 480, 'clink!', 54, 1900);
  for (const t of [1250, 1900]) c.later(() => c.sparks(987, 470, 7, ['#f0c94e', '#fff3c0', '#e6bd55'], 90, 1), t);
}
function tapMatHall4(c) {
  c.once(c.pg, 'gleamsHall4', 2200);
  c.pop(300, 450, 'as good as new!', 40);
}
const ROBIN_Hall4 = [482, 364, 1, false];
const TAPS_Hall4 = { hopHall4: tapHopHall4, squelchHall4: tapSquelchHall4, doorHall4: tapDoorHall4, matHall4: tapMatHall4 };

/* ---------- beside the words ---------- */
// The same soft mud, cut in half, and three who have stood on it, all drawn to
// one scale: 1 cm is one unit. What counts is the weight on each bit of foot.
// A duck: about 1 kg on two broad feet, so it barely marks the mud. A man:
// some ten times as much on each bit of foot. Somebody the same shape as a man
// but six or seven times as tall would press six or seven times as hard again.
function duckHall4() {
  let s = pth('M-4 -12 L-6 0 M7 -12 L6 0', 'none', 4, '#c9782a') + pth('M-12 1 L-2 1 L-5 -5Z M0 1 L11 1 L7 -5Z', '#e0913a', 1.4);
  s += pth('M-34 -30 C-24 -20 -26 -10 0 -9 C20 -9 26 -20 20 -32 C4 -40 -14 -34 -24 -30Z', '#b9a48a', 2.2) + pth('M-18 -29 C-4 -34 8 -30 10 -22 C0 -14 -12 -16 -18 -29Z', '#8c7458', 1.6);
  s += pth('M10 -30 C12 -40 10 -46 12 -52 C16 -62 32 -60 32 -49 C32 -42 26 -40 25 -26 C20 -18 10 -22 10 -30Z', '#3f6b4a', 2.2) + pth('M10 -31 Q18 -26 26 -31', 'none', 3, '#f4ecd6');
  return s + pth('M31 -52 L45 -48 Q44 -43 30 -45Z', '#e0b03a', 1.8) + circ(24, -51, 2, INK, 0, 'none');
}
function vHall4() {
  let s = vigSheet('A Heavy Foot Sinks Deep', 6720, 31);
  const G = 300, B = 398, M = MUD_Hall4;
  // the mud, with three dents in its top: duck, man, and the big one with the
  // four toes along the right of it
  const top = `M34 ${G} L74 ${G} q2 3 6 3 q5 0 7 -3 L96 ${G} q2 3 6 3 q5 0 7 -3 L192 ${G} C193 ${G + 14} 196 ${G + 13} 206 ${G + 12} L215 ${G + 12} C219 ${G + 12} 219 ${G + 6} 219 ${G} L228 ${G} C229 ${G + 14} 232 ${G + 13} 242 ${G + 12} L251 ${G + 12} C255 ${G + 12} 255 ${G + 6} 255 ${G}`;
  const big = `L352 ${G} C358 ${G - 14} 372 ${G - 14} 378 ${G} C378 ${G + 60} 392 ${G + 72} 420 ${G + 68} C448 ${G + 62} 456 ${G + 66} 478 ${G + 70} C500 ${G + 72} 506 ${G + 60} 510 ${G + 58} C524 ${G + 74} 540 ${G + 56} 538 ${G} C542 ${G - 12} 552 ${G - 12} 566 ${G}`;
  s += `<clipPath id="cutHall4"><path d="${top} ${big} L566 ${B} L34 ${B}Z"/></clipPath><g clip-path="url(#cutHall4)">${rct(30, 270, 540, 140, '#8a6238', 0, 'none')}`;
  const q = rng(6721);
  for (let i = 0; i < 70; i++) s += ell(36 + q() * 528, 290 + q() * 104, 2 + q() * 4, 1.6 + q() * 2, i % 3 ? '#6b4a28' : '#b08a58', 0, 'none');
  s += '</g>' + pth(`${top} ${big} L566 ${B} L34 ${B}Z`, 'none', 2.8, SEPIA) + pth(`${top} ${big}`, 'none', 4.4, M.dark);
  // the duck, the man, and Boots looking in
  s += g(`translate(92,${G + 3})`, duckHall4());
  s += g(`translate(224,${G + 9}) scale(.74)`, person(TOWNMAN, { arms: { L: 'hip', R: 'down' }, face: { eyes: 'open', look: 1, mouth: 'puzzled' } }));
  s += g(`translate(330,${G}) scale(.5)`, fineLines(bootsUp('bowHalf', { eyes: 'wide' }), 1.5));
  // the big print: how deep it is, and nobody in it
  s += pth(`M384 ${G} H532`, 'none', 2, SEPIA, { 'stroke-dasharray': '7 6' }) + arrow(456, G + 4, 456, G + 58, 3);
  s += note(458, 252, '?', 150, 'middle');
  s += note(96, 430, 'a duck', 26, 'middle') + note(224, 430, 'a man', 26, 'middle') + note(458, 430, 'who?', 26, 'middle');
  return s + note(300, 468, 'More weight on each bit of foot: a deeper print.', 24, 'middle');
}
const NOTE_Hall4 = 'The front hall of the old lord’s house, on a wet afternoon. It was grand once: a chequered floor, a red-carpeted staircase with brass owls, a chandelier. Now the front door stands open to the rain, and over it, right through the wall, is a hole the shape of a big head with two long ears. The chandelier hangs crooked, the coat-stand is bent double, and the top of the far door is chipped. Five huge muddy prints, each with four round toes, cross the clean floor to that door, where there is candlelight. By the front door lies a tiny doormat that says WIPE!, perfectly clean. Boots, in his boots, holds out a paw at the mess with one eyebrow up. Tap Boots and he hops from print to print, sinks up to his ears in the biggest, pops out brown all over and shakes himself clean; tap the prints and they squelch one by one to the door; tap the door and it creaks open on a great shadow and a clink of coins; tap the doormat and it gleams. Beside it, the same soft mud cut in half: a duck hardly marks it, a man leaves a small dent, and the big print goes down much further, because there was more weight on each bit of that foot. Boots peers in, wondering whose it is. Tap it and the mud closes up and a duck hops down, plip; tap again and the man steps down, stomp; and again, THUD, an enormous four-toed foot comes down, and squelches out to leave its print.';
