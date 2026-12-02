# Conversion tools

These are the Python scripts Claude used to turn source models into the files in `game/`. They need Python 3 with `numpy` and `Pillow`; `glb2js.py` also needs `fast-simplification`, and `splat.py` needs `scipy`.

| Script | What it does | Example |
| --- | --- | --- |
| `glb2js.py` | Reduces a static GLB and bakes its texture into vertex colours. Writes a `.js` file that defines `window.MODEL_<NAME>` | `python3 glb2js.py in.glb out.js 40000 SIGN` |
| `rig2js.py` | Converts a rigged GLB (skeleton, weights, texture) to a `.js` file that defines `window.<NAME>`, read by `game/rig.js` | `python3 rig2js.py Agrippa.glb agrippa.js RIG_AGRIPPA 1024` |
| `splat.py` | Renders the front and back of a flat model to PNG images with transparency. Used for the tavern sign and the banner in `game/cards.js` | `python3 splat.py sign.glb sign 1400` |
| `sky2js.py` | Packs the night-sky image into `sky.js` | |
| `glbinfo.py`, `glbimg.py` | Print a GLB's contents; pull its textures out | |
| `transcribe.py` | Rough speech-to-text used to line recordings up with script lines | |

The arguments are: input file, output file, then a size (triangle count or texture width) and the name the game looks the model up by. The order differs slightly between scripts, so read the first lines of each before running it.
