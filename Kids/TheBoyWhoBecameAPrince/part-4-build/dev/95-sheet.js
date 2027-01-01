function devBg(w, h, fl) { return rct(0, 0, w, h, '#efe2c4', 0, 'none') + rct(0, fl, w, h - fl, '#b08a5a', 0, 'none'); }
function devOgres() {
  let s = devBg(1800, 800, 720);
  s += g('translate(120,740) scale(1)', person(SELLER, { face: SELLER_FACE, arms: { L: 'twirl', R: 'hip' } }));
  s += g('translate(260,740) scale(1)', bootsUp('stand', { eyes: 'bright' }));
  s += g('translate(580,740)', ogre({ arms: { L: 'hip', R: 'chest' } }));
  s += g('translate(1080,740)', ogre({ arms: { L: 'up', R: 'up' }, eyes: 'cross', mouth: 'roar' }));
  s += g('translate(1560,740)', ogre({ arms: { L: 'shrug', R: 'point' }, eyes: 'side', look: 1, mouth: 'boast', tilt: 6 }));
  return s;
}
function devBeasts() {
  let s = devBg(1800, 700, 600);
  s += g('translate(420,620)', lion({}));
  s += g('translate(1080,620) scale(.9)', lion({ mouth: 'hmph', eyes: 'aside', look: -1, tilt: -6 }));
  s += g('translate(1480,620)', bootsUp('stand', { eyes: 'bright' }));
  s += g('translate(1570,620) scale(.26)', mouse());
  s += g('translate(1680,560) scale(1.6)', mouse());
  return s;
}
function devPeople() {
  let s = devBg(1800, 700, 600);
  s += g('translate(110,640) scale(1.3)', person(OLD_LORD, { face: LORD_KIND, arms: { L: 'book', R: 'book' }, between: g('translate(0,-130)', closedBook(40, 50, '#8e2f2a')) }));
  s += g('translate(350,120) rotate(-7)', lordPortrait(230));
  s += g('translate(600,640) scale(1.3)', person(TURNIP_FARMER, { face: DOG_TIRED, arms: { L: 'down', R: 'hip' } })) + g('translate(790,660) scale(1.1)', sleepyDog());
  s += g('translate(960,640) scale(1.2)', person(ROBBER_TALL_BARE, { face: { eyes: 'down', brows: 'worried', mouth: 'frown' }, arms: { L: 'down', R: 'hip' } }));
  s += g('translate(1120,640) scale(1.2)', person(ROBBER_SHORT_BARE, { face: ROBBER_GROWL, arms: { L: 'hip', R: 'hip' } }));
  s += g('translate(1330,640) scale(1.2)', person(FIELD_FARMER, { face: { eyes: 'open', brows: 'worried', mouth: 'flat' }, arms: { L: 'down', R: 'hip' } }));
  s += g('translate(1490,640) scale(1.2)', person(FIELD_WIFE, { face: { eyes: 'open', mouth: 'smile' }, arms: { L: 'hip', R: 'down' } }));
  s += g('translate(1620,640) scale(1.2)', person(FIELD_GIRL, { face: { eyes: 'open', mouth: 'grin' }, arms: { L: 'down', R: 'gesture' }, held: { R: spade(120) } }));
  s += g('translate(1730,640) scale(1.2)', person(FIELD_BOY, { face: { eyes: 'open', mouth: 'smile' } }));
  return s;
}
function devMill() {
  let s = rct(0, 0, 1800, 900, 'url(#skyDay)', 0, 'none') + northMountain(1000, 600, 1500, 520, CUTTING.later, { wash: true }) + rct(0, 600, 1800, 300, '#b9ae74', 2.5);
  s += g('translate(420,790)', windmillMill({ sawing: true }));
  s += g('translate(120,800)', cuttersTent()) + g('translate(930,820) scale(1.1)', campFire({ lit: false }));
  s += g('translate(720,800) scale(.6)', person(WOODCUTTER, { arms: { L: 'hip', R: 'scratch' } }));
  return s + g('translate(1340,800) scale(.9)', windmillMill({ broken: true, still: true }));
}
function devManor() {
  let s = rct(0, 0, 1900, 800, 'url(#skyDay)', 0, 'none') + rct(0, 620, 1900, 200, '#a8a86a', 2.5);
  s += g('translate(480,640)', manorHouse({ ogre: true })) + g('translate(480,770)', manorGate({ sign: true, reach: 460 }));
  return s + g('translate(1430,640)', manorHouse({}));
}
function devScene(kind) {
  if (kind === 'ogre') return longRoom({ light: 'rain', noTable: true }) + g('translate(780,770) scale(1.08)', ogre({ arms: { L: 'hip', R: 'chest' } })) + g('translate(330,772) scale(1.05)', bootsUp('stand', { eyes: 'upRight' }));
  if (kind === 'lion') return longRoom({ light: 'clear', noTable: true }) + g('translate(760,760) scale(1.12)', lion({})) + g('translate(270,66) scale(1)', bootsCat('sit', { eyes: 'wide', boots: true }));
  return longRoom({ light: 'gold', noCoins: true }) + g('translate(330,772) scale(1.05)', bootsCat('lick'));
}
function devOrders() {
  return rct(0, 0, 1000, 620, '#c9b184', 0, 'none') + ['steal', 'coin', 'trees'].map((k, i) => g(`translate(${150 + i * 270},190)`, orderO4(k) + nailO4())).join('') +
    g('translate(900,120)', jamSealO4(1.3)) + g('translate(900,300)', waxSealO4(1.3)) + g('translate(150,480)', jamSealO4(2.3)) + g('translate(420,480)', waxSealO4(2.3)) + g('translate(700,480) scale(.6)', orderO4('steal', { licked: true })) + g('translate(880,480) scale(.6)', orderO4('coin', { seal: false }));
}
