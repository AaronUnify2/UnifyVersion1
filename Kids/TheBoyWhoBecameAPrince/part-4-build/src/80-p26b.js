/* =====================================================================
   PAGE 26b · where the money went
   “And where is all the money?” asked Boots. “I bought pies,” said the ogre.
   “And where are all the pies?” The ogre patted his tummy.
   It reads from left to right, like the words: the last trees on the
   mountain, the last towers of coins, the pie seller (the very same one the
   sneaky stranger bought forty pies from, in Part Three), and the ogre's
   tummy. Each tap sends one more tree all the way along: TOCK, clink clink,
   a pile of pies, GULP, and the tummy is a notch bigger. After three there
   are no trees, no coins and no pies. Then it all comes back, with a burp.
   ===================================================================== */
const TABLE_N26b = 560;                    // the top of the table
const OGRE_N26b = { x: 925, y: 780, k: 1.06 };
// The last three trees, in the order they go: where each stands, and its size;
// and the tower of coins each one's money lands on.
const TREES_N26b = [[318, 404, 132], [212, 396, 142], [112, 406, 126]];
const TOWERS_N26b = [[274, 12], [194, 16], [112, 13]];
const TILL_N26b = 438, PIES_N26b = [586, 628], PIE_N26b = .88;
const TINS_N26b = [588, 792], FIRST_TINS_N26b = 4;

/* ---------- things ---------- */
// The tin a pie comes in, empty (the same one it has in Part Three). Foot at 0,0.
function tin_N26b() {
  return pth('M-44 -14 L-36 0 L36 0 L44 -14Z', '#9aa3aa', 2.4) + ell(0, -14, 45, 6, '#c8ced2', 2.2) + ell(2, -13, 34, 3.4, '#7f888f', 0, 'none') + pth('M-22 -13 l7 -3 l6 3Z M8 -12 l6 -3 l8 3Z', '#dca04a', 1.2);
}
// n of them, one inside another, leaning about a little.
function tins_N26b(n, seed = 0) {
  let s = '';
  for (let i = 0; i < n; i++) s += g(`translate(${f(Math.sin(i * 1.7 + seed) * 4)},${-i * 8}) rotate(${f(Math.sin(i * 2.3 + seed) * 3)})`, tin_N26b());
  return s;
}
const TINSTEP_N26b = 8;
function steam_N26b() {
  return [[-24, 0], [2, -8], [26, 1]].map(([x, y]) => pth(`M${x} ${y} c-10 -11 10 -17 0 -30 c-7 -10 5 -14 2 -22`, 'none', 4, 'rgba(255,255,255,.85)')).join('');
}
function crumbs_N26b(list) { return list.map(([x, y, r]) => pth(`M${x - r} ${y} l${f(r * .7)} ${f(-r * .9)} l${r} ${f(r * .2)} l${f(r * .5)} ${f(r * .8)}Z`, '#dca04a', 1.5)).join(''); }
// His purse, held upside down by the bottom of it, which is at 0,0.
function purse_N26b() {
  return pth('M-12 -6 C-44 4 -48 46 -20 70 L-30 92 L30 92 L20 70 C48 46 44 4 12 -6Z', '#8a5a34', 3) + pth('M-21 68 Q0 76 21 68 L21 76 Q0 84 -21 76Z', GOLD, 2.2) + ell(0, 92, 30, 7, '#3a2418', 2.4) + pth('M-26 20 Q-32 36 -22 52', 'none', 2.2, '#b98556');
}
function moth_N26b(flap) {
  let s = '';
  for (const k of [-1, 1]) s += g(`scale(${f(k * (.35 + .65 * Math.abs(flap)) * 100) / 100},1)`, pth('M2 -2 C14 -26 36 -24 32 -6 C30 4 14 6 2 2Z', '#e9dfc8', 2.2) + pth('M2 2 C14 6 24 14 18 20 C10 24 4 12 2 4Z', '#d8c9a6', 2) + circ(20, -11, 3.6, '#b39a6c', 0, 'none'));
  return s + ell(0, 0, 4.4, 12, '#8d7c60', 2) + pth('M-2 -11 q-4 -8 -9 -9 M2 -11 q4 -8 9 -9', 'none', 1.8);
}

/* ---------- the ogre, sitting on the floor ---------- */
// One hand laid flat on his tummy. side: which arm it is on.
function flatHand_N26b(x, y, side) {
  const S = OGRE.skin;
  let s = '';
  for (let i = 0; i < 4; i++) { const a = y - 20 + i * 13, l = [43, 51, 50, 41][i]; s += limb(`M${f(x)} ${f(a)} L${f(x - side * l)} ${f(a + 4 + i * 2)}`, 16, S) + ell(x - side * (l + 1), a + 4 + i * 2, 5, 4.6, OGRE.nail, 1.2); }
  s += limb(`M${f(x - side * 2)} ${f(y - 18)} L${f(x - side * 15)} ${f(y - 43)}`, 16, S);
  return s + ell(x + side * 3, y, 31, 29, S, 3) + ell(x - side * 12, y + 2, 20, 24, S, 0, 'none') + pth(`M${f(x - side * 4)} ${f(y - 15)} q${side * 6} 5 ${side * 4} 11 M${f(x - side * 5)} ${f(y + 4)} q${side * 6} 4 ${side * 4} 10`, 'none', 1.8, OGRE.shade);
}
// How wide he is, how high his shoulders are, and where his shirt stops, when
// he has had v helpings (0 to 3).
const fat_N26b = v => ({ w: 142 + 25 * v, sh: -352 - 13 * v, hem: -84 - 17 * v });
function body_N26b(v, pings) {
  const { w, sh, hem } = fat_N26b(v), P = SELLER_PLUM;
  // his coat, behind, and his trousers
  let s = pth(`M-70 ${f(sh - 36)} C-120 ${f(sh - 34)} -152 ${f(sh - 20)} -160 ${f(sh + 8)} C${f(-w - 46)} ${f(sh + 70)} ${f(-w - 62)} -90 ${f(-w - 40)} 0 L${f(w + 40)} 0 C${f(w + 62)} -90 ${f(w + 46)} ${f(sh + 70)} 160 ${f(sh + 8)} C152 ${f(sh - 20)} 120 ${f(sh - 34)} 70 ${f(sh - 36)}Z`, P, 3.2);
  for (const k of [-1, 1]) s += ell(k * (w + 4), -52, 62, 52, OGRE.trousers, 3);
  // his tummy: bare skin below, his shirt over the top of it as far as it will go
  const d = `M-96 ${f(sh - 30)} C-120 ${f(sh + 30)} ${f(-w)} ${f(sh + 70)} ${f(-w)} -150 C${f(-w)} -44 ${f(-w * .66)} 0 0 0 C${f(w * .66)} 0 ${f(w)} -44 ${f(w)} -150 C${f(w)} ${f(sh + 70)} 120 ${f(sh + 30)} 96 ${f(sh - 30)}Z`;
  s += pth(d, OGRE.skin, 3.2) + `<clipPath id="tummyN26b"><path d="${d}"/></clipPath><g clip-path="url(#tummyN26b)">`;
  s += pth(`M-400 -700 L400 -700 L400 ${f(hem - 34)} Q0 ${f(hem + 48)} -400 ${f(hem - 34)}Z`, OGRE.shirt, 3) + ell(-w * .55, hem + 50, w * .3, 16, OGRE.light, 0, 'none', { opacity: .5 });
  // the shirt is pulled tight: creases from each button
  const ys = [0, 1, 2].map(i => sh + 140 + i * (hem - 2 - sh - 140) * .44);
  ys.forEach((y, i) => { for (const k of [-1, 1]) s += pth(`M${k * 13} ${f(y)} Q${k * 40} ${f(y - 5)} ${f(k * (44 + 16 * v))} ${f(y - 9 - 2 * v)} M${k * 12} ${f(y + 5)} Q${k * 34} ${f(y + 9)} ${f(k * (38 + 13 * v))} ${f(y + 12 + 2 * v)}`, 'none', 2, '#b5a277'); });
  s += pth(`M0 ${f(sh + 90)} L0 ${f(hem + 8)}`, 'none', 2.2, '#a8966c') + '</g>' + pth(d, 'none', 3.2);
  ys.forEach((y, i) => { if (i < 3 - pings) s += circ(0, y, 8.5, '#c9a04b', 2.4) + circ(-2, y, 1.4, INK, 0, 'none') + circ(3, y, 1.4, INK, 0, 'none'); });
  s += pth(`M-7 ${f(hem * .5 - 2)} q7 9 14 0 M-3 ${f(hem * .5 - 7)} q3 -3 6 0`, 'none', 3, OGRE.shade);
  // the two front edges of his coat, which will never meet again
  for (const k of [-1, 1]) {
    const c = (x, y) => `${f(k * x)} ${f(y)}`;
    s += pth(`M${c(66, sh - 38)} C${c(120, sh - 36)} ${c(152, sh - 22)} ${c(160, sh + 8)} C${c(w + 44, sh + 70)} ${c(w + 60, -110)} ${c(w + 40, -40)} L${c(w + 8, -62)} C${c(w + 18, -150)} ${c(w - 8, sh + 76)} ${c(84, sh + 10)}Z`, P, 3) + pth(`M${c(40, sh - 34)} L${c(80, sh - 42)} L${c(96, sh + 16)} L${c(64, sh - 2)}Z`, '#5c4569', 2.2);
  }
  // his feet, with the soles towards us
  for (const k of [-1, 1]) s += g(`translate(${f(k * (w + 6))},6) rotate(${k * 13}) scale(.45)`, fineLines(ogreSole4(-k), 1.9));
  // the napkin
  const n = 'M-74 -420 C-40 -400 40 -400 74 -420 C84 -360 58 -312 0 -280 C-58 -312 -84 -360 -74 -420Z';
  let bib = pth('M-58 -424 L-98 -446 L-92 -416Z M58 -424 L98 -446 L92 -416Z', '#f6efdc', 2.6) + pth(n, '#f6efdc', 3) + `<clipPath id="bibN26b"><path d="${n}"/></clipPath><g clip-path="url(#bibN26b)">`;
  for (let i = -3; i <= 3; i++) bib += rct(i * 28 - 5, -430, 10, 170, 'rgba(184,52,46,.42)', 0, 'none') + rct(-100, -410 + (i + 3) * 28, 200, 10, 'rgba(184,52,46,.42)', 0, 'none');
  return s + g(`translate(0,${f(sh + 398)})`, bib + '</g>' + pth('M-50 -374 q5 7 11 2 M30 -350 q5 6 10 1', 'none', 3, '#c5822f') + pth(n, 'none', 3));
}
// His arms. L and R: where his hands are, in his own measure (left out: on his
// tummy); purse: he is shaking it out in the hand on the left.
function arms_N26b(s) {
  const { w, sh } = fat_N26b(s.v);
  let a = '';
  for (const k of [-1, 1]) {
    const S = [k * 142, sh], own = [k * 74, -196 - 7 * s.v + (k > 0 ? -s.pat : -s.pat * .25)], H = k < 0 && s.L || own, flat = H === own;
    const near = flat ? [k * (w + 62), -236 - 9 * s.v] : [-w - 92, sh + 90];
    if (!flat && s.purse) a += g(`translate(${f(H[0])},${f(H[1] + 16)}) rotate(${f(s.purse)}) scale(1.2)`, purse_N26b());
    a += ogreArmAt(k, flat ? 'none' : 'fist', S, flat ? near : elbow_N24(S, H, near), H) + (flat ? flatHand_N26b(H[0], H[1], k) : '');
  }
  return a;
}
const headAt_N26b = s => `translate(${f(s.head[0])},${f(fat_N26b(s.v).sh - 72 + s.head[1])}) rotate(${f(s.head[2])} 0 60)`;
const mouth_N26b = v => [OGRE_N26b.x, OGRE_N26b.y + (fat_N26b(v).sh - 14) * OGRE_N26b.k];

/* ---------- Boots ---------- */
// Holding up an empty tin, upside down, and looking at us.
BOOTS_POSES.tinN26b = {
  facing: 0, H: [0, -58], S: [0, -106], wh: 25, ws: 19, head: [-3, -129, -5],
  legs: [[[-10, -58], [-12, -34], [-12, -10]], [[10, -58], [12, -34], [12, -10]]],
  arms: [[[-15, -98], [-38, -84], [-24, -64]], [[15, -98], [42, -96], [50, -122]]],
  tail: 'M-16 -50 C-46 -44 -62 -70 -54 -98 C-49 -116 -34 -114 -38 -102'
};
const BOOTS_N26b = { x: 392, y: 792, k: 1.56 };

/* ---------- the picture ---------- */
function p26b_N26b() {
  const T = TABLE_N26b, O = OGRE_N26b, W = { x: 56, y: 66, w: 340, h: 366 };
  let s = rct(-10, -10, 1220, 600, '#b3a286', 0, 'none');
  for (let y = 40; y < 420; y += 72) for (let x = 24 + (y % 144 ? 0 : 54); x < 1200; x += 108) s += g(`translate(${x},${y}) scale(1.05)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#9b8b68', { opacity: .6 }));
  s += rct(-10, 440, 1220, 210, '#735539', 3) + rct(-10, 430, 1220, 14, '#553c29', 2.6) + rct(-10, 624, 1220, 26, '#553c29', 2.6);
  for (let x = 14; x < 1200; x += 120) s += rct(x, 466, 92, 140, 'none', 2.6, '#553c29');
  s += rct(-10, 650, 1220, 170, '#8b6a4a', 2.8);
  for (let i = -6; i <= 6; i++) s += ln(600 + i * 120, 650, 600 + i * 190, 820, '#5f452e', 2);
  s += pth('M1112 270 L1132 302 L1152 270Z', '#553c29', 2.4) + rct(1090, 260, 84, 11, '#8a6038', 2.6);
  // the window: the mountain, all stumps but for three trees
  let v = `<linearGradient id="skyN26b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cbe0"/><stop offset=".8" stop-color="#f1e8cb"/></linearGradient>` + rct(W.x, W.y, W.w, W.h, 'url(#skyN26b)', 0, 'none') + cloud(128, 122, 84) + cloud(338, 150, 76);
  v += northMountain(226, 380, 430, 262, CUTTING.later, { wash: true });
  v += pth('M40 356 C120 322 320 330 410 352 L410 450 L40 450Z', '#c6a874', 2.6, '#7d6136');
  const q = rng(2617);
  for (let i = 0; i < 36; i++) { const y = 356 + (i % 6) * 13 + q() * 6; v += stump(56 + Math.floor(i / 6) * 60 + (i % 6) * 9 + q() * 12, y, 4 + (y - 350) * .06); }
  TREES_N26b.forEach(([x, y, h], i) => { v += stump(x, y, 9) + `<g class="tree${i}N26b">${g(`translate(${x},${y})`, fir(0, 0, h))}</g>`; });
  s += rct(W.x - 20, W.y - 20, W.w + 40, W.h + 40, MANOR.trim, 3.2) + `<clipPath id="winN26b"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><g data-tap="pieN26b" data-hint="no"><g clip-path="url(#winN26b)">${v}</g></g>` + rct(W.x, W.y, W.w, W.h, 'none', 3);
  s += `<g style="pointer-events:none">${rct(W.x, W.y + 58, W.w, 9, MANOR.trim, 2.2) + rct(W.x - 30, W.y + W.h + 12, W.w + 60, 15, MANOR.trim, 2.6)}</g>`;
  // the door, open, with the pie seller in it
  const D = 'M446 660 L446 250 Q446 158 552 158 Q658 158 658 250 L658 660Z';
  s += pth('M428 660 L428 246 Q428 138 552 138 Q676 138 676 246 L676 660Z', '#553c29', 3.2) + `<clipPath id="doorN26b"><path d="${D}"/></clipPath><g clip-path="url(#doorN26b)">${rct(440, 150, 230, 520, 'url(#skyN26b)', 0, 'none') + cloud(600, 226, 70) + pth('M440 420 C500 392 600 396 670 424 L670 670 L440 670Z', '#a9b56c', 2.4, '#6d7c3d')}</g>` + pth(D, 'none', 3);
  const man = (cls, arms, face) => `<g class="${cls}N26b"${cls === 'sells' ? '' : ' visibility="hidden"'}>${person(BAKER, { arms, face })}</g>`;
  s += `<g data-tap="sellN26b" data-px="506" data-py="300">${g('translate(506,776) scale(1.62)', `<g class="sellerN26b">${fineLines(man('sells', { L: 'tablePies3', R: 'reach' }, { eyes: 'open', mouth: 'grin' }) + man('none', { L: 'openN40', R: 'openN40' }, { eyes: 'wide', brows: 'worried', mouth: 'small' }), .8)}</g>`)}</g>`;
  // what is on the table, and the table, with the old lord's carpet over it
  s += `<clipPath id="goodsN26b"><path d="M0 -60 H720 V${T + 30} H600 V${T + 90} H0Z"/></clipPath><g clip-path="url(#goodsN26b)"><g class="goodsN26b" data-tap="pieN26b" data-px="188" data-py="450"></g></g>`;
  for (const x of [60, 640]) s += pth(`M${x - 13} ${T + 20} L${x - 13} ${T + 62} Q${x - 30} ${T + 92} ${x - 14} ${T + 124} L${x - 20} 758 L${x + 20} 758 L${x + 14} ${T + 124} Q${x + 30} ${T + 92} ${x + 13} ${T + 62} L${x + 13} ${T + 20}Z`, '#7d4d2c', 3);
  s += rct(20, T + 12, 658, 26, '#56331c', 2.8) + pth(`M2 ${T - 5} L696 ${T - 5} L690 ${T + 16} L8 ${T + 16}Z`, '#95603a', 3);
  s += pth(`M70 ${T - 5} L596 ${T - 5} L606 ${T + 104} L60 ${T + 104}Z`, '#9c2f35', 3) + pth(`M67 ${T + 20} H599 M62 ${T + 88} H604`, 'none', 5, '#e0b04a');
  for (let i = 0; i < 7; i++) { const x = 100 + i * 77.6, y = T + 54, c = i % 2; s += pth(`M${f(x - 24)} ${y} L${f(x)} ${y - 18} L${f(x + 24)} ${y} L${f(x)} ${y + 18}Z`, c ? '#2f5a7a' : '#e9d9a8', 2) + circ(x, y, 3.6, c ? '#e9d9a8' : '#9c2f35', 0, 'none'); }
  let fringe = ''; for (let x = 66; x < 604; x += 12) fringe += `M${x} ${T + 105} v14 `;
  s += pth(fringe, 'none', 3.4, '#ead9a6');
  // the ogre
  s += ell(O.x, O.y + 4, 262, 16, 'rgba(25,15,8,.32)', 0, 'none') + `<g data-tap="pieN26b" data-px="${O.x}" data-py="150">${g(`translate(${O.x},${O.y}) scale(${O.k})`, `<g class="ogreN26b"><g class="bodyN26b"></g><g class="headN26b"></g><g class="armsN26b"></g></g>`)}</g>`;
  // the tins
  s += ell(600, 794, 76, 8, 'rgba(25,15,8,.32)', 0, 'none') + ell(1152, 794, 58, 7, 'rgba(25,15,8,.32)', 0, 'none');
  s += `<g data-tap="emptyN26b" data-hint="no">${g(`translate(1152,792)`, `<g class="wobbleN26b">${tins_N26b(12, 3)}</g>`) + g(`translate(${TINS_N26b})`, '<g class="wobbleN26b"><g class="tinsN26b"></g></g>')}</g>`;
  s += g('translate(232,790) rotate(-3)', tin_N26b()) + crumbs_N26b([[668, 784, 6], [772, 790, 7], [800, 782, 5], [1068, 791, 6], [1040, 786, 5], [512, 790, 6], [860, 792, 6], [984, 793, 7]]);
  // Boots, with an empty one
  const B = BOOTS_N26b, [px, py] = BOOTS_POSES.tinN26b.arms[1][2];
  s += ell(B.x, B.y, 62, 8, 'rgba(25,15,8,.32)', 0, 'none') + `<g data-tap="emptyN26b" data-px="${B.x}" data-py="560">${g(`translate(${B.x},${B.y}) scale(${B.k})`, `<g class="bootsN26b catsays">${fineLines(g(`translate(${px + 5},${py - 12}) rotate(164) scale(.62)`, tin_N26b()) + bootsUp('tinN26b', { eyes: 'open', talk: true }), .85)}</g>`)}</g>`;
  s += `<g class="flyN26b" style="pointer-events:none"></g>`;
  // (everything that moves is put in by the same drawing that moves it)
  const box = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  box.innerHTML = s;
  pose_N26b(box, rest_N26b(0));
  return box.innerHTML;
}
const ROBIN_N26b = [1134, 260, 1, true];

/* ---------- making it move ----------
   All of it worked out from t, the seconds since the tap. */
// How things are between taps, when he has had n helpings (0 to 3).
function rest_N26b(n) {
  return { v: n, face: n ? 'full' : 'proud', head: [0, 0, 0], pat: 0, L: null, purse: 0, trees: [0, 1, 2].map(i => i < n ? 1 : 0), treeUp: 1,
    coins: TOWERS_N26b.map(([x, c], i) => i < n ? null : { x, y: 0, n: c }), loose: [], pies: n < 3 ? [0, 1, 2, 3].map(i => ({ x: PIES_N26b[0], i })) : [], pieUp: 1, steam: n < 3,
    flying: [], tins: FIRST_TINS_N26b + 4 * n, tinFly: null, none: n > 2 ? 0 : 0, seller: 0, wobble: 0, moth: null, button: null, gust: 0, pings: 0 + (n > 2 ? 1 : 0), boots: 0 };
}
Object.assign(FACES_N24, {
  proud: { eyes: 'smug', mouth: 'smirk', cheeks: [0, .4] }, full: { eyes: 'closed', mouth: 'smirk', cheeks: [.15, .4] },
  wide4N26b: { eyes: 'wide', mouth: 'small' }
});
const ROUND_N26b = { tock: .12, land: .78, slide: 1.5, paid: 2.15, mouth: [2.72, 3.06, 3.4, 3.74], gulp: 4.35, end: 5.4 };
const arc_N26b = (a, b, u, h) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - h * 4 * u * (1 - u)];
function round_N26b(t, n) {
  const e = ease_N24, R = ROUND_N26b, s = rest_N26b(n), T = TABLE_N26b, [tx, ty, th] = TREES_N26b[n], [cx, had] = TOWERS_N26b[n];
  // TOCK: down comes a tree, and where it falls there is money
  s.trees[n] = t < R.tock ? 0 : Math.min(1, (t - R.tock) / (R.land - R.tock)) ** 2;
  const more = 6;
  let on = 0;
  for (let i = 0; i < more; i++) {
    const a = R.land + i * .07, u = (t - a) / .46;
    if (u >= 1) on++;
    else if (u > 0) { const p = arc_N26b([tx + 20 + i * 12, ty - 30], [cx, T - (had + i) * 6.6], u, 90 + (i % 3) * 22); s.loose.push([...p, 520 * u + i * 40]); }
  }
  // the tower goes along to the pie seller, and into his money box
  const go = e(t, R.slide, R.paid - .18), drop = Math.max(0, (t - R.paid + .18) / .24);
  s.coins[n] = drop < 1 ? { x: cx + (TILL_N26b - cx) * go, y: 130 * drop * drop, n: had + on, lean: -7 * Math.sin(Math.PI * go) } : null;
  s.face = t < .3 ? 'proud' : t < R.paid ? 'lookL' : 'proud';
  s.seller = t > R.slide && t < R.paid + .2 ? -5 * Math.sin(Math.PI * e(t, R.slide, R.paid + .2)) : 0;
  // along come the pies, and up they go, one by one, and in
  const push = e(t, R.paid, R.paid + .3), M = mouth_N26b(n), fly = .36;
  s.steam = t < R.paid + .1;
  s.pies = []; s.flying = [];
  for (let i = 0; i < 4; i++) {
    const at = R.mouth[3 - i], u = (t - at + fly) / fly;
    if (u <= 0) s.pies.push({ x: PIES_N26b[0] + (PIES_N26b[1] - PIES_N26b[0]) * push, i });
    else if (u < 1) { const p = arc_N26b([PIES_N26b[1], T - i * 28], [M[0], M[1] + 16], u, 70); s.flying.push({ x: p[0], y: p[1], r: -24 * Math.sin(Math.PI * u), k: PIE_N26b * (1 - .3 * u) }); }
  }
  const eaten = R.mouth.filter(m => t >= m).length;
  if (t > R.paid + .1 && t < R.mouth[3] + .04) {
    s.face = 'open';
    for (const m of R.mouth) if (t > m && t < m + .12) s.head = [0, 9 * Math.sin(Math.PI * (t - m) / .12), 0];
  }
  // each tin comes out again, empty, and lands on the heap with a clink
  let down = 0;
  R.mouth.forEach((m, i) => { const u = (t - m - .03) / .4; if (u >= 1) down++; else if (u > 0) { const p = arc_N26b([M[0] - 20, M[1] + 10], [TINS_N26b[0], TINS_N26b[1] - s.tins * TINSTEP_N26b - i * TINSTEP_N26b], u, 60); s.flying.push({ x: p[0], y: p[1], r: -360 * u, k: .7 + .3 * u, tin: true }); } });
  s.tins += down;
  s.wobble = down && t < R.mouth[3] + 1 ? 2.2 * Math.sin(t * 24) * Math.exp(-3 * Math.max(0, t - R.mouth[3] - .4)) : 0;
  // he chews, he swallows, and his tummy is a notch bigger
  if (eaten === 4 && t >= R.mouth[3] + .04) s.face = t < R.gulp - .1 ? `chew3${Math.floor(t * 7) % 2 ? 'a' : 'b'}` : t < R.gulp + .22 ? 'gulp' : 'full';
  if (t > R.gulp - .1 && t < R.gulp + .12) s.head = [0, -14 * Math.sin(Math.PI * (t - R.gulp + .1) / .22), 0];
  const b = t - R.gulp - .08;
  if (b > 0) { s.v = n + 1 - Math.exp(-6 * b) * Math.cos(b * 17); s.pat = b > .35 ? 26 * Math.abs(Math.sin((b - .35) * 9.3)) * (1 - e(t, R.end - .2, R.end)) : 0; }
  if (n === 2) { s.pings = b > .1 ? 1 : 0; if (b > .1 && b < .95) { const u = (b - .1) / .85; s.button = [...arc_N26b([OGRE_N26b.x, 660], [480, 300], u, 130), 900 * u]; } }
  // and the seller puts up some more, if there is any more
  if (n < 2 && t > R.gulp - .1) { s.pies = [0, 1, 2, 3].map(i => ({ x: PIES_N26b[0], i })); s.pieUp = e(t, R.gulp - .1, R.gulp + .3); s.steam = t > R.gulp + .5; }
  return s;
}
// No trees, no coins, no pies. He looks in his purse; and then it all comes
// back, in a manner of speaking.
const LAST_N26b = { none: .75, purse: 1.55, moth: 2, away: 3.05, rumble: 3.15, burp: 3.95, quiet: 4.75, end: 5.7 };
function last_N26b(t) {
  const e = ease_N24, L = LAST_N26b, s = rest_N26b(3);
  s.face = t < L.none ? 'aha' : t < L.purse ? 'lookL' : t < L.away ? 'lookL' : t < L.burp ? (t < L.rumble + .25 ? 'wide4N26b' : 'chew1a') : t < L.quiet ? 'burp' : t < L.quiet + .45 ? 'gulp' : 'proud';
  s.pat = t < L.none ? 24 * Math.abs(Math.sin(t * 9)) : 0;
  s.none = t > L.none && t < L.burp + .3 ? 1 : 0;
  const up = e(t, L.purse - .1, L.purse + .2) * (1 - e(t, L.away, L.away + .25)), own = [-74, -217], out = [-262, -262];
  if (up > 0) { s.L = mix_N24(own, out, up); s.purse = up > .5 ? 9 * Math.sin(t * 16) * (t < L.moth + .2 ? 1 : .2) || .01 : 0; }
  if (t > L.moth && t < L.away + .9) { const u = (t - L.moth) / (L.away + .9 - L.moth); s.moth = [652 - 330 * u ** 2.4 + 26 * Math.sin(u * 15), 620 - 500 * u + 20 * Math.sin(u * 22), Math.sin(t * 30), 1 - Math.max(0, u - .85) / .15]; }
  // a rumble, a long way down
  if (t > L.rumble && t < L.burp) { const u = (t - L.rumble) / (L.burp - L.rumble); s.v = 3 + .24 * u * Math.sin(t * 42) + .3 * u; s.head = [0, 10 * u, 0]; }
  if (t > L.burp) {
    const u = e(t, L.burp, L.quiet), a = t - L.burp;
    s.v = 3.3 * (1 - u) + (t > L.quiet ? -.12 * Math.sin((t - L.quiet) * 14) * Math.exp(-4 * (t - L.quiet)) : 0);
    s.head = t < L.quiet ? [3 * Math.sin(t * 70), 0, -5] : [0, 0, 0];
    s.gust = t < L.quiet + .2 ? a : 0;
    s.seller = -11 * Math.sin(Math.PI * e(t, L.burp, L.quiet + .2)); s.boots = s.seller * 1.1;
    // the heap of tins is blown away, back to four; the button turns up again
    s.blown = a; s.tins = a < .7 ? 16 : FIRST_TINS_N26b; s.pings = t > L.quiet ? 0 : 1;
    s.trees = [0, 1, 2].map(i => t > L.quiet + i * .12 ? 0 : 1); s.treeUp = [0, 1, 2].map(i => { const g1 = Math.min(1, Math.max(0, (t - L.quiet - i * .12) / .3)); return g1 + .25 * Math.sin(Math.PI * g1); });
    s.coins = TOWERS_N26b.map(([x, n], i) => { const q = Math.min(1, (t - L.quiet - .1 - i * .1) / .32); return q > 0 ? { x, n, y: -420 * (1 - q * q) } : null; });
    if (t > L.quiet) { s.pies = [0, 1, 2, 3].map(i => ({ x: PIES_N26b[0], i })); s.pieUp = e(t, L.quiet + .1, L.quiet + .5); s.steam = t > L.quiet + .6; }
  }
  return s;
}

// Puts the picture into the state s.
function pose_N26b(pg, s) {
  const q = c => pg.querySelector(`.${c}N26b`), T = TABLE_N26b;
  const put = (c, key, draw) => { const el = q(c); if (el && el.dataset.now !== key) { el.dataset.now = key; el.innerHTML = draw(); } };
  if (!q('body')) return;
  TREES_N26b.forEach(([x, y], i) => {
    const el = q('tree' + i), u = s.trees[i], k = Array.isArray(s.treeUp) ? s.treeUp[i] : 1;
    el.setAttribute('visibility', u >= 1 || k <= .02 ? 'hidden' : 'visible');
    if (u > 0) el.setAttribute('transform', `rotate(${f(86 * u)} ${x} ${y})`); else if (k !== 1) el.setAttribute('transform', `translate(${x},${y}) scale(${f(k * 100) / 100}) translate(${-x},${-y})`); else el.removeAttribute('transform');
  });
  // coins and pies, standing on the table (its top hides what goes behind it)
  let goods = '';
  s.coins.forEach(c => { if (c) goods += g(`translate(${f(c.x)},${f(T - 3 + c.y)})${c.lean ? ` rotate(${f(c.lean)})` : ''}`, coinStack(0, 0, c.n, 22, false)); });
  const low = 130 * (1 - s.pieUp);
  s.pies.forEach(p => { goods += g(`translate(${f(p.x + [0, 3, -3, 2][p.i])},${f(T - 3 - p.i * 28 + low)}) scale(${PIE_N26b}) rotate(${[0, 2, -2, 2][p.i]})`, piePies3()); });
  if (s.steam && s.pies.length) goods += g(`translate(${f(s.pies[0].x)},${T - 122})`, steam_N26b());
  const G = q('goods'), key = goods.length + goods.slice(0, 60) + s.pieUp + s.coins.map(c => c ? f(c.x) + f(c.y) + c.n : 0) + s.pies.map(p => f(p.x));
  if (G.dataset.now !== key) { G.dataset.now = key; G.innerHTML = rct(70, 440, 250, 116, 'transparent', 0, 'none') + goods; }
  // the ogre
  put('body', f(s.v * 100) + '/' + s.pings, () => fineLines(body_N26b(s.v, s.pings), .95));
  put('head', s.face, () => fineLines(face_N24(s.face), .95));
  q('head').setAttribute('transform', headAt_N26b(s));
  q('arms').innerHTML = fineLines(arms_N26b(s), .95);
  // the seller, and Boots
  q('sells').setAttribute('visibility', s.none ? 'hidden' : 'visible'); q('none').setAttribute('visibility', s.none ? 'visible' : 'hidden');
  const lean = (el, a) => { if (a) el.setAttribute('transform', `rotate(${f(a)})`); else el.removeAttribute('transform'); };
  lean(q('seller'), s.seller); lean(q('boots'), s.boots);
  // the tins
  put('tins', String(s.tins), () => tins_N26b(s.tins));
  pg.querySelectorAll('.wobbleN26b').forEach((el, i) => lean(el, i ? s.wobble : s.gust ? 3 * Math.sin(s.gust * 30) : 0));
  let fly = '';
  s.loose.forEach(([x, y, r]) => { fly += g(`translate(${f(x)},${f(y)}) rotate(${f(r)})`, circ(0, 0, 18, '#f0c94e', 2.4) + circ(0, 0, 12, 'none', 1.6, '#b8902e')); });
  s.flying.forEach(p => { fly += g(`translate(${f(p.x)},${f(p.y)}) rotate(${f(p.r)}) scale(${f(p.k * 100) / 100})`, p.tin ? tin_N26b() : piePies3()); });
  if (s.button) fly += g(`translate(${f(s.button[0])},${f(s.button[1])}) rotate(${f(s.button[2])})`, circ(0, 0, 10, '#c9a04b', 2.4) + circ(-3, 0, 1.6, INK, 0, 'none') + circ(3, 0, 1.6, INK, 0, 'none'));
  if (s.moth) fly += g(`translate(${f(s.moth[0])},${f(s.moth[1])}) rotate(-20) scale(1.25)`, moth_N26b(s.moth[2]), { opacity: f(s.moth[3] * 100) / 100 });
  if (s.gust) {
    // the wind of it, from his mouth, with the tins going round in it
    const u = s.gust, [mx, my] = mouth_N26b(s.v), o = Math.min(1, u * 6) * Math.max(0, 1 - Math.max(0, u - .6) / .4);
    let d = '';
    for (let i = -2; i <= 2; i++) { const y = my + 14 + i * 9, far = 560 * Math.min(1, u * 2.4); d += `M${f(mx - 70)} ${f(y)} C${f(mx - 70 - far * .3)} ${f(y + i * 26 - 34)} ${f(mx - 70 - far * .6)} ${f(y + i * 44 + 40)} ${f(mx - 70 - far)} ${f(y + i * 62 + 18 * Math.sin(u * 14 + i))} `; }
    fly += pth(d, 'none', 8, '#fbf3dc', { opacity: f(o * .9 * 100) / 100 });
  }
  if (s.blown && s.blown > .1 && s.blown < 1.1) for (let i = 0; i < 6; i++) { const u = (s.blown - .1 - i * .05) / .8; if (u > 0 && u < 1) { const p = arc_N26b([TINS_N26b[0], TINS_N26b[1] - 40 - i * 15], [-60, 560 - i * 90], u, 90 + i * 22); fly += g(`translate(${f(p[0])},${f(p[1])}) rotate(${f(-620 * u)})`, tin_N26b()); } }
  q('fly').innerHTML = fly;
}
function tapPie_N26b(c) {
  const pg = c.pg;
  if (pg.playing_N24) return;
  const n = pg.ate_N26b || 0, still = reduceMotion.matches, M = mouth_N26b(n);
  const say = (x, y, w, size, s) => c.pop(x, y, w, size, still ? 0 : s * 1000);
  if (n < 3) {
    const R = ROUND_N26b;
    play_N24(pg, R.end, t => pose_N26b(pg, round_N26b(t, n)), () => { pg.ate_N26b = n + 1; pose_N26b(pg, rest_N26b(n + 1)); }, R.mouth[2] - .1);
    if (still) { c.pop(M[0], 90, 'GULP!', 96); return; }
    say(226, 130, 'TOCK!', 72, R.tock + .05);
    quick_N24(c, 150, 462, 'clink', 42, R.land + .46, 620); quick_N24(c, 262, 476, 'clink', 42, R.land + .7, 620); quick_N24(c, 372, 462, 'clink!', 46, R.paid, 700);
    R.mouth.forEach((m, i) => c.later(() => c.sparks(M[0], M[1] + 16, 7, ['#dca04a', '#c5822f', '#f0cf96'], 130, 1.5), m * 1000));
    quick_N24(c, 770, 190, 'yum', 44, R.mouth[0], 600); quick_N24(c, 1090, 170, 'yum', 50, R.mouth[1], 600); quick_N24(c, 760, 150, 'yum!', 56, R.mouth[2], 700);
    quick_N24(c, 930, 112, 'GULP!', 104, R.gulp - .05, 1500);
    if (n === 2) quick_N24(c, 430, 290, 'ping!', 48, R.gulp + .62, 600);
    return;
  }
  const L = LAST_N26b;
  play_N24(pg, L.end, t => pose_N26b(pg, last_N26b(t)), () => { pg.ate_N26b = 0; pose_N26b(pg, rest_N26b(0)); }, L.purse + 1.3);
  if (still) { c.pop(560, 240, 'no coins, no pies!', 48); return; }
  quick_N24(c, 770, 120, 'more pies!', 60, .05, 1300);
  say(540, 262, 'no coins, no pies!', 44, L.none);
  quick_N24(c, 210, 510, 'flutter, flutter', 42, L.moth + .15, 1600);
  quick_N24(c, 925, 690, 'rrrumble…', 66, L.rumble, 850);
  quick_N24(c, 560, 140, 'BUUURRRP!', 130, L.burp, 1300);
}
function tapEmpty_N26b(c) {
  if (c.pg.playing_N24) return;
  c.pop(420, 590, ['empty.', 'this one’s empty.', 'and this one.', 'they’re ALL empty.'][c.pg.ate_N26b || 0], 44);
  playMouth(c.pg.querySelectorAll('.bootsN26b .catlow'), 1000, catTalk);
  if (reduceMotion.matches) return;
  const el = c.pg.querySelector('.bootsN26b');
  play_N24(c.pg, .7, t => el.setAttribute('transform', `rotate(${f(4 * Math.sin(t * 27) * (1 - t / .7))})`), () => el.removeAttribute('transform'));
}
function tapSell_N26b(c) {
  if (c.pg.playing_N24) return;
  c.pop(540, 280, (c.pg.ate_N26b || 0) > 2 ? 'all sold!' : 'hot pies!', 50);
}

/* ---------- beside the words ----------
   One tree's money, six coins, and two things to do with it. All of it on pies:
   then there is an empty tin, and a stump. Or five on pies, and one on a little
   tree: then there is another tree. Tap it, and both happen again. */
const COINS6_N26b = [[74, 0], [112, 0], [150, 0], [74, 1], [112, 1], [150, 1]];
function coinFace_N26b() { return circ(0, 0, 16, '#f0c94e', 2.6) + circ(0, 0, 10.5, 'none', 1.7, '#b8902e') + pth('M-6 -8 q6 -5 11 0', 'none', 2, '#fff3c0'); }
function vEat_N26b() {
  let s = vigSheet('Eat It All, or Keep a Little?', 4127, 33) + rct(34, 84, 532, 350, 'transparent', 0, 'none');
  const at = (x, y, cls, svg, n = '') => g(`translate(${x},${y})`, `<g class="${cls}N26b"${n === '' ? '' : ` data-n="${n}"`}>${svg}</g>`);
  const pie = g('scale(.54)', fineLines(piePies3(), 1.5)), grid = (y, n) => [0, 1, 2, 3, 4, 5].slice(0, n).map(i => [250 + (i % 3) * 58, y + Math.floor(i / 3) * 38]);
  // all of it
  s += note(52, 112, 'Eat it all', 27);
  COINS6_N26b.forEach(([x, r], i) => { s += at(x, 146 + r * 38, 'coinA', coinFace_N26b(), i); });
  s += arrow(182, 166, 212, 166, 3.6);
  grid(156, 6).forEach(([x, y], i) => { s += at(x, y + 4, 'pieA', pie, i); });
  s += arrow(402, 166, 432, 166, 3.6) + at(505, 208, 'endA', g('translate(-26,0) scale(.72)', fineLines(tin_N26b(), 1.3)) + g('translate(34,0)', stump(0, 0, 25))) + `<g class="wordA N26b">${note(504, 234, 'nothing left', 25, 'middle')}</g>`;
  s += ln(50, 254, 550, 254, SEPIA, 1.6, { 'stroke-dasharray': '7 8' });
  // all but one
  s += note(52, 286, 'Keep a little', 27);
  COINS6_N26b.forEach(([x, r], i) => { s += i === 4 ? '' : at(x, 320 + r * 38, 'coinB', coinFace_N26b(), i); });
  s += arrow(182, 340, 212, 340, 3.6);
  grid(330, 5).forEach(([x, y], i) => { s += at(x, y + 4, 'pieB', pie, i); });
  // the one that is kept: down it comes, along, and it is a little tree
  s += at(112, 414, 'kept', circ(0, 0, 22, 'none', 3, '#4f7d3a') + coinFace_N26b());
  s += arrow(146, 414, 212, 414, 3.6) + at(250, 432, 'sapling', ell(0, 0, 24, 5, '#8a5f38', 1.8) + fir(0, 0, 48)) + arrow(290, 414, 432, 414, 3.6);
  s += g('translate(504,432)', `<g class="newtreeN26b">${fir(0, 0, 152)}</g>`);
  return `<g data-tap="eatItN26b">${s}</g>` + note(300, 470, 'Keep a little, and there is more next time.', 25, 'middle');
}
function poseEat_N26b(el, t) {
  const e = ease_N24, all = c => [...el.querySelectorAll(`.${c}N26b`)], grow = (x, k, dy = 0) => { x.setAttribute('transform', `translate(0,${f(dy)}) scale(${f(Math.max(0, k) * 100) / 100})`); x.setAttribute('visibility', k < .03 ? 'hidden' : 'visible'); };
  const pop = (a, l = .22) => { const u = e(t, a, a + l); return u + .22 * Math.sin(Math.PI * u); };
  // the coins drop in; the pies come; then there is only what is left
  for (const c of ['coinA', 'coinB']) all(c).forEach(x => { const i = +x.dataset.n, u = Math.min(1, Math.max(0, (t - .1 - i * .08) / .26)); grow(x, u ? 1 : 0, -60 * (1 - u * u)); });
  all('kept').forEach(x => { const u = e(t, .9, 1.25); grow(x, t > .62 ? 1 : 0, -56 * (1 - u)); });
  for (const c of ['pieA', 'pieB']) all(c).forEach(x => grow(x, pop(1.35 + +x.dataset.n * .09)));
  all('endA').forEach(x => grow(x, pop(2.5)));
  el.querySelector('.wordA').setAttribute('opacity', e(t, 2.7, 2.9));
  all('sapling').forEach(x => grow(x, pop(2)));
  all('newtree').forEach(x => grow(x, e(t, 2.7, 4) + .05 * Math.sin(Math.PI * e(t, 3.8, 4.2))));
}
function tapEatIt_N26b(c) {
  const el = c.el;
  if (el.playing_N24 || reduceMotion.matches) return;
  play_N24(el, 4.4, t => poseEat_N26b(el, t), () => poseEat_N26b(el, 99));
  quick_N24(c, 310, 134, 'yum!', 32, 1.5, 900); quick_N24(c, 504, 156, 'oh.', 32, 2.7, 1300);
}
const NOTE_N26b = 'It reads from left to right, like the words. Out of the window, the mountain is all stumps but for the last three trees; on the table are the last three towers of coins; in the open door is the cheerful pie seller in his white hat (the same one as in Part Three) with a pile of hot pies; and on the floor sits the ogre with a napkin on, patting an enormous tummy, with empty pie tins in heaps round about. Boots holds one up, upside down, and looks at us. Each tap sends one more tree all the way along: TOCK, it falls, and it is coins, clink, clink; the coins slide over to the pie seller; the pies fly in, one, two, three, four; GULP, and his tummy is a notch bigger and the heap of tins is higher. The third time a button pings off. Then there are no trees, no coins and no pies. “More pies!” “No coins, no pies!” He shakes out his purse, and a moth flies out. His tummy rumbles, and with one enormous burp everything is back where it began. Tap Boots or the tins, or the pie seller, and they say how things are going. Beside it, eat it all or keep a little: one tree’s money spent on six pies, and nothing is left but an empty tin and a stump; or on five pies and one little tree, and there is another tree; tap it to see both happen.';
