const MOONB = (() => { const f = new THREE.Vector3(-34,52,26).normalize(), x = new THREE.Vector3(0,1,0).cross(f).normalize(), y = f.clone().cross(x).normalize(); return { x, y }; })();
function render(time){
  const cam = view === 'iso' ? isoCam : fpCam, u = postMat.uniforms;
  u.near.value = cam.near; u.far.value = cam.far; u.persp.value = view === 'fp' ? 1 : 0; u.hurt.value = player.hurtT; u.time.value = time; u.paint.value = place.paint === undefined ? 1 : place.paint; { const g = place.grade || GRADE0; u.pexp.value.set(g[0], g[1]); } { const th = Math.tan(fpCam.fov*Math.PI/360); u.tanF.value.set(th*fpCam.aspect, th); }
  if(view === 'fp') u.irisC.value.set(.5,.5); else { v3.set(player.pos.x,1.1,player.pos.z).project(cam); u.irisC.value.set(v3.x*.5+.5, v3.y*.5+.5); }
  if(frameN++ % (SET.q >= 1 ? 3 : 5) === 0) renderer.shadowMap.needsUpdate = true;
  // the moon's shadows are drawn for a patch round the walker. The patch moves in whole steps of its own grain, measured across the light, so a wall's shadow lands on the same grains every time and does not crawl or jump as he walks.
  if(renderer.shadowMap.needsUpdate && place.key === 'town'){ const c = moon.shadow.camera, R = view === 'fp' ? 64 : 50; if(c.right !== R){ c.left = c.bottom = -R; c.right = c.top = R; c.updateProjectionMatrix(); }
    const M = MOONB, tex = 2*R/moon.shadow.mapSize.x, px = player.pos.x, pz = player.pos.z, u = px*M.x.x + pz*M.x.z, v = px*M.y.x + pz*M.y.z, du = Math.round(u/tex)*tex - u, dv = Math.round(v/tex)*tex - v;
    const tx = px + M.x.x*du + M.y.x*dv, ty = M.x.y*du + M.y.y*dv, tz = pz + M.x.z*du + M.y.z*dv; moon.target.position.set(tx, ty, tz); moon.target.updateMatrixWorld(); moon.position.set(tx - 34, ty + 52, tz + 26); }
  hatchMat.uniforms.time.value = time; hatchMat.uniforms.mistAmt.value = place.mist || 0; setUncanny(cam, time);
  renderer.setRenderTarget(rt); renderer.render(scene, cam);
  if(skyMat){ skyMat.uniforms.time.value = time; skyMat.uniforms.k.value = window.innerHeight*DPR/(2*Math.tan(fpCam.fov*Math.PI/360)); }
  const bg = scene.background; scene.background = null; scene.overrideMaterial = hatchMat; if(skyPts) skyPts.visible = false; for(const o of noHatch){ o.userData.v = o.visible; o.visible = false; }
  renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(rtH); renderer.render(scene, cam);
  scene.background = bg; scene.overrideMaterial = null; if(skyPts) skyPts.visible = true; for(const o of noHatch) o.visible = o.userData.v;
  renderer.setRenderTarget(Hand.under()); renderer.render(postScene, postCam);
  Hand.draw();   // a thing held in the hand is drawn over the finished frame (engine/245-in-hand.js); nothing happens when none is
}
let frameN = 0; renderer.shadowMap.autoUpdate = false;
const GRADE0 = [5,.72]; places.olib.grade = [3.1,.85]; places.tavern.grade = [3.4,.82]; places.town.grade = [7.2,.67]; places.town.mist = .9; places.crypt.mist = .8; places.cathedral.mist = .2;
function updateAtmosphere(dt, time){
  // hand the shadow-casting light to the nearest sizeable fire, fading across the change
  let best = null, bd = 1e9;
  for(const f of fires){ if(f.grp !== place.group || f.base < 28) continue; const d = Math.hypot(f.l.position.x-player.pos.x, f.l.position.z-player.pos.z) - (f === keyFire ? 2 : 0); if(d < bd){ bd = d; best = f; } }
  if(best !== keyFire){ keyAmt -= dt*4; if(keyAmt <= 0){ keyAmt = 0; keyFire = best; if(best){ key.position.copy(best.l.position); key.position.y += .35; key.color.copy(best.l.color); } else key.intensity = 0; } }
  else if(keyFire) keyAmt = Math.min(1, keyAmt + dt*3);
  // smoke: curls of line rising off the open fires
  for(const sm of smokes){ const tt = (time*.2 + sm.ph) % 1, m = sm.m; m.visible = tt < .9;
    m.position.set(sm.x + Math.sin(tt*6 + sm.ph*9)*.5*tt, sm.y + tt*3.6, sm.z + Math.cos(tt*5 + sm.ph*7)*.4*tt);
    m.scale.setScalar((.35 + tt*1.3)*sm.s); m.rotation.set(1.2 + tt, time*.6 + sm.ph*6, tt*5); }
}
// the uncanny glow is local: it fades in as Agrippa comes near, and in first person a building between him and the thing shuts it off
const uncState = new Map();
function uncBlocked(ax, az, bx, bz){ const dx = bx - ax, dz = bz - az; for(const c of colliders){ if(c.off || Math.min(c.x1 - c.x0, c.z1 - c.z0) < 2.6) continue; if(bx > c.x0 - .3 && bx < c.x1 + .3 && bz > c.z0 - .3 && bz < c.z1 + .3) continue; let t0 = 0, t1 = 1, ok = true;
    for(const [o, d, lo, hi] of [[ax, dx, c.x0, c.x1], [az, dz, c.z0, c.z1]]){ if(Math.abs(d) < 1e-6){ if(o < lo || o > hi){ ok = false; break; } continue; } let ta = (lo - o)/d, tb = (hi - o)/d; if(ta > tb){ const q = ta; ta = tb; tb = q; } t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if(t0 > t1){ ok = false; break; } }
    if(ok) return true; } return false; }
function setUncanny(cam, time){
  const U = postMat.uniforms.unc.value, src = []; let n = 0, top = 0;
  if(place.key === 'town'){ for(const e of enemies) if(!e.dead && e.g.visible && !e.kind) src.push([e.pos.x, e.boss ? 2.2 : 1.3, e.pos.z, e.boss ? 3.2 : 1.7, e]); if(konrad.g.visible && fall < 2) src.push([konrad.g.position.x-.3,.9,konrad.g.position.z+.3,.7, konrad]); }
  else if(place.key === 'crypt') src.push([KX+2.2,2.4,-8.9,1.6, places.crypt]);
  for(const q of src){ if(n >= 6) break; const pd = Math.hypot(q[0] - player.pos.x, q[2] - player.pos.z), near = Math.min(1, Math.max(0, (27 - pd)/12)), want = near <= 0 ? 0 : (view === 'fp' && uncBlocked(player.pos.x, player.pos.z, q[0], q[2]) ? 0 : near*near*(3 - 2*near));
    const k = (uncState.get(q[4]) ?? 0) + (want - (uncState.get(q[4]) ?? 0))*.1; uncState.set(q[4], k); if(k < .02) continue;
    v3.set(q[0],q[1],q[2]); const dist = v3.distanceTo(cam.position), vz = -v3.clone().applyMatrix4(cam.matrixWorldInverse).z; v3.project(cam);
    if(v3.z > 1 || Math.abs(v3.x) > 1.3 || Math.abs(v3.y) > 1.3) continue; top = Math.max(top, k); postMat.uniforms.uncD.value[n] = vz;
    U[n++].set(v3.x*.5+.5, v3.y*.5+.5, k*(view === 'iso' ? q[3]/(2*isoZoom) : q[3]/(2*Math.tan(fpCam.fov*Math.PI/360)*dist))); }
  const any = n > 0; for(; n < 6; n++) U[n].z = 0;
  postMat.uniforms.slip.value = any ? top*(.22 + .18*Math.sin(time*6.3) + (Math.sin(time*1.7) > .96 ? .6 : 0)) : 0;
}

let last = performance.now(), nextT = 0;
function frame(now){
  if(Pause.on){ last = now; nextT = 0; requestAnimationFrame(frame); return; }
  // the picture is drawn no oftener than the chosen rate, whatever the screen can do
  if(SET.fps){ const iv = 1000/SET.fps; if(now < nextT - .6){ requestAnimationFrame(frame); return; } nextT = Math.max(nextT + iv, now - iv*.5); }
  // a slow machine takes the same seconds as a fast one: a long frame is played as up to four short steps, not as slow motion
  const real = Math.min(.2, (now-last)/1000), n = started ? Math.max(1, Math.min(4, Math.ceil(real/.05 - .001))) : 1; let dt = real/n; last = now; SAVE.tick(real); Perf.watch(real); if(Death.on){ Death.step(real); dt *= Death.slow; }
  const t0 = performance.now();
  if(started){ for(let i=0;i<n;i++) update(dt, now/1000 - (n-1-i)*dt); } else { const t = now/1000; isoCam.position.set(56+Math.sin(t*.1)*4,50,62); isoCam.lookAt(6,1,10);
    for(const f of fires){ f.l.intensity = f.base*(.85+.15*Math.sin(t*9+f.ph)); } }
  Perf.pre(); Guide.step(real); const t1 = performance.now(); Stats.begin(); render(now/1000); Stats.end(real, t1 - t0, performance.now() - t1);
  requestAnimationFrame(frame);
}

/* ---------- the opening: Histocracy Games, the age, the young man, the title ---------- */
