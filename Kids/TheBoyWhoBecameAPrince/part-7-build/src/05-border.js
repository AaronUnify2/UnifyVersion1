/* =====================================================================
   PART SEVEN'S OWN BORDER · happily ever after. The vine carries pink
   roses, pairs of gold wedding rings and little story books, and the
   corner bosses hold the two rings. Pages about the wedding and the end
   use the theme 'ever'; others use the book's usual themes (see THEMES in
   Part Three).
   The build sends any vine charm or corner boss named here to these
   functions instead of Part Three's: BORDER_CHARMS[kind](k, sz) draws one
   charm centred on (0, 0), and BORDER_BOSSES[kind](x, y, B, i) one boss.
   ===================================================================== */

THEMES.ever = { paper: '#f6e6d2', back: '#2a1626', orn: 'ever7', boss: 'rings7' };

// A pink rose, seen from above, with one leaf.
function vineRose7(sz) {
  let s = g('rotate(30)', ell(sz * .52, 0, sz * .3, sz * .14, '#5f9a3a', .8, '#2f4a1e'));
  s += circ(0, 0, sz * .5, '#e58aa6', .9);
  s += pth(`M${f(-sz * .3)} ${f(sz * .1)} C${f(-sz * .32)} ${f(-sz * .28)} ${f(sz * .28)} ${f(-sz * .32)} ${f(sz * .26)} ${f(sz * .04)} C${f(sz * .24)} ${f(sz * .26)} ${f(-sz * .12)} ${f(sz * .26)} ${f(-sz * .1)} ${f(0)} C${f(-sz * .08)} ${f(-sz * .14)} ${f(sz * .1)} ${f(-sz * .12)} ${f(sz * .08)} ${f(sz * .02)}`, 'none', .9, '#a8395e');
  return s;
}

// Two gold rings, linked.
function rings7(sz, sw = .9) {
  return circ(-sz * .2, 0, sz * .34, 'none', Math.max(1.6, sz * .16), INK) + circ(-sz * .2, 0, sz * .34, 'none', Math.max(1, sz * .09), GOLD) +
    circ(sz * .2, 0, sz * .34, 'none', Math.max(1.6, sz * .16), INK) + circ(sz * .2, 0, sz * .34, 'none', Math.max(1, sz * .09), GOLD) +
    circ(-sz * .3, -sz * .22, sz * .05, 'rgba(255,255,255,.85)', 0, 'none');
}

// A little closed story book, in one of three colours.
function vineBook7(k, sz) {
  const cols = ['#9e2b2f', '#2b4a8b', '#4f7d3a'];
  return rct(-sz * .4, -sz * .3, sz * .8, sz * .6, cols[k % 3], .9, INK, { rx: 1 }) + rct(sz * .3, -sz * .24, sz * .08, sz * .48, '#f4ecd6', 0, 'none') +
    rct(-sz * .2, -sz * .08, sz * .3, sz * .1, GOLD, 0, 'none');
}

// The corner boss: the two rings on deep rose red.
function ringsBoss7(x, y, B, i) {
  const r = B * .27;
  return circ(x, y, r, GOLD, 1.2) + circ(x, y, r * .8, '#7c2342', 1) + g(`translate(${f(x)},${f(y)})`, rings7(r * 1.1));
}

const BORDER_CHARMS = {
  ever7(k, sz) { return k % 2 ? vineRose7(sz) : (k >> 1) % 2 ? vineBook7(k >> 2, sz) : rings7(sz); }
};
const BORDER_BOSSES = {
  rings7: ringsBoss7
};
