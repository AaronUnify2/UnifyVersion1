/* =====================================================================
   BACK IN THE CARRIAGE AT DUSK: pages 41 and 42
   The sun has just gone down. The same carriage as on page 2, lit now by
   its lamp, with the evening deep blue in the windows.
   ===================================================================== */

// The sky just after sundown, for a window from y0 to y1: deep blue at the
// top, and an orange glow still along the bottom.
function p5DuskSky(id, y0, y1) {
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#27305c"/><stop offset=".48" stop-color="#4c4f86"/><stop offset=".74" stop-color="#a46e8e"/><stop offset=".9" stop-color="#ec955e"/><stop offset="1" stop-color="#ffc27a"/></linearGradient>`;
}
// A star, small and bright.
function p5Star(x, y, r) {
  return circ(x, y, r * 2.6, '#fff6cf', 0, 'none', { opacity: .18 }) + star4(x, y, r, '#fff6cf', { stroke: '#c9a44a', 'stroke-width': .8 });
}
// The lamp hung from the roof, lit; brighter now it is dark outside.
function p5Lamp() {
  return circ(764, 258, 150, 'url(#glowWarm)', 0, 'none', { opacity: .9 }) + circ(764, 258, 70, 'url(#glowWarm)', 0, 'none') +
    ln(764, 168, 764, 226, '#d9a844', 4) + pth('M744 238 L764 222 L784 238Z', '#d9a844', 2.4) + rct(747, 238, 34, 42, '#ffe7a6', 2.4, INK, { rx: 4 }) +
    pth('M764 274 C754 264 759 254 764 245 C769 254 774 264 764 274Z', '#ff9d2e', 1.4, '#d9681a') + pth('M764 270 C760 265 762 259 764 255 C766 259 768 265 764 270Z', '#fff2b0', 0, 'none') + rct(743, 280, 42, 8, '#d9a844', 2.2);
}
// The carriage at dusk, everything behind the people: the walls, the two
// windows with the evening outside, the seats, and the corners going dark
// round the lamp's light.
function p5DuskCoach() {
  let s = coachInside4();
  // through the middle window, the fields gone dark, and the first star
  const fields = p5DuskSky('skyDusk5', 196, 420) + rct(360, 190, 170, 230, 'url(#skyDusk5)', 0, 'none') + p5Star(472, 246, 7) + circ(412, 222, 1.6, '#fff6cf', 0, 'none') +
    pth('M360 360 C400 350 460 358 530 346 L530 430 L360 430Z', '#5a4f72', 1.6, '#3c3452') + pth('M360 378 C420 370 470 376 530 368 L530 430 L360 430Z', '#5b4636', 2, '#3a2b20') +
    [[388, 402, 8], [430, 396, 6], [470, 406, 9], [504, 394, 6]].map(([x, y, w]) => stump(x, y, w)).join('') + rct(360, 340, 170, 90, 'rgba(36,30,70,.45)', 0, 'none');
  s += coachWindow4(372, 206, 142, 204, fields, .7);
  // through the far one, the mountain dark against the last of the light
  const mount = p5DuskSky('skyDusk5b', 196, 420) + rct(930, 190, 190, 230, 'url(#skyDusk5b)', 0, 'none') + p5Star(1066, 226, 5) + circ(972, 244, 1.5, '#fff6cf', 0, 'none') +
    bareMountain(1024, 426, 300, 196) + rct(930, 190, 190, 240, 'rgba(40,34,84,.42)', 0, 'none');
  s += coachWindow4(946, 206, 156, 204, mount, .5);
  // the seats
  s += velvetSeat4(84, 372, 560, 424, 724) + velvetSeat4(486, 1130, 560, 424, 724);
  // the dark gathering in the corners
  s += '<radialGradient id="dusk5" gradientUnits="userSpaceOnUse" cx="764" cy="300" r="760"><stop offset="0" stop-color="#1c1638" stop-opacity="0"/><stop offset=".3" stop-color="#1c1638" stop-opacity=".06"/><stop offset="1" stop-color="#1c1638" stop-opacity=".42"/></radialGradient>';
  return s + rct(-10, -10, 1220, 820, 'url(#dusk5)', 0, 'none');
}
// The princess and the prince on their seat, as on page 2 (xs: where each
// sits), the princess with her hair down. Faces: theirs, and o.alt, a second
// face for her that a tap shows.
function p5Princess(x, face, alt) {
  const fy = 762, pr = royalSeated(PRINCESS, { arms: 'lap', face, alt });
  return ell(x, fy + 2, 130, 11, 'rgba(20,8,24,.4)', 0, 'none') + g(`translate(${x},${fy}) scale(1.84)`, fineLines(longHair4(PRINCESS, -202) + pr, .74));
}

/* ---------- page 41 ---------- */

// A hand held up, counting, palm towards us, with n fingers up (1 to 3):
// the first finger, then the middle one, then the third, the rest curled
// over with the thumb holding them down. Drawn a little larger than life so
// the fingers can be counted, with the wrist at (0,0).
function p5CountHand(n, skin) {
  let s = '';
  const fingers = [[-5.2, -10, -9, 15], [-.6, -11, -2, 17], [4, -10.4, 6, 15.5], [8, -8.6, 13, 12]];
  fingers.forEach(([x, y, tilt, len], i) => {
    if (i >= n) return;
    s += g(`translate(${x},${y}) rotate(${tilt})`, rct(-2.7, -len, 5.4, len + 4, skin, 1.7, INK, { rx: 2.7 }) + pth(`M-1.6 ${f(-len * .45)} h3.2`, 'none', .9, 'rgba(120,60,30,.5)'));
  });
  // the palm, and the fingers curled down over it
  s += pth('M-9 -8 C-10 -1 -9 6 -6 9 Q0 12 6 9 C10 5 11 -2 10.5 -8 Q1 -13 -9 -8Z', skin, 1.8);
  for (let i = n; i < 4; i++) { const [x, y] = fingers[i]; s += ell(x, y + 2.4, 2.9, 3.2, skin, 1.5); }
  // the thumb, folded across
  return s + pth('M-9.5 1 C-8 -4 -3 -5 2.5 -3 C4 -2.4 3.6 .4 2 .6 C-2 .4 -5 2.6 -7 4.4Z', skin, 1.5);
}

/* ---------- page 42 ---------- */

// A plain gold coin, as the woodcutters were paid in. Centre (x, y).
function p5GoldCoin(x, y, r) {
  return circ(x, y, r, GOLD, 1.8, SEPIA) + circ(x, y, r * .72, 'none', 1.2, '#a87b22') + pth(`M${f(x - r * .3)} ${f(y - r * .44)} Q${f(x - r * .56)} ${f(y - r * .1)} ${f(x - r * .4)} ${f(y + r * .3)}`, 'none', 1.4, '#fff3c4');
}
// A thought cloud from x0 to x1 and y0 to y1: n bumps, evenly spaced round
// a rounded oblong a little inside those edges, each bulging out.
function p5Cloud(x0, y0, x1, y1, n = 24) {
  const inset = 18, R = (y1 - y0) / 2 - inset, L = (x1 - x0) - 2 * inset - 2 * R, cy = (y0 + y1) / 2, xa = x0 + inset + R, xb = xa + L;
  const P = 2 * L + 2 * Math.PI * R;
  // the point a distance u round the oblong, clockwise from the top left
  const at = u => {
    if (u < L) return [xa + u, cy - R];
    u -= L;
    if (u < Math.PI * R) { const t = u / R - Math.PI / 2; return [xb + R * Math.cos(t), cy + R * Math.sin(t)]; }
    u -= Math.PI * R;
    if (u < L) return [xb - u, cy + R];
    u -= L;
    const t = u / R + Math.PI / 2;
    return [xa + R * Math.cos(t), cy + R * Math.sin(t)];
  };
  const pts = Array.from({ length: n }, (_, i) => at((i + .5) / n * P));
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % n], r = Math.hypot(q[0] - p[0], q[1] - p[1]) * .62;
    d += ` A${f(r)} ${f(r)} 0 0 1 ${f(q[0])} ${f(q[1])}`;
  });
  return pth(d + 'Z', '#fffaee', 3);
}
