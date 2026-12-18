/* =====================================================================
   PART SEVEN, PAGE 3: "SHE SAID YES"
   The top meadow at a summer sunset, among the wildflowers, the tall
   forest round it. The camera stands above and behind them, looking out,
   so the whole green valley lies below and the snowy peak is behind us,
   out of sight: they are on top of the world. The prince is on one knee,
   the princess already nodding. Boots sits on the great wheel's trestle
   with his back to them, nose in the air, but with both ears turned right
   round to listen.
   ===================================================================== */

// Where things are on page 3 (feet, and how big).
const P7_WHEEL73 = { x: 150, y: 796, k: 1.02 };
const P7_PRINCE73 = { x: 560, y: 636, k: .72 };
const P7_PRINCESS73 = { x: 664, y: 636, k: .72 };

// The prince on one knee, side on, facing right: his left knee on the
// ground, his right knee up, one hand on his heart and the other held out
// to her. His cape falls behind him. In PRINCE's own units, feet at (0, 0).
function princeKneel7(face) {
  const sp = PRINCE;
  let s = '';
  // the cape, falling behind him to the grass
  s += pth('M-14 -128 C-40 -110 -60 -60 -74 -4 Q-40 4 -10 -6 Q-8 -60 6 -124Z', '#a3243a', 2.4) + pth('M-60 -10 Q-38 -2 -14 -8', 'none', 3, GOLD);
  // the knee on the ground, its shin and shoe behind
  s += limb('M-8 -10 L-56 -8', 15, sp.socks) + ell(-64, -8, 12, 7, sp.shoes, 2.5);
  s += limb('M-4 -62 L-8 -12', 19, sp.pants) + circ(-8, -11, 9.5, sp.pants, 2.5);
  // the body, upright
  s += pth('M-18 -58 L-20 -124 Q2 -134 22 -124 L20 -58 Q0 -52 -18 -58Z', sp.vest, 2.5);
  s += pth('M-6 -128 L2 -110 L10 -128Z', sp.shirt, 1.8);
  for (let i = 0; i < 3; i++) s += circ(2, -104 + i * 14, 2.4, GOLD, 1);
  s += rct(-20, -66, 41, 8, '#5a3a22', 1.4) + rct(-2, -68, 8, 11, GOLD, 1, INK, { rx: 2 });
  // the knee that is up, his foot planted in front
  s += limb('M6 -62 L52 -64', 19, sp.pants) + circ(52, -64, 9.5, sp.pants, 2.5);
  s += limb('M52 -64 L56 -8', 15, sp.socks) + ell(64, -5, 12, 7, sp.shoes, 2.5);
  // the far hand on his heart; the near one held out to her
  s += limb('M-12 -120 L-6 -96 L4 -108', 11, sp.shirt) + circ(4, -108, 7.4, sp.skin, 2.2);
  s += limb('M14 -120 L42 -108 L72 -116', 11, sp.shirt) + circ(72, -116, 7.4, sp.skin, 2.2);
  s += g('rotate(-6 4 -138)', head(sp, 4, -156, sp.headR, face || { eyes: 'open', look: 1, mouth: 'smile' }));
  return s;
}

// Boots's head, his ears turned right round towards the two of them behind
// him: the backs of his ears face us, flat out to the sides. eyes: as
// catHead; cross: both eyes on a butterfly on his nose.
function bootsHead73(hx, hy, hr, eyes, cross) {
  const F = CAT.fur, D = CAT.dark, sw = Math.max(1.4, hr * .1);
  let s = '';
  for (const side of [-1, 1]) {
    s += pth(`M${f(hx + side * hr * .7)} ${f(hy - hr * .7)} L${f(hx + side * hr * 1.5)} ${f(hy - hr * 1.02)} L${f(hx + side * hr * .98)} ${f(hy - hr * .18)}Z`, F, sw);
    s += pth(`M${f(hx + side * hr * .9)} ${f(hy - hr * .66)} L${f(hx + side * hr * 1.3)} ${f(hy - hr * .86)}`, 'none', sw * .8, D);
  }
  // catHead, without its own ears (its first four shapes)
  let h = catHead(hx, hy, hr, cross ? 'open' : eyes);
  for (let i = 0; i < 4; i++) h = h.replace(/<path[^>]*\/>/, '');
  s += h;
  if (cross) {
    // the eyes wide, both pupils turned in to the nose
    for (const side of [-1, 1]) {
      const ex = hx + side * hr * .4, ey = hy - hr * .08;
      s += ell(ex, ey, hr * .24, hr * .24, CAT.eye, sw * .5) + ell(ex - side * hr * .1, ey + hr * .06, hr * .08, hr * .12, INK, 0, 'none');
    }
  }
  return s;
}
// Boots sitting up on the trestle, nose in the air, eyes shut, not looking
// at all, feet at (0, 0); with the faces for the sneeze, hidden, on top.
function bootsSnoot73() {
  let body = bootsCat('sit', { boots: true });
  body = body.slice(0, body.indexOf('<g class="chead">'));
  const head = (eyes, cross, extra = '') => g('rotate(-14 0 -56)', bootsHead73(0, -74, 22, eyes, cross) + extra);
  const achoo = ell(0, -62, 6, 5, '#6e2222', 1.2, INK);
  return body + `<g class="snoot73">${head('closed')}</g><g class="cross73">${head('open', true)}</g><g class="achoo73">${head('closed', false, achoo)}</g>`;
}

// The valley far below at sunset: the far hills, the patchwork of fields,
// the river shining, the farms. Horizon at y.
function valleyBelow7(y) {
  const r = rng(7301);
  let s = pth(`M-10 ${y} C200 ${y - 30} 380 ${y - 10} 560 ${y - 26} C760 ${y - 44} 960 ${y - 14} 1210 ${y - 30} L1210 ${y + 40} L-10 ${y + 40}Z`, '#9a86a6', 2, '#6e5e80');
  s += pth(`M-10 ${y + 20} C240 ${y + 4} 520 ${y + 22} 760 ${y + 8} C960 ${y - 4} 1100 ${y + 10} 1210 ${y + 4} L1210 ${y + 200} L-10 ${y + 200}Z`, '#8fb06a', 2, '#5f7a3a');
  // fields in rows, getting bigger as they come nearer
  for (let row = 0; row < 5; row++) {
    const yy = y + 26 + row * (14 + row * 5), hh = 10 + row * 5;
    for (let x = -20 + r() * 40; x < 1220; x += 60 + row * 26 + r() * 30) {
      const w = 40 + row * 20 + r() * 20, col = ['#b8c46a', '#d9c060', '#9cbf62', '#c8b45a', '#7fa850'][Math.floor(r() * 5)];
      s += pth(`M${f(x)} ${f(yy)} L${f(x + w)} ${f(yy - 2)} L${f(x + w + row * 4)} ${f(yy + hh)} L${f(x - row * 4)} ${f(yy + hh + 2)}Z`, col, 1, '#6e7a3a');
    }
  }
  // the river, catching the sunset: narrow far off, wider as it nears
  const L = [[408, 14], [392, 40], [420, 66], [380, 104], [330, 150], [300, 210]], Rb = L.map(([x, d], i) => [x + 6 + i * 7, d]).reverse();
  s += pth('M' + L.concat(Rb).map(([x, d]) => `${x} ${y + d}`).join(' L') + 'Z', '#f6c49a', 1.6, '#6e5e80');
  // little farms and hedges
  for (const [x, yy, k] of [[300, y + 40, .5], [880, y + 56, .6], [470, y + 90, .7], [1040, y + 110, .8]]) s += g(`translate(${x},${yy}) scale(${k})`, rct(-14, -16, 28, 16, '#efe0c0', 1.4, SEPIA) + pth('M-18 -16 L0 -30 L18 -16Z', '#a0463a', 1.4, SEPIA));
  return sunset7(s, .45);
}

// Page 3: "One summer evening, among the wildflowers at the top of the
// mountain, the prince asked the princess to marry him, and she said yes
// before he had even finished asking." Tap the prince: "Will you…", and
// before he has finished, "Yes!". Tap the princess: "Yes!", nodding. Tap
// Boots: a butterfly lands on his nose; his eyes cross, "ah… ah…",
// "ACHOO!"; off it flutters, and up goes his nose again, not looking.
function p7Page3() {
  const W = P7_WHEEL73, P = P7_PRINCE73, E = P7_PRINCESS73;
  let s = sunsetSky7('skyS73', -10, -10, 1220, 640);
  // the sun going down over the far hills
  s += circ(860, 452, 260, 'url(#glowWarm)', 0, 'none') + circ(860, 452, 38, '#fff3c4', 0, 'none');
  s += sunsetCloud7(300, 200, 220) + sunsetCloud7(700, 140, 160) + sunsetCloud7(1040, 260, 200);
  // the whole valley, far below
  s += valleyBelow7(470);
  // the tall forest falling away on either side of the meadow
  s += sunset7(firStand7(-60, 300, 640, 360, 7302) + firStand7(940, 1280, 640, 380, 7303), .5);
  // the top meadow, its far edge dropping away to the valley
  s += sunset7(pth('M-10 650 C200 600 420 580 600 586 C800 592 1000 610 1210 640 L1210 810 L-10 810Z', '#9cc068', 2.4, '#5f7a3a'), .3);
  s += sunset7(meadowFlowers7(0, 1200, 600, 760, 150, 52, 7304), .22);
  // the two of them, long shadows running back towards us
  s += ell(P.x - 10, P.y + 4, 90, 9, 'rgba(70,50,60,.22)', 0, 'none') + ell(E.x - 20, E.y + 4, 70, 9, 'rgba(70,50,60,.22)', 0, 'none');
  s += `<g data-tap="ask73" data-px="${P.x}" data-py="${P.y - 160}">${g(`translate(${P.x},${P.y}) scale(${P.k})`, princeKneel7())}</g>`;
  s += `<g data-tap="yes73" data-px="${E.x}" data-py="${E.y - 190}"><g class="nod73">${g(`translate(${E.x},${E.y}) scale(${E.k})`, princessLong7(PRINCESS, { arms: { L: 'clasp7', R: 'down' }, face: { eyes: 'open', look: -1, lookDown: true, mouth: 'grin' } }))}</g></g>`;
  // flowers close in front
  s += sunset7(meadowFlowers7(260, 1200, 740, 800, 30, 76, 7305), .12);
  // the great wheel, near us, with Boots on its trestle, his back to them
  const [bx, by] = [W.x + WHEEL7.seat[0] * W.k, W.y + WHEEL7.seat[1] * W.k];
  s += g(`translate(${W.x},${W.y}) scale(${W.k})`, sunset7(greatWheel7(), .18));
  const fly = g('translate(0,-58)', `<g class="fly73">${butterfly(0, 0, .5, '#9ec8f0')}</g>`);
  s += `<g data-tap="sneeze73" data-px="${f(bx)}" data-py="${f(by - 120)}">${rct(bx - 50, by - 130, 100, 130, 'transparent', 0, 'none')}${g(`translate(${f(bx)},${f(by + 2)}) scale(1.04)`, bootsSnoot73() + g('rotate(-14 0 -56)', g('translate(0,-12)', fly)))}</g>`;
  return s;
}
function tapAsk73(c) {
  c.pop(P7_PRINCE73.x - 20, P7_PRINCE73.y - 170, 'Will you…', 32);
  c.pop(P7_PRINCESS73.x + 40, P7_PRINCESS73.y - 200, 'Yes!', 38, 700);
}
function tapYes73(c) {
  c.once(c.el, 'nodding73', 1400);
  c.pop(P7_PRINCESS73.x + 40, P7_PRINCESS73.y - 200, 'Yes!', 38);
}
function tapSneeze73(c) {
  if (c.el.classList.contains('sneezing73')) return;
  c.once(c.el, 'sneezing73', 3800);
  const x = Number(c.el.dataset.px), y = Number(c.el.dataset.py);
  c.pop(x + 70, y, 'ah… ah…', 28, 1300);
  c.pop(x + 60, y - 30, 'ACHOO!', 40, 2600);
}

// Page 3, beside the words: why there are still spring flowers at the top
// in summer. The mountain from the side, in bands: the wheat ripe in the
// valley, the forest, the top meadow still in flower, and the peak's snow
// that lasts all summer. An arrow climbs the side from warm to cold. (It
// gets about 6 degrees colder for every 1000 m you climb, so spring
// reaches the top weeks after the valley.)
function p7Vig3() {
  let s = vigSheet('Colder as You Climb', 703, 30);
  // gentle on the left, steeper on the right, where the labels are
  const out = 'M26 404 C74 340 110 260 146 196 C164 160 176 118 192 92 C206 112 218 140 234 172 C258 226 282 320 314 402Z';
  // a summer sun, high and warm, over all of it
  s += circ(536, 112, 22, '#f6d36a', 2, SEPIA);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5;
    s += ln(536 + Math.cos(a) * 30, 112 + Math.sin(a) * 30, 536 + Math.cos(a) * 40, 112 + Math.sin(a) * 40, '#d8a83a', 2.4);
  }
  // the mountain in its bands, clipped to its outline: the foothills, the
  // forest, the top meadow, and the snow
  let m = rct(0, 330, 600, 80, '#d9c068', 0, 'none');
  for (let i = 0; i < 6; i++) m += pth(`M0 ${352 + i * 9} Q160 ${346 + i * 9} 400 ${352 + i * 9}`, 'none', 1.2, 'rgba(140,100,30,.35)');
  m += pth('M0 226 Q100 220 200 228 T400 226 L400 344 Q200 336 0 346Z', '#3f6e44', 0, 'none');
  m += pth('M0 166 Q100 174 200 168 T400 170 L400 230 Q200 222 0 230Z', '#a8cf6e', 0, 'none');
  m += pth('M0 0 L400 0 L400 170 L240 170 L228 160 L214 178 L200 162 L186 180 L172 166 L158 182 L144 170 L0 170Z', '#f8f8fb', 0, 'none');
  // the shady side of the snow, and a little rock showing through
  m += pth('M192 92 C206 112 218 140 234 172 L228 160 L214 178 L204 150 Q198 120 192 92Z', '#d2d8ea', 0, 'none');
  m += pth('M178 140 l6 14 l-10 6Z M204 128 l4 12 l-8 2Z', '#9a8c9e', 1, SEPIA);
  // flowers all over the meadow band
  const r = rng(7031), cols = ['#d8423a', '#4a78c8', '#f2c84a', '#ffffff', '#c87ab8'];
  for (let i = 0; i < 60; i++) m += circ(110 + r() * 160, 184 + r() * 40, 3, cols[i % 5], .8, SEPIA);
  // the forest: rows of firs down the band
  for (let gy = 250; gy <= 350; gy += 22) {
    for (let x = 4 + (gy % 44) * .5 + r() * 8; x < 330; x += 24 + r() * 6) m += littleFir6(x, gy + r() * 4, 36 + r() * 6);
  }
  s += `<clipPath id="mtnClip73"><path d="${out}"/></clipPath><g clip-path="url(#mtnClip73)">${m}</g>` + pth(out, 'none', 2.4, SEPIA);
  // the valley floor: wheat, ripe and gold, with stooks drying in the sun
  s += pth('M22 390 Q300 382 578 390 L578 428 L22 428Z', '#e8c860', 2, SEPIA);
  for (let x = 30; x < 574; x += 9) s += ln(x, 394 + (x % 5), x + 2, 424, '#c09a34', 1.4);
  s += pth('M22 402 Q300 396 578 402', 'none', 1.4, 'rgba(120,90,30,.5)');
  for (const [x, y] of [[380, 414], [456, 410], [532, 414]]) {
    s += pth(`M${x - 15} ${y} Q${x - 14} ${y - 18} ${x - 4} ${y - 30} L${x + 4} ${y - 30} Q${x + 14} ${y - 18} ${x + 15} ${y}Z`, '#f2d272', 1.6, SEPIA);
    s += pth(`M${x - 6} ${y} L${x - 2} ${y - 26} M${x + 6} ${y} L${x + 2} ${y - 26}`, 'none', 1, '#c09a34');
    s += pth(`M${x - 6} ${y - 18} L${x + 6} ${y - 18}`, 'none', 2, '#a87a2a') + pth(`M${x - 3} ${y - 30} L${x - 8} ${y - 38} M${x} ${y - 30} L${x} ${y - 40} M${x + 3} ${y - 30} L${x + 8} ${y - 38}`, 'none', 1.6, '#c09a34');
  }
  // labels beside each band
  s += note(240, 136, 'snow all summer', 24);
  s += note(262, 204, 'spring flowers still out', 24);
  s += note(296, 296, 'the forest', 24);
  s += note(320, 366, 'summer: the wheat is ripe', 24);
  // the arrow up the side, warm at the foot and cold at the top
  s += `<linearGradient id="cold73" gradientUnits="userSpaceOnUse" x1="24" y1="340" x2="112" y2="160"><stop offset="0" stop-color="#d0642a"/><stop offset="1" stop-color="#2f6cc0"/></linearGradient>`;
  s += pth('M24 340 L110 164', 'none', 4, 'url(#cold73)') + pth('M95 171 L112 158 L115 179', 'none', 4, '#2f6cc0');
  s += note(28, 104, 'colder', 24) + note(28, 130, 'and colder', 24);
  s += note(300, 452, 'Spring comes later the higher you go,', 24, 'middle') + note(300, 477, 'so flowers bloom late at the top.', 24, 'middle');
  return s;
}
