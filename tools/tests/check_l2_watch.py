"""Level 2, Act I: the watch (stage C2 of the brief), with the sentries' lamps (8.2) and the cover inside the fort (section 7).

  python tools/tests/check_l2_watch.py

Inside the fort ('inside' checkpoint): six guards at their posts; seen standing in a beat guard's light, he is alerted and calls the
guards near him; crouched under a cot he is not seen; heard running behind a guard, the meter says so; E from behind a guard stuns him;
a strike from behind kills him, and only that counts in fort.kills; it does so for a profile without the ambush too (brief 9.1); a strike
from in front turns the guard to fight. The reminder shows once on entering, to every profile, in the brief's words (9.2). The space under the stair can be entered from the stores. The water let into the ditch wakes a sleeper.
Under the wall ('wall' checkpoint): standing in a sentry's pool, he is seen and the night starts again at the east end of the path; a lamp
shot out goes dark, its sentry goes to the brazier, relights it and comes back. Times are game seconds (FORT.clock).
Stills go to tools/tests/out/.
"""
import time
from common import Game, run

ST = "(id => { const e = FORT.watch.find(e => e.w.id === id); return { mode:e.w.mode, state:e.state, dead:e.dead, killed:e.w.killed, sus:+e.w.sus.toFixed(2), lit:e.w.lit, x:+(e.pos.x - (e.w.kind === 'sentry' ? VWX : VFX)).toFixed(2), z:+e.pos.z.toFixed(2) }; })"
# put Agrippa at (x, z) relative to the place, facing yaw, crouched or not, the man held still at his post
PUT = "((x, z, yaw, crouch) => { const X = place.key === 'fortWall' ? VWX : VFX; player.pos.set(X + x, 0, z); player.yaw = yaw; player.crouch = crouch; player.run = false; })"
# stop a man where he stands, facing yaw, so that a check does not depend on where his beat has taken him
HOLD = "((id, x, z, yaw) => { const e = FORT.watch.find(e => e.w.id === id); const X = e.w.kind === 'sentry' ? VWX : VFX; e.pos.x = X + x; e.pos.z = z; e.yaw = yaw; e.w.wait = 1e9; e.w.sus = 0; })"
METER = "({ shown:$('seen').style.display, text:$('seenT').textContent, fill:parseFloat($('seenB').style.width) || 0 })"


async def main():
    ok = True
    async with Game() as g:
        def check(name, good, s=''):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and good
        async def game_wait(secs):
            await g.ev("Pause.lockAt = 0; if(Pause.on) Pause.set(false)")
            t0 = await g.ev('FORT.clock'); w0 = time.time()
            while await g.ev('FORT.clock') - t0 < secs:
                if time.time() - w0 > 90: raise AssertionError('the game clock stopped: ' + str(await g.ev("({ paused:Pause.on, trans:trans.on, dlg:!!dlg.lines, death:Death.on })")))
                await g.wait(100)
        async def game_until(expr, secs):
            t0 = await g.ev('FORT.clock'); w0 = time.time()
            while await g.ev('FORT.clock') - t0 < secs:
                if await g.ev(expr): return True
                if time.time() - w0 > 120: return False
                await g.wait(100)
            return bool(await g.ev(expr))
        st = lambda i: g.ev(f"{ST}('{i}')")
        async def load(at, profile='thorough'):
            await g.open(query=f'level=valencia&at={at}&profile={profile}'); await g.wait(800)
            w0 = time.time()
            while await g.ev("trans.on || !started") and time.time() - w0 < 20: await g.wait(100)
            await g.ev("metSeb = false; seb.g.visible = false")   # Sebastian stays out of the guards' way for these checks
            await game_wait(.3)

        # ---------------- inside
        await load('inside')
        s = await g.ev("FORT.watch.filter(e => e.place === 'fortInside').map(e => e.w.id + ':' + e.w.mode + ':' + e.state)")
        check('six guards inside, each at his post and unaware', len(s) == 6 and all(x.endswith(':post:wait') for x in s), s)
        m = await g.ev(METER); check('the meter shows, and he is unseen at the ladder', m['shown'] == 'block' and m['text'].startswith('Unseen') and m['fill'] == 0, m)

        # seen: standing 3 m in front of b1 in the undercroft, in his light
        await g.ev(f"{HOLD}('b1', -8, -2.6, Math.PI/2)"); await g.ev(f"{PUT}(-5, -2.6, -Math.PI/2, false)")
        await game_wait(.4); m = await g.ev(METER); check('in front of him, in his light: the meter fills and says he is seen', m['fill'] > 0 and 'lantern' in m['text'], m)
        got = await game_until("FORT.watch.find(e => e.w.id === 'b1').w.mode === 'alert'", 3); s = await st('b1')
        check('within three seconds he is alerted and comes to fight', got and s['state'] in ('chase', 'windup', 'recover'), s)
        await game_wait(1); near = await g.ev("FORT.watch.filter(e => e.w.kind !== 'sentry' && e.w.mode === 'alert').map(e => e.w.id)")
        check('he called out: other guards came too', 'b1' in near and len(near) >= 3, near)

        # crouched under a cot, beside the guardroom beat: not seen
        await load('inside')
        await g.ev(f"{HOLD}('b2', 8.95, 2.6, Math.PI)"); await g.ev(f"{PUT}(8.95, 1.25, 0, true)")
        await game_wait(3); s = await st('b2'); m = await g.ev(METER)
        check('crouched under a cot, a guard standing over it facing it: not seen', s['mode'] == 'post' and s['sus'] == 0, {'b2':s, 'meter':m})
        await g.ev(f"{HOLD}('b2', 8.95, 3.2, Math.PI)"); await game_wait(2); s = await st('b2')
        check('a metre off, looking down at the cot, he still does not', s['mode'] == 'post' and s['sus'] == 0, s)
        await g.ev("player.crouch = false"); await game_wait(.2); c = await g.ev("player.crouch")
        check('he cannot stand up under a cot', c is True, c)

        # heard: running behind d2, who faces the table
        await load('inside')
        await g.ev(f"{HOLD}('b2', 6.9, -3.2, Math.PI)"); await g.ev(f"{PUT}(8.0, -.8, -Math.PI/2, false)"); await g.ev("if(view !== 'fp') toggleView()")
        await g.page.keyboard.down('ShiftLeft'); await g.page.keyboard.down('KeyW'); await game_wait(.4); m = await g.ev(METER); await g.page.keyboard.up('KeyW'); await g.page.keyboard.up('ShiftLeft')
        s = await st('b2'); check('running in the stores behind a guard\'s back: the meter says they are listening, and he does not see', m['fill'] > 0 and 'listening' in m['text'] and s['mode'] != 'alert', {'meter':m, 'b2':s})
        await g.ev("if(view === 'fp') toggleView()")

        # the stun, from behind d1 (he faces the table, +z): Agrippa a metre behind him, at -z
        await load('inside')
        await g.ev(f"{HOLD}('b2', 6.9, -3.2, Math.PI)"); await g.ev(f"{PUT}(8.6, 1.8, 0, true)"); await game_wait(.3)
        lab = await g.ev("nearest && nearest.label()"); check('a metre behind a dice man, E offers to stun him', lab == 'Stun him', lab)
        await g.page.keyboard.press('KeyE'); await game_wait(.5); s = await st('d1'); f = await g.ev("({ stuns:fort.stuns, kills:fort.kills })")
        check('E: he is down, alive; fort.stuns 1, fort.kills 0', s['dead'] and not s['killed'] and f == {'stuns':1, 'kills':0}, {'d1':s, 'fort':f})
        await g.ev(f"{PUT}(9.4, 3.5, 0, true)"); await game_wait(.3); lab = await g.ev("!!(nearest && nearest.pos === FORT.watch.find(e => e.w.id === 'd2').pos)")
        check('in front of the other dice man, facing him: no stun is offered on him', lab is False, lab)

        # the kill: from behind d2 (he faces -z), Agrippa at +z facing him
        await g.ev(f"{PUT}(9.4, 5.4, Math.PI, true)"); await game_wait(.3); await g.page.keyboard.press('Space'); await game_wait(.6)
        s = await st('d2'); f = await g.ev("({ stuns:fort.stuns, kills:fort.kills })")
        check('a strike from behind kills him: fort.kills 1', s['dead'] and s['killed'] and f == {'stuns':1, 'kills':1}, {'d2':s, 'fort':f})
        s = await g.ev("FORT.watch.filter(e => e.w.kind !== 'sentry' && e.w.id !== 'd1' && e.w.id !== 'd2').map(e => e.w.mode)")
        check('the rest heard nothing', all(x != 'alert' for x in s), s)
        await g.ev("isoZoom = 9; setIso()"); await game_wait(.5); print('   ', await g.shot('l2c-watch-taken'))
        # the sleepers: from any side
        await g.ev(f"{PUT}(10.95, 2.2, Math.PI, false)"); await game_wait(.3); lab = await g.ev("nearest && nearest.label()")
        check('beside a sleeper, E offers to stun him', lab == 'Stun him', lab)

        # 9.1: a profile that never learned the ambush can kill the same way; the reminder (9.2) is shown to it as well
        await load('inside', 'rushed'); await game_wait(2.2)
        tip = await g.ev("({ on:$('tip').classList.contains('on'), text:$('tip').textContent, once:fort.ambushTip })")
        check('9.2: on entering, the reminder, in the brief\'s words, to a profile without the ambush', tip['on'] and tip['once'] and tip['text'].replace(' ', '') == 'Frombehind,unseen:Estuns.Astrikekills.', tip)
        amb = await g.ev("player.ambush"); await g.ev(f"{HOLD}('b2', 6.9, -3.2, Math.PI)"); await g.ev(f"{PUT}(9.4, 5.4, Math.PI, false)"); await game_wait(.3); await g.page.keyboard.press('Space'); await game_wait(.6)
        s = await st('d2'); f = await g.ev("fort.kills")
        check('9.1: without the ambush, standing, a strike from behind still kills', amb is False and s['killed'] and f == 1, {'ambush':amb, 'd2':s, 'kills':f})
        await g.ev(f"{HOLD}('b1', -8, -2.6, Math.PI/2)"); await g.ev(f"{PUT}(-6.8, -2.6, -Math.PI/2, false)"); await game_wait(.1); await g.page.keyboard.press('Space'); await game_wait(.6)
        s = await st('b1'); f = await g.ev("fort.kills")
        check('a strike from in front of a guard is a blow: he fights, and nothing is counted', not s['killed'] and s['mode'] == 'alert' and f == 1, {'b1':s, 'kills':f})

        # under the stair: in from behind the stores' shelves, along the floor
        await load('inside'); await g.ev("FORT.watchOff = true")
        await g.ev(f"{PUT}(6.5, -5, Math.PI/2, false)"); await g.ev("if(view !== 'fp') toggleView()")
        await g.page.keyboard.down('KeyW'); await game_until(f"player.pos.x > VFX + 12.6", 8); await g.page.keyboard.up('KeyW')
        s = await g.ev("({ x:+(player.pos.x - VFX).toFixed(2), y:+player.pos.y.toFixed(2), z:+player.pos.z.toFixed(2), door:!!(nearest && nearest.label() === 'Up to the yard') })")
        check('behind the shelves and in under the stair, on the floor; the yard door is not offered from under it', s['x'] > 12.6 and s['y'] < .2 and not s['door'], s)
        await g.ev("player.yaw = 0"); await g.page.keyboard.down('KeyW'); await game_wait(2.5); await g.page.keyboard.up('KeyW')
        s = await g.ev("({ y:+player.pos.y.toFixed(2), z:+player.pos.z.toFixed(2) })"); check('walking south under it toward the stair\'s foot, the boarding stops him, still on the floor', s['y'] < .2 and -2.6 < s['z'] < -1.9, s)
        await g.ev("player.yaw = Math.PI*.75")
        print('   ', await g.shot('l2c-watch-understair'))
        await g.ev("FORT.watchOff = false")

        # the water into the ditch wakes one sleeper
        await load('inside'); await g.ev("fort.loud = true")
        await game_wait(.5); s = await g.ev("FORT.watch.filter(e => e.spec.cot !== undefined).map(e => e.w.id + ':' + e.w.kind + ':' + e.pos.y.toFixed(2))")
        check('the water heard in the ditch: one sleeper is up by his cot, the other asleep', sorted(s) == ['s1:idle:0.00', 's2:sleep:0.62'], s)

        # ---------------- under the wall
        await load('wall'); await g.ev('FORT.pathOff = true')   # the path patrols have their own check (brief L2-03); here, the wall alone
        s = await g.ev("FORT.watch.filter(e => e.w.kind === 'sentry').map(e => [e.w.id, +(e.lamp.g.position.y).toFixed(2)])")
        hs = [h for _, h in s]; check('three sentries, their lamps at three heights', len(s) == 3 and len(set(hs)) == 3, s)
        m = await g.ev(METER); check('on the path at the east end, unseen', m['shown'] == 'block' and m['fill'] == 0, m)
        # into w2's pool at the wall foot
        await g.ev(f"{HOLD}('w2', -5, 8.4, Math.PI/2)")   # section 6: the wall stands on the strip's south side; await game_wait(.3)
        await g.ev(f"{PUT}(-5, 5, 0, false)"); await game_wait(.4); m = await g.ev(METER)
        check('in a sentry\'s pool: the meter fills', m['fill'] > 0, m)
        got = await game_until("FORT.path.alarm", 4); await game_wait(.3)
        s = await g.ev("({ x:+(player.pos.x - VWX).toFixed(1), z:+player.pos.z.toFixed(1), moving:trans.on })")
        check('seen from the wall: the alarm is up, and the night does not begin again (L2-03)', got and s['x'] == -5 and s['z'] == 5 and not s['moving'], s)
        await g.ev(f"{PUT}(32, -3, 0, false); FORT.pathSet(0)"); await game_wait(.2)
        s = await st('w2'); check('a fresh telling puts the sentries back at the start of their beats', s['mode'] == 'post' and abs(s['x'] + 16) < 1.5, s)

        # a lamp shot out: dark, to the brazier, relit, back to his beat
        await g.ev("FORT.watch.find(e => e.w.id === 'w3').w.wait = 0")
        await g.ev("(() => { const e = FORT.watch.find(e => e.w.id === 'w3'); const T = FORT.targets.filter(T => T.place === 'fortWall' && T.act.toString().includes('lampOut')); T[2].act(); })()")
        s = await st('w3'); li = await g.ev("FORT.watch.find(e => e.w.id === 'w3').lamp.lt.intensity")
        check('a sentry\'s lamp shot out: dark, the light gone, he stops', not s['lit'] and s['mode'] == 'dark' and li == 0, {'w3':s, 'light':li})
        got = await game_until("FORT.watch.find(e => e.w.id === 'w3').w.mode === 'lighting'", 25); s = await st('w3')
        check('he goes off his beat to the corner brazier', got and abs(s['x'] - 26.2) < .3, s)
        got = await game_until("FORT.watch.find(e => e.w.id === 'w3').w.mode === 'post'", 25); s = await st('w3')
        check('relights it and goes back to his beat', got and s['lit'] and 4 <= s['x'] <= 25.2, s)
        await g.ev(f"{PUT}(-8, 0, Math.PI, false); isoZoom = 15; setIso()"); await game_wait(1.5); print('   ', await g.shot('l2c-watch-wall'))
        print('   errors', g.errors)
        check('no errors on the page', not g.errors, g.errors)
    print('\nALL OK' if ok else '\nSOME CHECKS FAILED')
    return ok

run(main)
