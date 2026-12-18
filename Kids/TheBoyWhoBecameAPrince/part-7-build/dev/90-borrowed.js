/* =====================================================================
   REVIEW SHEET (dev only, never in the book): what Part Seven borrows, to
   check the copies in borrowed/ still draw as they do in their own parts.
     node build.mjs --dev
     node tools/draw.mjs b.png 1800x1260 "devBorrowed7()"
   ===================================================================== */

// A drawing of any size, fitted into a box on the sheet, with a label.
function devPic7(x, y, w, h, view, art, label) {
  return rct(x, y, w, h, '#fffaf0', 2, SEPIA) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${view}" preserveAspectRatio="xMidYMid meet">${art}</svg>` +
    note(x + w / 2, y + h + 34, label, 26, 'middle');
}

function devBorrowed7() {
  let s = rct(0, 0, 1800, 1260, '#f7edd3', 0, 'none') + note(900, 64, 'What Part Seven borrows', 50, 'middle');
  // Part One: page 1 (the farmhouse in the snow), and page 35 (Boots talks)
  s += devPic7(30, 100, 420, 280, '0 0 1200 800', p1Scene1(), 'p1Scene1 (Part One, page 1)');
  s += devPic7(470, 100, 336, 280, '0 0 600 500', p1Vig1(), 'p1Vig1');
  s += devPic7(826, 100, 420, 280, '0 0 1200 800', p1Scene35(), 'p1Scene35 (Part One, page 35)');
  // Part Five's kingdom map and golden chain
  s += devPic7(1266, 100, 336, 280, '0 0 600 500', vigSheet('The Golden Chain', 521, 30) + p5KingdomMap(4), 'p5KingdomMap(4) (Part Five, page 21)');
  // Part Four's places
  const yard = rct(0, 0, 1000, 800, 'url(#skyDay)', 0, 'none') + bareMountain(500, 560, 1100, 470) + rct(-10, 560, 1020, 260, '#8f8558', 0, 'none');
  s += devPic7(30, 440, 350, 280, '0 0 1000 800', yard + g('translate(490,690)', manorHouse({})) + g('translate(490,790)', manorGate({ sign: true })), 'manorHouse, manorGate');
  s += devPic7(400, 440, 420, 280, '0 0 1200 800', longRoom({ light: 'gold', noCoins: true }), 'longRoom');
  s += devPic7(840, 440, 300, 280, '-330 -760 660 800', windmillMill({}), 'windmillMill');
  s += devPic7(1160, 440, 300, 280, '0 0 600 500', northMap('The Road North', 740), 'northMap');
  s += devPic7(1480, 440, 290, 280, '0 0 400 300', goldChain4([[40, 250], [140, 120], [260, 180], [360, 50]], 1.4), 'goldChain4');
  // the cast, at one scale
  s += rct(30, 790, 1740, 380, '#fffaf0', 2, SEPIA) + rct(30, 1120, 1740, 50, '#c9a978', 2, SEPIA);
  const cast = [[CUTTER_BIG, 'big'], [CUTTER_THIN, 'thin'], [CUTTER_YOUNG, 'young'], [ROBBER_TALL_BARE, 'tall'], [ROBBER_SHORT_BARE, 'short'],
    [FIELD_FARMER, 'farmer'], [FIELD_WIFE, 'wife'], [PRINCE, 'prince'], [PRINCESS, 'princess'], [KING, 'king'], [QUEEN, 'queen'], [FATHER3, 'father']];
  cast.forEach(([sp, t], i) => { const x = 110 + i * 142; s += g(`translate(${x},1120) scale(.9)`, person(sp, {})) + note(x, 1156, t, 24, 'middle'); });
  s += note(900, 1206, 'woodcutters · robbers · the farmer and his wife · and, from Part Three, the royal family and the old father', 26, 'middle');
  return s;
}
