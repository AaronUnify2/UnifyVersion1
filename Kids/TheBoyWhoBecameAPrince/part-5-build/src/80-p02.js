/* =====================================================================
   PAGE 2: “Do you know how my family came to be kings?”
   - the king, leaning across with a finger up (his drawing, in pieces)
   - the prince, chin in his hands; the princess, and her hand over her mouth
   - the woven crown that spins out of the king's finger
   - the page; what each tap does
   - beside the words: how an old story stays alive
   ===================================================================== */

/* ---------- the king ---------- */

// The king sitting, drawn exactly as kingSeated draws him, but in two
// pieces, so that he can lean: his lap and robe (which stay where they are)
// and everything above the belt. Origin on the floor between his feet.
function kingLapV2() {
  const sp = KING, R = '#9e2b2f', E = '#fbf6ea';
  let s = ell(-20, -5, 15, 7, sp.shoes, 2) + ell(20, -5, 15, 7, sp.shoes, 2);
  s += pth('M-52 -96 C-58 -62 -66 -32 -68 -10 Q0 -2 68 -10 C66 -32 58 -62 52 -96Z', R, 2.5);
  s += pth('M-68 -10 Q0 -2 68 -10 L67 -24 Q0 -16 -67 -24Z', E, 1.8) + ermineSpots(-62, -22, 124, 12, 10, 1);
  s += pth('M-30 -86 Q-34 -50 -40 -16 M30 -86 Q34 -50 40 -16', 'none', 1.6, 'rgba(60,10,10,.45)');
  s += pth('M-8 -96 L-10 -22 L10 -22 L8 -96Z', E, 1.6) + ermineSpots(-8, -84, 16, 56, 1, 5);
  return s + ell(0, -98, 56, 17, R, 2.5);
}
// His body, cape and chain.
function kingBodyV2() {
  const R = '#9e2b2f', E = '#fbf6ea';
  let s = pth('M-44 -100 C-48 -130 -46 -156 -40 -170 L40 -170 C46 -156 48 -130 44 -100 Q0 -90 -44 -100Z', R, 2.5);
  s += pth('M-44 -112 L44 -112 L44 -102 Q0 -93 -44 -102Z', GOLD, 1.6);
  s += rct(-8, -176, 16, 12, KING.skin, 2);
  s += pth('M-52 -150 Q-54 -180 -28 -184 L28 -184 Q54 -180 52 -150 Q26 -134 0 -138 Q-26 -134 -52 -150Z', E, 2.2);
  s += ermineSpots(-44, -178, 88, 30, 6, 2);
  return s + pth('M-30 -160 Q0 -128 30 -160', 'none', 2.6, GOLD) + circ(0, -136, 7, GOLD, 1.6) + circ(0, -136, 3, '#9e2b2f', 0, 'none');
}
// One of his arms: shoulder, elbow, hand. bare: only the sleeve and its
// ermine cuff, for when a drawn hand goes on the end.
function kingArmV2(sh, el, hd, bare) {
  const c = along(hd, unit(el, hd), -9);
  return limb(`M${pt(sh)} L${pt(el)} L${pt(hd)}`, 17, '#9e2b2f') + circ(c[0], c[1], 10, '#fbf6ea', 1.6) + (bare ? '' : circ(hd[0], hd[1], 8.5, KING.skin, 2.2));
}
// Everything above his belt, for this page. His right hand (on our right) is
// up with one finger raised; the other rests on his knee.
function kingUpV2() {
  const face = mouth => ({ eyes: 'open', look: 1, brows: 'normal', mouth }), at = m => g('rotate(-5 0 -186)', head(KING, 0, -206, KING.headR, m));
  let s = kingBodyV2() + kingArmV2([-40, -164], [-66, -134], [-52, -106]);
  s += versionsV0('kfaceV2', {
    say: at(face('say')), smile: at(face('smile')), talk: at(face('talk')), o: at(face('O')),
    side: at({ eyes: 'open', look: 1, brows: 'puzzled', mouth: 'smile' })
  });
  s += `<g class="kArmV2">${kingArmV2([40, -164], [74, -152], [72, -188], true)}${g('translate(72,-190) rotate(-4) scale(1.4)', p5CountHand(1, KING.skin) + '<g class="tipV2" transform="translate(-8,-28)"></g>')}</g>`;
  return s;
}

/* ---------- the prince and the princess ---------- */

// His chin in both hands, listening.
EXTRA_POSES.chinV2 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .085, sy + H * .225], [side * r * .5, headCY + r * 1.12]];
// The prince sitting, in two pieces like the king: his legs, and all of him
// above the waist (with his cape), so that he can lean.
function princeV2(face, pose) {
  const s = seated(PRINCE, { arms: pose, face }, 92), cut = s.indexOf('<clipPath');
  return [s.slice(0, cut), pth('M-34 -186 C-52 -162 -60 -124 -60 -84 Q-30 -76 0 -80 Q30 -76 60 -84 C60 -124 52 -162 34 -186Z', '#a3243a', 2.5) + s.slice(cut)];
}
// The princess sitting, her hands in her lap; or, caught, with one hand over
// her mouth: her fingers lie across it.
function princessV2(face, caught) {
  let s = longHair4(PRINCESS, -202) + royalSeated(PRINCESS, { arms: caught ? 'giggle' : 'lap', face });
  if (caught) {
    const skin = PRINCESS.skin;
    for (let i = 0; i < 4; i++) s += g(`translate(9,${f(-194.6 + i * 3.7)}) rotate(${-4 + i * 3})`, rct(-17 + i * 1.1, -2, 18, 4, skin, 1.5, INK, { rx: 2 }));
    s += pth('M4 -197 C12 -200 20 -194 19 -187 C18 -180 10 -178 5 -182Z', skin, 1.8) + pth('M5 -195.6 L5 -183.6', 'none', 3, skin);
  }
  return s;
}

/* ---------- the woven crown ---------- */

// Where the crown is woven, in the picture, and how big.
const CROWN_V2 = { x: 562, y: 98, k: 1.25 };
// The crown's threads, about its middle, 150 wide: the ones along the band,
// then the ones up and down its three points.
function crownThreadsV2() {
  const list = [];
  for (let i = 0; i < 4; i++) list.push([`M-72 ${14 + i * 9} Q0 ${26 + i * 9} 72 ${14 + i * 9}`, 145]);
  for (let i = 0; i < 4; i++) {
    const k = 1 - i * .2, b = 10 + i * 2;
    list.push([`M${f(-72 * (1 - i * .05))} ${b} L${f(-78 + i * 7)} ${f(-46 + i * 12)} L-40 ${f(-4 + i * 4)} L0 ${f(-66 + i * 15)} L40 ${f(-4 + i * 4)} L${f(78 - i * 7)} ${f(-46 + i * 12)} L${f(72 * (1 - i * .05))} ${b}`, 330 * (.7 + .3 * k)]);
  }
  for (let i = 0; i < 6; i++) { const x = -60 + i * 24; list.push([`M${x} 46 L${x} ${f(12 + 10 * (1 - (x / 72) ** 2))}`, 34]); }
  return list;
}
// The crown once it is woven: a tapestry crown, like the ones the kings of
// the tale wear.
function wovenCrownV2() {
  let s = tpShape('M-72 12 L-78 -46 L-40 -6 L0 -66 L40 -6 L78 -46 L72 12 Q0 26 -72 12Z', 'weld', 'a', 3.4);
  s += tpShape('M-73 10 Q0 24 73 10 L72 44 Q0 58 -72 44Z', 'weld1', 'b', 3.4);
  for (const [x, y, dye] of [[-48, 30, 'madder'], [0, 35, 'woad'], [48, 30, 'madder']]) s += tpShape(`M${x - 9} ${y} L${x} ${y - 9} L${x + 9} ${y} L${x} ${y + 9}Z`, dye, 'c', 2.2);
  for (const [x, y] of [[-78, -50], [0, -70], [78, -50]]) s += circ(x, y, 7, TP.snow[0], 2.6, TP.ink);
  return s;
}

/* ---------- the page ---------- */

// Where each of them sits (x), their size, and the floor; the king's hips,
// the prince's hips, about which they lean.
const P2V2 = { floor: 872, king: 262, kk: 2.9, prince: 748, pk: 3.3, princess: 1006, qk: 3.18, kLean: 15, pLean: -9 };

// The lamp, hanging from the roof. Its foot at (0,0).
function lampV2() {
  return ln(0, -300, 0, -62, INK, 7) + ln(0, -300, 0, -62, '#d9a844', 4) + pth('M-20 -50 L0 -66 L20 -50Z', '#d9a844', 2.4) + rct(-17, -50, 34, 42, '#ffe7a6', 2.4, INK, { rx: 4 }) +
    `<g class="flameV2">${pth('M0 -14 C-10 -24 -5 -34 0 -43 C5 -34 10 -24 0 -14Z', '#ff9d2e', 1.4, '#d9681a') + pth('M0 -18 C-4 -23 -2 -29 0 -33 C2 -29 4 -23 0 -18Z', '#fff2b0', 0, 'none')}</g>` + rct(-21, -8, 42, 8, '#d9a844', 2.2);
}
// The inside of the coach, close to: everything behind the people.
function coachV2() {
  // drawn at the size Part Four draws it, then brought nearer
  const fields = (id, sun) => p5WindowSky(id, 196, 420) + rct(-200, 190, 1600, 230, `url(#${id})`, 0, 'none') + (sun ? circ(sun, 366, 110, 'url(#glowWarm)', 0, 'none') + circ(sun, 366, 20, '#fff0bd', 0, 'none') : '');
  let s = coachInside4();
  s += coachWindow4(208, 214, 124, 196, fields('skyV2a', 300) + pth('M200 360 C240 350 300 358 340 346 L340 430 L200 430Z', '#8c7b8f', 1.6, '#665a6e') + pth('M200 380 C250 372 300 378 340 370 L340 430 L200 430Z', '#86653f', 2, '#5e4426') +
    [[226, 404, 8], [262, 398, 6], [310, 406, 9]].map(([x, y, w]) => stump(x, y, w)).join(''), .7);
  s += coachWindow4(884, 214, 156, 196, fields('skyV2b') + p5Evening(bareMountain(962, 426, 300, 176), .25), .5);
  s += velvetSeat4(-60, 470, 540, 400, 724) + velvetSeat4(516, 1100, 540, 400, 724);
  return g('translate(-290,-236) scale(1.5)', fineLines(s, .7));
}
// Page 2: “Do you know how my family came to be kings?” he asked the prince.
// Close to, inside the carriage at sunset. The king leans right across, one
// finger up and a twinkle in his eye; the prince, his chin in his hands,
// leans in to hear; and the princess, beside him, smiles with her eyes shut:
// she knows this story by heart. Tap the king: a golden thread spins out of
// his finger and weaves a crown. Tap the princess: she tells it along with
// him, word for word, until she is caught.
function p5Page2V2() {
  const P = P2V2, fy = P.floor;
  let s = coachV2();
  // the lamp, and the light that flares from it
  s += `<g class="flareV2" opacity="0">${circ(842, 150, 520, 'url(#glowWarm)', 0, 'none')}</g>` + circ(842, 150, 170, 'url(#glowWarm)', 0, 'none', { opacity: .8 });
  s += `<g transform="translate(842,0)"><g class="lampV2">${g('translate(0,196) scale(1.35)', lampV2())}</g></g>`;
  // the low sun, slanting in gold from the window and across the carriage
  s += '<linearGradient id="beamV2" gradientUnits="userSpaceOnUse" x1="120" y1="80" x2="600" y2="760"><stop offset="0" stop-color="#ffc478" stop-opacity=".3"/><stop offset="1" stop-color="#ffc478" stop-opacity="0"/></linearGradient>';
  s += pth('M52 98 L172 98 L740 800 L350 800Z', 'url(#beamV2)', 0, 'none', { 'pointer-events': 'none' });
  // where the threads spin, and the crown they make: behind everybody's heads
  s += `<g class="weaveV2" pointer-events="none"></g>`;
  // the princess: she knows how this story goes
  const pf = (eyes, mouth, more) => fineLines(princessV2(Object.assign({ eyes, brows: 'normal', mouth }, more)), .62);
  s += `<g data-tap="heartV2" data-px="1016" data-py="300"><g class="princessV2">${g(`translate(${P.princess},${fy}) scale(${P.qk})`, versionsV0('princessV2', {
    rest: pf('closed', 'smile'), small: pf('closed', 'small'), o: pf('closed', 'O'), say: pf('closed', 'say'),
    caught: fineLines(princessV2({ eyes: 'wide', look: -1, brows: 'shock', mouth: 'small' }, true), .62)
  }))}</g></g>`;
  // the prince, all ears
  const [legs, up] = princeV2({ eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, { L: 'chinV2', R: 'chinV2' });
  const wide = princeV2({ eyes: 'wide', look: -1, brows: 'shock', mouth: 'small' }, { L: 'chinV2', R: 'chinV2' })[1];
  const turned = princeV2({ eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' }, { L: 'chinV2', R: 'chinV2' })[1];
  s += g(`translate(${P.prince},${fy}) scale(${P.pk})`, fineLines(legs, .62) + `<g class="princeV2" transform="rotate(${P.pLean} 0 -92)">${versionsV0('pfaceV2', { rest: fineLines(up, .62), wide: fineLines(wide, .62), turned: fineLines(turned, .62) })}</g>`);
  // the king, leaning across to ask
  const twinkle = `<g class="twinkV2">${star4(23, -213, 6, '#fffbe6', { stroke: '#c9a44a', 'stroke-width': .8 })}</g>`;
  s += `<g data-tap="spinV2" data-px="${P.king + 90}" data-py="300">` + g(`translate(${P.king},${fy}) scale(${P.kk})`, fineLines(kingLapV2(), .66) + `<g class="kingV2" transform="rotate(${P.kLean} 0 -104)">${fineLines(kingUpV2() + twinkle, .66)}</g>`) + '</g>';
  return s;
}

/* ---------- what each tap does ---------- */

// How far the king, the prince and the princess are leaning (degrees).
function leanV2(svg, king, prince, princess = 0) {
  svg.querySelector('.kingV2').setAttribute('transform', `rotate(${f(king)} 0 -104)`);
  svg.querySelector('.princeV2').setAttribute('transform', `rotate(${f(prince)} 0 -92)`);
  svg.querySelector('.princessV2').setAttribute('transform', `rotate(${f(princess)} 1006 600)`);
}
// The page as it was before any tap.
function restV2(svg) {
  leanV2(svg, P2V2.kLean, P2V2.pLean);
  pickV0(svg, 'kfaceV2', 'say'); pickV0(svg, 'pfaceV2', 'rest'); pickV0(svg, 'princessV2', 'rest');
  svg.querySelector('.flareV2').setAttribute('opacity', 0);
  svg.querySelector('.lampV2').setAttribute('transform', '');
  svg.querySelector('.weaveV2').innerHTML = '';
}
// Draws the crown's threads, all still invisible, each one starting at the
// tip of the king's finger, looping through the air and ending along its own
// line of the crown. Gives back, for each, its two strokes, its whole length
// and how much of that is the loop.
function threadsV2(svg) {
  const C = CROWN_V2, box = svg.querySelector('.weaveV2');
  const m = svg.getScreenCTM().inverse().multiply(svg.querySelector('.tipV2').getScreenCTM());
  const x = (m.e - C.x) / C.k, y = (m.f - C.y) / C.k;
  box.innerHTML = `<g transform="translate(${C.x},${C.y}) scale(${C.k})"><g class="wovenV2" opacity="0">${wovenCrownV2()}</g></g>`;
  const inner = box.firstElementChild;
  return crownThreadsV2().map(([line, len], i) => {
    const [sx, sy] = line.match(/^M([-\d.]+) ([-\d.]+)/).slice(1).map(Number), side = i % 2 ? 1 : -1;
    const d = `M${f(x)} ${f(y)} C${f(x + side * (70 + i * 9))} ${f(y - 30)} ${f(x + side * (110 + i * 12))} ${f(y - 120 - i * 4)} ${f(x + side * 20)} ${f(y - 130 - i * 3)} S${f(x - side * (150 + i * 10))} ${f(y - 40 + i * 4)} ${f((x + sx) / 2 - side * 60)} ${f((y + sy) / 2)} S${f(sx - 50)} ${f(sy - 40 - i * 3)} ${sx} ${sy} ${line.replace(/^M[-\d.]+ [-\d.]+/, '')}`;
    inner.insertAdjacentHTML('beforeend', pth(d, 'none', 7, '#6b4716') + pth(d, 'none', 4.4, i % 3 === 1 ? '#fff0b8' : '#f2c043'));
    const two = [inner.lastElementChild.previousElementSibling, inner.lastElementChild], all = two[1].getTotalLength();
    const one = { two, all, loop: Math.max(0, all - len), at: 620 + i * 90 };
    threadV2(one, 0, 0);
    return one;
  });
}
// Shows only the part of a thread from a to b along it.
function threadV2(th, a, b) {
  for (const p of th.two) {
    p.style.display = b - a < 1 ? 'none' : '';
    p.setAttribute('stroke-dasharray', `0 ${f(a)} ${f(Math.max(0, b - a))} ${f(th.all * 2)}`);
  }
}
// Tap the king: he leans in further, the lamp flares, and golden threads spin
// out of the tip of his finger and weave themselves into a crown, which hangs
// there shining, comes undone and is gone. The prince can hardly believe it.
function tapSpinV2(c) {
  const svg = c.svg, C = CROWN_V2;
  let list = null;
  pickV0(svg, 'kfaceV2', 'talk');
  sceneV0(c, 5400, t => {
    leanV2(svg, trackV0(t, [[0, 15], [550, 21], [4500, 21], [5300, 15]]), trackV0(t, [[150, -9], [800, -13], [1900, -13], [2300, -5], [4500, -5], [5300, -9]]));
    svg.querySelector('.flareV2').setAttribute('opacity', f(trackV0(t, [[300, 0], [700, 1], [1500, .7], [2200, 1], [3600, .8], [4700, 0]])));
    svg.querySelector('.lampV2').setAttribute('transform', `rotate(${f(7 * Math.sin(t / 210) * Math.exp(-t / 1800))})`);
    if (t < 560) return;
    if (!list) list = threadsV2(svg);
    for (const th of list) threadV2(th, trackV0(t, [[th.at + 350, 0], [th.at + 1150, th.loop], [3900 + th.at * .2, th.loop], [4750, th.all]]), th.all * easeV0(t, th.at, th.at + 1150));
    svg.querySelector('.wovenV2').setAttribute('opacity', f(trackV0(t, [[2300, 0], [2900, 1], [3700, 1], [4200, 0]])));
  }, [
    [2250, () => { pickV0(svg, 'pfaceV2', 'wide'); }],
    [2700, () => { pickV0(svg, 'kfaceV2', 'smile'); c.sparks(C.x, C.y - 10, 16, ['#f6d365', '#fff6cf', '#e8b83c'], 150, 2.6); }, true],
    [4600, () => { pickV0(svg, 'pfaceV2', 'rest'); }]
  ], () => restV2(svg), 3200);
}
// Tap the princess: the king begins, “long, long ago…”, and she says every
// word along with him without a sound, her eyes shut. Then she feels them
// both looking: up goes her hand over her mouth. Caught!
function tapHeartV2(c) {
  const svg = c.svg, say = (i, word, k, p) => [[300 + i * 720, () => {
    pickV0(svg, 'kfaceV2', k); pickV0(svg, 'princessV2', p);
    for (const x of [210, 912]) c.pop(x + i * 104, 118, word, 40);
  }, true], [700 + i * 720, () => { pickV0(svg, 'kfaceV2', 'smile'); pickV0(svg, 'princessV2', 'rest'); }]];
  sceneV0(c, 5400, t => {
    // all three words are said by 2400; she is caught at 2900
    const laugh = t > 3200 && t < 4700 ? 1.1 * Math.sin((t - 3200) / 62) * (1 - easeV0(t, 3900, 4700)) : 0;
    leanV2(svg, trackV0(t, [[0, 15], [400, 17], [2300, 17], [3000, 12], [4700, 12], [5300, 15]]), trackV0(t, [[2500, -9], [3000, -2], [4700, -2], [5300, -9]]), trackV0(t, [[2850, 0], [3000, 3], [3300, 2], [4700, 2], [5200, 0]]) + laugh);
  }, [
    ...say(0, 'long,', 'o', 'o'), ...say(1, 'long', 'o', 'o'), ...say(2, 'ago…', 'talk', 'say'),
    [2560, () => { pickV0(svg, 'kfaceV2', 'side'); pickV0(svg, 'pfaceV2', 'turned'); }, true],
    [2900, () => { pickV0(svg, 'princessV2', 'caught'); }, true],
    [4750, () => { restV2(svg); }]
  ].sort((a, b) => a[0] - b[0]), () => restV2(svg), 3200);
}

/* ---------- beside the words ---------- */

// Somebody's head and shoulders with a bright scarf on, head at (0,0): the
// scarf is how we know the child again when she is old.
function bustV2(sp, r, scarf, coat, expr) {
  let s = pth(`M${f(-r * 1.75)} ${f(r * 5)} C${f(-r * 1.8)} ${f(r * 1.9)} ${f(-r * 1)} ${f(r * 1.45)} 0 ${f(r * 1.4)} C${f(r * 1)} ${f(r * 1.45)} ${f(r * 1.8)} ${f(r * 1.9)} ${f(r * 1.75)} ${f(r * 5)}Z`, coat, 2.4);
  if (sp.hairStyle === 'long') s = pth(`M${f(-r * 1.1)} 0 C${f(-r * 1.3)} ${f(r * 1.2)} ${f(-r * 1.3)} ${f(r * 1.7)} ${f(-r * 1.1)} ${f(r * 2.1)} L${f(r * 1.1)} ${f(r * 2.1)} C${f(r * 1.3)} ${f(r * 1.7)} ${f(r * 1.3)} ${f(r * 1.2)} ${f(r * 1.1)} 0Z`, sp.hair, 2.4) + s;
  s += rct(-r * .3, r * .8, r * .6, r * .7, sp.skin, 0, 'none');
  s += pth(`M${f(r * .1)} ${f(r * 1.5)} L${f(r * .62)} ${f(r * 2.7)} L${f(r * .1)} ${f(r * 2.8)} L${f(-r * .2)} ${f(r * 1.6)}Z`, scarf, 2.2) + pth(`M${f(-r * .82)} ${f(r * 1.06)} Q0 ${f(r * 1.5)} ${f(r * .82)} ${f(r * 1.06)} L${f(r * .9)} ${f(r * 1.5)} Q0 ${f(r * 2.05)} ${f(-r * .9)} ${f(r * 1.5)}Z`, scarf, 2.2);
  return s + head(sp, 0, 0, r, expr);
}
// Page 2, beside the words: how an old story stays alive. Three small pictures
// in a row. In each, somebody old tells a story (a little gold crown, on a
// golden thread, from mouth to ear) to a child; and the child, sixty years
// later, is the old one in the next picture, still in the same scarf. True: a
// grandparent and a grandchild are about sixty years apart, so a handful of
// tellings carries a story for hundreds of years, far longer than any one
// life. The crown is the king's own story, going down the line.
function dv5VigV2() {
  let s = vigSheet('How a Story Stays Alive', 502, 30);
  const W = 170, H = 206, top = 92, white = '#eceae4';
  const gran = { skin: '#f0cba4', hair: white, hairStyle: 'updo' }, girl = { skin: '#f3cfa8', hair: '#8a4f28', hairStyle: 'long' },
    boy = { skin: '#eec39a', hair: '#4a3020', hairStyle: 'tousled' }, last = { skin: '#f4d3b2', hair: '#c8692c', hairStyle: 'updo' };
  const scarves = ['#7d5a96', '#c0392b', '#3f7d4a', '#e0a52e'];
  const old = [gran, Object.assign({}, girl, { hair: white }), Object.assign({}, boy, { hair: white })], young = [girl, boy, last];
  for (let i = 0; i < 3; i++) {
    const x = 29 + i * 186, id = 'vV2p' + i;
    let p = rct(0, 0, W, H, ['#e6d3a8', '#eddcb0', '#f6e7bd'][i], 0, 'none');
    p += circ(66, 74, 76, 'rgba(255,244,206,.7)', 0, 'none');
    p += g('translate(60,66) rotate(7)', bustV2(old[i], 33, scarves[i], ['#a89a86', '#7f93a8', '#a8875e'][i], { eyes: 'open', look: 1, mouth: 'say', old: true }));
    p += g('translate(126,142) rotate(-7)', bustV2(young[i], 25, scarves[i + 1], ['#7f93a8', '#a8875e', '#8fa67a'][i], { eyes: 'open', look: -1, mouth: 'smile' }));
    // the story, on its thread from mouth to ear
    const d = 'M63 84 C84 92 104 92 104 104 C104 116 88 112 88 124 C88 132 93 136 100 141';
    p += pth(d, 'none', 6, '#6b4716') + pth(d, 'none', 3.4, '#f2c043');
    p += g('translate(131,62) scale(.3)', wovenCrownV2().replace(/stroke-width="[\d.]+"/g, m => `stroke-width="${f(Math.max(3, +m.slice(14, -1) * 2))}"`));
    s += `<clipPath id="${id}"><rect x="0" y="0" width="${W}" height="${H}" rx="12"/></clipPath>` + g(`translate(${x},${top})`, `<g clip-path="url(#${id})">${p}</g>` + rct(0, 0, W, H, 'none', 2.6, SEPIA, { rx: 12 }));
    // that same child, when she is old
    if (i < 2) s += pth(`M${x + 126} ${top + H + 8} Q${x + 178} ${top + H + 34} ${x + 232} ${top + H + 14}`, 'none', 3.4, scarves[i + 1], { 'stroke-linecap': 'round' }) +
      g(`translate(${x + 238},${top + H + 9}) rotate(-38)`, pth('M-13 -8 L0 0 L-13 8', 'none', 3.4, scarves[i + 1])) + note(x + 178, top + H + 56, '60 years later', 24, 'middle');
  }
  return s + note(300, 410, 'The child who listened grows old,', 26, 'middle') + note(300, 442, 'and tells it to the next child.', 26, 'middle');
}
