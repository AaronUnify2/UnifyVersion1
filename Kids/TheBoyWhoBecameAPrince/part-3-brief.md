# The Boy Who Became a Prince — Part Three, a brief for the illustrator

A hand-over note from the Claude session that built Part Two, for the Claude
that will illustrate Part Three. It covers how the book is built, the lessons
from Aaron's read-throughs, and a page-by-page suggestion for each picture,
second picture and tap. Treat it as a starting point: the Google Doc wins
wherever they differ.

## 1. Read these first

1. `CLAUDE.md` at the repo root (one self-contained HTML file, no
   dependencies, complete files, test before calling it done, merge to `main`,
   send the live URL).
2. The Google Doc "The Boy Who Became a Prince - Picture Book Script".
   - Read Part Three, its "Notes for the illustrations", and Part Two's notes.
   - Aaron's words are used exactly as written. The picture notes are guidance.
   - Other Claude sessions edit the same doc. Only touch Part Three, and only
     if Aaron asks.
3. `part-2-plan.md` and `part-2-rewrite-plan.md` in this folder: every
   decision made with Aaron so far, including the rules every page follows.
4. `part-1.html` and `part-2.html` themselves.
   - Screenshot a dozen pages with Playwright before drawing anything, so the
     style is in your eye.

**How Aaron likes to work:** plan, critique the plan, revise it, then ask
clarifying questions before any code. Build in phases and publish each phase
to `main`. Send him the live URL. He reads it on the tablet and comes back with
numbered fixes.

## 2. How the book is built

### Pages and pictures

- **One file:** `part-3.html`, everything inline.
- **Start by copying `part-2.html`.** It holds the engine (page turning, swipe,
  bookmarks, reduced motion, layout), the border, the shared helpers and every
  character rig. Then replace its pages and Part-Two-only scenes.
- **Picture sizes:**
  - Main pictures are SVG strings, 1200 × 800.
  - Second pictures are 600 × 500, on `vigSheet(title, seed)`, the parchment
    with a wax seal.
- **Each entry in `PAGES` has:**
  - `text`, `theme` (paper and border), `margin`;
  - `art` and `vig`;
  - `robin: [x, y, size, faceLeft]`;
  - `taps: { key: fn }`, and optionally `onShow` and `note`.
- **Season pages:** `{ kind: 'chapter', title: 'Spring', … }`. They have no
  words and don't count in the page numbers. Part Three needs Spring (before
  page 1), Summer (before page 10) and Autumn (before page 18).

### Taps

- Mark a tappable group with `<g data-tap="key" data-px=".." data-py="..">`.
- The tap function gets `c`, which offers:
  - `c.once(c.el, 'class', ms)`: add a CSS class that plays an animation;
  - `c.pop(x, y, 'words', size, delay)`: a speech pop;
  - `c.sparks(x, y, n, colours, spread)`.
- **Prefer pose swaps in CSS** (an A and a B pose, toggled by a class) to
  JavaScript animation. Examples already in the file:
  - `.biteA/.biteB` with `.chomping`;
  - `.jumper` with `.cheer`;
  - `.runner` with `.running`;
  - `.trundle` with `.rolling`;
  - `.smileB` with `.knowing`.
- **`.beam` is already taken** (the sun's rays), so pick fresh class names.

### Bookmarks

- Part Two saves its place under `boyPrince.part2.v5.page`.
- Give Part Three its own key, for example `boyPrince.part3.v1.page`.

### Keeping the source

- Part Two was written as separate `.js` files in a scratchpad, with a small
  `build.py` that joined them into the single HTML file.
- The scratchpad does not survive the session. So either:
  - treat `part-3.html` as the source and edit it in place, with careful,
    asserted string replacements; or
  - regenerate your source files from it at the start of each session.
- Only the built HTML belongs in the repo.

### Reuse rather than redraw

These all exist in `part-2.html` or `part-1.html`.

**People and their looks:**
- **Character specs:** `BOY` (the young man), `SAWYER` (the sawmill brother),
  `FARMER` (the farm brother), `FATHER`, `KING`, `PRINCESS`, `QUEEN`, `GUARD`,
  `TOWNWIFE`, `TOWNMAN`, `MERCHANT`, `WOODCUTTER`, `FOREMAN`.
- **The five lords and ladies:** `LORD_PLUME`, `LADY_CONE`, `LORD_BERET`,
  `LADY_HEART`, `LORD_ROLL`.
- **Figure rigs:**
  - `person(spec, { arms: { L, R }, face, legs })`. Its arm poses: hip,
    gesture, fork, ear, whisper, scratch, up, carry, hold, clap, clapOpen,
    book, wave, point, hammer and down.
  - `boySit`, `kingSeated`, `royalSeated`.

**Boots:**
- `bootsCat(pose)` (sit, beg, curl…) for Boots at home, and `bootsUp` for
  Boots walking upright in his boots with his bag.
- `catHead(x, y, r, eyes)`.

**Animals and food:**
- **Turkeys:** `turkeyFull`, `turkeyHead`, `turkeyPeek`, `turkeyFan`,
  `turkeyChick`, `turkeyPrint`.
- **Fish:** `carp` and `carpTop`, which are not the little native fish.
- `sack`, `sackOpen`, `sackHeap`, `grainCart`.

**Places and things:**
- **Part One's farm and mill:**
  - `sawmill`, `waterWheel`, `cog`;
  - the mill interior from Part One, page 9 (`sceneP8` in `part-1.html`);
  - the broken-cog scene from Part One, page 23 (`sceneP20` in
    `part-1.html`).
  - See the warning about names below.
- **Trees and the farm:** `stump`, `sapling`, `leafyTree`, `farmhouse`,
  `underTree`, `stall`.
- **The dream farm:** `dreamFarm` and `farmThought`, from Part Two, page 2.
- **Indoors:** `hearthFire` and `velvetCushion`.
- **The royal coach:** `coachTeam` (horses, coach, flags) and `coachBoots`.
- `towerView`.

**The map:**
- `kingdomModel(o)`, the 3D tilt-shift kingdom. Its options: season, rivers,
  route, past, who, bare, `over` and `top`.
- `dioP(x, y)` turns map paces into screen points.
- `DIO_ROUTES`, `dioInset`, and `MAP` (where everything is, including the
  bridge on the north road just above the farm).
- **The farm glimpse:** `farmWindow({ season, scene, view })`, the round
  window that zooms in from the map.
- **The refrain hall:** `refrainHall(kind)`.

**Part One's second pictures:**
- `vigP8`: the water wheel turning the cogs.
- `vigP9`: the market balance, which tips.
- `vigP12`: cut one, plant one.
- `vigBoardCoins`: one board, one coin.

**Careful with Part One's names.**
- Part One's mill pictures (`sceneP8`, `sceneP20`, and `millInterior3d`,
  which they use) and its second pictures (`vigP8`, `vigP9`, `vigP12`,
  `vigBoardCoins`) live only in `part-1.html`.
- `part-2.html` has different pictures under some of the same names:
  `sceneP8`, `sceneP20`, `vigP8` and `vigP12`.
- Copy the Part One versions across under new names, for example
  `p1SceneP20`, along with any helpers they call.
- Then run the duplicate-name check.

### Tests that caught real problems on Part Two

Run all of these before each publish:

1. Turn every page from the cover to the end with no console errors.
2. Click every tap with a real mouse click (`page.mouse.click`). A
   `dispatchEvent` can't tell you whether something covers the tap. In Part
   Two, a wide transparent trail stroke silently blocked a tap.
3. A crop sheet of every robin, to check it stands on something and isn't
   hidden or overlapping the art.
4. Check that no function name is defined twice: `grep "^function"` piped to
   `sort` and `uniq -d`.
5. Landscape tablet first, then portrait tablet and phone.
6. Reduced motion.
7. Speed: a median frame time of 33 ms or less while taps play.
   - Part One had to shrink a water wheel because a big one could not turn
     smoothly on a tablet.
   - Avoid blur filters on many elements.
8. A contact sheet of every page, sent to Aaron.

## 3. Lessons from Aaron's read-throughs

- **Who is where must follow the story.** He caught Boots standing beside the
  young man on a page where Boots was away on his adventure. In Part Three,
  Boots is:
  - a tiny figure on page 1;
  - then gone until he rides on the coach roof on page 31.
- **Family meals:**
  - the queen is present wherever the family gathers;
  - the princess sits with the family, beside the queen;
  - not standing out in front.
- **Give the main character room.** Nobles crowding the king read badly.
- **Keep props the same size from one page to the next.** Aaron noticed a
  loaf that shrank between two pages. In Part Three this applies to:
  - the purse (pages 20, 28, 29, 30 and 33);
  - the roost;
  - the saplings (knee-high on page 6, taller than the young man on page 18);
  - the golden boards (pages 10, 11 and 25).
- **Check small parts up close.**
  - The turkey's red snood drawn over its beak looked odd; keep it clear of
    the beak.
  - A turkey's neck that lifts on a tap showed its cut-off end. Anything that
    moves must reach well down into whatever hides it.
  - Roast drumsticks go meaty end against the bird, bone up and out.
- **Boots's eyes** are open and bright. The sleepy look is only for very
  relaxed moments.
- **The princess** is a young woman about the young man's age. She warms up
  each time:
  - on the pages where she first meets the young man (34 and 35), copy her
    shy peek and then smile from Part Two, page 15;
  - its `onShow` is `shyThenClap`.
- **Repeated moments must match.** Where Part Three meets Part Two, reuse the
  very same drawing function so the moment is identical:
  - page 7 here is Part Two, page 20 (`farmTurkeys` in the farm window);
  - page 17 is Part Two, page 29;
  - pages 21 and 25 are Part Two, page 40.
- **Map rules:**
  - every map page has the compass rose and the puffing wind head (both
    tappable);
  - each journey is a new dotted line, and earlier ones stay, fainter;
  - Aaron has just asked for the rivers to rise in a big lake in the south,
    being changed in Part Two now, so pick that up from `main`.
- **Every page has:**
  - a main picture;
  - a second picture in the technical-drawing style, with handwritten labels
    at size 22–25;
  - 2–4 taps;
  - a crowned robin standing on something.
- **No taps inside the second pictures.**
- **Small things get a bigger invisible tap area** so a small finger can find
  them.
- **The words:** silent, swipe to turn, and no "Can you find…" prompts.
- **Pop words:** short, in the character's own voice, and funny where they can
  be. Aaron's own example: tap the princess at the rats feast and she says
  "I'm not eating rats".
- **Keep it cosy.** The robbers and the sneaky seller are comical, never
  scary.

## 4. Questions worth asking Aaron before drawing

1. **The sneaky seller:** is he the woodcutters' foreman in the tall black
   hat from Part Two, page 42? Or should they stay separate until Part Four?
2. **Page 10's price signs:** real numbers (Part One used one board for one
   coin), or a big coin against a tiny one?
3. **Page 6:** the turkeys aren't caught until page 7. Should they be drawn in
   a thought cloud (his plan), or as if it has already happened?
4. **The winter barn:**
   - Part Two, page 40 shows a red barn with sacks and a sleeping cat.
   - Part Three, page 25 builds a turkey barn from golden boards.
   - Should that be a second barn beside the red one, or should Part Two's
     barn be redrawn in golden boards?
5. **Titles:** is the working title the real one for the cover and the
   contents page, and does the end page say "Next: Part Four"?

## 5. Page by page

"Doc" marks a second picture the script asks for. "Suggested" marks one I'm
proposing so that every page has one.

### Cover and Spring

- **Cover:**
  - **Picture:** the sawmill clearing at dawn: the young man with a turkey
    chick on his boot, the water wheel behind, and the roost.
  - **Taps:** the chick peeps; the wheel turns.
- **Spring season page:**
  - **Picture:** the same frame as Part Two's season pages: blossom on the
    young saplings, and a wild turkey hen on her nest in the long grass.
  - **Taps:** the hen fluffs up; blossom falls.

### Spring: pages 1–9

**1. Meanwhile, back under his tree…**
- **Picture:**
  - Use `underTree`, the same tree as Part Two, pages 1–2. The young man
    stands and waves, his one gold coin in his other hand (`coinTilt`).
  - Boots is a tiny `bootsUp` far down the lane with his bag.
- **Second picture (doc), "Back to Spring":**
  - A wheel of the seasons, each quarter drawn as a picture (blossom, sun,
    leaf, snowflake).
  - A curved arrow turns back from autumn to spring.
- **Taps:**
  - The young man waves bigger: "good luck, Boots!"
  - Tiny Boots flicks his tail: "bye!"
  - The coin glints.

**2. …start something of his very own.**
- **Picture:** he stands up tall, fists on hips, with morning sun through the
  branches.
- **Second picture (suggested), "What Each Brother Has":**
  - The sawmill with the sawmill brother, and the farmhouse with the farm
    brother.
  - Then an empty dashed frame with "?" for the young man (an echo of Part
    One, pages 4–6).
- **Taps:**
  - He rolls up his sleeves: "something of my own!"
  - A bird on a branch hops.

**3. "There are big turkeys in the woods…"**
- **Picture:** the young man points at the forest edge, and the farm brother
  leans on his pitchfork. A turkey's head pokes out of the far trees.
- **Second picture (suggested), "A Wild Turkey, Labelled":**
  - Snood, wattle, beard, tail fan and three-toed feet.
  - Snood clear of the beak.
- **Taps:**
  - Tap the far trees and the turkey pops out: "gobble!"
  - The brother raises an eyebrow: "turkeys?"

**4. "I'm much too busy for turkeys."**
- **Picture:** the farm brother loaded down with egg baskets, a milk pail and
  a chicken under one arm.
- **Second picture (suggested), "The Farm Brother's Day":**
  - A sundial or clock face full of jobs: milk at dawn, eggs, move the
    chickens, market.
  - "No room left!"
- **Taps:**
  - The chicken flaps free and settles back: "bawk!"
  - The top egg teeters but doesn't fall.
  - The milk sloshes.

**5. "…I'll raise them on the sawmill land, where the trees have been cut."**
- **Picture:**
  - A sunny clearing: Part One's stumps with the young man's saplings,
    knee-high, beside them.
  - The sawmill and water wheel behind.
  - The young man gestures across the space.
- **Second picture (doc), "A Plan of the Farm":**
  - Fields, orchard, farmhouse, the river, and the sawmill on it.
  - The empty clearing hatched: "nobody using this".
- **Taps:**
  - The water wheel turns.
  - A sapling sways.
  - The young man: "plenty of room here!"

**6. "The turkeys can scratch and peck and help the new trees grow…"**
- **Picture:**
  - Turkeys foraging among the saplings, the young man with his hand on his
    heart, the farm brother starting to smile.
  - See question 3: these turkeys could sit in a `farmThought`-style cloud.
- **Second picture (doc), "How Turkeys Help Young Trees":**
  - Three numbered panels: scratching loosens the soil; droppings feed the
    roots; turkeys gobble the bugs that nibble the leaves.
- **Taps:**
  - The brother's smile grows (a `.smileB` swap).
  - A turkey snaps up a beetle.
  - The young man: "and turkeys to sell!"

**7. …a trail of grain into a little pen… the wild turkeys wandered in.**
- **Picture:**
  - Build it on Part Two, pages 8–9: the same winding trail across the
    clearing (`TRAIL3`), a wooden pen where the bag was.
  - The young man crouched behind a trunk where Boots peeked.
  - It must match Part Two, page 20's farm window.
- **Second picture (suggested), "Two Trails":** Boots's trail into the bag
  beside the young man's trail into the pen.
- **Taps:**
  - Each tap brings the next turkey stepping in.
  - The young man: "shh!" (like `tapPeekBoots`).
  - The pen gate swings gently shut.

**8. He built them a tall roost from long wooden poles…**
- **Picture:**
  - Dusk, with first stars. The young man lashes poles with rope, turkeys
    perch on the rungs, and a fox peers out of the bushes.
- **Second picture (doc), "Why Turkeys Sleep Up High":**
  - A low sun and turkeys flying up, with an arrow.
  - A fox at the foot of a smooth pole: "can't climb!"
- **Taps:**
  - The fox tries the pole and slides down: "hmph!"
  - A turkey flaps to the top rung.
  - The young man tightens the knot.

**9. By the end of spring, fluffy chicks were following their mothers.**
- **Picture:**
  - Hens leading lines of `turkeyChick`s between the saplings.
  - The chicks weave round the young man's feet while he laughs.
- **Second picture (doc), "The Turkey Year":**
  - Egg (spring), chick (summer), big plump turkey (autumn).
  - Drawn on the same season wheel as page 1, so it reads as one idea.
- **Taps:**
  - The chicks hop after their mother in a ripple.
  - One chick tumbles and gets up.
  - The young man laughs: "ha ha!"

### Summer: pages 10–17

- **Summer season page:**
  - **Picture:** the sawmill in high summer: a dragonfly, a hot sun, and the
    river just starting to look green.
  - **Taps:** the dragonfly darts; the sun beams.

**10. …a stranger was there too, selling timber for much, much less.**
- **Picture:**
  - The market: the sawmill brother's cart of neat golden boards.
  - The sneaky seller beside him: a new rig, identical every time he
    appears, with a thin moustache, long dark coat and crafty grin. He has
    huge rough log piles and a tiny price sign.
  - Townsfolk (`TOWNWIFE`, `TOWNMAN`) drifting to his side.
- **Second picture (doc), "Two Prices":**
  - The brother's fair sign and the stranger's tiny one, side by side.
  - See question 2.
- **Taps:**
  - The seller twirls his moustache: "bargain!"
  - The brother's face falls.
  - A customer hurries over to the cheap pile.

**11. Nobody bought the sawmill brother's boards…**
- **Picture:** he drives the still-full cart home along a sunset lane, head
  down, long shadows behind him.
- **Second picture (suggested), "Full Cart, Empty Purse":** Part One's "one
  board, one coin" (`vigBoardCoins`) again, but today every coin space is
  empty.
- **Taps:**
  - A cartwheel creaks.
  - The boards rattle.
  - He sighs: "nobody wanted them…"

**12. "Sometimes a seller has extra timber… Just wait, and he'll go away."**
- **Picture:** the father in his chair by the fire (`hearthFire`) with a
  blanket, and the worried son beside him.
- **Second picture (suggested), "What Father Expected":** the seller's pile
  shrinking week by week until he packs up and goes. Page 13 then proves him
  wrong.
- **Taps:**
  - The fire crackles.
  - Father nods: "just wait…"
  - The kettle steams.

**13. …all summer long, the sneaky seller kept coming back.**
- **Picture:** a row of 3–4 little market panels, like Part One, page 21.
  - The weeks move on: the flowers change and the sun gets hotter.
  - The same grin in every panel.
- **Second picture (suggested), "A Summer of Market Days":** a calendar strip
  with his grinning face stamped on every week.
- **Taps:**
  - Each panel's seller pops up: "back again!"
  - In the last panel he winks.

**14. …the water wheel creaked, groaned and stopped.**
- **Picture:**
  - Inside the sawmill, from exactly the angle of Part One, page 23: start
    from `sceneP20`.
  - The saw stalled halfway through a log, the sawmill brother scratching his
    head, summer light.
- **Second picture (doc):** Part One's water wheel diagram again (`vigP8`):
  river, then paddles, then wheel, then cogs, then saw.
- **Taps:**
  - The cogs: "creeeak… groan…", then stop.
  - The brother: "not again!" (a callback to the broken cog).
  - The saw: one sad clunk.

**15. Its paddles were jammed full of carp!**
- **Picture:**
  - Outside: the water wheel stuffed with flapping, goggle-eyed carp (the
    `carp` rig, the same as Part Two).
  - The green river crowded behind.
- **Second picture (doc):** page 14's diagram with carp in the paddles, and a
  red cross at each step: if the paddles can't move, nothing can.
- **Taps:**
  - The carp wriggle (the doc asks for this).
  - The wheel strains and rocks back.
  - A carp spits water: "blub!"

**16. Every morning the brothers scooped out the carp… suddenly everyone wanted fish.**
- **Picture:**
  - Left: dawn, both brothers scooping carp from the wheel with nets.
  - Right: the young man at a busy fish stall, with a painted sign behind him
    of the king's fish feast (Part Two, page 25 in miniature).
- **Second picture (doc):** Part One's market balance (`vigP9`), with a carp
  in one pan and coins in the other.
- **Taps:**
  - A net scoops a carp.
  - A customer's coins clink.
  - The king on the painted sign takes a bite.

**17. …fewer carp, the river ran clear, and the water wheel splashed round and round again!**
- **Picture:**
  - The wheel spinning in a clear blue river, the saw singing through a log,
    the sawmill brother cheering.
  - It must match Part Two, page 29: reuse that farm-window scene.
- **Second picture (doc), "Fewer Carp Each Week":** chalk tally marks on the
  sawmill wall, fewer each week, down to none. White chalk on a dark board.
- **Taps:**
  - The wheel spins faster.
  - Sawdust sprays.
  - The brother jumps and cheers (`.jumper` with `.cheer`).

### Autumn: pages 18–26

- **Autumn season page:**
  - **Picture:** the same frame: golden leaves, the clearing, the turkeys
    grown big.
  - **Taps:** leaves fall; a turkey fans his tail.

**18. …turkeys big and plump, and the saplings had grown tall around them.**
- **Picture:**
  - The flock strutting among saplings now taller than the young man.
  - The roost behind (the same one as page 8), golden leaves underfoot.
- **Second picture (suggested), "How Tall They Grew":** a height chart with
  the sapling at spring (knee-high) and at autumn (over his head).
- **Taps:**
  - A turkey fans his tail (`turkeyFan`).
  - Leaves drift down.
  - The young man stands against a sapling: "taller than me!"

**19. At market, people queued all the way round the square…**
- **Picture:**
  - A bird's-eye angle on the square with the queue winding round it.
  - Cooks from the lords' halls wear their lord's colours from Part Two (green
    plume, red roll, blue beret, purple, pink cone), so children spot them.
  - A painted sign of the king's turkey feast in the background.
- **Second picture (doc):** the market balance again: lots of people want a
  turkey and there are only a few, so each fetches more coins. Keep it to
  coins, with no numbers.
- **Taps:**
  - The queue shuffles one step forward.
  - A cook waves a ladle.
  - The king on the sign bites a drumstick.

**20. That night, he counted the coins under his tree…**
- **Picture:**
  - `underTree` at night, a warm lantern glow, and the purse spilling coins
    into his lap.
  - Part Two's `farmThought` cloud, lower and bigger, so it looks closer.
- **Second picture (doc), "Saving for a Farm":**
  - A jar marked up to 100, partly full.
  - The only number is the 100 at the top (the doc says to keep the turkey
    money vague).
- **Taps:**
  - The coins clink and sparkle.
  - The dream cloud glows and drifts nearer.
  - The lantern flickers.

**21. Luckily, grain was cheap that year…**
- **Picture:**
  - The brothers' cart (`grainCart`) piled with sacks outside the royal grain
    store from Part Two, page 30.
  - A cat peeking from the store, with one of Part Two's cat coats.
  - Match Part Two, page 40.
- **Second picture (doc), "Grain Until Spring":** a row of sacks, one for each
  month to spring, with a turkey footprint on some: "for the turkeys too".
- **Taps:**
  - The cat blinks slowly.
  - A sack thumps onto the cart.
  - The farm brother pats the pile.

**22. …the mountain growing barer and barer.**
- **Picture:**
  - The young man on a hilltop, shading his eyes.
  - The Northern Mountain in the distance, the same silhouette as Part Two,
    pages 41–42, bare halfway up.
- **Second picture (suggested), "The Mountain, Then and Now":** spring's
  green mountain beside today's.
- **Taps:**
  - The mountain: a round lens zooms in on woodcutters and a fir tips over
    (reuse `woodLens` from Part Two, page 42).
  - The young man: "where are the trees going?"

**23. "Without trees, the rain will wash the soil away…"**
- **Picture:** a close-up of rain running down the bare slope between stumps,
  carrying brown mud into the river.
- **Second picture (doc), "Roots Hold the Soil":** two hillsides in the rain.
  Roots hold one; the bare one's soil slides into the river.
- **Taps:**
  - The cloud rains harder.
  - Mud trickles down (an animated dashed stroke).
  - A worm pops up: "hey!"

**24. "And that's where the sneaky seller's cheap timber comes from!"**
- **Picture:**
  - A big close-up of the young man's face lighting up.
  - Behind him, `kingdomModel` with a line of log carts from the mountain to
    the market. Reuse Part Two, page 30's `.mapcart` rolling carts on the
    `top` layer.
- **Second picture (doc), "Two Ways to Harvest a Forest":** Part One's "cut
  one, plant one" (`vigP12`) beside "cut everything", with a bare hill of
  stumps.
- **Taps:**
  - His face: sparkles and "aha!"
  - The log carts roll.
  - The seller's tiny face grins at the market.

**25. …built them a snug winter barn from the boards nobody bought.**
- **Picture:**
  - The sawmill brother hammering the golden boards from pages 10–11 (arm
    pose `hammer`).
  - The farm brother carrying in sacks, turkeys peering out.
  - See question 4.
- **Second picture (suggested), "A Barn from Boards":** boards, then a frame,
  then the barn, in numbered steps.
- **Taps:**
  - The hammer goes "bang, bang".
  - A turkey peeks out: "gobble!"
  - A sack thumps down.

**26. So he packed his bag and set off north to warn them.**
- **Picture:**
  - `kingdomModel` with a new dotted line from the farm towards the bridge
    and the mountain, in his own colour; Boots's routes fainter.
  - A `dioInset` of his brothers waving him off at the gate (like Part Two,
    page 45's coach inset).
- **Second picture (suggested), "The Road North":** a strip map like Part
  Two's "The Road to Market" (`vigP5`): farm, bridge, mountain.
- **Taps:**
  - The wind head and the compass.
  - The brothers wave.
  - The young man walks a step.

### The bridge: pages 27–39

**27. At the bridge to the northern lands, two robbers blocked the way.**
- **Picture:**
  - A rickety wooden bridge over a muddy creek.
  - Two robbers, one tall and one short, with big hats and arms crossed.
  - The mountain beyond.
- **Second picture (suggested), "A Rickety Bridge":** labels for "missing
  plank!", "wobbly rail", "very muddy".
- **Taps:**
  - The tall one's hat slips over his eyes.
  - The short one goes up on tiptoe: "grrr!"
  - A plank creaks.

**28. "Give us your purse… or into the mud you go!"**
- **Picture:**
  - The robbers looming.
  - The young man hugging the purse from page 20.
  - Gloopy brown mud below.
- **Second picture (suggested), "Why Is the Creek So Muddy?":** rain washing
  soil off the bare mountain into the creek. This ties the mud to page 23.
- **Taps:**
  - He hugs the purse tighter.
  - The robbers growl.
  - The mud: "blorp".

**29. There was a tussle and a tumble, and SPLAT!**
- **Picture:**
  - A cartoon dust cloud with hats, boots and elbows poking out.
  - The young man arcing over the rail, still holding the purse.
  - A big "SPLAT!"
- **Second picture (suggested), "How a Splat Happens":** a dotted arc, with
  "up… over… SPLAT!" in numbered steps, deadpan.
- **Taps:**
  - The cloud bounces with "biff!" and "bonk!" pops.
  - Mud drops fly up (brown sparks).
  - A hat spins.

**30. …so covered in mud that he didn't even look like himself.**
- **Picture:** a mud-covered lump sitting in the creek, just two blinking
  eyes. The purse, also muddy, peeks out.
- **Second picture (suggested), "Mud, Measured":** his outline with lines for
  ankle-deep, knee-deep, and all over.
- **Taps:**
  - The eyes blink.
  - Mud drips.
  - A frog on his head croaks.

**31. Just then, a grand golden carriage came rumbling up the road.**
- **Picture:**
  - The coach from Part Two (`coachTeam`, flags), with the king and the
    princess at the window and Boots on the roof.
  - It must match Part Two, page 45 and its end page.
- **Second picture (suggested), "Who's on the Coach":** a labelled side view:
  king, princess, Boots on the roof.
- **Taps:**
  - The horses toss their heads.
  - The flags wave.
  - Boots's tail swishes.

**32. The royal guards charged forward, and the robbers ran away…**
- **Picture:**
  - Guards on horseback (`GUARD` plus the coach horses with riders).
  - The robbers scrambling off in a dust cloud.
- **Second picture (suggested), "A Horse's Stride, a Robber's Stride":**
  footprints compared, a comic speed diagram.
- **Taps:**
  - The robbers' legs whirl faster (`.running`).
  - A guard's trumpet sounds.
  - Dust puffs.

**33. And down from the carriage roof leapt Boots!**
- **Picture:** Boots mid-leap in his boots, and the young man's muddy face
  breaking into a huge grin. The first time they've met since spring.
- **Second picture (suggested), "Boots's Leap":** the arc from the roof to the
  ground, measured in cat-lengths.
- **Taps:**
  - Boots springs higher.
  - The young man: "Boots!"
  - Mud splashes.

**34. "Your Majesty… this is the Prince who sent you all those gifts!"**
- **Picture:**
  - Boots bowing, the same bow as Part Two, page 15.
  - The muddy young man blinking.
  - The king and the princess at the coach door. She peeks shyly, then smiles
    (`onShow`).
- **Second picture (suggested), "Who Sent the Gifts?":** three round pictures
  (the turkey, the carp, the rats), each tagged "from the Prince", with arrows
  to the young man. The payoff of Part Two.
- **Taps:**
  - Boots bows.
  - The king: "ho, ho!"
  - The princess peeks.
  - The young man blinks.

**35. …once he was washed and dressed, he looked every bit a prince.**
- **Picture:**
  - The young man standing tall in a velvet cape and fancy tunic: a new
    `PRINCE` spec built from `BOY`.
  - The princess's shy peek, then smile.
  - Boots giving a thumbs-up.
  - Perhaps a wash tub and muddy clothes off to one side.
- **Second picture (suggested), "From Muddy to Prince":** wash tub, towel,
  tunic, cape, in numbered steps.
- **Taps:**
  - The cape swirls.
  - The princess smiles and blushes.
  - Boots winks.

**36. "And where were you headed, young Prince?" asked the king.**
- **Picture:** the king leaning out of the coach window, curious.
- **Second picture (suggested), "Two Roads North":** a tiny map with the
  king's dotted route and the young man's, meeting at the bridge. The two
  stories meet.
- **Taps:**
  - The king's eyebrows go up: "hmm?"
  - The horses stamp.
  - The princess leans to listen.

**37. "North, Your Majesty, to see who is cutting down all the trees…"**
- **Picture:** the young man (now in his cape) pointing at the bare mountain.
- **Second picture (suggested):** the woodcutters through a lens, as on page
  22, with the foreman (see question 1).
- **Taps:**
  - The lens zooms in on the woodcutters.
  - The young man: "north!"
  - The cape flutters.

**38. "Why, so am I," said the king. "Come, ride with us!"**
- **Picture:** the prince climbing in beside the princess, and Boots hopping
  up onto the roof.
- **Second picture (suggested), "Inside the Coach":** a cutaway with the king,
  the princess and the prince on the seats, and Boots on the roof.
- **Taps:**
  - The door swings.
  - Boots hops up.
  - The princess shuffles over.

**39. But Boots leapt down and raced ahead, as cats love to do.**
- **Picture:**
  - The coach rolling north, with Boots dashing far ahead, tail high.
  - Compose it as a sibling of Part Two's end picture (`sceneEndCoach`).
- **Second picture (suggested), "Boots's Plan":** page 1's plan scroll
  returns. Turkey ✓, carp ✓, rats ✓, and now the crown ✓ too, with the
  mountain as the new "?".
- **Taps:**
  - The coach rolls (`.rolling`).
  - Boots dashes off (`.running`).
  - Everyone in the coach waves.

### End page

- **Picture:** dusk on the north road, the coach small in the distance, and
  the bare mountain under the first stars.
- **Text:** "Next: Part Four" (see question 5).

## 6. Phases

Publish to `main` after each phase.

0. **Skeleton:** all 39 pages with Aaron's words, the season pages, page
   numbers, the bookmark key, the link from the contents page, and the "next"
   link on Part Two's end page.
1. **New shared pieces:**
   - the sneaky seller, the robbers, horses with riders and the prince's
     clothes;
   - the market square, the mill with carp, and the bridge and creek;
   - the north route on the map.
2. **Spring:** pages 1–9.
3. **Summer:** pages 10–17.
4. **Autumn:** pages 18–26.
5. **The bridge:** pages 27–39 and the end.
6. **Full test pass,** a contact sheet for Aaron, and the live URL.

**Git:**
- Other sessions edit `part-1.html`, `part-2.html`, `index.html` and the doc.
- Merge `origin/main` before every push to `main`.
- Only touch `part-2.html` for the link to Part Three.
