"""Save, reload the page, continue, and compare the state before and after."""
from common import Game, run

STATE = "JSON.stringify({stage, metSeb, lvl:player.level, xp:player.xp, hp:player.hp, sword:!!player.sword, place:place.key, pos:[Math.round(player.pos.x), Math.round(player.pos.z)], journal:journal.length, rank:$('rank').textContent, arm:$('gArm').textContent, purse:($('purse') || {}).textContent})"

async def main():
    async with Game() as g:
        await g.open(); sig = await g.page.evaluate('G.SAVE.sig')
        await g.ev("metSeb = true; sebT.visible = false; seb.g.visible = true; player.sword = true; $('gArm').textContent = 'Dussack'; setStage(2); gainXp(130); earn(12, 'test'); lore('Statecraft','Test entry','A thing learned.',0)")
        await g.go('tavern', 'TX+2', 1); await g.ev('window.__pin = null'); await g.wait(4000)
        wrote = False
        for _ in range(20):
            if await g.page.evaluate('G.SAVE.write()'): wrote = True; break
            await g.wait(1000)
        before = await g.ev(STATE); print('saved ', wrote); print('before', before)
        await g.page.reload(); await g.page.wait_for_function('window.G && G.SAVE', timeout=90000); await g.wait(3000)
        same = (await g.page.evaluate('G.SAVE.sig')) == sig
        await g.page.click('#cont2'); await g.wait(5000); await g.skip_talk(6)
        after = await g.ev(STATE); print('after ', after); print('same build', same, '| MATCH', before == after, '| errors', g.errors[:3])
        return wrote and same and before == after and not g.errors

run(main)
