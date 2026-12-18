/* =====================================================================
   REVIEW SHEETS (dev only, never in the book): Part Six's mountain.
     node build.mjs --dev
     node tools/draw.mjs m.png 2400x2440 "devMountain6()"   (with the flip strip)
     node tools/draw.mjs f.png 2400x420 "devFlip6()"
     node tools/draw.mjs w.png 1200x800 "devWide6('flowers')"
   ===================================================================== */

const STAGES6 = ['bare', 'track', 'hay', 'fuzz', 'flowers', 'saplings', 'young', 'forest'];

// A wide view, as a page might show it: the sky, the mountain on the one
// camera, and the valley in front.
function devWide6(stage, o = {}) {
  const night = o.light === 'night', dusk = o.light === 'dusk', rain = o.light === 'rain';
  let s = rct(-10, -10, 1220, 820, night ? '#1d2650' : dusk ? 'url(#skyDusk)' : rain ? '#a9b3c0' : 'url(#skyDay)', 0, 'none');
  if (!night && !rain) s += dusk ? shade6(cloud(200, 120, 120) + cloud(1010, 96, 96), '#c27a6a', .45, .9) : cloud(200, 120, 120) + cloud(1010, 96, 96);
  s += mountain6(stage, Object.assign({ cx: 600, by: 600, w: 1000 }, o));
  const fields = o.season === 'winter' ? ['#e8eef6', '#a8b4c8'] : o.season === 'spring' ? ['#b7cf86', '#7d9a52'] : o.season === 'autumn' ? ['#c9c08a', '#948a58'] : ['#a9c878', '#6f9248'];
  let v = pth('M-10 592 C240 580 460 596 700 588 C900 582 1060 594 1210 584 L1210 810 L-10 810Z', fields[0], 2, fields[1]);
  v += pth('M-10 660 C300 640 640 664 1210 640 L1210 810 L-10 810Z', fields[0], 2, fields[1], { opacity: .9 });
  if (night) v = shade6(v, '#1d2650', .5, .62);
  if (dusk) v = shade6(v, '#6a4f86', .32, .82);
  s += v;
  if (rain) {
    let streaks = '';
    const r = rng(6901);
    for (let i = 0; i < 260; i++) { const x = r() * 1240 - 20, y = r() * 800; streaks += `M${f(x)} ${f(y)}l-6 22`; }
    s += rct(-10, -10, 1220, 820, 'rgba(200,210,225,.18)', 0, 'none') + pth(streaks, 'none', 1.4, 'rgba(235,242,250,.75)');
  }
  return s;
}

// The same part of the mountain at every stage, side by side: the cutting
// from its foot to the top meadow, the same crop each time.
function devFlip6() {
  let s = rct(0, 0, 2400, 420, '#f7edd3', 0, 'none');
  STAGES6.forEach((st, i) => {
    const x = 12 + i * 298, y = 12, w = 286, h = 300;
    s += `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="-125 -230 250 262" preserveAspectRatio="xMidYMid slice">${rct(-400, -400, 800, 800, 'url(#skyDay)', 0, 'none')}${mountain6(st, { cx: 0, by: 0, w: 1000 })}${pth('M-400 -6 C-100 -12 100 -2 400 -8 L400 200 L-400 200Z', '#a9c878', 1.4, '#6f9248')}</svg>`;
    s += rct(x, y, w, h, 'none', 2, SEPIA) + note(x + w / 2, y + h + 44, `${i + 1}. ${st}`, 34, 'middle');
  });
  return s;
}

function devMountain6() {
  let s = rct(0, 0, 2400, 2440, '#f7edd3', 0, 'none') + note(1200, 70, 'Part Six: the mountain, one camera, every stage', 56, 'middle');
  const pages = { bare: 'Part Four, Five; page 1', track: 'pages 2, 3', hay: 'pages 4, 5, Spring', fuzz: 'pages 6, 7, 8', flowers: 'Summer, 9, 10, cover', saplings: 'pages 11 to 15, end', young: 'Part Seven', forest: 'Part Seven' };
  STAGES6.forEach((st, i) => {
    const x = 30 + (i % 4) * 594, y = 110 + Math.floor(i / 4) * 470, w = 570, h = 380;
    s += `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 1200 800">${devWide6(st)}</svg>` + rct(x, y, w, h, 'none', 2, SEPIA);
    s += note(x + w / 2, y + h + 42, `${i + 1}. ${st}: ${pages[st]}`, 32, 'middle');
  });
  // the light and the weather
  const vars = [['hay', { light: 'rain', season: 'spring' }, 'hay in the rain (page 5)'], ['saplings', { light: 'dusk' }, 'saplings at dusk (end page)'], ['young', { season: 'autumn' }, 'young wood in autumn (Part Seven)'], ['forest', { season: 'winter', light: 'night' }, 'snowy night (Part Seven, page 8)']];
  vars.forEach(([st, o, label], i) => {
    const x = 30 + i * 594, y = 1060, w = 570, h = 380;
    s += `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 1200 800">${devWide6(st, o)}</svg>` + rct(x, y, w, h, 'none', 2, SEPIA);
    s += note(x + w / 2, y + h + 42, label, 32, 'middle');
  });
  // the slope close up, and the flip strip
  s += note(1200, 1540, 'the slope close up (slope6)', 40, 'middle') + devSlopes6(0, 1570);
  s += note(1200, 2000, 'the same crop at every stage, to flip between', 40, 'middle') + g('translate(0,2020)', devFlip6());
  return s;
}

// The slope close up, at each stage that has its own look.
function devSlopes6(x0 = 0, y0 = 0) {
  let s = '';
  [['hay', {}, 'hay (page 4)'], ['fuzz', {}, 'fuzz (page 7)'], ['flowers', {}, 'flowers (Summer page)'], ['saplings', { season: 'autumn' }, 'saplings, autumn (page 11)']].forEach(([st, o, label], i) => {
    const x = x0 + 30 + i * 594, y = y0, w = 570, h = 340;
    s += `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 600 358">${slope6(st, 600, 358, o)}</svg>` + rct(x, y, w, h, 'none', 2, SEPIA);
    s += note(x + w / 2, y + h + 42, label, 32, 'middle');
  });
  return s;
}

function devTrackTry6(view, o = {}) {
  const L = o.L || 40, P = o.cam ? cam6(...o.cam(drumAt6(L), slopePt6(0, L))) : inclineCam6(view, L);
  return rct(0, 0, 1200, 800, '#cfe3ee', 0, 'none') + inclineHill6(P, L) + inclineModel6(P, L, Object.assign({ full: 'L' }, o));
}
