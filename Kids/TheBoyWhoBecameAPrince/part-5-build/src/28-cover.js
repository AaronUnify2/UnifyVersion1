/* =====================================================================
   PART FIVE: THE COVER
   The gold medallion with its crown, the same as on the other parts. In
   it, the carriage at sunset on the last stretch of road to the old lord's
   house, drawn the book's own way; and above it, hung across the top of
   the medallion, a tapestry banner of the three kings of the king's tale,
   each with his gift: food, coins and wisdom. The kings are woven exactly
   as on the tale's pages, so a child knows them again.
   ===================================================================== */

// Where the medallion is, and how big: the same on every part's cover.
const P5_COVER = { cx: 600, cy: 440, R: 318 };
// The tapestry banner across the top of the medallion: the kings stand on
// a strip of woven grass down to y = ground; the woven band runs from band
// to low, and its points hang down to tip.
const P5_COVER_BANNER = { ground: 322, band: 326, low: 352, tip: 372 };
// The three kings on the banner: where each stands, and how big. Their
// words, when tapped, are page 22's: food, coins and wisdom; pop: where
// they come up, clear of his face and his gift.
const P5_COVER_KINGS = [
  { tap: 'foodC5', x: 472, k: .7, word: 'food!', pop: [408, 222] },
  { tap: 'coinsC5', x: 600, k: .7, word: 'coins!', pop: [600, 156] },
  { tap: 'wisdomC5', x: 728, k: .7, word: 'wisdom!', pop: [704, 162] }
];
// The carriage on the road: where it stands, and how big.
const P5_COVER_COACH = { x: 488, y: 678, k: .8 };
// The old lord's house, far off at the foot of the bare mountain.
const P5_COVER_HOUSE = { x: 796, y: 556, k: .19 };

// One king of the tale, woven as on the tale's pages, with his gift. The
// first king, sleeves rolled up, carries a sack of grain on his back; the
// second holds out a silver coin with his own head on it; the third, old
// now, with his white beard and spectacles, reads an open book. up: the
// same king holding his gift up in front of him, for when he is tapped:
// the sack by its neck, the coin with a glint on it, the book open to us.
function p5CoverKing(i, up) {
  const { x, k } = P5_COVER_KINGS[i], gy = P5_COVER_BANNER.ground;
  let sp, o;
  if (i === 0) {
    sp = TP_KING1;
    o = up ? { arms: 'show', stride: .4, mouth: 'smile', hold: g('translate(8,58)', tpSack(54, 66, 'oat')) }
      : { arms: 'carry', stride: .5, lean: 4, mouth: 'smile', load: tpSack(60, 84, 'oat', false) };
  } else if (i === 1) {
    sp = TP_KING2;
    o = up ? { arms: 'show', stride: .4, mouth: 'smile', hold: g('translate(16,-2)', tpCoin(28) + tpSpark(22, -22, 9)) }
      : { arms: 'give', stride: .4, mouth: 'smile', hold: g('translate(10,-16)', tpCoin(28)) };
  } else {
    sp = TP_KING3_OLD;
    o = up ? { arms: 'show', stride: .4, mouth: 'smile', hold: g('translate(18,18)', tpBookOpen(54, 'woad')) }
      : { arms: 'read', stride: .4, mouth: 'smile', hold: g('translate(-6,8)', tpBookOpen(48, 'woad')) };
  }
  return tpAt(x, gy, tpPerson(sp, o), 1, k);
}

// The tapestry banner: bare linen, the three kings standing on a strip of
// woven grass, and under them a woven band like the tale's borders, with
// each king's own sign beneath him (the sheaf, the coins and the books),
// and a row of points hanging down below it. Drawn for the whole width;
// the medallion's round edge cuts it.
function p5CoverBanner() {
  const { cx, R } = P5_COVER, B = P5_COVER_BANNER;
  const x0 = cx - R, x1 = cx + R;
  let s = rct(x0, 100, x1 - x0, B.band - 100, 'url(#tp-linen)', 0, 'none');
  // the woven grass the kings stand on, with little flowers in it
  s += pth(`M${x0} ${B.ground - 14} Q${cx} ${B.ground - 22} ${x1} ${B.ground - 14} L${x1} ${B.band} L${x0} ${B.band}Z`, tpFill('sage', 'a'), 0, 'none');
  s += tpLine(`M${x0} ${B.ground - 14} Q${cx} ${B.ground - 22} ${x1} ${B.ground - 14}`, 2.6);
  for (const [x, dye] of [[316, 'madder'], [402, 'weld'], [536, 'snow'], [664, 'madder'], [800, 'weld'], [884, 'snow']]) {
    s += circ(x, B.ground - 6, 3.4, TP[dye][0], 1.4, TP.ink);
  }
  // the three kings, each in his own spot, so he can be tapped
  P5_COVER_KINGS.forEach((K, i) => {
    s += `<g data-tap="${K.tap}" data-px="${K.x}" data-py="200">${rct(K.x - 64, 150, 128, B.tip - 150, 'transparent', 0, 'none')}` +
      `<g class="restC5">${p5CoverKing(i, false)}</g><g class="upC5"><g class="bobC5">${p5CoverKing(i, true)}</g></g></g>`;
  });
  // the woven band, in panels, with each king's sign under him
  s += rct(x0, B.band, x1 - x0, B.low - B.band, tpFill('oat1', 'c'), 0, 'none');
  const signs = ['sheaf', 'coins', 'books'];
  for (let x = x0 - 22, i = 0; x < x1; x += 66, i++) {
    s += tpLine(`M${x + 4} ${B.low - 3} L${x + 18} ${B.band + 3}`, 2);
    const mid = x + 43, who = mid < 534 ? 0 : mid < 666 ? 1 : 2;
    s += g(`translate(${mid},${(B.band + B.low) / 2 + 1}) scale(.56)`, tpMotif(signs[who], i));
  }
  s += tpLine(`M${x0} ${B.band}H${x1}`, 2.6) + tpLine(`M${x0} ${B.low}H${x1}`, 2.6);
  // the points along the bottom, red and blue in turn
  for (let x = x0, i = 0; x < x1; x += 30, i++) {
    s += tpShape(`M${x} ${B.low} L${x + 30} ${B.low} L${x + 15} ${B.tip}Z`, i % 2 ? 'woad' : 'madder', 'c', 2.2);
  }
  return s;
}

// The carriage at sunset, on the last stretch of road to the old lord's
// house, as on page 1: the sun going down behind it on the left, the bare
// mountain ahead with the house at its foot, its windows dark, and stumps
// and muddy fields all round, with the sunset in their puddles. The king
// is at the front window, the princess and the prince at the back one.
function p5CoverScene() {
  const C = P5_COVER_COACH, H = P5_COVER_HOUSE, r = rng(5281);
  let s = p5WindowSky('skyC5', 300, 540) + p5PuddleSky() + rct(270, 100, 660, 460, 'url(#skyC5)', 0, 'none');
  // the sun, going down behind the hills
  s += circ(380, 516, 200, 'url(#glowWarm)', 0, 'none') + circ(380, 516, 34, '#fff0bd', 0, 'none');
  for (const [x, y, w] of [[470, 392, 190], [780, 372, 170], [640, 432, 140]]) s += p5SunsetCloud(x, y, w);
  // the far hills, mauve in the haze, and the bare mountain
  s += pth('M270 520 C380 506 470 518 560 512 C680 504 800 500 930 508 L930 600 L270 600Z', '#8c7b8f', 2, '#665a6e');
  s += p5Evening(bareMountain(668, 556, 560, 176), .3);
  s += pth('M270 540 C420 532 560 548 700 544 C800 540 860 548 930 544 L930 600 L270 600Z', '#97805e', 2, '#6e5a3e');
  // the old lord's house, far off, its windows dark
  s += p5Evening(g(`translate(${H.x},${H.y}) scale(${H.k})`, manorHouse({ ogre: true })), .32);
  // the muddy fields, all stumps, with the road winding through them
  s += pth('M270 562 C420 554 600 570 760 562 C840 558 900 564 930 562 L930 780 L270 780Z', '#86653f', 2.4, '#5e4426');
  for (const [y, a, b] of [[586, 300, 470], [602, 290, 440], [590, 660, 900], [608, 700, 930]]) s += pth(`M${a} ${y + 3} Q${(a + b) / 2} ${y - 5} ${b} ${y}`, 'none', 2.2, '#6b4c2c', { opacity: .7 });
  [[360, 628, 26], [840, 640, 22], [742, 590, 16]].forEach(([x, y, w], i) => { s += p5Puddle(x, y, w, 5282 + i); });
  s += pth('M270 712 C380 704 500 700 620 690 C720 680 770 640 786 600 C792 586 790 572 790 560 L804 560 C806 576 808 594 804 610 C786 668 720 712 620 726 C500 740 380 744 270 750Z', '#d8b47e', 2.2, '#8a6a40');
  for (let i = 0; i < 26; i++) {
    const t = r(), y = 572 + t * 90, x = 290 + r() * 620, w = 6 + t * 9;
    // not on the road, nor where the carriage goes
    if (x > 744 && x < 830 && y < 640) continue;
    if (x > 380 && x < 800 && y > 600) continue;
    s += stump(x, y, w);
  }
  // the carriage, with its long shadow running on ahead of it
  s += p5ShadowRight(C.x, C.y + 8, 320, 22);
  // the king looks back at the prince and princess: he is telling them a tale
  const coach = northCoach({ king: { eyes: 'open', look: -1, mouth: 'smile' }, two: false }) + p5TwoAtWindow1();
  const lamps = [-92, 92].map(x => circ(x, -163, 30, 'url(#glowWarm)', 0, 'none') + circ(x, -163, 3.4, '#fff6c8', 0, 'none')).join('');
  s += `<g data-tap="taleC5" data-px="${C.x + 20}" data-py="${C.y - 200}">${g(`translate(${C.x},${C.y}) scale(${C.k})`, rct(-118, -262, 238, 268, 'transparent', 0, 'none') + rct(120, -170, 250, 176, 'transparent', 0, 'none') + `<g class="swayC5">${p5Evening(coach) + lamps}</g>`)}</g>`;
  // the verge in front
  s += pth('M270 744 C420 734 600 752 760 740 C840 734 900 736 930 732 L930 780 L270 780Z', '#8a8a4a', 2.4, '#5f5f2e');
  s += longGrass(350, 770, 110, 40, 5283, '#7a7a3a') + longGrass(820, 766, 120, 44, 5284, '#7a7a3a');
  return s;
}

// A sheaf of wheat, for the first king's gift: food. Part Three's sheaf,
// with a sack of grain leaning on it.
function p5CoverSheaf() {
  return sheaf() + g('translate(30,4) scale(.62)', grainSack(62, 70));
}
// A little pile of books with one lying open on top, and a silver coin
// against them: the second and third kings' gifts, coins and wisdom.
function p5CoverBooks() {
  return bookStack(0, 0, 3, 5285) + g('translate(4,-44)', openBook(34, '#2b4a8b')) + g('translate(-40,-10) rotate(-10)', silverCoin(16));
}

// The cover: the gold medallion with its crown, as on the other parts. In
// it, the carriage at sunset on the road to the old lord's house, under a
// tapestry banner of the three kings and their gifts. On the left is a
// sheaf of wheat, and on the right a pile of books and a coin. Tap a king
// on the banner and he holds his gift up; tap the carriage and the king
// inside begins his tale as it rocks along.
function p5Cover() {
  const { cx, cy, R } = P5_COVER;
  let s = '';
  for (const side of [-1, 1]) {
    const x0 = cx + side * (R + 20);
    s += pth(`M${x0} ${cy} C${x0 + side * 90} ${cy - 80} ${x0 + side * 120} ${cy - 200} ${x0 + side * 210} ${cy - 230} M${x0} ${cy + 40} C${x0 + side * 100} ${cy + 80} ${x0 + side * 130} ${cy + 200} ${x0 + side * 220} ${cy + 220}`, 'none', 2.5);
    const leaves = [[x0 + side * 70, cy - 70, -40], [x0 + side * 120, cy - 170, -20], [x0 + side * 200, cy - 225, 10], [x0 + side * 80, cy + 85, 200], [x0 + side * 140, cy + 180, 190], [x0 + side * 215, cy + 218, 170]];
    for (const l of leaves) s += g(`translate(${l[0]},${l[1]}) rotate(${side * l[2]}) scale(1.6)`, ivyLeaf());
  }
  s += g(`translate(${cx - R - 150},${cy + 222}) rotate(-10) scale(2.2)`, p5CoverSheaf());
  s += g(`translate(${cx + R + 150},${cy + 236}) rotate(4) scale(2.2)`, p5CoverBooks());
  s += `<clipPath id="coverClip5"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#coverClip5)">${p5CoverScene()}${p5CoverBanner()}</g>`;
  s += circ(cx, cy, R + 12, 'none', 24, GOLD) + circ(cx, cy, R, 'none', 2.5) + circ(cx, cy, R + 24, 'none', 2.5);
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    s += circ(cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12), 4.5, i % 2 ? '#9e2b2f' : '#2b4a8b', 1.2);
  }
  return s + crown(cx, cy - R - 30, 1.15);
}
// Tap a king on the banner: he holds his gift up in front of him, bobs it
// twice and puts it down again, and says what it is.
function tapGiftC5(c) {
  const K = P5_COVER_KINGS.find(k => k.tap === c.el.dataset.tap);
  c.once(c.el, 'holdingC5', 1900);
  c.pop(K.pop[0], K.pop[1], K.word, 32);
}
// Tap the carriage: it rocks along the road, its wheels turning and its
// flags fluttering, and from the window the king begins: “long, long ago…”
function tapTaleC5(c) {
  c.once(c.el, 'tellingC5', 2600);
  c.pop(P5_COVER_COACH.x + 40, P5_COVER_COACH.y - 236, 'long, long ago…', 30);
}
