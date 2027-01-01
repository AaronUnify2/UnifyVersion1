/* =====================================================================
   PAGE 27: THE QUARRY FILLS WITH WATER
   Every tap rains harder, and the water comes up a big step: the forgotten
   barrow floats off (with a frog in charge), then the ladder; a hat blows
   away and lands on a duck; and then it is the Great Lake, with the sky in
   it and a little boat. The lion wakes up thirsty. Three great laps of an
   enormous tongue, and it is a quarry again.
   ===================================================================== */

// The hole: its rim at 270, its floor at 690, three ledges down each side.
const PIT_V27 = [[110, 270], [110, 385], [180, 385], [180, 480], [270, 480], [270, 580], [360, 580], [360, 690], [840, 690], [840, 580], [930, 580], [930, 480], [1020, 480], [1020, 385], [1090, 385], [1090, 270]];
// How high the water is after each tap.
const LEVEL_V27 = [704, 560, 455, 360, 284];

/* ---------- things that float, and those who swim ---------- */

// An empty wheelbarrow, its foot at (0,0), with a frog in it if you like.
function barrowV27() {
  let s = tpLimb('M-98 -72 L70 -40', 8, 'walnut') + tpLimb('M-26 -52 L-32 -2', 9, 'walnut');
  s += `<g class="frogV27" style="opacity:0">${frogV27()}</g>`;
  s += tpShape('M-62 -98 L74 -104 L52 -44 L-34 -40Z', 'walnut1', 'a', 4) + tpLine('M-50 -70 L64 -76', 2.6);
  s += circ(68, -24, 24, TP.walnut[1], 4, TP.ink);
  for (const a of [20, 80, 140]) { const c = Math.cos(a * Math.PI / 180) * 20, d = Math.sin(a * Math.PI / 180) * 20; s += ln(68 - c, -24 - d, 68 + c, -24 + d, TP.ink, 3); }
  return s + circ(68, -24, 5, TP.walnut[0], 2.6, TP.ink);
}
function frogV27() {
  let s = tpShape('M-24 -92 C-32 -122 -14 -138 8 -138 C34 -138 44 -118 36 -92Z', 'sage1', 'a', 3.6) + circ(-6, -140, 9, TP.sage[1], 3, TP.ink) + circ(20, -140, 9, TP.sage[1], 3, TP.ink) + circ(-4, -141, 4, TP.ink, 0, 'none') + circ(22, -141, 4, TP.ink, 0, 'none');
  return s + pth('M-10 -122 Q8 -108 30 -122', 'none', 3, TP.ink);
}
// A ladder 210 long, its middle at (0,0), upright.
function ladderV27() {
  let s = '';
  for (let y = -84; y < 100; y += 34) s += tpLimb(`M-20 ${y} L20 ${y}`, 7, 'weld1');
  return tpLimb('M-20 -105 L-20 105 M20 -105 L20 105', 8, 'weld1') + s;
}
function hatV27() {
  return tpShape('M-22 -4 C-22 -34 22 -34 22 -4Z', 'weld1', 'b', 3.6) + pth('M-22 -9 Q0 -3 22 -9', 'none', 7, TP.madder[0]) + tpShape('M-42 -4 C-20 -12 20 -12 42 -4 C22 7 -22 7 -42 -4Z', 'weld1', 'a', 3.6);
}
// A duck, facing right, the water line at y 0, about 110 long. Its wing is
// a group of its own (class), up when it flies.
function duckV27(cls, drake) {
  let s = tpShape('M-52 -12 C-72 -24 -68 -34 -58 -38 C-44 -30 -20 -46 4 -40 C34 -36 46 -16 34 2 C10 16 -36 14 -52 -12Z', drake ? 'snow1' : 'oat1', 'a', 3.8);
  s += tpShape('M14 -30 C18 -46 14 -58 20 -72 C28 -90 58 -88 60 -66 C60 -48 46 -44 44 -30 C42 -14 20 -14 14 -30Z', drake ? 'sage' : 'walnut1', 'c', 3.8) + (drake ? pth('M17 -36 Q30 -28 44 -36', 'none', 5, TP.snow[0]) : '');
  s += tpShape('M58 -70 C72 -72 86 -66 86 -60 C80 -54 66 -56 58 -58Z', 'weld', 'c', 3.2) + circ(44, -70, 4, TP.ink, 0, 'none') + circ(45.4, -71.4, 1.4, TP.snow[0], 0, 'none');
  return s + `<g class="${cls}WingV27">${tpShape('M-40 -22 C-30 -40 0 -44 16 -26 C6 -6 -24 -4 -40 -22Z', drake ? 'woad1' : 'walnut1', 'b', 3.6) + pth('M-22 -20 q10 8 22 4', 'none', 2.4, TP.ink)}</g>`;
}
// A small boat, its water line at y 0, 230 long, and a man with a net.
function boatV27() {
  const sp = TP_DIGGERS[1];
  let s = g('translate(-22,-6)', tpPerson(sp, { arms: 'give', mouth: 'smile', stride: .5, lean: 6 }));
  let net = pth('M22 -122 C30 -60 50 30 30 62 C60 84 104 76 120 50 C112 0 74 -70 40 -122Z', TP.snow[0], 3.4, TP.ink, { 'fill-opacity': .25 });
  net += pth('M27 -84 L60 -86 M33 -46 L82 -48 M40 -8 L102 -10 M40 30 L118 26 M34 -120 C50 -60 66 20 60 74 M40 -120 C66 -60 94 10 92 72', 'none', 2, TP.inkLight);
  s += net + tpFish(76, 46, 1.1, 'weld') + tpFish(70, 20, .8, 'madder1');
  s += tpShape('M-122 -38 C-96 -28 84 -28 122 -44 C112 4 84 20 60 22 L-68 22 C-98 18 -116 -6 -122 -38Z', 'walnut1', 'a', 4.4) + pth('M-114 -18 C-80 -8 80 -8 114 -22 M-98 2 H98', 'none', 2.6, TP.ink);
  return s;
}

/* ---------- the lion, asleep on the edge ---------- */

// His head side on, as wide as a cottage, his nose over the edge. mane and
// body go off the picture on the right.
function lionV27() {
  let s = tpShape('M1058 84 L1084 40 L1104 72 L1140 30 L1158 70 L1220 44 L1220 330 L1150 300 L1120 322 L1096 284 L1062 296 L1060 250 L1034 240 L1052 200 L1030 170 L1052 140 L1036 108Z', 'tawny', 'b', 4.6);
  s += pth('M1100 110 L1130 84 M1096 150 L1136 130 M1094 190 L1140 180 M1096 226 L1138 232 M1106 262 L1142 276 M1160 110 L1190 92 M1160 160 L1196 156 M1160 210 L1196 218', 'none', 3, TP.walnut[0]);
  const ear = tpShape('M1050 112 C1030 76 1058 46 1086 64 C1104 78 1100 104 1086 118Z', 'weld1', 'c', 4.4) + tpShape('M1060 106 C1048 86 1062 70 1078 78 C1088 88 1084 102 1078 108Z', 'walnut1', 'b', 2.8);
  // the jaw, which drops, and the dark inside of his mouth
  const jaw = pth('M912 236 L1040 246 L1040 268 L924 270Z', TP.walnut[0], 0, 'none') + tpShape('M906 244 L1016 254 C1040 256 1060 248 1074 236 L1092 262 C1060 290 966 294 926 282 C908 276 902 260 906 244Z', 'lime', 'c', 4.4) + pth('M934 284 l-6 14 M948 288 l-3 15 M963 290 l0 14', 'none', 3, TP.ink) + pth('M930 246 l5 -17 l12 18Z', TP.snow[0], 2.6, TP.ink);
  s += `<g class="maw0V27">${pth('M916 232 L1044 240 L1050 262 C1010 268 950 268 920 262Z', TP.walnut[0], 0, 'none')}</g><g class="jawV27">${jaw}</g>`;
  // the tongue comes out between the two (see TONGUE_V27)
  s += g(`translate(${TONGUE_V27[0]},${TONGUE_V27[1]})`, `<g class="tongueV27" style="opacity:0"><g class="lickV27" style="transform:scale(1,.1)">${pth('M-25 0 L-25 100 M25 0 L25 100', 'none', 4.2, TP.ink) + rct(-25, 0, 50, 101, TP.madder[1], 0, 'none') + pth('M0 0 L0 100', 'none', 3, TP.madder[0])}</g><g class="tipV27" style="transform:translate(0px,10px)">${pth('M-25 -2 C-25 26 -36 34 -48 22 C-62 34 -54 64 -24 68 C14 72 28 40 25 -2', TP.madder[1], 4.2, TP.ink) + pth('M0 -2 C2 30 -8 48 -28 48', 'none', 3, TP.madder[0]) + `<g class="lapV27" style="opacity:0">${tpShape('M-60 20 C-56 2 -38 -4 -24 6 C-10 -6 8 2 14 18 C4 40 -46 44 -60 20Z', 'woad1', 'a', 3.4) + circ(-34, 14, 4, TP.snow[0], 0, 'none')}</g>`}</g></g>`);
  // the top of his head: brow, long nose, and the soft cheek with whiskers
  let top = ear + tpShape('M1098 104 C1066 92 1036 98 1012 124 C990 144 952 148 918 156 C890 164 884 186 896 204 C890 220 894 236 908 242 C946 252 1000 252 1030 250 C1070 244 1100 220 1104 180Z', 'weld1', 'a', 4.6);
  top += tpShape('M908 242 C896 222 912 198 946 198 C986 198 1014 218 1014 248 C984 254 940 252 908 242Z', 'lime', 'b', 3.6);
  top += tpShape('M920 155 C890 162 882 184 896 204 C914 204 932 186 936 153Z', 'walnut', 'c', 4) + pth('M904 176 q6 -8 16 -9', 'none', 3, TP.walnut[1]);
  for (const [x, y] of [[944, 216], [962, 222], [946, 232], [972, 236]]) top += circ(x, y, 3.2, TP.walnut[0], 0, 'none');
  top += pth('M966 218 Q1000 196 1040 200 M972 228 Q1010 216 1048 226', 'none', 2.8, TP.ink);
  // his eye, shut and then open
  top += pth('M1000 138 Q1022 118 1050 128', 'none', 8, TP.walnut[0]);
  top += `<g class="eye0V27">${tpLine('M1004 160 Q1024 176 1046 158', 5)}</g>`;
  top += `<g class="eye1V27" style="opacity:0">${tpShape('M1000 166 C1004 142 1036 138 1050 156 C1040 178 1014 180 1000 166Z', 'snow', 'c', 4) + circ(1020, 160, 13, TP.weld[0], 3, TP.ink) + circ(1017, 160, 7, TP.ink, 0, 'none') + circ(1014, 156, 2.8, TP.snow[0], 0, 'none')}</g>`;
  s += top + tpRobin(972, 122, 1, false);
  s = `<g class="lionV27">${s}</g>`;
  // one enormous paw, hanging over the edge
  return s + tpShape('M1220 270 L1112 268 C1062 266 1040 298 1042 338 C1044 372 1104 374 1108 340 C1110 326 1124 322 1220 326Z', 'weld1', 'c', 4.6) + tpLine('M1062 362 L1064 336 M1084 365 L1086 340', 4);
}
// Where his tongue starts.
const TONGUE_V27 = [958, 250];

/* ---------- the picture ---------- */

const MANHAT_V27 = [80, 108];
function pageV27() {
  const hole = 'M' + PIT_V27.map(p => p.join(' ')).join(' L') + 'Z';
  let s = tpGround();
  // for when the sun comes out: a rainbow
  let fine = '';
  ['madder1', 'weld1', 'sage1', 'woad1'].forEach((dye, i) => { const r = 330 - i * 24; fine += pth(`M${560 - r} 400 A${r} ${r} 0 0 1 ${560 + r} 400`, 'none', 24, TP[dye.replace('1', '')][1], { opacity: .8 }); });
  s += `<g class="fineV27" style="opacity:0">${fine}${tpSun(300, 128, 34)}</g>`;
  s += tpHills([[-20, 236], [220, 212], [480, 236], [760, 204], [1000, 226], [1220, 210]], 'sage1', 'a', 0, 2701) + tpTownFar(590, 268, .19);
  // the land, cut through: grass, earth, then rock in layers
  s += pth('M0 270 H1200 V742 H0Z', tpFill('walnut1', 'c'), 0, 'none');
  for (const [y0, y1, dye, k] of [[400, 540, 'oat1', 'a'], [540, 742, 'walnut1', 'b']]) s += pth(`M0 ${y0} C300 ${y0 - 10} 900 ${y0 + 10} 1200 ${y0} L1200 ${y1} L0 ${y1}Z`, tpFill(dye, k), 0, 'none') + tpLine(`M0 ${y0} C300 ${y0 - 10} 900 ${y0 + 10} 1200 ${y0}`, 2.6);
  for (const [x, y, r] of [[40, 340, 13], [66, 448, 17], [126, 540, 15], [40, 600, 19], [150, 660, 22], [250, 640, 14], [290, 712, 18], [480, 716, 14], [700, 722, 17], [900, 660, 19], [980, 560, 15], [1060, 620, 22], [1130, 520, 17], [1160, 680, 18], [960, 716, 13]]) s += ell(x, y, r, r * .62, TP.oat[0], 2.8, TP.ink);
  s += pth('M0 270 H1200 V290 H0Z', tpFill('sage', 'a'), 0, 'none') + tpLine('M0 290 H1200', 2.6) + tpLine('M0 270 H1200', 3.6);
  // the far side of the hole: grey stone, a ledge along the foot of each step
  let back = '';
  for (const [y0, y1, k] of [[270, 385, 'a'], [385, 480, 'b'], [480, 580, 'a'], [580, 690, 'b']]) {
    back += rct(100, y0, 1000, y1 - y0, tpFill('snow1', k), 0, 'none');
    for (let x = 140 + (k === 'a' ? 0 : 60); x < 1100; x += 120) back += pth(`M${x} ${y0 + 4} V${y0 + 46} M${x + 60} ${y0 + 46} V${y1 - 14}`, 'none', 2.4, TP.inkLight, { opacity: .7 });
    back += pth(`M100 ${y0 + 46} H1100`, 'none', 2, TP.inkLight, { opacity: .6 }) + rct(100, y1 - 14, 1000, 14, tpFill('oat', 'a'), 0, 'none') + tpLine(`M100 ${y1 - 14} H1100`, 2.8);
  }
  s += `<clipPath id="pitV27"><path d="${hole}"/></clipPath><clipPath id="rainV27c"><path d="M110 150 H1090 V270 H110Z ${hole}"/></clipPath>` + g('', back, { 'clip-path': 'url(#pitV27)' });
  s += tpLine(hole.replace(/Z$/, ''), 4.6);
  // the rain: three lots of it, each falling behind the clouds
  const r = rng(2727);
  let rain = '';
  for (let n = 0; n < 3; n++) {
    let d = '';
    for (let i = 0; i < 34; i++) { const x = 130 + r() * 800, y = r() * 180; for (let t = -1; t < 4; t++) d += `M${f(x)} ${f(y + t * 180)} l-7 34 `; }
    rain += `<g class="rain${n}V27" style="opacity:0">${g('translate(0,150)', `<g class="fallV27" style="animation-duration:${[.5, .42, .36][n]}s">${pth(d, 'none', 7, TP.ink, { opacity: .5 }) + pth(d, 'none', 4, TP.woad[n % 2], { 'stroke-linecap': 'round' })}</g>`)}</g>`;
  }
  s += g('', rain, { 'clip-path': 'url(#rainV27c)' });
  const cl = (x, y, w, dye, cls) => `<g class="${cls}">${tpCloud(x, y, w, dye)}</g>`;
  s += g('translate(520,120)', `<g class="cloudsV27">${g('translate(-520,-120)', cl(300, 124, 260, 'slate1', 'clAV27') + cl(760, 118, 250, 'slate1', 'clBV27') + cl(530, 136, 340, 'slate', 'clAV27') + cl(660, 156, 220, 'slate1', 'clBV27'))}</g>`);

  // the spring that bubbles at the bottom
  s += ell(600, 690, 62, 9, TP.woad[1], 3.4, TP.ink) + `<g class="bubV27">${circ(584, 674, 6, TP.snow[0], 2.4, TP.ink)}${circ(606, 660, 4.6, TP.snow[0], 2.2, TP.ink)}${circ(622, 676, 5, TP.snow[0], 2.2, TP.ink)}</g>`;

  // a man sitting on the edge with his feet over it
  const M = { sp: TP_DIGGERS[3], k: 1.3 }, G = closeV20(M.sp, M.k), hy = M.sp.H * .27 * M.k;
  const leg = d => tpLimb(d, 15, M.sp.hose), boot = (x, y) => g(`translate(${x},${y})`, tpShape('M-12 -18 L10 -18 C12 -10 30 -12 32 2 L32 5 L-13 5Z', 'walnut', 'c', 3.6));
  let man = leg('M78 258 L128 262 L132 322') + `<g class="kickV27">${boot(132, 336)}</g>`;
  man += g(`translate(76,${f(270 + hy - 6)})`, `<clipPath id="sitV27"><rect x="-90" y="-400" width="260" height="${f(400 - hy + 4)}"/></clipPath>` + g('', G.body, { 'clip-path': 'url(#sitV27)' }) + headsV20(G, 'man', [{ eyes: 'open', mouth: 'smile' }]));
  man += leg('M72 260 L116 266 L118 330') + boot(118, 344) + tpLimb('M84 196 L106 226 L92 254', 13, M.sp.tunic) + circ(92, 258, 9, M.sp.skin, 3.4, TP.ink);
  s += man;

  // the things that float
  const rest = (x, y, a) => `transform:translate(${x}px,${y}px) rotate(${a}deg)`;
  let fl = `<g class="ladV27" style="${rest(806, 586, 11)}">${ladderV27()}</g><g class="barV27" style="${rest(470, 690, 0)}">${barrowV27()}</g>`;
  fl += `<clipPath id="boatV27c"><path d="M-200 -200 H1400 V290 H1088 V900 H-200Z"/></clipPath>` + g('', `<g class="boatV27" style="transform:translate(1330px,284px)">${boatV27()}</g>`, { 'clip-path': 'url(#boatV27c)' });
  fl += `<g class="dkAV27" style="transform:translate(-160px,110px)">${duckV27('dkA', true)}</g><g class="dkBV27" style="transform:translate(-160px,60px)">${duckV27('dkB', false)}</g>`;
  s += `<g class="bobV27">${fl}</g>`;
  // the water: clear at the top and deeper blue below, with light in it
  let wave = '', crest = '';
  for (let x = -140; x <= 1260; x += 70) { wave += `${x === -140 ? 'M' : 'L'}${x} 0 Q${x + 18} -11 ${x + 35} -1 `; crest += `M${x + 6} -3 Q${x + 20} -11 ${x + 32} -3 `; }
  let w = `<g class="waveV27">${pth(wave + 'L1260 460 L-140 460Z', TP.woad[1], 0, 'none', { opacity: .84 }) + tpLine(wave, 4.4) + pth(crest, 'none', 3.4, TP.snow[0], { opacity: .9, transform: 'translate(0,7)' })}</g>`;
  w += pth('M0 96 Q300 84 600 96 T1200 96 V460 H0Z', TP.woad[0], 0, 'none', { opacity: .34 }) + pth('M0 210 Q300 222 600 210 T1200 210 V460 H0Z', TP.woad[0], 0, 'none', { opacity: .42 });
  w += `<g class="gleamV27">${pth('M240 34 h70 M330 34 h22 M640 52 h96 M520 30 h34 M820 30 h54 M420 76 h60 M700 84 h40 M560 112 h80 M300 120 h40', 'none', 4.6, TP.snow[0], { opacity: .75, 'stroke-linecap': 'round' })}</g>`;
  // (when it is a lake, the sky is in it: the sun, the rainbow and a cloud,
  // upside down)
  let sky = g('translate(0,40) scale(1,-.62)', ['madder1', 'weld1', 'sage1', 'woad1'].map((dye, i) => { const q = 330 - i * 24; return pth(`M${560 - q} 20 A${q} ${q} 0 0 1 ${560 + q} 20`, 'none', 24, TP[dye.replace('1', '')][1], { opacity: .55 }); }).join('')) + pth('M262 26 h76 M252 40 h96 M262 54 h78 M274 68 h54 M286 82 h30', 'none', 9, TP.weld[1], { opacity: .85, 'stroke-linecap': 'round' });
  w += `<g class="mirrorV27" style="opacity:0">${sky}</g>`;
  s += g('', `<g class="waterV27" style="transform:translate(0px,${LEVEL_V27[0]}px)">${w}</g>`, { 'clip-path': 'url(#pitV27)' });
  // the fish, who come once there is somewhere to swim
  // (each swims to and fro, turning round before it gets to the rock)
  const swim = (y, k, dye, ms, far, at, x) => g(`translate(600,${y})`, `<g class="swimV27" style="--far:${far}px;--near:${-far}px;animation-duration:${ms}s;animation-delay:${f(-ms * at)}s;transform:translateX(${x}px)">${tpFish(0, 0, k, dye)}</g>`);
  let fish = `<g class="fishAV27" style="opacity:0">${swim(540, 2, 'weld', 13, 255, .3, 60) + swim(612, 2.4, 'madder1', 12, 165, .75, -60) + swim(664, 1.5, 'snow1', 9, 185, .1, 120)}</g>`;
  fish += `<g class="fishBV27" style="opacity:0">${swim(416, 1.7, 'madder', 16, 350, .42, 220) + swim(464, 2.3, 'sage1', 18, 330, .7, -200) + swim(566, 1.6, 'weld1', 10, 190, .9, -140)}</g>`;
  s += g('', `<g class="fishV27">${fish}</g>`, { 'clip-path': 'url(#pitV27)' });
  for (const [n, dye] of [[0, 'weld'], [1, 'madder1'], [2, 'weld1']]) s += `<g class="leap${n}V27" style="opacity:0">${tpFish(0, 0, 2.1, dye)}</g>`;
  // his straw hat, on his head for now
  s += `<g class="bobV27"><g class="hatV27" style="transform:translate(${MANHAT_V27[0]}px,${MANHAT_V27[1]}px) rotate(-6deg)">${g('scale(1)', hatV27())}</g></g>`;
  // reeds round the edge of the finished lake
  let reeds = '';
  for (const [x, h, a] of [[176, 74, -3], [194, 96, 4], [214, 66, 8], [862, 70, -5], [882, 94, 2]]) reeds += g(`translate(${x},300) rotate(${a})`, pth(`M0 0 V${-h}`, 'none', 8, TP.ink) + pth(`M0 0 V${-h}`, 'none', 4, TP.sage[0]) + tpShape(`M-7 ${-h} C-9 ${-h - 34} 9 ${-h - 34} 7 ${-h}Z`, 'walnut', 'c', 3));
  s += `<g class="reedsV27" style="opacity:0;transform:translate(0px,60px)">${reeds}</g>`;
  s += lionV27();
  s += '<g class="napV27">';
  for (const n of [0, 1, 2]) s += g(`translate(${890 - n * 22},${150 - n * 30})`, `<g class="zzzV27" style="animation-delay:${n * .5 - 2}s">${pth('M-10 -10 H10 L-10 12 H10', 'none', 9, '#f7edd3') + pth('M-10 -10 H10 L-10 12 H10', 'none', 4, TP.ink)}</g>`);
  s += '</g>';
  s = `<g data-tap="rainV27">${s}</g>`;
  return s + tpBorder('waves', tpSunAt(13));
}

/* ---------- the taps ---------- */

// Something that the water picks up: at(level) says where it goes when the
// water is that high. keys: [milliseconds, level].
function floatV27(pg, el, keys, at) {
  const list = betweenV20(keys.map(([t, y, e]) => [t, [y], e])).map(([t, [y]]) => [t, at(y)]);
  playV20(pg, el, 'transform', list);
}
const barAtV27 = y => { const top = Math.min(690, y + 44), u = Math.min(1, (690 - top) / 90); return `translate(${f(470 - u * 20 + (690 - top) * .05)}px,${f(top)}px) rotate(${f(-7 * u)}deg)`; };
const ladAtV27 = y => { const u = Math.max(0, Math.min(1, (520 - y) / 60)), c = 586 + (Math.min(586, y + 4) - 586) * u; return `translate(${f(806 - u * 74)}px,${f(c)}px) rotate(${f(11 + 76 * u)}deg)`; };
const DUCKS_V27 = [258, 592];
function waterV27(pg, keys) {
  playV20(pg, pg.querySelector('.waterV27'), 'transform', keys.map(([t, y, e]) => [t, `translate(0px,${y}px)`, e === 'in' ? 'ease-in' : e === 'out' ? 'ease-out' : 'ease-in-out']));
  // (the floating things use the same way of speeding up and slowing down)
  floatV27(pg, pg.querySelector('.barV27'), keys, barAtV27);
  floatV27(pg, pg.querySelector('.ladV27'), keys, ladAtV27);
}
function rainOnV27(c, n) {
  const pg = c.pg, q = k => pg.querySelector(k);
  const wide = m => `scale(${f(1 + m * .07)},${f(1 + m * .12)})`;
  playV20(pg, q('.cloudsV27'), 'transform', [[0, wide(n - 1), 'ease-out'], [200, wide(n + 1), 'ease-in-out'], [420, wide(n)]]);
  for (let i = 0; i < Math.min(3, n); i++) playV20(pg, q(`.rain${i}V27`), 'opacity', [[100, 0], [220, 1], [1350, 1], [1650, 0]]);
  waterV27(pg, [[250, LEVEL_V27[n - 1]], [1400, LEVEL_V27[n]]]);
  c.svg.classList.add('wetV27');
  c.soon(() => c.pop(430, 226, ['', 'pitter patter!', 'splish splash!', 'POUR!', 'WHOOSH!'][n], [0, 62, 72, 90, 100][n]), 150);
}
function splashV27(c, x, y, n = 14) { c.sparks(x, y, n, ['#7da2c5', '#f8f5ec', '#2d5a87'], 120, 4); }
function oneV27(c) {
  rainOnV27(c, 1);
  const q = k => c.pg.querySelector(k);
  // up pops a frog, captain of the wheelbarrow
  playV20(c.pg, q('.frogV27'), 'opacity', [[1000, 0, 'step-end'], [1010, 1], [1011, 1]]);
  playV20(c.pg, q('.frogV27'), 'transform', [[1000, 'translate(0px,60px)', 'ease-out'], [1160, 'translate(0px,-34px)', 'ease-in'], [1300, 'translate(0px,0px)']]);
  c.soon(() => { c.pop(470, 420, 'ribbit!', 52); splashV27(c, 460, 560, 10); }, 1060);
}
function twoV27(c) {
  rainOnV27(c, 2);
  const q = k => c.pg.querySelector(k);
  playV20(c.pg, q('.fishAV27'), 'opacity', [[900, 0], [1300, 1]]);
  c.soon(() => { c.pop(740, 420, 'glug, glug!', 52); splashV27(c, 740, 455, 12); }, 1000);
}
function leapV27(c, n, t, x0, x1, y, high) {
  const el = c.pg.querySelector(`.leap${n}V27`), L = [], way = x1 > x0 ? 1 : -1;
  for (let i = 0; i <= 14; i++) { const u = i / 14; L.push([t + u * 700, `translate(${f(x0 + (x1 - x0) * u)}px,${f(y + 30 - high * 4 * u * (1 - u))}px) scale(${way},1) rotate(${f(-62 + 124 * u)}deg)`]); }
  playV20(c.pg, el, 'transform', L);
  playV20(c.pg, el, 'opacity', [[t - 1, 0, 'step-end'], [t + 30, 1], [t + 660, 1, 'step-end'], [t + 690, 0], [t + 700, 0]]);
  c.soon(() => splashV27(c, x0, y, 9), t);
  c.soon(() => splashV27(c, x1, y, 12), t + 640);
}
function threeV27(c) {
  rainOnV27(c, 3);
  const pg = c.pg, q = k => pg.querySelector(k), y = LEVEL_V27[3], [hx, hy] = MANHAT_V27, hd = DUCKS_V27[1] + 42;
  playV20(pg, q('.fishBV27'), 'opacity', [[1000, 0], [1400, 1]]);
  // two ducks come down out of the rain, feet first
  const land = (name, t, y0, x1) => {
    playV20(pg, q(`.${name}V27`), 'transform', [[t, `translate(-160px,${y0}px) rotate(8deg)`, 'ease-in'], [t + 560, `translate(${x1 - 90}px,${y + 4}px) rotate(-14deg)`, 'ease-out'], [t + 800, `translate(${x1}px,${y + 8}px) rotate(0deg)`]]);
    playV20(pg, q(`.${name}WingV27`), 'transform', [0, 1, 2, 3, 4, 5, 6, 7].map(i => [t + i * 80, i % 2 ? 'scale(1,1.5)' : 'scale(1,-2.4)']).concat([[t + 700, 'scale(1,1)']]));
    c.soon(() => splashV27(c, x1 - 60, y, 16), t + 560);
  };
  land('dkA', 700, 120, DUCKS_V27[0]);
  land('dkB', 950, 60, DUCKS_V27[1]);
  // and off goes his hat
  const fly = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20; fly.push([700 + u * 1300, `translate(${f(hx + (hd - hx) * u)}px,${f(hy + (y - 76 - hy) * u * u - Math.sin(u * Math.PI) * 60 + Math.sin(u * 14) * 10)}px) rotate(${f(-6 + Math.sin(u * 12) * 26 * (1 - u))}deg)`]); }
  playV20(pg, q('.hatV27'), 'transform', fly);
  facesV20(pg, 'man', [[0, 0], [700, 1], [2400, 1]]);
  c.soon(() => c.pop(190, 130, 'my hat!', 54), 760);
  c.soon(() => c.pop(600, 226, 'quack!', 56), 2020);
}
// How everything on the finished lake sits.
function fourV27(c) {
  rainOnV27(c, 4);
  const pg = c.pg, q = k => pg.querySelector(k), a = LEVEL_V27[3], b = LEVEL_V27[4];
  const up = (k, x) => playV20(pg, q(k), 'transform', betweenV20([[250, [a]], [1400, [b]]]).map(([t, [y]]) => [t, `translate(${x}px,${f(y + 8)}px) rotate(0deg)`]));
  up('.dkAV27', DUCKS_V27[0]); up('.dkBV27', DUCKS_V27[1]);
  playV20(pg, q('.hatV27'), 'transform', betweenV20([[250, [a]], [1400, [b]]]).map(([t, [y]]) => [t, `translate(${DUCKS_V27[1] + 42}px,${f(y - 76)}px) rotate(0deg)`]));
  facesV20(pg, 'man', [[0, 1], [1400, 2], [1401, 2]]);
  // the clouds roll away: the sun, a rainbow, and both of them in the water
  for (const [k, x] of [['.clAV27', -620], ['.clBV27', 620]]) pg.querySelectorAll(k).forEach(e => playV20(pg, e, 'transform', [[1500, 'translate(0px,0px)', 'ease-in'], [2200, `translate(${x}px,-20px)`]]));
  playV20(pg, q('.fineV27'), 'opacity', [[1500, 0], [2100, 1]]);
  playV20(pg, q('.mirrorV27'), 'opacity', [[1500, 0], [2200, 1]]);
  playV20(pg, q('.reedsV27'), 'opacity', [[1200, 0, 'step-end'], [1210, 1], [1211, 1]]);
  playV20(pg, q('.reedsV27'), 'transform', [[1200, 'translate(0px,110px)', 'ease-out'], [1600, 'translate(0px,-8px)', 'ease-in-out'], [1750, 'translate(0px,0px)']]);
  playV20(pg, q('.boatV27'), 'transform', [[1500, `translate(1330px,${b}px) rotate(2deg)`, 'ease-out'], [2500, `translate(772px,${b}px) rotate(-3deg)`, 'ease-in-out'], [2800, `translate(782px,${b}px) rotate(0deg)`]]);
  leapV27(c, 0, 1600, 250, 430, b, 150);
  leapV27(c, 1, 1900, 560, 390, b, 190);
  leapV27(c, 2, 2250, 420, 600, b, 130);
  c.soon(() => c.pop(480, 190, 'the Great Lake!', 74), 2300);
}
const LAPS_V27 = [1000, 1560, 2120];
function drinkV27(c) {
  const pg = c.pg, q = k => pg.querySelector(k), L = [LEVEL_V27[4], 420, 570, LEVEL_V27[0]], [hx, hy] = MANHAT_V27, D = DUCKS_V27;
  pickV23(pg, ['eye0V27', 'eye1V27'], [[0, 1], [3150, 0], [3151, 0]]);
  playV20(pg, q('.napV27'), 'opacity', [[0, 0], [3400, 0, 'step-end'], [3900, 1]]);
  c.soon(() => c.pop(800, 140, 'thirsty!', 62), 60);
  // everybody off, quick
  playV20(pg, q('.boatV27'), 'transform', [[120, `translate(782px,${L[0]}px)`, 'ease-in'], [820, `translate(1330px,${L[0]}px)`]]);
  [['dkA', 0], ['dkB', 1]].forEach(([n, i]) => {
    playV20(pg, q(`.${n}V27`), 'transform', [[150 + i * 120, `translate(${D[i]}px,${L[0] + 8}px) rotate(0deg)`, 'ease-in'], [420 + i * 120, `translate(${D[i] + 50}px,${L[0] - 60}px) rotate(-22deg)`], [1000 + i * 120, `translate(${D[i] + 330}px,-120px) rotate(-24deg)`, 'step-end'], [1010 + i * 120, 'translate(-160px,80px)']]);
    playV20(pg, q(`.${n}WingV27`), 'transform', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(j => [150 + j * 90, j % 2 ? 'scale(1,1.5)' : 'scale(1,-2.4)']).concat([[1100, 'scale(1,1)']]));
  });
  c.soon(() => c.pop(430, 190, 'quack! quack!', 54), 260);
  // three great laps
  const jaw = a => `rotate(${a}deg)`, K = [[820, LEVEL_V27[4]]], tongue = [], tip = [], lap = [];
  LAPS_V27.forEach((t, i) => {
    const d0 = L[i] - TONGUE_V27[1] + 6, d1 = Math.min(L[i + 1], 690) - TONGUE_V27[1] - 52;
    for (const [ms, d, e] of [[t - 90, 8, 'ease-in'], [t + 110, d0, 'ease-out'], [t + 250, Math.max(d0, d1), 'ease-in'], [t + 440, 8, 'linear']]) { tongue.push([ms, `scale(1,${f(d / 100)})`, e]); tip.push([ms, `translate(0px,${f(d)}px)`, e]); }
    lap.push([t - 90, 0, 'step-end'], [t + 250, 1, 'step-end'], [t + 430, 0, 'step-end']);
    K.push([t + 110, L[i]], [t + 360, L[i + 1]]);
    c.soon(() => { c.pop([760, 690, 740][i], [400, 500, 600][i], 'SLURP!', [76, 90, 104][i]); splashV27(c, 940, L[i], 16); }, t + 110);
  });
  playV20(pg, q('.lickV27'), 'transform', tongue);
  playV20(pg, q('.tipV27'), 'transform', tip);
  playV20(pg, q('.lapV27'), 'opacity', lap);
  playV20(pg, q('.tongueV27'), 'opacity', [[899, 0, 'step-end'], [900, 1], [2580, 1, 'step-end'], [2590, 0], [2591, 0]]);
  playV20(pg, q('.jawV27'), 'transform', [[700, jaw(0), 'ease-out'], [880, jaw(-19)], [2560, jaw(-19), 'ease-in'], [2680, jaw(0)], [2940, jaw(0), 'ease-out'], [3000, jaw(-14), 'ease-in'], [3120, jaw(0)]]);
  waterV27(pg, K);
  playV20(pg, q('.mirrorV27'), 'opacity', [[820, 1], [1300, 0]]);
  playV20(pg, q('.reedsV27'), 'opacity', [[1100, 1], [1500, 0]]);
  // the fish go down the spring, in a whirl
  for (const k of ['.fishAV27', '.fishBV27']) playV20(pg, q(k), 'opacity', [[1000, 1], [2200, 1], [2400, 0]]);
  playV20(pg, q('.fishV27'), 'transform', [[1000, 'translate(0px,0px) scale(1)', 'ease-in'], [1560, 'translate(190px,300px) scale(.62)', 'ease-in'], [2400, 'translate(570px,660px) scale(.05)', 'step-end'], [2450, 'translate(0px,0px) scale(1)']]);
  playV20(pg, q('.frogV27'), 'transform', [[2300, 'translate(0px,0px)', 'ease-out'], [2480, 'translate(-60px,-90px)', 'ease-in'], [2760, 'translate(-130px,60px)', 'step-end'], [2770, 'translate(0px,0px)']]);
  playV20(pg, q('.frogV27'), 'opacity', [[2300, 1, 'step-end'], [2740, 0], [2741, 0]]);
  // his hat goes down with the water, up on the tongue, and… hic!
  const on = [D[1] + 42, L[0] - 4], tx = TONGUE_V27[0] - 26, hat = (x, y, r = 0) => `translate(${f(x)}px,${f(y)}px) rotate(${f(r)}deg)`;
  const H = [[0, hat(on[0], L[0] - 76)], [200, hat(on[0], L[0] - 76), 'ease-in'], [420, hat(on[0], on[1]), 'linear'], [1110, hat(on[0] + 120, on[1]), 'linear'], [1360, hat(on[0] + 260, L[1] - 4, 8), 'linear'], [1660, hat(tx, L[1] - 4)], [1810, hat(tx, L[1] + 40), 'ease-in'], [2000, hat(tx + 10, 262), 'step-end'], [2950, hat(930, 250)]];
  for (let i = 1; i <= 16; i++) { const u = i / 16; H.push([2950 + u * 620, hat(930 + (hx - 930) * u, 250 + (hy - 250) * u - 4 * u * (1 - u) * 130, -6 - 360 * (1 - u))]); }
  playV20(pg, q('.hatV27'), 'transform', H);
  playV20(pg, q('.hatV27'), 'opacity', [[1990, 1, 'step-end'], [2000, 0], [2950, 0, 'step-end'], [2960, 1]]);
  facesV20(pg, 'man', [[0, 2], [200, 1], [3570, 2], [4100, 0], [4110, 0]]);
  playV20(pg, q('.lionV27'), 'transform', [[2640, 'translate(0px,0px)', 'ease-out'], [2740, 'translate(0px,-10px)', 'ease-in'], [2860, 'translate(0px,0px)'], [2940, 'translate(0px,0px)', 'ease-out'], [3000, 'translate(10px,-16px)', 'ease-in'], [3140, 'translate(0px,0px)']]);
  c.soon(() => c.pop(800, 200, 'GULP!', 110), 2640);
  c.soon(() => c.pop(760, 330, 'hic!', 76), 2960);
  // and the clouds come back, in case
  for (const [k, x] of [['.clAV27', -620], ['.clBV27', 620]]) pg.querySelectorAll(k).forEach(e => playV20(pg, e, 'transform', [[2600, `translate(${x}px,-20px)`, 'ease-out'], [3500, 'translate(0px,0px)']]));
  playV20(pg, q('.cloudsV27'), 'transform', [[2600, 'scale(1.28,1.48)', 'ease-in-out'], [3500, 'scale(1,1)']]);
  playV20(pg, q('.fineV27'), 'opacity', [[2500, 1], [3200, 0]]);
  c.soon(() => c.svg.classList.remove('wetV27'), 2500);
}
const STEPS_V27 = [{ ms: 1550, go: oneV27 }, { ms: 1550, go: twoV27 }, { ms: 2200, go: threeV27 }, { ms: 3000, go: fourV27 }, { ms: 4150, go: drinkV27 }];

/* ---------- beside it: three pictures of the same hole ---------- */

function sheetV27() {
  let s = vigSheet('A Hole Becomes a Lake', 513, 34);
  // the quarry, cut through: 300 wide, its rim at y 0 and its floor at 76
  const hole = 'M34 0 V19 H60 V38 H86 V57 H112 V76 H188 V57 H214 V38 H240 V19 H266 V0Z', edge = 'M0 0 H34 V19 H60 V38 H86 V57 H112 V76 H188 V57 H214 V38 H240 V19 H266 V0 H300', ground = edge + ' V86 H0Z';
  const words = [['empty'], ['rain and', 'springs'], ['the Great', 'Lake']];
  words.forEach((text, i) => {
    let p = pth(ground, '#d9c49a', 2, SEPIA) + hatchFill(ground, 'hatch', .4);
    const level = [76, 38, 3][i];
    if (i) p += `<clipPath id="holeV27${i}"><path d="${hole}"/></clipPath>` + g('', rct(0, level, 300, 80, '#8fb8dc', 0, 'none') + rct(0, level + 22, 300, 80, '#5f92c2', 0, 'none', { opacity: .55 }) + ln(0, level, 300, level, '#3f6e9a', 2), { 'clip-path': `url(#holeV27${i})` });
    p += pth(edge, 'none', 2.4, SEPIA) + pth('M0 0 H34 M266 0 H300', 'none', 4, '#6f9a4a');
    if (i === 1) {
      p += pth('M100 -8 C86 -8 86 -23 100 -23 C104 -34 126 -36 134 -27 C142 -36 164 -33 165 -22 C180 -22 178 -8 166 -8Z', '#e6e3dc', 2, SEPIA);
      for (const x of [104, 120, 136, 152, 166]) p += ln(x, -2, x - 5, 30, '#3f6e9a', 2.4);
      p += arrow(150, 74, 150, 50, 2.2) + circ(136, 64, 3, '#f7edd3', 1.4, SEPIA) + circ(164, 60, 3, '#f7edd3', 1.4, SEPIA);
    }
    if (i === 2) {
      for (const [x, h] of [[42, 24], [52, 32], [252, 26]]) p += ln(x, 2, x + 1, -h, '#4f7a34', 2.4) + ell(x + 1, -h, 3.4, 8, '#6a4327', 0, 'none');
      for (const x of [104, 190]) p += pth(`M${x - 18} 2 C${x - 20} -12 ${x + 6} -14 ${x + 8} 2Z`, '#f7edd3', 2, SEPIA) + circ(x + 9, -13, 6.4, '#4f7a34', 2, SEPIA) + pth(`M${x + 15} -14 l8 2 l-8 3Z`, '#e0a030', 1.4, SEPIA);
      p += g('translate(146,34)', pth('M-14 0 C-6 -9 8 -9 14 0 C8 9 -6 9 -14 0Z M-13 0 L-23 -7 V7Z', '#e9a15a', 1.8, SEPIA));
    }
    const y = 124 + i * 128;
    s += g(`translate(56,${y})`, p);
    text.forEach((line, k) => { s += note(378, y + 50 + (k - (text.length - 1) / 2) * 34, line, 32, 'start'); });
    if (i < 2) s += arrow(424, y + (i ? 86 : 68), 424, y + (i ? 128 : 120), 2.6);
  });
  return s;
}
