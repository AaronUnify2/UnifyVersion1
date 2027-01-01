/* =====================================================================
   THE ORDERS THE KING NEVER GAVE
   Three notices are nailed up along the north road. Each begins “The king
   said:” and shows, in a picture, what to do. The king said no such thing:
   the ogre wrote them, and where the king's own seal should be he banged
   down a jam tart. The king's real seal is neat red wax with a crown and a
   book on it (Part Two, page 11). This one is jam, with a crown and a PIE.
   Nobody mentions it until the king lays all three side by side.

   orderO4(kind)  a notice, its middle at 0,0: 240 wide and 320 tall.
                  kind: 'steal' | 'coin' | 'trees'; o.seal false: not
                  stamped yet; o.licked: the seal has been licked nearly off
   jamSealO4(k)   the jam tart's mark by itself, about 44 across its middle
   waxSealO4(k)   the king's real seal, the same size
   ===================================================================== */

const JAM_O4 = '#a3203f', JAM_DARK_O4 = '#6f1029', JAM_LIGHT_O4 = '#d9546c', CRUST_O4 = '#e0b066';

// A small crown in one colour, its foot in the middle at 0,0, w wide.
const sealCrownO4 = (w, col) => pth(`M${-w / 2} 0 L${-w * .56} ${-w * .5} L${-w * .24} ${-w * .24} L0 ${-w * .66} L${w * .24} ${-w * .24} L${w * .56} ${-w * .5} L${w / 2} 0Z`, col, 1.4, col) +
  [[-.56, -.56], [0, -.72], [.56, -.56]].map(([x, y]) => circ(w * x, w * y, w * .075, col, 0, 'none')).join('');

// The mark of a jam tart: a splat with drips, the crimped edge of the tart
// pressed into it, a few crumbs and pips, and in the middle a crown and a pie.
function jamSealO4(k = 1, o = {}) {
  let s = pth('M-42 -8 C-50 -24 -36 -30 -32 -33 C-34 -50 -16 -46 -11 -42 C-4 -54 12 -50 12 -42 C26 -50 36 -40 32 -31 C48 -30 50 -12 42 -6 C54 4 46 20 39 19 C42 34 30 42 23 35 C22 46 20 62 12 62 C5 62 6 46 3 41 C-6 52 -22 46 -21 36 C-38 40 -44 24 -38 17 C-52 14 -50 -2 -42 -8Z', JAM_O4, 2.2, JAM_DARK_O4);
  s += circ(-52, -30, 5, JAM_O4, 1.6, JAM_DARK_O4) + circ(55, 30, 6.5, JAM_O4, 1.6, JAM_DARK_O4) + circ(46, -44, 3.6, JAM_O4, 1.4, JAM_DARK_O4);
  // the tart's crimped edge
  let rim = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; rim += (i ? ' ' : 'M' + f(Math.cos(-Math.PI / 16) * 32) + ' ' + f(Math.sin(-Math.PI / 16) * 32) + ' ') + `A6.4 6.4 0 0 1 ${f(Math.cos(a + Math.PI / 16) * 32)} ${f(Math.sin(a + Math.PI / 16) * 32)}`; }
  s += pth(rim + 'Z', '#8a1532', 1.8, JAM_DARK_O4);
  if (!o.plain) {
    // a crown, and under it a pie with steam holes: not a book
    s += g('translate(0,-5)', sealCrownO4(27, '#ffd9a8'));
    s += pth('M-20 8 C-18 -2 18 -2 20 8 L15 21 L-15 21Z', '#ffd9a8', 1.2, JAM_DARK_O4) + pth('M-22 8 q4 6 8.8 0 q4.4 6 8.8 0 q4.4 6 8.8 0 q4.4 6 8.8 0 q4.4 6 8.8 0', 'none', 2.4, JAM_DARK_O4) + pth('M-7 3 l3 -3 M0 3 l3 -3 M7 3 l3 -3', 'none', 1.8, JAM_DARK_O4);
  }
  s += pth('M-33 -24 C-28 -33 -20 -36 -14 -36 M12 52 C14 48 14 45 14 42', 'none', 3.4, JAM_LIGHT_O4, { opacity: .8 });
  for (const [x, y] of [[36, 2], [-35, 8], [26, 29], [-26, 29], [24, -34]]) s += ell(x, y, 1.7, 1.1, '#f3c98a', 0, 'none');
  for (const [x, y, r] of [[40, 44, 3.4], [-46, 30, 2.8], [-8, 54, 2.4]]) s += circ(x, y, r, CRUST_O4, 1, '#9a6a2c');
  return k === 1 ? s : g(`scale(${k})`, s);
}
// What is left of it once a dog, or a cow, has had a lick.
const lickedSealO4 = () => pth('M-34 -22 C-20 -30 20 -26 36 -10 C26 4 -14 8 -34 -2Z', 'rgba(163,32,63,.22)', 0, 'none') + pth('M-30 -14 C-10 -20 16 -16 32 -6 M-28 -4 C-8 -8 8 -6 20 0', 'none', 3, 'rgba(163,32,63,.4)') + circ(30, 16, 3, JAM_O4, 1, JAM_DARK_O4);

// The king's own seal: wax, round and tidy, with a crown and an open book.
function waxSealO4(k = 1) {
  const C = '#ffe3b0';
  let s = pth('M-38 2 C-40 -24 -22 -40 2 -39 C26 -40 41 -22 39 1 C41 24 24 40 0 39 C-24 41 -39 24 -38 2Z', '#b8323a', 2.2, '#5f1418') + circ(0, 0, 31, '#9c2830', 1.8, '#5f1418') + pth('M-30 -20 C-22 -31 -10 -34 0 -34', 'none', 3.2, '#e07a7e', { opacity: .8 });
  s += g('translate(0,-4)', sealCrownO4(27, C));
  s += pth('M0 7 C-6 2 -14 2 -20 4 L-20 19 C-14 17 -6 17 0 21 C6 17 14 17 20 19 L20 4 C14 2 6 2 0 7Z', C, 1.2, '#5f1418') + pth('M0 7 L0 21 M-15 8 L-5 10 M-15 13 L-5 15 M15 8 L5 10 M15 13 L5 15', 'none', 1.5, '#5f1418');
  return k === 1 ? s : g(`scale(${k})`, s);
}

/* What each order says, as a picture anybody can read. Each is drawn about
   0,0 in a space 200 wide and 120 tall. */
// An arrow, short and fat, pointing right.
const fatArrowO4 = (x, y, w = 30) => pth(`M${x} ${y - 5} H${x + w - 14} V${y - 14} L${x + w} ${y} L${x + w - 14} ${y + 14} V${y + 5} H${x}Z`, '#8a5a2c', 1.4, SEPIA);
const ORDER_PICTURES_O4 = {
  // somebody hungry, and a turnip that is not theirs: help yourself
  steal: () => circ(-58, 0, 34, '#f0c9a4', 2.2) + circ(-69, -7, 3.6, INK, 0, 'none') + circ(-47, -7, 3.6, INK, 0, 'none') + pth('M-70 16 Q-58 5 -46 16', 'none', 3) + pth('M-77 -17 L-64 -14 M-39 -17 L-52 -14', 'none', 2.6) + pth('M-53 16 q6 6 2 13 q-6 4 -8 -3Z', '#e8858a', 1.4) +
    fatArrowO4(-16, 2, 34) + g('translate(60,6) scale(.56)', turnip()),
  // a whole pile of boards, for one coin
  coin: () => [0, 1, 2, 3].map(r => [0, 1, 2].map(i => rct(-94 + r * 7 + i * (30 - r * 1.6), 28 - r * 15, 28, 13, ['#d9ae6c', '#cf9f5a', '#e2bb7e'][(r + i) % 3], 1.8) + pth(`M${-90 + r * 7 + i * 29} ${33 - r * 15} h14`, 'none', 1.1, '#9a7038')).join('')).join('') +
    fatArrowO4(8, 4, 34) + marketCoin(72, 4, 25, 'silver'),
  // every tree: chop, chop, chop
  trees: () => [-74, -26].map(x => rct(x - 9, 24, 18, 18, '#a8763f', 2) + ell(x, 24, 9, 3.6, '#ecd3a0', 1.6)).join('') +
    g('translate(28,42) rotate(24)', rct(-5, -22, 10, 22, '#8a5a30', 1.8) + pth('M-25 -18 L0 -54 L25 -18Z M-20 -40 L0 -74 L20 -40Z M-14 -62 L0 -90 L14 -62Z', '#3f7a4c', 2)) +
    g('translate(-4,16) rotate(-32)', rct(-3, -42, 6, 62, '#a8763f', 1.8) + pth('M2 -42 C14 -50 26 -48 30 -38 C26 -32 18 -24 2 -24Z', '#b9c0c6', 2)) + pth('M-94 43 H92', 'none', 2.2, '#8a6a42')
};
const ORDER_WORDS_O4 = { steal: 'Hungry? Just take it!', coin: 'A whole pile: 1 coin!', trees: 'Cut them ALL down!' };

// One notice. The paper is a little crooked, and so is the writing: the ogre
// is in a hurry for his pies.
function orderO4(kind, o = {}) {
  let s = pth('M-119 -157 C-60 -161 20 -154 118 -159 C121 -90 116 -20 120 40 C118 80 121 120 117 158 C60 155 -30 161 -118 157 C-121 90 -116 30 -120 -40Z', '#f6ead0', 2.6) + pth('M-108 -148 L-108 148 M108 -148 L108 148', 'none', 1, '#d8c294', { opacity: .6 });
  s += pth('M96 158 C104 146 110 142 118 140 L117 158Z', '#e2cf9f', 1.6);
  s += g('rotate(-2)', `<text x="0" y="-112" font-family="${HAND}" font-size="32" font-weight="bold" fill="${INK}" text-anchor="middle">The king said:</text>` + pth('M-96 -98 Q0 -106 98 -99', 'none', 2.4, SEPIA));
  s += g('translate(0,-38)', ORDER_PICTURES_O4[kind]());
  s += g('rotate(1.5)', `<text x="0" y="46" font-family="${HAND}" font-size="22.5" font-style="italic" font-weight="bold" fill="${INK}" text-anchor="middle">${ORDER_WORDS_O4[kind]}</text>`);
  if (o.seal !== false) s += g('translate(4,102) rotate(-8)', o.licked ? lickedSealO4() : jamSealO4(.92));
  return s;
}
// The nail it hangs from.
const nailO4 = () => circ(0, -146, 5.5, '#8a8f94', 1.8) + pth('M-2 -148 l3 -1', 'none', 1.4, '#e8edf0');
