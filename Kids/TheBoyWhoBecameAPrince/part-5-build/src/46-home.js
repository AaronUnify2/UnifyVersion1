/* =====================================================================
   PART FIVE: HOME WITH THE BOOKS, AND THE TOWER (pages 34 and 35)
   The third king sails home with all his ship can carry, mostly books;
   then he builds the tall tower, fills it with them and reads every one.
   ===================================================================== */

// The third king, older: the same blue and the same crown, with a long
// grey beard and little spectacles.
const TP_KING3_OLD = Object.assign({}, TP_KING3, { hair: 'snow1', beard: 'long', specs: true });
// A mason: a leather apron, a little white cap and his sleeves rolled up.
const TP_MASON = { H: 192, skin: TP_SKIN[1], hair: 'walnut', beard: 'short', tunic: 'oat1', k: 'a', hose: 'walnut1', apron: 'walnut1', cap: 'snow1', sleeves: 'rolled' };

/* ---------- books, crates and animals ---------- */

// The colours of the books' covers.
const P5_BOOK_DYES = ['madder', 'woad', 'sage', 'weld', 'walnut1', 'madder1', 'woad1', 'sage1'];
// A book lying flat, its spine towards us, w long and h thick, with its
// bottom-left corner at (x, y). Gold bands across the spine near each end.
function tpBookFlat(x, y, w, h, dye) {
  return tpShape(`M${f(x)} ${f(y)} L${f(x)} ${f(y - h)} L${f(x + w)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, dye, 'c', 2.2) +
    pth(`M${f(x + w * .14)} ${f(y - h + 2.5)} L${f(x + w * .14)} ${f(y - 2.5)} M${f(x + w * .86)} ${f(y - h + 2.5)} L${f(x + w * .86)} ${f(y - 2.5)}`, 'none', 2.2, TP.weld[1]);
}
// A book standing up, its spine towards us: w wide and h tall, its foot
// at (x, y) on the left.
function tpBookUp(x, y, w, h, dye) {
  return tpShape(`M${f(x)} ${f(y)} L${f(x)} ${f(y - h)} L${f(x + w)} ${f(y - h)} L${f(x + w)} ${f(y)}Z`, dye, 'c', 2) +
    pth(`M${f(x + 2)} ${f(y - h * .2)} L${f(x + w - 2)} ${f(y - h * .2)} M${f(x + 2)} ${f(y - h * .8)} L${f(x + w - 2)} ${f(y - h * .8)}`, 'none', 2, TP.weld[1]);
}
// A pile of n books lying flat, each a little askew, centred on x with
// its foot at gy, about w long.
function tpBookPile(x, gy, n, seed, w = 56) {
  const r = rng(seed);
  let s = '', y = gy;
  for (let i = 0; i < n; i++) {
    const bw = w * (.78 + r() * .3), h = 9 + r() * 6, dx = (r() - .5) * 10;
    s += tpBookFlat(x - bw / 2 + dx, y, bw, h, P5_BOOK_DYES[Math.floor(r() * P5_BOOK_DYES.length)]);
    y -= h;
  }
  return s;
}
// How tall tpBookPile(…, n, seed) is: the same books, added up.
function tpBookPileH(n, seed) {
  const r = rng(seed);
  let h = 0;
  for (let i = 0; i < n; i++) { r(); h += 9 + r() * 6; r(); r(); }
  return h;
}
// A row of books standing on a shelf, from x0 to x1 with their feet at y,
// up to h tall, one leaning at the end.
function tpBookRow(x0, x1, y, h, seed) {
  const r = rng(seed);
  let s = '', x = x0;
  while (x < x1 - 8) {
    const w = Math.min(7 + r() * 6, x1 - x), hh = h * (.7 + r() * .3);
    s += tpBookUp(x, y, w, hh, P5_BOOK_DYES[Math.floor(r() * P5_BOOK_DYES.length)]);
    x += w;
  }
  return s;
}
// A book held open, its pages towards us: the spine at (0,0) and the
// pages spreading up from it, w wide. dye: its cover, showing round the
// edges.
function tpBookOpen(w = 46, dye = 'madder') {
  const h = w * .64;
  let s = tpShape(`M${f(-w / 2 - 3)} ${f(-h * .1)} L${f(-w / 2 - 3)} ${f(-h - 2)} L${f(w / 2 + 3)} ${f(-h - 2)} L${f(w / 2 + 3)} ${f(-h * .1)} L0 2Z`, dye, 'c', 2.2);
  s += tpShape(`M0 0 C${f(-w * .18)} ${f(-h * .14)} ${f(-w * .36)} ${f(-h * .14)} ${f(-w / 2)} ${f(-h * .06)} L${f(-w / 2)} ${f(-h * .92)} C${f(-w * .36)} ${f(-h * 1.02)} ${f(-w * .18)} ${f(-h * 1.0)} 0 ${f(-h * .86)} C${f(w * .18)} ${f(-h * 1.0)} ${f(w * .36)} ${f(-h * 1.02)} ${f(w / 2)} ${f(-h * .92)} L${f(w / 2)} ${f(-h * .06)} C${f(w * .36)} ${f(-h * .14)} ${f(w * .18)} ${f(-h * .14)} 0 0Z`, 'snow', 'a', 2.2);
  s += pth(`M0 0 L0 ${f(-h * .86)}`, 'none', 1.6, TP.ink);
  // the lines of writing on each page
  let lines = '';
  for (let i = 0; i < 4; i++) {
    const y = -h * (.72 - i * .16);
    lines += `M${f(-w * .42)} ${f(y)} L${f(-w * .08)} ${f(y + 1)} M${f(w * .08)} ${f(y + 1)} L${f(w * .42)} ${f(y)}`;
  }
  return s + pth(lines, 'none', 1.6, TP.inkLight);
}
// A wooden crate, w wide and h tall, its foot centred at (0,0): planks
// across, and a post at each corner. o.books: open at the top, full of
// books standing up; o.slats: gaps between upright slats, for an animal
// inside (drawn first, by the page).
function tpCrate(w, h, o = {}) {
  let s = '';
  if (o.books) {
    const r = rng(o.books);
    let x = -w / 2 + 6;
    while (x < w / 2 - 12) {
      const bw = 8 + r() * 5, bh = 14 + r() * 12;
      s += tpBookUp(x, -h + 8, bw, bh, P5_BOOK_DYES[Math.floor(r() * P5_BOOK_DYES.length)]);
      x += bw;
    }
  }
  if (o.slats) {
    // a frame of rails top and bottom, with upright slats and gaps
    s += tpShape(`M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} ${-h + 9} L${-w / 2} ${-h + 9}Z M${-w / 2} -9 L${w / 2} -9 L${w / 2} 0 L${-w / 2} 0Z`, 'walnut1', 'a', 2.4);
    for (let x = -w / 2; x < w / 2 - 2; x += w / 5) s += tpShape(`M${f(x)} ${-h} L${f(x + 7)} ${-h} L${f(x + 7)} 0 L${f(x)} 0Z`, 'walnut1', 'c', 2.2);
    s += tpShape(`M${w / 2 - 7} ${-h} L${w / 2} ${-h} L${w / 2} 0 L${w / 2 - 7} 0Z`, 'walnut1', 'c', 2.2);
    return s;
  }
  s += tpShape(`M${-w / 2} 0 L${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} 0Z`, o.dye || 'walnut1', 'a', 2.6);
  for (let k = 1; k < 3; k++) s += tpLine(`M${-w / 2} ${f(-h * k / 3)} L${w / 2} ${f(-h * k / 3)}`, 1.8);
  s += tpLine(`M${-w / 2 + 6} 0 L${-w / 2 + 6} ${-h} M${w / 2 - 6} 0 L${w / 2 - 6} ${-h}`, 1.8);
  return s;
}

/* ---------- page 34 ---------- */

/* ---------- the tall tower ---------- */

// The king's tall round tower (Part Two's tallTower, in the tapestry): a
// stone shaft, a little narrower at the top, with slit windows winding up
// it and a door at the foot; a ledge on brackets; the library room on
// top, wider than the shaft, with one great arch you can see in through;
// and the roof. Sizes below the foot (gy), centred on cx. o.id: for its
// clip paths; o.inside: what is seen through the arch (drawn in the
// picture's own units); o.building: the roof still bare rafters, as it is
// being built (else the blue roof, the gold ball and the king's flag).
const P5T = { top: -380, ledge: -396, room: -548, apex: -640, w0: 70, w1: 58, lw: 92, rw: 96, eave: 112, aw: 66, a0: -402, a1: -536 };
function tpTallTower(cx, gy, o = {}) {
  const T = P5T, Y = v => gy + v;
  let s = '';
  // the shaft, in courses of stone
  const shaft = `M${cx - T.w0} ${gy} L${cx - T.w1} ${Y(T.top)} L${cx + T.w1} ${Y(T.top)} L${cx + T.w0} ${gy}Z`;
  s += `<clipPath id="${o.id}s"><path d="${shaft}"/></clipPath>` + g('', tpStones(cx - T.w0, cx + T.w0, Y(T.top), gy, 30), { 'clip-path': `url(#${o.id}s)` }) + tpLine(shaft, 3.8);
  for (let k = 0; k < 5; k++) {
    const wx = cx + [-26, 0, 24, 4, -18][k], wy = gy - 112 - k * 52;
    s += tpShape(`M${wx - 5} ${wy} L${wx - 5} ${wy - 28} L${wx + 5} ${wy - 28} L${wx + 5} ${wy}Z`, 'walnut', 'c', 2.2);
  }
  s += tpShape(`M${cx - 26} ${gy} L${cx - 26} ${gy - 54} A26 26 0 0 1 ${cx + 26} ${gy - 54} L${cx + 26} ${gy}Z`, 'walnut', 'c', 3.2) + tpLine(`M${cx - 9} ${gy - 2} L${cx - 9} ${gy - 74} M${cx + 9} ${gy - 2} L${cx + 9} ${gy - 74}`, 1.8) + circ(cx + 16, gy - 34, 2.6, TP.weld[0], 1.2, TP.ink);
  // the ledge on its brackets
  s += tpShape(`M${cx - T.w1 - 4} ${Y(T.top)} L${cx - T.lw} ${Y(T.ledge)} L${cx + T.lw} ${Y(T.ledge)} L${cx + T.w1 + 4} ${Y(T.top)}Z`, 'oat1', 'c', 3);
  for (let x = cx - T.w1 + 6; x < cx + T.w1; x += 22) s += tpShape(`M${x - 6} ${Y(T.top)} L${x - 6} ${Y(T.top) + 14} Q${x} ${Y(T.top) + 20} ${x + 6} ${Y(T.top) + 14} L${x + 6} ${Y(T.top)}Z`, 'oat', 'c', 2);
  // the library room, its walls in stone round the great arch; and what
  // is seen through the arch
  s += tpStones(cx - T.rw, cx + T.rw, Y(T.room), Y(T.ledge), 30) + tpLine(`M${cx - T.rw} ${Y(T.ledge)} L${cx - T.rw} ${Y(T.room)} L${cx + T.rw} ${Y(T.room)} L${cx + T.rw} ${Y(T.ledge)}Z`, 3.6);
  const arch = `M${cx - T.aw} ${Y(T.a0)} L${cx - T.aw} ${Y(T.a1) + T.aw} A${T.aw} ${T.aw} 0 0 1 ${cx + T.aw} ${Y(T.a1) + T.aw} L${cx + T.aw} ${Y(T.a0)}Z`;
  s += `<clipPath id="${o.id}a"><path d="${arch}"/></clipPath>` + g('', pth(arch, tpFill('walnut', 'c'), 0, 'none') + (o.inside || ''), { 'clip-path': `url(#${o.id}a)` });
  s += tpLine(arch, 4.2) + tpShape(`M${cx - T.aw - 8} ${Y(T.a0)} L${cx + T.aw + 8} ${Y(T.a0)} L${cx + T.aw + 8} ${Y(T.a0) + 8} L${cx - T.aw - 8} ${Y(T.a0) + 8}Z`, 'oat1', 'c', 2.6);
  // the roof
  const E = T.eave, ry = Y(T.room), ay = Y(T.apex);
  if (o.building) {
    // bare rafters, battens across them, and the first row of slates
    s += tpShape(`M${cx - E} ${ry + 6} L${cx + E} ${ry + 6} L${cx + E - 8} ${ry - 8} L${cx - E + 8} ${ry - 8}Z`, 'slate', 'c', 2.8);
    let raf = '';
    for (const t of [-1, -.5, 0, .5, 1]) raf += `M${f(cx + t * (E - 6))} ${ry - 6} L${cx} ${ay}`;
    s += tpLimb(raf, 5, 'walnut1');
    for (const t of [.36, .68]) {
      const y = ry - 6 + (ay - ry + 6) * t, w = (E - 6) * (1 - t);
      s += tpLimb(`M${f(cx - w)} ${f(y)} L${f(cx + w)} ${f(y)}`, 4, 'walnut1');
    }
  } else {
    const roof = `M${cx - E} ${ry + 6} L${cx} ${ay} L${cx + E} ${ry + 6}Z`;
    s += tpShape(roof, 'woad1', 'c', 3.6);
    for (let k = 1; k < 4; k++) {
      const y = ry + 6 + (ay - ry - 6) * k / 4, w = E * (1 - k / 4);
      s += tpLine(`M${f(cx - w)} ${f(y)} Q${cx} ${f(y + 8)} ${f(cx + w)} ${f(y)}`, 2);
    }
    s += circ(cx, ay - 4, 7, TP.weld[0], 2.4, TP.ink) + tpLimb(`M${cx} ${ay - 10} L${cx} ${ay - 52}`, 3, 'walnut');
    s += g(`translate(${cx},${ay - 52})`, `<g class="${o.flagClass || ''}">${tpShape('M0 0 Q20 -4 44 4 Q28 9 48 18 Q20 16 0 18Z', 'madder', 'c', 2.6)}${star4(16, 9, 5, TP.weld[0])}</g>`);
  }
  return s;
}

/* ---------- page 35 ---------- */

