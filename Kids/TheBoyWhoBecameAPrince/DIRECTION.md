# The Boy Who Became a Prince: the director's brief

From 18 December 2026, one Claude session directs the whole book and hands
pieces of work to helpers (subagents). This file is what every helper reads
first. It records what Aaron decided, the standard the work is held to, and
who may touch which file.

The Google Doc "The Boy Who Became a Prince - Picture Book Script" has the
final say on the **words**. This file has the final say on **process** and on
the **standard for second pictures**.

## 1. The three jobs

1. **Illustrate Parts Six and Seven.** They are written in the Doc but not
   drawn. Build them the way Parts Four and Five were built.
2. **Review the second pictures (the parchment diagrams beside the words)
   across the whole book.** Part One's are the standard. From Part Two on,
   many retell the plot instead of teaching something true. Replace those,
   and polish the rest.
3. **Format the book** so it fits well on an Android tablet held sideways,
   and prints well in portrait through a photobook or print service.

## 2. What Aaron decided (18 December 2026)

- **Ownership (at the start).** The session "Part one/ part 5" was finishing Part Five
  (pages 26 and 27, the cover and the end page). Until it is done, nobody
  here edits `part-1.html`, `part-5.html` or anything in `part-5-build/`.
  Reading them is fine. After it finishes, this session owns the whole book.
- **Diagram review: replace recaps, polish the rest.** A second picture that
  only retells the story gets a new real-world diagram tied to that page.
  Good ones stay. The rest get polished: bolder and clearer at tablet size.
- **Farm jobs in old-world versions.** Aaron's real farm calendar (section 5)
  is a source of ideas. Keep the real idea, but draw it as it would have been
  done before the industrial revolution, in an English countryside.
- **One early check-in.** Aaron sees, in one go: layout mockups, the diagram
  keep/polish/replace list, and the plans for Parts Six and Seven. Work keeps
  going while he looks. After that, the run is autonomous, with reports at
  milestones.
- **Printing is for a photobook or print service.** That means print-shop
  quality: high-resolution PDFs, bleed and safe margins. The page size is not
  chosen yet, so build it to be swapped; start with A4 portrait plus 3 mm
  bleed.
- **The tablet is Android, held sideways.** Tune for about 1280x800 CSS
  pixels, and check 1280x720 (browser bar showing), 1340x800, 1152x720 and
  1024x600. The book must still work on a phone and on an iPad.
- **Keep the Doc in step.** When a second picture is redrawn, or Parts Six
  and Seven are built, the picture notes in the Doc are updated to match,
  with a dated "What changed" line. **Never change the story words** unless
  Aaron asks. Only the director edits the Doc.

### After the check-in (18 December 2026)

- **Part Five is finished and merged** (cover, pages 26–27, end page).
  This session now owns every part, `part-1.html` and `part-5-build/`
  included. Boots's margin in Part Five is still a paw-print placeholder.
- **Layout: option C.** On a sideways tablet the picture and the second
  picture sit side by side, with the words in a band across the bottom.
  Phones, and phones held sideways, keep today's layout.
- **Print: A4 portrait plus 3 mm bleed** for now (the size is one setting).
  The PDF a print shop gets is **300 dpi page images**, one per page. Print
  type is Palatino-style (TeX Gyre Pagella, embedded); the tablet keeps the
  fonts it has.
- **Second pictures.** Aaron took 9 of the 11 replacements offered against
  his earlier choices: 2-13, 2-14, 2-17, 2-29, 2-31, 2-33, 2-36, 2-end and
  4-11. He keeps his own two, **polished**: Part Four page 22 (the balance
  tipped to "clever", with a dashed "help" in the empty pan) and page 24 (the
  staircase with the ogre's broken step).
- **Part One: replace all three** proposed (1-6, 1-19, 1-35).
- **A wider idea bank.** Aaron asked for more kinds of real-world idea:
  **cooking, contract law (a deal: when the king and the prince make one),
  collecting eggs, and much more**. Don't let any one subject crowd the
  book: there are already many cat facts and fish facts.
- **Parts Six and Seven extras, all four accepted:** a wooden turkey on
  wheels (Part 7 page 5); Boots's crown paid off (the king gives the prince
  a slim gold circlet at the wedding, and Boots ticks "crown" on the last
  page); the 15 second pictures swapped as planned; the new lord's flag
  (green, with a gold sapling).
- **Aaron welcomes suggestions**, even against things he has decided. Offer
  them; don't just carry out.

Earlier decisions still stand (see `part-4-build/HANDOVER.md` section 3 and
the "Aaron's answers" sections of `part-4-plan.md` and `part-5-plan.md`):
the story can be serious; second pictures make their point standing still,
with nothing to tap; every tap and gag goes back to where it started; gags
belong to Boots.

## 3. The standard for a second picture

Part One is the model (look at `vigs/part-1-*` in the review captures, or
open `part-1.html` in portrait). Its best: "Pull four, lift one" (pulleys),
"A great cog turneth a little one", "How the clock ticketh", "The seed bank",
"An apple hideth a star", "A press maketh the pages", "A blanket for the
roots".

A good second picture:

1. **Teaches one true thing about how the world works** (nature, farming,
   making, machines, weather, money, maps, the body), and it is the thing
   this page's moment touches. A child should come away knowing something
   real.
2. **Shows how or why, not just what.** A mechanism, a cause and its effect,
   a cut-away, a before and after, or a measurement with real proportions
   ("four pulls lift one", "a sapling grows from a cutting in about a
   month").
3. **Is one idea, readable at a glance.** A short title in that part's voice
   (Part One's titles are olde, "-eth"; from Part Two on they are plain),
   a few labels, and one caption line.
4. **Is drawn, not just iconified.** Real objects drawn with care in the
   book's ink style, on `vigSheet(...)` parchment, 600 x 500.
5. **Reads on a sideways tablet.** Labels at 24 or more in the 600 x 500
   view box, bold shapes, nothing important under about 1/20 of the width.
6. **Is true.** Check the facts. If a fact is simplified for children, the
   simplification must still be right.
7. **Has nothing to tap.**

**Not good enough on their own:** a retelling of the plot (tick lists of
what happened, line-ups of characters, "who is in the coach", "who sent the
gifts"), a joke about timing ("how long was the pause"), a list of
characters matched to things. Maps that teach map-reading, and true
comparisons (a lion weighs as much as forty cats), are fine.

Echoes of earlier diagrams are welcome when they teach something new.

## 4. Sources for new diagrams

- **Aaron's farm calendar** (section 5), translated into old-world versions.
- **Aaron's earlier prose draft**, "Puss in Boots draft" in his Google Drive.
  The director has a plain-text copy at
  `/tmp/claude-0/s/651394954239/scratchpad/puss_clean.txt`. Good ideas in it:
  topsoil washed into ponds feeds the weed and algae that turn the water
  green; too many fish crowd a pond; pine and other cone-bearing trees are
  bad for smoking fish (the resin), fruit and nut woods are good; turkeys can
  forage in early snow when it is too cold for chickens, so they give an extra
  batch of birds a year; rats breed in a grain store all winter; a pond on
  every farm stops a flood building up speed; grain seed brings birds, which
  drop wild seeds; weeds in cracks between bricks hold ground.
- **Real nature and engineering** that the page touches.

## 5. Aaron's farm calendar, and old-world versions

His calendar's months don't match the book's English seasons, so use the
jobs, not the months. The full text is at
`/tmp/claude-0/s/651394954239/scratchpad/farm-calendar.txt` (private: never
copy it, or the prose draft, into the repo, because the whole repo is
published).

| His job | Old-world version | A diagram it could make |
| --- | --- | --- |
| Egg mobile follows the cattle by 2 or 3 days | A hen house on wheels, pulled along behind the cows | Hens scratch the cowpats apart and eat the fly grubs, just before they hatch |
| Move cattle and sheep daily; shrink paddocks as grass thickens; don't overgraze | Hurdles moved each day | Grass bitten once and left to rest grows back thicker; bitten again too soon, it dies |
| Hoop house deep bedding, shovelled into compost | A barn with deep straw or wood-chip bedding | Bedding warms as it rots, keeps the animals warm, then feeds the garden |
| Pigs moved to the pond to plug holes | The same | Pigs trample the pond floor into a seal that holds water |
| Dig and maintain ponds | The same | Ponds catch the run-off, slow the flood and keep water for dry times |
| Bug light over a tub before dawn | A lantern over a tub of water | Moths fly to the light, fall in, and the hens eat them in the morning |
| Black soldier fly bin, worm farm | A worm heap fed with kitchen scraps | Scraps become worms, worms become eggs |
| Grit from the dry creek for the chickens | The same | A hen has no teeth: little stones in her gizzard grind her food |
| Sorghum and sunflowers for winter hen feed | The same | Seeds grown in summer feed the hens in winter |
| Check the bees have enough honey for winter | Skep or log hive | A hive lives on its stored honey all winter; take only the spare |
| Firewood: split, stack off the ground, cover the top, sides open; under 20% moisture | Knock two pieces together: dry wood rings, wet wood thuds; cracks in the ends | Wood dries from the ends; a year in a covered, open-sided stack |
| After storms, cut fallen branches for firewood | The same | Green wood is easier to cut; clearing it means less fuel for a fire |
| Take cuttings in winter, plant in spring | The same | A twig in damp soil grows its own roots |
| Prune fruit trees in winter | The same | Cut out crossing and dead branches so light and air reach the fruit |
| Ram in autumn, lambs in spring | The same | About five months from autumn to spring lambs |
| Broilers on pasture, moved daily | Coops on runners | Fresh grass every day, and the field is fed as they go |
| Scout dead trees for winter lumber; bandsaw boards; split posts; chip for mulch | Saw pit and froe | One log: boards from the middle, posts split, chips for mulch |
| Flush creek water into tanks for winter | Cisterns and a water butt | Store water when there is plenty for when there is none |

## 6. Who touches what

- The Part Five session has finished: every part can now be assigned. Part
  Five is built from `part-5-build/src/`; never edit `part-5.html` by hand.
- **One helper per file at a time.** The parts are big single files. The
  director says which helper owns which file.
- **Helpers do not commit or push.** They write files and report what they
  changed. The director reviews, commits and pushes. Never edit files outside
  your assignment, and never revert someone else's changes.
- **Scratch work** goes in your own folder under
  `/tmp/claude-0/s/651394954239/scratchpad/` (make a subfolder named for
  your job), not in the repo.
- **Parts One to Three** have no build sources in the repo: their drawings
  live in the HTML itself, and are edited there carefully. **Parts Four and
  Five** are built from `part-N-build/src/` with `build.mjs`; never edit
  their HTML by hand. **Parts Six and Seven** follow Part Five's build.
- **The live site.** `main` is published within a minute or two of a push.
  Nothing unfinished goes to `main`. Only the director merges.

## 7. How a picture is made (from the Part Four handover)

1. Read the plan for the page, and look at the earlier pages it echoes.
2. Draw it. Render it, look at it, and list what is wrong before fixing
   anything. Expect two or three rounds.
3. Crop in close at double size: hands, faces, overlaps, anything cut off.
4. Look at the second picture at about 240 pixels wide too.
5. Run the checks (`check.mjs` or `check.py`) until they say OK.
6. Look at the real page on a sideways Android tablet (1280x800) and a phone
   (390x844).

## 8. Where things are

- Words, page by page: the Doc (the director keeps a plain-text copy at
  `/tmp/claude-0/s/651394954239/scratchpad/prince_clean.txt`).
- Every current second picture, captured 18 December:
  `/tmp/claude-0/s/651394954239/scratchpad/vigs/part-N-sNN.png`. The number
  is the screen, not the story page: in Parts Two to Five, the cover is
  screen 0 and a season page comes first, so check the page's words.
- Contact sheets: `/tmp/claude-0/s/651394954239/scratchpad/sheet-part-N.png`.
- How Parts Four and Five are built: `part-4-build/HANDOVER.md`,
  `part-5-build/README.md`, `part-4-plan.md`, `part-5-plan.md`.

## 9. Rules for diagram artists (redrawing second pictures in Parts 1–5)

Work from `diagram-review.md`: its numbered proposals (e.g. **3-21**) and its
POLISH notes. The director gives each artist a batch.

- **Your file only.** Part Two and Part Three: edit `part-2.html` or
  `part-3.html` directly (they have no build sources). Part Four: edit
  `part-4-build/src/`, then build with `--save`; never edit `part-4.html` by
  hand. Part Four builds against a frozen copy of Part Three while Part
  Three is being edited:
  `git show HEAD:Kids/TheBoyWhoBecameAPrince/part-3.html > <your scratch>/part-3-frozen.html`
  and `PART3_HTML=<that file>` when you build.
- **Don't break other parts.** Parts Four to Seven are built from Part
  Three's file, and Parts Six and Seven borrow from every part. Before you
  change any existing function, search for its name in every `part-*.html`
  and every `part-*-build/` folder. If anything else uses it, leave it alone
  and make a new one.
- **A replacement is a new function.** Name it `dv` + part number + a short
  name (`dv3Gizzard`), so no two parts ever clash, and point the page's
  `vig:` at it. Delete the old function only if nothing anywhere uses it.
- **Never change shared helpers** (`vigSheet`, `note`, `person`, colours,
  ink helpers). Add what you need beside your diagram, with the same
  prefix.
- **The standard** is section 3. Labels at 24 or more. Draw real objects in
  the book's ink style; look at Part One's best for the look. Nothing to
  tap. Check every fact.
- **The look.** Render each diagram at 600 x 500 at double scale, look at
  it, list what is wrong, fix it; expect two or three rounds. Then look at
  it about 350 pixels wide (its size on a sideways tablet in the new
  layout) and check every label reads.
- **Check the whole part still works:** load it, step through every
  screen with `show(i); finishTurn();`, and make sure there are no
  errors and every second picture draws.
- **Report** with a before-and-after sheet (old and new side by side, one
  row per diagram) saved in your scratch folder, and a line per diagram:
  what it teaches and anything you weren't sure of. Don't commit.
