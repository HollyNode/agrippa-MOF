/* ================= Level 2, Act I: under the wall, the bell, the runner and the wagon (brief L2-03, stage 4) =================
   What follows from the alarm (brief, section 3):
     the rope whole   a sentry rings the bell three seconds after the alarm goes up. The wagon is on the strip forty seconds after that.
     the rope cut     no bell. The sentry nearest the dead bell leaves his beat and runs west, the length of the walk, for help. The wagon comes a hundred seconds after the alarm.
                      Dropped by a bolt before he is off the wall, he fetches nobody: no wagon.
     the wagon        from the west end, heard ten seconds before it stands: hooves and tyres (FORT.SOUNDS.wagon), a lantern swinging on the box, growing; and Sebastian says so.
                      It stops mid-strip. The six climb down on the forest side over four seconds and hunt; the driver keeps his box. They are the path's guards in every rule (799b):
                      60 health, 10 a blow, .48 s wind-up; they see, lose him after four seconds out of sight, and then stand about the wagon.
   Once the bell has rung or the runner is away the wagon comes whether or not they have since lost him. Nothing is saved from the alarm until it stands (fort.wagon = 1).
   A covered wagon, one of the Emperor's, stolen on the road: Matt's model in parts (brief, section 12), drawn by his two harnessed horses (799f0); its driver and lantern are still placeholders.
   Fire (stage 5; brief, section 4):
     at a standing torch, with the bow raised and a bolt laid: "Light the bolt". It burns twelve seconds (797) and shows him as a lantern would (799b).
     a lit bolt in the tilt sets it alight where it is (Matt, 27 Dec; this replaces the wagon running back west). The fire climbs the canvas for three and a half seconds,
     then the powder under it goes up (the powder is Claude's reason for the blast; licence): the tilt and boards are thrown, the driver is knocked from his box and lies by
     the wheel, the horses break loose and run on east, and every man still on the wall runs west along it and is gone (fort.scared). The wreck stands and smoulders; the
     wagon is done for the night (fort.wagon = 2). What it carried is thrown clear (799n). The blast hurts by distance (Matt, 27 Dec; see harm).
     each man still aboard is decided on his own: he flees west, or is thrown down and knocked out (fort.stuns), or fights. One in two flees, one in four each of the others,
     and of those aboard at least one flees. Men already on the ground fight on. While it burns on the strip the ground about it is lit for the wall. */
build(places.fortWall, pl => { const L2 = LEVEL.key === 'valencia', X = VWX, W = FORT.w, PA = FORT.path, V3 = THREE.Vector3;
  const rz = x => -(2.6 + Math.sin(x*.21)*.9), STOP = -1, FAR = 70, RING = 3, BELL = 40, RUN = 100, HEARD = 10, FUSE = 3.5, EMBER = 25;
  const woodD = L(0x2e2218), g = new THREE.Group(); root.add(g); g.visible = false;
  /* ---- the wagon itself: Matt's model in named parts (game/wagonparts.js, made by tools/glb2js.py in its parts mode from source-assets/level-2/wagon/; brief, section 12).
     The model's origin is under the middle of its body; the placeholder's body stood at x = -1.2 in g, so the model's group wg stands there and everything that rides on the
     wagon is placed in wg, in the model's own metres (front +x). Until the blast it is drawn as the body, the cover (its painted outside and its inside) and four wheels.
     Every mesh the blast will need is made here and hidden, because a save counts the scene's objects and none may be added later. */
  const MW = window.MODEL_WAGON, OFF = -1.2, wg = new THREE.Group(); wg.position.x = OFF; g.add(wg);
  const AT = { seat:[1.18, 1.322, 0], powder:[0, 1.1, 0], search:[-1.95, 0, 0], horse:[[3.7, 0, -.56], [3.7, 0, .56]] };   // `places` in wagon.parts.json
  // the blast column of wagon.parts.json, a proposal for Matt to change: what stays in the wreck, what is thrown (with its weight in kg), what is swapped for what, and the debris (copies, kg)
  const BL = { stays:['wheel_RL','axle_front','axle_rear','perch','truss_L','truss_R','pole','draw_bar','bench','bed_burnt','wheel_broken'],
    thrown:{wheel_FL:30.2,wheel_RR:30.2,side_L:65.7,gable_front:22.5,gable_rear:24.6,roof_pole_1:4.9,roof_pole_2:4.9,roof_pole_3:4.9,roof_pole_4:4.9,roof_pole_5:4.9,roof_pole_6:4.9,roof_pole_7:4.9,roof_pole_8:4.9,roof_pole_9:4.9,roof_pole_10:4.9,roof_pole_11:4.9,hoop_1:2.9,hoop_3:2.9,hoop_4:2.9,curtain:7.2,fleece:1.2,barrel:19.9,chest:26.8,tailboard:25.8,tilt_burnt:26.5,hoop_broken:2.0,side_R_broken_a:32.5,side_R_broken_b:32.1},
    debris:{plank_long:[4,6.32],plank_short:[6,3.38],plank_post:[4,1.27],splinter_big:[8,.53],splinter_small:[12,.08]} };
  const WHEELS = ['wheel_FL', 'wheel_RL', 'wheel_FR', 'wheel_RR'], WR = .55, GR = 14, Q4 = THREE.Quaternion, one = new V3(1, 1, 1), up = new V3(0, 1, 0), m4 = () => new THREE.Matrix4();
  const bytes = b => { const s = atob(b), a = new Uint8Array(s.length); for(let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
  const raw = MW.meshes.map(G => G.map(gr => { const q = new Int16Array(bytes(gr.pos).buffer), n8 = new Int8Array(bytes(gr.nor).buffer), pos = new Float32Array(q.length), nor = new Float32Array(q.length);
    for(let i = 0; i < q.length; i++){ pos[i] = q[i]*MW.scale; nor[i] = n8[i]/127; } const o = { pos, nor, idx:new Uint16Array(bytes(gr.idx).buffer), n:q.length/3 };
    if(gr.uv) o.uv = Float32Array.from(new Uint16Array(bytes(gr.uv).buffer), v => v/65535); else o.col = Float32Array.from(bytes(gr.col), v => v/255); return o; }));   // the colours are linear in the file and stay so
  const partM = n => { const p = MW.parts[n]; return m4().compose(new V3(...p.at), p.rot ? new Q4(...p.rot) : new Q4(), one); }, mi = n => MW.parts[n].mesh;
  // one geometry from many pieces, each [mesh, where]; pic chooses the groups that carry the picture, or those that carry colours
  const merge = (items, pic) => { let nv = 0, ni = 0; const use = []; for(const [k, M] of items) for(const gr of raw[k]) if(!!gr.uv === !!pic){ use.push([gr, M]); nv += gr.n; ni += gr.idx.length; }
    const pos = new Float32Array(nv*3), nor = new Float32Array(nv*3), col = pic ? null : new Float32Array(nv*3), uv = pic ? new Float32Array(nv*2) : null, idx = new Uint32Array(ni), v = new V3(), N = new THREE.Matrix3(); let o = 0, io = 0;
    for(const [gr, M] of use){ N.setFromMatrix4(M); for(let i = 0; i < gr.n; i++){ v.fromArray(gr.pos, i*3).applyMatrix4(M).toArray(pos, (o + i)*3); v.fromArray(gr.nor, i*3).applyMatrix3(N).toArray(nor, (o + i)*3); }
      if(pic) uv.set(gr.uv, o*2); else col.set(gr.col, o*3); for(let i = 0; i < gr.idx.length; i++) idx[io + i] = gr.idx[i] + o; o += gr.n; io += gr.idx.length; }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    if(pic) G.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); else G.setAttribute('color', new THREE.BufferAttribute(col, 3)); G.setIndex(new THREE.BufferAttribute(idx, 1)); return G; };
  const oak = new THREE.MeshLambertMaterial({ vertexColors:true }), soot = new THREE.MeshLambertMaterial({ vertexColors:true, color:0x6a625a }), inside = new THREE.MeshLambertMaterial({ vertexColors:true });
  const pic = new THREE.TextureLoader().load('wagon-cover.jpg'); pic.colorSpace = THREE.SRGBColorSpace; pic.anisotropy = 4; const cover = new THREE.MeshLambertMaterial({ map:pic });
  const mesh = (G, mat, par = wg) => { const m = new THREE.Mesh(G, mat); m.castShadow = true; par.add(m); return m; };
  const body = mesh(merge(MW.scenes.whole.filter(n => !WHEELS.includes(n) && n !== 'tilt').map(n => [mi(n), partM(n)])), oak);
  const wheels = WHEELS.map(n => { const p = MW.parts[n], w = mesh(merge([[p.mesh, m4().makeRotationFromQuaternion(p.rot ? new Q4(...p.rot) : new Q4())]]), oak); w.position.set(...p.at); return w; });   // each turns about its own hub
  const tilt = new THREE.Group(); wg.add(tilt); mesh(merge([[mi('tilt'), partM('tilt')]], true), cover, tilt); mesh(merge([[mi('tilt'), partM('tilt')]]), inside, tilt);
  const staysM = mesh(merge(BL.stays.map(n => [mi(n), partM(n)])), soot), wreckM = mesh(new THREE.BufferGeometry(), soot); staysM.visible = wreckM.visible = false;
  // what flies: each thrown piece from its own place, and the debris from the middle of the body. Nothing here is left to chance, so the wreck lies the same after a save
  const hsh = n => { const s = Math.sin(n*127.1 + 311.7)*43758.5453; return s - Math.floor(s); }, geoOf = {}, fly = [];
  const piece = (n, kg, k, at) => { const p = MW.parts[n], G = geoOf[p.mesh] || (geoOf[p.mesh] = merge([[p.mesh, m4()]])); if(!G.boundingBox) G.computeBoundingBox(); const m = mesh(G, soot); m.visible = false;
    const bb = G.boundingBox, sz = bb.getSize(new V3()).toArray(), ax = sz.indexOf(Math.min(...sz)), axis = new V3().setComponent(ax, 1), q0 = p.rot ? new Q4(...p.rot) : new Q4();
    const qf = new Q4().setFromAxisAngle(up, hsh(k + .5)*6.283).multiply(new Q4().setFromUnitVectors(axis, up)), rest = -bb.min.getComponent(ax) + .01;   // it comes to lie on its broadest face
    fly.push({ m, mesh:p.mesh, kg, k, p0:new V3(...(at || p.at)), q0, qf, rest, p1:new V3(), vel:new V3(), vy:0, T:0, spin:new V3(hsh(k + .1) - .5, hsh(k + .2) - .5, hsh(k + .3) - .5).normalize() }); };
  { let k = 0; for(const n in BL.thrown) piece(n, BL.thrown[n], k++); for(const n in BL.debris) for(let c = 0; c < BL.debris[n][0]; c++){ const a = MW.parts[n].at; piece(n, BL.debris[n][1], k, [a[0] + (hsh(k + .7) - .5)*2.4, a[1], a[2] + (hsh(k + .8) - .5)*1]); k++; } }
  // where each will fall, for the wagon standing where it now stands: lighter pieces go faster and higher; none is let through the wall or deep into the trees
  const lay = () => { g.updateMatrixWorld(); const a = new V3(), b = new V3(), inv = m4().copy(wg.matrixWorld).invert();
    for(const f of fly){ const lightness = 1/(1 + f.kg/20), out = Math.hypot(f.p0.x, f.p0.z), ang = out < .15 ? hsh(f.k + .4)*6.283 : Math.atan2(f.p0.z, f.p0.x) + (hsh(f.k + .4) - .5)*.9;
      const vh = (1.6 + 3.2*lightness)*(.7 + .6*hsh(f.k + .6)); f.vy = (3.5 + 6*lightness)*(.7 + .6*hsh(f.k + .9)); f.T = (f.vy + Math.sqrt(f.vy*f.vy + 2*GR*Math.max(0, f.p0.y - f.rest)))/GR;
      f.p1.set(f.p0.x + Math.cos(ang)*vh*f.T, f.rest, f.p0.z + Math.sin(ang)*vh*f.T); a.copy(f.p0).setY(0).applyMatrix4(wg.matrixWorld); b.copy(f.p1).setY(0).applyMatrix4(wg.matrixWorld);
      const lim = b.z > 5.9 ? 5.9 : b.z < -9 ? -9 : null; if(lim !== null && Math.abs(b.z - a.z) > .01){ b.lerpVectors(a, b, clamp((lim - a.z)/(b.z - a.z), 0, 1)); b.applyMatrix4(inv); f.p1.x = b.x; f.p1.z = b.z; }
      f.vel.set((f.p1.x - f.p0.x)/f.T, 0, (f.p1.z - f.p0.z)/f.T); } WG.flyT = Math.max(...fly.map(f => f.T)) + .15; };
  const qa = new Q4(), flyAt = t => { for(const f of fly){ const u = Math.min(t, f.T), s = u/f.T, lightness = 1/(1 + f.kg/20); f.m.visible = true; f.m.position.set(f.p0.x + f.vel.x*u, t >= f.T ? f.rest : f.p0.y + f.vy*u - GR*u*u/2, f.p0.z + f.vel.z*u);
      f.m.quaternion.copy(f.q0).multiply(qa.setFromAxisAngle(f.spin, u*(3 + 9*lightness))).slerp(f.qf, s*s*s); } };
  // everything still: the wreck becomes one mesh again
  const settle = () => { wreckM.geometry.dispose(); wreckM.geometry = merge(BL.stays.map(n => [mi(n), partM(n)]).concat(fly.map(f => [f.mesh, m4().compose(f.p1, f.qf, one)])));
    wreckM.visible = true; staysM.visible = false; for(const f of fly) f.m.visible = false; WG.settled = true; };
  // what goes with it: two horses in harness; and, for now, a driver and a lantern on a pole (placeholders, until Matt sends models)
  const horses = AT.horse.map(at => { const H = FORT.horse('gear'); H.g.position.set(...at); H.g.rotation.y = Math.PI/2; wg.add(H.g); return { h:H.g, H }; });   // Matt's harnessed horse (799f0), facing as the wagon does
  const driver = new THREE.Group(); { const d = driver; d.position.set(...AT.seat); wg.add(d); box(.5, .6, .34, L(0x4a4034), 0, .42, 0, d); box(.5, .16, .5, M.dark, .15, .1, 0, d, false); const hd = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), M.skin); hd.position.y = .92; d.add(hd); cyl(.26, .3, .09, M.dark, 0, 1.08, 0, d, 8); }
  const lampG = new THREE.Group(); lampG.position.set(1.95, 2.55, .74); wg.add(lampG); const lampPole = cyl(.025, .025, 1.7, woodD, 1.95, 1.7, .74, wg, 5), glass = box(.2, .26, .2, glow(0xffd9a0), 0, -.2, 0, lampG, false), lt = new THREE.PointLight(0xffc890, 0, 14, 1.6); lt.position.y = -.2; lampG.add(lt);
  const col = { x0:0, z0:0, x1:0, z1:0, off:true, shotTop:1.65 }; pl.cols.push(col);   // a bolt above the boards passes on to the cover
  // the fire on it: the painted flame (engine/140-fire.js), three along the cover that catch one after another and grow, and two low ones for the wreck's embers.
  // Each is a group of its own in the place, set where the wagon stands when it catches, because the flames turn to the camera on their own
  const WF = { flames:[], glws:[] }, FAT = [[-1, 2.3, 0, 1.15], [.1, 2.4, 0, 1.35], [1.1, 2.3, 0, 1.1], [-.5, .95, .1, .5], [.8, .95, -.1, .42]];
  const blaze = FAT.map(a => { const G = new THREE.Group(), n = WF.flames.length; root.add(G); paintFire(WF, 0, 0, 0, a[3]); for(const m of WF.flames.slice(n).concat(WF.glws.slice(-1))) G.add(m); G.visible = false; return G; });
  const setBlaze = () => { g.updateMatrixWorld(); FAT.forEach((a, i) => { blaze[i].position.set(a[0], a[1], a[2]).applyMatrix4(wg.matrixWorld); }); };
  const fireLt = new THREE.PointLight(0xff8a30, 0, 20, 1.5); fireLt.position.set(0, 3.1, 0); wg.add(fireLt);
  const white = new THREE.Color(0xffffff), charC = new THREE.Color(0x2a1c12);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 8), new THREE.MeshBasicMaterial({ color:0xffe2a0, transparent:true, opacity:1, depthWrite:false })); flash.position.set(AT.powder[0], AT.powder[1] + .3, AT.powder[2]); flash.visible = false; wg.add(flash); noHatch.push(flash);
  const WG = W.wagon = { g, wg, tilt, fly, at:AT, state:0,   // also 4 burning, 5 a wreck
    t:0, x:STOP - FAR, col, men:FORT.watch.filter(e => e.spec && e.spec.wagon) };   // state: 0 not here, 1 coming, 2 the men climbing down, 3 standing
  // where each of the six stands when there is nothing to hunt: by the wagon, on the forest side of the road, so a man coming back does not have to walk through it
  WG.men.forEach((e, k) => { e.spec.post = [[STOP - 4 + k*1.5, rz(STOP) - 2.9 - (k % 2)*.9]]; });
  const place_ = x => { WG.x = x; g.position.set(X + x, 0, rz(x)); g.rotation.y = Math.atan(Math.cos(x*.21)*.9*.21) + (WG.dir < 0 ? Math.PI : 0); };
  const park = () => { place_(STOP); g.visible = true; lt.intensity = 14; WG.state = 3; fort.wagon = 1; setCol(STOP, true); };
  // what cannot be walked through: the body, 3.64 m long and about 1.6 m wide, and the horses while they stand before it
  const setCol = (x, team) => Object.assign(col, { x0:X + x + OFF - 1.87, x1:X + x + OFF + (team ? 4.95 : 1.87), z0:rz(x) - .85, z1:rz(x) + .85, off:false });
  const whole = () => { body.visible = tilt.visible = true; for(const w of wheels) w.visible = true; staysM.visible = wreckM.visible = false; for(const f of fly) f.m.visible = false; WG.settled = false; cover.color.copy(white); inside.color.copy(white); flash.visible = false;
    driver.position.set(...AT.seat); driver.rotation.set(0, 0, 0); horses.forEach((h, i) => { h.h.visible = true; h.h.position.x = AT.horse[i][0]; h.H.step(0, 0); }); glass.visible = lampPole.visible = true; };
  // the wagon after the blast: what stays of it, charred; the driver on the ground by the wheel; the lamp out. Taken up again from a save (old), it is already still and the horses long gone
  const wreck = (x, old) => { place_(x); g.visible = true; body.visible = tilt.visible = false; for(const w of wheels) w.visible = false; staysM.visible = true; lay(); driver.position.set(1.6, .25, 1.7); driver.rotation.set(Math.PI/2, 0, .4); lt.intensity = 0; glass.visible = lampPole.visible = false; setCol(x, false); WG.state = 5; WG.burning = false;
    if(old){ settle(); WG.t = 60; for(const h of horses) h.h.visible = false; } };
  const blast = () => { const x = WG.x; wreck(x); WG.t = 0; flyAt(0); fort.wagon = 2; fort.wreckX = x; fort.scared = true; PA.called = 'burnt'; PA.wagonT = 0; FORT.sfx('blast'); FORT.sfx('horses');
    harm(); for(const f of WG.onBlast) f(x); };
  // what the blast does to whoever is near, measured on the ground from the middle of the body (Matt, 27 Dec): within 2 m knocked out; to 6 m half his health; to 8 m a tenth; beyond, nothing.
  // A man it brings to nothing is knocked out, not killed. Agrippa is measured the same way. What is thrown is for show and hurts nobody
  const harm = () => { g.updateMatrixWorld(); tiltAt.set(0, 0, 0).applyMatrix4(wg.matrixWorld); const near = p => Math.hypot(p.x - tiltAt.x, p.z - tiltAt.z), part = d => d <= 2 ? 1 : d <= 6 ? .5 : d <= 8 ? .1 : 0;
    for(const e of enemies){ if(e.place !== pl.key || e.dead || !e.g.visible || (e.w && e.w.mode === 'aboard')) continue; const k = part(near(e.pos)); if(!k) continue; e.hp -= e.maxHp*k; e.flash = .3;
      if(e.hp <= 0){ e.hp = 0; if(e.w){ e.w.mode = 'down'; e.on = false; } fort.stuns++; manOut(e, 'down'); } }
    const k = part(near(player.pos)); if(k && player.hp > 0){ player.hp -= player.maxHp*k; player.hurtT = 1; if(player.hp <= 0){ player.hp = 0; Death.start(); } } };
  const clear = () => { whole(); fort.scared = false; fort.wreckX = 0; WG.burning = false; WG.dir = 1; WG.told = 0; WG.saw = 0; g.rotation.set(0, 0, 0); fireLt.intensity = 0; for(const b of blaze) b.visible = false; Object.assign(PA, { callT:0, called:null, wagonT:0, runner:null, since:0, ringT:0 }); WG.state = 0; WG.t = 0; g.visible = false; lt.intensity = 0; col.off = true; fort.wagon = 0; W.bell.rotation.z = 0; };
  // the cover: a mark for a bolt. Only a lit one does anything to it
  const tiltAt = new V3(), ignite = () => { if(WG.burning) return; const st = WG.state; WG.burning = true; WG.t = 0; WG.state = 4; setCol(WG.x, true); setBlaze(); PA.wagonT = 0; FORT.sfx('tiltFire'); FORT.sfx('horses');
    const ab = WG.men.filter(e => e.w.mode === 'aboard'); if(!ab.length) return; FORT.sfx('shouts');
    const lot = ab.map(() => { const r = PA.rand(); return r < .5 ? 'flee' : r < .75 ? 'out' : 'fight'; }); if(!lot.includes('flee')) lot[(PA.rand()*lot.length)|0] = 'flee';
    if(lot.includes('fight') && !PA.alarm){ PA.alarmUp(); }
    ab.forEach((e, k) => { const w = e.w; e.pos.set(X + WG.x - 3.4 + (k % 3)*1.2, 0, rz(WG.x) - 1.5 - (k % 2)*.9); e.yaw = Math.PI; e.g.rotation.set(0, e.yaw, 0); e.g.visible = true; e.state = 'chase';
      if(lot[k] === 'flee'){ w.mode = 'down'; e.exit = PA.westEnd(); manOut(e, 'flee'); }
      else if(lot[k] === 'out'){ w.mode = 'down'; fort.stuns++; manOut(e, 'down'); }
      else { e.state = 'wait'; w.mode = 'hunt'; w.sus = 1; w.t = 0; } }); WG.lot = lot; };
  WG.ignite = ignite; WG.onBlast = []; WG.blast = blast; WG.harm = harm; WG.wheels = wheels; WG.horses = horses; PA.fireLit = () => (WG.burning || (WG.state === 5 && WG.t < EMBER)) && Math.hypot(player.pos.x - g.position.x, player.pos.z - g.position.z) < 10;
  FORT.targets.push({ place:pl.key, live:() => WG.state >= 1 && WG.state <= 3 && !WG.burning, act(pt, d, f){ if(f && f.lit) ignite(); },
    hit:(a, b, d, len) => { let best = null; for(const sx of [-1, 0, 1]){ const t = FORT.hitSphere(tiltAt.set(sx, 2.05, 0).applyMatrix4(wg.matrixWorld), .8)(a, b, d, len); if(t !== null && (best === null || t < best)) best = t; } return best; } });
  for(const t of W.ptorch) interactables.push({ place:pl.key, pos:new V3(t.x, 0, t.z), r:1.7, on:() => XB.up && XB.loaded && !(XB.lit > 0), label:() => 'Light the bolt', act(){ XB.lit = 12; } });
  clear(); PA.onFresh.push(clear); PA.wagonNow = secs => { PA.called = PA.called || 'bell'; PA.wagonT = secs; };   // for the checks
  { const prev = LV.hold; LV.hold = () => (prev && prev()) || (L2 && (PA.wagonT > 0 || WG.state === 1 || WG.state === 2 || WG.state === 4 || (WG.state === 5 && WG.t < 6) || PA.called === 'run')); }
  // wagon-01 (brief, section 13; approved, unrecorded): two lines on the screen in the form of Sebastian's barks, once, when the wagon is in clear sight; play does not stop for them
  const SAW = ['Sebastian: “That\'s the Emperor\'s eagle. That\'s one of ours.”', 'Agrippa: “It was. It\'s the one with the powder.”'];

  if(L2) LV.tick.push((dt, time) => { if(place !== pl || FORT.watchOff || FORT.pathOff) return; if(dlg.lines || trans.on || Death.on) return;
    if(fort.wagon === 1 && WG.state === 0) park();   // a save taken up again with the wagon already on the road
    if(fort.wagon === 2 && WG.state !== 5 && !WG.burning) wreck(fort.wreckX, true);   // a save taken up again after the blast
    // ---- the wall's men running from the blast
    if(fort.scared) for(const e of FORT.watch){ const w = e.w; if(w.kind !== 'sentry' || e.dead) continue; e.pos.x -= 5*dt; e.yaw = -Math.PI/2; w.mode = 'run'; w.aim = 0; w.walk = (w.walk || 0) + dt*18;
      if(e.pos.x < X - 33.6){ e.dead = true; e.state = 'gone'; w.mode = 'away'; w.lit = false; e.lamp.lt.intensity = 0; } }
    // ---- burning where it stands: the fire climbs the tilt for FUSE seconds; then the powder
    if(WG.burning){ WG.t += dt; const k = Math.min(1, WG.t/FUSE); lampG.rotation.x = Math.sin(time*9)*.5*(1 - k);
      for(const [i, h] of horses.entries()) h.H.step(time*15 + i*2, .5, -.3 + Math.sin(time*6 + i*2)*.2, Math.sin(time*9 + i)*.5);   // they fight the harness, heads up
      blaze.forEach((b, i) => { const on = i < 3 ? clamp((k - [0, .22, .45][i])*3.2, 0, 1) : 0; b.visible = on > 0; b.scale.setScalar(.3 + .7*on); }); animFlames(WF, time);   // it catches at the rear, then the middle, then the front
      fireLt.intensity = 14 + k*40 + Math.sin(time*19)*8; cover.color.lerpColors(white, charC, k); inside.color.copy(cover.color);
      if(WG.t >= FUSE) blast(); }
    // ---- after it: what was thrown comes down; the horses go; the wreck smoulders and goes out
    if(WG.state === 5){ WG.t += dt; const t = WG.t;
      if(!WG.settled){ if(t < WG.flyT) flyAt(t); else settle(); }
      flash.visible = t < .45; if(flash.visible){ flash.scale.setScalar(1 + t*16); flash.material.opacity = 1 - t/.45; }
      for(const [i, h] of horses.entries()){ if(!h.h.visible) continue; h.h.position.x += Math.min(11, 3 + t*8)*dt; h.H.step(time*17 + i*1.3, 1, -.12, .4); if(h.h.position.x > 60) h.h.visible = false; }
      const em = Math.max(0, 1 - t/EMBER); blaze.forEach((b, i) => { b.visible = i >= 3 && em > .05; b.scale.setScalar(.25 + .75*em); }); if(em > .05) animFlames(WF, time);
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
      if(PA.wagonT <= HEARD){ WG.state = 1; g.visible = true; lt.intensity = 14; place_(STOP - FAR); FORT.sfx('wagon'); WG.told = 0; if(metSeb) toast('Sebastian: “Wagon. On the road.”', 3200); } }
    if(WG.state === 1){ const v = FAR/HEARD, left = STOP - WG.x, sp = Math.min(v, Math.max(1.2, left*1.6)); place_(Math.min(STOP, WG.x + sp*dt)); PA.wagonT = Math.max(0, PA.wagonT - dt);
      for(const w of wheels) w.rotation.z -= sp*dt/WR; lampG.rotation.x = Math.sin(time*5)*.3; for(const [i, h] of horses.entries()) h.H.step(time*9 + i*Math.PI, .75*Math.min(1, sp/4), .06*Math.sin(time*9 + i), .15*Math.sin(time*2 + i));
      if(WG.x >= STOP - .01){ park(); WG.state = 2; WG.t = 0; PA.wagonT = 0; PA.called = 'come'; for(const h of horses) h.H.step(0, 0);
        if(!PA.alarm){ PA.alarmUp(); PA.lkx = X + STOP + 6; PA.lkz = rz(STOP + 6); } } }   // they do not know where he is: they look up the road
    // wagon-01: in sight, the first bark gone, Sebastian there to say it; the second line follows the first
    if(!fort.said['wagon-01'] && WG.state >= 1 && WG.state <= 3 && WG.x > -30 && metSeb && !seb.away){ WG.told += dt; if(WG.told > .01 && !WG.saw){ WG.saw = 1; toast(SAW[0], 3400); } if(WG.told > 3.6){ toast(SAW[1], 3400); fort.said['wagon-01'] = true; WG.saw = 0; } }
    if(WG.state === 2){ WG.t += dt; lampG.rotation.x *= 1 - Math.min(1, dt*3);
      WG.men.forEach((e, k) => { if(e.w.mode !== 'aboard' || WG.t < .3 + k*.65) return; e.pos.set(X + STOP - 3.6 + (k % 3)*1.1, 0, rz(STOP) - 1.5 - (k % 2)*.8); e.yaw = Math.PI; e.g.rotation.set(0, e.yaw, 0); e.g.visible = true;
        e.w.mode = PA.alarm ? 'hunt' : 'sus'; e.w.sus = PA.alarm ? 1 : .5; e.w.t = 0; e.w.lkx = PA.lkx; e.w.lkz = PA.lkz; e.w.i = 0; });
      if(WG.t > 4.2) WG.state = 3; }
    if((WG.state === 2 || WG.state === 3) && !WG.burning) for(const [i, h] of horses.entries()) h.H.step(0, 0, .05 + .05*Math.sin(time*.5 + i*2), .22*Math.sin(time*1.1 + i*3));   // standing: a head moves, a tail
  });
});
