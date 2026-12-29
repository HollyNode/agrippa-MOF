# The goods wagon: Cologne's three covered wagons, and Ruprecht's in the quarry

For Claude Code. Written 28 December 2026. Matt wants this neutral wagon in place of every covered wagon in Cologne, and in place of the placeholder in the quarry. If something here does not match the code as it now stands, stop and ask him.

| File | What it is |
|---|---|
| `goods-wagon.glb` | Scene `goods_wagon`, 54 named parts, 29,556 triangles, with a pole for two horses. For the quarry. |
| `goods-wagon-light.glb` | The same wagon with fewer facets: 33 parts, 10,692 triangles, with shafts for one horse. For Cologne. |
| `goods-wagon.parts.json` | Each part of the full wagon: pivot, place, size, weight. |
| `065-model-parts.js`, `cologne-wagon.js`, `quarry-wagon.js` | The code to put in, as tested. |
| `goods-wagon-drawing.png` | Matt's drawing. He asked for the crowned eagle shield to be left off. |
| `expected-*.png` | How it looked in the test. |

## Steps

0. **Commit the work already in the tree first**, with this folder.
1. **Convert.**
   - `python tools/glb2js.py source-assets/goods-wagon/goods-wagon.glb game/goodswagon.js parts MODEL_GOODSWAGON`: 54 names, 19,052 triangles (the converter counts shared meshes once), about 624 KB.
   - `python tools/glb2js.py source-assets/goods-wagon/goods-wagon-light.glb game/goodswagonlight.js parts MODEL_GOODSWAGON_LIGHT`: 33 names, 6,872 triangles, about 210 KB.
2. **Load them.** In `src/index.template.html`, add both scripts straight after `boatparts.js`.
3. **Shared code.** Copy `065-model-parts.js` to `engine/`, and add it to `src/build-order.json` straight after `engine/060-primitives.js`. It holds `bytesOf` and `partsG`, which are now inside the boats' block in `levels/cologne/places/430-glaziers.js`: delete them there, so there is one copy. The boats must look the same afterwards.
4. **Cologne.** In `wagon()` in `levels/cologne/town/420-town-life.js`, replace the whole `if(window.MODEL_IWAGON){ ... }` branch with `cologne-wagon.js`. All three wagons are made there: two in the Fish Market and one in the lane (`480-stair-and-lane.js`). Their places, horses and coats do not change.
5. **The quarry.** In `levels/valencia/fort/795-fort-places.js`, replace the block that starts `// Ruprecht's wagon on the east side` with `quarry-wagon.js`.
6. **The old wagon.** Nothing else uses `MODEL_IWAGON`. Confirm that, then take the `iwagon.js` script out of the template, keeping the loading-bar call beside it.
7. **Build and check:** the load, save and death checks for both levels. Compare with the three pictures. Walk round each wagon: nobody should pass through it or stick on it. Ruprecht and Stephen can still be reached and spoken to.

## Why it is as it is

- **The quarry wagon has no pole.** It is unhitched there, and a pole would reach toward the men standing apart. The parts are in the model if Matt wants them back: remove the list from the `goodsWagon` call.
- **The quarry's work shelf is now a bench** beside the wagon, because the shelf would have cut into the wheels.
- **The lanterns glow but light nothing.** No lights were added.
- **Wagons of one kind share one geometry.**

## Tell Matt

- Nights saved before this build cannot be continued, because the save counts the scene's objects.

## Leave alone

The stolen wagon under the wall (`wagonparts.js`, `799m`), the open cart in the muster yard, the ox wagons in the dream, and all dialogue. Broken and burnt pieces for this wagon do not exist yet: Matt may want them for Act III.
