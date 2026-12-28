/* ================= Level 2, Act I: under the wall, the sentries' crossbows (brief L2-03, stage 3) =================
   Unaware, the three sentries are as they were (799b). With the alarm up each is a crossbowman:
     he shoots    at Agrippa when he can see him: in a lit pool (a lamp's or a torch's), or on open ground within 25 m. Not into a bush, not behind a trunk, not into the shed.
     announced    he stops, shoulders the bow (his arms come up, a glint at his shoulder), calls (FORT.SOUNDS.sentryCall), and about a second later the bolt comes.
                  It is aimed where Agrippa stood a quarter of a second before it leaves: a sidestep clears it. A trunk or the shed stops it. A guard raised in time turns it.
     five seconds between his shots. A hit is 22, as a strong blow (Konrad's are 17 to 20): one sentry is survivable in the open, two are not for long.
     dropped      a bolt of Agrippa's that strikes him puts him down behind the parapet: wounded, alive, out for the night, counted in fort.stuns. His lamp goes with him.
                  Mine, not the brief's: dropping a sentry who has not seen him does not itself raise the alarm.
   Leaves: a bolt from the wall that passes through a crown brings down a scatter of leaves, and now and then a small branch, where it went. No harm; it shows where the last bolt came.
   Sebastian is not shot at: he has no health to lose (Matt, 25 Dec). The Sigil cannot reach a man on the wall (engine: a man standing a post is not hurt by it). */
{ const L2 = LEVEL.key === 'valencia', W = FORT.w, PA = FORT.path, V3 = THREE.Vector3, X = VWX, grp = places.fortWall.group;
  const RANGE = 25, GAP = 5, AIM = 1, HURT = 22, SPEED = 46, EYE = 1.45;
  const sentries = FORT.watch.filter(e => e.w.kind === 'sentry');
  // a line from the wall to a point on the ground: does a trunk or the shed stand in it?
  const segPt = (ax, az, bx, bz, px, pz) => { const dx = bx - ax, dz = bz - az, l = dx*dx + dz*dz || 1, t = clamp(((px - ax)*dx + (pz - az)*dz)/l, 0, 1); return [Math.hypot(ax + dx*t - px, az + dz*t - pz), t]; };
  const covered = (ax, az, bx, bz) => { for(const t of W.trunks){ const [d, k] = segPt(ax, az, bx, bz, t.x, t.z); if(d < t.r && k > .02 && k < .98) return true; }
    const S = W.shed, n = Math.ceil(Math.hypot(bx - ax, bz - az)/.4); for(let i = 1; i < n; i++){ const x = ax + (bx - ax)*i/n, z = az + (bz - az)*i/n; if(S.inside(x, z)) return true; } return false; };
  const wallZ = 7.0, from = e => new V3(e.pos.x, W.walkY + EYE, wallZ);
  const sees = e => { if(e.dead || (PA.cover && PA.hidOK) || W.shed.inside(player.pos.x, player.pos.z)) return false;
    const d = Math.hypot(player.pos.x - e.pos.x, player.pos.z - wallZ); if(!(d < RANGE || PA.inPool())) return false; if(d > 60) return false;
    return !covered(e.pos.x, wallZ, player.pos.x, player.pos.z); };
  PA.wallSees = sees;
  PA.dropSentry = e => { if(e.dead) return; e.dead = true; e.state = 'gone'; e.w.mode = 'down'; e.w.aim = 0; e.w.lit = false; e.lamp.lt.intensity = 0; fort.stuns++; e.glint.visible = false; };

  // each sentry: a glint at his shoulder while he aims
  for(const e of sentries){ e.glint = new THREE.Mesh(new THREE.OctahedronGeometry(.09, 0), glow(0xfff0c8)); e.glint.visible = false; grp.add(e.glint); noHatch.push(e.glint); }

  // ---- bolts in the air, and the ones that have stuck
  const boltM = L(0x1c1814), bolts = [], bG = new THREE.BoxGeometry(.025, .025, .5);
  const stop = (b, wood) => { b.stuck = 7; if(wood) FORT.sfx('boltWood'); };
  // ---- leaves: a small pool of scraps and three twigs, drawn only while they fall
  const leafM = new THREE.MeshLambertMaterial({color:0x2c3a22, side:THREE.DoubleSide}), twigM = L(0x3a2c1e), scraps = [], twigs = [];
  for(let i=0;i<44;i++){ const m = new THREE.Mesh(new THREE.PlaneGeometry(.16, .09), leafM); m.visible = false; m.castShadow = false; grp.add(m); scraps.push({ m, t:0 }); }
  for(let i=0;i<3;i++){ const m = new THREE.Mesh(new THREE.CylinderGeometry(.02, .035, .9, 5), twigM); m.visible = false; grp.add(m); twigs.push({ m, t:0 }); }
  const shed = (x, y, z) => { let n = 8 + (Math.random()*6|0); for(const s of scraps){ if(n <= 0) break; if(s.t > 0) continue; n--; s.t = 1.3 + Math.random()*1; s.life = s.t; s.m.visible = true; s.m.position.set(x + (Math.random() - .5)*2.4, y + (Math.random() - .5)*1.2, z + (Math.random() - .5)*2.4); s.ph = Math.random()*6; s.vy = .6 + Math.random()*.5; }
    FORT.sfx('leaves'); if(Math.random() < .3){ const t = twigs.find(t => t.t <= 0); if(t){ t.t = 7; t.m.visible = true; t.m.position.set(x, y, z); t.m.rotation.set(Math.random()*3, 0, Math.random()*3); t.vy = 0; } } };
  PA.leaves = shed; PA.bolts = bolts;
  const loose = (e, at) => { const p = from(e), d = at.clone().sub(p); d.x += (Math.random() - .5)*.5; d.z += (Math.random() - .5)*.5; d.normalize();
    const m = new THREE.Mesh(bG, boltM); m.castShadow = false; grp.add(m); bolts.push({ m, p, d, stuck:0, life:2, crown:false, passed:false });
    if(!fort.coverTip){ fort.coverTip = true; Guide.prompt('cover', 8); } };
  PA.looseAt = loose;

  if(L2) LV.tick.push((dt, time) => { if(place.key !== 'fortWall' || FORT.watchOff) return; const live = !dlg.lines && !trans.on && !Death.on;
    // ---- the crossbowmen
    PA.wallSaw = false; let k = 0; for(const e of sentries){ k++; const w = e.w, A = e.parts; if(e.dead){ e.glint.visible = false; continue; }
      const can = live && PA.alarm && (w.mode === 'post' || w.mode === 'sus' || w.mode === 'back') && sees(e); if(can) PA.wallSaw = true;
      if(!PA.alarm){ w.cd = 1.2 + k*1.3; w.aim = 0; }
      w.cd = Math.max(0, (w.cd === undefined ? 1.2 + k*1.3 : w.cd) - dt);
      if(!(w.aim > 0)){ if(can && w.cd <= 0){ w.aim = AIM; w.tx = player.pos.x; w.tz = player.pos.z; w.locked = false; FORT.sfx('sentryCall'); } }
      else { w.aim -= dt; w.wait = Math.max(w.wait || 0, .4); e.yaw = Math.atan2(player.pos.x - e.pos.x, player.pos.z - e.pos.z); e.g.rotation.y = e.yaw;
        if(!w.locked && w.aim <= .25){ w.locked = true; w.tx = player.pos.x; w.tz = player.pos.z; }
        if(w.aim <= 0){ w.aim = 0; w.cd = GAP; if(live && PA.alarm) loose(e, new V3(w.tx, 1.05 - .4*player.cr, w.tz)); } }
      const up = w.aim > 0 ? 1 : 0; A.arm1.rotation.x += (-1.5*up - A.arm1.rotation.x)*Math.min(1, dt*10); A['arm-1'].rotation.x += (-1.5*up - A['arm-1'].rotation.x)*Math.min(1, dt*10);
      e.glint.visible = w.aim > 0; if(w.aim > 0){ e.glint.position.set(e.pos.x, W.walkY + 1.5, wallZ + .1); e.glint.scale.setScalar(.7 + .6*Math.abs(Math.sin(time*14))); } }
    // ---- their bolts
    for(let i = bolts.length - 1; i >= 0; i--){ const b = bolts[i];
      if(b.stuck){ b.stuck -= dt; if(b.stuck <= 0){ grp.remove(b.m); bolts.splice(i, 1); } continue; }
      b.life -= dt; const step = SPEED*dt, n = Math.max(1, Math.ceil(step/.25)); let hit = false;
      for(let j = 0; j < n && !hit; j++){ b.p.addScaledVector(b.d, step/n); const p = b.p;
        if(p.y <= .03){ p.y = .03; stop(b, false); hit = true; break; }
        // a crown: leaves come down where it went through. A trunk: it stops
        for(const t of W.trunks){ const d = Math.hypot(p.x - t.x, p.z - t.z); if(d < t.r && p.y < 6.5){ stop(b, true); hit = true; break; } if(!b.crown && d < 2.2 && p.y > 3.6 && p.y < 8){ b.crown = true; shed(p.x, p.y, p.z); } }
        if(hit) break;
        if(p.y < 2.5 && W.shed.inside(p.x, p.z) || p.y < 2.5 && Math.abs(p.z - (p.z < -13.7 ? W.shed.z0 : W.shed.z1)) < .14 && p.x > W.shed.x0 - .1 && p.x < W.shed.x1 + .1){ stop(b, true); hit = true; break; }
        const dx = p.x - player.pos.x, dz = p.z - player.pos.z, top = player.pos.y + 1.8 - .7*player.cr;
        if(live && Math.hypot(dx, dz) < .42 && p.y > player.pos.y && p.y < top){ hit = true; grp.remove(b.m); bolts.splice(i, 1);
          if(player.guard && (player.guardT < .32 || (FORT.left && FORT.left() === 'rodela'))) toast('Turned aside.', 900); else hurtPlayer(HURT); break; }
        if(!b.passed && Math.hypot(dx, dz) < 1.6 && p.y < 3){ b.passed = true; FORT.sfx('boltPass'); } }
      if(hit) { if(bolts[i] === b){ b.m.position.copy(b.p); b.m.lookAt(b.p.clone().add(b.d)); } continue; }
      if(b.life <= 0){ grp.remove(b.m); bolts.splice(i, 1); continue; }
      b.m.position.copy(b.p); b.m.lookAt(b.p.clone().add(b.d)); }
    // ---- leaves and twigs coming down
    for(const s of scraps) if(s.t > 0){ s.t -= dt; const m = s.m; m.position.y -= s.vy*dt*(1 + (s.life - s.t)); m.position.x += Math.sin(time*5 + s.ph)*dt*.5; m.rotation.x += dt*4; m.rotation.z = Math.sin(time*6 + s.ph); if(s.t <= 0 || m.position.y < .02) { s.t = 0; m.visible = false; } }
    for(const t of twigs) if(t.t > 0){ t.t -= dt; if(t.m.position.y > .05){ t.vy += 9*dt; t.m.position.y -= t.vy*dt; t.m.rotation.x += dt*3; if(t.m.position.y <= .05){ t.m.position.y = .05; t.m.rotation.x = Math.PI/2; FORT.sfx('boltWood'); } } if(t.t <= 0) t.m.visible = false; }
  });
}
