/* ================= Level 2, Act I: under the wall, the bell, the runner and the wagon (brief L2-03, stage 4) =================
   What follows from the alarm (brief, section 3):
     the rope whole   a sentry rings the bell three seconds after the alarm goes up. The wagon is on the strip forty seconds after that.
     the rope cut     no bell. The sentry nearest the dead bell leaves his beat and runs west, the length of the walk, for help. The wagon comes a hundred seconds after the alarm.
                      Dropped by a bolt before he is off the wall, he fetches nobody: no wagon.
     the wagon        from the west end, heard ten seconds before it stands: hooves and tyres (FORT.SOUNDS.wagon), a lantern swinging on the box, growing; and Sebastian says so.
                      It stops mid-strip. The six climb down on the forest side over four seconds and hunt; the driver keeps his box. They are the path's guards in every rule (799b):
                      60 health, 10 a blow, .48 s wind-up; they see, lose him after four seconds out of sight, and then stand about the wagon.
   Once the bell has rung or the runner is away the wagon comes whether or not they have since lost him. Nothing is saved from the alarm until it stands (fort.wagon = 1).
   A covered wagon: a canvas tilt on hoops, two horses, a driver; all placeholder. The gear it carries (Matt, 25 Dec) is not built yet.
   Fire (stage 5; brief, section 4):
     at a standing torch, with the bow raised and a bolt laid: "Light the bolt". It burns twelve seconds (797) and shows him as a lantern would (799b).
     a lit bolt in the tilt sets it alight where it is (Matt, 27 Dec; this replaces the wagon running back west). The fire climbs the canvas for three and a half seconds,
     then the powder under it goes up (the powder is Claude's reason for the blast; licence): the tilt and boards are thrown, the driver is knocked from his box and lies by
     the wheel, the horses break loose and run on east, and every man still on the wall runs west along it and is gone (fort.scared). The wreck stands and smoulders; the
     wagon is done for the night (fort.wagon = 2). What it carried is thrown clear (799n). The blast hurts nobody yet: that is Matt's to decide.
     each man still aboard is decided on his own: he flees west, or is thrown down and knocked out (fort.stuns), or fights. One in two flees, one in four each of the others,
     and of those aboard at least one flees. Men already on the ground fight on. While it burns on the strip the ground about it is lit for the wall. */
build(places.fortWall, pl => { const L2 = LEVEL.key === 'valencia', X = VWX, W = FORT.w, PA = FORT.path, V3 = THREE.Vector3;
  const rz = x => -(2.6 + Math.sin(x*.21)*.9), STOP = -1, FAR = 70, RING = 3, BELL = 40, RUN = 100, HEARD = 10, FUSE = 3.5, EMBER = 25;
  const wood = L(0x4a3826), woodD = L(0x2e2218), canvas = new THREE.MeshLambertMaterial({color:0xb8ac8c, side:THREE.DoubleSide}), horseM = L(0x3a2c22), horseD = L(0x241a14), g = new THREE.Group(); root.add(g); g.visible = false;
  // the wagon faces +x (east): bed, wheels, the tilt on its hoops, the box and the man on it, a lantern on a pole, two horses
  box(3.4, .16, 1.5, wood, -1.2, .95, 0, g); for(const s of [-1, 1]){ box(3.4, .5, .06, wood, -1.2, 1.25, s*.75, g); }
  box(.06, .5, 1.5, wood, -2.9, 1.25, 0, g); box(.9, .12, 1.4, wood, .85, 1.35, 0, g); box(.1, .5, 1.4, wood, .45, 1.2, 0, g);
  const wheels = []; for(const [wx, r] of [[-2.2, .62], [.1, .5]]) for(const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .1, 12), woodD); w.rotation.x = Math.PI/2; w.position.set(wx, r, s*.86); w.castShadow = true; g.add(w); box(.08, r*1.8, .12, wood, 0, 0, 0, w, false).rotation.x = Math.PI/2; wheels.push(w); }
  const tilt = new THREE.Mesh(new THREE.CylinderGeometry(.82, .82, 3.3, 12, 1, false, 0, Math.PI), canvas); tilt.rotation.z = Math.PI/2; tilt.position.set(-1.2, 1.5, 0); tilt.castShadow = true; g.add(tilt);
  box(2.6, .05, .05, woodD, 2.3, .95, 0, g, false);
  const horses = [-1, 1].map(s => { const h = new THREE.Group(); h.position.set(2.7, 0, s*.5); g.add(h); box(1.5, .62, .46, horseM, 0, 1.2, 0, h); const nk = box(.34, .8, .3, horseM, .8, 1.65, 0, h); nk.rotation.z = -.6; box(.5, .26, .24, horseM, 1.15, 1.98, 0, h);
    const legs = [[.55, 1], [.55, -1], [-.55, 1], [-.55, -1]].map(([lx, lz]) => { const l = new THREE.Group(); l.position.set(lx, .95, lz*.15); h.add(l); box(.13, .95, .13, horseD, 0, -.47, 0, l); return l; }); box(.1, .5, .1, horseD, -.8, 1.15, 0, h, false).rotation.z = .5; return { h, legs }; });
  const driver = new THREE.Group(); { const d = driver; d.position.set(.85, 1.4, 0); g.add(d); box(.5, .6, .34, L(0x4a4034), 0, .42, 0, d); box(.5, .16, .5, M.dark, .15, .1, 0, d, false); const hd = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), M.skin); hd.position.y = .92; d.add(hd); cyl(.26, .3, .09, M.dark, 0, 1.08, 0, d, 8); }
  const lampG = new THREE.Group(); lampG.position.set(1.2, 2.45, .62); g.add(lampG); cyl(.025, .025, 1.1, woodD, 1.2, 1.9, .62, g, 5); const glass = box(.2, .26, .2, glow(0xffd9a0), 0, -.2, 0, lampG, false), lt = new THREE.PointLight(0xffc890, 0, 14, 1.6); lt.position.y = -.2; lampG.add(lt);
  const col = { x0:0, z0:0, x1:0, z1:0, off:true }; pl.cols.push(col);
  const flames = [0, 1, 2, 3, 4].map(i => { const f = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), glow(i % 2 ? 0xff7a20 : 0xffb040)); f.position.set(-2.4 + i*.6, 2.3, (i % 2 - .5)*.5); f.visible = false; g.add(f); noHatch.push(f); return f; });
  const fireLt = new THREE.PointLight(0xff8a30, 0, 20, 1.5); fireLt.position.set(-1.2, 2.6, 0); g.add(fireLt);
  const canvasC = new THREE.Color(0xb8ac8c), charC = new THREE.Color(0x2a1c12), char = L(0x1c140e), sides = g.children.filter(o => o.isMesh && o.material === wood);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 8), new THREE.MeshBasicMaterial({ color:0xffe2a0, transparent:true, opacity:1, depthWrite:false })); flash.position.set(-1.2, 1.6, 0); flash.visible = false; g.add(flash); noHatch.push(flash);
  const debris = []; for(let i = 0; i < 16; i++){ const m = box(.25 + (i % 4)*.18, .05, .12 + (i % 3)*.08, i % 5 ? char : canvas, 0, 0, 0, root, false); m.visible = false; debris.push({ m, v:new V3(), spin:0, rest:false }); }
  const WG = W.wagon = { g, tilt, state:0,   // also 4 burning, 5 a wreck
    t:0, x:STOP - FAR, col, men:FORT.watch.filter(e => e.spec && e.spec.wagon) };   // state: 0 not here, 1 coming, 2 the men climbing down, 3 standing
  // where each of the six stands when there is nothing to hunt: by the wagon, on the forest side of the road, so a man coming back does not have to walk through it
  WG.men.forEach((e, k) => { e.spec.post = [[STOP - 4 + k*1.5, rz(STOP) - 2.9 - (k % 2)*.9]]; });
  const place_ = x => { WG.x = x; g.position.set(X + x, 0, rz(x)); g.rotation.y = Math.atan(Math.cos(x*.21)*.9*.21) + (WG.dir < 0 ? Math.PI : 0); };
  const park = () => { place_(STOP); g.visible = true; lt.intensity = 14; WG.state = 3; fort.wagon = 1; setCol(STOP); };
  const setCol = x => Object.assign(col, { x0:X + x - 3, x1:X + x + 3.6, z0:rz(x) - .9, z1:rz(x) + .9, off:false });
  const whole = () => { tilt.visible = true; tilt.material.color.copy(canvasC); flash.visible = false; for(const o of sides) o.material = wood; for(const d of debris){ d.m.visible = false; d.rest = false; }
    driver.position.set(.85, 1.4, 0); driver.rotation.set(0, 0, 0); horses.forEach((h, i) => { h.h.visible = true; h.h.position.x = 2.7; h.legs.forEach(l => { l.rotation.z = 0; }); }); glass.visible = true; };
  // the wagon after the blast: no tilt, charred boards, the driver on the ground by the wheel, no horses, the lamp out
  const wreck = x => { place_(x); g.visible = true; tilt.visible = false; for(const o of sides) o.material = char; driver.position.set(.4, .25, 1.7); driver.rotation.set(Math.PI/2, 0, .4); lt.intensity = 0; glass.visible = false; setCol(x); WG.state = 5; WG.burning = false; };
  const blast = () => { const x = WG.x; wreck(x); WG.t = 0; fort.wagon = 2; fort.wreckX = x; fort.scared = true; PA.called = 'burnt'; PA.wagonT = 0; FORT.sfx('blast'); FORT.sfx('horses');
    debris.forEach((d, i) => { const a = i*2.4, sp = 3 + (i % 5)*1.6; d.m.visible = true; d.rest = false; d.m.position.set(g.position.x - 1.2 + Math.cos(a)*.6, 1.6 + (i % 3)*.3, g.position.z + Math.sin(a)*.6); d.v.set(Math.cos(a)*sp, 5 + (i % 4)*2.2, Math.sin(a)*sp); d.spin = 4 + (i % 6); });
    harm(); for(const f of WG.onBlast) f(x); };
  // what the blast does to whoever is near, measured on the ground from under the tilt: within 2 m knocked out; to 6 m half his health; to 8 m a tenth; beyond, nothing.
  // A man it brings to nothing is knocked out, not killed. Agrippa is measured the same way
  const harm = () => { g.updateMatrixWorld(); tiltAt.set(-1.2, 0, 0).applyMatrix4(g.matrixWorld); const near = p => Math.hypot(p.x - tiltAt.x, p.z - tiltAt.z), part = d => d <= 2 ? 1 : d <= 6 ? .5 : d <= 8 ? .1 : 0;
    for(const e of enemies){ if(e.place !== pl.key || e.dead || !e.g.visible || (e.w && e.w.mode === 'aboard')) continue; const k = part(near(e.pos)); if(!k) continue; e.hp -= e.maxHp*k; e.flash = .3;
      if(e.hp <= 0){ e.hp = 0; if(e.w){ e.w.mode = 'down'; e.on = false; } fort.stuns++; manOut(e, 'down'); } }
    const k = part(near(player.pos)); if(k && player.hp > 0){ player.hp -= player.maxHp*k; player.hurtT = 1; if(player.hp <= 0){ player.hp = 0; Death.start(); } } };
  const clear = () => { whole(); fort.scared = false; fort.wreckX = 0; WG.burning = false; WG.dir = 1; g.rotation.set(0, 0, 0); fireLt.intensity = 0; for(const f of flames) f.visible = false; Object.assign(PA, { callT:0, called:null, wagonT:0, runner:null, since:0, ringT:0 }); WG.state = 0; WG.t = 0; g.visible = false; lt.intensity = 0; col.off = true; fort.wagon = 0; W.bell.rotation.z = 0; };
  // the tilt: a mark for a bolt. Only a lit one does anything to it
  const tiltAt = new V3(), ignite = () => { if(WG.burning) return; const st = WG.state; WG.burning = true; WG.t = 0; WG.state = 4; setCol(WG.x); PA.wagonT = 0; FORT.sfx('tiltFire'); FORT.sfx('horses');
    const ab = WG.men.filter(e => e.w.mode === 'aboard'); if(!ab.length) return; FORT.sfx('shouts');
    const lot = ab.map(() => { const r = PA.rand(); return r < .5 ? 'flee' : r < .75 ? 'out' : 'fight'; }); if(!lot.includes('flee')) lot[(PA.rand()*lot.length)|0] = 'flee';
    if(lot.includes('fight') && !PA.alarm){ PA.alarmUp(); }
    ab.forEach((e, k) => { const w = e.w; e.pos.set(X + WG.x - 3.4 + (k % 3)*1.2, 0, rz(WG.x) - 1.5 - (k % 2)*.9); e.yaw = Math.PI; e.g.rotation.set(0, e.yaw, 0); e.g.visible = true; e.state = 'chase';
      if(lot[k] === 'flee'){ w.mode = 'down'; e.exit = PA.westEnd(); manOut(e, 'flee'); }
      else if(lot[k] === 'out'){ w.mode = 'down'; fort.stuns++; manOut(e, 'down'); }
      else { e.state = 'wait'; w.mode = 'hunt'; w.sus = 1; w.t = 0; } }); WG.lot = lot; };
  WG.ignite = ignite; WG.onBlast = []; WG.blast = blast; WG.harm = harm; PA.fireLit = () => (WG.burning || (WG.state === 5 && WG.t < EMBER)) && Math.hypot(player.pos.x - g.position.x, player.pos.z - g.position.z) < 10;
  FORT.targets.push({ place:pl.key, live:() => WG.state >= 1 && WG.state <= 3 && !WG.burning, hit:(a, b, d, len) => FORT.hitSphere(tiltAt.set(-1.2, 1.75, 0).applyMatrix4(g.matrixWorld), 1.05)(a, b, d, len), act(pt, d, f){ if(f && f.lit) ignite(); } });
  for(const t of W.ptorch) interactables.push({ place:pl.key, pos:new V3(t.x, 0, t.z), r:1.7, on:() => XB.up && XB.loaded && !(XB.lit > 0), label:() => 'Light the bolt', act(){ XB.lit = 12; } });
  clear(); PA.onFresh.push(clear); PA.wagonNow = secs => { PA.called = PA.called || 'bell'; PA.wagonT = secs; };   // for the checks
  { const prev = LV.hold; LV.hold = () => (prev && prev()) || (L2 && (PA.wagonT > 0 || WG.state === 1 || WG.state === 2 || WG.state === 4 || (WG.state === 5 && WG.t < 6) || PA.called === 'run')); }

  if(L2) LV.tick.push((dt, time) => { if(place !== pl || FORT.watchOff || FORT.pathOff) return; if(dlg.lines || trans.on || Death.on) return;
    if(fort.wagon === 1 && WG.state === 0) park();   // a save taken up again with the wagon already on the road
    if(fort.wagon === 2 && WG.state !== 5 && !WG.burning) wreck(fort.wreckX);   // a save taken up again after the blast
    // ---- the wall's men running from the blast
    if(fort.scared) for(const e of FORT.watch){ const w = e.w; if(w.kind !== 'sentry' || e.dead) continue; e.pos.x -= 5*dt; e.yaw = -Math.PI/2; w.mode = 'run'; w.aim = 0; w.walk = (w.walk || 0) + dt*18;
      if(e.pos.x < X - 33.6){ e.dead = true; e.state = 'gone'; w.mode = 'away'; w.lit = false; e.lamp.lt.intensity = 0; } }
    // ---- burning where it stands: the fire climbs the tilt for FUSE seconds; then the powder
    if(WG.burning){ WG.t += dt; const k = Math.min(1, WG.t/FUSE); lampG.rotation.x = Math.sin(time*9)*.5*(1 - k);
      for(const [i, h] of horses.entries()) h.legs.forEach((l, j) => { l.rotation.z = Math.sin(time*19 + i + j*1.7)*.5; });
      flames.forEach((f, i) => { f.visible = i <= 1 + k*4; const s = .5 + k*1.1; f.scale.set(s*(.8 + Math.sin(time*13 + i)*.3), s*(1.3 + Math.sin(time*17 + i*2)*.6), s*.8); f.rotation.y = time*3 + i; f.position.y = 2.1 + k*.5 + Math.sin(time*9 + i)*.08; });
      fireLt.intensity = 14 + k*40 + Math.sin(time*19)*8; tilt.material.color.lerpColors(canvasC, charC, k);
      if(WG.t >= FUSE) blast(); }
    // ---- after it: what was thrown comes down; the horses go; the wreck smoulders and goes out
    if(WG.state === 5){ WG.t += dt; const t = WG.t;
      if(t < 6) for(const d of debris){ if(!d.m.visible || d.rest) continue; d.v.y -= 14*dt; d.m.position.addScaledVector(d.v, dt); d.m.rotation.x += d.spin*dt; d.m.rotation.z += d.spin*.7*dt; if(d.m.position.y < .06){ d.m.position.y = .06; d.rest = true; } }
      flash.visible = t < .45; if(flash.visible){ flash.scale.setScalar(1 + t*16); flash.material.opacity = 1 - t/.45; }
      for(const [i, h] of horses.entries()){ if(!h.h.visible) continue; h.h.position.x += Math.min(11, 3 + t*8)*dt; h.legs.forEach((l, j) => { l.rotation.z = Math.sin(time*19 + i + j*1.7)*.9; }); if(h.h.position.x > 60) h.h.visible = false; }
      const em = Math.max(0, 1 - t/EMBER); flames.forEach((f, i) => { f.visible = i < 3 && em > .05; f.scale.set(.5*em + .1, (.7 + Math.sin(time*15 + i)*.3)*em + .1, .5*em + .1); f.position.y = 1.2; });
      fireLt.intensity = (t < .5 ? 420*(1 - t/.5) : 0) + em*(16 + Math.sin(time*17)*5); }
    const sentries = FORT.watch.filter(e => e.w.kind === 'sentry' && !e.dead);
    // ---- the alarm is up: the bell, or the runner
    if(PA.alarm || PA.called) PA.since += dt;
    if(PA.alarm && !PA.called && WG.state === 0){ PA.callT += dt;
      if(PA.callT >= RING && sentries.length){
        if(!fort.bellCut){ PA.called = 'bell'; PA.wagonT = BELL; PA.ringT = 5; FORT.sfx('bell'); }
        else { PA.called = 'run'; const e = PA.runner = sentries.reduce((a, b) => b.pos.x > a.pos.x ? b : a); e.w.mode = 'run'; e.w.aim = 0; } } }
    if(PA.ringT > 0){ PA.ringT -= dt; W.bell.rotation.z = Math.sin(time*9)*.5*Math.min(1, PA.ringT); }
    if(PA.called === 'run' && PA.runner){ const e = PA.runner, w = e.w;
      if(e.dead){ PA.runner = null; PA.called = 'stopped'; }   // dropped before he was off the wall: nobody is fetched
      else { e.pos.x -= 3.6*dt; e.yaw = -Math.PI/2; w.mode = 'run'; w.walk = (w.walk || 0) + dt*14;
        if(e.pos.x < X - 33.6){ e.dead = true; e.state = 'gone'; w.mode = 'away'; w.lit = false; e.lamp.lt.intensity = 0; PA.runner = null; PA.called = 'fetched'; PA.wagonT = Math.max(HEARD + 2, RUN - PA.since); } } }
    // ---- the wagon
    if(PA.wagonT > 0 && WG.state === 0){ PA.wagonT -= dt;
      if(PA.wagonT <= HEARD){ WG.state = 1; g.visible = true; lt.intensity = 14; place_(STOP - FAR); FORT.sfx('wagon'); if(metSeb) toast('Sebastian: “Wagon. On the road.”', 3200); } }
    if(WG.state === 1){ const v = FAR/HEARD, left = STOP - WG.x, sp = Math.min(v, Math.max(1.2, left*1.6)); place_(Math.min(STOP, WG.x + sp*dt)); PA.wagonT = Math.max(0, PA.wagonT - dt);
      for(const w of wheels) w.rotation.z -= sp*dt/.56; lampG.rotation.x = Math.sin(time*5)*.3; for(const [i, h] of horses.entries()) h.legs.forEach((l, j) => { l.rotation.z = Math.sin(time*11 + i + j*1.7)*.7*Math.min(1, sp/4); });
      if(WG.x >= STOP - .01){ park(); WG.state = 2; WG.t = 0; PA.wagonT = 0; PA.called = 'come'; for(const h of horses) h.legs.forEach(l => { l.rotation.z = 0; });
        if(!PA.alarm){ PA.alarmUp(); PA.lkx = X + STOP + 6; PA.lkz = rz(STOP + 6); } } }   // they do not know where he is: they look up the road
    if(WG.state === 2){ WG.t += dt; lampG.rotation.x *= 1 - Math.min(1, dt*3);
      WG.men.forEach((e, k) => { if(e.w.mode !== 'aboard' || WG.t < .3 + k*.65) return; e.pos.set(X + STOP - 3.6 + (k % 3)*1.1, 0, rz(STOP) - 1.5 - (k % 2)*.8); e.yaw = Math.PI; e.g.rotation.set(0, e.yaw, 0); e.g.visible = true;
        e.w.mode = PA.alarm ? 'hunt' : 'sus'; e.w.sus = PA.alarm ? 1 : .5; e.w.t = 0; e.w.lkx = PA.lkx; e.w.lkz = PA.lkz; e.w.i = 0; });
      if(WG.t > 4.2) WG.state = 3; }
  });
});
