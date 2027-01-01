# Part Five: how it is built

`part-5.html` is one self-contained file, like the other parts. These are the
sources it is put together from, kept here so any session can carry on. The
tools are adapted from Part Four's (`part-4-build/`, on the `part-4` branch).

- `src/`: everything new in Part Five, one file per subject. Each also appears
  in `part-5.html`, between `PART FIVE FILE` markers. `90-pages.js` is the
  page list, with the words exactly as in the Google Doc.
  The numbers in `80-p16.js` and the rest are the printed page numbers
  up to 48; `80-p48b.js` is page 49, and from `80-p49.js` on they are one later
  (page 53 is `80-p52.js`). The older files, `30-` to `55-`, hold the pages that were
  kept from the first version, and the drawings the new pages share with
  them. Boots's own story with the empty pie tins, in the bottom corner of
  every page, is `24-corner-a.js` (cover to page 27) and `24-corner-b.js`
  (page 28 to the end). A file `80-pNN.css` holds that page's styles.
- `dev/`: drawings used only for checking (review sheets). Never built into
  the book.
- `borrow.json`: pieces taken from other parts. Today that is one file,
  `borrowed/part-4.js`.
- `borrowed/part-4.js`: a copy of the Part Four drawings Part Five uses (the
  carriage on the north road, the old lord's house, its gate and KEEP OUT
  sign, the long room, the bare mountain, the map of the north, the inside
  of the carriage, the ogre), cut down to just those and what they need. It
  is made from `../part-4.html`, and its first lines say at which commit.
  Don't edit it by hand: make it again with `tools/borrow4.mjs`. Part Five
  keeps a copy, rather than reading `../part-4.html` directly, so its pages
  only change when someone makes the copy again and checks them.
- `build.mjs`: reads `part-3.html` for the engine and shared drawings, adds the
  above, and leaves out everything nothing uses. It needs `acorn`,
  `acorn-walk` and `postcss`, installed outside the book:

  ```
  npm i --prefix /some/tools/folder acorn acorn-walk postcss
  BUILD_TOOLS=/some/tools/folder node build.mjs        # out/part-5.html
  BUILD_TOOLS=/some/tools/folder node build.mjs --dev  # out/dev.html
  ```

  Add `--save` and it is also copied to `../part-5.html`.

  While other parts are being edited, `BOOK_DIR` points the build (and
  `tools/borrow4.mjs`) at a frozen copy of `part-1.html` to `part-4.html`
  instead of the book's folder, e.g. one made with `git show`:

  ```
  BOOK_DIR=/some/frozen/folder BUILD_TOOLS=/some/tools/folder node build.mjs
  ```
- `tools/check.mjs`: turns every page at seven screen sizes and measures the
  second pictures.
- `tools/shot.mjs`: a picture of one page of the book, exactly as it is seen.
- `tools/draw.mjs`: renders one drawing from the dev build, to look at it up
  close.
- `tools/borrow4.mjs`: makes `borrowed/part-4.js` again from Part Four's
  page, giving the commit it is at:

  ```
  node tools/borrow4.mjs ../part-4.html COMMIT northCoach manorHouse …
  ```

  It takes the functions named, and everything they use that Part Three
  doesn't already have. The names in use today are listed in the file's
  first lines.

The tools use the Playwright that comes installed with Chromium.
