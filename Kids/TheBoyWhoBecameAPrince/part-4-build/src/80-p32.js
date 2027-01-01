/* ---------- page 32, beside the words: the ribbon you can fold ---------- */

// Small helpers for the last four pages of this part (32, 33, 34 and the end).
// How far along something is that goes from time a to time b: 0 before, 1
// after, with an easy start and stop.
function easeN32(t, a, b) {
  const k = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
}
// Something that goes through several values: [[time, value], …], easing from
// each one to the next.
function alongN32(t, list) {
  let v = list[0][1];
  for (let i = 1; i < list.length; i++) if (t > list[i - 1][0]) v = list[i - 1][1] + (list[i][1] - list[i - 1][1]) * easeN32(t, list[i - 1][0], list[i][0]);
  return v;
}
// Play a scene: draw(t) draws it t milliseconds in, sixty times a second; cues
// is a list of [time, what to do then]. host remembers that it is busy. When
// it is over (or the page has been turned) the last moment is drawn, and then
// done() is called. With reduced motion only the moments in stills are shown.
function playN32(host, c, ms, draw, cues, stills, done) {
  if (host.busyN32) return false;
  host.busyN32 = true;
  const waiting = cues.slice(), here = () => c.pg.isConnected && c.pg.classList.contains('current');
  const say = t => { while (waiting.length && waiting[0][0] <= t) waiting.shift()[1](); };
  const end = () => { draw(ms); host.busyN32 = false; if (done && here()) done(); };
  if (reduceMotion.matches) {
    stills.forEach((t, i) => setTimeout(() => { if (here()) { draw(t); say(t); } }, i * 1400));
    setTimeout(end, stills.length * 1400);
    return true;
  }
  const t0 = performance.now();
  const step = now => {
    const t = Math.max(0, now - t0);
    if (t >= ms || !here()) { end(); return; }
    draw(t);
    say(t);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return true;
}

// How many times must you fold a ribbon as long as a cow before it is as short
// as a mouse? Only five. A big cow is about 2.4 metres long. Folded in half:
// 1.2 metres; 60 centimetres; 30, a good pumpkin; 15; and 7.5, which is a
// house mouse without its tail. Everything is to scale. The still picture
// shows every fold, one under another. Tap it, and the ribbon is folded for
// you, one fold for each tap, filling in the same picture from the top; after
// the fifth it springs open again.
const FOLD_N32 = { x0: 66, W: 300, gy: 286, y: i => 313 + i * 29, h: 18 };
const LONG_N32 = [['one cow:', '2.4 metres'], ['1 fold:', '1.2 metres'], ['2 folds:', '60 cm'], ['3 folds:', '30 cm'], ['4 folds:', '15 cm'], ['5 folds:', '7.5 cm']];
// The ribbon when it has been folded i times, lying on the line at y. half: the
// little dashes that show where the next fold will be.
function ribbonN32(i, y, half = true) {
  const { x0, W, h } = FOLD_N32, w = W / 2 ** i;
  let s = rct(x0, y - h / 2, w, h, '#c0453a', 1.8, SEPIA);
  // the edges of all the layers, at the end where it has been folded
  if (i) s += pth(`M${f(x0 + w - 2.6)} ${y - h / 2 + 2} V${y + h / 2 - 2}`, 'none', 1.8, '#8e2c25');
  if (half) s += ln(x0 + w / 2, y - h / 2 + 1, x0 + w / 2, y + h / 2 - 1, '#f6d9c8', 2, { 'stroke-dasharray': '3 3' });
  return s;
}
function vFoldN32() {
  const { x0, W, gy, y, h } = FOLD_N32, m = W / 2.4, k = W / 173;
  let s = vigSheet('From a Cow to a Mouse in Five Folds', 433, 29) + rct(30, 90, 540, 386, 'transparent', 0, 'none');
  s += ln(44, gy, 556, gy, SEPIA, 2.2);
  s += fineLines(cow(x0 + 95 * k, gy, k), .8);
  s += LONG_N32.map((w, i) => `<g class="longN32 showN32" opacity="${i ? 0 : 1}">${note(492, 146, w[0], 27, 'middle') + note(492, 178, w[1], 27, 'middle')}</g>`).join('');
  s += g(`translate(494,${gy}) scale(.72)`, fineLines(bootsCat('sit', { eyes: 'smug' }), 1.1));
  for (let i = 0; i <= 5; i++) {
    const w = W / 2 ** i, yy = y(i);
    // the half that has been folded over, and the number of folds so far
    s += `<g class="rowN32">${i ? rct(x0 + w, yy - h / 2, w, h, 'rgba(192,69,58,.1)', 1.4, SEPIA, { 'stroke-dasharray': '4 4' }) + note(54, yy + 9, String(i), 25, 'end') : ''}<g class="solidN32">${ribbonN32(i, yy, i < 5)}</g>`;
    if (i === 3) s += `<g class="showN32">${g(`translate(${x0 + W / 4 + 26},${yy + 15})`, pumpkinSmaller4(.3 * m, 1.6))}</g>` + note(194, yy + 9, '3 folds: a pumpkin', 26);
    if (i === 5) s += `<g class="showN32">${g(`translate(${f(x0 + W / 16 + 15)},${yy + 9}) scale(.115)`, mouse())}</g>` + note(194, yy + 9, '5 folds: a mouse', 26);
    s += '</g>';
  }
  // the mouse is too small to see, so here is a glass to see it with
  const gx = 496, gz = 398, R = 50;
  s += pth(`M${gx + 35} ${gz + 37} L${gx + 56} ${gz + 58}`, 'none', 13, SEPIA) + pth(`M${gx + 35} ${gz + 37} L${gx + 56} ${gz + 58}`, 'none', 8, '#8a6038') + circ(gx, gz, R, '#fdf8ea', 9, SEPIA) + circ(gx, gz, R, 'none', 5, '#c9a04b');
  s += `<g class="glassN32"><g class="showN32">${g(`translate(${gx - 6},${gz + 36}) scale(.62)`, fineLines(mouse(), .9))}</g></g>`;
  return `<g data-tap="foldN32" data-px="300" data-py="300">${s}<g class="liveN32"></g></g>`;
}
// Show the picture as it is after n folds. rows: how many rows are filled in.
function foldedN32(el, n, rows = n) {
  el.querySelectorAll('.rowN32').forEach((r, i) => r.setAttribute('opacity', i <= rows ? 1 : 0));
  el.querySelectorAll('.longN32').forEach((r, i) => r.setAttribute('opacity', i === n ? 1 : 0));
}
function tapFoldN32(c) {
  const el = c.el, { x0, W, y, h } = FOLD_N32, live = el.querySelector('.liveN32'), rows = el.querySelectorAll('.rowN32'), glass = el.querySelector('.glassN32');
  if (el.busyN32) return;
  const n = el.foldsN32 || 0;
  clearTimeout(el._backN32);
  // after the fifth fold, it springs open again, all the way back up
  if (n === 5) {
    const ONE = 210;
    playN32(el, c, 5 * ONE + 200, t => {
      const u = Math.min(4.999, t / ONE), i = 5 - Math.floor(u), k = easeN32(u % 1, 0, 1), yy = y(i) + (y(i - 1) - y(i)) * k, w = W / 2 ** i;
      live.innerHTML = t >= 5 * ONE ? '' : rct(x0, yy - h / 2, w * (1 + k), h, '#d65a4b', 1.8, SEPIA) + ln(x0 + w, yy - h / 2, x0 + w, yy + h / 2, '#8e2c25', 1.6);
    }, [[0, () => c.pop(300, 250, 'boinnng!', 52)]], [0], () => { live.innerHTML = ''; el.foldsN32 = 0; foldedN32(el, 0, 5); });
    return;
  }
  // one more fold: the ribbon comes down a line, and its right half swings up
  // and over on to its left half
  const i = n + 1, w = W / 2 ** i, a = y(n), b = y(i), ghost = rows[i], solid = ghost.querySelector('.solidN32');
  const draw = t => {
    if (t >= 780) { live.innerHTML = ''; solid.setAttribute('opacity', 1); return; }
    const yy = a + (b - a) * easeN32(t, 0, 260), th = easeN32(t, 240, 700) * Math.PI, c_ = Math.cos(th), up = Math.sin(th) * h * .55;
    solid.setAttribute('opacity', 0);
    const flap = pth(`M${f(x0 + w)} ${f(yy - h / 2)} L${f(x0 + w + w * c_)} ${f(yy - h / 2 - up)} L${f(x0 + w + w * c_)} ${f(yy + h / 2 + up * .4)} L${f(x0 + w)} ${f(yy + h / 2)}Z`, c_ > 0 ? '#c0453a' : '#cf5648', 1.8, SEPIA);
    live.innerHTML = rct(x0, yy - h / 2, w, h, '#c0453a', 1.8, SEPIA) + flap;
  };
  foldedN32(el, n, i);
  if (!n) el.querySelectorAll('.glassN32').forEach(q => q.setAttribute('opacity', 0));
  playN32(el, c, 780, draw, [
    [420, () => { if (n < 2) c.pop(290, [420, 438][n], ['half!', 'half again!'][n], 40); }]
  ], [780], () => {
    el.foldsN32 = i;
    foldedN32(el, i);
    c.once(el.querySelectorAll('.longN32')[i], 'hopN32', 900);
    const shown = ghost.querySelector('.showN32');
    if (shown) c.once(shown, 'hopN32', 900);
    if (i === 5) {
      glass.setAttribute('opacity', 1);
      c.once(glass.querySelector('.showN32'), 'hopN32', 900);
      c.pop(496, 330, 'ta-da!', 34, 150);
    }
    // left alone, it opens up again by itself
    el._backN32 = setTimeout(() => {
      if (!c.pg.isConnected || el.busyN32) return;
      if (el.foldsN32 === 5) tapFoldN32(c);
      else { el.foldsN32 = 0; glass.setAttribute('opacity', 1); foldedN32(el, 0, 5); }
    }, i === 5 ? 3200 : 9000);
  });
}
const NOTE_N32 = NOTE_Smaller4.replace(/Beside it, [\s\S]*$/, '') + 'Beside it, a ribbon as long as a cow, folded in half: after three folds it is as long as a pumpkin, and after five, a mouse; tap it to fold it once more each time, with its new length written beside the cow, until it springs open again.';
