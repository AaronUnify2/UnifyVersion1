/* =====================================================================
   PART FIVE · BOOTS IN THE MARGIN, GETTING THE HOUSE READY
   While the king tells his tale in the carriage (pages 1 to 42), Boots is
   at the old lord's house getting it ready for them (Aaron's answer):
   1. dozing on the doorstep, in the last of the sun (pages 1 to 6);
   2. finding a stub of chalk (pages 9 to 19);
   3. chalking WELCOME on the back of the KEEP OUT sign, one more letter on
      each page, shuffling along as he goes (pages 20 to 28);
   4. waiting on the doorstep, neat and proud, his boots polished (pages 30
      to 42), until the carriage comes on page 43, where tapping the sign
      flips it over.
   Each pose is different from the one before. They are drawn like
   marginBoots's own poses, in the same corner and at the same size: feet
   on the ground at (0, 0), and his head and tail wrapped (chead, ctail) so
   they move when he is tapped. marginBoots looks a page's pose up in
   P5_MARGIN (the build adds that one line to it: see build.mjs).
   ===================================================================== */

// Page 43's chalk colour, so the letters match the sign's back there.
const P5_CHALK = '#fbf8ef';

// A stub of white chalk, worn round at the writing end, centred at (x, y)
// and turned a degrees.
function p5ChalkStub(x, y, a = 0, k = 1) {
  return g(`translate(${f(x)},${f(y)}) rotate(${f(a)}) scale(${f(k)})`,
    pth('M-4.5 -9 L4.5 -9 L4.5 6 Q0 11 -4.5 6Z', P5_CHALK, 1.8) + ln(-3, -4, 3, -4, '#cfc6b0', 1.4));
}

// The house's doorstep, as on Part Four's last page: pale stone with a
// lighter top, from x0 to x1. Its top, where Boots sits, is at y = 0.
function p5Doorstep(x0, x1) {
  const w = x1 - x0;
  return rct(x0, 0, w, 20, '#cfc3a6', 2.4) + rct(x0, -6, w, 8, '#e6dcc2', 2.2) +
    pth(`M${f(x0 + w * .28)} 4 l4 6 l-2 7 M${f(x0 + w * .8)} 3 l-3 7`, 'none', 1.4, '#9a8e72');
}

// Boots sitting up, front on, in his boots, as bootsCat's 'sit' draws him,
// but with his own tail, and without his front legs or head, so that each
// pose can place them.
function p5SitBody(tail) {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = `<g class="ctail">${tail}</g>`;
  s += pth('M-26 0 C-34 -22 -26 -48 -14 -58 L14 -58 C26 -48 34 -22 26 0 Q0 4 -26 0Z', F, 2.4);
  s += pth('M-25 -30 Q-19 -33 -14 -28 M-27 -18 Q-20 -21 -16 -15 M25 -30 Q19 -33 14 -28 M27 -18 Q20 -21 16 -15', 'none', 2, D);
  s += pth('M-12 -58 C-16 -40 -10 -20 0 -14 C10 -20 16 -40 12 -58Z', W, 0, 'none');
  for (const side of [-1, 1]) s += sitBoot(side);
  return s;
}

// One front leg, straight down to a white paw, as in bootsCat's 'sit'.
function p5FrontLeg(lx) {
  return ln(lx, -34, lx, -3, INK, 11) + ln(lx, -34, lx, -3, CAT.fur, 7.5) + ln(lx, -14, lx, -3, CAT.white, 7.5) +
    ln(lx - 2, -1, lx - 2, -5, INK, 1) + ln(lx + 2, -1, lx + 2, -5, INK, 1);
}

// One of his back boots, side on, toe pointing left, the ankle at (ax, ay):
// as bootLeg draws the foot, with just the top of the boot showing.
function p5BackBoot(ax, ay) {
  return limb(`M${ax + 4} ${ay - 18} L${ax} ${ay - 4}`, 15, LEATHER.boot) +
    pth(`M${ax + 8} ${ay - 3} L${ax - 5} ${ay - 4} Q${ax - 20} ${ay - 1} ${ax - 21} ${ay + 8} L${ax + 8} ${ay + 8}Z`, LEATHER.boot, 2.4) +
    pth(`M${ax + 8} ${ay + 9} L${ax - 21} ${ay + 9}`, 'none', 3.4, LEATHER.sole) + pth(`M${ax - 6} ${ay} q-6 0 -9 3`, 'none', 1.4, LEATHER.shine) +
    pth(`M${ax - 6} ${ay - 11} L${ax + 10} ${ay - 13}`, 'none', 4.5, LEATHER.strap) + rct(ax - 1, ay - 15, 6.5, 6.5, GOLD, 1.1);
}

// 1. Dozing on the doorstep, curled up in the last of the sun: eyes shut,
// a front paw under his chin, his tail over his back, and his booted back
// feet sticking out behind.
function p5MarginDoze() {
  const F = CAT.fur, D = CAT.dark, W = CAT.white;
  let s = p5Doorstep(-64, 50);
  s += p5BackBoot(-38, -11) + p5BackBoot(-27, -8);
  s += ell(-2, -22, 42, 20, F, 2.4);
  for (let i = 0; i < 4; i++) s += pth(`M${8 - i * 12} -40 Q${4 - i * 12} -32 ${8 - i * 12} -26`, 'none', 2.2, D);
  s += ell(20, -5, 9, 5, W, 1.6) + pth('M25 -6 l0 4 M20 -5 l0 4', 'none', 1, INK);
  s += `<g class="ctail">${limb('M-44 -18 C-42 -30 -32 -37 -14 -39 C0 -40 12 -38 18 -33', 7, F) + pth('M-36 -34 L-33 -29 M-20 -39 L-19 -33 M-4 -40 L-4 -34', 'none', 2, D)}</g>`;
  s += `<g class="chead">${catHead(30, -27, 16, 'closed') + pth('M26 -16 Q30 -13 34 -16', 'none', 1.4)}</g>`;
  // z… z… z…, drifting up from his nose
  for (const [x, y, z] of [[34, -54, 15], [28, -72, 19], [36, -94, 24]]) s += note(x, y, 'z', z, 'middle');
  return s;
}

// 2. Finding a stub of chalk: on his feet, holding it up high to look at
// it, eyes wide, with a twinkle on it.
BOOTS_POSES.find5 = Object.assign({}, BOOTS_POSES.stand, {
  head: [-2, -127, 8],
  arms: [[[-16, -98], [-33, -80], [-22, -63]], [[16, -98], [38, -108], [42, -132]]]
});
function p5MarginFind() {
  let s = bootsUp('find5', { eyes: 'upRight' });
  s += p5ChalkStub(44, -144, 14);
  s += star4(60, -146, 10, '#fff6c8') + star4(62, -124, 5, '#fff6c8');
  return s;
}

// 3. Chalking WELCOME on the back of the KEEP OUT sign: the board propped
// up against the wall, bare wood, with its nail hole; Boots sitting beside
// it, tongue out, writing. n: how many letters are done (1 to 7). He
// shuffles along the board as he goes, so his chalk is always at the end
// of the newest letter. When all seven are done, he underlines the word
// and signs it with his paw print, as it is on page 43.
const P5_WELCOME = [['W', 1.0], ['E', .68], ['L', .66], ['C', .74], ['O', .8], ['M', .96], ['E', .68]];
const P5_BOARD = { x0: -96, x1: 4, y0: -50, y1: -2, size: 16, base: -21 };
function p5MarginChalk(n) {
  const B = P5_BOARD, F = CAT.fur, done = n >= P5_WELCOME.length;
  // the board, as the sign's back on page 43
  let s = rct(B.x0, B.y0, B.x1 - B.x0, B.y1 - B.y0, '#b88f5a', 2.6, INK, { rx: 3 }) +
    pth(`M${B.x0 + 6} ${B.y0 + 10} h42 M${B.x0 + 54} ${B.y0 + 10} h40 M${B.x0 + 8} ${B.y1 - 9} h36 M${B.x0 + 50} ${B.y1 - 9} h46`, 'none', 1.3, '#8d6a3a') +
    circ(B.x0 + 9, B.y0 + 8, 2.8, '#4d555b', 1) + circ(B.x1 - 8, B.y0 + 7, 2.2, '#2c2016', 0, 'none');
  // the letters so far, each in its own place, so the word grows by a
  // letter a page without moving
  let x = B.x0 + 8, end = x;
  P5_WELCOME.forEach(([ch, w], i) => {
    if (i < n) {
      s += `<text x="${f(x + w * B.size / 2)}" y="${B.base}" text-anchor="middle" font-family="${HAND}" font-weight="bold" font-size="${B.size}" fill="${P5_CHALK}" stroke="${P5_CHALK}" stroke-width=".5">${ch}</text>`;
      end = x + w * B.size;
    }
    x += w * B.size;
  });
  if (done) {
    s += pth(`M${B.x0 + 9} ${B.base + 6} Q${f((B.x0 + end) / 2)} ${B.base + 3} ${f(end - 4)} ${B.base + 7}`, 'none', 2.2, P5_CHALK, { 'stroke-linecap': 'round', opacity: .9 });
    s += onePawPrint(end - 16, B.base + 16, -8, 10, .95, P5_CHALK);
  }
  // a little chalk dust fallen under the board
  s += circ(end - 5, 2, 1.4, P5_CHALK, 0, 'none') + circ(end + 3, 3.4, 1.1, P5_CHALK, 0, 'none') + circ(end - 1, 4.6, .9, P5_CHALK, 0, 'none');
  // Boots, sitting just right of where he is writing, his tail round his feet
  const bx = end + 34;
  let cat = p5SitBody(limb('M18 -6 C34 2 22 9 0 8 C-14 8 -24 5 -28 -2', 8, F) + pth('M14 7 L14 12 M-6 7 L-6 12', 'none', 2, CAT.dark));
  cat += p5FrontLeg(9);
  // head on one side, eyes on his work, tongue poking out
  cat += `<g class="chead">${g('rotate(-12 0 -56)', catHead(0, -74, 22, 'open') + ell(-5, -61.5, 3.4, 2.8, CAT.pink, 1.2))}</g>`;
  // his writing arm, reaching across to the board, chalk in paw
  // (the chalk's tip touches the end of the newest letter)
  const paw = done ? [end - bx + 10, B.base + 9] : [end - bx + 12, B.base - 13];
  cat += catArm([-10, -52], [-22, -44], paw) + p5ChalkStub(paw[0] - 5, paw[1] + 4, 45, .75);
  s += g(`translate(${f(bx)},0)`, cat);
  return s;
}

// 4. Waiting on the doorstep, neat and proud: sitting up tall, chest out,
// chin up and pleased with himself, his boots polished till they shine,
// the little bit of chalk left set down tidily beside him.
function p5MarginWait() {
  const F = CAT.fur, D = CAT.dark;
  let s = p5Doorstep(-50, 56);
  s += p5ChalkStub(-38, -8, 80);
  let cat = p5SitBody(limb('M18 -6 C40 -2 44 6 20 8 C4 9 -14 8 -22 4', 8, F) + pth('M30 3 L31 8 M14 6 L14 11', 'none', 2, D));
  // his chest puffed out
  cat += pth('M-13 -60 C-19 -40 -12 -18 0 -12 C12 -18 19 -40 13 -60Z', CAT.white, 0, 'none');
  cat += p5FrontLeg(-9) + p5FrontLeg(9);
  // chin up: his head a little higher, and pleased
  cat += `<g class="chead">${catHead(0, -80, 22, 'smug')}</g>`;
  cat += pth('M-6 -68 Q0 -64 6 -68', 'none', 1.5);
  // the shine on his polished boots
  for (const side of [-1, 1]) cat += star4(side * 23 + side * 5, -11, 5.5, '#fff6c8') + pth(`M${side * 20} -24 l${side * 2} 9`, 'none', 2, '#c88a52');
  s += g('translate(4,-2)', cat);
  return s;
}

// What marginBoots needs for each: draw, size (times the sitting Boots),
// how far to move him along and down (in B), and how high above his feet
// the spot to tap reaches (in B).
const P5_MARGIN = {
  doze: { draw: p5MarginDoze, size: 1.1, dx: 0, dy: -.1, top: 2 },
  find: { draw: p5MarginFind, size: .74, dx: -.1, dy: 0, top: 3.1 },
  wait: { draw: p5MarginWait, size: .96, dx: -.1, dy: -.15, top: 2.9 }
};
for (let n = 1; n <= P5_WELCOME.length; n++) P5_MARGIN['chalk' + n] = { draw: () => p5MarginChalk(n), size: .88, dx: .05, dy: 0, top: 2.4 };
