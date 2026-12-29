"""Things in the hand (brief X-01, stage B part 1): the pamphlet at ?hand=spiegel.
  python tools/tests/check_hand.py

It takes the pamphlet up at the development address and checks that it arrives shut, turns to 26r by itself, changes to English after
the wait, changes back and forth with R, turns a leaf by key and by dragging its edge, turns over, and is put down. Then, with the game
paused so nothing else moves, that the game's picture is the same, pixel for pixel, before and after a thing has been opened and shut
ten times, and that the scene's object count and the graphics memory are what they were. Stills go to tools/tests/out/hand-*.png.
"""
import asyncio
from common import Game, run

ST = "JSON.stringify(Hand.state)"
MEM = "JSON.stringify([renderer.info.memory.geometries, renderer.info.memory.textures, (() => { let n = 0; scene.traverse(() => n++); return n; })()])"
PIC = "(() => { for(let i = 0; i < 6; i++) render(7.5); return canvas.toDataURL(); })()"   # a few frames first: the shadows settle over the first three


async def main():
    ok = True
    def say(good, what, got=''):
        nonlocal ok; ok = ok and bool(good); print(('ok   ' if good else 'FAIL ') + what, got)
    async with Game() as g:
        import json
        st = lambda: g.ev(ST)
        async def until(code, secs=20):
            for _ in range(int(secs*10)):
                if await g.ev(code): return True
                await g.wait(100)
            return False
        await g.page.goto(g.base + 'index.html?nointro&hand=spiegel'); await g.page.wait_for_function('window.G && G.SAVE', timeout=90000); await g.wait(3000)
        mem0 = json.loads(await g.ev(MEM))
        await g.page.click('#begin')
        for _ in range(60):
            if await g.ev('Hand.on'): break
            if await g.page.evaluate('G.dlgOn()'): await g.page.evaluate('G.advance()')
            await g.wait(150)
        say(await g.ev('Hand.on'), 'the pamphlet is taken up at ?hand=spiegel'); await g.wait(350); await g.shot('hand-1-arriving')
        await until('Hand.state.in >= 1', 20); s = json.loads(await st()); say(s['L'] == 0 and s['fly'] == 0, 'it arrives shut, at the title leaf', s); await g.shot('hand-2-closed')
        say(await g.ev("modal && document.body.classList.contains('inhand') && !Pause.on"), 'play stands still, the display is hidden, the pause menu is not up')
        await until('Hand.state.fly >= 2', 24); await g.shot('hand-3-turning-by-itself'); s = json.loads(await st()); say(s['fly'] <= 3, 'no more than three leaves in the air', s)
        await until('Hand.state.to === null && Hand.state.fly === 0', 40); s = json.loads(await st()); say(s['L'] == 25 and s['shown'] == '26r', 'it turns to 26r by itself', s); await g.wait(600); await g.shot('hand-4-26r-original')
        say(s['read']['26r'] == 0, 'and opens in the original', s['read'])
        await until("Hand.state.read['26r'] > .4 && Hand.state.read['26r'] < .6", 48); await g.shot('hand-5-26r-changing')
        got = await until("Hand.state.read['26r'] === 1", 48); say(got, 'after the wait it changes to English by itself'); await g.wait(300); await g.shot('hand-6-26r-english')
        say(await g.ev("handRead['spiegel:26r'] === true"), 'and the page is remembered as read')
        await g.page.keyboard.press('KeyR'); got = await until("Hand.state.read['26r'] === 0", 24); say(got, 'R changes it back to the original')
        await g.page.keyboard.press('KeyR'); got = await until("Hand.state.read['26r'] === 1", 24); say(got, 'and R again to English')
        await g.page.keyboard.press('KeyZ'); await g.wait(900); await g.shot('hand-7-closer'); await g.page.keyboard.press('KeyZ'); await g.wait(700)
        # a leaf by key, and one held half-way by its edge
        await g.page.keyboard.press('KeyD'); await until('Hand.state.fly === 0 && Hand.state.L === 26', 16); s = json.loads(await st()); say(s['L'] == 26, 'D turns a leaf on', s)
        await g.page.keyboard.press('KeyA'); await until('Hand.state.fly === 0 && Hand.state.L === 25', 16); s = json.loads(await st()); say(s['L'] == 25, 'A turns it back', s)
        W, Hh = 1300, 800
        await g.page.mouse.move(W/2 + 320, Hh/2 - 20); await g.page.mouse.down(); await g.page.mouse.move(W/2 + 220, Hh/2 - 20, steps=6); await g.page.mouse.move(W/2 + 130, Hh/2 - 20, steps=6); await g.wait(250)
        s = json.loads(await st()); say(s['fly'] == 1, 'dragging the edge of the right page lifts its leaf', s); await g.shot('hand-8-leaf-mid-turn')
        await g.page.mouse.move(W/2 - 190, Hh/2 - 20, steps=6); await g.page.mouse.up(); await until('Hand.state.fly === 0', 16); s = json.loads(await st()); say(s['L'] == 26, 'and letting go past the middle lands it', s)
        await g.page.keyboard.press('KeyA'); await until('Hand.state.fly === 0 && Hand.state.L === 25', 16)
        # tilt, by dragging on nothing
        await g.page.mouse.move(120, 200); await g.page.mouse.down(); await g.page.mouse.move(260, 260, steps=6); await g.page.mouse.up(); await g.wait(300); say(await g.ev('Hand.on'), 'a drag on nothing tilts it and does not put it down'); await g.shot('hand-9-tilted')
        await g.page.keyboard.press('KeyF'); await g.wait(1200); await g.shot('hand-10-back'); await g.page.keyboard.press('KeyF'); await g.wait(900)
        await g.page.keyboard.press('KeyE'); got = await until('!Hand.on', 16); say(got, 'E puts it down'); say(await g.ev("!modal && !document.body.classList.contains('inhand') && !Pause.on"), 'and play goes on, with no pause menu')
        # opened again: it remembers the page was read, and a click on nothing puts it down
        await g.ev("takeInHand('spiegel', { to:'26r' })"); await until('Hand.on && Hand.state.to === null && Hand.state.fly === 0 && Hand.state.L === 25', 48); await g.wait(300)
        s = json.loads(await st()); say(s['read']['26r'] == 1, 'opened again, 26r is in English at once', s['read'])
        await g.page.mouse.click(60, 60); got = await until('!Hand.on', 16); say(got, 'a click on nothing puts it down')
        print('     building the pamphlet took', await g.ev('Hand.built'), 'ms')
        # the Detail setting at Fast: the canvas is raised to the screen's grain while the thing is open, and put back
        await g.ev('SET.q = .55; applySet()'); await g.wait(400); w0 = await g.ev('canvas.width'); full = await g.ev('Math.round(innerWidth*Math.min(devicePixelRatio, 2))')
        await g.ev("takeInHand('spiegel', { to:'26r' })"); await until('Hand.on && Hand.state.to === null && Hand.state.fly === 0 && Hand.state.L === 25', 48); await g.wait(300)
        w1 = await g.ev('canvas.width'); say(w0 < full and w1 == full, 'at Detail: Fast the viewer is still drawn at the screen\'s own grain', [w0, w1, full]); await g.shot('hand-11-detail-fast')
        await g.page.mouse.move(W/2 + 320, Hh/2 - 20); await g.page.mouse.down(); await g.page.mouse.move(W/2 + 130, Hh/2 - 20, steps=8); await g.wait(250)
        s = json.loads(await st()); say(s['fly'] == 1, 'and the edge of the page is still where the pointer finds it', s); await g.page.mouse.move(W/2 + 330, Hh/2 - 20, steps=6); await g.page.mouse.up(); await until('Hand.state.fly === 0', 16)
        await g.page.keyboard.press('KeyE'); await until('!Hand.on', 16); await g.wait(200); w2 = await g.ev('canvas.width'); say(w2 == w0, 'put down, the canvas is as the setting has it', [w0, w2])
        for q in ('.55', '1'):
            await g.ev(f'SET.q = {q}; applySet()'); await g.wait(400); print('     Detail', q)
            # the game's picture and its memory, with the game paused so that nothing else moves
            await g.wait(500); await g.ev('Pause.set(true)'); await g.wait(300)
            a = await g.ev(PIC); b = await g.ev(PIC); say(a == b, 'paused, the game draws the same picture twice (so the comparison means something)')
            m1 = json.loads(await g.ev(MEM))
            for i in range(10):
                await g.ev("takeInHand('spiegel')")
                for _ in range(40):
                    await g.ev('render(7.5)'); await g.wait(40)
                    if await g.ev('Hand.on && Hand.state.in >= 1'): break
                if i == 0: say(await g.ev('Hand.on'), 'opened while paused, by drawing frames by hand'); mid = await g.ev(PIC); say(mid != a, 'with it open the picture is different')
                await g.ev('putDown()')
                for _ in range(30):
                    await g.ev('render(7.5)'); await g.wait(40)
                    if not await g.ev('Hand.on'): break
            c = await g.ev(PIC); m2 = json.loads(await g.ev(MEM))
            say(not await g.ev('Hand.on'), 'shut again after ten times'); say(a == c, 'the game\'s picture is the same, pixel for pixel, as before anything was opened')
            say(m1 == m2, 'geometries, textures and scene objects are what they were', [m1, m2]); say(mem0[2] == m2[2], 'the scene has as many objects as at the title screen', [mem0[2], m2[2]])
            await g.ev('Pause.set(false)')
        say(not g.errors, 'no errors on the page', g.errors)
    print('PASS' if ok else 'FAILED'); return ok

run(main)
