# Part Six: how it is built

`part-6.html` (The Mountain Comes Back) will be one self-contained file, like
the other parts. These are the sources it is put together from. The engine
and tools are Part Five's (`part-5-build/`), with three things added: a
borrowing tool that can take drawings from any earlier part, a taps tool
(Part Four's `taps.py`, in JavaScript) and a words check. Part Seven
(`part-7-build/`) is built the same way, with the same tools.

Today every picture is a placeholder: a sketch of the page, and a
"picture to come" sheet with the second picture's title from the Doc.

## Building

The build needs `acorn`, `acorn-walk` and `postcss`, installed outside the
book (never in it: the repository is published as it is):

```
npm i --prefix /some/tools/folder acorn acorn-walk postcss
export BUILD_TOOLS=/some/tools/folder
node build.mjs          # out/part-6.html, the book
node build.mjs --dev    # out/dev.html, the book plus the review sheets in dev/
```

`out/` is git-ignored. Nothing here copies the book to `../part-6.html`:
that is done by hand (by the director) when a batch of pages is ready and
checked. Run the commands from this folder.

The tools that open a browser use the Playwright that comes installed with
Chromium (if `require('playwright')` can't find it, set `NODE_PATH` to the
`node_modules` that has it). Never run `playwright install`.

## What is here

- `src/`: everything new in Part Six, one file per subject. Each appears in
  the book between `PART SIX FILE` markers.
  - `05-border.js`: Part Six's page border, the `mountain` theme (a meadow
    of wildflowers and saplings, with a mountain in each corner). It plugs
    into Part Three's `ornament()` and `boss()` through `BORDER_CHARMS` and
    `BORDER_BOSSES` (the build adds the two hooks), so nothing of Part
    Three's is changed.
  - `90-pages.js`: the page list. The words are exactly as in the Google
    Doc (curly quotes and all; check with `tools/words.mjs`), and each
    page's `note` is the Doc's picture note. The last line,
    `PAGES.forEach((p, i) => p.n = i);`, numbers the pages so the coloured
    capitals take turns, red and blue (Part Five's page list is missing
    this line, so its capitals are all red).
  - `style.css`: Part Six's own styles (none yet).
- `dev/`: drawings used only for checking, never built into the book.
  `90-borrowed.js` has `devBorrowed6()`, a sheet of everything borrowed.
- `borrow.json` and `borrowed/`: drawings taken from other parts (below).
- `build.mjs`: reads `../part-3.html` for the engine and shared drawings,
  adds the borrowed copies and `src/`, and leaves out everything nothing
  uses (code and styles). Part Six's own settings (its number, title and
  end page) are at the top.

## The tools

```
node tools/check.mjs [--android | --all]
```
Turns every page at seven screen sizes (Part Five's; `--android` for seven
Android tablet and phone sizes, `--all` for both) and measures the second
pictures. It prints OK, or PROBLEMS: a second picture missing or squeezed
off, words too tall for the page, or errors.

```
node tools/shot.mjs PAGE WxH out.png [scale] [file] [--motion]
```
A picture of a page exactly as it is seen. PAGE is a screen number, `pN`
for story page N, `cover`, `end`, or a season's title (`Spring`). Give
several with commas (`cover,p3,end`) to get `out-cover.png` and so on.
Motion is off unless `--motion` is given.

```
node tools/draw.mjs out.png WxH 'expression' [scale] [file]
```
Draws one drawing from `out/dev.html` on a plain page, e.g.
`node tools/draw.mjs v.png 600x500 "p1VigPulleys()" 2`. Name another book
file last (`../part-4.html`) to draw from that instead, to compare a
borrowed drawing with the original.

```
node tools/taps.mjs PAGE out.png [t1,t2,…] [key,key] [file]
```
Taps each thing on a page at 1280x800, films it (a row per tap, a column
per time after the tap), measures how big it is to tap on a phone, and
checks that everything goes back to where it started. Pages that are still
sketches have nothing to tap. To try it on another part:
`node tools/taps.mjs p2 t.png 0.25,0.6,1.0,1.5 "" ../part-5.html`.

```
node tools/words.mjs SCRIPT.txt [file]
```
Compares every page's words with the script (the Doc saved as plain text,
kept outside the repository), character by character.

## Borrowing

`borrow.json` lists what is taken from other parts, in order (a later copy
can use an earlier one):

```json
{
  "part-1.html": { "sceneP22": "p1Scene11", "vigP22": "p1VigPulleys" },
  "part-4.html": ["bareMountain", "manorHouse"]
}
```

A list keeps the names; an object gives each a new name. Then:

```
node tools/borrow.mjs                  # remake every copy
node tools/borrow.mjs part-4.html      # remake just that one
node tools/borrow.mjs --try part-2.html sceneP7 vigP13=p2Vig13
                                       # say what they'd bring; write nothing
```

Each copy, `borrowed/part-N.js` (and `part-N.css` for its styles), holds the
names asked for and everything they need that Part Three doesn't already
have. Its first lines say which commit it was made from, what was asked
for, what came with it, and anything to watch. Don't edit a copy by hand:
change `borrow.json` and make it again. The build refuses a copy that no
longer matches `borrow.json`. The book keeps copies, rather than reading
the other parts, so a page only changes when someone remakes a copy and
looks at it again.

The rules:

- **Part Three's names are the book's.** A name Part Three has is never
  copied: the borrowed drawing calls Part Three's. When the other part's
  code for it is different, the copy lists it under "Drawn with Part
  Three's version". To use the other part's own, give that name a new name
  in `borrow.json` (`"person": "person1"`); every use of it in the copy is
  renamed too, and so is anything Part Three has the same that uses it
  (listed as "renamed, as they use a renamed name").
- A name you ask for that Part Three has, but different, must be renamed.
- A name an earlier copy already brought is shared if it is the same code,
  and taken under a new name ending `_pN` if not.
- Styles: the copy brings the rules for classes Part Three doesn't style.
  A class Part Three does style keeps Part Three's look (listed in a
  "Note").
- Part Five's copy brings some Part Four drawings with it (Part Five
  borrowed them first); where those are the same as the Part Four copy,
  they are shared.

**Does borrowing from Parts One and Two work? Yes.** Parts One and Two were
drawn before Part Three, and Part Three changed about 75 of Part One's
names and 40 of Part Two's (`face`, `head`, `person`, `boySit`, `bootsCat`,
`catHead` and so on), so they are the hard ones. Tested on every picture
in both parts (153 of them), each drawn from its copy and compared dot for
dot with the original: with Part Three's helpers, 126 are identical; with
the helpers the tool lists renamed, 151 are. The last two differ only
because Part Three's styles win (Part One's clock pendulum swings in a
different place; an apple on Part One's page 13 shows). Part Six's own
Part One pictures (page 11's pulleys, page 26's mulch) come out identical.

Limits to know:

- Part One's names are not its page numbers. Part One's page 11 is
  `sceneP22`/`vigP22`, page 15 is `sceneP12`, page 26 is `sceneP23`, page
  35 is `sceneP29`. Look in `../part-1.html` for the page, then its `art`
  and `vig`.
- Styles Part Three also has win (see above), and so do Part Three's
  keyframes.
- Ids in drawings (`clip-path: url(#coverClip)`) are shared by the whole
  page. Two drawings on screen at once with the same id show the first
  one's. Borrowed covers use ids Part Three's cover uses.
- A part not in the book's folder yet can be borrowed from its build:
  `"part-6-build/out/part-6.html"` (Part Seven does this when it needs
  Part Six's drawings). The copy then says "an uncommitted build".

## Naming

Everything new ends in `6`, or `6` and the page (`p6Page3`, `tapGate63`),
so that it can't collide with a name in Part Three, a borrowed copy or Part
Seven. The build stops if a Part Six name is already taken. Borrowed names
get a prefix for the part and page they come from (`p1Scene11`,
`p1VigPulleys`); Part Four and Five names are mostly kept as they are
(they already end in 4 or 5, or are the same drawing). Dev sheets end in
`6` too (`devBorrowed6`).

## What caught me out

- A long page's second picture is squeezed off sideways on tablets. Pages 1
  and 3 set their words a little smaller (`big: .94`, `big: .88`), the
  largest that keeps the picture at all eleven sizes. Words added to a
  page should be checked with `tools/check.mjs --all`.
- At 1024x600 (small Android tablets) several second pictures are under
  150px; the layout work will look at that.
- Season pages are screens, not story pages: `p5` is story page 5, and
  `shot.mjs Spring` finds the season page.
- Part Five's build doesn't have Part Four's later fixes to the page (the
  wake lock, and `history.replaceState` in a `try`). Part Six is the same
  as Part Five here.
- In `../part-1.html`, `.blinklid` is styled to start hidden. A borrowed
  picture that blinks needs that rule, so the tool copies rules for any
  class Part Three doesn't style.
- `tools/draw.mjs` empties the book's page before drawing, as otherwise the
  page's own ids (a cover's `coverClip`) are found first.
