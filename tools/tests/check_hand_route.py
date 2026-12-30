"""Things in the hand on the real route (brief X-01, stage B part 2). Each part runs alone, in one view:
  python tools/tests/check_hand_route.py ferry|garret|skip|pack|shop|save|sheet|letter|book|shelf|narrow|touch|still   [fp]
ferry, shop: the pamphlet shut during talk. garret: read to English, then glaziers-09 and glaziers-06. skip: put down at once, no glaziers-09.
pack: "Take in hand". save: a save and a load keep 26r as read. narrow, touch, still (reduced motion): the rare cases. Prints failures and a total.
"""
import json, sys
from common import Game, run

PART, VIEW = (sys.argv[1] if len(sys.argv) > 1 else ''), ('fp' if 'fp' in sys.argv[2:] else 'iso')
TXT, UP = "$('dTxt').textContent", 'Hand.on && Hand.state.in >= 1'
CTX = {'narrow': dict(viewport={'width': 420, 'height': 800}), 'touch': dict(viewport={'width': 900, 'height': 480}, has_touch=True), 'still': dict(viewport={'width': 1300, 'height': 800}, reduced_motion='reduce')}


async def main():
    if PART not in ('ferry', 'garret', 'skip', 'pack', 'shop', 'save', 'sheet', 'letter', 'book', 'shelf', 'narrow', 'touch', 'still'): print(__doc__); return False
    n, bad = 0, []
    def say(good, what, got=''):
        nonlocal n; n += 1
        if not good: bad.append(what); print('FAIL', what, got)
    async with Game() as g:
        if PART in CTX:
            ctx = await g.browser.new_context(**CTX[PART]); g.page = await ctx.new_page(); g.page.set_default_timeout(240000); g.page.on('pageerror', lambda e: g.errors.append(str(e)[:300]))
        st = lambda: g.ev('JSON.stringify(Hand.state)')
        async def until(code, secs=40):
            for _ in range(int(secs*10)):
                if await g.ev(code): return True
                await g.wait(100)
            return False
        async def use(place, x, z, label):
            await g.go(place, x, z); await until(f"nearest && nearest.label() === '{label}'", 8); await g.page.keyboard.press('KeyE')
        async def talk_out():
            for _ in range(60):
                if not await g.page.evaluate('G.dlgOn()'): return
                await g.page.keyboard.press('KeyE'); await g.wait(180)
        await g.open(query='nointro&touch' if PART == 'touch' else 'nointro'); await g.ev('SET.manualQ = true')
        if VIEW == 'fp': await g.ev("if(view !== 'fp') toggleView()"); await g.wait(500)

        if PART == 'ferry':
            await use('town', 34.0, 21.2, 'Speak with the man at the ferry stair'); await until(TXT + ".startsWith('Heinrich')", 5)
            for _ in range(5): await g.page.keyboard.press('KeyE'); await g.wait(200)
            say('Der Juden Spiegel' in await g.ev(TXT), 'the line that hands it over has the title as printed', await g.ev(TXT))
            up = await until(UP, 15); s = json.loads(await st() or 'null'); say(up and s and not s['own'] and s['shut'], 'held up shut during the talk', s)
            if not s: return False
            await g.ev("Pause.lockAt = performance.now() - 5000; document.dispatchEvent(new Event('pointerlockchange'))"); await g.wait(200); say(await g.ev("!Pause.on && !modal && $('plate').style.display !== 'block'"), 'no pause menu, play not held, no flat picture')
            cx, cy = 650, await g.ev('Math.round(.03*innerHeight + 10 + Math.min(.54*innerHeight, 520)/2)'); await g.page.mouse.move(cx, cy); await g.page.mouse.down(); await g.page.mouse.move(cx + 70, cy + 30, steps=6); await g.page.mouse.up(); await g.wait(300)
            await g.page.keyboard.press('KeyD'); await g.wait(300); s = json.loads(await st() or 'null'); say(s and s['tilt'] != [0, 0] and s['L'] == 0 and s['fly'] == 0, 'a drag tilts it; D does not open it', s)
            i = await g.ev('dlg.i'); await g.page.click('#dialog'); await g.wait(250); say(await g.ev('dlg.i') == i + 1, 'a click on the dialogue box advances the talk'); await g.shot(f'route-{VIEW}-ferry')
            await talk_out(); say(await until('!Hand.on', 5) and await g.ev('jq === 1'), 'it goes when the talk ends, and the pamphlet is his')
        if PART in ('garret', 'skip', 'save'):
            await g.ev('jq = 1; refreshJakob()'); await use('study', 'SX+1.6', -1.0, 'Read the pamphlet by candle')
            up = await until(UP, 15); s = json.loads(await st() or 'null'); say(up and s and s['own'] and not await g.page.evaluate('G.dlgOn()'), 'the full viewer, with no talk running', s)
            if PART != 'skip': await until("Hand.state.read['26r'] === 1", 90); await g.shot(f'route-{VIEW}-garret'); await g.ev('Pause.set(true)'); await g.wait(300); await g.page.keyboard.press('Escape'); await g.wait(300); say(await g.ev('!Pause.on && Hand.on && jq === 1'), 'paused and resumed: still open, the quest still waiting')
            await g.page.keyboard.press('KeyE'); await until('!Hand.on', 8); await g.wait(300); t = await g.ev(TXT)
            if PART != 'skip': say(t.startswith('Read it again'), 'glaziers-09 first, after the English', t[:40]); await g.page.keyboard.press('KeyE'); await g.wait(400); t = await g.ev(TXT)
            v = json.loads(await g.ev("JSON.stringify([dlg.voice && dlg.voice.src, dlg.voice && dlg.voice.cues, VOICE_COLOGNE['glaziers-06'].cues])")); say(t.startswith('Read through twice') and v[0] == 'read.mp3' and v[1] == v[2], 'glaziers-06 with its recording and cues', [t[:30], v])
            await talk_out(); say(await until('!Hand.on', 5) and await g.ev('jq === 2'), 'and the quest moves on')
        if PART == 'save':
            await g.go('tavern', 'TX+2', 1); await g.ev('window.__pin = null'); await g.wait(3000)
            for _ in range(20):
                if await g.page.evaluate('G.SAVE.write()'): break
                await g.wait(1000)
            a = await g.ev('JSON.stringify([handRead, jq])'); await g.page.reload(); await g.page.wait_for_function('window.G && G.SAVE', timeout=90000); await g.wait(3000); await g.page.click('#cont2'); await g.wait(5000)
            b = await g.ev('JSON.stringify([handRead, jq])'); say(a == b and 'spiegel:26r' in b, 'a save and a load keep 26r as read in English', [a, b])
        if PART == 'pack':
            await g.ev('jq = 2; refreshJakob()'); await g.page.keyboard.press('Tab'); await g.wait(500); await g.page.click('#sheetG [data-hand=spiegel]'); up = await until(UP, 15); s = json.loads(await st() or 'null')
            say(up and s and s['own'] and s['L'] == 0 and await g.ev('!sheetOpen'), 'from the pack it comes up shut, on its own', s); await g.page.keyboard.press('KeyD'); await until('Hand.state.fly === 0 && Hand.state.L === 1', 12)
            await g.page.keyboard.press('KeyE'); await until('!Hand.on', 8); await g.wait(400); say(await g.ev('jq === 2 && !modal') and not await g.page.evaluate('G.dlgOn()'), 'put down: nothing is said again')
        if PART == 'shop':
            await use('print', 'PX+2.8', 2.9, "Look at the Dominicans\\' pamphlet"); up = await until(UP, 15); s = json.loads(await st() or 'null'); say(up and s and not s['own'] and s['shut'] and 'Der Juden Spiegel' in await g.ev(TXT), 'print-shop-07 holds it up shut', s)
            await talk_out(); say(await until('!Hand.on', 5), 'it goes when the talk ends')
        if PART == 'sheet':   # a single sheet during talk: Dürer's print in the picture's place, turned over, gone with the talk
            await g.ev("say('test', [['The print', 'x', 'horsemen'], ['The print', 'y']])"); up = await until(UP, 15); s = json.loads(await st() or 'null'); say(up and s and s['shut'] and not s['own'] and await g.ev("$('plate').style.display !== 'block' && $('handC').textContent.startsWith('Albrecht')"), 'the print is held up as a sheet, with its caption', s)
            await g.wait(400); await g.shot('route-sheet'); await g.page.keyboard.press('KeyF'); await g.wait(900); await g.page.keyboard.press('KeyD'); await g.wait(300); s = json.loads(await st() or 'null'); say(s and s['flip'] == 1 and s['L'] == 0 and s['fly'] == 0, 'F turns it over; it does not open', s)
            await talk_out(); say(await until('!Hand.on', 5), 'it goes when the talk ends')
        if PART == 'book':   # the bound book on its own: shut, open, leaf 1 in English, a leaf turned, shut again, turned over, put down; memory after ten openings
            mem = "JSON.stringify([renderer.info.memory.geometries, renderer.info.memory.textures])"; m0 = await g.ev(mem)
            await g.ev("takeInHand('narrenschiff')"); await until(UP, 15); s = json.loads(await st()); say(s['board'] == 0 and s['shown'] is None and await g.ev("$('handP').textContent === 'Shut'"), 'it arrives shut', s); await g.shot('book-shut')
            await g.page.keyboard.press('KeyD'); await g.page.evaluate("new Promise(r => { const f = () => { if(G.ev('Hand.state.board') > .45){ G.ev('Hand.rate = 0'); r(); } else requestAnimationFrame(f); }; f(); })"); await g.shot('book-half'); await g.ev('Hand.rate = 1'); await until('Hand.state.board >= 1', 8); s = json.loads(await st()); say(s['L'] == 0 and s['shown'] == '1r', 'the clasp and board open onto leaf 1', s)
            await g.page.keyboard.press('KeyR'); say(await until("Hand.state.read['1r'] >= 1", 12), 'leaf 1 turns to English'); await g.wait(300); await g.shot('book-english'); say(await g.ev("$('handC').textContent === 'Of Useless Books'"), 'leaf 1 has its title', await g.ev("$('handC').textContent"))
            await g.page.keyboard.press('KeyD'); await until('Hand.state.L === 1 && !Hand.state.fly', 8); say(await g.ev("$('handC').textContent === 'Of Gamblers'"), 'a leaf turns, and leaf 2 has its title', await g.ev("$('handC').textContent"))
            await g.page.keyboard.press('KeyA'); say(await until('Hand.state.L === 0 && !Hand.state.fly', 8), 'back to leaf 1'); await g.page.keyboard.press('KeyA'); say(await until('Hand.state.board === 0', 8) and await g.ev("$('handP').textContent === 'Shut'"), 'turning back past leaf 1 shuts it')
            await g.page.keyboard.press('KeyF'); await g.wait(700); say(json.loads(await st())['flip'] == 1, 'F turns it over'); await g.page.keyboard.press('KeyE'); say(await until('!Hand.on', 8), 'E puts it down')
            for _ in range(10): await g.ev("takeInHand('narrenschiff')"); await until(UP, 15); await g.ev('putDown()'); await until('!Hand.on', 8)
            say(await g.ev(mem) == m0, 'memory is the same after ten openings', (m0, await g.ev(mem)))
        if PART == 'shelf':   # the garret shelf once the book is bound: shut during the line, then in his hands
            await g.ev('bookDone = true'); await use('study', await g.ev('SX - 1.6'), -1.4, 'Look over your shelf'); up = await until(UP, 15); s = json.loads(await st() or 'null'); say(up and s and s['shut'] and not s['own'], 'the book is shown shut during the line', s)
            await talk_out(); say(await until(UP + ' && Hand.state.own && !Hand.state.shut', 15), 'when the line ends it is in his hands, to open'); await g.page.keyboard.press('KeyE'); await until('!Hand.on', 8)
        if PART == 'letter':   # Vlad's receipt: open during talk; on its own it arrives folded and unfolds in two steps. Dracole stays shut
            await g.ev("say('test', [['The cabinet', 'x', 'vladletter'], ['The cabinet', 'y']])"); up = await until(UP, 15); s = json.loads(await st() or 'null'); say(up and s and s['fold'] == 0 and s['shut'], 'during talk the letter lies open', s); await g.wait(400); await g.shot('route-letter-talk'); await talk_out(); await until('!Hand.on', 5)
            await g.ev("takeInHand('vladletter')"); await until(UP, 15); s = json.loads(await st() or 'null'); say(s and s['fold'] == 1, 'on its own it arrives folded', s); await g.page.keyboard.press('KeyD'); await g.wait(900); await g.shot('route-letter-half'); await g.page.keyboard.press('KeyD'); await g.wait(900)
            s = json.loads(await st() or 'null'); say(s and s['fold'] == 0, 'D twice unfolds it', s); await g.page.keyboard.press('KeyE'); await until('!Hand.on', 8)
            await g.ev("takeInHand('dracole')"); await until(UP, 15); await g.page.keyboard.press('KeyD'); await g.wait(400); s = json.loads(await st() or 'null'); say(s and s['shut'] and s['L'] == 0 and s['fly'] == 0, 'the Dracole pamphlet stays shut', s); await g.page.keyboard.press('KeyE'); await until('!Hand.on', 8)
        if PART in CTX:
            await g.ev("takeInHand('spiegel', { to:'26r' })"); say(await until("Hand.on && Hand.state.to === null && Hand.state.fly === 0 && Hand.state.L === 25", 120), 'it comes up and turns to 26r', await st()); await g.wait(300); await g.shot(f'route-{PART}')
            if PART == 'narrow': say(await g.ev("['handK','handCap'].every(i => { const r = document.getElementById(i).getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })"), 'caption and hints stay inside a window 420 wide')
            if PART == 'still': await g.page.keyboard.press('KeyD'); await g.wait(250); s = json.loads(await st()); say(s['L'] == 26 and s['fly'] == 0, 'a leaf changes without curling', s)
            if PART == 'touch': await g.page.tap('#handR'); say(await until("Hand.state.read['26r'] === 1", 20), 'the English button answers a finger'); await g.page.touchscreen.tap(20, 20); say(await until('!Hand.on', 8), 'a tap on nothing puts it down')
        say(not g.errors, 'no errors on the page', g.errors[:3])
    print(f'{PART} ({VIEW}): {n - len(bad)} of {n} passed'); return not bad

run(main)
