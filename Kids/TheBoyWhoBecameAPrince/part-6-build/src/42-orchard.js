/* =====================================================================
   PART SIX, new pages (30 December 2026): the Autumn season page, and
   page 19, the long table and its apple pies.
   ===================================================================== */

/* ---------- things for both pages ---------- */

// An apple, r its radius, centred at (0, 0), with its stalk; leaf: a green
// leaf on the stalk.
function appleAutumn6(r, col = '#c8392f', leaf = false) {
  let s = ln(0, -r * .7, r * .14, -r * 1.42, SEPIA, Math.max(1.4, r * .15));
  if (leaf) s += pth(`M${f(r * .1)} ${f(-r * 1.2)} Q${f(r * .6)} ${f(-r * 1.9)} ${f(r * 1.4)} ${f(-r * 1.5)} Q${f(r * .9)} ${f(-r * .95)} ${f(r * .1)} ${f(-r * 1.2)}Z`, '#5f9a3e', Math.max(1, r * .08), SEPIA);
  s += pth(`M0 ${f(-r * .78)} C${f(r * .5)} ${f(-r * 1.16)} ${f(r * 1.12)} ${f(-r * .7)} ${f(r)} ${f(r * .1)} C${f(r * .9)} ${f(r * .8)} ${f(r * .4)} ${f(r * 1.08)} 0 ${f(r * .92)} C${f(-r * .4)} ${f(r * 1.08)} ${f(-r * .9)} ${f(r * .8)} ${f(-r)} ${f(r * .1)} C${f(-r * 1.12)} ${f(-r * .7)} ${f(-r * .5)} ${f(-r * 1.16)} 0 ${f(-r * .78)}Z`, col, Math.max(1.3, r * .1), SEPIA);
  s += pth(`M${f(-r * .3)} ${f(-r * .66)} Q0 ${f(-r * .5)} ${f(r * .3)} ${f(-r * .66)}`, 'none', Math.max(1, r * .08), 'rgba(80,20,10,.6)');
  return s + ell(-r * .42, -r * .2, r * .17, r * .28, 'rgba(255,255,255,.6)', 0, 'none');
}
// A leaf just turning: one half still green, the other gone gold and red.
// Stalk down, about 2.2 r tall, its middle at (0, 0).
function turningLeafAutumn6(r) {
  // the edge, up one side with little teeth
  const side = k => {
    let d = `M0 ${f(r * .85)}`;
    const pts = [[.34, .74], [.3, .6], [.64, .42], [.56, .28], [.76, .04], [.62, -.08], [.68, -.36], [.5, -.42], [.42, -.74], [.26, -.74], [0, -1.12]];
    for (const [x, y] of pts) d += ` L${f(k * x * r)} ${f(y * r)}`;
    return d + 'Z';
  };
  let s = pth(`M0 ${f(r * .8)} Q${f(r * .04)} ${f(r * 1.1)} ${f(-r * .16)} ${f(r * 1.34)}`, 'none', r * .1, SEPIA);
  s += pth(side(-1), '#8fb04a', r * .07, SEPIA) + pth(side(1), '#e6962c', r * .07, SEPIA);
  s += pth(`M${f(r * .06)} ${f(-r * .9)} L${f(r * .4)} ${f(-r * .66)} L${f(r * .3)} ${f(-r * .3)} L${f(r * .06)} ${f(-r * .4)}Z M${f(r * .1)} ${f(r * .3)} L${f(r * .5)} ${f(r * .1)} L${f(r * .5)} ${f(r * .4)}Z`, '#cf4f22', 0, 'none');
  let v = `M0 ${f(r * .84)} L0 ${f(-r * .98)}`;
  for (const [y, l] of [[.5, .42], [.14, .52], [-.24, .44], [-.58, .28]]) v += ` M0 ${f(y * r)} L${f(-l * r)} ${f((y - .24) * r)} M0 ${f(y * r)} L${f(l * r)} ${f((y - .24) * r)}`;
  return s + pth(v, 'none', r * .05, SEPIA);
}

/* ---------- season page: Autumn ---------- */

// Where things stand on the page.
const TREE_Autumn6 = { x: 770, gy: 692, h: 570 };
const BOOTS_Autumn6 = { x: 628, y: 742, k: 1.3 };
// the apple that drops: it hangs just over Boots's head
const DROP_Autumn6 = { x: 628, y: 496, r: 17 };

// A swallow sitting on a rail, facing right, its feet at (0, 0): dark blue
// back, cream front, red throat, the long tail hanging down behind.
function swallowSitAutumn6() {
  let s = pth('M-12 -10 L-30 20 L-18 8 L-20 26 L-5 -4Z', '#1f2c58', 1.4, INK);
  s += pth('M-12 -6 C-16 -22 -4 -38 8 -38 C18 -36 18 -14 8 -4 C2 0 -8 0 -12 -6Z', '#f4ead6', 1.6, INK);
  s += pth('M-14 -4 C-18 -22 -6 -40 8 -39 C6 -26 0 -14 -18 8Z', '#24346a', 1.6, INK);
  s += circ(8, -38, 9, '#24346a', 1.6, INK) + pth('M10 -36 C16 -38 18 -34 15 -30 L8 -29 C5 -32 6 -35 10 -36Z', '#b5452f', 0, 'none');
  s += pth('M16 -41 L23 -39 L16 -36Z', INK, 0, 'none') + circ(11, -41, 1.6, '#fff', 0, 'none') + circ(11.4, -41, .8, INK, 0, 'none');
  return s + pth('M-1 -2 l-1 3 M4 -3 l0 4', 'none', 1.6, INK);
}
// The orchard ladder, from its foot to the leaves: two poles and rungs.
function ladderAutumn6(x1, y1, x2, y2, w) {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * w / 2, ny = Math.cos(a) * w / 2, n = 9;
  let s = '';
  for (let i = 1; i < n; i++) {
    const t = i / n, k = 1 - t * .3, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
    s += ln(x - nx * k, y - ny * k, x + nx * k, y + ny * k, INK, 8) + ln(x - nx * k, y - ny * k, x + nx * k, y + ny * k, '#c49a5a', 5);
  }
  for (const k of [-1, 1]) {
    const d = `M${f(x1 + k * nx)} ${f(y1 + k * ny)} L${f(x2 + k * nx * .7)} ${f(y2 + k * ny * .7)}`;
    s += pth(d, 'none', 10.5, INK) + pth(d, 'none', 7, '#b0844f');
  }
  return s;
}

function pAutumn6() {
  const T = TREE_Autumn6, B = BOOTS_Autumn6, D = DROP_Autumn6;
  let s = `<linearGradient id="skyAutumn6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0d2"/><stop offset=".42" stop-color="#d3dcd2"/><stop offset=".62" stop-color="#f6dfa6"/></linearGradient>`;
  s += rct(0, 0, 1200, 800, 'url(#skyAutumn6)', 0, 'none');
  s += cloud(262, 196, 84);
  // the mountain, its saplings in autumn colours
  s += mountain6('saplings', { season: 'autumn', cx: 420, by: 520, w: 900 });
  // the lower slopes, in tawny grass
  s += pth('M100 520 C300 500 620 516 1100 494 L1100 800 L100 800Z', '#d6c06c', 2, '#9a8340');
  s += pth('M100 612 C360 588 760 604 1100 584 L1100 800 L100 800Z', '#c6b25a', 2, '#8a7638');
  const r = rng(6901);
  let far = '', near = '';
  for (let i = 0; i < 330; i++) {
    const x = 150 + r() * 900, y = 524 + r() * 230, h = 6 + (y - 520) * .07;
    const t = `M${f(x)} ${f(y)} l${f(-h * .3)} ${f(-h)} M${f(x)} ${f(y)} l${f(h * .3)} ${f(-h * 1.2)}`;
    if (i % 2) far += t; else near += t;
  }
  s += pth(far, 'none', 1.8, '#a08a3e') + pth(near, 'none', 1.8, '#ecdc96');
  // seed heads by the hundred, further up the slope
  for (let i = 0; i < 22; i++) { const x = 170 + r() * 380, y = 538 + r() * 44; s += flowerPlant6(['poppy', 'cornflower', 'daisy'][i % 3], x, y, 22 + (y - 530) * .5, { seed: true }); }
  // the fence, with the swallows gathering on its top rail to leave: tap
  // them and they lift, wheel round and settle again
  s += fence(150, 652, 560);
  let sw = '';
  [[214, 1], [262, 1], [306, -1], [350, 1], [388, 1], [436, -1], [480, 1]].forEach(([x, k], i) => {
    sw += `<g transform="translate(${x},590)"><g class="Autumn6-bird" style="--dx:${(i % 2 ? 1 : -1) * (26 + i * 5)}px;--dy:${-(150 + (i * 53) % 90)}px;--d:${(i * 70) % 260}ms">` +
      `<g class="Autumn6-sit">${g(`scale(${f(k * 1.12)},1.12)`, swallowSitAutumn6())}</g><g class="Autumn6-fly">${g(`translate(0,-20) rotate(${-14 * k}) scale(${f(k * .95)},.95)`, swallowFr6())}</g></g></g>`;
  });
  // others already up, circling
  let up = '';
  for (const [x, y, k, a] of [[250, 330, .6, -16], [330, 268, .52, -8], [430, 300, .6, 10], [500, 238, .44, -14], [376, 366, .5, 4]]) up += g(`translate(${x},${y}) rotate(${a}) scale(${k})`, swallowFr6());
  s += `<g data-tap="swallowsAutumn6" data-px="340" data-py="470">${rct(180, 510, 340, 120, 'transparent', 0, 'none')}<g class="Autumn6-up">${up}</g>${sw}</g>`;
  // the apple tree, heavy with fruit; the ladder is up in its leaves
  s += ell(T.x + 10, T.gy + 4, 200, 20, 'rgba(90,70,20,.28)', 0, 'none');
  s += trunk(T.x, T.gy, 34, T.h * .48);
  s += ladderAutumn6(944, 726, 884, 390, 58);
  const cy = T.gy - T.h * .66, rx = T.h * .45, ry = T.h * .35;
  let tree = canopy(T.x, cy, rx, ry, 234, 'summer', undefined, undefined, true);
  // a few leaves turning already
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * .92; tree += g(`translate(${f(T.x + Math.cos(a) * rx * d)},${f(cy + Math.sin(a) * ry * d)}) rotate(${f(r() * 360)})`, autumnLeafFr6(['#e8b83a', '#d9822b', '#c8c04a'][i % 3])); }
  // the apples, none on top of another
  const spots = [];
  for (let i = 0; i < 900 && spots.length < 40; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * .95, x = T.x + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    if (spots.every(p => Math.hypot(p[0] - x, p[1] - y) > 48) && Math.hypot(D.x - x, D.y - y) > 60) spots.push([x, y]);
  }
  spots.forEach(([x, y], i) => { tree += g(`translate(${f(x)},${f(y)}) rotate(${f((r() - .5) * 30)})`, appleAutumn6(14.5, ['#c8392f', '#d9502c', '#b52a26'][i % 3], i % 3 === 0)); });
  s += `<g data-tap="appleAutumn6" data-px="${T.x}" data-py="180">${tree}</g>`;
  // baskets, full, and one apple that rolled
  s += basket(1000, 716, 86, 38, 'apples', 6902) + basket(870, 752, 116, 50, 'apples', 6903);
  for (const [x, y] of [[760, 744], [790, 728], [710, 716]]) s += ell(x, y + 11, 12, 3, 'rgba(90,70,20,.3)', 0, 'none') + g(`translate(${x},${y}) rotate(${x % 50})`, appleAutumn6(12));
  // fallen leaves
  for (let i = 0; i < 26; i++) { const x = 560 + r() * 470, y = 690 + r() * 74; s += g(`translate(${f(x)},${f(y)}) rotate(${f(r() * 360)}) scale(1.2)`, autumnLeafFr6(['#e8b83a', '#d9822b', '#c0502a'][i % 3])); }
  // Boots, asleep to the danger, right under the lowest apple
  s += ell(B.x, B.y + 3, 52, 8, 'rgba(90,70,20,.32)', 0, 'none');
  s += `<g data-tap="appleAutumn6" data-px="${B.x}" data-py="560"><g transform="translate(${B.x},${B.y}) scale(${B.k})"><g class="Autumn6-boots">${rct(-50, -118, 100, 122, 'transparent', 0, 'none')}<g class="Autumn6-smug">${bootsCat('sit', { eyes: 'smug', boots: true })}</g><g class="Autumn6-ow">${bootsCat('sit', { eyes: 'bright', boots: true, talk: 'gasp' })}</g></g></g>`;
  s += pth(`M${D.x - 14} ${D.y - 44} Q${D.x + 6} ${D.y - 38} ${D.x + 2} ${D.y - 22}`, 'none', 4, '#5a3d27');
  s += `${circ(D.x, D.y, 34, 'transparent', 0, 'none')}<g transform="translate(${D.x},${D.y})"><g class="Autumn6-drop">${appleAutumn6(D.r, '#d23a2c', true)}</g></g></g>`;
  // tall seed heads close to us, either side of him
  const plant = (kind, x, h, lean) => flowerPlant6(kind, x, 782, h, { seed: true, lean });
  for (let i = 0; i < 20; i++) { const x = i < 13 ? 150 + r() * 390 : 880 + r() * 170; s += grassTuft6(x, 784, 60 + r() * 70, '#d2b95c', 6910 + i, '#8a7434'); }
  for (const [kind, x, h, lean] of [['poppy', 196, 190, .06], ['buttercup', 250, 140, -.05], ['cornflower', 300, 176, .05], ['daisy', 340, 118, .04], ['poppy', 392, 150, -.06], ['clover', 430, 104, .05], ['buttercup', 470, 126, .06], ['daisy', 508, 90, -.05], ['poppy', 1010, 86, .04], ['cornflower', 960, 66, -.05]]) s += plant(kind, x, h, lean);
  return hoursFrame(s, g('translate(-2,5)', appleAutumn6(25, '#e4503a', true)), g('rotate(18) translate(0,-2)', turningLeafAutumn6(28)));
}
// the robin on a full basket, a foot on the topmost apple
const ROBIN_Autumn6 = [1000, 646, 1, true];

// Tap an apple (or Boots): the lowest one drops on his head, "bonk", and
// rolls away; another has grown by the time he looks up.
function tapAppleAutumn6(c) {
  if (c.pg.classList.contains('Autumn6-falling')) return;
  c.once(c.pg, 'Autumn6-falling', 3400);
  c.pop(BOOTS_Autumn6.x - 96, 616, 'bonk!', 46, 430);
  c.pop(BOOTS_Autumn6.x - 100, 660, 'mrrow?', 28, 1500);
}
// Tap the swallows: they lift off, wheel round, and settle back in a row.
function tapSwallowsAutumn6(c) {
  c.once(c.el, 'Autumn6-lifting', 3000);
  c.pop(340, 460, 'twitter-twitter!', 30, 200);
}
const TAPS_Autumn6 = { appleAutumn6: tapAppleAutumn6, swallowsAutumn6: tapSwallowsAutumn6 };
const NOTE_Autumn6 = 'The season page in its arch, laid out as Spring and Summer are, with an apple and a turning leaf in its roundels. The lower mountain in tawny autumn grass, its wildflowers gone to seed: poppy pepper-pots, dandelion clocks and dry daisies stand tall close to us, and the saplings on the mountain behind have turned gold and red. On the right stands one apple tree heavy with fruit, a ladder up in its leaves, two full baskets and fallen leaves under it, with the robin perched on one of the baskets. Seven swallows sit in a row on the fence, gathering to leave, and more circle above. Boots sits looking smug right under the lowest apple. Tap an apple, or Boots: the lowest one drops on his head, “bonk!”, and rolls away. Tap the swallows: they lift off the fence, wheel round and settle again.';

/* ---------- page 19: Pies6 ---------- */
// When the last sapling was in, the princess baked pies with apples from the farm where the prince grew up, and everyone sat down at one long table.

// The table: its top from back to front, and where the cloth ends.
const TABLE_Pies6 = { back: 494, front: 566, hem: 632, foot: 706 };
const BOOTS_Pies6 = { x: 520, y: 754 };
// one scale for everyone at the table, and one for those stood in front
const K_Pies6 = .92;

// Arms for eating: a forkful on its way to the mouth, and a hand laid on
// the side of the great pie as it is set down.
EXTRA_POSES.eatPies6 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .1, sy + H * .1], [side * r * 1.5, headCY + r * 1.02]];
EXTRA_POSES.setPies6 = ({ sx, sy, side, H }) => [[sx + side * H * .12, sy + H * .11], [side * H * .385, sy + H * .3]];
EXTRA_POSES.lookPies6 = ({ sx, sy, side, H }) => [[sx + side * H * .1, sy + H * .1], [sx + side * H * .13, sy - H * .04]];

// A fork with a bit of pie on it, held at (0, 0), pointing to the mouth.
function forkPies6(deg) {
  return g(`rotate(${deg})`, ln(0, 12, 0, -14, '#6d777e', 3) + pth('M-4 -22 L-4 -13 L4 -13 L4 -22 M0 -22 L0 -13', 'none', 1.8, '#6d777e') + rct(-7, -29, 14, 10, '#e0a855', 1.4, SEPIA, { rx: 3 }));
}
// ...and drawn over the person eating (the head would hide it otherwise),
// with the hand that holds it. side: -1 the arm on the left, 1 the right.
function bitePies6(sp, side) {
  const h = armAt6(sp, 'eatPies6', side)[1];
  return g(`translate(${f(h[0])},${f(h[1])})`, forkPies6(side * -66) + circ(0, 0, sp.H * .037, sp.skin, 2.2));
}
// A wooden mug, its handle to one side, held at (0, 0).
function mugPies6(dir = 1) {
  return pth(`M${dir * 12} -14 q${dir * 15} 2 ${dir * 11} 14 q${dir * -3} 7 ${dir * -11} 6`, 'none', 4, '#8a6038') + pth('M-13 -22 L13 -22 L11 14 L-11 14Z', '#b0844f', 2, INK) +
    pth('M-12 -12 L12 -12 M-11 6 L11 6', 'none', 2.6, '#6d777e') + ell(0, -22, 13, 4, '#f3e3b0', 1.8, INK);
}

// A round pie in its brown dish, w across, standing at (0, 0). kind:
// 'lattice' (woven strips, the apple showing between, a ring of pastry
// leaves) or 'leaf' (a whole crust with leaves cut in it to let out the
// steam). cut: a slice gone.
function piePies6(w, kind = 'leaf', cut = false) {
  const rx = w / 2, ry = w * .19, h = w * .17, id = 'piePies6_' + kind + Math.round(w) + (cut ? 'c' : ''), sw = Math.max(1.6, w * .013);
  let s = ell(0, 3, rx * .92, ry * .5, 'rgba(80,50,20,.25)', 0, 'none');
  // the dish
  s += pth(`M${f(-rx)} ${f(-h)} L${f(-rx * .8)} 0 Q0 ${f(ry * .5)} ${f(rx * .8)} 0 L${f(rx)} ${f(-h)}Z`, '#a8583a', sw * 1.2, INK) + pth(`M${f(-rx * .84)} ${f(-h * .4)} Q0 ${f(ry * .5)} ${f(rx * .84)} ${f(-h * .4)}`, 'none', sw * 1.4, '#e8d2a0');
  s += ell(0, -h, rx, ry, '#8a4028', sw, INK);
  // the filling, or the whole crust
  s += ell(0, -h - ry * .1, rx * .9, ry * .88, kind === 'lattice' ? '#b5641e' : '#e2a951', sw, SEPIA);
  if (kind === 'lattice') {
    s += `<clipPath id="${id}">${ell(0, -h - ry * .1, rx * .88, ry * .86, '#000', 0, 'none')}</clipPath>`;
    // strips both ways, slanting: drawn on a round pie, then seen from low down
    let a = '', b = '';
    const strip = (x, k) => { const d = `M${f(x - k * rx)} ${f(-rx)} L${f(x + k * rx)} ${f(rx)}`; return pth(d, 'none', rx * .2 + sw * 2, SEPIA) + pth(d, 'none', rx * .2, k > 0 ? '#e9b259' : '#f6cd7e'); };
    for (let i = -4; i <= 4; i++) { a += strip(i * rx * .46, 1); b += strip(i * rx * .46, -1); }
    s += `<g clip-path="url(#${id})">${g(`translate(0,${f(-h - ry * .1)}) scale(1,${f(ry / rx * 100) / 100})`, a + b)}</g>`;
  } else {
    // leaves cut in the crust
    for (const [x, y, a] of [[0, -.1, -90], [-.42, .05, -150], [.42, .05, -30], [-.2, .42, 150], [.22, .42, 30]]) {
      const L = rx * .32;
      s += g(`translate(${f(x * rx)},${f(-h + (y - .15) * ry)}) scale(1,.5) rotate(${a})`, pth(`M${f(-L * .4)} 0 Q0 ${f(-L * .5)} ${f(L * .6)} 0 Q0 ${f(L * .5)} ${f(-L * .4)} 0Z`, '#a85a1c', sw * .8, SEPIA));
    }
    s += pth(`M${f(-rx * .6)} ${f(-h - ry * .5)} Q${f(-rx * .2)} ${f(-h - ry * .8)} ${f(rx * .2)} ${f(-h - ry * .78)}`, 'none', sw * 1.4, '#f6d48c');
  }
  // the crimped edge, all round
  const n = 22;
  let rim = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .1; rim += ell(Math.cos(a) * rx * .94, -h - ry * .06 + Math.sin(a) * ry * .94, rx * .1, ry * .19, i % 2 ? '#dc9f45' : '#ecb95e', sw * .8, SEPIA); }
  s += rim;
  // pastry leaves on top of the great pie
  if (kind === 'lattice') for (const [x, y, a] of [[-.16, -.2, 200], [.16, -.2, -20], [0, -.02, 90], [0, -.4, -90]]) s += g(`translate(${f(x * rx * .5)},${f(-h + y * ry)}) scale(1,.62) rotate(${a})`, pth(`M0 0 Q${f(rx * .14)} ${f(-rx * .15)} ${f(rx * .34)} 0 Q${f(rx * .14)} ${f(rx * .15)} 0 0Z`, '#d99a40', sw, SEPIA) + ln(rx * .04, 0, rx * .28, 0, SEPIA, sw * .7));
  // a slice gone: the dark dish shows, with apple at the cut
  if (cut) s += pth(`M0 ${f(-h - ry * .1)} L${f(rx * .28)} ${f(-h + ry * .92)} L${f(rx * .86)} ${f(-h + ry * .42)}Z`, '#6e3420', sw, SEPIA) + pth(`M0 ${f(-h - ry * .1)} L${f(rx * .28)} ${f(-h + ry * .92)}`, 'none', sw * 2.6, '#e8c070');
  return s;
}
// A slice on a wooden plate, at (0, 0).
function slicePies6() {
  return ell(0, 0, 27, 9, '#c49a5a', 1.8, INK) + ell(0, -1.6, 20, 6, '#d8b274', 0, 'none') +
    pth('M-14 -3 L15 -3 L15 -15 L-14 -7Z', '#c87a2c', 1.5, SEPIA) + pth('M-16 -7 L13 -17 L19 -15 L-10 -5Z', '#eebb62', 1.5, SEPIA);
}
// Steam waiting over a pie: three curls and some puffs, seen when tapped.
function steamPies6(y, k = 1) {
  let s = '';
  for (const [x, h, d] of [[-26, 58, 0], [0, 76, 120], [26, 60, 240]]) s += `<g class="Pies6-puff" style="--d:${d}ms">${g(`translate(${x * k},${y}) scale(${k})`, pth(`M0 0 C-12 ${-h * .25} 12 ${-h * .5} 0 ${-h * .75} C-8 ${-h * .9} 0 ${-h * 1.1} 6 ${-h}`, 'none', 9, 'rgba(255,255,255,.85)') + circ(-9, -h * .7, 9, 'rgba(255,255,255,.7)', 0, 'none') + circ(9, -h * 1.02, 12, 'rgba(255,255,255,.7)', 0, 'none'))}</g>`;
  return s;
}
// A crate of apples from the farm, w across and h tall, standing at (0, 0).
function appleCratePies6(w, h, seed) {
  const r = rng(seed), a = w * .085;
  let s = rct(-w / 2 + 3, -h - 4, w - 6, h * .5, '#5a3a22', 1.6, INK);
  for (let row = 2; row >= 0; row--) {
    const n = 6 - row * 1.6;
    for (let i = 0; i < n; i++) s += g(`translate(${f((i - (n - 1) / 2) * a * 1.85 + (r() - .5) * 3)},${f(-h - row * a * 1.1 + 1)}) rotate(${f((r() - .5) * 50)})`, appleAutumn6(a, ['#c8392f', '#d9502c', '#b52a26', '#d8792c'][Math.floor(r() * 4)], r() < .25));
  }
  for (let i = 0; i < 3; i++) s += rct(-w / 2, -h + i * h / 3 + 1, w, h / 3 - 4, '#c8a46a', 1.8, INK);
  for (const x of [-w / 2, w / 2 - 9]) s += rct(x, -h - 3, 9, h + 3, '#b08a52', 1.8, INK);
  return s;
}

// One person at the table, seen behind it: only the top of them shows, as
// the table is drawn over the rest. top: where the top of the head comes.
function sitterPies6(sp, x, top, o, extra = '') {
  const y = top + sp.H * K_Pies6;
  return `<g clip-path="url(#behindPies6)">${g(`translate(${x},${f(y)}) scale(${K_Pies6})`, person(sp, o) + extra)}</g>`;
}

function pPies6() {
  const T = TABLE_Pies6, K = K_Pies6, r = rng(6931);
  let s = `<linearGradient id="skyPies6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cbad6"/><stop offset=".3" stop-color="#ecdfb8"/><stop offset=".5" stop-color="#f8d58a"/></linearGradient>`;
  s += rct(-10, -10, 1220, 820, 'url(#skyPies6)', 0, 'none');
  s += circ(1040, 120, 210, 'url(#sunGlow)', 0, 'none', { opacity: .9 }) + circ(1040, 120, 38, '#fff0b8', 2, '#e8c060');
  s += shade6(cloud(190, 80, 120), '#f6d8a0', .2);
  // the mountain, planted at last
  s += shade6(mountain6('saplings', { season: 'autumn', cx: 590, by: 334, w: 1180 }), '#f0b050', .12);
  // the lower slope, with the new saplings all over it
  s += pth('M-10 334 Q300 318 600 330 Q900 342 1210 324 L1210 810 L-10 810Z', '#cdbb62', 2, '#927e3a');
  let g1 = '', g2 = '';
  for (let i = 0; i < 460; i++) {
    const x = r() * 1220 - 10, y = 340 + r() * 460, h = 5 + (y - 330) * .035;
    const t = `M${f(x)} ${f(y)} l${f(-h * .3)} ${f(-h)} M${f(x)} ${f(y)} l${f(h * .3)} ${f(-h * 1.1)}`;
    if (i % 2) g1 += t; else g2 += t;
  }
  s += pth(g1, 'none', 1.7, '#9a8a3e') + pth(g2, 'none', 1.7, '#e8d98e');
  const kinds = ['fir', 'fir', 'leafy', 'fir', 'fir'];
  const young = (x, y, h, kind) => ell(x, y + 1, h * .2, 4, '#7a5a3a', 1, SEPIA) + (kind === 'fir' ? littleFir6(x, y, h) : g(`translate(${f(x)},${f(y)}) scale(${f(h * 1.15 / 180 * 100) / 100})`, leafyTree(0, 0, 180, Math.round(x), 'autumn')));
  const back = [];
  for (let i = 0; i < 24; i++) back.push([i * 52 + r() * 30 - 5, 356 + (i * 37) % 60, kinds[i % 5]]);
  back.sort((a, b) => a[1] - b[1]).forEach(([x, y, kind]) => { s += young(x, y, 40 + (y - 356) * .5, kind); });

  /* ---- behind the table ---- */
  s += `<clipPath id="behindPies6"><rect x="-20" y="0" width="1240" height="${T.back + 20}"/></clipPath>`;
  // the woodcutters' spades, stood in the ground behind them
  for (const [x, a, top] of [[24, -7, 420], [128, 5, 410], [232, -4, 424]]) s += g(`translate(${x},${top}) rotate(${a})`, spade(210));
  s += sitterPies6(CUTTER_BIG, 76, 360, { arms: { L: 'down', R: 'eatPies6' }, face: { eyes: 'closed', mouth: 'O' } }, bitePies6(CUTTER_BIG, 1));
  s += sitterPies6(CUTTER_THIN, 178, 362, { arms: { L: 'down', R: 'up' }, held: { R: mugPies6(1) }, face: { eyes: 'open', look: 1, mouth: 'grin' } });
  s += sitterPies6(CUTTER_YOUNG, 270, 386, { arms: { L: 'eatPies6', R: 'down' }, face: { eyes: 'open', look: 1, mouth: 'O' } }, bitePies6(CUTTER_YOUNG, -1));
  s += sitterPies6(FIELD_WIFE, 366, 378, { arms: { L: 'clap', R: 'clap' }, face: { eyes: 'open', look: 1, mouth: 'grin' } });
  s += sitterPies6(FIELD_FARMER, 636, 358, { arms: { L: 'down', R: 'heart' }, face: { eyes: 'open', look: -1, mouth: 'grin' } });
  s += sitterPies6(TURNIP_FARMER, 738, 392, { arms: { L: 'up', R: 'down' }, held: { L: forkPies6(-8) }, face: { eyes: 'open', look: -1, mouth: 'grin' } });
  s += sitterPies6(ROBBER_TALL_BARE, 930, 336, { arms: { L: 'eatPies6', R: 'down' }, face: { eyes: 'closed', mouth: 'O' } }, bitePies6(ROBBER_TALL_BARE, -1));
  s += sitterPies6(ROBBER_SHORT_BARE, 832, 402, { arms: { L: 'up', R: 'up' }, face: { eyes: 'wide', look: -1, mouth: 'grin' } });
  // the princess, on her feet
  s += sitterPies6(PRINCESS, 504, 352, { arms: { L: 'setPies6', R: 'setPies6' }, face: { eyes: 'down', mouth: 'smile' }, tilt: 5 });

  /* ---- the long table ---- */
  // its legs, then the cloth hanging in front, then the top
  s += rct(-10, T.hem - 10, 1220, 30, 'rgba(70,50,20,.28)', 0, 'none');
  for (const x of [36, 330, 640, 960]) s += rct(x, T.front, 24, T.foot - T.front, '#8a6038', 2.2, INK) + pth(`M${x + 15} ${T.hem} V${T.foot - 3}`, 'none', 5, 'rgba(60,36,16,.3)');
  let hem = `M-14 ${T.front} L-14 ${T.hem}`;
  for (let x = -14; x < 1210; x += 36) hem += ` q18 16 36 0`;
  s += pth(hem + ` L1214 ${T.front}Z`, '#f6ecd4', 2.4, INK);
  let folds = '', checks = '';
  for (let x = 20; x < 1210; x += 58) folds += `M${x} ${T.front + 8} q-6 28 2 ${T.hem - T.front - 6} `;
  for (const y of [T.hem - 18, T.hem - 9]) checks += `M-10 ${y} H1210 `;
  s += pth(folds, 'none', 1.6, 'rgba(120,90,50,.45)') + pth(checks, 'none', 3.6, '#b5443a');
  s += pth(`M-14 ${T.back} L1214 ${T.back} L1214 ${T.front} L-14 ${T.front}Z`, '#fdf6e4', 2.4, INK);
  s += pth(`M-10 ${T.front - 8} H1210`, 'none', 3, '#b5443a');
  // the pies: tap any one and steam puffs from it
  const pie = (x, y, w, kind, cut) => {
    s += `<g data-tap="piePies6" data-px="${x}" data-py="${f(y - w * .5)}">${rct(x - w * .58, y - 82, w * 1.16, 112, 'transparent', 0, 'none')}${g(`translate(${x},${y})`, piePies6(w, kind, cut) + steamPies6(-w * .2, w > 150 ? 1.25 : .9))}</g>`;
  };
  for (const [x, y] of [[62, 520], [178, 516], [366, 516], [600, 514]]) s += g(`translate(${x},${y})`, slicePies6());
  s += g('translate(20,520)', mugPies6(-1)) + g('translate(806,518)', mugPies6(1)) + g('translate(690,514)', slicePies6());
  pie(116, 556, 118, 'leaf', true);
  pie(272, 554, 122, 'leaf');
  pie(730, 556, 124, 'leaf', true);
  pie(872, 550, 112, 'leaf');
  // the great pie, just coming down on to the cloth in her hands
  s += ell(504, 554, 84, 11, 'rgba(80,50,20,.3)', 0, 'none');
  pie(504, 534, 186, 'lattice');
  { const y0 = 352 + PRINCESS.H * K, h = armAt6(PRINCESS, 'setPies6', 1)[1];
    for (const k of [-1, 1]) s += circ(504 + k * h[0] * K, y0 + h[1] * K, PRINCESS.H * .037 * K, PRINCESS.skin, 2); }
  // apples and autumn leaves strewn down the middle
  for (const [x, y] of [[366, 548], [384, 552], [640, 552], [656, 546]]) s += g(`translate(${x},${y})`, appleAutumn6(9.5, '#c8392f', x % 4 === 0));
  for (let i = 0; i < 16; i++) { const x = 190 + r() * 800, y = 508 + r() * 48; if (Math.abs(x - 504) > 110) s += g(`translate(${f(x)},${f(y)}) rotate(${f(r() * 360)}) scale(.95)`, autumnLeafFr6(['#e0a030', '#c0502a', '#d9822b'][i % 3])); }

  /* ---- in front of the table ---- */
  for (let i = 0; i < 26; i++) { const x = r() * 760, y = 700 + r() * 95; s += g(`translate(${f(x)},${f(y)}) rotate(${f(r() * 360)}) scale(1.2)`, autumnLeafFr6(['#e8b83a', '#d9822b', '#c0502a'][i % 3])); }
  // the farmer's children, with pie all round their mouths
  const jam = (sp) => { const cy = -sp.H + sp.headR * 1.15, q = sp.headR; return circ(-q * .34, cy + q * .56, 2.6, '#c87a2c', 0, 'none') + circ(q * .36, cy + q * .5, 3, '#c87a2c', 0, 'none') + circ(q * .1, cy + q * .82, 2.4, '#c87a2c', 0, 'none'); };
  s += ell(96, 764, 34, 6, 'rgba(70,50,20,.28)', 0, 'none') + ell(186, 774, 30, 6, 'rgba(70,50,20,.28)', 0, 'none');
  s += g('translate(96,762) scale(.98)', person(FIELD_GIRL, { arms: { L: 'down', R: 'eatPies6' }, face: { eyes: 'closed', mouth: 'O' } }) + jam(FIELD_GIRL) + bitePies6(FIELD_GIRL, 1));
  s += g('translate(186,772) scale(.98)', person(FIELD_BOY, { arms: { L: 'hold', R: 'hold' }, held: { R: g('translate(-9,-2)', slicePies6()) }, face: { eyes: 'open', look: 1, mouth: 'grin' } }) + jam(FIELD_BOY));
  // the turnip farmer's dog, hoping for crusts
  s += g('translate(316,712) scale(.72)', sleepyDog());
  // Boots, asleep in an empty pie dish: tap it and it spins like a top
  const B = BOOTS_Pies6;
  s += ell(B.x, B.y + 6, 96, 13, 'rgba(70,50,20,.3)', 0, 'none');
  s += `<g data-tap="dishPies6" data-px="${B.x}" data-py="${B.y - 130}">${rct(B.x - 104, B.y - 116, 208, 140, 'transparent', 0, 'none')}<g transform="translate(${B.x},${B.y})"><g class="Pies6-dish">` +
    ell(0, -34, 90, 24, '#7a3a24', 2.6, INK) + ell(0, -31, 78, 18, '#5a2818', 0, 'none') +
    g('translate(-2,-14) scale(1.42)', bootsCat('curl')) +
    pth('M-90 -34 L-70 0 Q0 14 70 0 L90 -34 Q46 -8 0 -9 Q-46 -8 -90 -34Z', '#a8583a', 2.8, INK) + pth('M-78 -17 Q0 14 78 -17', 'none', 3.4, '#e8d2a0') +
    `</g>${pth('M-104 -40 Q-118 -14 -92 4 M104 -40 Q118 -14 92 4 M-118 -34 Q-130 -16 -110 0 M118 -34 Q130 -16 110 0', 'none', 3, '#8a6a2a', { class: 'Pies6-whirl' })}</g></g>`;
  // his boots, stood neatly beside it
  s += g(`translate(${B.x + 118},${B.y + 4}) scale(1.1)`, bootAlone(1)) + g(`translate(${B.x + 146},${B.y + 10}) scale(1.1)`, bootAlone(1));
  // the brothers, down from the farm with their crates, and the prince with
  // one of the apples: he knows that tree
  const F = .95;
  for (const [x, y, w] of [[790, 780, 46], [1130, 768, 50], [985, 780, 100]]) s += ell(x, y + 2, w, 8, 'rgba(70,50,20,.3)', 0, 'none');
  s += g(`translate(1140,766) scale(${F})`, person(SAWYER, { arms: { L: 'carry', R: 'carry' }, between: g('translate(0,-96)', appleCratePies6(128, 66, 6933)), face: { eyes: 'open', look: -1, mouth: 'grin' } }));
  s += g(`translate(985,762) scale(${F})`, person(FARMER, { arms: { L: 'gesture', R: 'hip' }, face: { eyes: 'open', look: -1, mouth: 'smile' } }));
  s += g(`translate(1000,786)`, appleCratePies6(150, 66, 6934));
  s += g(`translate(1140,790)`, appleCratePies6(112, 52, 6935));
  { const h = armAt6(PRINCE_WORK6, 'lookPies6', 1)[1];
    s += g(`translate(800,778) scale(${F})`, worker6(PRINCE_WORK6, { arms: { L: 'heart', R: 'lookPies6' }, face: { eyes: 'open', look: 1, mouth: 'smile' }, tilt: 5 }) + g(`translate(${f(h[0])},${f(h[1] - 17)})`, appleAutumn6(16, '#d23a2c', true)) + circ(h[0], h[1] - 1, 7.4, PRINCE_WORK6.skin, 2.2)); }
  // new saplings near us, with their ring of turned soil
  s += young(30, 706, 66, 'fir');
  return s;
}

// SECOND PICTURE. Folding dough and butter in three, again and again, and
// what the oven does to it.
function vPies6() {
  let s = vigSheet('How Pastry Gets Its Layers', 119, 30);
  const DOUGH = '#fdf4dc', BUTTER = '#eda71f';
  // a block of dough w by h with n layers of butter in it, its middle at x
  const block = (x, y, w, h, n) => {
    let b = rct(x - w / 2, y, w, h, DOUGH, 0, 'none');
    const step = h / (n + 1), t = Math.min(9, step * .5);
    for (let i = 1; i <= n; i++) b += rct(x - w / 2, y + i * step - t / 2, w, t, BUTTER, 0, 'none');
    return b + rct(x - w / 2, y, w, h, 'none', 2.4, SEPIA, { rx: 5 });
  };
  // one fold: a long strip with butter inside it, folded in three like a letter
  s += note(300, 104, 'Butter, rolled in dough and folded in three:', 24, 'middle');
  const fx = 104, fy = 160;
  const strip = `M${fx + 48} ${fy + 26} L${fx - 34} ${fy + 26} Q${fx - 56} ${fy + 14} ${fx - 34} ${fy + 2} L${fx + 34} ${fy + 2} Q${fx + 56} ${fy - 10} ${fx + 34} ${fy - 22} L${fx - 44} ${fy - 30}`;
  s += pth(strip, 'none', 21, SEPIA) + pth(strip, 'none', 17, DOUGH) + pth(strip, 'none', 6, BUTTER);
  s += note(fx, 226, '3 layers', 26, 'middle');
  s += block(300, 128, 128, 66, 9) + note(300, 226, '9 layers', 26, 'middle');
  s += block(494, 128, 128, 66, 27) + note(494, 226, '27 layers', 26, 'middle');
  for (const x of [172, 370]) s += arrow6Pies6(x, 160, x + 54, 160);
  s += pth('M60 246 H540', 'none', 1.4, SEPIA, { 'stroke-dasharray': '3 7' });
  // in the oven: a corner of it, close up, before and after
  s += block(118, 352, 126, 44, 6) + note(118, 334, 'raw', 26, 'middle');
  s += arrow6Pies6(194, 374, 262, 374);
  for (const [x, k] of [[212, .8], [230, 1], [248, .8]]) s += g(`translate(${x},418) scale(${k})`, pth('M0 0 C-14 -8 -8 -22 0 -32 C8 -22 14 -8 0 0Z', '#e8742a', 1.6, SEPIA) + pth('M0 -2 C-6 -7 -3 -14 0 -18 C3 -14 6 -7 0 -2Z', '#ffd45a', 0, 'none'));
  // baked: the sheets of dough, crisp and curved, pushed wide apart by steam
  const X = 372, W = 84;
  for (let i = 0; i < 6; i++) {
    const y = 398 - i * 25, up = i * 1.6, d = `M${X - W} ${y} Q${X - W * .4} ${y - 7 - up} ${X} ${y - 3 - up} T${X + W} ${y - 2}`;
    if (i < 5) for (const [dx, k] of [[-44, 1], [2, 1], [46, 1]]) s += pth(`M${X + dx} ${y - 7 - up * .6} V${y - 19 - up * .6} m-5 5 l5 -6 l5 6`, 'none', 2.4, '#4f93bd');
    s += pth(d, 'none', 10.5, SEPIA) + pth(d, 'none', 7, i === 5 ? '#d08a34' : '#e8b45c');
  }
  s += pth(`M${X + W + 10} 296 h22`, 'none', 2, '#4f93bd') + note(X + W + 36, 302, 'steam', 26);
  s += note(300, 442, 'In the oven, water in the butter and dough', 24, 'middle') + note(300, 470, 'turns to steam and lifts every layer.', 24, 'middle');
  return s;
}
// A plain arrow, for this diagram.
function arrow6Pies6(x1, y1, x2, y2) {
  return pth(`M${x1} ${y1} L${x2} ${y2}`, 'none', 3, SEPIA) + arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), 12, 3);
}

// the robin on the rim of the thin woodcutter's mug
const ROBIN_Pies6 = [240, 296, .9, false];

// Tap a pie: steam puffs up out of it.
function tapPiePies6(c) {
  c.once(c.el, 'Pies6-steaming', 2200);
  c.pop(+c.el.dataset.px, +c.el.dataset.py - 34, 'pfffff!', 32, 150);
}
// Tap Boots's dish: it spins like a top, with him in it, and he sleeps on.
function tapDishPies6(c) {
  c.once(c.el, 'Pies6-spinning', 2700);
  c.pop(BOOTS_Pies6.x, BOOTS_Pies6.y - 128, 'wheeeee!', 36, 150);
  c.pop(BOOTS_Pies6.x + 10, BOOTS_Pies6.y - 118, 'zzz…', 30, 2300);
}
const TAPS_Pies6 = { piePies6: tapPiePies6, dishPies6: tapDishPies6 };
const NOTE_Pies6 = 'One long table with a red-striped cloth set right across the lower mountainside, among the new saplings, on a golden autumn afternoon, with the planted mountain behind. The princess, on her feet in the middle, sets down a great lattice pie with pastry leaves on it; the smaller pies have leaves cut in their crusts. Along the table sit the three woodcutters, their spades stood in the ground behind them and the robin on the rim of a raised mug; the farmer and his wife; the turnip farmer; and the two robbers. The farmer’s boy and girl eat standing up, crumbs round their mouths, by the turnip farmer’s sleeping dog. On the right the prince’s two brothers have come from the farm with crates of apples, and the prince holds one up and looks at it with a hand on his heart: he knows that tree. In front, Boots is asleep in an empty pie dish, his boots stood beside it. Tap a pie: steam puffs out of it. Tap Boots’s dish: it spins like a top, and he sleeps on. Beside it, how pastry gets its layers: butter and dough folded in three, 3, 9, then 27 layers; then a raw corner of it and the same corner baked, its thin sheets pushed wide apart by steam. “In the oven, water in the butter and dough turns to steam and lifts every layer.”';
