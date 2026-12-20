/* =====================================================================
   INSIDE THE CARRIAGE · page 18 (and Part Five uses it again)
   Purple velvet seats, facing each other, as on Part Three's page 38: the
   king on the left, the princess and the prince side by side on the right.
   ===================================================================== */
const VELVET4 = { seat: '#7a5288', back: '#694577', dark: '#4b2f58', lit: '#9a72a8', wall: '#8c2a33', wallDark: '#6e1f28' };
// A padded seat, x0 to x1, its cushion's top at y, its back going up to top.
function velvetSeat4(x0, x1, y, top, floor) {
  const w = x1 - x0, n = Math.round(w / 62), V = VELVET4; let s = '';
  s += pth(`M${x0} ${y + 30} L${x0} ${top + 34} Q${x0} ${top} ${x0 + 34} ${top} L${x1 - 34} ${top} Q${x1} ${top} ${x1} ${top + 34} L${x1} ${y + 30}Z`, V.back, 3) + pth(`M${x0 + 10} ${y} L${x0 + 10} ${top + 36} Q${x0 + 10} ${top + 10} ${x0 + 36} ${top + 10} L${x1 - 36} ${top + 10} Q${x1 - 10} ${top + 10} ${x1 - 10} ${top + 36} L${x1 - 10} ${y}`, 'none', 3.4, GOLD);
  // buttoned padding
  for (let j = 0; j < 4; j++) for (let i = 0; i <= n - (j % 2); i++) { const bx = x0 + 32 + (w - 64) * (i + (j % 2) * .5) / n, by = top + 46 + j * 52; if (by > y - 16) continue; s += pth(`M${f(bx - 16)} ${by - 18} Q${f(bx - 5)} ${by - 5} ${f(bx)} ${by} Q${f(bx + 5)} ${by - 5} ${f(bx + 16)} ${by - 18} M${f(bx - 16)} ${by + 18} Q${f(bx - 5)} ${by + 5} ${f(bx)} ${by} Q${f(bx + 5)} ${by + 5} ${f(bx + 16)} ${by + 18}`, 'none', 1.8, V.dark, { opacity: .7 }) + circ(f(bx), by, 4, GOLD, 1.2); }
  // the cushion, and the front of the seat down to the floor
  s += rct(x0 + 6, y + 34, w - 12, floor - y - 34, V.dark, 3) + rct(x0 - 6, y, w + 12, 44, V.seat, 3, INK, { rx: 16 }) + pth(`M${x0 + 12} ${y + 11} H${x1 - 12}`, 'none', 7, V.lit, { opacity: .7 });
  return s;
}
// A carriage window: a gold frame, purple curtains tied back, and whatever is
// going past outside. view: what can be seen, drawn in the picture's units;
// q: how far the curtains reach in.
let WINDOW_USES4 = 0;
function coachWindow4(x, y, w, h, view, q = 1) {
  const id = 'cwin4' + (++WINDOW_USES4), V = VELVET4;
  let s = rct(x - 10, y - 10, w + 20, h + 20, GOLD, 3, INK, { rx: 16 });
  s += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/></clipPath><g clip-path="url(#${id})">${view}</g>` + rct(x, y, w, h, 'none', 2.6, INK, { rx: 9 });
  for (const k of [-1, 1]) { const X = k < 0 ? x - 16 : x + w + 16, c = -k * q; s += pth(`M${X} ${y - 16} L${X + c * 46} ${y - 16} C${X + c * 44} ${f(y + h * .3)} ${X + c * 26} ${f(y + h * .5)} ${X + c * 12} ${f(y + h * .6)} C${X + c * 26} ${f(y + h * .74)} ${X + c * 28} ${f(y + h * .9)} ${X + c * 26} ${y + h + 16} L${X - c * 6} ${y + h + 16} C${X - c * 2} ${f(y + h * .8)} ${X - c * 4} ${f(y + h * .3)} ${X} ${y - 16}Z`, V.seat, 2.6) + pth(`M${X + c * 14} ${y - 12} C${X + c * 14} ${f(y + h * .3)} ${X + c * 10} ${f(y + h * .46)} ${X + c * 6} ${f(y + h * .56)} M${X + c * 30} ${y - 12} C${X + c * 28} ${f(y + h * .28)} ${X + c * 18} ${f(y + h * .46)} ${X + c * 10} ${f(y + h * .56)} M${X + c * 12} ${f(y + h * .68)} C${X + c * 16} ${f(y + h * .8)} ${X + c * 14} ${y + h} ${X + c * 12} ${y + h + 12}`, 'none', 1.6, V.dark) + pth(`M${X - c * 5} ${f(y + h * .585)} Q${X + c * 6} ${f(y + h * .64)} ${X + c * 17} ${f(y + h * .585)}`, 'none', 6, INK) + pth(`M${X - c * 5} ${f(y + h * .585)} Q${X + c * 6} ${f(y + h * .64)} ${X + c * 17} ${f(y + h * .585)}`, 'none', 3.4, '#e0b04a'); }
  return s + pth(`M${x - 24} ${y - 20} H${x + w + 24}`, 'none', 10, INK) + pth(`M${x - 24} ${y - 20} H${x + w + 24}`, 'none', 6, '#d9a844') + circ(x - 26, y - 20, 7, GOLD, 2) + circ(x + w + 26, y - 20, 7, GOLD, 2);
}
// The carriage itself: padded red walls, a gold-ribbed roof, a lamp on a chain
// and a carpet. The seats and the people go in front of it.
function coachInside4() {
  const V = VELVET4;
  let s = rct(0, 0, 1200, 800, V.wall, 0, 'none'), d = '', b = '';
  for (let y = 186, j = 0; y < 640; y += 48, j++) for (let x = (j % 2) * 42 - 10; x < 1240; x += 84) { d += `M${x} ${y} l42 48 M${x} ${y} l-42 48`; b += circ(x, y, 2.8, '#d9a844', 0, 'none'); }
  s += pth(d, 'none', 2, V.wallDark, { opacity: .75 }) + b;
  s += pth('M-10 -10 H1210 V184 C900 160 300 160 -10 184Z', '#5d1a22', 3) + pth('M-10 184 C300 160 900 160 1210 184', 'none', 13, INK) + pth('M-10 184 C300 160 900 160 1210 184', 'none', 8, '#d9a844');
  for (const x of [200, 400, 600, 800, 1000]) s += pth(`M${x} 100 Q${x + (x - 600) * .02} 136 ${x + (x - 600) * .04} 168`, 'none', 6, '#b5842f');
  s += pth('M-10 700 C300 690 900 690 1210 700 L1210 810 L-10 810Z', '#4d3a6b', 3) + pth('M-10 722 C300 712 900 712 1210 722', 'none', 5, '#d9a844') + pth('M-10 734 C300 724 900 724 1210 734', 'none', 2, '#d9a844');
  return s;
}

/* ---------- page 18 ---------- */
// The prince's head, turned right away to the window: the same as from
// behind, on page 10, put on his shoulders as he sits.
function princeTurned4(seatH, arms) {
  const sp = PRINCE, face = { eyes: 'open', mouth: 'smile' }, r = sp.headR, cy = -sp.H + r * 1.15;
  const plain = seated(sp, { arms, face }, seatH), usual = head(sp, 0, cy, r, face);
  const from = princeBack4({ L: [[0, 0], [0, 0]], R: [[0, 0], [0, 0]] }), turned = from.slice(from.lastIndexOf('<path', from.indexOf('#e88f7e'))).replace(/M([\d.-]+) ([\d.-]+) Q([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)" fill="none" stroke="#3a2617" stroke-width="1.8"([^>]*)>(?!.*stroke-width="1.8")/, (m, a, b, c, e, g1, h) => `M${a} ${f(+b - 2)} Q${c} ${f(+e + 4.4)} ${g1} ${f(+h - 2)}" fill="none" stroke="#3a2617" stroke-width="1.8"/>`);
  return plain.replace(usual, turned);
}
// seated() draws the whole leg in the colour of the breeches. The prince wears
// white stockings below the knee (as he does standing, on pages 11 to 17), so
// his shins are made white here: the two shins are the only lines drawn in
// that crimson before the body, which starts at its clip path.
function princeWhiteShins4(fig) {
  const cut = fig.indexOf('<clipPath');
  return fig.slice(0, cut).split(`stroke="${PRINCE.pants}"`).join(`stroke="${PRINCE.socks}"`) + fig.slice(cut);
}
// Page 18: “This young man,” said the king to the princess, “is very wise
// indeed.” And the princess quite agreed. Inside the carriage as it rolls on,
// with the washed evening light coming in. The king leans across with a hand
// beside his mouth. The princess has gone pink, and is trying not to smile too
// much. And the prince hasn't heard a word: he is looking out of the far
// window at the mountain, thinking. Tap the princess and her cheeks glow; tap
// the king and he strokes his beard; tap the lamp and the carriage sways.
function p4Page18() {
  // (drawn smaller than it is shown: the whole carriage is brought closer)
  let s = coachInside4();
  // through the middle window, the farmer's field going by, all in rows
  const hills = rct(360, 190, 170, 230, 'url(#skyDay)', 0, 'none') + circ(500, 230, 90, 'url(#sunGlow)', 0, 'none') + pth('M360 300 C410 284 470 292 530 278 L530 430 L360 430Z', '#c9ab78', 2, '#8a6a3c') + [[384, 303, 6], [420, 300, 6], [462, 300, 6], [500, 296, 6]].map(([x, y, w]) => stump(x, y + 6, w)).join('') + pth('M360 322 C410 310 470 314 530 304 L530 430 L360 430Z', '#8a6339', 2, MUD4.edge) + [[336, 8], [362, 11]].map(([y, w]) => pth(`M356 ${y} C410 ${y - 10} 470 ${y - 8} 534 ${y - 14}`, 'none', w + 4, MUD4.edge) + pth(`M356 ${y} C410 ${y - 10} 470 ${y - 8} 534 ${y - 14}`, 'none', w, '#b9d8ea')).join('') + `<g class="passing418">${Array.from({ length: 10 }, (_, i) => g(`translate(${350 + i * 40},${408 - i * 1.6}) scale(.36)`, bankBush4({ seed: 5 + (i % 2) }))).join('')}</g>`;
  s += `<g data-tap="sway418" data-px="444" data-py="214">${coachWindow4(372, 206, 142, 204, hills, .7)}</g>`;
  // through the far one, the mountain
  const mount = rct(930, 190, 190, 230, 'url(#skyDay)', 0, 'none') + northMountain(1024, 426, 300, 196, CUTTING.later, { wash: true }).replace(/<g transform="translate\([^"]*\) rotate\([^"]*\) scale\([^"]*\)"[^>]*><rect x="-20" y="-3"[^>]*\/><circle[^>]*\/><line[^>]*\/><\/g>/g, '') + cloud(972, 226, 42);
  s += coachWindow4(946, 206, 156, 204, mount, .5);
  // the seats
  s += velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724);
  // the prince, at the far end, his mind on the mountain
  const k = 1.84, fy = 762;
  s += ell(872, fy + 2, 92, 10, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(872,${fy}) scale(${k})`, fineLines(princeCapeSeated4() + princeWhiteShins4(princeTurned4(98, { L: 'lap4', R: 'muse4' })), .74));
  // the princess
  s += `<g data-tap="glow418" data-px="636" data-py="290">` + ell(640, fy + 2, 130, 11, 'rgba(20,8,24,.4)', 0, 'none');
  const pr = royalSeated(PRINCESS, { arms: 'lap', face: { eyes: 'open', look: -1, brows: 'normal', mouth: 'smile' }, alt: { eyes: 'down', brows: 'normal', mouth: 'grin' } });
  s += g(`translate(640,${fy}) scale(${k})`, fineLines(longHair4(PRINCESS, -202) + pr, .74) + `<g class="cheeks418">${[-1, 1].map(q => circ(q * 12.6, -194.8, 6.6, '#e2574c', 0, 'none', { opacity: .4 })).join('')}</g><g class="glow418">${[-1, 1].map(q => circ(q * 12.6, -194.8, 10, '#e2483e', 0, 'none', { opacity: .55 })).join('')}</g>`) + '</g>';
  // the king, leaning across
  s += `<g data-tap="beard418" data-px="250" data-py="250">` + ell(246, fy + 4, 140, 12, 'rgba(20,8,24,.4)', 0, 'none');
  s += `<g class="lean418">${g(`translate(246,${fy + 2}) rotate(4) scale(1.94)`, fineLines(kingSeated({ arms: 'eat', face: { specs: false, eyes: 'open', look: 1, brows: 'normal', mouth: 'small' } }), .74))}</g></g>`;
  // the lamp, on its chain
  s += `<g class="lamp418">${circ(764, 262, 90, 'url(#glowWarm)', 0, 'none', { opacity: .7 })}${ln(764, 168, 764, 226, '#d9a844', 4)}${pth('M744 238 L764 222 L784 238Z', '#d9a844', 2.4)}${rct(747, 238, 34, 42, 'rgba(255,220,130,.95)', 2.4, INK, { rx: 4 })}${pth('M764 273 C756 265 761 256 764 248 C767 256 772 265 764 273Z', '#ff9d2e', 1.4, '#d9681a')}${rct(743, 280, 42, 8, '#d9a844', 2.2)}</g>`;
  return `<g class="room418">${g('translate(606,800) scale(1.17) translate(-606,-790)', s)}</g>`;
}
EXTRA_POSES.lap4 = ({ sx, sy, side, H }) => [[sx + side * H * .05, sy + H * .15], [side * H * .06, sy + H * .25]];
// his chin on his hand
EXTRA_POSES.muse4 = ({ sx, sy, side, H, r, headCY }) => [[sx + side * H * .1, sy + H * .14], [side * r * .62, headCY + r * 1.16]];
// Long hair, falling behind the shoulders of someone sitting down (cy: the
// middle of her head), as person() draws it for someone standing.
function longHair4(sp, cy) {
  const r = sp.headR;
  return pth(`M${f(-r * 1.12)} ${f(cy - r * .2)} C${f(-r * 1.45)} ${f(cy + r * 1.2)} ${f(-r * 1.9)} ${f(cy + r * 2.7)} ${f(-r * 1.5)} ${f(cy + r * 3.5)} Q${f(-r * .6)} ${f(cy + r * 3.2)} 0 ${f(cy + r * 3.6)} Q${f(r * .6)} ${f(cy + r * 3.2)} ${f(r * 1.5)} ${f(cy + r * 3.5)} C${f(r * 1.9)} ${f(cy + r * 2.7)} ${f(r * 1.45)} ${f(cy + r * 1.2)} ${f(r * 1.12)} ${f(cy - r * .2)}Z`, sp.hair, 2.5);
}
// His cape, spread on the seat behind him.
function princeCapeSeated4() {
  return pth('M-34 -186 C-58 -160 -64 -120 -66 -92 L66 -92 C64 -120 58 -160 34 -186Z', '#a3243a', 2.5) + pth('M-64 -96 Q0 -86 64 -96', 'none', 4, GOLD);
}
function tapGlow418(c) {
  c.once(c.el, 'glowing418', 2400);
  c.once(c.el, 'cheer', 2400);
  c.pop(640, 196, '♥', 50, 300);
}
function tapBeard418(c) {
  c.once(c.el, 'leaning418', 2000);
  c.pop(220, 130, 'very wise…', 38);
}
function tapSway418(c) {
  c.once(c.pg, 'swaying418', 3200);
  c.pop(600, 110, 'rumble, rumble…', 36);
}

// Page 18, beside the words: why cheeks go pink. The princess twice, calm
// and then shy and pleased; and under each, her cheek seen close up, cut
// through: the tiny blood tubes under the skin are thin, and then they open
// wide, so more blood comes near the skin and shows through it, pink.
// Blushing is the small blood vessels in the face widening.
function dv4SkinLens(cx, cy, R, wide, id) {
  const w = wide ? 9 : 3;
  // the skin, cut through: air, the outer skin, and the soft layer under it
  let s = rct(cx - R, cy - R, 2 * R, 2 * R, '#f8e2d2', 0, 'none') + rct(cx - R, cy - R, 2 * R, R * .42, '#fffaf0', 0, 'none');
  const top = `M${cx - R} ${f(cy - R * .56)} Q${f(cx - R * .5)} ${f(cy - R * .66)} ${cx} ${f(cy - R * .56)} T${cx + R} ${f(cy - R * .56)}`;
  s += pth(`${top} L${cx + R} ${f(cy - R * .22)} Q${f(cx + R * .5)} ${f(cy - R * .3)} ${cx} ${f(cy - R * .2)} T${cx - R} ${f(cy - R * .22)}Z`, '#f2cba8', 0, 'none') + pth(top, 'none', 2.4, SEPIA);
  if (wide) s += rct(cx - R, cy - R * .6, 2 * R, R * .9, '#e2483e', 0, 'none', { opacity: .22 });
  // the blood tubes: one along the bottom, and loops reaching up towards the skin
  const d = `M${cx - R} ${f(cy + R * .42)} C${f(cx - R * .5)} ${f(cy + R * .32)} ${f(cx - R * .2)} ${f(cy + R * .5)} ${cx} ${f(cy + R * .4)} S${f(cx + R * .6)} ${f(cy + R * .32)} ${cx + R} ${f(cy + R * .44)}` +
    [-.6, -.05, .5].map(x => ` M${f(cx + R * (x - .1))} ${f(cy + R * .36)} C${f(cx + R * (x - .14))} ${f(cy + R * .05)} ${f(cx + R * (x - .1))} ${f(cy - R * .14)} ${f(cx + R * x)} ${f(cy - R * .14)} C${f(cx + R * (x + .1))} ${f(cy - R * .14)} ${f(cx + R * (x + .14))} ${f(cy + R * .05)} ${f(cx + R * (x + .1))} ${f(cy + R * .34)}`).join('');
  s += pth(d, 'none', w + 3.4, '#7a1f1a') + pth(d, 'none', w, wide ? '#d8392f' : '#c8584c');
  return `<clipPath id="dv4lens${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#dv4lens${id})">${s}</g>` + circ(cx, cy, R, 'none', 9, SEPIA) + circ(cx, cy, R, 'none', 5.4, '#c9a04b');
}
// Her head and shoulders in a round frame, R across; blush: her cheeks glow.
function dv4PrincessFace(cx, cy, R, blush, id) {
  const k = 2.3, fy = cy + 202 * k + 8;
  const look = blush ? { eyes: 'down', brows: 'normal', mouth: 'grin' } : { eyes: 'open', brows: 'normal', mouth: 'smile' };
  let head = rct(cx - R, cy - R, 2 * R, 2 * R, '#efe1f2', 0, 'none') + g(`translate(${cx},${f(fy)}) scale(${k})`, fineLines(longHair4(PRINCESS, -202) + royalSeated(PRINCESS, { arms: 'lap', face: look }), .6) +
    [-1, 1].map(q => blush ? circ(q * 12.6, -194.8, 6.2, '#e2483e', 0, 'none', { opacity: .55 }) : circ(q * 12.6, -194.6, 4.6, PRINCESS.skin, 0, 'none')).join(''));
  return `<clipPath id="dv4face${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#dv4face${id})">${head}</g>` + circ(cx, cy, R, 'none', 3, SEPIA);
}
function dv4Blush() {
  let s = vigSheet('Why Cheeks Go Pink', 418, 32);
  const fy = 152, ly = 322, R = 80, k = 2.3;
  for (const [x, blush, id] of [[150, false, 'a'], [450, true, 'b']]) {
    // from her cheek down to the close-up
    const chx = x + 12.6 * k, chy = fy + 8 + 7.2 * k;
    s += dv4PrincessFace(x, fy, 58, blush, id) + circ(chx, chy, 9, 'none', 2.4, SEPIA);
    s += pth(`M${f(x - R * .74)} ${f(ly - R * .68)} L${f(chx - 6)} ${f(chy + 7)} M${f(chx + 4)} ${f(chy + 8)} L${f(x + R * .74)} ${f(ly - R * .68)}`, 'none', 2.2, SEPIA, { 'stroke-dasharray': '6 6' }) + dv4SkinLens(x, ly, R, blush, id);
  }
  s += straightArrow4(222, fy + 14, 378, fy + 14, 7) + note(300, fy - 10, 'shy or pleased', 24, 'middle');
  s += haloNote(126, ly - 22, 'skin', 24) + note(150, ly + R + 34, 'tiny blood tubes', 24, 'middle') + note(450, ly + R + 34, 'they open wide', 24, 'middle');
  return s + note(300, 470, 'More blood near the skin: pink!', 24, 'middle');
}
