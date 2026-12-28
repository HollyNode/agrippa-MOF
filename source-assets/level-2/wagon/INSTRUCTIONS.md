# The wagon under the wall: replace the placeholder with this model

For Claude Code. Written 27 December 2026. This folder is the source; the contract is `docs/briefs/L2-03-under-the-wall.md`, sections 11 to 13. Where they differ, the brief wins. If something here is unclear or does not match the code as it now stands, stop and ask Matt.

| File | What it is |
|---|---|
| `wagon.glb` | Scene `whole`: node `wagon`, 38 named pieces. Scene `broken`: node `wagon_broken`, 13 pieces, each already where its whole one stood. |
| `wagon.parts.json` | The map: pivot, place, size, weight, `blast`, `becomes`, and `places` (driver's seat, fire, powder, tailboard, horses). |
| `wagon-cover.jpg` | The painted cover, from Matt's drawing. Also inside the GLB. |

## Do it in this order. Report after step 1, before changing the scene.

0. **Commit and push the work already in the tree**, with this folder and the briefs. Nothing below starts on uncommitted work.
1. **Parts mode in `tools/glb2js.py`** (brief, section 11). Every named node kept separate, with its own pivot and place, at one shared scale, colours from `COLOR_0`. Read both scenes. The existing mode's output must not change. Write `game/wagonparts.js`, and copy the cover to `game/`. Say the file size and how you will load the picture.
2. **Swap the whole wagon in** `levels/valencia/fort/799m-path-wagon.js`.
   - Replace the placeholder's bed, sides, tilt, wheels and pole. Keep its horses, driver, lantern and lights until Matt sends models.
   - The placeholder's body is centred at x = -1.2 in its group; this one at x = 0. Both face +x. Keep the body where it stands in the world now, and move the horses, driver, lantern, flames, fire light, flash and tilt target to suit, from `places`.
   - Turn the four wheels about their hubs (`spin_axis`) by distance rolled. Their radius is 0.55 m, front and rear alike.
   - Draw it merged until the blast: the body, the cover, the four wheels.
   - Set its collider from the body: 3.64 m long, about 1.6 m wide, plus the horses while they stand there.
3. **The blast.**
   - Hide every piece marked `swapped` and show what it `becomes`, in the same frame, under the flash.
   - Throw the pieces marked `thrown` from their own places, up and outward, turning. Heavier pieces (`mass_kg`) go slower and lower. They land, lie flat and stop. Leave the ones marked `stays`.
   - The five debris pieces replace the 16 boxes; `copies` is a suggestion.
   - Once everything is still, merge the wreck again.
   - The wreck must look the same after a save and reload.
   - Section 11's damage rings are measured from the side of the body: 1.82 m either way along x, 0.80 m either way along z. What is thrown is for show and hurts nobody.
4. **The approved lines** (brief, section 13).
5. **Checks.** All 51 names arrive. Wheels turn in place. Nothing jumps at the swap. A lit bolt still finds the cover, and an unlit one still does nothing. The tailboard search and the gear still work, whole and burnt. The frame rate on the strip before, during and after the blast, in both views, against the placeholder's. Stills: arriving, standing, burning, the blast, the wreck. Then the usual set for the end of a piece of work.

## Leave alone

The bell, the runner, the timings, the patrols, who flees, the gear's rules, and Cologne's own wagons (`MODEL_IWAGON`).

## For Matt to judge by playing

Which pieces fly (the `blast` column is a proposal), how far, how the painted cover looks under the hatch pass at night, and whether the wagon reads as the Emperor's before it stops.
