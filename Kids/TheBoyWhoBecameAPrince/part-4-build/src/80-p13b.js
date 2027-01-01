/* =====================================================================
   PAGE 13b · so everybody dug
   We have come in close. The line is scratched right across, and behind it
   everybody is digging: the farmer, his boy and his girl, the king with his
   robe tucked up, the prince, and the farmer's wife. The earth goes on the
   near side, in a long bank with a flat top.
   Each tap digs one more stretch. First the farmer; then the children (and
   the boy gets a lump of it on his head); then the king, who digs so well
   that he goes right out of sight, while his crown sets off along the ground
   by itself: there is a worm under it. Then the prince and the farmer's
   wife, and the ditch is all the way across. The next tap fills it in again.
   ===================================================================== */

const GROUND_N13b = 590;                               // the level of the line
const PARTS_N13b = [[-30, 226], [226, 530], [530, 806], [806, 1230]];
// Who digs: where, how big, which part is theirs, and how deep they stand.
// (flip: digging to his left instead of his right.)
const DIGGERS_N13b = [
  { who: 'farmer', x: 112, k: 1.5, part: 0, deep: 128 },
  { who: 'boy', x: 300, k: 1.8, part: 1, deep: 92 },
  { who: 'girl', x: 416, k: 1.62, part: 1, deep: 98 },
  { who: 'king', x: 668, k: 1.5, part: 2, deep: 128, flip: true },
  { who: 'prince', x: 886, k: 1.7, part: 3, deep: 122, flip: true },
  { who: 'wife', x: 1074, k: 1.5, part: 3, deep: 122 }
];
const PEEP_N13b = 352, GONE_N13b = 500;                // the king's head just showing; and not showing at all
const CROWN_N13b = { x: 590, y: 712, k: .44, to: 812 };

/* ---------- the king, dressed for digging ----------
   No crown, his sleeves and his robe tucked up, and striped socks. */
const KING_N13b = Object.assign({}, KING, {
  hat: '', robe: false, breeches: true, rolled: true, pants: '#7c2226', socks: '#f4ecd6',
  // a good head of white hair, now that we can see it
  more: (cx, cy, r) => {
    const at = (x, y) => `${f(cx + x * r)} ${f(cy + y * r)}`;
    return pth(`M${at(-1.05, .06)} C${at(-1.3, -.7)} ${at(-.9, -1.2)} ${at(-.4, -1.18)} C${at(-.3, -1.4)} ${at(.1, -1.42)} ${at(.16, -1.22)} C${at(.7, -1.36)} ${at(1.3, -.8)} ${at(1.05, .06)} L${at(.92, -.34)} C${at(.7, -.5)} ${at(.5, -.66)} ${at(.2, -.68)} C${at(-.2, -.5)} ${at(-.6, -.46)} ${at(-.92, -.34)}Z`, KING.hair, 2.5) + pth(`M${at(-.5, -1.0)} Q${at(-.1, -1.12)} ${at(.2, -.9)} M${at(.4, -1.06)} Q${at(.76, -.94)} ${at(.88, -.6)}`, 'none', 1.5, '#b9b2a2');
  },
  front: G => {
    const { H, shW, shY, tw, waistY, hipW } = G, E = '#fbf6ea', y0 = waistY - H * .02, a = y0 + H * .2, b = y0 + H * .115, w = tw * 1.42;
    // the stripes on his socks
    let s = '';
    for (const k of [-1, 1]) for (let y = -H * .29; y < -H * .06; y += H * .052) s += ln(k * hipW * .62 - H * .03, y, k * hipW * .62 + H * .03, y, '#b5392f', 5.4, { 'stroke-linecap': 'butt' });
    // the robe, hitched up to his knees and tucked into his belt at one side
    s += pth(`M${f(-tw * 1.12)} ${f(y0)} L${f(tw * 1.12)} ${f(y0)} C${f(w * 1.12)} ${f(y0 + H * .03)} ${f(w * 1.1)} ${f(b - 8)} ${f(w * .9)} ${f(b)} Q${f(tw * .2)} ${f(b + H * .1)} ${f(-w)} ${f(a)} C${f(-w * 1.06)} ${f(a - H * .09)} ${f(-tw * 1.2)} ${f(y0 + H * .06)} ${f(-tw * 1.12)} ${f(y0)}Z`, KING.shirt, 2.5);
    const hem = `M${f(-w * .98)} ${f(a - 4)} Q${f(tw * .2)} ${f(b + H * .1)} ${f(w * .9)} ${f(b - 2)}`;
    s += pth(hem, 'none', 15, INK) + pth(hem, 'none', 10.5, E) + [.12, .3, .48, .66, .84].map(u => { const v = 1 - u, x = v * v * -w * .98 + 2 * u * v * tw * .2 + u * u * w * .9, y = v * v * (a - 4) + 2 * u * v * (b + H * .1) + u * u * (b - 2); return ln(x, y - 2.4, x, y + 2.4, INK, 2.2); }).join('');
    s += pth(`M${f(tw * .8)} ${f(y0 + 9)} Q${f(tw * .1)} ${f(y0 + H * .1)} ${f(-w * .6)} ${f(a - 20)} M${f(tw * .9)} ${f(y0 + 10)} Q${f(tw * .6)} ${f(y0 + H * .09)} ${f(-tw * .1)} ${f(a - 14)} M${f(tw * 1.0)} ${f(y0 + 10)} Q${f(tw * 1.1)} ${f(y0 + H * .06)} ${f(tw * .8)} ${f(b - 6)}`, 'none', 1.8, '#6d1a1e');
    s += rct(-tw * 1.18, y0 - H * .012, tw * 2.36, H * .03, GOLD, 1.8);
    // and the white fur round his shoulders
    s += pth(`M${f(-shW * 1.08)} ${f(shY + H * .05)} Q${f(-shW * 1.1)} ${f(shY - H * .03)} ${f(-shW * .5)} ${f(shY - H * .03)} L${f(shW * .5)} ${f(shY - H * .03)} Q${f(shW * 1.1)} ${f(shY - H * .03)} ${f(shW * 1.08)} ${f(shY + H * .05)} Q${f(shW * .5)} ${f(shY + H * .13)} 0 ${f(shY + H * .11)} Q${f(-shW * .5)} ${f(shY + H * .13)} ${f(-shW * 1.08)} ${f(shY + H * .05)}Z`, E, 2);
    return s + ermineSpots(-shW * .8, shY + H * .01, shW * 1.6, H * .06, 5);
  }
});
const PEOPLE_N13b = { farmer: FIELD_FARMER, boy: FIELD_BOY, girl: FIELD_GIRL, king: KING_N13b, prince: PRINCE, wife: FIELD_WIFE };

/* ---------- digging ----------
   u: 0 with the blade in the ground, 1 with it up, throwing the earth. */
function spadeInHandN13b(sp, u) {
  const F = fitN13(sp), H = F.H, mix = (a, b) => [mixN12(a[0], b[0], u), mixN12(a[1], b[1], u)];
  const T = mix([H * .0, F.sy + H * .06], [-H * .03, F.sy + H * .27]), B = mix([H * .1, F.sy + H * .27], [H * .09, F.sy + H * .06]);
  const d = Math.hypot(B[0] - T[0], B[1] - T[1]), ux = (B[0] - T[0]) / d, uy = (B[1] - T[1]) / d, len = H * .72, at = len * .46;
  return { hands: [T, B], svg: g(`translate(${f(T[0] + ux * at)},${f(T[1] + uy * at)}) rotate(${f(Math.atan2(-ux, uy) * 180 / Math.PI)})`, spade(len)) };
}
const MOODS_N13b = {
  dig: { eyes: 'open', look: 1, lookDown: true, brows: 'normal', mouth: 'smile' },
  hard: { eyes: 'down', brows: 'cross', mouth: 'flat' },
  left: { eyes: 'open', look: -1, lookDown: true, brows: 'shock', mouth: 'O' },
  right: { eyes: 'open', look: 1, lookDown: true, brows: 'shock', mouth: 'O' },
  muddy: { eyes: 'down', brows: 'worried', mouth: 'flat' },
  glad: { eyes: 'open', brows: 'normal', mouth: 'grin' },
  hooray: { eyes: 'down', brows: 'normal', mouth: 'grin' }
};
function diggerN13b(i, u, mood) {
  const d = DIGGERS_N13b[i], sp = PEOPLE_N13b[d.who], other = { left: 'right', right: 'left' }, face = MOODS_N13b[d.flip && other[mood] || mood];
  let s;
  if (mood === 'hooray') s = person(sp, { arms: { L: 'up', R: 'up' }, held: { R: g(`translate(0,${f(-sp.H * .06)}) rotate(180)`, spade(sp.H * .6)) }, face });
  else { const q = spadeInHandN13b(sp, u); HANDS_N12 = q.hands; s = person(sp, { arms: { L: 'handsN12', R: 'handsN12' }, between: q.svg, face }); }
  // the king comes up with some of it on his head
  if (d.who === 'king') { const F = fitN13(sp); s += `<g class="cap_N13b" display="none">${mudBlob(2, F.head - F.r * .92, 20, 5, '#8a6238', 2.2) + circ(-20, F.head - F.r * .74, 6, '#8a6238', 1.8) + circ(21, F.head - F.r * .66, 5, '#8a6238', 1.8)}</g>`; }
  // leaning into it, and back again
  return g(`rotate(${f(mood === 'hooray' ? 0 : (d.flip ? -1 : 1) * (7 - 11 * u))}) scale(${d.flip ? -d.k : d.k},${d.k})`, fineLines(s, .78));
}

/* ---------- the ditch, and its bank ---------- */
// The ditch from x0 to x1, seen over its near edge; and the earth out of it,
// in a bank along the near side with a top as flat as the line (h: how much
// of it there is so far, 0 to 1).
function ditchN13b(x0, x1) {
  const a = GROUND_N13b - 44, b = GROUND_N13b + 6, q = Math.min(22, (x1 - x0) / 2);
  return pth(`M${f(x0 + q)} ${a} L${f(x1 - q)} ${a} C${f(x1 + 6)} ${a} ${f(x1 + 6)} ${b} ${f(x1 - q)} ${b} L${f(x0 + q)} ${b} C${f(x0 - 6)} ${b} ${f(x0 - 6)} ${a} ${f(x0 + q)} ${a}Z`, '#3c2616', 3.4, MUD4.edge) + pth(`M${f(x0 + q)} ${a + 7} H${f(x1 - q)}`, 'none', 7, '#6b4a2c');
}
function bankN13b(x0, x1, h) {
  const G = GROUND_N13b, top = G + 8 - 20 * h, low = G + 10 + 44 * h, q = Math.min(34, (x1 - x0) / 2);
  let d = `M${f(x0)} ${f(low)} C${f(x0 + q * .3)} ${f(low - 6)} ${f(x0 + q * .4)} ${f(top)} ${f(x0 + q)} ${f(top)} L${f(x1 - q)} ${f(top)} C${f(x1 - q * .4)} ${f(top)} ${f(x1 - q * .3)} ${f(low - 6)} ${f(x1)} ${f(low)}`;
  for (let x = x1, i = 0; x > x0 + 1; i++) { const n = Math.max(x0, x - 34); d += ` Q${f((x + n) / 2)} ${f(low + 7 + (i % 3) * 3)} ${f(n)} ${f(low)}`; x = n; }
  let s = pth(d + 'Z', '#b98f5e', 3, MUD4.edge) + pth(`M${f(x0 + q)} ${f(top + 7)} L${f(x1 - q)} ${f(top + 7)}`, 'none', 6, '#d6b37f');
  if (h > .6) for (let x = Math.ceil((x0 + 30) / 47) * 47; x < x1 - 30; x += 47) { const j = Math.round(x / 47); s += ell(x + j * 13 % 20, top + 24 + (j * 7 % 3 + 3) % 3 * 7, 8 + (j % 3 + 3) % 3 * 2, 5, j % 2 ? '#cda673' : '#a47c4c', 1.5, '#8a6238'); }
  return s;
}
// How much of each part is dug (0 to 1 each) gives the pieces to draw. Parts
// that are finished and side by side are drawn as one.
function piecesN13b(p) {
  const out = [];
  PARTS_N13b.forEach(([a, b], i) => {
    if (p[i] <= 0) return;
    const was = out[out.length - 1];
    if (p[i] >= 1 && was && was.h >= 1 && was.x1 === a) { was.x1 = b; return; }
    // each part is dug from its digger outwards (the first one from the edge)
    const m = [112, 365, 668, 985][i], u = .2 + .8 * p[i];
    out.push(p[i] >= 1 ? { x0: a, x1: b, h: 1 } : { x0: mixN12(m, a, u), x1: mixN12(m, b, u), h: p[i] });
  });
  return out;
}

/* ---------- the worm ---------- */
// The worm's own ground is at 0,0. up: how far he is out of it.
function wormN13b(up, bow) {
  const P = '#e2a09a', h = 84 * up, lean = 34 * bow;
  if (up < .02) return '';
  let s = limb(`M0 30 C-3 ${f(-h * .3)} 4 ${f(-h * .6)} ${f(-lean)} ${f(-h + lean * .5)}`, 25, P);
  for (let i = 1; i < 4; i++) s += pth(`M${f(-10 - lean * i * .1)} ${f(-h * .2 * i + 2)} q11 5 22 0`, 'none', 1.8, '#b8716c');
  const x = -lean, y = -h + lean * .5;
  s += circ(x - 6, y - 1, 5, '#fff', 1.6) + circ(x + 6, y - 1, 5, '#fff', 1.6) + circ(x - 6 + (bow ? 0 : -1.5), y, 2.4, INK, 0, 'none') + circ(x + 6 + (bow ? 0 : -1.5), y, 2.4, INK, 0, 'none') + pth(`M${f(x - 6)} ${f(y + 9)} q6 5 12 0`, 'none', 2.2) + circ(x - 11, y + 7, 3, '#d2706a', 0, 'none', { opacity: .6 }) + circ(x + 11, y + 7, 3, '#d2706a', 0, 'none', { opacity: .6 });
  return s;
}

/* ---------- the picture ---------- */
function groundN13b() {
  const r = rng(1331);
  let s = pth('M-10 356 C220 344 420 360 660 350 C880 342 1040 354 1210 344 L1210 810 L-10 810Z', 'url(#mudN13b)', 2.6, MUD4.edge);
  s += oldFurrows4([[386, 90, 5], [430, 110, 6], [484, 134, 7], [690, 180, 9], [760, 200, 9]], 1332);
  s += channels4([[[[214, 200], [188, 290], [226, 380], [196, 480], [222, 600], [176, 850]], 6, 74], [[[548, 186], [574, 280], [532, 370], [560, 480], [520, 600], [556, 850]], 6, 74], [[[790, 192], [764, 290], [806, 380], [780, 490], [826, 600], [772, 850]], 6, 74], [[[1004, 206], [1034, 300], [988, 390], [1018, 490], [976, 600], [1040, 850]], 6, 74]], { shine: 2.4 });
  for (let i = 0; i < 14; i++) { const x = r() * 1200, y = 640 + r() * 150, k = 1 + (y - 640) / 260; s += ell(x, y, 20 * k, 6 * k, MUD4.near, 1.4, MUD4.edge, { opacity: .75 }) + ell(x - 3 * k, y - 2.4 * k, 10 * k, 2 * k, '#c9b48f', 0, 'none', { opacity: .6 }); }
  const G = GROUND_N13b - 18; let d = `M-10 ${G}`;
  for (let x = 10; x <= 1210; x += 20) d += ` L${x} ${f(G + 1.6 * Math.sin(x / 13))}`;
  return s + pth(d, 'none', 17, MUD4.edge) + pth(d, 'none', 10, '#3c2616');
}
function pDigN13b() {
  const top = x => 206 - 22 * Math.sin(Math.max(0, Math.min(1, x / 1200)) * Math.PI) + 6 * Math.sin(x / 70), G = GROUND_N13b, S = restN13b(0);
  let s = greySky4('skyN13b', .8, 340) + northMountain(300, 330, 1300, 300) + rainCloud4(820, 44, 620, 1) + rainCloud4(240, 14, 560, 1) + bareSlope4(top, 350, 1333);
  s += `<defs><linearGradient id="mudN13b" gradientUnits="userSpaceOnUse" x1="0" y1="350" x2="0" y2="800"><stop offset="0" stop-color="${MUD4.far}"/><stop offset="1" stop-color="${MUD4.near}"/></linearGradient><clipPath id="nearN13b"><rect x="-10" y="${G}" width="1220" height="230"/></clipPath><clipPath id="holeN13b"><rect x="-70" y="-190" width="140" height="196"/></clipPath></defs>`;
  const land = groundN13b();
  s += land + `<g class="ditch_N13b">${piecesN13b(S.p).map(q => ditchN13b(q.x0, q.x1)).join('')}</g>`;
  s += S.who.map((w, i) => `<g class="at${i}_N13b" transform="translate(${DIGGERS_N13b[i].x},${f(G - 20 + w.deep)})"><g class="dig${i}_N13b">${diggerN13b(i, w.u, w.mood)}</g></g>`).join('');
  // a lump of earth, for the boy's head
  s += `<g class="lump_N13b" display="none">${mudBlob(0, 0, 26, 3, '#8a6238', 2.6) + pth('M-10 -8 q8 -8 18 -4', 'none', 3, '#c49b68')}</g>`;
  // the near side, over everybody's feet, and the bank on it
  s += `<g clip-path="url(#nearN13b)">${land}</g><g class="bank_N13b">${piecesN13b(S.p).map(q => bankN13b(q.x0, q.x1, q.h)).join('')}</g>`;
  s += `<g class="clods_N13b"></g>`;
  // the crown, put down on a little heap, and whoever is under it
  const C = CROWN_N13b;
  s += pth(`M${C.x - 62} ${C.y + 8} C${C.x - 46} ${C.y - 12} ${C.x - 20} ${C.y - 15} ${C.x} ${C.y - 14} C${C.x + 22} ${C.y - 15} ${C.x + 48} ${C.y - 10} ${C.x + 62} ${C.y + 8} Q${C.x} ${C.y + 24} ${C.x - 62} ${C.y + 8}Z`, '#b98f5e', 2.6, MUD4.edge);
  s += `<path class="trail_N13b" d="" fill="#b98f5e" stroke="${MUD4.edge}" stroke-width="2.4" stroke-linejoin="round"/>`;
  s += `<g class="crown_N13b" transform="translate(${C.x},${C.y - 10})"><g clip-path="url(#holeN13b)"><g class="worm_N13b"></g></g><g class="soil_N13b" display="none">${pth('M-36 8 q6 -14 15 -7 q7 -9 15 -2 q8 -7 14 1 q10 -7 16 3 q8 -2 12 6 Q0 18 -36 8Z', '#b98f5e', 2.2, MUD4.edge)}</g><g class="hat_N13b">${crown(0, -14, C.k)}</g></g>`;
  return `<g data-tap="digN13b" data-px="600" data-py="500" data-hint="no">${s}</g><g data-tap="digN13b" data-px="600" data-py="500">${rct(240, 560, 560, 100, 'transparent', 0, 'none')}</g>`;
}
const ROBIN_N13b = [1000, 716, 1.15, true];

/* ---------- what happens, and when ---------- */
function restN13b(n) {
  return {
    p: [n > 0 ? 1 : .6, n > 1 ? 1 : 0, n > 2 ? 1 : 0, n > 3 ? 1 : 0],
    who: DIGGERS_N13b.map((d, i) => ({ u: [0, .75, .12, 0, .8, .1][i], mood: d.part < n ? 'glad' : 'dig', deep: d.who === 'king' && n > 2 ? PEEP_N13b : d.part < n ? d.deep : d.part === 0 ? d.deep * .6 : 0 })),
    clods: [], lump: null, crown: CROWN_N13b.x, worm: 0, bow: 0, hop: 0, trail: 0
  };
}
// Lumps of earth thrown up by digger i between two times.
function throwN13b(s, i, t, from, to, gap = .075) {
  const d = DIGGERS_N13b[i], r = rng(50 + i), n = Math.floor((to - from) / gap);
  for (let j = 0; j < n; j++) {
    const a = r(), q = r(), z = r(), b = (t - from - j * gap) / (.62 + .2 * q);
    if (b <= 0 || b >= 1) continue;
    s.clods.push([d.x + (d.flip ? -30 : 30) + (a - .4) * 170 * b + (a - .5) * 50, GROUND_N13b - 16 + 70 * b * z - (150 + 190 * q) * 4 * b * (1 - b), 6 + 8 * z, b * 400]);
  }
}
const strokeN13b = (t, speed = 1) => .5 - .5 * Math.cos(t * Math.PI * 2 / .46 * speed);
function diggingN13b(n, t) {
  const s = restN13b(n), e = easeN12, secs = [1.5, 1.7, 1.4, 1.6][n], u = e(t, .1, secs - .1), to = restN13b(n + 1);
  s.p[n] = mixN12(s.p[n], 1, u);
  DIGGERS_N13b.forEach((d, i) => {
    if (d.part !== n) return;
    const w = s.who[i];
    w.deep = mixN12(w.deep, d.deep, u);
    if (t < secs) { w.u = strokeN13b(t + i * .13); w.mood = 'hard'; throwN13b(s, i, t, .12, secs - .25); } else { w.u = to.who[i].u; w.mood = 'glad'; }
  });
  const [farmer, boy, girl, king, prince, wife] = s.who;
  if (n === 1) {
    // one lump of the girl's goes astray
    const b = (t - .75) / .5, B = DIGGERS_N13b[1], head = GROUND_N13b - 20 + boy.deep - 140 * B.k - 4;
    if (b > 0 && b < 1) s.lump = [mixN12(470, B.x, b), mixN12(540, head, b) - 200 * 4 * b * (1 - b) * .8, 260 * b, 1];
    else if (b >= 1) { boy.mood = t < 2.35 ? 'muddy' : 'glad'; boy.u = .1; const v = Math.max(0, (t - 2.2) / .4), shake = t > 1.7 && t < 2.2 ? 9 * Math.sin(t * 48) : 0; if (v < 1) s.lump = [B.x + shake - 90 * v, head - 40 * v * (1 - v) * 4 + 210 * v * v, -120 * v, 1]; if (t > 1.3 && t < 2.5) girl.mood = 'left'; }
  }
  if (n === 2) {
    // the king gets into his stride
    const K = DIGGERS_N13b[3];
    if (t >= 1.2) {
      king.deep = t < 4.1 ? mixN12(K.deep, GONE_N13b, e(t, 1.2, 2.1)) : mixN12(GONE_N13b, PEEP_N13b, e(t, 4.1, 4.35));
      king.u = t < 4.1 ? strokeN13b(t, 1.7) : 0; king.mood = t < 4.1 ? 'hard' : t < 5.9 ? 'right' : 'glad';
      throwN13b(s, 3, t, 1.1, 3.7, .045);
      if (t > 1.7 && t < 5.6) { girl.mood = 'right'; boy.mood = 'right'; farmer.mood = 'right'; prince.mood = 'left'; wife.mood = 'left'; }
    }
    // the crown: a twitch; off along the ground, a hump at a time; and up
    const out = Math.max(0, Math.min(1, (t - 2.35) / 1.25)), home = e(t, 5.45, 6.1), hump = out * 5;
    const gone = (Math.floor(hump) + e(hump % 1, .3, .9)) / 5;
    s.crown = mixN12(CROWN_N13b.x, CROWN_N13b.to, Math.min(1, gone) * (1 - home));
    s.hop = (out > 0 && out < 1 ? 11 * Math.sin(Math.PI * (hump % 1)) : 0) + (t > 2 && t < 2.35 ? 7 * Math.abs(Math.sin((t - 2) * 18)) : 0) + (home > 0 && home < 1 ? 8 * Math.abs(Math.sin(t * 22)) : 0);
    s.trail = t < 5.45 ? s.crown - CROWN_N13b.x : 0;
    s.worm = e(t, 3.7, 4.0) * (1 - e(t, 5.15, 5.45)) + (t > 3.7 && t < 4.5 ? .1 * Math.exp(-5 * (t - 4)) * Math.sin((t - 3.9) * 20) * (t > 3.95 ? 1 : 0) : 0);
    s.bow = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 4.6) / .55)));
  }
  if (n === 3 && t >= 1.6) {
    const a = t - 1.6, end = t > 3.5;
    s.who.forEach((w, i) => { if (!end) w.mood = 'hooray'; w.deep -= end ? 0 : 22 * Math.abs(Math.sin(a * 7 + i * .9)) * (1 - e(t, 3.1, 3.5)); });
    if (!end) king.deep -= 120 * e(t, 1.6, 1.8) * (1 - e(t, 3.2, 3.5));
    s.worm = .8 * e(t, 1.8, 2.05) * (1 - e(t, 3.1, 3.4)); s.hop = 20 * Math.abs(Math.sin(a * 7)) * (s.worm > .7 ? 1 : 0);
  }
  return s;
}
const SECS_N13b = [1.6, 2.75, 6.3, 3.8];
// All the earth goes back again.
function fillN13b(t) {
  const s = restN13b(4), z = restN13b(0), u = easeN12(t, .05, 1.1);
  s.p = s.p.map((v, i) => mixN12(1, z.p[i], u));
  s.who.forEach((w, i) => { w.deep = mixN12(w.deep, z.who[i].deep, u); w.u = strokeN13b(t + i * .1, 1.4); w.mood = 'dig'; });
  return s;
}
function poseN13b(pg, s, n) {
  const q = c => pg.querySelector(`.${c}_N13b`), again = (el, key, draw) => { if (el.dataset.now !== key) { el.dataset.now = key; el.innerHTML = draw(); } };
  if (!q('ditch')) return;
  const P = piecesN13b(s.p), key = JSON.stringify(P.map(v => [v.x0, v.x1, v.h].map(x => Math.round(x * 50))));
  again(q('ditch'), key, () => P.map(v => ditchN13b(v.x0, v.x1)).join(''));
  again(q('bank'), key, () => P.map(v => bankN13b(v.x0, v.x1, v.h)).join(''));
  s.who.forEach((w, i) => {
    q('at' + i).setAttribute('transform', `translate(${DIGGERS_N13b[i].x},${f(GROUND_N13b - 20 + w.deep)})`);
    const u = Math.round(w.u * 8) / 8;
    again(q('dig' + i), (w.mood === 'hooray' ? 0 : u) + w.mood, () => diggerN13b(i, u, w.mood));
  });
  const cap = q('cap'), muddy = n > 2 || s.who[3].deep > 300;
  if (muddy) cap.removeAttribute('display'); else cap.setAttribute('display', 'none');
  q('clods').innerHTML = s.clods.map(([x, y, r, a]) => g(`translate(${f(x)},${f(y)}) rotate(${f(a)})`, pth(`M${f(-r)} 0 Q${f(-r * .8)} ${f(-r)} ${f(r * .2)} ${f(-r * .9)} Q${f(r)} ${f(-r * .5)} ${f(r * .9)} ${f(r * .3)} Q${f(r * .2)} ${f(r)} ${f(-r * .6)} ${f(r * .7)}Z`, '#b98f5e', 1.8, MUD4.edge))).join('');
  const L = q('lump');
  if (s.lump) { L.removeAttribute('display'); L.setAttribute('transform', `translate(${f(s.lump[0])},${f(s.lump[1])}) rotate(${f(s.lump[2])})`); } else L.setAttribute('display', 'none');
  // the crown, with the worm under it
  const C = CROWN_N13b, lean = 34 * s.bow, home = Math.abs(s.crown - C.x) < 1;
  q('crown').setAttribute('transform', `translate(${f(s.crown)},${f(C.y - (home ? 10 : 2))})`);
  q('worm').innerHTML = wormN13b(s.worm, s.bow);
  q('hat').setAttribute('transform', s.worm > .02 ? `translate(${f(-lean)},${f(-84 * s.worm + lean * .5 - 11 * Math.min(1, s.worm) - s.hop)}) rotate(${f(-34 * s.bow)})` : `translate(0,${f(-s.hop)}) rotate(${f(s.hop ? Math.sin(s.hop) * 4 : 0)})`);
  if (s.worm > .02 && !home) q('soil').removeAttribute('display'); else q('soil').setAttribute('display', 'none');
  let d = '';
  if (s.trail > 30) { d = `M${C.x + 40} ${C.y + 6}`; const n2 = Math.max(1, Math.round((s.trail - 20) / 26)), w = (s.trail - 20) / n2; for (let i = 0; i < n2; i++) d += ` q${f(w / 2)} ${-15 - (i % 2) * 3} ${f(w)} 0`; d += ` q${f(-(s.trail - 20) / 2)} 11 ${f(-(s.trail - 20))} 0Z`; }
  q('trail').setAttribute('d', d);
}
function runN13b(c, secs, at, end, then) {
  const pg = c.pg, t0 = performance.now(), D = pg.digN13b, was = D.n;
  D.busy = true;
  const stop = () => { D.busy = false; D.n = end; poseN13b(pg, restN13b(end), end); then(); };
  if (reduceMotion.matches) return stop();
  const step = () => {
    if (!pg.isConnected) return;
    const t = (performance.now() - t0) / 1000;
    if (t >= secs) return stop();
    poseN13b(pg, at(t), was);
    requestAnimationFrame(step);
  };
  step();
}
function tapDigN13b(c) {
  const D = c.pg.digN13b || (c.pg.digN13b = { n: 0, busy: false }), n = D.n;
  // a tap that comes too soon is kept, and digs the next stretch
  if (D.busy) { if (n < 3) D.more = true; return; }
  const next = () => { if (D.more) { D.more = false; tapDigN13b(c); } };
  if (n === 4) return runN13b(c, 1.2, fillN13b, 0, next);
  const calm = reduceMotion.matches, say = (x, y, text, size, ms) => calm ? 0 : c.later(() => c.pop(x, y, text, size), ms);
  runN13b(c, SECS_N13b[n], t => diggingN13b(n, t), n + 1, next);
  if (n === 0) say(210, 690, 'dig, dig, dig!', 52, 150);
  if (n === 1) { say(440, 690, 'dig, dig!', 52, 150); say(300, 300, 'splat!', 54, 1230); }
  if (n === 2) { say(700, 120, 'diggety-diggety-dig!', 58, 500); say(690, 776, 'shuffle, shuffle…', 42, 2400); say(908, 690, 'hello!', 48, 3900); say(650, 384, 'my crown!', 56, 4250); }
  if (n === 3) { say(850, 700, 'dig, dig!', 52, 150); say(600, 130, 'All the way across!', 72, 1650); }
}
