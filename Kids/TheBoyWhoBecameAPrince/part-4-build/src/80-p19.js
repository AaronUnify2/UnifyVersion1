/* ---------- page 19: he grew, and grew, and grew ----------
   Page 19: “But when he stood up, he grew, and grew, and grew… for the foreman
   was really an ogre!” The picture is p4Page21's. He grows when the page opens,
   and again whenever he is tapped: pffft, he goes down like a balloon till he is
   only the sneaky seller, and then up he comes in three jumps, his
   coat bursting at the seams, and a button pings off across the floor.
   Tap Boots for the old joke with the roar, the yawn and the other button. */
function pageQ4N19() {
  let s = p4Page21();
  // one group round him, big and small, for the jumps and the wobble
  const a = s.indexOf('<g class="small421">'), b = s.indexOf('<g class="puffs421">');
  // the scrap of sock only lies there at the end: it doesn't jump with him
  let him = s.slice(a, b);
  const k = him.indexOf('<g transform="translate(916,786) rotate(6)">'), e = him.indexOf('<g data-tap="feet421"');
  const sock = him.slice(k, e);
  him = him.slice(0, k) + him.slice(e);
  s = s.slice(0, a) + `<g class="after421">${sock}</g><g class="himQ4N19">${him}</g>` + s.slice(b);
  // the button, and bits of coat, for when it bursts
  s += `<g class="pingQ4N19" style="pointer-events:none"><g class="pingxQ4N19"><g class="pingyQ4N19"><g class="pingrQ4N19">${coatButton4()}</g></g></g></g>`;
  const scraps = [[-150, -120, -40], [-190, -30, 80], [-120, -210, 30], [150, -130, 20], [200, -40, -70], [110, -230, 60], [-60, -260, -20], [60, -280, 10]];
  s += `<g class="ripQ4N19" style="pointer-events:none">${scraps.map(([x, y, r], i) => g(`translate(664,470)`, `<g class="scrapQ4N19" style="--x:${x * 1.9}px;--y:${y}px;--r:${r * 5}deg">${g(`rotate(${r}) scale(2.1)`, pth(['M-18 -8 L-4 -14 L16 -8 L10 2 L18 12 L-6 10 L-14 14Z', 'M-14 -12 L8 -10 L14 4 L2 14 L-4 4 L-16 8Z'][i % 2], SELLER_PLUM, 2.2) + ln(-8, 0, 8, 1, '#cbb98f', 1.6))}</g>`)).join('')}</g>`;
  return s;
}
// Small, bigger, bigger still, and then the ogre: three jumps.
function growQ4N19(c) {
  const pg = c.pg, p = pg.classList, him = pg.querySelector('.himQ4N19');
  p.remove('mid421a', 'mid421b', 'deflateQ4N19'); p.add('pre421');
  const puff = n => { const e = pg.querySelector(`.puff421.p${n}`); if (e) c.once(e, 'go', 900); };
  const jump = (n, at, x, y, word, size, change) => {
    c.later(() => c.once(him, 'jumpQ4N19', 760), at);
    c.pop(x, y, word, size, at + 180);
    c.later(() => puff(n), at + 200);
    c.later(change, at + 430);
  };
  jump(1, 500, 330, 480, 'he grew…', 40, () => p.add('mid421a'));
  jump(2, 1450, 330, 372, 'and grew…', 52, () => {
    p.add('mid421b');
    // the coat gives up
    c.later(() => c.once(pg.querySelector('.ripQ4N19'), 'goQ4N19', 1100), 260);
  });
  jump(3, 2500, 300, 250, 'and GREW!', 66, () => {
    p.remove('pre421', 'mid421a', 'mid421b');
    // bump, on the beam; and off goes a button
    // (the jump stops here: its class has to go, or it would start again after the bump)
    him.classList.remove('jumpQ4N19');
    c.once(him, 'landQ4N19', 500);
    c.once(pg.querySelector('.dust421'), 'fallQ4N19', 1700);
    c.later(() => c.once(pg.querySelector('.pingQ4N19'), 'goQ4N19', 2300), 260);
  });
  c.pop(900, 380, 'RRRIP!', 62, 1980);
  c.pop(470, 690, 'ping!', 44, 3750);
  c.pop(330, 700, 'ping!', 34, 4330);
  c.later(() => { pg.busyQ4N19 = false; }, 4700);
}
function startQ4N19(c) {
  if (reduceMotion.matches) { c.pg.classList.remove('pre421'); return; }
  c.pg.busyQ4N19 = true;
  growQ4N19(c);
}
// A tap on him: down he goes, and up he comes again.
function tapAgainQ4N19(c) {
  const pg = c.pg, p = pg.classList;
  if (pg.busyQ4N19 || p.contains('pre421') || p.contains('gag421')) return;
  pg.busyQ4N19 = true;
  if (reduceMotion.matches) {
    // no jumping: small, then middling, then big
    p.add('pre421');
    c.later(() => p.add('mid421b'), 1300);
    c.later(() => { p.remove('pre421', 'mid421b'); pg.busyQ4N19 = false; }, 2300);
    return;
  }
  c.once(pg.querySelector('.himQ4N19'), 'deflateQ4N19', 1010);
  c.pop(880, 330, 'pfffffft!', 62, 60);
  for (const t of [120, 330, 540, 760]) c.later(() => c.sparks(664, 360 + t * .35, 6, ['#efe4cb', '#d9c8a2'], 190, 1.3), t);
  c.later(() => { p.add('pre421'); const e = pg.querySelector('.puff421.p1'); c.once(e, 'go', 900); }, 930);
  c.pop(664, 340, 'ahem.', 34, 1150);
  c.later(() => growQ4N19(c), 1500);
}
// Boots, and the roar: not while he is growing.
function tapRoarQ4N19(c) {
  if (c.pg.busyQ4N19) return;
  tapRoar421(c);
}

/* ---------- beside the words ----------
   “Looking Bigger”, for tapping. Each animal, tapped, makes itself big up where
   it stands, holds it, and settles down again. Below, each one big already. */
const PUFF_X_Q4N19 = [112, 300, 490];
function vigQ4N19() {
  let s = vigSheet('Looking Bigger', 421, 32);
  const top = 200, low = 394, k = .78, xs = PUFF_X_Q4N19;
  s += ln(40, top, 560, top, SEPIA, 2) + ln(40, low, 560, low, SEPIA, 2.4);
  const one = (i, calm, big, under) => `<g data-tap="puff${i}Q4N19" data-px="${xs[i]}" data-py="100">${rct(xs[i] - 92, 70, 184, 366, 'transparent', 0, 'none')}<g class="calmQ4N19">${calm}</g><g transform="translate(${xs[i]},${top})"><g class="bigQ4N19 b${i}">${g(`translate(${-xs[i]},${-top})`, big)}</g></g>${under}</g>`;
  s += one(0, g(`translate(${xs[0] - 4},${top}) scale(${k})`, fineLines(bootsCat('walk'), 1.2)), g(`translate(${xs[0] - 6},${top}) scale(${k})`, fineLines(dv4CatPuffed(), 1.2)), g(`translate(${xs[0] - 6},${low}) scale(${k})`, fineLines(dv4CatPuffed(), 1.2)));
  s += one(1, g(`translate(${xs[1]},${top}) scale(${k * 1.1})`, dv4Toad()), g(`translate(${xs[1]},${top}) scale(${k * 1.1})`, dv4Toad({ puffed: true })), g(`translate(${xs[1]},${low}) scale(${k * 1.1})`, dv4Toad({ puffed: true })));
  s += one(2, g(`translate(${xs[2]},${top - 3}) scale(${k})`, dv4Owl()), g(`translate(${xs[2]},${top - 3}) scale(${k})`, dv4Owl({ spread: true })), g(`translate(${xs[2]},${low - 3}) scale(${k})`, dv4Owl({ spread: true })));
  for (const x of xs) s += arrow(x, top + 14, x, top + 54, 2.6);
  s += note(xs[0], low + 34, 'fur on end', 24, 'middle') + note(xs[1], low + 34, 'puffed up', 24, 'middle') + note(xs[2], low + 34, 'wings wide', 24, 'middle');
  return s + note(300, 470, 'Many animals puff up to scare off an enemy.', 24, 'middle');
}
function tapPuffQ4N19(i) {
  return c => {
    if (c.el.classList.contains('puffingQ4N19')) return;
    c.once(c.el, 'puffingQ4N19', 2600);
    const [x, y, word, size] = [[150, 250, 'hisssss!', 40], [300, 250, 'gulp, gulp…', 34], [480, 250, 'whoosh!', 40]][i];
    c.pop(x, y, word, size, 120);
  };
}
