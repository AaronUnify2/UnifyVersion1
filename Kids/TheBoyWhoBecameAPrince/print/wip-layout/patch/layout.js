const TOP_BAR = 46;

// How a page is arranged:
//   held upright (a phone, an iPad, and every printed page): the picture on
//     top, then the words, then the second picture (stackLayout);
//   a tablet held sideways: the picture and the second picture side by side,
//     and the words in a band across the foot of the page (sidewaysLayout);
//   a phone held sideways, where that is too cramped: the picture on the
//     left, the words and the second picture beside it (spreadLayout).

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

// Picture on top, words (and the second picture) underneath.
// aw × ah is the room for the whole page, border and all.
function stackLayout(aw, ah) {
  const B = Math.round(clamp(Math.min(aw, ah) * .055, 20, 60));
  const inR = B * .92, pad = B * .3;
  let picw = aw - 2 * inR - 2 * pad;
  let fs, pich;
  for (let i = 0; i < 80; i++) {
    pich = picw / 1.5;
    fs = clamp(picw * .058, 17, 30);
    if (pich + fs * 5.2 + 2 * inR + 2 * pad <= ah) break;
    picw *= .97;
  }
  const stack = {
    mode: 'stack', B, inR, pad, fs, picw, pich,
    pw: picw + 2 * inR + 2 * pad, ph: ah
  };
  stack.picx = inR + pad; stack.picy = inR + pad;
  stack.wx = inR + pad + B * .6; stack.wy = stack.picy + pich + pad * .5;
  stack.ww = stack.pw - stack.wx - (inR + pad + B * 2.4); stack.wh = stack.ph - inR - stack.wy - pad;
  return stack;
}

// Picture on the left, words (and the second picture) on the right, like an
// open book. aw × ah is the room for the whole page, border and all.
function spreadLayout(aw, ah) {
  const B = Math.round(clamp(Math.min(aw, ah) * .055, 20, 60));
  const inR = B * .92, pad = B * .3;
  let spich = ah - 2 * inR - 2 * pad, spicw = spich * 1.5;
  let sfs = clamp(spich * .055, 17, 34);
  let textW = clamp(spicw * .34, sfs * 9.5, sfs * 14);
  let spw = spicw + textW + 2 * inR + 3 * pad;
  if (spw > aw) {
    const k = (aw - 2 * inR - 3 * pad) / (spicw + textW);
    spicw *= k; spich *= k; textW *= k;
    sfs = clamp(spich * .055, 17, 34);
    spw = spicw + textW + 2 * inR + 3 * pad;
  }
  const spread = {
    mode: 'spread', B, inR, pad, fs: sfs, picw: spicw, pich: spich,
    pw: spw, ph: ah
  };
  const extra = Math.max(0, ah - (spich + 2 * inR + 2 * pad));
  spread.picx = inR + pad; spread.picy = inR + pad + extra * .3;
  spread.wx = spread.picx + spicw + pad * 1.6; spread.wy = spread.picy;
  spread.ww = textW - pad * .6;
  // keep the words clear of Boots, who sits in the bottom margin
  spread.wh = Math.min(spich, spread.ph - inR - B * 2.75 - spread.wy);
  return spread;
}

// A tablet held sideways. W × H is the screen under the top bar.
// The picture and the second picture share the top of the page, the picture
// taking three fifths of the width; the words run in a band underneath,
// centred, clear of Boots in his corner. The band has room for three lines
// at full size, so even the longest page keeps its words big.
// A page with no second picture (a cover, a season page and a few others)
// is laid out as an open book instead, with a bigger picture and the words
// beside it, inside the same border: that arrangement is L.open.
// Gives null when the screen is too short for this (a phone on its side).
function sidewaysLayout(W, H) {
  const gap = clamp(Math.min(W, H) * .012, 4, 14);
  const ph = H - 2 * gap;
  const B = Math.round(clamp(ph * .055, 20, 60));
  const inR = B * .92, pad = B * .3, ix = inR + pad;
  const ih = ph - 2 * ix;
  if (ih < 330) return null;
  const fs = clamp(ih * .046, 17, 32);
  const gut = pad * 1.8;                       // between the two pictures
  const band = fs * 1.38 * 3 + pad;            // three lines of words
  let iw = W - 2 * gap - 2 * ix;
  let picw = (iw - gut) * .6, pich = picw / 1.5;
  if (pich > ih - band - pad) { pich = ih - band - pad; picw = pich * 1.5; }
  // The second picture (600 × 500) fills the rest of the width, but stays a
  // little shorter than the picture, leaving room under it for paw prints.
  let vw = Math.min(iw - picw - gut, (pich - B * 1.2) * 1.2);
  // On a very wide screen the page is only as wide as the two pictures.
  iw = Math.min(iw, picw + gut + vw);
  const pw = iw + 2 * ix;
  const vh = vw * 5 / 6;
  const L = { mode: 'side', B, inR, pad, fs, pw, ph, picx: ix, picy: ix, picw, pich };
  L.vx = pw - ix - vw; L.vy = ix + (pich - vh) / 2; L.vw = vw; L.vh = vh;
  // the band of words, centred under both pictures and clear of Boots
  const bootsLeft = pw - inR - B * 2.9;
  L.wx = pw - bootsLeft + pad; L.ww = bootsLeft - pad - L.wx;
  L.wy = ix + pich + pad; L.wh = ph - ix - L.wy;

  // No second picture: the open book, as wide a picture as leaves a column
  // for the words, the words kept clear of Boots.
  let oh = ih, ow = oh * 1.5, col = clamp(ow * .34, fs * 9.5, fs * 14);
  if (ow + gut + col > iw) {
    const k = (iw - gut) / (ow + col);
    ow *= k; oh *= k; col *= k;
  }
  const opicy = ix + (ih - oh) * .3;
  L.open = {
    picx: ix, picy: opicy, picw: ow, pich: oh, vw: 0,
    wx: ix + ow + gut, wy: opicy, ww: iw - ow - gut,
    wh: Math.min(oh, ph - inR - B * 2.75 - opicy)
  };
  return L;
}

function computeLayout() {
  const W = window.innerWidth, H = window.innerHeight - TOP_BAR;
  const gap = clamp(Math.min(W, H) * .02, 6, 22);
  const aw = W - 2 * gap, ah = H - 2 * gap;
  const stack = stackLayout(aw, ah), spread = spreadLayout(aw, ah);
  const textW = spread.ww + spread.pad * .6;
  // Wide screens get the open-book spread, unless it makes the picture
  // clearly smaller; a tablet on its side gets the sideways layout instead.
  let L = (spread.picw * spread.pich > stack.picw * stack.pich * .8 && textW >= spread.fs * 8) ? spread : stack;
  if (L === spread) L = sidewaysLayout(W, H) || spread;
  L.left = (W - L.pw) / 2; L.top = (H - L.ph) / 2;
  return L;
}

// Boots's paw prints, on the pages where he has gone on ahead: from his
// corner to the bottom of the picture. With the words across the foot of
// the page, they go up the margin first, then along under the second picture.
function bootsPrints(L) {
  const B = L.B, size = B * .32;
  const x0 = L.pw - L.inR - B * .4, y0 = L.ph - L.inR - B * .3;
  const x2 = L.picx + L.picw - B * .5;
  if (!L.vw) return `<g class="pawprints">${pawPrints(x0, y0, x2, L.picy + L.pich - B * .25, 6, size)}</g>`;
  const y1 = (L.vy + L.vh + L.wy) / 2;
  const legs = [[x0, y0, x0 - B * .2, y1], [x0 - B * .2, y1, x2, y1]];
  const total = legs.reduce((s, [a, b, c, d]) => s + Math.hypot(c - a, d - b), 0);
  const n = Math.max(4, Math.round(total / (B * 2.4)) + 1);
  let s = '', leg = 0, done = 0;
  for (let i = 0; i < n; i++) {
    // the place i/(n-1) of the way along, on the leg it falls in
    let at = total * i / (n - 1);
    let [a, b, c, d] = legs[leg], len = Math.hypot(c - a, d - b);
    while (at > done + len + .01 && leg < legs.length - 1) { done += len; [a, b, c, d] = legs[++leg]; len = Math.hypot(c - a, d - b); }
    const t = (at - done) / len, ux = (c - a) / len, uy = (d - b) / len;
    const side = i % 2 ? 1 : -1, ang = Math.atan2(uy, ux) * 180 / Math.PI + 90;
    const x = a + (c - a) * t - uy * side * size * .7, y = b + (d - b) * t + ux * side * size * .7;
    s += g(`translate(${f(x)},${f(y)}) rotate(${f(ang)}) scale(${f(size / 10)})`,
      ell(0, 2, 4, 3.4, '#a0612e', 0, 'none') + circ(-4.2, -3.2, 1.7, '#a0612e', 0, 'none') + circ(-1.4, -5.2, 1.7, '#a0612e', 0, 'none') +
      circ(1.6, -5.2, 1.7, '#a0612e', 0, 'none') + circ(4.3, -3.2, 1.7, '#a0612e', 0, 'none'), { opacity: .75 });
  }
  return `<g class="pawprints">${s}</g>`;
}

