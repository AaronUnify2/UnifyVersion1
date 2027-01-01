/* =====================================================================
   THE TURNIP FARM, continued: pages 5 and 6, and the balance
   ===================================================================== */

/* ---------- page 5 ---------- */

// Both hands clapped to a bare head. person() draws the head over the hands,
// so headHands4 puts them back on top, fingers and all.
EXTRA_POSES.clap4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .13, sy - H * .05], [side * r * .86, headCY - r * .62]];
function headHands4(sp) {
  const r = sp.headR, w = sp.H * .06; let s = '';
  for (const side of [-1, 1]) {
    const [e, h] = armAt(sp, 'clap4', side), t = .7, X = e[0] + (h[0] - e[0]) * t, Y = e[1] + (h[1] - e[1]) * t;
    s += limb(`M${f(X)} ${f(Y)} L${f(h[0] + side * 2)} ${f(h[1] + 3)}`, w, sp.shirt);
    for (const [a, l] of [[-.1, .52], [.22, .56], [.54, .5]]) s += limb(`M${f(h[0])} ${f(h[1])} L${f(h[0] - side * r * l * Math.cos(a))} ${f(h[1] - r * l * Math.sin(a) - r * .12)}`, r * .17, sp.skin);
    s += circ(h[0], h[1], Math.max(w * .62, r * .3), sp.skin, 2.2) + circ(h[0] - side * r * .1, h[1] - r * .05, r * .2, sp.skin, 0, 'none');
  }
  return s;
}
// A jaw dropping (jaw: how far), for either robber.
function jawed4(sp) {
  return Object.assign({}, sp, { more: (cx, cy, r, e = {}) => (e.jaw ? ell(cx, cy + r * (.44 + .2 * e.jaw), r * .19, r * .25 * e.jaw, '#6e2420', 2) + ell(cx, cy + r * (.44 + .34 * e.jaw), r * .11, r * .07, '#d9776c', 0, 'none') : '') + (sp.more ? sp.more(cx, cy, r, e) : '') });
}
const TALL_JAW = jawed4(ROBBER_TALL_BARE), SHORT_JAW = jawed4(ROBBER_SHORT_BARE);
// The prince with the wind in his cape: the cape in its own group, so that
// it can ripple when it is tapped.
function windyCape4(G) {
  const top = G.shY - G.H * .01, w0 = G.shW * 1.02, end = -G.H * .05;
  const d = `M${f(w0)} ${f(top)} C${f(w0 * 1.5)} ${f(top + G.H * .3)} ${f(G.shW * 1.9)} ${f(end - G.H * .2)} ${f(G.shW * 1.7)} ${f(end)} Q${f(G.shW * .4)} ${f(end + G.H * .04)} ${f(-G.shW * .8)} ${f(end - G.H * .02)} C${f(-G.shW * 2)} ${f(end - G.H * .06)} ${f(-G.shW * 2.7)} ${f(end - G.H * .02)} ${f(-G.shW * 3.7)} ${f(end - G.H * .2)} C${f(-G.shW * 2.9)} ${f(end - G.H * .3)} ${f(-G.shW * 2.2)} ${f(top + G.H * .3)} ${f(-w0)} ${f(top)}Z`;
  return pth(d, '#a3243a', 2.5) + pth(`M${f(G.shW * 1.66)} ${f(end - 3)} Q${f(G.shW * .4)} ${f(end + G.H * .03)} ${f(-G.shW * .8)} ${f(end - G.H * .032)} C${f(-G.shW * 2)} ${f(end - G.H * .072)} ${f(-G.shW * 2.7)} ${f(end - G.H * .032)} ${f(-G.shW * 3.6)} ${f(end - G.H * .2)}`, 'none', 4, GOLD) +
    pth(`M${f(-w0 * 1.2)} ${f(top + G.H * .16)} C${f(-G.shW * 1.7)} ${f(end - G.H * .4)} ${f(-G.shW * 2)} ${f(end - G.H * .22)} ${f(-G.shW * 2.6)} ${f(end - G.H * .13)} M${f(-w0 * .9)} ${f(top + G.H * .3)} C${f(-G.shW * 1.1)} ${f(end - G.H * .3)} ${f(-G.shW * 1.3)} ${f(end - G.H * .2)} ${f(-G.shW * 1.5)} ${f(end - G.H * .08)}`, 'none', 1.6, '#7a1a2a');
}
// A hand laid on the shoulder of someone shorter.
EXTRA_POSES.shoulder4 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .13], [sx + side * H * .165, sy + H * .155]];

/* ---------- page 6 ---------- */

// An arm held straight out to shake hands; its forearm is drawn separately
// (shakingArm4), so that the handshake can be pumped up and down.
EXTRA_POSES.shake4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .11], [sx + side * H * .28, sy + H * .085]];
// Both arms out and down, a hand on each person's shoulder: the same shape
// as a balance, with the prince as the post in the middle.
EXTRA_POSES.between4 = ({ sx, sy, side, H }) => [[sx + side * H * .115, sy + H * .1], [sx + side * H * .2, sy + H * .235]];
// A hot supper: a bowl of soup, steaming, with a spoon in it. Its foot at 0,0.
function soupBowl4(o = {}) {
  let s = o.steam === false ? '' : pth('M-12 -34 q-7 -9 0 -18 q7 -9 0 -18 M4 -36 q-7 -10 0 -20 q7 -10 0 -20 M20 -34 q-7 -9 0 -18 q7 -9 0 -18', 'none', 3.4, o.steamCol || 'rgba(255,252,244,.9)', { class: 'steam46' });
  s += ln(14, -26, 32, -48, INK, 6) + ln(14, -26, 32, -48, '#b98a55', 3.4);
  return s + pth('M-30 -26 C-28 -4 -14 0 0 0 C14 0 28 -4 30 -26Z', '#c8632f', 2.2) + ell(0, -26, 30, 8, '#e8a24a', 2.2) + circ(-10, -27, 4, '#f2c56a', 1) + circ(4, -24, 3.4, TURNIP_P, 1) + pth('M-16 -10 q16 6 32 0', 'none', 2, '#f2d8a8');
}
// A round loaf, its foot at 0,0.
function loaf4() {
  return pth('M-28 0 C-34 -26 -16 -34 0 -34 C16 -34 34 -26 28 0 Q0 6 -28 0Z', '#d9984a', 2.2) + pth('M-14 -28 l7 10 M0 -31 l6 11 M13 -28 l5 9', 'none', 2.2, '#8e5a22');
}
// A lantern held up high, to light the way.
EXTRA_POSES.aloft4 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .03], [sx + side * H * .15, sy - H * .11]];
EXTRA_POSES.hold4 = ({ sx, sy, side, H }) => [[sx + side * H * .13, sy + H * .14], [sx + side * H * .1, sy + H * .2]];

/* ---------- the balance ---------- */
