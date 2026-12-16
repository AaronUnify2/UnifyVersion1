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
  s += ell(872, fy + 2, 92, 10, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(872,${fy}) scale(${k})`, fineLines(princeCapeSeated4() + princeTurned4(98, { L: 'lap4', R: 'muse4' }), .74));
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

// Page 18, beside the words: Boots's plan from Part Two, on its scroll, but
// now with the three troubles on it, every one of them ticked: the robbers,
// the windmill and the field.
function p4Vig18() {
  let s = vigSheet('Three Troubles', 418, 32);
  s += rct(46, 112, 508, 350, '#f7e8c0', 2.2, SEPIA) + pth('M60 124 H540 M60 450 H540', 'none', 1.4, SEPIA, { opacity: .5 });
  for (const x of [42, 558]) s += rct(x - 13, 100, 26, 374, '#d9c39a', 2.2, SEPIA, { rx: 11 }) + ell(x, 101, 13, 5, '#c9b088', 1.8, SEPIA);
  const at = [138, 300, 462], R = 66, y = 214;
  const pic = (i, inner, t) => `<clipPath id="tt4${i}"><circle cx="${at[i]}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#tt4${i})">${inner}</g>` + circ(at[i], y, R, 'none', 3, SEPIA) + note(at[i], 316, t, 26, 'middle') + g(`translate(${at[i]},${384}) scale(1.5)`, ruleTick4(0, 0)) + (i < 2 ? arrow(at[i] + 72, y, at[i + 1] - 72, y, 2.4) : '');
  // the robbers, standing guard
  const bob = (sp, x, k, o) => g(`translate(${x},${y + 72}) scale(${k})`, person(sp, o));
  s += pic(0, rct(60, 140, 156, 150, '#3d5078', 0, 'none') + circ(176, 176, 11, '#f6e7a8', 1.6, SEPIA) + bob(ROBBER_TALL_BARE, 116, .375, { face: { eyes: 'open', mouth: 'smile' }, arms: { L: 'down', R: 'down' } }) + bob(ROBBER_SHORT_BARE, 162, .4, { face: { eyes: 'open', mouth: 'smile' }, arms: { L: 'hip', R: 'down' } }), 'robbers');
  // the windmill, sawing
  s += pic(1, rct(220, 140, 160, 150, '#a9d3ea', 0, 'none') + rct(220, 262, 160, 40, '#d9c48f', 1.8, SEPIA) + g('translate(292,274) scale(.2)', fineLines(windmillMill({ still: true, angle: 30 }), 2.4)), 'windmill');
  // the field, with its swales and its bushes
  let field = rct(390, 140, 150, 150, '#8a6339', 0, 'none') + rct(390, 140, 150, 34, '#cbe2ee', 0, 'none') + pth('M390 176 Q462 160 540 176', 'none', 3, SEPIA);
  for (const [j, yy] of [[0, 192], [1, 222], [2, 256]]) { field += pth(`M390 ${yy + 8} Q462 ${yy - 8} 540 ${yy + 8}`, 'none', 13, SEPIA) + pth(`M390 ${yy + 8} Q462 ${yy - 8} 540 ${yy + 8}`, 'none', 9, '#a9cfe4'); for (let x = 400 + j * 6; x < 536; x += 22) field += circ(x, yy + 12 - 8 * Math.sin((x - 390) / 150 * Math.PI), 7, '#5f9440', 1.8, SEPIA); }
  s += pic(2, field, 'field');
  return s;
}
