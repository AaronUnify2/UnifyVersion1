/* =====================================================================
   PAGE 25 · beside the clock: a long swing is a slow swing
   The same picture as vClock4 in 69-clock.js, but now both pendulums can be
   set going. They are drawn to scale: 25 centimetres takes one second to go
   there and back, and a metre, four times as long, takes two. (Time = 2 pi
   times the square root of length over gravity: 1.00 and 2.01 seconds.)
   Tap, and both are pulled back and let go together. In six seconds the
   short one goes there and back six times and the long one three, so they
   stop together, just where they began.
   ===================================================================== */
const SWING_N25 = { top: 108, rest: 13, long: 276, secs: 6, pull: .5 };
function vSwing_N25() {
  let s = vigSheet('A Long Swing Is a Slow Swing', 427, 34);
  const { top, long: L, rest } = SWING_N25, A = rest * Math.PI / 180;
  s += timber(70, top - 14, 460, 16);
  const one = (name, px, len, r) => {
    const R = len + r + 13, p = a => [px + Math.sin(a) * R, top + Math.cos(a) * R], [cx, cy] = p(-A), [ex, ey] = p(A), ax = px - Math.sin(A) * len, ay = top + Math.cos(A) * len;
    // where it swings to, faint, and the path of it
    let d = ln(px, top, ax, ay, SEPIA, 2, { opacity: .5, 'stroke-dasharray': '6 6' }) + circ(ax, ay, r, '#f0dca8', 2, SEPIA, { opacity: .75 });
    d += pth(`M${f(cx)} ${f(cy)} A${R} ${R} 0 0 0 ${f(ex)} ${f(ey)}`, 'none', 3, SEPIA) + arrowHead(cx, cy, Math.PI + A * .4, 13, 3) + arrowHead(ex, ey, -A * .4, 13, 3);
    // the pendulum itself, hanging from its peg at 0,0
    return d + g(`translate(${px},${top})`, `<g class="${name}N25" transform="rotate(${-rest})">${ln(0, 0, 0, len, INK, 7) + ln(0, 0, 0, len, '#d9b25a', 3.4) + circ(0, len, r, GOLD, 2.6) + hatchFill(halfDisc(0, len, r), 'hatch', .4)}</g>`) + circ(px, top, 6, '#6d777e', 2);
  };
  s += rct(50, 84, 500, 346, 'transparent', 0, 'none') + one('short', 170, L / 4, 17) + one('long', 380, L, 24);
  s += note(170, 254, '1 second', 34, 'middle') + note(170, 284, 'there and back', 25, 'middle');
  s += note(176, 366, '2 seconds', 34, 'middle') + note(176, 396, 'there and back', 25, 'middle');
  // how long each one is, from its peg to the middle of its weight
  const long = (x, len, t, tx) => pth(`M${x - 8} ${top} h16 M${x} ${top} V${top + len} M${x - 8} ${top + len} h16`, 'none', 2, SEPIA) + note(tx, top + len / 2 + 9, t, 26, 'start');
  s += long(226, L / 4, '25 cm', 236) + long(480, L, '1 metre', 490);
  return `<g data-tap="swingN25">${s}</g>` + note(300, 462, 'Clock too slow? Slide its weight up a little.', 26, 'middle');
}
// t seconds since the tap: pulled a little further back, then let go.
function swingAt_N25(el, t) {
  const { rest, pull, secs } = SWING_N25, far = rest + 2 * ease_N24(t, 0, pull * .8) - 2 * ease_N24(t, pull, pull + secs), u = Math.max(0, t - pull);
  for (const [name, each] of [['short', 1], ['long', 2]]) el.querySelector(`.${name}N25`).setAttribute('transform', `rotate(${(-far * Math.cos(2 * Math.PI * u / each)).toFixed(2)})`);
}
function tapSwing_N25(c) {
  const el = c.el, { pull, secs } = SWING_N25;
  if (el.playing_N24) return;
  if (reduceMotion.matches) { c.pop(96, 206, 'tick', 26); c.pop(531, 336, 'TOCK…', 24); return; }
  play_N24(el, pull + secs, t => swingAt_N25(el, t), () => el.querySelectorAll('.shortN25, .longN25').forEach(q => q.setAttribute('transform', `rotate(${-SWING_N25.rest})`)));
  // each says its word at the far end of every swing, and the words don't last
  const say = (x, y, w, size, at, ms) => quick_N24(c, x, y, w, size, at, ms);
  for (let i = 0; i < secs * 2; i++) say(i % 2 ? 268 : 98, i % 2 ? 216 : 210, i % 2 ? 'tock' : 'tick', 25, pull + .5 * (i + 1) - .06, 460);
  for (let i = 0; i < secs; i++) say(531, 336, i % 2 ? 'TOCK…' : 'TICK…', 24, pull + (i + 1) - .06, 900);
}
const NOTE_N25 = NOTE_Clock4.replace(/ Beside it, .*$/, ' Beside it, a long swing is a slow swing: two pendulums drawn to scale, one 25 centimetres long that goes there and back in one second, and one a metre long that takes two. Tap them and both are pulled back and let go together, and the short one goes tick, tock, tick, tock while the long one is still on its first slow TICK… TOCK…, and they stop where they began.');
