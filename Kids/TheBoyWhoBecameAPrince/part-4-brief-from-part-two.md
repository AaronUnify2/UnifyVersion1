# Part Four: a brief from the Part Two Claude

A hand-over note from the Claude session that built Part Two, for the Claude
that will build Part Four. Written on 15 December 2026, against the Google Doc
as it stood that day.

- **The Google Doc wins** wherever it and this brief differ. Aaron edits it,
  and the page notes there are newer than anything here.
- **The other Claudes are writing their own briefs** for Part Four, so read
  theirs too. This one is strongest on how Part Two was built, what Aaron
  caught in his read-throughs, and what Part Four can reuse.
- This file replaces `part-4-brief.md`, which I wrote for an older, 43-page
  Part Four that ran on to the wedding and the end of the book. Most of that
  has moved to Parts Five to Seven. Don't build it in Part Four.
- The Part Three Claude's `part-4-suggestions.md` was written before this
  rewrite. Where it says "the brief" and gives section numbers, it means the
  old `part-4-brief.md`.
  - Its "section 6, the tests" is section 9 here.
  - We agree on the late-afternoon house, the cover, the end page and the
    staircase of faces.
  - It raises questions this brief doesn't, so read its section 8 too.
- **Since then, the Part Four Claude has started.** Its `part-4-plan.md`
  (with Aaron's answers) is newer than this brief and wins where they
  differ. The Part One Claude's `part-4-brief-from-part-one.md` is here too.

**Aaron's answers to this brief's questions (15 December 2026):**
1. **Long words:** shorten them. Aaron then chose these words for pages 10,
   11, 12 and 15, and they are in the doc. They replace the versions in
   `part-4-plan.md`'s table for those four pages; page 14 keeps the plan's
   version. Each fits with the second picture at full size on the landscape
   tablet.
   - **10:** “Where did all the money go?” asked the prince. “The foreman sold
     it for next to nothing,” they mumbled.
   - **11:** “Never sell a tree for less than it’s worth,” said the prince.
     “Do things my way, and I’ll get your mill turning again.”
   - **12:** The prince carved a brand-new cog, the great saw sang again, and
     soon there were coins in the woodcutters’ pockets.
   - **15:** The prince remembered his books. “Dig long ditches across the
     hill, as level as a tabletop. They’re called swales.”
2. **The house, pages 19–31:** late afternoon, turning golden. Not night.
3. **The staircase of faces (pages 23 and 24):** the old lord takes the
   lady's step. Keep everything else identical to Part Two's drawing.
4. **Page 1:** an overnight stop just past the bridge is only a suggestion.
   The Part Four Claude decides.

## 1. What Part Four is now

- **Title:** "Part Four: The Road North" (a working title in the doc).
- **Length:** 31 story pages, plus a cover, one season page (Autumn, before
  page 1) and an end page.
- **Shape:**
  - **The hungry robbers,** pages 1–7: morning at a turnip farm (page 7 is
    that night).
  - **The broken windmill,** pages 8–12: midday.
  - **The muddy field,** pages 13–18: afternoon, ending in the carriage.
  - **Boots and the ogre,** pages 19–31: Boots alone at the old lord's house,
    ending with GULP.
- **Before it:** Part Three ends at the bridge. The carriage rolls north at
  dusk, with Boots racing ahead.
- **After it:** Part Five has the king telling the tale of the three kings in
  the carriage at sunset. They reach the house as night falls, and Boots is
  waiting on the doorstep. The prince gets the house in Part Five, the
  mountain grows back in Part Six, and the wedding is in Part Seven.

## 2. Read these first

1. **`CLAUDE.md`** at the repo root:
   - one self-contained HTML file, with no dependencies;
   - complete files;
   - test before calling it done;
   - merge to `main` and send Aaron the live URL.
2. **The Google Doc** "The Boy Who Became a Prince - Picture Book Script":
   - all of Part Four, with its Story notes and Notes for the illustrations;
   - the notes of Parts Five and Six, which copy things from Part Four
     (section 6);
   - Part Three's bridge pages (27–39) and its end page, which Part Four
     carries on from.
3. **In this folder:**
   - `part-3-plan.md`: how Part Three was built, since Part Four starts from
     its file;
   - `part-2-plan.md`: every decision made with Aaron on Part Two, including
     "Rules every page follows";
   - the other Claudes' Part Four briefs.
4. **The books themselves.** Screenshot a dozen pages each of `part-1.html`,
   `part-2.html` and `part-3.html` before drawing anything, so the style is in
   your eye. Look hardest at Part Three, pages 27–39 and its end page.

**How Aaron likes to work:**
- **Plan before code.** Plan, critique the plan, revise it, then ask him your
  clarifying questions before writing any code.
- **Publish as you go.** Build in stages, publish each to `main`, and send him
  the live URL.
- **His reading.** He reads with his son on a tablet in landscape, and comes
  back with a numbered list of fixes.
- **His words.** They are used exactly as written; the picture notes are
  guidance.
- **The doc.** Other Claudes edit it too. Only touch Part Four, and only
  when he asks.

## 3. How to build it

### Start from Part Three's file

- **One file: `part-4.html`.** Start by copying `part-3.html`, the newest. It
  has:
  - the engine: page turning, swipe, bookmarks, reduced motion and layout;
  - the border, the robin, and the margin Boots with his paw-print trail for
    when he is away (`awayPrints`, `margin: 'away'`);
  - most of the cast and places (section 5).
- **Keep the source in the file.** Part Three marks each of its source files
  inside the HTML, from `/* ==== PART THREE FILE: 05-margin.js ==== */` to
  `90-pages.js`. Do the same with `PART FOUR FILE`, so a new session can split
  the file back into its sources. The scratchpad doesn't survive.
- **Bookmark:** give Part Four its own key, `boyPrince.part4.v1.page`. Part
  Three's is `boyPrince.part3.v1.page`.
- **Remove what Part Four doesn't use,** but check for duplicate function
  names afterwards (section 9).

### Pages

**Each entry in `PAGES`** follows Part Three's format (see the comment at the
top of its `90-pages.js`):
- `text`, `theme` (border and paper), `margin`;
- `art` (the big picture, an SVG string 1200 × 800);
- `vig` (the second picture, 600 × 500, on `vigSheet(title, seed)`);
- `robin: [x, y, size, faceLeft]`;
- `taps`, and optionally `onShow` and `note`;
- season pages are `kind: 'chapter'`.

**Second pictures:**
- They follow Part Three's convention: a plain title, a hand-drawn diagram,
  labels at size 22–25, and nothing to tap.
- On the "serious pages" the doc says the diagram carries the idea, so give
  those diagrams real care.

### Taps

- **Marking a tap:** put `<g data-tap="key" data-px=".." data-py="..">` round
  the thing to tap.
- **The tap function gets `c`,** which offers:
  - `c.once(el, cls, ms)`: add a class that plays an animation;
  - `c.pop(x, y, words, size, delayMs)`: a speech pop;
  - `c.sparks(…)`;
  - `c.later(fn, ms)`: run something later, only if the page is still open.
- **Prefer CSS pose swaps** (an A and a B pose, toggled by a class) to
  JavaScript animation.
- **Search the file before naming a class.** Many are taken: `.beam`, `.nod`,
  `.sway`, `.jumper`, `.trundle`, `.gobble`, `.purr`, `.knowing`.

### Words long enough to shrink the second picture

On a landscape tablet, long words leave less room for the second picture,
which then shrinks. In Part Two, Aaron noticed it ("I can't see the calculated
risk image"), and the fix was cutting those pages to one sentence.

I put Part Four's words into Part Three's layout and measured the second
picture at three tablet sizes. In the landscape tablet (1180 × 820):

| Words | Pages | The second picture |
|---|---|---|
| up to about 120 characters | most pages | full size |
| 123–136 characters | 5, 6, 14, 16, 19, 22, 25 | about four-fifths |
| 152–171 characters | 10, 11, 12 (page 15, at 158 characters, wasn't measured but should be the same) | about three-fifths |

On the larger tablet (1366 × 1024), page 12's drops to half.

**Decided:** Aaron said to shorten them, and the doc has the shorter words
now. Measure again once the pages exist.

## 4. Who is where, and when

This is the thing Aaron has caught most often. Part Three's Claude found four
places where Part Two didn't fit Part Three's story, and every one had to be
redrawn.

| Who | Where in Part Four |
|---|---|
| **Boots** | A tiny figure far up the road on page 1. Away from the carriage on pages 1–18, so the margin Boots is a paw-print trail there. Alone at the house with the ogre on pages 19–31, so he is back in the margin from page 19. |
| **The prince, the king and the princess** | In the carriage on the road, pages 1–18. They never reach the house in Part Four. They arrive in Part Five, at nightfall. |
| **The queen** | Not on the journey, so not in Part Four. |
| **The robbers** | Pages 2–7. The same pair from the bridge: one tall, one short. Both are bareheaded, drawn as on Part Three, page 32 (`p3Page32`): the tall one bald on top with a few comb-over hairs, the short one with messy black hair. They stay bareheaded until Part Six, page 15. |
| **The turnip farmer** (nightcap, with his dog) | Pages 2–7. |
| **The muddy-field farmer and his family** | Pages 13–17. Give the two farmers clearly different looks (hat, colours, build), so children don't think they are one man. |
| **The woodcutters** | Pages 8–12. A crowd; the biggest one shakes the prince's hand on page 11. Part Three's end page shows their campfires at the foot of the mountain, so their tents and campfire by the windmill pay that off. |
| **The sneaky seller, the ogre, the lion and the mouse** | Pages 20–31. His muddy boots on the table are glimpsed through the window on page 19. |
| **The old lord** | Only in his crooked portrait (pages 19 and 22) and in small insets (22 and 23). Kindly, clever, a little frail, very red in the face. He does not come back. |
| **The fox** | Page 7: Part Three's fox (`fox`), slinking away from the henhouse. Comical, never a threat. |

**The light:**
- **Autumn season page:** late autumn.
- **Pages 1–7:** morning; page 7 is that night.
- **Pages 8–12:** midday.
- **Pages 13–18:** afternoon.
- **Pages 19–31:** the doc doesn't say. Part Five's carriage is at sunset and
  reaches the house as night falls, with Boots already on the doorstep. So I
  suggest late afternoon light, turning golden, at the house. Not candlelit
  night, which my old brief said. Aaron agreed on 15 December.
- **The mountain:** bare all through Part Four. Use Part Three's last stage
  exactly: `northMountain(…, CUTTING.later, { wash: true })`. That is
  "half the mountain" cleared, as page 10's words say. Don't invent a barer
  stage; Part Six owns the changes.

## 5. Reuse rather than redraw

Each repeated thing must be the very same drawing, so it looks identical.
Aaron catches things that change size or look between pages. In Part Two, a
fish and a loaf shrank from one page to the next, and he spotted both.

**Already in `part-3.html`:**
- **People:**
  - `PRINCE` and `princeCape`: the young man as a prince, from Part Three,
    page 35;
  - `KING`, `PRINCESS`, and `shyThenClap` (her shy peek, then a smile);
  - `ROBBER_TALL`, `ROBBER_SHORT`, `bigHatHead`, `floppyHat`;
  - `SELLER`, `sellerHead`, `SELLER_FACE` (the thin moustache, the long dark
    coat and the wide hat);
  - `WOODCUTTER`, `WOODCUTTER2`, `FARMER`, `SAWYER`, `FATHER`;
  - `guardRider`, `gallopHorse`;
  - `person`, the rig most people are drawn with.
- **Boots:** `bootsCat` (sit, beg, curl…), `bootsUp` (upright in his boots,
  with his bag) and `bootsDash`.
- **Animals:** `fox`, `littlestTurkey`, `frog`.
- **Places and things:**
  - `royalCarriage(o)`, with faces at the windows (`windowFace`) and
    `twoAtWindow` (the princess and the prince at one window);
  - `bridgeScene`;
  - `northMountain` with `CUTTING`;
  - `p3EndScene` (dusk on the north road);
  - `marketSquare` and `priceBoard` (the sneaky seller's tiny price);
  - `woodLens`, `lantern`, `logPile`, `stump`, `fir`;
  - `windmill`, the kingdom's little red-capped grain mill. Part Four's
    windmill sawmill must look different from it.
- **Second pictures to grow from:**
  - `p1VigSwap`: the market balance, from Part One, page 10;
  - `p1VigWheel`: the water-wheel diagram;
  - `p1VigCogs`;
  - `p1VigTreeForTree`: "cut one, plant one";
  - `p3Vig36`: "Two Roads North";
  - `p3Vig37`: "Who Is Cutting the Trees?", the spyglass on the seller;
  - `p3Vig38`: inside the carriage;
  - `planScroll`: "Boots's Plan".
- **Moments to copy from Part Three's pages:**
  - Page 10 (market stall and price sign);
  - Page 28 (the robbers on the bridge);
  - Page 30 (the young man in a mud mask);
  - Page 32 (the robbers bareheaded).

**Only in `part-2.html`:** "Who Do You Ask?" (`vigWhoToAsk`), the staircase of
faces from Part Two, page 12. Part Four's pages 23 and 24 need it. Copy it
across with what it uses: `FARMWIFE`, `MILLER`, `LADY_CONE`, `KING`, `head`
and `bigMark`. Note that its four steps are the farmer, the miller, **the
lady** and the king. The doc's page 23 says "farmer, miller, lord, king", with
the old lord's step left empty. **Aaron's answer:** the old lord takes the
lady's step. Everything else stays as Part Two draws it.

**Only in `part-1.html`:** Part One, page 24, the boy on a crate fitting a
freshly carved cog (`sceneP21`, `vigP21`), for Part Four, page 12. Part One's
function names don't match its page numbers, and Part Two reuses some names
for other pictures. So copy it across under a new name, as Part Three did with
`p1VigCogs`.

**Don't use `FOREMAN` or `lensView`.** They are an old drawing of the foreman
as a bearded man in a tall hat, and no page shows them. The foreman is the
sneaky seller, and the book only ever shows him as `SELLER`.

**The maps:**
- **The northern lands sit in the 3D map's blurred top band.** On the kingdom
  model (`kingdomModel`, `MAP`), the mountain is at map y 96 and the north
  bridge at y 199. Only the band from y 196 to 664 is sharp.
- **So draw the maps flat.** For the doc's "map again" (second pictures on
  pages 1 and 19), grow a flat parchment map of the northern lands from Part
  Three's `p3Vig36`. Carry its road on past the bridge to the turnip farm,
  the windmill, the muddy field and the house.
- **Never animate anything in a blurred band.** It makes the blur redraw on
  every frame.

## 6. Build these once: Parts Five to Seven copy them

The doc's notes for the later parts copy several things from Part Four. Build
each as one named function, then list the names in your plan file (with what
each takes), so the later Claudes can copy them exactly.

| Piece | Part Four pages | Copied later |
|---|---|---|
| **The market balance** (supper and a bed against a lantern and a spade) | 6 | Part Five, page 7: the second king's deal is drawn the same way, so children see the prince did what the king did. Grow it from `p1VigSwap`. |
| **The windmill sawmill** | 8–12 | Part Five, page 16 (the third king sees a windmill abroad) and page 22. |
| **The swales** (the field from above, and a swale cut in half) | 13–17 | Part Five, pages 16 and 22. |
| **Two mountains in the rain** | 14 | Part Six, page 5. |
| **The three troubles ticked off** | 18 | Part Five, page 22, lines them up against the three kings' gifts. Draw them like Part Two's "Boots's Plan" (`planScroll`), so they mirror Boots's three favours. |
| **The staircase of faces** | 23, 24 | The doc's "golden chain" (Part Five, pages 12, 20 and 25) copies Part Two, page 12, so keep Part Four identical to Part Two's. |
| **The old lord's house** | 19–31 | Part Five, pages 23–26, and Parts Six and Seven. Give it options: tidy or ogre-ruined (log piles, trampled garden, crooked KEEP OUT sign), and the light. |
| **The turnip farm** | 2–7 | Part Six: the robbers work on the farm and end up reading under a tree. |
| **The bareheaded robbers** | 2–7 | Until their new hats in Part Six, page 15. |
| **The ogre's empty coat and hat** | 31 | Possibly in Part Five, if the house is seen inside. |

## 7. Gags

**The doc's rule for Part Four** (in its Notes for the illustrations):
- **Where the gags go:** pages 19, 21, 24, 28 and 31, when Boots is at the
  house.
- **The serious pages:** 2–18 and 22, 23, 25 and 26, where the diagram
  carries the idea.
- **The rest:** pages 1, 20, 27, 29 and 30 aren't named either way. Give
  them ordinary taps.

**What Aaron has learned from his son:**
- **What makes him laugh hardest** (Aaron, 15 December): "when something
  funny happens with Boots when you tap something else". On Part Two, page 9,
  tapping the turkey now makes it peck Boots's tail. Make the trigger
  something other than Boots wherever you can.
  - The doc's KEEP OUT sign (page 19), stack of books (24) and curtains (28)
    already work this way.
  - On page 21, I'd let a tap on the ogre set off Boots's huge yawn too, not
    only a tap on Boots.
- **What didn't land:** Part Two's CRACK! by the fire, where a loud noise
  made a sleeping Boots leap up. It has gone to Part One's wheelbarrow page.
  A startle on its own isn't enough; the funny part is cause and effect the
  child can see.
- **Why gags matter at all:** at an evening reading, his son kept tapping,
  looking for something funny. Most taps did one small thing (a sway, a
  sparkle, a word), and that wasn't enough.

**The shape** (Part One, pages 25–27, is the model):
- Something sets it off, Boots reacts, and there is a payoff.
- A pop word at each step, so the beats read without the words ("ah…
  ah… ACHOO!").
- About five seconds, gentle (nobody gets hurt), and it plays again on the
  next tap.

**How Part Two builds one:**
- **Ignore a second tap mid-gag.** Start the tap function with
  `if (c.pg.classList.contains('X')) return;`, then call
  `c.once(c.pg, 'X', 4800)`.
- **Time the moving parts together.** Give each moving part its own CSS
  keyframes, all 4.8 s long and keyed to the class on the page
  (`.X .part { animation: … }`), with the beats at the same percentages.
- **Time the pops and sparks to the beats.** Use `c.pop(x, y, text, size,
  delayMs)` and `c.later(() => c.sparks(…), ms)`.
- **Use two groups for placement and animation.** Put the transform attribute
  on an outer `<g>` and the CSS animation on an inner one, or the animation
  replaces the placement.
- **Let the gag win.** Give its CSS rule more classes than the ordinary
  taps' rules, so if a child taps something else mid-gag, the gag still
  plays.
- **Test it as a film strip** at several moments, and close up on the small
  parts (eyes, nose, tail).

**Ordinary taps on the serious pages:**
- Two or three gentle taps that belong to the story, such as a lantern
  swinging, a cog's loose tooth wobbling, or a "hmm…".
- Pop words short, in the character's own voice, and funny where they can
  be. Aaron's own example from Part Two: tap the princess at the rats feast,
  and she says "I'm not eating rats!"

## 8. Page by page

The doc gives each page's words, picture and second picture. These notes add
only what to reuse, what must match, and things to check.

**Cover.**
- A medallion like Parts Two and Three (`sceneCover3`).
- I suggest the carriage on the north road, Boots racing far ahead, and the
  bare mountain with the old lord's house small at its foot.

**Autumn (season page).**
- The north road past the bridge in late autumn: falling leaves, geese flying
  south, log carts, and the woodcutters' smoke at the mountain's foot.
- Boots at most a speck far up the road.

**1. The carriage over the bridge.**
- Use `bridgeScene` and `royalCarriage`. Since Part Three, page 31, the
  horse is properly harnessed, with a driver on the box.
- **A suggestion (Aaron leaves it to you):** Part Three's last pages already
  have the carriage past the bridge at dusk. For it to be "just over the
  bridge" in the morning, they must have stopped for the night just past it.
  A small sign of that (the horse at a nosebag, a dying campfire) would make
  it read right.
- **2nd:** the flat map of the north (section 5).

**2–4. The robbers in the turnip patch.**
- Build the turnip farm once (cottage, henhouse, turnip patch).
- Draw the robbers bareheaded as on Part Three, page 32.
- **Page 3:** the king listens from the carriage step, standing as on Part
  Three, page 37. Build the night clock once, because page 7 brings it back.

**5. The robbers recognise the prince.**
- **The inset:** Part Three's bridge (`bridgeScene`) and the robbers in their
  hats, as on page 28.
- **The laugh:** Part Three doesn't show them laughing at him yet (the doc
  saves that for later). Draw the laugh here, and tell Aaron, so Part
  Three's later change matches it.
- **2nd:** the muddy young man (Part Three, page 30's mud mask) beside the
  prince (`PRINCE`, `princeCape`) with the king.

**6. The deal.**
- **2nd:** the market balance. Part Five, page 7 copies this exactly
  (section 6).

**7. The farmer sleeps.**
- A cutaway at night: the robbers with a `lantern`, and the `fox` slinking
  off.
- **2nd:** the night clock again.

**8–9. The windmill.**
- Build the windmill sawmill once. Make it big and wooden on the lower
  slopes, with log piles, the saw, and the woodcutters' tents and campfire.
- Keep the sails at a size that turns smoothly on the tablet.
- **2nd, page 8:** draw it in the style of Part One's water-wheel diagram
  (`p1VigWheel`), so the two read as family.
- **2nd, page 9:** the same diagram with the broken cog, at the same angle
  as Part One's broken cog. Part Three, page 14 did the same.

**10. "Half the mountain".**
- The bare slopes (`CUTTING.later`).
- The price sign must be `priceBoard` exactly as on Part Three, page 10.

**11. The prince's way.**
- **2nd:** a list with ticks. Use Part One's "cut one, plant one" icons from
  `p1VigTreeForTree`.

**12. The new cog.**
- Posed and framed like Part One, page 24 (`sceneP21`): the prince on a crate
  fitting the cog.
- The king impressed, the princess smiling.

**13–17. The muddy field.**
- Build the field once, in states: seeded rows, muddy channels, swales dug,
  swales brimming in rain, and bushes on the banks.
- **Page 14:** the two mountains in the rain are copied by Part Six.
- **The princess:** she warms up a step at a time, as she did with Boots in
  Part Two. Plan her steps across the part so each is a little warmer: her
  smile on page 12, "new interest" on 17, a blush on 18.

**18. In the carriage.**
- Inside the carriage, as Part Three's `p3Vig38` lays it out.
- **2nd:** the three troubles ticked off, drawn like `planScroll`.

**19. The house** (gag: the KEEP OUT sign).
- Build the house once with its options (section 6).
- Through the window: muddy boots on the polished table, and the crooked
  portrait.
- **2nd:** the flat map again, with Boots's paw-print trail racing ahead to
  the house.

**20. The seller at his table.**
- `SELLER` exactly as Part Three draws him.
- **2nd (the detective board):** the three places we have seen him:
  - Part Three, page 10's market stall with its price sign;
  - Part Three, page 37's spyglass picture (`p3Vig37`);
  - here, at the table.
  Copy the first two drawings rather than redrawing them.

**21. He grows into an ogre** (gag: Boots's yawn).
- One thin moustache on the seller, the ogre, the lion and the mouse: Part
  Three's `sellerHead` moustache.
- The ogre keeps the seller's wide hat with its red band, now tiny on his
  huge head. His long dark coat bursts at the seams.
- Silly, not scary.
- Hide each change behind a puff of smoke, never a ghostly fade.

**22–23. The old lord.**
- Keep the insets small and kind.
- **2nd, page 22:** the clever-and-strong balance. Use the same balance as
  page 6, so they read as family.
- **2nd, page 23:** the staircase (section 5).

**24. "I know best!"** (gag: the stack of books).
- **2nd:** the staircase broken at the ogre's step.
- The unsent letter could look like the lady's letter on Part Two, page 13.

**25–26. The woodlot.**
- **2nd, page 25:** grow it from `p1VigTreeForTree`.
- **2nd, page 26:** a simple count of trees falling to none.

**27. "Even a lion?"**
- Boots sitting politely, his tail curled round his boots (`bootsCat`).

**28. The lion** (gag: the curtains).
- A puff of smoke when the page opens.
- Make the curtain tap a full gag: the rail sags, Boots swings, and the rail
  springs back.

**29. Boots strolls down the curtain.**
- His eyes half closed, as if he doesn't care. This is one of the few places
  where Boots's sleepy look is on purpose. Everywhere else his eyes are open
  and bright.

**30. The mouse.**
- A puff of smoke when the page opens.
- The sentence runs over the page turn, so leave the right side open.

**31. GULP** (gag: lick, hiccup "squeak!", innocent look).
- Boots sits on the ogre's empty coat and the seller's small hat: the same
  coat and hat as pages 20–21.
- The gulp stays off the page.

**End page.**
- The doc's words: "End of Part Four. Next: Part Five, The Tale of the
  Three Kings."
- The doc gives no picture. I suggest Boots settling on the doorstep in the
  golden evening, with the carriage lamps far down the road, since Part Five
  ends with him waiting there. Ask Aaron.
- Links: "back to the contents", and to Part Five once it exists.

## 9. Tests that caught real problems

Run all of these before each publish:

1. **Turn every page** from the cover to the end, with no console errors.
2. **Click every tap with a real mouse click** (`page.mouse.click`), not
   `dispatchEvent`. In Part Two, a wide transparent stroke silently covered a
   tap.
3. **No function name defined twice:** run `grep "^function"`, then `sort`,
   then `uniq -d`. Part Two once had two `tapKingfisher`s. The later one
   silently replaced the first, so one page would have played another page's
   dive.
4. **Every robin stands on something,** never floating. Check them on a crop
   sheet.
5. **Every second picture shows at every tablet size,** and how big it is
   (section 3).
6. **Landscape tablet first,** then portrait tablet and phone. Then check
   with reduced motion on.
7. **Speed:**
   - aim for a median frame time of 33 ms or less, at a 4× slower CPU, while
     taps play;
   - always measure the old version alongside the new, because the machine's
     own speed varies from day to day;
   - avoid blur filters on many elements.
8. **Small parts up close.** Aaron has caught a turkey's crest over its beak,
   drumsticks the wrong way up, and a neck lifting out of a bag with its
   cut-off end showing. Anything that moves on a tap must reach well down
   into whatever hides it.
9. **A contact sheet of every page** for Aaron.

## 10. Working alongside the other parts

**You own `part-4.html`,** plus a `part-4-plan.md` for your decisions.

**The contents page and Part Three's end page:**
- In `index.html`, Part Four says "coming soon". Change it to a link.
- Part Three's end page says "Next: Part Four" with no link. That page
  belongs to the Part Three Claude, so ask Aaron to have them add the link in
  their own source. Otherwise their next build quietly overwrites yours. This
  happened once to a link in Part Two, and was caught only because the merge
  was checked.

**Fixes in other parts go through Aaron.** If Part Four needs a change in
another part, write it up as a numbered list of small changes and send it to
him. The owner makes the change, and you take a fresh copy from `main`
afterwards.

**Google Doc edits:**
- Only touch Part Four, and only when Aaron asks.
- Read the doc again right before each guarded write, and use that read's
  revision ID, because other sessions edit it too.

**Merging:** merge `origin/main` before every push to `main`, because several
sessions push to it.
