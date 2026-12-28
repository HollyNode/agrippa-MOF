# Checks

Small scripts that open the built game in a headless browser and poke it. They are not a test suite: they catch a game that will not load, a save that does not come back, a conversation that has lost its recording. They cannot tell you whether something looks or sounds right.

## Set up, once

```
pip install playwright
playwright install chromium
```

## Run

From the repository root, after `npm run build`:

| Command | Checks |
| --- | --- |
| `python tools/tests/check_load.py` | The game loads and starts with no script error |
| `python tools/tests/check_save.py` | Save, reload, continue: the state comes back the same |
| `python tools/tests/check_death.py` | Die, continue: back at the save |
| `python tools/tests/check_voice.py` | A recorded conversation finds its audio and the audio follows the lines |
| `python tools/tests/check_l2_load.py` | Level 2: each checkpoint loads with each carry-over profile, in the right place with the right gear. Name pairs (`quarry:thorough`) to run fewer |
| `python tools/tests/check_l2_walk.py` | Level 2: Agrippa walks the fort interior on foot from the cistern hatch to the yard door, once through the stores and once through the guardroom. Catches a doorway blocked by its own furniture, which a load check cannot  The watch is stood down (`FORT.watchOff`) for this one. |
| `python tools/tests/check_l2_water.py` | Level 2: the cistern drained both ways through the real controls. Sluice B first: quiet, to the counterweight pit, walkway and ladder clear, gate free; held, it stays down; let go, it refloods in about 20 s. Sluice A first: loud, to the ditch. `B` or `A` to run one |
| `python tools/tests/check_l2_crossbow.py` | Level 2: real R, Space, C, W and right-button presses. The aim (8.1): no crosshair until spanned; the spread wide, settling, tightest crouched, open walking; eight bolts inside the ticks; the X over a mark; the drop mark; the zoom. Raise, span, loose at the quarry's wineskin, rope and lantern; a miss; lower; cut the bell rope from under the wall; a bolt into a man leaves him down, not dead. Stills of the bow in his hands |
| `python tools/tests/check_l2_orders.py` | Level 2: real T presses at things. Sebastian holds the windlass and keeps the water down after Agrippa climbs out; a spot over water is refused; looking at him sets him following; a spot on the floor, first person and overhead, has him keep there. Reads each bark off the screen |
| `python tools/tests/check_l2_block.py` | Level 2: the block with the buckler, in the yard. A man strikes; the guard goes up 0.2 s before the blow, held from before, or not at all: turned and staggered, three tenths, full. The guard prompt twice, then never again. Q with the bow raised lowers it. Stills of the buckler |
| `python tools/tests/check_l2_watch.py` | Level 2: the watch (C2), the sentries' lamps (8.2) and the cover inside (section 7). Inside: seen in a guard's light he is alerted and calls others; under a cot he is not seen and cannot stand; heard running, the meter says so; E from behind stuns, a strike from behind kills only with the ambush; under the stair from the stores; the loud water wakes a sleeper. On the wall: seen in a sentry's pool, the night starts again; a lamp shot out is relit at the brazier. Stills |
| `python tools/tests/check_l2_path.py` | Level 2: under the wall as an action space (brief L2-03). The forest and shed; the three patrol patterns; seen raises the alarm without a restart and hiding ends it; bushes; stun and strike from behind; the sentries' bolts and cover; the bell, the runner, the wagon and its six; lighting a bolt and burning the tilt; who can die on the path. Prints the frame rate with the six on the ground, in both views. Stills `l2p-*.png` |
| `python tools/tests/check_l2_ladder.py` | Level 2: ladders and ledges (brief L2-02, Q-A), in the development test place `?level=valencia&at=climb`, in both views: the Climb prompt at each end, up and down by W and S, no bow, guard or strike and no save on the ladder, the ledge face a wall from below and its edge holding him on top, Sebastian waiting below. Then the topic list: heard topics drop out, Leave is offered, and what was heard survives a save and reload. Stills `l2-ladder-*` |
| `python tools/tests/shots.py prison:PRX+8:1.4` | Pictures of a place, written to `tools/tests/out/` |

Each exits 0 on success and 1 on failure.

## Things to know

- The scripts serve `game/` on a local port themselves. Nothing needs to be running.
- By default they render in software, headless. Game time runs slowly that way, so anything timed (the death sequence, cut-scenes) is stepped by hand in the script. Set `AGRIPPA_GPU=1` to run in a visible window on the real graphics card.
- The Level 2 checks wait in game seconds (`FORT.clock`), not real ones, so they hold on a slow machine; in software rendering they take far longer. Run them with `AGRIPPA_GPU=1`.
- With `AGRIPPA_GPU=1` the windows are on your screen. Don't type into one or close it while a check runs: a stray E press works a lever, and a closed window fails the check with `TargetClosedError`.
- `G.ev('<code>')` runs code inside the game's own scope. It is how the scripts read and set the game's state, and it works from the browser console too.
- A new build has a new save signature, so a save written by one build is refused by the next. The save check writes and reads within one build.
- These were written on Linux and ported. On Windows, in headless software rendering, the page takes about a minute to build its scene before it counts as loaded, so the page timeouts are four minutes.
