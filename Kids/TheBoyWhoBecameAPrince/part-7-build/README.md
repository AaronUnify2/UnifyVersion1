# Part Seven: how it is built

`part-7.html` (Happily Ever After) will be one self-contained file, like
the other parts. These are the sources it is put together from. It is built
exactly as Part Six is (`part-6-build/README.md` has the longer story of the
tools and of borrowing from Parts One and Two); the tools here are the same
files.

Today every picture is a placeholder: a sketch of the page, and a
"picture to come" sheet with the second picture's title from the Doc.

## Building

The build needs `acorn`, `acorn-walk` and `postcss`, installed outside the
book (never in it: the repository is published as it is):

```
npm i --prefix /some/tools/folder acorn acorn-walk postcss
export BUILD_TOOLS=/some/tools/folder
node build.mjs          # out/part-7.html, the book
node build.mjs --dev    # out/dev.html, the book plus the review sheets in dev/
```

`out/` is git-ignored. Nothing here copies the book to `../part-7.html`:
that is done by hand (by the director) when a batch of pages is ready and
checked. Run the commands from this folder. The tools that open a browser
use the Playwright that comes installed with Chromium (set `NODE_PATH` to
its `node_modules` if `require('playwright')` can't find it). Never run
`playwright install`.

## What is here

- `src/05-border.js`: Part Seven's page border, the `ever` theme (pink
  roses, pairs of gold rings and little story books on the vine, the two
  rings in the corners). It plugs into Part Three's `ornament()` and
  `boss()` through `BORDER_CHARMS` and `BORDER_BOSSES`.
- `src/90-pages.js`: the page list, words exactly as in the Google Doc, and
  each page's `note` the Doc's picture note. The last line numbers the pages
  so the coloured capitals take turns.
- `src/style.css`: Part Seven's own styles (none yet).
- `dev/90-borrowed.js`: `devBorrowed7()`, a sheet of everything borrowed.
- `borrow.json` and `borrowed/`: drawings taken from Parts One, Four and Five.
- `build.mjs`: the book's settings (number, title, end page) are at the top.

The end page is the book's last screen: the Doc's closing words ("And they
all lived happily ever after." and "The End."), the book's final picture
(the family reading under the tree, from the Doc's last note) and the
second picture, seven books on a shelf. It links back to the contents.
"Years Later" is a season page between pages 1 and 2.

## The tools

The same as Part Six's:

- `node tools/check.mjs [--android | --all]`: every page at seven screen
  sizes (`--android`: seven Android sizes; `--all`: both), measuring the
  second pictures. Prints OK or PROBLEMS.
- `node tools/shot.mjs PAGE WxH out.png [scale] [file] [--motion]`: a page as
  it is seen. PAGE is a screen number, `pN`, `cover`, `end` or a season's
  title (`"Years Later"`); several with commas.
- `node tools/draw.mjs out.png WxH 'expression' [scale] [file]`: one drawing
  on a plain page, from `out/dev.html` or another book file.
- `node tools/taps.mjs PAGE out.png [times] [keys] [file]`: taps, films and
  measures each thing on a page.
- `node tools/words.mjs SCRIPT.txt [file]`: the words against the script
  (kept outside the repository), including the closing line on the end page.
- `node tools/borrow.mjs [part-N.html]`, `--try part-N.html name …`: makes the
  copies in `borrowed/` from `borrow.json`.

## Borrowing

As Part Six: a name Part Three has is drawn with Part Three's, unless
`borrow.json` gives it a new name. Each copy's first lines say which commit
it was made from and what it holds. Don't edit a copy; remake it.

Part One's first and last pictures (`sceneP1` as `p1Scene1`, `sceneP29` as
`p1Scene35`, `vigP1` as `p1Vig1`) are drawn with Part One's own boy and cat:
`boySit`, `bootsCat`, `head`, `face` and `catHead` are renamed (`boySit1`
and so on), because Part Three draws them differently. With those renamed
they match Part One dot for dot.

To borrow Part Six's drawings before `part-6.html` is in the book's folder,
take them from its build:

```json
"part-6-build/out/part-6.html": ["p6Page3"]
```

Build Part Six first; the copy then says it came from "an uncommitted
build". Once `part-6.html` is in the book, change the key to `part-6.html`
and remake the copy.

## Naming

Everything new ends in `7`, or `7` and the page (`p7Page3`, `tapRing73`),
so that it can't collide with Part Three, a borrowed copy or Part Six. The
build stops if a Part Seven name is already taken. Dev sheets end in `7`
too.

## What caught me out

- Page 3's long sentence pushed its second picture off sideways on tablets;
  it is set a little smaller (`big: .92`). Check with `tools/check.mjs --all`
  after changing words.
- At 1024x600 (small Android tablets) pages 2, 3 and 7 have second pictures
  under 150px; the layout work will look at that.
- Part One's page numbers are not its function names: page 1 is `sceneP1`,
  page 35 is `sceneP29`.
- `.blinklid` (Part One's blinking eyes) must start hidden; the tool copies
  styles for classes Part Three doesn't style, so it comes along in
  `borrowed/part-1.css`.
- The Doc ends "The End." with a full stop, so the end page does too.
