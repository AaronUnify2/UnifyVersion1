/* =====================================================================
   PART SIX, new pages (30 December 2026)
   PAGES 5 TO 7: THE PRINCESS BAKES
   The manor kitchen: baking day (page 5), the slow rise (page 6), and
   everyone round the fire at dusk with the warm bread (page 7).
   ===================================================================== */

/* ---------- the manor kitchen ----------
   The same room in Part Six and Part Seven (40-kitchen.js here,
   42-kitchen.js in Part Seven hold the same drawing under their own names): the
   brick bread oven on the left, the dresser of blue and white plates, the
   window of four lights on the right, looking at the mountain, and the big
   scrubbed table (kitchenTableBake6), drawn separately so that people can
   stand behind it. */

const WINBake6 = [790, 74, 360, 276];   // the window's opening: x, y, w, h

// A blue and white plate, its middle at (x, y).
function plateBake6(x, y, r) {
  let s = circ(x, y, r, '#fbf8ee', 2.2) + circ(x, y, r * .82, 'none', r * .14, '#3f68b0') + circ(x, y, r * .6, 'none', 1.2, '#7f9fd0');
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4 - Math.PI / 2; s += circ(x + Math.cos(a) * r * .22, y + Math.sin(a) * r * .22, r * .13, '#3f68b0', 0, 'none'); }
  return s + circ(x, y, r * .1, '#f0c84a', 0, 'none') + pth(`M${f(x - r * .66)} ${f(y - r * .5)} Q${f(x - r * .4)} ${f(y - r * .8)} ${f(x)} ${f(y - r * .84)}`, 'none', 2, 'rgba(255,255,255,.8)');
}

// Bricks in a box: every other row set over by half, a few of them darker.
function bricksBake6(x, y, w, h, seed) {
  const r = rng(seed), bw = 44, bh = 22;
  let a = '', b = '', lines = '';
  for (let j = 0, yy = y; yy < y + h; yy += bh, j++) {
    lines += `M${f(x)} ${f(yy)}H${f(x + w)}`;
    for (let xx = x - (j % 2 ? bw / 2 : 0); xx < x + w; xx += bw) {
      const x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw), y1 = Math.min(y + h, yy + bh), q = r();
      if (xx > x) lines += `M${f(xx)} ${f(yy)}V${f(y1)}`;
      const box = `M${f(x0)} ${f(yy)}H${f(x1)}V${f(y1)}H${f(x0)}Z`;
      if (q < .2) a += box; else if (q > .78) b += box;
    }
  }
  return rct(x, y, w, h, '#c0714a', 0, 'none') + pth(a, '#a95b3a', 0, 'none') + pth(b, '#d08a60', 0, 'none') + pth(lines, 'none', 1.8, '#8a4c32');
}

// The bread oven: a brick chimney breast with an arched mouth, a fire at
// the back of it, a stone shelf, and the wood store underneath.
function ovenBake6(o = {}) {
  let s = bricksBake6(-10, 30, 300, 616, 61) + ln(290, 30, 290, 646, INK, 3);
  s += pth('M250 30 H290 V646 H262 Z', 'rgba(70,25,10,.16)', 0, 'none');
  // the mouth, with a ring of bricks set on edge round it
  const mouth = 'M48 452 V382 C48 286 232 286 232 382 V452Z';
  s += pth('M22 452 V380 C22 252 258 252 258 380 V452Z', '#a5563a', 2.6);
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + i * Math.PI / 14, c = Math.cos(a), n = Math.sin(a);
    s += ln(140 + c * 92, 380 + n * 71, 140 + c * 118, 380 + n * 96, '#6e3322', 1.8);
  }
  for (const y of [404, 428]) s += ln(22, y, 48, y, '#6e3322', 1.8) + ln(232, y, 258, y, '#6e3322', 1.8);
  s += pth(mouth, '#3a160c', 2.6);
  s += `<clipPath id="ovBake6"><path d="${mouth}"/></clipPath><g clip-path="url(#ovBake6)">`;
  s += ell(140, 440, 120, 100, '#7a2a12', 0, 'none') + ell(140, 448, 92, 72, '#b8461a', 0, 'none') + ell(140, 456, 64, 48, '#e8842a', 0, 'none');
  for (const [x, h, d] of [[78, 62, 0], [104, 84, .4], [178, 78, .7], [204, 56, .2]]) {
    s += `<g class="flicker" style="animation-delay:${d}s">${pth(`M${x - 16} 450 C${x - 20} ${450 - h * .5} ${x - 3} ${450 - h * .65} ${x} ${450 - h} C${x + 6} ${450 - h * .65} ${x + 20} ${450 - h * .5} ${x + 16} 450Z`, '#f49a34', 1.4, '#b5441a')}${pth(`M${x - 8} 450 C${x - 9} ${450 - h * .3} ${x} ${450 - h * .45} ${x} ${450 - h * .62} C${x + 3} ${450 - h * .4} ${x + 9} ${450 - h * .3} ${x + 8} 450Z`, '#ffdc62', 0, 'none')}</g>`;
  }
  s += o.inside || '';
  s += '</g>' + pth(mouth, 'none', 2.6);
  // the stone shelf
  s += rct(-10, 452, 318, 26, '#cdbf9f', 2.6, INK, { rx: 3 }) + ln(-6, 460, 300, 460, 'rgba(255,255,255,.55)', 3) + ln(96, 454, 92, 476, '#93866a', 1.6) + ln(206, 454, 209, 476, '#93866a', 1.6);
  // the wood store
  s += pth('M40 646 V560 C40 508 240 508 240 560 V646Z', '#3c2418', 2.6);
  for (const [x, y, r] of [[68, 628, 17], [104, 629, 18], [141, 627, 17], [178, 629, 18], [214, 628, 17], [86, 598, 16], [122, 597, 17], [160, 597, 17], [196, 599, 16], [106, 568, 15], [142, 566, 16], [176, 570, 15]])
    s += circ(x, y, r, '#8a5a34', 2) + circ(x, y, r * .76, '#e0b478', 1.2, '#8a5a34') + circ(x, y, r * .4, 'none', 1.2, '#b0804a');
  return s + ell(140, 420, 250, 230, 'url(#glowWarm)', 0, 'none', { opacity: .5 });
}

// The dresser: three shelves of plates standing up, cups on hooks.
function dresserBake6() {
  let s = rct(330, 142, 232, 500, '#8a5f3a', 2.8) + rct(344, 156, 204, 250, '#6a4528', 2);
  for (const x of [385, 426, 467, 508]) s += ln(x, 158, x, 404, 'rgba(40,20,8,.35)', 1.6);
  s += pth('M322 142 H570 L560 124 H332Z', '#9c6e46', 2.6);
  [232, 318, 404].forEach((y, j) => {
    for (let i = 0; i < 4; i++) {
      if (j === 1 && i === 2) { s += pth(`M${444 + 18} ${y} q-14 -4 -13 -26 q1 -14 8 -20 l-3 -12 h30 l-3 12 q8 6 8 20 q1 22 -13 26Z`, '#fbf8ee', 2.2) + pth(`M${451} ${y - 26} h36`, 'none', 5, '#3f68b0') + pth(`M489 ${y - 44} q16 4 0 24`, 'none', 4, '#3f68b0'); continue; }
      s += plateBake6(371 + i * 50, y - 25, 23.5);
    }
    s += rct(340, y, 212, 9, '#a87a4e', 2);
  });
  // the cupboard below
  s += rct(322, 412, 248, 16, '#a87a4e', 2.6);
  for (const x of [334, 450]) s += rct(x, 438, 108, 190, '#9c6e46', 2.2) + rct(x + 13, 452, 82, 160, '#8a5f3a', 1.8);
  return s + circ(436, 530, 5, GOLD, 1.6) + circ(456, 530, 5, GOLD, 1.6);
}

// What the window looks out on: the sky, the mountain at a stage (see
// mountain6), and the manor's own green lawn.
function kitchenViewBake6(o = {}) {
  const [x, y, w, h] = WINBake6, sky = o.sky || ['#8fc0e6', '#dcecf4'];
  let s = `<linearGradient id="skyBake6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>`;
  s += rct(x, y, w, h, 'url(#skyBake6)', 0, 'none') + (o.behind || '');
  s += mountain6(o.stage || 'hay', { season: o.season, noTrack: false, cx: x + w * .625, by: y + h * .82, w: 500 });
  s += pth(`M${x - 5} ${y + h * .77} Q${x + w * .4} ${y + h * .74} ${x + w + 5} ${y + h * .79} V${y + h + 5} H${x - 5}Z`, o.lawn || '#a9b765', 1.8, '#5d6b34');
  return s + (o.front || '');
}

// The room. o.view: options for kitchenViewBake6 (or o.viewArt, a drawing of
// its own); o.sill: things on the window sill; o.winTap: the name of the
// tap, if the window has one.
function kitchenBake6(o = {}) {
  const [x, y, w, h] = WINBake6;
  let s = rct(-10, -10, 1220, 660, '#f0dfb8', 0, 'none');
  // the limewashed wall, rubbed thin here and there
  const r = rng(77);
  for (let i = 0; i < 16; i++) { const px = 300 + r() * 880, py = 60 + r() * 540; s += pth(`M${f(px)} ${f(py)} q${f(12 + r() * 14)} ${f(-6 + r() * 4)} ${f(30 + r() * 26)} ${f(r() * 5)}`, 'none', 2, 'rgba(150,110,60,.28)', { 'stroke-linecap': 'round' }); }
  s += ovenBake6(o) + dresserBake6();
  // the window in its deep reveal
  let win = `<clipPath id="winBake6"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
  win += rct(x - 22, y - 20, w + 44, h + 24, '#e0caa0', 2.6);
  win += `<g clip-path="url(#winBake6)">${o.viewArt || kitchenViewBake6(o.view)}</g>` + rct(x, y, w, h, 'none', 3);
  let bars = '';
  for (let i = 1; i < 4; i++) bars += rct(x + i * w / 4 - 5, y, 10, h, '#8a5f3a', 2);
  bars += rct(x - 8, y - 8, w + 16, 12, '#8a5f3a', 2.2) + rct(x - 8, y, 11, h, '#8a5f3a', 2.2) + rct(x + w - 3, y, 11, h, '#8a5f3a', 2.2);
  win += g('', bars, { 'pointer-events': 'none' });
  s += o.winTap ? `<g data-tap="${o.winTap}" data-px="970" data-py="120">${win}</g>` : win;
  s += rct(x - 34, y + h, w + 68, 22, '#cfae7c', 2.6, INK, { rx: 2 }) + ln(x - 28, y + h + 6, x + w + 28, y + h + 6, 'rgba(255,255,255,.5)', 2.4);
  s += o.sill || '';
  // the beam, with herbs, onions and copper pans hanging from it
  s += timber(-10, -10, 1220, 42, '#7a5232');
  for (const px of [318, 742]) s += pth(`M${px - 17} 32 h34 v14 l-8 8 h-18 l-8 -8Z`, '#6a4528', 2.4);
  s += herbsBake6(612, 32, '#6f9440', 3) + onionsBake6(668, 32) + panBake6(716, 60, 21);
  // the flagged floor
  s += rct(-10, 644, 1220, 170, '#c9b592', 0, 'none') + ln(-10, 644, 1210, 644, INK, 2.6);
  let d = '';
  for (const yy of [676, 724]) d += `M-10 ${yy}H1210`;
  for (let i = -4; i < 18; i++) d += `M${i * 96} 644L${600 + (i * 96 - 600) * 1.06} 676M${600 + (i * 96 + 48 - 600) * 1.06} 676L${600 + (i * 96 + 48 - 600) * 1.15} 724M${600 + (i * 96 - 600) * 1.15} 724L${600 + (i * 96 - 600) * 1.3} 800`;
  s += pth(d, 'none', 2, '#96825e');
  return s;
}
// A bunch of herbs hung upside down.
function herbsBake6(x, y, col, seed) {
  const r = rng(seed);
  let s = ln(x, y, x, y + 20, '#8a6a3c', 2.4);
  for (let i = 0; i < 7; i++) {
    const a = (i - 3) * .17, L = 60 + r() * 16, ex = x + Math.sin(a) * L, ey = y + 20 + Math.cos(a) * L;
    s += ln(x, y + 18, ex, ey, '#4e6a2c', 2);
    for (let t = .35; t < 1.05; t += .16) s += [-1, 1].map(k => { const lx = x + (ex - x) * t, ly = y + 20 + (ey - y - 20) * t; return pth(`M${f(lx)} ${f(ly)} q${k * 9} -1 ${k * 8} 11 q${-k * 7} -2 ${-k * 8} -11Z`, col, 1, '#4e6a2c'); }).join('');
  }
  return s + rct(x - 6, y + 19, 12, 7, '#c9a46a', 1.4);
}
// A plait of onions.
function onionsBake6(x, y) {
  let s = ln(x, y, x, y + 86, '#c9a46a', 6);
  for (const [dx, dy, c] of [[-10, 26, 0], [10, 32, 1], [-11, 48, 1], [11, 55, 0], [-8, 71, 0], [9, 79, 1], [0, 94, 0]]) s += circ(x + dx, y + dy, 12, c ? '#b8562e' : '#d8913c', 2) + pth(`M${x + dx - 3} ${y + dy - 9} q-6 9 0 18 M${x + dx + 3} ${y + dy - 9} q5 9 0 18`, 'none', 1, 'rgba(90,40,10,.5)');
  return s;
}
// A copper pan, seen from underneath, on its hook.
function panBake6(x, y, r) {
  return ln(x, y - 28, x, y, INK, 7) + ln(x, y - 28, x, y, '#6a5a4c', 3.6) + circ(x, y + r, r, '#d08048', 2.4) + circ(x, y + r, r * .74, '#e09a62', 1.2, '#a55a2c') + pth(`M${x - r * .5} ${y + r * .7} q${r * .2} ${-r * .4} ${r * .6} ${-r * .42}`, 'none', 2.6, 'rgba(255,255,255,.7)');
}

// The big scrubbed table: its far edge at y 548 (people stand behind it),
// its near edge at 618. o.x0, o.x1: its near corners; o.on: things on it.
function kitchenTableBake6(o = {}) {
  const x0 = o.x0 || 322, x1 = o.x1 || 1110, r = rng(8);
  let s = ell((x0 + x1) / 2, 792, (x1 - x0) * .52, 12, 'rgba(60,35,15,.22)', 0, 'none');
  for (const x of [x0 + 26, x1 - 62]) s += pth(`M${x} 660 h36 l-3 134 h-30Z`, '#a87a4a', 2.6) + pth(`M${x + 24} 662 h12 l-3 132 h-8Z`, 'rgba(60,30,10,.2)', 0, 'none');
  s += rct(x0 + 58, 748, x1 - x0 - 116, 16, '#9a6e42', 2.4) + rct(x0 + 18, 640, x1 - x0 - 36, 34, '#b98a58', 2.6);
  s += rct(x0 + (x1 - x0) * .36, 640, (x1 - x0) * .28, 34, '#c4955f', 2.2) + circ((x0 + x1) / 2, 657, 6, '#6a4528', 2);
  s += pth(`M${x0 + 28} 548 H${x1 - 28} L${x1} 618 H${x0}Z`, '#ead3a4', 2.6);
  for (const t of [.34, .68]) s += ln(x0 + 28 * (1 - t), 548 + 70 * t, x1 - 28 * (1 - t), 548 + 70 * t, '#c0a06c', 1.8);
  for (let i = 0; i < 22; i++) { const px = x0 + 40 + r() * (x1 - x0 - 150), py = 554 + r() * 60; s += ln(px, py, px + 20 + r() * 50, py, 'rgba(170,130,80,.4)', 1.2); }
  s += rct(x0 - 3, 618, x1 - x0 + 6, 22, '#d9bb84', 2.6, INK, { rx: 3 });
  return s + (o.on || '');
}
// Flour spilled on the table, a soft drift with a dusty edge.
function flourBake6(x, y, w, seed) {
  const r = rng(seed);
  let s = ell(x, y, w, w * .13, 'rgba(255,253,245,.9)', 0, 'none') + ell(x + w * .3, y + w * .05, w * .8, w * .1, 'rgba(255,253,245,.7)', 0, 'none');
  for (let i = 0; i < 24; i++) s += circ(x + (r() - .5) * w * 2.7, y + (r() - .5) * w * .3, .8 + r() * 1.8, '#fffdf5', 0, 'none');
  return s;
}

/* ---------- the princess, baking ---------- */
// A linen pinafore over her blue gown: bib, straps, a pocket, and flour.
function apronBake6(G) {
  const w = G.shW * .6, y = G.shY + G.H * .07, wy = G.waistY, b = -G.H * .13;
  let s = pth(`M${f(-w * .9)} ${f(y)} L${f(-w * 1.05)} ${f(G.shY - G.H * .01)} M${f(w * .9)} ${f(y)} L${f(w * 1.05)} ${f(G.shY - G.H * .01)}`, 'none', 8, INK) + pth(`M${f(-w * .9)} ${f(y)} L${f(-w * 1.05)} ${f(G.shY - G.H * .01)} M${f(w * .9)} ${f(y)} L${f(w * 1.05)} ${f(G.shY - G.H * .01)}`, 'none', 5, '#f4ead2');
  s += pth(`M${f(-w)} ${f(y)} Q0 ${f(y + G.H * .012)} ${f(w)} ${f(y)} L${f(G.tw * .98)} ${f(wy)} L${f(G.tw * 1.3)} ${f(b)} Q0 ${f(b + G.H * .02)} ${f(-G.tw * 1.3)} ${f(b)} L${f(-G.tw * .98)} ${f(wy)}Z`, '#f4ead2', 2.2);
  s += rct(-G.tw * 1.02, wy - G.H * .018, G.tw * 2.04, G.H * .032, '#e2d3b0', 1.6);
  s += pth(`M${f(-w * .4)} ${f(wy + G.H * .05)} L${f(-w * .6)} ${f(b - 6)} M${f(w * .4)} ${f(wy + G.H * .05)} L${f(w * .6)} ${f(b - 6)} M${f(-w * .5)} ${f(y + G.H * .05)} l${f(-w * .06)} ${f(G.H * .09)}`, 'none', 1.3, 'rgba(120,90,50,.45)');
  return s;
}
// Flour on her nose, and a smudge on one cheek.
function flourNoseBake6(cx, cy, r) {
  const st = 'rgba(160,120,90,.35)', dab = (x, y, q) => ell(cx + x * r, cy + y * r, q * r * 1.1, q * r, '#fffef8', .9, st);
  return dab(.02, .13, .135) + dab(-.14, .2, .045) + dab(.56, .3, .1) + dab(.68, .2, .05) + dab(-.3, -.42, .05);
}
const BAKERBake6 = Object.assign({}, PRINCESS, { rolled: true, front: apronBake6, more: flourNoseBake6 });

// Where one arm's elbow and hand go (side -1: the arm on the left of the
// picture), as person() works them out, for a pose in EXTRA_POSES.
function armBake6(sp, pose, side) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, shY = headCY + r * .92 + H * .03, shW = H * .14;
  return EXTRA_POSES[pose]({ sx: side * shW * .86, sy: shY + H * .03, side, H, r, headCY, shW, tw: shW * .8 * 1.08, waistY: shY + H * sp.torso });
}
// The forearms, hands and rolled cuffs, drawn again on top of whatever is
// on the table. poses: { L, R } (leave one out to skip it); o.cuff: the
// colour of the rolled sleeve; o.dough: how far up the arm the dough comes
// (0 to 1); flour dusts the hands in any case.
function forearmsBake6(sp, poses, o = {}) {
  let s = '';
  const w = sp.H * .06;
  for (const k of ['L', 'R']) {
    if (!poses[k]) continue;
    const [e, h] = armBake6(sp, poses[k], k === 'L' ? -1 : 1), at = t => [e[0] + (h[0] - e[0]) * t, e[1] + (h[1] - e[1]) * t];
    s += limb(`M${pt(e)} L${pt(h)}`, w, sp.skin) + circ(h[0], h[1], w * .64, sp.skin, 2.2);
    if (o.dough) s += limb(`M${pt(at(1 - o.dough))} L${pt(h)}`, w * 1.16, '#f7ead0') + circ(h[0], h[1], w * .86, '#f7ead0', 2) + circ(at(.6)[0] + w * .5, at(.6)[1] + w * .3, w * .2, '#f7ead0', 1.2);
    else s += circ(h[0] - w * .16, h[1] + w * .1, w * .34, 'rgba(255,254,248,.95)', 0, 'none') + circ(at(.62)[0], at(.62)[1], w * .2, 'rgba(255,254,248,.9)', 0, 'none');
    // the rolled sleeve at the elbow
    const c = at(.17);
    s += limb(`M${pt(e)} L${pt(c)}`, w * 1.34, o.cuff || '#7ba5de');
    const a = Math.atan2(h[1] - e[1], h[0] - e[0]), nx = -Math.sin(a) * w * .6, ny = Math.cos(a) * w * .6;
    s += ln(c[0] - nx, c[1] - ny, c[0] + nx, c[1] + ny, 'rgba(30,40,80,.45)', 1.4);
  }
  return s;
}

// A lump of bread dough on the table, w across, its foot's middle at (0, 0).
function doughBake6(w, h) {
  return pth(`M${f(-w / 2)} 0 C${f(-w * .56)} ${f(-h * .6)} ${f(-w * .36)} ${f(-h)} ${f(-w * .16)} ${f(-h * .86)} C${f(-w * .06)} ${f(-h * .78)} ${f(w * .06)} ${f(-h * .78)} ${f(w * .16)} ${f(-h * .88)} C${f(w * .38)} ${f(-h * 1.02)} ${f(w * .56)} ${f(-h * .6)} ${f(w / 2)} 0 Q0 ${f(h * .2)} ${f(-w / 2)} 0Z`, '#f8ebcf', 2.6) +
    pth(`M${f(-w * .34)} ${f(-h * .24)} Q${f(-w * .2)} ${f(-h * .06)} ${f(-w * .04)} ${f(-h * .2)} M${f(w * .14)} ${f(-h * .14)} Q${f(w * .28)} ${f(-h * .04)} ${f(w * .38)} ${f(-h * .3)}`, 'none', 2, '#d8bd8a', { 'stroke-linecap': 'round' }) +
    pth(`M${f(-w * .38)} ${f(-h * .5)} Q${f(-w * .32)} ${f(-h * .8)} ${f(-w * .2)} ${f(-h * .74)}`, 'none', 4, 'rgba(255,255,255,.8)', { 'stroke-linecap': 'round' });
}
// The big earthenware bowl of rising dough, its foot's middle at (0, 0): w
// across the rim. The dough under its cloth (class puffBake6, which a tap can
// swell) has its top at about y = -1.08 w. o.on: whoever is on top of it,
// in a group (class liftBake6) that rides up with the dough.
function doughBowlBake6(w, o = {}) {
  const h = w * .52, rim = -h, dh = w * (o.high || .3), c = '#fbf6e6';
  const top = rim - dh;
  let s = ell(0, 0, w * .4, w * .04, 'rgba(60,35,15,.3)', 0, 'none') + ell(0, rim, w / 2, w * .1, '#8a4a26', 2.6);
  let cl = pth(`M${f(-w * .46)} ${f(rim + w * .03)} C${f(-w * .46)} ${f(top + dh * .1)} ${f(-w * .24)} ${f(top)} 0 ${f(top)} C${f(w * .24)} ${f(top)} ${f(w * .46)} ${f(top + dh * .1)} ${f(w * .46)} ${f(rim + w * .03)} Q0 ${f(rim + w * .16)} ${f(-w * .46)} ${f(rim + w * .03)}Z`, c, 2.6);
  // the cloth's blue stripes, over the hill of the dough
  for (const k of [-.3, -.26, .26, .3]) cl += pth(`M${f(k * w)} ${f(rim + w * .06)} C${f(k * w * 1.02)} ${f(rim - dh * .5)} ${f(k * w * .8)} ${f(rim - dh * .84)} ${f(k * w * .62)} ${f(top + dh * .1)}`, 'none', w * .014, '#5f8fcf');
  // (one cloth stays put, so that nothing dark shows as the other swells)
  s += cl + `<g class="puffBake6">${cl}</g>` + (o.on ? `<g class="liftBake6" style="--rise:${f(-.7 * (dh + w * .097))}px">${g(`translate(0,${f(top + w * .025)})`, o.on)}</g>` : '');
  // the bowl in front, and the cloth's corners hanging over its rim
  s += pth(`M${f(-w / 2)} ${f(rim)} C${f(-w * .48)} ${f(-h * .4)} ${f(-w * .34)} ${f(-h * .06)} ${f(-w * .24)} 0 H${f(w * .24)} C${f(w * .34)} ${f(-h * .06)} ${f(w * .48)} ${f(-h * .4)} ${f(w / 2)} ${f(rim)} Q0 ${f(rim + w * .2)} ${f(-w / 2)} ${f(rim)}Z`, '#c67a44', 2.8);
  s += pth(`M${f(-w * .465)} ${f(-h * .6)} Q0 ${f(-h * .28)} ${f(w * .465)} ${f(-h * .6)}`, 'none', w * .035, '#f0dfb8') + pth(`M${f(-w * .4)} ${f(-h * .5)} Q${f(-w * .34)} ${f(-h * .2)} ${f(-w * .24)} ${f(-h * .1)}`, 'none', w * .02, 'rgba(255,255,255,.4)', { 'stroke-linecap': 'round' });
  const hem = dy => `C${f(w * .47)} ${f(rim + w * (.13 + dy))} ${f(w * .4)} ${f(rim + w * (.19 + dy))} ${f(w * .3)} ${f(rim + w * (.17 + dy))} S${f(w * .14)} ${f(rim + w * (.25 + dy))} ${f(w * .02)} ${f(rim + w * (.21 + dy))} S${f(-w * .16)} ${f(rim + w * (.25 + dy))} ${f(-w * .26)} ${f(rim + w * (.18 + dy))} S${f(-w * .46)} ${f(rim + w * (.17 + dy))} ${f(-w * .485)} ${f(rim + w * (.04 + dy))}`;
  s += pth(`M${f(-w * .49)} ${f(rim)} Q0 ${f(rim + w * .2)} ${f(w * .49)} ${f(rim)} L${f(w * .485)} ${f(rim + w * .04)} ${hem(0)}Z`, c, 2.4) + pth(`M${f(w * .482)} ${f(rim + w * .015)} ${hem(-.025)}`, 'none', w * .014, '#5f8fcf');
  return s;
}
// A tap that slowly swells the dough and lifts whoever is on it.
function swellBake6(c, ms) { c.once(c.el, 'risingBake6', ms); }

/* ---------- page 5: Bake6 ---------- */
// The princess kept back one sack of grain. She had it ground into flour,
// rolled up her sleeves, and began to bake.

// Kneading: both elbows out, the heels of both hands pushed down into the
// dough in front of her.
EXTRA_POSES.kneadBake6 = ({ sx, sy, side, H, waistY }) => [[sx + side * H * .11, sy + H * .15], [side * H * .078, waistY + H * .035]];

// Boots, floury from ears to tail: his own drawing in flour's colours, a
// little ginger showing through at the stripes.
function flouryCatBake6(svg) {
  return svg.split(CAT.fur).join('#f8f1e2').split(CAT.dark).join('#e6b98c').split(CAT.white).join('#fffdf7');
}
// A cloud in the shape of a cat, sitting: soft puffs, no hard edges.
// Drawn on top of the sitting cat, its foot at (0, 0).
function cloudCatBake6() {
  const puffs = [[0, -74, 25], [-20, -96, 9], [-17, -104, 7], [20, -96, 9], [17, -104, 7], [-14, -88, 13], [14, -88, 13], [0, -48, 20], [-16, -30, 18], [16, -30, 18], [-20, -10, 15], [0, -12, 20], [20, -10, 15], [38, -8, 10], [50, -18, 9], [54, -31, 8], [50, -42, 7]];
  let a = '', b = '';
  for (const [x, y, r] of puffs) { a += circ(x, y, r + 2, '#b9a98c', 0, 'none'); b += circ(x, y, r, '#fffdf6', 0, 'none'); }
  // two sleepy eyes and a nose, left as holes in the flour
  return a + b + pth('M-13 -76 q5 5 10 0 M3 -76 q5 5 10 0', 'none', 2.4, '#a8926c', { 'stroke-linecap': 'round' }) + ell(0, -67, 3, 2, '#c9ab86', 0, 'none');
}

// The things on the table, so a child can match them with the second
// picture: a jug of water, a crock of salt, a bowl of frothy yeast.
function jugBake6() {
  return pth('M-20 0 C-34 -16 -30 -46 -18 -58 L-22 -74 L-32 -80 L18 -80 L14 -58 C28 -46 32 -16 18 0Z', '#fbf8ee', 2.4) + pth('M18 -68 q26 4 12 40', 'none', 9, INK) + pth('M18 -68 q26 4 12 40', 'none', 5, '#fbf8ee') + pth('M-27 -34 Q0 -26 27 -34', 'none', 6, '#3f68b0') + ell(-6, -79, 23, 4.5, '#9cc8e4', 1.8);
}
function saltBake6() {
  return pth('M-22 0 L-24 -36 H24 L22 0Z', '#b9a88c', 2.4) + ell(0, -36, 24, 7, '#8f7f64', 2.2) + pth('M-20 -37 Q-4 -56 18 -37Z', '#fffef8', 1.8) + pth('M8 -42 L26 -60', 'none', 7, INK) + pth('M8 -42 L26 -60', 'none', 3.6, '#c99a5c');
}
function yeastBake6() {
  let s = pth('M-34 -26 Q-30 0 -12 0 H12 Q30 0 34 -26Z', '#c67a44', 2.4) + pth('M-32 -18 Q0 -8 32 -18', 'none', 3, '#f0dfb8') + ell(0, -26, 34, 8, '#e9d6ac', 2.2);
  for (const [x, y, r] of [[-18, -29, 6], [-6, -32, 7], [8, -30, 6], [19, -28, 5], [1, -26, 5], [-12, -25, 4]]) s += circ(x, y, r, '#fbf2da', 1.2, '#b89a62');
  return s;
}
// A rolling pin lying down, its middle at (0, 0).
function rollingPinBake6(a) {
  return g(`rotate(${a})`, rct(-78, -5, 156, 10, '#a8733f', 2.2, INK, { rx: 5 }) + rct(-54, -11, 108, 22, '#dcb67c', 2.4, INK, { rx: 8 }) + ln(-44, -5, 40, -5, 'rgba(255,255,255,.55)', 3));
}

const CATBake6 = [902, 604, 1.72];
function pBake6() {
  let s = kitchenBake6({ view: { stage: 'hay', season: 'autumn', sky: ['#9fc4de', '#efe8d2'], lawn: '#b3ab5c' } });
  // she leans her whole weight into the dough
  const k = 2.12, at = `translate(612,776) scale(${k})`, poses = { L: 'kneadBake6', R: 'kneadBake6' };
  s += `<g class="leanBake6">${g(at, person(BAKERBake6, { arms: poses, face: { eyes: 'down', mouth: 'smile' } }))}</g>`;
  s += kitchenTableBake6();
  s += flourBake6(612, 602, 170, 5) + flourBake6(930, 604, 120, 6);
  // paw prints in the flour, from the sack to where he sits, and a trail off
  s += pawPrints(690, 598, 850, 606, 5, 11, '#c9a878');
  s += g('translate(388,612) scale(1.05)', jugBake6()) + g('translate(462,610)', saltBake6());
  s += g('translate(1030,606) scale(1.02)', yeastBake6());
  // the dough, with her hands in it: tap it, thump, squash
  s += `<g data-tap="doughBake6" data-px="612" data-py="470">${rct(480, 500, 264, 120, 'transparent', 0, 'none')}${g('translate(612,608)', `<g class="lumpBake6">${doughBake6(232, 76)}</g>`)}<g class="leanBake6">${g(at, forearmsBake6(BAKERBake6, poses))}</g></g>`;
  // Boots, on the end of the table
  const [cx, cy, ck] = CATBake6;
  s += `<g data-tap="achooBake6" data-px="${cx}" data-py="${cy - 200}">${g(`translate(${cx},${cy}) scale(${ck})`,
    ell(4, 0, 44, 6, 'rgba(255,253,245,.95)', 0, 'none') +
    `<g class="cleanBake6">${bootsCat('sit', { eyes: 'wide' })}</g><g class="flouryBake6"><g class="sniffBake6">${flouryCatBake6(bootsCat('sit', { eyes: 'smug' }))}</g></g><g class="cloudBake6">${cloudCatBake6()}</g>`)}</g>`;
  // the one sack she kept, open, on the floor in front, and the rolling pin
  s += g('translate(212,792)', grainSack(150, 196, '#dcc79c', 'sheaf'));
  s += g('translate(212,792)', pth('M-37 -196 Q0 -222 38 -196 Q0 -184 -37 -196Z', '#fffdf5', 2) + pth('M16 -200 L52 -246', 'none', 10, INK) + pth('M16 -200 L52 -246', 'none', 6, '#c99a5c'));
  return s;
}
const ROBIN_Bake6 = [1118, 329, .92, true];
const TAPS_Bake6 = {
  doughBake6(c) {
    c.once(c.pg.querySelector('.pic svg') || c.svg, 'thumpBake6', 1900);
    c.pop(500, 500, 'thump!', 36, 150);
    c.pop(728, 486, 'squash!', 36, 1000);
  },
  achooBake6(c) {
    const [x, y] = CATBake6;
    c.once(c.el, 'achoogoBake6', 5200);
    c.pop(x - 60, y - 205, 'ah… ah…', 32, 100);
    c.pop(x - 130, y - 150, 'TCHOO!', 48, 1000);
    c.pop(x + 80, y - 196, 'pfff', 32, 4350);
  }
};
const NOTE_Bake6 = 'The manor kitchen in late autumn (we come back to it in Part Seven): a brick bread oven glowing on the left with logs stored underneath, blue and white plates on a dresser, herbs, onions and a copper pan hanging from the beam, and a window of four lights on the right, looking up at the mountain under its hay. The princess, in a linen apron over her blue gown, sleeves rolled up and flour on her nose, is up to her wrists in dough on the big scrubbed table, happy and absorbed. The one sack she kept back, marked with the wheat sheaf, stands in front. She has not noticed Boots, sitting on the end of the table, white with flour from his ears to his tail, his paw prints all through it. The robin is on the window sill. Tap the dough: she leans on it, “thump! squash!”. Tap Boots: “ah… ah… TCHOO!”, all the flour jumps off him and hangs in the air in the shape of a cat, while he stares up at it, clean and ginger; then it drops back on him, “pfff”. Beside it, a loaf cut open with the four things that made it: “flour: the body”, “water: the stretch”, “yeast: puffs it up” and “salt: the taste”. Under it: “Four plain things, and time.”';

function vBake6() {
  let s = vigSheet('What’s Inside a Loaf', 105, 30);
  // the loaf, cut open: crust, and crumb full of holes
  const cr = 'M176 316 C150 250 196 204 300 204 C404 204 450 250 424 316 C420 332 180 332 176 316Z';
  s += ell(300, 330, 140, 10, 'rgba(90,60,30,.25)', 0, 'none') + pth(cr, '#c07a34', 2.8);
  s += pth('M190 310 C170 256 206 218 300 218 C394 218 430 256 410 310 C404 319 196 319 190 310Z', '#fbf0d6', 1.6, '#a8692c');
  const r = rng(51);
  for (let i = 0; i < 48; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()), x = 300 + Math.cos(a) * d * 98, y = 271 + Math.sin(a) * d * 40; s += ell(x, y, 3 + r() * 6, 2.4 + r() * 4, '#ecd6a8', 1, '#c9a868'); }
  // flour: a little heap and an ear of wheat (top left)
  s += pth('M66 156 Q104 92 146 156Z', '#fffdf5', 2, SEPIA);
  s += g('translate(150,158) rotate(16) scale(.62)', sheaf());
  // water (top right)
  s += g('translate(468,160) scale(.86)', jugBake6()) + pth('M432 92 q-14 24 -14 34 a13 13 0 0 0 26 0 q0 -12 -12 -34Z', '#8cc4e6', 2, '#3f6f96');
  // yeast (bottom left), and salt (bottom right)
  s += g('translate(100,398) scale(1.1)', yeastBake6()) + g('translate(498,398) scale(1.1)', saltBake6());
  const arrow = (x0, y0, x1, y1) => { const a = Math.atan2(y1 - y0, x1 - x0), p = t => `L${f(x1 + Math.cos(a + t) * 13)} ${f(y1 + Math.sin(a + t) * 13)}`; return pth(`M${x0} ${y0} L${x1} ${y1} M${x1} ${y1} ${p(2.6)} M${x1} ${y1} ${p(-2.6)}`, 'none', 3, SEPIA, { 'stroke-linecap': 'round' }); };
  s += arrow(168, 200, 192, 222) + arrow(432, 200, 408, 222) + arrow(148, 352, 172, 332) + arrow(452, 352, 428, 332);
  s += note(116, 190, 'flour: the body', 25, 'middle');
  s += note(462, 190, 'water: the stretch', 25, 'middle');
  s += note(146, 426, 'yeast: puffs it up', 25, 'middle') + note(456, 426, 'salt: the taste', 25, 'middle');
  return s + note(300, 462, 'Four plain things, and time.', 25, 'middle');
}

/* ---------- page 6: Rise6 ---------- */
// Good bread can’t be hurried. The dough rested and rose, and rested and
// rose again, while the prince ran past the window four times.

// sitting at the table with her chin in one hand, the other arm along it
EXTRA_POSES.chinRise6 = ({ side, H, r, headCY, waistY }) => [[side * H * .2, waistY + H * .13], [side * r * .62, headCY + r * 1.02]];
EXTRA_POSES.restRise6 = ({ side, H, waistY }) => [[side * H * .21, waistY + H * .13], [side * H * .01, waistY + H * .165]];
EXTRA_POSES.planRise6 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .1, sy - H * .04], [side * r * 1.35, headCY - r * .95]];
// the prince in a hurry: a hand up holding a plank on his shoulder, an arm
// swinging a bucket, a hand waving a rolled plan
EXTRA_POSES.plankRise6 = ({ sx, sy, side, H, shW }) => [[sx + side * H * .1, sy + H * .1], [side * shW * 1.05, sy - H * .035]];
EXTRA_POSES.bucketRise6 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .13], [side * H * .1, sy + H * .075]];
EXTRA_POSES.runRise6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .12], [sx - side * H * .02, sy + H * .17]];

// One of the four: what he is carrying, and how puffed he is.
function hurryRise6(what) {
  const sp = PRINCE_WORK6, H = sp.H;
  const wind = pth(`M-46 -158 h-20 M-50 -128 h-24 M-46 -98 h-18`, 'none', 4.5, 'rgba(255,255,255,.85)', { 'stroke-linecap': 'round' });
  const plankAt = side => () => g(`translate(${side * H * .15},${f(-H * .84)}) rotate(-56)`, rct(-104, -14, 208, 22, '#d6a868', 3) + ln(-94, -6, 90, -4, '#a87a42', 1.6) + ln(-60, 2, 94, 3, '#a87a42', 1.4) + circ(-40, -3, 3.4, '#a87a42', 0, 'none'));
  let o;
  if (what === 'plank1') o = { arms: { L: 'runRise6', R: 'plankRise6' }, tool: plankAt(1), face: { eyes: 'open', look: 1, mouth: 'grin' } };
  if (what === 'bucket') o = { arms: { L: 'runRise6', R: 'bucketRise6' }, face: { eyes: 'open', look: 1, mouth: 'O', sweat: true }, tool: h => g(`translate(${f(h.R[0])},${f(h.R[1])}) rotate(-10)`, pth('M-24 26 Q0 -26 24 26', 'none', 3) + pth('M-25 24 H25 L19 66 H-19Z', '#a87a4a', 2.8) + pth('M-23 36 H23 M-21 56 H21', 'none', 3.4, '#6d777e') + ell(0, 24, 25, 6, '#8cc4e6', 2.2) + pth('M-22 18 q-14 -20 -22 -8 M-6 14 q-4 -22 -14 -22 M12 14 q4 -16 -4 -26', 'none', 5, '#8cc4e6', { 'stroke-linecap': 'round' })) };
  if (what === 'plan') o = { arms: { L: 'runRise6', R: 'planRise6' }, face: { eyes: 'wide', mouth: 'talk', sweat: true }, tool: h => g(`translate(${f(h.R[0])},${f(h.R[1])}) translate(-22,0) rotate(-18)`, rct(-52, -11, 104, 22, '#f6ecd2', 2.6, INK, { rx: 4 }) + ell(52, 0, 5, 11, '#e2d2a8', 2) + rct(-5, -12, 10, 24, '#a3243a', 1.6)) };
  if (what === 'plank2') o = { arms: { L: 'plankRise6', R: 'runRise6' }, tool: plankAt(-1), face: { eyes: 'open', look: 1, mouth: 'puzzled', brows: 'worried', sweat: true } };
  return wind + g('rotate(8)', worker6(sp, Object.assign({ legs: 'stride' }, o)));
}
// The view from page 6's window: the day going by across its four lights,
// morning, midday, afternoon and gold evening, the mountain across all of
// them, and the prince hurrying by in each.
function viewRise6() {
  const [x, y, w, h] = WINBake6, pw = w / 4;
  const skies = [['#f7cfa6', '#f8ecc8'], ['#86bfe8', '#d9eef6'], ['#9cc4e0', '#f3ecc8'], ['#e0935e', '#f8d68a']];
  const suns = [[.4, .34], [.5, .15], [.2, .055], [.72, .4]];
  let sky = '';
  skies.forEach((c, i) => {
    sky += `<linearGradient id="skRise6${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>` + rct(x + i * pw, y, pw + 1, h, `url(#skRise6${i})`, 0, 'none');
    sky += circ(x + (i + suns[i][0]) * pw, y + suns[i][1] * h, 13, i === 3 ? '#f8a03a' : '#ffe07a', 1.8, '#d08a2a');
  });
  let s = sky + mountain6('hay', { season: 'autumn', cx: x + w * .625, by: y + h * .74, w: 440 });
  s += pth(`M${x - 5} ${y + h * .71} Q${x + w * .4} ${y + h * .68} ${x + w + 5} ${y + h * .71} V${y + h + 5} H${x - 5}Z`, '#b3ab5c', 1.8, '#5d6b34');
  let row = '';
  ['plank1', 'bucket', 'plan', 'plank2'].forEach((what, i) => { row += g(`translate(${f(x + (i + .5) * pw - 2)},${y + h + 62 + (i % 2 ? 6 : 0)}) scale(.7)`, hurryRise6(what)); });
  return s + `<g class="rowRise6">${row}</g>`;
}
// An hourglass, about 100 tall: there is nothing to do but wait.
function hourglassRise6() {
  let s = pth('M-26 -8 C-26 -36 -5 -42 -5 -50 C-5 -58 -26 -64 -26 -92 H26 C26 -64 5 -58 5 -50 C5 -42 26 -36 26 -8Z', 'rgba(220,238,244,.85)', 2.4);
  s += pth('M-17 -76 Q0 -70 17 -76 C13 -64 4 -60 3 -52 H-3 C-4 -60 -13 -64 -17 -76Z', '#e2b45a', 1.2, '#a87a2a') + pth('M-23 -9 C-20 -20 -8 -22 0 -26 C8 -22 20 -20 23 -9Z', '#e2b45a', 1.2, '#a87a2a') + ln(0, -52, 0, -26, '#e2b45a', 2.2);
  for (const x of [-33, 33]) s += rct(x - 3.5, -92, 7, 84, '#8a5f3a', 2);
  return s + rct(-40, -102, 80, 11, '#a87a4e', 2.4, INK, { rx: 3 }) + rct(-40, -9, 80, 11, '#a87a4e', 2.4, INK, { rx: 3 });
}

const BOWLRise6 = [566, 664, 330];
function pRise6() {
  // the same kitchen from nearer the table
  let s = g('translate(-322,-64) scale(1.3)', kitchenBake6({ viewArt: viewRise6(), winTap: 'windowRise6' }));
  const k = 2.5, at = `translate(226,884) scale(${k})`, arms = { L: 'chinRise6', R: 'restRise6' };
  s += g(at, person(BAKERBake6, { arms, face: { eyes: 'closed', mouth: 'smile' }, tilt: -7 }));
  s += g('translate(-90,36) scale(1.16)', kitchenTableBake6({ x0: 40, x1: 1160 }));
  s += flourBake6(300, 730, 150, 9);
  s += g(at, forearmsBake6(BAKERBake6, arms));
  const [bx, by, bw] = BOWLRise6;
  const boots = g('translate(6,0) scale(2.35)', `<g class="snoozeRise6">${bootsCat('curl')}</g>`);
  s += `<g data-tap="bowlRise6" data-px="${bx}" data-py="${by - 420}">${g(`translate(${bx},${by + 40})`, doughBowlBake6(bw, { on: boots, high: .3 }))}</g>`;
  s += g('translate(968,712) scale(1.25)', hourglassRise6());
  s += g('translate(806,728)', rollingPinBake6(-6));
  return s;
}
const ROBIN_Rise6 = [968, 562, 1.02, true];
const TAPS_Rise6 = {
  bowlRise6(c) {
    const [x, y] = BOWLRise6;
    swellBake6(c, 5000);
    c.pop(x - 150, y - 330, 'up…', 34, 500);
    c.pop(x - 120, y - 420, 'up…', 38, 1900);
    c.pop(x + 60, y - 470, 'zzz', 36, 2700);
  },
  windowRise6(c) {
    c.once(c.el, 'dashRise6', 2600);
    c.pop(940, 96, 'can’t stop!', 34, 200);
  }
};
const NOTE_Rise6 = 'The same kitchen, from nearer the table. The dough swells under its cloth in the great earthenware bowl, and Boots, asleep on top, is slowly going up with it. The princess sits with her sleeves rolled and her chin on her hand, eyes shut, perfectly peaceful, flour still on her nose. In the four lights of the window the day goes by, morning, midday, afternoon and gold evening, with the sun in a different place in each, and the prince hurries past in every one: with a plank, with a bucket slopping over, with a rolled plan, and with the plank again. The robin sits on an hourglass. Tap the bowl: the dough and Boots go slowly up, rest, and up again, “up… up… zzz”, and settle back down. Tap the window: he runs by again, all four of him, “can’t stop!”. Beside it, why dough rises: a small lump of dough, a close look with yeast in it, “yeast eats sugar” and “breathes out gas”, and the same dough big and full of bubbles. Under it: “The stretchy dough traps the bubbles.”';

function vRise6() {
  let s = vigSheet('Why Dough Rises', 106, 30);
  const r = rng(66);
  // small dough and big dough, in the same bowl
  const bowl = (x, y, k, big) => {
    let b = ell(0, -44, 56, 12, '#8a4a26', 2.2);
    b += big ? pth('M-52 -42 C-66 -86 -40 -122 0 -122 C40 -122 66 -86 52 -42 Q0 -24 -52 -42Z', '#f8ebcf', 2.4) : pth('M-44 -42 C-40 -62 -22 -66 0 -66 C22 -66 40 -62 44 -42 Q0 -28 -44 -42Z', '#f8ebcf', 2.4);
    if (big) for (const [bx, by, br] of [[-26, -84, 8], [-4, -100, 9], [22, -88, 10], [-12, -68, 7], [10, -62, 8], [34, -64, 6], [-36, -60, 6], [2, -82, 5]]) b += circ(bx, by, br, '#fffaf0', 1.6, '#c9a868');
    b += pth('M-56 -44 C-54 -16 -36 0 -26 0 H26 C36 0 54 -16 56 -44 Q0 -18 -56 -44Z', '#c67a44', 2.4) + pth('M-50 -22 Q0 0 50 -22', 'none', 4, '#f0dfb8');
    return g(`translate(${x},${y}) scale(${k})`, b);
  };
  s += bowl(98, 338, 1.05, false) + bowl(500, 338, 1.05, true);
  // the close look: a round window on the dough
  const cx = 298, cy = 246, R = 112;
  s += pth(`M140 276 L${cx - R * .94} ${cy - 62} M140 300 L${cx - R * .92} ${cy + 66}`, 'none', 1.8, SEPIA, { 'stroke-dasharray': '5 5' });
  s += `<clipPath id="cRise6"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>` + circ(cx, cy, R, '#f6e4bd', 3, SEPIA) + '<g clip-path="url(#cRise6)">';
  // the stretchy strands of the dough
  for (let i = 0; i < 9; i++) s += pth(`M${cx - 130} ${cy - 104 + i * 26} q34 ${f(-14 + r() * 28)} 66 0 t66 0 t66 0 t66 0`, 'none', 4, '#e6c88c');
  const bub = (x, y, q) => circ(x, y, q, '#fffdf6', 2.4, '#b8925a') + pth(`M${x - q * .55} ${y - q * .2} q${q * .1} ${-q * .4} ${q * .5} ${-q * .45}`, 'none', 2.4, '#d8c49a');
  s += bub(cx + 42, cy - 48, 30) + bub(cx + 62, cy + 42, 24) + bub(cx - 8, cy + 78, 20) + bub(cx - 66, cy - 62, 15);
  // yeast: round cells, one budding, breathing out little bubbles
  for (const [x, y, q] of [[cx - 48, cy - 6, 23], [cx + 2, cy + 22, 21], [cx - 60, cy + 50, 18]]) {
    s += ell(x + q * .95, y - q * .8, q * .5, q * .44, '#cf9a4a', 2, '#7a5220') + ell(x, y, q, q * .86, '#dcae5e', 2.4, '#7a5220') + circ(x - q * .25, y - q * .1, q * .28, '#b88434', 0, 'none');
    s += circ(x + q * 1.35, y - q * .1, 4.4, '#fffdf6', 1.4, '#b8925a') + circ(x + q * 1.7, y - q * .55, 5.6, '#fffdf6', 1.4, '#b8925a');
  }
  // the sugar they eat
  for (const [x, y] of [[cx - 88, cy + 4], [cx - 82, cy + 16], [cx - 30, cy + 46], [cx - 22, cy - 34], [cx - 98, cy + 40]]) s += rct(x - 4.5, y - 4.5, 9, 9, '#ffffff', 1.4, '#8a7a5a', { transform: `rotate(20 ${x} ${y})` });
  s += '</g>' + circ(cx, cy, R, 'none', 3, SEPIA);
  s += pth('M416 288 h24 m-9 -8 l10 8 l-10 8', 'none', 3, SEPIA, { 'stroke-linecap': 'round' });
  s += note(298, 116, 'a very close look', 25, 'middle');
  s += note(98, 372, 'small dough', 25, 'middle') + note(502, 372, 'big dough', 25, 'middle');
  s += note(298, 392, 'yeast eats sugar', 26, 'middle') + note(298, 418, 'and breathes out gas', 26, 'middle');
  return s + note(300, 458, 'The stretchy dough traps the bubbles.', 25, 'middle');
}

/* ---------- page 7: Bread6 ---------- */
// That evening, everyone broke warm bread together, and nobody said a word
// until every crumb was gone.

// Hands holding bread to the mouth, and hands tearing a loaf.
EXTRA_POSES.munchBread6 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .075, sy + H * .15], [side * r * .5, headCY + r * 1.08]];
EXTRA_POSES.tearBread6 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .15], [side * H * .105, sy + H * .1]];

// A round crusty loaf, w across, its foot's middle at (0, 0).
function loafBread6(w) {
  const h = w * .56;
  let s = pth(`M${f(-w / 2)} ${f(-h * .16)} C${f(-w * .54)} ${f(-h * .8)} ${f(-w * .24)} ${f(-h)} 0 ${f(-h)} C${f(w * .24)} ${f(-h)} ${f(w * .54)} ${f(-h * .8)} ${f(w / 2)} ${f(-h * .16)} Q${f(w * .44)} 0 0 0 Q${f(-w * .44)} 0 ${f(-w / 2)} ${f(-h * .16)}Z`, '#d08a3a', Math.max(1.6, w * .024));
  for (const k of [-.24, 0, .24]) s += pth(`M${f(k * w - w * .07)} ${f(-h * .84 + Math.abs(k) * h * .5)} Q${f(k * w + w * .04)} ${f(-h * .62)} ${f(k * w + w * .02)} ${f(-h * .36)}`, 'none', w * .055, '#f6dca6', { 'stroke-linecap': 'round' });
  return s + pth(`M${f(-w * .4)} ${f(-h * .5)} Q${f(-w * .34)} ${f(-h * .78)} ${f(-w * .2)} ${f(-h * .86)}`, 'none', w * .03, 'rgba(255,240,200,.7)', { 'stroke-linecap': 'round' });
}
// Half of it, torn, the soft white crumb showing. side -1: the left half,
// its torn edge at x = 0.
function halfLoafBread6(w, side) {
  const h = w * .56, sw = Math.max(1.4, w * .024), k = side;
  return pth(`M0 0 C${f(k * w * .4)} 0 ${f(k * w * .5)} ${f(-h * .06)} ${f(k * w * .5)} ${f(-h * .2)} C${f(k * w * .54)} ${f(-h * .8)} ${f(k * w * .24)} ${f(-h)} 0 ${f(-h)}Z`, '#d08a3a', sw) +
    pth(`M${f(k * w * .24)} ${f(-h * .8)} Q${f(k * w * .32)} ${f(-h * .56)} ${f(k * w * .28)} ${f(-h * .3)}`, 'none', w * .055, '#f6dca6', { 'stroke-linecap': 'round' }) +
    pth(`M${f(k * w * .04)} ${f(-h)} L${f(-k * w * .08)} ${f(-h * .84)} L${f(-k * w * .02)} ${f(-h * .66)} L${f(-k * w * .12)} ${f(-h * .46)} L${f(-k * w * .03)} ${f(-h * .28)} L${f(-k * w * .09)} ${f(-h * .1)} L0 0 Q${f(k * w * .13)} ${f(-h * .1)} ${f(k * w * .13)} ${f(-h * .5)} Q${f(k * w * .13)} ${f(-h * .92)} ${f(k * w * .04)} ${f(-h)}Z`, '#fdf4dc', sw * .8, '#b07a3a');
}
// Three curls of steam, hgt tall, rising from (0, 0).
function steamBread6(hgt, col = 'rgba(255,255,255,.85)', w = 5) {
  return [-.22, .02, .26].map((k, i) => { const x = k * hgt, q = hgt * (i === 1 ? 1 : .8), d = `M${f(x)} 0 C${f(x - q * .2)} ${f(-q * .25)} ${f(x + q * .2)} ${f(-q * .45)} ${f(x)} ${f(-q * .68)} C${f(x - q * .1)} ${f(-q * .82)} ${f(x + q * .06)} ${f(-q * .92)} ${f(x + q * .04)} ${f(-q)}`; return pth(d, 'none', w, col, { 'stroke-linecap': 'round' }); }).join('');
}
// A plain wicker basket, w across the rim, its foot's middle at (0, 0).
function basketBread6(w, h, inside) {
  const top = -h, a = w / 2, b = w * .4;
  let s = ell(0, 0, b * 1.1, w * .05, 'rgba(20,10,20,.35)', 0, 'none') + ell(0, top, a, w * .09, '#6e4a26', 2.2) + (inside || '');
  s += pth(`M${f(-a)} ${f(top)} L${f(-b)} 0 Q0 ${f(w * .06)} ${f(b)} 0 L${f(a)} ${f(top)} Q0 ${f(top + w * .17)} ${f(-a)} ${f(top)}Z`, '#c4955a', 2.4);
  // the weave: rows of short strokes, over one and under one
  let d = '', e = '';
  const rows = 6, cols = 13;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const t = (j + .6) / rows, half = a + (b - a) * t, x = -half + 2 * half * i / cols, x2 = -half + 2 * half * (i + 1) / cols, sag = q => w * .09 * (1 - t * .5) * (1 - (q / half) * (q / half));
    const y = top + h * t, dd = `M${f(x + 1)} ${f(y + sag(x))}L${f(x2 - 1)} ${f(y + sag(x2))}`;
    if ((i + j) % 2) d += dd; else e += dd;
  }
  s += pth(d, 'none', h * .1, '#e0b87a') + pth(e, 'none', h * .1, '#9c6e3a');
  // the plaited rim
  s += pth(`M${f(-a)} ${f(top)} Q0 ${f(top + w * .17)} ${f(a)} ${f(top)}`, 'none', w * .075, INK, { 'stroke-linecap': 'round' }) + pth(`M${f(-a)} ${f(top)} Q0 ${f(top + w * .17)} ${f(a)} ${f(top)}`, 'none', w * .05, '#d6a868', { 'stroke-linecap': 'round' }) + pth(`M${f(-a)} ${f(top)} Q0 ${f(top + w * .17)} ${f(a)} ${f(top)}`, 'none', w * .05, '#8a5f30', { 'stroke-dasharray': `2 ${f(w * .05)}` });
  return s;
}

// Someone sitting by the fire with their bread. how: 'munch' (a chunk held
// to their mouth) or 'tear' (pulling a steaming loaf in two).
function eaterBread6(sp, how, o = {}) {
  const H = sp.H, r = sp.headR, seatH = H * (o.seat || .27), headCY = -H + r * 1.15, waistY = headCY + r * .92 + H * .03 + H * sp.torso;
  const pose = how + 'Bread6', lift = -seatH - waistY, w = H * .06;
  let s = seated(sp, { arms: { L: pose, R: pose }, face: { eyes: 'closed', mouth: how === 'munch' ? 'none' : (o.mouth || 'smile') }, tilt: o.tilt }, seatH);
  const hL = armBake6(sp, pose, -1)[1], hR = armBake6(sp, pose, 1)[1];
  let top = '';
  if (sp.dress) {
    // the skirt, over the knees and down to the ankles
    const a = H * .15, b = H * .2;
    let sk = pth(`M${f(-a)} ${f(-seatH - 2)} Q${f(-b * 1.1)} ${f(-seatH * .8)} ${f(-b)} ${f(-H * .05)} Q0 ${f(-H * .02)} ${f(b)} ${f(-H * .05)} Q${f(b * 1.1)} ${f(-seatH * .8)} ${f(a)} ${f(-seatH - 2)}Z`, sp.shirt, 2.4);
    if (sp.trim) sk += pth(`M${f(-b)} ${f(-H * .05)} Q0 ${f(-H * .02)} ${f(b)} ${f(-H * .05)}`, 'none', 7, GOLD);
    if (sp.apronCol || o.apron) sk += pth(`M${f(-a * .72)} ${f(-seatH - 2)} L${f(-b * .7)} ${f(-H * .085)} Q0 ${f(-H * .06)} ${f(b * .7)} ${f(-H * .085)} L${f(a * .72)} ${f(-seatH - 2)}Z`, sp.apronCol || '#f4ead2', 2);
    s += sk + pth(`M${f(-b * .4)} ${f(-seatH * .8)} Q${f(-b * .5)} ${f(-seatH * .5)} ${f(-b * .46)} ${f(-H * .1)} M${f(b * .4)} ${f(-seatH * .8)} Q${f(b * .5)} ${f(-seatH * .5)} ${f(b * .46)} ${f(-H * .1)}`, 'none', 1.4, 'rgba(40,30,50,.3)');
  }
  if (how === 'munch') top += g(`translate(0,${f(headCY + r * 1.0)})`, loafBread6(r * 1.5));
  else top += g(`translate(${f(hL[0] + 7)},${f(hL[1] + H * .035)}) rotate(-9)`, halfLoafBread6(H * .2, -1)) + g(`translate(${f(hR[0] - 7)},${f(hR[1] + H * .035)}) rotate(9)`, halfLoafBread6(H * .2, 1));
  for (const h of [hL, hR]) top += circ(h[0], h[1], w * .62, sp.skin, 2.2);
  return s + g(`translate(0,${f(lift)})`, top);
}
// A log to sit on, lying across the picture.
function logSeatBread6(x0, x1, y, r) {
  let s = ell((x0 + x1) / 2, y + r, (x1 - x0) * .52, 9, 'rgba(20,10,20,.35)', 0, 'none') + rct(x0, y - r, x1 - x0, r * 2, '#6e4c34', 2.6, INK, { rx: r * .5 });
  for (let i = 0; i < 6; i++) s += ln(x0 + 16 + i * (x1 - x0) / 7, y - r * .5 + (i % 3) * r * .5, x0 + 60 + i * (x1 - x0) / 7, y - r * .5 + (i % 3) * r * .5, '#4e3322', 2);
  return s + ell(x1 - 4, y, r * .5, r, '#d9ab70', 2.4) + ell(x1 - 4, y, r * .28, r * .56, 'none', 1.4, '#9c6e3a');
}
// The fire: crossed logs in a ring of stones, its foot at (0, 0).
function fireBread6() {
  let s = ell(0, 4, 118, 26, 'rgba(20,10,14,.5)', 0, 'none');
  for (const [x, y] of [[-78, -10], [-46, -20], [0, -24], [46, -20], [78, -10]]) s += ell(x, y, 21, 13, '#8f877e', 2.2);
  s += g('rotate(-14)', rct(-72, -22, 144, 20, '#5e3c26', 2.4, INK, { rx: 9 })) + g('rotate(15)', rct(-72, -22, 144, 20, '#7a5030', 2.4, INK, { rx: 9 }));
  for (const [x, h, w, d] of [[-32, 82, 24, 0], [30, 92, 24, .5], [0, 134, 30, .25]]) {
    s += `<g class="flicker" style="animation-delay:${d}s">` + pth(`M${x - w} -10 C${x - w * 1.3} ${-10 - h * .5} ${x - 6} ${-10 - h * .66} ${x} ${-10 - h} C${x + 8} ${-10 - h * .66} ${x + w * 1.3} ${-10 - h * .5} ${x + w} -10Z`, '#f08a2a', 1.8, '#b5441a') + pth(`M${x - w * .5} -10 C${x - w * .6} ${-10 - h * .34} ${x} ${-10 - h * .48} ${x} ${-10 - h * .68} C${x + 4} ${-10 - h * .46} ${x + w * .6} ${-10 - h * .34} ${x + w * .5} -10Z`, '#ffd85a', 0, 'none') + '</g>';
  }
  for (const [x, y] of [[-92, 6], [-58, 14], [-14, 17], [32, 16], [74, 9], [98, 2]]) s += ell(x, y, 23, 13, '#a59c90', 2.2) + pth(`M${x - 12} ${y - 5} q8 -6 18 -3`, 'none', 2.4, '#ffcf8a');
  return s;
}

const STUMPBread6 = [418, 742], THIEFBread6 = [748, 772, 1.42];
function pBread6() {
  let s = '<linearGradient id="skBread6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34386e"/><stop offset=".5" stop-color="#8a5f8e"/><stop offset="1" stop-color="#f0a068"/></linearGradient>';
  s += rct(0, 0, 1200, 520, 'url(#skBread6)', 0, 'none');
  for (const [x, y, q] of [[104, 70, 5], [236, 150, 3.4], [342, 58, 3.6], [884, 66, 4], [1010, 142, 3.4], [1106, 58, 5]]) s += star4(x, y, q, '#fff3c8');
  s += mountain6('hay', { light: 'dusk', season: 'autumn', cx: 600, by: 452, w: 1010 });
  // the field at its foot, darkening
  s += pth('M-10 440 Q300 424 620 440 T1210 432 V810 H-10Z', '#6a6248', 2.4) + pth('M-10 560 Q300 520 620 540 T1210 540 V810 H-10Z', '#5c5540', 0, 'none');
  const r = rng(71);
  let gr = '';
  for (let i = 0; i < 90; i++) { const x = r() * 1200, y = 470 + r() * 320; gr += `M${f(x)} ${f(y)}l-3 -9M${f(x + 4)} ${f(y)}l2 -11`; }
  s += pth(gr, 'none', 1.8, '#8a8058');
  s += ell(600, 660, 560, 170, 'url(#glowWarm)', 0, 'none');
  // the seats: logs and bales in a half ring
  s += strawBale(120, 616, 130, 62, 11) + logSeatBread6(244, 486, 578, 22) + logSeatBread6(496, 706, 556, 21) + strawBale(722, 584, 146, 58, 12) + strawBale(868, 606, 120, 56, 13);
  const sit = (sp, x, y, k, how, o) => g(`translate(${x},${y}) scale(${k})`, eaterBread6(sp, how, o));
  // from the back: the prince and the princess, then round to each side
  s += sit(PRINCE_WORK6, 548, 606, 1.16, 'munch', { tilt: 5 });
  s += sit(BAKERBake6, 660, 606, 1.16, 'tear', { apron: true, tilt: -5 });
  s += sit(CUTTER_BIG, 432, 624, 1.02, 'tear') + sit(CUTTER_YOUNG, 318, 636, 1.12, 'munch');
  s += sit(CUTTER_THIN, 196, 668, 1.06, 'tear');
  s += sit(FIELD_FARMER, 792, 630, 1.02, 'munch') + sit(FIELD_WIFE, 906, 652, 1.06, 'tear');
  // the fire, in the middle of them all
  s += g('translate(600,690) scale(1.02)', fireBread6());
  // nearer: the robbers on the left, the children on the right
  s += strawBale(6, 744, 270, 70, 14) + strawBale(960, 728, 236, 62, 15);
  s += sit(ROBBER_TALL_BARE, 90, 780, 1.06, 'munch') + sit(ROBBER_SHORT_BARE, 226, 786, 1.18, 'munch');
  s += sit(FIELD_GIRL, 1022, 760, 1.2, 'munch') + sit(FIELD_BOY, 1130, 768, 1.22, 'tear', { mouth: 'grin' });
  // a loaf on a stump to tear open
  const [lx, ly] = STUMPBread6;
  s += ell(lx, ly + 46, 84, 12, 'rgba(20,10,20,.35)', 0, 'none') + pth(`M${lx - 66} ${ly} L${lx - 76} ${ly + 46} Q${lx} ${ly + 58} ${lx + 76} ${ly + 46} L${lx + 66} ${ly}Z`, '#6e4c34', 2.6) + ell(lx, ly, 66, 15, '#d9ab70', 2.6) + ell(lx, ly, 40, 8, 'none', 1.4, '#9c6e3a');
  s += `<g data-tap="loafBread6" data-px="${lx}" data-py="${ly - 110}">${rct(lx - 82, ly - 110, 164, 124, 'transparent', 0, 'none')}${g(`translate(${lx},${ly + 3})`,
    `<g class="steamyBread6">${g('translate(0,-30)', steamBread6(104, 'rgba(255,250,240,.95)', 7))}</g><g class="tornLBread6">${halfLoafBread6(122, -1)}</g><g class="tornRBread6">${halfLoafBread6(122, 1)}</g><g class="wholeBread6">${loafBread6(122)}</g>`)}</g>`;
  s += g(`translate(${lx - 4},${ly - 68})`, steamBread6(46, 'rgba(255,250,240,.5)', 4));
  // the bread basket, and Boots beside it, looking the other way
  const [tx, ty, tk] = THIEFBread6;
  s += `<g data-tap="pawBread6" data-px="${tx}" data-py="${ty - 170}">` + rct(tx - 64, ty - 150, 290, 170, 'transparent', 0, 'none');
  s += g(`translate(${tx + 138},${ty + 6})`, basketBread6(166, 74, g('translate(-26,-62) rotate(-8)', loafBread6(78)) + g('translate(38,-60) rotate(7)', loafBread6(82)) + g('translate(6,-84)', loafBread6(74))));
  s += g(`translate(${tx},${ty}) scale(${tk})`, bootsCat('sit', { eyes: 'smug', tilt: -9 }));
  s += `<g class="rollBread6">${g(`translate(${tx + 74},${ty - 62})`, loafBread6(48))}</g>`;
  s += `<g class="pawBread6">${g(`translate(${tx},${ty}) scale(${tk})`, catArm([13, -40], [28, -56], [49, -63]))}</g></g>`;
  return s;
}
const ROBIN_Bread6 = [1078, 634, .86, true];
const TAPS_Bread6 = {
  loafBread6(c) {
    c.once(c.el, 'tearBread6', 3600);
    c.pop(+c.el.dataset.px - 70, +c.el.dataset.py - 6, 'crackle…', 32, 100);
    c.pop(+c.el.dataset.px + 60, +c.el.dataset.py - 60, 'mmm', 38, 1100);
  },
  pawBread6(c) {
    c.once(c.el, 'sneakBread6', 3800);
    c.pop(+c.el.dataset.px + 40, +c.el.dataset.py, '…', 40, 300);
    c.pop(+c.el.dataset.px - 30, +c.el.dataset.py, 'who, me?', 32, 1900);
  }
};
const NOTE_Bread6 = 'Late autumn dusk at the foot of the mountain, tucked up under its hay, the first stars out. Everyone is sitting round a fire on logs and hay bales, tired out and perfectly quiet: the three woodcutters, the prince in his shirtsleeves, the princess still in her apron with flour on her nose, the farmer and his wife and their two children, and the two robbers, all with their eyes shut, tearing warm loaves or holding them to their mouths. The bread is in a plain wicker basket. Boots sits beside it, looking the other way, with one paw on the top roll, and the robin is on a bale. Tap the loaf on the stump: it tears in two, “crackle…”, and the steam curls up, “mmm”. Tap Boots: he slides the roll off with his paw, down behind his back, “who, me?”. Beside it, why bread smells so good: pale dough, a golden loaf and a burnt one along a line of heat, with the smell curling off each: “a little smell”, “hundreds of smells” and “just smoke”. Under it: “Heat browns the crust, and that makes the smell.”';

function vBread6() {
  let s = vigSheet('Why Bread Smells So Good', 107, 30);
  const loaf = (x, y, w, crust, cut, burnt) => {
    let b = loafBread6(w).split('#d08a3a').join(crust).split('#f6dca6').join(cut);
    if (burnt) b = b.replace('rgba(255,240,200,.7)', 'rgba(255,255,255,.18)');
    return ell(x, y + 2, w * .5, 8, 'rgba(90,60,30,.25)', 0, 'none') + g(`translate(${x},${y})`, b);
  };
  // a wisp, a cloud of different smells, and smoke
  s += g('translate(110,198)', pth('M0 0 q-10 -14 0 -28 q8 -12 0 -24', 'none', 3, '#c9b48a', { 'stroke-linecap': 'round' }));
  const cols = ['#e08a2e', '#b8562e', '#f0b840', '#8a5a2a', '#d8a868', '#c9742e'];
  const r = rng(72);
  for (const [k, q] of [[-54, 74], [-20, 96], [16, 98], [52, 76]]) s += pth(`M${300 + k * .7} 190 C${300 + k * .7 - 16} ${190 - q * .3} ${300 + k + 18} ${190 - q * .5} ${300 + k * 1.1} ${190 - q}`, 'none', 4, '#e6b45a', { 'stroke-linecap': 'round' });
  for (let i = 0; i < 34; i++) { const x = 300 + (r() - .5) * 168, y = 100 + r() * 84; s += (i % 3 ? circ(x, y, 3.4 + r() * 3, cols[i % 6], 1.2, SEPIA) : star4(x, y, 8, cols[i % 6])); }
  for (const [k, q] of [[-22, 60], [2, 82], [26, 62]]) s += pth(`M${490 + k} 196 c-16 ${-q * .3} 16 ${-q * .5} 0 ${-q * .8} c-8 -12 4 -16 2 -20`, 'none', 8, '#8d8780', { 'stroke-linecap': 'round', opacity: .75 });
  s += loaf(110, 262, 118, '#f3e4c2', '#fff8e6') + loaf(300, 266, 142, '#d08a3a', '#f6dca6') + loaf(490, 262, 118, '#3a2a22', '#5e4838', true);
  s += note(110, 294, 'pale dough', 25, 'middle') + note(300, 298, 'golden crust', 25, 'middle') + note(490, 294, 'burnt', 25, 'middle');
  // the line of heat, from cool to very hot, with a flame at the hot end
  s += '<linearGradient id="htBread6"><stop offset="0" stop-color="#f3dc9a"/><stop offset=".55" stop-color="#f0a040"/><stop offset="1" stop-color="#b8321a"/></linearGradient>';
  s += pth('M58 322 H500 V312 L544 331 L500 350 V340 H58Z', 'url(#htBread6)', 2.2, SEPIA);
  s += note(60, 374, 'warm', 25) + note(520, 374, 'too hot', 25, 'middle') + note(300, 374, 'hot', 25, 'middle');
  s += note(118, 410, 'a little smell', 24, 'middle') + note(492, 410, 'just smoke', 24, 'middle') + note(302, 410, 'hundreds of smells', 24, 'middle');
  return s + note(300, 454, 'Heat browns the crust, and that makes the smell.', 24, 'middle');
}
