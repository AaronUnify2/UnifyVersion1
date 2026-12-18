/* =====================================================================
   REVIEW SHEET (dev only, never in the book): Part Six's new cast.
     node build.mjs --dev
     node tools/draw.mjs c.png 2400x3400 "devCast6()"
   ===================================================================== */

// A ground line with a soft shadow, x0 to x1 at y.
function devGround6(x0, x1, y) {
  return rct(x0, y, x1 - x0, 14, '#d9c9a0', 0, 'none') + ln(x0, y, x1, y, SEPIA, 2);
}
// Something drawn with its feet at (0, 0), put at (x, y), k times as big.
function devAt6(x, y, k, art, flip) {
  return g(`translate(${f(x)},${f(y)}) scale(${f(flip ? -k : k)},${f(k)})`, art);
}

function devCast6() {
  let s = rct(0, 0, 2400, 3400, '#f7edd3', 0, 'none') + note(1200, 70, 'Part Six: the new cast', 56, 'middle');

  // 1. the prince at work, at twice the size of the page (his height 236)
  const k1 = 1.9, y1 = 640;
  s += rct(20, 100, 2360, 620, '#fffaf0', 2, SEPIA) + devGround6(20, 2380, y1);
  s += note(40, 140, 'The prince at work: cape and coat off, sleeves rolled (PRINCE_WORK6)', 34);
  s += devAt6(150, y1, k1, person(PRINCE, { arms: { L: 'hip', R: 'hip' }, face: { eyes: 'open', mouth: 'smile' } }));
  s += devAt6(420, y1, k1, princeAtWork6('roll'));
  s += devAt6(710, y1, k1, princeAtWork6('point'));
  s += devAt6(1000, y1, k1, princeAtWork6('sow'));
  s += devAt6(1450, y1, k1, princeAtWork6('look', { face: { eyes: 'up', mouth: 'smile' } }));
  s += devAt6(1760, y1, k1, princeKneel6(true));
  s += stump(2070, y1, 70) + g(`translate(2070,${y1 - 63})`, capeFolded6(150));
  s += rct(2230, y1 - 380, 120, 380, '#8a6038', 2, INK) + g(`translate(2290,${y1 - 330})`, capeOnHook6(230));
  [[150, 'as before'], [420, 'rolling a sleeve (1)'], [710, 'his drawing (2)'], [1000, 'sowing (4)'], [1450, 'looking up'], [1830, 'kneeling (11)'], [2070, 'cape on a stump'], [2300, 'on the hook (1)']]
    .forEach(([x, t]) => { s += note(x, y1 + 50, t, 26, 'middle'); });

  // 2. planting together (page 11), and the heights
  const y2 = 1250;
  s += rct(20, 760, 1500, 580, '#fffaf0', 2, SEPIA) + devGround6(20, 1520, y2);
  s += note(40, 800, 'Page 11: kneeling together to plant (princeKneel6, princessKneel6)', 34);
  s += devAt6(330, y2, 1.9, princeKneel6(true));
  s += devAt6(610, y2, 1.9, littleFir6(0, 0, 110));
  s += devAt6(890, y2, 1.9, princessKneel6(), true);
  s += wateringCan(1100, y2, 1.1, true) + crownRobin(1080, y2 - 120, 1.2, true);
  s += devAt6(1330, y2, 1.9, flowerPlant6('daisy', 0, 0, 60, { seed: true }) + flowerPlant6('poppy', 30, 0, 50, { seed: true }) + flowerPlant6('cornflower', -26, 0, 44));
  // the heights, at one scale
  s += rct(1540, 760, 840, 580, '#fffaf0', 2, SEPIA) + devGround6(1540, 2380, y2);
  s += note(1560, 800, 'heights at one scale', 34);
  const tall = [[PRINCE_WORK6, 'prince 236'], [PRINCESS, 'princess 232'], [CUTTER_BIG, 'big 292'], [CUTTER_THIN, 'thin 288'], [CUTTER_YOUNG, 'young 226'], [FOREMAN, 'foreman 290']];
  tall.forEach(([sp, t], i) => { const x = 1620 + i * 140; s += devAt6(x, y2, 1.25, person(sp, { face: { eyes: 'open', mouth: 'smile' } })) + note(x, y2 + 50, t, 24, 'middle'); });

  // 3. the woodcutters at work
  const y3 = 2000, k3 = 1.45;
  s += rct(20, 1380, 2360, 700, '#fffaf0', 2, SEPIA) + devGround6(20, 2380, y3);
  s += note(40, 1420, 'The woodcutters at work (cutterAtWork6): Part Four\'s three and Part Three\'s foreman', 34);
  s += devAt6(200, y3, k3, cutterAtWork6(CUTTER_BIG, 'hay'));
  s += devAt6(560, y3, k3, cutterAtWork6(CUTTER_THIN, 'dig'));
  s += devAt6(880, y3, k3, cutterAtWork6(CUTTER_YOUNG, 'basket'));
  // two at the winding wheel, face on, a man each side, each with his hands
  // on two handles
  const wx = 1420, wy = y3 - 1.5 * 260 * k3 / 1.75, R = 1.15 * 260 * k3 / 1.75;
  let wheel = '';
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; wheel += ln(wx, wy, wx + Math.cos(a) * R * .9, wy + Math.sin(a) * R * .9, INK, 9) + ln(wx, wy, wx + Math.cos(a) * R * .9, wy + Math.sin(a) * R * .9, '#c49a62', 5); }
  wheel += circ(wx, wy, R, 'none', 22, INK) + circ(wx, wy, R, 'none', 16, '#d9b47c') + circ(wx, wy, 26, '#a8783e', 2.5, INK) + circ(wx, wy, 8, INK, 0, 'none');
  for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; wheel += circ(wx + Math.cos(a) * R * .93, wy + Math.sin(a) * R * .93, 10, '#b08758', 2.2, INK); }
  s += ln(wx - R - 60, y3, wx - 30, wy, '#8a6038', 14) + ln(wx + R + 60, y3, wx + 30, wy, '#8a6038', 14) + wheel;
  const [, hiL] = armAt6(WOODCUTTER, 'gripHigh6', 1), hx = wx - R * .93 * Math.cos(Math.PI / 8) - hiL[0] * k3;
  s += devAt6(hx, y3, k3, cutterAtWork6(WOODCUTTER, 'wheel')) + devAt6(2 * wx - hx, y3, k3, cutterAtWork6(WOODCUTTER2, 'wheel'), true);
  s += devAt6(2050, y3, k3, cutterAtWork6(FOREMAN, 'tally'));
  [[200, 'forking hay (4)'], [560, 'digging (12)'], [880, 'a basket of little firs (12)'], [wx, 'at the winding wheel (3)'], [2050, 'the tally (3)']]
    .forEach(([x, t]) => { s += note(x, y3 + 50, t, 28, 'middle'); });

  // 4. wildflowers at three sizes, and gone to seed
  const y4 = 2500;
  s += rct(20, 2120, 1300, 560, '#fffaf0', 2, SEPIA) + devGround6(20, 1320, y4);
  s += note(40, 2160, 'Wildflowers (flowerPlant6, flowerHead6, seedHead6)', 34);
  const kinds = ['poppy', 'cornflower', 'buttercup', 'clover', 'daisy'];
  kinds.forEach((kd, i) => {
    const x = 110 + i * 150;
    s += flowerPlant6(kd, x, y4, 220, { bud: kd === 'poppy' }) + note(x, y4 + 46, kd, 26, 'middle');
    s += flowerPlant6(kd, 820 + i * 30, y4, 56) + g(`translate(${820 + i * 30},${y4 - 120})`, flowerHead6(kd, 5));
  });
  s += note(880, y4 + 46, 'page size, far', 26, 'middle');
  kinds.concat(['dandelion']).forEach((kd, i) => { s += kd === 'dandelion' ? ln(1000 + i * 52, y4 - 4, 1000 + i * 52, y4 - 96, '#b8a468', 3) + g(`translate(${1000 + i * 52},${y4 - 104})`, seedHead6(kd, 22)) : flowerPlant6(kd, 1000 + i * 52, y4, 100, { seed: true }); });
  s += note(1130, 2270, 'gone to seed (page 11)', 24, 'middle');

  // 5. birds, with the crowned robin for size
  s += rct(1340, 2120, 1040, 560, '#fffaf0', 2, SEPIA);
  s += note(1360, 2160, 'Birds (bird6): perched, pecking, flying', 34);
  const k5 = 1.8, by = 2290;
  s += ln(1360, by + 22 * k5 + 4, 2360, by + 22 * k5 + 4, '#7a5636', 8) + ln(1360, by + 22 * k5 + 4, 2360, by + 22 * k5 + 4, '#a07a4e', 4);
  s += crownRobin(1410, by, k5);
  [['chaffinch', 1530], ['sparrow', 1660], ['thrush', 1810], ['blackbird', 1990], ['woodpigeon', 2220]].forEach(([kd, x]) => {
    s += birdAt6(kd, x, by - (BIRDS6[kd].sz - 1) * 22 * k5, k5, false, 'perch', { berry: kd === 'blackbird' }) + note(x, by + 22 * k5 + 44, kd, 24, 'middle');
  });
  s += note(1410, by + 22 * k5 + 44, 'robin', 24, 'middle');
  s += birdAt6('skylark', 1480, 2520, 1.5, false, 'fly') + birdAt6('sparrow', 1680, 2530, 1.5, true, 'fly') + birdAt6('woodpigeon', 1900, 2540, 1, false, 'fly');
  s += birdAt6('sparrow', 2080, 2610, 1.8, false, 'peck') + birdAt6('chaffinch', 2180, 2610, 1.8, true, 'peck');
  for (let i = 0; i < 9; i++) s += birdFar6(2240 + (i % 3) * 40 + (i * 13 % 7), 2440 + Math.floor(i / 3) * 26, 18 + (i % 2) * 6, i % 2);
  s += note(1480, 2600, 'skylark, singing', 22, 'middle') + note(2130, 2664, 'pecking seed', 22, 'middle') + note(2290, 2540, 'a flock, far', 22, 'middle');

  // 6. saplings
  const y6 = 3260;
  s += rct(20, 2720, 2360, 640, '#fffaf0', 2, SEPIA) + devGround6(20, 2380, y6);
  s += note(40, 2760, 'Saplings (littleFir6, firRootball6, sapling6), summer and autumn', 34);
  s += devAt6(150, y6, 2, littleFir6(0, 0, 120)) + note(150, y6 + 50, 'little fir', 26, 'middle');
  s += devAt6(380, y6, 2, firRootball6(0, 0, 120)) + note(380, y6 + 50, 'lifted, roots in soil', 26, 'middle');
  ['rowan', 'hawthorn', 'birch', 'lime'].forEach((kd, i) => {
    const x = 640 + i * 440;
    s += devAt6(x, y6, 1.5, sapling6(kd, 0, 0, 240, 'summer')) + devAt6(x + 190, y6, 1.5, sapling6(kd, 0, 0, 240, 'autumn'));
    s += note(x + 95, y6 + 50, kd + ': summer, autumn', 26, 'middle');
  });
  return s;
}
