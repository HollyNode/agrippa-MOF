"""Level 2, Act I: can the fort interior be crossed on foot? A load check cannot catch a doorway blocked by its own furniture; this can.

  python tools/tests/check_l2_walk.py                 every route
  python tools/tests/check_l2_walk.py stores          only the routes named
  WALK_VERBOSE=1 ...                                  print where he is every second

Each route starts at the 'inside' checkpoint (the top of the cistern ladder) and walks Agrippa from waypoint to waypoint by holding
the forward key and turning him toward the next point, as a player would. No teleport. A route fails if he stops making progress.
At the stair head he uses the door, and the route passes only if he arrives in the yard.
"""
import os, sys, time
VERBOSE = os.environ.get("WALK_VERBOSE") == "1"
from common import Game, run

# waypoints are (x - VFX, z) in the fort interior. Through each doorway, then up the stair to the yard door
ROUTES = {
    # brief L2-04: the undercroft is 22 by 16 and the hatch is at its west end. North route by the tuns and the stores; south route by the jars and the guardroom
    'stores':    [(-14, 2.6), (-14, -4.9), (-6, -5.2), (2.6, -5.2), (2.6, -2.6), (5.2, -2.6), (6.9, -2.6), (6.9, -.4), (6.9, 1.3), (7.2, 2.4), (11.6, 2.5), (12.8, 2.6), (12.8, -4.9)],
    'guardroom': [(-13.6, 5.6), (-6, 5.4), (0.4, 5.6), (5.0, 5.2), (5.2, 2.6), (7.2, 2.5), (11.6, 2.5), (12.8, 2.6), (12.8, -4.9)],
}

WALKER = """(pts) => { const X = VFX; if(view !== 'fp') toggleView(); window.__walk = { pts:pts.map(p => [X+p[0], p[1]]), i:0, best:1e9, at:performance.now(), stuck:false, done:false };
  clearInterval(window.__walkT); window.__walkT = setInterval(() => { const w = window.__walk; if(w.done || w.stuck) { keys.KeyW = false; return; }
    if(trans.on || dlg.lines){ keys.KeyW = false; w.at = performance.now(); return; }
    const [tx, tz] = w.pts[w.i], dx = tx - player.pos.x, dz = tz - player.pos.z, d = Math.hypot(dx, dz);
    if(d < .35){ w.i++; w.best = 1e9; w.at = performance.now(); if(w.i >= w.pts.length){ w.done = true; keys.KeyW = false; } return; }
    if(d < w.best - .05){ w.best = d; w.at = performance.now(); } else if(performance.now() - w.at > 12000){ w.stuck = true; keys.KeyW = false; return; }
    player.yaw = Math.atan2(dx, dz); keys.KeyW = true; }, 20); }"""


async def main():
    names = sys.argv[1:] or list(ROUTES)
    ok = True
    async with Game() as g:
        for name in names:
            g.errors.clear()
            await g.open(query='level=valencia&at=inside&profile=thorough'); await g.wait(1500)
            await g.ev("FORT.watchOff = true")   # the guards would stop him; this checks the floor plan, check_l2_watch the guards
            await g.ev(f"({WALKER})({[list(p) for p in ROUTES[name]]})")
            t0 = time.time(); r = None
            while time.time() - t0 < 600:
                await g.wait(1000)
                r = await g.ev("({ i:__walk.i, n:__walk.pts.length, done:__walk.done, stuck:__walk.stuck, x:+(player.pos.x - VFX).toFixed(2), z:+player.pos.z.toFixed(2), y:+player.pos.y.toFixed(2), place:place.key })")
                if VERBOSE: print(r)
                if r["done"] or r["stuck"]: break
            arrived = False
            if r and r['done']:
                label = await g.ev("nearest ? nearest.label() : ''")
                if label == 'Up to the yard':
                    await g.ev("nearest.act()"); await g.wait(5000); arrived = await g.ev("place.key === 'fortYard'")
            good = bool(r and r['done'] and arrived and not g.errors)
            where = f"stopped at x=VFX{r['x']:+}, z={r['z']} (waypoint {r['i']+1} of {r['n']})" if r and not r['done'] else ('reached the yard' if arrived else 'at the stair head, but the yard door did not take him')
            print('ok  ' if good else 'FAIL', name, where, g.errors[:3]); ok = ok and good
    return ok

run(main)
