# The Boy Who Became a Prince — Part Four, a brief for the illustrator

A hand-over note from the Claude session that built Part Two, for the Claude
that will illustrate Part Four. It covers:
- how the book is built;
- what Aaron has asked for in his read-throughs, and the lessons from
  keeping four parts in step;
- a suggestion for every page: the picture, the second picture and the taps.

Treat it as a starting point. The Google Doc wins wherever they differ.

## 1. Read these first

1. `CLAUDE.md` at the repo root:
   - one self-contained HTML file, with no dependencies;
   - complete files;
   - test before calling it done;
   - merge to `main` and send Aaron the live URL.
2. The Google Doc "The Boy Who Became a Prince - Picture Book Script".
   - Read Part Four, its "Story notes" and "Notes for the illustrations".
   - Then read the Notes for Parts Two and Three: Part Four pays them off.
   - Aaron's words are used exactly as written. The picture notes are
     guidance.
   - Other Claude sessions edit the same doc. Only touch Part Four, and only
     if Aaron asks.
3. In this folder:
   - `part-3-plan.md`: the newest plan, and the conventions Part Four keeps;
   - `part-3-brief.md`: the brief I wrote for Part Three (much of it applies
     here too);
   - `part-2-plan.md`: every decision made with Aaron on Part Two, including
     the rules every page follows.
4. `part-1.html`, `part-2.html` and `part-3.html` themselves. Screenshot a
   dozen pages of each with Playwright before drawing anything, so the style
   is in your eye. Look hardest at Part Three's bridge pages and its end page:
   Part Four starts where they stop.

**How Aaron likes to work:**
- Plan, critique the plan, revise it, then ask clarifying questions before
  any code.
- Build in phases, publish to `main`, and send him the live URL.
- He reads it on a tablet in landscape, and comes back with numbered fixes.

## 2. How the book is built

### Start from Part Three

- **One file:** `part-4.html`, everything inline.
- **Start by copying `part-3.html`.** It is the newest, and has:
  - the engine (page turning, swipe, bookmarks, reduced motion, layout);
  - the border and the margin Boots, including his paw prints for when he is
    away (`awayPrints`);
  - the robin and the taps;
  - the whole cast: Part Two's people, and Part Three's prince, robbers,
    sneaky seller, fox, littlest turkey, guards on horseback and royal
    carriage.
  Then replace its pages and the scenes only Part Three uses.
- **Keep the source in the file.** Part Three marks each of its source files
  inside the HTML: `/* ==== PART THREE FILE: 30-places.js ==== */` … `END`.
  Do the same with `PART FOUR FILE`. Then each new session can split the
  file back into its sources, because the scratchpad does not survive.
- **Bookmark:** give Part Four its own key, for example
  `boyPrince.part4.v1.page`.

### Picture sizes and pages

- **Picture sizes:**
  - Main pictures are SVG strings, 1200 × 800.
  - Second pictures are 600 × 500, on `vigSheet(title, seed)`. Give them
    plain titles, as Parts Two and Three do.
- **Each entry in `PAGES` has:**
  - `text`, `theme` (paper and border), `margin`;
  - `art` and `vig`;
  - `robin: [x, y, size, faceLeft]`;
  - `taps`, and optionally `onShow` and `note`.

### Taps

- Mark a tappable group with `<g data-tap="key" data-px=".." data-py="..">`.
- The tap function gets `c`, which offers:
  - `c.once(el, cls, ms)`: add a class that plays an animation;
  - `c.pop(x, y, words, size, delay)`: a speech pop;
  - `c.sparks(…)`.
- **Prefer CSS pose swaps** (an A and a B pose, toggled by a class) to
  JavaScript animation.
- **Check before you name a class.** Many are already taken: `.beam`, `.nod`,
  `.sway`, `.jumper`, `.trundle`, `.gobble`, `.purr`, `.knowing`. Search the
  file first.

### Reuse rather than redraw

Everything below already exists in `part-3.html`, which carries Part Two's
pieces too. Each repeated moment must call the very same function, so it
looks identical.

**People:**
- `PRINCE` and `princeCape`: the young man as a prince, from Part Three,
  page 35.
- `KING`, `PRINCESS`, `QUEEN`, with `royalSeated` and `kingSeated`.
- `royalCarriage(o)`: the golden coach with faces at the windows
  (`windowFace`). `twoAtWindow` puts the princess and the prince at one
  window.
- `ROBBER_TALL`, `ROBBER_SHORT`, `bigHatHead`, `floppyHat`.
- `SELLER`, `sellerHead`, `SELLER_FACE`: the sneaky seller, with his
  moustache.
- `WOODCUTTER`; `FARMER` and `SAWYER` (the two brothers); `FATHER`.
- `guardRider` and `gallopHorse`.

**Boots:**
- `bootsCat(pose)`: sit, beg, curl and more. His eyes are `bright` or `wide`.
- `bootsUp`: Boots walking upright in his boots, with his bag.
- `bootsDash`.

**Animals:**
- `fox`: sit, peek, climb, slide. Comical, never a threat.
- `littlestTurkey`, with the tuft that marks him, and `turkeyHen`.

**Places and things:**
- `northMountain(cx, by, w, h, bare, o)` and `MOUNTAIN_BARE`: the mountain,
  a little barer each time.
- `bridgeScene`: the bridge and the muddy creek.
- `p3EndScene`: dusk on the north road, with the woodcutters' campfires.
- `marketSquare`, `priceBoard` (the sneaky seller's tiny price),
  `grainCart`, `sack`.
- `woodLens`: the round lens on two woodcutters felling a tree (Part Two,
  page 42; Part Three, page 22).
- `p3Vig36`, "Two Roads North": Part Three's flat parchment map of the farm,
  the city, the bridge and the mountain. Part Four's map second pictures
  should grow from it (section 4).
- `vigP42`, "The King's Map of the North", and `miniMountain`, the little
  mountain in Part Two's "The Mountain, Then and Now".
- Smaller pieces: `windmill` (the kingdom's little red-capped grain mill),
  `lantern`, `logPile`, `stump`, `fir`, `axeman`, `WOODCUTTER2`, `frog`,
  `bee`, `butterfly`.

**Don't use `FOREMAN` or `lensView`.** They are an old drawing of the
foreman as a bearded man in a tall black hat, and no page shows them. The
foreman is the sneaky seller, and the book only ever shows him as `SELLER`.

**From Part Two:**
- `dreamFarm` and `farmThought`: the dream farm with its sign of 100, from
  Part Two, page 2.
- `velvetCushion`: Boots's cushion, from Part Two, page 32.
- `hearthFire`.
- `planScroll`: "Boots's Plan", the scroll with three ticked favours, from
  Part Two's end page.

**The map:**
- `kingdomModel`, `northZoom`, `MAP`.
- `MAP.northBridge` and `MAP_CREEK`: the rickety bridge and its muddy
  creek, at the foot of the mountain. Parts Two and Three both use them now,
  so Part Four should too.

**Part One's echoes.** The doc asks for five of them. Part One's function
names do not match its page numbers, and Part Two reuses some of the same
names for different pictures. So copy them across under new names, as Part
Three did with `p1VigCogs` and `p1VigTreeForTree`.

| Part Four page | Echoes | In `part-1.html` |
|---|---|---|
| 11 | Part One, page 24: the boy carves a new cog | `sceneP21`, `vigP21` |
| 30 | Part One, page 11: ropes and pulleys | `sceneP22`, `vigP22` |
| 31 | Part One, page 26: a blanket of mulch | `sceneP23`, `vigP23` |
| 38 | Part One, page 15: cut one, plant one | `sceneP12`, `vigP12` (Part Three: `p1VigTreeForTree`) |
| 43 | Part One, page 1: the farmhouse in the snow | `sceneP1`, `vigP1` |

Then run the duplicate-name check (section 6).

## 3. What Aaron has taught us so far

### Who is where must follow the story

This is the thing he has caught most often. Part Three's Claude found four
places where Part Two didn't fit Part Three's story, and they all had to be
redrawn:
- Boots on two season pages, while he was away;
- the young man at home on the end page, after he had set off;
- chicks in the farm window that didn't fit Part Three's turkeys;
- the rickety bridge in a different place from Part Three's.

**Who is where in Part Four:**
- **Boots:**
  - a tiny figure far up the road on page 1;
  - away from page 2 to page 17, with paw prints in the margin;
  - alone at the house with the ogre on pages 18–25;
  - with everyone from page 26.
- **The prince:**
  - on the road, pages 1–17;
  - not at the house until page 26.
- **The king and the princess:** with the carriage on pages 1–17, then at
  the house.
- **The queen:**
  - She is not on the journey.
  - Aaron's rule is that the queen is present wherever the family gathers.
    So she is at the wedding (page 40; Aaron has confirmed this) and on the
    family tree (page 41), even though the script doesn't name her.
- **The old lord:** only his crooked portrait, on page 18. Aaron has decided
  he does not come back.
- **The children:** three of them, the same three on page 41, page 42 and
  the end page. Give them clearly different ages and sizes.
- **The robbers:**
  - pages 12–16, then 39 and 40;
  - the short one is bareheaded until his new hat on page 39.
- **Two different farmers.** Give them clearly different looks (hat,
  colours, build), so children don't think they are one man.
  - The muddy-field farmer: pages 2–6 and 40 (his field is seen again on
    32 and 38).
  - The turnip farmer: pages 12–16, 39 and 40.
- **The brothers:**
  - page 29, driving a cart;
  - page 38, the sawmill brother far off;
  - page 40;
  - page 41, on the family tree, with their father.
- **The turkeys:** page 37 (include the littlest turkey with his tuft), and
  page 41, where a child rides one.

**When the light changes:**
- **The journey:** page 1, morning (Part Three ended at dusk); pages 2–11,
  day; page 12, sunset; pages 13–16, night; page 17, moonlight.
- **The house:**
  - pages 18–25, night at the house, by candlelight;
  - pages 26–28, the next morning;
  - pages 29–31, still late autumn.
- **The mountain grows back:** page 32, spring rain; pages 33–36, spring
  into summer; pages 37–39, years later.
- **The end:** page 42, a winter evening by the fire; page 43, a snowy night.

### The rest of the rules

**Repeated moments:**
- **Repeated places and props stay the same size.** He spotted a loaf that
  shrank between two pages. In Part Four, watch:
  - the mountain;
  - the big iron key;
  - the ogre's coat and hat (page 19, and empty on page 25);
  - the cog;
  - the windmill;
  - the swale field, seen close up and far below.
- **Echoes must be the same drawing.** The doc names six (section 2), and
  page 17's three troubles mirror Part Two's three favours.

**Small parts and moving parts:**
- **Check small parts up close.** A turkey's snood drawn over its beak, and
  drumsticks the wrong way up, were both caught on the tablet.
- **Anything that moves on a tap must reach well down into whatever hides
  it.** A turkey's neck lifting out of the bag showed its cut-off end.
- **Hide picture swaps behind a puff, a splash or sparkles, never a ghostly
  fade.** The ogre's three changes are made for this: a puff of smoke each
  time.

**Characters:**
- **Boots's eyes are open and bright.** The sleepy look is only for very
  relaxed moments. Part Four has three on purpose:
  - page 23, where he pretends not to care;
  - page 25, smug;
  - page 42, asleep.
- **The princess warms up a step at a time,** as she did with Boots in Part
  Two. Plan the steps across the part, so each is a little warmer:
  - page 6, a first look of new interest;
  - page 11, a smile;
  - page 17, a blush;
  - page 28, clapping;
  - page 36, she has eyes only for him;
  - page 40, the bride.
  Her shy peek and then smile (Part Two, page 15; `shyThenClap`) is the
  pattern.
- **Give the main character room.** A crowd pressing round the king read
  badly.
- **Keep it cosy.** The ogre, the lion and the robbers are comical, never
  scary. The gulp stays off the page.

**On every page:**
- a main picture;
- a second picture in the technical-drawing style, with handwritten labels at
  size 22–25, and nothing to tap inside it;
- 2–4 taps that play again and again, with a bigger invisible tap area on
  small things, and on every third or fourth page one of them is a real gag
  (below);
- a crowned robin standing on something, never floating.

**Words and pops:**
- The words are silent. Swipe to turn, with no "Can you find…" prompts.
- Pop words are short, in the character's own voice, and funny where they
  can be. Aaron's own example: tap the princess at the rats feast and she
  says "I'm not eating rats!"

**A real gag every few pages (Aaron's rule, December 2026; it is in the
doc's notes for Part Four too):**
- **Why:** at an evening reading, Aaron's son kept tapping, looking for
  something funny to happen. Most taps did one small thing (a sway, a
  sparkle, a word), and that wasn't enough.
- **The model is Part One, pages 25–27:** the leaf on Boots's nose, the
  wheelbarrow tipping him out, the apple he swats to the pig. In Part Two:
  page 7 (a butterfly lands on his nose: "ah… ah… ACHOO!", and the turkey
  jumps) and page 9 (the turkey pecks his tail, which puffs up: "MMMF!").
- **The shape:**
  - Boots is at the centre of it, and it happens in the big picture;
  - something sets it off, Boots reacts, and there is a payoff;
  - a pop word at each step, so the beats read without the words;
  - about five seconds, gentle (nobody gets hurt), and it plays again on
    the next tap.
- **How Part Two builds one:**
  - the tap function starts with
    `if (c.pg.classList.contains('X')) return;` and then
    `c.once(c.pg, 'X', 4800)`, so a second tap mid-gag does nothing;
  - one set of CSS keyframes per moving part, all 4.8 s long and keyed to
    the class on the page (`.X .part { animation: … }`), with the beats at
    the same percentages;
  - pops timed with `c.pop(x, y, text, size, delayMs)` to land on those
    beats, and sparks with `c.later(() => c.sparks(…), ms)`;
  - put the transform attribute on an outer `<g>` and the CSS animation on
    an inner one, or the animation replaces the placement;
  - give the gag's rule more classes than the ordinary taps' rules, so if
    a child taps something else mid-gag, the gag wins;
  - test it as a film strip at several moments, and close up on the small
    parts (eyes, nose, tail), as with any tap.
- **Plan them up front:** mark one gag every three or four pages in your
  plan for section 7, and show Aaron the list before building.

### Lessons from keeping the parts in step

- **You own `part-4.html` only.**
  - The one exception: Part Three's end page needs a link to Part Four. Make
    that one-line change.
  - Then ask Aaron to tell the Part Three Claude, so they carry it in their
    own source. Otherwise their next build quietly overwrites it. This
    happened to Part Three's link in Part Two, and was caught only because
    the merge was checked.
- **Other fixes go through Aaron.** If Part Four needs a change in Part Two
  or Part Three, write it up as a numbered list of small changes and send it
  to him, as Part Three's Claude did. It worked well:
  - the owner makes the change;
  - you take a fresh copy from `main` afterwards.
- **New places on the map get a name in `MAP`,** so every part can find them.
  Part Four adds the muddy field, the windmill, the turnip farm and the manor
  house.
  - Keep them in the sharp middle band of the map: map y from 196 to 664.
    The bands above and below it are blurred.
  - Never animate anything in a blurred band. Moving things there make the
    blur redraw on every frame.
- **Merge `origin/main` before every push to `main`.** Several sessions push
  to it.

## 4. Things to build once and reuse

| Piece | Pages | Notes |
|---|---|---|
| **The mountain, stage by stage** | 1–3, 9, 17, 18, 29–35, 37, 38, 40, 43 | Extend Part Three's `northMountain` with a `stage` option, so one silhouette carries every stage: bare (Part Three's last value, `MOUNTAIN_BARE.later`), hay, shoots, wildflowers, saplings, forest. The doc asks for one mountain drawing so the stages line up. Pages 37 and 40's second pictures are the stages side by side, and the cover could split it down the middle. |
| **The map of the north** | 2nd pictures on 1, 18, 26 | The doc asks for "the map again". Grow it from Part Three's flat parchment map "Two Roads North" (`p3Vig36`), which ends at the bridge with "the one road on to the mountain". Carry that road on past the bridge to the muddy field, the windmill, the turnip farm and the manor house. Page 1 shows the carriage's dotted line. Page 18 adds Boots's line racing ahead. Page 26 shows where they meet. Keep it flat: the 3D map is too slow inside a small second picture. |
| **The whole journey on parchment** | 2nd picture on 43 | The same flat, hand-drawn style, the whole kingdom, the mountain covered in trees. Part Two's "The King's Map of the North" (`vigP42`) is a good start. |
| **The swale field** | 2–6, 32, 38 | One field, in states: seeded rows, muddy channels, swales dug, swales brimming in rain, bushes on the banks, golden wheat. Seen close up on 2–6 and far below from the mountain on 32 and 38. |
| **The windmill sawmill** | 7–11, 38 | A big wooden windmill on the lower slopes, with log piles and a saw, and the woodcutters' tents and campfire beside it. That pays off the campfires on Part Three's end page. Make it look different from the kingdom's little red-capped grain mill (`windmill`). Keep the sails at a size that turns smoothly on the tablet. |
| **The turnip farm** | 12–16, 39 | A cottage, a henhouse, the turnip patch, the farmer in his nightcap, and his dog. |
| **The manor house** | 18–29, 41–43 | `o.ogre`: half buried in logs, garden trampled, crooked KEEP OUT sign. Without it: tidy and cosy. Add `o.snow` and `o.lit` for page 43. Inside: the long table, the curtains (page 22), the old lord's portrait. |
| **The ogre, the lion and the mouse** | 19–25 | One thin moustache, Part Three's `sellerHead` moustache, on all three and on the seller. The ogre is lumpy, round-nosed and silly. He keeps the seller's wide hat with its red band, now tiny on his huge head, and his long dark coat bursts at the seams. The lion and mouse keep the moustache. Each change is hidden behind a puff of smoke. |
| **The night clock** | 13, 16 | One clock face showing the farmer's night. Page 13: in bed, up again, in bed, up again. Page 16: asleep all the way round. |
| **Two mountains in the rain** | 3, 32 | One diagram: the wooded mountain soaks it up like a sponge; the bare one sheds water, soil and seeds. Page 32 adds the hay blanket, and the second mountain soaks it up too. |
| **The three troubles** | 17 | Drawn as Part Two's "Boots's Plan" scroll (`planScroll`): three round pictures, each ticked. Boots's three favours and the prince's three troubles then match. |

## 5. Decided with Aaron

1. **Season pages: yes.** Four, of Part Three's `kind: 'chapter'` sort:
   - Autumn, before page 1;
   - Spring, before page 32 (the rain);
   - Summer, before page 35 (the wildflowers);
   - Years Later, before page 40 (the wedding).
   Suggestions for each are in section 7.
2. **The old lord does not return.** He is only a portrait on page 18, and
   on page 27's second picture, being chased out.
3. **The queen is at the wedding.** By his rule for family gatherings, she
   is also on the family tree on page 41, beside the king, as the princess's
   mother.
4. **Page 1 carries on from Part Three:** the carriage just past the bridge,
   in morning light. Part Three's last pages already show it crossing at
   dusk.
5. **The end page:** a classic happily-ever-after. The prince, the
   princess, their three children and Boots all read under a big shady tree
   in the manor garden, grown from a sapling the two of them planted there.
   The words are "And they all lived happily ever after. The End." Details
   are in section 7.
6. **Three children,** the same three wherever they appear.
7. **Part Two now explains the king and the nobles, in a good light**
   (added 14 December 2026, pages 12, 13, 14 and 17). Anyone with a problem
   asks the wisest person they know, and so on up the chain to the king, who
   knows the answer, reads up on it, or sends the right person (in the
   example, the farmer's apple blossom bears no apples, and the king sends
   his beekeeper). The lords and ladies each look after a part of the
   kingdom: the forest, the fields, the lake and the rivers, the hills and
   the towns. Aaron wants Part Four to show the negative side. One idea I
   mentioned to him, not yet decided: the north's old lord was chased off by
   the ogre, so the people there had nobody to ask. The second pictures to
   echo are "Who Do You Ask?" (`vigWhoToAsk`) and "The Lords and Ladies"
   (`vigLordsLadies`), in `part-2.html`.

Answers 1 to 6 are also in the Google Doc's Part Four section now.

## 6. Tests that caught real problems

Run all of these before each publish:

1. Turn every page from the cover to the end with no console errors.
2. **Click every tap with a real mouse click** (`page.mouse.click`), not
   `dispatchEvent`. In Part Two, a wide transparent stroke silently covered a
   tap.
3. **Check that no function name is defined twice:** `grep "^function"`
   piped to `sort` and `uniq -d`.
   - This caught a real bug in Part Two today. Two pages each had a
     `tapKingfisher`. The later one silently replaced the first, so the
     Summer page's kingfisher would have played another page's dive.
4. A crop sheet of every robin, to check each one stands on something.
5. Landscape tablet first, then portrait tablet and phone.
6. Reduced motion.
7. **Speed:**
   - aim for a median frame time of 33 ms or less, at a 4× slower CPU, while
     taps play;
   - always measure the old version alongside the new: the machine's own
     speed varies from day to day;
   - avoid blur filters on many elements.
8. A contact sheet of every page for Aaron.

## 7. Page by page

Each page has:
- **Picture:** the main picture;
- **2nd:** the second picture, which the doc gives for every page;
- **Taps:** with their pop words;
- **Echo:** what it must match.

### Cover

- **Picture:** the round medallion with the crown, as in Parts Two and
  Three. Inside it, the mountain split down the middle: bare on one side,
  flowering and forested on the other. Part Two's tree does the same with
  `splitSeason`. The prince and princess stand at its foot.
- **Taps:**
  - Flowers bloom on the green side.
  - Boots dashes across.

### The road: pages 1–17 (late autumn; Boots away, paw prints in the margin)

**Season page: Autumn** (before page 1)
- **Picture:** the north road under falling leaves, geese flying south, and
  the bare mountain behind. Log carts on the road, and no Boots: he is away,
  as he was on Part Three's season pages.
- **Taps:** the geese honk; the leaves fall; a log cart rolls.

**1. The golden carriage rolled on into the northern lands…**
- **Picture:**
  - `bridgeScene` with `royalCarriage` just past the bridge. The king is at
    one window; the princess and prince share the other (`twoAtWindow`).
  - The bare mountain looms ahead, and Boots is a tiny `bootsDash` far up
    the road.
  - Morning light: Part Three left it crossing at dusk, so this page
    carries on rather than repeats (Aaron's choice).
- **2nd:** the map of the north, with the carriage's dotted line from the
  bridge around the foot of the mountain.
- **Taps:**
  - The carriage rolls.
  - Tiny Boots: "catch me!"
  - A plank creaks.

**2. Soon they came to a farmer standing in a field of nothing but mud.**
- **Picture:** the swale field as muddy channels on the lower slopes, and the
  farmer holding up an empty seed sack. The carriage pulls up at the edge.
- **2nd:** the field from above: neat rows, then muddy channels.
- **Taps:**
  - The sack flaps: "all gone!"
  - The mud: "blorp" (Part Three's mud sound).
  - A worm pops up.

**3. "…every time it rains, the water comes rushing down…"**
- **Picture:** the farmer pointing up at the mountain; the king listening at
  the carriage window. A dark cloud sits over the bare slope.
- **2nd:** two mountains in the rain.
- **Taps:**
  - The cloud pours, and brown water rushes down.
  - The king: "hmm…"
  - The farmer points harder.

**4. The prince remembered his books… "They're called swales."**
- **Picture:** the prince crouching, scratching a level line across the slope
  with a stick; the farmer's family gathers round with spades.
- **2nd:** a swale cut in half: the level ditch, and the bank on its downhill
  side.
- **Taps:**
  - The stick draws the line (an animated stroke).
  - A child digs.
  - The prince: "level as a tabletop!"

**5. When the next rain came, the swales caught the water…**
- **Picture:** rain on the field, the swales brimming like long silver
  ribbons, and the family delighted.
- **2nd:** the same slope twice in the rain, with and without swales.
- **Taps:**
  - The rain falls harder.
  - Light ripples along the swales.
  - The farmer does a little dance.

**6. Along the banks they planted bushes… and the king nodded slowly.**
- **Picture:** the family planting little bushes along the banks; the king at
  the carriage, thoughtful. The princess looks at the prince with new
  interest: the first step.
- **2nd:** under a bank, bush roots gripping the soil like fingers.
- **Taps:**
  - The king nods (`.nod`).
  - The princess glances, then looks away.
  - A bush pops up.

**7. Further on, they found a windmill whose sails were turning, but whose great saw stood still.**
- **Picture:**
  - The windmill sawmill with its log piles, the woodcutters' tents and
    cold campfire, and a crowd of woodcutters scratching their heads by the
    silent saw.
  - A bare slope of stumps behind.
- **2nd:** how a windmill drives a saw (wind, sails, shaft, cogs, saw). Draw
  it in the style of Part One's water-wheel diagram (`p1VigWheel` in Part
  Three), so they read as family.
- **Taps:**
  - The sails spin faster.
  - A woodcutter: "hmm?"
  - The saw gives one sad clunk.

**8. "The cogs are broken… and we haven't a single coin…"**
- **Picture:** the woodcutters holding up the big cog with its teeth snapped
  off, their pockets turned out.
- **2nd:** page 7's diagram with the broken cog: the sails spin, but nothing
  reaches the saw. Part Three, page 14 shows a jammed wheel the same way.
- **Taps:**
  - A moth flutters out of an empty pocket.
  - The cog's loose tooth wobbles.
  - "not a single coin!"

**9. "But you've cut down half the mountain!" … "The foreman sold our timber for next to nothing."**
- **Picture:**
  - The prince gesturing up at the bare slopes and rows of stumps; the
    woodcutters shuffling their feet.
  - In the background, the sneaky seller's tiny price sign (`priceBoard`,
    exactly as on Part Three, page 10).
- **2nd:** coins in against coins needed: a whole pile of logs brings one
  coin; a new cog costs far more.
- **Taps:**
  - The woodcutters shuffle.
  - The price sign wobbles.
  - The prince: "half the mountain!"

**10. "Sell a tree for less than it's worth… do things my way from now on."**
- **Picture:** the prince, firm but kind, holding out his hand. The woodcutters
  glance at each other before the biggest one shakes it.
- **2nd:** the prince's way, as a handwritten list with ticks: sell timber at
  a fair price, and plant a new tree for every one you cut. Use Part One's
  little "cut one, plant one" icons.
- **Taps:**
  - The handshake pumps.
  - The biggest woodcutter: "deal!"
  - The others nod one by one.

**11. So the prince carved a brand-new cog… and the great saw sang again.**
- **Picture:**
  - The prince on a crate fitting the new cog, posed and framed like Part
    One, page 24 (`sceneP21`).
  - The saw spinning, woodcutters cheering, the king impressed, the princess
    smiling: the second step.
- **2nd:** how to carve a cog: teeth marked evenly round a circle, then
  carved one by one. Echo Part One's `vigP21`.
- **Taps:**
  - The saw sings, with a spray of sawdust.
  - The woodcutters cheer (`.jumper`).
  - The princess smiles.

**12. As the sun set, they came to a little farm… two robbers in his turnip patch.**
- **Picture:** sunset at the turnip farm. The robbers have their arms full of
  turnips, the short one bareheaded. The farmer in his nightcap holds up a
  lantern.
- **2nd:** the turnip patch from above, with the robbers' footprints going
  round and round it.
- **Taps:**
  - A turnip drops: "oops."
  - The farmer yawns: "yaaawn".
  - The lantern swings.

**13. "Every night, as soon as I fall asleep, somebody steals from my field…"**
- **Picture:** the farmer propping his eyelids open with his fingers; his dog
  snoring at his feet.
- **2nd:** the night clock: in bed, up again, in bed, up again.
- **Taps:**
  - The dog snores: "zzz".
  - The farmer's eyelids droop, then snap open.
  - The clock ticks.

**14. "We only steal because we're hungry," said the robbers.**
- **Picture:** the robbers hanging their heads, tummies rumbling. The prince
  gives a little knowing smile, because he remembers them from the bridge.
- **2nd:** the robbers' empty cupboard, shelf by shelf.
- **Taps:**
  - A tummy rumbles: "grumble…"
  - The prince's knowing smile (Part Two's `.knowing` swap).
  - The short robber scratches his bare head.

**15. So the prince made a deal…**
- **Picture:** the prince standing between them as the farmer and the robbers
  shake hands.
- **2nd:** Part One's market balance again (Part Three's `p1VigSwap`), with a
  basket of supper in one pan and a lantern in the other, perfectly even.
- **Taps:**
  - The handshake.
  - The robbers brighten: "supper!"
  - The farmer: "it's a deal!"

**16. That night, the farmer slept like a log…**
- **Picture:**
  - A cutaway: the farmer snoring in bed inside.
  - Outside, the robbers keep watch with a lantern, munching their supper.
  - The fox (Part Three's rig) slinks away from the henhouse.
- **2nd:** the night clock again, asleep all the way round.
- **Taps:**
  - Snores: "zzz…"
  - The fox tiptoes off: "never mind…"
  - A robber munches.

**17. "This young man," said the king to the princess, "is very wise indeed."**
- **Picture:** inside the carriage by moonlight: the king thoughtful, the
  princess blushing (the third step), and the prince gazing out at the
  mountain.
- **2nd:** the three troubles ticked off, drawn as Part Two's "Boots's Plan"
  scroll.
- **Taps:**
  - The princess's cheeks glow pinker.
  - The king strokes his beard: "very wise".
  - The carriage sways.

### The house: pages 18–25 (night; Boots back in the margin)

**18. Meanwhile, Boots had reached a grand old house at the foot of the mountain…**
- **Picture:**
  - The manor house (`o.ogre`): half buried in log piles, its garden
    trampled, a crooked KEEP OUT sign on the gate.
  - The bare mountain behind, and Boots on the path, tail high.
  - Through a window: muddy boots on a polished table, and the old lord's
    portrait hanging crooked.
- **2nd:** the map of the north again, with Boots's line racing ahead of the
  carriage's to the house.
- **Taps:**
  - The KEEP OUT sign creaks and tilts.
  - The portrait swings straight, then crooked again.
  - Boots's tail swishes.

**19. …there sat the foreman, counting his coins: the very same sneaky seller from the market!**
- **Picture:** the sneaky seller (`SELLER`, exactly as Part Three draws him) at
  a long table piled with coins, by candlelight.
- **2nd:** the three places we have seen him, as three small rounds:
  - at his market stall with the tiny price sign (Part Three, page 10);
  - on a stump on the mountain with his lantern, beside the woodcutters
    (Part Three, page 37's second picture, "seen that hat before?");
  - here, at the table.
- **Taps:**
  - The coins clink: "…ninety-nine, a hundred!"
  - He twirls his moustache (Part Three's `twirl` arm).
  - Boots: "you again!"

**20. But when he stood up, he grew, and grew, and grew… for the foreman was really an ogre!**
- **Picture:**
  - The ogre: huge and lumpy, more silly than scary, his coat bursting at the
    seams, the tiny hat on top, the same moustache.
  - Boots looks up, unimpressed.
  - On `onShow`, the seller swells into the ogre, with the change hidden
    behind a puff.
- **2nd:** the foreman and the ogre measured against each other, in
  cat-lengths (a stack of little Boots outlines).
- **Taps:**
  - A button pings off.
  - The ogre: "RAAAH!"
  - Boots: "is that all?"

**21. "I hear you can turn into anything you like," said Boots. "Even a lion?"**
- **Picture:** Boots sitting politely, his tail curled round his boots; the
  ogre puffing out his chest.
- **2nd:** a lion and a cat side by side, to scale.
- **Taps:**
  - The ogre's chest puffs bigger.
  - Boots's tail flicks.
  - Boots: "even a lion?"

**22. ROAR! …the ogre became an enormous lion, and Boots shot straight up the curtains.**
- **Picture:** a huge lion with a thin moustache in the middle of the room, and
  Boots clinging to the curtain rail with his fur on end. A puff of smoke on
  `onShow`.
- **2nd:** how high a frightened cat can jump, in cat-lengths.
- **Taps:**
  - The curtains wobble Boots (the doc asks for this).
  - The lion: "ROAR!"
  - Boots's fur bristles.

**23. "Very good," said Boots, climbing down, "but I bet you can't turn into something tiny, like a mouse."**
- **Picture:** Boots strolling down the curtain with his eyes half closed, as
  if he doesn't care; the lion offended.
- **2nd:** a mouse beside a cat's paw, to scale.
- **Taps:**
  - The lion: "harrumph!"
  - Boots's tail sways lazily.
  - Boots: "bet you can't…"

**24. "Easy!" squeaked the ogre, and there on the floor sat a tiny mouse…**
- **Picture:**
  - A little grey mouse with the thin moustache, very pleased with itself,
    and Boots's eyes going wide.
  - A puff of smoke on `onShow`.
  - The sentence runs over the page turn, so leave the right side open, as
    if the story leans into the next page.
- **2nd:** ogre, lion, mouse, getting smaller, the moustache on each.
- **Taps:**
  - The mouse: "easy!"
  - Boots's eyes widen.
  - His whiskers twitch.

**25. …and GULP! That was the end of the ogre.**
- **Picture:** Boots sitting on the ogre's empty coat and hat (the same coat and
  hat as page 19), licking his paw, smug. Nothing gruesome.
- **2nd:** the house's list of troubles, with "ogre" crossed out.
- **Taps:**
  - Boots: "pardon me!"
  - He licks his paw.
  - The empty hat flops flat.

### The house and the mountain: pages 26–39

**26. When the carriage arrived the next morning, Boots was waiting on the doorstep.**
- **Picture:** morning; the carriage at the manor, the KEEP OUT sign gone,
  and Boots bowing on the steps (the same bow as Part Two, page 15 and Part
  Three, page 34).
- **2nd:** the map of the north, with the carriage's line meeting Boots's
  at the house.
- **Taps:**
  - Boots bows.
  - The horse tosses its head.
  - The front door swings open.

**27. "Your Majesty," said Boots, "a wicked ogre took this house… I have dealt with him."**
- **Picture:** Boots telling the king plainly; the king grave; the prince and
  the princess behind.
- **2nd:** what the ogre did, in three little pictures: chased out the old
  lord, cut down the mountain, sold the timber cheap.
- **Taps:**
  - The king nods gravely.
  - Boots points at the mountain.
  - The prince's eyebrows go up.

**28. "A wise young man should have a home of his own… This house is yours, and the mountain with it."**
- **Picture:**
  - The king handing the prince a big iron key; the princess clapping (the
    fourth step); Boots purring; the prince astonished.
  - Over the king, little thought bubbles: the field, the windmill, the
    robbers.
- **2nd:** the dream farm from Part Two, page 2 (`dreamFarm`, with its sign of
  100), beside the real house: far more than he ever dreamed of.
- **Taps:**
  - The key glints.
  - The princess claps.
  - Boots purrs (`.purr`).
  - The thought bubbles light one by one.

**29. …He sent for cartloads of grain… and great bales of hay.**
- **Picture:** the prince rolling up his sleeves on the doorstep. A long line
  of carts arrives at the foot of the mountain with sacks and bales, the
  brothers driving one (`grainCart`, `FARMER`, `SAWYER`).
- **2nd:** where the grain came from: a cat on every grain store, in Part
  Two's cat coats.
- **Taps:**
  - The carts roll (`.trundle`).
  - The brothers wave: "here we come!"
  - A hay bale bounces.

**30. With ropes and pulleys, the woodcutters hauled it all to the very top of the mountain.**
- **Picture:** the rope-and-pulley rig up the slope, the woodcutters (working
  for the prince now) hauling sacks and bales. Framed like Part One, page 11
  (`sceneP22`).
- **2nd:** how pulleys make a load lighter. Echo Part One's `vigP22`.
- **Taps:**
  - The rope runs and a sack rises.
  - A woodcutter: "light as a feather!"
  - A pulley wheel spins.

**31. They scattered the seeds all over the bare ground and tucked them in under a thick blanket of hay.**
- **Picture:** the prince, the woodcutters and Boots spreading seeds and hay
  across the mountaintop, like making a giant bed. The mountain at the "hay"
  stage.
- **2nd:** the ground cut in half: bare earth, seeds, the hay blanket. Echo
  Part One's mulch diagram (`vigP23`).
- **Taps:**
  - Boots rolls in the hay.
  - Seeds scatter.
  - The prince: "night night, seeds."

**Season page: Spring** (before page 32)
- **Picture:** the hay-covered mountain under soft spring clouds, a rainbow
  over the house, and puddles in the garden. Boots is home again, so he can
  be here, bright-eyed, watching a raindrop.
- **Taps:** the rainbow shines; a puddle splashes; Boots bats a raindrop.

**32. Then the rain came, and this time, it soaked in.**
- **Picture:** gentle spring rain over the hay-covered mountain, no mud running
  down, and the swale field far below brimming with clear water. The same
  field drawing, small.
- **2nd:** page 3's two mountains, with the hay one soaking up the rain too.
- **Taps:**
  - The rain falls.
  - The swales sparkle.
  - A frog croaks.

**33. The seeds sprouted, their roots took hold…**
- **Picture:** green shoots pushing up through the hay, with a cutaway beneath
  of roots and earthworms. The "shoots" stage.
- **2nd:** under the ground: roots gripping, and worms turning hay into soil.
- **Taps:**
  - Shoots pop up.
  - A worm waves: "hello again!" (Part Three's worm said "hey!")
  - A beetle trundles.

**34. The birds came to feast on the grain…**
- **Picture:** flocks of little birds swooping over the slopes, tiny seeds
  falling behind them.
- **2nd:** how birds plant seeds: a berry eaten here, the seed dropped far
  away.
- **Taps:**
  - The flock swoops.
  - Seeds sprinkle down.
  - A bird: "tweet!"
- Keep the flock small enough to stay smooth on the tablet.

**Season page: Summer** (before page 35)
- **Picture:** a summer day at the house, with bees round a hive, butterflies
  and long grass. Keep the mountain only green in the distance, so page 35's
  wildflowers are still a surprise.
- **Taps:** a bee buzzes; a butterfly flits; Boots pounces on a
  grasshopper.

**35. Soon the whole mountain was covered in grass and wildflowers…**
- **Picture:** the "flowers" stage: poppies, cornflowers, buttercups and clover
  in patches, with bees everywhere.
- **2nd:** the wildflowers, each one drawn and labelled, like a botanist's
  plate.
- **Taps:**
  - The flowers bloom (the doc asks for this).
  - A bee buzzes.
  - A butterfly flits (Part One has a `butterfly`).
- Many flowers is many shapes: draw each kind once and reuse it, and check
  the frame time.

**36. The princess came to visit often, to check on the mountain, she said.**
- **Picture:** the princess stepping out of the golden carriage, looking
  straight at the prince and not at the mountain at all (the fifth step).
  Boots rolls his eyes.
- **2nd:** her visits marked on a calendar, more and more often.
- **Taps:**
  - Boots rolls his eyes: "oh, please."
  - The princess waves.
  - The prince blushes.

**37. …the prince and the princess planted saplings, one by one, all over the mountain.**
- **Picture:** the two of them planting saplings together, the woodcutters
  too. A few of the prince's turkeys scratch among the young trees, the
  littlest turkey among them with his tuft. That echoes Part Three, page 6:
  turkeys help young trees.
- **Plant the end page's tree here.** Down by the house, one sapling in the
  manor garden, tied to a stake: the one the prince and princess plant
  together. It is the big shady tree of the end page. Draw it once as a
  function that takes its age, so it grows in step: a sapling here, a young
  tree at the wedding (page 40) and in the garden on page 41, and full-grown
  on the end page.
- **2nd:** the mountain coming back over the years: bare, grass, deeper soil,
  saplings, forest. The same mountain drawing five times.
- **Taps:**
  - The littlest turkey: "GOBBLE!"
  - A sapling sways.
  - The princess pats the soil.

**38. Down below, the farmer's fields were full of crops, and the windmill sawed only what it should.**
- **Picture:**
  - A wide view from the mountain: the swales brimming, the field golden
    with wheat, the windmill turning, and a sapling beside every stump.
  - Far off, the sawmill brother selling boards at a fair price. Use a round
    lens, like `woodLens`, so he can be seen.
- **2nd:** Part One's "cut one, plant one", now on the mountain.
- **Taps:**
  - The sails turn.
  - The wheat ripples.
  - The lens zooms in on the sawmill brother: "fair price!"

**39. And the robbers worked hard on the farm every day, and in the evenings, they sat under a tree and read.**
- **Picture:** the robbers digging, planting and mending fences while the
  turnip farmer brings lunch. A round cutaway shows them under a big tree at
  sunset: the tall one reading aloud, the short one in his new hat.
- **2nd:** the robbers' growing pile of books.
- **Taps:**
  - The short robber tips his new hat.
  - A spade digs.
  - The tall one: "once upon a time…"

### Years later: pages 40–43

**Season page: Years Later** (before page 40)
- **Picture:** the mountain, its trees growing taller, and Part Three's year
  dial (`yearDial`) turning round and round beside it.
- **Taps:** the dial spins; the trees grow a little; a squirrel scampers.

**40. By the time the mountain was covered in tall trees again, the prince and the princess were married.**
- **Picture:**
  - A wedding on the green mountainside, everyone in their best clothes: the
    king and the queen, the brothers and their old father,
    both farmers, the woodcutters and the robbers.
  - Boots carrying the rings.
  - The mountain at the "forest" stage.
- **2nd:** the mountain at the start of Part Four and now, side by side. It
  echoes Part Two's "The Mountain, Then and Now" (`miniMountain`), in
  reverse.
- **Taps:**
  - Petals shower.
  - Boots holds up the rings.
  - A robber sniffs happily: "I always cry at weddings."

**41. And before long, there were little princes and princesses running all over the house.**
- **Picture:** the three children tumbling through the house and garden,
  one riding a turkey and one chasing Boots. Their tree in the garden is
  half-grown.
- **2nd:** the family tree: the old farmer and his three sons; the king and
  queen; the prince and princess with their three children.
- **Taps:**
  - The turkey rider bounces: "giddy-up!"
  - Boots dodges.
  - A child giggles.

**42. Every evening, the prince read to his children… while Boots slept nearby.**
- **Picture:** a cosy room by the fire (`hearthFire`), the children snuggled
  round the prince with a big book, and Boots asleep on his velvet cushion
  (`velvetCushion`, from Part Two, page 32).
- **2nd:** the prince's bookshelf, from his very first book from the
  merchant's wagon to the stories he reads now.
- **Taps:**
  - The fire crackles.
  - Boots snores: "zzz…"
  - A page turns.

**43. And that is the story of how a boy became a prince.**
- **Picture:** pulling back from the warm window to the house at the foot of
  the green mountain on a snowy night, smoke curling from the chimney. Use
  the same camera, snow and smoke as Part One, page 1 (`sceneP1`), so the two
  pages are a pair.
- **2nd:** the whole journey on one parchment map: the farm, the forest, the
  river and the Great Lake, the grain store, the palace, the bridge, and the
  mountain covered in trees.
- **Taps:**
  - Smoke curls.
  - A window glows.
  - Snow falls.

### End page

Aaron's idea: a classic happily-ever-after, under a new tree at the manor
house. The doc has its words and picture.

- **Words:** "And they all lived happily ever after. The End." They are the
  doc's words, so use them exactly.
- **Links:** "Read it again from the beginning" (to `part-1.html`) and "back
  to the contents".
- **Picture:**
  - A summer afternoon in the manor garden. The tree the prince and princess
    planted on page 37 is now big and shady, with the house beside it and
    the forested mountain behind.
  - The prince sits against the trunk and the princess beside him, with the
    littlest child on her lap holding a book upside down.
  - The eldest reads on their own; the middle one lies on their tummy with
    a book. Page 42 is the prince reading to them; here, each child reads
    for themselves.
  - Boots is on a low branch with his boots dangling, wide awake and
    bright-eyed (he was asleep on page 42), reading over the eldest's
    shoulder.
  - The crowned robin on the branch beside him.
- **2nd:** "The Whole Story": four books on a shelf, one for each part, each
  spine painted with a small picture from its part (the mill, Boots's boots,
  a turkey, the green mountain). Draw the shelf in the same style as page
  42's bookshelf.
- **Taps:**
  - Boots: "again! again!"
  - A page turns.
  - The littlest's book flips the right way up.
  - A leaf drifts down.

## 8. Phases

Publish to `main` after each phase.

0. **Skeleton:**
   - all the pages with Aaron's words;
   - the four season pages;
   - the title "Part Four: The Prince and the Mountain" (the doc calls it a
     working title);
   - page numbers, the bookmark key and the link from the contents page;
   - the "next" link on Part Three's end page.
1. **Shared pieces:**
   - the mountain stages;
   - the map of the north;
   - the swale field, the windmill sawmill, the turnip farm and the manor
     house;
   - the ogre, lion and mouse;
   - the night clock, and the two-mountains diagram;
   - the two farmers, the dog and the children;
   - the places in `MAP`.
2. **The road:** pages 1–17.
3. **The house:** pages 18–29.
4. **The mountain:** pages 30–39.
5. **Years later:** pages 40–43 and the end.
6. **Full test pass,** a contact sheet for Aaron, and the live URL.
