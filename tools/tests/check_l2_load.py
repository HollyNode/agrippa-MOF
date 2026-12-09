"""Level 2, Act I: does each checkpoint load, with each carry-over profile, without a script error?

  python tools/tests/check_l2_load.py                     every checkpoint with every profile (16 loads; slow in software rendering)
  python tools/tests/check_l2_load.py quarry:thorough     only the pairs named

Each load opens ?level=valencia&at=<checkpoint>&profile=<profile>, presses Begin, and checks the place, the position and the gear.
"""
import json, sys
from common import Game, REPO, run

CHECKPOINTS = ['quarry', 'arms', 'wall', 'water', 'inside', 'gate', 'word', 'light']
PROFILES = sorted(p.stem for p in (REPO / 'levels/valencia/data/profiles').glob('*.json'))

async def main():
    jobs = [a.split(':') for a in sys.argv[1:]] or [[c, p] for c in CHECKPOINTS for p in PROFILES]
    ok = True
    async with Game() as g:
        for at, prof in jobs:
            g.errors.clear()
            await g.open(query=f'level=valencia&at={at}&profile={prof}'); await g.wait(1500)
            want = json.loads((REPO / f'levels/valencia/data/profiles/{prof}.json').read_text(encoding='utf-8'))
            r = await g.ev("({ level:LEVEL.key, at:FORT.at, place:place.key, cp:FORT.checkpoints[FORT.at].place, x:player.pos.x, cx:FORT.checkpoints[FORT.at].x, z:player.pos.z, cz:FORT.checkpoints[FORT.at].z, started, rank:player.level, sword:player.sword, sigil:player.sigil, ward:player.ward || 0, arm:document.getElementById('gArm').textContent })")
            good = (r['level'] == 'valencia' and r['at'] == at and r['place'] == r['cp'] and abs(r['x'] - r['cx']) < 3 and abs(r['z'] - r['cz']) < 3
                    and r['started'] and r['rank'] == want['rank'] and r['sword'] == (want['arms'] == 'dussack') and r['sigil'] == (want['art'] == 'mars') and not g.errors)
            print('ok  ' if good else 'FAIL', f'{at}:{prof}', r, g.errors[:3]); ok = ok and good
    return ok

run(main)
