/* =====================================================================
   PRINTING · every page of this part, one to a sheet, upright: the
   picture, the words, then the second picture, inside the page's border.
   Ready for a print shop: each sheet is paper out to the bleed, and the
   border sits inside the safe margin. The browser's own Print uses this
   (beforeprint), and so does print/make-pdf.mjs, which draws each sheet
   at 300 dpi.
   ===================================================================== */

// The printed page, in millimetres. This is the one thing to change for
// another book size: width and height are the trimmed page; bleed is the
// extra paper the print shop cuts off; safe keeps the border that far inside
// the cut; gutter adds room on the bound edge (left of a right-hand page,
// right of a left-hand one), if the print shop asks for it. The cover is a
// right-hand page.
const PRINT = { width: 210, height: 297, bleed: 3, safe: 5, gutter: 0 };
const MM = 96 / 25.4;   // CSS pixels in a millimetre

// The size of a sheet (trim and bleed, in mm) and the page's place on it.
function printLayout() {
  const sw = PRINT.width + 2 * PRINT.bleed, sh = PRINT.height + 2 * PRINT.bleed;
  const inset = (PRINT.bleed + PRINT.safe) * MM, gutter = PRINT.gutter * MM;
  const aw = sw * MM - 2 * inset - gutter, ah = sh * MM - 2 * inset;
  return { sw, sh, inset, gutter, aw, L: stackLayout(aw, ah) };
}

// One sheet: the paper, out to the bleed, with page i on it, added to the book.
function addPrintSheet(book, i, P) {
  const p = PAGES[i];
  const th = THEMES[p.theme] || THEMES.summer;
  const sheet = document.createElement('div');
  sheet.className = 'page sheet t-' + p.theme;
  sheet.style.setProperty('--paper', p.paper || th.paper);
  sheet.style.width = P.sw + 'mm';
  sheet.style.height = P.sh + 'mm';
  let L = Object.assign({}, P.L, {
    top: P.inset,
    left: P.inset + (i % 2 === 0 ? P.gutter : 0) + (P.aw - P.L.pw) / 2
  });
  const pg = buildPage(i, L);
  sheet.appendChild(pg);
  book.appendChild(sheet);
  fitWords(pg);
  // A story page with no second picture has room to spare: rather than the
  // picture at the top and a few lines of words far below it, the picture
  // and its words sit together, a little above the middle of the page.
  if (!p.kind && !p.vig) {
    const words = pg.querySelector('.wtext').offsetHeight;
    const fs = parseFloat(pg.querySelector('.words').style.fontSize);
    const spare = L.ph - 2 * (L.inR + L.pad) - L.pich - L.pad * .5 - words - fs * .4;
    if (spare > 0) {
      const top = L.picy + spare * .45;
      L = Object.assign(L, { picy: top, wy: top + L.pich + L.pad * .5, wh: words + fs * .4 });
      const centred = buildPage(i, L);
      pg.replaceWith(centred);
      fitWords(centred);
    }
  }
  uniqueIds(sheet, i);
  return sheet;
}

// Pictures name their own gradients and patterns (id="…"). With every page
// in one document, two pages could use the same name for different things,
// so each sheet's names get the sheet's number.
function uniqueIds(sheet, n) {
  const names = new Map();
  sheet.querySelectorAll('[id]').forEach(el => { names.set(el.id, el.id + '-s' + n); el.id += '-s' + n; });
  if (!names.size) return;
  const swap = v => v.replace(/url\(\s*#([^)\s]+)\s*\)/g, (m, id) => names.has(id) ? `url(#${names.get(id)})` : m);
  sheet.querySelectorAll('*').forEach(el => {
    for (const a of [...el.attributes]) {
      if (a.value.indexOf('#') < 0) continue;
      if ((a.name === 'href' || a.name === 'xlink:href') && names.has(a.value.slice(1))) a.value = '#' + names.get(a.value.slice(1));
      else if (a.value.indexOf('url(') >= 0) a.value = swap(a.value);
    }
    if (el.tagName.toLowerCase() === 'style') el.textContent = swap(el.textContent);
  });
}

// Every page of the part (or only the screens listed), one to a sheet, in
// #printbook, which only shows when printing.
function buildPrintBook(only) {
  dropPrintBook();
  const P = printLayout();
  let size = document.getElementById('printsize');
  if (!size) {
    size = document.createElement('style');
    size.id = 'printsize';
    document.head.appendChild(size);
  }
  size.textContent = `@page { size: ${P.sw}mm ${P.sh}mm; margin: 0; }`;
  const book = document.createElement('div');
  book.id = 'printbook';
  document.body.insertBefore(book, document.getElementById('chrome'));
  PAGES.forEach((p, i) => {
    if (!only || only.includes(i)) addPrintSheet(book, i, P);
  });
  return book;
}

function dropPrintBook() {
  const book = document.getElementById('printbook');
  if (book) book.remove();
}

window.addEventListener('beforeprint', () => buildPrintBook());
window.addEventListener('afterprint', dropPrintBook);

