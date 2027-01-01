/* =====================================================================
   PAGE 27 · the shrug
   “And when all the trees are gone?” asked Boots. The ogre just shrugged.
   The bare mountain in the window, the ogre in front of it with his hands
   turned up, and little Boots waiting for an answer. Tap the ogre, and it is
   the biggest shrug there ever was: up go his shoulders, past his ears, and
   up with them go the curtains, the pie tins, the carpet on the table and Boots.
   They all hang there. Then down it all comes, but for the last coin, which comes
   down a little later, on the end of his nose. Plink.
   ===================================================================== */
const OGRE_N27 = { x: 600, y: 934, k: 1.24 };
const NOSE_N27 = [600, 934 - 466 * 1.24];

// His coat and his arms, u of the way up (0 as he stands, 1 as high as they
// go). The rest of him stays where it is.
function shrug_N27(u) {
  const P = SELLER_PLUM, v = Math.max(0, u), up = 128 * u;
  let s = '';
  for (const k of [-1, 1]) {
    const C = (x, y, part) => `${f(k * x)} ${f(y - up * part)}`;
    s += pth(`M${C(66, -436, .5)} C${C(104, -434, .8)} ${C(140, -428, 1)} ${C(154, -404, 1)} C${C(206, -350, .7)} ${C(214, -270, .25)} ${C(190, -196, 0)} L${C(176, -168, 0)} C${C(150, -186, 0)} ${C(120, -232, 0)} ${C(112, -292, .1)} C${C(106, -350, .2)} ${C(80, -400, .3)} ${C(48, -418, .35)}Z`, P, 3);
    s += pth(`M${C(40, -432, .25)} L${C(78, -440, .55)} L${C(92, -384, .35)} L${C(62, -400, .2)}Z`, '#5c4569', 2.2);
    s += pth(`M${C(130, -318, .3)} l${k * 10} 6 M${C(134, -300, .3)} l${k * 10} 5 M${C(142, -280, .3)} l${k * 9} 4`, 'none', 1.8, '#cbb98f');
    s += ogreArmAt(k, 'open', [k * 142, -398 - up], [k * (222 + 26 * v), -262 - up * .8], [k * (296 + 8 * v), -352 - up * 1.02]);
  }
  return s;
}
// His face: as he was; with his eyebrows up as well; and looking at his nose.
function faces_N27() {
  let squint = ogreHead({ eyes: 'wide', mouth: 'small' });
  for (const k of [-1, 1]) squint = squint.replace(circ(k * 25, -26, 4, INK, 0, 'none') + circ(k * 25 + 1.8, -28, 1.6, '#fff', 0, 'none'), circ(k * 25 - k * 8, -19, 4.4, INK, 0, 'none') + circ(k * 25 - k * 8 + 1.4, -20.6, 1.4, '#fff', 0, 'none'));
  return `<g class="plainN27">${ogreHead({ eyes: 'smug', mouth: 'flat' })}</g><g class="bigN27" visibility="hidden">${ogreHead({ eyes: 'closed', mouth: 'flat' })}</g><g class="squintN27" visibility="hidden">${squint}</g>`;
}
const coin_N27 = () => circ(0, 0, 17, '#f0c94e', 2.6) + circ(0, 0, 11.5, 'none', 1.7, '#b8902e') + pth('M-6 -9 q7 -5 12 0', 'none', 2.2, '#fff3c0');

// The old lord's best carpet, which the ogre uses for a tablecloth. lift: how
// far it has gone up off the table.
function carpet_N27(lift) {
  const T = 676, y = T - lift, hem = T + 74 - lift * 1.5, edge = [];
  for (let i = 0; i <= 12; i++) { const x = 64 + i * 89.4, wave = lift ? Math.sin(i * 1.3) * lift * .09 : 0; edge.push([x, hem + wave]); }
  const top = `M92 ${f(y - 8)} Q600 ${f(y - 8 - lift * .28)} 1108 ${f(y - 8)}`;
  let s = pth(`${top} L1136 ${f(hem)} ${edge.slice().reverse().map(p => 'L' + pt(p)).join(' ')}Z`, '#9c2f35', 3);
  // its border and its pattern, and the fringe along the bottom
  const at = (i, u) => [edge[i][0] + (600 - edge[i][0]) * (1 - u) * .05, y + 4 + (edge[i][1] - y - 4) * u];
  for (const u of [.24, .8]) s += pth(edge.map((p, i) => `${i ? 'L' : 'M'}${pt(at(i, u))}`).join(' '), 'none', 5, '#e0b04a');
  for (let i = 0; i < 12; i++) { const a = at(i, .52), b = at(i + 1, .52), x = (a[0] + b[0]) / 2, c = (a[1] + b[1]) / 2, h = Math.abs(edge[i][1] - y) * .17; s += pth(`M${f(x - 22)} ${f(c)} L${f(x)} ${f(c - h)} L${f(x + 22)} ${f(c)} L${f(x)} ${f(c + h)}Z`, i % 2 ? '#2f5a7a' : '#e9d9a8', 2) + circ(x, c, 3.4, i % 2 ? '#e9d9a8' : '#9c2f35', 0, 'none'); }
  let d = '';
  for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) { const t = j / 5, x = edge[i][0] + (edge[i + 1][0] - edge[i][0]) * t, c = edge[i][1] + (edge[i + 1][1] - edge[i][1]) * t; d += `M${f(x + 6)} ${f(c)} l${f(lift * .04 * (j % 2 ? 1 : -1))} ${f(14)} `; }
  return s + pth(d, 'none', 3.4, '#ead9a6');
}

function fork_N27() {
  return pth('M-46 -3 L8 -2 L8 2 L-46 4 Q-52 0 -46 -3Z', '#b9c1c6', 2) + pth('M8 -3 C14 -10 20 -10 44 -9 M10 0 L46 0 M8 3 C14 10 20 10 44 9', 'none', 5.4, INK) + pth('M8 -3 C14 -10 20 -10 44 -9 M10 0 L46 0 M8 3 C14 10 20 10 44 9', 'none', 2.6, '#b9c1c6');
}

function p27_N27() {
  const W = { x: 300, y: 64, w: 600, h: 470 };
  let s = rct(-10, -10, 1220, 600, '#b3a286', 0, 'none');
  for (let y = 40; y < 420; y += 72) for (let x = 24 + (y % 144 ? 0 : 54); x < 1200; x += 108) s += g(`translate(${x},${y}) scale(1.05)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, '#9b8b68', { opacity: .6 }));
  s += rct(-10, 440, 1220, 400, '#735539', 3) + rct(-10, 430, 1220, 14, '#553c29', 2.6);
  for (let x = 14; x < 1200; x += 120) s += rct(x, 466, 92, 240, 'none', 2.6, '#553c29');
  // a little shelf on the wall, which the robin has found
  s += pth('M1112 270 L1132 302 L1152 270Z', '#553c29', 2.4) + rct(1090, 260, 84, 11, '#8a6038', 2.6);
  // the window and what is left of the mountain
  let v = `<linearGradient id="dullN27" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bccacd"/><stop offset=".7" stop-color="#ebe5cc"/></linearGradient>` + rct(W.x, W.y, W.w, W.h, 'url(#dullN27)', 0, 'none');
  for (const [x, y, w] of [[390, 130, 170], [820, 120, 200]]) v += cloud(x, y, w).replace(/#fdfdfb/g, '#d9dcd8').replace(/#8fa6c4/g, '#9aa5a8').replace(/#b8c8dc/g, '#b4bdbf');
  v += northMountain(600, 470, 690, 372, CUTTING.later, { wash: true });
  v += pth('M290 466 C420 452 760 452 910 464 L910 560 L290 560Z', '#8d6b45', 2.4, '#5f4527') + channels4([[[[420, 456], [440, 490], [410, 540]], 3, 9], [[[760, 456], [748, 486], [790, 540]], 3, 9]], {});
  s += rct(W.x - 24, W.y - 24, W.w + 48, W.h + 48, MANOR.trim, 3.2) + `<clipPath id="winN27"><rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}"/></clipPath><g clip-path="url(#winN27)">${v}</g>` + rct(W.x, W.y, W.w, W.h, 'none', 3);
  for (const x of [W.x + 150, W.x + 450]) s += rct(x - 6, W.y, 12, W.h, MANOR.trim, 2.4);
  // the curtains: each one hangs from the rail, and can fold up towards it
  s += ln(150, 26, 1050, 26, INK, 15) + ln(150, 26, 1050, 26, '#8a6038', 10) + circ(144, 26, 12, GOLD, 2.6) + circ(1056, 26, 12, GOLD, 2.6);
  for (const k of [-1, 1]) {
    const a = 600 + k * 430, b = 600 + k * 300;
    let c = pth(`M${a} 0 L${b} 0 C${b + k * 4} 164 ${b + k * 40} 304 ${b + k * 64} 384 C${b + k * 50} 484 ${b + k * 40} 564 ${b + k * 40} 644 L${a} 644Z`, '#4f7c86', 3.2);
    for (const t of [.25, .5, .75]) c += pth(`M${f(a + (b - a) * t)} 2 C${f(a + (b - a) * t)} 204 ${f(a - k * 60 * t)} 324 ${f(a - k * 62 * t)} 394 C${f(a - k * 66 * t)} 484 ${f(a - k * 80 * t)} 564 ${f(a - k * 84 * t)} 644`, 'none', 2.4, '#386069');
    c += pth(`M${a + k * 4} 372 Q${a - k * 34} 400 ${b + k * 58} 374 L${b + k * 58} 394 Q${a - k * 34} 420 ${a + k * 4} 394Z`, GOLD, 2.4);
    s += g('translate(0,36)', `<g class="curtainN27">${c}</g>`);
    for (let i = 0; i < 4; i++) s += circ(a - k * (12 + i * 34), 26, 11, 'none', 5.6, INK) + circ(a - k * (12 + i * 34), 26, 11, 'none', 3, '#d9b25a');
  }
  // the ogre: his front, then his coat and arms, then his head
  const whole = ogre({ noLegs: true }), coatAt = whole.indexOf(pth('M66 -436 C108 -430 140 -424 152 -404 C206 -350 214 -270 190 -196 L176 -168 C150 -186 120 -232 112 -292 C106 -350 80 -400 48 -418Z', SELLER_PLUM, 3)), leftCoat = whole.indexOf(pth('M-66 -436 C-108 -430 -140 -424 -152 -404 C-206 -350 -214 -270 -190 -196 L-176 -168 C-150 -186 -120 -232 -112 -292 C-106 -350 -80 -400 -48 -418Z', SELLER_PLUM, 3));
  const front = whole.slice(0, leftCoat > 0 ? leftCoat : coatAt);
  s += `<g data-tap="shrugN27" data-px="600" data-py="230">${g(`translate(${OGRE_N27.x},${OGRE_N27.y}) scale(${OGRE_N27.k})`, `${fineLines(front, .9)}<g class="coatN27">${fineLines(shrug_N27(0), .9)}</g><g class="faceN27" transform="translate(0,-470)">${fineLines(faces_N27(), .9)}</g>`)}</g>`;
  // the table, end to end, the carpet on it, and what is left of the pies:
  // towers of empty tins, and the very last coin
  s += rct(-10, 700, 1220, 120, '#56331c', 3) + pth('M-10 664 L1210 664 L1210 704 L-10 704Z', '#95603a', 3.2) + ln(-10, 672, 1210, 672, 'rgba(255,230,180,.45)', 4);
  s += `<g data-tap="shrugN27" data-hint="no"><g class="carpetN27">${carpet_N27(0)}</g></g>`;
  const T = 672;
  let heap = '', j = 0;
  const loose = (x, high, turn, svg) => g(`translate(${f(x)},${T})`, `<g class="tinN27" data-h="${high}" data-r="${turn}">${svg}</g>`);
  // each tower in two parts, so that it comes apart in the air
  for (const [x, n] of [[56, 15], [158, 10], [1144, 17], [1042, 11]]) {
    const half = Math.ceil(n / 2), far = x < 100 || x > 1100;
    heap += loose(x, far ? (x < 100 ? 96 : 50) : 16, j % 2 ? 7 : -7, tins_N26b(half, x)) + loose(x, far ? (x < 100 ? 176 : 100) : 74, j++ % 2 ? -12 : 12, g(`translate(0,${-half * 8})`, tins_N26b(n - half, x + 2)));
  }
  // four more with a fork on top, and crumbs
  heap += loose(940, 70, 9, tins_N26b(4, 5)) + loose(940, 150, 50, g('translate(2,-46) rotate(-10)', fork_N27()));
  heap += loose(372, 120, 30, crumbs_N26b([[-34, 2, 7], [26, 2, 6], [2, 1, 5]])) + loose(856, 120, -26, crumbs_N26b([[-26, 2, 6], [10, 2, 7], [34, 1, 5]]));
  s += `<g data-tap="tinsN27" data-px="150" data-py="560">${rct(0, 540, 430, 140, 'transparent', 0, 'none')}${rct(880, 540, 320, 140, 'transparent', 0, 'none')}${heap}${loose(276, 110, -16, `<g class="spinN27">${tin_N26b()}</g>`)}</g>`;
  s += `<g data-tap="coinN27" data-px="780" data-py="648">${g('translate(780,655)', rct(-34, -34, 68, 62, 'transparent', 0, 'none') + `<g class="lateN27">${coin_N27()}</g>`)}</g>`;
  // Boots, waiting
  return s + `<g data-tap="wellN27" data-px="600" data-py="530">${g('translate(600,836) scale(2)', `<g class="bootsN27">${fineLines(bootsBehind4(), .8)}</g>`)}</g>`;
}

/* ---------- making it move ---------- */
const SHRUG_N27 = { up: .2, top: .62, drop: 2.15, down: 2.42, coin: 2.55, plink: 3.2, slip: 4.15, end: 4.95 };
// How far up everything is, t seconds in: a little dip first, then up with a
// bounce, hanging there (wobbling), and down with a bump.
function height_N27(t, late = 0) {
  const e = ease_N24, T = SHRUG_N27, a = t - late;
  if (a < T.up) return -.09 * Math.sin(Math.PI * Math.max(0, a) / T.up);
  if (a < T.drop) { const b = a - T.top; return e(a, T.up, T.top) + (b > 0 ? .05 * Math.exp(-2 * b) * Math.sin(b * 12) + .02 * Math.sin(b * 5) : .1 * Math.sin(Math.PI * e(a, T.top - .2, T.top))); }
  const d = (a - T.drop) / (T.down - T.drop);
  if (d < 1) return 1 - d * d;
  const b = a - T.down;
  return b < .22 ? .12 * Math.sin(Math.PI * b / .22) : b < .34 ? .035 * Math.sin(Math.PI * (b - .22) / .12) : 0;
}
function pose_N27(pg, t) {
  const q = c => pg.querySelector(`.${c}N27`), T = SHRUG_N27, e = ease_N24, h = height_N27(t);
  if (!q('coat')) return;
  const tr = (el, v) => { if (v) el.setAttribute('transform', v); else el.removeAttribute('transform'); };
  const now = f(h * 200);
  if (q('coat').dataset.now !== String(now)) { q('coat').dataset.now = now; q('coat').innerHTML = fineLines(shrug_N27(h), .9); }
  const plinked = t > T.plink && t < T.slip + .25, look = t > T.down + .1 && t < T.slip + .5;
  q('face').setAttribute('transform', `translate(0,${f(-470 + 13 * h + (plinked ? 7 * Math.exp(-7 * (t - T.plink)) * Math.cos((t - T.plink) * 26) : 0))})`);
  for (const [c, on] of [['plain', !look && !(t > T.up + .1 && t < T.drop)], ['big', t > T.up + .1 && t < T.drop], ['squint', look]]) q(c).setAttribute('visibility', on ? 'visible' : 'hidden');
  // the curtains fold up to the rail; the carpet and everything on it goes up
  pg.querySelectorAll('.curtainN27').forEach((el, i) => { const u = height_N27(t, i * .05); tr(el, u ? `scale(1,${f((1 - .56 * u) * 1000) / 1000})` : ''); });
  const lift = Math.max(0, 84 * height_N27(t, .05));
  if (q('carpet').dataset.now !== String(f(lift))) { q('carpet').dataset.now = f(lift); q('carpet').innerHTML = carpet_N27(lift); }
  pg.querySelectorAll('.tinN27').forEach((el, i) => { const late = .04 + (i % 5) * .025, u = Math.max(0, height_N27(t, late)); tr(el, u ? `translate(0,${f(-u * (84 + +el.dataset.h))}) rotate(${f(u * +el.dataset.r + (u > .5 ? 2.5 * Math.sin(t * 5 + i) : 0))})` : ''); });
  const b = Math.max(0, height_N27(t, .06));
  tr(q('boots'), b ? `translate(0,${f(-b * 52)}) rotate(${f(b * 7 * Math.sin(t * 4))} 0 -60)` : '');
  // and the one that is late: over the top, on to his nose, and off again
  const el = q('late'), from = [0, 0], air = [NOSE_N27[0] + 60 - 780, 84 - 655], nose = [NOSE_N27[0] - 780, NOSE_N27[1] - 20 - 655];
  let p = from, turn = 0;
  if (t > T.up && t < T.slip + .7) {
    if (t < T.coin) { const u = e(t, T.up, T.top + .25); p = [air[0] * u, air[1] * u + 6 * Math.sin(t * 5)]; turn = 300 * u; }
    else if (t < T.plink) { const u = Math.min(1, (t - T.coin) / (T.plink - T.coin)); p = [air[0] + (nose[0] - air[0]) * u, air[1] + (nose[1] - air[1]) * u * u]; turn = 300 + 60 * u; }
    else if (t < T.slip) { const a = t - T.plink; p = [nose[0], nose[1] - 30 * Math.exp(-5 * a) * Math.abs(Math.sin(a * 10))]; turn = 360 + 12 * Math.sin(a * 9) * Math.min(1, a); }
    else { const u = Math.min(1, (t - T.slip) / .6); p = [nose[0] * (1 - u), nose[1] * (1 - u) * (1 - u) - (u < 1 ? 150 * u * (1 - u) : 0)]; p[1] = nose[1] + (0 - nose[1]) * u * u - 90 * Math.sin(Math.PI * u) * (1 - u); turn = 360 + 360 * u; }
  }
  tr(el, p[0] || p[1] ? `translate(${f(p[0])},${f(p[1])}) rotate(${f(turn)})` : '');
}
function tapShrug_N27(c) {
  const pg = c.pg, T = SHRUG_N27, say = (x, y, w, size, s) => c.pop(x, y, w, size, s * 1000);
  if (pg.playing_N24) return;
  play_N24(pg, T.end, t => pose_N27(pg, t), () => pose_N27(pg, 0), T.top + .5);
  if (reduceMotion.matches) return;
  quick_N24(c, 450, 170, '…', 120, T.top + .1, 1500);
  c.later(() => c.sparks(190, 640, 12, ['#dca04a', '#f0cf96', '#c5822f'], 150, 2), T.down * 1000);
  c.later(() => c.sparks(1000, 640, 12, ['#dca04a', '#f0cf96', '#c5822f'], 150, 2), T.down * 1000);
  say(106, 400, 'clatter!', 44, T.down); say(1106, 420, 'crash!', 50, T.down + .08);
  say(800, 262, 'plink.', 52, T.plink);
}
// A tin jumps up, comes down on its edge, and goes round and round and round,
// lower and faster, as they do; and stops.
const SPIN_N27 = { land: .5, end: 4 };
function poseSpin_N27(pg, t) {
  const el = pg.querySelector('.spinN27'), S = SPIN_N27;
  if (!el) return;
  pg.querySelectorAll('.tinN27').forEach((q, i) => { const a = t > 0 && t < .6 ? 2.4 * Math.sin(t * 46 + i) * (1 - t / .6) : 0; if (a) q.setAttribute('transform', `rotate(${f(a)})`); else q.removeAttribute('transform'); });
  if (t <= 0 || t >= S.end - .15) { el.removeAttribute('transform'); return; }
  if (t < S.land) { const u = t / S.land; el.setAttribute('transform', `translate(0,${f(-150 * 4 * u * (1 - u))}) rotate(${f(360 * u)})`); return; }
  // tip: how far it leans over; turn: how far round it has gone
  const u = (t - S.land) / (S.end - .15 - S.land), tip = 32 * Math.pow(1 - u, .8), turn = 15 * u + 34 * u * u;
  el.setAttribute('transform', `translate(${f(16 * Math.sin(u * 9) * (1 - u))},${f(-36 * Math.sin(Math.abs(tip * Math.cos(turn)) * Math.PI / 180))}) rotate(${f(tip * Math.cos(turn))})`);
}
function tapTins_N27(c) {
  const pg = c.pg;
  if (pg.playing_N24) return;
  if (reduceMotion.matches) { c.pop(276, 560, 'rattle!', 50); return; }
  play_N24(pg, SPIN_N27.end, t => poseSpin_N27(pg, t), () => poseSpin_N27(pg, 0));
  quick_N24(c, 104, 500, 'rattle!', 50, .05, 700);
  quick_N24(c, 290, 600, 'round…', 44, .7, 900); quick_N24(c, 290, 600, 'and round…', 44, 1.55, 900); quick_N24(c, 290, 600, 'and round and round…', 40, 2.4, 1300);
  quick_N24(c, 290, 600, 'clonk.', 54, 3.84, 1100);
}
// The very last coin. It hops up, spins on its edge, and there it is again.
function tapCoin_N27(c) {
  const pg = c.pg, el = pg.querySelector('.lateN27');
  if (pg.playing_N24) return;
  c.pop(800, 590, 'the last one!', 46);
  if (reduceMotion.matches) return;
  play_N24(pg, 1.9, t => { const u = t / 1.9; el.setAttribute('transform', `translate(0,${f(-40 * Math.max(0, Math.sin(Math.PI * Math.min(1, t / .45))))}) scale(${f(Math.cos(Math.PI * 6 * u * (2 - u)) * 1000) / 1000},1)`); }, () => el.removeAttribute('transform'));
}
function tapWell_N27(c) { if (!c.pg.playing_N24) tapWait426(c); }
const NOTE_N27 = 'The ogre behind the long table, spread with the old lord’s best carpet and piled with empty pie tins, his hands turned up; there is exactly one coin left; behind him in the window the bare mountain and the muddy fields; and in front of him Boots, seen from behind, waiting for an answer. Tap the ogre and it is the biggest shrug there ever was: his shoulders go up past his ears, and the curtains, the pie tins, the carpet and Boots all go up too, and hang there. Then everything comes down with a clatter, except the very last coin, which comes down late, plink, on the end of his nose; he squints at it until it slides off. Tap the tins and they rattle, and one goes round and round and round, and stops; tap the last coin and it spins; tap Boots and he says “well?” Beside it, soil is slow: under trees, a finger’s depth of topsoil takes hundreds of years to make, and on bare ground one storm washes it into the river.';
