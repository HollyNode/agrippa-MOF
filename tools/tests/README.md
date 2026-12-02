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
| `python tools/tests/shots.py prison:PRX+8:1.4` | Pictures of a place, written to `tools/tests/out/` |

Each exits 0 on success and 1 on failure.

## Things to know

- The scripts serve `game/` on a local port themselves. Nothing needs to be running.
- By default they render in software, headless. Game time runs slowly that way, so anything timed (the death sequence, cut-scenes) is stepped by hand in the script. Set `AGRIPPA_GPU=1` to run in a visible window on the real graphics card.
- `G.ev('<code>')` runs code inside the game's own scope. It is how the scripts read and set the game's state, and it works from the browser console too.
- A new build has a new save signature, so a save written by one build is refused by the next. The save check writes and reads within one build.
- These were written on Linux and ported. They ran there before being handed over; on Windows they have not been run yet.
