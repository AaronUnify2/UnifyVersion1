/* =====================================================================
   PART SIX'S OWN BORDER · the mountain coming back to life. The vine
   carries wildflowers (poppy, cornflower, buttercup, clover) and little
   saplings, and the corner bosses show the green mountain with a young
   tree on top. Pages about the mountain use the theme 'mountain'; others
   use the book's usual themes (see THEMES in Part Three).
   The build sends any vine charm or corner boss named here to these
   functions instead of Part Three's: BORDER_CHARMS[kind](k, sz) draws one
   charm centred on (0, 0), and BORDER_BOSSES[kind](x, y, B, i) one boss.
   ===================================================================== */

THEMES.mountain = { paper: '#eef0d4', back: '#17261a', orn: 'meadow6', boss: 'mountain6' };

// One wildflower for the vine: poppy, cornflower, buttercup or clover.
function wildflower6(kind, sz) {
  let s = '';
  if (kind === 0) {
    // a poppy: four round red petals and a dark middle
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      s += circ(Math.cos(a) * sz * .32, Math.sin(a) * sz * .32, sz * .38, '#d2352b', .9);
    }
    return s + circ(0, 0, sz * .2, '#2a1f1a', 0, 'none');
  }
  if (kind === 1) {
    // a cornflower: a ring of blue, ragged-tipped rays
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      s += g(`rotate(${f(a * 180 / Math.PI)})`, pth(`M0 0 L${f(sz * .2)} ${f(-sz * .62)} L${f(sz * .06)} ${f(-sz * .52)} L0 ${f(-sz * .7)} L${f(-sz * .06)} ${f(-sz * .52)} L${f(-sz * .2)} ${f(-sz * .62)}Z`, '#3f6fc6', .7));
    }
    return s + circ(0, 0, sz * .16, '#2a3f7a', 0, 'none');
  }
  if (kind === 2) {
    // a buttercup: five shiny yellow petals
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2 - Math.PI / 2;
      s += circ(Math.cos(a) * sz * .3, Math.sin(a) * sz * .3, sz * .3, '#f3d23a', .8);
    }
    return s + circ(0, 0, sz * .16, '#d99a1e', 0, 'none') + circ(-sz * .3, -sz * .42, sz * .07, 'rgba(255,255,255,.8)', 0, 'none');
  }
  // clover: a round pink head of little florets
  s += ell(0, 0, sz * .42, sz * .48, '#d77aa6', .9);
  for (const [x, y] of [[-.18, -.2], [.16, -.24], [0, .02], [-.2, .18], [.2, .14]]) s += circ(x * sz, y * sz, sz * .1, '#f2b6cf', 0, 'none');
  return s;
}

// A sapling for the vine: a thin stem and three leaves.
function vineSapling6(sz) {
  let s = ln(0, sz * .8, 0, -sz * .3, '#7a5230', Math.max(1, sz * .1));
  for (const [x, y, a] of [[0, -sz * .55, 0], [-sz * .3, -sz * .2, -50], [sz * .3, -sz * .05, 50]]) {
    s += g(`translate(${f(x)},${f(y)}) rotate(${a})`, ell(0, 0, sz * .2, sz * .34, '#6fa83f', .8, '#2f4a1e'));
  }
  return s;
}

// The green mountain with a young tree on top, in a gold ring.
function mountainBoss6(x, y, B, i) {
  const r = B * .27;
  let s = circ(x, y, r, GOLD, 1.2) + circ(x, y, r * .8, '#cfe6ee', 1);
  s += pth(`M${f(x - r * .7)} ${f(y + r * .36)} L${f(x - r * .14)} ${f(y - r * .3)} L${f(x + r * .06)} ${f(y - r * .1)} L${f(x + r * .26)} ${f(y - r * .26)} L${f(x + r * .7)} ${f(y + r * .36)}Z`, '#5f9a3a', 1);
  s += pth(`M${f(x - r * .66)} ${f(y + r * .36)} A${f(r * .8)} ${f(r * .8)} 0 0 0 ${f(x + r * .66)} ${f(y + r * .36)}Z`, '#4a7d2e', 1);
  s += ln(x - r * .14, y - r * .28, x - r * .14, y - r * .5, '#7a5230', Math.max(1, B * .02));
  return s + circ(x - r * .14, y - r * .56, r * .14, '#6fa83f', .8, '#2f4a1e');
}

const BORDER_CHARMS = {
  meadow6(k, sz) { return k % 2 ? vineSapling6(sz * 1.1) : wildflower6((k >> 1) % 4, sz); }
};
const BORDER_BOSSES = {
  mountain6: mountainBoss6
};
