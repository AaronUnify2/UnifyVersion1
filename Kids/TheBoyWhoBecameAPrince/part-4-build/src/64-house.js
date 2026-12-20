/* ---------- page 27 ---------- */
// The whole ogre from the side, facing left, his chest puffed out like a
// pigeon's and his chin in the air. The same size as ogre(); feet at 0,0.
function ogreSide4(o = {}) {
  const S = OGRE.skin, P = SELLER_PLUM, D = '#2c2033';
  const foot = x => pth(`M${x + 50} 2 C${x + 58} -28 ${x + 34} -56 ${x + 4} -58 C${x - 26} -52 ${x - 62} -36 ${x - 88} -24 C${x - 100} -14 ${x - 98} 2 ${x - 88} 2Z`, S, 3) + [[-84, 15], [-60, 15], [-36, 14]].map(([dx, r]) => circ(x + dx, -10, r, S, 2.6) + pth(`M${x + dx - r * .7} -14 Q${x + dx - r * .9} -24 ${x + dx} ${-10 - r * .8} Q${x + dx - 2} -16 ${x + dx - r * .7} -14Z`, OGRE.nail, 1.4)).join('');
  let s = ell(-10, 4, 200, 16, 'rgba(40,25,15,.22)', 0, 'none');
  s += pth(`M30 -250 L58 -92${tornEdge(58, -92, 206, -84, 5, 22)} L196 -250Z`, '#33253b', 2.8);
  // the far leg, then the near one
  for (const [a, b] of [[-34, -50], [46, 40]]) s += limb(`M${a} -150 L${b + 12} -34`, 54, S) + pth(`M${a - 44} -170 L${a - 40} -92${tornEdge(a - 40, -92, a + 46, -90, 4, 18)} L${a + 46} -170Z`, OGRE.trousers, 2.8) + foot(b);
  // the great puffed-out chest, and the belly it has pulled up after it
  s += `<g class="puffed427">` + pth('M-14 -440 C-80 -436 -196 -408 -222 -326 C-238 -262 -204 -196 -130 -156 C-70 -128 40 -124 108 -150 L124 -404 C90 -444 30 -446 -14 -440Z', OGRE.shirt, 3.2);
  s += pth('M-214 -240 C-200 -200 -160 -166 -118 -150 C-60 -130 20 -130 60 -138 L40 -176 C-50 -170 -150 -196 -214 -240Z', S, 2.4);
  s += pth('M-90 -410 C-150 -380 -178 -330 -180 -280 M-50 -400 C-96 -360 -118 -300 -116 -236', 'none', 2, '#a8936a');
  for (const [x, y, a] of [[-206, -366, -34], [-226, -316, -8]]) s += g(`translate(${x},${y}) rotate(${a})`, ell(0, 0, 4.6, 8, GOLD, 1.8));
  s += '</g>' + pth('M-203 -218 C-134 -160 40 -136 136 -172 L140 -150 C50 -112 -100 -122 -172 -180Z', '#5a3a24', 2.6) + g('translate(-164,-184) rotate(34)', rct(-9, -14, 20, 28, GOLD, 2.4, INK, { rx: 4 }));
  // the coat, flung back
  s += pth(`M-18 -444 C60 -456 132 -432 164 -380 C206 -306 210 -226 194 -150 L206 -72${tornEdge(206, -72, 34, -76, 6, 22)} C10 -150 -22 -210 -30 -280 C-36 -340 -34 -390 -60 -420Z`, P, 3.2);
  s += pth('M-60 -424 C-30 -436 20 -440 44 -436 L26 -380 L-20 -392Z', '#5c4569', 2.4) + pth('M120 -410 C150 -330 150 -230 128 -140 M60 -200 C58 -160 62 -120 72 -84', 'none', 2, D) + pth('M28 -330 l-13 4 M30 -306 l-13 2 M34 -282 l-13 0', 'none', 1.8, '#cbb98f');
  s += `<g class="ogrearm">${ogreArmAt(1, 'fist', [70, -386], [176, -290], [56, -216])}</g>`;
  return s + g('translate(-26,-470)', `<g class="ogrehead">${g(`rotate(${o.tilt === undefined ? 9 : o.tilt})`, ogreSideHead4(o))}</g>`);
}
// One of Boots's boots from the side, toe to the right, its heel at (x, 0).
function sideBoot4(x, k = 1) {
  return g(`translate(${x},0) scale(${k})`, pth('M-9 -24 L9 -24 L10 -11 C18 -11 25 -7 26 0 L-9 0Z', LEATHER.boot, 2.2) + pth('M-12 -32 L12 -32 L10 -20 L-10 -20Z', LEATHER.cuff, 2) + ln(-9, 0, 26, 0, INK, 3) + rct(-3, -15, 6, 6, GOLD, 1.3));
}
// Boots from the side, facing right, sitting as beautifully as he can: back
// straight, paws together and his tail curled right round his boots. About
// 125 tall. eyes as for catHead. talk: true opens his mouth, for when he is
// the one speaking.
function bootsSitSide4(eyes, altEyes, talk) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = pth('M-8 -86 C-26 -72 -42 -42 -38 -14 C-36 0 -24 2 -8 2 L20 2 C28 -20 30 -50 20 -80Z', F, 2.4);
  s += pth('M8 -82 C26 -66 30 -40 22 -10 C10 -24 4 -56 8 -82Z', W, 0, 'none');
  s += pth('M-33 -44 q9 -1 13 6 M-26 -60 q9 0 12 7 M-38 -27 q8 -2 13 4', 'none', 2.2, D);
  s += limb('M18 -48 L21 -6', 9, F) + ln(21, -16, 21, -5, W, 8) + ell(23, -3, 8, 4.4, W, 1.8);
  // his haunch, his boot, and then his tail, all the way round
  s += pth('M-30 -6 C-38 -34 -14 -44 2 -32 C14 -22 10 -4 4 0 L-24 2Z', F, 0, 'none') + pth('M-31 -10 C-34 -36 -12 -42 2 -32 C10 -26 12 -16 10 -8', 'none', 2.4, D) + sideBoot4(4, .84);
  s += `<g class="ctail">${limb('M-30 -8 C-50 2 -34 13 -6 11 C18 10 40 10 46 0 C49 -6 43 -11 38 -8', 9, F) + pth('M-28 5 l-3 8 M-10 6.6 l-1 8.4 M10 5.6 l1 8.6 M28 4 l3 8', 'none', 2.2, D)}</g>`;
  let h = catHead(6, -100, 22, eyes, false, talk);
  if (altEyes) h += `<g class="alteyes">${catHead(6, -100, 22, altEyes, false, talk)}</g>`;
  return s + `<g class="chead">${g('rotate(-9 6 -82)', h)}</g>`;
}
// Where things are in the long room from here to the end.
const PLACE427 = { ogre: [938, 776, 1.24], boots: [296, 772, 1.7], clothes: [846, 780] };
function ogreHere427() {
  const [x, y, k] = PLACE427.ogre;
  return g(`translate(${x},${y}) scale(${k})`, fineLines(ogreSide4(), .95));
}
function bootsHere427(talk) {
  const [x, y, k] = PLACE427.boots;
  return ell(x - 4, y + 12, 78, 9, 'rgba(30,20,10,.3)', 0, 'none') + g(`translate(${x},${y}) scale(${k})`, fineLines(bootsSitSide4('upRight', 'smug', talk), .85));
}
// Page 27: Boots decided it was time to deal with this ogre. “I hear you can
// turn into anything you like,” he said. “Even a lion?” The two of them, face
// to face across the long room: on one side, very small and very polite,
// Boots; on the other, as big as the room, the ogre, puffing out his chest.
// The old lord's crooked portrait looks on. Tap the ogre and his chest swells;
// tap Boots and his tail tip flicks; tap the portrait and it tips.
function p4Page27() {
  let s = longRoom({ light: 'clear', noTable: true }).replace('<g class="portrait">', '<g class="portrait" data-tap="tip427" data-px="640" data-py="90">');
  s += `<g data-tap="puff427" data-px="800" data-py="120">${ogreHere427()}</g>`;
  return s + `<g data-tap="polite427" data-px="296" data-py="540">${rct(200, 560, 190, 226, 'transparent', 0, 'none')}${bootsHere427(true)}</g>`;
}
function tapPuff427(c) {
  c.once(c.el, 'swelling427', 2200);
  c.pop(760, 590, 'hrrrumph!', 44);
}
function tapPolite427(c) {
  c.once(c.el, 'flicking427', 1600);
  c.once(c.el, 'winking', 900);
  c.pop(296, 528, 'even a lion?', 38);
}
function tapTip427(c) {
  c.once(c.pg, 'tipping419', 2200);
  c.pop(640, 380, 'clonk!', 34, 350);
}
// A little cat's face, for counting with.
const tinyCat4 = (x, y, r) => pth(`M${f(x - r * .95)} ${f(y - r * .2)} L${f(x - r * .9)} ${f(y - r * 1.45)} L${f(x - r * .2)} ${f(y - r * .9)} L${f(x + r * .2)} ${f(y - r * .9)} L${f(x + r * .9)} ${f(y - r * 1.45)} L${f(x + r * .95)} ${f(y - r * .2)} C${f(x + r)} ${f(y + r * .6)} ${f(x + r * .5)} ${f(y + r * .9)} ${x} ${f(y + r * .9)} C${f(x - r * .5)} ${f(y + r * .9)} ${f(x - r)} ${f(y + r * .6)} ${f(x - r * .95)} ${f(y - r * .2)}Z`, CAT.fur, 1.5, SEPIA) + circ(x - r * .36, y - r * .04, r * .13, INK, 0, 'none') + circ(x + r * .36, y - r * .04, r * .13, INK, 0, 'none') + pth(`M${f(x - r * .14)} ${f(y + r * .26)} h${f(r * .28)} l${f(-r * .14)} ${f(r * .16)}Z`, CAT.pink, .6, SEPIA);
// Page 27, beside the words: a lion and a cat, to scale. At the shoulder a
// lion is 1.2 metres and a cat 25 centimetres, so five cats high; and at 190
// kilos against four and a half, he weighs about as much as forty.
function p4Vig27() {
  let s = vigSheet('A Lion and a Cat', 427, 32);
  const gy = 318, k = .43, top = 326 * k, one = top / 5;
  for (let i = 0; i <= 5; i++) s += ln(58, gy - i * one, i ? 556 : 566, gy - i * one, SEPIA, i ? 1.3 : 2.4, i ? { opacity: .5, 'stroke-dasharray': '5 6' } : {});
  for (let i = 1; i <= 5; i++) s += note(46, gy - i * one + one * .5 + 8, String(i), 24, 'middle');
  s += g(`translate(222,${gy}) scale(${k})`, fineLines(lion({ mouth: 'smile', eyes: 'aside', look: 1 }), 1.05));
  s += g(`translate(478,${gy}) scale(${f(one / 62)})`, fineLines(bootsCat('walk'), 1.1));
  s += note(300, 356, 'one lion weighs as much as forty cats:', 25, 'middle');
  for (let i = 0; i < 40; i++) s += tinyCat4(102 + (i % 10) * 44, 384 + Math.floor(i / 10) * 27, 11.5);
  return s;
}

/* ---------- page 28 ---------- */
// What the ogre leaves on the floor: his long coat in a heap, his belt, and
// (unless o.noHat) his hat, still no bigger than it ever was. Its foot at 0,0, about 250 wide.
function ogreClothes4(o = {}) {
  const P = SELLER_PLUM, D = '#2c2033';
  let s = ell(0, 2, 140, 12, 'rgba(40,25,15,.28)', 0, 'none');
  s += pth(`M-128 0 C-136 -18 -112 -34 -92 -30 C-84 -54 -46 -66 -22 -56 C4 -76 52 -70 64 -48 C92 -54 124 -32 120 -14 C134 -10 136 2 122 4${tornEdge(122, 4, -128, 2, 9, 9)}Z`, P, 3);
  s += pth('M-92 -30 C-70 -24 -60 -10 -62 2 M-22 -56 C-30 -34 -18 -14 -24 2 M64 -48 C46 -34 46 -14 56 0 M20 -60 C10 -40 24 -24 14 -4', 'none', 2.2, D);
  s += pth('M-60 -42 C-48 -56 -18 -60 -4 -50 C-14 -38 -42 -32 -60 -42Z', OGRE.shirt, 2.2) + pth('M-70 -38 L-46 -58 L-34 -44 L-56 -30Z', '#5c4569', 2.2);
  s += pth('M70 -30 C92 -36 120 -22 136 -6 C140 2 130 4 126 -2 C112 -16 92 -24 72 -18Z', '#5a3a24', 2.2) + g('translate(72,-24) rotate(-8)', rct(-9, -10, 18, 20, GOLD, 2, INK, { rx: 3 }));
  for (const [x, y] of [[-92, -10], [98, -4]]) s += circ(x, y, 5, GOLD, 1.6);
  return o.noHat ? s : s + g('translate(26,-66) rotate(-7)', sellerHatOnly(21));
}
// A ring of fur standing on end, round an ellipse: n spikes of length L.
function spiky4(cx, cy, rx, ry, n, L, seed, col, sw) {
  const q = rng(seed); let d = '';
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, b = (i + .5) / n * Math.PI * 2, l = L * (.7 + q() * .6);
    d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * rx)} ${f(cy + Math.sin(a) * ry)} `;
    if (i < n) d += `L${f(cx + Math.cos(b) * (rx + l))} ${f(cy + Math.sin(b) * (ry + l))} `;
  }
  return pth(d + 'Z', col, sw);
}
// Boots at the very top of the curtains, every hair on end, hanging on with
// all his claws. The rail he has hold of is at 0,0; about 160 from top to toe.
function bootsCling4(eyes) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  // a tail like a bottle brush
  let t = ''; const n = 13, q = rng(428), P = u => [24 + 46 * Math.sin(u * 1.9), 112 - 104 * u];
  const L = [], R = [];
  for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = P(u), w = (5 + 13 * Math.sin(Math.min(1, u * 1.15 + .12) * Math.PI * .86)), k = i % 2 ? 1.5 : .8; L.push([x - w * k, y - (i % 2 ? 5 : 0)]); R.unshift([x + w * k, y - (i % 2 ? 5 : 0)]); }
  t = `<g class="ctail">${pth(`M${pt(P(0))} ${L.map(p => 'L' + pt(p)).join(' ')} L${pt([P(1)[0], P(1)[1] - 12])} ${R.map(p => 'L' + pt(p)).join(' ')}Z`, F, 2.3) + pth('M42 88 l16 -2 M50 66 l18 0 M54 44 l18 3 M53 22 l15 4', 'none', 2.6, D)}</g>`;
  let s = t;
  // legs, braced against the curtain
  for (const k of [-1, 1]) s += limb(`M${k * 12} 112 L${k * 30} 122 L${k * 25} 140`, 10, F) + g(`translate(${k * 25},158) scale(${k},1) rotate(16)`, pth('M-8 -26 L9 -26 L9 -8 C16 -8 21 -5 22 1 L-8 1Z', LEATHER.boot, 2.2) + pth('M-11 -33 L12 -33 L10 -22 L-9 -22Z', LEATHER.cuff, 2));
  s += spiky4(0, 88, 21, 31, 17, 9, 4281, F, 2.3) + pth('M-9 62 C-13 78 -9 98 0 106 C9 98 13 78 9 62Z', W, 0, 'none') + pth('M-22 78 l9 2 M-23 92 l10 1 M22 78 l-9 2 M23 92 l-10 1', 'none', 2.3, D);
  s += spiky4(0, 42, 22, 18, 15, 8, 4282, F, 2.2) + `<g class="chead">${catHead(0, 42, 22, eyes || 'wide')}</g>`;
  // arms up, claws in
  for (const k of [-1, 1]) s += limb(`M${k * 17} 64 L${k * 33} 38 L${k * 27} 4`, 9, F) + ell(k * 27, 0, 8, 6.6, W, 2) + pth(`M${k * 27 - 5} 4 l-1 6 M${k * 27} 5 l0 6 M${k * 27 + 5} 4 l1 6`, 'none', 1.6);
  return s;
}
// The rips his claws leave on the way up: four in a row, from y0 to y1.
function clawMarks4(x, y0, y1, seed, col = '#24424b') {
  const q = rng(seed); let d = '';
  for (let j = 0; j < 4; j++) for (let y = y0; y > y1;) { const l = 26 + q() * 34; d += `M${f(x + j * 8 - 12 + q() * 3)} ${f(y)} l${f(q() * 4 - 2)} ${f(-l)} `; y -= l + 10 + q() * 16; }
  return pth(d, 'none', 2.4, col, { 'stroke-linecap': 'round' });
}
// Smoke, in rolls along the floor.
const floorSmoke4 = list => list.map(([x, y, kx, ky]) => g(`translate(${x},${y}) scale(${kx},${ky})`, fineLines(bigPuff4(), .8 / Math.max(kx, ky)))).join('');
// The curtain rail, with its left-hand end drooping by a: like a fishing rod,
// it is held fast only at the far end.
const droop428 = x => (Math.max(0, 400 - x) / 356) ** 1.7;
function railBend428(a) {
  const y = x => f(ROOM.rail + a * droop428(x));
  let d = `M48 ${y(48)}`;
  for (let x = 78; x <= 486; x += 34) d += ` L${x} ${y(x)}`;
  return pth(d, 'none', 13, INK, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 8.6, '#8a6038', { 'stroke-linecap': 'butt' }) + circ(44, y(44), 10, GOLD, 2.4) + circ(490, ROOM.rail, 10, GOLD, 2.4);
}
// Page 28: ROAR! In a puff of smoke, the ogre became an enormous lion, and
// Boots shot straight up the curtains. The page opens just as page 27 left
// them; then a great puff, and there is the lion, as big as the room, with
// the same thin moustache; the coat, the belt and the tiny hat lie on the
// floor where the ogre stood; and Boots is at the very top of the curtains
// with all his fur on end. Tap the lion and he roars; tap the curtain and it
// sways; tap the smoke and it drifts; tap the empty coat and it all happens
// again.
function p4Page28() {
  let s = longRoom({ light: 'clear', noTable: true }).replace('<g class="curtains">', '<g class="curtains" data-tap="sway428" data-px="150" data-py="330">')
    .replace('<g class="rail4">', `<g class="bend428">${railBend428(0)}</g><g class="rail4">`);
  // before
  s += `<g class="before428">${ogreHere427()}${bootsHere427()}</g>`;
  // after
  s += `<g class="after428">`;
  s += `<g data-tap="smoke428" data-px="1090" data-py="600"><g class="smoke428">${floorSmoke4([[1086, 700, 1.25, .95], [700, 742, .9, .5], [960, 742, 1, .52], [350, 752, .8, .42]])}</g></g>`;
  s += `<g data-tap="roar428" data-px="520" data-py="560"><g class="lion428">${g('translate(806,770) scale(-1.5,1.5)', fineLines(lion({ mouth: 'roar', eyes: 'cross', tilt: 5 }), .85))}</g></g>`;
  s += floorSmoke4([[1150, 776, .72, .42], [420, 790, .6, .28]]);
  s += `<g data-tap="coat428" data-px="830" data-py="690">${rct(690, 650, 290, 148, 'transparent', 0, 'none')}${g(`translate(${PLACE427.clothes})`, ogreClothes4())}</g>`;
  s += `<g class="marks428" style="pointer-events:none">${clawMarks4(78, 566, 250, 4283)}</g><g data-tap="sway428" data-hint="no" data-px="150" data-py="330"><g class="up428"><g class="hang428">${g('translate(98,74) scale(1.16)', fineLines(bootsCling4(), .95) + `<g class="shut428">${fineLines(bootsCling4('closed'), .95)}</g>`)}</g></g></g>`;
  s += '</g>';
  return s + `<g class="puffs421">${g('translate(800,430) scale(5.2,4.5)', `<g class="puff421 p428">${fineLines(bigPuff4(), .34)}</g>`)}</g>`;
}
function change428(c) {
  c.pg.classList.add('pre428');
  c.later(() => { const e = c.pg.querySelector('.p428'); if (e) c.once(e, 'go', 900); }, 900);
  c.later(() => { c.pg.classList.remove('pre428'); c.once(c.pg, 'bursting428', 1500); }, 1180);
}
function start428(c) {
  if (reduceMotion.matches) { c.pg.classList.remove('pre428'); return; }
  change428(c);
}
function tapCoat428(c) {
  if (!reduceMotion.matches && !c.pg.classList.contains('pre428') && !c.pg.classList.contains('gag428')) change428(c);
}
function tapRoar428(c) {
  c.once(c.pg, 'roaring428', 1500);
  c.pop(560, 640, 'ROOOAR!', 92);
}
// The fourth joke. The rail sags under Boots, "creeeak…"; he swings to and fro
// on the end of it; and then it springs straight, BOING! He clings on tighter.
// The rail really bends, so this one is worked out here as it goes, t seconds
// after the tap, and not in gags.py (which only shuts his eyes).
function swing428(t) {
  const ease = (a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const after = t - 3.2, turn = Math.PI * 2;
  if (after >= 0) {
    const calm = 1 - ease(4.6, 5);
    const wave = Math.exp(-3.4 * after) * Math.cos(turn * 2.7 * after) * calm, tight = ease(4, 4.25) * (1 - ease(4.7, 5));
    return { a: 124 * wave * (wave < 0 ? .75 : 1), deg: -15 * Math.exp(-2.6 * after) * Math.sin(turn * 2.1 * after) * calm, tall: 1 - .3 * Math.exp(-3.6 * after) * Math.sin(turn * 2.7 * after) * calm - .1 * tight, shake: tight * 2.4 * Math.sin(turn * 9 * t) };
  }
  const go = ease(.8, 1.3) * (1 - ease(2.9, 3.2));
  return { a: 78 * ease(0, .85) + 8 * ease(.85, 1) * Math.sin(turn * 3 * (t - .85)) * (1 - ease(2.8, 3)) + 46 * ease(2.75, 3.12), deg: 21 * go * Math.sin(turn * (t - .8) / .7), tall: 1 + .05 * ease(0, .85) + .05 * ease(2.75, 3.12), shake: 0 };
}
function pose428(pg, t) {
  const q = sel => pg.querySelectorAll(sel), m = t === null ? null : swing428(t), all = (list, fn) => list.forEach((e, i) => { if (m) e.setAttribute('transform', fn(i)); else e.removeAttribute('transform'); });
  if (!q('.hang428').length) return;
  q('.bend428')[0].innerHTML = railBend428(m ? m.a : 0);
  const x = 98, at = v => m.a * droop428(v), tilt = m ? Math.atan2(at(130) - at(66), 64) * 180 / Math.PI : 0, late = m ? swing428(Math.max(0, t - .12)).deg : 0;
  all(q('.hang428'), () => `translate(${f(m.shake)},${f(at(x))}) rotate(${f(tilt * .6 + m.deg)} ${x} 72) translate(0,72) scale(1,${m.tall.toFixed(3)}) translate(0,-72)`);
  const cloth = () => `translate(0,${f(at(x))}) rotate(${f(late * .42)} ${x} 78) translate(${x},0) skewY(${f(tilt)}) translate(${-x},0)`;
  all([q('.fall4')[0], q('.marks428')[0]], cloth);
  all([...q('.ring4')].slice(0, 4), i => `translate(0,${f(at(66 + i * 20))})`);
}
function tapSway428(c) {
  const p = c.pg.classList;
  if (p.contains('pre428') || p.contains('gag428')) return;
  c.pop(260, 170, 'creeeak…', 42);
  if (reduceMotion.matches) return;
  c.once(c.pg, 'gag428', 5050);
  c.pop(232, 400, 'whoa-whoa-whoa!', 40, 1050);
  c.pop(360, 170, 'BOING!', 84, 3180);
  c.pop(236, 330, 'mrrow.', 42, 4200);
  const t0 = performance.now();
  const step = () => {
    const t = (performance.now() - t0) / 1000, on = t < 5 && c.pg.isConnected && p.contains('gag428');
    pose428(c.pg, on ? t : null);
    if (on) requestAnimationFrame(step);
  };
  step();
}
function tapSmoke428(c) {
  c.once(c.el, 'drifting428', 3000);
  c.pop(1090, 560, 'cough, cough', 32);
}
// Page 28, beside the words: how high can a cat jump? About six times his own
// height. The curtain rail is nine. The rest he did with his claws.
function p4Vig28() {
  let s = vigSheet('How High Can a Cat Jump?', 428, 31);
  const gy = 462, one = 38, x0 = 250, at = n => gy - n * one;
  // the curtain and its rail
  s += pth(`M${x0} ${at(9)} L${x0 + 96} ${at(9)} C${x0 + 92} ${at(5)} ${x0 + 100} ${at(2)} ${x0 + 104} ${gy - 4} q-9 7 -18 0 q-9 7 -18 0 q-9 7 -18 0 q-9 7 -18 0 q-9 7 -18 0 L${x0 - 4} ${gy - 4}Z`, '#8fb3b8', 2, SEPIA) + pth(`M${x0 + 24} ${at(9)} L${x0 + 24} ${gy - 8} M${x0 + 50} ${at(9)} L${x0 + 52} ${gy - 8} M${x0 + 74} ${at(9)} L${x0 + 80} ${gy - 8}`, 'none', 1.5, '#4f7c86');
  s += ln(x0 - 26, at(9) - 5, x0 + 250, at(9) - 5, SEPIA, 9) + ln(x0 - 26, at(9) - 5, x0 + 250, at(9) - 5, '#b98a52', 5.4) + circ(x0 - 28, at(9) - 5, 7, GOLD, 1.8, SEPIA);
  s += ln(40, gy, 560, gy, SEPIA, 2.4);
  // nine cats high
  for (let n = 1; n <= 9; n++) s += ln(84, at(n), n === 6 || n === 9 ? 222 : 112, at(n), SEPIA, n === 6 || n === 9 ? 2 : 1.6, n === 6 || n === 9 ? { 'stroke-dasharray': '6 5' } : {}) + note(62, at(n) + one * .5 + 8, String(n), 24, 'middle');
  s += ln(84, gy, 84, at(9), SEPIA, 2) + g(`translate(160,${gy}) scale(${f(one / 62)})`, fineLines(bootsCat('walk'), 1.1));
  // the jump, and then the claws
  s += pth(`M208 ${gy - 46} C240 ${gy - 66} ${x0 + 34} ${at(3)} ${x0 + 48} ${at(6) + 8}`, 'none', 3.4, '#c0302a', { 'stroke-dasharray': '9 7' }) + pth(`M${x0 + 34} ${at(6) + 20} L${x0 + 49} ${at(6) + 2} L${x0 + 58} ${at(6) + 24}`, 'none', 3.4, '#c0302a');
  s += clawMarks4(x0 + 48, at(6) - 4, at(8) + 14, 4284, '#2f4b54');
  s += g(`translate(${x0 + 48},${at(9) - 4}) scale(.62)`, fineLines(bootsCling4(), 1.2));
  s += note(x0 + 126, at(3) + 6, 'one big jump', 26) + note(x0 + 126, at(7) + 6, 'and then claws!', 26);
  return s;
}
