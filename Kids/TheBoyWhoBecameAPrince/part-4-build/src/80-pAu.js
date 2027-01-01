/* =====================================================================
   THE AUTUMN PAGE · the log that fell off the cart
   ===================================================================== */

// One log as logCart() draws them, its cut end at 0,0.
function oneLogNA(r) {
  return rct(-r * .2, -r, 46, r * 2, '#9a6a3a', 1.6, INK) + circ(0, 0, r, '#e3c08a', 1.8, INK) + circ(0, 0, r * .55, 'none', 1, '#a87a42') + circ(0, 0, r * .2, '#a87a42', 0, 'none');
}
// The log cart, going left, standing on the slope of the road (which is the
// level here): the same as logCart(), but its ox, its wheels and its topmost
// log can each move by themselves.
const LOG_HOME_NA = [-2, -120];
function runawayCartNA() {
  let s = `<g class="oxNA">${ln(70, -40, 120, -42, '#6b4a2e', 5)}${g('translate(150,0)', ox())}</g>`;
  s += rct(-80, -58, 160, 14, '#8a6038', 2, INK);
  for (const [x, y, r] of [[-56, -72, 14], [-26, -72, 14], [4, -72, 14], [34, -72, 14], [-40, -96, 13], [-12, -96, 13], [16, -96, 13], [-26, -118, 12]]) s += g(`translate(${x},${y})`, oneLogNA(r));
  s += ln(-70, -58, -74, -124, '#6b4a2e', 4) + ln(70, -58, 66, -124, '#6b4a2e', 4);
  for (const x of [-46, 46]) s += g(`translate(${x},-20)`, `<g class="spinNA">${spokedWheel(22, 8)}</g>`);
  return `<g class="cartNA">${ell(-30, 2, 170, 10, 'rgba(60,45,20,.25)', 0, 'none')}<g class="joltNA">${g('scale(-1.02,1.02)', s)}</g></g>` +
    `<g class="logShadowNA" opacity="0" transform="translate(124,2)">${ell(-14, 0, 34, 6, 'rgba(60,45,20,.3)', 0, 'none')}</g>` +
    `<g class="logNA" transform="translate(${LOG_HOME_NA})">${g('scale(-1.02,1.02)', oneLogNA(12))}</g>`;
}
// Tap the cart: it creaks, and off it goes, down the hill. It hits a bump, and
// its top log bounces off behind. It stops (moo?) and rolls all the way
// back for it, and the log hops up on top again.
function tapCartNA(c) {
  const el = c.el;
  if (el.busyNA) return;
  el.busyNA = true;
  const cart = el.querySelector('.cartNA'), jolt = el.querySelector('.joltNA'), beast = el.querySelector('.oxNA'), log = el.querySelector('.logNA'), shade = el.querySelector('.logShadowNA'), wheels = el.querySelectorAll('.spinNA');
  const BUMP = 780, FLOOR = -13;
  // how far the cart has gone
  const at = t => t < 300 ? 5 * Math.sin(t / 300 * Math.PI) : t < 1350 ? -95 * ((t - 300) / 1050) ** 2 : t < 1800 ? -95 - 32 * (1 - (1 - (t - 1350) / 450) ** 2.6) : -127 * (1 - slideN00(t, 2450, 4000));
  // an arc from one place to another, as high as 'up' in the middle
  const arc = (t, a, b, [x0, y0], [x1, y1], up) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - 4 * up * u * (1 - u)]; };
  c.pop(640, 480, 'creeeak…', 36);
  c.pop(740, 560, 'bonk!', 32, 1330);
  c.pop(330, 560, 'moo?', 32, 1900);
  c.pop(700, 490, 'hup!', 34, 4050);
  c.later(() => c.sparks(676, 606, 8, ['#dcc592', '#c9ab72', '#b5a75e'], 50), 1340);
  playN00(c, 5000, t => {
    const x = at(t), trot = t > 300 && t < 1800 || t > 2450 && t < 4000;
    const hit = t > BUMP && t < BUMP + 320 ? Math.sin((t - BUMP) / 320 * Math.PI) : 0;
    const land = t > 4560 && t < 4860 ? Math.sin((t - 4560) / 300 * Math.PI) : 0;
    const brake = t > 1700 && t < 2050 ? Math.sin((t - 1700) / 350 * Math.PI) : 0;
    cart.setAttribute('transform', `translate(${f(x)},0)`);
    jolt.setAttribute('transform', `translate(0,${f(-12 * hit + 3 * land + (trot ? -1.6 * Math.abs(Math.sin(t / 55)) : 0))}) rotate(${f(6 * hit - 3 * brake)})`);
    beast.setAttribute('transform', trot ? `translate(0,${f(-5 * Math.abs(Math.sin(t / 80)))})` : '');
    wheels.forEach(w => w.setAttribute('transform', `rotate(${f(-x / 22.4 * 180 / Math.PI)})`));
    let p, turn = 0;
    const off = [LOG_HOME_NA[0] + at(BUMP), LOG_HOME_NA[1]];
    if (t < BUMP) p = [LOG_HOME_NA[0] + x, LOG_HOME_NA[1]];
    else if (t < 1340) p = arc(t, BUMP, 1340, off, [80, FLOOR], 70);
    else if (t < 1660) p = arc(t, 1340, 1660, [80, FLOOR], [112, FLOOR], 30);
    else if (t < 1840) p = arc(t, 1660, 1840, [112, FLOOR], [124, FLOOR], 8);
    else if (t < 4060) p = [124, FLOOR - (t > 2450 && t < 3800 ? 1.5 * Math.abs(Math.sin(t / 60)) : 0)];
    else if (t < 4560) p = arc(t, 4060, 4560, [124, FLOOR], LOG_HOME_NA, 80);
    else p = [LOG_HOME_NA[0], LOG_HOME_NA[1] + 3 * land];
    turn = t < 4060 ? 360 * Math.max(0, Math.min(1, (t - BUMP) / 1060)) : 360 * (1 - Math.min(1, (t - 4060) / 500));
    log.setAttribute('transform', `translate(${f(p[0])},${f(p[1])}) rotate(${f(turn % 360)})`);
    shade.setAttribute('opacity', t > 1340 && t < 4100 ? 1 : 0);
  }, 2100, () => { el.busyNA = false; });
}
