/* =====================================================================
   PAGE 48 · too grand to ask
   We stand behind the king, the princess and the prince, and look up with
   them at the old lord's portrait: his kind, worried face, and the king's
   one candle held up to it. It hangs crooked. Boots is on a chair, putting
   it straight. Tap: he pushes it straight, and is proud of it, and it tips
   the other way; so he tips his head to match, and so does everybody.
   (The helpers are in 80-p45.js.)
   ===================================================================== */

// The portrait: its nail, how wide it is, and how crooked it hangs.
const LORD_V48 = { x: 556, y: 18, w: 318, rest: -8, over: 15 };
const CHAIR_V48 = { x: 862, y: 590 }, BOOTSK_V48 = 1.85;

/* ---------- the three of them, from behind ---------- */

// A face turned three quarters away, to the right: a cheek, an eye looking
// up, and the tip of a nose. (The same shape as the prince's in princeBack4.)
function cheekV48(r, cy, skin, o = {}) {
  const X = u => f(u * r), Y = v => f(cy + v * r);
  return pth(`M${X(.55)} ${Y(-.86)} C${X(.86)} ${Y(-.6)} ${X(.94)} ${Y(-.34)} ${X(.96)} ${Y(-.06)} Q${X(1.24)} ${Y(.06)} ${X(1.18)} ${Y(.18)} Q${X(1.1)} ${Y(.28)} ${X(.96)} ${Y(.25)} C${X(.98)} ${Y(.5)} ${X(.86)} ${Y(.86)} ${X(.5)} ${Y(.97)} C${X(.1)} ${Y(1.08)} ${X(-.5)} ${Y(.9)} ${X(-.7)} ${Y(.6)} L${X(-.4)} ${Y(-.7)}Z`, skin, 2.5) +
    circ(r * .58, cy + r * .38, r * .18, '#e88f7e', 0, 'none', { opacity: .45 }) +
    ell(r * .74, cy + r * .01, r * .13, r * .16, '#fff', 1.4) + ell(r * .8, cy - r * .03, r * .07, r * .1, INK, 0, 'none') +
    pth(`M${X(.56)} ${Y(-.27)} Q${X(.72)} ${Y(-.36)} ${X(.88)} ${Y(-.4)}`, 'none', o.old ? 3 : 1.8, o.old ? '#d9d3c6' : INK);
}
// The king: ermine over his shoulders, and one arm up with the candle.
function kingBackV48() {
  const H = KING.H, r = KING.headR, cy = -H + r * 1.15, sy = cy + r * 1.24, red = '#9e2b2f', fur = '#fbf6ea';
  let s = pth(`M-46 ${f(sy + 20)} C-60 -150 -74 -80 -82 -8 L82 -8 C74 -80 60 -150 46 ${f(sy + 20)}Z`, red, 2.5);
  for (const [a, b] of [[-26, -44], [-8, -14], [12, 18], [30, 46]]) s += pth(`M${a} ${f(sy + 54)} C${a} -130 ${b} -80 ${b} -12`, 'none', 2, 'rgba(70,10,24,.55)');
  // the left arm, down at his side; the right one, up, with the light
  s += limb(`M-42 ${f(sy + 18)} L-62 -146 L-60 -60`, 21, red);
  s += limb(`M42 ${f(sy + 20)} L78 -196 L68 -244`, 21, red) + limb('M70 -236 L67.500 -246', 23, fur);
  s += g('translate(66,-236) scale(.86)', p5Candle(0, 0, 30).replace(/^<circle[^>]*>/, '')) + circ(66, -254, 9, KING.skin, 2.2) + limb('M60 -258 L72 -258', 4.6, KING.skin) + limb('M60 -252 L73 -252', 4.6, KING.skin);
  s += pth(`M-17 ${f(sy - 9)} Q-48 ${f(sy - 4)} -56 ${f(sy + 24)} Q-62 ${f(sy + 52)} -58 ${f(sy + 58)} Q0 ${f(sy + 82)} 58 ${f(sy + 58)} Q62 ${f(sy + 52)} 56 ${f(sy + 24)} Q48 ${f(sy - 4)} 17 ${f(sy - 9)} Q0 ${f(sy + 2)} -17 ${f(sy - 9)}Z`, fur, 2.5);
  for (const [x, y] of [[-40, 20], [-20, 34], [2, 24], [24, 36], [42, 20], [-44, 48], [-8, 56], [14, 58], [46, 48], [-22, 10], [22, 10]]) s += pth(`M${x} ${f(sy + y - 4)} l-2.400 7 M${x} ${f(sy + y - 4)} l2.400 7 M${x} ${f(sy + y - 4)} v8`, 'none', 1.6);
  return s;
}
function kingHeadV48() {
  const r = KING.headR, cy = -KING.H + r * 1.15, X = u => f(u * r), Y = v => f(cy + v * r), hair = KING.hair;
  // his beard, past his cheek; his face; his white hair; his crown
  let s = pth(`M${X(-.1)} ${Y(.7)} L${X(.6)} ${Y(.3)} C${X(.72)} ${Y(.34)} ${X(.9)} ${Y(.36)} ${X(1.02)} ${Y(.34)} C${X(1.3)} ${Y(.8)} ${X(1.24)} ${Y(1.5)} ${X(.98)} ${Y(1.96)} C${X(.6)} ${Y(1.84)} ${X(.2)} ${Y(1.5)} ${X(-.1)} ${Y(.7)}Z`, hair, 2.4);
  s += cheekV48(r, cy, KING.skin, { old: true });
  s += pth(`M${X(.5)} ${Y(.16)} C${X(.66)} ${Y(.42)} ${X(.84)} ${Y(.4)} ${X(1.06)} ${Y(.3)} C${X(1.16)} ${Y(.52)} ${X(1.2)} ${Y(.7)} ${X(1.18)} ${Y(.94)} C${X(.9)} ${Y(1.2)} ${X(.4)} ${Y(1.16)} ${X(.1)} ${Y(.8)}Z`, hair, 2) + pth(`M${X(.84)} ${Y(.62)} Q${X(.98)} ${Y(.6)} ${X(1.12)} ${Y(.6)}`, 'none', 2.2, '#7a2a24');
  s += pth(`M${X(.6)} ${Y(-.7)} L${X(.5)} ${Y(-.1)} L${X(.56)} ${Y(.24)} L${X(.3)} ${Y(.16)} L${X(.26)} ${Y(.86)} L${X(.06)} ${Y(1.02)} L${X(-.14)} ${Y(.88)} L${X(-.34)} ${Y(1.08)} L${X(-.56)} ${Y(.84)} L${X(-.8)} ${Y(.86)} C${X(-1.2)} ${Y(.2)} ${X(-1.1)} ${Y(-.7)} ${X(-.8)} ${Y(-.96)}Z`, hair, 2.4);
  s += pth(`M${X(-.7)} ${Y(-.4)} q${X(-.08)} ${f(r * .5)} ${X(.06)} ${f(r * .96)} M${X(-.34)} ${Y(-.44)} q${X(-.06)} ${f(r * .5)} 0 ${f(r * 1.04)} M${X(.02)} ${Y(-.4)} q${X(-.02)} ${f(r * .44)} ${X(.02)} ${f(r * .9)}`, 'none', 1.5, '#c4bdae') + ell(r * .36, cy + r * .2, r * .15, r * .21, KING.skin, 2);
  return s + KING_CROWN_V48(r, cy);
}
// His crown, as he always wears it, a little further back on his head.
function KING_CROWN_V48(r, cy) {
  const X = u => f(u * r), Y = v => f(cy + v * r);
  let s = pth(`M${X(-.86)} ${Y(-.66)} C${X(-.9)} ${Y(-1.62)} ${X(.9)} ${Y(-1.62)} ${X(.86)} ${Y(-.66)}Z`, '#9e2b2f', 2) + pth(`M${X(-.92)} ${Y(-.78)} L${X(-1.02)} ${Y(-1.45)} L${X(-.6)} ${Y(-1.06)} L${X(-.32)} ${Y(-1.62)} L0 ${Y(-1.12)} L${X(.32)} ${Y(-1.62)} L${X(.6)} ${Y(-1.06)} L${X(1.02)} ${Y(-1.45)} L${X(.92)} ${Y(-.78)}Z`, GOLD, 1.8);
  for (const k of [-1.02, -.32, .32, 1.02]) s += circ(k * r, cy - r * (Math.abs(k) > .5 ? 1.5 : 1.68), r * .09, '#fbf6ea', 1);
  s += rct(-r * .98, cy - r * .9, r * 1.96, r * .3, GOLD, 1.8) + circ(0, cy - r * .75, r * .1, '#9e2b2f', 1) + circ(-r * .55, cy - r * .75, r * .08, '#2b4a8b', 1) + circ(r * .55, cy - r * .75, r * .08, '#2b4a8b', 1);
  return s + pth(`M${X(-1.04)} ${Y(-.62)} Q0 ${Y(-.52)} ${X(1.04)} ${Y(-.62)} L${X(1)} ${Y(-.78)} Q0 ${Y(-.68)} ${X(-1)} ${Y(-.78)}Z`, '#fbf6ea', 1.4) + ermineSpots(-r * .9, cy - r * .76, r * 1.8, r * .14, 7, 1);
}
// The princess: her blue dress, one hand on her father's back, and her long
// hair, which moves with her head.
function girlBackV48() {
  const sy = -180, blue = PRINCESS.shirt;
  let s = pth(`M-10 ${sy - 4} Q-36 ${sy} -38 ${sy + 24} C-36 -130 -30 -110 -32 -96 C-50 -60 -60 -30 -66 -4 L66 -4 C60 -30 50 -60 32 -96 C30 -110 36 -130 38 ${sy + 24} Q36 ${sy} 10 ${sy - 4}Z`, blue, 2.5) + rct(-32, -101, 64, 8, GOLD, 2);
  s += limb(`M-31 ${sy + 15} L-40 -130 L-38 -90`, 14, blue) + limb(`M31 ${sy + 15} L40 -130 L38 -90`, 14, blue);
  s += rct(-7, sy - 12, 14, 20, PRINCESS.skin, 2.2);
  return s;
}
function girlHeadV48() {
  const r = PRINCESS.headR, cy = -207, X = u => f(u * r), Y = v => f(cy + v * r), hair = PRINCESS.hair;
  let s = cheekV48(r, cy, PRINCESS.skin) + pth(`M${X(.66)} ${Y(.5)} Q${X(.76)} ${Y(.62)} ${X(.92)} ${Y(.53)}`, 'none', 1.8);
  s += pth(`M${X(.62)} ${Y(-.84)} C${X(.5)} ${Y(-.5)} ${X(.44)} ${Y(-.1)} ${X(.46)} ${Y(.3)} C${X(.5)} ${Y(1.2)} ${X(1.2)} ${Y(2.3)} ${X(1.1)} ${Y(3.5)} Q${X(.5)} ${Y(3.8)} 0 ${Y(3.56)} Q${X(-.6)} ${Y(3.84)} ${X(-1.3)} ${Y(3.44)} C${X(-1.5)} ${Y(2.3)} ${X(-1.04)} ${Y(1.2)} ${X(-1.08)} ${Y(.2)} C${X(-1.2)} ${Y(-.6)} ${X(-.7)} ${Y(-1.16)} 0 ${Y(-1.14)} C${X(.3)} ${Y(-1.12)} ${X(.5)} ${Y(-1)} ${X(.62)} ${Y(-.84)}Z`, hair, 2.5);
  for (const [a, b, c] of [[-.7, -.9, -.8], [-.3, -.34, -.3], [.1, .2, .3]]) s += pth(`M${X(a)} ${Y(-.3)} C${X(a)} ${Y(1)} ${X(b)} ${Y(2)} ${X(c)} ${Y(3.2)}`, 'none', 1.6, '#8a5320');
  return s + pth(`M${X(-1.1)} ${Y(-.4)} Q${X(-.2)} ${Y(-.3)} ${X(.72)} ${Y(-.66)}`, 'none', 5.4, INK) + pth(`M${X(-1.1)} ${Y(-.4)} Q${X(-.2)} ${Y(-.3)} ${X(.72)} ${Y(-.66)}`, 'none', 3, GOLD);
}
// The prince is princeBack4, cut in two: all of him, and his head.
function princeTwoV48() {
  const r = PRINCE.headR, all = princeBack4({ L: [[-40, -136], [-38, -96]], R: [[40, -136], [38, -96]] }), cy = -PRINCE.H + r * 1.15;
  const cut = all.lastIndexOf('<path', all.indexOf(`M${f(.55 * r)} ${f(cy - .86 * r)}`));
  // (and a smaller, gentler mouth than he has there)
  const X = u => f(u * r), Y = v => f(cy + v * r);
  return [all.slice(0, cut), all.slice(cut).replace(`M${X(.66)} ${Y(.6)} Q${X(.78)} ${Y(.52)} ${X(.9)} ${Y(.55)}`, `M${X(.66)} ${Y(.52)} Q${X(.76)} ${Y(.63)} ${X(.9)} ${Y(.54)}`)];
}
// Somebody from behind, at x, y, with a head that can tip over on its neck.
const fromBehindV48 = (cls, x, y, k, body, head, flip) => `<g transform="translate(${x},${y}) scale(${flip ? -k : k},${k})">${body}<g class="${cls}">${head}</g></g>`;
const HEADS_V48 = [['.kheadV48', -243, 1], ['.gheadV48', -188, 1], ['.pheadV48', -189, -1]];

/* ---------- Boots, on his chair ---------- */

// Each time he is drawn he is told where his paws are, in his own measure.
// o.lean: his top half over to one side; o.head: his head tipped, in degrees.
function bootsAtV48(o) {
  const L = o.lean || 0, S = [L, -104], hx = L * 1.25, hy = -127, sh = [[S[0] - 15, -98], [S[0] + 15, -98]];
  const elbow = (a, b, side) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.sqrt(Math.max(0, 31 * 31 - d * d / 4)); return [a[0] + dx / 2 + side * dy / d * h, a[1] + dy / 2 - side * dx / d * h]; };
  let s = catTail('M14 -44 C42 -42 56 -66 48 -92 C44 -106 30 -104 34 -94');
  s += bootLeg([-10, -56], [-13, -33], [-14, -10], 0) + bootLeg([10, -56], [13, -33], [14, -10], 0) + catTorso([0, -56], S, 23, 18, 0);
  const arms = o.paws.map((p, i) => catArm(sh[i], elbow(sh[i], p, o.bend[i]), p, o.pads)).join('');
  const head = g(`rotate(${f(o.head || 0)} ${f(hx)} ${hy + 18})`, catHead(hx, hy, 22, o.eyes, false, o.talk || 0) + (o.round ? eyesV45(hx, hy, o.round[0], o.round[1]) : '') + (o.smile ? pth(`M${f(hx - 9)} ${hy + 8} Q${f(hx)} ${hy + 19} ${f(hx + 9)} ${hy + 8}`, 'none', 2, '#7a2a24') : ''));
  return s + (o.behind ? arms + head : head + arms);
}
// Where a point of the portrait is, in Boots's own measure, when the portrait
// hangs at so many degrees. (Its bottom right corner is where he takes hold.)
function cornerV48(deg, dx = 0, dy = 0) {
  const P = LORD_V48, k = P.w / 190, a = deg * Math.PI / 180, x = P.w / 2 + dx, y = 26 * k + P.w * 1.26 + dy;
  return [(P.x + x * Math.cos(a) - y * Math.sin(a) - CHAIR_V48.x) / BOOTSK_V48, (P.y + x * Math.sin(a) + y * Math.cos(a) - CHAIR_V48.y) / BOOTSK_V48];
}
const holdV48 = (deg, more) => Object.assign({ paws: [cornerV48(deg, 2, -8), cornerV48(deg, 4, -56)], bend: [1, -1], lean: mixV45(-3, -15, evenV45(deg, LORD_V48.rest, 0)), head: -6, eyes: 'upRight' }, more);

/* ---------- the picture ---------- */

function wallV48() {
  const F = 668;
  let s = `<defs><radialGradient id="glowV48" gradientUnits="userSpaceOnUse" cx="470" cy="270" r="640"><stop offset="0" stop-color="#ffe6ac" stop-opacity=".92"/><stop offset=".4" stop-color="#eebd78" stop-opacity=".62"/><stop offset=".75" stop-color="#b9794f" stop-opacity=".26"/><stop offset="1" stop-color="#8a5a4a" stop-opacity="0"/></radialGradient></defs>`;
  s += rct(-10, -10, 1220, F + 20, '#5f5570', 0, 'none');
  for (let y = 40, j = 0; y < 540; y += 92, j++) for (let x = 20 + (j % 2 ? 66 : 0); x < 1200; x += 132) s += g(`translate(${x},${y}) scale(1.4)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#7d6f80', { opacity: .7 }));
  s += rct(-10, 548, 1220, F - 548, '#493a4a', 2.6) + rct(-10, 536, 1220, 16, '#382b3c', 2.4) + rct(-10, F - 22, 1220, 24, '#382b3c', 2.6);
  for (let x = -20; x < 1200; x += 124) s += rct(x, 566, 98, 64, 'none', 2.2, '#33273a');
  s += rct(-10, F, 1220, 150, '#4d3f4c', 2.8);
  for (let i = -6; i <= 6; i++) s += ln(600 + i * 130, F, 600 + i * 210, 810, '#352a3a', 2);
  return s + `<g class="flickV48" style="pointer-events:none">${rct(-10, -10, 1220, 820, 'url(#glowV48)', 0, 'none')}</g>`;
}
// The chair, side on, its back to the right.
function chairV48() {
  const wood = '#7a4f2a', C = CHAIR_V48;
  return g(`translate(${C.x},${C.y})`, ell(6, 150, 92, 11, 'rgba(20,10,30,.4)', 0, 'none') +
    limb('M62 6 L76 146', 11, '#6a4223') + limb('M-54 6 L-62 146', 11, '#6a4223') + limb('M-58 92 L70 92', 8, '#6a4223') +
    limb('M66 4 L84 -176', 12, wood) + circ(85, -182, 9, wood, 2.4) +
    rct(-66, 0, 138, 15, wood, 2.6) + pth('M-64 1 C-60 -14 60 -14 66 1Z', '#8e2f3a', 2.4));
}
function pPortraitV48() {
  const P = LORD_V48, [pb, ph] = princeTwoV48();
  let s = wallV48();
  s += `<g data-tap="tipV48" data-px="${P.x}" data-py="110">`;
  s += g(`translate(${P.x},${P.y})`, `<g class="lordV48" transform="rotate(${P.rest})">${g('translate(10,12)', rct(-P.w / 2, 26 * P.w / 190, P.w, P.w * 1.26, 'rgba(40,20,40,.35)', 0, 'none'))}${lordPortrait(P.w, { face: { eyes: 'open', brows: 'worried', mouth: 'small', specs: true, old: true } })}</g>`) + '</g>';
  s += chairV48();
  s += `<g data-tap="tipV48" data-px="${CHAIR_V48.x}" data-py="310">${rct(CHAIR_V48.x - 74, 300, 150, 300, 'transparent', 0, 'none')}<g class="bootsV48" transform="translate(${CHAIR_V48.x},${CHAIR_V48.y}) scale(${BOOTSK_V48})">${bootsAtV48(holdV48(P.rest))}</g></g>`;
  s += g(`translate(${CHAIR_V48.x + 86},${CHAIR_V48.y - 204})`, `<g class="robinV48">${crownRobin(0, 0, 1, true)}</g>`);
  s += `<g style="pointer-events:none" class="lightV48">${circ(390, 300, 170, 'url(#glowWarm)', 0, 'none')}</g>`;
  s += fromBehindV48('kheadV48', 214, 1054, 2.55, kingBackV48(), kingHeadV48());
  s += fromBehindV48('gheadV48', 560, 1112, 2.76, girlBackV48(), girlHeadV48());
  s += fromBehindV48('pheadV48', 1046, 1076, 2.86, pb, ph, true);
  return s;
}

/* ---------- it tips the other way ---------- */

// One moment: how the portrait hangs, what Boots is doing, and how far each
// of the heads has tipped.
function poseV48(pg, lord, boots, tips, up = 0) {
  const one = q => pg.querySelector(q);
  one('.lordV48').setAttribute('transform', `rotate(${f(lord)})`);
  const b = one('.bootsV48');
  b.innerHTML = bootsAtV48(boots);
  b.setAttribute('transform', `translate(${CHAIR_V48.x},${f(CHAIR_V48.y - up)}) scale(${BOOTSK_V48})`);
  HEADS_V48.forEach(([q, y, k], i) => one(q).setAttribute('transform', `rotate(${f(tips[i] * k)} 0 ${y})`));
  one('.robinV48').setAttribute('transform', `rotate(${f(tips[3])})`);
}
function restV48(pg) { poseV48(pg, LORD_V48.rest, holdV48(LORD_V48.rest), [0, 0, 0, 0]); }
const T_V48 = { push: [.15, 1.15], proud: 1.35, creak: [2.1, 3.1], tip: 3.35, swing: 5.1, end: 6.4 };
function tipAtV48(pg, t) {
  const T = T_V48, P = LORD_V48;
  // the portrait: pushed up straight; over the other way; and back with a bump
  let lord = mixV45(P.rest, 0, partV45(t, ...T.push)) + (t > .2 && t < 1 ? Math.sin(t * 38) * .5 : 0);
  lord = mixV45(lord, P.over, partV45(t, ...T.creak));
  if (t > T.swing) { const u = t - T.swing; lord = P.rest + (P.over - P.rest) * Math.exp(-3.4 * u) * Math.cos(u * 7.5) * (1 - evenV45(t, T.end - .35, T.end)); }
  // everybody's head, one after another, as far over as the portrait
  const tip = (at, far) => far * (partV45(t, at, at + .3) - partV45(t, T.swing + .1 + (at - T.tip) * .2, T.swing + .5 + (at - T.tip) * .2));
  const tips = [tip(T.tip + .45, 17), tip(T.tip + .7, 18), tip(T.tip + .95, 22), tip(T.tip + 1.2, 24)];
  let boots, up = 0;
  if (t < T.proud) boots = holdV48(lord, { eyes: 'closed', head: -6 - 6 * partV45(t, .1, .4) });
  else if (t < T.swing + .1) {
    // “There!”: both arms out; then his eyes go round; then his head goes over
    const open = partV45(t, T.proud, T.proud + .2), drop = partV45(t, T.creak[0] + .3, T.creak[0] + .8);
    const lx = mixV45(-38, -23, drop), ly = mixV45(-150, -62, drop), rx = mixV45(36, 23, drop);
    const c = cornerV48(0);
    boots = { paws: [[mixV45(c[0], lx, open), mixV45(c[1], ly, open)], [mixV45(c[0], rx, open), mixV45(c[1] - 25, ly, open)]], bend: [drop > .5 ? -1 : 1, drop > .5 ? 1 : -1], lean: mixV45(-15, 0, open), pads: open > .5 && drop < .5, head: t < T.tip ? mixV45(-8, 0, open) : 26 * partV45(t, T.tip, T.tip + .35) };
    if (t < T.creak[0] + .25) Object.assign(boots, { eyes: 'closed', smile: true });
    else if (t < T.tip + .1) Object.assign(boots, { eyes: 'closed', round: [-.9, 0] });
    else boots.eyes = t > T.tip + .5 && t % 1.1 < .12 ? 'closed' : 'bright';
    up = t < T.proud + .4 ? Math.max(0, Math.sin((t - T.proud) / .4 * Math.PI)) * 22 : 0;
  } else {
    // he catches it
    const u = partV45(t, T.swing + .55, T.swing + .95), h = holdV48(lord);
    boots = Object.assign(h, { paws: h.paws.map((p, i) => [mixV45(i ? 23 : -23, p[0], u), mixV45(-62, p[1], u)]), bend: [u < .3 ? -1 : 1, u < .3 ? 1 : -1], lean: mixV45(0, h.lean, u), head: mixV45(20, -6, partV45(t, T.swing + .1, T.swing + .6)) });
    if (u < .6) Object.assign(boots, { eyes: 'closed', round: [-.6, -.3] });
  }
  poseV48(pg, lord, boots, tips, up);
}
function tapTipV48(c) {
  const pg = c.pg, T = T_V48;
  if (pg.playingV45) return;
  if (reduceMotion.matches) {
    // without moving anything about: it hangs the other way, and so do they; the next tap puts it back
    pg.tippedV48 = !pg.tippedV48;
    if (pg.tippedV48) { tipAtV48(pg, T.swing - .05); c.pop(560, 520, 'creeeak…', 50); } else restV48(pg);
    return;
  }
  playV45(pg, T.end, t => tipAtV48(pg, t), () => restV48(pg));
  sayV45(c, 940, 250, 'hnnngh…', 46, .2);
  sayV45(c, 930, 230, 'There!', 74, T.proud);
  sayV45(c, 560, 530, 'creeeeeak…', 56, T.creak[0] + .1);
  sayV45(c, 950, 240, 'Hm.', 56, T.tip + .1);
  sayV45(c, 640, 330, 'CLONK!', 92, T.swing + .15);
}

/* ---------- beside it: two can lift it ---------- */

// The old lord and a heavy box of books. By himself he cannot move it; with
// a neighbour at the other end, each of them lifts half, and up it comes.
const NEIGHBOUR_V48 = Object.assign({}, PRINCE, { H: 244, shirt: '#e9dcc0', vest: '#8a5a34', coat: false, pants: '#6b7d4a', hair: '#4a3020', back: null, front: null });
function boxV48() {
  let s = '';
  [['#8e2f2a', 20], ['#2b4a8b', 27], ['#b8862f', 18], ['#6b3f7e', 25], ['#2f6b6b', 21], ['#a3243a', 28], ['#4a6a3a', 19]].forEach(([col, h], i) => { s += rct(-64 + i * 18.5, -58 - h, 17, h + 12, col, 2); });
  return s + rct(-72, -60, 144, 60, '#b98550', 2.8) + ln(-72, -40, 72, -40, '#7a5230', 2) + ln(-72, -20, 72, -20, '#7a5230', 2) + [-1, 1].map(k => rct(k * 64 - 5, -60, 10, 60, '#8a5f36', 2)).join('');
}
// A rope handle from the end of the box to a hand.
const ropeV48 = (x0, x1, y0, y1) => pth(`M${x0} ${y0} Q${f((x0 + x1) / 2)} ${f(y1 + 3)} ${x1} ${y1} Q${f((x0 + x1) / 2)} ${f(y0 + 2)} ${x0} ${y0 + 13}`, 'none', 7, INK) + pth(`M${x0} ${y0} Q${f((x0 + x1) / 2)} ${f(y1 + 3)} ${x1} ${y1} Q${f((x0 + x1) / 2)} ${f(y0 + 2)} ${x0} ${y0 + 13}`, 'none', 3.6, '#e0c48a');
function vTwoV48() {
  let s = vigSheet('Two Can Lift It', 548, 34);
  const lord = face => person(OLD_LORD, { arms: { L: 'hip', R: 'carry' }, face: Object.assign({ specs: true, old: true }, face) }), K = .62;
  for (const y of [248, 436]) s += ln(52, y, 548, y, SEPIA, 3);
  // alone: the box stays where it is
  s += g('translate(330,246)', boxV48()) + ropeV48(259, 216, 196, 164) + g(`translate(184,248) scale(${K})`, lord({ eyes: 'open', look: 1, brows: 'worried', mouth: 'frown' }));
  for (const [x, y, a] of [[142, 104, 24], [136, 122, 4], [228, 108, -28]]) s += g(`translate(${x},${y}) rotate(${a})`, pth('M0 -8 C5 0 5 6 0 6 C-5 6 -5 0 0 -8Z', '#8fc4dd', 1.8));
  s += note(488, 176, 'Alone:', 26, 'middle') + note(488, 206, 'too heavy.', 26, 'middle');
  // with help: an arrow up at each end, and both the same
  s += ell(300, 436, 82, 6, 'rgba(60,40,20,.25)', 0, 'none') + g('translate(300,412)', boxV48()) + ropeV48(229, 194, 362, 352) + ropeV48(371, 406, 362, 352);
  s += g(`translate(162,436) scale(${K})`, lord({ eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' })) + g(`translate(438,436) scale(${K})`, person(NEIGHBOUR_V48, { arms: { L: 'carry', R: 'hip' }, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'grin' } }));
  s += note(84, 340, 'half', 26, 'middle') + note(516, 340, 'half', 26, 'middle');
  s += note(300, 470, 'With help, each one lifts half of it.', 26, 'middle');
  return s;
}
const TAPS_V48 = { tipV48: tapTipV48 };
const NOTE_V48 = 'The same night, and the same candle. We stand behind the king, the princess and the prince, and look up with them at the old lord’s portrait, large on the wall: his silver wig, his spectacles, and his kind, worried face. The king holds the candle up to it; the princess stands close beside him; the prince looks up from the other side. It hangs crooked, as always, and Boots is standing on a chair with both paws on the corner of the frame, putting it straight, with the robin on the back of the chair. Tap the portrait, or Boots: he pushes, “hnnngh…”, until it is perfectly straight, lets go, and throws up both arms, “There!”; and beside him, creeeeeak, it tips slowly over the other way. Boots looks at it. He tips his head to match; then so does the king; then the princess; then the prince; then the robin; and there they all stand, crooked together, until it swings back, “CLONK!”, and he catches it, just where it was before. Beside it, two can lift it: the old lord beside a heavy box of books that he cannot lift alone, and under that the same box going up easily, with a neighbour at the other end, because each of them lifts half.';
