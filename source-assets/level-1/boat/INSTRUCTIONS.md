# The boats at the ferry jetty: replace two barges with this model

For Claude Code. Written 28 December 2026. Level 1, Cologne. Matt has approved the shape, and which boats it replaces: the two nearest the quay that show in both views when Agrippa and Sebastian first meet Jakob at the ferry stair. If something here does not match the code as it now stands, stop and ask him.

| File | What it is |
|---|---|
| `boat.glb` | Scene `boat`, 25 named parts, 8,996 triangles, colours in `COLOR_0`. |
| `boat.parts.json` | Each part's place and size, the lantern's place, and which parts are cargo. |
| `cargo-boat.js` | The code to put in, as tested. |
| `boat-drawing.png` | Matt's drawing. |
| `expected-overhead.png`, `expected-first-person.png` | How it looked in the test. |

## Steps

0. **Commit the work already in the tree first**, with this folder.
1. **Convert.** `python tools/glb2js.py source-assets/level-1/boat/boat.glb game/boatparts.js parts MODEL_BOAT`. Expect 25 names, 8,860 triangles (the converter's own count) and about 312 KB.
2. **Load it.** In `src/index.template.html`, add `<script src="boatparts.js"></script>` straight after `wagonparts.js`.
3. **Swap the boats** in `levels/cologne/places/430-glaziers.js`:
   - Remove `boat(47.4,12,Math.PI/2,'barge',1);` and `boat(48.2,33,Math.PI/2 + .04,'barge',3.3);`. Put the contents of `cargo-boat.js` in their place, before `boat(49,62,...)`. The order matters: `river.boats` is saved by position.
   - In the lantern lights loop, change `[[47.4,12],[49,62]]` to `[[49,62]]`. `cargo-boat.js` adds the new boat's light, so the number of lights stays the same.
   - In the reflections list, change `[47.4,5.6,7],[48.2,26.6,6],` to `[47.9,16.3,7],`. The second boat's lantern is dark, so it has no reflection.
4. **Build and check**, then the usual load, save and death checks. Compare with the two pictures.

## Why it is placed as it is

- **Height, y = -.7.** The water you see here is the dark plane at y -.05, not the river at -.3. Any lower and water shows through the deck when she rocks.
- **x = 47.9.** The small landing at z 10 reaches x 46. Any nearer and the hull cuts into it.
- **The second boat** is turned round, unlit and without cargo, so the two do not look like copies.

## Tell Matt

- Level 1 nights saved before this build cannot be continued, because the save counts the scene's objects.

## Leave alone

The cogs, skiffs, ship mills, the other two barges, the jetty and landings, and all dialogue.
