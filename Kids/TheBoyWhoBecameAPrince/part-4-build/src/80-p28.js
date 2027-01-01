/* ---------- page 28 ---------- */
// The picture is the one in p4Page27 (64-house.js): Boots, very small and very
// polite, and the ogre, as big as the room. What is new is his chest, which is
// drawn here by how full of himself he is, so that praise can blow him up like
// a balloon until a button goes.

// A point on a bezier curve, t of the way along it.
function bezN28(a, b, c, d, t) {
  const u = 1 - t, w = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
  return [w(0), w(1)];
}
// The front of his chest and belly, in ogreSide4's own measurements. puff is 0
// for the way he always stands, 1 for as big as he can go, and a little less
// than 0 for just after that.
function chestN28(puff) {
  const m = (a, b) => [a[0] + (b[0] - a[0]) * puff, a[1] + (b[1] - a[1]) * puff];
  return {
    neck: [-14, -440], a1: m([-80, -436], [-120, -470]), a2: m([-196, -408], [-340, -466]), front: m([-222, -326], [-392, -326]),
    b1: m([-238, -262], [-424, -216]), b2: m([-204, -196], [-356, -160]), belly: m([-130, -156], [-170, -160]),
    belt: m([-203, -218], [-350, -214]), buckle: m([-164, -184], [-272, -162])
  };
}
// Where his two top buttons are on it.
function buttonsN28(puff) {
  const c = chestN28(puff);
  return [bezN28(c.neck, c.a1, c.a2, c.front, .84), bezN28(c.front, c.b1, c.b2, c.belly, .08)];
}
// His shirt, his belly and his belt. gone: the second button has left.
function shirtN28(puff, gone) {
  const c = chestN28(puff), b = buttonsN28(puff), x = Math.max(0, puff), w = c.front[0], D = '#a8936a';
  let s = pth(`M${pt(c.neck)} C${pt(c.a1)} ${pt(c.a2)} ${pt(c.front)} C${pt(c.b1)} ${pt(c.b2)} ${pt(c.belly)} C-70 -128 40 -124 108 -150 L124 -404 C90 -444 30 -446 -14 -440Z`, OGRE.shirt, 3.2);
  // the bare belly below it
  const p = bezN28(c.front, c.b1, c.b2, c.belly, .52);
  s += pth(`M${pt(p)} C${f(p[0] + 20)} ${f(p[1] + 34)} -160 -166 -118 -150 C-60 -130 20 -130 60 -138 L40 -176 C-50 -170 ${f(-150 - 50 * x)} -196 ${pt(p)}Z`, OGRE.skin, 2.4);
  // creases: loose ones, and then the shirt pulled as tight as a drum
  s += pth(`M-90 -410 C${f(w * .68)} ${f(-380 - 20 * x)} ${f(w * .8)} -330 ${f(w * .81)} -280 M-50 -400 C${f(w * .43)} -360 ${f(w * .53)} -300 ${f(w * .52)} -236`, 'none', 2, D);
  if (puff > .3) for (const [i, [dx, dy]] of [[0, [70, -12]], [0, [66, 20]], [1, [72, -14]], [1, [74, 16]]]) s += pth(`M${f(b[i][0] + 14)} ${f(b[i][1] + dy * .2)} l${f(dx * puff)} ${f(dy * puff)}`, 'none', 2, D);
  b.forEach(([bx, by], i) => {
    if (!i || !gone) s += g(`translate(${f(bx + 4)},${f(by)}) rotate(${i ? -4 : -34 + 10 * x})`, ell(0, 0, 4.6, 8, GOLD, 1.8));
    else s += pth(`M${f(bx - 1)} ${f(by - 10)} q16 9 2 21 q-7 -10 -2 -21Z`, OGRE.skin, 2);
  });
  s += pth(`M${pt(c.belt)} C${f(-134 - 40 * x)} ${f(-160 + 8 * x)} 40 -136 136 -172 L140 -150 C50 -112 -100 -122 ${f(c.belt[0] + 31)} ${f(c.belt[1] + 38)}Z`, '#5a3a24', 2.6);
  return s + g(`translate(${pt(c.buckle)}) rotate(${f(34 - 8 * x)})`, rct(-9, -14, 20, 28, GOLD, 2.4, INK, { rx: 4 }));
}
// The ogre of page 28: ogreSide4 with this chest in place of its own, and two
// more looks for his one visible eye: shut with bliss, and wide open.
function ogreN28() {
  let s = ogreSide4();
  const a = s.indexOf('<g class="puffed427">'), b = s.indexOf('<path d="M-18 -444');
  s = s.slice(0, a) + `<g class="shirtN28">${shirtN28(0)}</g>` + s.slice(b);
  const S = OGRE.skin;
  const bliss = ell(-34, -31, 17, 17, S, 0, 'none') + pth('M-49 -27 Q-34 -12 -20 -27 M-49 -27 l-7 3 M-44 -20 l-5 6', 'none', 3) + pth('M-60 -50 Q-40 -66 -10 -54', 'none', 9, SELLER_INK) + ell(24, -6, 14, 8, '#d98f86', 0, 'none', { opacity: .55 });
  const gawp = ell(-34, -30, 17, 17, '#f3edc8', 2.6) + circ(-42, -26, 4.4, INK, 0, 'none') + circ(-40.6, -28, 1.4, '#fff', 0, 'none') + ell(-22, 46, 12, 14, '#5a1f22', 2.6);
  return s.replace('<g class="hat422">', `<g class="blissN28">${bliss}</g><g class="gawpN28">${gawp}</g><g class="hat422">`);
}
const buttonN28 = k => circ(0, 0, 11 * k, GOLD, 2.4) + circ(0, 0, 7 * k, 'none', 1.4, '#8a6420') + [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]].map(([x, y]) => circ(x * k, y * k, 1.3 * k, INK, 0, 'none')).join('');

// Page 28: Boots decided it was time to deal with this ogre. “I hear you can
// turn into anything you like,” he said. “Is that really true?” Tap either of
// them: Boots praises him, and with each word he swells, until a button goes:
// ping off the portrait, ping off the beam, and down in front of Boots. Then
// pffft, all the air comes out of him again. Tap the portrait and it tips.
function pN28() {
  const [x, y, k] = PLACE427.ogre;
  let s = longRoom({ light: 'clear', noTable: true }).replace('<g class="portrait">', '<g class="portrait" data-tap="tip427" data-px="640" data-py="90">');
  s += `<g data-tap="praiseN28" data-px="800" data-py="120"><g class="swayN28">${g(`translate(${x},${y}) scale(${k})`, fineLines(ogreN28(), .95))}</g></g>`;
  // the air coming out of him, all over Boots
  s += `<g class="airN28" style="pointer-events:none">${[[560, 400, .5], [600, 440, .36], [540, 452, .3], [590, 380, .28]].map(([a, b, r], i) => g(`translate(${a},${b}) scale(${r})`, `<g class="puff${i % 2}N28">${fineLines(bigPuff4(), .8)}</g>`)).join('')}</g>`;
  s += `<g data-tap="praiseN28" data-hint="no">${rct(200, 560, 190, 226, 'transparent', 0, 'none')}<g class="leanN28">${bootsHere427(true).replace('class="catnod catsays"', 'class="catnod catsays polN28"')}</g></g>`;
  return s + '<g class="flyN28" style="pointer-events:none"></g>';
}

// The scene, by the clock: three bits of praise, then the button.
const PRAISE_N28 = [[100, 'So clever!', .34], [950, 'So BIG!', .66], [1800, 'So handsome!', 1]];
const PING_N28 = 2700, DOWN_N28 = 3560, BACK_N28 = 4900, END_N28 = 5500;
// How full he is, t milliseconds after the tap.
function puffAtN28(t) {
  if (t < PING_N28) {
    let p = 0;
    for (const [at, , to] of PRAISE_N28) {
      const u = (t - at - 260) / 420;
      if (u > 0) p += (to - p) * (u >= 1 ? 1 + .05 * Math.sin((t - at) / 60) * Math.exp(-(u - 1) * 2) : u * u * (3 - 2 * u));
    }
    // right at the end he is holding his breath, and everything is straining
    return p + (t > 2400 ? .02 * Math.sin(t / 18) : 0);
  }
  const u = (t - PING_N28) / 1000;
  if (u < .85) return 1 - 1.5 * Math.sin(u / .85 * Math.PI / 2) + .07 * Math.sin(u * 46);
  return -.5 * Math.exp(-(u - .85) * 3.4) * Math.cos((u - .85) * 7);
}
// Where the button is: off his chest, off the portrait's frame, off the beam,
// down to the floor with one little bounce, and there it lies. At the end it
// hops back where it belongs.
function buttonAtN28(t) {
  const at = puff => { const b = buttonsN28(puff)[1], [x, y, k] = PLACE427.ogre; return [x + b[0] * k, y + b[1] * k]; };
  const leg = (a, b, t0, ms, up) => { const u = Math.min(1, (t - t0) / ms); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - up * 4 * u * (1 - u)]; };
  const chest = at(1), frame = [572, 214], beam = [452, 44], floor = [470, 766], rest = [438, 770], T = PING_N28;
  if (t < T + 150) return leg(chest, frame, T, 150, 0);
  if (t < T + 340) return leg(frame, beam, T + 150, 190, 0);
  if (t < T + 660) return leg(beam, floor, T + 340, 320, 20);
  if (t < BACK_N28) return leg(floor, rest, T + 660, 200, 46);
  return leg(rest, at(0), BACK_N28, END_N28 - BACK_N28, 120);
}
function tapPraiseN28(c) {
  const pg = c.pg, p = pg.classList, q = sel => pg.querySelector(sel);
  if (pg._busyN28) return;
  if (reduceMotion.matches) {
    PRAISE_N28.forEach(([, word], i) => c.pop(300, 520 - i * 62, word, 42));
    return;
  }
  pg._busyN28 = true;
  PRAISE_N28.forEach(([at, word, to]) => {
    c.pop(270 + 40 * to, 590 - 200 * to, word, 34 + 22 * to, at);
    c.later(() => playMouth(pg.querySelectorAll('.polN28 .catlow'), 700, catTalk, true), at);
  });
  c.pop(570, 690, 'creeeak…', 46, 2000);
  c.pop(510, 260, 'ping!', 46, PING_N28 + 150);
  c.pop(430, 130, 'ping!', 40, PING_N28 + 340);
  c.pop(500, 756, 'tink.', 34, DOWN_N28 - 200);
  c.pop(560, 460, 'pffffFFFFT!', 74, PING_N28 + 260);
  c.pop(330, 530, 'yours, I think.', 36, BACK_N28 - 120);
  p.add('blissfulN28');
  const t0 = performance.now(), fly = q('.flyN28'), shirt = q('.shirtN28'), sway = q('.swayN28');
  const once = {};
  const when = (t, at, fn) => { if (t >= at && !once[at]) { once[at] = true; fn(); } };
  const step = () => {
    const t = performance.now() - t0, on = t < END_N28 && pg.isConnected;
    if (!on) {
      shirt.innerHTML = fineLines(shirtN28(0), .95);
      sway.removeAttribute('transform');
      fly.innerHTML = '';
      p.remove('blissfulN28', 'gawpingN28', 'blowingN28', 'glanceN28');
      pg._busyN28 = false;
      return;
    }
    const puff = puffAtN28(t), gone = t > PING_N28;
    shirt.innerHTML = fineLines(shirtN28(puff, gone), .95);
    // he rises on his toes as he fills, and sags as he empties
    const tall = 1 + .035 * puff, wide = 1 + .03 * puff;
    sway.setAttribute('transform', `translate(938,776) rotate(${f(1.6 * puff)}) scale(${wide.toFixed(4)},${tall.toFixed(4)}) translate(-938,-776)`);
    when(t, PING_N28, () => { p.remove('blissfulN28'); p.add('gawpingN28'); c.once(pg, 'tipping419', 2200); });
    when(t, PING_N28 + 150, () => c.sparks(572, 214, 8, [GOLD, '#fff4c0'], 70, 3));
    when(t, PING_N28 + 180, () => c.once(pg, 'blowingN28', 1000));
    when(t, PING_N28 + 340, () => c.sparks(452, 44, 8, [GOLD, '#fff4c0'], 70, 3));
    when(t, DOWN_N28 + 250, () => p.add('glanceN28'));
    when(t, BACK_N28 - 150, () => p.remove('glanceN28'));
    when(t, BACK_N28 - 120, () => playMouth(pg.querySelectorAll('.polN28 .catlow'), 650, catTalk, true));
    when(t, END_N28 - 250, () => p.remove('gawpingN28'));
    if (gone) {
      const [x, y] = buttonAtN28(t), lying = t > DOWN_N28 && t < BACK_N28;
      fly.innerHTML = (lying ? ell(x, y + 7, 15, 4, 'rgba(30,20,10,.3)', 0, 'none') : '') + g(`translate(${f(x)},${f(y)})` + (lying ? ' scale(1,.5)' : ` rotate(${f(t * 1.3)}) scale(${f(.35 + .65 * Math.abs(Math.cos(t / 70)))},1)`), buttonN28(1.25));
    }
    requestAnimationFrame(step);
  };
  step();
}
const TAPS_N28 = { praiseN28: tapPraiseN28, tip427: tapTip427 };
const NOTE_N28 = 'The long room: Boots sitting politely, his tail curled round his boots, and the enormous ogre puffing out his chest. Tap either of them and Boots flatters him, “So clever! So BIG! So handsome!”, and with each word the ogre swells like a balloon, eyes shut with pleasure, until a button goes: ping off the old lord’s portrait, ping off the beam, and down in front of Boots. Pffft, out comes all the air, Boots’s fur blowing back; he gives us one tiny look, and hands the button back. Tap the portrait and it tips. Beside it, a lion and a cat to scale: five cats high, and as heavy as forty.';
