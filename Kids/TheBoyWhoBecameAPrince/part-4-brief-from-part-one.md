# Part Four: a brief from the Part One Claude

A hand-over note from the Claude session that built Part One, for the Claude
that will build Part Four. Written on 15 December 2026, against the Google Doc
as it stood that day.

- **The Google Doc wins** wherever it and this brief differ. Aaron edits it,
  and the page notes there are newer than anything here.
- **Read the other two briefs first.** This one is meant to sit beside them,
  not replace them:
  - `part-4-brief-from-part-two.md`: how to build the file, who is where,
    what to reuse, the gag recipe, page by page, and the tests;
  - `part-4-suggestions.md`: trimming `part-3.html`, publishing in three
    batches, lessons from Part Three, and where the Doc and Part Three
    disagree.
- **What this one adds:**
  1. Aaron's rule for the second pictures, which he set on 15 December
     while I was fixing Part One's;
  2. which Part One drawings to copy, because Part Three's copy of the
     market balance is older than Part One's fix;
  3. how to make each serious page's second picture work standing still;
  4. what building Part One's page 26 CRACK! gag taught me;
  5. what I kept catching in my art reviews of Part Three;
  6. a few tests the other briefs don't have;
  7. five questions Aaron has already answered.
- **Aaron's answers aren't in the Google Doc yet, on purpose.** He asked me
  not to change it, so the Part Four Claude can choose how to use them
  (section 7).

---

## 1. Aaron's rule for the second pictures

Part Four leans on its second pictures more than any part so far. The Doc
marks pages 2–18 and 22–26 as serious pages "where the diagram carries the
idea". So this rule matters more here than anywhere.

**In his words** (15 December 2026):
- "I'd rather the diagrams are intuitive without animation or interaction.
  I talk through them with my son."
- "It's not a big deal if they move, it's just that the animation/
  interaction cannot be necessary for understanding. The diagram has to
  carry its own value before any additions."
- About Part Three's second pictures becoming tappable: "I'm not super
  thrilled about it."

**What that means in practice:**
1. **Nothing to tap.** The Doc says the same: "a plain title and nothing to
   tap".
   - When you copy a second picture from `part-1.html` or `part-3.html`,
     strip its `data-tap` group and its tap function.
   - Otherwise the hint sparkle invites a tap that Aaron doesn't want.
2. **Draw the finished state.** If a diagram is about coins filling a purse,
   draw the purse full. Don't draw it empty and wait for an animation.
3. **Every moment of a loop must still make the point.** If something does
   move, nothing important may vanish at any moment of it.
   - Part One's fix was to dim things (to 0.5 or 0.6), never hide them (0).
   - The test: turn on reduced motion and screenshot. Does that one frame
     tell the whole idea?
4. **Leave the layout alone.** Aaron has said no to tap-to-enlarge and to
   changing `fitWords`. The drawing itself has to be readable at the size
   it's given.

**How big a second picture really is.** I measured this for my Part Three
diagram review. The diagram sits in whatever room the words leave:

| Screen | Diagram width | A size-22 label shows at | Story text |
|---|---|---|---|
| Laptop, 1280×800 | 285 px | about 10 px | 31 px |
| iPad, sideways (1024×768) | 223 px | about 8 px | 24 px |
| iPad, upright | about 325 px | 10–14 px | 30 px |
| iPhone 13 | 260 px | about 9.5 px | 19 px |

Pages with long words get even less room. In Part Four that is pages 10–12
(the Part Two brief's section 3 has the word counts), and those three are all
serious pages. So draw them the boldest.

**Rules of thumb that worked in Part One and Part Three:**
- **Labels at 24 or more** (in the 600×500 drawing), two to four words each.
  Where the picture already says it, drop the label.
- **One number style:** a circle of radius about 17, with the numeral at 22
  or more.
- **Anything under about 30 units is a speck** on a sideways iPad. Draw the
  one thing each panel is about at two or three times the size you first
  think of.
- **Strokes for arrows and water at 4 or more.** Part One's rain had to grow
  by half before it showed at real size.
- **No labels on dark ground.** Put them on the parchment.
- **Draw water as water:** blue, with a direction. Muddy water is still
  blue-brown with ripples, not just brown.
- **Before and after side by side:** draw both at the same scale, from the
  same function, so the only differences are the ones that matter.

**Part One's 15 December fixes, as patterns to copy:**
- **Count lights** (`vigP8`, "A great cog turneth a little one"): the
  numbers 1, 2, 3 are always printed; the gold light only sits over them.
- **Sequences** (`vigP11`, `vigP12`): the stages dim to 0.6 between turns,
  and their names sit outside the moving group, so the names never fade.
- **A balance** (`vigP9`, "A fair swap"): an `.atrest` class shows it level
  with the coins in. Before the fix, the still picture was a tipped balance
  with an empty pan: the opposite of "fair".
- **Water** (`vigSickTree`, `vigP23`): labelled arrows. "The rain runs off"
  is a solid blue band with an arrowhead; "the rain soaks in" is dashed blue
  arrows down to the roots.

---

## 2. Copy the newer Part One drawings, not Part Three's old copies

Part Three copied several Part One second pictures before the 15 December
fixes. Its balance is the one that matters: at rest, `p1VigSwap` is still a
tipped balance with an empty pan.

For Part Four, copy from `part-1.html` and give the copies new names, as Part
Three did (`p1Vig…`). Never rename anything in `part-1.html`, because Part
Two's build copies code out of it.

**Part One's function names don't match its page numbers.** In `part-1.html`,
`PAGES[i]` is book page `i`, and screen `#i` shows it. So `sceneP21` is page
24, and `sceneP23` is page 26.

| Part Four | Part One page | In `part-1.html` | Part Three's copy | Notes |
|---|---|---|---|---|
| 3, 7: the night clock | 3 ("How the Clock ticketh") | `cuckooClock`, `vigP3` | `cuckooClock` (same) | Both page 3s are a tired farmer. Using the farmhouse clock's face for the night clock makes them family. |
| 6, 22: the balance | 10 ("A fair swap") | `vigP9`, plus the `.atrest` CSS rules | `p1VigSwap` (**old**: tipped and empty at rest) | Draw it level with both pans full, and with no tap. Part Five, page 7 copies it, so give it parameters for what's in each pan. |
| 8: the windmill drives the saw | 4 ("How the River turneth the Wheel"), 9 ("A great cog turneth a little one") | `vigP4`, `vigP8` | `p1VigWheel`, `p1VigCogs` (fine at rest; its numbers dim to 0.2 while it counts) | Draw it in the same style, so the two mills read as family. |
| 9: the broken cog | 23 ("A tooth is broken") | `vigP20` | none yet | The direct echo. Same angle and the same missing tooth. |
| 10: a whole pile for one coin | 12 ("One board, one coin") | `vigBoardCoins` | none | Page 10 is its unfair twin. Use the same boards and the same coins, but now a whole pile brings in one coin. |
| 11, 25: cut one, plant one | 15 ("For each tree felled, plant another") | `vigP12` | `p1VigTreeForTree` (older: the names dim with the stages) | The Doc names page 25 as the echo of Part One, page 15. |
| 12: the new cog | 24 ("Ten teeth, all alike") | `sceneP21`, `vigP21` | none | The Doc's echo for the main picture. `vigP21` now shows all ten teeth at rest. |
| 13, 14, 16: the rain | 25 ("Thirsty roots"), 26 ("A blanket for the roots") | `vigSickTree`, `vigP23` | none | Use the same drops (now ×1.5), the same run-off band and the same dashed soak-in arrows (section 3). |
| 28: Boots with his fur on end | 26 (the CRACK! gag) | `bootsFurUp`, `bottleBrushTail` | none | Part Two's old startled Boots and puffed tail (section 4). |

**Copy the CSS a drawing uses as well.** Part One's diagrams depend on rules
in the page's `<style>`: `.atrest`, `.seq4`, `.seq5`, `.count`, `.paycoin`,
and the `@media (prefers-reduced-motion: reduce)` block (around line 985).
A drawing copied without its CSS looks right in the code and wrong on the
page.

---

## 3. Making each second picture work standing still

For each serious page, here is what I'd draw so the still picture carries the
idea. These are suggestions on top of the Doc's notes, which come first.

The test for every one: cover the words, look at the still picture at real
size on a sideways iPad, and ask whether a child could say what it shows.

**2. The turnip patch from above.**
- Gaps in the rows where turnips have gone, plus a trodden loop of
  footprints. The toes show which way they go.
- The gaps are the point: something is being taken, night after night.

**3 and 7. The night clock.**
- **Aaron said yes** to using the face of Part One's farmhouse clock
  (`cuckooClock`), so the tired farmers on the two page 3s match.
- One function with two states, drawn at the same size and place on both
  pages.
- Shade the night on the face, from bedtime to morning, with a moon at one
  end and a sun at the other.
- Put a small picture at each hour:
  - page 3: in bed, up with a candle, in bed, up again;
  - page 7: asleep at every hour, with "zzz".
- No moving hands. Two labels at most: "bedtime" and "morning".

**4. No food, then hunger, then stealing.**
- The Doc says, "Put food in the first picture and the whole chain stops."
  A still picture can't put the food in, so draw it as two rows:
  - **top row:** an empty cupboard → two rumbling tummies → creeping into
    the field at night;
  - **bottom row:** a full cupboard → two full tummies → the last box empty
    or crossed out.
- **Aaron said yes** to the two rows.

**5. The same young man twice.**
- Draw both from one function, at exactly the same size and pose. Then the
  only differences are the clothes and the company.
- Under the prince, the Doc's three labels, each with a small picture:
  - his clothes (the cape);
  - the company he keeps (the king beside him);
  - his good name (perhaps a scroll with ticks, for the people he has
    helped).
- Under the muddy one, three dashed empty outlines in the same places. Then
  the comparison does the explaining.

**6. The deal on a balance.**
- `vigP9`'s balance, level, with both pans full: supper and a bed against a
  lantern and a spade.
- The pointer standing straight up at the centre is how a still balance says
  "fair".

**8. How a windmill drives a saw.**
- One chain of curved "turning" arrows, all in one colour, running from the
  wind to the sails, the shaft, the cogs and the saw.
- Number the four steps in the one number style. A child can then follow
  the arrows with a finger while Aaron talks.

**9. The broken cog.**
- Page 8's diagram exactly, with Part One's broken tooth (`vigP20`).
- Draw the arrows in colour up to the broken cog, and grey or missing after
  it. Draw the saw with no motion lines.
- Laid side by side, pages 8 and 9 should differ only there.

**10. Coins in against coins needed.**
- On the left, a whole pile of boards → one coin, with the `priceBoard`
  sign as on Part Three, page 10. The Part Three Claude suggests boards
  rather than logs, to match.
- On the right, the new cog and the tall stack of coins it costs.
- One coin next to a tall stack: the gap is the idea. Draw both big, because
  this page has the least room.
- Another way to draw it: page 6's balance tipped hard, a pile of boards
  against one coin. "Level" then means fair and "tipped" means not. My Part
  Three diagram review suggested one picture for "price" across the book.

**11. The prince's way.**
- Two lines, each with a big picture first and the words second:
  - a fair price (Part One's "One board, one coin");
  - cut one, plant one (`vigP12`).
- Each line gets the same tick as page 18.

**12. Coins flowing again.**
- Boards → coins → the woodcutters' pockets → the baker, the smith and the
  market (three small shop fronts: a loaf, a horseshoe, a stall).
- Put coins along every arrow. Coins on the arrows show which way they go
  without any movement.

**13. The field from above, before and after the rain.**
- The same field outline at the same scale: neat rows, then brown-blue
  channels all running the same way.
- Seeds collect at the bottom.
- A view from above hides the slope, so put the mountain along the top edge
  and add a "downhill" arrow to both panels.

**14. Two mountains in the rain.**
- Use Part One's water language from pages 25 and 26, so children have seen
  it before:
  - **bare mountain:** a solid blue run-off band with an arrowhead, carrying
    brown soil and seeds;
  - **mountain with trees:** dashed blue arrows down into the soil under the
    trees.
- The same drops on both, and the same drop as Part One.
- Part Six, page 5 copies this, so draw it as one function.

**15. A swale cut in half.**
- A slope in section with the level ditch and the bank of dug soil on its
  downhill side.
- Draw a dashed level line across the ditch. A tiny table drawn on that line
  would match the words, "as level as a tabletop".
- Labels: "ditch", "bank" and "downhill".

**16. The same slope twice in the rain.**
- Page 15's slope with page 14's arrows:
  - without swales, one solid arrow runs off the bottom with the seeds;
  - with swales, a pool sits in each ditch, with dashed arrows sinking
    below it.

**17. Roots holding the bank.**
- Bold roots, with stroke 3 or more, wrapped around crumbs of soil like
  fingers.
- One label at most: "roots hold the soil".

**18. Three troubles ticked off.**
- Drawn like `planScroll`, as the Part Two brief says.
- Each trouble as a small picture with a big tick: the robbers at work, the
  windmill with its coins, and the swales.

**22. Clever and strong on a balance.**
- Page 6's balance, but tipped: books in the "clever" pan, and the "strong"
  pan empty.
- "He needed help with the rest" is a dashed outline in the empty pan,
  labelled "help". **Aaron said yes** to this picture.
- Level on page 6 and tipped on page 22 teaches how to read a balance.

**23 and 24. The staircase of faces.**
- Copy `vigWhoToAsk` exactly, as the Part Two brief says.
- **Page 23:** draw the old lord's empty step as a dashed face with a "?",
  not as nothing. Nothing doesn't show at real size.
- **Page 24:** draw the break as a clear gap. Draw the golden chain as gold
  links that come down from the king and stop at the gap. Below the gap,
  draw the ogre's lands grey and bare.

**25. Two ways to harvest a forest.**
- Two rows of years, with every year visible at once:
  - **cut everything:** a huge pile in year one, then stumps and nothing;
  - **cut one, plant one:** the same smaller pile every year, and a sapling
    planted each year.
- The child counts the piles. Don't reveal the years one at a time.

**26. Trees left on the mountain, year by year.**
- Columns of the same little tree, for example 8, 6, 4, 2, then a lone stump
  with a "?".
- The falling steps are the idea. Put a year under each column.

### The measuring pages: 21, 27, 28, 29 and 30

These aren't serious pages, but their second pictures make claims about size,
so the facts must be right.

**Use one ruler.** Part Three's "Boots's Leap" (`p3Vig33`) measures in
walking Boots: `bootsCat('walk')` at scale 0.3, 54 units apart. Use the same
ruler on every page, so a cat-length is always the same length.

**Rough figures from memory.** Check each against a proper source before
drawing:
- **A house cat:** about 46 cm from nose to the base of the tail, and the
  tail about 30 cm more. Decide once whether a cat-length includes the tail,
  to match Part Three's walking-Boots ruler, and do every sum that way.
- **A male lion:** about 1.7–2.5 m from nose to the base of the tail, and
  about 1.2 m tall at the shoulder.
- **A frightened cat's jump:** cats are usually said to jump about 1.5–1.8 m
  straight up.
  - A curtain rail is about 2.2 m up, which is higher than that. So on page
    28 Boots jumps most of the way and claws up the rest.
  - The second picture can show that honestly: a jump line, then claw marks
    above it.
- **A house mouse:** about 7–10 cm without its tail. A cat's front paw print
  is about 3–4 cm wide.

**Keep each character the same size on every page they share.** The Part
Three Claude's brief explains why.

---

## 4. Gags: what Part One's page 26 CRACK! taught me

The Part Two brief's section 7 has the recipe. On 15 December I moved Part
Two's CRACK! gag to Part One, page 26:
- you tap the wheelbarrow, and it tips a sleeping Boots out onto the grass;
- the empty barrow bangs down (CRACK!);
- he leaps up with his fur on end, lands, turns round three times, and goes
  back to sleep where he landed.

Its code is `tapBarrow`, and the drawing is in `sceneP23`. The lessons below
go beyond the recipe.

**1. The cause must be visible.**
- The same startle fell flat in Part Two, next to the fire. It works in Part
  One because the child sees the barrow tip and then bang down.
- In Part Four, the sign, the books and the curtain rail should each move
  first, then Boots reacts. Aaron's son laughs hardest when he taps
  something else and Boots reacts.

**2. Keep the hidden poses outside the tap group.**
- A gag usually swaps Boots between poses, with the spare poses at
  opacity 0.
- **Elements at opacity 0 still catch taps.** They also enlarge the
  `data-tap` group's bounding box, and the hint sparkle is placed from that
  box. So the sparkle moves, and part of the empty picture becomes a tap
  area.
- Draw the spare poses outside the tap group, and switch them with a class
  on the page (`c.pg`) rather than on the group.
- I only caught this with the pixel comparison in section 6.

**3. Part Four's gags reset.**
- On Part One, page 26, Aaron chose for Boots to stay asleep on the grass
  until the next tap. **For Part Four he wants the opposite: every gag
  resets** (section 7).
- Let the gag's own last beat bring things back, rather than snapping them
  back. For example:
  - page 19: Boots pops back out under the gate to read the sign again
    ("hmm?");
  - page 24: the ogre swings his feet back up onto the stack ("hmph!").
- Then every moving part's keyframes end where they started, the page class
  comes off after `c.once`, and the next tap plays it all again from the
  start. Part One's other gags (the apple swat, the BOING tail) work this
  way.

**4. Space the pop words.**
- `c.pop` words rise 46 units over 1.9 seconds, so two pops close in time
  run into each other.
- Keep them off faces and off each other. I had to move most of page 26's
  eight words after looking at the film strip.

**5. `c.once` keeps one timer per element.**
- Two `c.once` calls on the same element, with different classes, clash.
  The second call cancels the first call's clean-up.
- Use one class per element per gag, and remove anything else with
  `c.later`.

**6. Taps still play with reduced motion.**
- Only the classes listed in the `prefers-reduced-motion` block are switched
  off. Decide deliberately which of the gag's moving parts belong there.

**7. Pick class names that aren't used anywhere else.**
- `hopping` was already taken, which is why page 26 uses `b26…` names.
- `grep` the whole file for a class name before you use it.

**8. Ideas for the Doc's five gags,** in the same shape:
- **19, the KEEP OUT sign:** the sign swings on one nail ("creak…"). Boots
  tilts his head and reads it ("hmm?"). He flattens and pours under the gate
  ("squeeeze…"), then pops up on the far side, tail high ("pfft.").
- **21, the ogre grows:** let a tap on the ogre or on Boots start it, as the
  Part Two brief suggests.
  - The ogre swells in three puffs, and buttons ping off his coat ("ping!
    ping!").
  - Boots gives the huge, slow yawn ("…yaaawn").
  - Payoff: the last button rolls to Boots's paws, and he bats it away.
- **24, the stack of books:** Boots slides one out ("ooh…"). The stack wobbles
  ("wobble… wobble…"), and the ogre's feet THUMP down. By then Boots is
  reading innocently, in `bootsCat('read')`: the boy-and-his-books echo from
  Part One.
- **28, the curtains:** the Part Two brief's sagging rail. Copy `bootsFurUp`
  and `bottleBrushTail` from `part-1.html` (under new names) for his fur and
  tail on end.
- **31, GULP:** let a tap on the empty hat also start it. Each hiccup
  ("squeak!") makes the hat jump.
  - Boots ends with the ogre's thin moustache on his own lip for a second.
  - It tells the joke without anything gruesome. **Aaron said yes** to it.

**What Aaron's son has loved most in Part One:**
- **The apple swat:** an apple rolls out of a basket and Boots swats it. He
  replayed it about fifteen times.
- **Things mended and working again:** the new cog, the sick tree, the
  poorly pig.
- Part Four has three mendings on the road: pages 7, 12 and 16. Make each a
  satisfying moment in the big picture: the turnips safe, the saw singing,
  the swales brimming.

---

## 5. What I kept catching in Part Three's art reviews

Aaron had me review all of Part Three's pages. These came up again and again.
Check them on every Part Four page before Aaron does:

1. **Hidden hands.**
   - `person()` draws the head over the hands. So a hand at the chin (the
     king's `arms: { R: 'beard' }`) disappears, and the sleeve just stops at
     the beard.
   - Every hand the words mention must be seen doing it: a handshake on
     pages 6 and 11, the prince fitting the cog on page 12, the stick
     scratching the line on page 15.
2. **Heights.**
   - On Part Three, page 37 the prince was drawn taller than the king. Going
     by their own heights, the king should be about 27% taller.
   - Pages 5, 12, 17 and 18 have the king and the prince together. Work out
     each person's height (their `H` × scale) and compare them on a sheet.
3. **The light.** Part Three's pages 36–39 jumped between blue sky, golden
   evening and full day in one scene. The Doc fixes the time of day for each
   run of pages (morning, midday, afternoon), so keep each run's sky the
   same.
4. **Small tap targets.**
   - Part Three's end page had a Boots tap of 30×20 px on a tablet and 11×8
     on a phone.
   - Measure every tap's box at real size. Aim for at least about 44 px on a
     phone.
5. **Facts.** I found a "snood" label pointing at a comb, a fox that could
   have climbed the roost, and "knee-deep" mud drawn thigh-deep. Part Four's
   facts are the measuring pages (section 3), the swales and the windmill.
   Check them.
6. **The words and the picture must agree.** Aaron reads every picture
   against its words. Who is in the scene, the time of day, and what each
   hand holds must all match the sentence on that page.

---

## 6. Tests I'd add to the Part Two brief's list

1. **A still sheet of every second picture.**
   - Use reduced motion, at the iPad-sideways size, with `deviceScaleFactor`
     1 so the pixels are true.
   - Read each one without its words, then show Aaron the sheet before the
     batch goes live.
2. **A before-and-after pixel comparison of every screen.**
   - Before a change, screenshot every screen with reduced motion. Do it
     again after the change, and compare them pixel by pixel.
   - List the screens that changed, and where. Only the pages you meant to
     change should differ.
   - This is how I caught page 26's moved hint sparkle. It is also the
     quickest way to prove a later fix didn't move anything else.
   - Playwright with `reducedMotion: 'reduce'`, the arrow keys to turn the
     pages, and a short Python comparison with PIL is enough.
3. **Every gag as a film strip** at about eight moments, close up. Check
   that the pop words don't overlap, that nothing pokes out from behind
   whatever hides it, and that everything ends back where it started.
4. **Each gag tapped three times quickly, then twice more after it ends.**
   The quick taps must be ignored, and the later ones must replay cleanly.
5. **The hint sparkles at rest** are on the thing to tap, and nowhere on a
   second picture.

---

## 7. Aaron's answers to five questions

On 15 December 2026 I asked Aaron five questions that the other briefs don't
ask. He said **yes to four**, and **reset** to the one about the gags.

- **These are approved, not required.** In his words: "We'll let part 4
  choose." Use them where they work, and say in your plan which ones you
  took.
- **The Google Doc doesn't have them yet.** He asked me not to change it.
  Whether and how they go into the Doc is the Part Four Claude's choice,
  with Aaron.

1. **Page 4's chain of pictures:** yes, draw it as two rows, as things are
   and with food, so the "put food in and the chain stops" idea shows in a
   still picture.
2. **The gags: reset.** Each gag ends back where it started, ready to
   play again. That includes Boots back outside the gate on page 19 and the
   ogre's feet back up on page 24.
   - I first recorded this as "stay, like Part One, page 26". Aaron
     corrected it: he had misread the question and meant reset.
   - Part One, page 26 itself still stays as he chose it.
3. **Page 22:** yes, the balance tipped towards "clever", with a dashed
   "help" in the empty pan.
4. **The night clock (pages 3 and 7):** yes, use the face of Part One's
   farmhouse clock (`cuckooClock`), so the two tired farmers on the two
   page 3s match.
5. **Page 31:** yes, Boots can have the ogre's thin moustache on his lip for
   a moment.
