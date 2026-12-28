"""Level 2, Act I: under the wall as an action space (brief L2-03).

  python tools/tests/check_l2_path.py

'wall' checkpoint, the thorough profile. In order:
  the space     the forest, the shed with its back door and two slits, nine path men (three walking, six in the wagon), first person under the trees
  the patrols   each of the three patterns can be set; seen in front of a lantern raises the alarm and does not restart the night; hidden four
                seconds they lose him; a bush hides a man nobody watched into it and not one who was; stun and strike from behind; the shed door
  the wall      no alarm, no bolts; with the alarm up a man standing in the open is hit and a man behind a trunk is not; the cover tip shows once
  the alarm     the bell at three seconds; Sebastian's bark ten seconds out; the wagon arrives and six climb down; no save meanwhile;
                the rope cut, a sentry runs for it; the runner dropped, no wagon
  fire          "Light the bolt" only with the bow up and a bolt laid; an unlit bolt does nothing to the tilt, a lit one burns it; of the men
                aboard at least one flees; the wagon is gone for the night
  the wagon     Matt's model in parts: 49 names arrive; the wheels turn about their hubs; at the blast nothing jumps, everything lands and becomes one
                mesh, and the wreck taken up again lies the same; the blast's rings by distance; wagon-01's two lines after the bark
  who can die   an ordinary finishing cut never kills; a cut on a staggered man and a bolt do, and count in fort.pathKills; Sebastian's blow never does
  frame rate    printed, not judged: the six on the ground and the alarm up, in both views; then the wagon burning
Dice are forced through FORT.path.rand where a check needs one outcome. Stills go to tools/tests/out/ as l2p-*.png.
Not covered: aimed shots by hand, a timed guard against a bolt, the full 40 and 100 second waits (FORT.path.wagonNow shortens them), Sebastian in the fight.
"""
import json, time
from common import Game, run

M = "(id => FORT.watch.find(e => e.w.id === id))"
WAG = "FORT.watch.filter(e => e.spec.wagon)"
SEN = "FORT.watch.filter(e => e.w.kind === 'sentry')"
FATE = "(() => { const e = FORT.watch.find(e => e.w.id === 'p3'); return { state:e.state, killed:!!e.w.killed, stuns:fort.stuns, kills:fort.pathKills }; })()"
TILT = "(lit => { const w = FORT.w.wagon, T = FORT.targets.find(T => T.act.toString().includes('ignite')); if(!T.live()) return false; const c = new THREE.Vector3(-1.2, 1.75, 0).applyMatrix4(w.g.matrixWorld), a = c.clone().add(new THREE.Vector3(0, 0, -6)), d = new THREE.Vector3(0, 0, 1); if(T.hit(a, a.clone().addScaledVector(d, 8), d, 8) === null) return false; T.act(c, d, { lit }); return true; })"
MEASURE = """() => new Promise(res => { renderer.info.autoReset = false; renderer.info.reset(); let n = 0, calls = 0; const t0 = performance.now();
  const f = () => { calls += renderer.info.render.calls; renderer.info.reset(); n++;
    if(performance.now() - t0 < 4000) requestAnimationFrame(f); else { renderer.info.autoReset = true; res({ fps:+(n/((performance.now()-t0)/1000)).toFixed(1), calls:Math.round(calls/n) }); } };
  requestAnimationFrame(f); })"""


async def main():
    ok = True
    async with Game() as g:
        def check(name, good, s=''):
            nonlocal ok; print('ok  ' if good else 'FAIL', name, s); ok = ok and bool(good)
        async def until(expr, secs):
            w0 = time.time()
            while time.time() - w0 < secs:
                if await g.ev(expr): return True
                await g.wait(150)
            return bool(await g.ev(expr))
        async def put(x, z, yaw=0, crouch=False): await g.ev(f"player.pos.set(VWX+({x}), 0, {z}); player.yaw = {yaw}; player.crouch = {'true' if crouch else 'false'}; player.run = false")
        async def hold(i, x, z, yaw): await g.ev(f"(() => {{ const e = {M}('{i}'); e.pos.set(VWX+({x}), 0, {z}); e.yaw = {yaw}; e.g.rotation.y = {yaw}; e.w.wait = 1e9; e.w.mode = 'post'; e.w.sus = 0; }})()")
        async def pin(x, z, crouch=False, hp=True, extra=''): await g.ev(f"clearInterval(window.__iv); window.__iv = setInterval(() => {{ player.pos.set(VWX+({x}), 0, {z}); player.crouch = {'true' if crouch else 'false'}; {'player.hp = player.maxHp;' if hp else ''} {extra} }}, 16)")
        unpin = lambda: g.ev("clearInterval(window.__iv)")
        fresh = lambda v=0, more='': g.ev(f"clearInterval(window.__iv); FORT.pathOff = false; FORT.path.rand = Math.random; fort.bellCut = false; FORT.pathSet({v}); fort.stuns = 0; fort.kills = 0; fort.pathKills = 0; player.hp = player.maxHp; {more}")
        HIDE = (30, -25)

        await g.open(query='level=valencia&at=wall&profile=thorough'); await g.wait(1500)
        await until("!trans.on && started", 20); await g.ev("metSeb = false; seb.g.visible = false; SET.fps = 999")

        # ---------------- the space
        v = await g.ev('fort.pathVar'); check('a pattern was chosen on entering', v in (0, 1, 2), v)
        s = await g.ev("FORT.watch.filter(e => e.w.kind === 'path').map(e => e.w.id + ':' + e.w.mode)")
        check('nine path men: three walking, six aboard the wagon', len(s) == 9 and sum(x.endswith(':aboard') for x in s) == 6, s)
        sh = await g.ev("(() => { const s = FORT.w.shed; return [s.x1 - s.x0, s.z1 - s.z0, s.slits.length, FORT.w.trunks.length, FORT.w.bushes.length, FORT.w.ptorch.length]; })()")
        check('the shed is 6 by 4.5 with two slits; sixty trunks, bushes, three road torches', sh[:4] == [6, 4.5, 2, 60] and sh[4] > 10 and sh[5] == 3, sh)
        await g.ev("FORT.pathOff = true; if(view !== 'iso') toggleView()"); await put(20, -14); await g.wait(600)
        check('under the trees the view is first person', await g.ev("view") == 'fp')
        await put(1, -13); await g.wait(500); print('    still', await g.shot('l2p-shed-inside'))
        await put(2.4, -17.2); await g.wait(400); lab = await g.ev("nearest ? nearest.label() : ''"); await g.ev("nearest && nearest.act()"); await g.wait(300)
        check('at the back door: "Hide in the shed", and it puts him inside', lab == 'Hide in the shed' and await g.ev('FORT.w.shed.inside(player.pos.x, player.pos.z)'), lab)

        # ---------------- the patrols
        got = []
        for k in (0, 1, 2): await fresh(k); got.append(await g.ev('fort.pathVar'))
        check('each of the three patterns can be set', got == [0, 1, 2], got)
        await fresh(); await hold('p1', -30, -3, -1.57); await hold('p3', 0, -3, -1.5708); await put(-5, -3, 1.5708)
        up = await until("FORT.path.alarm", 6); x = await g.ev('player.pos.x - VWX')
        check('seen five metres in front of a lantern: the alarm, and the night does not start again', up and abs(x + 5) < 1.5 and not await g.ev('Death.on'), {'alarm':up, 'x':x})
        check('no save while the alarm is up', await g.ev('SAVE.quiet()') is not True, await g.ev('SAVE.quiet()'))
        await pin(*HIDE, crouch=True); lost = await until("!FORT.path.alarm", 14); await unpin()
        check('hidden in the forest, they lose him and the alarm ends', lost)
        b = await g.ev("(() => { const b = FORT.w.bushes.find(b => !segBlocked(b.x + 4, b.z, b.x, b.z, places.fortWall.cols) && b.z < -9); return [b.x - VWX, b.z]; })()")
        await fresh(); await hold('p1', -30, -3, -1.57); await hold('p3', b[0] + 4, b[1], 1.5708); await put(b[0], b[1], 0, True); await g.wait(900); await g.ev(f"{M}('p3').yaw = -1.5708"); await g.wait(2500)
        r = await g.ev(f"[FORT.path.cover, FORT.path.hidOK, {M}('p3').w.mode]"); check('in a bush nobody watched him into, a man four metres off looking at it does not see him', r[0] == 'bush' and r[1] and r[2] == 'post', r)
        await fresh(); await hold('p1', -30, -3, -1.57); await hold('p3', b[0] + 4, b[1], -1.5708); await put(b[0] + 1.5, b[1], 0, False); await g.wait(500); await put(b[0], b[1], 0, True); await g.wait(1500)
        r = await g.ev(f"[FORT.path.cover, FORT.path.hidOK, {M}('p3').w.mode]"); check('watched into the same bush, it does not hide him', not r[1], r)
        await fresh(); await hold('p1', -30, -3, -1.57); await hold('p3', 0, -3, -1.5708); await put(1.2, -3, -1.5708, True); await g.wait(500)
        lab = await g.ev("nearest ? nearest.label() : ''"); await g.ev("nearest && nearest.act()"); await g.wait(300); r = await g.ev(f"[{M}('p3').w.mode, fort.stuns, fort.pathKills, FORT.path.alarm]")
        check('behind a path man: E stuns him, quietly', r == ['down', 1, 0, False], {'prompt':lab, 'after':r})
        await fresh(); await hold('p1', -30, -3, -1.57); await hold('p3', 0, -3, -1.5708); await put(1.2, -3, -1.5708, True); await g.wait(400); await g.ev("player.atkCd = 0; LV.atk()"); await g.wait(500)
        r = await g.ev(f"[{M}('p3').w.mode, !!{M}('p3').w.killed, fort.pathKills]"); check('a strike from behind kills him, and counts on the path', r == ['down', True, 1], r)
        check('so the word is not kept', await g.ev('FORT.wordKept()') is False)

        # ---------------- the wall
        await fresh(more='FORT.pathOff = true; fort.coverTip = false;'); await pin(11, -6, hp=False); await g.wait(4000)
        r = await g.ev("[FORT.path.alarm, FORT.path.bolts.length, player.hp === player.maxHp]"); check('no alarm: four seconds in the open by the road, out of every light, and nobody shoots', r == [False, 0, True], r)
        await g.ev("FORT.path.alarmUp()"); await pin(0, -4.5, hp=False, extra="FORT.path.alarm || FORT.path.alarmUp(); FORT.path.unseen = 0;"); await g.wait(1500); print('    still', await g.shot('l2p-sentry-aim'))
        hit = await until("player.hp < player.maxHp", 14); r = await g.ev("[player.hp, player.maxHp, fort.coverTip]")
        check('the alarm up: standing in the open he is hit, and the cover tip shows', hit and r[2], r)
        tr = await g.ev("(() => { const t = FORT.w.trunks.filter(t => t.z > -12 && t.z < -8 && Math.abs(t.x - VWX) < 25 && t.r < .6)[0]; return [t.x - VWX, t.z]; })()")
        await g.ev(f"{M}('w2').pos.x = VWX + ({tr[0]})"); await pin(tr[0], tr[1] - .75, hp=False, extra="FORT.path.alarm || FORT.path.alarmUp(); FORT.path.unseen = 0;"); await g.wait(600); a = await g.ev(f"FORT.path.wallSees({M}('w2'))")
        await pin(tr[0] + 1.6, tr[1] - .75, hp=False, extra="FORT.path.alarm || FORT.path.alarmUp(); FORT.path.unseen = 0;"); await g.wait(600); b2 = await g.ev(f"FORT.path.wallSees({M}('w2'))")
        check('a trunk between him and a sentry: that sentry does not see him; a step to the side, he does', not a and b2, [a, b2])
        await pin(1, -13, hp=False, extra="FORT.path.alarm || FORT.path.alarmUp(); FORT.path.unseen = 0;"); await g.wait(1200); await g.ev("player.hp = player.maxHp"); await g.wait(7000)
        r = await g.ev(f"[player.hp === player.maxHp, {SEN}.filter(e => FORT.path.wallSees(e)).length]"); check('seven seconds in the shed with the alarm held up: not hit', r[0], r)
        s0 = await g.ev('fort.stuns'); await g.ev(f"{M}('w2').onBolt(new THREE.Vector3(), new THREE.Vector3(0,0,1))"); await g.wait(400)
        r = await g.ev(f"[{M}('w2').dead, fort.stuns - {s0}]"); check('a bolt in a sentry drops him behind the wall', r[0] is True, r)

        # ---------------- the alarm: bell, wagon
        P = "(() => { const p = FORT.path, w = FORT.w.wagon; return { called:p.called, wagonT:+p.wagonT.toFixed(1), state:w.state, x:+w.x.toFixed(1), parked:fort.wagon }; })()"
        await fresh(); await pin(*HIDE, crouch=True); await g.ev("FORT.path.alarmUp()")
        rang = await until("FORT.path.called === 'bell'", 8); r = await g.ev(P); check('the rope whole: the bell rings, and the wagon is forty seconds off', rang and 30 < r['wagonT'] <= 40, r)
        await g.ev("metSeb = true; FORT.path.wagonNow(10.6)"); heard = await until("$('toastTx').textContent.includes('Wagon')", 5); t = await g.ev("$('toastTx').textContent"); await g.ev("metSeb = false")
        check('ten seconds out, Sebastian\'s bark in the brief\'s words', heard and t == 'Sebastian: “Wagon. On the road.”', t)
        check('no save while it is coming', await g.ev('SAVE.quiet()') is not True)
        r = await g.ev("(() => { const P = MODEL_WAGON.parts, S = MODEL_WAGON.scenes; return [Object.keys(P).length, S.whole.length, S.broken.length, ['side_L_broken_a', 'side_L_broken_b'].some(n => n in P)]; })()")
        check('the wagon\'s model: 49 named pieces arrive, 38 whole and 11 broken (the two spare sides left out)', r == [49, 38, 11, False], r)
        await until("FORT.w.wagon.x > -20", 12); W0 = "[FORT.w.wagon.wheels.map(w => [w.rotation.z, w.position.x, w.position.y, w.position.z]), FORT.w.wagon.x]"; a, x0 = await g.ev(W0); await g.wait(400); b, x1 = await g.ev(W0)   # both read in the one frame
        check('the four wheels turn about their hubs, by the distance rolled over a radius of 0.55 m', all(abs((p[0] - q[0]) - (x1 - x0)/.55) < .02 and p[1:] == q[1:] for p, q in zip(a, b)) and x1 - x0 > .5, [a[0], b[0], x1 - x0])
        await pin(-6, -5.5); await g.ev("if(view !== 'iso') toggleView()"); await g.wait(500); print('    still', await g.shot('l2p-wagon-arriving')); await pin(*HIDE, crouch=True)
        came = await until("fort.wagon === 1", 20); down = await until(f"{WAG}.every(e => e.w.mode !== 'aboard')", 15); r = await g.ev(f"{WAG}.map(e => e.w.mode)")
        check('the wagon arrives and six men climb down', came and down and len(r) == 6, r)
        await pin(7, -5.5); await g.ev("if(view !== 'iso') toggleView()"); await g.wait(2500); print('    still', await g.shot('l2p-wagon-fight'))
        # frame rate: the six on the ground, the alarm up, sentries shooting. Printed, not judged
        perf = {}
        for mode in ('iso', 'fp'):
            await g.ev(f"if(view !== '{mode}') toggleView(); player.yaw = -Math.PI/2; pitch = 0"); await g.wait(800); perf[mode] = await g.page.evaluate(f"G.ev('(' + {json.dumps(MEASURE)} + ')()')")
        await g.ev("if(view !== 'iso') toggleView(); FORT.w.wagon.ignite()"); await g.wait(500); perf['burning, iso'] = await g.page.evaluate(f"G.ev('(' + {json.dumps(MEASURE)} + ')()')")
        print('    frame rate with the six down and the alarm up (frames a second, draw calls):', perf, '| enemies', await g.ev('enemies.length'))
        await fresh(more='fort.bellCut = true;'); await pin(*HIDE, crouch=True); await g.ev("FORT.path.alarmUp()")
        ran = await until("!!FORT.path.runner", 10); r = await g.ev("FORT.path.runner && FORT.path.runner.w.id"); check('the rope cut: no bell, a sentry runs for it', ran and await g.ev("FORT.path.called") == 'run', r)
        await g.wait(400); await g.ev("FORT.path.runner.onBolt(new THREE.Vector3(), new THREE.Vector3(0,0,1))"); await g.wait(700); r = await g.ev(P)
        check('the runner dropped: nobody is fetched', r['called'] == 'stopped' and r['wagonT'] == 0 and r['state'] == 0, r)

        # ---------------- fire
        await fresh(more='FORT.pathOff = true;'); await g.ev("(() => { const t = FORT.w.ptorch[0]; player.pos.set(t.x + .8, 0, t.z - .6); player.crouch = false; })()"); await g.wait(500)
        lab0 = await g.ev("nearest ? nearest.label() : ''"); await g.ev("if(!XB.up) LV.key.find(f => f({code:'KeyR'})); XB.loaded = true; XB.span = 1"); await g.wait(600); lab1 = await g.ev("nearest ? nearest.label() : ''")
        check('at a road torch: "Light the bolt" only with the bow up and a bolt laid', lab0 != 'Light the bolt' and lab1 == 'Light the bolt', [lab0, lab1])
        await g.ev("nearest && nearest.act()"); await g.wait(400); r = await g.ev("[XB.lit, FORT.path.inPool()]"); check('lit, it burns about twelve seconds and shows him like a lantern', 11 < r[0] <= 12 and r[1], r)
        print('    still', await g.shot('l2p-lit-bolt')); await g.ev("XB.lit = .3"); await g.wait(900); check('burnt out, it is an ordinary bolt again', await g.ev("[XB.lit, XB.loaded]") == [0, True])
        await g.ev("LV.key.find(f => f({code:'KeyR'}))")
        await fresh(); await pin(*HIDE, crouch=True); await g.ev("FORT.path.alarmUp(); FORT.path.wagonNow(10.2)"); await until("FORT.w.wagon.state === 1 && FORT.w.wagon.x > -22", 15)
        a = await g.ev(TILT + "(false)"); await g.wait(200); b0 = await g.ev("!!FORT.w.wagon.burning"); c = await g.ev(TILT + "(true)"); await g.wait(300); b1 = await g.ev("!!FORT.w.wagon.burning")
        check('an unlit bolt in the tilt does nothing; a lit one sets it alight', a and not b0 and c and b1, [a, b0, c, b1])
        lot = await g.ev('FORT.w.wagon.lot'); r = await g.ev(f"{WAG}.map(e => e.w.mode + ':' + e.state)")
        check('all six were aboard: each is decided, and at least one flees', len(lot) == 6 and 'flee' in lot and not any(x.startswith('aboard') for x in r), {'lot':lot, 'men':r})
        await g.ev("FORT.pathSet(0); FORT.path.rand = () => .9; FORT.path.alarmUp(); FORT.path.wagonNow(10.2)"); await until("FORT.w.wagon.state === 1 && FORT.w.wagon.x > -22", 15); await g.ev("FORT.w.wagon.ignite()"); await g.wait(300); lot = await g.ev('FORT.w.wagon.lot')
        check('with the dice all for fighting, one still flees', lot.count('flee') == 1 and lot.count('fight') == 5, lot)
        await unpin(); await g.ev("FORT.path.rand = Math.random; if(view !== 'iso') toggleView()"); await pin("FORT.w.wagon.x + 10.5", 3); await g.wait(1500); x0 = await g.ev('FORT.w.wagon.x'); print('    still', await g.shot('l2p-wagon-burning'))
        r = await g.ev("[FORT.w.wagon.state, fort.wagon, FORT.w.wagon.tilt.visible]"); check('it burns where it stands before anything else happens', r == [4, 0, True] and abs(await g.ev('FORT.w.wagon.x') - x0) < .01, r)
        SW = "(() => { const w = FORT.w.wagon; w.blast(); const on = w.wg.children.filter(o => o.isMesh && o.visible && o.material.vertexColors).length; return [w.tilt.visible, on, w.fly.every(f => f.m.visible && f.m.position.distanceTo(f.p0) < 1e-4 && Math.abs(f.m.quaternion.dot(f.q0)) > .9999)]; })()"
        await until("FORT.w.wagon.t > 3.2 && FORT.w.wagon.state === 4", 8); r = await g.ev(SW)
        check('at the swap nothing jumps: the whole wagon is hidden and every piece that flies starts in its own place, unturned', r == [False, 63, True], r)
        went = await until("fort.wagon === 2", 8); await g.wait(250); print('    still', await g.shot('l2p-wagon-blast')); r = await g.ev("[FORT.w.wagon.state, FORT.w.wagon.tilt.visible, FORT.w.wagon.g.visible, FORT.path.called, fort.scared, !FORT.w.wagon.col.off]")
        check('then it blows: the tilt is gone, the wreck stands, and it is done for the night', went and r == [5, False, True, 'burnt', True, True], r)
        sc = await g.ev("JSON.stringify(player.gear.scat)"); check('the three are thrown clear and lie on the ground', all(k in sc for k in ('rodela', 'daga', 'espada')), sc)
        off = await until(f"{SEN}.length === 0 || FORT.watch.filter(e => e.w.kind === 'sentry').every(e => e.dead)", 20); r = await g.ev("FORT.watch.filter(e => e.w.kind === 'sentry').map(e => e.w.mode)")
        check('every man on the wall runs and is gone', off and all(m in ('away', 'down') for m in r), r)
        r = await g.ev("(() => { const w = FORT.w.wagon, c = new THREE.Vector3(-1.2, 0, 0).applyMatrix4(w.g.matrixWorld), m = w.men.slice(0, 4), ds = [1.5, 4, 7, 9]; m.forEach((e, i) => { e.dead = false; e.state = 'chase'; e.w.mode = 'hunt'; e.g.visible = true; e.hp = e.maxHp; e.pos.set(c.x - ds[i], 0, c.z); }); player.hp = player.maxHp; w.harm(); return [m.map(e => [e.dead, +(e.hp/e.maxHp).toFixed(2)]), player.hp === player.maxHp, Death.on]; })()")
        check('the blast: knocked out within 2 m, half to 6 m, a tenth to 8 m, nothing beyond; Agrippa far off is untouched', r == [[[True, 0], [False, .5], [False, .9], [False, 1]], True, False], r)
        await unpin(); r = await g.ev("(() => { const w = FORT.w.wagon, c = new THREE.Vector3(-1.2, 0, 0).applyMatrix4(w.g.matrixWorld); for(const e of w.men){ e.dead = true; e.g.visible = false; } player.pos.set(c.x, 0, c.z - 4); player.hp = player.maxHp; w.harm(); const a = player.hp/player.maxHp; player.pos.z = c.z - 7; player.hp = player.maxHp; w.harm(); const b = player.hp/player.maxHp; player.hp = player.maxHp; return [a, +b.toFixed(2), Death.on]; })()")
        check('Agrippa at 4 m loses half his health, at 7 m a tenth', r == [.5, .9, False], r)
        r = await g.ev("(() => { const w = FORT.w.wagon, c = new THREE.Vector3(0, 0, 0).applyMatrix4(w.wg.matrixWorld), e = w.men[1], k0 = fort.pathKills, s0 = fort.stuns; e.dead = false; e.state = 'chase'; e.w.mode = 'hunt'; e.g.visible = true; e.hp = e.maxHp/3; e.pos.set(c.x - 4, 0, c.z); player.pos.set(c.x + 30, 0, c.z); w.harm(); const out = [e.dead, e.state, fort.pathKills - k0, fort.stuns - s0, !!e.w.killed]; e.g.visible = false; return out; })()")
        check('a man at 4 m with a third of his health left is knocked out, not killed, and counts as a stun', r == [True, 'down', 0, 1, False], r)
        await g.ev("(() => { const w = FORT.w.wagon, p = new THREE.Vector3(.8, 0, 4.4).applyMatrix4(w.wg.matrixWorld); player.pos.set(p.x, 0, p.z); if(view !== 'fp') toggleView(); player.yaw = Math.PI; pitch = .05; })()"); await g.wait(900); print('    still', await g.shot('l2p-wagon-wreck-fp')); await g.ev("if(view !== 'iso') toggleView()")
        await g.wait(2500); print('    still', await g.shot('l2p-wagon-wreck'))
        HASH = "(() => { const a = FORT.w.wagon.wg.children.find(o => o.isMesh && o.visible && o.geometry.attributes.position && o.geometry.attributes.position.count > 5000).geometry.attributes.position.array; let h = 0; for(let i = 0; i < a.length; i += 7) h = (h*31 + Math.round(a[i]*1000)) | 0; return [a.length, h]; })()"
        r = await g.ev("(() => { const w = FORT.w.wagon, lim = w.fly.map(f => f.p1.clone().applyMatrix4(w.wg.matrixWorld)); return [w.settled, w.fly.some(f => f.m.visible), w.wg.children.filter(o => o.isMesh && o.visible && o.material.vertexColors).length, lim.every(p => p.z < 6 && p.z > -9.1 && p.y < .9), +Math.max(...w.fly.map(f => Math.hypot(f.p1.x, f.p1.z))).toFixed(1), +w.flyT.toFixed(2)]; })()")
        check('everything lands, lies still and is one mesh again; nothing through the wall', r[:4] == [True, False, 1, True], r); h0 = await g.ev(HASH)
        await g.ev("FORT.pathOff = false; FORT.w.wagon.state = 3; FORT.w.wagon.settled = false"); await g.wait(400); h1 = await g.ev(HASH); r = await g.ev("[FORT.w.wagon.state, FORT.w.wagon.settled, FORT.w.wagon.t >= 60]")
        check('the wreck taken up again lies exactly as it did, with no second flash', h0 == h1 and r == [5, True, True], [h0, h1, r])
        await unpin(); await g.ev("FORT.pathOff = true; FORT.path.alarm = false; for(const e of FORT.watch) if(e.w.kind === 'path'){ e.w.mode = 'down'; e.on = false; e.dead = true; e.g.visible = false; }")
        got = []
        for k in ('rodela', 'daga', 'espada'):
            await g.ev(f"(() => {{ const a = player.gear.scat['{k}']; player.pos.set(a[0] + .5, 0, a[1]); player.crouch = false; }})()"); await g.wait(450); got.append(await g.ev("nearest ? nearest.label() : ''")); await g.ev("nearest && nearest.act()"); await g.wait(300)
            if k == 'rodela':
                opts = await g.ev("[...$('aOpts').children].map(b => b.textContent.slice(4))"); await g.ev("pickAsk(2)"); await g.wait(300); left = await g.ev("[!!player.gear.scat.rodela, player.gear.own.includes('rodela')]")
                await g.ev("nearest && nearest.act()"); await g.wait(300); await g.ev("pickAsk(0)"); await g.wait(300); worn = await g.ev("[player.gear.l, player.gear.own.includes('buckler')]")
        q = await g.ev("$('ask').style.display === 'block'"); await g.ev("pickAsk(1)"); await g.wait(300); r = await g.ev("[player.gear.own.slice().sort().join(), player.gear.r, JSON.stringify(player.gear.scat)]")
        check('the rodela asks three ways: left, it stays lying; taken on his arm, the buckler goes to his pack', opts == ['Take it on his arm', 'Carry it', 'Leave it'] and left == [True, False] and worn == ['rodela', True], {'options':opts, 'left':left, 'worn':worn})
        check('each is taken up where it lies; the sword asks, and "Carry it" leaves the dussack in hand', got == ['Take up the rodela', 'Take up the dagger', 'Take up the Spanish sword'] and q and r == ['buckler,daga,dussack,espada,rodela', 'dussack', '{}'], {'prompts':got, 'after':r})
        await g.ev("player.gear = null")

        # ---------------- the key and the grate
        await fresh(more='FORT.pathOff = true; fort.drainKey = fort.boxOpen = fort.drainOpen = false;'); await g.ev("(() => { const p = FORT.w.slot || null; const d = interactables.find(i => i.place === 'fortWall' && i.label().includes('outflow')); player.pos.set(d.pos.x, 0, d.pos.z); window.__d = d; })()"); await g.wait(500)
        lab = await g.ev("__d.label()"); await g.ev("__d.act()"); await g.wait(600); r = await g.ev("[place.key, FORT.w.grate.visible]"); check('no key: the outflow is a locked grate, and he stays outside', 'locked' in lab and r == ['fortWall', True], [lab, r])
        await g.ev("player.pos.copy(FORT.w.shed.shelf)"); await g.wait(500); lab = await g.ev("nearest ? nearest.label() : ''"); await g.ev("nearest && nearest.act()"); await g.wait(300); r = await g.ev("[fort.drainKey, fort.boxOpen, nearest ? nearest.label() : '']")
        check('in the shed: "Break open the box" gives the key, once', lab == 'Break open the box' and r == [True, True, ''], [lab, r]); print('    still', await g.shot('l2p-shed-box'))
        await g.ev("player.pos.set(__d.pos.x, 0, __d.pos.z)"); await g.wait(400); lab = await g.ev("__d.label()"); await g.ev("__d.act()"); await g.wait(400); r = await g.ev("[place.key, FORT.w.grate.visible, __d.label()]")
        check('with the key: the grate unlocks, and then the outflow is open', lab == 'Unlock the grate' and r == ['fortWall', False, 'Crawl into the outflow'], [lab, r])
        await g.ev("player.gear = null")

        # ---------------- who can die
        V = "new THREE.Vector3(1, 0, 0)"
        cases = [('an ordinary finishing cut', f"e.state = 'chase'; hurtEnemy(e, 999, {V})", False), ('a cut on a staggered man', f"e.state = 'stagger'; hurtEnemy(e, 999, {V})", True),
                 ('a bolt', f"e.hp = 1; e.onBolt(e.pos.clone(), {V})", True), ("Sebastian's blow on a staggered man", f"e.hp = 1; e.state = 'stagger'; hurtEnemy(e, 7, {V}, true)", False)]
        for name, code, dies in cases:
            res = []
            for dice in (.2, .8):
                await fresh(); await g.ev(f"FORT.path.rand = () => {dice}; player.pos.set(VWX+30, 0, -25); (() => {{ const e = {M}('p3'); e.on = true; e.block = 0; {code}; }})()"); await g.wait(250); res.append(await g.ev(FATE))
            if dies: good = all(r['killed'] and r['kills'] == 1 and r['stuns'] == 0 for r in res)
            else: good = res[0]['state'] == 'down' and res[0]['stuns'] == 1 and res[1]['state'] in ('flee', 'gone') and not any(r['killed'] or r['kills'] for r in res)
            check(name + (': he dies, and it counts' if dies else ': knocked out or fled, never dead'), good, res)
        r = await g.ev("[LV.ally(7), 13 + player.level*4]"); check("Sebastian's blow is half of Agrippa's cut", r[0] == r[1]/2, r)
        await fresh(); check('nobody dead: the word is kept', await g.ev('FORT.wordKept()') is True)
        # ---------------- the gear in the wagon
        await fresh(more='FORT.pathOff = true;'); r = await g.ev("[player.gear.r, player.gear.l, $('gArm').textContent]"); check('he starts with the dussack in his right hand and the buckler in his left', r == ['dussack', 'buckler', 'Dussack'], r)
        await put(12, -4.5); await g.wait(2200); mp = await g.ev("player.castCd = 0, player.mp"); await g.page.keyboard.press('KeyF'); await g.wait(300); r = [await g.ev('player.mp') - mp, await g.ev("$('toastTx').textContent")]
        check('his left hand full: F works no Will, and says so', abs(r[0]) < 3 and r[1] == 'His left hand is full.', r)
        await g.ev("FORT.putAway(); player.castCd = 0"); mp = await g.ev('player.mp'); await g.page.keyboard.press('KeyF'); await g.wait(300); r = await g.ev('player.mp') - mp; check('the buckler put away: the Sigil costs its will', r < -10, r); await g.ev("FORT.equip('buckler')")
        await fresh(); await pin(*HIDE, crouch=True); await g.ev("FORT.path.alarmUp(); FORT.path.wagonNow(10.2)")
        await g.ev("metSeb = true; seb.away = false; fort.said['wagon-01'] = false; window.__t = []; window.__ti = setInterval(() => { const t = $('toastTx').textContent; if(window.__t[window.__t.length - 1] !== t) window.__t.push(t); }, 60)")
        await until("fort.wagon === 1", 25); await g.wait(1500); t = [x for x in await g.ev("clearInterval(window.__ti); metSeb = false; seb.away = true; window.__t") if x.startswith(('Sebastian', 'Agrippa'))]
        check('wagon-01: after the bark, the two approved lines, one after the other, once', t == ['Sebastian: “Wagon. On the road.”', 'Sebastian: “That\'s the Emperor\'s eagle. That\'s one of ours.”', 'Agrippa: “It was. It\'s the one with the powder.”'] and await g.ev("fort.said['wagon-01']") is True, t)
        await unpin()
        await g.ev("FORT.pathOff = true; FORT.path.alarm = false; for(const e of FORT.watch) if(e.w.kind === 'path'){ e.w.mode = 'down'; e.on = false; e.dead = true; e.g.visible = false; }")
        await g.ev("(() => { const p = new THREE.Vector3(-4.3, 0, 0).applyMatrix4(FORT.w.wagon.g.matrixWorld); player.pos.set(p.x, 0, p.z); player.crouch = false; })()"); await g.wait(500)
        await g.ev("if(view !== 'iso') toggleView()"); await g.wait(700); print('    still', await g.shot('l2p-wagon-standing'))
        await g.ev("(() => { const w = FORT.w.wagon, p = new THREE.Vector3(.6, 0, 3.9).applyMatrix4(w.wg.matrixWorld); window.__back = player.pos.clone(); player.pos.set(p.x, 0, p.z); if(view !== 'fp') toggleView(); player.yaw = Math.PI; pitch = .1; })()"); await g.wait(900); print('    still', await g.shot('l2p-wagon-standing-fp'))
        await g.ev("player.pos.copy(window.__back); if(view !== 'iso') toggleView()"); await g.wait(500)
        lab = await g.ev("nearest ? nearest.label() : ''"); await g.ev("nearest && nearest.act()"); await g.wait(400); q = await g.ev("$('ask').style.display === 'block' && $('aTxt').textContent"); await g.ev("pickAsk(0)"); await g.wait(500); q2 = await g.ev("$('ask').style.display === 'block' && $('aTxt').textContent"); await g.ev("pickAsk(1)"); await g.wait(400)
        r = await g.ev("[player.gear.r, player.gear.l, player.gear.own.slice().sort().join(), $('gArm').textContent, nearest ? nearest.label() : '']")
        check('the wagon standing: "Search the wagon" asks about the sword, then the rodela, and is not offered again', lab == 'Search the wagon' and q and q2 and 'rodela' in q2 and r == ['espada', 'buckler', 'buckler,daga,dussack,espada,rodela', 'Espada de pitones', ''], {'prompt':lab, 'asked':[q, q2], 'after':r})
        r = await g.ev("['dussack', 'espada', 'daga'].map(k => { FORT.equip(k); const a = LV.arm(); return [a.dmg, a.quick]; })"); check('the Spanish sword is weaker and quicker than the dussack; the dagger weaker than either and twice as quick', r[0] == [1, 1] and r[1][0] < 1 and r[1][1] > 1 and r[2][0] < r[1][0] and r[2][1] == 2, r)
        times = []
        for k in ('dussack', 'daga'):
            await g.ev(f"FORT.equip('{k}'); player.atkCd = 0; player.atkT = -1"); await g.wait(200); await g.page.keyboard.press('Space'); await g.wait(120); times.append(await g.ev('player.atkCd'))
        check('in play the dagger is ready again in about half the dussack\'s time', times[0] > .3 and times[1] < times[0]*.7, times)
        BOLT = "(() => { const e = FORT.watch.find(e => e.w.id === 'w2'); e.pos.x = player.pos.x; FORT.path.looseAt(e, new THREE.Vector3(player.pos.x, 1.2, player.pos.z)); })()"
        res = []
        for left in ('buckler', 'rodela'):
            await g.ev(f"FORT.equip('{left}'); FORT.equip('dussack'); player.hp = player.maxHp; player.pos.set(VWX+12, 0, -4.5)"); await g.page.keyboard.down('KeyQ'); await g.wait(1200); await g.ev(BOLT); await g.wait(1500); await g.page.keyboard.up('KeyQ'); res.append(await g.ev('player.maxHp - player.hp'))
        check('a guard held a second and more: the buckler does not stop a bolt, the rodela does', res[0] > 0 and res[1] == 0, res)
        await g.ev("if(view !== 'fp') toggleView(); FORT.equip('espada'); player.drawT = 99; pitch = 0"); await g.page.keyboard.down('KeyQ'); await g.wait(900); print('    still', await g.shot('l2g-fp-espada-rodela')); await g.page.keyboard.up('KeyQ')
        await g.page.keyboard.press('Tab'); await g.wait(400); print('    still', await g.shot('l2g-sheet')); b = await g.ev("[...document.querySelectorAll('#sheetG [data-gear]')].map(b => b.dataset.gear)")
        check('the sheet offers what it should: no dropping the dussack or anything in a hand', sorted(b) == ['away', 'drop:daga', 'equip:buckler', 'equip:daga', 'equip:dussack'], b)
        await g.page.click('[data-gear="drop:daga"]'); await g.wait(150); a = await g.ev("player.gear.own.includes('daga')"); await g.page.click('[data-gear="drop:daga"]'); await g.wait(150); c = await g.ev("player.gear.own.includes('daga')")
        await g.page.click('[data-gear="away"]'); await g.wait(150); r = await g.ev("player.gear.l"); await g.page.keyboard.press('Tab'); check('dropping asks twice; "Put away" empties the left hand', a and not c and r is None, [a, c, r])
        check('no errors on the page', not g.errors, g.errors[:5])
    print('PASS' if ok else 'FAILED'); return ok

run(main)
