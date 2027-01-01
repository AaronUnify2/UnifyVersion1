/* =====================================================================
   A TURNIP
   Part Four's turnip, exactly as it is there (part-4-build/src/31-turnips.js):
   the order “Hungry? Just take it!” in 56-orders.js is drawn with it.
   ===================================================================== */

const TURNIP_P = '#9c4f92', TURNIP_W = '#f8f2e4';
// One turnip leaf, its foot at 0,0, growing straight up, about 56 long.
function turnipLeaf(col, rib = '#dfe8b8') {
  return pth('M-1.6 0 C-3 -8 -3 -14 -3 -18 C-8 -17 -11 -21 -9 -25 C-15 -27 -16 -35 -11 -38 C-13 -46 -6 -55 0 -58 C6 -55 13 -46 11 -38 C16 -35 15 -27 9 -25 C11 -21 8 -17 3 -18 C3 -14 3 -8 1.6 0Z', col, 1.8) + pth('M0 -2 C1 -20 0 -36 0 -50 M0 -28 l-6 -5 M0 -28 l6 -5 M0 -38 l-6 -5 M0 -38 l6 -5', 'none', 1.3, rib);
}
const LEAF_G = ['#4f8a3c', '#62a046', '#78b254', '#57923f', '#6ca84c'];
// A turnip pulled out of the ground. Its crown at 0,0, its root hanging down
// about 50; o.limp: the leaves flop over to the sides, as when it is carried.
function turnip(o = {}) {
  let s = '';
  for (const [a, k, c] of o.limp ? [[-96, .8, 3], [88, .86, 0], [-58, .9, 1], [52, .92, 2], [-14, .8, 4]] : [[-44, .84, 3], [42, .86, 0], [-20, 1, 1], [20, .98, 2], [0, 1.06, 4]]) s += g(`rotate(${a}) scale(${k})`, turnipLeaf(LEAF_G[c]));
  s += pth('M0 -1 C16 -3 26 8 23 22 C20 34 8 38 3 46 C1 51 -2 56 -4 60 C-3 52 -3 49 -5 45 C-10 37 -21 34 -23 21 C-25 8 -16 -3 0 -1Z', TURNIP_W, 2.4);
  s += pth('M0 -1 C16 -3 26 8 23.6 20 C18 23 14 18 9 22 C4 25 0 19 -5 22 C-11 25 -16 19 -23.4 19 C-25 8 -16 -3 0 -1Z', TURNIP_P, 0, 'none') + pth('M-15 6 C-12 2 -8 1 -4 1', 'none', 2.4, 'rgba(255,255,255,.6)', { 'stroke-linecap': 'round' });
  s += pth('M0 -1 C16 -3 26 8 23 22 C20 34 8 38 3 46 C1 51 -2 56 -4 60 C-3 52 -3 49 -5 45 C-10 37 -21 34 -23 21 C-25 8 -16 -3 0 -1Z', 'none', 2.4) + pth('M-8 34 q7 3 13 -1 M2 44 q-4 2 -6 0', 'none', 1.2, '#b9a98e');
  return s;
}
