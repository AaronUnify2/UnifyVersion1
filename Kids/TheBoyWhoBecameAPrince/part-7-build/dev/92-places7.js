/* =====================================================================
   PART SEVEN · DEV SHEET: THE MOUNTAIN IN PART SEVEN
   Part Six's mountain6 at the stages and seasons Part Seven uses, side by
   side, with Part Seven's own snowy night beside Part Six's.
   ===================================================================== */
function devPlaces7() {
  const cell = (x, y, label, art, sky = '#cfe0ee') => rct(x, y, 760, 440, sky, 1.6, SEPIA) +
    `<clipPath id="dp7${x}_${y}"><rect x="${x}" y="${y}" width="760" height="440"/></clipPath><g clip-path="url(#dp7${x}_${y})">${art}</g>` +
    note(x + 380, y + 474, label, 26, 'middle');
  let s = rct(0, 0, 2400, 1160, '#f6edd6', 0, 'none') + note(1200, 60, 'Part Seven: the mountain, stage by stage', 44, 'middle');
  s += cell(20, 100, 'saplings, autumn: page 1', mountain6('saplings', { cx: 400, by: 480, w: 700 }));
  s += cell(820, 100, 'young, autumn: Years Later, page 2', mountain6('young', { season: 'autumn', cx: 1200, by: 480, w: 700 }));
  s += cell(1620, 100, 'forest, summer: pages 3, 4, cover', mountain6('forest', { cx: 2000, by: 480, w: 700 }));
  s += cell(20, 620, 'forest, snow (Part Six)', mountain6('forest', { season: 'winter', light: 'night', cx: 400, by: 1000, w: 700 }), '#1d2650');
  s += cell(820, 620, 'forest, snow at night (Part Seven)', snowyMountain7({ cx: 1200, by: 1000, w: 700 }), '#1d2650');
  s += cell(1620, 620, 'forest, sunset (cover, page 3)', mountain6('forest', { light: 'dusk', cx: 2000, by: 1000, w: 700 }), '#e8b48a');
  return s;
}

// The lime, grown up: Part Six's sapling (summer and autumn) beside Part
// Seven's youngLime7 (page 5) and bigLime7 (the end page), so the leaf, the
// greens and the bark can be checked.
//   node tools/draw.mjs l.png 1600x700 "devLime7()" 1 out/dev.html
function devLime7() {
  let s = rct(0, 0, 1600, 700, '#f6edd6', 0, 'none') + note(800, 56, 'The lime: Part Six’s sapling, and the same tree in Part Seven', 36, 'middle');
  s += rct(20, 90, 1560, 520, '#e4ecd4', 1.6, SEPIA);
  s += sapling6('lime', 150, 560, 170, 'summer') + note(150, 600, 'Part Six, summer', 24, 'middle');
  s += sapling6('lime', 360, 560, 170, 'autumn') + note(360, 600, 'Part Six, autumn', 24, 'middle');
  s += g('translate(620,540) scale(3)', sapling6('lime', 0, 0, 60, 'summer')) + note(620, 600, 'Part Six, close up', 24, 'middle');
  s += g('translate(950,560)', youngLime7(460)) + note(950, 600, 'youngLime7 (page 5)', 24, 'middle');
  const L = P7_LIME_E, k = .5;
  s += g(`translate(${f(1330 - L.x * k)},${f(560 - L.y * k)}) scale(${k})`, bigLime7()) + note(1330, 600, 'bigLime7 (the end), half size', 24, 'middle');
  s += note(800, 660, 'leaf #7aaa48 (autumn #e0c048) · bark #7a6a5a · heart leaf, sepia edge', 24, 'middle');
  return s;
}
