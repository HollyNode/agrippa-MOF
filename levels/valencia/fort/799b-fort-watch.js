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
  FORT.SOUNDS = { swear:null, glass:null, sluiceQuiet:null, sluiceLoud:null, windlass:null,
    // under the wall (brief L2-03, section 8): a sentry's call before he shoots; a bolt striking wood; a bolt passing; leaves and a branch falling; the bell; hooves and wheels; the tilt catching; horses bolting; men shouting as they run
    sentryCall:null, boltWood:null, boltPass:null, leaves:null, bell:null, wagon:null, tiltFire:null, horses:null, shouts:null, blast:null, boxBreak:null };   // the last three loop (8.3)
  FORT.sfx = k => { const f = FORT.SOUNDS[k]; if(f){ try { const a = new Audio(f); a.volume = .8; a.play().catch(() => {}); } catch(e){} } };
  const glassOn = glow(0xffd9a0), glassOff = L(0x2a2620);
  const yawTo = (dx, dz) => Math.atan2(dx, dz), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const colsOf = k => places[k].cols;

  // ---- the men. A man's watch state lives on e.w, all plain values, so the save carries it
  const watch = [];
  const lantern = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); box(.06,.05,.06,M.iron,0,.16,0,g,false); const gl = box(.17,.24,.17,glassOn,0,0,0,g,false); box(.21,.03,.21,M.iron,0,-.13,0,g,false);
    const lt = new THREE.PointLight(0xffc890, 0, 7, 2); g.add(lt); return { g, gl, lt }; };
  // inside: X-relative spots. A beat loops (loop) or goes back and forth. Dice men sit at the table's stools; sleepers lie on cots 1 and 2
  const X = VFX, IN = [
    { id:'b1', kind:'beat', path:[[-2,-2.6],[-2,2.6],[-10,2.6],[-10,-2.6]], loop:true, sp:1.3, coat:0x4a4436 },                       // the west half
    { id:'b2', kind:'beat', path:[[2.6,-5.2],[2.6,-2.6],[7.4,-2.6],[5.2,-2.6],[5.2,2.6],[2.6,2.6]], loop:false, sp:1.15, coat:0x3d4a3a },   // the east half, with a look into the stores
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
      e.w = { id:o.id, kind:o.kind, mode:'post', sus:0, lit:o.kind === 'beat', i:0, dir:1, wait:0, t:0, lkx:0, lkz:0, heard:false, killed:false, gi:0, route:'', fix:-1 };   // fix: the hanging lamp he has gone to relight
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
  /* ---- under the wall, on the path (brief L2-03): a pair with one lantern between them, and a single man with his own. They are the guards of the fort's inside, out of doors:
     cone, hearing, suspicious, goes to look, alerted, lamp can be shot out. A step harder in a fight than Level 1's men (46 health, 8 a blow, .6 s wind-up): 60, 10, .48.
     Their beats are one of three patterns, chosen when Agrippa first comes onto the strip and kept (fort.pathVar) until the act is begun again. */
  const rz = x => -(2.6 + Math.sin(x*.21)*.9), rd = x => [x, rz(x)];
  const VARS = [
    { pair:{ path:[rd(26), rd(8), rd(-10), rd(-28)], sp:1.25 }, single:{ path:[rd(10), [9,-8.2], [-4.5,-8.6], rd(-5)], loop:true, sp:1.15 } },
    { pair:{ path:[rd(8), rd(-12), rd(-30)], sp:1.2 },          single:{ path:[rd(28), rd(14), [15,-7.6]], sp:1.1 } },
    { pair:{ path:[rd(22), rd(5), [4,-8.5], [-6,-8.8], rd(-8), rd(-26)], sp:1.3 }, single:{ path:[rd(-30), rd(-14)], sp:1 } } ];
  const PA = FORT.path = { alarm:false, unseen:0, sinceSeen:9, cover:null, hidOK:false, lkx:0, lkz:0, saw:false, applied:-2, VARS, onFresh:[] };
  if(L2) for(const o of [{ id:'p1', lamp:true, coat:0x4c4034 }, { id:'p2', follow:'p1', coat:0x3c4238 }, { id:'p3', lamp:true, coat:0x54463a },
      // the six who come on the wagon (799m): aboard, unseen and out of every rule, until it stops and they climb down
      ...[0x4a4238, 0x52483a, 0x40443a, 0x4e4034, 0x46463e, 0x584a3c].map((coat, k) => ({ id:'g' + (k + 1), wagon:true, coat }))]){
    const e = spawnMan(WX + 26, -2.6, { place:'fortWall', weapon:'sword', hp:60, dmg:10, coat:o.coat }); e.wind = .48;
    e.g.visible = true; e.g.traverse(m => { m.matrixAutoUpdate = true; }); e.spec = Object.assign({ kind:'path', path:[[26,-2.6]], sp:1.2 }, o); e.on = false;
    e.w = { id:o.id, kind:'path', mode:o.wagon ? 'aboard' : 'post', sus:0, lit:!!o.lamp, i:1, dir:1, wait:0, t:0, lkx:0, lkz:0, heard:false, killed:false, gi:0, route:'' };
    if(o.lamp){ e.lamp = lantern(e.parts.arm1, 0, -.72, .12); e.lamp.lt.intensity = 6; e.lamp.lt.distance = 10; }
    watch.push(e); }
  const pathMen = watch.filter(e => e.w.kind === 'path'), byId = {}; for(const e of watch) byId[e.w.id] = e;
  FORT.watch = watch;
  // the cots give way to a man crouched, and the boarding under the stair is there only for a man on the floor: read live, so a collision never acts on last frame's posture
  if(I.cotCols) for(const c of I.cotCols) Object.defineProperty(c, 'off', { get:() => !!player.crouch || (player.pos.x > c.x0 && player.pos.x < c.x1 && player.pos.z > c.z0 && player.pos.z < c.z1), set(){}, configurable:true });   // nor does one push out a man already under it: he stays crouched (below)
  if(I.underStair) Object.defineProperty(I.underStair, 'off', { get:() => player.pos.y > 1.2, set(){}, configurable:true });
  const lampAt = e => e.lamp.gl.getWorldPosition(e.lampW || (e.lampW = new V3()));
  // a lamp is a target: shot out, the light goes, and its man goes to relight it
  for(const e of watch) if(e.lamp){ const T = { place:e.place, live:() => e.w.lit && !e.dead && !FORT.watchOff && !(e.w.kind === 'path' && FORT.pathOff), hit:(a, b, d, len) => FORT.hitSphere(lampAt(e), e.w.kind === 'sentry' ? .22 : .16)(a, b, d, len), act(){ lampOut(e); } }; FORT.targets.push(T); }
  function lampOut(e){ const w = e.w; w.lit = false; e.lamp.gl.material = glassOff; e.lamp.lt.intensity = 0; FORT.sfx('glass');
    if(w.mode === 'post' || w.mode === 'back'){ w.mode = 'dark'; w.t = 0; } }
  // a hanging lamp in the undercroft is a target too. A bolt puts it out; a walking guard who sees it go comes to look, and relights it
  I.hang.forEach((h, k) => FORT.targets.push({ place:'fortInside', live:() => fort.lamps[k] && !FORT.watchOff, hit:(a, b, d, len) => FORT.hitSphere(h.at, .2)(a, b, d, len), act(){ fort.lamps[k] = false; FORT.sfx('glass');
    const cols = colsOf('fortInside'), who = watch.filter(e => e.w.kind === 'beat' && !e.dead && (e.w.mode === 'post' || e.w.mode === 'back') && e.w.fix < 0 && e.pos.distanceTo(h.at) < 16 && !segBlocked(e.pos.x, e.pos.z, h.at.x, h.at.z, cols)).sort((a, b) => a.pos.distanceTo(h.at) - b.pos.distanceTo(h.at))[0];
    if(who){ who.w.fix = k; who.w.mode = 'dark'; who.w.t = 0; } } }));
  function lampOn(e){ e.w.lit = true; e.lamp.gl.material = glassOn; e.lamp.lt.intensity = e.w.kind === 'sentry' ? 60 : e.w.kind === 'path' ? 6 : 3; }

  // inside, a man off his beat keeps to the aisles between the piers (brief L2-04): the nearest crossing he can see, along the aisles, to the crossing nearest where he is going
  const NODE = [[-14,-2.6],[-10,-2.6],[-2,-2.6],[5.2,-2.6],[-14,2.6],[-10,2.6],[-2,2.6],[5.2,2.6],[6.9,-2.6],[6.9,2.6],[10.4,2.3]].map(q => [X + q[0], q[1]]), LINK = [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[1,5],[2,6],[3,7],[3,8],[7,9],[8,9],[9,10]];
  function gpath(fx, fz, tx, tz){ const cols = colsOf('fortInside'), near = (x, z) => { let b = 0, bd = 1e9, any = false; NODE.forEach((n, i) => { const d = Math.hypot(n[0] - x, n[1] - z), v = !segBlocked(x, z, n[0], n[1], cols); if((v && !any) || (v === any && d < bd)){ b = i; bd = d; any = v; } }); return b; };
    if(Math.hypot(tx - fx, tz - fz) < 6 && !segBlocked(fx, fz, tx, tz, cols)) return [[tx, tz]];
    const a = near(fx, fz), b = near(tx, tz), from = new Map([[a, -1]]), q = [a]; while(q.length){ const n = q.shift(); if(n === b) break; for(const [u, v] of LINK){ const m = u === n ? v : v === n ? u : -1; if(m >= 0 && !from.has(m)){ from.set(m, n); q.push(m); } } }
    const out = [[tx, tz]]; for(let n = b; n >= 0 && from.has(n); n = from.get(n)) out.unshift(NODE[n]); return out; }
  FORT.gpath = gpath; FORT.inNode = NODE;
  // where a man walks when he is off his beat: to the brazier (or hearth), and back to the nearest point of his beat
  const routes = new Map();
  function routeTo(e, why){ const w = e.w, p = e.pos; let pts;
    if(w.kind === 'path'){ if(why === 'relight'){ let t = W.ptorch[0]; for(const q of W.ptorch) if(Math.abs(q.x - p.x) < Math.abs(t.x - p.x)) t = q; pts = [[t.x, t.z + .9]]; }   // he relights at the nearest torch on the road
      else { const q = e.spec.path[Math.min(w.i, e.spec.path.length - 1)]; pts = [[WX + q[0], q[1]]]; } }
    else if(w.kind === 'sentry') pts = why === 'relight' ? [[W.brazier.x, W.walkZ]] : [[WX + clamp(p.x - WX, e.spec.xs[0], e.spec.xs[1]), W.walkZ]];
    else { const H = I.hearth, t = why === 'relight' ? (w.fix >= 0 ? [I.hang[w.fix].at.x, I.hang[w.fix].at.z + .5] : [H.x, H.z]) : (q => [X + q[0], q[1]])(e.spec.kind === 'beat' ? e.spec.path[w.i] : e.spec.at || [I.cots[e.spec.cot].x - X, I.cots[e.spec.cot].z]);
      pts = gpath(p.x, p.z, t[0], t[1]); }
    routes.set(e, pts); w.gi = 0; w.route = why; }
  // walk toward a point; true when there
  function stepTo(e, tx, tz, sp, dt){ const p = e.pos, dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz); if(d < .12) return true;
    const k = Math.min(d, sp*dt)/d; p.x += dx*k; p.z += dz*k; if(e.w.kind !== 'sentry') resolve(p, .35); turn(e, yawTo(dx, dz), dt*6); e.w.walk = (e.w.walk || 0) + dt*sp*5; return false; }
  function turn(e, y, k){ e.yaw += wrap(y - e.yaw)*Math.min(1, k); }
  function walkRoute(e, sp, dt){ const pts = routes.get(e) || (routeTo(e, e.w.route || 'back'), routes.get(e)); const q = pts[Math.min(e.w.gi, pts.length-1)]; if(stepTo(e, q[0], q[1], sp, dt)){ e.w.gi++; if(e.w.gi >= pts.length) return true; } return false; }

  // ---- sight and hearing. Returns how fast this man's suspicion rises this frame (0: he has nothing)
  const hideRect = () => { if(place.key !== 'fortInside' || !player.crouch) return false; for(const c of I.cots) if(Math.abs(player.pos.x - c.x) < .95 && Math.abs(player.pos.z - c.z) < .4) return true; return false; };
  // the undercroft's hiding places (brief L2-04): crouched in one, and not watched as he went in, he is not seen beyond 1.5 m. The rule of the bushes under the wall (PA.cover, PA.hidOK)
  const inHide = () => player.crouch && I.hides.some(h => player.pos.x > h.x0 && player.pos.x < h.x1 && player.pos.z > h.z0 && player.pos.z < h.z1 && (!h.floor || player.pos.y < 1));
  function senseIn(e){ const w = e.w, p = e.pos, vx = player.pos.x - p.x, vz = player.pos.z - p.z, vd = Math.hypot(vx, vz);
    const run = player.run && player.walk !== 0;
    if(w.kind === 'sleep'){ if(run && vd < 3.5){ w.heard = true; return .6; } return 0; }
    let R = w.kind === 'dice' ? 5.5 : w.lit ? 7 : 4; if(player.crouch) R *= .53; if(w.mode === 'sus') R *= 1.25;
    if(hideRect() && vd > 1.2) R = 0; if(PA.cover && PA.hidOK) R = Math.min(R, 1.5);
    const da = Math.abs(wrap(yawTo(vx, vz) - e.yaw)), sees = vd < R && da < .96 && !segBlocked(p.x, p.z, player.pos.x, player.pos.z, colsOf('fortInside'));
    const hears = run && vd < 5.5;
    if(sees){ PA.saw = true; w.lkx = player.pos.x; w.lkz = player.pos.z; w.heard = false; return (player.crouch ? .75 : 1.7)*(1.5 - vd/Math.max(R, .1)); }
    if(hears){ w.lkx = player.pos.x; w.lkz = player.pos.z; w.heard = true; return 1.1; }
    return 0; }
  const poolR = e => (e.w.lit ? 4.2 : 1.6)*(e.w.mode === 'sus' ? 1.25 : 1)*(fort.loud ? 1.15 : 1);
  function senseWall(e){ if(PA.cover && PA.hidOK) return 0;   // crouched in a bush, or in the shed: not seen from the wall at all
    for(const t of W.ptorch) if(Math.hypot(player.pos.x - t.x, player.pos.z - t.z) < t.r*(player.crouch ? .8 : 1) && Math.abs(player.pos.x - e.pos.x) < 25){ e.w.lkx = player.pos.x; PA.saw = true; return player.crouch ? .5 : 1.2; }   // a man in a torch's pool is as plain as in a lamp's
    const w = e.w, px = e.pool.position.x, pz = e.pool.position.z, d = Math.hypot(player.pos.x - px, player.pos.z - pz), R = poolR(e)*(player.crouch ? .78 : 1);
    if(d < R){ w.lkx = player.pos.x; PA.saw = true; return (player.crouch ? .6 : 1.5)*(1.3 - d/R); }
    if(player.run && player.walk !== 0 && Math.abs(player.pos.x - e.pos.x) < (fort.loud ? 12 : 9) && (player.pos.z - W.walkZ)*W.out < 7.4){ w.lkx = player.pos.x; return .9; }   // on the wall's side of the path
    return 0; }

  // ---- on the path. Light: a torch's pool or a sentry's. Cover: crouched in a bush he is not seen beyond 1.5 m; in the shed, not at all. Neither hides a man who was being watched as he went in:
  //      he must first be out of every eye for a moment (PA.hidOK). hot: a man who is hunting him looks harder and wider
  const inPool = () => { if(XB.loaded && XB.lit > 0) return true; if(PA.fireLit && PA.fireLit()) return true;   // a burning bolt in his hands gives him away like a lantern; so does the wagon's fire near him
    for(const t of W.ptorch) if(Math.hypot(player.pos.x - t.x, player.pos.z - t.z) < t.r) return true;
    for(const e of watch) if(e.pool && e.w.lit && !e.dead && Math.hypot(player.pos.x - e.pool.position.x, player.pos.z - e.pool.position.z) < poolR(e)) return true; return false; };
  function seesPath(e, hot){ const w = e.w, p = e.pos, vx = player.pos.x - p.x, vz = player.pos.z - p.z, vd = Math.hypot(vx, vz), L = e.spec.follow && byId[e.spec.follow];
    const lit = w.lit || (L && !L.dead && L.w.lit && L.pos.distanceTo(p) < 3);
    let R = hot ? (lit ? 16 : 11) : (lit ? 9 : 5.5); if(inPool()) R = Math.max(R, 18); else if(player.crouch) R *= hot ? .7 : .53; if(!hot && w.mode === 'sus') R *= 1.25;
    if(PA.cover && PA.hidOK) R = PA.cover === 'shed' ? 0 : 1.5;
    const da = Math.abs(wrap(yawTo(vx, vz) - e.yaw)); if(!(vd < R && (da < (hot ? 1.5 : .96) || hot && vd < 1.5)) || segBlocked(p.x, p.z, player.pos.x, player.pos.z, colsOf('fortWall'))) return false;
    PA.lkx = player.pos.x; PA.lkz = player.pos.z; PA.saw = true; return true; }
  function sensePath(e){ const w = e.w, vd = Math.hypot(player.pos.x - e.pos.x, player.pos.z - e.pos.z);
    if(seesPath(e, false)){ w.lkx = player.pos.x; w.lkz = player.pos.z; w.heard = false; return (player.crouch && !inPool() ? .75 : 1.7)*clamp(1.5 - vd/11, .4, 1.5); }
    if(player.run && player.walk !== 0 && vd < 7){ w.lkx = player.pos.x; w.lkz = player.pos.z; w.heard = true; return 1.1; } return 0; }
  // the alarm: up when a path guard is alerted or a sentry is sure of him. The other patrol comes to where he was last seen. It is not the night begun again (the old rule is gone).
  // Hidden from every eye for four seconds, they lose him (Matt, 25 Dec): the hunters look about where they last had him and go back to their beats, and he is a man unseen again
  function alarmUp(){ if(PA.alarm) return; PA.alarm = true; PA.unseen = 0; PA.lkx = player.pos.x; PA.lkz = player.pos.z;
    for(const e of pathMen) if(!e.dead && e.w.mode !== 'alert' && e.w.mode !== 'down' && e.w.mode !== 'aboard'){ e.w.mode = 'hunt'; e.w.t = 0; e.w.sus = 1; }
    for(const e of watch) if(e.w.kind === 'sentry'){ e.w.sus = 1; e.w.lkx = player.pos.x; } }
  function lose(){ PA.alarm = false; PA.unseen = 0;
    for(const e of pathMen) if(!e.dead && (e.w.mode === 'alert' || e.w.mode === 'hunt')){ e.on = false; e.state = 'wait'; e.bar.style.display = 'none'; e.g.rotation.x = 0; const w = e.w; w.mode = 'sus'; w.sus = .5; w.t = 0; w.lkx = PA.lkx; w.lkz = PA.lkz; w.heard = false; }
    for(const e of watch) if(e.w.kind === 'sentry') e.w.sus = Math.min(e.w.sus, .4); }
  // the patterns: which beats the three walk. fresh puts every man on the strip back where the night found him (a new telling, or a check)
  function applyVar(v, fresh){ const V = VARS[v]; PA.applied = v;
    for(const e of pathMen){ const o = e.spec.wagon ? { path:e.spec.post || [[0, -2.6]], sp:1.3 } : e.spec.id === 'p3' ? V.single : V.pair; e.spec.path = o.path; e.spec.loop = !!o.loop; e.spec.sp = o.sp;
      if(fresh){ const w = e.w, q = o.path[0]; e.pos.set(WX + q[0] + (e.spec.follow ? 1.2 : 0), 0, q[1]); e.yaw = -Math.PI/2; e.g.rotation.set(0, e.yaw, 0); e.g.position.y = 0; e.g.visible = true; e.dead = false; e.hp = e.maxHp; e.on = false; e.state = 'wait'; e.kb.set(0, 0, 0); e.bar.style.display = 'none';
        Object.assign(w, { mode:'post', sus:0, i:1, dir:1, wait:0, t:0, heard:false, killed:false, gi:0, route:'' }); if(e.spec.wagon) w.mode = 'aboard'; routes.delete(e); if(e.lamp && !w.lit) lampOn(e); if(e.stain){ e.stain.parent.remove(e.stain); e.stain = null; } } }
    if(fresh){ PA.alarm = false; PA.unseen = 0; PA.hidOK = false; for(const e of watch) if(e.w.kind === 'sentry') resetSentry(e); for(const f of PA.onFresh) f(); } }
  /* who can die on the path (brief L2-03, section 6; Matt, 25 Dec: "a hard kill is a hard kill"). A man whose health is ended
       by an ordinary cut is knocked out where he falls, or runs wounded for the west end: half and half;
       by a hard blow dies: a cut landed while he is staggered from a turned blow, the ambush strike carried in from Cologne, a crossbow bolt.
     Sebastian's blows never kill. Deaths count in fort.pathKills; the knocked out in fort.stuns; the fled in nothing. The guards inside the fort keep their own rule (only the strike from behind kills). */
  PA.rand = Math.random; PA.westEnd = () => new V3(WX - 46, 0, rz(-46));
  LV.fell = (e, hard, ally) => { if(!L2 || !e.w || e.w.kind !== 'path') return false; const w = e.w; w.mode = 'down'; e.on = false;
    if(hard && !ally){ fort.pathKills++; w.killed = true; manOut(e, 'down'); stain(e); }
    else if(PA.rand() < .5){ fort.stuns++; manOut(e, 'down'); toast('He is down, and breathing.', 2000); }
    else { e.exit = PA.westEnd(); manOut(e, 'flee'); }
    return true; };
  // Sebastian keeps no health bar, as in Level 1; here his blows are half of Agrippa's cut (Matt, 25 Dec). Level 1's are as they were
  LV.ally = d => L2 ? (13 + player.level*4)*.5 : d;
  // fort-10 (Bernat's "Your word, German.") is for the man who killed nobody: not inside, and not on the path. For whoever wires that conversation
  FORT.wordKept = () => fort.kills === 0 && fort.pathKills === 0;
  Object.assign(PA, { inPool, alarmUp, lampOut });
  FORT.pathSet = v => { fort.pathVar = v; applyVar(v, true); };
  LV.hold = () => L2 && PA.alarm;   // nothing is kept while the alarm is up: a death goes back to before it

  // ---- what each man does with what he has
  function alert(e, why){ const w = e.w; if(e.dead || w.mode === 'alert' || w.kind === 'sentry') return;
    if(w.kind === 'sleep' || w.kind === 'dice'){ e.g.rotation.set(0, e.yaw, 0); e.g.position.y = 0; if(w.kind === 'sleep'){ const c = I.cots[e.spec.cot]; e.pos.set(c.x, 0, c.z + (e.spec.cot < 2 ? .8 : -.8)); } }
    w.mode = 'alert'; w.sus = 1; w.ns = 0; e.on = true; e.state = 'chase'; if(w.kind === 'path') alarmUp(); e.cd = .5 + Math.random()*.5; e.g.rotation.x = 0;
    // he calls out: those near him come
    if(why !== 'called') setTimeout(() => { for(const o of watch) if(o !== e && !o.dead && o.w.kind !== 'sentry' && o.pos.distanceTo(e.pos) < 9) alert(o, 'called'); }, 500); }
  function resetSentry(e){ const w = e.w; e.dead = false; e.state = 'wait'; w.cd = 0; w.aim = 0; w.mode = 'post'; w.sus = 0; w.i = 1; w.dir = 1; w.wait = 0; e.pos.set(WX + e.spec.xs[0], W.walkY, W.walkZ); if(!w.lit) lampOn(e); routes.delete(e); }
  // the stun and the kill: from behind a guard who has not seen him, or over one asleep
  const behind = e => { const w = e.w; if(e.dead || w.kind === 'sentry' || w.mode === 'alert' || w.mode === 'aboard') return false; const vx = player.pos.x - e.pos.x, vz = player.pos.z - e.pos.z, d = Math.hypot(vx, vz);
    if(d > 1.6 || Math.abs(player.pos.y - e.pos.y) > .8) return false; return w.kind === 'sleep' || Math.cos(wrap(yawTo(vx, vz) - e.yaw)) < -.3; };
  function takeDown(e, kill){ const w = e.w; fort[kill ? (w.kind === 'path' ? 'pathKills' : 'kills') : 'stuns']++; if(e.state === 'wait') e.state = 'chase'; w.killed = kill; w.mode = 'down'; manOut(e, 'down'); e.on = false;
    if(w.kind === 'sleep'){ e.state = 'gone'; } else { e.g.rotation.set(0, e.yaw, 0); }
    if(kill) stain(e); else toast('He is down, and breathing.', 2000); }
  // under a man killed, a dark patch on the floor; no more than that
  function stain(e){ if(e.stain) return; const s = e.stain = new THREE.Mesh(new THREE.CircleGeometry(.55, 16), new THREE.MeshBasicMaterial({ color:0x2a0c08, transparent:true, opacity:.75, depthWrite:false }));
    s.rotation.x = -Math.PI/2; s.position.set(e.pos.x + (e.w.kind === 'sleep' ? -.5 : 0), .03, e.pos.z); places[e.place].group.add(s); }
  for(const e of watch) if(e.w.kind !== 'sentry') interactables.push({ place:e.place, pos:e.pos, r:1.6, on:() => !FORT.watchOff && !(e.w.kind === 'path' && FORT.pathOff) && behind(e), label:() => 'Stun him', act(){ takeDown(e, false); } });
  // a strike: from behind an unaware guard it kills; from anywhere else it is a blow, and the guard turns to fight
  const prevAtk = LV.atk;
  LV.atk = () => { if(prevAtk && prevAtk()) return true; if(!L2 || FORT.watchOff || (place.key !== 'fortInside' && place.key !== 'fortWall') || !player.sword || player.atkCd > 0 || player.guard) return false;
    const f = fwd(); let best = null, bd = 9;
    for(const e of watch){ if(e.dead || e.w.kind === 'sentry' || e.place !== place.key || (e.w.kind === 'path' && FORT.pathOff) || e.w.mode === 'aboard') continue; const vx = e.pos.x - player.pos.x, vz = e.pos.z - player.pos.z, d = Math.hypot(vx, vz); if(d > 2.4 || (d > .9 && (vx*f.x + vz*f.z)/d < .3)) continue;
      if(d < bd){ bd = d; best = e; } }
    if(!best) return false;
    if(behind(best)){ player.swing = 0; player.swingAt = performance.now()/1000; player.atkT = 0; player.atkCd = .46; player.hit = true; setTimeout(() => { if(!best.dead) takeDown(best, true); }, 140); return true; }
    if(best.w.mode !== 'alert') alert(best); return false; };
  // a bolt does what a blow does to a guard; a sentry struck cries out
  for(const e of watch) e.onBolt = (pt, d) => { if(e.w.kind === 'sentry') return PA.dropSentry(e); if(e.w.mode !== 'alert') alert(e); LV.hardBlow = e.w.kind === 'path'; hurtMan(e, 30 + player.level*4, d.setY(0).normalize()); LV.hardBlow = false; };   // on the path a bolt is a hard blow (L2-03, section 6)

  // ---- each frame
  let show = '';
  LV.tick.push(dt => {
    if(!L2) return; const off = !!FORT.watchOff;
    for(const e of watch) e.g.visible = !off && !(e.state === 'gone' && e.w.kind !== 'sleep') && !(e.w.kind === 'path' && FORT.pathOff) && e.w.mode !== 'aboard';
    for(const e of watch) if(e.pool){ e.pool.visible = !off && !e.dead; e.lamp.g.visible = e.pole.visible = !e.dead; }
    if(place.key === 'fortInside' && !player.crouch){ for(const c of I.lows) if(Math.abs(player.pos.x - c.x) < c.hx && Math.abs(player.pos.z - c.z) < c.hz) player.crouch = true; }   // he cannot stand up under a cot, or under the handcart
    // what a save brought back: the lamps as they were, and the dead marked
    for(const e of watch){ if(e.lamp && (e.lamp.gl.material === glassOn) !== e.w.lit) e.w.lit ? lampOn(e) : (e.lamp.gl.material = glassOff, e.lamp.lt.intensity = 0); if(e.w.killed) stain(e); }
    const here = place.key === 'fortWall' ? 'fortWall' : place.key === 'fortInside' ? 'fortInside' : null;
    if(here === 'fortInside' && !Death.on){ PA.cover = inHide() ? 'nook' : null; PA.sinceSeen = PA.saw ? 0 : PA.sinceSeen + dt; PA.saw = false; PA.hidOK = !!PA.cover && (PA.hidOK || PA.sinceSeen > .35); }
    if(place.key === 'fortYard' && !Death.on){ const p = player.pos; PA.cover = player.crouch && p.y < 1 && FORT.y.hides.some(h => p.x > h.x0 && p.x < h.x1 && p.z > h.z0 && p.z < h.z1) ? 'nook' : null; PA.sinceSeen = PA.saw ? 0 : PA.sinceSeen + dt; PA.saw = false; PA.hidOK = !!PA.cover && (PA.hidOK || PA.sinceSeen > .35); }   // the yard's furniture (brief L2-05): the same rule
    // the three hanging lamps, as the act has them
    for(let k = 0; k < I.hang.length; k++){ const h = I.hang[k], on = fort.lamps[k]; if(h.on !== on){ h.on = on; h.lt.intensity = on ? h.base : 0; h.gl.material = on ? glassOn : glassOff; h.pool.visible = on; } }
    if(here !== 'fortWall' || Death.on){ if(PA.alarm) lose(); }
    else { if(fort.pathVar < 0) FORT.pathSet((Math.random()*3)|0); else if(PA.applied !== fort.pathVar) applyVar(fort.pathVar, false);
      const px = player.pos.x, pz = player.pos.z; PA.cover = W.shed.inside(px, pz) ? 'shed' : player.crouch && W.bushes.some(b => Math.hypot(px - b.x, pz - b.z) < b.r) ? 'bush' : null;
      PA.sinceSeen = PA.saw || PA.wallSaw ? 0 : PA.sinceSeen + dt; PA.saw = false; PA.hidOK = !!PA.cover && (PA.hidOK || PA.sinceSeen > .35); }
    if(off || !here || dlg.lines || trans.on || Death.on){ if(show){ $('seen').style.display = 'none'; show = ''; } return; }
    $('seen').style.display = 'block'; show = here;   // Level 1's scenes hide the meter each frame in places without its sentries
    if(here === 'fortInside' && !fort.ambushTip && FORT.clock > 2){ fort.ambushTip = true; Guide.prompt('takedown', 6); }   // once, to every profile (9.2)
    let top = 0, seeing = false, heard = false;
    for(const e of watch){ const w = e.w, s = e.spec; if(e.dead || e.place !== here || (w.kind === 'path' && FORT.pathOff) || w.mode === 'aboard') continue;
      if(w.kind === 'path' && (w.mode === 'alert' || w.mode === 'hunt')){ top = 1;
        // alerted, he fights as Level 1's men do while he has Agrippa in sight; without it he goes to where Agrippa was last seen and looks about
        if(w.mode === 'alert'){ if(seesPath(e, true) || e.state === 'windup' || e.state === 'recover' || e.state === 'stagger') w.ns = 0; else if((w.ns = (w.ns || 0) + dt) > .8){ w.mode = 'hunt'; w.t = 0; e.on = false; e.state = 'wait'; e.g.rotation.x = 0; } continue; }
        if(seesPath(e, true)){ alert(e, 'called'); continue; }
        let mv = false; w.t += dt; if(Math.hypot(PA.lkx - e.pos.x, PA.lkz - e.pos.z) > 1.3 + (e.ph % 1)){ stepTo(e, PA.lkx, PA.lkz, 2.6, dt); mv = true; } else turn(e, e.yaw + Math.sin(FORT.clock*1.3 + e.ph)*1.3, dt*2.2);
        const A = e.parts, sw = mv ? Math.sin(w.walk || 0)*.7 : 0; e.g.rotation.y = e.yaw; A.leg1.rotation.x = sw; A['leg-1'].rotation.x = -sw; continue; }
      if(w.mode === 'alert'){ top = 1; continue; }
      // the lamp: a sentry's on its pole out over the parapet; it swings a little with his walk
      if(w.kind === 'sentry'){ const ox = Math.sin(e.yaw)*.25, sw = Math.sin((w.walk || 0)*1.3)*.08;
        e.lamp.g.position.set(e.pos.x + ox + sw, W.walkY + .95 + s.pole*.75, W.walkZ + W.out*1.55); e.lamp.g.rotation.z = sw*1.5;
        const a = wv.set(e.pos.x + ox*.5, W.walkY + 1.05, W.walkZ + W.out*.25), b = e.lamp.g.position, mid = a.clone().add(b).multiplyScalar(.5);
        e.pole.position.copy(mid); e.pole.scale.y = a.distanceTo(b); e.pole.quaternion.setFromUnitVectors(new V3(0,1,0), b.clone().sub(a).normalize());
        const lead = w.mode === 'sus' ? clamp(w.lkx - e.pos.x, -3, 3) : 0; e.pool.position.set(e.lamp.g.position.x + lead, .03, W.walkZ + W.out*3.5); e.pool.scale.setScalar(poolR(e)); }   // the pool at the wall's foot
      const rate = w.mode === 'down' ? 0 : w.kind === 'sentry' ? senseWall(e) : w.kind === 'path' ? sensePath(e) : senseIn(e);
      if(rate > 0){ w.sus += rate*dt; if(w.heard) heard = true; else seeing = true; } else w.sus = Math.max(0, w.sus - dt*(w.mode === 'sus' ? .2 : .35));
      if(w.sus >= 1){ if(w.kind === 'sentry'){ w.sus = 1; alarmUp(); } else { alert(e); top = 1; continue; } }
      if(w.sus > .45 && (w.mode === 'post' || w.mode === 'back') && w.kind !== 'sleep'){ w.mode = 'sus'; w.t = 0; }
      top = Math.max(top, w.sus);
      if(e.pool){ e.pool.material.color.setHex(rate > 0 && !w.heard ? 0xff6a40 : 0xffd9a0); e.pool.material.opacity = w.lit ? (rate > 0 ? .22 : .13) : .05; }
      // movement
      let moving = false;
      if(w.mode === 'sus'){ w.t += dt; const tx = w.lkx, tz = w.kind === 'sentry' ? e.pos.z : w.lkz;
        if((w.kind === 'beat' || w.kind === 'path') && !w.heard && Math.hypot(tx - e.pos.x, tz - e.pos.z) > 1.4 && w.t < 6){ stepTo(e, tx, tz, 1.1, dt); moving = true; }
        else turn(e, w.kind === 'sentry' ? Math.PI*.5*Math.sign(tx - e.pos.x || 1) : yawTo(tx - e.pos.x, tz - e.pos.z) + Math.sin(w.t*1.4)*.7, dt*3);
        if(w.t > 4 && w.sus < .2){ if(w.kind === 'beat' || w.kind === 'sentry' || w.kind === 'path'){ routeTo(e, 'back'); w.mode = 'back'; } else w.mode = 'post'; } }
      else if(w.mode === 'dark'){ w.t += dt; if(w.t > 2.5){ routeTo(e, 'relight'); w.mode = 'relight'; } }
      else if(w.mode === 'relight'){ moving = !walkRoute(e, s.sp, dt); if(!moving){ w.mode = 'lighting'; w.t = 0; } }
      else if(w.mode === 'lighting'){ w.t += dt; if(w.t > 4){ if(w.fix >= 0){ fort.lamps[w.fix] = true; w.fix = -1; } else lampOn(e); routeTo(e, 'back'); w.mode = 'back'; } }
      else if(w.mode === 'back'){ moving = !walkRoute(e, s.sp, dt); if(!moving){ w.mode = 'post'; w.wait = 1; } }
      else if(w.mode === 'post'){
        if(s.follow && byId[s.follow] && !byId[s.follow].dead){ const Ld = byId[s.follow], tx = Ld.pos.x - Math.sin(Ld.yaw)*1.2, tz = Ld.pos.z - Math.cos(Ld.yaw)*1.2;   // the second man of the pair keeps at the lantern's heels
          if(Math.hypot(tx - e.pos.x, tz - e.pos.z) > .3){ stepTo(e, tx, tz, s.sp*1.2, dt); moving = true; } else turn(e, Ld.yaw + Math.sin(FORT.clock*.9)*.8, dt*1.5); }
        else if(w.kind === 'beat' || w.kind === 'sentry' || w.kind === 'path'){ if(w.wait > 0){ w.wait -= dt; turn(e, e.yaw + Math.sin(FORT.clock*1.7 + s.sp*9)*.6, dt*1.2); }
          else { const pts = w.kind === 'sentry' ? s.xs.map(x => [WX + x, W.walkZ]) : s.path.map(q => [(w.kind === 'path' ? WX : X) + q[0], q[1]]), q = pts[Math.min(w.i, pts.length - 1)];
            if(stepTo(e, q[0], q[1], s.sp, dt)){ if(s.loop) w.i = (w.i + 1) % pts.length; else { if(w.i + w.dir < 0 || w.i + w.dir >= pts.length) w.dir = -w.dir; w.i += w.dir; } w.wait = w.kind === 'sentry' ? 2 + (w.i % 2) : .9 + (w.i % 2)*.9; } else moving = true; } }
        else if(w.kind === 'dice'){ e.yaw = s.yaw + Math.sin(FORT.clock*.6 + (s.id === 'd1' ? 0 : 2))*.5; } }
      // pose
      const A = e.parts, sw = moving ? Math.sin(w.walk || 0)*.6 : 0; e.g.rotation.y = e.yaw;
      if(w.kind === 'sleep'){ const c = I.cots[s.cot]; if(fort.loud && s.id === 's1'){ e.pos.set(c.x, 0, c.z + .8); e.g.rotation.set(0, e.yaw, 0); } else { e.pos.set(c.x + .85, .62, c.z); e.g.rotation.set(-Math.PI/2, 0, Math.PI/2); } }
      else if(w.kind === 'dice'){ e.pos.y = -.32; A.leg1.rotation.x = A['leg-1'].rotation.x = -1.45; A.arm1.rotation.x = -.9 + Math.max(0, Math.sin(FORT.clock*2.3 + s.yaw))*.4; A['arm-1'].rotation.x = -.6; }
      else { A.leg1.rotation.x = sw; A['leg-1'].rotation.x = -sw; if(w.kind === 'sentry') e.pos.y = W.walkY + Math.abs(Math.sin(w.walk || 0))*s.bob; if(w.kind === 'beat' || e.lamp && w.kind === 'path') A.arm1.rotation.x = -.5; }
    }
    // a sleeper the loud water woke is up, and watching: he counts as an idle man by his cot
    for(const e of watch) if(e.w.kind === 'sleep' && fort.loud && e.spec.id === 's1' && !e.dead && e.w.mode !== 'alert'){ e.w.kind = 'idle'; e.spec = Object.assign({}, e.spec, { kind:'idle', at:[I.cots[1].x - X, I.cots[1].z + .8], yaw:Math.PI }); }
    // the alarm runs out when nobody has had him in sight for four seconds, or nobody is left to look
    if(here === 'fortWall' && PA.alarm){ if(PA.saw || PA.wallSaw) PA.unseen = 0; else PA.unseen += dt; if(PA.unseen >= 4) lose(); else top = 1; }
    $('seenB').style.width = Math.min(100, top*100) + '%'; $('seenT').textContent = top <= 0 ? ((here === 'fortInside' || place.key === 'fortYard') && PA.cover && PA.hidOK ? 'Hidden' : player.crouch ? 'Unseen · crouched' : 'Unseen') : seeing || top >= 1 ? 'A lantern turns your way' : 'They are listening';
  });
}
