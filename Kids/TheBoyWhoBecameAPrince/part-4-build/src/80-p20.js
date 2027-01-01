/* ---------- page 20: two more clues ----------
   The picture is page 20's as it was (pClue4). Now Boots counts to five: one,
   two, three, for the big round pictures, whose frames shine as he says them;
   then two small ones pop up at his side, from Part Three again. Four: the long
   purple sleeve that took the hanging carp (page 22), and out from behind the
   mill comes who it was. Five: somebody very large, queueing in a flowery
   tablecloth (page 24), and up goes the tablecloth. Then both are gone again. */
const SMALL_R_Q4N20 = 112;
function smallClueQ4N20(n, cx, cy, inner) {
  const R = SMALL_R_Q4N20;
  return g(`translate(${cx},${cy})`, `<g class="smallQ4N20 s${n}">${circ(4, 7, R + 10, 'rgba(20,12,8,.4)', 0, 'none')}<clipPath id="small${n}Q4N20"><circle cx="0" cy="0" r="${R}"/></clipPath><g clip-path="url(#small${n}Q4N20)">${inner}</g>${circ(0, 0, R + 4, 'none', 9, GOLD)}${circ(0, 0, R + 9, 'none', 2.2, INK)}${circ(0, 0, R - .6, 'none', 2, INK)}</g>`);
}
// Four: the corner of the mill, the sleeve and the fish; and then all of him,
// leaning out with it.
OGRE_ARMS.fishQ4N20 = [[246, -440], [170, -556], 'fist'];
function sleeveClueQ4N20() {
  let s = rct(-130, -130, 260, 260, '#a9cdea', 0, 'none') + cloud(56, -84, 60) + pth('M-130 44 C-60 34 60 40 130 32 L130 130 L-130 130Z', '#8fbb58', 2, '#5f8440');
  // the fish, hanging by his nose from 0,0
  const q = { x: 0, y: 0, k: .42, dir: 1, pitch: 90, mouth: 'shut', eye: 'wide', look: [.4, -.5], bend: .12 }, off = carpPointN20(q);
  const him = ogre({ arms: { L: 'chest', R: 'fishQ4N20' }, eyes: 'side', look: -1, mouth: 'boast' });
  s += `<g class="himsQ4N20">${g('translate(-6,216) scale(.46)', fineLines(him, 1.3))}</g>`;
  s += `<g class="fishQ4N20">${carpAtN20(Object.assign(q, { x: -off[0], y: -off[1] }))}</g>`;
  // the sleeve by itself, coming round the corner
  const a = sleeveN22([0, 0], [420, 150], 0);
  s += `<g class="sleeveQ4N20">${g('translate(22,-62) scale(-.34,.34)', a.upper + a.fore)}</g>`;
  // the mill's corner goes in front of him
  s += rct(-140, -140, 84, 290, '#b08253', 2.4, SEPIA);
  for (let x = -126; x < -66; x += 15) s += ln(x, -140, x, 148, SEPIA, 1.1, { opacity: .5 });
  return s + timber(-68, -140, 13, 290) + peg(-61, -52) + peg(-61, 56);
}
// Five: the square, and the bundle; and up comes the cloth.
OGRE_ARMS.basketQ4N20 = [[240, -286], [66, -290], 'fist'];
function clothClueQ4N20() {
  let s = rct(-130, -130, 260, 260, '#a9cdea', 0, 'none') + townhouse(-132, 40, 70, 112, '#9c5b46') + townhouse(64, 40, 74, 120, '#c9634a') + pth('M-130 34 L130 34 L130 130 L-130 130Z', '#d6c49c', 2, SEPIA);
  const bits = bundleN24(), at = 'translate(0,100) scale(.6)';
  const him = ogre({ arms: { L: 'basketQ4N20', R: 'hip' }, eyes: 'wide', mouth: 'small' });
  s += `<g class="whoseQ4N20">${g('translate(0,186) scale(.44)', fineLines(him, 1.3) + g('translate(-66,-214) scale(1.9)', pth('M-20 0 C-18 -34 18 -34 20 0', 'none', 4.4, INK) + pth('M-20 0 C-18 -34 18 -34 20 0', 'none', 2.2, '#c49a62') + pth('M-22 0 L22 0 L16 26 L-16 26Z', '#c49a62', 2) + pth('M-20 9 L20 9 M-18 18 L18 18', 'none', 1.3, '#7a5630')))}</g>`;
  s += `<g class="clothQ4N20">${g(at, fineLines(bits, 1.2))}</g>`;
  return s;
}
function pageQ4N20() {
  let s = pClue4();
  // a shine round each big picture as its number is said
  s += '<g class="cluesQ4N20" style="pointer-events:none">';
  for (const [n, x, y] of [[1, 200, 200], [2, 1000, 200], [3, 1000, 602]]) s += `<g class="shineQ4N20 n${n}">${circ(x, y, R_Clue4 + 5, 'none', 26, '#fff0a8', { opacity: .75 }) + circ(x, y, R_Clue4 + 5, 'none', 10, '#fffbe0')}</g>`;
  s += `${smallClueQ4N20(4, 446, 646, sleeveClueQ4N20())}${smallClueQ4N20(5, 690, 646, clothClueQ4N20())}</g>`;
  // easier for a small finger to hit: all of him, gaps too
  s = s.replace('<g data-tap="countClue4" data-px="200" data-py="480">', '<g data-tap="countClue4" data-px="200" data-py="480">' + rct(40, 470, 260, 330, 'transparent', 0, 'none'));
  // the two extra claws, for four and five
  const claw = (n, x, y, a) => g(`translate(${x},${y}) rotate(${a})`, `<g class="moreQ4N20 m${n}">${pth('M-3.6 4 C-4 -6 -2 -12 1 -17 C4 -11 4 -4 3.6 4Z', '#fffdf4', 1.6)}</g>`);
  return s.replace(/(<g transform="translate\(-54,-114\) rotate\(-24\)"><g class="clawClue4 c1">)/, claw(4, -57, -109, -54) + claw(5, -35, -109, 54) + '$1');
}
function tapCountQ4N20(c) {
  const all = c.pg.querySelector('.cluesQ4N20');
  if (c.el.classList.contains('tallyQ4N20')) return;
  c.once(c.el, 'tallyQ4N20', 7300);
  c.once(all, 'goQ4N20', 7300);
  if (reduceMotion.matches) { c.pop(220, 470, 'five!', 50, 0); return; }
  for (const [x, y, word, size, at] of [[96, 462, 'one…', 44, 350], [196, 446, 'two…', 44, 950], [318, 462, 'three…', 46, 1550], [110, 456, 'four…', 50, 2350], [330, 456, 'FIVE!', 66, 4100]]) c.pop(x, y, word, size, at);
  c.pop(446, 540, 'oh!', 40, 3400);
  c.pop(690, 540, 'oops.', 40, 5100);
}
const TAPS_Q4N20 = Object.assign({}, TAPS_Clue4, { countClue4: tapCountQ4N20 });
