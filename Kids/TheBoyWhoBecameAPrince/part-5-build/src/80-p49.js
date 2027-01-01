/* =====================================================================
   PAGE 49 · I'm not really a prince
   The bravest moment in the story, seen from close by. The young man has
   taken off the borrowed cape and folded it, and holds it out to the king;
   his head is a little down, but his eyes are up. Tap him: he swallows,
   breathes in, goes pink to the tips of his ears, looks down, and looks up
   again, and holds the cape a little higher.

   The close-up people made here (the young man's head, the king from the
   side, the hands, the room) are used on pages 51 and 52 as well. The small
   helpers mixV45, partV45, playV45 are in 80-p45.js.
   ===================================================================== */

// A colour between two others ('#rrggbb'), u of the way along.
function tintV49(a, b, u) {
  const n = (c, i) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map(i => Math.round(n(a, i) + (n(b, i) - n(a, i)) * clampV45(u)).toString(16).padStart(2, '0')).join('');
}
// Two sets of numbers, and the set u of the way between them.
function betweenV49(a, b, u) {
  const o = {};
  for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => mixV45(v, b[k][i], u)) : typeof a[k] === 'number' ? mixV45(a[k], b[k], u) : u < .5 ? a[k] : b[k];
  return o;
}
// A list of [seconds, {changes}]: what everything is at t. Each entry takes
// until its moment to arrive, from wherever things were before.
function whenV49(rest, list, t) {
  let was = rest, t0 = 0;
  for (const [t1, change] of list) {
    const now = Object.assign({}, was, change);
    if (t < t1) return betweenV49(was, now, partV45(t, t0, t1));
    was = now; t0 = t1;
  }
  return was;
}

/* ---------- a face from close by ---------- */

// One eye with a lid that can come down. rx, ry: how big; look: where the
// pupil is, each way from -1 to 1; lid: 0 open, 1 shut.
function eyeV49(x, y, rx, ry, look, lid, skin, iris, slope = 0) {
  const w = rx * .1, L = clampV45(lid, 0, .97), yl = -ry + 2 * ry * L, half = Math.max(rx * Math.sqrt(Math.max(0, 1 - (yl / ry) ** 2)), rx * .82);
  const px = x + look[0] * rx * .4, py = y + look[1] * ry * .34;
  let s = ell(x, y, rx, ry, '#fffdf6', w * 1.1);
  s += ell(px, py, rx * .6, ry * .6, iris, 0, 'none') + ell(px, py, rx * .37, ry * .39, '#1f130b', 0, 'none') + circ(px + rx * .2, py - ry * .24, rx * .17, '#fff', 0, 'none');
  // the lid: everything above its edge, in the colour of his skin. slope:
  // how much lower its outer end is (worried)
  const ya = f(y + yl + Math.max(0, slope) * ry), yb = f(y + yl + Math.max(0, -slope) * ry), mid = f(y + yl + ry * (L > .55 ? .5 * (L - .55) * 2.2 : -.62 * (.55 - L) * 1.8));
  if (L > .03) s += pth(`M${f(x - half * 1.04)} ${ya} L${f(x - rx * 1.16)} ${ya} L${f(x - rx * 1.16)} ${f(y - ry * .5)} Q${f(x - rx * .9)} ${f(y - ry * 1.24)} ${f(x)} ${f(y - ry * 1.22)} Q${f(x + rx * .9)} ${f(y - ry * 1.24)} ${f(x + rx * 1.16)} ${f(y - ry * .5)} L${f(x + rx * 1.16)} ${yb} L${f(x + half * 1.04)} ${yb} Q${f(x)} ${mid} ${f(x - half * 1.04)} ${ya}Z`, skin, 0, 'none');
  return s + (L > .03 ? pth(`M${f(x - half * 1.06)} ${ya} Q${f(x)} ${mid} ${f(x + half * 1.06)} ${yb}`, 'none', w * (L > .6 ? 2.7 : 1.9)) : pth(`M${f(x - rx * .86)} ${f(y - ry * .5)} Q${f(x)} ${f(y - ry * 1.5)} ${f(x + rx * .86)} ${f(y - ry * .5)}`, 'none', w * 1.9));
}
const BROWN_V49 = '#7a4a22';
// The young man's head, its middle at 0,0, r across. o:
//   down  how far his head is bent (0 up, 1 well down)   turn  to the right (1) or left (-1)
//   look [x, y]   lid   brow (0 easy, 1 worried)   up (how far the brows are raised)
//   smile (-1 to 1)   open (0 to 1)   pink (0 to 1)   tilt (degrees)
function youngHeadV49(r, o) {
  const D = o.down, T = o.turn * .15, skin = PRINCE.skin, X = u => f(u * r), Y = v => f(v * r), dy = D * .13;
  const pink = '#ee7462', ear = tintV49(skin, pink, o.pink * .8);
  let s = '';
  // his ears
  for (const k of [-1, 1]) s += circ((k * .98 - T * .25) * r, (.1 + dy * .6) * r, r * .2, ear, r * .055) + pth(`M${X(k * 1.02 - T * .25)} ${Y(.02 + dy * .6)} q${X(k * .08)} ${Y(.08)} ${X(-k * .03)} ${Y(.17)}`, 'none', r * .03, '#a8683f');
  s += circ(0, 0, r, skin, r * .06);
  // eyes and brows
  for (const k of [-1, 1]) {
    const ex = (k * .36 + T) * r, ey = (.03 + dy) * r, far = k * T > 0 ? .92 : 1;
    s += eyeV49(ex, ey, r * .18 * far, r * .205, o.look, o.lid, skin, BROWN_V49, -k * .3 * o.brow);
    const by = (-.27 + dy * .9 - o.up * .09) * r, a = o.brow;
    s += pth(`M${f(ex + k * r * .19)} ${f(by + r * .06 * a + r * .02)} Q${f(ex + k * r * .02)} ${f(by - r * (.07 - .02 * a))} ${f(ex - k * r * .17)} ${f(by - r * .1 * a + r * .03 * (1 - a))}`, 'none', r * .078, '#53300f');
  }
  // the pink, coming up in his cheeks
  s += `<clipPath id="faceV49"><circle r="${f(r * .97)}"/></clipPath><g clip-path="url(#faceV49)">`;
  for (const k of [-1, 1]) s += circ((k * .56 + T * .9) * r, (.41 + dy) * r, r * (.28 + .1 * o.pink), 'url(#blushV49)', 0, 'none', { opacity: f(.3 + .7 * o.pink) });
  s += circ(T * 1.3 * r, (.14 + dy) * r, r * .17, 'url(#blushV49)', 0, 'none', { opacity: f(.4 * o.pink) }) + '</g>';
  // his nose
  s += pth(`M${X(-.05 + T * 1.35)} ${Y(.15 + dy)} q${X(.07 + T * .2)} ${Y(.085)} ${X(.13)} ${Y(-.005)}`, 'none', r * .05);
  // his mouth
  const mx = T * 1.1 * r, my = (.44 + dy) * r;
  if (o.open > .06) s += ell(mx, my + r * .03, r * (.13 - .03 * o.open), r * (.03 + .1 * o.open), '#7a2a24', r * .05) + (o.open > .5 ? pth(`M${f(mx - r * .06)} ${f(my + r * (.03 + .07 * o.open))} q${X(.06)} ${Y(-.05)} ${X(.12)} 0`, 'none', r * .04, '#d9776c') : '');
  else s += pth(`M${f(mx - r * .17)} ${f(my - r * .05 * o.smile)} Q${f(mx)} ${f(my + r * .14 * o.smile)} ${f(mx + r * .17)} ${f(my - r * .05 * o.smile)}`, 'none', r * .06);
  // his hair: the same tousled hair as always, its fringe lower when his head is bent
  const q = D * .13, F = v => Y(v + q), t = T * .55;
  s += pth(`M${X(-1.06)} ${Y(.18 + q * .5)} C${X(-1.24)} ${Y(-.9)} ${X(-.42)} ${Y(-1.38)} ${X(.2)} ${Y(-1.22)} C${X(.92)} ${Y(-1.16)} ${X(1.28)} ${Y(-.5)} ${X(1.06)} ${Y(.18 + q * .5)} L${X(.88 + t * .3)} ${F(-.24)} L${X(.62 + t)} ${F(-.46)} L${X(.44 + t)} ${F(-.3)} L${X(.2 + t)} ${F(-.56)} L${X(t)} ${F(-.34)} L${X(-.26 + t)} ${F(-.56)} L${X(-.46 + t)} ${F(-.3)} L${X(-.7 + t)} ${F(-.5)} L${X(-.86 + t * .3)} ${F(-.2)}Z`, PRINCE.hair, r * .06);
  s += pth(`M${X(-.6)} ${Y(-.9)} q${X(.25)} ${Y(-.14)} ${X(.54)} ${Y(.02)} M${X(.16)} ${Y(-1.02)} q${X(.3)} ${Y(.02)} ${X(.5)} ${Y(.24)} M${X(-.84)} ${Y(-.56)} q${X(-.1)} ${Y(.2)} ${X(-.08)} ${Y(.42)} M${X(-.16)} ${Y(-.8)} q${X(.06)} ${Y(.1)} ${X(.02)} ${Y(.2)} M${X(.84)} ${Y(-.56)} q${X(.1)} ${Y(.18)} ${X(.09)} ${Y(.36)}`, 'none', r * .034, '#5a3418');
  // candle light on the top of it
  s += pth(`M${X(-.72)} ${Y(-.72)} Q${X(-.42)} ${Y(-1.06)} ${X(0)} ${Y(-1.08)}`, 'none', r * .05, '#b07a44', { opacity: .7 });
  return g(`rotate(${f(o.tilt)} 0 ${f(r)})`, s);
}
// The king from the side, looking to the left. His head's middle at 0,0, r
// across. o: look [x, y], lid, brow (how far it is raised), smile, tilt, and
// open (0 to 1) when he laughs.
function kingSideV49(r, o) {
  const X = u => f(u * r), Y = v => f(v * r), skin = KING.skin, hair = KING.hair, grey = '#bdb5a6', w = r * .055;
  let s = pth(`M${X(.2)} ${Y(-.95)} C${X(-.4)} ${Y(-1)} ${X(-.84)} ${Y(-.72)} ${X(-.9)} ${Y(-.3)} Q${X(-.9)} ${Y(-.14)} ${X(-.97)} ${Y(-.02)} Q${X(-1.27)} ${Y(.16)} ${X(-1.2)} ${Y(.29)} Q${X(-1.11)} ${Y(.38)} ${X(-.92)} ${Y(.33)} L${X(-.88)} ${Y(.8)} L${X(.5)} ${Y(1)} L${X(.95)} ${Y(-.1)} C${X(.9)} ${Y(-.7)} ${X(.6)} ${Y(-.95)} ${X(.2)} ${Y(-.95)}Z`, skin, w);
  s += circ(-r * .48, r * .33, r * .26, 'url(#blushV49)', 0, 'none', { opacity: .45 });
  // his kind old eye, with the lines that come from smiling
  s += eyeV49(-r * .66, r * .02, r * .135, r * .17, o.look, o.lid, skin, '#4f7392');
  s += pth(`M${X(-.43)} ${Y(-.03)} l${X(.12)} ${Y(-.05)} M${X(-.42)} ${Y(.05)} l${X(.13)} ${Y(.02)} M${X(-.77)} ${Y(.25)} q${X(.1)} ${Y(.05)} ${X(.22)} ${Y(-.02)}`, 'none', r * .022, '#a87850');
  const b = -o.brow * .1;
  s += pth(`M${X(-.9)} ${Y(-.2 + b * .8)} C${X(-.84)} ${Y(-.36 + b)} ${X(-.6)} ${Y(-.42 + b * 1.1)} ${X(-.38)} ${Y(-.24 + b * .7)} C${X(-.56)} ${Y(-.27 + b)} ${X(-.74)} ${Y(-.22 + b)} ${X(-.9)} ${Y(-.2 + b * .8)}Z`, '#fbf8f0', r * .034);
  if (o.brow > .3) s += pth(`M${X(-.8)} ${Y(-.5)} q${X(.16)} ${Y(-.06)} ${X(.3)} ${Y(.02)}`, 'none', r * .022, '#a87850', { opacity: f((o.brow - .3) / .7) });
  // his beard, falling down his chest
  s += pth(`M${X(.12)} ${Y(.02)} C${X(.02)} ${Y(.36)} ${X(-.34)} ${Y(.5)} ${X(-.62)} ${Y(.55)} Q${X(-.8)} ${Y(.56)} ${X(-.9)} ${Y(.5)} C${X(-1.14)} ${Y(.8)} ${X(-1.1)} ${Y(1.4)} ${X(-.96)} ${Y(1.76)} Q${X(-.86)} ${Y(1.98)} ${X(-.7)} ${Y(2.16)} Q${X(-.58)} ${Y(2.02)} ${X(-.5)} ${Y(2.1)} Q${X(-.3)} ${Y(2.02)} ${X(-.24)} ${Y(1.84)} C${X(.14)} ${Y(1.6)} ${X(.44)} ${Y(1)} ${X(.4)} ${Y(.3)}Z`, hair, w);
  s += pth(`M${X(-.86)} ${Y(1)} q${X(-.04)} ${Y(.42)} ${X(.1)} ${Y(.8)} M${X(-.56)} ${Y(.86)} q${X(-.06)} ${Y(.5)} ${X(.02)} ${Y(1)} M${X(-.24)} ${Y(.78)} q${X(.02)} ${Y(.4)} ${X(-.08)} ${Y(.84)} M${X(.08)} ${Y(.6)} q${X(.03)} ${Y(.3)} ${X(-.07)} ${Y(.62)}`, 'none', r * .03, grey);
  // his mouth, under his moustache
  if (o.open > .05) s += pth(`M${X(-.95)} ${Y(.54)} L${X(-.5)} ${Y(.56)} C${X(-.5)} ${Y(.62 + .24 * o.open)} ${X(-.9)} ${Y(.64 + .28 * o.open)} ${X(-.97)} ${Y(.56)}Z`, '#7a2a24', r * .04) + pth(`M${X(-.86)} ${Y(.6 + .17 * o.open)} q${X(.12)} ${Y(-.05)} ${X(.24)} ${Y(-.01)}`, 'none', r * .045, '#d9776c');
  s += pth(`M${X(-.9)} ${Y(.62)} Q${X(-.76)} ${Y(.66 + .03 * o.smile)} ${X(-.6)} ${Y(.6 - .05 * o.smile)}`, 'none', r * .036, '#8a3a30');
  s += pth(`M${X(-.99)} ${Y(.36)} C${X(-1.08)} ${Y(.46)} ${X(-1.04)} ${Y(.58)} ${X(-.9)} ${Y(.58)} C${X(-.7)} ${Y(.6)} ${X(-.5)} ${Y(.66)} ${X(-.28)} ${Y(.56 - .06 * o.smile)} C${X(-.46)} ${Y(.5)} ${X(-.66)} ${Y(.34)} ${X(-.99)} ${Y(.36)}Z`, '#fbf8f0', r * .04);
  // his hair, his ear, and his crown
  s += pth(`M${X(-.72)} ${Y(-.72)} L${X(-.5)} ${Y(-.42)} L${X(-.3)} ${Y(-.44)} L${X(-.16)} ${Y(-.1)} L${X(-.06)} ${Y(.16)} L${X(.1)} ${Y(.06)} L${X(.3)} ${Y(.3)} L${X(.36)} ${Y(.86)} L${X(.52)} ${Y(1.06)} L${X(.68)} ${Y(.9)} L${X(.86)} ${Y(1.08)} L${X(1)} ${Y(.84)} C${X(1.26)} ${Y(.3)} ${X(1.14)} ${Y(-.7)} ${X(.8)} ${Y(-.96)}Z`, hair, w);
  s += pth(`M${X(.66)} ${Y(-.4)} q${X(.12)} ${Y(.5)} ${X(-.02)} ${Y(1.06)} M${X(.9)} ${Y(-.36)} q${X(.12)} ${Y(.5)} 0 ${Y(1.02)} M${X(.42)} ${Y(-.44)} q${X(.06)} ${Y(.2)} ${X(.04)} ${Y(.34)}`, 'none', r * .03, grey);
  s += ell(r * .18, r * .14, r * .16, r * .23, skin, r * .05) + pth(`M${X(.13)} ${Y(.05)} q${X(.13)} ${Y(.02)} ${X(.06)} ${Y(.19)}`, 'none', r * .028, '#a8683f');
  s += g('rotate(-3)', KING_CROWN_V48(r, 0).replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${f(Math.max(v * 1.5, r * .03))}"`));
  return g(`rotate(${f(o.tilt)} ${f(r * .3)} ${f(r)})`, s);
}

/* ---------- hands from close by ---------- */

// A hand holding the end of something flat, seen from in front: the fingers
// go under it and the thumb lies on top. It is drawn in two halves, so that
// the thing goes between them. u: how big a finger is; k: 1 for a hand that
// comes from the left, -1 from the right. mud: a farmer's hands.
function underHandV49(x, y, u, k, skin, mud) {
  let s = '';
  const fx = (a, b) => `${f(x + k * a * u)} ${f(y + b * u)}`;
  s += pth(`M${fx(-1.7, -1.3)} C${fx(-.6, -2)} ${fx(1, -1.7)} ${fx(1.6, -.6)} L${fx(1.5, 2.2)} C${fx(.4, 2.6)} ${fx(-1.1, 2.3)} ${fx(-1.8, 1.2)} Q${fx(-2.2, -.1)} ${fx(-1.7, -1.3)}Z`, skin, u * .24);
  [[3.5, .7], [3.9, 1.5], [3.7, 2.3], [3, 3.05]].forEach(([a, b], i) => {
    s += pth(`M${fx(.9, b - .2)} L${fx(a, b)}`, 'none', u * 1.06, INK) + pth(`M${fx(.9, b - .2)} L${fx(a, b)}`, 'none', u * .62, skin);
    if (mud) s += pth(`M${fx(a + .22, b - .2)} q${f(k * u * .12)} ${f(u * .2)} 0 ${f(u * .4)}`, 'none', u * .13, '#5a3a20') + (i % 2 ? '' : pth(`M${fx(a - 1.3, b + .05)} l${f(k * u * .55)} ${f(u * .03)}`, 'none', u * .26, '#8a6238', { opacity: .75 }));
  });
  if (mud) s += pth(`M${fx(-1, -.6)} q${f(k * u * .7)} ${f(-u * .5)} ${f(k * u * 1.2)} ${f(u * .1)} q${f(-k * u * .5)} ${f(u * .5)} ${f(-k * u * 1.2)} ${f(-u * .1)}Z`, '#8a6238', 0, 'none', { opacity: .7 }) + circ(x - k * u * .9, y + u * .7, u * .2, '#8a6238', 0, 'none', { opacity: .7 }) + circ(x - k * u * .3, y + u * 1.1, u * .13, '#6b4826', 0, 'none', { opacity: .8 });
  return s;
}
function thumbV49(x, y, u, k, skin, mud) {
  const fx = (a, b) => `${f(x + k * a * u)} ${f(y + b * u)}`, d = `M${fx(-.5, -.7)} Q${fx(.9, -1.75)} ${fx(2.5, -1.5)}`;
  let s = pth(d, 'none', u * 1.24, INK) + pth(d, 'none', u * .8, skin) + circ(x - k * u * .5, y - u * .55, u * .52, skin, 0, 'none');
  s += pth(`M${fx(2.1, -1.78)} q${f(k * u * .5)} ${f(-u * .06)} ${f(k * u * .6)} ${f(u * .24)}`, 'none', u * .1, mud ? '#5a3a20' : '#b98a62');
  return s + (mud ? pth(`M${fx(.5, -1.42)} l${f(k * u * .6)} ${f(-u * .1)}`, 'none', u * .3, '#8a6238', { opacity: .75 }) : '');
}

/* ---------- the room, from close by ---------- */

// The long room again, as on page 48: pale owls on the paper, and oak below.
// F: where the panelling starts. light: 0 night, 1 a good fire.
function roomV49(F, light = 0) {
  const c = (a, b) => tintV49(a, b, light);
  let s = rct(-10, -10, 1220, 820, c('#5f5570', '#8a6a6c'), 0, 'none');
  for (let y = 46, j = 0; y < F - 30; y += 104, j++) for (let x = 10 + (j % 2 ? 76 : 0); x < 1210; x += 152) s += g(`translate(${x},${y}) scale(1.7)`, pth('M-9 -10 L-6 -5 L0 -7 L6 -5 L9 -10 C12 0 10 12 0 14 C-10 12 -12 0 -9 -10Z', 'none', 1.7, c('#7d6f80', '#a98a80'), { opacity: .7 }));
  s += rct(-10, F, 1220, 820 - F, c('#493a4a', '#6b4a3e'), 2.6) + rct(-10, F - 14, 1220, 18, c('#382b3c', '#54382f'), 2.6);
  for (let x = -40; x < 1200; x += 168) s += rct(x, F + 30, 134, 300, 'none', 2.6, c('#33273a', '#4a3028'));
  return s;
}
const BLUSH_V49 = '<radialGradient id="blushV49"><stop offset="0" stop-color="#ea5344" stop-opacity=".78"/><stop offset=".55" stop-color="#ea5344" stop-opacity=".46"/><stop offset="1" stop-color="#ea5344" stop-opacity="0"/></radialGradient>';
// A window with the night and the bare mountain in it, x, y, w, h. o.bars:
// how many upright bars; o.view: what is seen through it, in its own units.
function windowV49(id, x, y, w, h, view, bars = [.5], across = [.4]) {
  const T = '#8d8496';
  let s = rct(x - 20, y - 20, w + 40, h + 40, T, 3.4) + `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${view}</g>` + rct(x, y, w, h, 'none', 3.4);
  for (const u of bars) s += rct(x + w * u - 7, y, 14, h, T, 2.6);
  for (const v of across) s += rct(x, y + h * v - 7, w, 14, T, 2.6);
  return s;
}
function nightViewV49() {
  let s = p5NightSky('skyV49', 380) + p5Star(70, 70, 5) + p5Star(168, 120, 4) + p5Star(226, 60, 4) + p5Star(40, 190, 4) + p5Moon(196, 190, 20);
  return s + p5Night(bareMountain(110, 400, 430, 190), .6) + pth('M-60 392 C60 372 200 388 340 380 L340 560 L-60 560Z', '#4c553a', 0, 'none');
}

/* ---------- the cape, folded ---------- */

// The crimson velvet cape, folded as neatly as he could, lying on his two
// hands: its middle at 0,0, about 270 wide. One gold-hemmed corner hangs down.
function foldedCapeV49() {
  const V = '#a3243a', D = '#7a1a2a', L = '#c04a5e';
  let s = pth('M-58 30 C-62 72 -66 104 -54 128 Q-30 140 -8 124 Q14 138 34 122 C44 96 40 62 40 30Z', '#8f1f33', 5) + pth('M-55 122 Q-30 133 -8 117 Q14 131 35 115', 'none', 7, GOLD) + pth('M-34 40 C-36 70 -40 90 -36 116 M6 40 C2 70 8 90 4 114', 'none', 3, D);
  // the folds, one on another
  s += pth('M-134 6 C-146 20 -144 42 -130 46 Q0 60 130 45 C145 40 146 18 134 6Z', V, 5);
  s += pth('M-136 26 Q0 42 138 25', 'none', 6, GOLD) + pth('M-132 36 Q0 52 132 35', 'none', 2.6, D);
  s += pth('M-130 -18 C-144 -10 -146 8 -132 12 Q0 26 132 11 C146 6 146 -12 132 -20Z', '#b52b43', 5) + pth('M-136 0 Q0 14 138 -2', 'none', 2.6, D);
  // the top of it, seen a little from above, with a shine on the velvet
  s += pth('M-130 -16 C-122 -40 -104 -58 -86 -62 Q0 -72 92 -62 C112 -56 126 -38 134 -18 Q0 0 -130 -16Z', V, 5);
  s += pth('M-92 -48 Q-30 -58 26 -55 M-104 -34 Q-60 -42 -20 -42', 'none', 6, L, { opacity: .6 }) + pth('M58 -58 C50 -42 52 -24 60 -12', 'none', 3, D);
  // the two clasps, done up together
  s += ln(-34, -32, -6, -34, INK, 7) + ln(-34, -32, -6, -34, '#f0cf62', 3.4);
  return s + circ(-38, -32, 10.5, GOLD, 3.4) + circ(-4, -34, 10.5, GOLD, 3.4) + circ(-41, -35, 3, '#fff3c0', 0, 'none') + circ(-7, -37, 3, '#fff3c0', 0, 'none');
}

/* ---------- who is where ---------- */

const YOUNG_V49 = { x: 452, y: 282, r: 96 }, KING_V49 = { x: 1000, y: 232, r: 124 }, BOOTS_V49 = { x: 148, y: 742, r: 76 };
// How they are before anything is tapped. He has already gone a little pink.
const MAN_V49 = { down: .62, turn: .6, look: [.8, -.75], lid: 0, brow: .8, up: .25, smile: .1, open: 0, pink: .42, tilt: 2, gulp: 0, breath: 0, lift: 0, warm: 0 };
const KINGREST_V49 = { look: [-.7, .28], lid: .24, brow: .18, smile: .5, tilt: -3 };

// All of him from the waist up. His shoulders rise when he breathes in, and
// the cape goes up on his hands.
function youngManV49(o) {
  const { x, y, r } = YOUNG_V49, H = r * 236 / 23, sh = H * .14, rise = -o.breath * 11, blue = PRINCE.vest, arm = H * .06;
  const hy = y + o.down * 10 - o.breath * 7, ny = y + r * .92, sy = ny + H * .03 + rise, X = u => f(x + u), C = [x + 84, 610 - o.lift * 46];
  const hands = [[C[0] - 146, C[1] + 12, 1], [C[0] + 146, C[1] + 8, -1]], u = 20.5;
  let s = '';
  // his neck, and the lump in his throat that goes up and down
  s += pth(`M${X(-r * .33)} ${f(ny - 20)} L${X(-r * .36)} ${f(sy + 12)} L${X(r * .36)} ${f(sy + 12)} L${X(r * .33)} ${f(ny - 20)}Z`, '#eabf98', 5);
  s += pth(`M${X(r * .06)} ${f(ny + 18 - o.gulp * 16)} q9 8 0 15`, 'none', 4, '#a8683f');
  // the blue coat without its cape, his shirt at the neck, the gold buttons and belt
  const c = 1 + o.breath * .035;
  s += pth(`M${X(-sh)} ${f(sy + 20)} Q${X(-sh)} ${f(sy - 11)} ${X(-sh * .68)} ${f(sy - 11)} L${X(sh * .68)} ${f(sy - 11)} Q${X(sh)} ${f(sy - 11)} ${X(sh)} ${f(sy + 20)} C${X(sh * .98 * c)} ${f(sy + 130)} ${X(sh * .88)} 660 ${X(sh * .94)} 830 L${X(-sh * .94)} 830 C${X(-sh * .88)} 660 ${X(-sh * .98 * c)} ${f(sy + 130)} ${X(-sh)} ${f(sy + 20)}Z`, blue, 5.6);
  s += pth(`M${X(-sh * .44)} ${f(sy - 10)} L${X(3)} ${f(sy + 92)} L${X(sh * .46)} ${f(sy - 10)}Z`, PRINCE.shirt, 5) + pth(`M${X(-sh * .44)} ${f(sy - 11)} L${X(-sh * .2)} ${f(sy + 42)} L${X(2)} ${f(sy + 12)} L${X(sh * .24)} ${f(sy + 42)} L${X(sh * .46)} ${f(sy - 11)}`, PRINCE.shirt, 4.6);
  s += ln(x + 3, sy + 94, x + 3, 800, INK, 4) + pth(`M${X(-sh * .72)} ${f(sy + 60)} q16 90 8 180`, 'none', 4, '#223c7c');
  for (let i = 0; i < 4; i++) s += circ(x + 3, sy + 122 + i * 46, 9.4, GOLD, 3.2);
  s += rct(x - sh * .92, 704, sh * 1.84, 34, GOLD, 4.4) + rct(x - 20, 692, 44, 50, '#f3d34a', 4, INK, { rx: 6 });
  // his sleeves
  const A = [x - sh * .86, sy + 30], B = [x - sh * 1.36, C[1] - 20], Q = [x + sh * .86, sy + 30], R = [x + sh * 2.06, C[1] - 62];
  const sleeve = (a, b, w) => pth(`M${pt(a)} L${pt(b)}`, 'none', w + 11, INK) + pth(`M${pt(a)} L${pt(b)}`, 'none', w, PRINCE.shirt);
  s += sleeve(A, B, arm * 1.1) + sleeve(Q, R, arm * 1.1);
  const wrist = (h, e) => [mixV45(e[0], h[0], h[2] > 0 ? .7 : .46), mixV45(e[1], h[1], h[2] > 0 ? .7 : .46)];
  s += sleeve(B, wrist(hands[0], B), arm) + sleeve(R, wrist(hands[1], R), arm);
  // a splash of today's mud on one sleeve, and creases at the elbows
  s += pth(`M${X(-sh * 1.2)} ${f(C[1] - 26)} q16 8 22 24 M${X(sh * 1.5)} ${f(C[1] - 90)} q14 6 18 22`, 'none', 3.4, '#b9ab8c') + ell(x - sh * .86, C[1] + 4, 13, 8, '#8a6238', 0, 'none', { opacity: .55 }) + circ(x - sh * 1.05, C[1] - 16, 5, '#8a6238', 0, 'none', { opacity: .6 });
  // his hands, his cuffs, and the cape between his fingers and his thumbs
  s += hands.map(([hx, hyy, k]) => underHandV49(hx, hyy, u, k, PRINCE.skin, true)).join('');
  for (const [h, e] of [[hands[0], B], [hands[1], R]]) { const w = [mixV45(e[0], h[0], h[2] > 0 ? .7 : .46), mixV45(e[1], h[1], h[2] > 0 ? .7 : .46)]; s += g(`translate(${f(w[0])},${f(w[1])}) rotate(${f(Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI)})`, rct(-10, -34, 24, 68, '#fbf6ea', 4.6, INK, { rx: 9 })); }
  s += g(`translate(${f(C[0])},${f(C[1])})`, foldedCapeV49());
  s += hands.map(([hx, hyy, k]) => thumbV49(hx, hyy, u, k, PRINCE.skin, true)).join('');
  return s + g(`translate(${f(x + o.turn * 5)},${f(hy)})`, youngHeadV49(r, o));
}
// The king's great shoulders, in ermine and crimson, near to us.
function kingShouldersV49() {
  const fur = '#fbf6ea', red = '#9e2b2f';
  let s = pth('M846 470 C812 560 790 680 782 820 L1220 820 L1220 430Z', red, 6);
  for (const [a, b, c] of [[870, 560, 838], [940, 590, 922], [1030, 600, 1024], [1120, 590, 1130]]) s += pth(`M${a} ${b} C${a - 6} 660 ${c} 740 ${c} 812`, 'none', 5, 'rgba(70,10,24,.55)');
  s += pth('M898 352 C860 372 832 420 822 486 Q816 528 826 542 Q930 600 1050 596 Q1140 592 1220 560 L1220 372 C1190 346 1150 336 1112 330 Z', fur, 6);
  for (const [x, y] of [[868, 440], [862, 516], [930, 486], [934, 556], [1014, 540], [1080, 470], [1086, 556], [1150, 420], [1158, 514], [1080, 388]]) s += pth(`M${x} ${y} l-6 18 M${x} ${y} l6 18 M${x} ${y} v21`, 'none', 4);
  return s;
}
// The princess, a little way behind, a hand on her heart. She has guessed.
function princessV49(smile) {
  const o = { arms: { L: 'down', R: 'heart' }, tilt: 5, face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' } };
  return `<g style="opacity:${f(1 - smile)}">${girlV49(o)}</g><g style="opacity:${f(smile)}">${girlV49(Object.assign({}, o, { tilt: 9, face: { eyes: 'closed', brows: 'normal', mouth: 'smile' } }))}</g>`;
}
const girlV49 = o => g('translate(742,838) scale(2.5)', p5Night(fineLines(longHair4(PRINCESS, -207) + person(PRINCESS, o), .62), .1));
// Boots, as much of him as there is: o.eyes [x, y] where he looks; he is as
// still as a stone.
function bootsV49(o) {
  const { x, y, r } = BOOTS_V49;
  let s = pth(`M${x - 56} ${y + 120} C${x - 66} ${y + 70} ${x - 50} ${y + 44} ${x} ${y + 42} C${x + 50} ${y + 44} ${x + 66} ${y + 70} ${x + 56} ${y + 120}Z`, CAT.fur, 6) + pth(`M${x - 24} ${y + 120} C${x - 30} ${y + 76} ${x + 30} ${y + 76} ${x + 24} ${y + 120}Z`, CAT.white, 0, 'none');
  s += fineLines(catHead(x, y, r, 'closed'), .62) + eyesV45(x, y, o.eyes[0], o.eyes[1], r).replace(/stroke-width="[\d.]+"/g, 'stroke-width="4"');
  return s;
}

/* ---------- the picture ---------- */

function pTruthV49() {
  const M = YOUNG_V49, K = KING_V49, B = BOOTS_V49;
  let s = `<defs>${BLUSH_V49}<radialGradient id="glowV49" gradientUnits="userSpaceOnUse" cx="300" cy="330" r="820"><stop offset="0" stop-color="#ffdc98" stop-opacity=".78"/><stop offset=".4" stop-color="#e6ae6c" stop-opacity=".48"/><stop offset=".76" stop-color="#b9794f" stop-opacity=".2"/><stop offset="1" stop-color="#8a5a4a" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="warmV49"><stop offset="0" stop-color="#ffdf94" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc873" stop-opacity=".5"/><stop offset="1" stop-color="#ffb45a" stop-opacity="0"/></radialGradient></defs>`;
  s += roomV49(600);
  s += `<g class="flickV49" style="pointer-events:none">${rct(-10, -10, 1220, 820, 'url(#glowV49)', 0, 'none')}</g><g class="warmV49" style="pointer-events:none;opacity:0">${circ(M.x + 40, 340, 520, 'url(#warmV49)', 0, 'none')}</g>`;
  s += windowV49('viewV49', -30, 30, 250, 400, g('translate(-20,20)', nightViewV49()), [.55], [.4]) + rct(-20, 446, 300, 26, '#b3a3a4', 3.4) + `<g class="flickV49" style="pointer-events:none">${circ(66, 290, 190, 'url(#glowWarm)', 0, 'none')}</g>`;
  s += `<g class="girlV49">${princessV49(0)}</g>`;
  // the candle on the window sill, lighting his face
  s += g('translate(66,446) scale(2.5)', `<g class="flameV49">${p5Candle(0, 0, 40).replace(/^<circle[^>]*>/, '')}</g>`);
  // the king first: he listens from the other side of the cape
  s += `<g data-tap="kingV49" data-px="1010" data-py="120">${kingShouldersV49()}<g class="kingV49">${g(`translate(${K.x},${K.y})`, kingSideV49(K.r, KINGREST_V49))}</g></g>`;
  s += `<g data-tap="manV49" data-px="${M.x}" data-py="150"><g class="manV49">${youngManV49(MAN_V49)}</g></g>`;
  s += `<g data-tap="bootsV49" data-px="${B.x}" data-py="${B.y - 130}">${rct(B.x - 100, B.y - 130, 200, 190, 'transparent', 0, 'none')}<g class="bootsV49">${bootsV49({ eyes: [0, 0] })}</g></g>`;
  return s;
}

/* ---------- what happens ---------- */

function manAtV49(pg, o) {
  const one = q => pg.querySelector(q);
  one('.manV49').innerHTML = youngManV49(o);
  one('.warmV49').style.opacity = f(o.warm);
}
const kingAtV49 = (pg, o) => { pg.querySelector('.kingV49').innerHTML = g(`translate(${KING_V49.x},${KING_V49.y})`, kingSideV49(KING_V49.r, o)); };
function girlAtV49(pg, u) { const [a, b] = pg.querySelector('.girlV49').children; a.style.opacity = f(1 - u); b.style.opacity = f(u); }
function restV49(pg) { manAtV49(pg, MAN_V49); kingAtV49(pg, KINGREST_V49); girlAtV49(pg, 0); bootsAtV49(pg, 0, 0); }

// He swallows; he breathes in; the pink comes up to the tips of his ears; he
// looks down; and then he looks up again, and holds the cape a little higher.
const BRAVE_V49 = [
  [.35, { lid: .15, smile: -.25, gulp: 0 }], [.65, { gulp: 1, lid: .97, up: .1 }], [.95, { gulp: 0, lid: .1 }],
  [1.15, {}], [2.1, { breath: 1, up: .7, open: .25, lid: 0 }], [2.4, { open: .1 }],
  [3.3, { breath: .25, pink: 1, down: 1.35, look: [.3, .9], lid: .9, up: .1, open: 0, smile: -.15, brow: 1 }], [3.9, {}],
  [4.7, { down: .2, look: [.8, -.62], lid: 0, lift: 1, warm: 1, brow: .5, up: .5, smile: .35, breath: .6, tilt: 0 }],
  [6.3, { smile: .6, brow: .35, breath: .3 }],
  [7.4, MAN_V49]
];
const MET_V49 = [[3.9, {}], [4.6, { look: [-.75, .5] }], [5.3, { look: [-.9, .05], brow: .6, smile: 1, lid: .3 }], [6.5, {}], [7.4, KINGREST_V49]];
function tapManV49(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  if (reduceMotion.matches) {
    // without moving him about: looking down, or looking up with the cape held high
    pg.heldV49 = !pg.heldV49;
    manAtV49(pg, pg.heldV49 ? whenV49(MAN_V49, BRAVE_V49, 6.29) : MAN_V49);
    return;
  }
  playV45(pg, 7.4, t => {
    manAtV49(pg, whenV49(MAN_V49, BRAVE_V49, t));
    kingAtV49(pg, whenV49(KINGREST_V49, MET_V49, t));
    girlAtV49(pg, partV45(t, 5, 5.5) - partV45(t, 6.7, 7.2));
  }, () => restV49(pg));
}
// The king looks at the cape, and then at the hands that hold it.
const SEES_V49 = [[.6, { look: [-.62, .7], lid: .34, tilt: -9 }], [1.5, {}], [2.1, { look: [-.98, .95], tilt: -12 }], [2.6, {}], [3.2, { brow: 1, lid: .12 }], [4.1, {}], [4.8, { look: [-.85, -.02], brow: .55, smile: 1, lid: .32, tilt: -3 }], [5.6, {}], [6.3, KINGREST_V49]];
function tapKingV49(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  if (reduceMotion.matches) { pg.seenV49 = !pg.seenV49; kingAtV49(pg, pg.seenV49 ? whenV49(KINGREST_V49, SEES_V49, 4) : KINGREST_V49); return; }
  playV45(pg, 6.3, t => kingAtV49(pg, whenV49(KINGREST_V49, SEES_V49, t)), () => restV49(pg));
}
// Boots: nothing moves but his eyes; and then, very slowly, all of him, down.
function bootsAtV49(pg, look, sink) {
  const el = pg.querySelector('.bootsV49');
  el.innerHTML = bootsV49({ eyes: [look * 1.25, sink > .02 && sink < 1 ? -.3 : 0] });
  el.setAttribute('transform', `translate(0,${f(sink * 190)})`);
}
function tapBootsV49(c) {
  const pg = c.pg;
  if (pg.playingV45) return;
  if (reduceMotion.matches) { pg.hidV49 = !pg.hidV49; bootsAtV49(pg, 0, pg.hidV49 ? .6 : 0); return; }
  playV45(pg, 7, t => {
    const look = -partV45(t, .2, .55) + 2 * partV45(t, 1.15, 1.55) - partV45(t, 2.1, 2.4);
    // (the tips of his ears stay a moment, and then they go as well)
    const sink = .62 * partV45(t, 2.7, 4.2) + .38 * partV45(t, 4.7, 5.2) - partV45(t, 6.2, 7);
    bootsAtV49(pg, look, sink);
  }, () => restV49(pg));
}
const TAPS_V49 = { manV49: tapManV49, kingV49: tapKingV49, bootsV49: tapBootsV49 };
const NOTE_V49 = 'The old lord’s long room, from close by, lit by one candle on the window sill. The young man, from the waist up, has taken off the borrowed crimson cape and folded it, and holds it out on his two hands, which are still muddy from the day’s work. His head is bent a little, but his eyes are up, on the king, who stands large and near on the right in his crown and ermine, seen from the side, listening. Behind them the princess, a hand on her heart, smiles: she is not surprised. At the bottom edge, Boots, as still as a stone, his eyes enormous. The robin is on the window sill. Tap the young man: he swallows, and breathes in; the pink comes up in his cheeks to the tips of his ears; he looks down; and then he looks up again and holds the cape a little higher, and the light round him grows warmer. Tap the king: he looks at the cape, and then at the muddy hands that hold it, and his eyebrows go gently up. Tap Boots: his eyes slide left, and slide right, and then, very slowly, he sinks out of the bottom of the picture, and after a while comes up again. Beside it, what your body does when something is hard to say: warm cheeks, a fast heart and a fluttery tummy; and then, after one long, slow breath out, “phew…”, calm again, with a line of heartbeats under each, quick and then slow.';
