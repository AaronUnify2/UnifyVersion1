/* =====================================================================
   PAGE 27 · the clock that stopped
   The clock had stopped, so the ogre thumped it. BOING! Now it was worse.
   So Boots looked inside, and moved one little cog. Tick, tock.
   The old lord's tall clock leans over with its door hanging open and a
   spring sticking out. Two cogs have a gap between them, with an empty peg
   in it, and Boots, in his little glasses, is standing on "Mills and Cogs"
   with his paw on the little cog that belongs there. Behind it the ogre's
   fist is just coming up off the top, and he can't think why it didn't work.
   Tap the ogre (or the top of the clock) and he thumps it again, and every
   thump makes it worse. Tap Boots (or the works) and he mends it.
   ===================================================================== */

/* ---------- where things are ---------- */
// The clock's foot in the picture, how far it leans (degrees, about its right
// foot), and its three cogs: radius, number of teeth, and place, measured
// from the clock's foot. All three have teeth the same size, so they fit.
const CLK_Clock4 = { x: 584, y: 728, lean: 4, pivot: 150 };
const COGS_Clock4 = {
  A: { r: 70, n: 24, x: 38, y: -306, col: '#c39a4c' },
  B: { r: 23.33, n: 8, x: -42.8, y: -259.4, col: '#ffd24a' },
  C: { r: 46.67, n: 16, x: -49, y: -189.7, col: '#b8763f' }
};
// How far the little cog has slipped from its peg, and how it is tilted.
const SLIP_Clock4 = [-42, -30, 17];
// The springs: the first is out from the start, the others only come out when
// the ogre thumps. [x, y, which way it points, length]
const SPRINGS_Clock4 = [[-150, -432, -80, 88], [92, -112, 118, 120], [-96, -574, -24, 96], [-104, -96, -140, 104]];
const OGRE_AT_Clock4 = [986, 772, 1.2], BOOTS_AT_Clock4 = [384, 712, 1.9];

/* ---------- the works ---------- */
// How far round each cog must be turned to begin with, so that a tooth of one
// always sits in a gap of the next.
function phases_Clock4() {
  const { A, B, C } = COGS_Clock4, deg = 180 / Math.PI;
  const ab = Math.atan2(B.y - A.y, B.x - A.x) * deg, bc = Math.atan2(C.y - B.y, C.x - B.x) * deg;
  const b = ab + 180 + 180 / B.n;
  return { A: ab, B: b, C: bc + 180 - (b - bc) * B.r / C.r + 180 / C.n };
}
// One cog with proper teeth, its middle at 0,0.
function gear_Clock4({ r, n, col }) {
  const step = Math.PI * 2 / n, P = (q, a) => `${f(Math.cos(a) * q)} ${f(Math.sin(a) * q)}`;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = i * step;
    d += `${i ? 'L' : 'M'}${P(r - 6.5, a - step * .31)} L${P(r + 5, a - step * .14)} L${P(r + 5, a + step * .14)} L${P(r - 6.5, a + step * .31)} `;
  }
  let s = pth(d + 'Z', col, 2.4);
  if (r > 30) {
    // four windows cut in it, so we can see it turn
    const o = r * .74, i = r * .34;
    for (let k = 0; k < 4; k++) s += pth(arcBand(i, o, k * Math.PI / 2 + .2, (k + 1) * Math.PI / 2 - .2), '#33241a', 2);
    s += circ(0, 0, r * .86, 'none', 1.4, 'rgba(255,240,190,.55)');
  } else for (let k = 0; k < 4; k++) s += circ(Math.cos(k * Math.PI / 2) * r * .44, Math.sin(k * Math.PI / 2) * r * .44, r * .12, '#7a5220', 0, 'none');
  return s + circ(0, 0, Math.max(6, r * .16), '#f3dd9a', 2) + circ(0, 0, 2.6, '#4a3216', 0, 'none');
}
// A spring, standing on 0,0 and pointing up, with a loop at the end of it.
function spring_Clock4(len) {
  const n = Math.round(len / 11);
  let d = `M0 6 L0 0`;
  for (let i = 0; i < n; i++) { const y = -i * len / n, h = len / n; d += ` C22 ${f(y + 3)} 22 ${f(y - h * .7)} 0 ${f(y - h * .55)} C-20 ${f(y - h * .4)} -20 ${f(y - h * 1.1)} 0 ${f(y - h)}`; }
  return pth(d, 'none', 7.4, INK) + pth(d, 'none', 4, '#c9d2d8') + circ(0, -len - 6, 6.5, '#e2574a', 2.2);
}
// The cuckoo, its feet at 0,0, facing left. dizzy: eyes going round.
function cuckoo_Clock4(dizzy) {
  let s = pth('M22 -20 L52 -34 L46 -14Z', '#3f6f95', 2.2) + ell(4, -26, 27, 21, '#5b93bd', 2.6) + ell(-4, -20, 16, 13, '#f1ead2', 0, 'none');
  s += pth('M6 -34 C22 -38 34 -28 36 -16 C24 -12 10 -16 6 -34Z', '#3f6f95', 2) + circ(-17, -48, 18, '#5b93bd', 2.6);
  s += pth('M-32 -54 L-56 -56 L-34 -46Z', '#f0b23c', 2) + pth('M-33 -45 L-50 -38 L-29 -38Z', '#e09a28', 2);
  s += pth('M-14 -65 q-2 -12 8 -14 M-10 -64 q4 -9 13 -8', 'none', 3, '#3f6f95');
  if (dizzy) s += circ(-21, -52, 8.6, '#fff', 1.8) + pth('M-21 -52 q3 -3 4 1 q-1 5 -6 3 q-4 -5 1 -9 q7 -2 9 4', 'none', 1.7);
  else s += circ(-21, -52, 7.4, '#fff', 1.8) + circ(-23, -52, 3.4, INK, 0, 'none') + circ(-24, -53.5, 1.2, '#fff', 0, 'none');
  return s;
}

/* ---------- the clock ---------- */
function case_Clock4() {
  const W = '#96592f', D = '#6f3e20', L = '#b8763f';
  const ph = phases_Clock4(), { A, B, C } = COGS_Clock4;
  let s = '';
  // the springs that come out of the sides and the top start behind the case
  const spring = i => { const [x, y, a, len] = SPRINGS_Clock4[i]; return g(`translate(${x},${y}) rotate(${a})`, `<g class="spr${i}_Clock4"${i ? ' opacity="0"' : ''}>${spring_Clock4(len)}</g>`); };
  s += spring(0) + spring(2);
  // the long middle of the case, the plinth it stands on, and its feet
  s += rct(-138, -400, 276, 345, W, 3.2) + rct(-160, -62, 320, 54, W, 3.2) + rct(-168, -70, 336, 14, L, 2.8) + rct(-148, -48, 296, 28, 'none', 2, D);
  for (const x of [-132, 132]) s += pth(`M${x - 24} -10 L${x + 24} -10 L${x + 18} 0 L${x - 18} 0Z`, D, 2.8);
  // looking in: dark inside
  s += rct(-126, -394, 252, 326, D, 2.6) + rct(-118, -386, 236, 310, '#33241a', 2.6);
  for (const x of [-60, 0, 60]) s += ln(x, -384, x, -78, 'rgba(0,0,0,.25)', 2);
  // the pendulum
  s += `<g class="pend_Clock4" transform="rotate(${-CLK_Clock4.lean} 0 -384)">${ln(0, -384, 0, -112, INK, 8) + ln(0, -384, 0, -112, '#d9b25a', 4) + circ(0, -110, 25, GOLD, 2.8) + circ(0, -110, 15, 'none', 1.6, '#93641c')}</g>`;
  // the cogs, and the empty peg between them with its place marked round it
  s += circ(B.x, B.y, B.r + 8, 'none', 2.6, '#ffe28a', { 'stroke-dasharray': '6 6', class: 'place_Clock4' }) + circ(B.x, B.y, 6, '#e8d6a0', 2) + circ(B.x, B.y, 2.2, INK, 0, 'none');
  for (const [k, q] of [['A', A], ['C', C]]) s += g(`translate(${q.x},${q.y})`, `<g class="cog${k}_Clock4">${g(`rotate(${f(ph[k])})`, gear_Clock4(q))}</g>`);
  s += g(`translate(${B.x},${B.y})`, `<g class="slip_Clock4" transform="translate(${SLIP_Clock4[0]},${SLIP_Clock4[1]}) rotate(${SLIP_Clock4[2]})">` +
    `<g class="glow_Clock4"><g class="throb_Clock4">${circ(0, 0, 44, 'url(#glowWarm)', 0, 'none') + circ(0, 0, 34, 'rgba(255,240,170,.5)', 0, 'none')}</g></g><g class="cogB_Clock4">${g(`rotate(${ph.B})`, gear_Clock4(B))}</g></g>`);
  // the head of the clock: its face, between two carved posts
  s += rct(-150, -560, 300, 166, W, 3.2) + rct(-164, -402, 328, 16, L, 2.8) + rct(-166, -574, 332, 18, L, 3) + rct(-154, -583, 308, 11, D, 2.6);
  for (const k of [-1, 1]) s += rct(k * 136 - 9, -554, 18, 150, L, 2.4) + ln(k * 136, -548, k * 136, -410, D, 2);
  s += pth('M-112 -556 q14 26 40 26 M112 -556 q-14 26 -40 26', 'none', 2.4, D);
  s += circ(0, -470, 70, GOLD, 3) + circ(0, -470, 61, '#f7edd3', 2.4);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; if (i % 3) s += ln(Math.cos(a) * 49, -470 + Math.sin(a) * 49, Math.cos(a) * 56, -470 + Math.sin(a) * 56, INK, 2.6); }
  for (const [n, x, y] of [['12', 0, -39], ['3', 46, 8], ['6', 0, 55], ['9', -46, 8]]) s += `<text x="${x}" y="${-470 + y}" font-family="Georgia,'Palatino Linotype',serif" font-size="24" fill="${INK}" text-anchor="middle">${n}</text>`;
  // the hands: straight ones, and the bent ones that are there to begin with
  const hour = 'M-4 6 L-4 -20 L-10 -22 L0 -37 L10 -22 L4 -20 L4 6Z', min = 'M-3 9 L-2.4 -40 L0 -52 L2.4 -40 L3 9Z';
  s += g('translate(0,-470)', `<g class="hour_Clock4" transform="rotate(214)">${pth(hour, INK, 1.4)}</g><g class="min_Clock4" transform="rotate(128)"><g class="bent_Clock4">${pth('M0 9 L0 -20 L11 -29 L-4 -39 L6 -54', 'none', 6)}</g><g class="straight_Clock4" opacity="0">${pth(min, INK, 1.4)}</g></g>` + circ(0, 0, 6.5, '#d9b25a', 2));
  // the cuckoo's door, in the side of the head
  s += rct(-152, -540, 34, 52, '#2a1d14', 2.6) + `<g class="hatch_Clock4">${rct(-152, -540, 34, 52, '#4f7d5a', 2.6) + circ(-126, -514, 3, '#ffe28a', 1.4)}</g>`;
  s += spring(1) + spring(3);
  // the big door, hanging open by its bottom hinge
  s += `<g class="door_Clock4" transform="rotate(9 130 -84)">${pth('M130 -392 L188 -414 L188 -58 L130 -76Z', W, 3) + pth('M140 -374 L178 -388 L178 -88 L140 -98Z', 'rgba(205,226,232,.75)', 2.4, D) + pth('M146 -330 L172 -352 M146 -300 L160 -312', 'none', 3, 'rgba(255,255,255,.8)') + circ(182, -238, 5, GOLD, 1.8)}</g>`;
  for (const y of [-352, -110]) s += rct(122, y, 13, 26, y < -200 ? '#5f676d' : GOLD, 2);
  // the cuckoo, on a lattice arm, popped out sideways
  let lat = '';
  for (let i = 0; i < 4; i++) lat += `M${-i * 20} -12 L${-(i + 1) * 20} 12 M${-i * 20} 12 L${-(i + 1) * 20} -12 `;
  s += g('translate(-134,-506)', `<g class="bird_Clock4" opacity="0">${pth(lat, 'none', 7, INK) + pth(lat, 'none', 3.6, '#e0c38a')}${g('translate(-96,22)', rct(-22, -2, 48, 7, L, 2) + `<g class="dizzy_Clock4">${cuckoo_Clock4(true)}<g class="stars_Clock4">${star4(-52, -76, 9, '#ffe28a') + star4(-18, -88, 9, '#ffe28a') + star4(16, -76, 9, '#ffe28a')}</g></g><g class="happy_Clock4">${cuckoo_Clock4(false)}</g>`)}</g>`);
  return s;
}

/* ---------- Boots and the ogre ---------- */
// Boots on tiptoe, his near paw at a place [x, y] given in his own measure.
function reach_Clock4(paw, eyes) {
  const S = [15, -106], m = [(S[0] + paw[0]) / 2 + 2, (S[1] + paw[1]) / 2 + 12];
  BOOTS_POSES.reach_Clock4 = {
    facing: 1, H: [0, -62], S: [8, -112], wh: 24, ws: 18, head: [8, -138, -5],
    legs: [[[-4, -62], [-5, -36], [-6, -10]], [[4, -62], [12, -37], [10, -10]]],
    arms: [[[2, -106], [-20, -92], [-10, -76]], [S, m, paw]],
    tail: 'M-18 -56 C-48 -52 -64 -82 -56 -110 C-50 -128 -34 -126 -38 -114'
  };
  // the same head, in his reading glasses
  const plain = catHead(8, -138, 22, eyes, false), specs = catHead(8, -138, 22, eyes, true);
  return fineLines(bootsUp('reach_Clock4', { eyes }).replace(plain, specs), .8);
}
const PAW_Clock4 = { slip: [58, -139], home: [75, -125] };
function proudBoots_Clock4() {
  return fineLines(bootsUp('stand', { eyes: 'smug' }).replace(catHead(0, -127, 22, 'smug', false), catHead(0, -127, 22, 'smug', true)), .8);
}
// The arm he thumps with, held up over the clock; it turns about his shoulder.
function fistArm_Clock4() {
  return `<g class="thumper_Clock4">${ogreArmAt(-1, 'fist', [-142, -398], [-222, -496], [-288, -586])}</g>`;
}
function ogreBody_Clock4() {
  let s = ogre({ arms: { L: 'down', R: 'hip' }, eyes: 'side', look: -1, down: 3, mouth: 'small', tilt: -5 });
  s = s.replace(`<g class="ogrearm">${ogreArm(-1, 'down')}</g><g class="ogrearm">${ogreArm(1, 'hip')}</g>`, '');
  const head = ogreHead({ eyes: 'side', look: -1, down: 3, mouth: 'small', tilt: -5 });
  // baffled; then cross, as he hits it; dismayed; and, when Boots has mended
  // it, with his jaw on his chest
  const jaw = ogreHead({ eyes: 'wide', mouth: 'small' }).replace(ell(0, 52, 12, 10, '#5a1f22', 2.6), pth('M-30 40 C-36 86 -26 112 0 112 C26 112 36 86 30 40 Q0 30 -30 40Z', '#5a1f22', 3) + pth('M-20 98 C-12 80 12 80 20 98 C12 110 -12 110 -20 98Z', '#c8656a', 1.6)).replace('M-9 74 L1 102 L11 74Z', 'M-9 112 L1 138 L11 112Z');
  const heads = `<g class="baffled_Clock4">${head}</g><g class="cross_Clock4" opacity="0">${ogreHead({ eyes: 'cross', mouth: 'boast', tilt: 4 })}</g><g class="dismay_Clock4" opacity="0">${ogreHead({ eyes: 'wide', mouth: 'small', tilt: -5 })}</g><g class="jaw_Clock4" opacity="0">${jaw}</g>`;
  // his other fist is under his chin, thinking
  return s.replace(head, heads).replace('<g class="ogrehead">', `${ogreArmAt(1, 'fist', [142, 72], [210, 176], [38, 106])}<g class="ogrehead">`);
}

/* ---------- the bat ----------
   Asleep on the curtain rail with his wings wrapped round him. Rail at 0,0. */
function bat_Clock4() {
  const F = '#6b5568', D = '#4a3a4c', P = '#d9a3a0';
  let s = pth('M-9 -7 q0 -10 5 -8 M9 -7 q0 -10 -5 -8', 'none', 4, INK) + pth('M-14 -4 C-30 20 -34 60 -16 84 L16 84 C34 60 30 20 14 -4Z', D, 2.8);
  s += pth('M-14 -4 C-32 26 -30 62 -4 80 C-12 50 -8 20 4 0Z', F, 2.6) + pth('M14 -4 C32 26 30 62 4 80 C12 50 8 20 -4 0Z', F, 2.6) + pth('M-22 24 Q-12 40 -8 62 M22 24 Q12 40 8 62', 'none', 1.8, D);
  // his head, upside down, with his ears pointing at the floor
  for (const k of [-1, 1]) s += pth(`M${k * 5} 108 L${k * 21} 132 L${k * 21} 98Z`, F, 2.4) + pth(`M${k * 11} 109 L${k * 18} 122 L${k * 18} 103Z`, P, 0, 'none');
  s += circ(0, 94, 21, F, 2.6) + ell(0, 84, 9, 6, '#a88c9c', 0, 'none') + pth('M-3.4 86 L3.4 86 L0 90Z', INK, 0, 'none') + pth('M-6 79 q3 -4 6 0 q3 -4 6 0', 'none', 1.8);
  s += `<g class="asleep_Clock4">${pth('M-14 98 q4 -5 9 0 M5 98 q4 -5 9 0', 'none', 2.4)}</g><g class="awake_Clock4" opacity="0">${circ(-9, 98, 6, '#fff', 1.8) + circ(9, 98, 6, '#fff', 1.8) + circ(-8, 97, 2.8, INK, 0, 'none') + circ(10, 97, 2.8, INK, 0, 'none')}</g>`;
  return s;
}

/* ---------- the picture ---------- */
// The room is the long room, nearer this end of it.
const ROOM_AT_Clock4 = [-44, 62];
function pClock4() {
  const [rx, ry] = ROOM_AT_Clock4, [ox, oy, ok] = OGRE_AT_Clock4, [bx, by, bk] = BOOTS_AT_Clock4, { x, y, lean, pivot } = CLK_Clock4;
  let s = g(`translate(${rx},${ry})`, longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true }));
  s += `<g data-tap="bat_Clock4" data-px="230" data-py="250">${rct(134, 104, 192, 196, 'transparent', 0, 'none') + g(`translate(230,132)`, `<g class="bat_Clock4">${bat_Clock4()}</g>`)}</g>`;
  // the books nobody has opened, less one
  s += g('translate(140,748) scale(1.35)', unopenedBooks({ n: 7 }));
  s += `<g data-tap="thump_Clock4" data-px="${ox}" data-py="180">${g(`translate(${ox},${oy}) scale(${ok})`, fineLines(ogreBody_Clock4(), .9))}</g>`;
  // the clock
  s += ell(x + 6, y + 4, 190, 14, 'rgba(25,15,8,.38)', 0, 'none');
  s += g(`translate(${x},${y})`, `<g class="lean_Clock4" transform="rotate(${lean} ${pivot} 0)"><g data-tap="mend_Clock4" data-px="560" data-py="420" data-hint="no">${case_Clock4()}</g><g data-tap="thump_Clock4" data-hint="no">${rct(-166, -584, 332, 190, 'transparent', 0, 'none')}</g></g>`);
  // his arm, in front of it, and the marks of the last thump
  s += `<g data-tap="thump_Clock4" data-hint="no">${g(`translate(${ox},${oy}) scale(${ok})`, fineLines(fistArm_Clock4(), .9))}</g>`;
  s += `<g class="marks_Clock4">${pth('M566 118 L548 92 M536 134 L506 118 M532 160 L500 162 M700 116 L716 92', 'none', 6, INK) + pth('M566 118 L548 92 M536 134 L506 118 M532 160 L500 162 M700 116 L716 92', 'none', 3, '#ffe28a')}</g>`;
  // Boots, on the one book somebody has found a use for
  s += `<g data-tap="mend_Clock4" data-px="${bx}" data-py="400">${rct(290, 400, 170, 372, 'transparent', 0, 'none')}`;
  s += ell(382, 768, 140, 10, 'rgba(25,15,8,.4)', 0, 'none') + rct(258, 712, 248, 54, '#2b4a8b', 3, INK, { rx: 5 }) + rct(261, 716, 242, 7, 'rgba(255,255,255,.18)', 0, 'none') + rct(272, 714, 8, 50, GOLD, 1.4) + rct(484, 714, 8, 50, GOLD, 1.4) + `<text x="382" y="749" font-family="${HAND}" font-size="29" fill="#f6e3a8" text-anchor="middle">Mills and Cogs</text>`;
  s += `<g class="hop_Clock4"><g class="reach_Clock4">${g(`translate(${bx},${by}) scale(${bk})`, `<g class="reacher_Clock4">${reach_Clock4(PAW_Clock4.slip, 'upRight')}</g>`)}</g><g class="proud_Clock4" opacity="0">${g(`translate(${bx},${by}) scale(${bk})`, proudBoots_Clock4())}</g></g></g>`;
  return s;
}
const ROBIN_Clock4 = [140, 566, 1, false];

/* ---------- making it move ----------
   Everything is worked out from t, the seconds since the tap. rest is how
   the picture begins and how it always ends. */
const ease_Clock4 = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
function rest_Clock4() {
  return { lean: CLK_Clock4.lean, hop: 0, arm: 0, head: 'baffled', springs: [1, 0, 0, 0], shake: 0, slip: 1, wag: 0, turns: 0, pend: 0, hour: 214, min: 128, bent: true, door: 9, bird: 0, dizzy: true, stars: 0, jump: 0, eyes: 'upRight', proud: false, marks: true, work: false };
}
// Thumping it: up goes the fist, and down. level is how many thumps in a row,
// and was is how many there had been when this one began.
const HIT_Clock4 = .34;
function thump_Clock4(t, level, was) {
  const s = rest_Clock4(), a = t - HIT_Clock4, back = 1 - ease_Clock4(t, 3.5, 4), e = ease_Clock4;
  s.arm = 16 * e(t, 0, .22) - 29 * e(t, .24, HIT_Clock4) + 13 * e(t, .6, 1);
  s.marks = a > 0;
  s.head = t < .12 ? 'baffled' : t < .75 ? 'cross' : t < 3.6 ? 'dismay' : 'baffled';
  s.lean += was * 1.1 * back;
  s.springs = s.springs.map((v, i) => i <= was ? (i ? back : 1) : 0);
  s.bird = was ? 1 - e(t, 3.3, 3.6) : 0;
  if (a <= 0) return s;
  const wob = Math.exp(-2.6 * a), turn = Math.PI * 2;
  s.lean = CLK_Clock4.lean + (level * 1.1 + 5 * wob * Math.sin(turn * 2.1 * a)) * back;
  s.hop = -26 * Math.exp(-3.4 * a) * Math.abs(Math.sin(turn * 1.6 * a));
  s.springs = s.springs.map((v, i) => (i <= level ? i ? back : 1 : 0) * (1 + .6 * Math.exp(-2.4 * a) * Math.cos(turn * 3.2 * a) * (i <= was && i ? .5 : 1)) * (i > was ? e(a, 0, .07) : 1));
  s.shake = 14 * wob * Math.sin(turn * 4 * a);
  s.wag = 40 * wob * Math.sin(turn * 3 * a);
  s.pend = 9 * wob * Math.sin(turn * 1.7 * a);
  s.door = 9 + 14 * wob * Math.sin(turn * 2.4 * a);
  const spun = 1 - Math.pow(1 - Math.min(1, a / 1.8), 3);
  s.min = 128 + 1080 * spun; s.hour = 214 - 720 * spun;
  s.bird = Math.max(s.bird, e(a, .1, .24) * (1 + .22 * Math.exp(-3 * a) * Math.cos(turn * 2.4 * a)) * (1 - e(t, 3.3, 3.6)));
  s.stars = t * 260;
  s.jump = -30 * Math.exp(-4 * a) * Math.abs(Math.sin(turn * 1.4 * a));
  s.eyes = a < .7 ? 'closed' : 'upRight';
  return s;
}
// Mending it: click, and it stands up straight and goes. Each tick moves every
// cog on by one tooth, so the little one goes round three times as fast as
// the biggest, and the other way. The hands go from twelve o'clock to one.
const TICK_Clock4 = { from: 1.5, each: .42, n: 12 }, MENDED_Clock4 = 9.6;
function mend_Clock4(t) {
  const s = rest_Clock4(), e = ease_Clock4, back = 1 - e(t, 8.9, 9.4), T = TICK_Clock4, end = T.from + T.each * T.n;
  s.slip = 1 - e(t, .15, .55) * back;
  s.proud = t > 1.05 && t < 8.75;
  s.eyes = t < .6 ? 'upRight' : 'smug';
  const up = e(t, .85, 1.05) * back, a = t - 1.05;
  s.lean = CLK_Clock4.lean * (1 - up) - (a > 0 ? 1.4 * Math.exp(-5 * a) * Math.sin(Math.PI * 5 * a) : 0);
  s.springs = [1 - up, 0, 0, 0];
  s.door = 9 * (1 - up);
  s.bent = !(t > .95 && t < 9.1);
  s.work = t > .55 && t < 9.1;
  s.marks = t < .2 || t > 9.4;
  const u = Math.max(0, Math.min(T.n, (t - T.from) / T.each)), n = Math.floor(u), step = n + e(u - n, 0, .45);
  s.turns = t < 9.1 ? step : 0;
  const swing = e(t, 1.1, 1.5) * (1 - e(t, end, end + .7));
  s.pend = 8 * swing * Math.cos(Math.PI * (t - T.from) / T.each);
  const set = e(t, .95, 1.4);
  s.min = 128 + 232 * set + 30 * step; s.hour = 214 + 146 * set + 2.5 * step;
  if (t > 8.9) { s.min = 360 + 128 * (1 - back); s.hour = 390 - 176 * (1 - back); }
  s.dizzy = false;
  s.bird = e(t, end + .1, end + .3) * (1 - e(t, 8.5, 8.8));
  s.head = t < .7 || t > 9 ? 'baffled' : t < 1.3 ? 'dismay' : 'jaw';
  return s;
}
// Puts the picture into the state s.
function pose_Clock4(pg, s) {
  const q = c => pg.querySelector(`.${c}_Clock4`), tr = (c, v) => { const e = q(c); if (v) e.setAttribute('transform', v); else e.removeAttribute('transform'); };
  const see = (c, on) => { const e = q(c); if (on) e.removeAttribute('opacity'); else e.setAttribute('opacity', '0'); };
  if (!q('lean')) return;
  tr('lean', `${s.hop ? `translate(0,${f(s.hop)}) ` : ''}rotate(${f(s.lean)} ${CLK_Clock4.pivot} 0)`);
  tr('thumper', s.arm && `rotate(${f(s.arm)} -142 -398)`);
  for (const h of ['baffled', 'cross', 'dismay', 'jaw']) see(h, h === s.head);
  s.springs.forEach((k, i) => { see('spr' + i, k > .03); tr('spr' + i, k === 1 && !s.shake ? '' : `rotate(${f(s.shake * (i % 2 ? -1 : 1))}) scale(1,${Math.max(.03, k).toFixed(3)})`); });
  const [sx, sy, sa] = SLIP_Clock4;
  tr('slip', `translate(${f(sx * s.slip)},${f(sy * s.slip)}) rotate(${f(sa * s.slip + s.wag)})`);
  // a tooth at a time: one way for A and C, the other way for B between them
  for (const [k, d] of [['A', 1], ['B', -1], ['C', 1]]) tr('cog' + k, s.turns && `rotate(${f(d * s.turns * 360 / COGS_Clock4[k].n)})`);
  // (however the clock leans, its pendulum hangs straight down)
  tr('pend', `rotate(${f(s.pend - s.lean)} 0 -384)`);
  tr('hour', `rotate(${f(s.hour)})`); tr('min', `rotate(${f(s.min)})`);
  see('bent', s.bent); see('straight', !s.bent);
  see('place', !s.work); see('glow', !s.work);
  tr('door', `rotate(${f(s.door)} 130 -84)`);
  see('bird', s.bird > .03); tr('bird', s.bird > .03 && s.bird !== 1 ? `scale(${f(s.bird)},${f(.4 + .6 * Math.min(1, s.bird))})` : '');
  see('hatch', s.bird <= .03); see('dizzy', s.dizzy); see('happy', !s.dizzy);
  tr('stars', s.stars && `translate(${f(Math.sin(s.stars / 40) * 9)},0)`);
  tr('hop', s.jump && `translate(0,${f(s.jump)})`);
  see('proud', s.proud); see('reach', !s.proud); see('marks', s.marks);
  // his paw goes with the cog
  const k = 1 - s.slip, P = PAW_Clock4, want = f(k) + s.eyes, r = q('reacher');
  if (r.dataset.now !== want) { r.dataset.now = want; r.innerHTML = reach_Clock4([0, 1].map(i => P.slip[i] + (P.home[i] - P.slip[i]) * k), s.eyes); }
}
// Runs one or the other from its beginning. A new tap takes over from the
// last one, so the old one just stops.
let RUN_Clock4 = 0;
function run_Clock4(c, what, secs, at) {
  const pg = c.pg, mine = ++RUN_Clock4, t0 = performance.now();
  pg.clockNow = { what, t0, mine };
  const on = () => pg.isConnected && pg.clockNow && pg.clockNow.mine === mine;
  const stop = () => { pg.clockNow = null; pose_Clock4(pg, rest_Clock4()); };
  // with movement turned down, one still picture of it, and then back
  if (reduceMotion.matches) { pose_Clock4(pg, at(what === 'mend' ? 8 : 2.6)); setTimeout(() => { if (on()) stop(); }, 3200); return; }
  const step = () => {
    if (!on()) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= secs) return stop();
    pose_Clock4(pg, at(t));
    requestAnimationFrame(step);
  };
  step();
}
// Words that belong to one tap, and aren't said if another has taken over.
function say_Clock4(c, x, y, text, size, ms) {
  const mine = c.pg.clockNow && c.pg.clockNow.mine;
  if (reduceMotion.matches) return c.pop(x, y, text, size);
  c.later(() => { if (c.pg.clockNow && c.pg.clockNow.mine === mine) c.pop(x, y, text, size); }, ms);
}
const THUMPS_Clock4 = [['BOING!', 'cuck…ook?', 'worse!'], ['SPROING!', 'ook-cuck!', 'hmm…'], ['KER-DOINNNG!', 'cuck…uck…uck', 'ow!']];
function tapThump_Clock4(c) {
  const now = c.pg.clockNow, t = now ? (performance.now() - now.t0) / 1000 : 0;
  // once Boots has it going, he has nothing left to thump
  if (now && now.what === 'mend') { if (t > 1.2) c.pop(986, 440, 'but…', 44); return; }
  if (now && t < .9) return;
  const was = now ? now.level : 0, level = Math.min(3, was + 1), [bang, bird, ogre] = THUMPS_Clock4[level - 1];
  run_Clock4(c, 'thump', 4.1, t => thump_Clock4(t, level, was));
  c.pg.clockNow.level = level;
  say_Clock4(c, level === 3 ? 640 : 610, 340, bang, [96, 84, 70][level - 1], 330);
  if (level > was) say_Clock4(c, 220, 292 + level * 44, bird, 40, 900);
  say_Clock4(c, 986, 390 + level * 46, ogre, 50, 1500);
}
function tapMend_Clock4(c) {
  const now = c.pg.clockNow;
  if (now && now.what === 'mend') return;
  run_Clock4(c, 'mend', MENDED_Clock4, mend_Clock4);
  say_Clock4(c, 440, 330, 'click!', 56, 560);
  if (reduceMotion.matches) { c.pop(210, 420, 'tick, tock', 56); return; }
  c.later(() => { if (c.pg.clockNow && c.pg.clockNow.what === 'mend') c.sparks(542, 468, 12, ['#fff4c0', '#f0d47a', '#ffffff'], 90, 3); }, 560);
  say_Clock4(c, 640, 772, 'clunk!', 48, 1040);
  [['tick,', 320, 250], ['tock,', 790, 640], ['tick,', 300, 320], ['tock.', 800, 560]].forEach(([w, x, y], i) => { for (const lap of [0, 6]) say_Clock4(c, x, y, w, 54, 1500 + 420 * (i + lap)); });
  say_Clock4(c, 600, 130, 'ding!', 84, 6660);
  say_Clock4(c, 320, 330, 'cuckoo!', 46, 6900);
}
function tapBat_Clock4(c) {
  c.once(c.el, 'woken_Clock4', 2300);
  c.pop(230, 316, 'shhh!', 44, 300);
}
const TAPS_Clock4 = { thump_Clock4: tapThump_Clock4, mend_Clock4: tapMend_Clock4, bat_Clock4: tapBat_Clock4 };
const NOTE_Clock4 = 'Another corner of the ogre’s long room, with rain at the window. A tall old clock leans over with its door hanging open, a spring sticking out and its hands crooked. Behind it the ogre’s fist is just coming up off the top, his other fist under his chin; he can’t think why that didn’t work. Boots, in his little glasses, stands on the book called Mills and Cogs, with a paw on the one little cog that has slipped out of the gap between two big ones. A bat is asleep on the curtain rail. Tap the ogre and he thumps the clock again: BOING! Another spring shoots out, and so does a dizzy cuckoo, and it is worse every time, however often he does it. Tap Boots and he moves the little cog: click! The clock stands up straight, the cogs turn (the little one the other way, and faster), the pendulum swings, the hands go from twelve to one, tick, tock, ding! and the ogre’s jaw drops. Then it slips back, ready to be mended again. Tap the bat and he opens his eyes: shhh! Beside it, a long swing is a slow swing: a pendulum 25 centimetres long goes there and back in one second, and one a metre long takes two, so to hurry a slow clock, slide its weight up a little.';

/* ---------- beside the words ----------
   A long swing is a slow swing. Two pendulums, drawn to scale: 25 centimetres
   takes one second to go there and back, and a metre takes two. Four times as
   long is half as fast. (Time = 2 pi times the root of length over gravity:
   1.00 seconds and 2.01 seconds.) */
function vClock4() {
  let s = vigSheet('A Long Swing Is a Slow Swing', 427, 34);
  const top = 108, L = 276, A = 13 * Math.PI / 180;
  s += timber(70, top - 14, 460, 16);
  const one = (px, len, r) => {
    const at = a => [px + Math.sin(a) * len, top + Math.cos(a) * len], [ax, ay] = at(-A), [bx, by] = at(A), R = len + r + 13;
    let d = '';
    // where it swings from and to, faint, and the path of it
    for (const [x, y] of [[ax, ay]]) d += ln(px, top, x, y, SEPIA, 2, { opacity: .5, 'stroke-dasharray': '6 6' }) + circ(x, y, r, '#f0dca8', 2, SEPIA, { opacity: .75 });
    d += ln(px, top, bx, by, INK, 7) + ln(px, top, bx, by, '#d9b25a', 3.4) + circ(bx, by, r, GOLD, 2.6) + hatchFill(halfDisc(bx, by, r), 'hatch', .4) + circ(px, top, 6, '#6d777e', 2);
    const p = a => [px + Math.sin(a) * R, top + Math.cos(a) * R], [cx, cy] = p(-A), [ex, ey] = p(A);
    return d + pth(`M${f(cx)} ${f(cy)} A${R} ${R} 0 0 0 ${f(ex)} ${f(ey)}`, 'none', 3, SEPIA) + arrowHead(cx, cy, Math.PI + A * .4, 13, 3) + arrowHead(ex, ey, -A * .4, 13, 3);
  };
  s += one(170, L / 4, 17) + one(380, L, 24);
  s += note(170, 254, '1 second', 34, 'middle') + note(170, 284, 'there and back', 25, 'middle');
  s += note(190, 366, '2 seconds', 34, 'middle') + note(190, 396, 'there and back', 25, 'middle');
  // how long each one is, from its peg to the middle of its weight
  const long = (x, len, t, tx) => pth(`M${x - 8} ${top} h16 M${x} ${top} V${top + len} M${x - 8} ${top + len} h16`, 'none', 2, SEPIA) + note(tx, top + len / 2 + 9, t, 26, 'start');
  s += long(226, L / 4, '25 cm', 236) + long(476, L, '1 metre', 486);
  s += note(300, 462, 'Clock too slow? Slide its weight up a little.', 26, 'middle');
  return s;
}
