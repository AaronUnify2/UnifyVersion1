/* =====================================================================
   PART SEVEN: THE SEASON PAGE, "YEARS LATER"
   An autumn afternoon some years on: the mountain behind the manor at its
   young stage (trees as tall as a house, rowans red and birches gold among
   the firs, the top meadow open), the new lord's flag flying and smoke
   from the chimney. On the track, the incline runs itself now: a cart of
   timber coming down pulls the empty cart up.
   ===================================================================== */

// The mountain, and where the house stands below it.
const P7_MTN_YL = { cx: 640, by: 610, w: 1300 };
const P7_HOUSE_YL = { x: 300, y: 700, k: .5 };
// Where the carts start (t up the track: 0 the foot, 1 the top), and how
// far each goes when the track is tapped: the full one comes down, the
// empty one goes up, and they pass halfway.
const P7_CARTS_YL = { full: .9, empty: .06, to: .5 };

// One of the far track's carts, in the mountain's own units: t up the
// track, side 0 (the left track) or 1, load 'timber' or none.
function farCart7(t, side, load) {
  const [cx, cy] = trackAt6(t, side ? .53 : -.53), w = trackHw6(t) * .42;
  let s = '';
  if (load === 'timber') for (const [dy, dx] of [[-.95, -.1], [-1.35, .12], [-1.75, 0]]) s += rct(cx - w * 1.15 + dx * w, cy + dy * w - w * .3, w * 2.3, w * .44, '#9a6a3a', .8, INK, { rx: w * .2 }) + ell(cx + w * 1.15 + dx * w, cy + dy * w - w * .08, w * .16, w * .22, '#e0b878', .6, INK);
  return s + rct(cx - w, cy - w * .85, w * 2, w, '#8a6038', 1, INK) + ln(cx - w, cy - w * .4, cx + w, cy - w * .4, '#5a3a1e', .8);
}
// The far track with its carts free to move: the track and its head as
// Part Six draws them, without their carts, then the two carts, each in a
// group that slides along the track when tapped.
function trackRolling7() {
  const C = P7_CARTS_YL;
  const track = inclineFar6({ carts: [.02, .02] }).replace(/<rect[^>]*fill="#8a6038"[^>]*\/>/g, '').replace(/<line[^>]*stroke="#5a3a1e" stroke-width="0\.8"[^>]*\/>/g, '');
  const move = (t0, side) => { const a = trackAt6(t0, side ? .53 : -.53), b = trackAt6(C.to, side ? .53 : -.53); return `--dx:${f(b[0] - a[0])}px;--dy:${f(b[1] - a[1])}px`; };
  return track + `<g class="cartYL" style="${move(C.full, 0)}">${farCart7(C.full, 0, 'timber')}</g><g class="cartYL" style="${move(C.empty, 1)}">${farCart7(C.empty, 1)}</g>`;
}

// A garden wall of the house's stone, with a coping along its top.
function gardenWall7(x0, x1, gy) {
  return rct(x0, gy - 46, x1 - x0, 48, '#cbb48a', 2.6) + rct(x0, gy - 46, x1 - x0, 48, 'url(#ashlar)', 0, 'none', { opacity: .5 }) + rct(x0 - 4, gy - 56, x1 - x0 + 8, 12, '#dccaa0', 2.4);
}

// "Years Later": the manor at the foot of the mountain on an autumn
// afternoon. Tap the track: the full cart rolls down and the empty one
// up, "rumble…", they pass halfway, and roll back.
function p7YearsLater() {
  const M = P7_MTN_YL, H = P7_HOUSE_YL, k = M.w / MTN6.W;
  let s = rct(-10, -10, 1220, 820, 'url(#skyDay)', 0, 'none') + cloud(180, 110, 120) + cloud(1020, 80, 140);
  // the mountain, its young wood in autumn colours, and the track on it
  s += mountain6('young', { season: 'autumn', cx: M.cx, by: M.by, w: M.w, noTrack: true });
  const [tx, ty] = mtnAt6(M, trackAt6(.5, 0));
  s += `<g data-tap="rumbleYL" data-px="${f(tx)}" data-py="${f(ty - 40)}">${g(`translate(${M.cx},${M.by}) scale(${f(k * 1000) / 1000})`, rct(-60, -180, 120, 190, 'transparent', 0, 'none') + trackRolling7())}</g>`;
  // the valley floor, and two trees in their autumn colours
  s += pth('M-10 600 C300 586 700 604 1210 590 L1210 810 L-10 810Z', '#9cb35e', 2.4, '#6e7a3a');
  s += leafyTree(1080, 690, 330, 31, 'autumn') + leafyTree(70, 700, 300, 32, 'autumn');
  // the house, its flag flying and smoke curling up from the long room
  s += g(`translate(${H.x},${H.y}) scale(${H.k})`, fineLines(manorHouse({}) + lordFlag7(), .5));
  const [px, py] = MANOR_POTS7.right, sx = H.x + px * H.k, sy = H.y + py * H.k;
  s += pth(`M${f(sx)} ${f(sy)} C${f(sx - 10)} ${f(sy - 24)} ${f(sx + 16)} ${f(sy - 36)} ${f(sx + 8)} ${f(sy - 58)} C${f(sx)} ${f(sy - 80)} ${f(sx + 28)} ${f(sy - 94)} ${f(sx + 22)} ${f(sy - 118)}`, 'none', 10, 'rgba(240,240,240,.5)');
  for (let i = 0; i < 4; i++) s += circ(sx, sy - 2, 10, 'rgba(245,245,245,.85)', 0, 'none', { class: 'puff', style: `animation-delay:${i * 1.75}s` });
  // the lane past the house, and the garden wall in front, with a few
  // fallen leaves along it
  s += pth('M-10 740 C300 724 700 736 1210 718 L1210 760 C700 776 300 766 -10 780Z', '#dccaa0', 2.2);
  s += gardenWall7(-10, 1210, 808);
  const q = rng(7201);
  for (let i = 0; i < 26; i++) { const x = q() * 1200, y = 730 + q() * 30; s += ell(x, y, 4, 2.4, ['#e0c048', '#c8762e', '#b5502a'][i % 3], .8, SEPIA, { transform: `rotate(${f(q() * 180)} ${f(x)} ${f(y)})` }); }
  return s;
}
function tapRumbleYL(c) {
  if (c.el.classList.contains('rollingYL')) return;
  c.once(c.el, 'rollingYL', 3600);
  c.pop(Number(c.el.dataset.px) + 110, Number(c.el.dataset.py), 'rumble…', 32, 200);
}
