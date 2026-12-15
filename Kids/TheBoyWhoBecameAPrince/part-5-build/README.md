# Part Five: how it is built

`part-5.html` is one self-contained file, like the other parts. These are the
sources it is put together from, kept here so any session can carry on. The
tools are adapted from Part Four's (`part-4-build/`, on the `part-4` branch).

- `src/`: everything new in Part Five, one file per subject. Each also appears
  in `part-5.html`, between `PART FIVE FILE` markers. `90-pages.js` is the
  page list, with the words exactly as in the Google Doc.
- `dev/`: drawings used only for checking (review sheets). Never built into
  the book.
- `borrow.json`: pieces taken from Parts One, Two and Four, and their new
  names.
- `build.mjs`: reads `part-3.html` for the engine and shared drawings, adds the
  above, and leaves out everything nothing uses. It needs `acorn`,
  `acorn-walk` and `postcss`, installed outside the book:

  ```
  npm i --prefix /some/tools/folder acorn acorn-walk postcss
  BUILD_TOOLS=/some/tools/folder node build.mjs        # out/part-5.html
  BUILD_TOOLS=/some/tools/folder node build.mjs --dev  # out/dev.html
  ```

  Then copy `out/part-5.html` to `../part-5.html`.
- `tools/check.mjs`: turns every page at seven screen sizes and measures the
  second pictures.
- `tools/shot.mjs`: a picture of one page of the book, exactly as it is seen.
- `tools/draw.mjs`: renders one drawing from the dev build, to look at it up
  close.

The tools use the Playwright that comes installed with Chromium.
