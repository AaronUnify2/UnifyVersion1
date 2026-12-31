/* =====================================================================
   PART SEVEN, new pages (30 December 2026)
   PAGES 7 AND 13: THE MANOR KITCHEN AGAIN
   The wedding cake (page 7), and an afternoon's baking with the children
   (page 13).
   ===================================================================== */

/* ---------- the manor kitchen ----------
   The same room in Part Six and Part Seven (40-kitchen.js there,
   42-kitchen.js here hold the same drawing under their own names): the
   brick bread oven on the left, the dresser of blue and white plates, the
   window of four lights on the right, looking at the mountain, and the big
   scrubbed table (kitchenTableCake7), drawn separately so that people can
   stand behind it. */

const WINCake7 = [790, 74, 360, 276];   // the window's opening: x, y, w, h

// A blue and white plate, its middle at (x, y).
function plateCake7(x, y, r) {
  let s = circ(x, y, r, '#fbf8ee', 2.2) + circ(x, y, r * .82, 'none', r * .14, '#3f68b0') + circ(x, y, r * .6, 'none', 1.2, '#7f9fd0');
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4 - Math.PI / 2; s += circ(x + Math.cos(a) * r * .22, y + Math.sin(a) * r * .22, r * .13, '#3f68b0', 0, 'none'); }
  return s + circ(x, y, r * .1, '#f0c84a', 0, 'none') + pth(`M${f(x - r * .66)} ${f(y - r * .5)} Q${f(x - r * .4)} ${f(y - r * .8)} ${f(x)} ${f(y - r * .84)}`, 'none', 2, 'rgba(255,255,255,.8)');
}

// Bricks in a box: every other row set over by half, a few of them darker.
function bricksCake7(x, y, w, h, seed) {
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
function ovenCake7(o = {}) {
  let s = bricksCake7(-10, 30, 300, 616, 61) + ln(290, 30, 290, 646, INK, 3);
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
  s += `<clipPath id="ovCake7"><path d="${mouth}"/></clipPath><g clip-path="url(#ovCake7)">`;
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
function dresserCake7() {
  let s = rct(330, 142, 232, 500, '#8a5f3a', 2.8) + rct(344, 156, 204, 250, '#6a4528', 2);
  for (const x of [385, 426, 467, 508]) s += ln(x, 158, x, 404, 'rgba(40,20,8,.35)', 1.6);
  s += pth('M322 142 H570 L560 124 H332Z', '#9c6e46', 2.6);
  [232, 318, 404].forEach((y, j) => {
    for (let i = 0; i < 4; i++) {
      if (j === 1 && i === 2) { s += pth(`M${444 + 18} ${y} q-14 -4 -13 -26 q1 -14 8 -20 l-3 -12 h30 l-3 12 q8 6 8 20 q1 22 -13 26Z`, '#fbf8ee', 2.2) + pth(`M${451} ${y - 26} h36`, 'none', 5, '#3f68b0') + pth(`M489 ${y - 44} q16 4 0 24`, 'none', 4, '#3f68b0'); continue; }
      s += plateCake7(371 + i * 50, y - 25, 23.5);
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
function kitchenViewCake7(o = {}) {
  const [x, y, w, h] = WINCake7, sky = o.sky || ['#8fc0e6', '#dcecf4'];
  let s = `<linearGradient id="skyCake7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>`;
  s += rct(x, y, w, h, 'url(#skyCake7)', 0, 'none') + (o.behind || '');
  s += mountain6(o.stage || 'hay', { season: o.season, noTrack: false, cx: x + w * .625, by: y + h * .82, w: 500 });
  s += pth(`M${x - 5} ${y + h * .77} Q${x + w * .4} ${y + h * .74} ${x + w + 5} ${y + h * .79} V${y + h + 5} H${x - 5}Z`, o.lawn || '#a9b765', 1.8, '#5d6b34');
  return s + (o.front || '');
}

// The room. o.view: options for kitchenViewCake7 (or o.viewArt, a drawing of
// its own); o.sill: things on the window sill; o.winTap: the name of the
// tap, if the window has one.
function kitchenCake7(o = {}) {
  const [x, y, w, h] = WINCake7;
  let s = rct(-10, -10, 1220, 660, '#f0dfb8', 0, 'none');
  // the limewashed wall, rubbed thin here and there
  const r = rng(77);
  for (let i = 0; i < 16; i++) { const px = 300 + r() * 880, py = 60 + r() * 540; s += pth(`M${f(px)} ${f(py)} q${f(12 + r() * 14)} ${f(-6 + r() * 4)} ${f(30 + r() * 26)} ${f(r() * 5)}`, 'none', 2, 'rgba(150,110,60,.28)', { 'stroke-linecap': 'round' }); }
  s += ovenCake7(o) + dresserCake7();
  // the window in its deep reveal
  let win = `<clipPath id="winCake7"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
  win += rct(x - 22, y - 20, w + 44, h + 24, '#e0caa0', 2.6);
  win += `<g clip-path="url(#winCake7)">${o.viewArt || kitchenViewCake7(o.view)}</g>` + rct(x, y, w, h, 'none', 3);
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
  s += herbsCake7(612, 32, '#6f9440', 3) + onionsCake7(668, 32) + panCake7(716, 60, 21);
  // the flagged floor
  s += rct(-10, 644, 1220, 170, '#c9b592', 0, 'none') + ln(-10, 644, 1210, 644, INK, 2.6);
  let d = '';
  for (const yy of [676, 724]) d += `M-10 ${yy}H1210`;
  for (let i = -4; i < 18; i++) d += `M${i * 96} 644L${600 + (i * 96 - 600) * 1.06} 676M${600 + (i * 96 + 48 - 600) * 1.06} 676L${600 + (i * 96 + 48 - 600) * 1.15} 724M${600 + (i * 96 - 600) * 1.15} 724L${600 + (i * 96 - 600) * 1.3} 800`;
  s += pth(d, 'none', 2, '#96825e');
  return s;
}
// A bunch of herbs hung upside down.
function herbsCake7(x, y, col, seed) {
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
function onionsCake7(x, y) {
  let s = ln(x, y, x, y + 86, '#c9a46a', 6);
  for (const [dx, dy, c] of [[-10, 26, 0], [10, 32, 1], [-11, 48, 1], [11, 55, 0], [-8, 71, 0], [9, 79, 1], [0, 94, 0]]) s += circ(x + dx, y + dy, 12, c ? '#b8562e' : '#d8913c', 2) + pth(`M${x + dx - 3} ${y + dy - 9} q-6 9 0 18 M${x + dx + 3} ${y + dy - 9} q5 9 0 18`, 'none', 1, 'rgba(90,40,10,.5)');
  return s;
}
// A copper pan, seen from underneath, on its hook.
function panCake7(x, y, r) {
  return ln(x, y - 28, x, y, INK, 7) + ln(x, y - 28, x, y, '#6a5a4c', 3.6) + circ(x, y + r, r, '#d08048', 2.4) + circ(x, y + r, r * .74, '#e09a62', 1.2, '#a55a2c') + pth(`M${x - r * .5} ${y + r * .7} q${r * .2} ${-r * .4} ${r * .6} ${-r * .42}`, 'none', 2.6, 'rgba(255,255,255,.7)');
}

// The big scrubbed table: its far edge at y 548 (people stand behind it),
// its near edge at 618. o.x0, o.x1: its near corners; o.on: things on it.
function kitchenTableCake7(o = {}) {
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
function flourCake7(x, y, w, seed) {
  const r = rng(seed);
  let s = ell(x, y, w, w * .13, 'rgba(255,253,245,.9)', 0, 'none') + ell(x + w * .3, y + w * .05, w * .8, w * .1, 'rgba(255,253,245,.7)', 0, 'none');
  for (let i = 0; i < 24; i++) s += circ(x + (r() - .5) * w * 2.7, y + (r() - .5) * w * .3, .8 + r() * 1.8, '#fffdf5', 0, 'none');
  return s;
}

/* ---------- the princess, baking ---------- */
// A linen pinafore over her blue gown: bib, straps, a pocket, and flour.
function apronCake7(G) {
  const w = G.shW * .6, y = G.shY + G.H * .07, wy = G.waistY, b = -G.H * .13;
  let s = pth(`M${f(-w * .9)} ${f(y)} L${f(-w * 1.05)} ${f(G.shY - G.H * .01)} M${f(w * .9)} ${f(y)} L${f(w * 1.05)} ${f(G.shY - G.H * .01)}`, 'none', 8, INK) + pth(`M${f(-w * .9)} ${f(y)} L${f(-w * 1.05)} ${f(G.shY - G.H * .01)} M${f(w * .9)} ${f(y)} L${f(w * 1.05)} ${f(G.shY - G.H * .01)}`, 'none', 5, '#f4ead2');
  s += pth(`M${f(-w)} ${f(y)} Q0 ${f(y + G.H * .012)} ${f(w)} ${f(y)} L${f(G.tw * .98)} ${f(wy)} L${f(G.tw * 1.3)} ${f(b)} Q0 ${f(b + G.H * .02)} ${f(-G.tw * 1.3)} ${f(b)} L${f(-G.tw * .98)} ${f(wy)}Z`, '#f4ead2', 2.2);
  s += rct(-G.tw * 1.02, wy - G.H * .018, G.tw * 2.04, G.H * .032, '#e2d3b0', 1.6);
  s += pth(`M${f(-w * .4)} ${f(wy + G.H * .05)} L${f(-w * .6)} ${f(b - 6)} M${f(w * .4)} ${f(wy + G.H * .05)} L${f(w * .6)} ${f(b - 6)} M${f(-w * .5)} ${f(y + G.H * .05)} l${f(-w * .06)} ${f(G.H * .09)}`, 'none', 1.3, 'rgba(120,90,50,.45)');
  return s;
}
// Flour on her nose, and a smudge on one cheek.
function flourNoseCake7(cx, cy, r) {
  const st = 'rgba(160,120,90,.35)', dab = (x, y, q) => ell(cx + x * r, cy + y * r, q * r * 1.1, q * r, '#fffef8', .9, st);
  return dab(.02, .13, .135) + dab(-.14, .2, .045) + dab(.56, .3, .1) + dab(.68, .2, .05) + dab(-.3, -.42, .05);
}
const BAKERCake7 = Object.assign({}, PRINCESS, { rolled: true, front: apronCake7, more: flourNoseCake7 });

// Where one arm's elbow and hand go (side -1: the arm on the left of the
// picture), as person() works them out, for a pose in EXTRA_POSES.
function armCake7(sp, pose, side) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, shY = headCY + r * .92 + H * .03, shW = H * .14;
  return EXTRA_POSES[pose]({ sx: side * shW * .86, sy: shY + H * .03, side, H, r, headCY, shW, tw: shW * .8 * 1.08, waistY: shY + H * sp.torso });
}
// The forearms, hands and rolled cuffs, drawn again on top of whatever is
// on the table. poses: { L, R } (leave one out to skip it); o.cuff: the
// colour of the rolled sleeve; o.dough: how far up the arm the dough comes
// (0 to 1); flour dusts the hands in any case.
function forearmsCake7(sp, poses, o = {}) {
  let s = '';
  const w = sp.H * .06;
  for (const k of ['L', 'R']) {
    if (!poses[k]) continue;
    const [e, h] = armCake7(sp, poses[k], k === 'L' ? -1 : 1), at = t => [e[0] + (h[0] - e[0]) * t, e[1] + (h[1] - e[1]) * t];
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
function doughCake7(w, h) {
  return pth(`M${f(-w / 2)} 0 C${f(-w * .56)} ${f(-h * .6)} ${f(-w * .36)} ${f(-h)} ${f(-w * .16)} ${f(-h * .86)} C${f(-w * .06)} ${f(-h * .78)} ${f(w * .06)} ${f(-h * .78)} ${f(w * .16)} ${f(-h * .88)} C${f(w * .38)} ${f(-h * 1.02)} ${f(w * .56)} ${f(-h * .6)} ${f(w / 2)} 0 Q0 ${f(h * .2)} ${f(-w / 2)} 0Z`, '#f8ebcf', 2.6) +
    pth(`M${f(-w * .34)} ${f(-h * .24)} Q${f(-w * .2)} ${f(-h * .06)} ${f(-w * .04)} ${f(-h * .2)} M${f(w * .14)} ${f(-h * .14)} Q${f(w * .28)} ${f(-h * .04)} ${f(w * .38)} ${f(-h * .3)}`, 'none', 2, '#d8bd8a', { 'stroke-linecap': 'round' }) +
    pth(`M${f(-w * .38)} ${f(-h * .5)} Q${f(-w * .32)} ${f(-h * .8)} ${f(-w * .2)} ${f(-h * .74)}`, 'none', 4, 'rgba(255,255,255,.8)', { 'stroke-linecap': 'round' });
}
// The big earthenware bowl of rising dough, its foot's middle at (0, 0): w
// across the rim. The dough under its cloth (class puffCake7, which a tap can
// swell) has its top at about y = -1.08 w. o.on: whoever is on top of it,
// in a group (class liftCake7) that rides up with the dough.
function doughBowlCake7(w, o = {}) {
  const h = w * .52, rim = -h, dh = w * (o.high || .3), c = '#fbf6e6';
  const top = rim - dh;
  let s = ell(0, 0, w * .4, w * .04, 'rgba(60,35,15,.3)', 0, 'none') + ell(0, rim, w / 2, w * .1, '#8a4a26', 2.6);
  let cl = pth(`M${f(-w * .46)} ${f(rim + w * .03)} C${f(-w * .46)} ${f(top + dh * .1)} ${f(-w * .24)} ${f(top)} 0 ${f(top)} C${f(w * .24)} ${f(top)} ${f(w * .46)} ${f(top + dh * .1)} ${f(w * .46)} ${f(rim + w * .03)} Q0 ${f(rim + w * .16)} ${f(-w * .46)} ${f(rim + w * .03)}Z`, c, 2.6);
  // the cloth's blue stripes, over the hill of the dough
  for (const k of [-.3, -.26, .26, .3]) cl += pth(`M${f(k * w)} ${f(rim + w * .06)} C${f(k * w * 1.02)} ${f(rim - dh * .5)} ${f(k * w * .8)} ${f(rim - dh * .84)} ${f(k * w * .62)} ${f(top + dh * .1)}`, 'none', w * .014, '#5f8fcf');
  // (one cloth stays put, so that nothing dark shows as the other swells)
  s += cl + `<g class="puffCake7">${cl}</g>` + (o.on ? `<g class="liftCake7" style="--rise:${f(-.7 * (dh + w * .097))}px">${g(`translate(0,${f(top + w * .025)})`, o.on)}</g>` : '');
  // the bowl in front, and the cloth's corners hanging over its rim
  s += pth(`M${f(-w / 2)} ${f(rim)} C${f(-w * .48)} ${f(-h * .4)} ${f(-w * .34)} ${f(-h * .06)} ${f(-w * .24)} 0 H${f(w * .24)} C${f(w * .34)} ${f(-h * .06)} ${f(w * .48)} ${f(-h * .4)} ${f(w / 2)} ${f(rim)} Q0 ${f(rim + w * .2)} ${f(-w / 2)} ${f(rim)}Z`, '#c67a44', 2.8);
  s += pth(`M${f(-w * .465)} ${f(-h * .6)} Q0 ${f(-h * .28)} ${f(w * .465)} ${f(-h * .6)}`, 'none', w * .035, '#f0dfb8') + pth(`M${f(-w * .4)} ${f(-h * .5)} Q${f(-w * .34)} ${f(-h * .2)} ${f(-w * .24)} ${f(-h * .1)}`, 'none', w * .02, 'rgba(255,255,255,.4)', { 'stroke-linecap': 'round' });
  const hem = dy => `C${f(w * .47)} ${f(rim + w * (.13 + dy))} ${f(w * .4)} ${f(rim + w * (.19 + dy))} ${f(w * .3)} ${f(rim + w * (.17 + dy))} S${f(w * .14)} ${f(rim + w * (.25 + dy))} ${f(w * .02)} ${f(rim + w * (.21 + dy))} S${f(-w * .16)} ${f(rim + w * (.25 + dy))} ${f(-w * .26)} ${f(rim + w * (.18 + dy))} S${f(-w * .46)} ${f(rim + w * (.17 + dy))} ${f(-w * .485)} ${f(rim + w * (.04 + dy))}`;
  s += pth(`M${f(-w * .49)} ${f(rim)} Q0 ${f(rim + w * .2)} ${f(w * .49)} ${f(rim)} L${f(w * .485)} ${f(rim + w * .04)} ${hem(0)}Z`, c, 2.4) + pth(`M${f(w * .482)} ${f(rim + w * .015)} ${hem(-.025)}`, 'none', w * .014, '#5f8fcf');
  return s;
}
// A tap that slowly swells the dough and lifts whoever is on it.
function swellCake7(c, ms) { c.once(c.el, 'risingCake7', ms); }

// Boots's own drawing with something more on his head (icing), so that it
// moves with it: the head is the last thing bootsCat('sit') draws.
function withHeadCake7(cat, extra) { return cat.slice(0, cat.lastIndexOf('</g>')) + extra + '</g>'; }

// A straw-lined bowl of eggs, and a honey pot (their feet at 0, 0).
function eggsCake7() {
  let s = ell(0, -24, 44, 10, '#6e4a26', 2);
  for (const [x, y, c] of [[-24, -31, '#f2d9b8'], [-2, -35, '#e2b48a'], [21, -31, '#fbf3e2'], [-12, -27, '#fbf3e2'], [11, -26, '#d9a276']]) s += ell(x, y, 11.5, 14, c, 2) + ell(x - 4, y - 5, 2.6, 4, 'rgba(255,255,255,.75)', 0, 'none');
  return s + pth('M-44 -24 Q-38 0 -18 0 H18 Q38 0 44 -24 Q0 -10 -44 -24Z', '#fbf8ee', 2.4) + pth('M-39 -13 Q0 0 39 -13', 'none', 4, '#3f68b0');
}
function honeyPotCake7() {
  let s = pth('M-24 0 C-38 -10 -38 -40 -26 -52 H26 C38 -40 38 -10 24 0Z', '#d99a3a', 2.4) + ell(0, -52, 27, 7, '#8a4a1e', 2.4) + ell(0, -50.5, 22, 4.6, '#f2b430', 1.2, '#a86a1a');
  s += pth('M-22 -51 q-2 16 3 20 q5 -4 3 -18Z', '#f2b430', 1.4, '#a86a1a') + pth('M-29 -36 Q-33 -24 -27 -12', 'none', 4, 'rgba(255,245,210,.6)', { 'stroke-linecap': 'round' });
  // a bee painted on the front
  return s + ell(4, -22, 11, 7.5, '#f8dc6a', 1.8) + pth('M1 -29 v14 M7 -29 v14', 'none', 3, INK) + ell(1, -32, 6, 4, '#fffdf6', 1.4, INK, { transform: 'rotate(-20 1 -32)' }) + ell(9, -32, 6, 4, '#fffdf6', 1.4, INK, { transform: 'rotate(20 9 -32)' });
}

/* ---------- page 7: Cake7 ---------- */
// The princess made the wedding cake herself, with flour from the king’s
// grain store, eggs from the farm and honey from the mountain. The turnip
// farmer brought a turnip.

// one arm up to set the last little fir on top; the other holding a plate
EXTRA_POSES.topCake7 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .03], [sx + side * H * .2, sy - H * .13]];
EXTRA_POSES.plateCake7 = ({ sx, sy, side, H }) => [[sx + side * H * .06, sy + H * .16], [side * H * .02, sy + H * .2]];
// both arms round an enormous turnip
EXTRA_POSES.hugCake7 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .13], [side * H * .172, sy + H * .225]];

// A little fir made of sugar, h tall, its foot at (0, 0): pale green
// icing, dusted white.
function sugarFirCake7(h) {
  let s = rct(-h * .06, -h * .16, h * .12, h * .16, '#e8c896', 1.2);
  for (const [y, w] of [[-.1, .34], [-.36, .27], [-.62, .19]]) s += pth(`M${f(-w * h)} ${f(y * h)} Q0 ${f((y + .07) * h)} ${f(w * h)} ${f(y * h)} L0 ${f((y - .4) * h)}Z`, '#a9d49a', 1.6) + pth(`M${f(-w * h * .9)} ${f((y - .03) * h)} q${f(w * h * .45)} ${f(h * .06)} ${f(w * h * .9)} ${f(h * .01)} t${f(w * h * .9)} ${f(-h * .01)}`, 'none', h * .045, '#ffffff', { 'stroke-linecap': 'round' });
  return s;
}
// A tier of the cake: w across, h high, its foot's middle at (0, 0), white
// icing hanging over the edge in drips.
function tierCake7(w, h, seed) {
  const r = rng(seed), a = w / 2, e = w * .075;
  let s = pth(`M${f(-a)} ${f(-h)} V0 Q0 ${f(e * 2)} ${f(a)} 0 V${f(-h)}Z`, '#f6dfae', 2.6);
  s += pth(`M${f(-a)} ${f(-h * .3)} Q0 ${f(-h * .3 + e * 2)} ${f(a)} ${f(-h * .3)}`, 'none', 5, '#e0a63e') + pth(`M${f(a * .7)} ${f(-h + e)} V${f(e * .9)} Q${f(a * .9)} ${f(e * .6)} ${f(a)} 0 V${f(-h)}Z`, 'rgba(150,100,40,.16)', 0, 'none');
  let d = `M${f(-a)} ${f(-h)}`;
  const n = Math.round(w / 22);
  for (let i = 0; i < n; i++) {
    const x0 = -a + w * i / n, x1 = -a + w * (i + 1) / n, sag = x => e * (1 - (x / a) * (x / a)), L = h * (.16 + r() * .24);
    d += ` L${f(x0)} ${f(-h + sag(x0) + 5)} Q${f(x0 + 1)} ${f(-h + sag(x0) + L + 5)} ${f((x0 + x1) / 2)} ${f(-h + sag((x0 + x1) / 2) + L + 6)} Q${f(x1 - 1)} ${f(-h + sag(x1) + L + 5)} ${f(x1)} ${f(-h + sag(x1) + 5)}`;
  }
  return s + pth(d + ` V${f(-h)}Z`, '#fffdf8', 2.2) + ell(0, -h, a, e, '#fffdf8', 2.4);
}
// The wedding cake, on its stand, its foot at (0, 0), about 330 tall.
function weddingCakeCake7() {
  let s = pth('M-44 0 Q-14 -8 -14 -26 H14 Q14 -8 44 0Z', '#fbf8ee', 2.4) + ell(0, -28, 142, 14, '#fbf8ee', 2.6) + pth('M-138 -26 Q0 2 138 -26', 'none', 4, '#3f68b0');
  const tiers = [[236, 84, -34], [168, 76, -122], [104, 66, -200]];
  tiers.forEach(([w, h, y], i) => { s += g(`translate(0,${y})`, tierCake7(w, h, 21 + i)); });
  // sugar flowers in swags on every tier: the mountain's own, poppies,
  // cornflowers, buttercups and daisies
  const flowers = (w, y, n, sz, k0) => { let q = ''; for (let i = 0; i < n; i++) { const t = -1 + 2 * (i + .5) / n, x = t * w * .47, yy = y + w * .075 * (1 - t * t) + (i % 2 ? 7 : 0); q += g(`translate(${f(x - sz * .4)},${f(yy + sz * .3)}) rotate(${i % 2 ? 30 : 150})`, leaf7(sz * .9, '#8fc07a')) + g(`translate(${f(x)},${f(yy)})`, wildflower7((i + k0) % 4, sz)); } return q; };
  s += flowers(236, -52, 9, 25, 0) + flowers(168, -138, 7, 23, 1) + flowers(104, -214, 5, 20, 2);
  // little sugar firs standing on the ledges, like the mountain's forest
  for (const [x, y, h] of [[-101, -116, 44], [101, -116, 44], [-88, -112, 34], [88, -112, 34], [-68, -196, 40], [68, -196, 40]]) s += g(`translate(${x},${y})`, sugarFirCake7(h));
  s += g('translate(32,-266)', sugarFirCake7(44)) + g('translate(4,-262)', sugarFirCake7(62));
  return s;
}
// The turnip farmer's turnip, r in radius, its middle at (0, 0), leaves up.
function hugeTurnipCake7(r) {
  let s = '';
  for (const [a, L, c] of [[-46, 1.15, '#5f8f3a'], [44, 1.2, '#5f8f3a'], [-22, 1.45, '#76a848'], [22, 1.4, '#6c9e42'], [0, 1.6, '#83b552']]) {
    const w = r * .27, l = r * L;
    s += g(`translate(0,${f(-r * .8)}) rotate(${a})`, pth(`M0 0 L${f(-w * .2)} ${f(-l * .3)} Q${f(-w * 1.3)} ${f(-l * .42)} ${f(-w * .8)} ${f(-l * .56)} Q${f(-w * 1.4)} ${f(-l * .7)} ${f(-w * .6)} ${f(-l * .82)} Q0 ${f(-l * 1.08)} ${f(w * .6)} ${f(-l * .82)} Q${f(w * 1.4)} ${f(-l * .7)} ${f(w * .8)} ${f(-l * .56)} Q${f(w * 1.3)} ${f(-l * .42)} ${f(w * .2)} ${f(-l * .3)}Z`, c, 2.4) + pth(`M0 0 L0 ${f(-l * .9)} M0 ${f(-l * .5)} l${f(-w * .6)} ${f(-l * .08)} M0 ${f(-l * .6)} l${f(w * .6)} ${f(-l * .1)}`, 'none', r * .045, '#dfe8b8'));
  }
  const body = `M0 ${f(-r * .88)} C${f(r * .7)} ${f(-r * 1.0)} ${f(r * 1.12)} ${f(-r * .5)} ${f(r * 1.06)} ${f(r * .02)} C${f(r * .98)} ${f(r * .62)} ${f(r * .3)} ${f(r * .74)} ${f(r * .1)} ${f(r * .96)} Q${f(r * .03)} ${f(r * 1.2)} ${f(-r * .1)} ${f(r * 1.3)} Q${f(-r * .04)} ${f(r * 1.1)} ${f(-r * .1)} ${f(r * .96)} C${f(-r * .3)} ${f(r * .74)} ${f(-r * .98)} ${f(r * .62)} ${f(-r * 1.06)} ${f(r * .02)} C${f(-r * 1.12)} ${f(-r * .5)} ${f(-r * .7)} ${f(-r * 1.0)} 0 ${f(-r * .88)}Z`;
  s += pth(body, '#fbf3e4', 3) + pth(`M0 ${f(-r * .88)} C${f(r * .7)} ${f(-r * 1.0)} ${f(r * 1.12)} ${f(-r * .5)} ${f(r * 1.06)} ${f(r * .0)} Q${f(r * .7)} ${f(r * .2)} ${f(r * .4)} ${f(r * .02)} T${f(-r * .3)} ${f(r * .06)} T${f(-r * 1.06)} 0 C${f(-r * 1.12)} ${f(-r * .5)} ${f(-r * .7)} ${f(-r * 1.0)} 0 ${f(-r * .88)}Z`, '#a8508e', 0, 'none') + pth(body, 'none', 3);
  return s + pth(`M${f(-r * .78)} ${f(-r * .3)} Q${f(-r * .66)} ${f(-r * .62)} ${f(-r * .34)} ${f(-r * .7)}`, 'none', r * .1, 'rgba(255,255,255,.55)', { 'stroke-linecap': 'round' }) + pth(`M${f(-r * .3)} ${f(r * .5)} q${f(r * .2)} ${f(r * .08)} ${f(r * .4)} 0 M${f(r * .1)} ${f(r * .68)} q${f(r * .12)} ${f(r * .04)} ${f(r * .24)} ${f(-r * .04)}`, 'none', 2, '#c9b894');
}
const CAKECake7 = [722, 606], TURNIPCake7 = [988, 521], CATCake7 = [386, 612, 1.55];
function pCake7() {
  let s = kitchenCake7({ view: { stage: 'forest', season: 'summer', lawn: '#a8cc72' } });
  // the princess, setting the last sugar fir on the top
  const k = 2.12, at = `translate(536,776) scale(${k})`, poses = { L: 'plateCake7', R: 'topCake7' };
  s += g(at, person(BAKERCake7, { arms: poses, face: { eyes: 'open', look: 1, mouth: 'smile' }, altFace: { eyes: 'wide', mouth: 'O', brows: 'shock' } }), { class: 'gaspCake7' });
  // the turnip farmer, dressed for the wedding from the neck up, behind the
  // end of the table: he and his turnip dip and thud down together
  const fk = 1.98, fat = `translate(988,777) scale(${fk})`, fp = { L: 'hugCake7', R: 'hugCake7' };
  s += `<g class="dipCake7">${g(fat, person(TURNIP_FARMER, { arms: fp, face: { eyes: 'open', look: -1, mouth: 'grin' } }))}</g>`;
  s += kitchenTableCake7();
  s += flourCake7(520, 604, 110, 5);
  const [cx, cy] = CAKECake7;
  s += g(`translate(${cx},${cy})`, `<g class="wobbleCake7">${weddingCakeCake7()}</g>`);
  // her arms, over the table: a plate of sugar flowers in one hand
  const pl = armCake7(BAKERCake7, 'plateCake7', -1)[1], tp = armCake7(BAKERCake7, 'topCake7', 1)[1];
  s += g(at, g(`translate(${f(pl[0] + 9)},${f(pl[1] - 1)})`, ell(0, 0, 26, 6, '#fbf8ee', 1.6) + pth('M-24 1 Q0 9 24 1', 'none', 2, '#3f68b0') + [[-14, -4, 0], [-3, -6, 1], [9, -5, 2], [17, -3, 3], [2, -1, 0]].map(([x, y, q]) => g(`translate(${x},${y})`, wildflower7(q, 9))).join('')) + forearmsCake7(BAKERCake7, poses) + g(`translate(${f(tp[0] + 2)},${f(tp[1] - 4)})`, sugarFirCake7(21)));
  s += g('translate(558,617)', honeyPotCake7());
  // the turnip and the farmer's arms round it
  const [tx, ty] = TURNIPCake7;
  s += `<g data-tap="turnipCake7" data-px="${tx}" data-py="${ty - 150}"><g class="dipCake7">${g(`translate(${tx},${ty}) rotate(66)`, hugeTurnipCake7(80))}${g(fat, ['L', 'R'].map(q => { const [e, h] = armCake7(TURNIP_FARMER, 'hugCake7', q === 'L' ? -1 : 1); return limb(`M${pt(e)} L${pt(h)}`, TURNIP_FARMER.H * .06, TURNIP_FARMER.shirt) + circ(h[0], h[1], TURNIP_FARMER.H * .04, TURNIP_FARMER.skin, 2.2); }).join(''))}</g></g>`;
  // the flour from the king's grain store
  s += g('translate(196,794)', grainSack(146, 190, '#dcc79c', 'sheaf'));
  // Boots, on the table, by the icing bowl. Under the icing he is himself.
  const [bx, by, bk] = CATCake7;
  let icing = pth('M-21 -74 C-25 -92 -10 -96 0 -94 C10 -96 25 -92 21 -74 C22 -62 12 -52 8 -56 C4 -50 -2 -48 -5 -55 C-12 -50 -22 -62 -21 -74Z', '#fffdf8', 2.2) + ell(-9, -77, 4.6, 5, CAT.eye, 1.4) + ell(-9, -76.6, 2.2, 3.4, INK, 0, 'none') + ell(9, -77, 4.6, 5, CAT.eye, 1.4) + ell(9, -76.6, 2.2, 3.4, INK, 0, 'none') + pth('M-3 -69 L3 -69 L0 -66Z', CAT.pink, 1) + pth('M0 -66 q-2 4 -5 3 M0 -66 q2 4 5 3', 'none', 1.4) + pth('M1 -62 q4 7 8 2', CAT.pink, 1.4) + g('translate(-3,-93)', sugarFirCake7(17));
  s += `<g data-tap="bootsCake7" data-px="${bx}" data-py="${by - 185}">${rct(bx - 66, by - 160, 128, 166, 'transparent', 0, 'none')}${g(`translate(${bx},${by}) scale(${bk})`, withHeadCake7(bootsCat('sit', { eyes: 'bright' }), `<g class="icedCake7">${icing}</g>`))}`;
  s += g(`translate(${bx - 2},${by + 8})`, pth('M-46 -44 Q-40 0 -18 0 H18 Q40 0 46 -44Z', '#fbf8ee', 2.6) + pth('M-41 -22 Q0 -10 41 -22', 'none', 5, '#3f68b0') + ell(0, -44, 46, 9, '#fffdf8', 2.4) + pth('M-30 -45 Q-18 -60 -4 -48 Q8 -62 22 -48 Q30 -52 34 -44', '#fffdf8', 2)) + '</g>';
  s += g('translate(480,617) scale(.88)', eggsCake7());
  return s;
}
const ROBIN_Cake7 = [838, 329, .92, false];
const TAPS_Cake7 = {
  turnipCake7(c) {
    c.once(c.pg.querySelector('.pic svg') || c.svg, 'thudCake7', 3400);
    c.pop(TURNIPCake7[0], TURNIPCake7[1] - 150, 'THUD!', 48, 420);
    c.pop(CAKECake7[0] - 30, CAKECake7[1] - 350, 'wobble… wobble…', 32, 900);
    c.pop(CAKECake7[0] - 150, CAKECake7[1] - 366, 'phew!', 32, 2700);
  },
  bootsCake7(c) {
    c.once(c.el, 'splotCake7', 4200);
    c.pop(+c.el.dataset.px, +c.el.dataset.py + 14, 'splot!', 38, 450);
    c.pop(+c.el.dataset.px + 10, +c.el.dataset.py - 4, 'mmmrrp!', 34, 1900);
  }
};
const NOTE_Cake7 = 'The manor kitchen, as in Part Six: the brick bread oven glowing on the left, the dresser of blue and white plates, the scrubbed table, and the window of four lights, but now the mountain in it is green with tall trees. The princess, in her linen apron with her sleeves rolled and flour on her nose, reaches up to set the last little sugar fir on top of a tall three-tiered wedding cake, iced, banded with honey, and covered with sugar flowers like the mountain’s and sugar firs like its forest. Round her are the flour sack with the wheat sheaf, a bowl of eggs and a honey pot with a bee on it. The turnip farmer, in his stripy cap, proudly holds out one enormous turnip. Boots sits on the table with his eyes on the bowl of icing, and the robin is on the window sill. Tap the turnip: it comes down on the table, “THUD!”, and the whole cake goes “wobble… wobble…” while the princess holds her breath; then “phew!”. Tap Boots: “splot!”, his face goes into the bowl and comes up all icing, with a little sugar fir on top, “mmmrrp!”. Beside it, how a cake gets its bubbles: eggs being beaten into froth, “beating folds in air”; the cake in the oven, its bubbles swelling, “heat makes the air swell”; and a slice, full of holes, “the egg sets firm round it”. Under it: “A cake is a froth that has been baked.”';

function vCake7() {
  let s = vigSheet('How a Cake Gets Its Bubbles', 107, 30);
  const bub = (x, y, q) => circ(x, y, q, '#fffdf6', 1.8, '#c09a50');
  const r = rng(73);
  // 1: beating
  s += ell(112, 268, 76, 15, '#a86a34', 2.4) + pth('M40 262 C40 232 70 222 90 230 C104 208 136 212 142 230 C166 224 186 240 184 262 Q112 288 40 262Z', '#fbe9a8', 2.4);
  for (const [x, y, q] of [[62, 252, 7], [80, 242, 6], [98, 254, 8], [120, 240, 6], [138, 254, 7], [160, 246, 6], [110, 226, 5], [74, 262, 5], [150, 264, 5]]) s += bub(x, y, q);
  s += pth('M36 266 C42 306 70 326 84 326 H140 C154 326 182 306 188 266 Q112 296 36 266Z', '#c67a44', 2.6) + pth('M46 294 Q112 318 178 294', 'none', 4, '#f0dfb8');
  s += g('translate(132,232) rotate(28)', ln(0, -40, 0, -124, INK, 13) + ln(0, -40, 0, -124, '#b0844f', 8) + [-18, -9, 0, 9, 18].map(k => pth(`M0 -42 C${k * 1.7} -26 ${k * 1.5} 8 0 14`, 'none', 2.6, '#6d777e')).join(''));
  s += pth('M62 156 q-16 26 2 54 m-12 -6 l13 8 l4 -15', 'none', 2.8, SEPIA, { 'stroke-linecap': 'round' });
  s += note(68, 142, 'air', 25, 'middle');
  // 2: the oven
  s += pth('M214 326 V218 C214 122 386 122 386 218 V326Z', '#a5563a', 2.6) + pth('M232 326 V222 C232 146 368 146 368 222 V326Z', '#5a2414', 2.4) + pth('M236 324 Q300 296 364 324Z', '#e8842a', 0, 'none');
  s += pth('M250 276 C246 220 268 212 300 212 C332 212 354 220 350 276Z', '#f2c668', 2.4);
  for (const [x, y, q] of [[272, 238, 9], [296, 232, 11], [324, 240, 10], [284, 260, 9], [310, 260, 11], [334, 262, 7], [264, 262, 6]]) s += bub(x, y, q);
  s += pth('M244 274 H356 L350 306 H250Z', '#8f979c', 2.4) + pth('M300 200 v-28 m-9 10 l9 -11 l9 11 M262 206 l-10 -20 M338 206 l10 -20', 'none', 3, '#ffd98a', { 'stroke-linecap': 'round' });
  // 3: the slice
  s += pth('M416 236 L566 222 L566 306 L416 322Z', '#f8dc98', 2.6);
  for (const [x, y, q] of [[436, 254, 7], [460, 248, 9], [488, 249, 7], [514, 242, 9], [542, 241, 7], [432, 300, 8], [458, 296, 7], [484, 295, 10], [514, 290, 7], [542, 285, 9]]) s += ell(x, y, q * 1.05, q * .85, '#fff6d8', 2, '#b88434');
  s += pth('M416 279 L566 264', 'none', 7, '#e0a63e') + pth('M416 236 L520 190 L566 222Z', '#fffdf8', 2.6) + pth('M416 236 L566 222 V232 q-8 12 -16 2 q-10 16 -22 2 q-12 18 -24 2 q-12 16 -24 3 q-12 14 -24 2 q-12 14 -22 2 q-10 10 -18 -1Z', '#fffdf8', 2);
  s += g('translate(512,214)', wildflower7(0, 24)) + g('translate(486,220)', wildflower7(3, 18));
  s += pth('M194 240 h10 m-5 -6 l7 6 l-7 6 M394 240 h16 m-7 -7 l8 7 l-8 7', 'none', 3, SEPIA, { 'stroke-linecap': 'round' });
  s += note(112, 360, 'beating folds', 25, 'middle') + note(112, 388, 'in air', 25, 'middle');
  s += note(300, 360, 'heat makes', 25, 'middle') + note(300, 388, 'the air swell', 25, 'middle');
  s += note(490, 360, 'the egg sets', 25, 'middle') + note(490, 388, 'firm round it', 25, 'middle');
  return s + note(300, 446, 'A cake is a froth that has been baked.', 26, 'middle');
}

/* ---------- page 13: Afternoon7 ---------- */
// In the afternoons they baked with the princess, up to their elbows in
// dough. And while it rose, there was nothing to do but wait, and talk, and
// lick the honey spoon.

// the princess: one arm round the eldest, the other hand resting on the
// dough; the eldest: one hand explaining
EXTRA_POSES.roundAfternoon7 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [sx + side * H * .2, sy + H * .2]];
EXTRA_POSES.restAfternoon7 = ({ sx, sy, side, H, waistY }) => [[sx + side * H * .09, sy + H * .15], [side * H * .11, waistY + H * .045]];
EXTRA_POSES.tellAfternoon7 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [sx + side * H * .2, sy + H * .02]];
// the middle one: the honey spoon held up high
EXTRA_POSES.spoonAfternoon7 = ({ sx, sy, side, H }) => [[sx + side * H * .15, sy + H * .06], [sx + side * H * .25, sy - H * .1]];
// the littlest: both arms out to the table, on her right, into the dough
EXTRA_POSES.doughLAfternoon7 = ({ sx, sy, side, H }) => [[sx - H * .15, sy + H * .08], [sx - H * .37, sy + H * .21]];
EXTRA_POSES.doughRAfternoon7 = ({ sx, sy, side, H }) => [[sx - H * .16, sy + H * .16], [sx - H * .48, sy + H * .25]];

// Flour dabbed on a child's face: where, as [x, y, size] in heads.
function dabsAfternoon7(list) {
  return (cx, cy, r) => list.map(([x, y, q]) => ell(cx + x * r, cy + y * r, q * r * 1.1, q * r, '#fffef8', .9, 'rgba(130,100,70,.4)')).join('');
}
// The children, exactly themselves, with their sleeves rolled up and some
// flour on.
function bakingAfternoon7(sp, dabs) {
  const more = sp.more, dab = dabsAfternoon7(dabs);
  return Object.assign({}, sp, {
    rolled: true,
    more: (cx, cy, r, e) => (more ? more(cx, cy, r, e) : '') + dab(cx, cy, r)
  });
}
const POTAfternoon7 = [860, 604];
function pAfternoon7() {
  let s = kitchenCake7({ view: { stage: 'forest', season: 'summer', sky: ['#a9cfe6', '#fbe9b8'], lawn: '#b6cf6e' } });
  // the late sun, slanting in
  s += pth('M790 350 L1150 350 L1010 644 L560 644Z', 'rgba(255,226,140,.26)', 0, 'none');
  const eld = bakingAfternoon7(ELDEST7, [[-.5, .3, .13], [.2, -.45, .08]]), mid = bakingAfternoon7(MIDDLE7, [[.5, .32, .12], [-.1, .14, .1]]), lit = bakingAfternoon7(LITTLEST7, [[0, .14, .14], [-.55, .3, .16], [.55, .34, .12], [.3, -.4, .09]]);
  // the princess listens, looking down at him; the eldest leans on her
  const k = 2.12, pat = `translate(574,776) scale(${k})`, pp = { L: 'roundAfternoon7', R: 'restAfternoon7' };
  s += g(pat, person(BAKERCake7, { arms: pp, face: { eyes: 'open', look: -1, lookDown: true, mouth: 'smile' }, tilt: -7 }));
  const eat = 'translate(424,738) rotate(9) scale(2.02)', ep = { L: 'tellAfternoon7', R: 'down' };
  s += g(eat, person(eld, { arms: ep, face: { eyes: 'open', look: 1, mouth: 'talk', brows: 'shock' }, tilt: 8 }));
  // the middle princess, on a box to reach, with the spoon and the honey
  const mat = 'translate(742,712) scale(2.02)', mp = { L: 'down', R: 'spoonAfternoon7' };
  s += '<g class="liftAfternoon7">' + g(mat, person(mid, { arms: mp, face: { eyes: 'open', look: 1, mouth: 'grin' }, tilt: 6 })) + '</g>';
  s += kitchenTableCake7({ x1: 1015 });
  s += flourCake7(580, 602, 150, 9) + flourCake7(960, 606, 60, 12);
  s += g('translate(414,614) scale(.85)', eggsCake7());
  s += g('translate(588,608)', doughCake7(170, 52)) + g(pat, forearmsCake7(BAKERCake7, { R: pp.R }));
  s += g(eat, forearmsCake7(eld, { L: ep.L }, { cuff: '#fbf6ea' }));
  // the honey: pot, spoon and string. Tap it and up she goes on
  // tiptoe, the honey pulling out longer and longer
  const [hx, hy] = POTAfternoon7, hand = armCake7(MIDDLE7, 'spoonAfternoon7', 1)[1], sx = 742 + hand[0] * 2.02, sy = 712 + hand[1] * 2.02;
  s += `<g data-tap="spoonAfternoon7" data-px="${hx}" data-py="${f(sy - 90)}">${rct(hx - 34, sy - 60, 120, hy - sy + 60, 'transparent', 0, 'none')}${g(`translate(${hx + 20},${hy}) scale(1.12)`, honeyPotCake7())}`;
  s += `<g class="stringAfternoon7" style="--pull:${f(1 + 62 / (hy - 49 - sy))}">${pth(`M${f(hx + 16)} ${f(sy - 8)} C${f(hx + 16)} ${f(sy + 8)} ${f(hx + 20)} ${f(sy + 14)} ${f(hx + 20)} ${f(sy + 30)} L${f(hx + 21)} ${hy - 57} H${f(hx + 27)} L${f(hx + 28)} ${f(sy + 30)} C${f(hx + 28)} ${f(sy + 14)} ${f(hx + 36)} ${f(sy + 8)} ${f(hx + 36)} ${f(sy - 8)}Z`, '#f2b430', 1.8, '#a86a1a')}</g>`;
  s += `<g class="liftAfternoon7">${limb(`M${f(sx - 6)} ${f(sy + 6)} L${f(hx + 22)} ${f(sy - 12)}`, 5, '#c99a5c')}${ell(hx + 28, sy - 12, 17, 11, '#e0b478', 2.4)}${ell(hx + 28, sy - 12, 14, 8, '#f2b430', 1.4, '#a86a1a')}</g>`;
  s += '<g class="liftAfternoon7">' + g(mat, forearmsCake7(mid, { R: mp.R }, { cuff: '#7ba5de' })) + '</g></g>';
  // the littlest, up on a chair at the end of the table, dough to the elbows
  s += g('translate(1108,0)', [[-50, 0], [42, 0]].map(([x]) => pth(`M${x} 660 h13 l2 132 h-13Z`, '#8a5f3a', 2.4)).join('') + pth('M46 470 h15 l4 180 h-15Z', '#8a5f3a', 2.4) + pth('M-58 650 H60 L68 668 H-64Z', '#a87a4e', 2.6) + rct(-40, 720, 84, 9, '#8a5f3a', 2));
  const lat = 'translate(1100,662) scale(2.02)', lp = { L: 'doughLAfternoon7', R: 'doughRAfternoon7' };
  s += g('translate(962,611)', doughCake7(124, 56));
  s += g(lat, person(lit, { arms: lp, face: { eyes: 'closed', mouth: 'grin' }, tilt: -6 }) + forearmsCake7(lit, lp, { dough: .74, cuff: '#fffdf6' }));
  s += g('translate(962,611)', pth('M-40 -8 C-34 -34 -8 -42 8 -36 C32 -42 54 -28 58 -6 Q10 6 -40 -8Z', '#f8ebcf', 0, 'none') + pth('M-14 -38 q14 -6 26 2 M26 -36 q14 0 22 8', 'none', 2, '#d8bd8a', { 'stroke-linecap': 'round' }));
  // the dough, rising on the bench by the oven, and Boots tucked in with it
  s += rct(28, 700, 26, 94, '#8a5f3a', 2.4) + rct(284, 700, 26, 94, '#8a5f3a', 2.4) + rct(12, 682, 316, 20, '#b98a58', 2.6, INK, { rx: 3 });
  s += `<g data-tap="bowlAfternoon7" data-px="150" data-py="470">${rct(20, 520, 320, 166, 'transparent', 0, 'none')}${g('translate(126,682)', doughBowlCake7(196, { high: .27 }))}`;
  s += g('translate(252,680) scale(1.72)', `<g class="tuckAfternoon7">${g('rotate(9)', bootsCat('curl'))}</g>`) + '</g>';
  return s;
}
const ROBIN_Afternoon7 = [1122, 329, .92, true];
const TAPS_Afternoon7 = {
  bowlAfternoon7(c) {
    swellCake7(c, 5000);
    c.pop(150, 500, 'up…', 34, 500);
    c.pop(170, 440, 'up…', 38, 1900);
    c.pop(250, 480, 'prrrr…', 34, 2800);
  },
  spoonAfternoon7(c) {
    c.once(c.pg.querySelector('.pic svg') || c.svg, 'pullAfternoon7', 4000);
    c.pop(+c.el.dataset.px + 40, +c.el.dataset.py - 90, 'lo-o-o-ng!', 36, 900);
    c.pop(+c.el.dataset.px + 40, +c.el.dataset.py + 10, 'slurp!', 34, 2900);
  }
};
const NOTE_Afternoon7 = 'The same manor kitchen in warm afternoon light, the mountain green in the window. The princess and her three children are at the big table, all of them floury. She has one arm round the eldest, who leans on her shoulder telling her something very important, and she is listening. The middle princess holds up the honey spoon, a string of honey running down into the pot with the bee on it. The littlest stands on a chair at the end of the table, dough up to her elbows, delighted. The big bowl of dough rises on the bench by the oven, and Boots is asleep, tucked in against it for the warmth. The robin is on the window sill. Tap the bowl: the dough swells slowly up under its cloth, and Boots, leaning on it, is tipped up with it, “up… up… prrrr…”, and down again. Tap the spoon: up she goes on tiptoe, pulling a long, long string of honey, “lo-o-o-ng!”, and down again, “slurp!”. Beside it, why honey never goes off: a jar of honey sorted into what it is made of, “a little water” and “lots of sugar”; and a germ, drawn twice: “a plump germ”, and “in honey, it dries out”, its water drawn out of it in drops. Under it: “Honey pulls the water out of germs, so they can’t grow.”';

function vAfternoon7() {
  let s = vigSheet('Why Honey Never Goes Off', 113, 30);
  // a jar of honey, sorted into what it is made of: mostly sugars, and a
  // little water
  const jar = 'M62 150 C54 158 52 168 52 180 V338 Q52 352 68 352 H176 Q192 352 192 338 V180 C192 168 190 158 182 150Z';
  s += `<clipPath id="jAfternoon7"><path d="${jar}"/></clipPath><g clip-path="url(#jAfternoon7)">` + rct(48, 146, 150, 210, '#f0ae34', 0, 'none') + rct(48, 146, 150, 38, '#8cc4e6', 0, 'none') + pth('M48 184 H198', 'none', 2.4, '#3f6f96');
  const r = rng(74);
  for (let i = 0; i < 40; i++) { const x = 62 + (i % 6) * 21 + r() * 10, y = 196 + Math.floor(i / 6) * 22 + r() * 9; s += rct(x, y, 8, 8, '#ffe39a', 1, '#b87a1e', { transform: `rotate(${f(r() * 80)} ${f(x + 4)} ${f(y + 4)})` }); }
  s += '</g>' + pth(jar, 'none', 2.8) + rct(56, 128, 132, 22, '#c99a5c', 2.6, INK, { rx: 4 }) + pth('M66 196 V320', 'none', 5, 'rgba(255,255,255,.5)', { 'stroke-linecap': 'round' });
  s += pth('M200 148 q10 0 10 9 v2 q0 6 7 6 q-7 0 -7 6 v2 q0 9 -10 9 M200 188 q10 0 10 12 v56 q0 10 7 10 q-7 0 -7 10 v56 q0 12 -10 12', 'none', 2.2, SEPIA);
  s += note(224, 172, 'a little', 25) + note(224, 198, 'water', 25) + note(224, 264, 'lots of', 25) + note(224, 290, 'sugar', 25);
  // a germ, plump; then in honey, shrivelled, its water drawn out
  const drop = (x, y, a) => g(`translate(${x},${y}) rotate(${a})`, pth('M0 -13 q-9 13 -9 18 a9 9 0 0 0 18 0 q0 -5 -9 -18Z', '#8cc4e6', 1.8, '#3f6f96'));
  s += ell(440, 170, 52, 32, '#a9cf7a', 2.6) + ell(440, 170, 40, 21, '#c4e09c', 0, 'none') + circ(425, 163, 4, INK, 0, 'none') + circ(452, 163, 4, INK, 0, 'none') + pth('M428 176 q11 9 22 0', 'none', 2.6);
  for (const a of [150, 180, 210, -30, 0, 30]) { const q = a * Math.PI / 180; s += pth(`M${f(440 + Math.cos(q) * 52)} ${f(170 + Math.sin(q) * 31)} q${f(Math.cos(q) * 9 - 3)} ${f(Math.sin(q) * 9 - 5)} ${f(Math.cos(q) * 20)} ${f(Math.sin(q) * 16)}`, 'none', 2.2, '#5f7f3a'); }
  s += pth('M440 214 v24 m-9 -10 l9 11 l9 -11', 'none', 3, SEPIA, { 'stroke-linecap': 'round' });
  s += pth('M346 262 C366 244 520 244 536 262 C552 290 548 336 530 350 C500 360 380 360 352 350 C332 336 330 290 346 262Z', '#f0ae34', 2.4, '#a86a1a');
  s += pth('M412 294 Q424 286 434 294 Q444 284 456 293 Q470 294 466 306 Q472 318 458 318 Q446 326 436 317 Q424 324 416 316 Q404 308 412 294Z', '#a9b87a', 2.4) + pth('M424 300 l6 5 m0 -5 l-6 5 M446 300 l6 5 m0 -5 l-6 5 M431 313 q8 -5 15 0', 'none', 2.2);
  s += drop(378, 288, 60) + drop(382, 326, 110) + drop(500, 288, -60) + drop(498, 326, -110) + pth('M404 298 l-10 -4 M404 316 l-9 4 M476 298 l10 -4 M476 316 l9 4', 'none', 2.6, '#3f6f96', { 'stroke-linecap': 'round' });
  s += note(440, 122, 'a plump germ', 25, 'middle') + note(440, 384, 'in honey, it dries out', 25, 'middle');
  s += note(122, 384, 'a jar of honey', 25, 'middle');
  s += note(300, 424, 'Honey pulls the water out of germs,', 25, 'middle');
  return s + note(300, 454, 'so they can’t grow.', 25, 'middle');
}
