/* =====================================================================
   PAGE 24 · the ogre eats the chairs
   The ogre was hungry, so he ate a chair. Then he ate all the other chairs.
   “Where will you sit now?” asked Boots. The ogre hadn't thought of that.
   He sits at the old lord's long table with a napkin round his neck and a
   chair leg in his fist like a drumstick. Two chairs are left, and the one he
   is sitting on. Each tap he eats one. The last is his own, pulled out from
   under him; then Boots asks his question, and the ogre thinks, and looks
   behind him, and sits down on nothing at all. THUD! Everything in the house
   jumps. Then the chairs are all back, ready for the next tap.
   ===================================================================== */

/* ---------- where things are ---------- */
const TABLE_N24 = { x0: 236, x1: 1164, y: 520 };
// The ogre behind it: the middle of him, his size, and where his feet would
// be if he were standing up in the place where he sits. To stand up he goes
// up by 49, and when he sits on nothing he goes down by 245.
const OGRE_N24 = { x: 862, y: 787, k: 1.15, stand: -49, fall: 245, floor: 738 };
const WOOD_N24 = { fill: '#c9924f', dark: '#8a5a2a', line: '#6b431d', seat: '#a63a35', oak: '#8a5733' };
// The chairs: where each stands, and how far down it the bites go (measured
// from its seat: + towards its feet, - towards its top).
const CHAIRS_N24 = [
  { x: 561, y: 606, k: 1, edges: [50, -34] },
  { x: 428, y: 606, k: 1, edges: [50, -34] },
  { x: 862, y: 640, k: .62, edges: [14, -190] }
];

/* ---------- the furniture ---------- */
// An ordinary dining chair, from the front. The middle of its seat at 0,0;
// its top at -200 and its feet at 122.
function chair_N24() {
  const W = WOOD_N24;
  let s = '';
  // the back legs and the back: two posts and three slats
  for (const k of [-1, 1]) s += pth(`M${k * 50} 120 L${k * 44} 0 L${k * 47} -190 Q${k * 47} -202 ${k * 42} -202 Q${k * 36} -202 ${k * 36} -190 L${k * 34} 0 L${k * 40} 120Z`, W.dark, 2.6, INK) + circ(k * 42, -206, 9, W.fill, 2.6);
  for (const [y, h] of [[-180, 26], [-130, 22], [-82, 20]]) s += pth(`M-38 ${y} Q0 ${y - 10} 38 ${y} L38 ${y + h} Q0 ${y + h - 8} -38 ${y + h}Z`, W.fill, 2.6) + pth(`M-28 ${y + h * .5} Q0 ${y + h * .5 - 7} 28 ${y + h * .5}`, 'none', 1.6, W.line);
  // the front legs, turned on a lathe, and the bar between them
  s += rct(-46, 62, 92, 11, W.dark, 2.4);
  for (const k of [-1, 1]) s += pth(`M${k * 50 - 9} 6 L${k * 50 - 8} 34 Q${k * 50 - 14} 46 ${k * 50 - 7} 58 L${k * 50 - 8} 84 Q${k * 50 - 12} 96 ${k * 50 - 5} 106 L${k * 50 - 6} 122 L${k * 50 + 6} 122 L${k * 50 + 5} 106 Q${k * 50 + 12} 96 ${k * 50 + 8} 84 L${k * 50 + 7} 58 Q${k * 50 + 14} 46 ${k * 50 + 8} 34 L${k * 50 + 9} 6Z`, W.fill, 2.6);
  s += rct(-60, -4, 120, 15, W.fill, 2.6, INK, { rx: 5 }) + pth('M-54 -4 C-52 -20 52 -20 54 -4Z', W.seat, 2.6) + pth('M-40 -10 Q0 -17 40 -10', 'none', 1.8, '#d0706a');
  return s;
}
// The old lord's great chair, which he sits on himself: crimson, with
// brass studs. The middle of its seat at 0,0; its top at -540, its feet at 98.
function throne_N24() {
  const D = '#5d3c26', L = '#7d5334';
  let s = '';
  for (const k of [-1, 1]) s += pth(`M${k * 148 - 13} 0 L${k * 148 - 10} 60 Q${k * 148 - 17} 76 ${k * 148 - 13} 98 L${k * 148 + 13} 98 Q${k * 148 + 17} 76 ${k * 148 + 10} 60 L${k * 148 + 13} 0Z`, D, 3);
  s += pth('M-166 6 L-166 -400 Q-166 -488 0 -520 Q166 -488 166 -400 L166 6Z', D, 3.2) + pth('M-136 0 L-136 -388 Q-134 -462 0 -490 Q134 -462 136 -388 L136 0Z', '#8c3540', 2.8);
  s += pth('M-152 -12 L-152 -396 Q-150 -474 0 -505 Q150 -474 152 -396 L152 -12', 'none', 2, L);
  for (const [x, y] of [[-68, -400], [68, -400], [0, -430], [-100, -330], [100, -330], [-34, -340], [34, -340], [-68, -270], [68, -270], [0, -280], [-100, -200], [100, -200], [-34, -210], [34, -210], [-68, -140], [68, -140], [0, -150]]) s += circ(x, y, 5, '#c9a04b', 1.6);
  for (const k of [-1, 1]) s += circ(k * 158, -424, 15, GOLD, 2.8);
  return s + rct(-172, -8, 344, 30, L, 3, INK, { rx: 6 });
}
// A bitten edge, straight across at y, and everything above it: what is left
// of a chair, as a shape to cut it out with.
function biteEdge_N24(y, w, n) {
  let d = `M${-w - 20} -700 L${w + 20} -700 L${w + 20} ${y}`;
  const step = (2 * w + 40) / n;
  for (let i = 1; i <= n; i++) d += ` a${f(step / 2)} ${f(step * .46)} 0 0 1 ${f(-step)} 0`;
  return d + 'Z';
}
// One broken bit of chair, l long, lying flat with its middle at 0,0.
function bit_N24(l, kind) {
  const W = WOOD_N24;
  if (kind === 2) return circ(0, 0, 9, W.fill, 2.4) + pth('M-4 -4 q4 -4 8 -1', 'none', 1.8, '#f0cf96');
  const h = kind ? 12 : 8, c = kind ? W.fill : W.dark, a = l / 2;
  return pth(`M${-a} ${-h / 2} L${a - 5} ${-h / 2} L${a + 7} ${-h * .18} L${a - 3} ${h * .05} L${a + 3} ${h / 2} L${-a + 4} ${h / 2} L${-a - 6} ${h * .2} L${-a + 3} 0Z`, c, 2.3) + ln(-a * .6, 0, a * .5, 0, W.line, 1.4);
}
// A heap of them, w wide, its foot at 0,0.
function heap_N24(w, n, seed) {
  const q = rng(seed); let s = '';
  for (let i = 0; i < n; i++) { const u = i / n, sp = w * .5 * (1 - u * .85); s += g(`translate(${f((q() - .5) * 2 * sp)},${f(-6 - u * w * .3 - q() * 7)}) rotate(${f((q() - .5) * 90)})`, bit_N24(34 + q() * 44, i % 7 === 3 ? 2 : i % 2)); }
  return s;
}
// The long table of the long room, a little longer and with room underneath
// to see who is sitting at it.
function table_N24() {
  const { x0, x1, y } = TABLE_N24, T = '#7d4d2c', D = '#56331c';
  let s = '';
  for (const x of [x0 + 34, x1 - 34]) {
    s += pth(`M${x - 13} ${y + 34} L${x - 13} ${y + 62} Q${x - 34} ${y + 96} ${x - 15} ${y + 132} Q${x - 26} ${y + 166} ${x - 13} ${y + 196} L${x - 22} 752 L${x + 22} 752 L${x + 13} ${y + 196} Q${x + 26} ${y + 166} ${x + 15} ${y + 132} Q${x + 34} ${y + 96} ${x + 13} ${y + 62} L${x + 13} ${y + 34}Z`, T, 3);
    s += pth(`M${x - 17} ${y + 62} h34 M${x - 15} ${y + 132} h30 M${x - 13} ${y + 196} h26`, 'none', 3, D);
  }
  return s + rct(x0 + 12, y + 12, x1 - x0 - 24, 26, D, 2.8) + pth(`M${x0 - 14} ${y - 4} L${x1 + 14} ${y - 4} L${x1 + 8} ${y + 17} L${x0 - 8} ${y + 17}Z`, '#95603a', 3) + ln(x0, y + 2, x1, y + 2, 'rgba(255,230,180,.4)', 3);
}

/* ---------- the ogre, in pieces ---------- */
// His head, with his cheeks as full as you like (0 to 1 each) and sawdust on
// his chin. turn: 'left' or 'right' turns it right round to the side.
function head_N24(o) {
  if (o.turn === 'left') return ogreSideHead4({});
  if (o.turn === 'right') return g('scale(-1,1)', ogreSideHead4({}));
  let h = ogreHead(o), extra = '';
  const S = OGRE.skin;
  (o.cheeks || [0, 0]).forEach((v, i) => {
    if (!v) return;
    const k = i ? 1 : -1, r = 20 + 23 * v, x = k * (60 + 9 * v), y = 34;
    extra += circ(x, y, r, S, 3) + ell(x - k * r * .5, y, r * .75, r * .74, S, 0, 'none') + ell(x + k * r * .1, y - r * .42, r * .44, r * .24, OGRE.light, 0, 'none', { opacity: .8 });
  });
  if (o.crumbs !== false) for (const [x, y, r] of [[-26, 72, 3.4], [-12, 79, 2.6], [15, 76, 3.2], [30, 68, 2.6], [-38, 62, 2.4], [4, 88, 2.4], [-30, 36, 2.4], [26, 37, 2.6]]) extra += circ(x, y, r, '#e9c88c', 1.1, '#8a5a2a');
  const m = thinMoustache(0, 25, 92, 5.4);
  h = h.replace(m, extra + m);
  // eyes that look up and away, for thinking
  if (o.up) for (const k of [-1, 1]) h = h.replace(circ(k * 25, -26, 5.2, INK, 0, 'none') + circ(k * 25 + 1.8, -28, 1.6, '#fff', 0, 'none'), circ(k * 25 + o.up * 5, -32, 5, INK, 0, 'none') + circ(k * 25 + o.up * 5 + 1.6, -34, 1.5, '#fff', 0, 'none'));
  return h;
}
const FACES_N24 = {
  rest: { eyes: 'side', look: -1, down: 2, mouth: 'smirk', cheeks: [0, .45] },
  lookL: { eyes: 'side', look: -1, down: 3, mouth: 'flat' },
  lookR: { eyes: 'side', look: 1, down: 3, mouth: 'flat' },
  aha: { eyes: 'wide', mouth: 'boast' },
  open: { eyes: 'smug', mouth: 'roar', crumbs: false },
  chew1a: { eyes: 'smug', mouth: 'small', cheeks: [.5, .15] }, chew1b: { eyes: 'smug', mouth: 'flat', cheeks: [.15, .5] },
  chew2a: { eyes: 'smug', mouth: 'small', cheeks: [.85, .5] }, chew2b: { eyes: 'smug', mouth: 'flat', cheeks: [.5, .85] },
  chew3a: { eyes: 'closed', mouth: 'small', cheeks: [1.25, .85] }, chew3b: { eyes: 'closed', mouth: 'flat', cheeks: [.85, 1.25] },
  gulp: { eyes: 'wide', mouth: 'flat', cheeks: [0, 0] },
  burp: { eyes: 'closed', mouth: 'roar', crumbs: false },
  pleased: { eyes: 'smug', mouth: 'smirk' },
  pick: { eyes: 'side', look: -1, down: 3, mouth: 'boast' },
  thinkR: { eyes: 'open', up: 1, mouth: 'flat' }, thinkL: { eyes: 'open', up: -1, mouth: 'small' },
  left: { turn: 'left' }, right: { turn: 'right' },
  fell: { eyes: 'wide', mouth: 'flat' }, fellBlink: { eyes: 'closed', mouth: 'flat' },
  fellL: { eyes: 'side', look: -1, mouth: 'flat' }
};
const DRAWN_N24 = {};
const face_N24 = name => DRAWN_N24[name] || (DRAWN_N24[name] = head_N24(FACES_N24[name]));

// His body from the belt up, with his napkin on, and no arms or head.
function body_N24() {
  const plain = ogre({ noLegs: true });
  const arms = plain.indexOf('<g class="ogrearm">');
  let s = plain.slice(0, arms);
  // the napkin, tied behind his neck, with a red check
  let n = pth('M-58 -424 L-98 -446 L-92 -416Z M58 -424 L98 -446 L92 -416Z', '#f6efdc', 2.6);
  const d = 'M-74 -420 C-40 -400 40 -400 74 -420 C84 -360 58 -300 0 -262 C-58 -300 -84 -360 -74 -420Z';
  n += pth(d, '#f6efdc', 3) + `<clipPath id="bibN24"><path d="${d}"/></clipPath><g clip-path="url(#bibN24)">`;
  for (let i = -3; i <= 3; i++) n += rct(i * 28 - 5, -430, 10, 180, 'rgba(184,52,46,.42)', 0, 'none');
  for (let y = -410; y < -260; y += 28) n += rct(-100, y, 200, 10, 'rgba(184,52,46,.42)', 0, 'none');
  return s + n + '</g>' + pth(d, 'none', 3);
}
// His legs under the table, sitting: knees towards us, feet on the floor.
function sitLegs_N24() {
  const S = OGRE.skin, G = (OGRE_N24.floor - OGRE_N24.y) / OGRE_N24.k;
  let s = '';
  for (const k of [-1, 1]) {
    s += limb(`M${k * 76} -130 L${k * 96} ${f(G - 34)}`, 54, S);
    s += pth(`M${k * 4} -158 L${k * 30} -106${tornEdge(k * 30, -106, k * 130, -104, 4, 16)} C${k * 142} -130 ${k * 134} -160 ${k * 110} -168Z`, OGRE.trousers, 2.8) + pth(`M${k * 50} -136 Q${k * 84} -154 ${k * 114} -134`, 'none', 2, '#57495f');
    s += g(`translate(0,${f(G)})`, ogreFoot(k * 104, k));
  }
  return s;
}
function standLegs_N24() {
  const all = ogre(), a = all.indexOf('<path'), b = all.indexOf(pth('M-128 -428 C-186 -380 -206 -290 -186 -216 C-170 -158 -96 -128 0 -128 C96 -128 170 -158 186 -216 C206 -290 186 -380 128 -428Z', OGRE.shirt, 3.2));
  return all.slice(a, b);
}
// Flat on his back: the soles of his feet, and his belly behind them.
function fallLegs_N24() {
  let s = '';
  s += pth('M-210 42 C-226 -60 -170 -128 0 -132 C170 -128 226 -60 210 42Z', SELLER_PLUM, 3) + pth('M-150 42 C-160 -44 -110 -104 0 -106 C110 -104 160 -44 150 42Z', OGRE.shirt, 2.8);
  for (const k of [-1, 1]) s += g(`translate(${k * 98},42) rotate(${k * 13}) scale(.53)`, fineLines(ogreSole4(-k), 1.7));
  return s;
}
// The chair leg he is holding, like a drumstick: his hand at 0,0.
function drumstick_N24() {
  const W = WOOD_N24;
  return pth('M-9 30 L-10 -30 Q-18 -44 -9 -60 L-12 -92 L-17 -122 L-8 -117 L-3 -128 L4 -116 L11 -124 L15 -96 L10 -60 Q18 -44 10 -30 L9 30Z', W.fill, 2.8) + pth('M-9 -32 h18 M-9 -60 h18', 'none', 2.4, W.line) + pth('M-3 -70 L-5 -100 M5 -74 L6 -98', 'none', 1.6, W.line) + pth('M-10 30 h20 v9 h-20Z', W.dark, 2.4);
}
// Where an elbow goes, between a shoulder S and a hand. near is where he would
// like it to be; it gives way just as much as it must for the arm to reach.
function elbow_N24(S, hand, near) {
  let E = near;
  const keep = (from, lo, hi) => { const u = unit(from, E), d = Math.hypot(E[0] - from[0], E[1] - from[1]); E = along(from, u, Math.max(lo, Math.min(hi, d))); };
  for (let i = 0; i < 4; i++) { keep(hand, 104, 186); keep(S, 120, 176); }
  return E;
}
// His arm, from his shoulder to a place [x, y]. side: -1 his arm on the left of
// the picture, 1 on the right.
function arm_N24(side, hand, near) {
  const S = [side * 142, -398];
  return ogreArmAt(side, 'fist', S, elbow_N24(S, hand, near), hand);
}
const ELBOW_N24 = { rest: [-240, -268], grab: [-296, -404], out: [-268, -330] };
// Ten fingers over the edge of the table, when that is all there is of him.
function fingers_N24() {
  let s = '';
  for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const x = OGRE_N24.x + k * (128 + i * 23), y = TABLE_N24.y - 3; s += limb(`M${x} ${y - 9} L${x - k * 2} ${y + 15}`, 18, OGRE.skin) + ell(x - k * 2, y + 17, 6, 5, OGRE.nail, 1.3); }
  return s;
}

/* ---------- Boots ---------- */
// Standing on the table with a paw on his hip, looking up at the ogre.
BOOTS_POSES.watchN24 = {
  facing: 1, H: [0, -58], S: [3, -106], wh: 24, ws: 18, head: [10, -129, -9],
  legs: [[[-4, -58], [-8, -34], [-9, -10]], [[4, -58], [8, -34], [9, -10]]],
  arms: [[[8, -98], [28, -88], [34, -104]], [[-1, -98], [-22, -84], [-6, -66]]],
  tail: 'M-18 -56 C-48 -52 -64 -82 -56 -110 C-50 -128 -34 -126 -38 -114'
};
const BOOTS_N24 = { x: 318, y: 519, k: 1.56 };

/* ---------- the picture ---------- */
function p24_N24() {
  const O = OGRE_N24, [c0, c1, c2] = CHAIRS_N24, { x: bx, y: by, k: bk } = BOOTS_N24, [px, py, pw] = ROOM.portrait;
  const edges = CHAIRS_N24.map((c, i) => c.edges.map((e, j) => `<clipPath id="bite${i}${j}N24"><path d="${biteEdge_N24(e, i === 2 ? 180 : 70, i === 2 ? 5 : 3)}"/></clipPath>`).join('')).join('');
  let s = edges + longRoom({ light: 'rain', noTable: true, noBooks: true, noPortrait: true });
  s += g(`translate(${px},${py})`, `<g class="picN24" transform="rotate(-8)">${lordPortrait(pw)}</g>`);
  // what is left of the chairs he has had already
  s += ell(700, 756, 480, 14, 'rgba(25,15,8,.32)', 0, 'none');
  s += `<g class="chair2N24">${g(`translate(${c2.x},${c2.y})`, throne_N24())}</g>`;
  s += `<clipPath id="floorN24"><rect x="300" y="-400" width="1000" height="${400 + O.floor + 2}"/></clipPath><g data-tap="eatN24" data-px="${O.x}" data-py="120"><g clip-path="url(#floorN24)">`;
  s += `<g class="bodyN24" transform="${bodyAt_N24(rest_N24())}">${fineLines(body_N24(), .9)}<g class="headN24" transform="translate(0,-470)">${fineLines(face_N24('rest'), .9)}</g></g>`;
  s += '</g>';
  s += `<g class="sitN24">${g(`translate(${O.x},${O.y}) scale(${O.k})`, fineLines(sitLegs_N24(), .9))}</g>`;
  s += `<g class="standN24" visibility="hidden">${g(`translate(${O.x},${O.floor}) scale(${O.k})`, fineLines(standLegs_N24(), .9))}</g></g>`;
  // (his front half goes in front of his legs when he sits)
  for (const [i, c] of [[1, c1], [0, c0]]) s += `<g data-tap="eatN24" data-hint="no" class="chair${i}N24">${g(`translate(${c.x},${c.y})`, chair_N24())}</g>`;
  s += `<g class="fellN24" visibility="hidden">${g(`translate(${O.x},${O.floor - 42})`, fallLegs_N24())}</g>`;
  s += table_N24();
  s += `<g class="fingersN24" visibility="hidden">${fingers_N24()}</g>`;
  // on the table: his plate with a few bones (well, legs), a cup, a candle
  const thing = (x, h, dx, svg) => g(`translate(${x},${TABLE_N24.y - 3})`, `<g class="tossN24" data-h="${h}" data-dx="${dx}">${svg}</g>`);
  s += thing(862, 110, -390, ell(0, -5, 78, 11, '#e8ddc2', 2.8) + ell(0, -8, 54, 6, '#cfc19c', 1.8) + g('translate(-18,-16) rotate(7)', bit_N24(66, 1)) + g('translate(20,-20) rotate(-16)', bit_N24(54, 0)) + g('translate(4,-29)', bit_N24(0, 2)));
  s += thing(1118, 76, 0, rct(-17, -7, 34, 7, GOLD, 2) + rct(-6, -52, 12, 46, '#f4ecd6', 2) + `<g class="flicker">${pth('M0 -52 C-9 -62 -3 -70 0 -82 C3 -70 9 -62 0 -52Z', '#ffcf5a', 1.8)}</g>` + circ(0, -66, 52, 'url(#glowWarm)', 0, 'none'));
  s += thing(680, 150, -100, pth('M-16 -46 L16 -46 Q17 -20 4 -16 L4 -6 L14 0 L-14 0 L-4 -6 L-4 -16 Q-17 -20 -16 -46Z', '#b9c1c6', 2.6) + ell(0, -46, 16, 4, '#6b2430', 2.2) + pth('M-10 -38 q0 12 5 16', 'none', 2, '#eef3f5'));
  // his arms, in front of the table, and the chair he is eating
  s += `<g class="heldN24" visibility="hidden" style="pointer-events:none">${CHAIRS_N24.map((c, i) => `<g class="held${i}N24" visibility="hidden"><g class="cutN24">${i === 2 ? throne_N24() : chair_N24()}</g></g>`).join('')}</g>`;
  s += `<g class="armsN24" data-tap="eatN24" data-hint="no">${arms_N24(rest_N24())}</g>`;
  // the heaps of splinters on the floor
  s += ell(132, 776, 150, 12, 'rgba(25,15,8,.35)', 0, 'none') + g('translate(126,776)', heap_N24(210, 26, 241));
  s += `<g class="heap0N24" visibility="hidden">${g('translate(404,784)', heap_N24(150, 15, 242))}</g><g class="heap1N24" visibility="hidden">${g('translate(590,786)', heap_N24(130, 13, 243))}</g>`;
  s += g('translate(1092,786)', heap_N24(90, 7, 244));
  // Boots
  const cat = (cls, pose, o) => `<g class="${cls}N24"${cls === 'watch' ? '' : ' visibility="hidden"'}>${fineLines(bootsUp(pose, o), .85)}</g>`;
  s += `<g data-tap="askN24" data-px="${bx}" data-py="290">${rct(bx - 70, by - 236, 130, 236, 'transparent', 0, 'none')}${g(`translate(${bx},${by}) scale(${bk})`, `<g class="bootsN24 catsays">${cat('watch', 'watchN24', { eyes: 'upRight', talk: true })}${cat('wide', 'watchN24', { eyes: 'wide' })}${cat('fling', 'flingHall4', { eyes: 'wide' })}</g>`)}</g>`;
  s += `<g class="dustN24" visibility="hidden" style="pointer-events:none">${[[-250, 8, .62], [250, 0, .66], [-130, 26, .8], [140, 28, .78], [0, 40, .9]].map(([x, y, k]) => g(`translate(${O.x + x},${O.floor + y})`, `<g class="puffN24" data-k="${k}" data-x="${x}">${fineLines(bigPuff4(), 1.2)}</g>`)).join('')}</g>`;
  return `<g class="shakeN24">${s}</g>`;
}
const ROBIN_N24 = [1122, 226, 1, true];

/* ---------- making it move ----------
   Everything is worked out from t, the seconds since the tap. */
const ease_N24 = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const mix_N24 = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const HAND_L_N24 = [748, 490], HAND_R_N24 = [1024, 486];

// gone: how many chairs he has eaten so far (0, 1 or 2).
function rest_N24(gone = 0) {
  return { gone, dy: 0, lean: 0, legs: 'sit', face: 'rest', head: [0, 0, 0], L: HAND_L_N24, R: HAND_R_N24, elbow: ELBOW_N24.rest, splinter: 0, arms: true, held: null, throne: 0, throneOn: true, wide: false, jump: 0, puff: -1, fingers: false, tip: 0, back: 1, home: 0, blow: 0 };
}
// A place in the picture, in his own measure.
function own_N24(s, [x, y]) {
  const O = OGRE_N24, a = -s.lean * Math.PI / 180, X = (x - O.x) / O.k, Y = (y - O.y - s.dy) / O.k + 150;
  return [X * Math.cos(a) - Y * Math.sin(a), X * Math.sin(a) + Y * Math.cos(a) - 150];
}
const bodyAt_N24 = s => `translate(${OGRE_N24.x},${f(OGRE_N24.y + s.dy)}) scale(${OGRE_N24.k}) rotate(${f(s.lean)} 0 -150)`;
function arms_N24(s) {
  const R = own_N24(s, s.R), L = own_N24(s, s.L);
  // the chair leg stands up out of his fist, in front of his sleeve
  let a = arm_N24(1, R, [240, -262]) + g(`translate(${f(R[0])},${f(R[1])}) rotate(-13)`, drumstick_N24()) + ogreHand(R[0], R[1], 1, 'fist');
  if (s.splinter) a += g(`translate(${f(L[0] + 22)},${f(L[1] - 14)}) rotate(-24)`, bit_N24(70, 0));
  return g(bodyAt_N24(s), fineLines(a + arm_N24(-1, L, s.elbow), .9));
}
// Where the held chair is: its seat [x, y], its turn, and its size; and from
// that, where his hand must be, for it to have hold of the top of its back.
function gripAt_N24(h) {
  const a = h.rot * Math.PI / 180, [gx, gy] = h.grip;
  return [h.x + (gx * Math.cos(a) - gy * Math.sin(a)) * h.k, h.y + (gx * Math.sin(a) + gy * Math.cos(a)) * h.k];
}
const mouthY_N24 = dy => OGRE_N24.y + dy - 413 * OGRE_N24.k;
// Three bites: when each comes down. Before each his mouth opens, and after
// each the chair is pulled away a little and he chews.
function bites_N24(s, t, times, i) {
  const c = CHAIRS_N24[i], my = mouthY_N24(s.dy), at = n => OGRE_N24.x - 16 - (n < 2 ? c.edges[n] * c.k : c.edges[1] * c.k - 56);
  const n = times.filter(q => t >= q).length;
  if (n === 3) return null;
  const into = ease_N24(t, times[n] - .17, times[n] - .03), from = n ? 1 - ease_N24(t, times[n - 1] + .04, times[n - 1] + .2) : 0;
  const x = at(n) - 74 * (1 - into) - (n ? 0 : 0) + (n ? (at(n - 1) - at(n) + 74) * from : 0);
  s.face = t > times[n] - .27 ? 'open' : n ? chew_N24(n, t) : s.face;
  s.head = [-10 * into, 4 * into, 0];
  return { i, x, y: my + 6, rot: -90 + 5 * (1 - into), k: c.k, grip: i === 2 ? [0, -380] : [0, -120], bite: n, front: true };
}
const chew_N24 = (n, t) => `chew${n}${Math.floor(t * 6.2) % 2 ? 'a' : 'b'}`;

// Eating one of the two ordinary chairs.
const TIMES_N24 = [1.02, 1.46, 1.9], EAT_N24 = 4.3;
function eat_N24(t, i) {
  const e = ease_N24, s = rest_N24(i), c = CHAIRS_N24[i], T = TIMES_N24, over = [c.x, c.y - 118];
  const first = bites_N24(Object.assign({}, s), T[0] - .2, T, i);
  s.face = t < .5 ? 'lookL' : 'pleased';
  if (i) s.lean = -5 * e(t, .05, .35) * (1 - e(t, .5, .85));
  s.elbow = mix_N24(ELBOW_N24.rest, ELBOW_N24.grab, e(t, .02, .26) * (1 - e(t, .5, .8)));
  if (t < .32) { s.L = mix_N24(HAND_L_N24, over, e(t, 0, .32)); s.L[1] -= 60 * Math.sin(Math.PI * e(t, 0, .32)); return s; }
  if (t < .82) {
    // up it comes, over the table, and round with its legs towards his mouth
    const u = e(t, .32, .82), up = e(t, .32, .58), turn = e(t, .5, .82);
    s.held = { i, x: c.x + (first.x - c.x) * turn + 70 * Math.sin(Math.PI * up) * (1 - turn), y: c.y + (first.y - c.y) * up, rot: first.rot * turn, k: 1, grip: [0, -120], bite: 0, front: c.y + (first.y - c.y) * up < 398 };
    s.L = gripAt_N24(s.held);
    return s;
  }
  s.held = bites_N24(s, t, T, i);
  if (s.held) { s.L = gripAt_N24(s.held); s.wide = t > T[0]; return s; }
  // all gone: his hand goes back to the table, and he chews
  s.gone = i + 1;
  const mouth = [OGRE_N24.x - 30, mouthY_N24(0)];
  s.L = mix_N24(mouth, HAND_L_N24, e(t, T[2] + .12, T[2] + .5));
  s.wide = t < 2.3;
  if (t < 2.95) { s.face = chew_N24(3, t); s.head = [0, 3 * Math.sin(t * 20), 2 * Math.sin(t * 10)]; return s; }
  if (t < 3.15) { s.face = 'gulp'; s.head = [0, -12 * Math.sin(Math.PI * (t - 2.95) / .2), 0]; return s; }
  if (i === 0) {
    // BURP! and the candle, the picture and Boots all feel it
    const b = t - 3.2, q = b > 0 ? Math.exp(-3.5 * b) : 0;
    s.face = b > 0 && b < .55 ? 'burp' : 'pleased';
    s.head = [b > 0 && b < .55 ? Math.sin(t * 70) * 2.5 : 0, 0, b > 0 ? -4 * q : 0];
    s.tip = b > 0 ? 9 * q * Math.sin(b * 13) : 0;
    s.blow = b > 0 && b < .55 ? 1 : 0;
    s.wide = b > 0 && b < .8;
  } else {
    // a splinter between his teeth: out with it
    const m = [OGRE_N24.x - 36, mouthY_N24(0) + 8], q = e(t, 3.15, 3.38), away = e(t, 3.62, 3.72);
    s.face = t < 3.95 ? 'pick' : 'pleased';
    s.L = t < 3.62 ? mix_N24(HAND_L_N24, m, q) : t < 3.8 ? mix_N24(m, [700, 320], away) : mix_N24([700, 320], HAND_L_N24, e(t, 3.85, 4.2));
    s.splinter = t > 3.5 && t < 3.72 ? 1 : 0;
    s.wide = t > 3.6 && t < 4;
  }
  return s;
}

// Eating the one he is sitting on, and what comes of it.
const OWN_N24 = { bites: [1.72, 2.16, 2.6], ask: 3.35, think: 4.2, behind: 5.35, sit: 6.5, thud: 6.76, back: 8.5, end: 9.2 };
function ownChair_N24(t) {
  const e = ease_N24, s = rest_N24(2), c = CHAIRS_N24[2], W = OWN_N24, O = OGRE_N24;
  const up = e(t, .8, 1.02), mouth = [O.x - 30, mouthY_N24(O.stand)];
  s.dy = O.stand * up;
  if (up > .4) s.legs = 'stand';
  if (t < 1.52) {
    s.elbow = mix_N24(ELBOW_N24.rest, ELBOW_N24.out, e(t, .6, .9) * (1 - e(t, 1.25, 1.5)));
    // no more chairs? wait: what is this he is sitting on?
    s.face = t < .22 ? 'lookL' : t < .46 ? 'lookR' : 'aha';
    const side = [c.x - 158, c.y - 250], h = { i: 2, x: c.x, y: c.y, rot: 0, k: 1, grip: [-158, -250], bite: 0 };
    if (t < 1) { s.L = mix_N24(HAND_L_N24, side, e(t, .6, .92)); return s; }
    const first = bites_N24(Object.assign({}, s, { dy: O.stand }), W.bites[0] - .2, W.bites, 2), out = e(t, 1, 1.26), turn = e(t, 1.2, 1.5);
    h.x += (540 - h.x) * out * (1 - turn) + (first.x - h.x) * turn; h.y += -190 * out * (1 - turn) + (first.y - h.y) * turn;
    h.k = 1 - (1 - c.k) * e(t, 1, 1.45); h.rot = -14 * out * (1 - turn) + first.rot * turn;
    h.grip = mix_N24([-158, -250], first.grip, e(t, 1.1, 1.45)); h.front = out > .72;
    s.held = h; s.L = gripAt_N24(h); s.face = 'aha';
    return s;
  }
  s.throneOn = false;
  s.held = bites_N24(s, t, W.bites, 2);
  if (s.held) { s.L = gripAt_N24(s.held); s.wide = t > W.bites[0]; return s; }
  const last = W.bites[2];
  s.gone = 3;
  s.L = mix_N24(mouth, [704, 486], e(t, last + .12, last + .45));
  if (t < last + .7) { s.face = chew_N24(3, t); s.head = [0, 3 * Math.sin(t * 20), 2 * Math.sin(t * 10)]; return s; }
  s.face = t < W.think ? (t < last + .88 ? 'gulp' : t < W.ask + .3 ? 'pleased' : 'lookL') : 'pleased';
  // the question; and he thinks, with a finger to his chin
  const chin = [O.x - 62, mouthY_N24(O.stand) + 52], th = e(t, W.think - .2, W.think + .08) * (1 - e(t, W.behind - .15, W.behind + .1));
  if (t > W.think - .2 && t < W.sit) s.L = mix_N24([704, 486], chin, th);
  if (t > W.think && t < W.behind) { s.face = t < W.think + .6 ? 'thinkR' : 'thinkL'; s.head = [0, 0, t < W.think + .6 ? 4 : -4]; }
  // he looks behind him, and sees nothing wrong with that
  if (t >= W.behind && t < W.sit) { const u = t - W.behind; s.face = u < .42 ? 'left' : u < .5 ? 'lookR' : u < .86 ? 'right' : 'pleased'; if (u < .86) s.head = [u < .46 ? -8 : 8, 4, 0]; }
  if (t < W.sit) return s;
  // and sits down
  const q = Math.min(1, (t - W.sit) / (W.thud - W.sit)), a = t - W.thud;
  s.dy = O.stand + (O.fall - O.stand) * q * q;
  s.legs = q > .35 ? 'fell' : 'stand';
  s.face = q < .3 ? 'pleased' : 'fell';
  s.arms = q < .5;
  if (a <= 0) return s;
  s.jump = a; s.puff = a;
  s.dy += -16 * Math.exp(-5 * a) * Math.abs(Math.sin(a * 11));
  s.fingers = a > .55;
  s.tip = 13 * Math.exp(-1.8 * a) * Math.sin(a * 9);
  s.face = a > .75 && a < .85 || a > 1 && a < 1.1 ? 'fellBlink' : a > 1.25 ? 'fellL' : 'fell';
  // then up comes a new chair underneath him, and the others drop into place
  const b = e(t, W.back, W.back + .3);
  if (b > 0) {
    s.fingers = false; s.face = b < 1 ? 'fell' : 'pleased'; s.throneOn = true; s.throne = 300 * (1 - b);
    s.dy = O.fall * (1 - b) - 22 * Math.sin(Math.PI * e(t, W.back + .2, W.back + .5));
    s.legs = b > .6 ? 'sit' : 'fell'; s.arms = b > .6; s.gone = 0;
    s.home = e(t, W.back, W.back + .4);
    s.back = e(t, W.back + .1, W.back + .42);
  }
  return s;
}

// Puts the picture into the state s.
function pose_N24(pg, s) {
  const q = c => pg.querySelector(`.${c}N24`), see = (c, on) => { const el = q(c); if (el) el.setAttribute('visibility', on ? 'visible' : 'hidden'); };
  const tr = (el, v) => { if (v) el.setAttribute('transform', v); else el.removeAttribute('transform'); };
  const body = q('body');
  if (!body) return;
  body.setAttribute('transform', bodyAt_N24(s));
  const head = q('head');
  if (head.dataset.now !== s.face) { head.dataset.now = s.face; head.innerHTML = fineLines(face_N24(s.face), .9); }
  head.setAttribute('transform', `translate(${f(s.head[0])},${f(s.head[1] - 470)}) rotate(${f(s.head[2])} 0 60)`);
  see('sit', s.legs === 'sit'); see('stand', s.legs === 'stand'); see('fell', s.legs === 'fell');
  q('arms').innerHTML = s.arms ? arms_N24(s) : '';
  see('fingers', s.fingers);
  // the chairs: still standing, in his hand, or gone
  const h = s.held;
  CHAIRS_N24.forEach((c, i) => {
    const el = q('chair' + i), inHand = h && h.i === i, behind = inHand && !h.front;
    const on = i === 2 ? s.throneOn && !(inHand && h.front) : i >= s.gone && !(inHand && h.front);
    el.setAttribute('visibility', on ? 'visible' : 'hidden');
    const drop = i < 2 && s.back < 1 ? -560 * (1 - s.back) * (1 - s.back) : 0;
    tr(el, behind ? `${heldAt_N24(h)} translate(${-c.x},${-c.y})` : i === 2 && s.throne ? `translate(0,${f(s.throne)})` : drop ? `translate(0,${f(drop)})` : '');
    const held = q('held' + i), show = inHand && h.front;
    held.setAttribute('visibility', show ? 'visible' : 'hidden');
    if (!show) return;
    held.setAttribute('transform', heldAt_N24(h));
    const cut = held.firstElementChild;
    if (h.bite) cut.setAttribute('clip-path', `url(#bite${i}${h.bite - 1}N24)`); else cut.removeAttribute('clip-path');
  });
  see('heap0', s.gone > 0); see('heap1', s.gone > 1);
  // the thud: everything loose goes up, each to its own height
  const J = s.jump, hop = (h, T) => J <= 0 ? 0 : J < T ? 4 * h * (J / T) * (1 - J / T) : J < T * 1.5 ? h * .5 * ((J - T) / (T * .5)) * (1 - (J - T) / (T * .5)) : 0;
  // (his plate and his cup land out of the way of his nose, and come back later)
  pg.querySelectorAll('.tossN24').forEach(el => {
    const k = +el.dataset.h, T = .34 + k / 420, y = hop(k, T), x = J > 0 ? +el.dataset.dx * Math.min(1, J / T) * (1 - s.home) : 0;
    tr(el, y || x ? `translate(${f(x)},${f(-y)}) rotate(${f(J > 0 && J < T ? 24 * Math.sin(J / T * Math.PI * 2) : 0)})` : '');
  });
  const T = .95, y = hop(150, T), air = J > 0 && J < T;
  tr(q('boots'), y ? `translate(0,${f(-y)})${air ? ` rotate(${f(360 * ease_N24(J, .12, T - .1))} 0 -74)` : ''}` : '');
  see('fling', air); see('wide', !air && s.wide); see('watch', !air && !s.wide);
  q('pic').setAttribute('transform', `rotate(${f(-8 + s.tip)})`);
  tr(q('shake'), J > 0 && J < 1.1 ? `translate(0,${f(-17 * Math.exp(-4.5 * J) * Math.abs(Math.sin(J * 15)))})` : '');
  pg.classList.toggle('blownN24', !!s.blow);
  see('dust', s.puff > 0 && s.puff < 1.7);
  if (s.puff > 0 && s.puff < 1.8) pg.querySelectorAll('.puffN24').forEach(el => { const k = +el.dataset.k, u = Math.min(1, s.puff / 1.6), v = 1 - (1 - u) ** 3; el.setAttribute('transform', `translate(${f(+el.dataset.x * .75 * v)},${f(-50 * u)}) scale(${f(k * (.25 + v) * 100) / 100})`); el.setAttribute('opacity', f(Math.min(1, (1 - u) * 2.2) * 100) / 100); });
}
const heldAt_N24 = h => `translate(${f(h.x)},${f(h.y)}) rotate(${f(h.rot)}) scale(${f(h.k * 1000) / 1000})`;

// Plays a scene: at(t) is the picture t seconds in. When it is over, rest is
// how things are left. (Pages 26 and 27 use this too.) With movement turned
// down it shows one still moment of it, still(), and then rest.
function play_N24(pg, secs, at, rest, still) {
  pg.playing_N24 = true;
  const stop = () => { pg.playing_N24 = false; if (pg.isConnected) rest(); };
  if (reduceMotion.matches) { at(still); setTimeout(stop, 2600); return; }
  const t0 = performance.now();
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= secs) return stop();
    at(t);
    requestAnimationFrame(step);
  };
  step();
}
// A word that is soon gone again: at seconds from now, for ms.
function quick_N24(c, x, y, word, size, at, ms) {
  c.later(() => { c.pop(x, y, word, size); const p = c.svg.lastElementChild; p.style.animationDuration = `${ms}ms`; setTimeout(() => p.remove(), ms); }, at * 1000);
}
function tapEat_N24(c) {
  const pg = c.pg;
  if (pg.playing_N24) return;
  const i = pg.gone_N24 || 0, my = mouthY_N24(0), chips = [WOOD_N24.fill, '#e9c88c', WOOD_N24.dark];
  const say = (x, y, w, size, s) => c.pop(x, y, w, size, reduceMotion.matches ? 0 : s * 1000);
  const crunch = (times, y) => [[330, 210, 70], [1062, 118, 78], [520, 128, 116]].forEach(([x, yy, size], n) => {
    say(x, yy, n === 2 ? 'CRUNCH!' : 'crunch!', size, times[n]);
    c.later(() => c.sparks(OGRE_N24.x - 40, y, 16, chips, 210, 2.4), times[n] * 1000);
  });
  if (i < 2) {
    play_N24(pg, EAT_N24, t => pose_N24(pg, eat_N24(t, i)), () => { pg.gone_N24 = i + 1; pose_N24(pg, rest_N24(i + 1)); }, 2.6);
    if (reduceMotion.matches) { c.pop(520, 88, 'CRUNCH!', 100); return; }
    crunch(TIMES_N24, my);
    if (i === 0) say(1046, 140, 'BURP!', 100, 3.2);
    else { say(600, 400, 'ptoo!', 64, 3.66); c.later(() => c.sparks(700, 320, 9, chips, 190, 2), 3680); }
    return;
  }
  const W = OWN_N24;
  play_N24(pg, W.end, t => pose_N24(pg, ownChair_N24(t)), () => { pg.gone_N24 = 0; pose_N24(pg, rest_N24(0)); }, 8);
  if (reduceMotion.matches) { c.pop(640, 420, 'THUD!', 120); return; }
  say(1040, 190, 'aha!', 64, .5);
  crunch(W.bites, my + OGRE_N24.stand);
  say(366, 250, 'Where will you sit now?', 44, W.ask);
  c.later(() => playMouth(pg.querySelectorAll('.watchN24 .catlow'), 1100, catTalk), W.ask * 1000);
  say(1060, 180, 'hmm…', 54, W.think + .1);
  say(430, 690, 'THUD!', 150, W.thud);
  say(1000, 420, 'oh.', 54, W.thud + 1.1);
  say(500, 380, 'clack, clack!', 46, W.back + .4);
}
function tapAsk_N24(c) {
  if (c.pg.playing_N24) return;
  c.pop(330, 258, ['that’s a chair.', 'that’s another chair.', 'that’s the last chair…'][c.pg.gone_N24 || 0], 40);
  playMouth(c.el.querySelectorAll('.watchN24 .catlow'), 1000, catTalk);
}

/* ---------- beside the words ----------
   What is it made from? A chair, a table and a door, and above each the tree
   it once was. Chairs were mostly made of beech, big tables of oak and plain
   doors of fir. Tap one and it all happens: the tree comes down, it is a log,
   then planks, then the thing itself; and a new tree grows where it stood. */
const MADE_N24 = [
  { x: 114, tree: 'beech', draw: () => leafyTree(0, 0, 138, 2411, 'summer') },
  { x: 300, tree: 'oak', draw: () => trunk(0, 0, 13, 74) + canopy(-34, -76, 46, 34, 2412, 'summer') + canopy(36, -74, 46, 34, 2413, 'summer') + canopy(0, -94, 56, 42, 2414, 'summer') },
  { x: 486, tree: 'fir', draw: () => fir(0, 0, 142) }
];
function madeTable_N24() {
  const W = WOOD_N24;
  let s = '';
  for (const k of [-1, 1]) s += pth(`M${k * 58 - 7} -66 L${k * 58 - 5} -40 Q${k * 58 - 11} -24 ${k * 58 - 5} -12 L${k * 58 - 7} 0 L${k * 58 + 7} 0 L${k * 58 + 5} -12 Q${k * 58 + 11} -24 ${k * 58 + 5} -40 L${k * 58 + 7} -66Z`, '#b27a42', 2.4);
  s += rct(-58, -14, 116, 7, '#9c6534', 2) + rct(-66, -70, 132, 12, '#9c6534', 2.2);
  return s + pth('M-70 -92 L70 -92 L82 -74 L-82 -74Z', W.fill, 2.5) + rct(-82, -75, 164, 8, '#b27a42', 2.4) + pth('M-50 -86 H30 M-58 -80 H-20 M6 -80 H62', 'none', 1.5, W.line);
}
function madeDoor_N24() {
  const W = WOOD_N24;
  let s = rct(-36, -112, 72, 112, '#8a5a2a', 2.6) + rct(-30, -106, 60, 106, W.fill, 2.3);
  for (const x of [-15, 0, 15]) s += ln(x, -106, x, 0, W.line, 2);
  s += pth('M-24 -90 v24 M7 -60 v30 M22 -96 v20 M-8 -40 v26', 'none', 1.4, W.line);
  for (const y of [-88, -26]) s += pth(`M-32 ${y - 4} L12 ${y - 2} Q20 ${y} 12 ${y + 2} L-32 ${y + 4}Z`, '#4a5056', 1.8);
  return s + circ(21, -52, 4.6, '#4a5056', 1.8);
}
function vMade_N24() {
  let s = vigSheet('What Is It Made From?', 4124, 34);
  const things = [g('translate(0,-40) scale(.335)', fineLines(chair_N24(), 2)), madeTable_N24(), madeDoor_N24()];
  MADE_N24.forEach((m, i) => {
    let c = rct(m.x - 90, 92, 180, 340, 'transparent', 0, 'none') + ln(m.x - 62, 240, m.x + 62, 240, SEPIA, 2.2);
    c += g(`translate(${m.x},240)`, `<g class="treeN24">${m.draw()}</g>`);
    c += note(m.x, 268, m.tree, 27, 'middle') + arrow(m.x, 277, m.x, 303, 3.4);
    // the log, and the planks sawn out of it: seen only when it is tapped
    c += g(`translate(${m.x},240)`, `<g class="logN24" opacity="0">${pth('M-44 -12 L40 -12 L40 12 L-44 12Z', '#7a5636', 2.4) + ell(-44, 0, 7, 12, '#e3c08a', 2.2) + ell(-44, 0, 3.4, 6, 'none', 1.3, '#a87a42') + ell(40, 0, 7, 12, '#7a5636', 2.4) + pth('M-30 -5 h26 M4 3 h24', 'none', 1.6, '#4a3019')}</g>`);
    c += g(`translate(${m.x},400)`, `<g class="planksN24" opacity="0">${[0, 1, 2, 3].map(j => g(`translate(${(j % 2) * 8 - 4},${-j * 15 - 8})`, rct(-50, -6, 100, 12, WOOD_N24.fill, 2.3) + ln(-36, 0, 24, 0, WOOD_N24.line, 1.4))).join('')}</g>`);
    c += g(`translate(${m.x},424)`, `<g class="thingN24">${things[i]}</g>`);
    s += `<g data-tap="madeN24">${c}</g>`;
  });
  return s + note(300, 464, 'Every one of them was once a tree.', 27, 'middle');
}
function poseMade_N24(el, t) {
  const e = ease_N24, q = c => el.querySelector(`.${c}N24`), set = (c, tr, op) => { const x = q(c); x.setAttribute('transform', tr || 'scale(1)'); x.setAttribute('opacity', f(op * 100) / 100); };
  const down = Math.min(1, Math.max(0, (t - .35) / .6)), grow = e(t, 2.9, 4);
  set('thing', `scale(${f((t < 2.5 ? 1 - .9 * e(t, 0, .2) : .2 + .8 * e(t, 2.55, 2.8) + .14 * Math.sin(Math.PI * e(t, 2.7, 3))) * 100) / 100})`, t < .2 || t > 2.55 ? 1 : 0);
  set('tree', t < 2 ? `rotate(${f(84 * down * down)})` : `scale(${f((.1 + .9 * grow) * 100) / 100})`, t < .95 ? 1 : t < 2.9 ? 0 : 1);
  const slide = e(t, 1.2, 1.6);
  set('log', `translate(0,${f(-12 + 134 * slide)})`, t > .95 && t < 1.75 ? 1 : 0);
  set('planks', `translate(0,${f(-6 * Math.sin(Math.PI * e(t, 1.75, 2)))})`, t > 1.75 && t < 2.55 ? 1 : 0);
}
function tapMade_N24(c) {
  const el = c.el;
  if (el.playing_N24) return;
  const i = [...c.svg.querySelectorAll('[data-tap="madeN24"]')].indexOf(el), x = MADE_N24[i].x;
  if (reduceMotion.matches) { c.once(el, 'onN24', 800); return; }
  play_N24(el, 4.1, t => poseMade_N24(el, t), () => poseMade_N24(el, 99));
  c.pop(x, 190, 'timber!', 30, 500);
  c.pop(x, 332, 'zzzip!', 30, 1350);
}
const NOTE_N24 = 'The long room on a wet afternoon. The ogre sits at the long table in the old lord’s great crimson chair, a checked napkin round his neck, sawdust on his chin, one cheek full, and a bitten chair leg in his fist like a drumstick. There are bits of chair on his plate and a heap of splinters on the floor, and only two chairs are left. Boots stands on the table and watches. Each tap he eats one: crunch, crunch, CRUNCH, with cheeks like footballs; after the first he burps, after the second he spits out a splinter. Then there are none left. Aha! He pulls out the one he was sitting on and eats that too. “Where will you sit now?” asks Boots. He thinks; he looks over one shoulder, and over the other; and he sits down on nothing. THUD! The picture, the plate, the candle and Boots all jump, and there is nothing to be seen of him above the table but his eyes and his nose. Then the chairs are back. Tap Boots and he counts them. Beside it, what is it made from: a chair, a table and a door, each under the tree it once was, a beech, an oak and a fir; tap one and the tree becomes a log, then planks, then the thing itself, and a new tree grows.';
