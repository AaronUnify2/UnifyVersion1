/* =====================================================================
   PART FOUR · the old lord's house
   A grand old house of honey-coloured stone, three gables and tall brick
   chimneys, at the foot of the mountain. Parts Five, Six and Seven use it
   too, so it has two states: as the ogre has left it (o.ogre), and as it
   ought to be. The foot of the front steps at 0,0; about 800 wide and 470
   tall to the chimney tops.
   o.ogre: logs piled against it, garden trampled, a shutter hanging off;
   o.lit: lamps lit in the windows; o.flag: the old lord's flag flying
   (Part Four has only the empty pole).
   ===================================================================== */
const MANOR = { stone: '#dcc79d', shade: '#bda679', roof: '#6d6a80', roofDark: '#514e63', brick: '#a9593f', trim: '#efe3c6', door: '#4f6a50' };

// A stone window of n lights by m, leaded; (x, y) its top left corner.
function manorWindow(x, y, w, h, n, m, o = {}) {
  const pane = o.lit ? '#ffdf8e' : o.dark ? '#4b5560' : '#8fa9b8';
  let s = rct(x - 8, y - 8, w + 16, h + 16, MANOR.trim, 2.6) + rct(x, y, w, h, pane, 2.2) + rct(x, y, w, h, 'url(#leaded)', 0, 'none', { opacity: .35 });
  if (!o.lit) s += pth(`M${f(x + w * .1)} ${f(y + h * .5)} L${f(x + w * .44)} ${f(y + 4)} M${f(x + w * .2)} ${f(y + h * .62)} L${f(x + w * .6)} ${f(y + 8)}`, 'none', 2.4, 'rgba(255,255,255,.45)');
  for (let i = 1; i < n; i++) s += rct(x + w * i / n - 3, y, 6, h, MANOR.trim, 1.6);
  for (let i = 1; i < m; i++) s += rct(x, y + h * i / m - 2.5, w, 5, MANOR.trim, 1.6);
  return s + rct(x - 13, y + h + 7, w + 26, 8, MANOR.shade, 2);
}
// A cluster of tall brick chimneys, the middle of their foot at (x, y).
function manorChimney(x, y, h, n = 2) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const cx = x + (i - (n - 1) / 2) * 27;
    s += rct(cx - 11, y - h, 22, h, MANOR.brick, 2.6) + pth(`M${cx - 11} ${f(y - h * .72)} L${cx + 11} ${f(y - h * .52)} M${cx - 11} ${f(y - h * .48)} L${cx + 11} ${f(y - h * .28)} M${cx - 11} ${f(y - h * .9)} L${cx + 2} ${f(y - h * .78)}`, 'none', 2, '#7b3b28');
    s += rct(cx - 16, y - h - 9, 32, 11, '#c2745a', 2.4) + rct(cx - 8, y - h - 22, 16, 14, '#d08a6a', 2.2);
  }
  return s + rct(x - n * 16, y - 12, n * 32, 14, '#c2745a', 2.4);
}
// One gabled wing: its wall from x0 to x1, eaves at y1, the point at y2.
function manorGable(x0, x1, y1, y2) {
  const m = (x0 + x1) / 2;
  let s = pth(`M${x0} 0 L${x0} ${y1} L${m} ${y2} L${x1} ${y1} L${x1} 0Z`, MANOR.stone, 3) + pth(`M${x0} 0 L${x0} ${y1} L${m} ${y2} L${x1} ${y1} L${x1} 0Z`, 'url(#ashlar)', 0, 'none', { opacity: .3 });
  // coping stones up the slope, with a ball at the top and a step at each foot
  s += pth(`M${x0 - 10} ${y1 + 12} L${x0 - 10} ${y1 - 4} L${m} ${y2 - 14} L${x1 + 10} ${y1 - 4} L${x1 + 10} ${y1 + 12} L${x1 - 4} ${y1 + 12} L${m} ${y2 + 8} L${x0 + 4} ${y1 + 12}Z`, MANOR.trim, 2.8);
  return s + rct(m - 5, y2 - 26, 10, 14, MANOR.trim, 2.2) + circ(m, y2 - 33, 9, MANOR.trim, 2.4);
}
// Ivy climbing a wall: leaves scattered up a few stems.
function manorIvy(seed, pts, n) {
  const r = rng(seed); let s = pth(smooth(pts), 'none', 4, '#4a5a30');
  for (let i = 0; i < n; i++) {
    const t = r() * (pts.length - 1), k = Math.floor(t), u = t - k, a = pts[k], b = pts[Math.min(pts.length - 1, k + 1)];
    const x = a[0] + (b[0] - a[0]) * u + (r() - .5) * 46, y = a[1] + (b[1] - a[1]) * u + (r() - .5) * 26, q = 7 + r() * 5;
    s += pth(`M${f(x)} ${f(y + q)} C${f(x - q * 1.3)} ${f(y + q * .3)} ${f(x - q)} ${f(y - q)} ${f(x)} ${f(y - q * .5)} C${f(x + q)} ${f(y - q)} ${f(x + q * 1.3)} ${f(y + q * .3)} ${f(x)} ${f(y + q)}Z`, ['#5d7a3a', '#6f8c45', '#a8602e', '#4d6a33'][Math.floor(r() * 4)], 1.5);
  }
  return s;
}
// A long log lying on its side, cut end towards us at the left.
function longLog(x, y, len, r, rot = 0) {
  return g(`translate(${f(x)},${f(y)}) rotate(${rot})`, rct(0, -r, len, r * 2, '#7f5732', 2.8, INK, { rx: r }) + pth(`M${r * 2} ${f(-r * .4)} H${f(len * .6)} M${f(len * .3)} ${f(r * .3)} H${f(len * .86)}`, 'none', 1.6, '#573a1f') +
    ell(r * .7, 0, r * .72, r * .96, '#dcae6e', 2.6) + ell(r * .7, 0, r * .42, r * .58, 'none', 1.3, '#a7783f') + circ(r * .7, 0, r * .14, '#a7783f', 0, 'none'));
}

let MANOR_USES = 0;
function manorHouse(o = {}) {
  const M = MANOR, W = { lit: o.lit, dark: o.ogre && !o.lit };
  let s = ell(0, 6, 440, 20, 'rgba(40,40,20,.2)', 0, 'none');
  // chimneys behind the roof
  s += manorChimney(-262, -300, 150, 2) + manorChimney(-96, -318, 128, 2) + manorChimney(250, -304, 152, 3);
  // the long slate roof
  s += pth('M-396 -232 L-336 -352 L336 -352 L396 -232Z', M.roof, 3.2);
  let tiles = '';
  for (let i = 0; i < 7; i++) { let d = `M${-414 + (i % 2) * 9} ${-342 + i * 17}`; for (let k = 0; k < 46; k++) d += ' q9 8 18 0'; tiles += d; }
  s += `<clipPath id="manorRoof${++MANOR_USES}"><path d="M-393 -234 L-334 -350 L334 -350 L393 -234Z"/></clipPath><g clip-path="url(#manorRoof${MANOR_USES})">${pth(tiles, 'none', 1.5, M.roofDark)}</g>`;
  // the wall, and its windows
  s += rct(-380, -234, 760, 234, M.stone, 3) + rct(-380, -234, 760, 234, 'url(#ashlar)', 0, 'none', { opacity: .3 });
  s += rct(-386, -240, 772, 12, M.trim, 2.6) + rct(-384, -122, 768, 8, M.trim, 2) + rct(-388, -14, 776, 16, M.shade, 2.6);
  for (const x of [-172, 122]) s += manorWindow(x, -212, 50, 66, 2, 2, W) + manorWindow(x, -100, 50, 70, 2, 2, W);
  // the side wings, coming forward
  for (const k of [-1, 1]) {
    const a = k < 0 ? -376 : 206, b = a + 170, m = a + 85;
    s += manorGable(a, b, -244, -374) + rct(a - 3, -124, 176, 8, M.trim, 2) + rct(a - 5, -14, 180, 16, M.shade, 2.6);
    s += manorWindow(m - 20, -318, 40, 44, 2, 1, W) + manorWindow(m - 48, -212, 96, 68, 3, 2, W) + manorWindow(m - 52, -102, 104, 74, 3, 2, W);
  }
  // the middle: a porch, the owl over the door, and a window above it
  s += manorGable(-84, 84, -262, -388) + rct(-87, -144, 174, 8, M.trim, 2) + manorWindow(-42, -236, 84, 66, 3, 2, W) + manorWindow(-16, -334, 32, 36, 2, 1, W);
  s += rct(-66, -136, 132, 124, M.stone, 2.8) + pth('M-78 -134 L0 -176 L78 -134Z', M.trim, 2.8) + g('translate(0,-146)', owlBadge(0, 0, 1.25));
  for (const k of [-1, 1]) s += rct(k * 54 - 9, -130, 18, 118, M.trim, 2.6) + rct(k * 54 - 13, -134, 26, 9, M.trim, 2.4) + rct(k * 54 - 13, -20, 26, 9, M.trim, 2.4);
  s += pth('M-36 -10 L-36 -92 Q-36 -118 0 -120 Q36 -118 36 -92 L36 -10Z', M.door, 3) + pth('M0 -119 V-10 M-18 -108 V-12 M18 -108 V-12', 'none', 1.8, '#2f4433') + circ(9, -58, 4.4, GOLD, 1.6) + pth('M-34 -84 h16 M-34 -34 h16 M34 -84 h-16 M34 -34 h-16', 'none', 4, '#2c2a2a');
  for (let i = 0; i < 3; i++) s += rct(-58 - i * 12, -12 + i * 6, 116 + i * 24, 8, '#cfc3a6', 2.4);
  // ivy up the left-hand wing
  s += manorIvy(5, [[-366, 0], [-372, -80], [-352, -150], [-366, -220], [-330, -270]], 62) + manorIvy(8, [[-352, -120], [-300, -130], [-262, -126]], 18);
  // the flagpole on the middle gable: empty, in this part
  s += ln(0, -420, 0, -540, INK, 7) + ln(0, -420, 0, -540, '#cfc3a6', 3.6) + circ(0, -544, 7, GOLD, 2) + pth('M3 -530 q10 40 2 96', 'none', 1.6, '#8a7a5a');
  if (o.flag) s += `<g class="flag">${pth('M3 -536 L92 -518 L3 -484Z', LORD_GREEN, 2.6) + owlBadge(30, -512, 1.2)}</g>`;
  if (o.ogre) {
    // a shutter hanging off, a cracked pane stuffed with a rag, soot
    s += g('translate(298,-212) rotate(17)', rct(52, 2, 22, 70, M.door, 2.4) + pth('M56 16 h14 M56 30 h14 M56 44 h14 M56 58 h14', 'none', 1.8, '#2f4433'));
    s += pth('M-316 -84 l10 14 l-8 8 l14 12 M-306 -70 l12 -4 M-300 -62 l10 8', 'none', 2, '#e8eef0') + pth('M-286 -56 C-296 -70 -276 -80 -268 -68 C-258 -62 -268 -46 -286 -56Z', '#a9593f', 2);
    // logs heaped against the walls, up over the lower windows
    const pile = (x, rows, n, r, seed) => { const q = rng(seed); let t = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < n - j; i++) t += g(`translate(${f(x + r + j * r + i * 2 * r + (q() - .5) * 3)},${f(-r - j * r * 1.74)})`, circ(0, 0, r, '#7a5230', 2.8) + circ(0, 0, r * .8, '#dcae6e', 1.6) + circ(0, 0, r * .52, 'none', 1.2, '#a7783f') + circ(0, 0, r * .22, 'none', 1.2, '#a7783f')); return t; };
    s += longLog(-452, -126, 190, 17, 5) + pile(-456, 5, 8, 18, 3) + longLog(208, -158, 220, 18, -7) + pile(190, 6, 8, 18, 9) + pile(-146, 2, 3, 15, 4);
    s += longLog(96, 2, 210, 15, 3) + longLog(-330, 8, 200, 14, -3);
  } else {
    // clipped bushes and flower beds either side of the steps
    for (const k of [-1, 1]) { s += pth(`M${k * 92} 0 C${k * 78} -46 ${k * 92} -92 ${k * 104} -96 C${k * 116} -92 ${k * 130} -46 ${k * 116} 0Z`, '#4f7a3a', 2.8) + pth(`M${k * 96} -30 q${k * 6} 6 ${k * 12} 2 M${k * 98} -58 q${k * 5} 5 ${k * 10} 1`, 'none', 1.8, '#31521f'); }
    const q = rng(31);
    for (const [a, b] of [[-360, -140], [140, 360]]) {
      s += pth(`M${a} 4 Q${(a + b) / 2} -26 ${b} 4Z`, '#5f8a42', 2.4);
      for (let x = a + 12; x < b - 8; x += 13) { const y = -4 - 11 * Math.sin((x - a) / (b - a) * Math.PI) - q() * 8; s += ln(x, 2, x, y, '#3f6a2c', 2) + circ(x, y, 5 + q() * 2, ['#d9534a', '#f0c04a', '#f4ecd6', '#8d6bb0'][Math.floor(q() * 4)], 1.5) + circ(x, y, 1.8, '#f6d24a', 0, 'none'); }
    }
  }
  return s;
}

// The front gate and garden wall, with the sign on it. (0,0) is the middle
// of the gateway at ground level. o.sign: the KEEP OUT sign, hanging by one
// nail (its group is .keepout, so it can creak); o.reach: how far the wall
// runs to each side; o.open: the gates standing open, and one of them broken.
function keepOutSign() {
  return circ(-44, -22, 4, '#6d777e', 1.6) + `<g class="keepout" style="transform-origin:-44px -22px">${g('rotate(13 -44 -22)', rct(-66, -34, 132, 62, '#c9a46c', 3, INK, { rx: 3 }) + pth('M-60 -14 h118 M-58 10 h114', 'none', 1.4, '#94713f') +
    `<text x="0" y="-6" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="25" fill="#7b1f1c">KEEP</text><text x="0" y="20" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="25" fill="#7b1f1c">OUT!</text>` + circ(-44, -22, 3.4, '#4d555b', 1) + circ(46, -24, 2.6, '#2c2016', 0, 'none'))}</g>`;
}
function manorGate(o = {}) {
  const R = o.reach || 620, w = 96;
  let s = '';
  for (const k of [-1, 1]) {
    s += rct(k < 0 ? -R : w + 20, -62, R - w - 20, 64, '#b7ab90', 3) + rct(k < 0 ? -R : w + 20, -62, R - w - 20, 64, 'url(#ashlar)', 0, 'none', { opacity: .6 }) + rct(k < 0 ? -R - 4 : w + 16, -72, R - w - 12, 13, '#d3c8ae', 2.6);
    // gateposts, each with a stone owl
    s += rct(k * (w + 22) - 24, -190, 48, 192, '#c6ba9d', 3) + rct(k * (w + 22) - 24, -190, 48, 192, 'url(#ashlar)', 0, 'none', { opacity: .35 }) + rct(k * (w + 22) - 31, -200, 62, 14, '#ddd2b8', 2.8) + rct(k * (w + 22) - 29, -8, 58, 12, '#ddd2b8', 2.6);
    s += g(`translate(${k * (w + 22)},-230)`, pth('M-17 30 C-24 4 -20 -18 -15 -28 L-9 -18 L0 -22 L9 -18 L15 -28 C20 -18 24 4 17 30Z', '#cfc4aa', 2.8) + circ(-7, -8, 6, '#e8dfca', 1.8) + circ(7, -8, 6, '#e8dfca', 1.8) + circ(-7, -8, 2, INK, 0, 'none') + circ(7, -8, 2, INK, 0, 'none') + pth('M-3 -1 L0 4 L3 -1Z', '#9a8e72', 1.4) + pth('M-8 12 q4 4 8 0 q4 4 8 0 M-6 20 q3 3 6 0 q3 3 6 0', 'none', 1.6, '#8f8468'));
  }
  // the wooden gates, shut, with a good gap underneath: just right for a cat
  const gap = o.gap === undefined ? 52 : o.gap;
  if (o.open) {
    // standing open: the right-hand one swung back against the wall, and the
    // left-hand one hanging by its bottom hinge
    for (const k of [-1, 1]) {
      let t = '';
      for (let i = 0; i < 5; i++) { const x = k * (8 + i * 9), h = 122 + (4 - i) * 8; t += pth(`M${x - 4} -14 L${x - 4} ${-h} L${x} ${-h - 9} L${x + 4} ${-h} L${x + 4} -14Z`, '#7d6142', 2.4); }
      t += pth(`M${k * 2} -30 L${k * 50} -30 M${k * 2} -108 L${k * 50} -108`, 'none', 10, INK, { 'stroke-linecap': 'butt' }) + pth(`M${k * 2} -30 L${k * 50} -30 M${k * 2} -108 L${k * 50} -108`, 'none', 6, '#94744c', { 'stroke-linecap': 'butt' });
      s += g(`translate(${k * (w + 4)},0) ${k < 0 ? 'rotate(13)' : ''} scale(${k < 0 ? -1 : 1},1)`, k < 0 ? g('scale(-1,1)', g('scale(-1,1)', t)) : g('scale(-1,1)', t));
    }
    return s;
  }
  for (const k of [-1, 1]) {
    for (let i = 0; i < 5; i++) { const x = k * (9 + i * 18), h = 122 + i * 8; s += pth(`M${x - 7} ${-gap} L${x - 7} ${-h} L${x} ${-h - 10} L${x + 7} ${-h} L${x + 7} ${-gap}Z`, '#7d6142', 2.4); }
    const a = -gap - 14, d = `M${k * 4} ${a} L${k * (w - 3)} ${a} M${k * 4} -112 L${k * (w - 3)} -112 M${k * 8} ${a} L${k * (w - 8)} -112`;
    s += pth(d, 'none', 10, INK, { 'stroke-linecap': 'butt' }) + pth(d, 'none', 6, '#94744c', { 'stroke-linecap': 'butt' });
    s += rct(k * (w - 4) - 5, a - 6, 10, 12, '#4d555b', 1.6) + rct(k * (w - 4) - 5, -118, 10, 12, '#4d555b', 1.6);
  }
  if (o.sign) s += g('translate(8,-98)', keepOutSign());
  return s;
}
