// node check.js DIR OUT.json SIZE:FONT[,SIZE:FONT...] [parts]
// Steps through every screen of every part in DIR at each size, in the given
// device font (noto, pagella or none), and checks:
//   the second picture is there; the words fit their box and are not shrunk
//   much; nothing overlaps (picture, second picture, words, Boots, his paw
//   prints); everything is inside the page's border and the page is on screen;
//   every tappable thing can be reached; a page turn works.
// One browser, one page at a time.
const { chromium } = require('playwright');
const fs = require('fs');
const { openPart } = require('./lib');

const [dir, outFile, combos, partsArg] = process.argv.slice(2);
const PARTS = (partsArg || '1,2,3,4,5,6,7').split(',').map(n => 'part-' + n);

function inPage() {
  const res = { mode: layout.mode, screens: PAGES.length, vigs: 0, dropped: [], vigSizes: [], fsStory: [], ratios: [], problems: [], taps: 0, blocked: [], pic: '', picOpen: '' };
  const W = innerWidth, H = innerHeight;
  const R = e => e.getBoundingClientRect();
  const hit = (a, b, m = 1) => a.left < b.right - m && b.left < a.right - m && a.top < b.bottom - m && b.top < a.bottom - m;
  const inside = (a, b, m = 1) => a.left >= b.left - m && a.right <= b.right + m && a.top >= b.top - m && a.bottom <= b.bottom + m;
  const name = i => i + (PAGES[i].kind ? ':' + PAGES[i].kind : '');
  for (let i = 0; i < PAGES.length; i++) seen.add(i);
  for (let i = 0; i < PAGES.length; i++) {
    const p = PAGES[i];
    show(i); finishTurn();
    const el = document.querySelector('.page.current');
    const bad = m => res.problems.push(name(i) + ': ' + m);
    const pr = R(el), B = layout.B, inR = layout.inR;
    const inner = { left: pr.left + inR, right: pr.right - inR, top: pr.top + inR, bottom: pr.bottom - inR };
    if (pr.left < -1 || pr.right > W + 1 || pr.top < TOP_BAR - 1 || pr.bottom > H + 1) bad('page off screen');
    const pic = R(el.querySelector('.pic'));
    if (!res.pic && p.vig) res.pic = Math.round(pic.width) + 'x' + Math.round(pic.height);
    if (!res.picOpen && !p.vig) res.picOpen = Math.round(pic.width) + 'x' + Math.round(pic.height);
    const box = el.querySelector('.words'), txt = box.querySelector('.wtext');
    const tr = R(txt);
    const fs = parseFloat(box.style.fontSize), base = layout.fs * (p.big || 1);
    if (!p.kind) { res.fsStory.push(fs); res.ratios.push(fs / base); }
    if (txt.offsetHeight > box.clientHeight + 1) bad('words overflow their box');
    if (txt.scrollWidth > txt.clientWidth + 1 || tr.width > R(box).width + 1) bad('words too wide');
    if (!inside(pic, inner)) bad('picture outside the border');
    if (!inside(tr, inner)) bad('words outside the border');
    if (hit(tr, pic)) bad('words on the picture');
    const plate = el.querySelector('.vig');
    if (p.vig) {
      res.vigs++;
      const sv = el.querySelector('.vig svg');
      if (!sv || plate.style.display === 'none') res.dropped.push(i);
      else {
        const vr = R(sv);
        res.vigSizes.push(Math.round(Math.min(vr.width, vr.height * 1.2)));
        if (!inside(vr, inner)) bad('second picture outside the border');
        if (hit(vr, pic)) bad('second picture on the picture');
        if (hit(vr, tr)) bad('second picture on the words');
      }
    }
    // Boots and his paw prints
    const cat = el.querySelector('.mboots .mb');
    if (cat) {
      const cr = R(cat);
      if (hit(cr, tr, 2)) bad('Boots on the words');
      const sv = el.querySelector('.vig svg');
      if (sv) {
        const r = R(sv), paper = { left: r.left + r.width * .03, right: r.right - r.width * .03, top: r.top + r.height * .032, bottom: r.bottom - r.height * .032 };
        if (hit(cr, paper, 0)) bad('Boots on the second picture');
      }
      if (hit(cr, pic, 2)) bad('Boots on the picture');
    }
    el.querySelectorAll('.pawprints > g, .awayprints > g').forEach((g, k) => {
      const gr = R(g);
      if (hit(gr, tr, 0)) bad('paw print ' + k + ' on the words');
      if (plate && hit(gr, R(plate), 0)) bad('paw print ' + k + ' on the second picture');
    });
    // taps: one of five points inside each tappable thing must land on it
    el.querySelectorAll('.pic [data-tap], .vig [data-tap]').forEach(t => {
      const r = R(t);
      if (r.width < 1 || r.height < 1) return;
      res.taps++;
      const ok = [[.5, .5], [.3, .5], [.7, .5], [.5, .3], [.5, .7]].some(([fx, fy]) => {
        const h = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
        return h && h.closest('[data-tap]') === t;
      });
      if (!ok) {
        const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        const over = h ? (h.closest('.words') ? 'WORDS' : h.closest('.plate') ? 'PLATE' : h.closest('[data-tap]') ? 'tap:' + h.closest('[data-tap]').dataset.tap : h.tagName) : 'nothing';
        res.blocked.push(i + ':' + t.dataset.tap + '(' + over + ')');
      }
    });
  }
  // a page turn, forwards and back
  show(2, 0);
  next();
  const mid = document.querySelectorAll('#stage .page').length === 2 && !!document.querySelector('.page.turn-away');
  finishTurn();
  const fwd = current === 3 && document.querySelectorAll('#stage .page').length === 1;
  prev();
  const midB = !!document.querySelector('.page.turn-in');
  finishTurn();
  res.turn = mid && fwd && midB && current === 2 && document.querySelectorAll('#stage .page').length === 1;
  return res;
}

(async () => {
  const b = await chromium.launch();
  const all = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
  for (const combo of combos.split(',')) {
    const [size, font] = combo.split(':');
    for (const part of PARTS) {
      const file = dir + '/' + part + '.html';
      if (!fs.existsSync(file)) continue;
      const { ctx, page, errors } = await openPart(b, file, size, font);
      const r = await page.evaluate(inPage);
      r.errors = errors;
      all[`${size}:${font || '-'}:${part}`] = r;
      const min = a => a.length ? Math.min(...a) : '-';
      console.log([size, font || '-', part, r.mode, 'pic ' + r.pic, 'open ' + r.picOpen, `dropped ${r.dropped.length}/${r.vigs}${r.dropped.length ? ' [' + r.dropped.join(',') + ']' : ''}`,
        'vig min ' + min(r.vigSizes), 'words min ' + (typeof min(r.fsStory) === 'number' ? min(r.fsStory).toFixed(1) : '-'), 'ratio min ' + (r.ratios.length ? Math.min(...r.ratios).toFixed(2) : '-'),
        `taps ${r.taps - r.blocked.length}/${r.taps}`, 'turn ' + r.turn, r.problems.length + ' problems', errors.length ? 'ERRORS ' + errors.join(' | ') : ''].join('\t'));
      for (const pr of r.problems.slice(0, 6)) console.log('    ' + pr);
      if (r.problems.length > 6) console.log('    … and ' + (r.problems.length - 6) + ' more');
      await ctx.close();
    }
    fs.writeFileSync(outFile, JSON.stringify(all, null, 1));
  }
  await b.close();
})();
