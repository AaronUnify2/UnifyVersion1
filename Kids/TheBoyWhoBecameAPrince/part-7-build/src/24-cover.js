/* =====================================================================
   PART SEVEN: THE COVER
   The gold medallion with its crown, the same as on the other parts. In
   it, the top meadow at a summer sunset: the prince and the princess hand
   in hand among the wildflowers, the tall forest grown round them, the
   snowy peak above lit pink by the low sun, and Boots sitting with his
   back to them, very obviously not looking. On the left, a basket of
   little firs; on the right, a pile of books with the circlet on it.
   ===================================================================== */

// Where the medallion is, and how big: the same on every part's cover.
const P7_COVER = { cx: 600, cy: 440, R: 318 };
// Where the two of them stand, and Boots sits (feet, and how big).
const P7_COVER_HIM = { x: 508, y: 700, k: .8 };
const P7_COVER_HER = { x: 612, y: 700, k: .8 };
const P7_COVER_BOOTS = { x: 762, y: 694, k: 1.05 };

// The top meadow at sunset, for inside the medallion.
function p7CoverScene() {
  let s = sunsetSky7('skyC7', 270, 100, 660, 560);
  // the sun going down on the left, and clouds lit from below
  s += circ(366, 486, 230, 'url(#glowWarm)', 0, 'none') + circ(366, 486, 30, '#fff3c4', 0, 'none');
  s += sunsetCloud7(452, 328, 170) + sunsetCloud7(806, 250, 150) + sunsetCloud7(392, 236, 110);
  // the peak above the meadow, lit pink on its sunny side
  s += peak7(648, 486, 540, 344);
  // the tall forest all round the meadow: a far row right across, and
  // tall stands either side
  let wood = firStand7(270, 930, 512, 120, 7101, 2);
  wood += firStand7(250, 470, 560, 270, 7102) + firStand7(770, 950, 560, 270, 7103);
  s += sunset7(wood, .55);
  // the meadow, rising gently to the forest's edge
  s += sunset7(pth('M260 540 C400 512 520 520 600 516 C700 512 820 520 940 540 L940 780 L260 780Z', '#9cc068', 2.4, '#5f7a3a'), .35);
  s += sunset7(meadowFlowers7(280, 920, 530, 700, 120, 54, 7104), .2);
  // long shadows running away from the sun
  const H = P7_COVER_HIM, E = P7_COVER_HER, B = P7_COVER_BOOTS;
  for (const [x, y, w] of [[H.x, H.y, 120], [E.x, E.y, 116], [B.x, B.y, 70]]) s += ell(x + w * .6, y + 4, w, 9, 'rgba(70,50,60,.22)', 0, 'none');
  // the two of them, hand in hand, looking at each other
  s += g(`translate(${H.x},${H.y}) scale(${H.k})`, person(PRINCE, { arms: { L: 'down', R: 'clasp7' }, face: { eyes: 'open', look: 1, mouth: 'smile' } }));
  s += g(`translate(${E.x},${E.y}) scale(${E.k})`, princessLong7(PRINCESS, { arms: { L: 'clasp7', R: 'down' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  // Boots, with his back to them and his nose in the air
  s += `<g data-tap="bootsC7" data-px="${B.x}" data-py="${B.y - 120}">${rct(B.x - 50, B.y - 130, 110, 140, 'transparent', 0, 'none')}${g(`translate(${B.x},${B.y}) scale(${B.k})`, bootsBack7({ alt: true }))}</g>`;
  // flowers close in front
  s += sunset7(meadowFlowers7(300, 900, 712, 772, 34, 72, 7105), .1);
  return s;
}

// A sprig of lime: a curling stem with heart-shaped leaves, Part Six's
// lime leaf in its green. For the vines round the medallion.
function limeLeaf7(len) {
  return pth(`M0 0 C${f(-len * 1.1)} ${f(-len * .2)} ${f(-len * .9)} ${f(-len * 1.4)} 0 ${f(-len * 1.1)} C${f(len * .9)} ${f(-len * 1.4)} ${f(len * 1.1)} ${f(-len * .2)} 0 0Z`, '#7aaa48', 1.6, SEPIA) +
    ln(0, -len * .1, 0, -len * .9, '#5d8137', 1.2);
}

// The cover: the gold medallion with its crown, as on the other parts,
// with lime-leaf vines either side, a basket of little firs on the left and
// books with the circlet on the right. Tap Boots: his ears flick round and
// he says "hmph!", still not looking.
function p7Cover() {
  const { cx, cy, R } = P7_COVER;
  let s = '';
  for (const side of [-1, 1]) {
    const x0 = cx + side * (R + 20);
    s += pth(`M${x0} ${cy} C${x0 + side * 90} ${cy - 80} ${x0 + side * 120} ${cy - 200} ${x0 + side * 210} ${cy - 230} M${x0} ${cy + 40} C${x0 + side * 100} ${cy + 80} ${x0 + side * 130} ${cy + 200} ${x0 + side * 220} ${cy + 220}`, 'none', 2.4, SEPIA);
    const leaves = [[x0 + side * 70, cy - 70, -40], [x0 + side * 120, cy - 170, -20], [x0 + side * 200, cy - 225, 10], [x0 + side * 80, cy + 85, 200], [x0 + side * 140, cy + 180, 190], [x0 + side * 215, cy + 218, 170]];
    for (const l of leaves) s += g(`translate(${l[0]},${l[1]}) rotate(${side * l[2]})`, limeLeaf7(22));
  }
  s += g(`translate(${cx - R - 146},${cy + 200}) rotate(-6) scale(1.9)`, firBasket6([-34, 0], [34, 0]));
  s += g(`translate(${cx + R + 150},${cy + 250}) rotate(4) scale(2.2)`, bookStack(0, 0, 3, 7106) + g('translate(4,-44)', openBook(34, '#2b4a8b'))) + g(`translate(${cx + R + 140},${cy + 128}) rotate(-8)`, circletRing7(84));
  s += `<clipPath id="coverClip7"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#coverClip7)">${p7CoverScene()}</g>`;
  s += circ(cx, cy, R + 12, 'none', 24, GOLD) + circ(cx, cy, R, 'none', 2.5) + circ(cx, cy, R + 24, 'none', 2.5);
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    s += circ(cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12), 4.5, i % 2 ? '#9e2b2f' : '#2b4a8b', 1.2);
  }
  return s + crown(cx, cy - R - 30, 1.15);
}
// Tap Boots: his ears flick upright and back again, and "hmph!".
function tapBootsC7(c) {
  c.once(c.el, 'flick7', 1300);
  c.pop(P7_COVER_BOOTS.x + 40, P7_COVER_BOOTS.y - 150, 'hmph!', 32);
}
