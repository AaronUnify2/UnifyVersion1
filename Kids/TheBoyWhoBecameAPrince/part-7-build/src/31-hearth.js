/* =====================================================================
   PART SEVEN, PAGES 6 AND 7: THE LONG ROOM ON A WINTER NIGHT
   Part Four's long room (borrowed/part-4.js), lived in at last: the fire
   lit, the old lord's portrait hanging straight, a bookcase, two armchairs
   and a rug. Page 6 is the evening, by firelight; page 7 is later, the
   fire low and the moon in the tall window.
   ===================================================================== */

// Night on something drawn for the daytime: every colour darkened and
// turned towards the deep blue of the evening; k (0 to 1) how far. (Part
// Five's way of doing it.)
function night7(svg, k = 1) {
  return svg.replace(/#([0-9a-fA-F]{6})\b/g, (m, hex) => {
    const c = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16));
    const dark = [c[0] * (1 - .5 * k) + 10 * k, c[1] * (1 - .48 * k) + 12 * k, c[2] * (1 - .3 * k) + 34 * k];
    return '#' + dark.map(v => Math.round(Math.min(255, v)).toString(16).padStart(2, '0')).join('');
  });
}

// Out of the tall window on a winter night: the mountain behind the house,
// dark with its forest, snow on its peak and on the ground. o.moon: a full
// moon (the same shape seen from anywhere on Earth) and stars; otherwise
// snow falling. In the picture's own coordinates, for longRoom's o.view.
// (Part Six's mountain6 at its forest stage can take the mountain's place
// here once Part Six is in the book.)
function nightView7(o = {}) {
  const [wx, wy, ww, wh] = ROOM.win, id = 'nv7' + (o.moon ? 'm' : 's');
  let s = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${wy}" x2="0" y2="${wy + wh}"><stop offset="0" stop-color="#101634"/><stop offset=".6" stop-color="#26305e"/><stop offset="1" stop-color="#46507e"/></linearGradient>`;
  s += rct(wx - 10, wy - 10, ww + 20, wh + 20, `url(#${id})`, 0, 'none');
  if (o.moon) {
    s += circ(338, 160, 70, 'url(#glowWarm)', 0, 'none', { opacity: .35 }) + circ(338, 160, 21, '#fbf4d8', 1.6, '#c9b46a') + circ(332, 154, 5, 'rgba(200,190,150,.45)', 0, 'none') + circ(344, 166, 3.6, 'rgba(200,190,150,.4)', 0, 'none');
    for (const [x, y, r] of [[160, 130, 2.4], [214, 176, 1.8], [262, 118, 2], [394, 236, 1.6], [180, 232, 1.6], [300, 214, 1.4]]) s += star4(x, y, r * 1.6, '#fff6d0');
  }
  s += night7(northMountain(300, 420, 470, 260, null, { night: true }), .45);
  // the snowy fields below it, and the garden wall
  s += pth(`M${wx - 10} 404 C180 396 300 410 ${wx + ww + 10} 398 L${wx + ww + 10} ${wy + wh + 10} L${wx - 10} ${wy + wh + 10}Z`, '#c9d2e8', 1.6, '#7c88aa');
  s += pth(`M${wx - 10} 452 C200 444 320 456 ${wx + ww + 10} 448 L${wx + ww + 10} ${wy + wh + 10} L${wx - 10} ${wy + wh + 10}Z`, '#dfe5f2', 1.6, '#8e98b8');
  if (o.moon) s += pth(`M${wx - 10} 470 C200 462 320 474 ${wx + ww + 10} 466`, 'none', 2, 'rgba(255,250,220,.5)');
  else {
    // falling snow: the same flakes twice over, one window-height apart,
    // so the fall can loop
    const r = rng(76);
    let flakes = '';
    for (let i = 0; i < 26; i++) { const x = wx + r() * ww, y = wy + r() * 800; flakes += circ(x, y, 1.8 + r() * 1.6, '#f4f6fb', 0, 'none') + circ(x, y - 800, 1.8 + r() * 1.6, '#f4f6fb', 0, 'none'); }
    s += `<g class="fall">${flakes}</g>`;
  }
  return s;
}

// The fire in the hearth's opening (Part Four's arch), drawn in the
// room's coordinates: the firedogs, the logs and the flames. low: burned
// down to a glow, with one small flame left.
function hearthBlaze7(low) {
  const arch = 'M952 566 L952 380 Q952 330 1030 326 Q1108 330 1108 380 L1108 566Z';
  let s = pth(arch, '#24150e', 3);
  s += `<clipPath id="arch7${low ? 'L' : 'B'}"><path d="${arch}"/></clipPath><g clip-path="url(#arch7${low ? 'L' : 'B'})">` + circ(1030, 560, low ? 90 : 150, 'url(#glowWarm)', 0, 'none', { opacity: low ? .7 : 1 }) + '</g>';
  // the firedogs, and the logs across them
  for (const x of [985, 1075]) s += pth(`M${x} 566 L${x} 520 M${x - 12} 566 L${x + 12} 566`, 'none', 6, '#2a2a30') + circ(x, 516, 6, '#3a3a42', 1.6);
  s += g('rotate(-6 1030 540)', rct(968, 532, 124, 18, '#6b4426', 2.2, INK, { rx: 8 }) + ell(1092, 541, 5, 9, '#d9a35a', 1.6)) + g('rotate(8 1030 528)', rct(976, 518, 112, 16, '#7a5030', 2.2, INK, { rx: 8 }) + ell(976, 526, 5, 8, '#d9a35a', 1.6));
  // embers along the logs
  for (const [x, y] of [[996, 548], [1018, 552], [1044, 550], [1066, 546], [1010, 534], [1050, 530]]) s += circ(x, y, 3.2, '#ff8a3a', 0, 'none');
  if (low) {
    s += `<g class="flicker">${pth('M1024 528 C1018 516 1026 506 1030 496 C1036 506 1042 516 1036 528Z', '#f08a2a', 1.4, '#b5441a')}</g>`;
    return s;
  }
  for (const [fx, fh, d] of [[1000, 92, 0], [1032, 128, .4], [1064, 88, .8]]) {
    s += `<g class="flicker" style="animation-delay:${d}s">` +
      pth(`M${fx - 22} 530 C${fx - 28} ${530 - fh * .5} ${fx - 6} ${530 - fh * .7} ${fx} ${530 - fh} C${fx + 6} ${530 - fh * .7} ${fx + 28} ${530 - fh * .5} ${fx + 22} 530Z`, '#f08a2a', 1.4, '#b5441a') +
      pth(`M${fx - 11} 530 C${fx - 13} ${530 - fh * .35} ${fx - 3} ${530 - fh * .5} ${fx} ${530 - fh * .7} C${fx + 3} ${530 - fh * .5} ${fx + 13} ${530 - fh * .35} ${fx + 11} 530Z`, '#ffd24a', 0, 'none') + '</g>';
  }
  return s;
}

// A tall oak bookcase standing against the panelling, full of books. Its
// foot's middle at (0,0), w wide and h tall. On the middle shelf, standing
// face out, the prince's very first book from the merchant's wagon (Part
// One): small and blue, with its gold corners.
function bookcase7(w, h) {
  const r = rng(77), oak = '#7a5636', oakD = '#5a3e26', cols = ['#8e2f2a', '#4f7d3a', '#b8862f', '#6b3f7e', '#2f6b6b', '#9a5a2a', '#3d5a8a', '#7a2a3a'];
  let s = rct(-w / 2 - 8, -h - 14, w + 16, 16, oakD, 2.4) + rct(-w / 2, -h, w, h, oak, 2.6) + rct(-w / 2 + 8, -h + 8, w - 16, h - 22, '#3a2618', 2);
  const shelves = 4, sh = (h - 22) / shelves;
  for (let i = 0; i < shelves; i++) {
    const by = -h + 8 + (i + 1) * sh;
    s += rct(-w / 2 + 8, by - 6, w - 16, 7, oak, 1.8);
    let x = -w / 2 + 10;
    while (x < w / 2 - 14) {
      // leave room on the second shelf down for the little blue book
      if (i === 1 && x > -16 && x < 24) { x = 26; continue; }
      const bw = 7 + r() * 8, bh = sh * (.62 + r() * .26), lean = r() < .12 ? 8 : 0;
      if (x + bw > w / 2 - 10) break;
      s += g(`rotate(${lean} ${f(x)} ${f(by - 6)})`, rct(x, by - 6 - bh, bw, bh, cols[Math.floor(r() * cols.length)], 1.4, INK) + rct(x + 1.5, by - 6 - bh * .78, bw - 3, 2.4, GOLD, 0, 'none'));
      x += bw + (lean ? 4 : 0.6);
    }
    if (i === 1) s += g(`translate(4,${f(by - 6 - sh * .3)})`, closedBook(30, sh * .58, '#2b4a8b') + pth(`M-13 ${f(-sh * .27)} l6 0 l-6 6Z M13 ${f(-sh * .27)} l-6 0 l6 6Z M-13 ${f(sh * .27)} l6 0 l-6 -6Z M13 ${f(sh * .27)} l-6 0 l6 -6Z`, GOLD, .8, INK));
  }
  return s;
}

// A round oval rug in the family's colours, its middle at (0,0).
function hearthRug7(w) {
  const h = w * .2;
  return ell(0, 0, w / 2, h / 2, '#9e2b2f', 2.4, SEPIA) + ell(0, 0, w * .42, h * .4, '#c9962e', 1.6, SEPIA) + ell(0, 0, w * .32, h * .29, '#2b4a8b', 1.6, SEPIA) + ell(0, 0, w * .2, h * .17, '#c9962e', 1.4, SEPIA);
}

// A beeswax candle in a brass candlestick on a little round table; the
// table's foot at (0,0). The flame is in its own group (.flame76) so a tap
// can make it flicker.
function candleTable7() {
  let s = ell(0, 2, 44, 6, 'rgba(20,10,10,.3)', 0, 'none');
  s += pth('M-4 -6 L-6 -96 L6 -96 L4 -6Z', '#6b4426', 2.2) + pth('M-26 0 Q-10 -10 -4 -8 M26 0 Q10 -10 4 -8 M0 0 L0 -8', 'none', 5, '#6b4426') + ell(0, -100, 48, 10, '#8a5a34', 2.4) + ell(0, -104, 46, 9, '#a06a3c', 2);
  // the candlestick
  s += ell(0, -106, 20, 5, GOLD, 1.8) + pth('M-5 -108 L-4 -128 L4 -128 L5 -108Z', GOLD, 1.6) + ell(0, -130, 11, 3.6, GOLD, 1.6);
  const top = -176;
  // the candle: beeswax, honey yellow, with a drip down one side
  s += rct(-7, top, 14, -130 - top, '#e7bd52', 1.8) + pth(`M3 ${top} q4 8 1 16 q-2 4 0 8`, 'none', 2.2, '#cf9d34') + ln(-3, top + 4, -3, -134, 'rgba(255,240,190,.55)', 2);
  s += ln(0, top, 0, top - 7, INK, 1.6);
  s += circ(0, top - 16, 60, 'url(#glowWarm)', 0, 'none');
  s += `<g class="flame76">${pth(`M0 ${top - 30} Q8 ${top - 16} 0 ${top - 5} Q-8 ${top - 16} 0 ${top - 30}Z`, '#ffd24a', 1.2, '#c27a1a') + ell(0, top - 12, 2.4, 4, '#fff6d0', 0, 'none')}</g>`;
  return s;
}

// The room for both pages: Part Four's long room at night, its portrait
// straight, the cold hearth lit, a bookcase where the old lord's unread
// pile stood, and a rug before the fire. o.low: page 7's low fire and
// moonlit window.
function hearthRoom7(o = {}) {
  let s = night7(longRoom({ light: 'clear', noTable: true, noBooks: true, swing: 0, view: '<!--VIEW7-->' }), .62);
  s = s.replace('<!--VIEW7-->', nightView7({ moon: o.low }));
  s += g('translate(812,566)', night7(bookcase7(140, 264), .3));
  return s;
}
// The dark gathered round the edges of the room, and the warm light by the
// fire (and, on page 7, the cool moonlight from the window).
function roomLight7(id, low) {
  let s = `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${low ? 820 : 760}" cy="560" r="${low ? 700 : 780}"><stop offset="0" stop-color="#120f30" stop-opacity="${low ? .2 : .04}"/><stop offset=".5" stop-color="#120f30" stop-opacity="${low ? .42 : .22}"/><stop offset="1" stop-color="#120f30" stop-opacity="${low ? .7 : .55}"/></radialGradient>`;
  s += rct(-10, -10, 1220, 820, `url(#${id})`, 0, 'none');
  s += circ(1030, 500, low ? 260 : 360, 'url(#glowWarm)', 0, 'none', { opacity: low ? .55 : .8 });
  if (!low) s += circ(640, 600, 420, 'url(#glowWarm)', 0, 'none', { opacity: .4 });
  return s;
}

/* ---------- the people in their chairs ---------- */

// Hands at the lower corners of a book held up a little off the lap.
EXTRA_POSES.lapbook7 = ({ sx, sy, side, H }) => [[sx + side * H * .07, sy + H * .16], [side * H * .2, sy + H * .2]];

// Someone sitting up on something higher than their legs are long (the arm
// of a chair, a cushion), with their legs dangling: the body as person()
// draws it, cut at the seat, then knees and shins hanging down in front.
// Feet dangle at seatY + the shins' length; the seat is seatH above 0.
let PERCH_USES7 = 0;
function perched7(sp, o, seatH, dangle = .24) {
  const H = sp.H, r = sp.headR, headCY = -H + r * 1.15, shY = headCY + r * .92 + H * .03, waistY = shY + H * sp.torso;
  const hipW = H * .14 * .8, legW = H * .09, lift = -seatH - waistY, id = 'perch7_' + (++PERCH_USES7);
  let s = `<clipPath id="${id}"><rect x="${-H}" y="${f(-H * 3)}" width="${2 * H}" height="${f(H * 3 - seatH + legW * .1)}"/></clipPath>`;
  s += `<g clip-path="url(#${id})">${g(`translate(0,${f(lift)})`, person(sp, o))}</g>`;
  for (const side of [-1, 1]) {
    const kx = side * hipW * .62;
    s += ell(kx, -seatH + legW * .2, legW * .72, legW * .62, sp.dress ? sp.shirt : sp.pants, 2.4);
    s += limb(`M${f(kx)} ${f(-seatH + legW * .4)} L${f(kx + side * 3)} ${f(-seatH + H * dangle)}`, legW * .8, sp.socks || sp.pants);
    s += ell(kx + side * 4, -seatH + H * dangle + H * .01, H * .05, H * .028, sp.shoes, 2.3);
  }
  return s;
}

// A big patchwork quilt laid over several laps at once, from x0 to x1, its
// top edge at y0 and its hem near the floor.
function patchQuilt7(x0, x1, y0, y1, id) {
  const d = `M${x0} ${y0 + 8} C${x0 + 40} ${y0 - 6} ${x1 - 40} ${y0 - 6} ${x1} ${y0 + 8} C${x1 + 6} ${f(y0 + (y1 - y0) * .5)} ${x1 + 4} ${y1 - 20} ${x1 - 2} ${y1} C${(x0 + x1) / 2 + 60} ${y1 + 8} ${(x0 + x1) / 2 - 60} ${y1 + 8} ${x0 + 2} ${y1} C${x0 - 4} ${y1 - 20} ${x0 - 6} ${f(y0 + (y1 - y0) * .5)} ${x0} ${y0 + 8}Z`;
  const cols = ['#4f7d3a', '#c9962e', '#2b4a8b', '#e8d6b0', '#b5612a', '#9e2b2f'];
  let p = '';
  for (let y = y0 - 20, j = 0; y < y1 + 20; y += 34, j++) for (let x = x0 - 20, i = 0; x < x1 + 20; x += 40, i++) p += rct(x, y, 40, 34, cols[(i + j * 2) % cols.length], 1, SEPIA);
  p += pth(`M${x0 - 20} ${y0 + (y1 - y0) * .55} L${x1 + 20} ${y0 + (y1 - y0) * .55} L${x1 + 20} ${y1 + 20} L${x0 - 20} ${y1 + 20}Z`, 'rgba(40,20,10,.16)', 0, 'none');
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${p}</g>` + pth(d, 'none', 2.6, SEPIA) + pth(`M${x0 + 14} ${y0 + 6} C${x0 + 60} ${y0 - 2} ${x1 - 60} ${y0 - 2} ${x1 - 14} ${y0 + 6}`, 'none', 2, 'rgba(255,255,255,.3)');
}

// Page 6's armchair: the prince reading aloud from the big book, the
// littlest and the middle tucked in either side of him under a quilt, and
// the eldest perched on the arm of the chair, leaning in. In the chair's
// own units: the chair's feet at y = 0, its middle at x = 0. The book is
// its own tap (book76).
const SEAT7 = 112;
function readingChair76(C, alone) {
  let s = g('scale(1.36,.98)', armchair('back'));
  const listen = side => ({ eyes: 'open', look: side, lookDown: true, mouth: 'smile' });
  if (alone) {
    // page 7: the prince on his own, the big book shut on his knees,
    // watching the littlest with a knowing smile
    const sp = PRINCE_HOME7, H = sp.H, r = sp.headR, headCY = -H + r * 1.15, waistY = headCY + r * .92 + H * .03 + H * sp.torso;
    const shut = g(`translate(0,${f(waistY - 20)})`, rct(-46, -16, 92, 16, '#2b4a8b', 2.2, INK, { rx: 2 }) + rct(-42, -4, 84, 6, '#f4ecd6', 1.2, SEPIA) + rct(-14, -13, 28, 5, GOLD, 1, SEPIA));
    s += seated(sp, { arms: { L: 'lapbook7', R: 'lapbook7' }, between: shut, face: { eyes: 'open', look: 1, mouth: 'smile', brows: 'puzzled' } }, SEAT7);
    s += patchQuilt7(-122, 122, -SEAT7 - 8, -40, 'quilt77');
    return s + g('scale(1.36,.98)', armchair('front'));
  }
  s += g('translate(-84,0)', perched7(LITTLEST7, { arms: { L: 'down', R: 'down' }, face: listen(1) }, SEAT7 + 16, .2));
  s += g('translate(84,0)', perched7(MIDDLE7, { arms: { L: 'down', R: 'down' }, face: listen(-1) }, SEAT7 + 8, .2));
  // the prince, with the big book held up off his lap
  const sp = PRINCE_HOME7, H = sp.H, r = sp.headR, headCY = -H + r * 1.15, waistY = headCY + r * .92 + H * .03 + H * sp.torso;
  const book = `<g data-tap="book76" data-px="${C.x}" data-py="${f(C.y - C.k * (SEAT7 + 34))}">${g(`translate(0,${f(waistY - 14)})`, rct(-76, -70, 152, 84, 'transparent', 0, 'none') + bigBook(44))}</g>`;
  s += seated(sp, { arms: { L: 'lapbook7', R: 'lapbook7' }, between: book, face: { eyes: 'open', lookDown: true, mouth: 'small' } }, SEAT7);
  s += patchQuilt7(-122, 122, -SEAT7 - 8, -40, 'quilt76');
  s += g('scale(1.36,.98)', armchair('front'));
  // the eldest, up on the arm of the chair
  s += g('translate(-160,0)', perched7(ELDEST7, { arms: { L: 'down', R: 'pat' }, tilt: 10, face: { eyes: 'open', look: 1, lookDown: true, mouth: 'grin' } }, 196 * .98 - 8, .22));
  return s;
}

// Boots curled up asleep, as Part Three draws him (bootsCat 'curl'), but
// with his eyes as asked: closed, or 'wink' (one green eye open). smile: a
// tiny smile under his nose. Feet at (0,0).
function curledBoots7(eyes = 'closed', smile) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = ell(4, -20, 42, 20, F, 2.4);
  for (let i = 0; i < 4; i++) s += pth(`M${-6 + i * 12} -38 Q${-2 + i * 12} -30 ${-6 + i * 12} -24`, 'none', 2.2, D);
  s += ell(-22, -4, 8, 4.5, W, 1.6);
  s += catHead(-30, -24, 15, eyes);
  if (smile) s += pth('M-36 -17.5 Q-30 -13 -24 -17.5', 'none', 1.5, INK);
  s += limb('M42 -14 C54 0 30 6 2 2 C-8 2 -14 0 -18 -2', 7, F) + pth('M34 1 L36 6 M20 3 L20 8', 'none', 2, D);
  return s;
}
// Boots's boots, off for the night, standing side by side; their feet at
// (0,0), toes to the right.
function bootsPair7() {
  const one = (dx, shade) => {
    const c = shade ? '#6a3416' : LEATHER.boot;
    return pth(`M${dx - 9} -44 L${dx - 8} -8 Q${dx - 8} 0 ${dx} 0 L${dx + 20} 0 Q${dx + 24} -1 ${dx + 22} -6 Q${dx + 18} -12 ${dx + 7} -12 L${dx + 8} -44Z`, c, 2.2) +
      pth(`M${dx - 8} 0 L${dx + 22} 0`, 'none', 3.2, LEATHER.sole) + pth(`M${dx - 12} -52 L${dx + 11} -52 L${dx + 9} -42 L${dx - 10} -42Z`, LEATHER.cuff, 1.8) +
      rct(dx - 3, -24, 6, 6, GOLD, 1) + ln(dx - 5, -38, dx - 5, -14, LEATHER.shine, 2);
  };
  return ell(8, 2, 30, 4, 'rgba(20,10,10,.25)', 0, 'none') + one(14, true) + one(0, false);
}
// A dream: a cloud rising from a sleeper's head, with three little puffs on
// the way up, and inside it a mouse wearing a thin moustache, twirled at the
// ends. The cloud's middle at (0,0); the puffs go down to the left.
function mouseDream76() {
  let s = circ(-74, 64, 5, '#fbf8ef', 1.4, SEPIA) + circ(-58, 46, 8, '#fbf8ef', 1.4, SEPIA) + circ(-38, 28, 11, '#fbf8ef', 1.6, SEPIA);
  let d = '';
  for (let i = 0; i < 9; i++) { const a0 = i / 9 * Math.PI * 2, a1 = (i + 1) / 9 * Math.PI * 2, am = (a0 + a1) / 2; d += (i ? ' ' : `M${f(Math.cos(a0) * 70)} ${f(Math.sin(a0) * 46)}`) + ` Q${f(Math.cos(am) * 92)} ${f(Math.sin(am) * 64)} ${f(Math.cos(a1) * 70)} ${f(Math.sin(a1) * 46)}`; }
  s += pth(d + 'Z', '#fbf8ef', 2, SEPIA);
  // the mouse, sitting up, facing us
  const M = '#9a96a0';
  s += pth('M14 22 C40 26 44 6 30 4', 'none', 2.6, '#d99a9a');
  s += ell(0, 10, 18, 20, M, 1.8) + ell(0, 14, 9, 12, '#d8d2da', 0, 'none');
  s += circ(-13, -22, 9, M, 1.8) + circ(13, -22, 9, M, 1.8) + circ(-13, -22, 5, '#e8a6a6', 0, 'none') + circ(13, -22, 5, '#e8a6a6', 0, 'none');
  s += ell(0, -12, 15, 13, M, 1.8);
  s += circ(-5, -15, 2.2, INK, 0, 'none') + circ(5, -15, 2.2, INK, 0, 'none') + circ(0, -8, 2.4, '#d97a8a', .8);
  // the moustache: thin, curled up at both ends
  s += pth('M0 -5 C-4 -7 -10 -6 -13 -4 C-16 -2 -18 -6 -16 -8 M0 -5 C4 -7 10 -6 13 -4 C16 -2 18 -6 16 -8', 'none', 1.6, INK);
  return s;
}

// Where things are on page 6 (feet, and how big).
const P7_CHAIR76 = { x: 640, y: 794, k: 1.04 };
const P7_HERS76 = { x: 214, y: 772, k: .86 };
const P7_TABLE76 = { x: 404, y: 760, k: 1 };
const P7_BOOTS76 = { x: 1010, y: 722, k: 1.3 };

// The princess in the other armchair, reading a book of her own; the
// chair's feet at (0,0).
function readingPrincess76() {
  const sp = PRINCESS, H = sp.H, r = sp.headR, headCY = -H + r * 1.15, waistY = headCY + r * .92 + H * .03 + H * sp.torso;
  const book = g(`translate(0,${f(waistY - 24)}) rotate(-4)`, openBook(30, '#4f7d3a'));
  let s = armchair('back') + longHair4(sp, headCY - waistY - SEAT7 + 4);
  s += seated(sp, { arms: { L: 'lapbook7', R: 'lapbook7' }, between: book, face: { eyes: 'open', lookDown: true, mouth: 'smile' } }, SEAT7);
  // a soft wool shawl over her knees, with a fringe
  const d = 'M-90 -122 C-46 -130 46 -130 90 -122 C96 -90 98 -56 92 -26 C40 -18 -40 -18 -92 -26 C-98 -56 -96 -90 -90 -122Z';
  s += pth(d, '#d8c49a', 2.4) + pth('M-60 -122 Q-64 -70 -62 -22 M-30 -127 Q-32 -70 -30 -20 M0 -128 L0 -19 M30 -127 Q32 -70 30 -20 M60 -122 Q64 -70 62 -22', 'none', 1.4, 'rgba(120,90,50,.35)');
  s += pth('M-90 -110 Q0 -118 90 -110 M-92 -40 Q0 -32 92 -40', 'none', 3, '#9e2b2f');
  let fringe = '';
  for (let x = -86; x <= 86; x += 9) fringe += `M${x} ${f(-24 + Math.abs(x) * .03)} l${x < 0 ? -1 : 1} 9`;
  s += pth(fringe, 'none', 1.6, '#b8a070');
  for (const side of [-1, 1]) s += ell(side * H * .14 * .8 * .62 + side * H * .012, -H * .005, H * .055, H * .028, sp.shoes, 2.5);
  return s + armchair('front');
}

// Page 6: “Every evening, the prince read to his children and told them all
// sorts of stories, while Boots slept nearby.” The long room on a winter
// evening, the curtains open on the snow and the fire lit. The prince in
// the big armchair reads aloud from the big book, the littlest and the
// middle tucked in either side of him under a quilt and the eldest up on
// the arm of the chair. The princess reads in the other chair by a beeswax
// candle. Boots is fast asleep on his velvet cushion (from Part Two, page
// 30) by the fire, his boots off and standing side by side. In the bookcase,
// face out, the prince's first little blue book. Tap the fire: sparks fly
// up. Tap the candle: it flickers. Tap the book: a page turns. Tap Boots: he
// dreams of a mouse in a thin moustache.
function p7Page6() {
  const C = P7_CHAIR76, P = P7_HERS76, T = P7_TABLE76, B = P7_BOOTS76;
  let s = hearthRoom7();
  s += `<g data-tap="fire76" data-px="1030" data-py="470">${hearthBlaze7(false)}</g>`;
  s += g('translate(700,706)', hearthRug7(760));
  s += roomLight7('dark76', false);
  // the princess, her candle, and the prince's chair
  s += g(`translate(${P.x},${P.y}) scale(${P.k})`, readingPrincess76());
  s += `<g data-tap="candle76" data-px="${T.x}" data-py="${T.y - 196}">${g(`translate(${T.x},${T.y})`, candleTable7())}</g>`;
  s += g(`translate(${C.x},${C.y}) scale(${C.k})`, readingChair76(C));
  // Boots asleep on his cushion, his boots beside him
  s += g(`translate(${B.x + 126},${B.y - 4})`, bootsPair7());
  s += `<g data-tap="dream76" data-px="${B.x}" data-py="${B.y - 70}">${g(`translate(${B.x},${B.y})`, velvetCushion(176))}${g(`translate(${B.x + 4},${B.y - 34}) scale(${B.k})`, curledBoots7('closed'))}` +
    `<g class="dream76">${g(`translate(${B.x + 12},${B.y - 196})`, mouseDream76())}</g></g>`;
  s += note(B.x - 66, B.y - 98, 'z', 22, 'middle') + note(B.x - 82, B.y - 120, 'z', 28, 'middle');
  return s;
}
function tapFire76(c) {
  c.once(c.el, 'roar', 1600);
  c.sparks(1030, 430, 14, ['#f3d34a', '#fff3c0', '#e6bd55'], 140);
}
function tapCandle76(c) { c.once(c.el, 'gutter76', 1500); }
function tapBook76(c) { c.once(c.el, 'turning', 1400); }
function tapDream76(c) {
  if (c.el.classList.contains('dreaming76')) return;
  c.once(c.el, 'dreaming76', 3600);
}

// A straight arrow in a colour, its head at (x2, y2).
function arrow7(x1, y1, x2, y2, col, sw = 2) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = sw * 4;
  return pth(`M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}`, 'none', sw, col) + pth(`M${f(x2 + Math.cos(a + Math.PI + .45) * h)} ${f(y2 + Math.sin(a + Math.PI + .45) * h)} L${f(x2)} ${f(y2)} L${f(x2 + Math.cos(a + Math.PI - .45) * h)} ${f(y2 + Math.sin(a + Math.PI - .45) * h)}`, 'none', sw, col);
}

// Page 6, beside the words: how a candle burns. One beeswax candle, big,
// cut in half down the middle so the wick shows. The flame's heat melts a
// pool of wax at the top; the melted wax soaks up the wick; at the top of
// the wick the hot wax turns to gas, and it is the gas that burns.
function p7Vig6() {
  let s = vigSheet('How a Candle Burns', 706, 30);
  const cx = 176, top = 214, bot = 384, w = 64;
  // the brass dish it stands in
  s += ell(cx, bot + 10, 96, 16, '#c9a24a', 2, SEPIA) + ell(cx, bot + 4, 80, 10, '#e2c06a', 1.6, SEPIA);
  // the candle, cut in half: the cut face, honey-coloured, with the wick
  // running down the middle of it
  s += pth(`M${cx - w} ${top} L${cx - w} ${bot} Q${cx} ${bot + 12} ${cx + w} ${bot} L${cx + w} ${top}Z`, '#e3b54a', 2.4, SEPIA);
  for (let i = 1; i < 7; i++) s += pth(`M${cx - w + 4} ${top + i * 24} q${w} 6 ${2 * w - 8} 0`, 'none', 1, 'rgba(150,100,20,.25)');
  s += pth(`M${cx - w + 6} ${top + 4} L${cx - w + 6} ${bot - 4}`, 'none', 5, 'rgba(255,240,200,.35)');
  s += pth(`M${cx + w} ${top + 6} q8 30 2 60 q-3 14 1 22`, 'none', 5, '#d3a43a') + pth(`M${cx + w} ${top + 6} q8 30 2 60 q-3 14 1 22`, 'none', 1.6, SEPIA);
  // the wick, plaited cotton, all the way down
  s += ln(cx, top + 6, cx, bot - 4, '#6a5a48', 4) + pth(`M${cx - 2} ${top + 10} l4 6 l-4 6 l4 6 l-4 6 l4 6 l-4 6 l4 6 l-4 6`, 'none', 1, '#f4ecd6');
  // the pool of melted wax, cupped in the top
  s += pth(`M${cx - w} ${top} Q${cx} ${top + 34} ${cx + w} ${top}Z`, '#f6dc8a', 2, SEPIA) + pth(`M${cx - w + 10} ${top + 4} Q${cx} ${top + 22} ${cx + w - 10} ${top + 4}`, 'none', 1.6, 'rgba(255,255,255,.6)');
  // the melted wax flowing in to the wick, and up it
  for (const k of [-1, 1]) s += arrow7(cx + k * 46, top + 10, cx + k * 12, top + 18, '#9e2b2f', 2.4);
  s += ln(cx, top + 4, cx, top - 30, '#4a3a2a', 5);
  s += arrow7(cx - 10, top + 2, cx - 10, top - 28, '#9e2b2f', 2.4) + arrow7(cx + 10, top + 2, cx + 10, top - 28, '#9e2b2f', 2.4);
  // the flame: a bright outside, a dark middle where the gas is still
  // heating up, and blue at its foot
  const fy = top - 26;
  let fl = circ(0, -50, 90, 'url(#glowWarm)', 0, 'none');
  fl += pth('M0 -128 C30 -80 34 -30 18 -6 Q0 8 -18 -6 C-34 -30 -30 -80 0 -128Z', '#ffd24a', 2.4, '#c27a1a');
  fl += pth('M0 -74 C13 -50 13 -22 0 -12 C-13 -22 -13 -50 0 -74Z', '#8a6a7a', 1.4, '#6a4a5a');
  fl += pth('M-18 -6 Q0 8 18 -6 Q0 -2 -18 -6Z', '#5a8ad0', 1, '#3a5a9a');
  // the gas, rising off the top of the wick
  for (const k of [-1, 0, 1]) fl += pth(`M${k * 4} -16 c${k * 6 - 4} -10 ${k * 6 + 4} -18 ${k * 6} -30`, 'none', 1.8, 'rgba(255,240,220,.8)');
  s += g(`translate(${cx},${fy}) scale(.8)`, fl);
  // the labels, with lines to what they name
  const lab = (x1, y1, x2, y2) => ln(x1, y1, x2, y2, SEPIA, 1.3, { opacity: .85 }) + circ(x1, y1, 2.6, SEPIA, 0, 'none');
  s += lab(cx + 6, fy - 36, 300, 118) + note(306, 114, 'the hot wax turns', 24) + note(306, 140, 'to gas, and', 24) + note(306, 166, 'the gas burns', 24);
  s += lab(cx + 12, top - 16, 300, 226) + note(306, 222, 'the wick', 24) + note(306, 248, 'soaks it up', 24);
  s += lab(cx + 40, top + 8, 300, 310) + note(306, 306, 'the flame', 24) + note(306, 332, 'melts the wax', 24);
  s += note(300, 448, 'A candle burns its wax;', 24, 'middle') + note(300, 474, 'the wick only carries it up.', 24, 'middle');
  return s;
}
