"""Level 2: ladders climbed within a place, and ledges (brief L2-02, stage Q-A), in the test place (?level=valencia&at=climb).

  python tools/tests/check_l2_ladder.py

In each view: the 'Climb' prompt at the foot; up the ladder by holding W, stepping off on the ledge at 3 m; on the ladder the crossbow,
the guard and the strike do nothing and the game will not save; Sebastian stays below; the ledge's edge holds him (no fall) and its face
is a wall from below; down again by the prompt at the top and S. Stills on the ladder in both views.
Then the topic list (A2): heard topics drop out, 'Leave' is offered, and what was heard comes back after a save and a reload.
Stage Q-E adds the Needle's three ladders to this check.
"""
from common import Game, run

Q = 'level=valencia&at=climb&profile=thorough'


async def until(g, cond, secs):
    for _ in range(int(secs*5)):
        if await g.ev(cond): return True
        await g.wait(200)
    return False


async def climb(g, mode):
    res = {}
    await g.open(query=Q); await g.wait(2500)
    await g.ev(f"if(view !== '{mode}') toggleView(); fort.xbow = true; fort.bolts = 3")
    L = "FORT.climbTest"
    # to the foot, facing the ladder
    await g.ev(f"player.pos.copy({L}.footStand); player.hy = 0; player.yaw = {L}.yaw"); await g.wait(600)
    res['prompt foot'] = await g.ev("nearest ? nearest.label() : ''")
    # walking into the ledge's face from below: a wall
    # straight at it: W in first person; overhead W goes up the screen (north-west), and W with D is due north
    north = "keys.KeyW = true" + ("; keys.KeyD = true" if mode == 'iso' else '')
    await g.ev(north); await g.wait(1500); await g.ev("keys.KeyW = false; keys.KeyD = false")
    res['wall below'] = await g.ev("player.hy === 0 && player.pos.z > -2")
    await g.ev(f"player.pos.copy({L}.footStand); player.yaw = {L}.yaw"); await g.wait(400)
    await g.ev("nearest.act()"); await g.wait(600)
    res['on'] = await g.ev("!!player.climb")
    # halfway up: nothing to draw, guard or strike with, and no save
    await g.ev("keys.KeyW = true"); await until(g, "player.climb && player.climb.t > .45", 8); await g.ev("keys.KeyW = false"); await g.wait(300)
    await g.page.keyboard.press('KeyR'); await g.wait(200)
    await g.ev("keys.KeyQ = true"); await g.wait(200); guard = await g.ev("player.guard"); await g.ev("keys.KeyQ = false")
    await g.page.keyboard.press('Space'); await g.wait(200)
    res['no bow, guard, strike'] = await g.ev("!XB.up && player.atkT < 0") and not guard
    res['no save on ladder'] = not await g.ev("SAVE.write()")
    res['mid y'] = await g.ev("+player.pos.y.toFixed(2)")
    print('  ', await g.shot(f'l2-ladder-{mode}-mid'))
    # on up: he steps off on the ledge
    await g.ev("keys.KeyW = true"); res['top'] = await until(g, "!player.climb && Math.abs(player.hy - 3) < .01", 15); await g.ev("keys.KeyW = false")
    print('  ', await g.shot(f'l2-ladder-{mode}-top'))
    await g.wait(1500)
    res['seb below'] = await g.ev("seb.g.position.y < .3 && seb.g.visible")
    # walk to the south edge and on: he stays on the ledge
    south = "keys.KeyS = true; keys.KeyA = true" if mode == 'iso' else "player.yaw = 0; keys.KeyW = true"
    await g.ev(south); await g.wait(2500); await g.ev("keys.KeyW = false; keys.KeyS = false; keys.KeyA = false")
    res['no fall'] = await g.ev("Math.abs(player.hy - 3) < .01")
    # back to the top of the ladder and down
    await g.ev(f"player.pos.copy({L}.topStand); player.hy = 3; player.pos.y = 3"); await g.wait(500)
    res['prompt top'] = await g.ev("nearest ? nearest.label() : ''")
    await g.ev("nearest.act()"); await g.wait(700)
    await g.ev("keys.KeyS = true"); res['down'] = await until(g, "!player.climb && player.hy === 0", 15); await g.ev("keys.KeyS = false")
    res['errors'] = g.errors[:3]
    ok = (res['prompt foot'] == 'Climb' and res['prompt top'] == 'Climb' and res['wall below'] and res['on'] and res['no bow, guard, strike'] and res['no save on ladder']
          and res['top'] and res['seb below'] and res['no fall'] and res['down'] and not g.errors)
    print('ok  ' if ok else 'FAIL', mode, res)
    return ok


TOPICS = "[{ label:'A', id:'t-a', lines:[['X','1']] }, { label:'B', id:'t-b', lines:[['X','2']] }]"


async def topic_list(g):
    await g.open(query=Q); await g.wait(2500)
    await g.ev(f"window.__done = null; topics('test', 'X', '', {TOPICS}, d => window.__done = d)"); await g.wait(300)
    first = await g.ev("[...document.querySelectorAll('#aOpts button')].map(b => b.textContent)")
    await g.ev("pickAsk(0)"); await g.wait(300); await g.skip_talk(4)
    second = await g.ev("[...document.querySelectorAll('#aOpts button')].map(b => b.textContent)")
    await g.ev("pickAsk(1)"); await g.wait(300)
    left = await g.ev("window.__done === true && topicsLeft('test', " + TOPICS + ").length === 1")
    wrote = False
    for _ in range(30):
        if await g.page.evaluate('G.SAVE.write()'): wrote = True; break
        await g.wait(500)
    await g.page.reload(); await g.page.wait_for_function('window.G && G.SAVE', timeout=90000); await g.wait(3000)
    await g.page.click('#cont2'); await g.wait(5000)
    kept = await g.ev("JSON.stringify(topicsHeard.test || null)")
    ok = (first == ['1.  A', '2.  B', '3.  Leave'] and second == ['1.  B', '2.  Leave'] and left and wrote and kept == '["t-a"]' and not g.errors)
    print('ok  ' if ok else 'FAIL', 'topics', {'first': first, 'second': second, 'left': left, 'saved': wrote, 'after reload': kept, 'errors': g.errors[:3]})
    return ok


async def main():
    ok = True
    async with Game() as g:
        for mode in ('fp', 'iso'):
            g.errors.clear(); ok = await climb(g, mode) and ok
        g.errors.clear(); ok = await topic_list(g) and ok
    return ok

run(main)
