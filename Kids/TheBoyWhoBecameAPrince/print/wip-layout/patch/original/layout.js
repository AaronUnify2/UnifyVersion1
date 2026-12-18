const TOP_BAR = 46;

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function computeLayout() {
  const W = window.innerWidth, H = window.innerHeight - TOP_BAR;
  const gap = clamp(Math.min(W, H) * .02, 6, 22);
  const aw = W - 2 * gap, ah = H - 2 * gap;
  const B = Math.round(clamp(Math.min(aw, ah) * .055, 20, 60));
  const inR = B * .92, pad = B * .3;

  // Stacked: picture on top, words (and the second picture) underneath.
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

  // Spread: picture on the left, words on the right.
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

  // Prefer the open-book spread unless it makes the picture clearly smaller:
  // it leaves room beside the words for the second picture.
  const L = (spread.picw * spread.pich > stack.picw * stack.pich * .8 && textW >= sfs * 8) ? spread : stack;
  L.left = (W - L.pw) / 2; L.top = (H - L.ph) / 2;
  return L;
}

