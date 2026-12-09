"""Level 2, Act I: the cistern, driven both ways (stage C4 of the brief). Asserts the level, the walkway, the ladder, the counterweight pit, the noise and the gate.

  python tools/tests/check_l2_water.py            both ways
  python tools/tests/check_l2_water.py B          only sluice B first (quiet); A is sluice A first (loud)

The controls are used as the player uses them (the sluice and windlass interactables). Agrippa is moved between them with G.ev.
Times are game seconds (FORT.clock). A slow machine plays fewer of them a second, so the real waits are long; AGRIPPA_GPU=1 is much quicker.
"""
import sys, time
from common import Game, run

USE = "(label => { const it = interactables.find(i => i.place === place.key && i.label() === label && (!i.on || i.on())); if(!it) return false; it.act(); return true; })"
STATE = "({ lv:+fort.lv.toFixed(3), p:+fort.p.toFixed(2), route:fort.route, sA:fort.sA, sB:fort.sB, pit:+fort.pit.toFixed(2), loud:fort.loud, flooded:FORT.flooded(), ladder:interactables.find(i => i.place === 'fortCistern' && i.label() === 'Climb to the hatch').on(), gate:interactables.find(i => i.place === 'fortYard' && i.label() === 'Raise the gate').on() })"
AT = { 'windlass': 'FORT.c.windlass.hold', 'A': 'FORT.c.sluiceA.pos', 'B': 'FORT.c.sluiceB.pos', 'away': 'new THREE.Vector3(VCX+4, 0, 0)' }


async def main():
    ways = sys.argv[1:] or ['B', 'A']
    ok = True
    async with Game() as g:
        async def go(where): await g.ev(f"{{ const p = {AT[where]}; player.pos.set(p.x, 0, p.z); player.hy = 0; }}"); await g.wait(300)
        async def use(label):
            if not await g.ev(f"{USE}('{label}')"): raise AssertionError(f'nothing to "{label}" here')
        async def until(cond, secs):
            """wait until cond holds, for at most secs of game time; returns (held, game seconds taken)"""
            t0 = await g.ev('FORT.clock'); w0 = time.time()
            while time.time() - w0 < 900:
                t = await g.ev('FORT.clock')
                if await g.ev(cond): return True, t - t0
                if t - t0 > secs: return False, t - t0
                await g.wait(500)
            return False, 0
        async def hold(secs):
            t0 = await g.ev('FORT.clock')
            while await g.ev('FORT.clock') - t0 < secs: await g.wait(500)
        def check(name, good, s):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and good

        for way in ways:
            g.errors.clear()
            await g.open(query='level=valencia&at=water&profile=thorough'); await g.wait(1500)
            s = await g.ev(STATE); check(f'{way}: starts full, walkway under water, ladder shut, gate shut', s['lv'] == 1 and s['flooded'] and not s['ladder'] and not s['gate'], s)
            first, second = (('B', 'A') if way == 'B' else ('A', 'B'))
            await go(first); await use(f'Open sluice {first}')
            if way == 'A': await go(second); await use(f'Open sluice {second}')
            await go('windlass'); await use('Work the windlass')
            drained, took = await until('fort.lv <= .201', 30); s = await g.ev(STATE)
            if way == 'B': check(f'B: drains to .2 in {took:.0f} s into the pit, quietly; walkway clear, ladder open, gate free', drained and s['route'] == 'B' and s['pit'] > .95 and not s['loud'] and not s['flooded'] and s['ladder'] and s['gate'], s)
            else: check('A: drains to .2 into the ditch, loudly; the pit stays dry', drained and s['route'] == 'A' and s['pit'] == 0 and s['loud'] and not s['flooded'], s)
            if way == 'B':
                # Sebastian holding the windlass (the order is stage C3; here his hold is set directly): Agrippa walks off and the level stays down
                await g.ev("fort.held = 'windlass'"); await go('away'); await hold(12); s = await g.ev(STATE)
                check('B: held by Sebastian, the level stays at .2 with Agrippa away', s['lv'] <= .21 and s['p'] > .95, s)
                # let go: the penstock creeps shut and the walkway floods again in about 20 seconds
                await g.ev("fort.held = null"); flooded, took = await until('FORT.flooded()', 60); s = await g.ev(STATE)
                check(f'B: let go, the walkway floods again ({took:.0f} s; the brief says about 20)', flooded and 15 <= took <= 35 and not s['ladder'], s)
            print('   errors', g.errors[:3]); ok = ok and not g.errors
    return ok

run(main)
