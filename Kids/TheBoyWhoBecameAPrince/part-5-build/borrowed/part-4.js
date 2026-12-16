/* =====================================================================
   BORROWED FROM PART FOUR: a copy, made by tools/borrow4.mjs from the
   part-4 branch at commit d9143ec. Do not edit it here: Part Four is
   where these are drawn. Taken for Part Five: northCoach, bareMountain, longShadow, mist, northMap, coachInside4, velvetSeat4, coachWindow4, longHair4, princeCapeSeated4, fineLines, manorHouse, eveningSky4, windmillMill, swaleField4, ROBBER_TALL_BARE, ROBBER_SHORT_BARE, princeTurned4, princeBack4, and what
   they need that Part Three doesn't already have.
   ===================================================================== */
/* =====================================================================
   PART FOUR · the new people
   All of them are specs for person(), like everyone else in the book, with
   the costume hooks Part Three added (more, back, front).
   ===================================================================== */

/* ---------- the old lord ----------
   Clever, a little frail, and kind: a silver wig with a curl at each side,
   never quite straight; round spectacles; a moss-green coat and a lace
   cravat; and his badge, a small gold owl. He is only ever seen in his
   portrait and in the ogre's boasting. */
const LORD_GREEN = '#5f7350';
function owlBadge(x, y, k) {
  return g(`translate(${f(x)},${f(y)}) scale(${f(k)})`,
    pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', GOLD, 1.6) +
    circ(-4, -1, 3.4, '#fbf3dc', 1) + circ(4, -1, 3.4, '#fbf3dc', 1) + circ(-4, -1, 1.2, INK, 0, 'none') + circ(4, -1, 1.2, INK, 0, 'none') + pth('M-1.6 2.4 L0 5 L1.6 2.4Z', '#b07f27', .8));
}

/* ---------- the robbers without their hats ----------
   The same pair, bareheaded since the bridge. Standing still, the tall
   one's last few hairs are combed neatly over, which fools nobody. */
function combOver(cx, cy, r) {
  let s = '';
  for (const [y, b] of [[-.66, .42], [-.8, .34], [-.9, .2]]) s += pth(`M${f(cx - r * .74)} ${f(cy + r * (y + .18))} Q${f(cx)} ${f(cy + r * (y - b))} ${f(cx + r * .62)} ${f(cy + r * (y + .12))}`, 'none', 1.9, '#6a4a2a');
  return s + pth(`M${f(cx + r * .5)} ${f(cy - r * .82)} q${f(r * .3)} ${f(-r * .3)} ${f(r * .5)} ${f(-r * .16)}`, 'none', 1.7, '#6a4a2a');
}
const ROBBER_TALL_BARE = Object.assign({}, ROBBER_TALL, { hairStyle: 'bald', more: (cx, cy, r) => tallRobberFace(cx, cy, r) + combOver(cx, cy, r) });
const ROBBER_SHORT_BARE = RUNNER_SHORT;

/* =====================================================================
   PART FOUR · the windmill sawmill
   The woodcutters' mill on the lower slopes of the mountain: a tall tower
   of weathered timber on a stone foot, with four great cloth sails and an
   open saw shed built on to its side. Nothing like the kingdom's little
   red-capped grain mills. Parts Five and Six copy it.
   Foot of the tower at 0,0; about 560 tall to the tips of the sails' hub,
   the shed reaching out to the right as far as x = 400.
   o.still: the sails don't turn (a page with the class gusting48 whirls them); o.sawing: the saw turns and throws dust;
   o.broken: a tooth is gone from the cog in the open doorway; o.nocog: the
   cog has been taken out (page 9, which also needs a plain wall behind it); o.angle: how
   far round the sails have got (degrees).
   ===================================================================== */
const MILL4 = { hub: [0, -452], R: 262, saw: [268, -96], sawR: 66, cog: [0, -62] };
const TIMBER4 = { board: '#b39a7c', dark: '#8f7860', line: '#6f5c49', cap: '#57493f', beam: '#7c5f43' };

// One sail, pointing along +x from the hub: a lattice of laths on a long
// spar, with sailcloth laced over most of it, patched here and there.
function millSail(R, patched) {
  const x0 = R * .2, w = R * .2;
  let s = '';
  // the lattice
  s += rct(x0, 3, R - x0, w, '#e9ddc0', 2.4);
  for (let i = 1; i < 9; i++) s += ln(x0 + (R - x0) * i / 9, 3, x0 + (R - x0) * i / 9, w + 3, TIMBER4.line, 2);
  s += ln(x0, w * .52, R, w * .52, TIMBER4.line, 2);
  // the cloth, a little short of the tip and sagging between its ties
  let d = `M${f(x0 + 8)} 6 L${f(R - 26)} 6 L${f(R - 22)} ${f(w - 4)}`;
  for (let i = 0; i < 6; i++) { const a = R - 22 - (R - x0 - 30) * i / 6, b = R - 22 - (R - x0 - 30) * (i + 1) / 6; d += ` Q${f((a + b) / 2)} ${f(w - 13)} ${f(b)} ${f(w - 4)}`; }
  s += pth(d + 'Z', '#f3ead2', 2.2);
  for (let i = 1; i < 6; i++) s += ln(x0 + (R - x0) * i / 6.2, 10, x0 + (R - x0) * i / 6.2 - 3, w - 12, '#cdbf9c', 1.4);
  if (patched) s += g(`translate(${f(R * .62)},${f(w * .48)}) rotate(8)`, rct(-14, -11, 28, 22, '#c9a46a', 1.6) + rct(-11, -8, 22, 16, 'none', 1, SEPIA, { 'stroke-dasharray': '3 3' }));
  // the spar
  s += rct(0, -6, R + 4, 11, TIMBER4.beam, 2.4) + ln(8, 1.5, R, 1.5, 'rgba(30,18,8,.35)', 3);
  return s;
}
function millSails(o = {}) {
  let s = circ(0, 0, MILL4.R + 8, 'none', 0, 'none');
  for (let i = 0; i < 4; i++) s += g(`rotate(${i * 90 + (o.angle === undefined ? 22 : o.angle)})`, millSail(MILL4.R, i === 1));
  s += circ(0, 0, 21, TIMBER4.cap, 3) + circ(0, 0, 9, GOLD, 2);
  return `<g class="gust4">${circ(0, 0, MILL4.R + 8, 'none', 0, 'none')}<g class="${o.still ? '' : 'p4sails'}">${s}</g></g>`;
}

// The woodcutters' saw: a great round blade half sunk in its bench.
function millSaw(o = {}) {
  const [x, y] = MILL4.saw, R = MILL4.sawR;
  let s = g(`translate(${x},${y})`, `<g class="${o.sawing ? 'p4saw' : 'sawstill4'}">${sawBlade(R)}</g>`);
  // the bench in front of its lower half, and a log waiting on its rollers
  s += timber(146, y - 6, 250, 18, '#a88456');
  for (const px of [164, 372]) s += timber(px - 8, y + 12, 16, -y - 12, '#93734a');
  s += ln(164, -30, 372, -30, INK, 10) + ln(164, -30, 372, -30, '#93734a', 6);
  s += rct(312, y - 42, 118, 36, '#8a5a34', 2.8, INK, { rx: 16 }) + pth(`M326 ${y - 32} h70 M336 ${y - 20} h74`, 'none', 1.6, '#5f3d22') + ell(318, y - 24, 12, 18, '#e0b878', 2.6) + ell(318, y - 24, 7, 11, 'none', 1.2, '#a7783f') + circ(318, y - 24, 2.4, '#a7783f', 0, 'none');
  if (o.sawing) s += pth(`M220 0 Q262 -44 306 0Z`, '#ecd09a', 2);
  return s;
}

let MILL_USES = 0;
function windmillMill(o = {}) {
  const T = TIMBER4, w0 = 118, w1 = 70, top = -404;
  const side = (k, y) => k * (w0 + (w1 - w0) * (y + 44) / (top + 44));
  let s = ell(130, 4, 320, 18, 'rgba(40,40,20,.18)', 0, 'none');
  // ---- the saw shed, behind the tower's edge: posts, a plank roof ----
  s += pth('M96 -230 L416 -196 L416 0 L96 0Z', '#4b382a', 2.4);
  for (let x = 132; x < 416; x += 34) s += ln(x, -222 + (x - 96) * .1, x, 0, '#3a2a1e', 2);
  s += rct(96, -22, 322, 24, '#8d8676', 2.4) + pth('M150 -22 v24 M214 -22 v24 M282 -22 v24 M350 -22 v24', 'none', 1.6, '#5f594c');
  s += millSaw(o);
  for (const x of [128, 404]) s += timber(x - 8, -216 + (x > 300 ? 22 : 0), 16, 216 - (x > 300 ? 22 : 0), T.beam);
  // the shaft that brings the turning out to the saw
  s += rct(84, -70, 184, 12, '#9a7146', 2.2) + rct(84, -64, 184, 6, 'url(#hatch)', 0, 'none', { opacity: .8 });
  s += g('translate(268,-64)', circ(0, 0, 13, '#6d777e', 2.2) + circ(0, 0, 5, INK, 0, 'none'));
  s += pth('M74 -262 L438 -216 L444 -190 L74 -232Z', '#7b6a58', 3);
  for (let x = 96; x < 440; x += 27) s += ln(x, -259 + (x - 74) * .126, x + 1, -230 + (x - 74) * .113, '#4f4338', 1.6);
  // ---- the tower ----
  s += pth(`M${-w0} -44 L${-w1} ${top} L${w1} ${top} L${w0} -44Z`, T.board, 3.2);
  s += pth(`M${f(w1 * .34)} ${top} L${w1} ${top} L${w0} -44 L${f(w0 * .34)} -44Z`, T.dark, 0, 'none', { opacity: .55 });
  for (let y = -62, i = 0; y > top + 6; y -= 17, i++) {
    s += ln(side(-1, y), y, side(1, y), y, T.line, 1.8);
    for (const k of [-.62, -.1, .5]) { const x = side(1, y) * (k + (i % 3) * .13); s += ln(x, y, x * .995, y + 17, T.line, 1.2, { opacity: .7 }); }
  }
  for (const k of [-.34, .34]) s += ln(w0 * k, -44, w1 * k, top, T.line, 3);
  s += pth(`M${-w0} -44 L${-w1} ${top} M${w1} ${top} L${w0} -44`, 'none', 3.2);
  // its stone foot
  s += pth(`M${-w0 - 12} 2 L${-w0 - 4} -48 L${w0 + 4} -48 L${w0 + 12} 2Z`, '#a8a08e', 3);
  for (let i = 0; i < 2; i++) for (let x = -w0 + (i % 2) * 24 - 6; x < w0; x += 48) s += pth(`M${x} ${-48 + i * 25} v25`, 'none', 1.6, '#6f6959');
  s += ln(-w0 - 8, -23, w0 + 8, -23, '#6f6959', 1.8);
  // the open doorway, with the great cog inside it
  s += pth('M-54 0 L-54 -108 Q-54 -134 0 -136 Q54 -134 54 -108 L54 0Z', '#2f2219', 3);
  s += rct(-5, -134, 10, 134, '#9a7146', 2) + (o.nocog ? '' : g(`translate(${MILL4.cog[0]},${MILL4.cog[1]})`, g('scale(1.35)', cog(26, 12, WOOD, o.broken ? 8 : -1))));
  s += pth('M-60 0 L-60 -110 Q-60 -142 0 -144 Q60 -142 60 -110 L60 0', 'none', 11, INK) + pth('M-60 0 L-60 -110 Q-60 -142 0 -144 Q60 -142 60 -110 L60 0', 'none', 6.4, T.beam);
  // windows
  for (const [y, w] of o.nocog ? [[-342, 12]] : [[-272, 15], [-342, 12]]) s += rct(-w - 4, y - 4, w * 2 + 8, w * 2.6 + 8, T.beam, 2.4) + rct(-w, y, w * 2, w * 2.6, '#3b4a56', 1.8) + ln(0, y, 0, y + w * 2.6, T.beam, 3) + ln(-w, y + w * 1.3, w, y + w * 1.3, T.beam, 3);
  // the gallery round its middle
  const gy = -168, gx = side(1, gy) + 34;
  for (const x of [-gx + 14, -gx * .5, gx * .5, gx - 14]) s += pth(`M${f(x)} ${gy} L${f(x * .72)} ${gy + 38}`, 'none', 9, INK) + pth(`M${f(x)} ${gy} L${f(x * .72)} ${gy + 38}`, 'none', 5.4, T.beam);
  s += rct(-gx, gy - 8, gx * 2, 12, T.beam, 2.6);
  for (let i = 0; i <= 8; i++) s += ln(-gx + 5 + (gx * 2 - 10) * i / 8, gy - 8, -gx + 5 + (gx * 2 - 10) * i / 8, gy - 38, INK, 6) + ln(-gx + 5 + (gx * 2 - 10) * i / 8, gy - 8, -gx + 5 + (gx * 2 - 10) * i / 8, gy - 38, '#a88456', 3.2);
  s += ln(-gx, gy - 38, gx, gy - 38, INK, 8) + ln(-gx, gy - 38, gx, gy - 38, '#a88456', 4.6);
  // the cap: shingled, like an upturned boat
  s += pth(`M${-w1 - 16} ${top + 8} C${-w1 - 12} ${top - 64} -34 ${top - 104} 0 ${top - 106} C34 ${top - 104} ${w1 + 12} ${top - 64} ${w1 + 16} ${top + 8} Q0 ${top + 24} ${-w1 - 16} ${top + 8}Z`, T.cap, 3.2);
  s += `<clipPath id="capClip${++MILL_USES}"><path d="M${-w1 - 14} ${top + 8} C${-w1 - 10} ${top - 64} -34 ${top - 102} 0 ${top - 104} C34 ${top - 102} ${w1 + 10} ${top - 64} ${w1 + 14} ${top + 8} Q0 ${top + 22} ${-w1 - 14} ${top + 8}Z"/></clipPath>`;
  let sh = '';
  for (let i = 0; i < 6; i++) { let d = `M${-w1 - 18 - (i % 2) * 7} ${top + 4 - i * 18}`; for (let x = -w1 - 18; x < w1 + 26; x += 14) d += ' q7 8 14 0'; sh += pth(d, 'none', 1.8, '#392f28'); }
  s += `<g clip-path="url(#capClip${MILL_USES})">${sh}</g>`;
  s += ln(0, top - 106, 0, top - 126, INK, 5) + circ(0, top - 130, 7, GOLD, 2);
  // the sails
  s += g(`translate(${MILL4.hub[0]},${MILL4.hub[1]})`, circ(0, 0, 30, T.beam, 3) + millSails(o));
  return s;
}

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
// A long cool morning shadow on the ground, falling away to the left.
function longShadow(x, y, len, h, o = .17) {
  return ell(x - len / 2, y, len / 2, h / 2, `rgba(48,56,104,${o})`, 0, 'none');
}
// A band of mist lying in the low ground.
function mist(x0, x1, y, h, o = .5) {
  const m = (x0 + x1) / 2, w = x1 - x0;
  return pth(`M${f(x0)} ${f(y)} C${f(x0 + w * .2)} ${f(y - h)} ${f(m - w * .1)} ${f(y - h * .4)} ${f(m)} ${f(y - h * .7)} C${f(m + w * .2)} ${f(y - h * 1.1)} ${f(x1 - w * .1)} ${f(y - h * .4)} ${f(x1)} ${f(y)} C${f(x1 - w * .2)} ${f(y + h * .5)} ${f(x0 + w * .2)} ${f(y + h * .5)} ${f(x0)} ${f(y)}Z`, `rgba(255,250,236,${o})`, 0, 'none');
}

/* ---------- the bare mountain ---------- */
// The Northern Mountain as it is all through Part Four, but without the
// felled trees lying on its slope: from close up they can seem to stick out
// of someone standing in front of them. o.logs puts them back.
function bareMountain(cx, by, w, h, o = {}) {
  const m = northMountain(cx, by, w, h, CUTTING.later, Object.assign({ wash: true, track: true }, o));
  return o.logs ? m : m.replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '');
}

/* ---------- roads and tracks ---------- */
// Points every so often along a smooth curve: [x, y, angle, how far along 0–1].
function alongCurve(pts, n) {
  const out = [], seg = pts.length - 1, at = i => pts[Math.max(0, Math.min(seg, i))];
  const pos = u => {
    const i = Math.min(seg - 1, Math.floor(u * seg)), t = u * seg - i, p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const b = (a, c, d, e) => { const c1 = c + (d - a) / 6, c2 = d - (e - c) / 6, m = 1 - t; return m * m * m * c + 3 * m * m * t * c1 + 3 * m * t * t * c2 + t * t * t * d; };
    return [b(p0[0], p1[0], p2[0], p3[0]), b(p0[1], p1[1], p2[1], p3[1])];
  };
  for (let k = 0; k <= n; k++) {
    const u = k / n, p = pos(u), q = pos(Math.min(1, u + .004)), q0 = pos(Math.max(0, u - .004));
    out.push([p[0], p[1], Math.atan2(q[1] - q0[1], q[0] - q0[0]), u]);
  }
  return out;
}
// One paw print, pointing along ang; k is its size and flat squashes it, as
// when it is seen lying on the ground.
function pawPrint(x, y, ang, k, flat, col) {
  return g(`translate(${f(x)},${f(y)}) scale(1,${flat}) rotate(${f(ang * 180 / Math.PI + 90)}) scale(${f(k * 10) / 10})`,
    ell(0, 2, 4, 3.4, col, 0, 'none') + circ(-4.2, -3.2, 1.7, col, 0, 'none') + circ(-1.4, -5.2, 1.7, col, 0, 'none') + circ(1.6, -5.2, 1.7, col, 0, 'none') + circ(4.3, -3.2, 1.7, col, 0, 'none'));
}
// Paw prints all along a curve. size(u) and gap(u) say how big they are and
// how far apart, u being how far along (0 to 1), so they can shrink away
// into the distance.
function pawTrail(pts, size, gap, flat = 1, col = '#a0612e') {
  const c = alongCurve(pts, 260); let next = 0, run = 0, side = 1, s = '';
  for (let i = 1; i < c.length; i++) {
    run += Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]);
    if (run < next) continue;
    const [x, y, a, u] = c[i], k = size(u);
    s += pawPrint(x - Math.sin(a) * side * k * 5, y + Math.cos(a) * side * k * 5 * flat, a, k, flat, col);
    side = -side; next = run + gap(u);
  }
  return s;
}

/* ---------- the carriage on the north road ---------- */
// The same carriage as in Part Three, with everyone who is riding in it now.
// o.king: his face; o.flagCls, o.coachman as for royalCarriage.
function northCoach(o = {}) {
  return royalCarriage(Object.assign({ king: { eyes: 'open', mouth: 'smile' }, princess: false, boots: '', flagCls: 'flag31' }, o)) + (o.two === false ? '' : twoAtWindow(-56, -156, 42, 40));
}

/* ---------- the map of the north ---------- */
// Grown from Part Three's “Two Roads North”. The bridge on the left, the
// bare mountain in the middle, and the road running east round its foot:
// the turnip farm, the windmill, the muddy field, and the old lord's house.
// All flat parchment, 600 × 500, the same every time.
//   o.coach: how far along the road the carriage is (0 at the bridge, 1 at
//            the house); a red dotted line shows the way it has come
//   o.boots: how far along Boots is; his paw prints run all the way there
const NORTH_ROAD = [[86, 364], [160, 378], [232, 392], [306, 398], [380, 390], [446, 366], [506, 322]];
const MINI = {
  farm: () => pth('M-26 0 L-26 -22 L-30 -22 L-12 -42 L16 -42 L30 -22 L26 -22 L26 0Z', '#efe0b8', 2, SEPIA) + pth('M-33 -20 L-13 -44 L17 -44 L33 -20Z', '#c9a04b', 2, SEPIA) + rct(-6, -16, 12, 16, '#7a4d2b', 1.6, SEPIA) + rct(10, -52, 8, 12, '#b9aa90', 1.6, SEPIA),
  turnip: () => pth('M0 -16 C13 -18 15 -3 4 3 L0 11 L-4 3 C-15 -3 -13 -18 0 -16Z', '#f7f1e6', 1.8, SEPIA) + pth('M-11 -9 C-9 -18 9 -18 11 -9 C6 -6 -6 -6 -11 -9Z', '#a35c9a', 0, 'none') + pth('M0 -16 C-2 -24 -10 -28 -13 -28 M0 -16 C0 -26 2 -30 4 -33 M0 -16 C3 -24 10 -26 14 -26', 'none', 3.4, '#5f8a3a', { 'stroke-linecap': 'round' }),
  mill: () => pth('M-15 0 L-10 -48 L10 -48 L15 0Z', '#b98f5e', 2, SEPIA) + pth('M-13 -46 Q0 -66 13 -46Z', '#6a5a4a', 2, SEPIA) + rct(-5, -14, 10, 14, '#4a3526', 1.4, SEPIA) + g('translate(0,-50) rotate(24)', [0, 90, 180, 270].map(a => g(`rotate(${a})`, ln(0, 0, 0, -36, SEPIA, 3) + rct(2, -35, 10, 26, '#f7efdb', 1.5, SEPIA))).join('')) + circ(0, -50, 3.6, SEPIA, 0, 'none'),
  field: () => pth('M-40 0 L-24 -30 L38 -30 L34 0Z', '#a8794a', 2, SEPIA) + pth('M-14 -30 C-8 -20 -22 -12 -16 0 M6 -30 C14 -20 2 -12 8 0 M24 -30 C30 -20 18 -10 24 0', 'none', 3.4, '#6e4824', { 'stroke-linecap': 'round' }),
  house: () => pth('M-38 0 L-38 -32 L38 -32 L38 0Z', '#e0cda2', 2, SEPIA) + pth('M-43 -30 L-27 -56 L27 -56 L43 -30Z', '#7f6a78', 2, SEPIA) + pth('M-28 -28 L-16 -50 L-4 -28Z M4 -28 L16 -50 L28 -28Z', '#e0cda2', 2, SEPIA) + rct(-6, -19, 12, 19, '#5a3a24', 1.6, SEPIA) + rct(-29, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(18, -20, 11, 11, '#8fb0c4', 1.4, SEPIA) + rct(-2, -72, 8, 18, '#a89a88', 1.6, SEPIA)
};
function northMap(title, seed, o = {}) {
  let s = vigSheet(title, seed, 30);
  s += g('translate(306,286) scale(1.16)', miniMountain(0, 0, true));
  // the muddy creek, down off the bare slope and under the bridge
  const creek = 'M184 282 C170 306 112 316 100 352 C92 388 96 420 72 468';
  s += pth(creek, 'none', 15, '#5a5a44') + pth(creek, 'none', 11, '#949680');
  s += pth('M134 316 q4 -3 8 0 M92 400 q4 -3 8 0 M84 436 q4 -3 8 0', 'none', 1.4, '#dfe6e0', { 'stroke-linecap': 'round' });
  // the road: in from the west, over the bridge, round the mountain's foot
  const all = [[28, 374], [56, 364]].concat(NORTH_ROAD);
  s += pth(smooth(all), 'none', 15, SEPIA, { opacity: .55 }) + pth(smooth(all), 'none', 12, '#ecd6a2');
  const at = t => { const c = alongCurve(NORTH_ROAD, 200); return c[Math.round(t * 200)]; };
  s += g('translate(98,366) rotate(6)', rct(-17, -12, 34, 24, '#b0844f', 2, SEPIA) + ln(-8, -12, -8, 12, SEPIA, 1.2) + ln(1, -12, 1, 12, SEPIA, 1.2) + ln(10, -12, 10, 12, SEPIA, 1.2) + ln(-20, -13, 20, -13, SEPIA, 3) + ln(-20, 13, 20, 13, SEPIA, 3));
  // the places along it
  const place = (x, y, k, inner, lx, ly, label, anchor = 'middle') => g(`translate(${x},${y}) scale(${k})`, inner) + note(lx, ly, label, 24, anchor);
  s += place(226, 368, .92, MINI.farm() + g('translate(44,-6) scale(1.05)', MINI.turnip()), 232, 436, 'farm');
  s += place(322, 374, .98, MINI.mill(), 322, 442, 'windmill');
  s += place(424, 358, .92, MINI.field(), 430, 428, 'field');
  s += place(512, 306, 1, MINI.house(), 508, 222, 'old house');
  s += note(62, 336, 'bridge', 24, 'middle');
  s += g('translate(534,436)', compassRose(26));
  // Boots's paw prints, then the carriage's dotted line, then the two of them
  const upTo = t => { const c = alongCurve(NORTH_ROAD, 40).filter(p => p[3] <= t); return c.map(p => [p[0], p[1]]); };
  if (o.boots) {
    s += pawTrail(upTo(o.boots), () => 1, () => 13, 1, '#b4551e');
    if (o.showBoots !== false) { const [x, y] = at(o.boots); s += g(`translate(${f(x + 14)},${f(y + 5)}) scale(.36)`, bootsDash()); }
  }
  const went = [[28, 374], [56, 364]].concat(upTo(o.coach || .001));
  s += pth(smooth(went), 'none', 4, '#9e2b2f', { 'stroke-dasharray': '3 9', 'stroke-linecap': 'round' });
  const [cx, cy] = at(o.coach || 0);
  s += g(`translate(${f(cx)},${f(cy + 6)}) scale(.25)`, royalCoach());
  return s;
}

/* ---------- coming in close ---------- */
// The people are drawn with ink lines that look right at ordinary size. Seen
// from close up the lines would come out much too fat, so this thins every
// ink line in a drawing (k: how much) and leaves its arms, legs and ropes
// as thick as they were.
function fineLines(svg, k) {
  const pair = (m, a, d, w1, b, w2) => `${a}#${f(+w2 + (w1 - w2) * k)}${b}#${w2}"`;
  svg = svg.replace(/(<path d="([^"]*)" fill="none" stroke="[^"]*" stroke-width=")([\d.]+)("[^>]*\/><path d="\2" fill="none" stroke="[^"]*" stroke-width=")([\d.]+)"/g, pair);
  svg = svg.replace(/(<line (x1="[^"]*" y1="[^"]*" x2="[^"]*" y2="[^"]*") stroke="[^"]*" stroke-width=")([\d.]+)("[^>]*\/><line \2 stroke="[^"]*" stroke-width=")([\d.]+)"/g, pair);
  return svg.replace(/stroke-width="(#?)([\d.]+)"/g, (m, done, w) => `stroke-width="${done || +w > 4 ? w : Math.round(w * k * 100) / 100}"`);
}

/* =====================================================================
   THE WINDMILL · page 10, half the mountain
   ===================================================================== */

/* ---------- the prince from behind ----------
   Standing with his back to us in his crimson cape, his head turned to the
   right far enough to see his cheek, one eye and the end of his nose. arms:
   { L: [elbow, hand], R: [elbow, hand] }, in his own units. Feet at 0,0. */
function princeBack4(arms) {
  const sp = PRINCE, H = sp.H, r = sp.headR, cy = -H + r * 1.15, neckY = cy + r * .92, shY = neckY + H * .03, shW = H * .14, w = H * .06;
  let s = '';
  // legs and shoes
  for (const k of [-1, 1]) s += limb(`M${f(k * shW * .4)} ${f(-H * .34)} L${f(k * shW * .5)} ${f(-H * .03)}`, H * .07, sp.socks) + ell(k * shW * .52, -H * .016, H * .046, H * .028, sp.shoes, 2.5);
  s += pth(`M${f(-shW * .95)} ${f(shY + H * .1)} L${f(shW * .95)} ${f(shY + H * .1)} L${f(shW * 1.08)} ${f(-H * .26)} Q0 ${f(-H * .24)} ${f(-shW * 1.08)} ${f(-H * .26)}Z`, sp.vest, 2.5);
  // the arms come out from under the cape
  for (const k of [-1, 1]) {
    const [e, h] = k < 0 ? arms.L : arms.R, sx = k * shW * .84, sy = shY + H * .035;
    const arm = limb(`M${f(sx)} ${f(sy)} L${f(e[0])} ${f(e[1])} L${f(h[0])} ${f(h[1])}`, w * 1.08, sp.shirt);
    let hand = '';
    const a = Math.atan2(h[1] - e[1], h[0] - e[0]);
    for (const b of [-.42, -.1, .22]) hand += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(a + b) * w * 1.25)} ${f(h[1] + Math.sin(a + b) * w * 1.25)}`, w * .34, sp.skin);
    hand += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] + Math.cos(a - 1.1) * w * .95)} ${f(h[1] + Math.sin(a - 1.1) * w * .95)}`, w * .34, sp.skin) + circ(h[0], h[1], w * .6, sp.skin, 2.2);
    s += arm + hand;
  }
  // the neck, and the cape from his shoulders to his heels, with its gold hem
  s += rct(-r * .34, neckY - r * .3, r * .68, r * .6, sp.skin, 2.5);
  const b = -H * .055, W = shW * 1.75;
  s += pth(`M${f(-shW * .62)} ${f(shY - H * .03)} Q${f(-shW * 1.12)} ${f(shY - H * .02)} ${f(-shW * 1.14)} ${f(shY + H * .05)} C${f(-shW * 1.2)} ${f(-H * .5)} ${f(-W * .92)} ${f(-H * .24)} ${f(-W)} ${f(b)} Q${f(-W * .5)} ${f(b + H * .035)} 0 ${f(b + H * .02)} Q${f(W * .5)} ${f(b + H * .04)} ${f(W)} ${f(b - H * .004)} C${f(W * .92)} ${f(-H * .24)} ${f(shW * 1.2)} ${f(-H * .5)} ${f(shW * 1.14)} ${f(shY + H * .05)} Q${f(shW * 1.12)} ${f(shY - H * .02)} ${f(shW * .62)} ${f(shY - H * .03)} Q0 ${f(shY + H * .01)} ${f(-shW * .62)} ${f(shY - H * .03)}Z`, '#a3243a', 2.5);
  s += pth(`M${f(-W + 3)} ${f(b - 4)} Q${f(-W * .5)} ${f(b + H * .018)} 0 ${f(b + H * .003)} Q${f(W * .5)} ${f(b + H * .022)} ${f(W - 3)} ${f(b - 5)}`, 'none', 4, GOLD);
  for (const [x0, x1, k] of [[-.5, -.95, 1], [-.12, -.3, .8], [.26, .42, 1], [.6, 1.16, .9]]) s += pth(`M${f(shW * x0)} ${f(shY + H * .06)} C${f(shW * x0)} ${f(-H * .5)} ${f(shW * x1)} ${f(-H * .34)} ${f(shW * x1)} ${f(b - H * .05)}`, 'none', 2 * k, 'rgba(70,10,24,.6)');
  s += pth(`M${f(-shW * .66)} ${f(shY - H * .026)} Q0 ${f(shY + H * .026)} ${f(shW * .66)} ${f(shY - H * .026)} L${f(shW * .5)} ${f(shY - H * .058)} Q0 ${f(shY - H * .02)} ${f(-shW * .5)} ${f(shY - H * .058)}Z`, '#8a1c30', 2.2) + pth(`M${f(-shW * .62)} ${f(shY - H * .024)} Q0 ${f(shY + H * .028)} ${f(shW * .62)} ${f(shY - H * .024)}`, 'none', 2.6, GOLD);
  // his head, turned to the right: a cheek, an eye and the tip of a nose
  const X = u => f(u * r), Y = v => f(cy + v * r);
  let hd = pth(`M${X(.55)} ${Y(-.86)} C${X(.86)} ${Y(-.6)} ${X(.94)} ${Y(-.34)} ${X(.96)} ${Y(-.06)} Q${X(1.2)} ${Y(.1)} ${X(1.14)} ${Y(.2)} Q${X(1.08)} ${Y(.28)} ${X(.96)} ${Y(.25)} C${X(.98)} ${Y(.5)} ${X(.86)} ${Y(.86)} ${X(.5)} ${Y(.97)} C${X(.1)} ${Y(1.08)} ${X(-.5)} ${Y(.9)} ${X(-.7)} ${Y(.6)} L${X(-.4)} ${Y(-.7)}Z`, sp.skin, 2.5);
  hd += circ(r * .58, cy + r * .38, r * .18, '#e88f7e', 0, 'none', { opacity: .45 });
  hd += ell(r * .74, cy + r * .02, r * .13, r * .16, '#fff', 1.4) + ell(r * .8, cy + r * .02, r * .075, r * .11, INK, 0, 'none') + pth(`M${X(.58)} ${Y(-.3)} Q${X(.74)} ${Y(-.42)} ${X(.88)} ${Y(-.27)}`, 'none', 1.8) + pth(`M${X(.66)} ${Y(.6)} Q${X(.78)} ${Y(.52)} ${X(.9)} ${Y(.55)}`, 'none', 1.8);
  hd += pth(`M${X(.94)} ${Y(-.34)} L${X(.76)} ${Y(-.5)} L${X(.62)} ${Y(-.28)} L${X(.5)} ${Y(-.46)} L${X(.42)} ${Y(.06)} L${X(.26)} ${Y(-.06)} C${X(.1)} ${Y(.1)} ${X(.14)} ${Y(.5)} ${X(.2)} ${Y(.62)} L${X(.06)} ${Y(.82)} L${X(-.06)} ${Y(.7)} L${X(-.22)} ${Y(.98)} L${X(-.36)} ${Y(.78)} L${X(-.56)} ${Y(.96)} L${X(-.66)} ${Y(.66)} L${X(-.92)} ${Y(.62)} C${X(-1.26)} ${Y(-.1)} ${X(-1.1)} ${Y(-1.04)} ${X(-.34)} ${Y(-1.24)} L${X(-.2)} ${Y(-1.36)} L${X(-.04)} ${Y(-1.25)} C${X(.5)} ${Y(-1.28)} ${X(1.02)} ${Y(-.9)} ${X(.94)} ${Y(-.34)}Z`, sp.hair, 2.5);
  hd += pth(`M${X(-.62)} ${Y(-.7)} q${X(.3)} ${f(-r * .34)} ${X(.7)} ${f(-r * .26)} M${X(-.78)} ${Y(-.1)} q${X(.04)} ${f(r * .3)} ${X(.2)} ${f(r * .5)} M${X(-.3)} ${Y(-.2)} q${X(-.04)} ${f(r * .34)} ${X(.08)} ${f(r * .6)} M${X(.1)} ${Y(-.86)} q${X(.3)} ${f(r * .06)} ${X(.44)} ${f(r * .3)}`, 'none', 1.5, '#5a3418');
  hd += ell(r * .3, cy + r * .2, r * .16, r * .22, sp.skin, 2) + pth(`M${X(.27)} ${Y(.12)} q${X(.1)} ${f(r * .06)} ${X(.03)} ${f(r * .18)}`, 'none', 1.3, 'rgba(120,60,30,.7)');
  return s + hd;
}

/* ---------- mud, and the water's way down it ----------
   A channel the rain has cut: it follows the points, from w0 wide at the top
   to w1 at the bottom, with a little brown water still lying in it. */
const MUD4 = { far: '#a57f50', near: '#805a35', dark: '#5f4126', edge: '#4a2f1a', wet: '#94795a', shine: '#e6dcc2' };
// Seeds, lying here and there: [x, y] each, k: their size.
function seeds4(list, k = 1) {
  return pth(list.map(([x, y]) => `M${f(x - 4.2 * k)} ${f(y)} q${f(4.2 * k)} ${f(-4.6 * k)} ${f(8.4 * k)} 0 q${f(-4.2 * k)} ${f(4.6 * k)} ${f(-8.4 * k)} 0Z`).join(''), '#f4d98c', 1.4 * Math.min(1, k), '#8a5e22');
}

/* =====================================================================
   THE MUDDY FIELD · page 16, the swales catch the rain
   ===================================================================== */

/* ---------- the field with its swales ----------
   The hillside seen from high up. Five long ditches run right across it,
   following the hill, each with its bank on the downhill side.
   SWALES4: [how far down the picture, how much the hill bulges, how wide]. */
const SWALES4 = [[286, 34, 13], [358, 42, 18], [448, 50, 24], [562, 58, 31], [706, 66, 40]];
function swaleLine4(j, dy = 0) {
  const [y0, b] = SWALES4[j], pts = [];
  for (let x = -40; x <= 1240; x += 64) pts.push([x, y0 + dy - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9)]);
  return pts;
}
// The middle of swale j, at x.
function swaleAt4(j, x) {
  const [y0, b] = SWALES4[j];
  return y0 - b * Math.sin(Math.max(0, Math.min(1, (x + 40) / 1280)) * Math.PI) + (4 + j * 1.6) * Math.sin(x / (120 + j * 14) + j * 1.9);
}
// o.full: the ditches brimming with silver water; o.rows: neat rows sown on
// the ground between them; o.from: where the rows start on the ground
// below the fourth swale, if something is standing at its left-hand end.
function swaleField4(o = {}) {
  let s = '';
  for (let j = 0; j < SWALES4.length; j++) {
    const w = SWALES4[j][2], mid = smooth(swaleLine4(j)), bank = smooth(swaleLine4(j, w * 1.02));
    // the damp soil below, where the water is soaking in
    if (o.full) s += pth(smooth(swaleLine4(j, w * 1.9)), 'none', w * 1.9, '#5f4128', { opacity: .5 });
    // the bank, the ditch, and the water in it
    s += pth(bank, 'none', w * 1.12 + 5, MUD4.edge) + pth(bank, 'none', w * 1.12, '#b98f5e') + pth(smooth(swaleLine4(j, w * .84)), 'none', w * .26, '#d0a975');
    s += pth(mid, 'none', w + 5, MUD4.edge) + pth(mid, 'none', w, o.full ? '#8fb1c6' : MUD4.dark);
    if (o.full) s += pth(smooth(swaleLine4(j, -w * .06)), 'none', w * .64, '#c9dde8') + pth(smooth(swaleLine4(j, -w * .14)), 'none', w * .2, '#f4fafc', { 'stroke-dasharray': `${f(w * 4.4)} ${f(w * 1.6)} ${f(w * 1.8)} ${f(w * 2.4)}` });
    if (o.rows && j < SWALES4.length) {
      const gap = (j + 1 < SWALES4.length ? SWALES4[j + 1][0] : 860) - SWALES4[j][0], n = j < 2 ? 1 : 2;
      for (let q = 0; q < n; q++) {
        const dy = w * 1.75 + (gap - w * 2.6) * (q + .8) / (n + .5), line = swaleLine4(j, dy);
        s += pth(smooth(line), 'none', 3 + j, '#6b4728', { opacity: .75 });
        const dots = []; for (let x = Math.max(20 + j * 9 + q * 13, o.from && j === 3 ? o.from : 0); x < 1200; x += 30 + j * 9) dots.push([x, swaleAt4(j, x) + dy - 1]);
        s += seeds4(dots, .62 + j * .2);
      }
    }
  }
  return s;
}

/* =====================================================================
   INSIDE THE CARRIAGE · page 18 (and Part Five uses it again)
   Purple velvet seats, facing each other, as on Part Three's page 38: the
   king on the left, the princess and the prince side by side on the right.
   ===================================================================== */
const VELVET4 = { seat: '#7a5288', back: '#694577', dark: '#4b2f58', lit: '#9a72a8', wall: '#8c2a33', wallDark: '#6e1f28' };
// A padded seat, x0 to x1, its cushion's top at y, its back going up to top.
function velvetSeat4(x0, x1, y, top, floor) {
  const w = x1 - x0, n = Math.round(w / 62), V = VELVET4; let s = '';
  s += pth(`M${x0} ${y + 30} L${x0} ${top + 34} Q${x0} ${top} ${x0 + 34} ${top} L${x1 - 34} ${top} Q${x1} ${top} ${x1} ${top + 34} L${x1} ${y + 30}Z`, V.back, 3) + pth(`M${x0 + 10} ${y} L${x0 + 10} ${top + 36} Q${x0 + 10} ${top + 10} ${x0 + 36} ${top + 10} L${x1 - 36} ${top + 10} Q${x1 - 10} ${top + 10} ${x1 - 10} ${top + 36} L${x1 - 10} ${y}`, 'none', 3.4, GOLD);
  // buttoned padding
  for (let j = 0; j < 4; j++) for (let i = 0; i <= n - (j % 2); i++) { const bx = x0 + 32 + (w - 64) * (i + (j % 2) * .5) / n, by = top + 46 + j * 52; if (by > y - 16) continue; s += pth(`M${f(bx - 16)} ${by - 18} Q${f(bx - 5)} ${by - 5} ${f(bx)} ${by} Q${f(bx + 5)} ${by - 5} ${f(bx + 16)} ${by - 18} M${f(bx - 16)} ${by + 18} Q${f(bx - 5)} ${by + 5} ${f(bx)} ${by} Q${f(bx + 5)} ${by + 5} ${f(bx + 16)} ${by + 18}`, 'none', 1.8, V.dark, { opacity: .7 }) + circ(f(bx), by, 4, GOLD, 1.2); }
  // the cushion, and the front of the seat down to the floor
  s += rct(x0 + 6, y + 34, w - 12, floor - y - 34, V.dark, 3) + rct(x0 - 6, y, w + 12, 44, V.seat, 3, INK, { rx: 16 }) + pth(`M${x0 + 12} ${y + 11} H${x1 - 12}`, 'none', 7, V.lit, { opacity: .7 });
  return s;
}
// A carriage window: a gold frame, purple curtains tied back, and whatever is
// going past outside. view: what can be seen, drawn in the picture's units;
// q: how far the curtains reach in.
let WINDOW_USES4 = 0;
function coachWindow4(x, y, w, h, view, q = 1) {
  const id = 'cwin4' + (++WINDOW_USES4), V = VELVET4;
  let s = rct(x - 10, y - 10, w + 20, h + 20, GOLD, 3, INK, { rx: 16 });
  s += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/></clipPath><g clip-path="url(#${id})">${view}</g>` + rct(x, y, w, h, 'none', 2.6, INK, { rx: 9 });
  for (const k of [-1, 1]) { const X = k < 0 ? x - 16 : x + w + 16, c = -k * q; s += pth(`M${X} ${y - 16} L${X + c * 46} ${y - 16} C${X + c * 44} ${f(y + h * .3)} ${X + c * 26} ${f(y + h * .5)} ${X + c * 12} ${f(y + h * .6)} C${X + c * 26} ${f(y + h * .74)} ${X + c * 28} ${f(y + h * .9)} ${X + c * 26} ${y + h + 16} L${X - c * 6} ${y + h + 16} C${X - c * 2} ${f(y + h * .8)} ${X - c * 4} ${f(y + h * .3)} ${X} ${y - 16}Z`, V.seat, 2.6) + pth(`M${X + c * 14} ${y - 12} C${X + c * 14} ${f(y + h * .3)} ${X + c * 10} ${f(y + h * .46)} ${X + c * 6} ${f(y + h * .56)} M${X + c * 30} ${y - 12} C${X + c * 28} ${f(y + h * .28)} ${X + c * 18} ${f(y + h * .46)} ${X + c * 10} ${f(y + h * .56)} M${X + c * 12} ${f(y + h * .68)} C${X + c * 16} ${f(y + h * .8)} ${X + c * 14} ${y + h} ${X + c * 12} ${y + h + 12}`, 'none', 1.6, V.dark) + pth(`M${X - c * 5} ${f(y + h * .585)} Q${X + c * 6} ${f(y + h * .64)} ${X + c * 17} ${f(y + h * .585)}`, 'none', 6, INK) + pth(`M${X - c * 5} ${f(y + h * .585)} Q${X + c * 6} ${f(y + h * .64)} ${X + c * 17} ${f(y + h * .585)}`, 'none', 3.4, '#e0b04a'); }
  return s + pth(`M${x - 24} ${y - 20} H${x + w + 24}`, 'none', 10, INK) + pth(`M${x - 24} ${y - 20} H${x + w + 24}`, 'none', 6, '#d9a844') + circ(x - 26, y - 20, 7, GOLD, 2) + circ(x + w + 26, y - 20, 7, GOLD, 2);
}
// The carriage itself: padded red walls, a gold-ribbed roof, a lamp on a chain
// and a carpet. The seats and the people go in front of it.
function coachInside4() {
  const V = VELVET4;
  let s = rct(0, 0, 1200, 800, V.wall, 0, 'none'), d = '', b = '';
  for (let y = 186, j = 0; y < 640; y += 48, j++) for (let x = (j % 2) * 42 - 10; x < 1240; x += 84) { d += `M${x} ${y} l42 48 M${x} ${y} l-42 48`; b += circ(x, y, 2.8, '#d9a844', 0, 'none'); }
  s += pth(d, 'none', 2, V.wallDark, { opacity: .75 }) + b;
  s += pth('M-10 -10 H1210 V184 C900 160 300 160 -10 184Z', '#5d1a22', 3) + pth('M-10 184 C300 160 900 160 1210 184', 'none', 13, INK) + pth('M-10 184 C300 160 900 160 1210 184', 'none', 8, '#d9a844');
  for (const x of [200, 400, 600, 800, 1000]) s += pth(`M${x} 100 Q${x + (x - 600) * .02} 136 ${x + (x - 600) * .04} 168`, 'none', 6, '#b5842f');
  s += pth('M-10 700 C300 690 900 690 1210 700 L1210 810 L-10 810Z', '#4d3a6b', 3) + pth('M-10 722 C300 712 900 712 1210 722', 'none', 5, '#d9a844') + pth('M-10 734 C300 724 900 724 1210 734', 'none', 2, '#d9a844');
  return s;
}

/* ---------- page 18 ---------- */
// The prince's head, turned right away to the window: the same as from
// behind, on page 10, put on his shoulders as he sits.
function princeTurned4(seatH, arms) {
  const sp = PRINCE, face = { eyes: 'open', mouth: 'smile' }, r = sp.headR, cy = -sp.H + r * 1.15;
  const plain = seated(sp, { arms, face }, seatH), usual = head(sp, 0, cy, r, face);
  const from = princeBack4({ L: [[0, 0], [0, 0]], R: [[0, 0], [0, 0]] }), turned = from.slice(from.lastIndexOf('<path', from.indexOf('#e88f7e'))).replace(/M([\d.-]+) ([\d.-]+) Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)" fill="none" stroke="#3a2617" stroke-width="1.8"([^>]*)>(?!.*stroke-width="1.8")/, (m, a, b, c, e, g1, h) => `M${a} ${f(+b - 2)} Q${c} ${f(+e + 4.4)} ${g1} ${f(+h - 2)}" fill="none" stroke="#3a2617" stroke-width="1.8"/>`);
  return plain.replace(usual, turned);
}
// Long hair, falling behind the shoulders of someone sitting down (cy: the
// middle of her head), as person() draws it for someone standing.
function longHair4(sp, cy) {
  const r = sp.headR;
  return pth(`M${f(-r * 1.12)} ${f(cy - r * .2)} C${f(-r * 1.45)} ${f(cy + r * 1.2)} ${f(-r * 1.9)} ${f(cy + r * 2.7)} ${f(-r * 1.5)} ${f(cy + r * 3.5)} Q${f(-r * .6)} ${f(cy + r * 3.2)} 0 ${f(cy + r * 3.6)} Q${f(r * .6)} ${f(cy + r * 3.2)} ${f(r * 1.5)} ${f(cy + r * 3.5)} C${f(r * 1.9)} ${f(cy + r * 2.7)} ${f(r * 1.45)} ${f(cy + r * 1.2)} ${f(r * 1.12)} ${f(cy - r * .2)}Z`, sp.hair, 2.5);
}
// His cape, spread on the seat behind him.
function princeCapeSeated4() {
  return pth('M-34 -186 C-58 -160 -64 -120 -66 -92 L66 -92 C64 -120 58 -160 34 -186Z', '#a3243a', 2.5) + pth('M-64 -96 Q0 -86 64 -96', 'none', 4, GOLD);
}

/* ---------- the end ---------- */
// The seven o'clock sky: gold along the hills, and the first star.
function eveningSky4() {
  return `<linearGradient id="skyEve4" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="470"><stop offset="0" stop-color="#4c5a94"/><stop offset=".42" stop-color="#b98fa6"/><stop offset=".74" stop-color="#f2b277"/><stop offset="1" stop-color="#ffdf9a"/></linearGradient>` + rct(-10, -10, 1220, 500, 'url(#skyEve4)', 0, 'none');
}
