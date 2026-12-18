function buildPage(i, L) {
  const p = PAGES[i];
  const th = THEMES[p.theme] || THEMES.summer;
  const el = document.createElement('div');
  el.className = 'page t-' + p.theme + (p.run ? ' running' : '') + (p.cls ? ' ' + p.cls : '');
  Object.assign(el.style, { left: L.left + 'px', top: L.top + 'px', width: L.pw + 'px', height: L.ph + 'px' });
  el.style.setProperty('--paper', p.paper || th.paper);
  el.innerHTML =
    `<div class="pic" style="left:${L.picx}px;top:${L.picy}px;width:${L.picw}px;height:${L.pich}px;font-size:${L.fs * .78}px">${picHTML(p)}</div>` +
    `<div class="words" style="left:${L.wx}px;top:${L.wy}px;width:${L.ww}px;height:${L.wh}px;font-size:${L.fs * (p.big || 1)}px">${wordsHTML(p)}</div>` +
    borderSVG(L, p) + '<div class="shade"></div>';
  return el;
}

// Shrink the words a little if a long sentence does not fit, then give the
// second picture whatever room is left (or leave it out if there is too little).
function fitWords(el) {
  const box = el.querySelector('.words'), txt = box.querySelector('.wtext'), vig = box.querySelector('.vig');
  if (vig) vig.style.display = 'none';
  let fs = parseFloat(box.style.fontSize);
  while (txt.offsetHeight > box.clientHeight && fs > 13) {
    fs -= 1;
    box.style.fontSize = fs + 'px';
  }
  if (!vig) return;
  const gapPx = fs * .7, w = box.clientWidth;
  const h = Math.min(box.clientHeight - txt.offsetHeight - gapPx, w * 500 / 600);
  if (h < Math.max(90, w * .38)) { vig.remove(); return; }
  Object.assign(vig.style, { display: '', height: h + 'px', marginTop: gapPx + 'px' });
}

