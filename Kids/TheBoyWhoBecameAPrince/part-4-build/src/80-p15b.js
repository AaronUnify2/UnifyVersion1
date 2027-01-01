/* =====================================================================
   PAGE 15b · inside the carriage again, and a bump in the road
   ===================================================================== */

// The same carriage, with more of the evening light let in.
const lighterN15b = s => [['#8c2a33', '#ab4048'], ['#6e1f28', '#8c2f38'], ['#5d1a22', '#7c2a33'], ['#4d3a6b', '#6d5796'], ['#694577', '#83609a'], ['#7a5288', '#9a70ab'], ['#4b2f58', '#66457a'], ['#9a72a8', '#bd97ca']].reduce((t, [a, b]) => t.split(a).join(b), s);
// The king's crown comes off when he goes up in the air, so here he is drawn
// without it, and the crown by itself (for a head whose middle is at 0,0).
const KING_BARE_N15b = Object.assign({}, KING, { hat: null });
const crownN15b = () => courtHat({ hat: 'crown' }, 0, 0, KING.headR);
function kingN15b(o) {
  const was = head(KING, 0, -206, KING.headR, Object.assign({ specs: true }, o.face));
  return kingSeated(o).replace(was, head(KING_BARE_N15b, 0, -206, KING.headR, Object.assign({ specs: true }, o.face)));
}
EXTRA_POSES.wheeN15b = ({ sx, sy, side, H }) => [[sx + side * H * .11, sy - H * .03], [sx + side * H * .14, sy - H * .19]];

/* Where they sit. Before the bump: the prince by himself on the left, and the
   king next to the princess. After it: the king by himself, and the princess
   next to the prince. */
const SEATS_N15b = { prince: [236, 884], king: [640, 254], princess: [886, 640] };
const SEAT_K_N15b = 1.84, SEAT_Y_N15b = 762;
// One of them, in one seat. how: 'before', 'after', or 'air' (on the way).
function riderN15b(who, how) {
  const k = SEAT_K_N15b;
  if (who === 'prince') {
    const face = how === 'air' ? { eyes: 'wide', brows: 'shock', mouth: 'O' } : { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' };
    const fig = how === 'before' ? princeTurned4(98, { L: 'lap4', R: 'muse4' }) : seated(PRINCE, { arms: how === 'air' ? { L: 'wheeN15b', R: 'wheeN15b' } : { L: 'lap4', R: 'lap4' }, face }, 98);
    return g(`scale(${k})`, fineLines(princeCapeSeated4() + princeWhiteShins4(fig), .74));
  }
  if (who === 'princess') {
    const face = how === 'air' ? { eyes: 'wide', brows: 'shock', mouth: 'O' } : how === 'after' ? { eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } : { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' };
    const pink = how === 'before' ? [6, .3] : how === 'after' ? [8, .62] : null;
    return g(`scale(${k})`, fineLines(longHair4(PRINCESS, -202) + royalSeated(PRINCESS, { arms: how === 'air' ? 'delight' : 'lap', face }), .74) + (pink ? `<g class="pinkN15b">${[-1, 1].map(q => circ(q * 12.8, -193.6, pink[0], '#e2483e', 0, 'none', { opacity: pink[1] })).join('')}</g>` : ''));
  }
  // the king: telling the princess; up in the air; and very pleased with the bump
  const o = how === 'before' ? { arms: 'eat', face: { specs: false, eyes: 'open', look: 1, brows: 'normal', mouth: 'say' } } : how === 'air' ? { arms: 'delight', face: { specs: false, eyes: 'wide', brows: 'shock', mouth: 'O' } } : { arms: 'rest', face: { specs: false, eyes: 'open', look: 1, brows: 'normal', mouth: 'grin' } };
  return g(`${how === 'before' ? 'rotate(4) ' : ''}scale(1.94)`, fineLines(kingN15b(o), .74) + `<g transform="translate(0,-206)"><g class="crown${how}N15b">${fineLines(crownN15b(), .74)}</g></g>`);
}
// The heart they don't notice.
const heartPathN15b = 'M0 16 C-26 -2 -22 -24 -9 -23 C-3 -22 0 -16 0 -13 C0 -16 3 -22 9 -23 C22 -24 26 -2 0 16Z';

/* ---------- page 15b ---------- */
// Page 15b: “This young man,” said the king to the princess, “is very wise
// indeed.” And the princess quite agreed. Inside the carriage as it rolls on,
// full of evening light. The king and the princess sit side by side, and he is
// telling her behind his hand. She has gone a little pink, and is looking past
// him at the prince, who sits by himself on the other seat, gazing out of the
// window at the field, and hasn't heard a word. Tap anywhere: BUMP! All three
// go up in the air, crown and all, and come down in different seats: the king
// by himself, the princess next to the prince. She goes very pink, and a heart
// floats up. The next bump puts them all back. Tap the lamp and it swings.
function pageN15b() {
  let s = lighterN15b(coachInside4());
  // through the middle window, the farmer's field going by, all in rows
  const hills = rct(360, 190, 170, 230, 'url(#skyDay)', 0, 'none') + circ(500, 230, 90, 'url(#sunGlow)', 0, 'none') + pth('M360 300 C410 284 470 292 530 278 L530 430 L360 430Z', '#c9ab78', 2, '#8a6a3c') + [[384, 303], [420, 300], [462, 300], [500, 296]].map(([x, y]) => stump(x, y + 6, 6)).join('') + pth('M360 322 C410 310 470 314 530 304 L530 430 L360 430Z', '#8a6339', 2, MUD4.edge) + [[336, 8], [362, 11]].map(([y, w]) => pth(`M356 ${y} C410 ${y - 10} 470 ${y - 8} 534 ${y - 14}`, 'none', w + 4, MUD4.edge) + pth(`M356 ${y} C410 ${y - 10} 470 ${y - 8} 534 ${y - 14}`, 'none', w, '#b9d8ea')).join('') + `<g class="passingN15b">${Array.from({ length: 10 }, (_, i) => g(`translate(${350 + i * 40},${408 - i * 1.6}) scale(.36)`, bankBush4({ seed: 5 + (i % 2) }))).join('')}</g>`;
  s += lighterN15b(coachWindow4(372, 206, 142, 204, hills, .7));
  // through the far one, the mountain
  const mount = rct(930, 190, 190, 230, 'url(#skyDay)', 0, 'none') + northMountain(1024, 426, 300, 196, CUTTING.later, { wash: true }).replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '') + cloud(972, 226, 42);
  s += lighterN15b(coachWindow4(946, 206, 156, 204, mount, .5));
  s += lighterN15b(velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724));
  // the light coming in
  for (const [x, w, d] of [[372, 142, -110], [946, 156, -140]]) s += pth(`M${x} 414 H${x + w} L${x + w + d + 50} 800 H${x + d - 30}Z`, '#ffe9a8', 0, 'none', { opacity: .22 });
  // the lamp, on its chain
  s += `<g data-tap="lampN15b" data-px="764" data-py="214">${rct(724, 168, 80, 130, 'transparent', 0, 'none')}<g class="lampN15b">${circ(764, 262, 90, 'url(#glowWarm)', 0, 'none', { opacity: .7 })}${ln(764, 168, 764, 226, '#d9a844', 4)}${pth('M744 238 L764 222 L784 238Z', '#d9a844', 2.4)}${rct(747, 238, 34, 42, 'rgba(255,220,130,.95)', 2.4, INK, { rx: 4 })}${pth('M764 273 C756 265 761 256 764 248 C767 256 772 265 764 273Z', '#ff9d2e', 1.4, '#d9681a')}${rct(743, 280, 42, 8, '#d9a844', 2.2)}</g></g>`;
  // the three of them, before and after
  const order = ['prince', 'king', 'princess'], wide = { prince: 100, king: 140, princess: 130 }, y = SEAT_Y_N15b;
  for (const [cls, how, i] of [['beforeN15b', 'before', 0], ['afterN15b', 'after', 1]]) s += `<g class="${cls}">${order.map(w => ell(SEATS_N15b[w][i], y + 3, wide[w], 11, 'rgba(20,8,24,.4)', 0, 'none') + `<g transform="translate(${SEATS_N15b[w][i]},${y})"><g class="plopN15b plop${w}N15b">${riderN15b(w, how)}</g></g>`).join('')}</g>`;
  // and on the way from one to the other
  s += `<g class="airN15b">${['king', 'princess', 'prince'].map(w => `<g transform="translate(${SEATS_N15b[w][0]},${y})"><g class="flightN15b fly${w}N15b" style="--dx:${SEATS_N15b[w][1] - SEATS_N15b[w][0]}px;--up:${{ king: -74, princess: -128, prince: -150 }[w]}px;--mid:${Math.round((SEATS_N15b[w][1] - SEATS_N15b[w][0]) / 2)}px">${riderN15b(w, 'air')}</g></g>`).join('')}</g>`;
  s += `<g transform="translate(762,404)"><g class="heartN15b">${g('scale(1.7)', pth(heartPathN15b, '#e0485a', 2.4) + pth('M-12 -15 q-4 4 -2 9', 'none', 2.6, '#ffc9cf'))}</g></g>`;
  return `<g class="roomN15b">${g('translate(606,800) scale(1.17) translate(-606,-790)', `<g data-tap="bumpN15b" data-px="600" data-py="420">${s}</g>`)}</g>`;
}
function tapBumpN15b(c) {
  const pg = c.pg;
  if (pg.classList.contains('bumpingN15b')) return;
  const back = pg.classList.contains('swappedN15b');
  pg.classList.remove('landedN15b');
  if (reduceMotion.matches) { pg.classList.toggle('swappedN15b'); return; }
  pg.classList.toggle('backwardsN15b', back);
  // (each part clears up after the one before: a page has only one timer)
  pg.classList.add('bumpingN15b');
  c.pop(600, 740, 'BUMP!', 110);
  c.pop(1050, 190, 'whoooa!', 54, 250);
  c.later(() => {
    pg.classList.remove('bumpingN15b');
    pg.classList.toggle('swappedN15b', !back);
    c.once(pg, 'landedN15b', 3600);
    c.pop(600, 690, 'plop!', 50); c.pop(200, 650, 'plop!', 50, 130); c.pop(960, 680, 'plop!', 50, 260);
    if (back) return;
    c.pop(620, 200, 'oh!', 52, 1000);
  }, 1340);
}
function tapLampN15b(c) {
  c.once(c.el, 'swingingN15b', 2600);
  c.pop(880, 250, 'squeak…', 36);
}
