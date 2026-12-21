/* ---- Level 2, Act I, stage C2: the watch. Three sentries on the wall (B2) and six guards inside the fort (B4)
   Each has a view and a hearing. States: unaware, suspicious (goes to look), alerted. Light matters: a man whose lamp is out sees a shorter way.
   Noise matters: running, and the water let into the ditch (fort.loud, from C4).
   On the wall a sentry cannot reach Agrippa: if one sees him fully the night starts again at the east end of the path (Matt, 15 Dec).
   Inside, an alerted guard fights, as Level 1's men do, and calls the others near him.
   From behind an unaware guard (or over a sleeping one) E stuns him and a strike kills him, for every player (brief 9.1). The ambush learned in Cologne plays no part here.
   Only these six can die in the act, and only that way. fort.kills and fort.stuns count those.
   The sentries' lamps (8.2): a lantern on a short pole held out over the parapet, its pool on the wall face and the ground below, which is where he can see.
   A lamp shot out: he stops, swears (a sound, still to come from Matt), and goes to relight it at the corner brazier, off his beat.
   FORT.watchOff (development) stands the whole watch down. */
{ const L2 = LEVEL.key === 'valencia', V3 = THREE.Vector3, W = FORT.w, I = FORT.i, wv = new V3();
  // sounds Matt will supply: a file name for each, played when set
  FORT.SOUNDS = { swear:null, glass:null };
  FORT.sfx = k => { const f = FORT.SOUNDS[k]; if(f){ try { const a = new Audio(f); a.volume = .8; a.play().catch(() => {}); } catch(e){} } };
  const glassOn = glow(0xffd9a0), glassOff = L(0x2a2620);
  const yawTo = (dx, dz) => Math.atan2(dx, dz), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const cols = {};    // colliders of each place, gathered once, for sight lines
  const colsOf = k => cols[k] || (cols[k] = colliders.filter(c => { const b = places[k].bounds; return c.x1 > b[0]-2 && c.x0 < b[1]+2 && c.z1 > b[2]-2 && c.z0 < b[3]+2; }));

  // ---- the men. A man's watch state lives on e.w, all plain values, so the save carries it
  const watch = [];
  const lantern = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); box(.06,.05,.06,M.iron,0,.16,0,g,false); const gl = box(.17,.24,.17,glassOn,0,0,0,g,false); box(.21,.03,.21,M.iron,0,-.13,0,g,false);
    const lt = new THREE.PointLight(0xffc890, 0, 7, 2); g.add(lt); return { g, gl, lt }; };
  // inside: X-relative spots. A beat loops (loop) or goes back and forth. Dice men sit at the table's stools; sleepers lie on cots 1 and 2
  const X = VFX, IN = [
    { id:'b1', kind:'beat', path:[[-2,0],[4.4,0],[4.4,-2.6],[-2,-2.6]], loop:true, sp:1.3, coat:0x4a4436 },
    { id:'b2', kind:'beat', path:[[6.9,-3.2],[6.9,2.05],[10.6,2.05]], loop:false, sp:1.15, coat:0x3d4a3a },
    { id:'d1', kind:'dice', at:[8.6,2.75], yaw:0, coat:0x5a4030 },
    { id:'d2', kind:'dice', at:[9.4,4.45], yaw:Math.PI, coat:0x46403a },
    { id:'s1', kind:'sleep', cot:1, coat:0x4a3a2c },
    { id:'s2', kind:'sleep', cot:2, coat:0x3a3f36 } ];
  // the wall: three sentries on fixed beats along the walk, each tellable from the others by his pace and the height of his lamp
  const WX = VWX, WALL = [
    { id:'w1', kind:'sentry', xs:[-32,-13], sp:1.2, pole:1.2, coat:0x4a3a2c, bob:.05 },
    { id:'w2', kind:'sentry', xs:[-16,6], sp:1.55, pole:1.75, coat:0x3a3f36, bob:.03 },
    { id:'w3', kind:'sentry', xs:[4,25], sp:1.9, pole:2.4, coat:0x5a4a38, bob:.02 } ];
  if(L2){
    for(const o of IN){ const at = o.kind === 'beat' ? o.path[0] : o.kind === 'dice' ? o.at : [I.cots[o.cot].x - X, I.cots[o.cot].z];
      const e = spawnMan(X+at[0], at[1], { place:'fortInside', weapon:'sword', hp:46, dmg:9, coat:o.coat });
      e.g.visible = true; e.g.traverse(m => { m.matrixAutoUpdate = true; }); e.spec = o; e.on = false;
      e.w = { id:o.id, kind:o.kind, mode:'post', sus:0, lit:o.kind === 'beat', i:0, dir:1, wait:0, t:0, lkx:0, lkz:0, heard:false, killed:false, gi:0, route:'' };
      if(o.kind === 'beat'){ e.lamp = lantern(e.parts.arm1, 0, -.72, .12); e.lamp.lt.intensity = 3; }
      watch.push(e); }
    for(const o of WALL){ const e = spawnMan(WX+o.xs[0], W.walkZ, { place:'fortWall', weapon:'none', coat:o.coat });
      e.pos.y = W.walkY; e.g.visible = true; e.g.traverse(m => { m.matrixAutoUpdate = true; }); e.spec = o; e.on = false;
      e.w = { id:o.id, kind:'sentry', mode:'post', sus:0, lit:true, i:1, dir:1, wait:0, t:0, lkx:0, lkz:0, heard:false, killed:false, gi:0, route:'' };
      // the lantern on its pole, held out over the parapet; drawn and placed each frame
      const rt = places.fortWall.group; e.lamp = lantern(rt, 0, 0, 0); e.lamp.g.scale.setScalar(1.6); e.lamp.lt.intensity = 60; e.lamp.lt.distance = 18; e.lamp.lt.decay = 1.6;
      e.pole = cyl(.025,.025,1,M.wood,0,0,0,rt,5); e.pole.castShadow = false;
      e.pool = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color:0xffd9a0, transparent:true, opacity:.08, depthWrite:false }));
      e.pool.rotation.x = -Math.PI/2; e.pool.position.y = .03; rt.add(e.pool); noHatch.push(e.pool);
      watch.push(e); }
  }
  FORT.watch = watch;
  // the cots give way to a man crouched, and the boarding under the stair is there only for a man on the floor: read live, so a collision never acts on last frame's posture
  if(I.cotCols) for(const c of I.cotCols) Object.defineProperty(c, 'off', { get:() => !!player.crouch || (player.pos.x > c.x0 && player.pos.x < c.x1 && player.pos.z > c.z0 && player.pos.z < c.z1), set(){}, configurable:true });   // nor does one push out a man already under it: he stays crouched (below)
  if(I.underStair) Object.defineProperty(I.underStair, 'off', { get:() => player.pos.y > 1.2, set(){}, configurable:true });
  const lampAt = e => e.lamp.gl.getWorldPosition(e.lampW || (e.lampW = new V3()));
  // a lamp is a target: shot out, the light goes, and its man goes to relight it
  for(const e of watch) if(e.lamp){ const T = { place:e.w.kind === 'sentry' ? 'fortWall' : 'fortInside', live:() => e.w.lit && !e.dead && !FORT.watchOff, hit:(a, b, d, len) => FORT.hitSphere(lampAt(e), e.w.kind === 'sentry' ? .22 : .16)(a, b, d, len), act(){ lampOut(e); } }; FORT.targets.push(T); }
  function lampOut(e){ const w = e.w; w.lit = false; e.lamp.gl.material = glassOff; e.lamp.lt.intensity = 0; FORT.sfx('glass');
    if(w.mode === 'post' || w.mode === 'back'){ w.mode = 'dark'; w.t = 0; } }
  function lampOn(e){ e.w.lit = true; e.lamp.gl.material = glassOn; e.lamp.lt.intensity = e.w.kind === 'sentry' ? 60 : 3; }

  // where a man walks when he is off his beat: to the brazier (or hearth), and back to the nearest point of his beat
  const routes = new Map();
  function routeTo(e, why){ const w = e.w, p = e.pos; let pts;
    if(w.kind === 'sentry') pts = why === 'relight' ? [[W.brazier.x, W.walkZ]] : [[WX + clamp(p.x - WX, e.spec.xs[0], e.spec.xs[1]), W.walkZ]];
    else { const lx = p.x - X, H = I.hearth, toHearth = lx < 6 ? [[5,2.6],[7,2.5],[H.x-X,H.z]] : p.z < .5 ? [[6.9,-.4],[6.9,2.2],[H.x-X,H.z]] : [[H.x-X,H.z]];
      if(why === 'relight') pts = toHearth.map(q => [X+q[0], q[1]]);
      else { const s = e.spec.kind === 'beat' ? e.spec.path[w.i] : e.spec.at || [I.cots[e.spec.cot].x - X, I.cots[e.spec.cot].z]; const back = (lx < 6 ? [] : s[0] < 6 ? [[7,2.5],[5,2.6]] : s[1] < .5 && p.z > .5 ? [[6.9,2.2],[6.9,-.4]] : []); pts = [...back, s].map(q => [X+q[0], q[1]]); } }
    routes.set(e, pts); w.gi = 0; w.route = why; }
  // walk toward a point; true when there
  function stepTo(e, tx, tz, sp, dt){ const p = e.pos, dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz); if(d < .12) return true;
    const k = Math.min(d, sp*dt)/d; p.x += dx*k; p.z += dz*k; if(e.w.kind !== 'sentry') resolve(p, .35); turn(e, yawTo(dx, dz), dt*6); e.w.walk = (e.w.walk || 0) + dt*sp*5; return false; }
  function turn(e, y, k){ e.yaw += wrap(y - e.yaw)*Math.min(1, k); }
  function walkRoute(e, sp, dt){ const pts = routes.get(e) || (routeTo(e, e.w.route || 'back'), routes.get(e)); const q = pts[Math.min(e.w.gi, pts.length-1)]; if(stepTo(e, q[0], q[1], sp, dt)){ e.w.gi++; if(e.w.gi >= pts.length) return true; } return false; }

  // ---- sight and hearing. Returns how fast this man's suspicion rises this frame (0: he has nothing)
  const hideRect = () => { if(place.key !== 'fortInside' || !player.crouch) return false; for(const c of I.cots) if(Math.abs(player.pos.x - c.x) < .95 && Math.abs(player.pos.z - c.z) < .4) return true; return false; };
  function senseIn(e){ const w = e.w, p = e.pos, vx = player.pos.x - p.x, vz = player.pos.z - p.z, vd = Math.hypot(vx, vz);
    const run = player.run && player.walk !== 0;
    if(w.kind === 'sleep'){ if(run && vd < 3.5){ w.heard = true; return .6; } return 0; }
    let R = w.kind === 'dice' ? 5.5 : w.lit ? 7 : 4; if(player.crouch) R *= .53; if(w.mode === 'sus') R *= 1.25;
    if(hideRect() && vd > 1.2) R = 0;
    const da = Math.abs(wrap(yawTo(vx, vz) - e.yaw)), sees = vd < R && da < .96 && !segBlocked(p.x, p.z, player.pos.x, player.pos.z, colsOf('fortInside'));
    const hears = run && vd < 5.5;
    if(sees){ w.lkx = player.pos.x; w.lkz = player.pos.z; w.heard = false; return (player.crouch ? .75 : 1.7)*(1.5 - vd/Math.max(R, .1)); }
    if(hears){ w.lkx = player.pos.x; w.lkz = player.pos.z; w.heard = true; return 1.1; }
    return 0; }
  const poolR = e => (e.w.lit ? 4.2 : 1.6)*(e.w.mode === 'sus' ? 1.25 : 1)*(fort.loud ? 1.15 : 1);
  function senseWall(e){ const w = e.w, px = e.pool.position.x, pz = e.pool.position.z, d = Math.hypot(player.pos.x - px, player.pos.z - pz), R = poolR(e)*(player.crouch ? .78 : 1);
    if(d < R){ w.lkx = player.pos.x; return (player.crouch ? .6 : 1.5)*(1.3 - d/R); }
    if(player.run && player.walk !== 0 && Math.abs(player.pos.x - e.pos.x) < (fort.loud ? 12 : 9) && player.pos.z < -1){ w.lkx = player.pos.x; return .9; }
    return 0; }

  // ---- what each man does with what he has
  function alert(e, why){ const w = e.w; if(e.dead || w.mode === 'alert' || w.kind === 'sentry') return;
    if(w.kind === 'sleep' || w.kind === 'dice'){ e.g.rotation.set(0, e.yaw, 0); e.g.position.y = 0; if(w.kind === 'sleep'){ const c = I.cots[e.spec.cot]; e.pos.set(c.x, 0, c.z + (e.spec.cot < 2 ? .8 : -.8)); } }
    w.mode = 'alert'; w.sus = 1; e.on = true; e.state = 'chase'; e.cd = .5 + Math.random()*.5; e.g.rotation.x = 0;
    // he calls out: those near him come
    if(why !== 'called') setTimeout(() => { for(const o of watch) if(o !== e && !o.dead && o.w.kind !== 'sentry' && o.pos.distanceTo(e.pos) < 9) alert(o, 'called'); }, 500); }
  function caught(){ if(trans.on) return; toast('Seen from the wall.', 2600); for(const e of watch) if(e.w.kind === 'sentry') resetSentry(e); const c = FORT.checkpoints.wall; travel(c.place, c.x, c.z, c.yaw); }
  function resetSentry(e){ const w = e.w; w.mode = 'post'; w.sus = 0; w.i = 1; w.dir = 1; w.wait = 0; e.pos.set(WX + e.spec.xs[0], W.walkY, W.walkZ); if(!w.lit) lampOn(e); routes.delete(e); }
  // the stun and the kill: from behind a guard who has not seen him, or over one asleep
  const behind = e => { const w = e.w; if(e.dead || w.kind === 'sentry' || w.mode === 'alert') return false; const vx = player.pos.x - e.pos.x, vz = player.pos.z - e.pos.z, d = Math.hypot(vx, vz);
    if(d > 1.6 || Math.abs(player.pos.y - e.pos.y) > .8) return false; return w.kind === 'sleep' || Math.cos(wrap(yawTo(vx, vz) - e.yaw)) < -.3; };
  function takeDown(e, kill){ const w = e.w; fort[kill ? 'kills' : 'stuns']++; w.killed = kill; w.mode = 'down'; manOut(e, 'down'); e.on = false;
    if(w.kind === 'sleep'){ e.state = 'gone'; } else { e.g.rotation.set(0, e.yaw, 0); }
    if(kill) stain(e); else toast('He is down, and breathing.', 2000); }
  // under a man killed, a dark patch on the floor; no more than that
  function stain(e){ if(e.stain) return; const s = e.stain = new THREE.Mesh(new THREE.CircleGeometry(.55, 16), new THREE.MeshBasicMaterial({ color:0x2a0c08, transparent:true, opacity:.75, depthWrite:false }));
    s.rotation.x = -Math.PI/2; s.position.set(e.pos.x + (e.w.kind === 'sleep' ? -.5 : 0), .015, e.pos.z); places.fortInside.group.add(s); }
  for(const e of watch) if(e.w.kind !== 'sentry') interactables.push({ place:'fortInside', pos:e.pos, r:1.6, on:() => !FORT.watchOff && behind(e), label:() => 'Stun him', act(){ takeDown(e, false); } });
  // a strike: from behind an unaware guard it kills; from anywhere else it is a blow, and the guard turns to fight
  const prevAtk = LV.atk;
  LV.atk = () => { if(prevAtk && prevAtk()) return true; if(!L2 || FORT.watchOff || place.key !== 'fortInside' || !player.sword || player.atkCd > 0 || player.guard) return false;
    const f = fwd(); let best = null, bd = 9;
    for(const e of watch){ if(e.dead || e.w.kind === 'sentry') continue; const vx = e.pos.x - player.pos.x, vz = e.pos.z - player.pos.z, d = Math.hypot(vx, vz); if(d > 2.4 || (d > .9 && (vx*f.x + vz*f.z)/d < .3)) continue;
      if(d < bd){ bd = d; best = e; } }
    if(!best) return false;
    if(behind(best)){ player.swing = 0; player.swingAt = performance.now()/1000; player.atkT = 0; player.atkCd = .46; player.hit = true; setTimeout(() => { if(!best.dead) takeDown(best, true); }, 140); return true; }
    if(best.w.mode !== 'alert') alert(best); return false; };
  // a bolt does what a blow does to a guard; a sentry struck cries out
  for(const e of watch) e.onBolt = (pt, d) => { if(e.w.kind === 'sentry') return caught(); if(e.w.mode !== 'alert') alert(e); hurtMan(e, 30 + player.level*4, d.setY(0).normalize()); };

  // ---- each frame
  let show = '';
  LV.tick.push(dt => {
    if(!L2) return; const off = !!FORT.watchOff;
    for(const e of watch) e.g.visible = !off && !(e.state === 'gone' && e.w.kind !== 'sleep');
    for(const e of watch) if(e.pool) e.pool.visible = !off;
    if(place.key === 'fortInside' && !player.crouch){ for(const c of I.cots) if(Math.abs(player.pos.x - c.x) < .95 && Math.abs(player.pos.z - c.z) < .4) player.crouch = true; }   // he cannot stand up under a cot
    // what a save brought back: the lamps as they were, and the dead marked
    for(const e of watch){ if(e.lamp && (e.lamp.gl.material === glassOn) !== e.w.lit) e.w.lit ? lampOn(e) : (e.lamp.gl.material = glassOff, e.lamp.lt.intensity = 0); if(e.w.killed) stain(e); }
    const here = place.key === 'fortWall' ? 'fortWall' : place.key === 'fortInside' ? 'fortInside' : null;
    if(off || !here || dlg.lines || trans.on || Death.on){ if(show){ $('seen').style.display = 'none'; show = ''; } return; }
    $('seen').style.display = 'block'; show = here;   // Level 1's scenes hide the meter each frame in places without its sentries
    if(here === 'fortInside' && !fort.ambushTip && FORT.clock > 2){ fort.ambushTip = true; Guide.prompt('takedown', 6); }   // once, to every profile (9.2)
    let top = 0, seeing = false, heard = false;
    for(const e of watch){ const w = e.w, s = e.spec; if(e.dead || (w.kind === 'sentry') !== (here === 'fortWall')) continue;
      if(w.mode === 'alert'){ top = 1; continue; }
      // the lamp: a sentry's on its pole out over the parapet; it swings a little with his walk
      if(w.kind === 'sentry'){ const ox = Math.sin(e.yaw)*.25, sw = Math.sin((w.walk || 0)*1.3)*.08;
        e.lamp.g.position.set(e.pos.x + ox + sw, W.walkY + .95 + s.pole*.75, W.walkZ + 1.55); e.lamp.g.rotation.z = sw*1.5;
        const a = wv.set(e.pos.x + ox*.5, W.walkY + 1.05, W.walkZ + .25), b = e.lamp.g.position, mid = a.clone().add(b).multiplyScalar(.5);
        e.pole.position.copy(mid); e.pole.scale.y = a.distanceTo(b); e.pole.quaternion.setFromUnitVectors(new V3(0,1,0), b.clone().sub(a).normalize());
        const lead = w.mode === 'sus' ? clamp(w.lkx - e.pos.x, -3, 3) : 0; e.pool.position.set(e.lamp.g.position.x + lead, .03, -4.9); e.pool.scale.setScalar(poolR(e)); }
      const rate = w.mode === 'down' ? 0 : w.kind === 'sentry' ? senseWall(e) : senseIn(e);
      if(rate > 0){ w.sus += rate*dt; if(w.heard) heard = true; else seeing = true; } else w.sus = Math.max(0, w.sus - dt*(w.mode === 'sus' ? .2 : .35));
      if(w.sus >= 1){ if(w.kind === 'sentry') return caught(); alert(e); top = 1; continue; }
      if(w.sus > .45 && (w.mode === 'post' || w.mode === 'back') && w.kind !== 'sleep'){ w.mode = 'sus'; w.t = 0; }
      top = Math.max(top, w.sus);
      if(e.pool){ e.pool.material.color.setHex(rate > 0 && !w.heard ? 0xff6a40 : 0xffd9a0); e.pool.material.opacity = w.lit ? (rate > 0 ? .22 : .13) : .05; }
      // movement
      let moving = false;
      if(w.mode === 'sus'){ w.t += dt; const tx = w.lkx, tz = w.kind === 'sentry' ? e.pos.z : w.lkz;
        if(w.kind === 'beat' && !w.heard && Math.hypot(tx - e.pos.x, tz - e.pos.z) > 1.4 && w.t < 6){ stepTo(e, tx, tz, 1.1, dt); moving = true; }
        else turn(e, w.kind === 'sentry' ? Math.PI*.5*Math.sign(tx - e.pos.x || 1) : yawTo(tx - e.pos.x, tz - e.pos.z) + Math.sin(w.t*1.4)*.7, dt*3);
        if(w.t > 4 && w.sus < .2){ if(w.kind === 'beat' || w.kind === 'sentry'){ routeTo(e, 'back'); w.mode = 'back'; } else w.mode = 'post'; } }
      else if(w.mode === 'dark'){ w.t += dt; if(w.t > 2.5){ routeTo(e, 'relight'); w.mode = 'relight'; } }
      else if(w.mode === 'relight'){ moving = !walkRoute(e, s.sp, dt); if(!moving){ w.mode = 'lighting'; w.t = 0; } }
      else if(w.mode === 'lighting'){ w.t += dt; if(w.t > 4){ lampOn(e); routeTo(e, 'back'); w.mode = 'back'; } }
      else if(w.mode === 'back'){ moving = !walkRoute(e, s.sp, dt); if(!moving){ w.mode = 'post'; w.wait = 1; } }
      else if(w.mode === 'post'){
        if(w.kind === 'beat' || w.kind === 'sentry'){ if(w.wait > 0){ w.wait -= dt; turn(e, e.yaw + Math.sin(FORT.clock*1.7 + s.sp*9)*.6, dt*1.2); }
          else { const pts = w.kind === 'sentry' ? s.xs.map(x => [WX + x, W.walkZ]) : s.path.map(q => [X + q[0], q[1]]), q = pts[w.i];
            if(stepTo(e, q[0], q[1], s.sp, dt)){ if(s.loop) w.i = (w.i + 1) % pts.length; else { if(w.i + w.dir < 0 || w.i + w.dir >= pts.length) w.dir = -w.dir; w.i += w.dir; } w.wait = w.kind === 'sentry' ? 2 + (w.i % 2) : .9 + (w.i % 2)*.9; } else moving = true; } }
        else if(w.kind === 'dice'){ e.yaw = s.yaw + Math.sin(FORT.clock*.6 + (s.id === 'd1' ? 0 : 2))*.5; } }
      // pose
      const A = e.parts, sw = moving ? Math.sin(w.walk || 0)*.6 : 0; e.g.rotation.y = e.yaw;
      if(w.kind === 'sleep'){ const c = I.cots[s.cot]; if(fort.loud && s.id === 's1'){ e.pos.set(c.x, 0, c.z + .8); e.g.rotation.set(0, e.yaw, 0); } else { e.pos.set(c.x + .85, .62, c.z); e.g.rotation.set(-Math.PI/2, 0, Math.PI/2); } }
      else if(w.kind === 'dice'){ e.pos.y = -.32; A.leg1.rotation.x = A['leg-1'].rotation.x = -1.45; A.arm1.rotation.x = -.9 + Math.max(0, Math.sin(FORT.clock*2.3 + s.yaw))*.4; A['arm-1'].rotation.x = -.6; }
      else { A.leg1.rotation.x = sw; A['leg-1'].rotation.x = -sw; if(w.kind === 'sentry') e.pos.y = W.walkY + Math.abs(Math.sin(w.walk || 0))*s.bob; if(w.kind === 'beat') A.arm1.rotation.x = -.5; }
    }
    // a sleeper the loud water woke is up, and watching: he counts as an idle man by his cot
    for(const e of watch) if(e.w.kind === 'sleep' && fort.loud && e.spec.id === 's1' && !e.dead && e.w.mode !== 'alert'){ e.w.kind = 'idle'; e.spec = Object.assign({}, e.spec, { kind:'idle', at:[I.cots[1].x - X, I.cots[1].z + .8], yaw:Math.PI }); }
    $('seenB').style.width = Math.min(100, top*100) + '%'; $('seenT').textContent = top <= 0 ? (player.crouch ? 'Unseen · crouched' : 'Unseen') : seeing || top >= 1 ? 'A lantern turns your way' : 'They are listening';
  });
}
