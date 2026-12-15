# Part Four: how it is built

`part-4.html` is one self-contained file, like the other parts. These are the
sources it is put together from, kept here so any session can carry on.

- `src/`: everything new in Part Four, one file per subject. Each also appears
  in `part-4.html`, between `PART FOUR FILE` markers.
- `dev/`: drawings used only for checking (the review sheets). Never built
  into the book.
- `borrow.json`: pieces taken from Parts One and Two, and their new names.
- `build.mjs`: reads `part-3.html` for the engine and shared drawings, adds the
  above, and leaves out everything nothing uses. Needs `acorn`, `acorn-walk`
  and `postcss` (`npm i`). The paths at the top are for the workspace it was
  written in.
- `check.py`: turns every page at seven screen sizes and measures the second
  pictures.
- `draw.py`: renders one drawing to a picture, to look at it up close.
- `shot.py`: a picture of one page of the book, exactly as it is seen.
- `taps.py`: taps everything on a page, films it, measures how big each thing
  is to tap on a phone, and checks that it all goes back to where it started.

## Done so far

Pages 1 to 6, each with its second picture and its taps. Pieces made for them
that later pages use: `bareMountain`, `morningSky`, `northCoach`, `northMap`
(pages 1 and 19), `turnipFarm` and everything in it (2 to 7), `tiptoe`,
`sulker4`, `nightClock4` (pages 3 and 7: the second picture for page 7 is
`nightClock4(title, seed, false)`) and `fineLines`, which thins the ink lines
of anyone drawn close up.
`p4Balance(title, seed, { left, right, labels, tip })` is the balance for page 6,
page 22 and Part Five, page 7: what is in each pan, the words under them, and
how far it tips (0 is level and fair).
