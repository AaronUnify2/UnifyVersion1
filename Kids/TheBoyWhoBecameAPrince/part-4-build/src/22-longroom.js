/* =====================================================================
   PART FOUR · the long room
   One room, always the same, for pages 20 to 31: from the left, the tall
   window with its long curtains; the stack of books nobody has opened; the
   old lord's portrait, hanging crooked; the long polished table; and the
   great fireplace, stone cold. Only the light and what is going on in it
   change. (Part Five comes back to it, in front of the portrait.)
   o.light: 'rain' (a grey, wet afternoon), 'clear' (the rain is over) or
   'gold' (the low evening sun pouring in); o.view: what is outside, drawn
   in the picture's own coordinates; o.behind: anything that stands between
   the table and the wall; o.noTable, o.noCoins, o.noBooks, o.noPortrait; o.portrait: options
   for lordPortrait; o.swing: how it hangs (-8, crooked).
   ===================================================================== */
const ROOM = { floor: 566, win: [116, 92, 300, 400], rail: 70, portrait: [640, 92, 168], table: [520, 1092, 520], hearth: [910, 1150], books: [452, 712] };

// Outside the long room: the mountain, bare halfway up, the woodlot gone to
// stumps, and the farmer's muddy field far below.
function roomView(light) {
  const gold = light === 'gold', rain = light === 'rain';
  let s = rct(60, 60, 420, 470, gold ? 'url(#skyGold)' : rain ? '#93a1ae' : 'url(#skyDay)', 0, 'none');
  if (!gold) for (const [x, y, w] of rain ? [[170, 130, 150], [330, 118, 170], [250, 160, 150]] : [[360, 150, 90]]) s += rain ? cloud(x, y, w).replace(/#fdfdfb/g, '#75838f').replace(/#8fa6c4/g, '#55626e').replace(/#b8c8dc/g, '#5f6d79') : cloud(x, y, w);
  s += northMountain(300, 404, 470, 250, CUTTING.later, { wash: true, track: true });
  s += pth('M40 400 C140 384 300 396 480 386 L480 560 L40 560Z', gold ? '#c2a95c' : '#a9a064', 2.4, '#6a6234');
  const q = rng(12);
  for (let i = 0; i < 26; i++) { const x = 100 + q() * 340, y = 410 + q() * 84, k = .5 + (y - 400) / 130; s += rct(x - 7 * k, y - 9 * k, 14 * k, 10 * k, '#7a5636', 1.4, '#4a2e18') + ell(x, y - 9 * k, 7 * k, 3 * k, '#e3c08a', 1.2, '#4a2e18'); }
  if (rain) { let d = ''; for (let i = 0; i < 46; i++) { const x = 90 + q() * 350, y = 80 + q() * 400; d += `M${f(x)} ${f(y)} l-5 20`; } s += pth(d, 'none', 1.8, 'rgba(225,238,248,.75)'); }
  return s;
}

let LR_USES = 0;
function longRoom(o = {}) {
  const light = o.light || 'rain', gold = light === 'gold', dim = light === 'rain', F = ROOM.floor, id = 'lr' + (++LR_USES);
  const [wx, wy, ww, wh] = ROOM.win;
  const wall = gold ? '#dcc190' : dim ? '#a2937f' : '#bfae8f', oak = gold ? '#8f6238' : dim ? '#65503f' : '#7a5a3d', oakD = gold ? '#6d4726' : dim ? '#493a2f' : '#5a412c';
  let s = rct(-200, -200, 1600, F + 200, wall, 0, 'none');
  // faded paper, with the old lord's owls on it, peeling in one corner
  for (let y = 100; y < 350; y += 62) for (let x = 20 + (y % 124 ? 46 : 0); x < 1200; x += 92) s += g(`translate(${x},${y}) scale(.9)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.8, gold ? '#b79555' : dim ? '#8a7b68' : '#a6946f', { opacity: .7 }));
  // oak panelling up to the height of a man's chest, and the skirting
  s += rct(-200, 374, 1600, F - 374, oak, 2.6) + rct(-200, 366, 1600, 12, oakD, 2.4) + rct(-200, F - 24, 1600, 26, oakD, 2.6);
  for (let x = 12; x < 1200; x += 88) s += rct(x, 396, 66, F - 440, 'none', 2.4, oakD) + rct(x + 7, 403, 52, F - 454, 'none', 1.4, 'rgba(0,0,0,.28)');
  // the ceiling beam
  s += rct(-200, -20, 1600, 58, oakD, 3) + ln(-200, 30, 1400, 30, 'rgba(0,0,0,.3)', 6);
  for (const x of [34, 560, 880, 1170]) s += pth(`M${x - 17} 36 L${x - 17} 64 Q${x - 17} 88 ${x} 92 Q${x + 17} 88 ${x + 17} 64 L${x + 17} 36Z`, oak, 2.6);
  // the floor: wide old boards, running away from us
  s += rct(-200, F, 1600, 800 - F + 200, gold ? '#b98548' : dim ? '#7f664c' : '#9b7750', 2.8);
  for (let i = -9; i <= 9; i++) s += ln(600 + i * 74, F, 600 + i * 152, 800, gold ? '#85592c' : '#5b4632', 2);
  const q = rng(3);
  for (let i = 0; i < 18; i++) { const k = Math.floor(q() * 18) - 9, t = q(), y = F + 14 + t * 200, xa = 600 + k * (74 + 78 * (y - F) / (800 - F)), xb = 600 + (k + 1) * (74 + 78 * (y - F) / (800 - F)); s += ln(xa, y, xb, y, gold ? '#85592c' : '#5b4632', 1.8); }
  // the evening sun: a soft beam, and the window lying across the floor
  if (gold) {
    const P = (u, v) => [430 + u * 330 + v * 150, F + 26 + v * 176];
    s += `<linearGradient id="${id}b" gradientUnits="userSpaceOnUse" x1="${wx + ww * .5}" y1="${wy + wh * .4}" x2="680" y2="${F + 120}"><stop offset="0" stop-color="#ffedb0" stop-opacity=".7"/><stop offset="1" stop-color="#ffedb0" stop-opacity=".1"/></linearGradient>`;
    s += pth(`M${wx} ${wy} L${wx + ww} ${wy} L${pt(P(1, 0))} L${pt(P(1, 1))} L${pt(P(0, 1))} L${wx} ${wy + wh}Z`, `url(#${id}b)`, 0, 'none');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const u0 = i / 3 + .02, u1 = (i + 1) / 3 - .02, v0 = j ? .4 : .02, v1 = j ? .98 : .34;
      s += pth(`M${pt(P(u0, v0))} L${pt(P(u1, v0))} L${pt(P(u1, v1))} L${pt(P(u0, v1))}Z`, 'rgba(255,240,178,.62)', 0, 'none');
    }
  }
  // ---- the window ----
  s += rct(wx - 22, wy - 22, ww + 44, wh + 44, MANOR.trim, 3) + `<clipPath id="${id}"><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></clipPath><g clip-path="url(#${id})">${o.view || roomView(light)}</g>`;
  s += rct(wx, wy, ww, wh, 'url(#leaded)', 0, 'none', { opacity: .16 }) + rct(wx, wy, ww, wh, 'none', 3);
  for (let i = 1; i < 3; i++) s += rct(wx + ww * i / 3 - 6, wy, 12, wh, MANOR.trim, 2.2);
  s += rct(wx, wy + wh * .34 - 6, ww, 12, MANOR.trim, 2.2) + rct(wx - 36, wy + wh + 14, ww + 72, 16, MANOR.trim, 2.6);
  // ---- the fireplace, cold, with a heap of ash and the ogre's rubbish ----
  const [hx, hx1] = ROOM.hearth, hm = (hx + hx1) / 2;
  s += rct(hx, 246, hx1 - hx, F - 246, '#b9ab93', 3) + rct(hx, 246, hx1 - hx, F - 246, 'url(#ashlar)', 0, 'none', { opacity: .55 }) + rct(hx - 18, 228, hx1 - hx + 36, 24, '#d3c7ad', 3);
  s += pth(`M${hx + 42} ${F} L${hx + 42} 380 Q${hx + 42} 330 ${hm} 326 Q${hx1 - 42} 330 ${hx1 - 42} 380 L${hx1 - 42} ${F}Z`, '#2a211c', 3) + pth(`M${hx + 60} ${F} Q${hm} ${F - 44} ${hx1 - 60} ${F}Z`, '#857d74', 2.4);
  s += g(`translate(${hm},286)`, owlBadge(0, 0, 1.7)) + pth(`M${hx + 52} 350 L${hx + 78} 336 M${hx + 46} 372 L${hx + 92} 336 M${hx + 48} 350 Q${hx + 62} 356 ${hx + 70} 342`, 'none', 1.3, 'rgba(235,235,230,.6)');
  s += rct(hx - 34, F - 4, hx1 - hx + 68, 22, '#a3967f', 2.8);
  // ---- the portrait ----
  const [px, py, pw] = ROOM.portrait;
  if (!o.noPortrait) s += `<g class="portrait">${g(`translate(${px},${py}) rotate(${o.swing === undefined ? -8 : o.swing})`, lordPortrait(pw, o.portrait || {}))}</g>`;
  // ---- the curtains: rail, rings, and two long falls of faded teal ----
  s += `<g class="curtains">${longCurtains(gold, dim)}</g>`;
  if (o.behind) s += o.behind;
  if (!o.noTable) s += longTable(o);
  if (!o.noBooks) s += g(`translate(${ROOM.books[0]},${ROOM.books[1]})`, unopenedBooks());
  // the light: grey and flat in the rain, pouring in across the floor later
  if (dim) s += rct(-200, -200, 1600, 1300, 'rgba(38,34,56,.2)', 0, 'none', { 'pointer-events': 'none' });
  return s;
}
function longCurtains(gold, dim) {
  const C = gold ? '#5e8f97' : dim ? '#43636c' : '#4f7c86', D = gold ? '#417078' : dim ? '#2f4b54' : '#386069', y = ROOM.rail, [wx, , ww] = ROOM.win;
  let s = `<g class="rail4">${ln(48, y, 486, y, INK, 13) + ln(48, y, 486, y, '#8a6038', 8.6) + circ(44, y, 10, GOLD, 2.4) + circ(490, y, 10, GOLD, 2.4)}</g>`;
  for (const [a, b, k] of [[58, 134, 1], [398, 476, -1]]) {
    const L = 590, waist = 400, m = k > 0 ? a : b, tie = m + k * 34;
    const x0 = k > 0 ? a : b, x1 = k > 0 ? b : a;
    let d = `M${x0} ${y + 8} L${x1} ${y + 8} C${x1 - k * 2} ${y + 130} ${tie + k * 22} ${waist - 70} ${tie} ${waist} C${tie + k * 14} ${waist + 60} ${tie + k * 22} ${L - 40} ${tie + k * 26} ${L}`;
    for (let i = 0; i < 3; i++) d += ` q${-k * 10} 9 ${-k * 20} 0`;
    s += `<g class="fall4">` + pth(d + ` L${x0} ${L} Z`, C, 3);
    for (const [u, v] of [[.28, .3], [.56, .56], [.82, .84]]) s += pth(`M${f(x0 + (x1 - x0) * u)} ${y + 12} C${f(x0 + (x1 - x0) * u)} ${y + 150} ${f(x0 + k * 34 * v)} ${waist - 70} ${f(x0 + k * 34 * v)} ${waist} C${f(x0 + k * 40 * v)} ${waist + 60} ${f(x0 + k * 56 * v)} ${L - 60} ${f(x0 + k * 58 * v)} ${L}`, 'none', 2.2, D);
    s += pth(`M${x0 - k * 3} ${waist - 9} Q${f(x0 + k * 18)} ${waist + 9} ${tie + k * 4} ${waist - 7} L${tie + k * 4} ${waist + 8} Q${f(x0 + k * 18)} ${waist + 23} ${x0 - k * 3} ${waist + 6}Z`, GOLD, 2.2) + '</g>';
    for (let i = 0; i < 4; i++) { const x = a + 8 + (b - a - 16) * i / 3; s += `<g class="ring4">${circ(x, y, 9.5, 'none', 5, INK) + circ(x, y, 9.5, 'none', 2.6, '#d9b25a')}</g>`; }
  }
  return s;
}
// A tall stack of the old lord's books, never opened since, with a letter
// to the king on top, never sent. Its foot at 0,0; o.n books.
function unopenedBooks(o = {}) {
  const r = rng(14), cols = ['#8e2f2a', '#2b4a8b', '#4f7d3a', '#b8862f', '#6b3f7e', '#2f6b6b'], n = o.n || 8;
  let s = ell(0, 2, 62, 8, 'rgba(30,20,10,.25)', 0, 'none'), y = 0;
  for (let i = 0; i < n; i++) {
    const w = 92 + r() * 22 - i * 1.5, h = 15 + r() * 8, dx = (r() - .5) * 14;
    s += rct(dx - w / 2, y - h, w, h, cols[i % 6], 2.2, INK, { rx: 2 }) + rct(dx + w / 2 - 12, y - h + 3, 10, h - 6, '#f4ecd6', 1) + rct(dx - w / 2 + 12, y - h + 2, 5, h - 4, GOLD, 0, 'none') + rct(dx - w / 2 + 24, y - h * .64, w * .36, 3, GOLD, 0, 'none');
    y -= h;
  }
  // dust, a cobweb, and the letter
  s += pth(`M-40 ${f(y)} q10 -5 20 0 q12 -6 24 0 q10 -4 20 0`, 'none', 2, 'rgba(240,238,230,.8)');
  if (!o.noLetter) s += g(`translate(6,${f(y - 5)}) rotate(-5)`, rct(-34, -9, 68, 12, '#fbf6e6', 2) + pth('M-34 -9 L0 -1 L34 -9', 'none', 1.5) + circ(2, -1, 6, '#b5342a', 1.6));
  return s;
}
// The long table, seen from the side, its top at y = ROOM.table[2].
function longTable(o = {}) {
  const [x0, x1, y] = ROOM.table, T = '#7d4d2c', D = '#56331c';
  let s = ell((x0 + x1) / 2, 752, (x1 - x0) * .56, 16, 'rgba(25,15,8,.3)', 0, 'none');
  for (const x of [x0 + 46, x1 - 46]) {
    s += pth(`M${x - 13} ${y + 34} L${x - 13} ${y + 62} Q${x - 34} ${y + 96} ${x - 15} ${y + 132} Q${x - 26} ${y + 166} ${x - 13} ${y + 196} L${x - 22} 748 L${x + 22} 748 L${x + 13} ${y + 196} Q${x + 26} ${y + 166} ${x + 15} ${y + 132} Q${x + 34} ${y + 96} ${x + 13} ${y + 62} L${x + 13} ${y + 34}Z`, T, 3);
    s += pth(`M${x - 17} ${y + 62} h34 M${x - 15} ${y + 132} h30 M${x - 13} ${y + 196} h26`, 'none', 3, D);
  }
  s += rct(x0 + 40, y + 200, x1 - x0 - 80, 14, T, 2.6);
  s += rct(x0 + 18, y + 14, x1 - x0 - 36, 30, D, 2.8) + pth(`M${x0 - 14} ${y} L${x1 + 14} ${y} L${x1 + 8} ${y + 18} L${x0 - 8} ${y + 18}Z`, '#95603a', 3) + ln(x0, y + 5, x1, y + 5, 'rgba(255,230,180,.4)', 3);
  if (!o.noCoins) s += tableCoins(o);
  return s;
}
// What is on it: coins in towers and drifts, and one candle.
function tableCoins(o = {}) {
  const [x0, x1, y] = ROOM.table, r = rng(6);
  let s = '';
  for (const [x, n, q, silver] of [[x0 + 30, 11, 15, 0], [x0 + 62, 15, 15, 1], [x0 + 95, 8, 15, 0], [x0 + 128, 5, 15, 1], [x1 - 40, 13, 15, 0], [x1 - 73, 17, 15, 0], [x1 - 106, 9, 15, 1], [x1 - 138, 6, 15, 0]]) s += coinStack(x, y + 5, n, q, !!silver);
  for (const [cx, w, n] of [[x0 + 196, 44, 20], [x1 - 196, 48, 24]]) for (let i = 0; i < n; i++) { const t = i / n, sp = w * (1 - t); s += coinTilt(cx + (r() - .5) * 2 * sp, y + 1 - t * 34 - r() * 4, 12, (r() - .5) * 60); }
  s += g(`translate(${x1 - 4},${y + 2})`, rct(-17, -7, 34, 7, GOLD, 2) + rct(-6, -46, 12, 40, '#f4ecd6', 2) + pth('M-6 -42 q-5 12 0 20 M6 -44 q5 8 1 18', 'none', 2.4, '#e2d6b4') + `<g class="flicker">${pth('M0 -46 C-9 -56 -3 -64 0 -74 C3 -64 9 -56 0 -46Z', '#ffcf5a', 1.8)}</g>` + circ(0, -60, 46, 'url(#glowWarm)', 0, 'none'));
  return s;
}
