/* =====================================================================
   THE TURNIP FARM, continued: pages 5 and 6, and the balance
   ===================================================================== */

/* ---------- page 5 ---------- */

// Both hands clapped to a bare head. person() draws the head over the hands,
// so headHands4 puts them back on top, fingers and all.
EXTRA_POSES.clap4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .13, sy - H * .05], [side * r * .86, headCY - r * .62]];
function headHands4(sp) {
  const r = sp.headR, w = sp.H * .06; let s = '';
  for (const side of [-1, 1]) {
    const [e, h] = armAt(sp, 'clap4', side), t = .7, X = e[0] + (h[0] - e[0]) * t, Y = e[1] + (h[1] - e[1]) * t;
    s += limb(`M${f(X)} ${f(Y)} L${f(h[0] + side * 2)} ${f(h[1] + 3)}`, w, sp.shirt);
    for (const [a, l] of [[-.1, .52], [.22, .56], [.54, .5]]) s += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] - side * r * l * Math.cos(a))} ${f(h[1] - r * l * Math.sin(a) - r * .12)}`, r * .17, sp.skin);
    s += circ(h[0], h[1], Math.max(w * .62, r * .3), sp.skin, 2.2) + circ(h[0] - side * r * .1, h[1] - r * .05, r * .2, sp.skin, 0, 'none');
  }
  return s;
}
// A jaw dropping (jaw: how far), for either robber.
function jawed4(sp) {
  return Object.assign({}, sp, { more: (cx, cy, r, e = {}) => (e.jaw ? ell(cx, cy + r * (.44 + .2 * e.jaw), r * .19, r * .25 * e.jaw, '#6e2420', 2) + ell(cx, cy + r * (.44 + .34 * e.jaw), r * .11, r * .07, '#d9776c', 0, 'none') : '') + (sp.more ? sp.more(cx, cy, r, e) : '') });
}
const TALL_JAW = jawed4(ROBBER_TALL_BARE), SHORT_JAW = jawed4(ROBBER_SHORT_BARE);
// The prince with the wind in his cape: the cape in its own group, so that
// it can ripple when it is tapped.
function windyCape4(G) {
  const top = G.shY - G.H * .01, w0 = G.shW * 1.02, end = -G.H * .05;
  const d = `M${f(w0)} ${f(top)} C${f(w0 * 1.5)} ${f(top + G.H * .3)} ${f(G.shW * 1.9)} ${f(end - G.H * .2)} ${f(G.shW * 1.7)} ${f(end)} Q${f(G.shW * .4)} ${f(end + G.H * .04)} ${f(-G.shW * .8)} ${f(end - G.H * .02)} C${f(-G.shW * 2)} ${f(end - G.H * .06)} ${f(-G.shW * 2.7)} ${f(end - G.H * .02)} ${f(-G.shW * 3.7)} ${f(end - G.H * .2)} C${f(-G.shW * 2.9)} ${f(end - G.H * .3)} ${f(-G.shW * 2.2)} ${f(top + G.H * .3)} ${f(-w0)} ${f(top)}Z`;
  return pth(d, '#a3243a', 2.5) + pth(`M${f(G.shW * 1.66)} ${f(end - 3)} Q${f(G.shW * .4)} ${f(end + G.H * .03)} ${f(-G.shW * .8)} ${f(end - G.H * .032)} C${f(-G.shW * 2)} ${f(end - G.H * .072)} ${f(-G.shW * 2.7)} ${f(end - G.H * .032)} ${f(-G.shW * 3.6)} ${f(end - G.H * .2)}`, 'none', 4, GOLD) +
    pth(`M${f(-w0 * 1.2)} ${f(top + G.H * .16)} C${f(-G.shW * 1.7)} ${f(end - G.H * .4)} ${f(-G.shW * 2)} ${f(end - G.H * .22)} ${f(-G.shW * 2.6)} ${f(end - G.H * .13)} M${f(-w0 * .9)} ${f(top + G.H * .3)} C${f(-G.shW * 1.1)} ${f(end - G.H * .3)} ${f(-G.shW * 1.3)} ${f(end - G.H * .2)} ${f(-G.shW * 1.5)} ${f(end - G.H * .08)}`, 'none', 1.6, '#7a1a2a');
}
const PRINCE_45 = Object.assign({}, PRINCE, { back: G => `<g data-tap="cape45" data-px="560" data-py="560"><g class="cape45">${windyCape4(G)}</g></g>` });
// What the robbers are remembering: the splash at the bridge, in a round
// gold frame, with a thought's trail of bubbles down to them.
function splashMemory4(x, y, R) {
  const id = 'mem45';
  let s = rct(-R, -R, R * 2, R * 2, 'url(#skyDay)', 0, 'none') + pth(`M${-R} 30 C-60 20 60 34 ${R} 22 L${R} ${R} L${-R} ${R}Z`, '#adb862', 1.6, '#7a8a4a');
  s += pth(`M${-R} 62 C-60 54 60 70 ${R} 58 L${R} ${R} L${-R} ${R}Z`, '#8a6438', 2.2, '#5a3c22') + pth('M-110 92 q16 -7 32 0 M60 96 q16 -7 32 0 M-70 118 q14 -6 28 0', 'none', 2.2, '#b58a5a');
  // the bridge, and the pair of them on it in their hats
  for (const px of [-96, 92]) s += pth(`M${px - 22} 66 L${px} -30 L${px + 22} 66`, 'none', 8, INK) + pth(`M${px - 22} 66 L${px} -30 L${px + 22} 66`, 'none', 5, '#7a5630');
  const up = sp => fineLines(person(sp, { face: { eyes: 'open', brows: 'cross', mouth: 'grin' }, arms: { L: 'hip', R: 'point' } }), 1.2);
  s += g('translate(-66,-30) scale(.25)', up(ROBBER_TALL)) + g('translate(-20,-31) scale(.25)', up(ROBBER_SHORT));
  s += pth(`M${-R} -32 L${R} -38 L${R} -22 L${-R} -16Z`, '#a87a4a', 2.2);
  for (let i = -5; i < 6; i++) s += ln(i * 28, -34, i * 28, -20, SEPIA, 1.1, { opacity: .6 });
  for (const px of [-124, 62, 122]) s += timber(px - 4, -78, 8, 46, '#8a6038');
  for (const yy of [-72, -54]) s += ln(62, yy, R, yy - 2, INK, 7) + ln(62, yy, R, yy - 2, '#b0844f', 4);
  s += `<g class="splat45">${mudSplash(44, 92, 84)}${g('translate(38,92) scale(.36)', legsUp())}${ell(44, 98, 56, 10, '#8a6438', 1.8, '#5a3c22')}</g>`;
  let out = circ(x + 34, y + R + 40, 15, '#fbf6ea', 2) + circ(x + 46, y + R + 72, 9, '#fbf6ea', 2);
  out += `<clipPath id="${id}"><circle cx="0" cy="0" r="${R}"/></clipPath>` + g(`translate(${x},${y})`, `<g clip-path="url(#${id})">${s}</g>` + circ(0, 0, R + 6, 'none', 12, GOLD) + circ(0, 0, R, 'none', 2, SEPIA) + circ(0, 0, R + 12, 'none', 2, SEPIA));
  return out;
}
// A hand laid on the shoulder of someone shorter.
EXTRA_POSES.shoulder4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [sx + side * H * .165, sy + H * .155]];
// Page 5: “The robbers had tipped the young man into the mud. But now he
// stood beside the king in a velvet cape, and this time they listened.”
// From right down low, as the robbers see it: the prince and the king
// standing tall against the sky with the sun behind them, the king's hand on
// the prince's shoulder and the wind in the prince's cape. The robbers clap
// their hands to their bare heads: they have just remembered where they have
// seen that face before (in the round picture). Tap the robbers and their
// jaws drop further; tap the cape and it ripples; tap the round picture and
// it goes SPLAT all over again.
function p4Page5() {
  let s = morningSky('skyP4p5', 760);
  // the light behind the two of them
  const cx = 838, cy = 470; let rays = '';
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9 + .08, w = .075; rays += `M${cx} ${cy} L${f(cx + Math.cos(a - w) * 1100)} ${f(cy + Math.sin(a - w) * 1100)} L${f(cx + Math.cos(a + w) * 1100)} ${f(cy + Math.sin(a + w) * 1100)}Z`; }
  s += pth(rays, 'rgba(255,246,208,.34)', 0, 'none') + circ(cx, cy, 460, 'url(#sunGlow)', 0, 'none', { opacity: .95 });
  s += cloud(560, 92, 110) + cloud(1120, 210, 90);
  s += bareMountain(260, 694, 900, 250);
  s += pth('M-10 690 C300 678 800 694 1210 682 L1210 810 L-10 810Z', FARM_LOOK.autumn.ground, 2.4, FARM_LOOK.autumn.edge);
  s += pth('M-10 738 C300 726 800 744 1210 730 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c');
  // the king and the prince, the king about a quarter taller
  const K = 2.14, thin = .68, gy = 768;
  s += ell(830, gy, 330, 20, 'rgba(44,30,70,.24)', 0, 'none');
  s += g(`translate(962,${gy}) scale(${K})`, fineLines(person(KING, { face: { eyes: 'open', look: -1, lookDown: true, brows: 'normal', mouth: 'smile' }, arms: { L: 'shoulder4', R: 'down' } }), thin));
  const prince = person(PRINCE_45, { face: { eyes: 'open', look: -1, lookDown: true, brows: 'normal', mouth: 'smile' }, arms: { L: 'hip', R: 'down' } });
  s += g(`translate(716,${gy + 4}) scale(${K})`, fineLines(prince, thin));
  // the king's hand again, on top of the prince's shoulder
  const [, h] = armAt(KING, 'shoulder4', -1), hx = 962 + h[0] * K, hy = gy + h[1] * K;
  s += g(`translate(${f(hx)},${f(hy)}) scale(${K})`, fineLines(circ(10, -1, 13, '#fbf6ea', 1.6) + limb('M-4 0 L-10 10', 5.4, KING.skin) + limb('M0 2 L-4 13', 5.4, KING.skin) + limb('M4 3 L2 13', 5.4, KING.skin) + circ(0, 0, 10, KING.skin, 2.2) + pth('M-8 4 L-6 8 M-2 8 L0 5 M4 8 L5 5', 'none', 0, 'none') + ell(-1, 3, 7, 7, KING.skin, 0, 'none'), thin));
  // what they are remembering
  s += `<g data-tap="splat45" data-px="186" data-py="60">${splashMemory4(176, 180, 142)}</g>`;
  // the robbers, half hidden by the turnips, looking up
  const amazed = jaw => ({ eyes: 'up', brows: 'shock', mouth: 'flat', jaw });
  const R = 1.86, one = (sp, x, y, rot) => g(`translate(${x},${y}) rotate(${rot}) scale(${R})`, fineLines(`<g class="duck45">${person(sp, { face: amazed(1), altFace: amazed(1.7), arms: { L: 'clap4', R: 'clap4' } }) + headHands4(sp)}</g>`, .7));
  s += `<g data-tap="jaw45" data-px="330" data-py="420">${one(TALL_JAW, 222, 1046, 4)}${one(SHORT_JAW, 446, 924, 5)}</g>`;
  for (const [x, y, k] of [[60, 838, 1.9], [196, 850, 2.0], [334, 842, 1.9], [470, 850, 1.95], [596, 846, 1.6]]) s += g(`translate(${x},${y}) scale(${k})`, fineLines(turnipPlant(4500 + x), .7));
  return s;
}
function tapJaw45(c) {
  c.once(c.el, 'cheer', 1900);
  c.pop(420, 440, 'it’s HIM!', 38);
}
function tapCape45(c) {
  c.once(c.el, 'rippling45', 2000);
  c.pop(560, 520, 'swish!', 30);
}
function tapSplat45(c) {
  c.once(c.el, 'splatting45', 1300);
  c.pop(206, 352, 'SPLAT!', 46, 150);
  c.sparks(230, 270, 14, ['#8a6438', '#7a5632', '#a07a4a'], 120);
}


// Page 5, beside the words, polished: the same young man twice, drawn exactly
// the same way. On the bridge he was muddy, alone, and nobody knew who he was.
// Now he wears a velvet cape, stands beside the king, and people speak well of
// him. Each change is a thing you can see, and the three are spelt out below.
// What people say about him, as a little cloud over his head.
function dv4Bubble(x, y, inner) {
  let s = '';
  for (const [dx, dy, r] of [[-22, 4, 17], [-8, -12, 19], [14, -10, 18], [24, 6, 16], [2, 14, 18]]) s += circ(x + dx, y + dy, r + 2.4, SEPIA, 0, 'none');
  for (const [dx, dy, r] of [[-22, 4, 17], [-8, -12, 19], [14, -10, 18], [24, 6, 16], [2, 14, 18]]) s += circ(x + dx, y + dy, r, '#fffaf0', 0, 'none');
  return s + circ(x + 2, y + 1, 22, '#fffaf0', 0, 'none') + g(`translate(${x},${y})`, inner);
}
function dv4SameMan() {
  let s = vigSheet('The Same Young Man', 405, 30);
  const pose = { arms: { L: 'down', R: 'down' } }, gy = 296;
  // on the left, alone on the muddy bridge
  s += rct(40, gy - 2, 180, 14, '#8a6438', 2.4, SEPIA) + pth(`M70 ${gy + 12} v10 M190 ${gy + 12} v10`, 'none', 5, SEPIA) + ell(130, gy, 52, 8, '#6b4a2a', 0, 'none', { opacity: .5 });
  s += g(`translate(130,${gy}) scale(.78)`, person(MUDMAN, Object.assign({ face: { eyes: 'wide', brows: 'normal', mouth: 'small' } }, pose)));
  s += dv4Bubble(70, 118, bigMark(0, 15, '?', 42));
  // on the right, beside the king, in his cape
  s += ell(470, gy, 112, 10, 'rgba(90,60,30,.18)', 0, 'none') + g(`translate(520,${gy}) scale(.74)`, person(KING, { face: { eyes: 'open', brows: 'normal', mouth: 'smile' }, arms: { L: 'down', R: 'down' } }));
  s += g(`translate(432,${gy}) scale(.78)`, person(PRINCE, Object.assign({ face: { eyes: 'wide', brows: 'normal', mouth: 'smile' } }, pose)));
  s += dv4Bubble(356, 118, star4(0, 0, 19, GOLD, { stroke: '#7a5a12', 'stroke-width': 2 }));
  s += note(276, 222, '=', 80, 'middle');
  // what the robbers could see then, and what they can see now
  const rows = [['muddy', 'a velvet cape'], ['all alone', 'beside the king'], ['a stranger', 'a good name']];
  rows.forEach(([a, b], i) => {
    const y = 360 + i * 36;
    s += note(252, y, a, 25, 'end') + straightArrow4(266, y - 8, 318, y - 8, 4) + note(330, y, b, 25);
  });
  return s + note(300, 472, 'The same young man, seen differently.', 24, 'middle');
}

// Page 5, beside the words, redrawn: why velvet shines. Plain cloth is flat
// woven threads. Velvet has thousands of short cut threads standing up from
// the cloth, like mown grass. Stroke them one way and they lie flat and look
// light; stroke them the other way and they stand up and look dark.
function dv4Velvet() {
  let s = vigSheet('Why Velvet Shines', 405, 30);
  const RED = '#a3243a', LIGHT = '#cf5a70', DARK = '#6c1428', R = 62;
  // cloth seen from the side, very close: thread ends, and one thread going over and under
  const lens = (id, cx, cy, pile) => {
    const y = cy + (pile ? 30 : 0);
    let w = circ(cx, cy, R, '#fffaf0', 0, 'none'), d = `M${cx - 80} ${y}`;
    if (pile) for (let i = -4; i <= 3; i++) for (const k of [-5, 0, 5]) { const x = cx + i * 20 + 10 + k; w += ln(x, y + 2, x + k * .5, y - 58 + Math.abs(k) * .6, DARK, 4.6, { 'stroke-linecap': 'round' }) + ln(x, y + 2, x + k * .5, y - 58 + Math.abs(k) * .6, RED, 2.6, { 'stroke-linecap': 'round' }); }
    for (let i = -4; i <= 4; i++) d += ` Q${cx + i * 20} ${y + (i % 2 ? 24 : -24)} ${cx + i * 20 + 10} ${y}`;
    w += pth(d, 'none', 7, SEPIA) + pth(d, 'none', 4, pile ? '#d98a98' : '#efe2c0');
    for (let i = -4; i <= 4; i++) w += circ(cx + i * 20, y, 6.5, pile ? '#d98a98' : '#efe2c0', 1.8, SEPIA);
    return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#${id})">${w}</g>` + circ(cx, cy, R, 'none', 3, SEPIA);
  };
  // the cape, with a little ring on it, and the ring seen close up
  s += ln(318, 150, 392, 150, SEPIA, 1.6, { 'stroke-dasharray': '4 5' });
  s += g('translate(292,166)', pth('M-13 -52 C-22 -16 -36 20 -40 46 Q0 58 40 46 C36 20 22 -16 13 -52Z', RED, 2.5, SEPIA) + pth('M-37 42 Q0 53 37 42', 'none', 4, GOLD) + pth('M-7 -36 Q-18 4 -20 40 M7 -36 Q18 4 20 40', 'none', 1.4, '#7a1a2a') + circ(0, -50, 5, GOLD, 1.6, SEPIA) + circ(12, -16, 13, 'none', 2.6, SEPIA));
  s += lens('dv4velA', 112, 160, false) + lens('dv4velB', 456, 160, true);
  s += note(112, 254, 'plain cloth: flat', 24, 'middle') + note(446, 254, 'velvet: threads stand up', 24, 'middle');
  // a piece of velvet, stroked two ways
  const q = rng(4055); let flat = '', up = '';
  for (let i = 0; i < 70; i++) { const x = 140 + q() * 146, y = 290 + q() * 74; flat += `M${f(x)} ${f(y)} h-9 `; }
  for (let i = 0; i < 90; i++) { const x = 308 + q() * 154, y = 288 + q() * 78; up += `M${f(x)} ${f(y)} v.1 `; }
  s += rct(130, 280, 170, 94, LIGHT, 0, 'none') + rct(300, 280, 170, 94, DARK, 0, 'none');
  s += pth(flat, 'none', 1.8, '#eba0ae', { 'stroke-linecap': 'round' }) + pth(up, 'none', 2.6, '#3e0816', { 'stroke-linecap': 'round' });
  s += rct(130, 280, 340, 94, 'none', 2.6, SEPIA, { rx: 4 });
  s += g('translate(268,330) scale(.5)', openHand4(1, '#f0c8a0', 'palm'));
  s += arrow(128, 402, 92, 402, 2.6) + note(216, 410, 'this way: light', 24, 'middle');
  s += note(384, 410, 'that way: dark', 24, 'middle') + arrow(472, 402, 508, 402, 2.6);
  return s + note(300, 464, 'Velvet is soft: tiny threads, all standing on end.', 24, 'middle');
}

/* ---------- page 6 ---------- */

// An arm held straight out to shake hands; its forearm is drawn separately
// (shakingArm4), so that the handshake can be pumped up and down.
EXTRA_POSES.shake4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .11], [sx + side * H * .28, sy + H * .085]];
// Both arms out and down, a hand on each person's shoulder: the same shape
// as a balance, with the prince as the post in the middle.
EXTRA_POSES.between4 = ({ sx, sy, side, H }) => [[sx + side * H * .115, sy + H * .1], [sx + side * H * .2, sy + H * .235]];
function shakingArm4(sp, side) {
  const [e, h] = armAt(sp, 'shake4', side), w = sp.H * .06;
  return limb(`M${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, w, sp.shirt) + circ(h[0], h[1], w * .74, sp.skin, 2.2);
}
// A hot supper: a bowl of soup, steaming, with a spoon in it. Its foot at 0,0.
function soupBowl4(o = {}) {
  let s = o.steam === false ? '' : pth('M-12 -34 q-7 -9 0 -18 q7 -9 0 -18 M4 -36 q-7 -10 0 -20 q7 -10 0 -20 M20 -34 q-7 -9 0 -18 q7 -9 0 -18', 'none', 3.4, o.steamCol || 'rgba(255,252,244,.9)', { class: 'steam46' });
  s += ln(14, -26, 32, -48, INK, 6) + ln(14, -26, 32, -48, '#b98a55', 3.4);
  return s + pth('M-30 -26 C-28 -4 -14 0 0 0 C14 0 28 -4 30 -26Z', '#c8632f', 2.2) + ell(0, -26, 30, 8, '#e8a24a', 2.2) + circ(-10, -27, 4, '#f2c56a', 1) + circ(4, -24, 3.4, TURNIP_P, 1) + pth('M-16 -10 q16 6 32 0', 'none', 2, '#f2d8a8');
}
// A round loaf, its foot at 0,0.
function loaf4() {
  return pth('M-28 0 C-34 -26 -16 -34 0 -34 C16 -34 34 -26 28 0 Q0 6 -28 0Z', '#d9984a', 2.2) + pth('M-14 -28 l7 10 M0 -31 l6 11 M13 -28 l5 9', 'none', 2.2, '#8e5a22');
}
// Page 6: “So the prince made a deal: the robbers would guard the farm by
// night and help work it by day, and the farmer would feed them in return.”
// Drawn square on, and balanced like a pair of scales: the prince standing on
// the upturned basket in the very middle, a hand on a shoulder either side,
// while the farmer and the short robber shake hands in front of him. On the
// farmer's side, a hot supper; on the robbers', a lantern and a spade. The
// king raises an eyebrow, and the princess leans right out of the carriage
// window to see. Tap the handshake and it pumps up and down; tap the farmer:
// “deal!”; tap the robbers and they brighten at the thought of supper.
function p4Page6() {
  const look = FARM_LOOK.autumn, gy = 712;
  let s = morningSky('skyP4p6', 420) + circ(600, 120, 330, 'url(#sunGlow)', 0, 'none', { opacity: .6 });
  s += cloud(190, 92, 110) + cloud(1010, 92, 110);
  s += bareMountain(600, 360, 1060, 296);
  s += pth('M-10 356 C200 344 420 362 600 356 C800 350 1000 362 1210 350 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668') + mist(200, 1000, 374, 20, .6);
  s += pth('M-10 398 C300 388 800 394 1210 386 L1210 810 L-10 810Z', look.ground, 2, look.edge);
  s += pth('M-10 424 C300 416 800 420 1210 412 L1210 452 C800 458 300 458 -10 462Z', '#dcc592', 1.5, '#a8916a');
  // the carriage on the road, with the princess leaning out to look
  const C = 1.14, cx = 1176, cyy = 462;
  s += g(`translate(${cx},${cyy}) scale(${C})`, royalCarriage({ noHorse: true, king: false, princess: false, boots: '', flagCls: 'flag31' }) + rct(-56, -156, 42, 40, '#4a2a2c', 2, INK, { rx: 4 }));
  s += farmHedge(330, 1230, 486, 60, 461);
  const px = cx - 35 * C, py = cyy - 116 * C;
  s += `<clipPath id="lean46"><rect x="${f(px - 90)}" y="${f(py - 160)}" width="180" height="160"/></clipPath><g clip-path="url(#lean46)">${g(`translate(${f(px - 6)},${f(py)}) rotate(-10) scale(.62) translate(0,${f(PRINCESS.H * .66)})`, person(PRINCESS, { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } }))}</g>`;
  s += rct(px - 28, py - 4, 56, 8, GOLD, 1.8, INK, { rx: 3 }) + circ(px - 20, py - 4, 5, PRINCESS.skin, 1.8) + circ(px + 14, py - 4, 5, PRINCESS.skin, 1.8);
  // the cottage, on the farmer's side
  s += g('translate(118,482) scale(1.06)', turnipCottage());
  s += pth('M-10 496 C200 486 420 490 640 488 C860 486 1040 490 1210 486 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c') + meadow(462, 0, 1200, 486, 496, 30, '#5f7a2c');
  s += turnipRow(548, .66, 462, [6, 9, 10, 14, 17], -20, 1220);
  s += turnipRow(612, .88, 463, [3, 6, 8, 10, 12, 15], -20, 1220);
  s += pth('M-10 640 C300 632 800 632 1210 636 L1210 810 L-10 810Z', '#84572f', 1.6, '#5a3a20') + pth('M40 742 q36 -6 72 0 M560 752 q40 -7 80 0 M1080 742 q36 -6 72 0 M240 768 q30 -6 60 0 M900 768 q30 -6 60 0', 'none', 2.6, '#a87a4a');
  const K = 1.78, thin = .8, fl = (t, k = thin) => fineLines(t, k);
  for (const [x, w] of [[196, 130], [418, 120], [600, 190], [782, 110], [958, 130]]) s += ell(x - 14, gy + 2, w * .86, 12, 'rgba(44,30,70,.24)', 0, 'none');
  // the king, one eyebrow up, behind the farmer; the tall robber, with the
  // lantern and the spade, on the other side
  s += g(`translate(186,${gy - 8}) scale(1.56)`, fl(person(KING, { face: { eyes: 'open', look: 1, brows: 'puzzled', mouth: 'smile' }, arms: { L: 'hip', R: 'down' } }), .88));
  // the prince, up on the basket
  s += g(`translate(600,${gy}) scale(1.5)`, fl(bushel4(), .85));
  const pgy = gy - 82;
  s += g(`translate(600,${pgy}) scale(${K})`, fl(person(PRINCE, { face: { eyes: 'open', brows: 'normal', mouth: 'smile' }, arms: { L: 'between4', R: 'between4' } })));
  // the tall robber, and then the two who are shaking hands
  const glad = { eyes: 'closed', brows: 'normal', mouth: 'grin' };
  const lampSpade = { L: g('scale(1.3)', lantern()), R: g('translate(0,50)', spade(150)) };
  const tall = `<g class="jumper">${fl(person(ROBBER_TALL_BARE, { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, altFace: glad, arms: { L: 'aloft4', R: 'carry' }, held: lampSpade }), .9)}</g>`;
  // (these two keep their feet on the ground, or their handshake would come apart)
  const short = `<g>${fl(person(ROBBER_SHORT_BARE, { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, altFace: glad, arms: { L: 'shake4', R: 'down' }, noFore: 'L' }))}</g>`;
  s += `<g data-tap="supper46" data-px="930" data-py="170">${g(`translate(954,${gy - 6}) scale(1.5)`, tall)}${g(`translate(776,${gy}) scale(${K})`, short)}</g>`;
  const farmer = `<g>${fl(person(TURNIP_FARMER, { face: { eyes: 'open', look: 1, brows: 'worried', mouth: 'smile' }, altFace: glad, arms: { L: 'hold4', R: 'shake4' }, noFore: 'R', held: { L: g('translate(2,-4) scale(.86)', soupBowl4()) } }))}</g>`;
  s += `<g data-tap="deal46" data-px="400" data-py="250">${g(`translate(420,${gy}) scale(${K})`, farmer)}</g>`;
  // the prince's hands again, on their shoulders
  for (const side of [-1, 1]) {
    const [, h] = armAt(PRINCE, 'between4', side);
    s += g(`translate(${f(600 + h[0] * K)},${f(pgy + h[1] * K)}) scale(${side * K},${K})`, fl(limb('M2 0 L8 8', 4.6, PRINCE.skin) + limb('M-1 2 L3 11', 4.6, PRINCE.skin) + limb('M-4 2 L-3 11', 4.6, PRINCE.skin) + circ(0, 0, 8.6, PRINCE.skin, 2.2) + ell(0, 2.4, 6, 6, PRINCE.skin, 0, 'none')));
  }
  // the handshake
  const FH = armAt(TURNIP_FARMER, 'shake4', 1)[1], SH = armAt(ROBBER_SHORT_BARE, 'shake4', -1)[1], hx = 420 + FH[0] * K, hy = gy + FH[1] * K;
  const grip = g(`translate(${f((hx + 776 + SH[0] * K) / 2)},${f((hy + gy + SH[1] * K) / 2)}) scale(${K})`, fl(ell(0, 0, 13, 9.5, TURNIP_FARMER.skin, 2.2, INK, { transform: 'rotate(-6)' }) + limb('M-4 -5 L7 -2 M-5 0 L8 3 M-4 5 L6 7', 4.2, ROBBER_SHORT_BARE.skin) + pth('M-9 -7 q8 -6 15 -2', 'none', 2.2)));
  s += `<g data-tap="pump46" data-px="600" data-py="440">${rct(520, 424, 160, 156, 'transparent', 0, 'none')}<g class="pump46">${g(`translate(420,${gy}) scale(${K})`, fl(shakingArm4(TURNIP_FARMER, 1)))}${g(`translate(776,${gy}) scale(${K})`, fl(shakingArm4(ROBBER_SHORT_BARE, -1)))}${grip}</g></g>`;
  // nearest of all, the farmer's dog, who has slept through the whole thing
  s += g('translate(602,794) scale(1.42)', fl(sleepyDog(), .85));
  for (const x of [52, 1148]) s += g(`translate(${x},812) scale(1.55)`, fl(turnipPlant(4600 + x), .75));
  return s;
}
// A lantern held up high, to light the way.
EXTRA_POSES.aloft4 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .03], [sx + side * H * .15, sy - H * .11]];
EXTRA_POSES.hold4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .14], [sx + side * H * .1, sy + H * .2]];
function tapPump46(c) {
  c.once(c.el, 'pumping46', 1600);
  c.pop(600, 600, 'shake, shake!', 30);
}
function tapDeal46(c) {
  c.once(c.el, 'cheer', 1900);
  c.pop(400, 236, 'deal!', 40);
}
function tapSupper46(c) {
  c.once(c.el, 'cheer', 1900);
  c.pop(770, 178, 'supper!', 38);
}

/* ---------- the balance ---------- */
// Part One's market balance (its page 10, “A fair swap”), standing still.
// o.left, o.right: what is in each pan, drawn with the middle of the pan's
// rim at 0,0; o.labels: the words under them; o.tip: how far it tips, in
// degrees (0 level and fair; more than 0, the right-hand pan goes down).
// Used here, on page 22, and in Part Five, page 7.
function p4Balance(title, seed, o) {
  let s = vigSheet(title, seed, 30);
  const px = 300, py = 148, L = 150, hang = 176, a = (o.tip || 0) * Math.PI / 180, w = 96;
  const pan = (side, inner) => {
    const x = px + side * L * Math.cos(a), y = py + side * L * Math.sin(a), b = y + hang;
    return pth(`M${f(x)} ${f(y + 6)} L${f(x - w + 8)} ${f(b)} M${f(x)} ${f(y + 6)} L${f(x + w - 8)} ${f(b)}`, 'none', 2, SEPIA) + g(`translate(${f(x)},${f(b)})`, inner) +
      pth(`M${f(x - w)} ${f(b)} Q${f(x)} ${f(b + 52)} ${f(x + w)} ${f(b)}Z`, '#c9b48a', 2.2, SEPIA) + hatchFill(`M${f(x)} ${f(b)} L${f(x + w)} ${f(b)} Q${f(x + 46)} ${f(b + 26)} ${f(x)} ${f(b + 25)}Z`, 'hatch', .5);
  };
  // the post, with its pointer, straight up when the swap is fair
  s += pth(`M${px - 74} 460 L${px + 74} 460 L${px + 52} 438 L${px - 52} 438Z`, WOOD, 2, SEPIA) + rct(px - 9, py, 18, 290, '#b0844f', 2, SEPIA) + hatchFill(`M${px} ${py} h9 v290 h-9Z`, 'hatch', .5);
  s += pan(-1, o.left) + pan(1, o.right);
  s += g(`translate(${px},${py}) rotate(${o.tip || 0})`, rct(-L - 12, -7, L * 2 + 24, 14, '#8a6038', 2, SEPIA, { rx: 5 }) + circ(-L, 0, 6, '#6d777e', 1.4, SEPIA) + circ(L, 0, 6, '#6d777e', 1.4, SEPIA) + pth('M-9 -6 L0 -38 L9 -6Z', '#9e2b2f', 1.8, SEPIA) + circ(0, 0, 8, GOLD, 1.8, SEPIA));
  s += pth(`M${px - 34} ${py - 32} Q${px} ${py - 52} ${px + 34} ${py - 32}`, 'none', 1.8, SEPIA) + ln(px, py - 46, px, py - 38, SEPIA, 2.4);
  (o.labels || []).forEach((t, i) => { const k = i ? 1 : -1; s += note(px + k * L * Math.cos(a), py + k * L * Math.sin(a) + hang + (o.tip ? 72 : 84), t, 25, 'middle'); });
  return s;
}
// A made-up bed, seen from the side; its feet at 0, its middle at 0.
function bed4() {
  return rct(-58, -50, 9, 50, '#8a6038', 2, SEPIA) + rct(49, -34, 9, 34, '#8a6038', 2, SEPIA) + rct(-52, -20, 104, 10, '#a87a4a', 2, SEPIA) + pth('M-49 -20 C-50 -38 -22 -40 -14 -32 L-14 -20Z', '#fffaf0', 2, SEPIA) +
    pth('M-18 -19 C-22 -40 -4 -42 12 -41 C32 -40 48 -36 50 -19Z', TURNIP_P, 2.2, SEPIA) + pth('M-17 -30 C4 -35 30 -35 49 -30 M6 -41 C4 -34 6 -26 8 -20 M28 -40 C28 -32 30 -26 32 -20', 'none', 1.8, '#c98ac0');
}
// Page 6's second picture: a hot supper and a bed on one side, a lantern and
// a spade on the other, and the balance perfectly level.
function p4Vig6() {
  const left = g('translate(-22,2) scale(1.12)', bed4()) + g('translate(52,3) scale(1.06)', soupBowl4({ steamCol: '#a8987a' }));
  const right = g('translate(34,-46) rotate(8) scale(.98)', spade(120)) + g('translate(-28,-74) scale(1.9)', fineLines(lantern(), .8));
  return p4Balance('A Fair Swap', 406, { left, right, labels: ['supper and a bed', 'guarding and digging'] });
}
