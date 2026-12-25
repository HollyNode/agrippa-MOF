"""The far city for Level 2's quarry: Matt's painting of the fort on its hill, cut to its own outline and graded for night.
   python tools/vista.py "docs/Visual/Level-1/Level-2/The Black Fort — Tarragona.png" game/fort-vista.png
   The page shows what lies past 200 m exactly as supplied (no ink, no hatching), so the colours written here are the colours seen."""
import sys
from PIL import Image, ImageFilter
import numpy as np
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGBA')
a = im.getchannel('A'); im = im.crop(a.point(lambda v: 255 if v > 20 else 0).getbbox())
W = 2048; im = im.resize((W, round(im.height*W/im.width)), Image.LANCZOS)
p = np.asarray(im).astype(np.float32)/255
lum = p[..., 0]*.299 + p[..., 1]*.587 + p[..., 2]*.114
lum = np.clip((lum - .04)/.62, 0, 1)**1.25                       # the painting is lit from the left, as the moon lights it here: keep its lights, sink its shadows
night = np.stack([lum*88 + 5, lum*102 + 6, lum*138 + 10], -1)     # moonlit stone: cold, a little above the sky behind it at its brightest, well under it in shadow
out = np.dstack([night, p[..., 3:4]*255]).clip(0, 255).astype(np.uint8)
Image.fromarray(out, 'RGBA').save(dst, optimize=True)
print(dst, out.shape[1], 'x', out.shape[0])
