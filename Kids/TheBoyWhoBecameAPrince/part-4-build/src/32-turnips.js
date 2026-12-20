/* =====================================================================
   THE TURNIP FARM, continued: pages 3 and 4, and the farmer's night clock
   ===================================================================== */

/* ---------- page 3 ---------- */

// A hand up beside the eye, one finger reaching across to hold it open.
EXTRA_POSES.prop4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .19, sy + H * .01], [side * r * 1.2, headCY - r * .02]];
// person() draws the head over the hands, so here is that hand again, in
// front of his face, with its finger under the eyelid.
function propHand4(sp) {
  const [e, h] = armAt(sp, 'prop4', -1), r = sp.headR, cy = -sp.H + r * 1.15, w = sp.H * .06;
  const cx = e[0] + (h[0] - e[0]) * .72, cyy = e[1] + (h[1] - e[1]) * .72;
  return limb(`M${f(cx)} ${f(cyy)} L${f(h[0])} ${f(h[1] + 4)}`, w, sp.shirt) +
    `<g class="finger43">${limb(`M${f(h[0] + 3)} ${f(h[1] - 3)} L${f(-r * .5)} ${f(cy - r * .24)}`, 6, sp.skin)}${circ(h[0], h[1], w * .74, sp.skin, 2.2)}${pth(`M${f(h[0] + 1)} ${f(h[1] + 3)} q5 1 7 -2 M${f(h[0] - 1)} ${f(h[1] + 7)} q5 1 7 -2`, 'none', 1.5)}</g>`;
}
// The carriage door standing open as in Part Three, but swung right back, so
// that the other window can be seen past it.
function openDoorWide() {
  let s = pth('M-62 -88 L-62 -160 Q-62 -166 -56 -166 L-12 -166 Q-6 -166 -6 -160 L-6 -86 Q-34 -83 -62 -88Z', '#3a1c1a', 2.2);
  s += rct(-50, -154, 32, 24, '#7f9bb4', 0, 'none', { opacity: .55 }) + rct(-58, -114, 50, 16, '#c0392b', 1.4, INK, { rx: 4 });
  s += ln(-32, -84, -32, -58, INK, 3) + ln(-10, -85, -10, -58, INK, 3) + rct(-38, -62, 34, 7, '#8a8a92', 1.6, INK, { rx: 2 });
  return s + pth('M-6 -166 L8 -178 L8 -74 L-6 -86Z', '#e6b43c', 2.2) + pth('M-2 -158 L5 -164 L5 -88 L-2 -94Z', 'none', 1.6, '#9e2b2f') + circ(4, -108, 2.4, '#9e2b2f', 1);
}
// Two people at one carriage window, listening: [who, face, across, size].
function windowPair4(x, y, w, h, list) {
  const id = 'cw' + (++CW_USES);
  return rct(x, y, w, h, '#4a2a2c', 0, 'none', { rx: 4 }) + `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath><g clip-path="url(#${id})">` +
    list.map(([sp, e, dx, r]) => g(`translate(${f(x + w * dx)},${y + h}) scale(${f(r / sp.headR * 100) / 100}) translate(0,${f(sp.H * .715)})`, person(sp, { face: e }))).join('') + '</g>' + rct(x, y, w, h, 'none', 2, INK, { rx: 4 });
}
// The two robbers a little way off, made to sit and wait on a basket.
function waitingPair4() {
  return bushel4() + g('translate(-34,0) rotate(-4)', sulker4(ROBBER_TALL_BARE, -1, 56, { face: { eyes: 'down', brows: 'worried', mouth: 'frown' }, arms: { L: 'hold', R: 'hold' } })) +
    g('translate(36,0) rotate(4)', sulker4(ROBBER_SHORT_BARE, 1, 56, { face: { eyes: 'down', brows: 'worried', mouth: 'frown' }, arms: { L: 'hold', R: 'hold' } }));
}
// Page 3: “‘Every night, as soon as I fall asleep, somebody steals from my
// field,’ yawned the farmer. ‘I'm so tired I can hardly stand.’” Close on
// the farmer, leaning on his spade and holding one eye open with a finger,
// his dog snoring on his feet. The king has come out onto the carriage step
// to listen, a hand at his beard, with the princess and the prince at the
// window behind him; and a little way off the two robbers have been sat down
// on a basket to wait. Tap the farmer and his eyelid droops, then pings open
// again; tap the dog and he snores; tap the king and he nods; tap the
// robbers and a tummy rumbles.
function p4Page3() {
  const look = FARM_LOOK.autumn;
  let s = morningSky('skyP4p3', 360);
  s += circ(1160, 170, 270, 'url(#sunGlow)', 0, 'none', { opacity: .95 }) + cloud(210, 92, 120);
  s += bareMountain(560, 318, 1240, 300);
  s += pth('M-10 312 C200 300 420 318 640 312 C860 306 1040 316 1210 304 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668') + mist(-60, 760, 338, 26, .6);
  s += pth('M-10 372 C300 360 800 366 1210 358 L1210 810 L-10 810Z', look.ground, 2, look.edge);
  // the road beyond the hedge, coming through the gap to where the carriage stands
  s += pth('M-10 404 C300 396 560 398 700 410 C780 440 700 560 640 640 L1210 700 L1210 392 C900 388 800 398 700 398Z', '#dcc592', 0, 'none') + pth('M-10 404 C300 396 560 398 700 410 M1210 392 C1000 388 840 392 700 398', 'none', 1.6, '#a8916a');
  // the henhouse, the hedge, and the gatepost at the end of it
  s += g('translate(70,486) scale(1.5)', fineLines(henHouse(), .75));
  s += farmHedge(196, 636, 486, 92, 423);
  s += pth('M-10 486 C200 478 460 480 640 486 C690 520 690 600 660 680 C640 740 640 780 644 810 L-10 810Z', '#7a5030', 2.4, '#4f331c');
  s += meadow(424, 200, 640, 484, 496, 14, '#5f7a2c');
  s += turnipRow(548, .78, 435, [3, 4, 8], -20, 590);
  s += turnipRow(622, 1.06, 436, [1, 2, 3, 5, 7, 8], -20, 560);
  // the robbers, waiting
  s += `<g data-tap="rumble43" data-px="120" data-py="430">${rct(30, 440, 170, 210, 'transparent', 0, 'none')}${g('translate(114,640) scale(.64)', `<g class="tum4">${waitingPair4()}</g>`)}</g>`;
  // the carriage, drawn up in the gap: the king on its step
  const C = 'translate(966,668) scale(2.16)';
  let coach = fineLines(royalCarriage({ king: false, princess: false, boots: '', flagCls: 'flag31' }) + openDoorWide(), .72);
  // the king's shadow on its side (soft, now that the side is gold and his red robe stands out by itself)
  coach += pth('M-84 -84 C-92 -130 -76 -170 -44 -172 L-14 -172 L-14 -77 Q-54 -76 -84 -84Z', 'rgba(110,60,10,.2)', 0, 'none');
  coach += fineLines(windowPair4(14, -156, 42, 40, [[PRINCE, { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' }, .74, 10.6], [PRINCESS, { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' }, .32, 11.4]]), .72);
  s += longShadow(1010, 672, 420, 34, .2) + g(C, coach);
  const king = `<g class="nod43">${fineLines(person(KING, { face: { eyes: 'open', look: -1, brows: 'worried', mouth: 'small' }, arms: { L: 'beard', R: 'down' } }) + beardHand(KING, -1), .9)}</g>`;
  s += `<g data-tap="listen43" data-px="914" data-py="130">${g('translate(914,538) scale(1.4)', king)}</g>`;
  // the gatepost, with his lantern hung on it, still lit
  s += timber(628, 430, 26, 250, '#7d5a3a') + pth('M624 430 L641 414 L658 430Z', '#8a6644', 2.2) + ln(652, 470, 676, 466, INK, 4) + g('translate(674,467) scale(1.9)', fineLines(lantern(), .7));
  s += pth('M612 684 q28 -18 60 0Z', '#8a5c34', 1.8, '#5a3a20');
  // the farmer, hardly able to stand
  const K = 2.3, thin = .62;
  s += longShadow(420, 776, 420, 40, .26);
  const man = person(TURNIP_FARMER, { face: { eyes: 'closed', brows: 'worried', mouth: 'flat', yawn: .8, prop: true }, arms: { L: 'prop4', R: 'lean' } });
  s += `<clipPath id="sp43"><rect x="400" y="500" width="200" height="286"/></clipPath><g clip-path="url(#sp43)">${g('translate(505,722) scale(1.75)', fineLines(spade(132), .7))}</g>`;
  s += `<g data-tap="lid43" data-px="360" data-py="150">${g(`translate(372,772) rotate(3) scale(${K})`, fineLines(man + propHand4(TURNIP_FARMER), thin))}</g>`;
  // the dog, fast asleep on his feet
  s += `<g data-tap="snore43" data-px="250" data-py="640">${g('translate(392,788) scale(1.72)', `<g class="snore43">${fineLines(sleepyDog(), .75)}</g>`)}</g>`;
  s += g('translate(52,806) scale(1.5)', fineLines(turnipPlant(4371), .8));
  s += meadow(425, 690, 1200, 730, 800, 26, '#66782c', ['#e3b03a', '#d9822b']);
  return s;
}
function tapLid43(c) {
  c.once(c.el, 'drooping43', 2600);
  c.pop(250, 190, 'ping!', 32, 1500);
}
function tapSnore43(c) {
  c.once(c.el, 'snoring43', 2600);
  c.pop(232, 694, 'z', 28, 100);
  c.pop(256, 662, 'zz', 34, 500);
  c.pop(238, 622, 'zzz…', 40, 900);
}
function tapListen43(c) {
  c.once(c.el, 'stroking', 2000);
  c.pop(806, 150, 'hmm…', 34);
}
function tapRumble43(c) {
  c.once(c.el, 'rumbling43', 1600);
  c.pop(118, 420, 'grrrumble', 28);
}

/* ---------- the robbers, sitting ---------- */
// Someone sitting side on, knees towards dir (-1 left), one leg stretched out
// in front; only the legs are drawn here, the top half is person()'s. The
// ground at 0, the seat seatH above it.
let SULK_USES = 0;
function sulker4(sp, dir, seatH, o = {}) {
  const H = sp.H, r = sp.headR, shY = -H + r * 1.15 + r * .92 + H * .03, waistY = shY + H * sp.torso, lift = -seatH - waistY, legW = H * .09, id = 'sulk' + (++SULK_USES);
  const P = (x, y) => `${f(x * dir)} ${f(y)}`, foot = (x, y, a) => g(`translate(${f(x * dir)},${f(y)}) rotate(${f(a * dir)})`, ell(H * .03 * dir, 0, H * .062, H * .03, sp.shoes, 2.5));
  const K = 60 / 56 * seatH;
  let s = `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 1.6)}" width="${2 * H}" height="${f(H * 1.6 - seatH + 3)}"/></clipPath>`;
  // the far leg, stretched out; then the body; then the near leg, knee up
  let far = limb(`M${P(0, -seatH + 2)} L${P(64, -seatH * .82)} L${P(104, -10)}`, legW, sp.pants) + foot(108, -9, -34);
  let near = limb(`M${P(-4, -seatH + 4)} L${P(54, -seatH - 6)} L${P(58, -12)}`, legW, sp.pants) + foot(62, -6, 0);
  return (o.farCls ? `<g class="${o.farCls}">${far}</g>` : far) + s + `<g clip-path="url(#${id})">${g(`translate(0,${f(lift)})`, person(sp, o) + (o.over || ''))}</g>` + near;
}
// The basket they are sitting on, upside down. Its middle at 0, ground at 0.
function bushel4() {
  let s = pth('M-84 0 C-80 -30 -74 -46 -70 -56 L70 -56 C74 -46 80 -30 84 0Z', '#c49a5a', 2.4) + pth('M-84 0 C-80 -30 -74 -46 -70 -56 L70 -56 C74 -46 80 -30 84 0Z', 'url(#crossHatch)', 0, 'none', { opacity: .5 });
  return s + rct(-90, -10, 180, 12, '#b08048', 2.2, INK, { rx: 5 }) + pth('M-76 -32 Q0 -26 76 -32', 'none', 3, '#8d6432');
}

/* ---------- the farmer's night, as a clock (pages 3 and 7) ---------- */
// The farmhouse clock's face from Part One, page 3, with the night laid out
// on it (dv4NightClock, below). These are the farmer in it: tucked up in bed,
// and up again with his candle.
function inBed4(zz) {
  // the farmer tucked up, seen from the side: pillow left, feet right
  let s = rct(-54, -34, 8, 48, '#8a6038', 2) + rct(48, -12, 8, 26, '#8a6038', 2) + rct(-50, 0, 102, 10, '#a87a4a', 2);
  s += pth('M-48 2 C-50 -14 -24 -18 -12 -10 L-12 2Z', '#fffaf0', 2);
  s += g('translate(-25,-18) rotate(-14) scale(.62)', head(TURNIP_FARMER, 0, 0, 26, { eyes: 'closed', brows: 'normal', mouth: 'smile' }));
  s += pth('M-14 2 C-18 -16 -6 -26 10 -24 C30 -22 48 -18 50 2Z', TURNIP_P, 2.2) + pth('M-12 -8 C6 -14 30 -14 49 -8 M4 -24 C2 -14 4 -6 6 1 M26 -22 C26 -12 28 -6 30 1', 'none', 1.6, '#c98ac0');
  return s + (zz ? note(10, -34, 'z', 22) .replace(SEPIA, '#fff3c8') + note(24, -46, 'z', 28).replace(SEPIA, '#fff3c8') : '');
}
function upAgain4() {
  const c = g('translate(2,0) scale(1.35)', candle(0, -2));
  return circ(22, -34, 46, 'url(#glowWarm)', 0, 'none') + g('translate(-4,48) scale(.44)', fineLines(person(TURNIP_FARMER, { face: { eyes: 'open', look: 1, brows: 'worried', mouth: 'frown' }, arms: { L: 'hip', R: 'hammer' }, held: { R: g('scale(1.5)', c) } }), 1));
}
// Pages 3 and 7, beside the words, polished: the farmer's night as a real
// count. His clock face again, and the night from nine to six, which fills it
// exactly: nine hours, each one marked off. The hours he is asleep are dark,
// with z's; the hours he is up again, chasing robbers with his candle, are
// candle-yellow. sleep: nine true or false, one for each hour from nine.
function dv4NightClock(title, seed, sleep, caption) {
  let s = vigSheet(title, seed, 30);
  const cx = 300, cy = 256, R = 156, r1 = 124, at = (h, d) => [cx + Math.sin(h / 6 * Math.PI) * d, cy - Math.cos(h / 6 * Math.PI) * d];
  const wedge = (h0, h1, fill) => { const a = at(h0, r1), b = at(h1, r1); return pth(`M${cx} ${cy} L${f(a[0])} ${f(a[1])} A${r1} ${r1} 0 ${h1 - h0 > 6 ? 1 : 0} 1 ${f(b[0])} ${f(b[1])}Z`, fill, 2.4, SEPIA); };
  const N = '#2c3f6b', C = '#f2c568';
  // the clock's face, as in the farmhouse
  s += circ(cx, cy, R, '#c9962e', 3, SEPIA) + circ(cx, cy, R - 10, '#f7edd3', 2.4, SEPIA);
  // the day, from six round to nine, plain, with the sun in it
  s += wedge(6, 9, '#fbeec4');
  // the nine hours of night, one wedge each, run together where they match
  let h = 9;
  while (h < 18) { let e = h + 1; while (e < 18 && sleep[e - 9] === sleep[h - 9]) e++; s += wedge(h, e, sleep[h - 9] ? N : C); h = e; }
  for (let k = 10; k < 18; k++) { const p = at(k, r1); s += ln(cx, cy, p[0], p[1], sleep[k - 9] && sleep[k - 10] ? '#7d8fb8' : SEPIA, sleep[k - 9] && sleep[k - 10] ? 1.6 : 2.4); }
  // the hours round the edge, with a tick for every one
  for (let i = 0; i < 12; i++) { const p = at(i, r1 + 4), q = at(i, r1 + 14); s += ln(p[0], p[1], q[0], q[1], SEPIA, 3.4); }
  for (const k of [12, 3, 6, 9]) { const p = at(k, r1 + 4); s += circ(p[0], p[1], 15, '#f7edd3', 0, 'none') + `<text x="${f(p[0])}" y="${f(p[1] + 9)}" font-family="Georgia,'Palatino Linotype',serif" font-size="26" fill="${SEPIA}" text-anchor="middle">${k}</text>`; }
  // what he is doing in each part of the night: up again first, so that
  // the sleeping ones are drawn over the candle's glow
  const r = rng(seed), runs = [];
  for (let h = 9; h < 18;) { let e = h + 1; while (e < 18 && sleep[e - 9] === sleep[h - 9]) e++; runs.push([h, e, sleep[h - 9]]); h = e; }
  for (const [h, e, z] of runs) if (!z) for (let k = h + 1; k < e; k += 2) { const p = at(k, 80); s += g(`translate(${f(p[0] - 4)},${f(p[1] - 6)}) scale(.7)`, upAgain4()); }
  for (const [h, e, z] of runs) if (z) {
    for (let k = h; k < e; k++) { const p = at(k + .2 + r() * .6, 112 - r() * 12); s += star4(p[0], p[1], 5 + r() * 2, '#ffe9a8', { 'stroke-width': .6 }); }
    if (e - h >= 3) for (let k = h + 1.5; k < e; k += 3) { const p = at(k, 78); s += g(`translate(${f(p[0])},${f(p[1] + 14)}) scale(.86)`, inBed4(true)); }
    else for (let k = h + .5; k < e; k++) { const p = at(k, 86); s += g(`translate(${f(p[0])},${f(p[1] + 4)}) scale(.5)`, head(TURNIP_FARMER, 0, 0, 26, { eyes: 'closed', brows: 'normal', mouth: 'smile' })) + note(p[0] + 12, p[1] - 14, 'z', 26).replace(SEPIA, '#fff3c8'); }
  }
  s += circ(cx, cy, 10, GOLD, 2.4, SEPIA);
  let rays = ''; for (let i = 0; i < 10; i++) rays += ln(Math.cos(i * Math.PI / 5) * 15, Math.sin(i * Math.PI / 5) * 15, Math.cos(i * Math.PI / 5) * 22, Math.sin(i * Math.PI / 5) * 22, '#d08a1e', 3);
  const sun = at(7.5, 76); s += g(`translate(${f(sun[0])},${f(sun[1])})`, rays + circ(0, 0, 12, '#f7c948', 2, SEPIA));
  // bedtime at nine, morning at six
  s += g('translate(82,214)', pth('M4 -20 A20 20 0 1 0 18 8 A16 16 0 1 1 4 -20Z', '#f2d060', 2.4, SEPIA)) + note(86, 268, 'bedtime', 25, 'middle') + pth('M118 258 Q132 258 140 256', 'none', 2.2, SEPIA);
  s += note(420, 436, 'morning', 25, 'middle') + pth('M372 428 Q340 426 318 412', 'none', 2.2, SEPIA, { 'stroke-dasharray': '4 5' });
  // how many hours of each
  const slept = sleep.filter(Boolean).length;
  s += rct(476, 132, 30, 30, N, 2.2, SEPIA, { rx: 5 }) + note(514, 156, slept === 9 ? 'all 9' : slept, 30) + note(476, 192, 'asleep', 24);
  if (slept < 9) s += rct(476, 262, 30, 30, C, 2.2, SEPIA, { rx: 5 }) + note(514, 286, 9 - slept, 30) + note(476, 322, 'awake', 24);
  return s + note(300, 474, caption, 24, 'middle');
}
function dv4Night3() {
  return dv4NightClock('The Farmer’s Night', 403, [true, false, false, true, false, false, true, false, false], 'Nine hours of night, but only three asleep.');
}

/* ---------- page 4 ---------- */

// The marks of a rumbling tummy, as in a comic: two wobbly lines either side.
// sides: which ones to draw (-1 left, 1 right).
function rumbleMarks4(w, col = INK, sides = [-1, 1]) {
  let s = '';
  for (const k of sides) for (const [dx, h] of [[0, 1], [9, .62]]) s += pth(`M${f(k * (w + dx))} ${f(-11 * h)} q${f(k * 5)} ${f(3.6 * h)} 0 ${f(7.3 * h)} t0 ${f(7.3 * h)} t0 ${f(7.3 * h)}`, 'none', 2.6, col);
  return s;
}
// The king's long shadow, crown and all, falling on the ground beside him.
function crownShadow4(x, y, dx, dy) {
  const P = (u, v) => `${f(x + dx * v + u)} ${f(y + dy * v)}`;
  return pth(`M${P(-160, 0)} C${P(-120, .3)} ${P(-84, .6)} ${P(-46, .72)} C${P(-64, .8)} ${P(-60, .9)} ${P(-46, .94)} L${P(-66, 1.15)} L${P(-30, 1.04)} L${P(0, 1.22)} L${P(30, 1.04)} L${P(66, 1.15)} L${P(46, .94)} C${P(60, .9)} ${P(64, .8)} ${P(46, .72)} C${P(84, .6)} ${P(130, .3)} ${P(170, 0)}Z`, 'rgba(44,30,70,.33)', 0, 'none');
}
// Page 4: “‘We only steal because we're hungry,’ grumbled the robbers.” Right
// down at their level: the two of them sitting back to back on an upturned
// basket, sulking, their tummies rumbling. They haven't looked round. The
// top of the picture cuts off the two people standing behind them, so that
// all we see is a royal robe, the hem of a crimson cape, and the shadow of a
// crown. Tap either one and his tummy rumbles; tap the pebble and the short
// one kicks it.
function p4Page4() {
  const look = FARM_LOOK.autumn;
  let s = morningSky('skyP4p4', 300) + circ(1120, 90, 300, 'url(#sunGlow)', 0, 'none', { opacity: .9 });
  s += bareMountain(640, 236, 1500, 330);
  s += pth('M-10 232 C300 222 800 236 1210 226 L1210 810 L-10 810Z', '#c9cfa0', 2, '#8f9668') + mist(340, 900, 250, 22, .6);
  s += farmHedge(-20, 1230, 372, 128, 441);
  s += pth('M-10 366 C300 356 800 372 1210 362 L1210 810 L-10 810Z', look.ground, 2.2, look.edge) + meadow(442, 0, 1200, 372, 440, 30, '#5f7a2c');
  // the patch, where they were caught
  s += pth('M-10 470 C260 452 520 468 760 458 C960 452 1100 466 1210 456 L1210 810 L-10 810Z', '#7a5030', 2.4, '#4f331c');
  s += pth('M-10 574 C300 562 800 578 1210 566 M-10 700 C300 690 800 706 1210 694', 'none', 2, '#5a3a20') + pth('M60 520 q36 -7 74 0 M1040 530 q36 -7 74 0 M560 506 q30 -6 60 0 M60 646 q40 -8 84 0 M1086 640 q36 -7 70 0 M980 744 q40 -8 80 0', 'none', 3, '#a87a4a');
  for (const [x, y, k, hole] of [[470, 540, 1.1, 1], [750, 548, 1.1, 1], [1160, 566, 1.25, 0], [60, 560, 1.2, 1]]) s += g(`translate(${x},${y}) scale(${k})`, fineLines(hole ? turnipHole() : turnipPlant(4400 + x), .9));
  // the two people behind them: only as far up as the picture goes
  s += crownShadow4(226, 488, -118, 226);
  s += pth('M812 486 L1126 486 C1060 560 980 640 900 690 C840 700 780 690 770 650 C790 590 800 540 812 486Z', 'rgba(44,30,70,.2)', 0, 'none');
  s += g('translate(236,498) scale(2.7)', fineLines(person(KING, { face: {}, arms: { L: 'down', R: 'down' } }), .55));
  s += g('translate(972,496) scale(2.78)', fineLines(person(PRINCE, { face: {}, arms: { L: 'down', R: 'down' } }), .54));
  // the basket, and the robbers back to back on top of it
  const K = 2.42, gy = 772, thin = .6, seat = 56;
  s += ell(600, gy, 420, 26, 'rgba(44,30,70,.22)', 0, 'none');
  s += g(`translate(604,${gy}) scale(${K})`, fineLines(bushel4(), .7));
  const tall = fineLines(sulker4(ROBBER_TALL_BARE, -1, seat, { face: { eyes: 'open', look: -1, lookDown: true, brows: 'cross', mouth: 'growl' }, arms: { L: 'fold4', R: 'fold4' }, over: foldedArms(ROBBER_TALL_BARE) }), thin);
  const short = fineLines(sulker4(ROBBER_SHORT_BARE, 1, seat, { face: { eyes: 'open', look: 1, lookDown: true, brows: 'cross', mouth: 'growl' }, arms: { L: 'tummy4', R: 'tummy4' }, farCls: 'kickleg44' }), thin);
  s += `<g data-tap="rumbleA44" data-px="300" data-py="330">${g(`translate(530,${gy}) rotate(-5) scale(${K})`, `${tall}<g class="tum4">${g('translate(0,-92) scale(1.25)', rumbleMarks4(61, INK, [-1]).replace(/width="2.6"/g, 'width="5"') + rumbleMarks4(61, '#ffe6a6', [-1]))}</g>`)}</g>`;
  s += `<g data-tap="rumbleB44" data-px="880" data-py="400">${g(`translate(704,${gy}) rotate(5) scale(${K})`, `${short}<g class="tum4">${g('translate(0,-84) scale(1.25)', rumbleMarks4(56, INK, [1]).replace(/width="2.6"/g, 'width="5"') + rumbleMarks4(56, '#ffe6a6', [1]))}</g>`)}</g>`;
  // what they had to give back
  s += g('translate(1070,716) rotate(78) scale(1.4)', fineLines(turnip(), .7)) + g('translate(1142,700) rotate(-74) scale(1.4)', fineLines(turnip(), .7)) + g('translate(1104,656) rotate(12) scale(1.4)', fineLines(turnip(), .7));
  // the pebble
  s += `<g data-tap="kick44" data-px="1040" data-py="690">${rct(946, 648, 164, 152, 'transparent', 0, 'none')}<g class="pebble44">${ell(1018, 772, 17, 12, '#a9a296', 2.2)}${pth('M1010 767 q6 -4 13 -2', 'none', 1.8, '#d6d0c4')}</g></g>`;
  return s;
}
// Arms that foldedArms() will cover, hands and all.
EXTRA_POSES.fold4 = ({ sx, sy, side, H }) => [[sx + side * H * .03, sy + H * .165], [side * H * .04, sy + H * .165]];
EXTRA_POSES.tummy4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [side * H * .06, sy + H * .2]];
function tapRumbleA44(c) {
  c.once(c.el, 'rumbling44', 1700);
  c.pop(232, 530, 'grrrumble…', 36);
}
function tapRumbleB44(c) {
  c.once(c.el, 'rumbling44', 1700);
  c.pop(980, 536, 'gurgle, gurgle!', 34);
}
function tapKick44(c) {
  if (c.pg.classList.contains('kicking44')) return;
  c.once(c.pg, 'kicking44', 2400);
  c.pop(1060, 660, 'hmph!', 32, 250);
}

// Page 4's second picture: no food, so they are hungry, so they steal; and
// what happens when there is food instead.
function cupboard4(full) {
  // 120 wide, 118 high, its middle at 0,0; the doors open
  let s = rct(-38, -56, 76, 112, '#6b4a2e', 2.4) + rct(-32, -50, 64, 100, full ? '#8a6440' : '#3d2a1b', 1.6);
  for (const y of [-18, 14]) s += rct(-32, y, 64, 5, '#a87a4a', 1.4);
  for (const k of [-1, 1]) s += pth(`M${k * 38} -56 L${k * 62} -48 L${k * 62} 60 L${k * 38} 56Z`, '#a87a4a', 2.2) + pth(`M${k * 43} -46 L${k * 57} -40 L${k * 57} 2 L${k * 43} 0Z M${k * 43} 8 L${k * 57} 10 L${k * 57} 50 L${k * 43} 47Z`, 'none', 1.4, SEPIA) + circ(k * 44, 4, 2, GOLD, .8);
  s += rct(-42, -62, 84, 8, '#8a5f36', 2);
  if (full) {
    s += pth('M-28 -18 C-30 -36 -4 -38 -4 -18Z', '#d9984a', 1.8) + pth('M-22 -30 l5 6 M-15 -32 l5 7', 'none', 1.6, '#8e5a22') + pth('M2 -18 L28 -18 L28 -34Z', '#f2cc55', 1.8) + circ(20, -23, 2, '#d8a933', .6) + circ(12, -21, 1.5, '#d8a933', .6);
    s += pth('M-29 14 C-29 -6 -11 -6 -11 14Z', '#c8632f', 1.8) + rct(-25, -4, 10, 4, '#efe3c6', 1.4) + pth('M-6 14 L-3 0 L25 0 L28 14Z', '#c98f4a', 1.8) + pth('M-5 1 q4 -8 8 0 q4 -8 8 0 q4 -8 8 0 q3 -6 6 0', '#e8bd70', 1.6);
    s += g('translate(-16,30) scale(.4)', turnip()) + g('translate(6,30) scale(.4)', turnip()) + circ(22, 42, 7, '#c8392f', 1.6);
  } else {
    // a cobweb, and one crumb
    s += pth('M-32 -50 L-10 -50 M-32 -50 L-32 -28 M-32 -50 L-14 -32 M-18 -50 Q-20 -38 -32 -36 M-25 -50 Q-26 -43 -32 -42', 'none', 1.2, '#cfc8b8') + circ(8, 47, 1.8, '#d9984a', .6);
  }
  return s;
}
// The pair of them from the waist up, with their tummies shown as round
// windows: empty and rumbling, or full of supper.
function tummies4(full) {
  const e = full ? { eyes: 'closed', brows: 'normal', mouth: 'smile' } : { eyes: 'down', brows: 'worried', mouth: 'frown' }, id = 'tm4' + (full ? 'f' : 'e');
  let s = `<clipPath id="${id}"><rect x="-74" y="-66" width="148" height="132"/></clipPath><g clip-path="url(#${id})">`;
  const who = (sp, x, k, dy, ty, r) => {
    let t = g(`translate(${x},${dy}) scale(${k})`, fineLines(person(sp, { face: e, arms: full ? { L: 'hip', R: 'hip' } : { L: 'down', R: 'down' } }), 1.1));
    t += circ(x, ty, r, full ? '#fbe3a4' : '#efe9dc', 2.2);
    if (full) t += g(`translate(${x},${ty}) scale(${r / 22})`, pth('M-15 4 C-16 -12 4 -13 4 4Z', '#d9984a', 1.6) + g('translate(9,-9) scale(.34)', turnip()) + pth('M-12 9 h24', 'none', 2.4, '#a87a4a'));
    else t += pth(`M${x - r * .5} ${ty - 2} q${f(r * .25)} -7 ${f(r * .5)} 0 t${f(r * .5)} 0 M${x - r * .32} ${ty + 7} q${f(r * .16)} -5 ${f(r * .32)} 0 t${f(r * .32)} 0`, 'none', 2, '#8a7a5a');
    return t;
  };
  s += who(ROBBER_TALL_BARE, -34, .56, 130, 22, 20) + who(ROBBER_SHORT_BARE, 36, .62, 106, 34, 21) + '</g>';
  if (!full) s += g('translate(-34,22) scale(.8)', rumbleMarks4(32, '#9e2b2f')) + g('translate(36,36) scale(.8)', rumbleMarks4(34, '#9e2b2f'));
  return s;
}
// The two of them, creeping through the turnips under the moon.
function nightRaid4() {
  let s = rct(-74, -66, 148, 132, '#2c3f6b', 0, 'none') + pth('M48 -54 A14 14 0 1 0 62 -34 A11 11 0 1 1 48 -54Z', '#f2d060', 1.4) + [[-54, -46, 6], [-6, -56, 5], [22, -34, 5]].map(([x, y, r]) => star4(x, y, r, '#ffe9a8', { 'stroke-width': .4 })).join('');
  s += pth('M-74 34 Q0 26 74 34 L74 66 L-74 66Z', '#5d3d22', 1.6, '#3a2414');
  const load = (sp, y, k) => g(`translate(0,${y})`, g(`translate(-14,0) rotate(-20) scale(${k})`, turnip()) + g(`translate(14,0) rotate(18) scale(${k})`, turnip()));
  s += g('translate(-24,50) scale(.33)', tiptoe(ROBBER_TALL_BARE, -1, { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, arms: { L: 'armful4', R: 'armful4' }, between: load(0, -212, .9) }));
  s += g('translate(30,54) scale(.36)', tiptoe(ROBBER_SHORT_BARE, -1, { face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, arms: { L: 'armful4', R: 'armful4' }, between: load(0, -126, .8) }));
  for (const x of [-62, 2, 62]) s += g(`translate(${x},64) scale(.5)`, turnipPlant(60 + x));
  return s;
}
function p4Vig4() {
  let s = vigSheet('Why They Steal', 404, 30);
  const X = [112, 300, 488], Y = [162, 352];
  const box = (x, y, inner, label, fill = '#fbf3df') => {
    const id = 'bx4' + x + y;
    return `<clipPath id="${id}"><rect x="${x - 74}" y="${y - 66}" width="148" height="132" rx="8"/></clipPath>` + rct(x - 74, y - 66, 148, 132, fill, 0, 'none', { rx: 8 }) + `<g clip-path="url(#${id})">${g(`translate(${x},${y})`, inner)}</g>` + rct(x - 74, y - 66, 148, 132, 'none', 2.4, SEPIA, { rx: 8 }) + note(x, y + 91, label, 25, 'middle');
  };
  const go = (x, y) => pth(`M${x - 17} ${y - 7} h16 v-10 l19 17 l-19 17 v-10 h-16Z`, '#c98a2f', 2, SEPIA);
  s += box(X[0], Y[0], cupboard4(false), 'no food') + box(X[1], Y[0], tummies4(false), 'hungry') + box(X[2], Y[0], nightRaid4(), 'stealing');
  s += box(X[0], Y[1], cupboard4(true), 'good food') + box(X[1], Y[1], tummies4(true), 'full up') + box(X[2], Y[1], `<g opacity=".42">${nightRaid4()}</g>`, 'no stealing');
  for (const y of Y) s += go(205, y) + go(393, y);
  const cross = 'M434 304 L542 400 M542 304 L434 400';
  s += pth(cross, 'none', 15, '#fbf3df') + pth(cross, 'none', 9, '#b3262c');
  return s;
}
