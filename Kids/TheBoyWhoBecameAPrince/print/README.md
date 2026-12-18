# Printing the book

`make-pdf.mjs` turns one part of the book into a PDF for a print shop.

Every page of the part is drawn as one picture of the whole sheet, at 300 dpi:
the trimmed page plus its bleed. For A4 with 3 mm bleed that is 216 x 303 mm,
2551 x 3579 pixels. The pictures go into the PDF one to a page, and each PDF
page is exactly the size of the sheet. The PDF says where the print shop cuts
(its TrimBox is the A4 page, 3 mm in from each edge; MediaBox and BleedBox are
the whole sheet).

The words are set in **TeX Gyre Pagella**, a free Palatino. The font is read
from a copy on the computer while the pages are drawn, and ends up in the
page pictures, so the PDF needs no fonts and the print shop sees exactly what
you see. No font files are kept in this repository. On a tablet the book keeps
its own fonts.

## Running it

From the repository folder:

```
node Kids/TheBoyWhoBecameAPrince/print/make-pdf.mjs part-1.html --out ~/Desktop/part-1-print.pdf
```

The part can be a path, or just its name (`part-1.html`), which is looked for
in the book's folder. Without `--out` the PDF is written to the folder you run
it from, as `part-1-print.pdf`. **Don't write PDFs or page pictures into this
repository**: everything in it is published on the web, and a part's PDF is
about 40 MB.

It takes about 20 seconds for Part One's 37 pages. It prints each page's word
size as it goes, then any problems it found, and finishes with an exit code
of 1 if there were any.

What it needs:

- Node 18 or later.
- Playwright and its Chromium: `require('playwright')` must work. It is already
  installed where the book is built, so there is nothing to install and no
  `package.json`. On another computer, install it globally, outside this
  repository, and let Node find it:
  `npm install -g playwright && npx playwright install chromium`, then
  `export NODE_PATH="$(npm root -g)"`.
- The part must have the print code (the sideways layout and print patch:
  `buildPrintBook` in its script). Parts 1 to 3 get it from the patch, and
  Parts 4 onwards from part-3.html when they are rebuilt. The tool says so if a
  part does not have it.

## Options

| Option | Default | What it does |
|---|---|---|
| `--out FILE.pdf` | `./part-N-print.pdf` | Where the PDF goes. |
| `--font-dir DIR` | (searched for) | A folder holding the four Pagella files (below). |
| `--pages 0,5,12` | every page | Only these screens (numbered from 0, the cover). |
| `--images DIR` | (none) | Also save each page picture as a JPEG in this folder. |
| `--quality 92` | 92 | JPEG quality of the page pictures (1 to 100). |
| `--dpi 300` | 300 | Resolution. `--dpi 100` is a quick, small proof. |
| `--size 210x297` | the part's `PRINT` | Trimmed page size, width x height in mm. |
| `--bleed 3` | the part's `PRINT` | Bleed on every side, mm. |
| `--safe 5` | the part's `PRINT` | The page's border is kept this far inside the cut, mm. |
| `--gutter 0` | the part's `PRINT` | Extra room on the bound edge, mm (the cover is a right-hand page). |

## The page size

The size lives in one place in each part's code, near the start of the
`PRINTING` section:

```js
const PRINT = { width: 210, height: 297, bleed: 3, safe: 5, gutter: 0 };
```

All in millimetres. Change it in part-1.html, part-2.html and part-3.html (Parts
4 onwards take it from part-3.html when rebuilt), or leave the code alone and
give `--size`, `--bleed`, `--safe` or `--gutter` on the command line for one PDF.
Each page is laid out upright to fit whatever size is given.

## The font

The tool looks for the four files `texgyrepagella-regular.otf`,
`texgyrepagella-italic.otf`, `texgyrepagella-bold.otf` and
`texgyrepagella-bolditalic.otf` (any letter case), in this order:

1. The folder given by `--font-dir DIR`, or by the environment variable
   `PAGELLA_DIR`. If that folder doesn't hold all four, it stops.
2. Its own cache: `~/.cache/boy-prince-print/tex-gyre-pagella`
   (or under `$XDG_CACHE_HOME` if that is set).
3. The usual places a computer keeps them: `/usr/share/fonts/opentype/tex-gyre`
   (Debian and Ubuntu's `fonts-texgyre` package), a TeX installation
   (`kpsewhich` finds it), `~/Library/Fonts` and `/Library/Fonts` on a Mac,
   `~/.local/share/fonts` and `~/.fonts`.
4. Otherwise it downloads them once from CTAN
   (`https://mirrors.ctan.org/fonts/tex-gyre/opentype/`) into the cache in
   step 2, and uses that copy from then on.

To get the font by hand, download the TeX Gyre OpenType files from CTAN
(<https://www.ctan.org/pkg/tex-gyre>), put the four Pagella `.otf` files in a
folder outside this repository, and pass it with `--font-dir`. TeX Gyre Pagella is free under the GUST Font License, which allows
using it in printed and PDF work.

## Checks

For every page it checks that the words fit; that the second picture is there;
that the page's border, picture, words and second picture are all inside the
safe area; and that Boots and his paw prints keep off the words and the second
picture. A problem is printed against its page.

## Colour

The page pictures are ordinary screen colour (sRGB JPEG). Print shops convert
to their own inks; very bright greens and blues can come out a little duller on
paper, so ask for a proof before a full run.

## Printing from a browser

Each part also prints from the browser's own Print: it lays out every page,
one to a sheet, at the `PRINT` size (sheet and bleed). That uses the computer's
own fonts rather than Pagella, and the browser's print settings (margins,
scaling, background graphics) can change it, so it is handy for a home copy;
use `make-pdf.mjs` for the print shop.
