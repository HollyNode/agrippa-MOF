function update(dt, time){
  if(trans.on) stepTrans(dt);
  const locked = Death.on || (trans.on && (trans.ph === 0 || trans.t < .8));
  player.digT = Math.max(0, player.digT - dt);
  // player movement
  let mx = 0, mz = 0;
  if(player.climb){ climbStep(dt, !dlg.lines && !modal && !locked && !cine.on && !seq.length); player.guard = false; }   // on a ladder (255-climb)
  else if(!dlg.lines && !modal && !locked && player.digT <= 0 && !cine.on && !seq.length){
    const f = (keys.KeyW?1:0) - (keys.KeyS?1:0), s = (keys.KeyD?1:0) - (keys.KeyA?1:0);
    if(view === 'iso'){ const [ix, iz] = place.isoSide || ISO_SE; mx = (-ix*f + iz*s)*.7071; mz = (-iz*f - ix*s)*.7071; }   // W is up the screen, D to its right, from whichever side the camera looks
    else {
      if(keys.ArrowLeft) player.yaw += 2.2*dt; if(keys.ArrowRight) player.yaw -= 2.2*dt;
      if(keys.ArrowUp) pitch = clamp(pitch + 1.4*dt,-1.2,1.2); if(keys.ArrowDown) pitch = clamp(pitch - 1.4*dt,-1.2,1.2);
      const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw); mx = sy*f - cy*s; mz = cy*f + sy*s;
    }
    const m = Math.hypot(mx,mz), ox = player.pos.x, oz = player.pos.z;
    const gd = !!keys.KeyQ && player.sword && player.atkT < 0; if(gd && !player.guard) player.guardT = 0; player.guard = gd; if(gd) player.guardT += dt;
    if(m > 0){ mx /= m; mz /= m; const shift = (keys.ShiftLeft || keys.ShiftRight) && !(player.bleed > 0); if(shift && player.crouch) player.crouch = false; player.run = !!shift && !gd && player.atkT < 0;
      const sp = (player.run ? 8.6 : 5.2) * (player.atkT >= 0 ? .45 : 1) * (gd ? .5 : 1) * (1 - .55*player.cr) * (dream.st ? dream.slow : 1) * (LV.slow ? LV.slow() : 1);
      player.pos.x += mx*sp*dt; player.pos.z += mz*sp*dt; player.walk += dt*sp*1.9;
      if(view === 'iso' && player.atkT < 0){ let d = Math.atan2(mx,mz) - player.yaw; d = Math.atan2(Math.sin(d),Math.cos(d)); player.yaw += d*Math.min(1,dt*14); } }
    else { player.walk = 0; player.run = false; }
    resolve(player.pos, .45);
    if(place.heightAt){ const H = place.heightAt, hy = player.hy || 0, ok = (x, z) => stepOk(x, z, hy), nx = player.pos.x, nz = player.pos.z;      // a step is climbed one riser at a time; anything taller is a wall
      if(!ok(nx,nz)){ if(ok(nx,oz)) player.pos.z = oz; else if(ok(ox,nz)) player.pos.x = ox; else { player.pos.x = ox; player.pos.z = oz; } }
      player.hy = H(player.pos.x, player.pos.z); player.pos.y += (player.hy - player.pos.y)*Math.min(1, dt*12); }
    else if(player.pos.y || player.hy){ player.pos.y = 0; player.hy = 0; }
    // attack
    player.atkCd -= dt; player.castCd -= dt;
    if(wantAtk && LV.atk && LV.atk()) wantAtk = false; if(wantCast && LV.cast && LV.cast()) wantCast = false;
    if(wantAtk && player.atkCd <= 0 && !player.guard){
      if(player.sword || dream.arm){ player.swing = time - player.swingAt < 1.1 ? (player.swing+1)%3 : 0; player.swingAt = time; player.atkT = 0; player.atkCd = .46/(LV.arm ? LV.arm().quick : 1); player.hit = false; } else toast('You have no weapon. Earn one.', 1500);
    }
    if(wantCast && player.castCd <= 0){
      if(!player.sigil) toast('You know no art. Yet.', 1500);
      else if(player.mp < 18) toast('Your will is spent.', 1200);
      else { player.mp -= 18; player.castCd = .5;
        const d = fwd(); if(view === 'fp'){ d.y = Math.sin(pitch); d.normalize(); }
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(.24), glow(0xff2a18));
        m.position.copy(player.pos).addScaledVector(d,.8); m.position.y = 1.35; scene.add(m);
        bolts.push({m, d, life:1.6}); }
    }
  }
  else player.guard = false;
  wantAtk = wantCast = false;
  if(player.atkT >= 0){
    const arm = LV.arm ? LV.arm() : null; player.atkT += dt/.3*(arm ? arm.quick : 1);
    if(!player.hit && player.atkT > .42){ player.hit = true; const f = fwd();
      for(const e of enemies){ if(e.dead) continue; v3.subVectors(e.pos, player.pos); v3.y = 0; const d = v3.length();
        if(d < (arm ? arm.reach : 2.7) + (e.boss?.6:0) && (d < .9 || v3.normalize().dot(f) > .3)){ const amb = player.ambush && player.crouch && e.kind === 'man' && !e.dead; LV.hardBlow = !!amb; hurtEnemy(e, (13 + player.level*4)*(arm ? arm.dmg : 1)*(amb ? 2.2 : 1), d < .9 ? f : v3); LV.hardBlow = false; if(amb && !e.dead && e.state !== 'wait'){ e.state = 'stagger'; e.t = 0; } } } }
    if(player.atkT >= 1) player.atkT = -1;
  }
  player.mp = Math.min(player.maxMp, player.mp + 5*dt);
  player.hurtT = Math.max(0, player.hurtT - dt*2.2);

  // player pose
  player.cr += ((player.crouch ? 1 : 0) - player.cr)*Math.min(1, dt*9);
  pm.position.copy(player.pos); pm.rotation.y = player.yaw; const a = player.atkT; const dig = player.digT > 0; sword3.visible = player.sword && !dig; spade3.visible = dig;
  { let thr = false; if(player.sword) for(const e of enemies){ if(e.dead || (e.place || 'town') !== place.key || !(e.state === 'chase' || e.state === 'windup' || e.state === 'recover' || e.state === 'stagger')) continue; const dx = e.pos.x - player.pos.x, dz = e.pos.z - player.pos.z; if(dx*dx + dz*dz < 256){ thr = true; break; } }
    // the blade is only out while there is fighting: a cut, a guard, a hurt, or an enemy coming on; otherwise it hangs at his hip
    if(a >= 0 || player.guard || player.hurtT > 0 || thr) player.drawT = 3; else player.drawT = Math.max(0, (player.drawT || 0) - dt);
    player.dk = clamp((player.dk || 0) + (player.sword && player.drawT > 0 ? dt*6 : -dt*3.2), 0, 1); }
  if(AGR){ pm.scale.set(1,1,1); agPose(dt, time, a, dig); } else { pm.scale.y = 1 - .34*player.cr; pm.scale.x = pm.scale.z = 1 + .06*player.cr;
  const sw = Math.sin(player.walk)*(player.run ? 1 : .7); P.leg1.rotation.x = sw; P['leg-1'].rotation.x = -sw; P.arm1.rotation.x = -sw*.6;
  const armX = dig ? -1.2 + Math.sin(player.digT*16)*.7 : a >= 0 ? -2.7 + 2.5*Math.min(1,a*1.5) : (player.sword ? -.35 : sw*.6);
  P['arm-1'].rotation.x = player.guard ? -1.45 : armX; P['arm-1'].rotation.z = player.guard ? .95 : a >= 0 ? [-.5,-1.15,.95][player.swing]*(1-a) : 0; }
  { // first-person sword: three different cuts in rotation, a guard pose, and a carried pose that moves with the stride
    const REST = [.3,-.3,-.6,-.5,1.15,-.25], GUARD = [.1,-.2,-.56,-.35,1.2,1.15], AWAY = [-.1,-1.0,-.42,.7,1.15,-.25], dk = AGR ? player.dk*player.dk*(3 - 2*player.dk) : 1;
    const CUT = [ [[.36,-.02,-.52, .75,1.15,-.45],[.06,-.46,-.68,-1.75,1.0,.2]],        // overhead, falling to the left
                  [[.52,-.16,-.52,-.15,2.0,-1.35],[-.34,-.27,-.64,-.3,.15,-1.55]],      // flat cut, right to left
                  [[-.34,-.36,-.6,-.95,.25,1.1],[.48,-.1,-.56,.15,1.95,.85]] ][player.swing];   // rising backhand, left to right
    const ss = (e0,e1,x) => { x = clamp((x-e0)/(e1-e0),0,1); return x*x*(3-2*x); }, T = [];
    for(let i=0;i<6;i++){ let v = REST[i];
      if(player.guard) v = GUARD[i];
      else if(a >= 0){ const up = ss(0,.2,a), cut = ss(.2,.62,a), back = ss(.78,1,a), w = CUT[0][i] + (CUT[1][i]-CUT[0][i])*cut; v = REST[i] + (w-REST[i])*up*(1-back); }
      T.push(AWAY[i] + (v - AWAY[i])*dk); }
    const bob = Math.abs(Math.sin(player.walk*.5))*(player.run ? .05 : .02), sway = Math.sin(player.walk*.5)*(player.run ? .03 : .012), k = Math.min(1, dt*(a >= 0 ? 40 : 14));
    swordFP.position.x += (T[0] + sway - swordFP.position.x)*k; swordFP.position.y += (T[1] + (a >= 0 ? 0 : bob) + Math.sin(time*1.6)*.006 - .06*player.cr - swordFP.position.y)*k; swordFP.position.z += (T[2] - swordFP.position.z)*k;
    swordFP.rotation.x += (T[3] - swordFP.rotation.x)*k; swordFP.rotation.y += (T[4] - swordFP.rotation.y)*k; swordFP.rotation.z += (T[5] - swordFP.rotation.z)*k;
    player.roll = a >= 0 ? [-.03,.05,-.05][player.swing]*Math.sin(a*Math.PI) : 0; if(FPA) FPA.update(dt, time); }
  lantern.position.set(player.pos.x, player.pos.y + 1.9, player.pos.z);

  // bolts
  boltLight.intensity = 0;
  for(let i = bolts.length-1; i >= 0; i--){ const b = bolts[i]; b.life -= dt; b.m.position.addScaledVector(b.d, 24*dt); b.m.rotation.x += dt*9; b.m.rotation.y += dt*7;
    boltLight.position.copy(b.m.position); boltLight.intensity = 30;
    let gone = b.life <= 0 || b.m.position.y < .1 || blocked(b.m.position.x, b.m.position.z) && b.m.position.y < 6;
    for(const e of enemies){ if(e.dead || gone) continue; const dx = e.pos.x-b.m.position.x, dz = e.pos.z-b.m.position.z;
      if(dx*dx+dz*dz < (e.boss?1.7:1.0)){ hurtEnemy(e, 24 + player.level*5, v3.set(b.d.x,0,b.d.z).normalize()); gone = true; } }
    if(gone){ scene.remove(b.m); bolts.splice(i,1); } }

  // enemies
  if(!dlg.lines) for(const e of enemies){ if((e.place || 'town') !== place.key) continue;
    if(e.kind === 'man'){ updateMan(e, dt, time); continue; }
    if(e.state === 'dead'){ e.t += dt; const s = Math.max(0,1-e.t*1.6)*(e.boss?1.7:1); e.g.scale.set(s,s*(1+e.t*2),s); if(e.t > .65) e.g.visible = false; continue; }
    e.flash = Math.max(0, e.flash - dt); e.mat.emissive.setHex(e.flash > 0 ? 0xbfc8d0 : (e.boss ? (e.rage ? 0x5a1c10 : 0x2c1410) : 0x1c2732));
    e.pos.addScaledVector(e.kb, dt); e.kb.multiplyScalar(Math.max(0,1-dt*7));
    v3.subVectors(player.pos, e.pos); v3.y = 0; const d = v3.length(); if(d > 0) v3.multiplyScalar(1/d);
    if(e.state === 'idle'){ if(stage >= 3 && d < 15 - 8*player.cr) e.state = 'chase'; }
    else if(e.state === 'chase'){
      if(d > e.reach*.8) e.pos.addScaledVector(v3, e.speed*dt); else { e.state = 'windup'; e.t = 0; }
      if(e.pos.z > -11.2 && !e.boss && d > 22) { e.state = 'idle'; }
    } else if(e.state === 'windup'){ e.t += dt; if(e.t > (e.boss?.6:.5)){ e.state = 'recover'; e.t = 0; if(d < e.reach + .5) hurtPlayer(e.dmg); } }
    else if(e.state === 'recover'){ e.t += dt; if(e.t > .7) e.state = 'chase'; }
    // keep shades from stacking
    for(const o of enemies){ if(o === e || o.dead) continue; const dx = e.pos.x-o.pos.x, dz = e.pos.z-o.pos.z, dd = dx*dx+dz*dz; if(dd < 1.4 && dd > 1e-4){ const k = (1.18-Math.sqrt(dd))*.5/Math.sqrt(dd); e.pos.x += dx*k; e.pos.z += dz*k; } }
    resolve(e.pos, .5);
    if(e.state !== 'idle') e.g.rotation.y = Math.atan2(v3.x, v3.z);
    e.g.position.y = .12 + Math.sin(time*2.2 + e.ph)*.1;
    e.g.rotation.x = e.state === 'windup' ? -.35 : (e.state === 'recover' ? .3*(1-e.t/.7) : 0);
  }

  runSeq(dt); updateCathedral(dt); updateScenes(dt, time); updateSeb(dt, time); for(const f of LV.tick) f(dt, time); updateLife(dt, time); updateBanter(dt); Amb.update(dt); if(place.key === 'print') updatePress(time);
  // fires
  pitStep(time); riverStep(time, dt);
  for(const f of fires){ const n = .82 + .18*Math.sin(time*11 + f.ph) * Math.sin(time*6.3 + f.ph*2) + .08*Math.sin(time*23 + f.ph); f.l.intensity = f.base*n*(f === keyFire ? 1-.72*keyAmt : 1); if(f === keyFire) key.intensity = f.base*n*.72*keyAmt; f.f.scale.y = .8 + n*.4; f.f.rotation.y += dt*3; }
  updateAtmosphere(dt, time);
  if(rg.leaves){ if(wolf.q >= 1 && rg.t === undefined){ rg.t = 99; rg.ev = 9; rg.col.off = true; }       // already open in a game taken up again
    if(rg.t !== undefined && !rg.done){ rg.t += dt; rg.pose(rg.t); const E = [[0,'clank'],[2.05,'clank'],[2.2,'creak'],[6.3,'boom']]; while(rg.ev < E.length && rg.t >= E[rg.ev][0]){ try { rg.sfx(E[rg.ev][1]); } catch(e){} rg.ev++; } if(rg.t > 7.6) rg.done = true; } }
  if(!gate.open){ gate.ward.rotation.z += dt*.8; gate.light.intensity = 9 + Math.sin(time*3)*3; } else if(gate.leaves && !(gate.k >= 1)){ gate.k = Math.min(1, (gate.k || 0) + dt*.55); const e = gate.k*gate.k*(3 - 2*gate.k); gate.leaves[0].rotation.y = e*1.85; gate.leaves[1].rotation.y = -e*1.85; }

  // nearest interactable
  nearest = null; let best = 1e9;
  for(const m of marks){ m.rotation.y = time*1.6; m.position.y = m.userData.y + Math.sin(time*2.4 + m.userData.y)*.12; }
  for(const sp of spinners) sp.rotation.y += dt*.4;
  if(!dlg.lines && !modal && !ended && !trans.on && !cine.on && !seq.length && !player.climb && (!dream.st || (dream.st === 4 && dream.ph === 1))) for(const it of interactables){ if((it.place || 'town') !== place.key) continue; if(it.on && !it.on()) continue; const d = Math.hypot(it.pos.x-player.pos.x, it.pos.z-player.pos.z); if(d < it.r && d < best){ best = d; nearest = it; } }
  $('prompt').style.display = nearest ? 'block' : 'none'; if(nearest) $('pText').textContent = nearest.label();

  // marker
  const mp = place.key === 'town' ? (stage === 6 && bath < 1 ? hatchPos : stair > 0 && stair < 3 ? stairPos : stage === 2 && ambush < 3 ? lanePos : fall === 1 && stage === 5 ? konrad.g.position : stage === 0 && !metSeb ? tavernDoor : Q[stage][2]()) : null; marker.visible = !!mp;
  if(mp){ marker.position.set(mp.x, (stage === 4 ? 4.6 : 3) + Math.sin(time*3)*.15, mp.z); marker.rotation.y = time*2; }

  // cameras
  cine.k += ((cine.on ? 1 : 0) - cine.k)*Math.min(1, dt*3.2); cine.shake = Math.max(0, cine.shake - dt*1.6);
  const fx = player.pos.x + (cine.focus.x - player.pos.x)*cine.k, fz = player.pos.z + (cine.focus.z - player.pos.z)*cine.k, shx = (Math.random()-.5)*cine.shake, shy = (Math.random()-.5)*cine.shake;
  if(view === 'iso'){ const [ix, iz] = place.isoSide || ISO_SE, cy = climbCamY(dt); isoCam.position.set(fx+50*ix+shx, 50+shy+cy, fz+50*iz); isoCam.lookAt(fx+shx, 1+shy+cy, fz);
    if(cine.k > .004){ isoZoom = cine.z0 + (cine.zoom - cine.z0)*cine.k; setIso(); cine.zooming = true; } else if(cine.zooming){ cine.zooming = false; isoZoom = cine.z0; setIso(); } }
  else { if(cine.on){ let d = Math.atan2(cine.focus.x-player.pos.x, cine.focus.z-player.pos.z) - player.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); player.yaw += d*Math.min(1, dt*3); pitch += ((cine.pitch === undefined ? -.22 : cine.pitch) - pitch)*Math.min(1, dt*3); }
    fpCam.position.set(player.pos.x + shx*.5, player.pos.y + 1.68 - dream.drop - .72*player.cr + Math.abs(Math.sin(player.walk*.5))*(player.run ? .09 : .04), player.pos.z); fpCam.rotation.set(pitch, player.yaw + Math.PI, (player.roll || 0) + dream.roll); }

  // hud
  $('hp').style.width = clamp(player.hp/player.maxHp*100,0,100) + '%';
  $('mp').style.width = (player.maxMp ? player.mp/player.maxMp*100 : 0) + '%';
  $('xp').style.width = player.xp/(player.level*100)*100 + '%';
  $('rank').textContent = (player.sword ? 'Soldier of the Empire' : 'Recruit') + ' · Rank ' + player.level;
  $('purse').textContent = 'Purse — ' + coinText(player.coin) + (player.flask ? ' · wine ×' + player.flask + ' (H)' : '');
  $('hpN').textContent = Math.ceil(Math.max(0,player.hp)) + ' / ' + player.maxHp; $('mpN').textContent = player.maxMp ? Math.floor(player.mp) + ' / ' + player.maxMp : '';
  const cam = view === 'iso' ? isoCam : fpCam;
  for(const e of enemies){ if(e.dead || e.hp >= e.maxHp || place.key !== (e.place || 'town') || e.state === 'wait'){ e.bar.style.display = 'none'; continue; }
    v3.set(e.pos.x, e.boss ? 4.6 : 2.9, e.pos.z).project(cam);
    if(v3.z > 1 || v3.z < -1){ e.bar.style.display = 'none'; continue; }
    e.bar.style.display = 'block'; e.bar.style.left = (v3.x*.5+.5)*window.innerWidth + 'px'; e.bar.style.top = (-v3.y*.5+.5)*window.innerHeight + 'px';
    e.bar.firstChild.style.width = clamp(e.hp/e.maxHp*100,0,100) + '%'; }
}

