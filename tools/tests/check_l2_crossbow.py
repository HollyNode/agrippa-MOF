"""Level 2, Act I: the crossbow (stage C1 of the brief). Real keys: R raises and spans, Space looses, a tap of R lowers.

  python tools/tests/check_l2_crossbow.py

Raises the bow (first person), spans it, shoots the quarry's three marks (wineskin 10 m, rope 15 m, lantern 20 m), misses once on purpose,
cuts the bell rope under the wall from the path, puts a bolt into a man, and lowers the bow. Agrippa is placed and aimed with G.ev; the
aim is straight at the mark, so the bolt's drop has to stay within the mark. Stills of the bow in his hands go to tools/tests/out/.
"""
import math
from common import Game, run

AIM = """(tx, ty, tz) => { const e = fpCam.getWorldPosition(new THREE.Vector3()), dx = tx - e.x, dy = ty - e.y, dz = tz - e.z;
  player.yaw = Math.atan2(dx, dz); pitch = Math.atan2(dy, Math.hypot(dx, dz)); }"""


async def main():
    ok = True
    async with Game() as g:
        def check(name, good, s=''):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and good
        async def game_wait(secs):
            t0 = await g.ev('FORT.clock')
            while await g.ev('FORT.clock') - t0 < secs: await g.wait(200)
        async def span():
            await g.page.keyboard.down('KeyR'); await game_wait(1.9); await g.page.keyboard.up('KeyR'); await game_wait(.2)
        async def shoot_at(expr):
            await g.ev(f"{{ const p = {expr}; ({AIM})(p.x, p.y, p.z); }}"); await game_wait(.3)
            await g.ev("window.__shot = { eye:fpCam.getWorldPosition(new THREE.Vector3()).toArray().map(v => +v.toFixed(2)), pitch:+pitch.toFixed(4), yaw:+player.yaw.toFixed(4), loaded:XB.loaded, up:XB.up, n:XB.flying.length }")
            await g.page.keyboard.press('Space'); await game_wait(1.2)
            return await g.ev("({ ...__shot, after:{ pitch:+pitch.toFixed(4), yaw:+player.yaw.toFixed(4), eye:fpCam.getWorldPosition(new THREE.Vector3()).toArray().map(v => +v.toFixed(2)) }, landed:XB.flying.slice(__shot.n).map(f => f.p.toArray().map(v => +v.toFixed(2))) })")

        await g.open(query='level=valencia&at=arms&profile=thorough'); await g.wait(1500)
        await g.ev("fort.xbow = true; fort.bolts = 10; player.pos.set(VQX+14, 0, -9.6); player.hy = 0")
        await g.page.keyboard.press('KeyR'); await game_wait(.5)
        s = await g.ev("({ up:XB.up, view, loaded:XB.loaded, bolts:fort.bolts })"); check('R raises the bow, in first person, empty', s['up'] and s['view'] == 'fp' and not s['loaded'], s)
        await g.ev("player.yaw = -Math.PI/2; pitch = -.05"); await game_wait(.6); print(await g.shot('l2c-crossbow-raised'))
        await g.page.keyboard.down('KeyR'); await game_wait(.9); print(await g.shot('l2c-crossbow-spanning')); await game_wait(1.0); await g.page.keyboard.up('KeyR'); await game_wait(.2)
        s = await g.ev("({ up:XB.up, loaded:XB.loaded, bolts:fort.bolts })"); check('holding R spans it and lays a bolt (10 to 9)', s['up'] and s['loaded'] and s['bolts'] == 9, s)
        s = await g.ev("({ cast:LV.cast(), mp:player.mp })"); check('the Sigil cannot be cast while the bow is up', s['cast'] is True, s)
        await g.ev("player.yaw = -Math.PI/2; pitch = -.05"); await game_wait(.4); print(await g.shot('l2c-crossbow-laid'))
        for mark, expr in (('skin', 'FORT.q.skin.position'), ('rope', 'FORT.q.rope.position'), ('lantern', 'FORT.q.lantern.position')):
            if mark != 'skin': await span()
            shot = await shoot_at(expr)
            s = await g.ev(f"({{ hit:!!FORT.q.hits.{mark}, bolts:fort.bolts, loaded:XB.loaded }})"); check(f'the {mark} is hit', s['hit'] and not s['loaded'], s if s['hit'] else {**s, 'shot':shot})
        s = await g.ev("({ sack:+FORT.q.sack.position.y.toFixed(2), lantern:FORT.q.lantern.visible, light:FORT.q.lanternLight.intensity })")
        check('the cut rope drops the sack; the lantern is out', s['sack'] < .5 and not s['lantern'] and s['light'] == 0, s)
        await span(); await shoot_at("new THREE.Vector3(VQX-4, 1.6, -13.6)"); s = await g.ev("({ n:XB.flying.length, stuck:XB.flying.filter(f => f.stuck > 0).length, hits:Object.keys(FORT.q.hits).length })")
        check('a miss sticks in the quarry face and hits nothing', s['stuck'] >= 1 and s['hits'] == 3, s)
        await g.page.keyboard.press('KeyR'); await game_wait(.5); s = await g.ev("({ up:XB.up, view })"); check('a tap of R lowers it and gives back the overhead view', not s['up'] and s['view'] == 'iso', s)

        # the bell rope, from the path under the wall
        await g.ev("travel('fortWall', VWX+23, 1.5, 0)"); await g.wait(4000); await g.ev("fort.xbow = true; fort.bolts = Math.max(fort.bolts, 2)")
        await g.page.keyboard.press('KeyR'); await game_wait(.4); await span()
        await shoot_at("FORT.w.ropeEnds[0].clone().lerp(FORT.w.ropeEnds[1], .5)")
        s = await g.ev("({ bellCut:fort.bellCut, rope:FORT.w.rope.visible })"); check('the bell rope is cut from the path', s['bellCut'] and not s['rope'], s)
        print(await g.shot('l2c-crossbow-bell'))

        # a man: a bolt does what a blow does
        await g.ev("window.__m = spawnMan(VWX+14, 1.5, { place:'fortWall', weapon:'sword', hp:46 }); __m.g.visible = true; __m.on = true; __m.state = 'stagger'; __m.t = -99")
        await span(); await shoot_at("__m.pos.clone().setY(1.2)")
        s = await g.ev("({ hp:__m.hp, max:__m.maxHp, dead:__m.dead, state:__m.state })"); check('a bolt hurts a man as a blow does; out of the fight he is down, not killed', s['hp'] < s['max'] and (not s['dead'] or s['state'] in ('down', 'yield', 'flee')), s)
        print('   errors', g.errors[:3]); ok = ok and not g.errors
    return ok

run(main)
