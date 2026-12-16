/* ---------- the lion ----------
   Enormous and rather pleased with himself: a tawny body, seen from the
   side, under a great mane as black as the seller's hair, and his face
   turned to us, with the moustache. Paws at 0,0, facing right; about 470
   tall to the top of his mane and 640 long.
   o.mouth: roar | hmph | smile; o.eyes: cross | open | aside | closed. */
const LION = { fur: '#d9a04a', dark: '#b27a2c', light: '#f0c987', mane: '#2b2129', maneLight: '#4d3a52', nose: '#7a3f3a' };

function lionHead(o = {}) {
  const F = LION.fur, mouth = o.mouth || 'roar', eyes = o.eyes || 'cross';
  let s = '';
  // the mane: two rings of wavy locks, longest under his chin
  const q = rng(41), at = (r, t) => [Math.cos(t) * r, Math.sin(t) * r * .97 + 6];
  for (const [n, R, len, col] of [[21, 112, 48, LION.mane], [17, 84, 44, LION.maneLight]]) {
    for (let i = 0; i < n; i++) {
      const a = (i + q() * .3) / n * Math.PI * 2 - Math.PI / 2, w = Math.PI / n * 1.5, L = len * (.78 + q() * .5) + Math.max(0, Math.sin(a)) * 34, bend = (q() > .5 ? 1 : -1) * w * .5;
      const b0 = at(R * .55, a - w), b1 = at(R * .55, a + w), tip = at(R + L, a + bend * .9 + Math.cos(a) * .1), c0 = at(R + L * .35, a - w * 1.12), c1 = at(R + L * .28, a + w * 1.12);
      s += pth(`M${pt(b0)} C${pt(at(R * .9, a - w * 1.25))} ${pt(c0)} ${pt(tip)} C${pt(c1)} ${pt(at(R * .9, a + w * 1.25))} ${pt(b1)}Z`, col, 2.4);
    }
  }
  s += circ(0, 6, 92, LION.maneLight, 0, 'none');
  // ears
  for (const k of [-1, 1]) s += circ(k * 66, -70, 25, F, 3) + circ(k * 66, -66, 14, LION.nose, 0, 'none', { opacity: .55 });
  // the face
  s += pth('M-74 -22 C-76 -66 -36 -88 0 -88 C36 -88 76 -66 74 -22 C72 14 62 34 46 52 C28 70 -28 70 -46 52 C-62 34 -72 14 -74 -22Z', F, 3);
  s += pth('M-24 -82 C-20 -50 -22 -24 -20 2 L20 2 C22 -24 20 -50 24 -82Z', LION.light, 0, 'none', { opacity: .55 });
  // muzzle and mouth
  if (mouth === 'roar') {
    s += pth('M-56 36 C-44 22 44 22 56 36 C62 76 40 112 0 112 C-40 112 -62 76 -56 36Z', '#5a1f22', 3.2);
    s += pth('M-32 96 C-26 70 26 70 32 96 C18 112 -18 112 -32 96Z', '#d0727a', 1.8) + ln(0, 78, 0, 102, '#a8505a', 1.8);
    for (const x of [-36, 36]) s += pth(`M${x - 10} 28 L${x * .97} 62 L${x + 10} 28Z`, '#fbf6e6', 2) + pth(`M${x * .8 - 8} 104 L${x * .84} 80 L${x * .8 + 9} 102Z`, '#fbf6e6', 2);
    for (const x of [-16, -5, 6, 17]) s += pth(`M${x - 5} 30 L${x} 41 L${x + 6} 30Z`, '#fbf6e6', 1.4);
  }
  s += ell(-23, 24, 30, 23, LION.light, 2.6) + ell(23, 24, 30, 23, LION.light, 2.6);
  if (mouth === 'hmph') s += pth('M-26 54 Q0 42 26 54', 'none', 4) + pth('M-12 62 q12 -5 24 0', 'none', 2, LION.dark);
  if (mouth === 'smile') s += pth('M0 40 Q-4 54 -24 52 M0 40 Q4 54 24 52', 'none', 3);
  for (const k of [-1, 1]) for (const [x, y] of [[30, 20], [38, 28], [28, 33]]) s += circ(k * x, y, 1.8, LION.dark, 0, 'none');
  s += pth('M-24 -14 C-16 -22 16 -22 24 -14 C22 6 10 14 0 14 C-10 14 -22 6 -24 -14Z', LION.nose, 2.8) + ell(-8, -8, 6, 3, 'rgba(255,255,255,.4)', 0, 'none');
  // the same thin moustache
  s += thinMoustache(0, 24, 100, 5.4);
  // eyes and brows
  for (const k of [-1, 1]) {
    const x = k * 34, y = -38;
    if (eyes === 'closed') s += pth(`M${x - 14} ${y} Q${x} ${y + 9} ${x + 14} ${y}`, 'none', 3.4);
    else {
      const px = eyes === 'aside' ? (o.look || 1) * 6 : 0, py = eyes === 'aside' ? -2 : 0;
      s += ell(x, y, 15, 14, '#f6ecc0', 2.6) + circ(x + px, y + py, 6, INK, 0, 'none') + circ(x + px + 2, y + py - 2, 1.9, '#fff', 0, 'none');
      if (eyes === 'aside') s += pth(`M${x - 17} ${y} Q${x} ${y - 20} ${x + 17} ${y} Q${x} ${y - 7} ${x - 17} ${y}Z`, F, 2.2);
    }
  }
  if (eyes === 'cross') s += pth('M-58 -62 Q-34 -62 -14 -46 M58 -62 Q34 -62 14 -46', 'none', 8, SELLER_INK);
  else s += pth('M-54 -64 Q-34 -72 -16 -62 M16 -66 Q36 -82 56 -68', 'none', 7, SELLER_INK);
  return g(o.tilt ? `rotate(${o.tilt})` : '', s);
}
function lion(o = {}) {
  const F = LION.fur, D = LION.dark;
  // a leg that grows out of the body: filled all over, inked only down its
  // sides, with a big soft paw
  const paw = (x, col) => pth(`M${x - 40} 2 C${x - 50} -24 ${x - 28} -40 ${x} -40 C${x + 30} -40 ${x + 54} -26 ${x + 48} 2Z`, col, 3) + pth(`M${x - 4} 0 q-3 -10 0 -17 M${x + 18} 0 q-2 -9 1 -16`, 'none', 2.2);
  const hind = (dx, col) => pth(`M${dx - 244} -214 C${dx - 262} -140 ${dx - 252} -112 ${dx - 238} -80 C${dx - 232} -56 ${dx - 232} -36 ${dx - 230} -18 L${dx - 176} -18 C${dx - 178} -36 ${dx - 184} -54 ${dx - 172} -74 C${dx - 136} -100 ${dx - 112} -130 ${dx - 116} -186`, col, 3) + paw(dx - 200, col);
  const fore = (dx, col) => pth(`M${dx + 142} -200 C${dx + 136} -130 ${dx + 148} -70 ${dx + 150} -18 L${dx + 204} -18 C${dx + 208} -70 ${dx + 230} -130 ${dx + 236} -200`, col, 3) + paw(dx + 180, col);
  let s = ell(0, 4, 290, 17, 'rgba(40,25,15,.2)', 0, 'none');
  // the tail, with a black tuft
  s += `<g class="liontail">${limb('M-232 -252 C-304 -250 -326 -312 -300 -372', 16, F)}${pth('M-310 -356 C-338 -384 -330 -424 -292 -442 C-276 -412 -272 -378 -292 -354 C-298 -350 -304 -350 -310 -356Z', LION.mane, 2.8)}${pth('M-298 -366 q-8 -24 4 -48', 'none', 1.8, LION.maneLight)}</g>`;
  s += hind(66, D) + fore(-62, D);
  // a deep chest, a tucked-up belly and a round haunch
  s += pth('M-250 -206 C-262 -286 -204 -330 -134 -326 C-70 -322 -24 -300 46 -306 C108 -312 150 -340 202 -328 C252 -308 264 -222 242 -162 C226 -118 180 -98 130 -106 C62 -118 4 -142 -58 -148 C-96 -150 -128 -138 -160 -122 C-206 -110 -242 -140 -250 -206Z', F, 3.2);
  s += pth('M-40 -150 C30 -138 90 -110 160 -106 C110 -134 40 -156 -40 -150Z', LION.light, 0, 'none', { opacity: .75 });
  s += hind(0, F) + fore(0, F);
  // where the leg meets his side: the fur again, so no seam shows
  s += pth('M-236 -216 C-210 -262 -150 -262 -122 -190 L-160 -150 L-236 -170Z', F, 0, 'none') + pth('M146 -206 C160 -250 220 -250 232 -206 L226 -160 L150 -160Z', F, 0, 'none');
  s += pth('M-118 -178 C-112 -214 -132 -244 -162 -256 M-226 -286 q24 -18 52 -18', 'none', 2.4, D);
  s += g('translate(196,-330)', `<g class="lionhead">${lionHead(o)}</g>`);
  return s;
}

/* ---------- the mouse ----------
   Sitting up, paws on his hips, as proud as ever: small, grey and smug, his
   moustache wider than his face. About 100 tall at this size; the pages
   draw him at a fraction of it. o.eyes: smug | open | closed;
   o.pose: proud | bow. */
const MOUSE = { fur: '#aaa39c', dark: '#857d77', light: '#d8d2c8', pink: '#e6a9a6' };
function mouse(o = {}) {
  const F = MOUSE.fur, D = MOUSE.dark, eyes = o.eyes || 'smug';
  let s = ell(4, 2, 46, 6, 'rgba(40,25,15,.2)', 0, 'none');
  // his tail, curling round
  s += pth('M22 -8 C56 2 84 -8 80 -28 C78 -42 60 -42 60 -30', 'none', 7.4, INK) + pth('M22 -8 C56 2 84 -8 80 -28 C78 -42 60 -42 60 -30', 'none', 4.2, MOUSE.pink);
  // feet
  for (const k of [-1, 1]) s += ell(k * 16, -3, 15, 6, MOUSE.pink, 2) + pth(`M${k * 16 - 8} -3 l-3 3 M${k * 16} -2 l0 4 M${k * 16 + 8} -3 l3 3`, 'none', 1.2);
  // a pear of a body, with a pale tummy
  s += pth('M0 -66 C-18 -64 -32 -34 -30 -16 C-28 0 28 0 30 -16 C32 -34 18 -64 0 -66Z', F, 2.6);
  s += pth('M0 -50 C-11 -46 -19 -28 -18 -16 C-16 -4 16 -4 18 -16 C19 -28 11 -46 0 -50Z', MOUSE.light, 0, 'none');
  // arms: paws on his hips
  for (const k of [-1, 1]) s += limb(`M${k * 17} -46 L${k * 36} -34 L${k * 24} -22`, 5, F) + circ(k * 24, -22, 4.6, MOUSE.pink, 1.6);
  // ears
  let h = '';
  for (const k of [-1, 1]) h += circ(k * 26, -27, 20, F, 2.6) + circ(k * 26, -26, 13, MOUSE.pink, 0, 'none');
  // head, coming to a little pointed nose
  h += pth('M0 -26 C-22 -26 -30 -8 -26 6 C-20 18 -8 24 0 24 C8 24 20 18 26 6 C30 -8 22 -26 0 -26Z', F, 2.6);
  h += ell(0, 12, 13, 10, MOUSE.light, 0, 'none');
  for (const k of [-1, 1]) {
    const x = k * 11, y = -5;
    if (eyes === 'closed') h += pth(`M${x - 6} ${y} Q${x} ${y + 5} ${x + 6} ${y}`, 'none', 2);
    else {
      h += ell(x, y, 5.4, 6, '#fff', 1.6) + circ(x, y + .6, 2.8, INK, 0, 'none') + circ(x + 1, y - .6, .9, '#fff', 0, 'none');
      if (eyes === 'smug') h += pth(`M${x - 6.6} ${y - .5} Q${x} ${y - 9} ${x + 6.6} ${y - .5} Q${x} ${y - 3.4} ${x - 6.6} ${y - .5}Z`, D, 1.2);
    }
  }
  h += pth('M-18 -15 Q-11 -19 -5 -14 M5 -17 Q13 -24 19 -17', 'none', 2.6, SELLER_INK);
  h += pth('M-5 16 Q2 22 10 14', 'none', 1.8);
  h += g('translate(0,12) scale(1,.6)', thinMoustache(0, 0, 66, 3)) + ell(0, 5, 5, 4, MOUSE.pink, 1.6);
  s += g('translate(0,-80)', `<g class="mousehead">${h}</g>`);
  return o.pose === 'bow' ? g('rotate(14)', s) : s;
}
