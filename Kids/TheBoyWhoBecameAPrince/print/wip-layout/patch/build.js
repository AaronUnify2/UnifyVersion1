function buildPage(i, L) {
  const p = PAGES[i];
  // Sideways, a page with no second picture is laid out as an open book.
  if (L.open && !p.vig) L = Object.assign({}, L, L.open);
  const th = THEMES[p.theme] || THEMES.summer;
  const el = document.createElement('div');
  el.className = 'page t-' + p.theme + (p.run ? ' running' : '') + (p.cls ? ' ' + p.cls : '');
  Object.assign(el.style, { left: L.left + 'px', top: L.top + 'px', width: L.pw + 'px', height: L.ph + 'px' });
  el.style.setProperty('--paper', p.paper || th.paper);
  // Upright, Boots asleep in his corner (the 'curl' pose) is wider than when
  // he sits: the second picture under the words stops above him.
  const wh = L.mode === 'stack' && p.margin === 'curl' && p.vig ? L.wh - L.B * .8 : L.wh;
  el.innerHTML =
    `<div class="pic" style="left:${L.picx}px;top:${L.picy}px;width:${L.picw}px;height:${L.pich}px;font-size:${L.fs * .78}px">${picHTML(p)}</div>` +
    `<div class="words" style="left:${L.wx}px;top:${L.wy}px;width:${L.ww}px;height:${wh}px;font-size:${L.fs * (p.big || 1)}px">${wordsHTML(p)}</div>` +
    borderSVG(L, p) + '<div class="shade"></div>';
  // Sideways, the second picture has a place of its own beside the picture,
  // instead of under the words.
  const vig = el.querySelector('.words .vig');
  if (L.vw && vig) {
    const plate = document.createElement('div');
    plate.className = 'plate';
    Object.assign(plate.style, { left: L.vx + 'px', top: L.vy + 'px', width: L.vw + 'px', height: L.vh + 'px' });
    plate.appendChild(vig);
    el.querySelector('.words').after(plate);
  }
  return el;
}

// Shrink the words a little if a long sentence (or a long season's name,
// which stays on one line) does not fit, then give the second picture
// whatever room is left under them (or leave it out if there is too
// little). Sideways, the second picture is not under the words.
function fitWords(el) {
  const box = el.querySelector('.words'), txt = box.querySelector('.wtext'), vig = box.querySelector('.vig');
  if (vig) vig.style.display = 'none';
  let fs = parseFloat(box.style.fontSize);
  const tooBig = () => txt.offsetHeight > box.clientHeight || Math.max(txt.offsetWidth, txt.scrollWidth) > box.clientWidth + 1;
  while (tooBig() && fs > 13) {
    fs -= 1;
    box.style.fontSize = fs + 'px';
  }
  if (!vig) return;
  const gapPx = fs * .7, w = box.clientWidth;
  const h = Math.min(box.clientHeight - txt.offsetHeight - gapPx, w * 500 / 600);
  if (h < Math.max(90, w * .38)) { vig.remove(); return; }
  Object.assign(vig.style, { display: '', height: h + 'px', marginTop: gapPx + 'px' });
}

