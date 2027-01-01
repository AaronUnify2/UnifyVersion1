/* =====================================================================
   PAGE 25, the picture beside it: three locks, three keys
   Each tap, one of the three keepers turns a key: click. Somebody tries the
   lid, and it won't budge until the third one has turned. Then it springs
   open. One more tap shuts it and gives the keys back.
   ===================================================================== */

// stepV20, for a picture that keeps its own place in its own steps (so the
// big picture on the same page can keep its own).
function stepOwnV25(c, steps) {
  const own = c.svg._ownV25 || (c.svg._ownV25 = { classList: c.pg.classList, querySelector: q => c.svg.querySelector(q), querySelectorAll: q => c.svg.querySelectorAll(q) });
  stepV20(Object.assign({}, c, { pg: own }), steps);
}

const COLS_V25 = ['#c96a5a', '#d4a22a', '#4f7d9a'];
// Where each key's ring is in its keeper's hand, and where its lock is.
const HANDS_V25 = [[142, 136], [318, 136], [494, 136]], LOCKS_V25 = [158, 300, 442], HOLE_V25 = 376;
function keyRestV25(i) { return `translate(${HANDS_V25[i][0]}px,${HANDS_V25[i][1]}px) rotate(0deg)`; }

function sheetV25() {
  let s = vigSheet('Three Locks, Three Keys', 523, 34);
  const who = [{ tunic: COLS_V25[0] }, { tunic: COLS_V25[1] }, { tunic: '#7da2c5' }];
  who.forEach((w, i) => { s += `<g class="who${i}V25">${p5InkPerson(HANDS_V25[i][0] - 34, 212, 112, Object.assign({ give: true }, w))}</g>`; });
  // what is in it, which shows when the lid is up
  s += `<g class="treasureV25" style="opacity:0">${pth('M100 346 L100 306 L500 306 L500 346Z', '#5b4128', 2, SEPIA)}`;
  for (const [x, y] of [[132, 338], [172, 332], [214, 336], [256, 330], [300, 334], [344, 330], [388, 336], [430, 332], [470, 338], [152, 322], [236, 318], [322, 316], [408, 320]]) s += g(`translate(${x},${y})`, coinFace(18, 'crown'));
  s += '</g>';
  // the box
  s += rct(90, 340, 420, 96, '#c9a46e', 2.4, SEPIA) + ln(92, 388, 508, 388, SEPIA, 1.4);
  for (const x of [102, 229, 371, 498]) s += rct(x - 9, 340, 18, 96, '#9aa3a9', 1.8, SEPIA) + [356, 388, 420].map(y => circ(x, y, 2.6, SEPIA, 0, 'none')).join('');
  // the lid, and the three iron tongues the locks go through
  let lid = pth('M92 342 C92 282 116 274 150 274 L450 274 C484 274 508 282 508 342Z', '#b58d5c', 2.4, SEPIA) + pth('M104 314 H496', 'none', 1.4, SEPIA);
  for (const x of [229, 371]) lid += rct(x - 9, 275, 18, 67, '#9aa3a9', 1.8, SEPIA) + circ(x, 296, 2.6, SEPIA, 0, 'none') + circ(x, 326, 2.6, SEPIA, 0, 'none');
  for (const x of LOCKS_V25) lid += pth(`M${x - 10} 312 H${x + 10} V330 H${x - 10}Z`, '#9aa3a9', 1.8, SEPIA);
  s += `<g class="lidV25">${lid}</g>`;
  LOCKS_V25.forEach((x, i) => {
    s += `<g class="shackle${i}V25">${pth(`M${x - 15} 352 V338 A15 15 0 0 1 ${x + 15} 338 V352`, 'none', 9, SEPIA) + pth(`M${x - 15} 352 V338 A15 15 0 0 1 ${x + 15} 338 V352`, 'none', 5, '#b8bec4')}</g>`;
    s += rct(x - 27, 350, 54, 54, COLS_V25[i], 2.2, SEPIA, { rx: 6 }) + circ(x, HOLE_V25 - 6, 6.5, SEPIA, 0, 'none') + pth(`M${x - 3} ${HOLE_V25 - 4} L${x + 3} ${HOLE_V25 - 4} L${x + 5} ${HOLE_V25 + 14} L${x - 5} ${HOLE_V25 + 14}Z`, SEPIA, 0, 'none');
  });
  // the keys: ring at (0,0), teeth 62 below it
  const teeth = ['M3 44 h15 v11 h-15Z', 'M3 38 h14 v7 h-7 v7 h7 v7 h-14Z', 'M3 38 h17 v20 h-6 v-10 h-11Z'];
  COLS_V25.forEach((c, i) => { s += `<g class="key${i}V25" style="transform:${keyRestV25(i)}">${circ(0, 0, 15, 'none', 12, SEPIA) + circ(0, 0, 15, 'none', 7, c) + ln(0, 15, 0, 62, SEPIA, 10) + ln(0, 15, 0, 62, c, 6) + pth(teeth[i], c, 2, SEPIA)}</g>`; });
  s += note(300, 470, 'It only opens if all three agree.', 28, 'middle');
  return `<g data-tap="keyV25">${s}</g>`;
}

function keyTapV25(c, i) {
  const q = k => c.svg.querySelector(k), x = LOCKS_V25[i], last = i === 2;
  // the key's teeth go in the keyhole; then it turns about them
  const at = (r, out) => { const a = r * Math.PI / 180, L = 58 + out; return `translate(${f(x + Math.sin(a) * L)}px,${f(HOLE_V25 - Math.cos(a) * L)}px) rotate(${r}deg)`; };
  const turn = []; for (let n = 0; n <= 6; n++) turn.push([620 + n * 40, at(n * 15, 0)]);
  playV20(c.pg, q(`.key${i}V25`), 'transform', [[0, keyRestV25(i), 'ease-in-out'], [340, at(0, 26), 'ease-in'], [480, at(0, 0)], [620, at(0, 0)]].concat(turn));
  playV20(c.pg, q(`.shackle${i}V25`), 'transform', [[840, 'translate(0px,0px)', 'ease-out'], [920, 'translate(0px,-13px)', 'ease-in'], [1000, 'translate(0px,-9px)']]);
  c.soon(() => c.pop(x, 300, 'click!', 44), 820);
  if (!last) {
    // somebody tries the lid: no!
    playV20(c.pg, q('.lidV25'), 'transform', [[1150, 'translate(0px,0px)', 'ease-out'], [1230, 'translate(0px,-5px)'], [1300, 'translate(0px,0px)', 'ease-out'], [1380, 'translate(0px,-6px)'], [1450, 'translate(0px,0px)']]);
    c.soon(() => c.pop(x + 142, 250, i ? 'nearly…' : 'stuck!', 40), 1180);
    return;
  }
  const up = 'translate(0px,-44px)', d = y => `translate(0px,${y}px)`;
  playV20(c.pg, q('.treasureV25'), 'opacity', [[990, 0, 'step-end'], [1000, 1], [1001, 1]]);
  playV20(c.pg, q('.lidV25'), 'transform', [[1000, d(0), 'ease-out'], [1120, d(-62), 'ease-in-out'], [1260, d(-36), 'ease-in-out'], [1380, d(-48), 'ease-in-out'], [1480, up]]);
  for (let n = 0; n < 3; n++) playV20(c.pg, q(`.who${n}V25`), 'transform', [[1050, d(0), 'ease-out'], [1200 + n * 40, d(-16), 'ease-in'], [1360 + n * 40, d(0), 'ease-out'], [1500 + n * 40, d(-10), 'ease-in'], [1640 + n * 40, d(0)]]);
  c.soon(() => { c.pop(300, 250, 'all together!', 48); c.sparks(300, 320, 22, ['#fff4c0', '#eed27e', '#ffffff'], 170, 3); }, 1060);
}
function shutV25(c) {
  const q = k => c.svg.querySelector(k);
  playV20(c.pg, q('.lidV25'), 'transform', [[0, 'translate(0px,-44px)', 'ease-in'], [180, 'translate(0px,0px)', 'ease-out'], [240, 'translate(0px,-5px)', 'ease-in'], [300, 'translate(0px,0px)']]);
  playV20(c.pg, q('.treasureV25'), 'opacity', [[0, 1, 'step-end'], [180, 0], [181, 0]]);
  for (let i = 0; i < 3; i++) {
    const x = LOCKS_V25[i];
    playV20(c.pg, q(`.shackle${i}V25`), 'transform', [[300, 'translate(0px,-9px)', 'ease-in'], [400, 'translate(0px,0px)']]);
    playV20(c.pg, q(`.key${i}V25`), 'transform', [[420, `translate(${x + 58}px,${HOLE_V25}px) rotate(90deg)`, 'ease-in-out'], [560, `translate(${x}px,${HOLE_V25 - 58}px) rotate(0deg)`, 'ease-in-out'], [900, keyRestV25(i)]]);
  }
  c.soon(() => c.pop(300, 300, 'clunk!', 48), 180);
}
const STEPS_V25 = [{ ms: 1500, go: c => keyTapV25(c, 0) }, { ms: 1500, go: c => keyTapV25(c, 1) }, { ms: 1800, go: c => keyTapV25(c, 2) }, { ms: 950, go: shutV25 }];
