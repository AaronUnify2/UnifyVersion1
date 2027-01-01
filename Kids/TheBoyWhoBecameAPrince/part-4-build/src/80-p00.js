/* =====================================================================
   THE COVER · the window that somebody fills up
   Also here: three small helpers for scenes that are played step by step
   (used by the cover, the Autumn page, page 1 and page 9).
   ===================================================================== */

// Plays a scene: calls draw(t) again and again, t being how many
// milliseconds have gone by, until ms; then done(). If the page is turned
// it simply stops. With reduced motion it shows the one moment 'still' for a
// little while, and then the end.
function playN00(c, ms, draw, still, done) {
  const end = () => { draw(ms); if (done) done(); };
  if (reduceMotion.matches) { draw(still); setTimeout(() => { if (c.pg.isConnected) end(); }, 1800); return; }
  const t0 = performance.now();
  const step = now => {
    if (!c.pg.isConnected) return;
    const t = now - t0;
    if (t >= ms) { end(); return; }
    draw(Math.max(0, t));
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// 0 before a, 1 after b, and a smooth slide in between.
function slideN00(t, a, b) {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
// The value at time t of something that goes through a list of [time, value]
// smoothly, stopping for a moment at each.
function throughN00(t, list) {
  if (t <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) if (t < list[i][0]) return list[i - 1][1] + (list[i][1] - list[i - 1][1]) * slideN00(t, list[i - 1][0], list[i][0]);
  return list[list.length - 1][1];
}

/* ---------- Boots, running, with his own two boots on ---------- */
// The same as bootsDash(), but with boots on his back feet only, as he wears
// them everywhere else: his front paws are bare and white.
function bootsDashN00() {
  return bootsDash().replace(/<ellipse cx="(-?\d+)" cy="(-?\d+)" rx="10" ry="7" fill="#3a2a1e"[^>]*>/g, (m, x, y) => (+x < 0 ? ell(+x, +y, 11, 7.5, '#7a4a22', 2) : ell(+x, +y, 9.5, 7, CAT.white, 2) + pth(`M${+x + 3} ${+y - 3} h5 M${+x + 3} ${+y + 1.5} h5`, 'none', 1.2)));
}

/* ---------- the shape in the window ---------- */
// The same outline twice: a thin man's head and shoulders (his hat, his nose
// and his moustache are to the left), and somebody very much bigger, who only
// just fits in the window. Number for number the same, so that one can swell
// into the other. The sill at y = 0.
const THIN_N00 = 'M-25 1 C-24 -13 -13 -17 -7 -18 L-7 -23 C-12 -26 -13 -30 -12 -34 L-19 -30 L-13 -37 L12 -37 C14 -27 11 -24 6 -22 L6 -18 C14 -17 24 -13 25 1Z';
const WIDE_N00 = 'M-40 1 C-40 -14 -30 -17 -14 -15 L-13 -15 C-17 -19 -18 -25 -17 -31 L-16 -33 L-12 -38 L12 -38 C18 -33 19 -20 13 -15 L14 -15 C30 -17 40 -14 40 1Z';
function swellPathN00(u) {
  const b = WIDE_N00.match(/-?[\d.]+/g).map(Number); let i = 0;
  return THIN_N00.replace(/-?[\d.]+/g, a => f(+a + (b[i++] - a) * u));
}
// One long ear, pointing along +x from 0,0.
const EAR_N00 = 'M-3 -4 C3 -9 11 -7 18 -3 C12 3 4 6 -3 5Z';

// The lit window, its middle at 0,0: 62 wide and 60 tall with its frame. A
// candle stands on the sill.
function litWindowN00() {
  const K = '#2a1c2e';
  let s = rct(-31, -30, 62, 60, MANOR.trim, 2.6) + rct(-26, -25, 52, 50, '#ffd978', 0, 'none') + `<g class="darkN00" opacity="0">${rct(-26, -25, 52, 50, '#454a68', 0, 'none')}</g>`;
  const who = [-1, 1].map(k => `<g class="ear${k < 0 ? 'L' : 'R'}N00" transform="translate(0,-27) scale(0)">${pth(EAR_N00, K, 0, 'none')}</g>`).join('') +
    `<g class="curlN00">${pth('M-9 -27 C-15 -24 -21 -25 -23 -30 C-24 -34 -20 -35 -19 -32', 'none', 2.6, K, { 'stroke-linecap': 'round' })}</g>` +
    `<path class="bodyN00" d="${THIN_N00}" fill="${K}"/>` +
    `<g class="hatN00">${pth('M-20 -37 Q-2 -33 19 -37 Q20 -41 12 -41 L10 -55 Q-1 -59 -11 -55 L-13 -41 Q-21 -41 -20 -37Z', K, 0, 'none')}</g>`;
  s += `<clipPath id="winN00"><rect x="-26" y="-25" width="52" height="50"/></clipPath><g clip-path="url(#winN00)">${g('translate(0,26) scale(.84)', who)}</g>`;
  s += g('translate(20,25)', rct(-2, -9, 4, 9, '#fbf3dc', .8) + `<g class="flameN00" transform="translate(0,-9)">${pth('M0 1 C-4 -1 -2 -6 0 -9 C2 -6 4 -1 0 1Z', '#f0862a', .7) + pth('M0 0 C-1.6 -1 -1 -3 0 -5 C1 -3 1.6 -1 0 0Z', '#fff3b0', 0, 'none')}</g><g class="wispN00" opacity="0">${pth('M0 -10 q-4 -5 0 -10 t0 -10', 'none', 1.6, '#e8e4ee')}</g>`);
  return s + rct(-26, -25, 52, 50, 'none', 2);
}
// The cover's window, its middle at (x, y), with its glow, ready to be tapped.
function coverWindowN00(x, y) {
  return `<g data-tap="windowN00" data-px="${x}" data-py="330"><g class="glowN00">${circ(x, y, 92, 'url(#glowWarm)', 0, 'none')}</g>${rct(x - 80, y - 88, 160, 150, 'transparent', 0, 'none')}${g(`translate(${x},${y})`, `<g class="zoomN00">${litWindowN00()}</g>`)}</g>`;
}
// Tap the window: it comes up close, so that everyone can see. The shape in
// it swells up, bigger and bigger, until it fills the window; out pop two
// long ears; they flap, and blow out the candle. Dark! The window goes back to
// its place, and somebody lights the candle again. His hat never grows at all.
function tapWindowN00(c) {
  const el = c.el;
  if (el.busyN00) return;
  el.busyN00 = true;
  const q = k => el.querySelector('.' + k + 'N00');
  const zoom = q('zoom'), body = q('body'), hat = q('hat'), curl = q('curl'), eL = q('earL'), eR = q('earR'), flame = q('flame'), wisp = q('wisp'), dark = q('dark'), glow = q('glow');
  c.pop(704, 292, 'heh, heh…', 34);
  c.pop(560, 400, 'poing!', 34, 2150);
  c.pop(852, 430, 'poing!', 34, 2500);
  c.pop(824, 300, 'pfff!', 38, 3650);
  c.pop(704, 292, 'oops…', 36, 4300);
  const draw = t => {
    const back = t >= 4700;  // he is his old self again, while it is dark
    const z = 1 + 2.3 * (slideN00(t, 0, 450) - slideN00(t, 4750, 5250));
    // three big puffs, each one a little too much and back
    const u = back ? 0 : throughN00(t, [[500, 0], [720, .4], [860, .3], [1050, .3], [1270, .74], [1400, .62], [1600, .62], [1830, 1.08], [1980, 1]]);
    const flap = back ? 0 : 34 * Math.sin((t - 2850) / 950 * Math.PI * 6) * slideN00(t, 2800, 2900) * (1 - slideN00(t, 3650, 3850));
    const ear = (a, k) => back ? 0 : throughN00(t, [[a, 0], [a + 170, 1.25], [a + 290, .92], [a + 380, 1]]) * k;
    const out = t >= 3680 && t < 5500;
    zoom.setAttribute('transform', `scale(${z})`);
    body.setAttribute('d', swellPathN00(u));
    hat.setAttribute('transform', `translate(0,${f(-u * 1)}) rotate(${f(back ? 0 : 7 * Math.sin(t / 90) * slideN00(t, 500, 700) * (1 - slideN00(t, 1900, 2200)) + flap * .12)} 0 -38)`);
    curl.setAttribute('opacity', Math.max(0, 1 - u * 2.4));
    eL.setAttribute('transform', `translate(-15,-27) rotate(${f(flap)}) scale(${-ear(2150, 1)},${ear(2150, 1)})`);
    eR.setAttribute('transform', `translate(15,-27) rotate(${f(-flap)}) scale(${ear(2500, 1)},${ear(2500, 1)})`);
    const lean = -48 * slideN00(t, 2900, 3150) + 90 * slideN00(t, 3150, 3400) - 110 * slideN00(t, 3420, 3660);
    flame.setAttribute('transform', `translate(0,-9) rotate(${f(out || t > 5400 ? 0 : lean)}) scale(${out ? 0 : t >= 5500 ? throughN00(t, [[5500, .2], [5680, 1.4], [5850, 1]]) : 1})`);
    wisp.setAttribute('opacity', t > 3700 ? f((1 - slideN00(t, 4000, 4700)) * 10) / 10 : 0);
    wisp.setAttribute('transform', `translate(0,${f(-8 * slideN00(t, 3700, 4700))})`);
    dark.setAttribute('opacity', out ? 1 : 0);
    glow.setAttribute('opacity', out ? 0 : 1);
  };
  playN00(c, 6000, draw, 2900, () => { el.busyN00 = false; });
}
