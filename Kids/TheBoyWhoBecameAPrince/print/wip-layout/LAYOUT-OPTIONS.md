# The Boy Who Became a Prince: layout for a sideways tablet, and for print

Prototype work, 18 December 2026. Nothing in the repo was changed. Everything
here lives in `/tmp/claude-0/s/651394954239/scratchpad/layout/`.

All screen numbers below are CSS pixels at 1280 x 800 (the Android tablet held
sideways), measured with **Noto Serif**, the font Android actually uses for
this book (none of Palatino, Book Antiqua or Georgia exist on Android). The
director's earlier screenshots were made with Liberation Serif, which is
narrower, so they flattered today's layout.

## 1. How layout works today, and how much the five parts differ

**One engine, five identical copies of the layout code.** Each part carries
its own copy of the page engine, but the layout parts are byte-for-byte the
same in all five files (checked by extracting and diffing):

| Piece | Where (search for) | Same in all five? |
| --- | --- | --- |
| `TOP_BAR`, `clamp`, `computeLayout()` | from `const TOP_BAR = 46;` to the `BUILDING A PAGE` comment | yes, identical |
| `buildPage()`, `fitWords()` | from `function buildPage(i, L) {` to the `TURNING PAGES` comment | yes, identical |
| CSS for `.page`, `.pic`, `.words`, `.vig`, top bar (lines 12 to 160) | first `<style>` block | yes, identical (only one media query, `max-width: 440px`, for the top bar) |
| `borderSVG()`, `marginBoots()` | uses `L.pw`, `L.ph`, `L.B`, `L.inR`, `L.picx/picy/picw/pich` | yes, except Part 1 lacks the `away`, `sitBoots`, `stand` poses (it never uses them) |
| `wordsHTML()`, bookmark key, page label, `history`/wake-lock guards | engine tail | differ per part (titles, Part 2's old-bookmark migration, Parts 4-5's `try` guards) but none of it touches layout |

How it works: `computeLayout()` runs once per resize and returns one layout
object `L` (border size `B`, page `pw x ph`, picture box, words box, font size
`fs`). It makes a **stack** (picture on top, words and second picture below) and
a **spread** (picture left, a column right), and picks the spread whenever the
screen is wide. `buildPage(i, L)` places `.pic` and `.words` absolutely; the
second picture (`.vig`) lives *inside* `.words`, under the text.
`fitWords(el)` first shrinks the words until they fit, then gives the second
picture whatever height is left, capped at 6:5, and **removes it entirely** if
that is under `max(90px, 38% of the column)`.

**Parts 4 and 5 (and 6 and 7) take their engine from `part-3.html`.** Their
`build.mjs` reads `part-3.html`, patches a few strings with `must()` (titles,
bookmark key, the `history` and wake-lock guards, the shout capital), and
tree-shakes. None of the `must()` anchors is inside the layout code, so a
patch to `part-3.html` flows into Parts 4 to 7 untouched. Verified: I patched a
copy of `part-3.html`, ran both builds in a scratch copy, and the built
`part-4.html` and `part-5.html` have **exactly the same script** as applying the
patch to them directly; the new CSS survives the tree-shaking.

**One patch fits all.** The same four edits apply to all five files, and to
the Part 3 engine that Parts 4 to 7 are built from.

### What is wrong today on the Android tablet

* The words column is only 285 px wide, so the second picture is at most
  285 px, and shrinks to **174 px** on long pages (labels drawn at 24 in the
  600 x 500 box come out at 7 px).
* With Android's font the text runs longer, and the second picture is **left
  out altogether on 17 pages** at 1280 x 800 (Part 1: 3, Part 2: 4, Part 3: 2,
  Part 4: 6, Part 5: 2), and on 13 at 1280 x 720. Part One's "A tree becometh
  many things" (page 8) is one of them. See `shots/today-noto-p4-s7.png`.
* Part Six's longest pages (pages 1 and 3, 176 letters) would lose their
  second picture at every sideways size but the iPad's 1180 x 820, even in the
  narrower font.
* A phone held sideways (844 x 390) leaves out most second pictures (17 of 29 in
  Part 1). That is unchanged by every option below (they fall back to today's
  spread when the page is shorter than 330 px inside the border).

## 2. The three options

All three keep the 1200 x 800 picture and the 600 x 500 second picture exactly as
drawn (only their size on screen changes), keep Boots in his corner, and keep
portrait (stack) exactly as it is. All three narrow the dark gap round the page
on a sideways tablet (from 15 px to 9 px) and add `text-wrap: pretty` (no lone
last word, where the browser supports it).

| At 1280 x 800, Android font | Today | **A** | B | C |
| --- | --- | --- | --- | --- |
| Picture width | 848 | **793** (−6%) | 724 (−15%) | 686 (−19%) |
| Second picture, typical / smallest in Parts 1-5 | 174-285, 17 left out | **346-349 / 311**, none left out | 419 / 419 | 457 / 457 |
| A 24-unit label becomes | 7-11 px | **12.4-14 px** | 16.8 px | 18.3 px |
| Words | 31 px | **27-28 px** | 27-29 px | 29 px |
| Part 6 page 1 (176 letters) | second picture left out | **words 25, picture 337** | words 27, picture 419 | words 29, picture 457 |
| Empty space | band under picture | band under picture (about 75 px) | under the second picture, beside the words | a little round the words band |

Across every tablet size checked (1280 x 800, 1280 x 720, 1340 x 800, 1152 x 720,
1024 x 600, 1180 x 820, 1180 x 735): no option leaves out any second picture
in Parts 1 to 5, and nothing overflows. Smallest second picture and smallest
words, Android font (full tables in `reports/survey-noto-*.txt` and
`reports/stress-noto-*.txt`):

| Size | A | B | C |
| --- | --- | --- | --- |
| 1280 x 720 | 308 px, 25 px words (Part 6 p1: 22) | 485, 25 (Part 6 p1: 21) | 481, 25 |
| 1152 x 720 | 279, 24 | 377, 24 | 411, 26 |
| 1024 x 600 | 252, 21 (Part 6 p1: 19) | 371, 20 (Part 6 p1: 17) | 369, 22 |
| iPad 1180 x 820 | 284, 27 | 381, 29 | 414, 30 |

### A. Words beside the picture (today's spread, rebalanced). **Recommended.**

The same open-book composition Aaron has approved through five parts: picture
on the left, words and the second picture in a column on the right. The column
is 30% of the width instead of 25%, the picture loses 6% of its width, and on a
long page the words may give up to 14% of their size so the second picture
keeps at least about 86% of the column's width.

* For: looks like the book he knows; the picture stays the hero (taps and gags
  stay big); every second picture now shows and is roughly twice today's size;
  smallest code change (no new element).
* Against: the second picture is the smallest of the three (311-350 px); the
  words column is narrow (4-6 words a line); a band of about 75 px under the
  picture is still unused.

### B. Words under the picture, second picture beside it

The classic picture-book page: picture top left with the words under it like a
caption; the second picture pinned at the right, level with the picture; Boots
under it in his corner. Pages without a second picture (covers, season pages,
some story pages) put their words in that right-hand place instead.

* For: a natural reading order; long lines read aloud well; the second picture
  2.4 times today's.
* Against: picture 15% narrower; under the second picture, beside the words,
  the right-hand column is often empty except for Boots; on a 1280 x 720 screen
  Part Six's two longest pages drop to 21 px words.

### C. Picture and second picture side by side, words across the foot

Picture and second picture share the top row as equals; the words run in one
band across the bottom (two or three lines), stopping short of Boots.

* For: the biggest second picture (457 px, labels 18 px) and the biggest,
  steadiest words (29 px on every page, even Part Six's longest); tidy and
  balanced; very little wasted space.
* Against: the smallest picture (19% narrower than today); the diagram
  competes with the picture for attention; on 'prints' pages Boots's paw prints
  cross the words band.

### Recommendation

**A**, because it fixes every measured problem (no second picture left out,
second pictures about twice as big, Part Six fits, all sizes work) while keeping
the look and the picture size Aaron already likes. The standard for second
pictures was set for about 240 px; A gives 311 px or more. If Aaron wants the
diagrams to be a bigger feature of the book, **C** is the one to show him: it
makes them equal partners at the cost of a fifth of the picture's width. B sits
between them.

Screenshots (Android font, 1280 x 800, device scale 1):
`shots/optA-p1-s8.png`, `shots/optA-p2-s20.png`, `shots/optA-p4-s7.png`, the
same for `optB-` and `optC-`, and `shots/today-*.png` for comparison. The
comparison for Aaron's phone (device scale 2, labelled, with today's layout as
the first column): `compare-options.jpg` (5110 x 2907, 3 MB) and
`compare-options-small.jpg` (half size, 1 MB). Other views: every size for each
option in `shots/sizes/sheet-opt*-p6long.png` (Part Six's longest words on Part
Four page 6), covers, season pages, end pages and a 'prints' page in
`shots/misc/cmp-*.png`.

### Checked in every option

* Page turning (swipe and arrows), with the turning animation: works
  (`shots/turn-optB.png` is mid-turn).
* Bedtime light on and off: works. Full-screen button: works, and the page is
  laid out again. Turning the tablet upright and back: stack, then the option
  again.
* Taps: every tappable thing on every page of all five parts was hit-tested at
  its centre, at 1280 x 800, 1280 x 720 and 1024 x 600. The count that cannot be reached is identical to today's in every
  option (26 in all, all pre-existing overlaps inside pictures, none caused by
  words or the second picture). Real clicks on the robin and on Boots in the
  margin respond, sideways and upright.
* Portrait is unchanged (pixel comparison of Part One page 8 at 820 x 1180).

## 3. Printing

### Design

* **One setting**, at the top of the print code:
  `const PRINT = { width: 210, height: 297, bleed: 3, safe: 5, gutter: 0 };`
  (millimetres: the trimmed page, the bleed the shop cuts off, the margin that
  keeps the border clear of the cut, and extra room on the bound edge if the
  shop asks for it). The `@page` size (216 x 303 mm with bleed) is written from
  it.
* **Every page of the part, one to a sheet.** `buildPrintBook()` builds all the
  pages into a hidden `#printbook` and the print styles show only that. It runs
  on `beforeprint` (the browser's own Print, including Chrome's), and
  `afterprint` throws it away. Playwright's `page.pdf()` also fires
  `beforeprint` (checked), so no extra step is needed; `tools/pdf.js` calls it
  explicitly anyway.
* **The layout** is the portrait stack the tablet already uses upright:
  picture, words, then the second picture, inside the page's own border. Each
  sheet is paper (with the page's theme colour and texture) out to the bleed;
  the border sits 5 mm inside the trimmed edge. Boots stays in his corner.
  Covers, season pages and end pages print as they look upright.
* **Nothing interactive prints**: no top bar, arrows, buttons, the bookmark
  button, the "swipe to turn the page" line, the sparkles that mark taps, or
  the bedtime light; every animation is frozen at rest.
* Checked: all 191 pages of Parts 1 to 5 fit their sheet, and no second picture
  is left out.

### The sample

* `sample-print.pdf`: six pages, vector, from `page.pdf()`: Part One cover,
  page 8 and its longest page (screen 31, 153 letters), Part Four's Autumn page,
  page 6 (longest words, with its second picture) and the end page. 216 x 303
  mm, with TrimBox and BleedBox set (by `tools/join-pdf.py`).
* `sample-print-300dpi.pdf`: the same six pages drawn at 300 dpi
  (`tools/pdf300.js` then `tools/images300-to-pdf.py`).
* `sample-preview-cover.png`, `sample-preview-long-page.png` (100 dpi), and
  `sample-preview-pair.png` (both side by side, trim line in magenta).
* Full-part PDFs (vector) for all five parts are in `pdf/full-part-N.pdf`.

### What the PDF really contains

* **The drawings stay vector** (paths, gradients, text): crisp at any size.
* **Fonts are embedded** as subsets (CID TrueType), plus a few Type 3 fonts for
  the gold painted capitals and titles (bold text with a gradient or shadow).
  Most print shops accept Type 3; a strict PDF/X preflight may flag it.
* **But Chromium rasterises some things at only 72 dpi**: the paper's texture
  and edge shading (the CSS background), and every SVG `<pattern>` fill (the
  `hatch`, `hatch2`, `hatchFine`, `crossHatch` shading used throughout the
  art). Gradients look fine; hatching looks slightly soft close up
  (`pdf/hi-crop-mat.png` vs `pdf/png300-crop-mat.png`). Device scale does not
  change this.
* **The font is whatever the machine making the PDF has.** Here that is
  Liberation Serif (a Times look-alike), not the Palatino the book asks for and
  not the Noto Serif Aaron sees on his tablet.
* Size: vector PDFs are large, 38 to 97 MB a part (about 1 to 2 MB a page).
  The 300 dpi route is about 1.3 MB a page.
* Page size comes out as 612 x 859 pt (215.9 x 303.0 mm): Chromium rounds to a
  whole point, 0.1 mm short of 216 mm.

So there are two print routes, and which suits depends on the print service:
the **vector PDF** (sharp text and line art, soft hatching) or **300 dpi page
images** (everything at 300 dpi, fonts baked in, the usual input for photobook
services). Both are scripted.

## 4. Implementation note (for the agent who applies the chosen option)

The patch is four pieces in `patch/`, applied by `tools/apply.js OPTION in.html
out.html` (OPTION is `A`, `B` or `C`; it fills in `SIDEWAYS`). Every anchor must
be found exactly once or the script stops.

1. **Layout**: replace everything from `const TOP_BAR = 46;` up to (not
   including) the comment `/* ====...\n   BUILDING A PAGE` with
   `patch/layout.js`. It splits the old `computeLayout()` into
   `stackLayout(aw, ah)` and `spreadLayout(aw, ah)` (the old code, unchanged),
   adds `sidewaysLayout(W, H, style)`, and `computeLayout()` uses it when the old
   code would have chosen the spread. It returns `null` (old spread) when the
   page is under 330 px tall inside the border (a phone on its side).
2. **Building and fitting**: replace everything from
   `function buildPage(i, L) {` up to the comment `/* ====...\n   TURNING PAGES`
   with `patch/build.js`. `buildPage` now fills `.words` first, then, if the
   layout has a place for the second picture (`L.vw`, options B and C), moves
   the `.vig` into a new absolutely placed `<div class="plate">`; a page with no
   second picture uses `L.alt` for its words. `fitWords` gains the A-only rule
   (`el.dataset.trade`): shrink the words by up to 14% while the height left
   for the second picture is under 0.72 of the column's width (so it keeps about
   86% of the width).
3. **Printing**: insert `patch/print.js` just before `let resizeTimer = null;`
   (near the end of the script). It needs `stackLayout`, `buildPage`, `fitWords`,
   `PAGES` and `THEMES`, all in every part.
4. **Styles**: insert `patch/style.css` just before the first `</style>`
   (the `.plate` rules, `text-wrap: pretty`, and the print styles).

Per file:

* **`part-1.html`, `part-2.html`, `part-3.html`**: apply the four edits
  (`apply.js` does it; Part 1 only after the Part Five session has finished
  with it). The anchored sections are identical in all three today.
* **`part-4.html`, `part-5.html`**: do not edit; rebuild from the patched
  `part-3.html` with `node build.mjs --save` in `part-4-build/`, and
  `BUILD_TOOLS=<folder with acorn, acorn-walk, postcss> node build.mjs --save` in
  `part-5-build/` (it is not installed in the repo; `npm i --prefix` a scratch
  folder). Verified in a scratch copy: the built script equals the directly
  patched one. **Heads-up:** rebuilding Part Four also adds two CSS lines that
  today's `part-4.html` lacks (`.setting .placing` and `@keyframes setDown`,
  from Part Three): older drift between the sources and the committed file,
  not from this patch. Check it is harmless before committing.
* **Parts 6 and 7**: built like Part 5 from `part-3.html`, so they inherit the
  layout and printing with no extra work. Verified with the new
  `part-6-build/` and `part-7-build/` (commit ade9da4) in a scratch copy: none of
  their `must()` anchors is in the patched code; with option A, Part Six's
  176-letter pages 1 and 3 show their second picture at 340-344 px with 24 px
  words at 1280 x 800 (21-23 px words at 1280 x 720), Part Seven page 3 at 326
  px, and all 19 sheets of Part Six fit in print (`built67/`).
* For production, keep only the chosen option's branch in `sidewaysLayout` (and,
  if A, the `.plate`/`L.alt` code in `buildPage` and the `.plate` CSS can go):
  the three-way switch exists for this comparison.

Checks to run afterwards (all in `tools/`): `survey.js DIR "Noto Serif"` (no
second picture left out at any tablet size), `stress.js DIR "Noto Serif"`
(Part Six's longest sentence), `interact.js DIR` (taps, swipe, bedtime light,
full screen, rotation), `pdf.js DIR part-N out.pdf` (every sheet fits).

## 5. Decisions for the director (or Aaron)

1. Which sideways option: A (recommended), B or C.
2. Which typeface the printed book uses. The PDF takes whatever serif the
   machine has (Liberation Serif here). Options: Noto Serif (matches his
   tablet; the files are in `fonts-dl/`), or a Palatino-like face. Either is
   loaded with `@font-face` only for printing (in the PDF script, or pinned from
   a CDN), so the screen is unchanged.
3. Vector PDF or 300 dpi page images: depends on the print service's
   instructions. Page size, bleed, safe margin and gutter also wait on the
   service (one setting, `PRINT`).
4. A phone held sideways still leaves out most second pictures, as it does
   today. Acceptable, or worth a follow-up?
5. Whether to add a "Print this part" button. Not needed for Chrome (its menu's
   Print works), but easier to find. Not in the prototype.

## 6. Files

* `built67/`: Parts 6 and 7 built from their build folders with the patched Part 3 (option A).
* `optA/`, `optB/`, `optC/`: all five parts with each option applied (open
  `optA/part-4.html` etc. in a browser). `base/`: untouched copies taken 18
  December. `built/`: Parts 4 and 5 rebuilt through `build.mjs` from the
  patched Part 3 (option A).
* `patch/`: the four patch pieces. `tools/`: `apply.js`, `build-all.sh`,
  `measure.js`, `stress.js`, `survey.js`, `interact.js`, `boots.js`, `shot.js`,
  `shot-noto.js`, `sizes.js`, `sheet.py`, `metrics.js`, `compare.py`, `pdf.js`,
  `pdf300.js`, `images300-to-pdf.py`, `join-pdf.py`, `pdfimgs.py`,
  `pdfexp.js`.
* `reports/`: survey, stress and interaction results per option.
* `buildtest/`: the scratch copy of the build folders used to prove the build
  route.
