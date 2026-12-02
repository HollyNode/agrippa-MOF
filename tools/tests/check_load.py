"""Does the game load and start without a script error?"""
from common import Game, run

async def main():
    async with Game() as g:
        await g.open(); await g.wait(2000)
        started = await g.ev('started'); place = await g.ev('place.key')
        print('started', started, '| place', place, '| build', await g.page.evaluate('G.SAVE.sig'), '| errors', g.errors[:3])
        return bool(started) and not g.errors

run(main)
