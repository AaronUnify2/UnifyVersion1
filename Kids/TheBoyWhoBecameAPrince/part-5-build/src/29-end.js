/* =====================================================================
   PART FIVE: THE END PAGE
   Later the same night as pages 24 and 25. Everyone has gone in, the
   lanterns are out, and only one window of the old lord's house is still
   lit. Part Four's own house, gate and bare mountain (borrowed/part-4.js),
   darkened as on page 24, seen from further down the road.
   ===================================================================== */

// Where things stand: the house, smaller now under the mountain, and its
// garden wall and gate in front of it, as on page 24 but further off.
const P5_END_HOUSE = { x: 600, y: 664, k: .64 };
const P5_END_GATE = { x: 600, y: 772, k: .66 };
// The one window still lit: the one over the porch, in the house's units.
const P5_END_WIN = { x: -42, y: -236, w: 84, h: 66 };
// The owl, on the middle pot of the right-hand chimney, in the house's units.
const P5_END_OWL = [250, -478];
// A point in the house's own units, on the page.
function p5EndAt(x, y) {
  const H = P5_END_HOUSE;
  return [H.x + x * H.k, H.y + y * H.k];
}

// The lit window: the lamp still burning inside, and the prince standing at
// the glass looking out at the mountain, with Boots sitting on the sill
// beside him, both dark against the light. Drawn over the house's own dark
// window, in the house's units, with its stone bars put back across.
function p5EndWindow() {
  const W = P5_END_WIN, dark = '#33221c';
  const foot = W.y + W.h;
  let s = rct(W.x, W.y, W.w, W.h, '#ffd98c', 2.2);
  // the prince, in the middle: his head and shoulders, his hair a little
  // untidy on top
  s += pth(`M-34 ${foot} C-34 -186 -22 -194 -9 -196 L-5 -206 L3 -206 L7 -196 C15 -194 21 -187 22 ${foot}Z`, dark, 0, 'none');
  s += circ(-1, -218, 10, dark, 0, 'none') + pth('M-12 -215 C-15 -226 -9 -232 -4 -230 C-1 -235 5 -234 7 -229 C12 -229 13 -221 10 -214Z', dark, 0, 'none');
  // Boots, sitting on the sill beside him, his ears up
  s += pth(`M26 ${foot} C24 -177 28 -183 34 -184 C40 -183 43 -177 42 ${foot}Z`, dark, 0, 'none');
  s += circ(34, -188, 6.2, dark, 0, 'none') + pth('M28.4 -190.5 L28.6 -199 L32.8 -193.5Z M39.6 -190.5 L39.4 -199 L35.2 -193.5Z', dark, 0, 'none');
  // the stone bars, as manorWindow draws them, in the dark of the night
  let bars = '';
  for (let i = 1; i < 3; i++) bars += rct(W.x + W.w * i / 3 - 3, W.y, 6, W.h, MANOR.trim, 1.6);
  bars += rct(W.x, W.y + W.h / 2 - 2.5, W.w, 5, MANOR.trim, 1.6);
  return s + p5Night(bars, .7);
}
// An owl come to sit on the old lord's chimney: round and soft, with a
// pale heart of a face, two little tufts and big dark eyes. Its feet at
// (0,0), about 56 tall. Its open wings are in their own group (.wingsE5),
// hidden until it hoots.
function p5EndOwl() {
  const brown = '#6e4c33', deep = '#4b3222', pale = '#e4d2ae';
  let s = '<g class="wingsE5">';
  for (const k of [-1, 1]) s += pth(`M${k * 10} -40 C${k * 30} -52 ${k * 46} -40 ${k * 52} -18 L${k * 44} -20 L${k * 46} -10 L${k * 36} -14 L${k * 34} -4 L${k * 14} -14Z`, deep, 2, INK);
  s += '</g>';
  // the body, with the folded wings down its sides
  s += ell(0, -24, 17, 24, brown, 2.4) + pth('M-10 -36 C-6 -18 -2 -8 0 -4 C2 -8 6 -18 10 -36 C6 -28 -6 -28 -10 -36Z', pale, 0, 'none');
  for (const [x, y] of [[-4, -26], [4, -24], [-2, -16], [4, -14]]) s += pth(`M${x - 2} ${y} l2 2 l2 -2`, 'none', 1.4, deep);
  for (const k of [-1, 1]) s += pth(`M${k * 15} -36 C${k * 20} -26 ${k * 18} -12 ${k * 10} -3 C${k * 12} -16 ${k * 12} -28 ${k * 15} -36Z`, deep, 1.8);
  // the head: tufts, a pale face, eyes and a little hooked beak
  s += circ(0, -50, 15, brown, 2.4) + pth('M-12 -58 L-13 -68 L-6 -61Z M12 -58 L13 -68 L6 -61Z', brown, 2);
  s += pth('M0 -44 C-6 -36 -16 -42 -14 -52 C-12 -60 -4 -60 0 -54 C4 -60 12 -60 14 -52 C16 -42 6 -36 0 -44Z', pale, 1.6, deep);
  s += circ(-6, -51, 4.6, '#20160f', 0, 'none') + circ(6, -51, 4.6, '#20160f', 0, 'none') + circ(-4.6, -52.6, 1.4, '#fff6cf', 0, 'none') + circ(7.4, -52.6, 1.4, '#fff6cf', 0, 'none');
  s += pth('M-2.4 -46 L0 -40 L2.4 -46Z', '#d9a844', 1.2);
  // feet gripping the edge of the pot
  return s + pth('M-7 0 l-2 3 M-5 0 l0 3 M5 0 l0 3 M7 0 l2 3', 'none', 1.8, '#d9a844');
}
// The old lord's house as the prince dreams of it, with a lamp lit in every
// window and the old lord's green flag flying. It is only small in the
// dream, so it is drawn simply: its chimneys, roof, wall, three gables,
// windows and door, in the same units as manorHouse (foot of the steps at
// 0,0).
function p5EndDreamHouse() {
  const M = MANOR, lit = '#ffdf8e';
  let s = '';
  for (const [x, y, h, n] of [[-262, -300, 150, 2], [-96, -318, 128, 2], [250, -304, 152, 3]]) s += rct(x - 14 * n - 4, y - h, 28 * n + 8, h, M.brick, 3);
  s += pth('M-396 -232 L-336 -352 L336 -352 L396 -232Z', M.roof, 3.2) + rct(-380, -234, 760, 234, M.stone, 3);
  for (const [a, b, top, peak] of [[-376, -206, -244, -374], [206, 376, -244, -374], [-84, 84, -262, -388]]) s += pth(`M${a} 0 L${a} ${top} L${(a + b) / 2} ${peak} L${b} ${top} L${b} 0Z`, M.stone, 3);
  for (const [x, y, w, h] of [[-172, -212, 50, 66], [-172, -100, 50, 70], [122, -212, 50, 66], [122, -100, 50, 70], [-339, -212, 96, 68], [-343, -102, 104, 74], [-311, -318, 40, 44],
    [243, -212, 96, 68], [239, -102, 104, 74], [271, -318, 40, 44], [-42, -236, 84, 66], [-16, -334, 32, 36]]) s += rct(x, y, w, h, lit, 3);
  s += pth('M-36 -10 L-36 -92 Q-36 -118 0 -120 Q36 -118 36 -92 L36 -10Z', M.door, 3);
  return s + ln(0, -400, 0, -540, INK, 7) + pth('M3 -536 L92 -518 L3 -484Z', LORD_GREEN, 2.6);
}
// What the prince is dreaming of, in a thought cloud: the mountain green
// again, as it was before the ogre came, with the house at its foot. In
// the picture's own units; each part is in its own group (.pE5), so they
// can come one after another, and all are hidden until the window is
// tapped.
function p5EndDream() {
  const [wx, wy] = p5EndAt(-20, -236);
  let s = '';
  // three little puffs rising from the window
  [[wx - 14, wy - 22, 7], [wx - 38, wy - 50, 10], [wx - 72, wy - 82, 14]].forEach(([x, y, r], i) => { s += `<g class="pE5 pE5${'abc'[i]}">${circ(x, y, r, '#fffaee', 2.6)}</g>`; });
  // the cloud, and in it, the mountain all green, with the old house
  const cx = 350, cy = 300, R = 66;
  let view = rct(-R, -R, 2 * R, 2 * R, '#a9d3ea', 0, 'none') + northMountain(0, 40, 190, 110) + pth(`M${-R} 36 C-30 30 30 34 ${R} 30 L${R} ${R} L${-R} ${R}Z`, '#7fa65a', 2, '#4d6a33');
  view += g('translate(0,44) scale(.08)', p5EndDreamHouse());
  const pic = `<clipPath id="dreamE5"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#dreamE5)">${view}</g>` + circ(0, 0, R, 'none', 2.6, SEPIA);
  s += `<g class="pE5 pE5d">${p5Cloud(cx - 136, cy - 96, cx + 136, cy + 96, 20) + g(`translate(${cx},${cy})`, pic)}</g>`;
  return `<g style="pointer-events:none">${s}</g>`;
}
// A shooting star, hidden until the sky is tapped: a bright head and a
// fading tail, drawn where it is halfway across.
function p5EndShootingStar() {
  return '<linearGradient id="tailE5" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6cf" stop-opacity="0"/><stop offset="1" stop-color="#fff6cf" stop-opacity=".95"/></linearGradient>' +
    `<g class="streakE5" style="pointer-events:none">${g('translate(125,130) rotate(34)', rct(-160, -3, 160, 6, 'url(#tailE5)', 0, 'none', { rx: 3 }) + circ(0, 0, 20, '#fff6cf', 0, 'none', { opacity: .3 }) + star4(0, 0, 12, '#fffbe6', { stroke: '#c9a44a', 'stroke-width': 1 }))}</g>`;
}

// The end: the old lord's house at night, later the same night, seen from
// further down the road. A new moon and the stars are out over the bare
// mountain (high above it, the North Star, with the Plough pointing the
// way to it, as the third king steered by it). Everyone has gone in: the
// door is shut, the lanterns are out, and the logs are still heaped
// against the walls. On the gate, the sign still says WELCOME. Only one
// window is lit, over the porch: in it, the prince stands looking out at
// his bare mountain, with Boots on the sill beside him. An owl has come to
// sit on the chimney. Tap the window: the prince dreams of the mountain
// green again. Tap the owl: it hoots. Tap the sky: a star shoots across it.
function p5EndScene() {
  const H = P5_END_HOUSE, G = P5_END_GATE;
  // the last of the sunset has gone down behind the hills
  let s = p5NightSky('skyE5', 1240);
  // the stars, the North Star and the Plough
  for (const [x, y, r] of [[60, 40, 3.6], [190, 120, 3], [96, 250, 3.6], [212, 40, 3], [560, 30, 3], [700, 52, 3.6], [830, 40, 3], [880, 170, 3.6], [1150, 60, 3], [1120, 210, 3.6], [1180, 290, 3], [40, 340, 3], [760, 130, 3]]) s += p5Star(x, y, r);
  s += p5Star(430, 50, 6.4);
  // (the true shape, turned about the North Star, never mirrored: Merak,
  // Dubhe, Megrez, Phecda, Alioth, Mizar, Alkaid, at 6.5 px to a degree)
  for (const [x, y] of [[349, 256], [360, 223], [291, 218], [295, 248], [260, 198], [236, 179], [192, 176]]) s += p5Star(x, y, 4.2);
  s += p5Moon(1000, 112, 40);
  s += `<g data-tap="starE5" data-px="125" data-py="130">${pth('M6 6 L1194 6 L1194 296 L1040 240 L900 270 L800 196 L640 96 L470 206 L310 340 L220 320 L6 474Z', 'transparent', 0, 'none')}</g>`;
  // the bare mountain, dark under the moon
  s += p5Night(bareMountain(620, 600, 1560, 500), .9);
  // what used to be the lawn
  s += pth('M-10 588 C260 574 520 582 760 576 C960 572 1100 580 1210 572 L1210 810 L-10 810Z', '#3e413a', 2.4, '#262822');
  // the house, its door shut, and the path down to the gate
  const house = `translate(${H.x},${H.y}) scale(${H.k})`;
  s += g(house, p5Night(manorHouse({ ogre: true }), .95));
  const path = `M${H.x - 30} ${H.y + 4} L${H.x + 30} ${H.y + 4} L${G.x + 60} ${G.y - 4} L${G.x - 60} ${G.y - 4}Z`;
  s += pth(path, '#6e6656', 2, '#4a4436');
  // the one window still lit, its light warm on the stone round it
  const [wx, wy] = p5EndAt(0, -203);
  s += circ(wx, wy, 150, 'url(#glowWarm)', 0, 'none', { opacity: .5 }) + circ(wx, wy, 64, 'url(#glowWarm)', 0, 'none');
  s += `<g data-tap="dreamE5" data-px="${f(wx)}" data-py="${f(wy - 60)}">${g(house, rct(-70, -262, 140, 112, 'transparent', 0, 'none') + p5EndWindow())}</g>`;
  // the owl on the chimney
  const [ox, oy] = p5EndAt(...P5_END_OWL);
  s += `<g data-tap="hootE5" data-px="${f(ox)}" data-py="${f(oy - 60)}">${rct(ox - 34, oy - 50, 68, 54, 'transparent', 0, 'none')}<g class="owlE5">${g(`translate(${f(ox)},${f(oy)}) scale(.62)`, p5EndOwl())}</g></g>`;
  // the garden wall and the gate, standing open as Boots left it
  s += pth('M-10 760 C300 754 900 754 1210 760 L1210 810 L-10 810Z', '#45453a', 2.2, '#2c2c24') + pth(`M${G.x - 80} 760 L${G.x + 80} 760 L${G.x + 140} 812 L${G.x - 140} 812Z`, '#5e5848', 2.2, '#423e32');
  s += g(`translate(${G.x},${G.y}) scale(${G.k})`, p5Night(manorGate({ open: true, reach: 960 }), .8));
  // the lantern on the gatepost, out now, and the sign, WELCOME side out
  const px = G.x + 118 * G.k, lx = px + 24, ly = G.y - 172 * G.k;
  s += pth(`M${f(px + 16)} ${f(ly - 4)} L${f(lx)} ${f(ly - 4)} L${f(lx)} ${f(ly)}`, 'none', 3, INK) + g(`translate(${f(lx)},${f(ly)}) scale(.86)`, p5Night(lantern().replace(/<circle[^>]*glowWarm[^>]*\/>/, ''), .8));
  s += g(`translate(${f(G.x + 141 * G.k)},${f(G.y - 82 * G.k)}) scale(${G.k})`, circ(-44, -22, 4, '#6d777e', 1.6) + p5Night(p5WelcomeSign(), .35));
  // the night gathering round the edges, away from the lit window
  s += `<radialGradient id="nightE5" gradientUnits="userSpaceOnUse" cx="${H.x}" cy="${f(H.y - 203 * H.k)}" r="820"><stop offset="0" stop-color="#0e0c28" stop-opacity="0"/><stop offset=".24" stop-color="#0e0c28" stop-opacity=".05"/><stop offset="1" stop-color="#0e0c28" stop-opacity=".6"/></radialGradient>` + rct(-10, -10, 1220, 820, 'url(#nightE5)', 0, 'none');
  // the shooting star, bright over the dark of the night, waiting for the
  // sky to be tapped, and the prince's dream, waiting for the window
  s += p5EndShootingStar() + p5EndDream();
  return s;
}
// The prince dreams of his mountain, green again: "one day…"
function tapDreamE5(c) {
  if (c.pg.classList.contains('dreamingE5')) return;
  c.once(c.pg, 'dreamingE5', 4800);
  c.pop(350, 190, 'one day…', 34, 1500);
}
// The owl ruffles its wings and hoots.
function tapHootE5(c) {
  const [x, y] = p5EndAt(...P5_END_OWL);
  c.once(c.el, 'hootingE5', 2600);
  c.pop(x - 70, y - 60, 'too-whit…', 30);
  c.pop(x + 70, y - 80, 'too-whoo!', 30, 1100);
}
// A star shoots across the sky.
function tapStarE5(c) {
  c.once(c.pg, 'shootingE5', 1600);
  c.pop(190, 262, 'make a wish!', 30, 700);
}

/* ---------- the end, beside the words ---------- */

// The prince, as the tapestry would weave him: brown hair, a blue tunic
// edged with gold, red hose, and his red cape behind him.
const P5_END_PRINCE = { H: 196, skin: TP_SKIN[0], hair: 'walnut', tunic: 'woad', k: 'a', trim: 'weld', hose: 'madder' };
// The big iron key to the old lord's house, woven, held by its shaft:
// the hand at (0,0), the bow below it and the bit at the top.
function p5EndKey() {
  return tpShape('M-11 16 A11 11 0 1 0 11 16 A11 11 0 1 0 -11 16Z M-4.6 16 A4.6 4.6 0 1 1 4.6 16 A4.6 4.6 0 1 1 -4.6 16Z', 'slate', 'b', 2.6) +
    tpShape('M-3.4 6 L-3.4 -46 L3.4 -46 L3.4 6Z', 'slate', 'c', 2.6) + tpShape('M3.4 -46 L17 -46 L17 -37 L12 -37 L12 -32 L3.4 -32Z', 'slate', 'a', 2.6);
}
// The prince, woven, holding up the key; his feet at (0,0).
function p5EndPrince() {
  const sp = P5_END_PRINCE, sy = -sp.H + sp.H * .22 + 3, hy = -sp.H * .27;
  const cape = tpShape(`M-8 ${f(sy - 3)} C-26 ${f(sy + 6)} -38 ${f(-sp.H * .5)} -44 ${f(hy + 8)} L-18 ${f(hy + 4)} Z`, 'madder', 'b', 3);
  return cape + tpPerson(sp, { arms: 'show', stride: .3, mouth: 'smile', eyes: 'big', hold: g('scale(1.4)', p5EndKey()) });
}
// The colour of the drawing on the bare linen, before it is stitched.
const P5_END_PEN = '#5d6b8c';
// A tree the way tpTree weaves one, but only drawn on the linen, ready to
// be stitched: its outline, dashed. Foot at (x, gy).
function p5EndSketchTree(x, gy, h) {
  const cr = h * .34, cy = gy - h + cr, pen = { 'stroke-dasharray': '9 7', 'stroke-linecap': 'round' };
  return pth(`M${f(x - h * .05)} ${gy} L${f(x - h * .035)} ${f(cy + cr * .5)} M${f(x + h * .035)} ${f(cy + cr * .5)} L${f(x + h * .05)} ${gy}`, 'none', 4.6, P5_END_PEN, pen) +
    pth(`M${f(x - cr)} ${f(cy)} C${f(x - cr)} ${f(cy - cr * 1.3)} ${f(x + cr)} ${f(cy - cr * 1.3)} ${f(x + cr)} ${f(cy)} C${f(x + cr)} ${f(cy + cr * .9)} ${f(x - cr)} ${f(cy + cr * .9)} ${f(x - cr)} ${f(cy)}Z`, 'none', 4.6, P5_END_PEN, pen);
}
// One picture of the tapestry, w × h with its top left at (x, y): bare
// linen with a woven band round it. inner is drawn k times smaller, from
// its own top left. band: how much of the band is stitched, from the left
// (0 to 1); the rest is only drawn in. id: a name for its clip.
function p5EndPanel(id, x, y, w, h, k, inner, band = 1) {
  const b = 11;
  let s = `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
  s += g('', rct(x, y, w, h, 'url(#tp-linen)', 0, 'none') + g(`translate(${x},${y}) scale(${k})`, inner), { 'clip-path': `url(#${id})` });
  // the band, with slanting bars across it, as along the tale's own pages
  const ring = `M${x} ${y} H${x + w} V${y + h} H${x}Z M${x + b} ${y + b} V${y + h - b} H${x + w - b} V${y + b}Z`;
  let woven = pth(ring, tpFill('oat1', 'c'), 0, 'none'), bars = '';
  for (let t = x + 8; t < x + w - 4; t += 18) bars += `M${t} ${y + b - 1.5} L${t + 6} ${y + 1.5} M${t} ${y + h - 1.5} L${t + 6} ${y + h - b + 1.5} `;
  for (let t = y + 20; t < y + h - 14; t += 18) bars += `M${x + 1.5} ${t + 6} L${x + b - 1.5} ${t} M${x + w - b + 1.5} ${t + 6} L${x + w - 1.5} ${t} `;
  woven += tpLine(bars, 1.6) + tpLine(`M${x + b} ${y + b} V${y + h - b} H${x + w - b} V${y + b}Z`, 2);
  s += `<clipPath id="${id}b"><rect x="${x - 4}" y="${y - 4}" width="${f(w * band + 4)}" height="${h + 8}"/></clipPath>` + g('', woven, { 'clip-path': `url(#${id}b)` });
  // where it is not stitched yet, only its pencil lines
  if (band < 1) s += pth(`M${f(x + w * band)} ${y} H${x + w} V${y + h} H${f(x + w * band)} M${f(x + w * band)} ${y + b} H${x + w - b} V${y + h - b} H${f(x + w * band)}`, 'none', 2.4, P5_END_PEN, { 'stroke-dasharray': '6 4' });
  // and its outer edge, as far as it goes
  return s + (band < 1 ? pth(`M${f(x + w * band)} ${y} H${x} V${y + h} H${f(x + w * band)}`, 'none', 2.4, TP.ink) : rct(x, y, w, h, 'none', 2.4, TP.ink));
}
// The end, beside the words: the tale goes on. The king's tale as one
// tapestry in four pictures. Three are finished: the first king carrying
// grain into his store (food), the second king holding up a silver coin
// before his walls (coins), and the third king reading by his tower of
// books (wisdom). The fourth is the prince's, and it is only half done:
// he is stitched in already, holding up the key to the old lord's house,
// but his bare mountain is still only drawn on the linen, dotted with the
// trees still to come. Two little trees are already stitched in green, and
// the needle is threaded with green wool for the next.
function p5EndVig() {
  let s = vigSheet('The Tale Goes On', 528, 30);
  const PW = 236, PH = 148, k = .4, gy = 318, xs = [52, 312], ys = [92, 284];
  const ground = tpShape(`M-10 ${gy} C150 ${gy - 8} 400 ${gy - 4} 600 ${gy - 10} L600 380 L-10 380Z`, 'sage', 'a');
  // 1: the first king, and his grain store
  const one = ground + g(`translate(300,${gy}) scale(.66)`, tpStore(0, 0, 330, { hoist: false, beam: false })) + tpTree(70, gy, 160, 'sage', 'b') +
    tpAt(176, gy + 4, tpPerson(TP_KING1, { arms: 'carry', stride: .6, lean: 4, mouth: 'smile', load: tpSack(60, 84, 'oat', false) }), 1, 1);
  // 2: the second king, his walls, and a silver coin
  const two = tpWall(-20, 610, 176, gy) + tpTower(380, 520, 104, gy, [450]) + ground +
    tpAt(210, gy + 4, tpPerson(TP_KING2, { arms: 'show', stride: .3, mouth: 'smile', hold: tpCoin(22) }), 1, 1);
  // 3: the third king, old now, reading, and his tower of books
  const three = ground + tpTree(330, gy, 170, 'sage', 'b') + tpTree(548, gy, 140, 'sage1', 'a') + g(`translate(440,${gy}) scale(.42)`, tpTallTower(0, 0, { id: 'ttE5' })) +
    tpAt(172, gy + 4, tpPerson(TP_KING3_OLD, { arms: 'read', mouth: 'smile', hold: g('translate(-6,6)', tpBookOpen(44, 'woad')) }), 1, 1);
  // 4: the prince, and his mountain, still to do
  const P = (u, v) => [380 + u * 460, gy - v * 250];
  const sil = [P(-.5, 0), P(-.41, .2), P(-.33, .45), P(-.27, .55), P(-.21, .5), P(-.11, .78), P(0, 1), P(.1, .8), P(.17, .67), P(.25, .7), P(.33, .5), P(.42, .22), P(.5, 0)];
  const pen = { 'stroke-dasharray': '14 9', 'stroke-linecap': 'round' };
  let four = pth(smooth(sil), 'none', 6, P5_END_PEN, pen) + pth(`M${pt(P(-.09, .8))} L${pt(P(-.03, .86))} L${pt(P(.02, .8))} L${pt(P(.07, .84))}`, 'none', 5, P5_END_PEN, pen);
  four += pth(`M-10 ${gy} C150 ${gy - 8} 400 ${gy - 4} 600 ${gy - 10}`, 'none', 6, P5_END_PEN, pen);
  for (const [x, y, h] of [[372, 300, 60], [430, 262, 54], [496, 296, 58], [318, 252, 50], [386, 214, 48], [458, 196, 44], [540, 250, 50]]) four += p5EndSketchTree(x, y, h);
  four += tpTree(256, gy - 4, 64, 'sage', 'a') + tpTree(312, gy - 2, 58, 'sage', 'b');
  four += tpAt(120, gy + 4, p5EndPrince(), 1, 1);
  s += p5EndPanel('teE5a', xs[0], ys[0], PW, PH, k, one) + p5EndPanel('teE5b', xs[1], ys[0], PW, PH, k, two) + p5EndPanel('teE5c', xs[0], ys[1], PW, PH, k, three) + p5EndPanel('teE5d', xs[1], ys[1], PW, PH, k, four, .55);
  // the needle, threaded with green wool, and the ball the wool comes from
  const nx = xs[1] + 372 * k, ny = ys[1] + 254 * k;
  s += pth(`M${f(nx + 26)} ${f(ny - 22)} C${f(nx + 60)} ${f(ny - 30)} ${f(nx + 64)} ${f(ny + 40)} 538 452`, 'none', 5.6, TP.ink) + pth(`M${f(nx + 26)} ${f(ny - 22)} C${f(nx + 60)} ${f(ny - 30)} ${f(nx + 64)} ${f(ny + 40)} 538 452`, 'none', 3.6, TP.sage[0]);
  s += g(`translate(${f(nx)},${f(ny)}) rotate(-38)`, pth('M0 0 L32 -3.2 C39 -3.2 41 0 39 3.2 L32 3.2Z', '#d5dae2', 1.8, TP.ink) + ell(34.5, 0, 3.4, 1.4, TP.linen, .8, TP.ink));
  s += circ(538, 452, 19, tpFill('sage', 'a'), 2.6, TP.ink) + pth('M524 444 C532 436 548 438 554 448 M522 456 C532 448 548 450 556 460 M528 466 C538 460 548 462 552 468', 'none', 2, TP.sage[1]);
  // and what each one gave
  [['food', 0, 0], ['coins', 1, 0], ['wisdom', 0, 1], ['and next…', 1, 1]].forEach(([t, i, j]) => { s += note(xs[i] + PW / 2, ys[j] + PH + 28, t, 26, 'middle'); });
  return s;
}

// The end, beside the words: how a tapestry is made. The prince's picture
// on an upright wooden loom. Threads are stretched tight from top to
// bottom, with the drawing of the picture behind them to show the way;
// the bottom half is woven already (the prince holding up the key, before
// the foot of his bare mountain), and the top half is still bare threads
// with the drawing showing through. Bobbins of wool hang from the last
// row, and a wooden comb packs it down. A round close-up shows the wool
// going over and under the threads, a row at a time.
// (The picture it replaced, “The Tale Goes On”, is p5EndVig, above: to
// have it back, set the end page's vig to p5EndVig in 90-pages.js.)
function dv5EndVig() {
  let s = vigSheet('Woven from the Bottom Up', 528, 30);
  const wood = '#c49a62', woodDark = '#8a6a3c', warp = '#f4ecd6';
  const X0 = 52, X1 = 282, TOP = 98, FELL = 232, BOT = 380;
  // the mountain: its peak, and where its sides meet the ground
  const peak = [167, 112], footL = [40, 340], footR = [294, 340];
  const sideAt = (y, [fx, fy]) => fx + (peak[0] - fx) * (fy - y) / (fy - peak[1]);
  // behind the threads, the drawing on paper: the bare mountain and the
  // little trees still to come, in pen
  const pen = { 'stroke-dasharray': '10 7', 'stroke-linecap': 'round' };
  s += rct(X0, TOP + 2, X1 - X0, FELL - TOP, '#fbf6ea', 1.2, '#cdbf9f');
  s += pth(`M${f(sideAt(FELL, footL))} ${FELL} L${peak[0]} ${peak[1]} L${f(sideAt(FELL, footR))} ${FELL}`, 'none', 3.4, P5_END_PEN, pen);
  s += pth(`M${peak[0] - 16} ${peak[1] + 26} L${peak[0] - 6} ${peak[1] + 32} L${peak[0] + 4} ${peak[1] + 26} L${peak[0] + 14} ${peak[1] + 30}`, 'none', 2.8, P5_END_PEN, pen);
  const twig = { 'stroke-dasharray': '5 4', 'stroke-linecap': 'round' };
  for (const [x, y, h] of [[136, 222, 36], [200, 214, 32], [168, 184, 28]]) s += ln(x, y, x, y - h * .42, P5_END_PEN, 2.6, twig) + circ(x, y - h * .66, h * .3, 'none', 2.6, P5_END_PEN, twig);
  // the woven half: the foot of the mountain in pale brown, the green
  // ground, and the prince holding up the key, all on woven linen
  let cloth = rct(X0, FELL, X1 - X0, BOT - FELL, 'url(#tp-linen)', 0, 'none');
  cloth += tpShape(`M${f(sideAt(FELL, footL))} ${FELL} L${f(sideAt(FELL, footR))} ${FELL} L${footR[0]} ${footR[1]} L${footL[0]} ${footL[1]}Z`, 'oat1', 'a', 2.4);
  for (const [x, y] of [[110, 300], [232, 292], [200, 318], [92, 330]]) cloth += tpShape(`M${x - 4} ${y} L${x - 4} ${y - 7} L${x + 4} ${y - 7} L${x + 4} ${y}Z`, 'walnut', 'c', 1.6);
  cloth += tpShape(`M${X0 - 4} 344 C120 338 220 340 ${X1 + 4} 336 L${X1 + 4} ${BOT + 4} L${X0 - 4} ${BOT + 4}Z`, 'sage', 'a', 2.4);
  cloth += tpAt(150, 372, p5EndPrince(), 1, .5);
  // the rows of the weaving, faint across it all
  for (let y = FELL + 3; y < BOT; y += 4) cloth += ln(X0, y, X1, y, 'rgba(60,40,20,.12)', .8);
  s += `<clipPath id="weaveE5"><rect x="${X0}" y="${FELL}" width="${X1 - X0}" height="${BOT - FELL}"/></clipPath>` + g('', cloth, { 'clip-path': 'url(#weaveE5)' });
  // the threads, stretched tight from beam to beam over the drawing
  for (let x = X0 + 6; x <= X1 - 4; x += 9) s += ln(x, TOP, x, FELL + 1, SEPIA, 3.4) + ln(x, TOP, x, FELL + 1, warp, 1.8);
  s += ln(X0, FELL, X1, FELL, SEPIA, 1.6);
  // the loom: two posts, a beam at the top and one at the bottom
  for (const x of [34, 286]) s += rct(x, 76, 14, 344, wood, 2.4, SEPIA, { rx: 3 }) + rct(x - 8, 412, 30, 10, woodDark, 2, SEPIA, { rx: 3 });
  for (const y of [84, BOT]) s += rct(26, y, 282, 16, wood, 2.4, SEPIA, { rx: 7 }) + circ(26 + 8, y + 8, 4, woodDark, 1.4, SEPIA) + circ(300, y + 8, 4, woodDark, 1.4, SEPIA);
  // bobbins of green, brown and gold wool, hanging from the last row
  for (const [x, dye] of [[82, 'sage'], [214, 'walnut'], [258, 'weld']]) {
    const c = TP[dye][0];
    s += pth(`M${x} ${FELL} Q${x - 3} ${FELL + 20} ${x + 1} ${FELL + 34}`, 'none', 2.4, c);
    s += g(`translate(${x + 1},${FELL + 34})`, pth('M0 0 L7 9 L7 30 L0 40 L-7 30 L-7 9Z', woodDark, 1.8, SEPIA) + rct(-8, 10, 16, 18, c, 1.6, SEPIA, { rx: 4 }) + ln(-6, 15, 6, 15, 'rgba(255,255,255,.35)', 1.4) + ln(-6, 21, 6, 21, 'rgba(255,255,255,.35)', 1.4));
  }
  // the comb, packing the last row down between the threads
  s += g('translate(226,224) rotate(-8)', rct(-30, -10, 60, 12, wood, 2.2, SEPIA, { rx: 3 }) + pth('M-26 2 v10 M-17 2 v10 M-8 2 v10 M1 2 v10 M10 2 v10 M19 2 v10 M27 2 v10', 'none', 2.6, SEPIA) + rct(18, -42, 10, 34, wood, 2.2, SEPIA, { rx: 4, transform: 'rotate(38 23 -8)' }));
  // woven from the bottom up: an arrow up beside the loom
  s += arrow(316, 376, 316, 240, 2.8);
  // the close-up: four threads, and rows of wool going over and under them
  const CX = 382, CY = 374, CR = 50;
  let close = rct(-CR, -CR, CR * 2, CR * 2, '#fbf6ea', 0, 'none');
  const xs = [-30, -10, 10, 30];
  for (const x of xs) close += ln(x, -CR, x, CR, SEPIA, 10) + ln(x, -CR, x, CR, warp, 7);
  [['sage', -6, 0], ['weld', 12, 1], ['madder', 30, 0]].forEach(([dye, y, odd]) => {
    close += ln(-CR, y, CR, y, SEPIA, 13) + ln(-CR, y, CR, y, TP[dye][0], 10);
    xs.forEach((x, i) => { if ((i + odd) % 2) close += rct(x - 5, y - 8, 10, 16, SEPIA, 0, 'none') + rct(x - 3.5, y - 8, 7, 16, warp, 0, 'none'); });
  });
  s += `<clipPath id="closeE5"><circle cx="${CX}" cy="${CY}" r="${CR}"/></clipPath>` + g('', g(`translate(${CX},${CY})`, close), { 'clip-path': 'url(#closeE5)' }) + circ(CX, CY, CR, 'none', 2.6, SEPIA);
  // the names
  s += note(324, 118, 'threads', 24) + note(324, 144, 'stretched tight', 24) + ln(320, 126, X1 - 6, 136, SEPIA, 1.4);
  s += note(324, 188, 'the drawing', 24) + note(324, 214, 'shows the way', 24) + ln(320, 196, 218, 196, SEPIA, 1.4);
  s += note(338, 268, 'a comb packs', 24) + note(338, 294, 'it down', 24) + ln(334, 262, 258, 226, SEPIA, 1.4);
  s += note(442, 354, 'wool goes', 24) + note(442, 380, 'over and', 24) + note(442, 406, 'under', 24);
  s += note(300, 462, 'A tapestry grows a row at a time, from the bottom up.', 24, 'middle');
  return s;
}
