"""Level 2, Act I: the block with the buckler (stage C5 of the brief). In the yard, at the 'gate' checkpoint.

  python tools/tests/check_l2_block.py

A man is put beside Agrippa and made to strike. The guard (the same key state Q sets) goes up at a chosen moment of his wind-up, in game time:
0.2 s before the blow lands (inside Level 1's 0.32 s window), held from well before, or not at all. Checks: the timed guard turns the blow and
he staggers, open; the held guard takes three tenths; no guard takes it all. The guard prompt shows as he begins his blow, twice, then never
again. Q with the crossbow raised lowers it. Stills of the buckler raised, first person and overhead, go to tools/tests/out/.
"""
import time
from common import Game, run

# put the man 1.5 m in front of Agrippa and start his blow; guardAt: seconds into the wind-up at which the guard goes up (null: never; <0: already up)
STRIKE = """(guardAt => { const m = __m; m.dead = false; m.state = 'windup'; m.t = 0; m.on = true; m.g.visible = true; m.kb.set(0,0,0);
  m.pos.set(player.pos.x + Math.sin(player.yaw)*1.5, 0, player.pos.z + Math.cos(player.yaw)*1.5);
  keys.KeyQ = guardAt !== null && guardAt < 0; const hp0 = player.hp; window.__r = null;
  const watch = () => { if(guardAt !== null && guardAt >= 0 && m.t >= guardAt) keys.KeyQ = true;
    if(m.state !== 'windup'){ window.__r = { state:m.state, lost:+(hp0 - player.hp).toFixed(2), guardT:+player.guardT.toFixed(2), toast:$('toastTx').textContent }; keys.KeyQ = false; return; }
    requestAnimationFrame(watch); }; watch(); })"""
TIP = "({ on:$('tip').classList.contains('on'), text:$('tip').textContent, count:fort.blockTips, cd:+FORT.blockTipCd().toFixed(2), clock:+FORT.clock.toFixed(1), m:__m.state, mt:+__m.t.toFixed(2), d:+__m.pos.distanceTo(player.pos).toFixed(2), dlg:!!dlg.lines })"


async def main():
    ok = True
    async with Game() as g:
        def check(name, good, s=''):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and good
        async def game_wait(secs):
            t0 = await g.ev('FORT.clock'); w0 = time.time()
            while await g.ev('FORT.clock') - t0 < secs:
                if time.time() - w0 > 60: raise AssertionError('the game clock stopped')
                await g.wait(100)
        async def strike(guard_at):
            await g.ev(f"({STRIKE})({'null' if guard_at is None else guard_at})")
            w0 = time.time()
            while not await g.ev("window.__r"):
                if time.time() - w0 > 30: raise AssertionError('the blow never landed')
                await g.wait(50)
            r = await g.ev("window.__r"); await game_wait(1.6); await g.ev("player.hp = player.maxHp; __m.state = 'wait'"); return r

        await g.open(query='level=valencia&at=gate&profile=thorough'); await g.wait(1500)
        # Sebastian would join in; this is Agrippa's lesson
        await g.ev("metSeb = false; seb.g.visible = false; player.yaw = 0; window.__m = spawnMan(VYX, -6.5, { place:'fortYard', weapon:'sword', hp:400, dmg:10 })")
        s = await g.ev("({ buckler:fort.buckler, sword:player.sword, tips:fort.blockTips })"); check('in the yard with sword and buckler, no prompts yet', s['buckler'] and s['sword'] and s['tips'] == 0, s)

        r = await strike(.4); check('a guard raised 0.2 s before the blow turns it: he staggers, open; nothing lost', r['state'] == 'stagger' and r['lost'] == 0 and 'Turned' in r['toast'], r)
        s = await g.ev(TIP); check('the first prompt showed as he began his blow (count 1)', s['count'] == 1, s)
        r = await strike(-1); full_guarded = r['lost']; check('a guard held from before: the blow lands, lightly', r['state'] == 'recover' and r['lost'] > 0, r)
        r = await strike(None); check('no guard: the blow lands in full, about three times the held guard\'s', r['state'] == 'recover' and abs(r['lost'] - full_guarded/.3) < 1, r)
        s = await g.ev(TIP); check('no second prompt within eight seconds of the first', s['count'] == 1, s)
        await game_wait(8); print('   before the second', await g.ev(TIP))
        await g.ev(f"({STRIKE})(null)"); await game_wait(.1); s = await g.ev(TIP); check('the second prompt, with the guide\'s own words', s['count'] == 2 and s['on'] and 'hold to guard' in s['text'], s)
        while not await g.ev("window.__r"): await g.wait(50)
        await game_wait(1.6); await g.ev("player.hp = player.maxHp; __m.state = 'wait'"); await game_wait(8)
        await strike(None); s = await g.ev(TIP); check('then never again (still 2)', s['count'] == 2, s)

        # Q with the bow up: down with the bow, up with the guard
        await g.page.keyboard.press('KeyR'); await game_wait(.4); up = await g.ev("XB.up")
        await g.page.keyboard.down('KeyQ'); await game_wait(.3); s = await g.ev("({ up:XB.up, guard:player.guard, view })")
        check('Q with the crossbow raised lowers it and guards', up and not s['up'] and s['guard'], s)
        await g.ev("if(view !== 'fp') toggleView(); pitch = -.05"); await game_wait(.5); print(await g.shot('l2c-buckler-fp'))
        await g.ev("toggleView()"); await game_wait(.6); print(await g.shot('l2c-buckler-iso'))
        await g.page.keyboard.up('KeyQ'); await game_wait(.6); print(await g.shot('l2c-buckler-iso-rest'))
        print('   errors', g.errors[:3]); ok = ok and not g.errors
    return ok

run(main)
