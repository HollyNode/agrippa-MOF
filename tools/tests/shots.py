"""Take pictures of places, to look at after a change.

  python tools/tests/shots.py prison:PRX+8:1.4 lord:LDX-2:0.5 town:0:71.5

Each argument is place:x:z, where x and z may use the game's own constants. For each, four pictures are written to
tools/tests/out/: one from overhead and three in first person, looking north, east and south.
"""
import sys
from common import Game, OUT, run

async def main():
    jobs = [a.split(':') for a in sys.argv[1:]] or [['town', '0', '40']]
    async with Game() as g:
        await g.open(); await g.ev("document.getElementById('hud').style.display = 'none'")
        for place, x, z in jobs:
            await g.go(place, x, z)
            for name, mode, yaw in (('iso', 'iso', 0), ('north', 'fp', 3.14), ('east', 'fp', 1.57), ('south', 'fp', 0)):
                await g.look(mode, yaw, 0.05); print(await g.shot(f'{place}-{name}'))
        print('errors', g.errors[:3]); return not g.errors

run(main)
