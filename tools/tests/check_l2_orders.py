"""Level 2, Act I: orders to Sebastian (stage C3 of the brief). Real T presses, with Agrippa made to look at the thing first.

  python tools/tests/check_l2_orders.py

In the cistern: hold the windlass; drain by sluice B; Agrippa climbs out and the water stays down behind him; back down, a spot over the
water is refused; looking at Sebastian sets him following; a spot on the drain floor, first person and then overhead with the mouse,
has him go there and keep there while Agrippa walks off. (The drain is 2 m wide, z -1 to 1.) Each order's bark is read from the toast. Times are game seconds (FORT.clock).
"""
from common import Game, run

AIM = """(tx, ty, tz) => { const e = fpCam.getWorldPosition(new THREE.Vector3()), dx = tx - e.x, dy = ty - e.y, dz = tz - e.z;
  player.yaw = Math.atan2(dx, dz); pitch = Math.atan2(dy, Math.hypot(dx, dz)); }"""
USE = "(label => { const it = interactables.find(i => i.place === place.key && i.label() === label && (!i.on || i.on())); if(!it) return false; it.act(); return true; })"
SEB = "({ order:fort.order && fort.order.kind, held:fort.held, x:+(seb.g.position.x - VCX).toFixed(2), z:+seb.g.position.z.toFixed(2), y:+seb.g.position.y.toFixed(2), in:seb.g.parent === places.fortCistern.group, bark:$('toastTx').textContent, lv:+fort.lv.toFixed(2) })"


async def main():
    ok = True
    async with Game() as g:
        def check(name, good, s=''):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and good
        async def game_wait(secs):
            t0 = await g.ev('FORT.clock')
            while await g.ev('FORT.clock') - t0 < secs: await g.wait(200)
        async def order(expr):
            await g.ev(f"{{ const p = {expr}; ({AIM})(p.x, p.y, p.z); }}"); await game_wait(.2)
            await g.page.keyboard.press('KeyT'); await game_wait(.2)
            return await g.ev(SEB)

        await g.open(query='level=valencia&at=water&profile=thorough'); await g.wait(1500)
        if await g.ev("view") != 'fp': await g.ev("toggleView()")
        await game_wait(1.5)
        s = await g.ev(SEB); check('Sebastian is with him in the cistern, following', s['in'] and s['order'] is None, s)

        s = await order("FORT.c.windlass.pos.clone().setY(.9)"); check('T at the windlass: "I have it."', s['order'] == 'hold' and 'I have it' in s['bark'], s)
        await game_wait(5); s = await g.ev(SEB); check('he walks to it and holds it', s['held'] == 'windlass', s)

        await g.ev(f"{{ const p = FORT.c.sluiceB.pos; player.pos.set(p.x, 0, p.z); }} {USE}('Open sluice B')")
        await g.ev(f"{{ const p = FORT.c.windlass.pos; player.pos.set(p.x + .3, 0, p.z - 1.2); }} {USE}('Work the windlass')")
        await game_wait(16); s = await g.ev(SEB); check('drained by B to .2', s['lv'] <= .21, s)
        await g.ev(f"player.pos.set(FORT.c.walk[0] + .9, -1, -3.4); player.hy = -1"); await game_wait(.5)
        await g.ev(f"{USE}('Climb to the hatch')"); await g.wait(1500)
        while await g.ev("trans.on"): await g.wait(300)
        await game_wait(30); s = await g.ev(f"({{ place:place.key, ...{SEB} }})")
        w = await g.ev("({ wedge:fort.wedge, inside:seb.g.parent === places.fortInside.group })")
        check('Agrippa climbs out; Sebastian wedges the windlass, comes up and hides, and the water stays down (30 s; brief L2-04)', s['place'] == 'fortInside' and w['wedge'] and w['inside'] and s['order'] == 'nook' and s['lv'] <= .21, {**s, **w})

        await g.ev("travel('fortCistern', VCX-10.5, 0, -Math.PI/2)"); await g.wait(1500)
        while await g.ev("trans.on"): await g.wait(300)
        if await g.ev("view") != 'fp': await g.ev("toggleView()")
        await game_wait(.5)
        s = await order("new THREE.Vector3(VCX-14, -3, 1)"); check('a spot down in the pool is refused: "I can\'t reach that."', 'reach that' in s['bark'] and s['held'] == 'windlass', s)
        s = await order("seb.g.position.clone().setY(seb.g.position.y + 1)"); check('T at Sebastian: "With you."; he lets go', s['order'] is None and s['held'] is None and 'With you' in s['bark'], s)
        await game_wait(3)

        await g.ev("player.pos.set(VCX-4, 0, 0); player.yaw = -Math.PI/2"); await game_wait(1.5)
        s = await order("new THREE.Vector3(VCX-1, places.fortCistern.heightAt(VCX-1, .4), .4)")
        check('T at a spot on the drain floor: "I\'ll keep here."', s['order'] == 'wait' and 'keep here' in s['bark'], s)
        await game_wait(5); await g.ev("player.pos.set(VCX+7, 0, 0)"); await game_wait(4); s = await g.ev(SEB)
        check('he goes there and keeps there while Agrippa walks off', abs(s['x'] - -1) < .3 and abs(s['z'] - .4) < .3, s)

        # overhead: the mouse picks the spot
        await g.ev("toggleView()"); await game_wait(.5)
        target = await g.ev("(() => { const p = new THREE.Vector3(VCX+3, places.fortCistern.heightAt(VCX+3, -.4), -.4).project(isoCam); return [(p.x+1)/2*innerWidth, (1-p.y)/2*innerHeight]; })()")
        await g.page.mouse.move(target[0], target[1]); await game_wait(.2); await g.page.keyboard.press('KeyT'); await game_wait(6); s = await g.ev(SEB)
        check('overhead, T with the mouse on a spot: he goes there', s['order'] == 'wait' and abs(s['x'] - 3) < .4 and abs(s['z'] - -.4) < .4, s)
        print('   errors', g.errors[:3]); ok = ok and not g.errors
    return ok

run(main)
