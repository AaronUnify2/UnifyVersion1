/* =====================================================================
   REVIEW SHEET (dev only, never in the book): what Part Six borrows, to
   check the copies in borrowed/ still draw as they do in their own parts.
     node build.mjs --dev
     node tools/draw.mjs b.png 1800x1560 "devBorrowed6()"
   ===================================================================== */

// A drawing of any size, fitted into a box on the sheet, with a label.
function devPic6(x, y, w, h, view, art, label) {
  return rct(x, y, w, h, '#fffaf0', 2, SEPIA) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${view}" preserveAspectRatio="xMidYMid meet">${art}</svg>` +
    note(x + w / 2, y + h + 34, label, 26, 'middle');
}

function devBorrowed6() {
  let s = rct(0, 0, 1800, 1560, '#f7edd3', 0, 'none') + note(900, 64, 'What Part Six borrows', 50, 'middle');
  // Part One, page 11 (the pulleys) and page 26 (the mulch)
  s += devPic6(30, 100, 420, 280, '0 0 1200 800', p1Scene11(), 'p1Scene11 (Part One, page 11)');
  s += devPic6(470, 100, 336, 280, '0 0 600 500', p1VigPulleys(), 'p1VigPulleys');
  s += devPic6(826, 100, 420, 280, '0 0 1200 800', p1Scene26(), 'p1Scene26 (Part One, page 26)');
  s += devPic6(1266, 100, 336, 280, '0 0 600 500', p1VigMulch(), 'p1VigMulch');
  // Part Four's places
  const yard = rct(0, 0, 1000, 800, 'url(#skyDay)', 0, 'none') + bareMountain(500, 560, 1100, 470) + rct(-10, 560, 1020, 260, '#8f8558', 0, 'none');
  s += devPic6(30, 440, 336, 280, '0 0 600 500', p4Vig14(), 'p4Vig14 (Part Four, page 14)');
  s += devPic6(386, 440, 336, 280, '0 0 600 500', northMap('The Road North', 640), 'northMap');
  s += devPic6(742, 440, 350, 280, '0 0 1000 800', yard + g('translate(490,690)', manorHouse({})) + g('translate(490,790)', manorGate({ sign: true })), 'manorHouse, manorGate');
  s += devPic6(1112, 440, 300, 280, '-330 -760 660 800', windmillMill({}) + g('translate(230,0)', cuttersTent()), 'windmillMill, cuttersTent');
  s += devPic6(1432, 440, 340, 280, '0 0 1200 800', rct(0, 0, 1200, 800, '#b5a06a', 0, 'none') + swaleField4({ full: true }), 'swaleField4');
  // the cast, at one scale
  s += rct(30, 790, 1740, 380, '#fffaf0', 2, SEPIA) + rct(30, 1120, 1740, 50, '#c9a978', 2, SEPIA);
  const cast = [[CUTTER_BIG, 'big'], [CUTTER_THIN, 'thin'], [CUTTER_YOUNG, 'young'], [ROBBER_TALL_BARE, 'tall'], [ROBBER_SHORT_BARE, 'short'],
    [FIELD_FARMER, 'farmer'], [FIELD_WIFE, 'wife'], [FIELD_GIRL, 'girl'], [FIELD_BOY, 'boy'], [PRINCE, 'prince'], [PRINCESS, 'princess'], [KING, 'king']];
  cast.forEach(([sp, t], i) => { const x = 110 + i * 142; s += g(`translate(${x},1120) scale(.9)`, person(sp, {})) + note(x, 1156, t, 24, 'middle'); });
  s += note(900, 1206, 'woodcutters · robbers (bare-headed) · the field family · and, from Part Three, the prince, princess and king', 26, 'middle');
  // Part Five, and a few more
  s += devPic6(30, 1240, 420, 280, '0 0 1200 800', p5Page24(), 'p5Page24 (Part Five, page 24)');
  s += devPic6(470, 1240, 300, 280, '-150 -380 300 400', g('scale(1.3)', princeBack4({ L: [[-40, -136], [-36, -100]], R: [[54, -146], [34, -116]] })), 'princeBack4');
  s += devPic6(790, 1240, 300, 280, '0 0 1200 800', rct(0, 0, 1200, 800, '#1d2a4a', 0, 'none') + p5Moon(600, 300, 120) + p5Star(300, 200, 20) + p5Star(900, 160, 16), 'p5Moon, p5Star');
  s += devPic6(1110, 1240, 300, 280, '440 150 400 400', p5Princess(640, { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }), 'p5Princess');
  s += devPic6(1430, 1240, 340, 280, '0 0 600 500', rainyMountain4(162, true) + rainyMountain4(438, false), 'rainyMountain4');
  return s;
}
