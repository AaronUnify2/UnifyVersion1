function shBg(w, h, title, sub) {
  let s = rct(0, 0, w, h, '#f7edd3', 0, 'none') + rct(14, 14, w - 28, h - 28, 'none', 6, GOLD) + rct(24, 24, w - 48, h - 48, 'none', 1.6, SEPIA);
  return s + note(w / 2, 92, title, 60, 'middle') + (sub ? note(w / 2, 134, sub, 29, 'middle') : '');
}
const shL = (x, y, t, z = 31) => note(x, y, t, z, 'middle');
const shFloor = (x, y, w, h, fl) => rct(x, y, w, h, '#e9dab4', 2, SEPIA) + rct(x, y + fl, w, h - fl, '#c9a978', 2, SEPIA);
function sheetOgre() {
  let s = shBg(1200, 1800, 'The Ogre', 'whatever he turns into, he keeps the moustache');
  s += shFloor(50, 170, 1100, 690, 590);
  s += g('translate(170,800) scale(1.05)', person(SELLER, { face: SELLER_FACE, arms: { L: 'twirl', R: 'hip' } })) + g('translate(360,802) scale(1.05)', bootsUp('stand', { eyes: 'upRight' })) + g('translate(770,800) scale(1.06)', ogre({ arms: { L: 'hip', R: 'chest' } }));
  s += shL(170, 846, 'the sneaky seller') + shL(365, 846, 'Boots') + shL(770, 846, 'really an ogre!');
  // moods
  const m = [[{}, 'arrogant'], [{ eyes: 'cross', mouth: 'roar' }, 'one roar…'], [{ eyes: 'side', look: 1, mouth: 'boast', tilt: 5 }, 'boasting'], [{ eyes: 'closed', mouth: 'flat', tilt: -5 }, 'shrugging']];
  m.forEach(([o, t], i) => { const x = 188 + i * 275; s += rct(x - 128, 884, 256, 270, '#e9dab4', 2, SEPIA) + g(`translate(${x},1026) scale(.84)`, ogreHead(o)) + shL(x, 1190, t); });
  s += shFloor(50, 1222, 1100, 500, 420);
  s += g('translate(360,1684) scale(.78)', lion({})) + g('translate(690,1686) scale(1.05)', bootsUp('stand', { eyes: 'upRight' })) + g('translate(790,1686) scale(.22)', mouse()) + g('translate(950,1650) scale(2.2)', mouse());
  s += shL(330, 1764, 'ROAR! a lion') + shL(740, 1764, 'a tiny mouse') + shL(960, 1764, '(close up)');
  return s;
}
function sheetPeople() {
  let s = shBg(1200, 1600, 'New Faces on the Road North');
  s += shFloor(50, 140, 1100, 620, 540);
  s += g('translate(206,170) rotate(-7)', lordPortrait(262)) + g('translate(490,700) scale(1.5)', person(OLD_LORD, { face: Object.assign({ red: true }, LORD_KIND, { brows: 'worried' }), arms: { L: 'book', R: 'book' }, between: g('translate(0,-130)', closedBook(44, 54, '#8e2f2a')) }));
  s += shL(330, 746, 'the old lord: clever, kind, not very strong', 29);
  s += g('translate(790,700) scale(1.75)', person(TURNIP_FARMER, { face: DOG_TIRED, arms: { L: 'down', R: 'hip' } })) + g('translate(990,712) scale(1.1)', sleepyDog());
  s += shL(900, 746, 'the tired turnip farmer, and his dog', 29);
  s += shFloor(50, 800, 1100, 700, 620);
  s += g('translate(170,1440) scale(1.55)', person(ROBBER_TALL_BARE, { face: { eyes: 'down', brows: 'worried', mouth: 'frown' }, arms: { L: 'down', R: 'hip' } })) + g('translate(390,1440) scale(1.55)', person(ROBBER_SHORT_BARE, { face: ROBBER_GROWL, arms: { L: 'hip', R: 'hip' } }));
  s += shL(275, 1486, 'the robbers, without their hats', 29);
  s += g('translate(650,1440) scale(1.5)', person(FIELD_FARMER, { face: { eyes: 'open', brows: 'worried', mouth: 'flat' }, arms: { L: 'down', R: 'hip' } })) + g('translate(846,1440) scale(1.5)', person(FIELD_WIFE, { face: { eyes: 'open', mouth: 'smile' }, arms: { L: 'hip', R: 'down' } })) + g('translate(990,1440) scale(1.45)', person(FIELD_GIRL, { face: { eyes: 'open', mouth: 'grin' }, arms: { L: 'down', R: 'down' } })) + g('translate(1094,1440) scale(1.45)', person(FIELD_BOY, { face: { eyes: 'open', mouth: 'smile' } }));
  s += shL(870, 1486, 'the muddy-field farmer and his family', 29);
  return s + shL(600, 1552, 'two farmers who can’t be mixed up: a red nightcap, and a wide felt hat', 29);
}
function shPic(id, x, y, w, h, vw, vh, art) { return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">${art}</svg>` + rct(x, y, w, h, 'none', 3, SEPIA); }
function sheetPlaces() {
  let s = shBg(1200, 2660, 'New Places on the Road North');
  let mill = rct(0, 0, 1100, 760, 'url(#skyDay)', 0, 'none') + cloud(900, 120, 140) + northMountain(760, 560, 1000, 430, CUTTING.later, { wash: true, track: true }) + pth('M0 560 C300 548 700 566 1100 552 L1100 760 L0 760Z', '#b9ae74', 2.5);
  mill += g('translate(370,704) scale(.95)', windmillMill({ still: true, broken: true, angle: 22 })) + g('translate(930,706)', cuttersTent()) + g('translate(1040,722) scale(.8)', campFire({}));
  s += shPic('a', 50, 130, 1100, 740, 1100, 740, mill) + shL(600, 910, 'the windmill: its sails turn, but its saw stands still');
  const yard = g0 => rct(0, 0, 1000, 800, 'url(#skyDay)', 0, 'none') + northMountain(500, 560, 1100, 470, CUTTING.later, { wash: true }) + rct(-10, 560, 1020, 260, g0 ? '#8f8558' : '#93a85c', 2.5);
  s += shPic('b', 50, 950, 540, 470, 960, 800, yard(1) + g('translate(490,640) scale(1.02)', manorHouse({ ogre: true })) + g('translate(490,780) scale(1.02)', manorGate({ sign: true, reach: 520 })));
  s += shPic('c', 610, 950, 540, 470, 960, 800, yard(0) + g('translate(490,690) scale(1.02)', manorHouse({})));
  s += shL(320, 1460, 'the old lord’s house, now') + shL(880, 1460, 'and as it ought to be (later)');
  s += shPic('d', 50, 1500, 1100, 640, 1200, 698, g('translate(0,-96)', longRoom({ light: 'rain', noTable: true }) + g('translate(790,772) scale(1.06)', ogre({ arms: { L: 'shrug', R: 'chest' }, mouth: 'boast' })) + g('translate(330,772) scale(1.04)', bootsUp('stand', { eyes: 'upRight' }))));
  s += shL(600, 2180, 'inside: grey and gloomy while the ogre is there');
  s += shPic('e', 50, 2214, 540, 360, 1200, 800, longRoom({ light: 'clear' })) + shPic('f', 610, 2214, 540, 360, 1200, 800, longRoom({ light: 'gold', noCoins: true }));
  return s + shL(320, 2614, 'the rain clears…') + shL(880, 2614, '…and gold light at the end');
}

function closeFaces() {
  let s = rct(0, 0, 1500, 560, '#efe2c4', 0, 'none');
  s += g('translate(190,1020) scale(3.9)', person(OLD_LORD, { face: Object.assign({ red: true }, LORD_KIND, { brows: 'worried' }), arms: { L: 'book', R: 'book' }, between: g('translate(0,-130)', closedBook(44, 54, '#8e2f2a')) }));
  s += g('translate(560,940) scale(3.9)', person(TURNIP_FARMER, { face: DOG_TIRED }));
  s += g('translate(950,1260) scale(3.9)', person(FIELD_FARMER, { face: { eyes: 'open', brows: 'worried', mouth: 'flat' } }));
  return s + g('translate(1310,1090) scale(3.9)', person(FIELD_WIFE, { face: { eyes: 'open', mouth: 'smile' } }));
}
