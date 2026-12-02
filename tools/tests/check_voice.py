"""Do conversations find their recordings? Plays one from the data file and checks that the audio follows the lines."""
import json
from common import Game, REPO, run

async def main():
    data = json.loads((REPO / 'levels/cologne/data/voice.json').read_text(encoding='utf8'))
    async with Game() as g:
        await g.open()
        n = await g.ev('Object.keys(VOICE_COLOGNE).length'); print('recordings in the build', n, '| in voice.json', len(data))
        # the watchman at the Rheingasse gate: wolf-02
        await g.ev("interactables.find(i => { try { return /watchman/i.test(i.label()) || /Rheingasse/i.test(i.label()); } catch(e){ return false; } }).act()"); await g.wait(1500)
        first = json.loads(await g.ev("JSON.stringify({id:dlg.id, src:dlg.voice && dlg.voice.src, playing:!aud('voice').paused, t:aud('voice').currentTime})"))
        await g.ev('advance()'); await g.wait(700); t2 = await g.ev("aud('voice').currentTime"); want = data.get(first['id'], {}).get('cues', [0, 0])[1]
        print('first', first, '| after one advance the audio is at', round(t2, 2), 'and the second cue is', want)
        await g.ev('while(dlg.lines) advance()')
        await g.ev("say('none-such-id', [['Test','A line with no recording.']])"); silent = await g.ev('dlg.voice === null || dlg.voice === undefined'); await g.ev('advance()')
        ok = n == len(data) and first['src'] == data[first['id']]['src'] and first['playing'] and want - .2 <= t2 <= want + 2 and silent
        print('silent conversation stays silent', silent, '| errors', g.errors[:3]); return ok and not g.errors

run(main)
