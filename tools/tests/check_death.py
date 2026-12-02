"""Save, die, take the offered continue, and confirm the game comes back at the save."""
from common import Game, run

async def main():
    async with Game() as g:
        await g.open(); await g.ev('metSeb = true; sebT.visible = false; seb.g.visible = true; setStage(2); gainXp(130)'); await g.wait(1500); await g.ev('player.pos.set(6,0,12)')
        for _ in range(40):
            if await g.page.evaluate('G.SAVE.write()'): break
            await g.wait(1500)
        saved = await g.page.evaluate('!!G.SAVE.read()')
        await g.ev('gainXp(400); player.pos.set(20,0,30); hurtPlayer(9999)'); dead = await g.ev('Death.on')
        # game time runs slowly in a headless browser, so the death sequence is stepped by hand
        await g.ev('for(let i=0;i<24;i++) Death.step(.05)'); await g.wait(2000); await g.shot('death-1')
        await g.ev('for(let i=0;i<90;i++) Death.step(.05)'); await g.wait(2000); await g.shot('death-2')
        await g.page.click('#deathGo'); await g.page.wait_for_function('window.G && G.SAVE', timeout=90000); await g.wait(9000); await g.skip_talk(6)
        back = await g.ev("JSON.stringify({started, dead:Death.on, place:place.key, pos:[Math.round(player.pos.x), Math.round(player.pos.z)], lvl:player.level, stage})")
        print('saved', saved, '| died', dead, '| back', back, '| errors', g.errors[:3])
        return saved and dead and '"dead":false' in back and '"pos":[6,12]' in back and not g.errors

run(main)
