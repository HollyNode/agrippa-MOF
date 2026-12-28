"""Level 2, Act I: the crossbow (stage C1 of the brief, and its aim, section 8.1). Real keys: R raises and spans, Space looses, a tap of R lowers,
C crouches, W walks, the right mouse button zooms.

  python tools/tests/check_l2_crossbow.py

Raises the bow (first person), spans it, and checks the aim: no crosshair until spanned; the spread wide after spanning, settling when still,
tightest crouched, open when walking; eight shots at the quarry face all land inside the ticks; the ticks turn to an X over a mark and not
over the sky; the drop mark shows at 20 m and not at 10 m; the zoom narrows the view and slows turning. Then, crouched and settled and holding
over by the drop as the mark shows, shoots the quarry's three marks (wineskin 10 m, rope 15 m, lantern 20 m), misses once on purpose, lowers
the bow, cuts the bell rope under the wall, and puts a bolt into a man. Agrippa is placed and aimed with G.ev. Times are game seconds
(FORT.clock). Stills of the bow and its crosshair go to tools/tests/out/.
"""
import time
from common import Game, run

AIM = """(tx, ty, tz) => { const e = fpCam.getWorldPosition(new THREE.Vector3()), dx = tx - e.x, dy = ty - e.y, dz = tz - e.z;
  player.yaw = Math.atan2(dx, dz); pitch = Math.atan2(dy, Math.hypot(dx, dz)); }"""
# hold over: aim at the mark raised by the bolt's fall over that range (what the drop mark shows)
HOLD = """(p => { const e = fpCam.getWorldPosition(new THREE.Vector3()), d = e.distanceTo(p), t = d/55; return p.clone().setY(p.y + .5*2*t*t); })"""
# the newest bolt that has stuck: how far off its line of aim it landed, the fall over its range taken out, against the spread it was loosed with
LANDED = """(() => { const f = XB.flying.filter(f => f.stuck > 0 && f.shot).slice(-1)[0]; if(!f) return { none:true, loaded:XB.loaded, bolts:fort.bolts, flying:XB.flying.length, hits:Object.keys(FORT.q.hits), paused:Pause.on, lastSpread:XB.last && XB.last.spread }; const s = f.shot, v = f.p.clone().sub(s.eye), t = v.length()/55;
  v.y += .5*2*t*t; return { off:+v.normalize().angleTo(s.dir).toFixed(4), spread:+s.spread.toFixed(4), range:+f.p.distanceTo(s.eye).toFixed(1) }; })()"""
AIMSTATE = "({ shown:getComputedStyle($('xbc')).display !== 'none', on:$('xbc').classList.contains('on'), dropShown:getComputedStyle($('xbc').querySelector('u')).display !== 'none', dropPx:+(XB.dropPx || 0).toFixed(1), spread:+XB.spread.toFixed(4), dist:+XB.dist.toFixed(1), cross:$('cross').style.display, fov:+fpCam.fov.toFixed(1), look:+(LV.look ? LV.look() : 1).toFixed(2) })"


async def main():
    ok = True
    async with Game() as g:
        def check(name, good, s=''):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and good
        async def game_wait(secs):
            t0 = await g.ev('FORT.clock'); w0 = time.time()
            while await g.ev('FORT.clock') - t0 < secs:
                if time.time() - w0 > 60: raise AssertionError('the game clock stopped: ' + str(await g.ev("({ paused:Pause.on, trans:trans.on, dlg:!!dlg.lines, death:Death.on, lock:!!document.pointerLockElement, place:place.key })")))
                await g.wait(150)
        async def span():
            await g.page.keyboard.down('KeyR'); await game_wait(1.9); await g.page.keyboard.up('KeyR'); await game_wait(.15)
        async def settle():
            t0 = await g.ev('FORT.clock')
            while await g.ev('XB.spread') > (await g.ev('player.crouch ? XB.SPREAD.crouched : XB.SPREAD.still'))*1.15 and await g.ev('FORT.clock') - t0 < 4: await g.wait(150)
        async def shoot_at(expr, hold=True):
            await g.ev(f"{{ const p = {HOLD if hold else ''}({expr}); ({AIM})(p.x, p.y, p.z); }}"); await g.wait(150); await settle()   # a frame or two, so the camera has turned before the bolt is loosed
            await g.page.keyboard.press('Space'); await game_wait(1.2)
        async def aim_state(): return await g.ev(AIMSTATE)

        await g.open(query='level=valencia&at=arms&profile=thorough'); await g.wait(1500)
        await g.ev("fort.xbow = true; fort.bolts = 30; player.pos.set(VQX+14, 0, -9.6); player.hy = 0")
        await g.page.keyboard.press('KeyR'); await game_wait(.5)
        s = await g.ev("({ up:XB.up, view, loaded:XB.loaded, bolts:fort.bolts })"); check('R raises the bow, in first person, empty', s['up'] and s['view'] == 'fp' and not s['loaded'], s)
        s = await aim_state(); check('8.1: raised but not spanned, no crosshair at all', not s['shown'] and s['cross'] == 'none', s)
        await g.ev("player.yaw = -Math.PI/2; pitch = -.05"); await game_wait(.6); print(await g.shot('l2c-crossbow-raised'))
        await g.page.keyboard.down('KeyR'); await game_wait(.9); print(await g.shot('l2c-crossbow-spanning'))
        await g.page.wait_for_function("G.ev('XB.loaded')", polling=16, timeout=60000); s = await aim_state(); await g.page.keyboard.up('KeyR'); await game_wait(.05)
        check('8.1: spanned, the ticks show, wide (read the moment the bolt is laid)', s['shown'] and s['spread'] > .045, s)
        s = await g.ev("({ up:XB.up, loaded:XB.loaded, bolts:fort.bolts })"); check('holding R spans it and lays a bolt (30 to 29)', s['up'] and s['loaded'] and s['bolts'] == 29, s)
        await game_wait(1.2); s = await aim_state(); check('8.1: standing still, they close over about a second', s['spread'] < .012*1.25, s)
        await g.page.keyboard.press('KeyC'); await game_wait(1.5); s = await aim_state(); check('8.1: crouched and still, tightest', s['spread'] < .005*1.3, s)
        await g.page.keyboard.press('KeyC'); await game_wait(.3)
        await g.page.keyboard.down('KeyW'); await game_wait(.6); s = await aim_state(); await g.page.keyboard.up('KeyW')
        check('8.1: walking, they open', s['spread'] > .035, s)
        await g.ev("player.pos.set(VQX+14, 0, -9.6)")
        s = await g.ev("({ cast:LV.cast(), mp:player.mp })"); check('the Sigil cannot be cast while the bow is up', s['cast'] is True, s)

        # what is under the crosshair: a mark, the sky; the drop mark at 20 m and not at 10 m
        await g.ev(f"{{ const p = FORT.q.lantern.position; ({AIM})(p.x, p.y, p.z); }}"); await game_wait(.3); s = await aim_state()
        check('8.1: on the lantern at 20 m the ticks turn to an X; the drop mark shows', s['on'] and s['dropShown'], s)
        await settle(); print(await g.shot('l2c-crossbow-aim-lantern'))
        await g.ev(f"{{ const p = FORT.q.skin.position; ({AIM})(p.x, p.y, p.z); }}"); await game_wait(.3); s = await aim_state()
        check('8.1: on the wineskin at 10 m: an X, no drop mark', s['on'] and not s['dropShown'], s)
        await g.ev("player.yaw = -Math.PI/2; pitch = .5"); await game_wait(.3); s = await aim_state(); check('8.1: on the sky, plain ticks and no drop mark (no range)', not s['on'] and not s['dropShown'], s)
        print(await g.shot('l2c-crossbow-aim-sky'))

        # the zoom, on the right mouse button
        await g.page.mouse.move(650, 400); await g.page.mouse.down(button='right'); await game_wait(.6); s = await aim_state()
        check('8.1: right button held, the view narrows to 52 degrees and turning slows to match', abs(s['fov'] - 52) < .5 and abs(s['look'] - 52/72) < .02, s)
        await g.ev(f"{{ const p = FORT.q.lantern.position; ({AIM})(p.x, p.y, p.z); }}"); await settle(); print(await g.shot('l2c-crossbow-zoom'))
        await g.page.mouse.up(button='right'); await game_wait(.6); s = await aim_state(); check('8.1: let go, back to 72', abs(s['fov'] - 72) < .5 and s['look'] == 1, s)
        # the right click took the pointer lock, as a click does in first person; a test window can lose it, which pauses the game as Esc would. Give it back quietly
        await g.ev("Pause.lockAt = 0; if(document.pointerLockElement) document.exitPointerLock()"); await g.wait(300)

        # eight shots at the quarry face, standing and settled: each lands inside the ticks it was loosed with
        offs = []
        for k in range(8):
            if k: await span()
            await shoot_at(f"new THREE.Vector3(VQX-13 + {k}*.6, 2.6, -13.6)", hold=False); offs.append(await g.ev(LANDED))
        inside = all(o and not o.get('none') and o['off'] <= o['spread']*1.05 + .002 for o in offs)
        check('8.1: eight bolts, each inside the ticks it was loosed with', inside, [(o['off'], o['spread']) if o and not o.get('none') else o for o in offs])

        # the marks, crouched, settled and holding over by the drop
        await g.ev("Object.keys(FORT.q.hits).forEach(k => delete FORT.q.hits[k])")
        await g.page.keyboard.press('KeyC'); await game_wait(.6)
        for mark, expr in (('skin', 'FORT.q.skin.position'), ('rope', 'FORT.q.rope.position'), ('lantern', 'FORT.q.lantern.position')):
            await span(); await shoot_at(expr)
            s = await g.ev(f"({{ hit:!!FORT.q.hits.{mark}, bolts:fort.bolts, loaded:XB.loaded, last:XB.last && +XB.last.spread.toFixed(4) }})"); check(f'the {mark} is hit, crouched and holding over', s['hit'] and not s['loaded'], s)
        s = await g.ev("({ sack:+FORT.q.sack.position.y.toFixed(2), lantern:FORT.q.lantern.visible, light:FORT.q.lanternLight.intensity })")
        check('the cut rope drops the sack; the lantern is out', s['sack'] < .5 and not s['lantern'] and s['light'] == 0, s)
        await span(); await shoot_at("new THREE.Vector3(VQX-4, 1.6, -13.6)"); s = await g.ev("({ stuck:XB.flying.filter(f => f.stuck > 0).length, hits:Object.keys(FORT.q.hits).length })")
        check('a miss sticks in the quarry face and hits nothing', s['stuck'] >= 1 and s['hits'] == 3, s)
        await g.page.keyboard.press('KeyC'); await game_wait(.3)
        await g.page.keyboard.press('KeyR'); await game_wait(.5); s = await g.ev("({ up:XB.up, view, xbc:getComputedStyle($('xbc')).display })")
        check('a tap of R lowers it and gives back the overhead view; the crosshair goes', not s['up'] and s['view'] == 'iso' and s['xbc'] == 'none', s)

        # the bell rope, from the path under the wall, about 12 m: crouched and settled, as standing the spread is wider than the rope
        await g.ev("FORT.pathOff = true; travel('fortWall', VWX+23, -1.5, Math.PI)"); await g.wait(1500)
        while await g.ev("trans.on"): await g.wait(300)
        await g.page.keyboard.press('KeyR'); await game_wait(.4); await g.page.keyboard.press('KeyC'); await game_wait(.4); await span()
        await shoot_at("FORT.w.ropeEnds[0].clone().lerp(FORT.w.ropeEnds[1], .5)")
        s = await g.ev("({ bellCut:fort.bellCut, rope:FORT.w.rope.visible, last:XB.last && +XB.last.spread.toFixed(4) })"); check('the bell rope is cut from the path', s['bellCut'] and not s['rope'], s)
        print(await g.shot('l2c-crossbow-bell')); await g.page.keyboard.press('KeyC'); await game_wait(.3)

        # a man: a bolt does what a blow does
        await g.ev("window.__m = spawnMan(VWX+14, -1.5, { place:'fortWall', weapon:'sword', hp:46 }); __m.g.visible = true; __m.on = true; __m.state = 'stagger'; __m.t = -99")
        await span(); await g.ev(f"{{ const p = __m.pos.clone().setY(1.2); ({AIM})(p.x, p.y, p.z); }}"); await game_wait(.3)
        s = await aim_state(); check('8.1: on a man, the ticks turn to an X', s['on'], s)
        await shoot_at("__m.pos.clone().setY(1.2)")
        s = await g.ev("({ hp:__m.hp, max:__m.maxHp, dead:__m.dead, state:__m.state })"); check('a bolt hurts a man as a blow does; out of the fight he is down, not killed', s['hp'] < s['max'] and (not s['dead'] or s['state'] in ('down', 'yield', 'flee')), s)
        print('   errors', g.errors[:3]); ok = ok and not g.errors
    return ok

run(main)
