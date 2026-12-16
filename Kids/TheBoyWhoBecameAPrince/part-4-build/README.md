# Part Four: how it is built

`part-4.html` is one self-contained file, like the other parts. These are the
sources it is put together from, kept here so any session can carry on.

**Taking over? Read `HANDOVER.md` first.** It has the state of every page, the
commands, what Aaron has decided, and notes for the next pages.

- `src/`: everything new in Part Four, one file per subject. Each also appears
  in `part-4.html`, between `PART FOUR FILE` markers.
- `dev/`: drawings used only for checking (the review sheets). Never built
  into the book.
- `borrow.json`: pieces taken from Parts One and Two, and their new names.
- `build.mjs`: reads `part-3.html` for the engine and shared drawings, adds the
  above, and leaves out everything nothing uses. Run `npm install` once, then
  `node build.mjs --save`.
- `check.py`: turns every page at seven screen sizes and measures the second
  pictures.
- `draw.py`: renders one drawing to a picture, to look at it up close.
- `shot.py`: a picture of one page of the book, exactly as it is seen.
- `preview.py`: opens the book the way a chat app's preview does (a frame with
  no web address of its own) and flips right through it and back. Run it before
  sending Aaron a file to try: the preview refuses things a browser allows
- `gags.py`: the timing of the five jokes with Boots, in seconds. Run it after a
  change, then build.
- `film.py`: one tap, pictured at exact moments with the clock stopped.
- `taps.py`: taps everything on a page, films it, measures how big each thing
  is to tap on a phone, and checks that it all goes back to where it started.
