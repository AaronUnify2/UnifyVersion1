# Part Four, "The Road North": handover

For the Claude taking over as chief animator of Part Four. Written on
15 December 2026, with all 31 story pages and the end page drawn. Still to do: the Autumn page, the
cover and the five gags. Then Aaron reads it through with his son.

## 1. Where things stand

| Piece | State |
| --- | --- |
| Layout, engine, all 31 pages of final words | Done |
| Cast and places: the ogre, lion, mouse, old lord, both farmers, the windmill, the manor, the long room | Drawn, and Aaron approved them |
| Pages 1 to 4 | Done, and Aaron approved them |
| Pages 5 and 6 | Done and sent to Aaron. He said carry on |
| Pages 7 and 8 | Done, and Aaron approved them |
| Pages 9 and 10 | Done and sent to Aaron. He said carry on |
| Pages 11 and 12 | Done, and Aaron approved them |
| Pages 13 and 14 | Done and sent to Aaron. He said carry on |
| Pages 15 and 16 | Done and sent to Aaron. He saw page 16 (the rain) and asked for no changes |
| Pages 17 and 18 | Done and sent to Aaron. He said to carry on |
| Pages 19 and 20 | Done and sent to Aaron. He said to carry on |
| Pages 21 and 22 | Done and sent to Aaron. He said to carry on |
| Pages 23 and 24 | Done and sent to Aaron. He said to carry on |
| Pages 25 and 26 | Done and sent to Aaron. He said to carry on |
| Pages 27 and 28 | Done and sent to Aaron. He said to carry on |
| Pages 29 and 30 | Done and sent to Aaron. He said to carry on |
| Page 31 and the end page | Done and sent to Aaron. He hasn't commented yet |
| Page 31 | Words and layout only. Each shows its picture note as a sketch |
| Cover, Autumn page | Sketches |
| On the live site | Nothing. Part Four is only on the branch `part-4` |

**No handover is needed for now.** Aaron decided on 15 December that the same
Claude carries on, since it can push here itself. This file is kept up to date
in case that changes. **Next: the Autumn page and the cover, then the gags.** Aaron wants every page drawn before he reads it through with his son.

- The branch is **`part-4`**. `main` goes live within a minute or two of a
  push, so nothing unfinished goes there.
- The plan was to publish in three batches: pages 1 to 7, 8 to 18, 19 to 31.
  **Ask Aaron before the first one goes live.** Until then the unfinished pages
  would show as sketches to anyone who opens the link.

## 2. Start here

```
git checkout part-4 && git pull
cd Kids/TheBoyWhoBecameAPrince/part-4-build
npm install
pip install playwright pillow && playwright install chromium

node build.mjs           # writes out/part-4.html, the book, to check
node build.mjs --dev     # writes out/dev.html, which draw.py needs
node build.mjs --save    # also copies the book to ../part-4.html

python3 check.py                                       # every page, seven screen sizes
python3 draw.py a.png 1200x800 'p4Page6()' 2           # one drawing, close up
python3 draw.py v.png 600x500 'p4Vig6()' 1.5           # one second picture
python3 shot.py 7 1180x820 s.png 2                     # a real page, as it is seen
python3 taps.py 7 t.png 0.2,0.5,0.9,1.4                # taps everything and films it
```

`shot.py` and `taps.py` count screens, not story pages: the cover is 0, Autumn
is 1, so **story page n is screen n + 1**.

**Never edit `part-4.html` by hand.** Edit `src/`, build, and use `--save`.
Commit the sources and `part-4.html` together.

Read these, in this order:

1. This file.
2. `../part-4-plan.md`: the picture, second picture and taps for every page,
   the five gags, and what later parts copy.
3. `src/31-turnips.js` to `src/33-turnips.js`, to see how finished pages are
   written.
4. `../part-4-brief-from-part-one.md` (sections 1, 3, 4 and 5),
   `../part-4-brief-from-part-two.md` and `../part-4-suggestions.md`. Come back
   to their notes on a page before drawing it.
5. `../part-5-plan.md`, the table of what Part Five borrows from here.

## 3. What Aaron has decided

- **Two pages at a time.** Take the time to get each picture right on the first
  pass. Show him both, then wait for his go-ahead.
- **The story can be serious.** It isn't meant to be goofy. No jokes on the road
  pages (2 to 18). The five gags are on 19, 21, 24, 28 and 31, with Boots.
- **The ogre:** big, foolish, arrogant and short-term minded. Scary enough to
  chase off the old lord, too dumb to manage his lands.
- **Rain falls that same afternoon,** on page 16, with the king there. He will
  review it once it is drawn.
- **Second pictures** (the parchment diagrams beside the words) must make their
  point standing still, with nothing in them to tap.
- **Every tap and gag goes back to where it started.**
- **Don't edit Part Three.** Changes to any other part go through Aaron, because
  each has its own Claude.
- **Page 22:** the balance tips to "clever", with a dashed "help" in the empty pan.
- **Page 23 and 24:** Part Two's staircase of faces, with the old lord on the
  lady's step and everything else the same.
- **Page 31:** the ogre's moustache turns up on Boots's lip for a moment.
- **The house (19 to 31):** late afternoon, turning golden. Not night.

**The words.** The script is a Google Doc, and it has the final say. On
15 December all 31 sentences in `src/90-pages.js` matched it. Aaron and the
other Claudes edit that Doc, so if you can open it, compare the words before
each pair of pages. If you can't, work from `90-pages.js` and ask Aaron whether
anything has changed. Change the Doc only when he asks, and only Part Four.

## 4. How each pair of pages was made

1. Read the plan and the three briefs for those pages, and look at the pages
   in Parts One to Three that they echo.
2. Draw the big picture. Render it, look at it, and list what is wrong before
   fixing anything. Expect two or three rounds.
3. Draw the second picture the same way, then look at it about 230 pixels wide.
4. Crop in close at double size: hands, faces, overlaps, anything cut off.
5. Add the taps. Run `taps.py` and look at the film strips, not only the
   "back where it started" lines.
6. Run `check.py`. It has to end with `OK`. Then run `preview.py`, which has to say `OK` too
   (the chat's preview once jammed the page turning).
7. Look at the real page on a sideways tablet (1180x820) and a phone (390x844).
8. Build with `--save`, commit, push to `part-4`.
9. Send Aaron a picture of each page, a way to tap through them, and a short
   note: what is in the picture, the second picture, and the taps.

## 5. The engine, quickly

- Big pictures are SVG strings, 1200 x 800. Second pictures are 600 x 500, on
  `vigSheet(title, seed, 30)`.
- A page is one entry in `PAGES`, in `src/90-pages.js`:
  `{ text, theme, margin, art, vig, robin: [x, y, size, facingLeft], taps, note }`.
  Swap the `vigSketch(...)` for the real drawing and add `art`, `robin` and `taps`.
- `margin` is where Boots is: `'away'` to page 18, `'prints'` on 19, then back.
- To make something tappable: `<g data-tap="name47" data-px=".." data-py="..">`,
  with `name47: tapName47` in the page's `taps`.
- A tap function gets `c`: `c.once(el, class, ms)`, `c.pop(x, y, text, size, delay)`,
  `c.sparks(...)`, `c.later(fn, ms)`, `c.el`, `c.pg`.
- The animation is a CSS class in `src/style.css`. Put the position on an outer
  `<g transform>` and the animated class on an inner `<g>`, or they fight. Add
  each new class to the reduced-motion list.
- People: `person(SPEC, { face, altFace, arms: { L, R }, held, between, noFore })`.
  New arm poses go in `EXTRA_POSES`. `altFace` shows while the tapped group has
  the class `cheer`.
- `person()` draws the head over the hands. For a hand on a face or a head, draw
  it again on top (`propHand4`, `headHands4`, `beardHand`).
- Names: everything new ends in `4`, or in `4` and its page (`tapLid43` is page 3).
  The build stops if a name is already taken.

**Borrowing from Parts One and Two.** `borrow.json` is empty so far, and has
been tested. This pulls in drawings with everything they need, renamed:

```
{ "part-1.html": { "vigP20": "p1VigTooth" },
  "part-2.html": { "vigWhoToAsk": "vigWhoToAsk" },
  "css": ["atrest"] }
```

`css` names classes to bring from Part One. Take the `data-tap` out of any
second picture you borrow. Part Three's drawings are already there to call.

## 6. Pieces already made

| Piece | What it is | Use it on |
| --- | --- | --- |
| `bareMountain(cx, by, w, h)` | The mountain at its barest, without the loose logs | every road page |
| `morningSky(id, h)`, `longShadow`, `mist` | Early light | 1 to 7 |
| `northCoach(o)`, `windowPair4`, `openDoorWide` | The carriage, and who is in it | 13, 14, 17 |
| `northMap(title, seed, { coach, boots })` | The map of the north | 19, Part Five |
| `turnipFarm(o)`, `turnipCottage`, `henHouse`, `farmHedge`, `turnipRow`, `turnipPlant`, `turnip` | The turnip farm | 7, Part Six |
| `tiptoe(sp, dir, o)`, `sulker4(sp, dir, seatH, o)`, `bushel4` | Creeping, and sitting side on | 7 |
| `nightClock4(title, seed, broken)` | The farmer's night | 7 |
| `p4Balance(title, seed, { left, right, labels, tip })` | The balance. `tip` 0 is level; above 0 the right pan drops | 22, Part Five |
| `soupBowl4`, `loaf4`, `bed4`, `cupboard4` | Supper and furniture | 7 |
| `fineLines(svg, k)` | Thins the ink on anything drawn larger than about 1.6 times, or it looks heavy | every close-up |
| `pawTrail`, `alongCurve` | Prints along a curve | 19 |
| `windmillMill(o)`, `cuttersTent`, `campFire` | The windmill and the camp | 8 to 12 |
| `muddyBoots4`, `bootsBehind4`, pose `coin420` | The foreman's boots on the table; Boots from behind | 19, 20, 31 |
| `p4Staircase`, `goldChain4`, `unsentLetter4`, `hayHeap4`, `bigBooks424`, `ogreSole4`, `bootsEarsBack4`, `lowRoom421(light, dx)` | Part Two's staircase with any third step; a golden chain; the letter to the king; a haycock; the books with their names; the sole of his foot; Boots cross; the room from the floor | 21, 23, 24 |
| `PLACE427`, `ogreSide4`, `ogreSideHead4`, `bootsSitSide4`, `bootsCling4`, `ogreClothes4`, `clawMarks4`, `floorSmoke4`, `tinyCat4` | Where everything stands from page 27 on; the ogre and Boots from the side; Boots up the curtain; the empty coat and hat; claw marks; smoke | 27 to 31 |
| `bootsLick4`, `hatMarket4`, `hatMountain4`, `eveningSky4`, `manorGate({ open: true })` | Boots licking a paw, in his boots; the hat pictures; the evening sky; the gate open and broken | 20, 31, end |
| `bootsDangle4`, pose `dangle4` | Boots hanging by one paw | 29 |
| `ogreBack4`, `cutView425`, `logHeap4` | The ogre from behind; the cut-down woodlot and mountain; logs end on | 25 |
| `ogreRoarSide4`, `ogreArmAt`, `bigPuff4`, `runningLord4`, `BLOWN_LORD` | The ogre's head from the side, roaring; his arm from anywhere; a puff of smoke; the old lord running | 21, 22, 29 |
| `manorHouse`, `manorGate`, `longRoom(o)`, `ogre`, `ogreHead`, `lion`, `mouse`, `lordPortrait` | The ogre's house and cast | 19 to 31 |
| `FIELD_FARMER`, `FIELD_WIFE`, `FIELD_GIRL`, `FIELD_BOY`, `spade` | The muddy-field family | 13 to 17 |

Each has a comment above it in `src/` saying what its options are. To see the
approved cast sheets again, look at `dev/96-review.js` and render them with
`draw.py`.

**Still to draw:** the field in its five states, a swale cut in half, two
mountains in the rain, the three troubles, the staircase, the inside of the
carriage, the inside of the windmill, and the cover, Autumn and end pages.

## 7. Notes for the next two pages

**Page 7, "Slept like a log".** That same night. The cottage wall is cut away
and the farmer snores in bed. Outside, the robbers keep watch by lantern light
with their supper, and Part Three's `fox()` slinks off from the henhouse.

- **The second picture is ready:** `nightClock4('The Farmer’s Night', 407, false)`.
  Page 3's clock was dark and candle-bright by turns; this one is dark all the
  way round. Same size and place, so a child can compare them.
- Keep the farm's order from left to right: cottage, henhouse, hedge and road.
- `sleepyDog()` never once wakes up, on any page. Keep that going.
- The carriage has gone. The king, the prince and the princess aren't here.
- It is the first night picture in this part. `northMountain` takes
  `{ night: true }`, and Part Three's end page shows the dusk colours.
- Taps in the plan: the farmer snores, the fox tiptoes away, a robber munches.

**Page 8, "The saw that stood still".** Back to the same day, at midday: a hard
blue sky and bleached timber, so it feels like a new place after the farm.

- Very wide, from low down, so `windmillMill({ sawing: false })` towers. The
  sails whirl; the saw is still.
- The second picture, "How a Windmill Saws", starts a pair with page 9, where
  the cog is broken. Write it as one function with a `broken` option, so the two
  differ only there. Arrows all in one colour, four numbered steps.
- Measure the speed before adding detail. The sails turn all the time.

**Check early:** page 12 wants Part One's 3D mill with a windmill's upright
shaft. Nobody has tried that yet. If it fights back, draw a fresh interior at
the same angle.

## 8. What caught me out

- **`clipPath` ids and gradients** must be unique across the whole book. Use a
  counter or the page number.
- **A piece drawn inside a clipped group** (the top half of `tiptoe` or
  `sulker4`) disappears when it is animated out of it. Page 2's falling turnip
  is drawn twice for that reason.
- **The mountain's loose logs** looked like sticks poking out of people, so use
  `bareMountain` rather than `northMountain`.
- **Red on red:** the king vanishes against the carriage. Put his shadow on it.
- **The king is about 27% taller than the prince** whenever they stand together.
- **Scale:** robbers 336 and 214 tall, the turnip farmer 226, the king 300, the
  prince 236. Put people who stand together at one scale.
- **Labels** in second pictures at 24 or more.
- **Pages 5, 6, 12, 16, 19, 22 and 25** have the longest sentences. On a short
  sideways tablet (1180x735) their second pictures shrink to about 160 pixels
  wide, so draw those the boldest. Aaron has been told that pages 5 and 6 have
  tiny labels there, and may ask for bigger ones.
- **Taps** need to be about 44 pixels across on a phone. A see-through shape
  behind a small thing does it. `taps.py` prints the size.
- **The crowned robin** is on every page, standing on something.

## 9. Waiting on Aaron

1. The go-ahead for the Autumn page and the cover.
2. When Part Four should go live. He wants every page drawn first.
3. Part Three's end page will need a link to Part Four, and the contents page
   a link in place of "coming soon". (The "seven parts" wording is done: it
   came in from `main` on 16 December, with Part Five's first pages.)
4. Parts One to Three jam in the Claude app's preview because of one line
   (`history.replaceState`). Harmless on the live site; `build.mjs` shows the fix.
