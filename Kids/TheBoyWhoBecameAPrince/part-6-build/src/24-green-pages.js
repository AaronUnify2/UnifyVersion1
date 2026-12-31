/* =====================================================================
   PART SIX · PAGES 6 AND 7: THE MOUNTAIN TURNS GREEN, AND THE HAY
   TURNS INTO SOIL
   Page 9 is the prince's bedroom at the manor, drawn with one simple
   camera (room66) so the window, its deep sill and the two shutters all
   recede to one point. Page 10 is a close-up at the ground, with the soil
   cut away beneath it.
   ===================================================================== */

/* ---------- page 9: one morning, the whole mountain is green ---------- */
// The room, in metres: the eye 1.3 m above the floor, the window wall 3.5 m
// away and half a metre thick. room66(X, Y, Z) is where a point X across
// (0 is the window's middle), Y up from the floor and Z away from us lands
// in the picture.
const R66 = { vp: 740, hz: 372, f: 856, eye: 1.3, wall: 3.5, deep: .5, half: 1, sill: .8, top: 2.5 };
function room66(X, Y, Z) {
  return [R66.vp + R66.f * X / Z, R66.hz - R66.f * (Y - R66.eye) / Z];
}
// The window: the inside edge of its opening (on the wall we face) and
// the outside edge (where the shutters close), each [left, top, right, bottom].
const WIN66 = (() => {
  const box = Z => { const a = room66(-R66.half, R66.top, Z), b = room66(R66.half, R66.sill, Z); return [a[0], a[1], b[0], b[1]]; };
  return { inner: box(R66.wall), outer: box(R66.wall + R66.deep) };
})();
// The free edge of a shutter swung open by deg (0 shut, 180 flat on the
// wall): side -1 the left one, 1 the right one; [x, top y, bottom y].
function leafEdge66(side, deg) {
  const a = deg * Math.PI / 180, X = side * (R66.half - R66.half * Math.cos(a)), Z = R66.wall - R66.half * Math.sin(a);
  return [room66(X, R66.top, Z)[0], room66(X, R66.top, Z)[1], room66(X, R66.sill, Z)[1]];
}
const LEAF66 = { L: 165, R: 160 };

// A plank shutter, open: the edge on its hinge at hx (top ht, bottom hb),
// the free edge at ex (top et, bottom eb). Boards, two cross ledges, iron
// hinge straps, and a ring to pull it by.
function shutter66(hx, ht, hb, ex, et, eb, ring) {
  const at = (u, v) => [hx + (ex - hx) * u, (ht + (et - ht) * u) + ((hb + (eb - hb) * u) - (ht + (et - ht) * u)) * v];
  const quad = (u0, u1, v0, v1) => { const p = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]; return `M${p.map(q => f(q[0]) + ' ' + f(q[1])).join(' L')}Z`; };
  let s = pth(quad(0, 1, 0, 1), '#8a5c36', 2.6);
  // the boards
  let d = '';
  for (let i = 1; i < 5; i++) { const a = at(i / 5, 0), b = at(i / 5, 1); d += `M${f(a[0])} ${f(a[1])} L${f(b[0])} ${f(b[1])}`; }
  s += pth(d, 'none', 1.6, '#5c3a22');
  s += hatchFill(quad(.55, 1, 0, 1), 'hatch', .35);
  // the ledges, and the hinge straps along them
  for (const v of [.16, .8]) {
    s += pth(quad(.02, .98, v - .045, v + .045), '#9c6a40', 2);
    const a = at(0, v), b = at(.42, v);
    s += ln(a[0], a[1], b[0], b[1], '#3a3532', 5.5) + circ(b[0], b[1], 3.4, '#3a3532', 0, 'none');
  }
  if (ring) { const r = at(.88, .52); s += circ(r[0], r[1] - 5, 3.2, '#3a3532', 0, 'none') + ell(r[0], r[1] + 6, 8, 11, 'none', 3.4, '#3a3532'); }
  return s;
}

// What we see through the window: the dawn sky and the low sun, the far
// hills, the mountain (at a stage), the mist at its foot and the fields
// in front, all in pink-gold morning light.
const MTN66 = { cx: 770, by: 402, w: 400 };
function dawn66(svg, k = .16) { return shade6(svg, '#f4a08a', k); }
function mountain66(stage) {
  return dawn66(mountain6(stage, { season: 'spring', cx: MTN66.cx, by: MTN66.by, w: MTN66.w }), .1);
}
const SUN66 = [892, 196];
function view66() {
  const [l, t, r, b] = WIN66.inner;
  let s = rct(l, t, r - l, b - t, 'url(#sky66)', 0, 'none');
  s += circ(SUN66[0], SUN66[1], 120, 'url(#sun66)', 0, 'none') + circ(SUN66[0], SUN66[1], 25, '#fff6d8', 2, '#f2c27a');
  s += dawn66(cloud(620, 160, 90) + cloud(760, 128, 60));
  // the far hills, and the mountain
  s += pth('M500 396 C560 378 620 384 680 392 C760 380 860 372 960 384 L1000 410 L500 410Z', '#c4a7c0', 1.6, '#9a7f9c');
  s += mountain66('fuzz');
  s += `<g class="brown66">${mountain66('track')}</g>`;
  // mist lying along its foot
  const r0 = rng(661);
  for (let i = 0; i < 9; i++) s += ell(540 + i * 52 + r0() * 20, 404 + r0() * 6, 60 + r0() * 30, 7 + r0() * 4, '#fff4ee', 0, 'none', { opacity: .55 });
  // the fields in front, new green, with hedges and round trees
  s += pth('M500 410 C620 404 760 412 1000 406 L1000 500 L500 500Z', '#c2cf8c', 1.6, '#8ea060');
  s += pth('M500 430 C640 424 780 434 1000 426 M500 456 C620 450 800 462 1000 452', 'none', 3.4, '#8ea060', { 'stroke-linecap': 'round' });
  for (const [x, y, h] of [[560, 432, 20], [606, 430, 16], [858, 428, 22], [940, 426, 18], [700, 458, 26], [990, 454, 24]]) s += dawn66(farTree(x, y, h, '#7e9a5a'));
  return s;
}

// The prince in his nightshirt, barefoot, his hair standing up from the
// pillow: Part Three's PRINCE with a long white shirt to below the knee.
function nightshirt66(G) {
  const H = G.H, hem = -H * .2, w = G.hipW * 1.5;
  let s = pth(`M${f(-G.shW)} ${f(G.shY + H * .02)} Q${f(-G.shW)} ${f(G.shY - H * .012)} ${f(-G.shW * .7)} ${f(G.shY - H * .012)} L${f(G.shW * .7)} ${f(G.shY - H * .012)} Q${f(G.shW)} ${f(G.shY - H * .012)} ${f(G.shW)} ${f(G.shY + H * .02)} L${f(w)} ${f(hem)} Q0 ${f(hem + H * .014)} ${f(-w)} ${f(hem)}Z`, '#f8f4ea', 2.5);
  // shadow down the side away from the window, and soft folds
  s += pth(`M${f(-G.shW)} ${f(G.shY + H * .03)} L${f(-w)} ${f(hem)} Q${f(-w * .7)} ${f(hem + H * .008)} ${f(-w * .55)} ${f(hem + H * .01)} L${f(-G.shW * .55)} ${f(G.shY + H * .06)}Z`, '#c9c4d4', 0, 'none', { opacity: .55 });
  s += pth(`M${f(-G.hipW * .3)} ${f(G.waistY)} Q${f(-G.hipW * .4)} ${f(hem * .6)} ${f(-G.hipW * .5)} ${f(hem + 2)} M${f(G.hipW * .5)} ${f(G.waistY - H * .02)} Q${f(G.hipW * .65)} ${f(hem * .7)} ${f(G.hipW * .85)} ${f(hem + 3)}`, 'none', 1.6, '#cfc6b4');
  // the slits at the hem
  for (const k of [-1, 1]) s += ln(k * w * .97, hem, k * w * .9, hem - H * .05, INK, 1.6);
  // a little collar band, and the opening at the neck with two buttons
  s += pth(`M${f(-G.shW * .42)} ${f(G.shY - H * .014)} Q0 ${f(G.shY + H * .03)} ${f(G.shW * .42)} ${f(G.shY - H * .014)}`, 'none', 3, '#e6ddc8');
  s += ln(0, G.shY + H * .012, 0, G.shY + H * .1, INK, 1.8);
  for (const y of [.04, .08]) s += circ(G.H * .012, G.shY + H * y, H * .007, '#fff', 1.1);
  return s;
}
function bedHair66(cx, cy, r) {
  // a cowlick sticking straight up at the crown, and a tuft over one ear
  return pth(`M${f(cx - r * .3)} ${f(cy - r * .98)} C${f(cx - r * .4)} ${f(cy - r * 1.5)} ${f(cx - r * .1)} ${f(cy - r * 1.8)} ${f(cx + r * .12)} ${f(cy - r * 1.72)} C${f(cx - r * .04)} ${f(cy - r * 1.5)} ${f(cx + r * .02)} ${f(cy - r * 1.2)} ${f(cx + r * .2)} ${f(cy - r * 1.02)}Z`, PRINCE.hair, 2.2) +
    pth(`M${f(cx + r * .86)} ${f(cy - r * .5)} C${f(cx + r * 1.3)} ${f(cy - r * .6)} ${f(cx + r * 1.5)} ${f(cy - r * .4)} ${f(cx + r * 1.52)} ${f(cy - r * .2)} C${f(cx + r * 1.3)} ${f(cy - r * .3)} ${f(cx + r * 1.1)} ${f(cy - r * .24)} ${f(cx + r * .94)} ${f(cy - r * .14)}Z`, PRINCE.hair, 2.2);
}
const NIGHT66 = Object.assign({}, PRINCE, {
  vest: null, coat: false, back: null, front: nightshirt66, more: bedHair66,
  shirt: '#f8f4ea', pants: PRINCE.skin, socks: PRINCE.skin, shoes: PRINCE.skin
});
// Where he stands: just left of the window, the left shutter's ring still
// in his hand, his other arm flung up.
const PRINCE66 = { x: 413, y: 709, k: 1.87 };
function prince66() {
  return g(`translate(${PRINCE66.x},${PRINCE66.y}) scale(${PRINCE66.k})`,
    person(NIGHT66, { arms: { L: 'point', R: 'up' }, face: { eyes: 'open', look: 1, brows: 'shock', mouth: 'grin' } }));
}

// His bed, slept in: the covers thrown back, the pillow dented, and his
// red cape hung over the foot post. Feet at y = 0; x from -60 to 220.
function bed66() {
  let s = rct(-70, -170, 20, 170, '#7a4e2c', 2.6, INK, { rx: 4 }) + circ(-60, -176, 12, '#8a5c36', 2.4);
  s += rct(200, -112, 18, 112, '#7a4e2c', 2.6, INK, { rx: 4 }) + circ(209, -118, 11, '#8a5c36', 2.4);
  s += rct(-56, -64, 262, 26, '#8a5c36', 2.6) + rct(-50, -40, 12, 40, '#7a4e2c', 2.2) + rct(186, -40, 12, 40, '#7a4e2c', 2.2);
  s += pth('M-54 -64 C-56 -82 -40 -92 160 -90 C190 -90 204 -80 204 -64Z', '#fbf7ee', 2.4);
  s += pth('M-50 -86 C-56 -118 -30 -128 6 -122 C30 -118 36 -100 30 -86Z', '#fffdf6', 2.4) + pth('M-28 -104 q16 8 34 2', 'none', 1.8, '#d6cdbc');
  // the quilt, thrown back off him and hanging over the side to the floor
  s += pth('M60 -92 C90 -100 150 -98 200 -90 C214 -70 212 -40 206 -6 L150 -2 C140 -30 120 -40 96 -48 C72 -56 56 -74 60 -92Z', '#5f86a8', 2.4);
  s += pth('M70 -84 C110 -80 160 -82 196 -80 M100 -60 C130 -58 170 -56 202 -54 M150 -2 C150 -30 160 -60 168 -88', 'none', 1.6, '#a9c3da');
  // the cape on the foot post
  s += pth('M196 -126 C188 -100 184 -60 190 -20 L232 -18 C238 -60 232 -100 222 -126Z', '#a3243a', 2.4) + pth('M190 -22 Q211 -12 232 -20', 'none', 4, GOLD);
  s += pth('M202 -110 C200 -80 200 -50 204 -24 M214 -112 C216 -84 220 -54 222 -22', 'none', 1.6, 'rgba(70,10,24,.55)');
  return s;
}

// The prince's drawing of the track (page 2), pinned to the wall: the
// mountain, the two carts' track straight up it and the great wheel at the
// top. Its middle at 0,0.
function plan66() {
  let s = pth('M-74 -60 L72 -64 L76 58 L-70 62Z', '#f4ead2', 2.2, SEPIA) + circ(0, -56, 4, '#6d777e', 1.4, SEPIA);
  s += pth('M-60 44 L-12 -34 Q0 -46 12 -34 L62 44', 'none', 2.2, SEPIA);
  s += pth('M-5 42 L-3 -26 M5 42 L3 -26', 'none', 1.8, '#7a5a3a') + circ(0, -32, 9, 'none', 1.8, '#7a5a3a') + ln(-9, -32, 9, -32, '#7a5a3a', 1.2) + ln(0, -41, 0, -23, '#7a5a3a', 1.2);
  s += rct(-12, 22, 8, 5, '#9a7a52', 1, '#7a5a3a') + rct(4, -6, 8, 5, '#9a7a52', 1, '#7a5a3a');
  return s;
}

// A sunbeam through the window: from the opening, slanting down and to the
// left, the way the low sun shines in.
function beam66() {
  const [l, t, r, b] = WIN66.outer;
  const dx = -300, dy = 260;
  // the light swept from the opening's left side and sill into the room
  return pth(`M${f(l)} ${f(t)} L${f(l + dx)} ${f(t + dy)} L${f(l + dx)} ${f(b + dy)} L${f(r + dx)} ${f(b + dy)} L${f(r)} ${f(b)} L${f(l)} ${f(b)}Z`, 'url(#beam66)', 0, 'none');
}

function p6Page6() {
  const [il, it, ir, ib] = WIN66.inner, [ol, ot, or, ob] = WIN66.outer;
  const floorY = room66(0, 0, R66.wall)[1];
  let s = `<linearGradient id="sky66" gradientUnits="userSpaceOnUse" x1="0" y1="${f(it)}" x2="0" y2="${f(ib)}"><stop offset="0" stop-color="#a9b8d8"/><stop offset=".45" stop-color="#f0c6c6"/><stop offset=".72" stop-color="#ffe2b0"/><stop offset="1" stop-color="#fff0cc"/></linearGradient>`;
  s += `<radialGradient id="sun66"><stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd89a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd89a" stop-opacity="0"/></radialGradient>`;
  s += `<radialGradient id="wall66" cx="${f(R66.vp)}" cy="${f((it + ib) / 2)}" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8d6bf"/><stop offset=".55" stop-color="#c7b6a6"/><stop offset="1" stop-color="#9c8c86"/></radialGradient>`;
  s += `<linearGradient id="beam66" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".42"/><stop offset=".6" stop-color="#ffe6a8" stop-opacity=".16"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></linearGradient>`;
  s += `<radialGradient id="dim66" cx="600" cy="360" r="800" gradientUnits="userSpaceOnUse"><stop offset=".5" stop-color="#2e2236" stop-opacity="0"/><stop offset="1" stop-color="#2e2236" stop-opacity=".38"/></radialGradient>`;
  s += `<clipPath id="win66"><path d="M${f(ol)} ${f(ot)} L${f(or)} ${f(ot)} L${f(or)} ${f(ob)} L${f(ol)} ${f(ob)}Z"/></clipPath>`;

  // the wall we face, plastered, darkest away from the window
  s += rct(-10, -10, 1220, floorY + 10, 'url(#wall66)', 0, 'none');
  // the view, which turns brown again when tapped
  s += `<g data-tap="window66" data-px="${f((ol + or) / 2)}" data-py="${f(ot + 70)}"><g clip-path="url(#win66)">${view66()}</g>${rct(ol, ot, or - ol, ob - ot, 'transparent', 0, 'none')}</g>`;
  // the deep stone opening: the lintel's underside, the two sides (the
  // left one lit by the sun coming in), and the sill
  s += pth(`M${f(il)} ${f(it)} L${f(ir)} ${f(it)} L${f(or)} ${f(ot)} L${f(ol)} ${f(ot)}Z`, '#a99886', 2.4);
  s += pth(`M${f(il)} ${f(it)} L${f(ol)} ${f(ot)} L${f(ol)} ${f(ob)} L${f(il)} ${f(ib)}Z`, '#f2d6ac', 2.4);
  s += pth(`M${f(ir)} ${f(it)} L${f(or)} ${f(ot)} L${f(or)} ${f(ob)} L${f(ir)} ${f(ib)}Z`, '#b3a090', 2.4);
  s += hatchFill(`M${f(ir)} ${f(it)} L${f(or)} ${f(ot)} L${f(or)} ${f(ob)} L${f(ir)} ${f(ib)}Z`, 'hatch', .4);
  s += pth(`M${f(ol)} ${f(ob)} L${f(or)} ${f(ob)} L${f(ir + 8)} ${f(ib)} L${f(il - 8)} ${f(ib)}Z`, '#e4d3b8', 2.4);
  // dressed stones round the opening
  let q = '';
  for (let i = 0; i < 7; i++) {
    const y = it + i * (ib - it) / 7, h = (ib - it) / 7, w = i % 2 ? 26 : 40;
    q += `M${f(il)} ${f(y)} h${-w} v${f(h)} h${w}Z M${f(ir)} ${f(y)} h${w} v${f(h)} h${-w}Z`;
  }
  s += pth(q, '#d6c5ac', 1.8, '#7a6650');
  s += pth(`M${f(il - 40)} ${f(it)} L${f(ir + 40)} ${f(it)} L${f(ir + 40)} ${f(it - 30)} L${f(il - 40)} ${f(it - 30)}Z`, '#d6c5ac', 2, '#7a6650');
  // oak panelling below the sill, and the floorboards running away from us
  const wy = room66(0, .75, R66.wall)[1];
  s += rct(-10, wy, 1220, floorY - wy, '#7a5434', 2.4);
  for (let x = -10; x < 1210; x += 120) s += rct(x + 14, wy + 14, 92, floorY - wy - 36, '#86603e', 1.6, '#4e3420');
  s += rct(-10, wy - 8, 1220, 12, '#93683f', 2.2) + rct(-10, floorY - 14, 1220, 14, '#5c3e26', 2);
  s += rct(il - 14, ib, ir - il + 28, 16, '#cdbb9e', 2.4);
  s += pth(`M-10 ${f(floorY)} L1210 ${f(floorY)} L1210 810 L-10 810Z`, '#94693f', 2.4);
  let boards = '';
  for (let X = -4; X <= 4; X += .3) {
    const a = room66(X, 0, R66.wall), k = (810 - R66.hz) / (a[1] - R66.hz);
    boards += `M${f(a[0])} ${f(a[1])} L${f(R66.vp + (a[0] - R66.vp) * k)} 810`;
  }
  s += pth(boards, 'none', 1.6, '#6b4a2c');
  // a round rag rug where he jumped out of bed
  s += ell(330, 742, 190, 34, '#b4533e', 2.4) + ell(330, 742, 150, 25, '#e0c58a', 1.6, '#8a5a3a') + ell(330, 742, 104, 16, '#5f86a8', 1.6, '#3e5a76') + ell(330, 742, 56, 8, '#e0c58a', 1.4, '#8a5a3a');

  // the shutters, flung open
  const eL = leafEdge66(-1, LEAF66.L), eR = leafEdge66(1, LEAF66.R);
  s += shutter66(il, it, ib, eL[0], eL[1], eL[2], true);
  s += shutter66(ir, it, ib, eR[0], eR[1], eR[2], true);
  // the bed, then Boots on the sill, fur on end, then the prince
  s += g('translate(60,712) scale(1.3)', bed66());
  // his drawing of the track, pinned on the wall
  s += g('translate(108,214) rotate(-4)', plan66());
  s += `<g class="boots66">${g(`translate(620,${f(ib - 8)}) scale(-1.5,1.5)`, bootsFurUp())}</g>`;
  s += pth('M560 330 l-16 -10 M556 352 l-20 -2 M700 316 l14 -14 M720 336 l20 -6', 'none', 3, INK, { 'stroke-linecap': 'round' });
  s += prince66();
  // the sunbeam over it all, and the corners of the room in shadow
  s += beam66();
  s += rct(-10, -10, 1220, 820, 'url(#dim66)', 0, 'none');
  // the sun: tap it and its rays fan out
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
    rays += `M${f(SUN66[0] + c * 36)} ${f(SUN66[1] + sn * 36)} L${f(SUN66[0] + Math.cos(a + .1) * 110)} ${f(SUN66[1] + Math.sin(a + .1) * 110)} L${f(SUN66[0] + Math.cos(a - .1) * 110)} ${f(SUN66[1] + Math.sin(a - .1) * 110)}Z`;
  }
  s += `<g data-tap="sun66" data-px="${SUN66[0]}" data-py="${SUN66[1] - 40}">${circ(SUN66[0], SUN66[1], 70, 'transparent', 0, 'none')}<g class="rays66" style="transform-origin:${SUN66[0]}px ${SUN66[1]}px">${pth(rays, '#ffe9a8', 0, 'none', { opacity: .85 })}</g></g>`;
  return s;
}
// The robin on the top edge of the right-hand shutter.
const ROBIN66 = (() => {
  const e = leafEdge66(1, LEAF66.R), x = 1090, u = (x - WIN66.inner[2]) / (e[0] - WIN66.inner[2]);
  return [x, Math.round(WIN66.inner[1] + (e[1] - WIN66.inner[1]) * u - 22 * .95), .95, true];
})();
function tapWindow66(c) {
  if (c.el.classList.contains('flip66')) return;
  c.once(c.el, 'flip66', 3400);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'brown…', 32, 200);
  c.pop(+c.el.dataset.px, +c.el.dataset.py, 'green!', 36, 2200);
}
function tapSun66(c) {
  c.once(c.el, 'shine66', 2200);
  c.pop(+c.el.dataset.px - 60, +c.el.dataset.py - 60, 'good morning!', 30, 300);
}

/* ---------- page 10: the roots take hold, and the hay turns into soil ---------- */
// Close up, at the ground, with the soil cut away in front of us: above,
// the last of the hay with new shoots of grass, grain and clover coming
// up through it, wet with dew; below, their white roots, the worms in
// their burrows pulling the hay down, and the new dark soil they make,
// darkest at the top. An old stump on the left, for size.
// The ground's surface at x.
function gy67(x) { return 338 + Math.sin(x * .011) * 6 + Math.sin(x * .037 + 1) * 3; }

// White roots, from a shoot's foot at (x, gy) down to about depth below:
// fibrous (many fine roots fanning out) or a tap root (one thick one with
// little side roots, and the clover's root nodules).
function roots67(x, gy, depth, seed, kind) {
  const r = rng(seed);
  let d = '', fine = '';
  const branch = (x0, y0, a, len, w, n) => {
    let px = x0, py = y0, aa = a;
    const pts = [[px, py]];
    for (let i = 0; i < 5; i++) { aa += (r() - .5) * .5; px += Math.cos(aa) * len / 5; py += Math.sin(aa) * len / 5; pts.push([px, py]); }
    const path = smooth(pts);
    if (w > 2) d += path; else fine += path;
    if (n > 0) for (let i = 1; i < 5; i++) if (r() < .45) branch(pts[i][0], pts[i][1], aa + (r() < .5 ? -1 : 1) * (.6 + r() * .5), len * .4, w * .55, n - 1);
  };
  if (kind === 'tap') {
    branch(x, gy, Math.PI / 2, depth, 4.5, 1);
  } else {
    const n = 4;
    for (let i = 0; i < n; i++) branch(x + (i - n / 2) * 3, gy, Math.PI / 2 + (i - (n - 1) / 2) * .36, depth * (.65 + r() * .35), 2.6, 1);
  }
  let s = pth(d, 'none', 4.6, '#2a1c12', { 'stroke-linecap': 'round', opacity: .5 }) + pth(d, 'none', 2.6, '#f6eedc', { 'stroke-linecap': 'round' });
  s += pth(fine, 'none', 1.3, '#eee4cc', { 'stroke-linecap': 'round' });
  if (kind === 'tap') for (let i = 0; i < 6; i++) s += circ(x + (r() - .5) * 40, gy + 30 + r() * depth * .6, 3, '#e8b0a8', 1, '#8a5a50');
  return s;
}
// A leaf blade from (x, gy), h tall, arching over by lean: wide for a
// blade of grain (a wheat or rye seedling), narrow for grass. dew: a drop
// sitting on it near the tip.
function blade67(x, gy, h, lean, col = '#86bf5a', wide = .05, dew = false) {
  const tx = x + lean, ty = gy - h, w = Math.max(2.5, h * wide);
  let s = pth(`M${f(x - w * .5)} ${f(gy)} Q${f(x - w + lean * .2)} ${f(gy - h * .7)} ${f(tx)} ${f(ty)} Q${f(x + w + lean * .3)} ${f(gy - h * .6)} ${f(x + w * .5)} ${f(gy)}Z`, col, 1.6, '#3f6a2a') +
    pth(`M${f(x)} ${f(gy - 4)} Q${f(x + lean * .25)} ${f(gy - h * .65)} ${f(tx - lean * .05)} ${f(ty + h * .08)}`, 'none', 1, '#c8e4a0');
  if (dew) {
    const t = .74, u = 1 - t, px = u * u * x + 2 * t * u * (x + lean * .25) + t * t * tx, py = u * u * gy + 2 * t * u * (gy - h * .65) + t * t * ty;
    s += dew67([[px, py, Math.max(4.5, h * .028)]]);
  }
  return s;
}
// Shoots coming up through the hay, at (x, gy), h tall: grass, grain or
// clover, with dew on them.
function shoot67(kind, x, gy, h, seed) {
  const r = rng(seed);
  let s = '';
  if (kind === 'grass') {
    for (let i = 0; i < 6; i++) s += blade67(x + (i - 2.5) * 4, gy, h * (.55 + r() * .45), (i - 2.5) * h * .14 + (r() - .5) * h * .15, i % 2 ? '#7cbc4c' : '#8ccc5a', .022, i === 1 || i === 4);
    return s;
  }
  if (kind === 'grain') {
    for (let i = 0; i < 3; i++) s += blade67(x + (i - 1) * 4, gy, h * (.75 + r() * .3), (i - 1) * h * .42 + (r() - .5) * h * .2, '#86bf5a', .05, i === 2);
    return s;
  }
  // clover: three leaves of three on their stalks
  for (let i = 0; i < 3; i++) {
    const lx = x + (i - 1) * h * .36, ly = gy - h * (.65 + r() * .35), L = h * .26;
    s += pth(`M${f(x)} ${f(gy)} Q${f(x + (lx - x) * .2)} ${f(gy - h * .4)} ${f(lx)} ${f(ly)}`, 'none', 2.6, '#5a8a3a');
    for (const a of [-60, 0, 60]) s += g(`translate(${f(lx)},${f(ly)}) rotate(${a})`, pth(`M0 0 C${f(-L * .5)} ${f(-L * .2)} ${f(-L * .55)} ${f(-L * .9)} ${f(-L * .2)} ${f(-L * .95)} Q0 ${f(-L * .85)} 0 ${f(-L * .7)} Q0 ${f(-L * .85)} ${f(L * .2)} ${f(-L * .95)} C${f(L * .55)} ${f(-L * .9)} ${f(L * .5)} ${f(-L * .2)} 0 0Z`, '#6aaa4a', 1.4, '#3f6a2a') + pth(`M${f(-L * .2)} ${f(-L * .55)} L0 ${f(-L * .4)} L${f(L * .2)} ${f(-L * .55)}`, 'none', 1.3, '#d8ecc0'));
    if (i === 1) s += dew67([[lx + L * .2, ly - L * .55, 5]]);
  }
  return s;
}
// Dew drops: round, clear, with a bright spot.
function dew67(pts) {
  let s = '';
  for (const [x, y, rr] of pts) s += circ(x, y, rr, '#dff0fa', 1.4, '#4a7a9a', { opacity: .92 }) + circ(x + rr * .2, y + rr * .3, rr * .45, '#b8d8ec', 0, 'none') + circ(x - rr * .35, y - rr * .35, rr * .32, '#fff', 0, 'none');
  return s;
}
// An earthworm along the points pts (its head at the last point), w thick:
// pink-brown, ringed, with its pale saddle a third of the way from its head.
function worm67(pts, w) {
  const d = smooth(pts), n = pts.length, a = Math.max(0, n - Math.round(n * .45)), b = Math.max(a + 2, n - Math.round(n * .25));
  let s = pth(d, 'none', w + 3.4, '#5a2822', { 'stroke-linecap': 'round' }) + pth(d, 'none', w, '#de9686', { 'stroke-linecap': 'round' });
  // the rings: short lines across the body every so often
  let rings = '';
  for (let i = 1; i < n; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], len = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
    for (let t = 0; t < len; t += w * .42) {
      const x = x0 + (x1 - x0) * t / len, y = y0 + (y1 - y0) * t / len;
      rings += `M${f(x + nx * w * .4)} ${f(y + ny * w * .4)} L${f(x - nx * w * .4)} ${f(y - ny * w * .4)}`;
    }
  }
  s += pth(rings, 'none', Math.max(1, w * .07), '#9a4c44', { opacity: .7 });
  s += pth(smooth(pts.slice(a, b)), 'none', w + 1.6, '#e8a898', { 'stroke-linecap': 'round' });
  s += pth(d, 'none', w * .25, '#f2c0b4', { 'stroke-linecap': 'round', opacity: .6, transform: `translate(${f(-w * .18)},${f(-w * .18)})` });
  return s;
}
// A worm cast: a little coiled heap of dark new soil at a burrow's mouth.
function cast67(x, gy, k = 1) {
  return pth(`M${f(x - 16 * k)} ${f(gy)} Q${f(x - 15 * k)} ${f(gy - 9 * k)} ${f(x - 6 * k)} ${f(gy - 10 * k)} Q${f(x - 4 * k)} ${f(gy - 17 * k)} ${f(x + 3 * k)} ${f(gy - 15 * k)} Q${f(x + 10 * k)} ${f(gy - 14 * k)} ${f(x + 8 * k)} ${f(gy - 7 * k)} Q${f(x + 16 * k)} ${f(gy - 6 * k)} ${f(x + 16 * k)} ${f(gy)}Z`, '#3e2c20', 1.8, '#1e140e') +
    pth(`M${f(x - 12 * k)} ${f(gy - 5 * k)} q${f(6 * k)} ${f(-3 * k)} ${f(12 * k)} 0 M${f(x - 4 * k)} ${f(gy - 11 * k)} q${f(5 * k)} ${f(-2 * k)} ${f(9 * k)} ${f(1 * k)}`, 'none', 1.2, '#6a5040');
}
// A burrow: a dark tube through the soil along pts.
function burrow67(pts, w = 16) {
  const d = smooth(pts);
  return pth(d, 'none', w + 4, '#5a4232', { 'stroke-linecap': 'round' }) + pth(d, 'none', w, '#1e150f', { 'stroke-linecap': 'round' });
}
// Where the worm pulling a hay stalk down into its burrow is (page 10's tap).
const WORM67 = { x: 712 };

function p6Page7() {
  let s = `<linearGradient id="sky67" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4d0ec"/><stop offset=".7" stop-color="#eaf0e0"/><stop offset="1" stop-color="#f6f0d4"/></linearGradient>`;
  s += `<linearGradient id="soil67" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="800"><stop offset="0" stop-color="#2c1f16"/><stop offset=".3" stop-color="#3f2c1f"/><stop offset=".62" stop-color="#6e4f36"/><stop offset="1" stop-color="#9a7650"/></linearGradient>`;
  s += `<radialGradient id="morning67" cx="200" cy="40" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d0" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient>`;
  // above the ground: the morning sky, and the slope going on up behind,
  // soft because we are looking so close
  s += rct(-10, -10, 1220, 360, 'url(#sky67)', 0, 'none');
  s += pth('M-10 150 C300 120 700 96 1210 60 L1210 360 L-10 360Z', '#c4dc9a', 0, 'none');
  s += pth('M-10 236 C340 214 760 200 1210 180 L1210 360 L-10 360Z', '#a9cf78', 0, 'none');
  { const r = rng(671); let d = '';
    for (let i = 0; i < 70; i++) { const x = r() * 1220, y = 150 + r() * 170, k = .5 + (y - 150) / 170; d += `M${f(x)} ${f(y)} q${f(3 * k)} ${f(-14 * k)} ${f(1 * k)} ${f(-22 * k)} M${f(x + 5 * k)} ${f(y)} q${f(-2 * k)} ${f(-10 * k)} ${f(4 * k)} ${f(-16 * k)}`; }
    s += pth(d, 'none', 2, '#8cbc5c', { opacity: .7 });
    for (let i = 0; i < 26; i++) s += ell(r() * 1200, 200 + r() * 120, 30 + r() * 40, 5 + r() * 4, '#e6d494', 0, 'none', { opacity: .45 }); }
  // the old firs at the top of the mountain, far off up the slope
  { let d = ''; for (let x = 560; x < 1220; x += 26) { const y = 150 - (x + 10) / 1220 * 90 + 4; d += firTri6(x, y, 34 + (x % 3) * 8); }
    s += pth(d, '#86a898', 0, 'none', { opacity: .8 }); }
  s += rct(-10, -10, 1220, 360, 'url(#morning67)', 0, 'none');

  // the soil, cut away: darkest at the top, where the hay has become soil
  let surf = 'M-10 ' + f(gy67(-10));
  for (let x = 0; x <= 1210; x += 10) surf += ` L${x} ${f(gy67(x))}`;
  s += pth(surf + ' L1210 810 L-10 810Z', 'url(#soil67)', 0, 'none');
  { const r = rng(672);
    // bits of hay in the top layer, fewer further down, and stones below
    let d = '';
    for (let i = 0; i < 160; i++) { const x = r() * 1200, dep = Math.pow(r(), 2.2) * 150, y = gy67(x) + 6 + dep, a = (r() - .5) * 1.2, l = 6 + r() * 10; d += `M${f(x)} ${f(y)} l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`; }
    s += pth(d, 'none', 2, '#a08a5a', { opacity: .55 });
    for (let i = 0; i < 26; i++) { const x = r() * 1200, y = 520 + r() * 270, rx = 6 + r() * 14; s += ell(x, y, rx, rx * (.55 + r() * .2), '#8f8a80', 1.6, '#4a4038') + ell(x - rx * .25, y - rx * .2, rx * .4, rx * .2, '#b4aea2', 0, 'none'); }
    let crumbs = '';
    for (let i = 0; i < 200; i++) { const x = r() * 1200, y = gy67(x) + 20 + r() * 440; crumbs += `M${f(x)} ${f(y)} h2`; }
    s += pth(crumbs, 'none', 2.4, '#1a120c', { opacity: .35, 'stroke-linecap': 'round' }); }

  // the old stump on the left, its old roots spreading under it
  const sx = 160, sg = gy67(sx);
  s += pth(`M${sx - 70} ${f(sg + 10)} C${sx - 110} ${f(sg + 60)} ${sx - 150} ${f(sg + 120)} ${sx - 170} ${f(sg + 220)} M${sx - 20} ${f(sg + 14)} C${sx - 30} ${f(sg + 90)} ${sx - 10} ${f(sg + 180)} ${sx - 40} ${f(sg + 300)} M${sx + 50} ${f(sg + 12)} C${sx + 90} ${f(sg + 70)} ${sx + 150} ${f(sg + 110)} ${sx + 200} ${f(sg + 210)}`, 'none', 26, '#2a1c12', { 'stroke-linecap': 'round' });
  s += pth(`M${sx - 70} ${f(sg + 10)} C${sx - 110} ${f(sg + 60)} ${sx - 150} ${f(sg + 120)} ${sx - 170} ${f(sg + 220)} M${sx - 20} ${f(sg + 14)} C${sx - 30} ${f(sg + 90)} ${sx - 10} ${f(sg + 180)} ${sx - 40} ${f(sg + 300)} M${sx + 50} ${f(sg + 12)} C${sx + 90} ${f(sg + 70)} ${sx + 150} ${f(sg + 110)} ${sx + 200} ${f(sg + 210)}`, 'none', 20, '#6a4a30', { 'stroke-linecap': 'round' });

  // the burrows, and the worms in them
  const wx = WORM67.x, wg = gy67(wx);
  s += burrow67([[wx, wg], [wx - 6, wg + 60], [wx + 8, wg + 130], [wx - 4, wg + 210], [wx + 14, wg + 300], [wx + 2, wg + 380]]);
  s += burrow67([[1000, gy67(1000)], [992, gy67(1000) + 80], [1010, gy67(1000) + 170], [990, 600], [960, 650], [900, 680], [860, 700]]);
  s += burrow67([[430, gy67(430)], [440, gy67(430) + 70], [420, gy67(430) + 140], [450, 560], [520, 600], [560, 640]]);
  s += worm67([[1000, 500], [1012, 548], [998, 596], [968, 636], [926, 662], [886, 684]], 19);
  s += worm67([[540, 628], [492, 592], [450, 560], [430, 516], [432, 470], [440, gy67(430) + 90]], 18);

  // the shoots' roots, white, and the shoots themselves
  SHOOTS67.forEach(([k, x, h], i) => { s += roots67(x, gy67(x) + 2, Math.min(300, h * 1.25), 6700 + i, k === 'clover' ? 'tap' : 'fibrous'); });
  s += roots67(SHOOT67.x, gy67(SHOOT67.x) + 2, 270, 6790, 'fibrous');
  // the cut face's top edge
  s += pth(surf, 'none', 3, INK);
  // just under it, the hay going to soil: broken, darkening bits
  { const r = rng(674); let d = '';
    for (let i = 0; i < 120; i++) { const x = r() * 1220, y = gy67(x) + 4 + r() * 26, a = (r() - .5) * .7, l = 8 + r() * 16; d += `M${f(x)} ${f(y)} l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`; }
    s += pth(d, 'none', 3, '#7a6646', { 'stroke-linecap': 'round', opacity: .9 }); }
  // the last of the hay, lying thin on top: straw gold, and grey where it
  // is rotting down, with gaps of dark soil between
  s += hay67();
  s += g(`translate(${sx},${f(sg + 8)}) scale(1.3)`, shade6(bigStump(0, 0, 92), '#8a8a80', .22));
  s += pth(`M${sx - 112} ${f(sg - 30)} q20 -20 46 -12 q10 12 -6 24Z M${sx + 84} ${f(sg - 60)} q18 -6 30 4 q-4 18 -24 16Z`, '#6f9a3e', 1.6, '#3f6a2a');
  // the worm pulling a hay stalk down into its burrow (tap it)
  s += `<g data-tap="worm67" data-px="${wx}" data-py="${f(wg - 40)}">${rct(wx - 150, wg - 70, 220, 200, 'transparent', 0, 'none')}` +
    `<g class="stalk67">${pth(`M${wx - 190} ${f(wg - 12)} Q${wx - 80} ${f(wg - 30)} ${wx - 2} ${f(wg + 30)}`, 'none', 10, '#4a3a22', { 'stroke-linecap': 'round' })}${pth(`M${wx - 190} ${f(wg - 12)} Q${wx - 80} ${f(wg - 30)} ${wx - 2} ${f(wg + 30)}`, 'none', 6.4, '#f2d272', { 'stroke-linecap': 'round' })}${pth(`M${wx - 186} ${f(wg - 14)} Q${wx - 80} ${f(wg - 31)} ${wx - 10} ${f(wg + 14)}`, 'none', 1.6, '#fff4c8', { 'stroke-linecap': 'round' })}</g>` +
    `<g class="worm67">${worm67([[wx + 6, wg + 190], [wx - 6, wg + 136], [wx + 6, wg + 80], [wx - 2, wg + 30], [wx - 4, wg + 6]], 19)}</g></g>`;
  s += cast67(wx + 34, gy67(wx + 34), 1.1) + cast67(1028, gy67(1028), 1.2) + cast67(452, gy67(452), 1) + cast67(250, gy67(250) + 2, .9);
  // the worm the robin has its eye on, its head just out of the ground
  { const y = gy67(290); s += burrow67([[288, y], [292, y + 50], [284, y + 100]], 20) + worm67([[284, y + 96], [292, y + 50], [290, y + 6], [296, y - 16], [310, y - 28]], 18); }
  // the shoots, with the dew on them
  SHOOTS67.forEach(([k, x, h], i) => { s += shoot67(k, x, gy67(x) + 2, h, 6750 + i); });
  s += `<g data-tap="shoot67" data-px="${SHOOT67.x}" data-py="${f(gy67(SHOOT67.x) - 200)}">${rct(SHOOT67.x - 70, gy67(SHOOT67.x) - 230, 150, 236, 'transparent', 0, 'none')}${shoot67('grain', SHOOT67.x, gy67(SHOOT67.x) + 2, 210, 6799)}` +
    `<g class="leaf67">${blade67(SHOOT67.x + 2, gy67(SHOOT67.x) - 50, 160, 90, '#9ad06a', .05)}</g></g>`;
  return s;
}
const SHOOT67 = { x: 880 };
// The shoots: [kind, x, how tall].
const SHOOTS67 = [['clover', 330, 120], ['grass', 400, 200], ['grain', 540, 240], ['grass', 620, 170], ['clover', 690, 130], ['grain', 790, 220], ['clover', 960, 140], ['grass', 1050, 210], ['grain', 1150, 250], ['grass', 470, 150]];
// The hay lying on the ground, thinned out by the worms.
function hay67() {
  const r = rng(673), cols = ['#dcc47e', '#c8ae6c', '#a89a7a', '#e8d498'];
  let s = '';
  for (let c = 0; c < 4; c++) {
    let d = '';
    for (let i = 0; i < 80; i++) {
      const x = r() * 1260 - 30, y = gy67(x) - 1 - r() * 16, a = (r() - .5) * .3, l = 40 + r() * 70;
      d += `M${f(x)} ${f(y)} q${f(Math.cos(a) * l * .5)} ${f(-2 - r() * 5)} ${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
    }
    s += pth(d, 'none', 4.6, '#5a4a32', { 'stroke-linecap': 'round', opacity: .5 }) + pth(d, 'none', 3, cols[c], { 'stroke-linecap': 'round' });
  }
  return s;
}
// The robin on the stump, its eye on the worm.
const ROBIN67 = (() => [184, Math.round(gy67(160) + 8 - 92 * .75 * 1.3 - 22 * 1.4 + 4), 1.4, false])();
function tapWorm67(c) {
  if (c.el.classList.contains('tug67')) return;
  c.once(c.el, 'tug67', 2600);
  c.pop(+c.el.dataset.px - 70, +c.el.dataset.py - 20, 'tug!', 32, 150);
  c.pop(+c.el.dataset.px + 30, +c.el.dataset.py - 40, 'pop!', 32, 1700);
}
function tapShoot67(c) {
  if (c.el.classList.contains('unfurl67')) return;
  c.once(c.el, 'unfurl67', 3000);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 20, 'unfurl!', 30, 300);
}
