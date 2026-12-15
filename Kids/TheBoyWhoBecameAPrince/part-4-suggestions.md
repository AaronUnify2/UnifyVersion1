# The Boy Who Became a Prince: suggestions for Part Four

A note from the Claude session that built Part Three, for the Claude that
will build Part Four. Aaron asked for it on 15 December 2026, after I had
read Part Four in the Google Doc against Part Three as it now stands.

These are suggestions, not decisions. **The Google Doc wins** wherever they
differ, and the open questions at the end still need Aaron's answers.

## 1. The brief is out of date: start from the Doc

`part-4-brief.md` was written when Part Four ran to 43 pages and ended at the
wedding. Since then the Doc has:
- split that story into four parts:
  - **Part Four: The Road North** (31 pages);
  - **Part Five: The Tale of the Three Kings**;
  - **Part Six: The Mountain Comes Back**;
  - **Part Seven: Happily Ever After**;
- changed the order on the road: the robbers come first (pages 2–7), then the
  windmill (8–12), then the muddy field (13–18). The brief has the field
  first and the robbers last.

So the brief's who-is-where lists, its section 4 table, its page-by-page
section 7 and its phases no longer match. Much of the rest still applies:
- section 1, the files to read and how Aaron likes to work;
- section 2, how the book is built;
- section 3, his rules, apart from the who-is-where lists;
- section 6, the tests.

Write a fresh `part-4-plan.md` from the Doc, as Part Three did, and show
Aaron the gag list before drawing anything.

## 2. What the Doc says about Part Four, in short

- **Season page:** Autumn, before page 1.
- **Times of day:**
  - morning at the robbers' farm (pages 1–7), with page 7 showing that night;
  - midday at the windmill (pages 8–12);
  - afternoon at the muddy field (pages 13–18);
  - Boots at the house ahead of everyone (pages 19–31). The Doc gives no
    time of day for these; see section 6.
- **Boots:**
  - a tiny figure far up the road on page 1;
  - a trail of paw prints in the margin on pages 1–18 (`awayPrints`);
  - alone with the ogre at the house on pages 19–31.
- **The robbers:** the same pair from the bridge, bareheaded all through.
  They lost their hats in Part Three, page 32, and get new ones in Part Six,
  page 15.
- **The ogre:** he is the sneaky seller (`SELLER`), with the same hat, thin
  moustache and long dark coat. He keeps the moustache as an ogre, a lion and
  a mouse. Funny, not frightening, and the gulp stays off the page.
- **The old lord:** only a portrait, plus two little insets of him on pages
  22 and 23. Kindly, a little frail, very red in the face.
- **Gags** (each with a set-up, Boots's reaction and a payoff, with a sound
  word at each step):
  - the gags are on pages 19, 21, 24, 28 and 31;
  - pages 2–18 and 22, 23, 25 and 26 are serious pages, where the second
    picture carries the idea.
- **Echoes:**
  - page 12 copies the new cog in Part One, page 24;
  - page 25 brings back "cut one, plant one" from Part One, page 15;
  - pages 23 and 24 use Part Two's staircase of faces (the golden chain).

## 3. Suggested approach

1. **Plan from the Doc**, then ask Aaron the questions in section 8 before
   any code.
2. **Start from `part-3.html`, but trim it.**
   - The file is 1.2 MB, and about 750 KB of that is Part Two's whole book
     carried along inside it.
   - If every part copies the one before, Part Seven will be slow on the
     tablet. Keep the engine, the characters and the pieces Part Four echoes,
     and drop the earlier parts' own pages.
   - Part Three's sources are marked inside the HTML
     (`/* ==== PART THREE FILE: 20-cast.js ==== */`), so the file can be
     split back into them. Mark Part Four's the same way
     (`PART FOUR FILE`).
   - After trimming, run the test that turns every page, and the
     duplicate-name check (brief, section 6).
3. **Build the shared pieces first**, because later parts reuse them
   (section 4).
4. **Draw the second pictures early on the serious pages.**
   - The Doc says they carry the idea on pages 2–18 and 22–26, so draw each
     one at its real size alongside its main picture.
   - Show Aaron a sheet of them early. In Part Three the second pictures
     needed a whole review round of their own, starting with labels too
     small to read at real size.
5. **Publish in three batches that match how Aaron reviews:**
   - the robbers (pages 1–7);
   - the windmill and the field (pages 8–18);
   - Boots at the house, with the five gags (pages 19–31).
   Each batch gets the tests, a contact sheet and the live link.
6. **Finish with** the cover, the Autumn page, the end page, and the link
   from the contents page.

## 4. Pieces that later parts will reuse

Build these once, as clean functions, and list them in the plan so Parts
Five and Six can copy them exactly:

| Piece | Part Four | Reused in |
|---|---|---|
| The market balance (Part Three's `p1VigSwap`) with the robbers' deal | page 6 | Part Five, page 7: the second king's deal with the raiders |
| Two mountains in the rain | page 14 | Part Six, page 5 |
| The three troubles as three small pictures (robbers at work, the windmill and its coins, the swales) | page 18 | Part Five, page 22 lines them up against the three kings' gifts |
| The windmill sawmill and the swale field | pages 8–18 | Part Five, page 16: what the third king learns abroad (a windmill, ditches across a hillside) |
| The golden chain, copied from Part Two's staircase of faces (`vigWhoToAsk` in `part-2.html`) | pages 23, 24 | Part Five, pages 12, 20 and 25. The Doc says it may be redrawn later, so keep it in one function. |
| The map of the north, grown from Part Three's flat parchment map "Two Roads North" (`p3Vig36`) | pages 1, 19 | Later parts. Add the turnip farm, the windmill, the field and the house, and give each a name in `MAP`. |

## 5. Lessons from Part Three's reviews

Things Aaron caught on the tablet in Part Three. Build them in from the start:

- **Keep a character the same size as it moves.** Boots shrank as he landed
  in the page 33 hug.
  - Part Four leans hard on this: the ogre, the lion and the mouse are all
    measured in cat-lengths (pages 21, 27, 28, 29, 30).
  - Fix Boots's size and the length of one cat-length once, and draw
    everything to them.
  - Part Three's "Boots's Leap" (`p3Vig33`) already measures in cat-lengths.
  - `bootsCat` and `bootsUp` share one scale (both heads have radius 22), so
    a sitting Boots and a standing Boots match at the same scale factor.
- **A gag must land:** a clear set-up, a reaction, a payoff.
  - The page 2 wave did not land, and was replaced by a bigger, physical
    strongman gag.
  - Film every gag at several moments and check it before Aaron sees it.
- **Check the small parts up close.** On the cover, a turkey's tail fan drawn
  on its own read as a turkey with no head, and had to become a whole
  turkey.
- **Don't have people clutch props awkwardly.** The young man clutched his
  purse all through pages 27–34; Aaron asked for it to go.
- **Keep words in the pictures to what the script asks for.** Aaron had the
  grain sign removed from page 21.
- **Keep a prop the same everywhere.** The stranger's cheap timber had to
  become boards on pages 10, 12, 13 and 24 to match.
- **Aaron likes a bit of life in a scene.** He asked for a queue of
  customers with trolleys on page 10, a wheel full of carp on page 14, and
  everyone running about on page 9.

## 6. Where the Doc doesn't yet match Part Three

Raise these with Aaron when you plan:

- **Page 5:** "On the bridge, the robbers had laughed at the young man."
  - Part Three doesn't show them laughing yet. They only growl, "Give us
    your coins" (page 28).
  - The Doc's own Part Four notes mark this as "to add later" in Part
    Three. The callback lands better if Part Three gets that beat first.
  - That needs new words from Aaron. The Part Three Claude can make the
    change; ask Aaron to pass it on.
- **Page 10's second picture** says "a whole pile of logs brings in one
  coin".
  - In Part Three the stranger sells boards, under a sign that reads "a
    whole pile, one coin!" (`priceBoard` on Part Three, page 10).
  - Suggest boards in the diagram and the same sign in the background, to
    match.
- **The house, pages 19–31,** has no time of day.
  - Part Five has the carriage arrive at the house at nightfall, with Boots
    waiting on the doorstep.
  - Suggest late afternoon for Boots and the ogre, with low golden light
    through the windows.
- **The cover and the end page** aren't described in the Doc. Suggestions:
  - **Cover:** the carriage on the north road under the bare mountain, with
    Boots racing far ahead.
  - **End page:** Boots on the doorstep in the evening light, with the
    carriage a speck far down the road. That leads straight into Part
    Five's ending at the house.
  - The brief's cover idea, a mountain half bare and half green, now
    belongs to Part Six.

## 7. Part Three pieces to start from

All of these are in `part-3.html`:
- **People:**
  - `SELLER`, `sellerHead`, `SELLER_FACE`: the sneaky seller and future
    ogre;
  - `ROBBER_TALL`, `ROBBER_SHORT`;
  - the prince as Part Three's last pages draw him.
- **Places:**
  - `royalCarriage(o)` with `windowFace` and `twoAtWindow`;
  - `bridgeScene`, and `p3EndScene` (dusk on the north road with the
    woodcutters' campfires: Part Four, page 1 follows it the next morning);
  - `northMountain` with `CUTTING.later`: the bare mountain as Part Three
    leaves it.
- **Second pictures:**
  - `vigSheet(title, seed, size)` for every second picture;
  - `p3Vig37`, "Who Is Cutting the Trees?", which shows the seller with the
    woodcutters on the mountain. Page 20's detective board can reuse it.
  - `p3Vig36`, "Two Roads North", and `p1VigTreeForTree` (cut one, plant
    one).
- **Boots:** `awayPrints` for his paw prints in the margin, and
  `bootsDash`.

**Part Three is still being changed.** Its Claude builds `part-3.html` from
its own sources, so a direct edit to `part-3.html` would be lost at its next
build. That includes the "next" link on Part Three's end page. When Part
Four goes live, ask Aaron to have the Part Three Claude add the link.

## 8. Open questions for Aaron

Not yet answered when this note was written:

1. **Taps on the serious pages (2–18 and 22–26):** two or three small taps
   each, as in Part Three, or nothing to tap at all? Pages 2 to 18 are 17
   quiet pages in a row before the first gag on page 19. One gentle gag on
   the road that isn't Boots's could break that up, for example the farmer's
   snoring dog on page 3.
2. **The laughing robbers:** add them to Part Three before Part Four's page
   5? What should they say?
3. **Page 10:** boards rather than logs in the second picture?
4. **The house:** late afternoon for pages 19–31?
5. **The cover and the end page:** are the ideas in section 6 right?
