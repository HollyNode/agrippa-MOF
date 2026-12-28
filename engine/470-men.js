function spawnMan(x, z, o={}){
  const g = new THREE.Group(), mat = new THREE.MeshLambertMaterial({color:o.coat || 0x4a3a2c}), dk = M.dark, parts = {};
  box(.58,.7,.34,mat,0,1.16,0,g); box(.6,.1,.36,dk,0,.84,0,g,false);
  for(const s of [-1,1]){ const lg = new THREE.Group(); lg.position.set(s*.16,.82,0); g.add(lg); box(.22,.82,.25,dk,0,-.41,0,lg); parts['leg'+s] = lg; }
  for(const s of [-1,1]){ const a = new THREE.Group(); a.position.set(s*.4,1.46,0); g.add(a); box(.16,.62,.16,mat,0,-.3,0,a); parts['arm'+s] = a; }
  const h = new THREE.Mesh(new THREE.SphereGeometry(.2,10,8), M.skin); h.position.y = 1.72; h.castShadow = true; g.add(h);
  if(o.hat !== false) cyl(.3,.34,.1,o.leader ? M.red : dk,0,1.9,0,g,10).rotation.z = .12; else box(.42,.16,.42,dk,0,1.84,0,g,false);
  const w = new THREE.Group(); w.position.set(0,-.6,0); w.rotation.x = Math.PI/2; parts['arm-1'].add(w);
  if(o.weapon === 'knife'){ box(.05,.36,.02,L(0xd8d4c8),0,.26,0,w,false); box(.05,.14,.05,M.wood,0,0,0,w,false); }
  else if(o.weapon === 'none'){ }
  else if(o.weapon === 'sword'){ box(.07,.86,.02,L(0xd8d4c8),0,.5,0,w,false); box(.3,.05,.06,M.iron,0,.07,0,w,false); box(.05,.18,.05,M.wood,0,-.04,0,w,false); cyl(.26,.26,.05,M.iron,0,-.5,.12,parts.arm1,10).rotation.x = Math.PI/2; }
  else cyl(.07,.045,.95,M.wood,0,.4,0,w,6);
  g.position.set(x,0,z); g.visible = false; (o.place ? places[o.place].group : town).add(g);
  const bar = document.createElement('div'); bar.innerHTML = '<i></i>'; bar.style.display = 'none'; barsEl.appendChild(bar);
  const hp = o.hp || 46;
  const e = { kind:'man', place:o.place || 'town', g, mat, parts, home:new THREE.Vector3(x,0,z), pos:g.position, hp, maxHp:hp, dmg:o.dmg || 8, speed:o.speed || 3.5, reach:o.weapon === 'knife' ? 1.5 : 1.9,
    xp:o.xp || 30, state:'wait', t:0, cd:0, flash:0, kb:new THREE.Vector3(), bar, ph:Math.random()*6, dead:false, block:o.block || .12, leader:!!o.leader, breaks:!!o.breaks,
    vsSeb:!!o.vsSeb, side:Math.random() < .5 ? 1 : -1, walk:0, blockT:0, on:false, exit:o.exit || new THREE.Vector3(x,0,z+30), band:null, yaw:o.yaw || 0 };
  g.rotation.y = e.yaw; enemies.push(e); return e;
}
function rouse(band){ for(const e of band.men){ e.on = true; e.state = 'chase'; e.cd = Math.random()*.8; } }
function manOut(e, how){ e.dead = true; e.state = how; e.t = 0; e.bar.style.display = 'none'; gainXp(e.xp);
  const b = e.band; if(b && b.men.every(m => m.dead) && !b.over){ b.over = true; setTimeout(() => b.done && b.done(), 1100); } }
function hurtMan(e, dmg, dir, ally){
  if(e.dead || e.state === 'wait') return;
  if(!ally){ e.vsSeb = false; if(e.state === 'chase' && Math.random() < e.block){ e.blockT = .3; e.kb.copy(dir).multiplyScalar(3); toast('Turned aside.', 700); return; } }
  const hard = e.state === 'stagger' || LV.hardBlow; if(ally && LV.ally) dmg = LV.ally(dmg);
  e.hp -= dmg*(e.state === 'stagger' ? 1.7 : 1); e.flash = .14; e.kb.copy(dir).multiplyScalar(6);
  if(e.leader && e.hp <= e.maxHp*.2){ e.hp = Math.max(e.hp, 1); if(e.band) for(const o of e.band.men) if(!o.dead) manOut(o, 'flee'); manOut(e, 'yield'); }
  else if(e.breaks && e.hp <= e.maxHp*.3){ e.hp = Math.max(e.hp, 1); manOut(e, 'flee'); toast('He throws down his cudgel and runs.', 2200); }
  else if(e.hp <= 0){ if(!(LV.fell && LV.fell(e, hard, ally))){ manOut(e, 'down'); toast('He is down, and breathing.', 2000); } }
}
function updateMan(e, dt, time){
  const A = e.parts; e.flash = Math.max(0, e.flash - dt); e.blockT = Math.max(0, e.blockT - dt); e.mat.emissive.setHex(e.flash > 0 ? 0x9a968a : 0);
  if(e.state === 'wait' || e.state === 'gone') return;
  if(e.state === 'down'){ e.t += dt; const k = Math.min(1, e.t*4); e.g.rotation.x = -1.5*k; e.g.position.y = .14*k; A['arm-1'].rotation.x = -.4; return; }
  if(e.state === 'yield'){ e.t += dt; const k = Math.min(1, e.t*3); e.g.scale.y = 1 - .28*k; A['arm-1'].rotation.x = -.2; A.arm1.rotation.x = -2.6*k; A['arm-1'].rotation.z = 0; return; }
  if(e.state === 'flee'){ e.t += dt; v3.subVectors(e.exit, e.pos); v3.y = 0; const d = v3.length(); if(d > 0) v3.multiplyScalar(1/d);
    e.pos.addScaledVector(v3, 7*dt); resolve(e.pos, .45); e.g.rotation.y = Math.atan2(v3.x, v3.z); e.walk += dt*13; const sw = Math.sin(e.walk)*.9; A.leg1.rotation.x = sw; A['leg-1'].rotation.x = -sw;
    if(d < 1.5 || e.t > 5){ e.g.visible = false; e.state = 'gone'; } return; }
  e.pos.addScaledVector(e.kb, dt); e.kb.multiplyScalar(Math.max(0, 1 - dt*7)); e.cd -= dt;
  const foeSeb = e.vsSeb && metSeb && !seb.away, tp = foeSeb ? seb.g.position : player.pos;
  v3.subVectors(tp, e.pos); v3.y = 0; const d = v3.length(); if(d > 0) v3.multiplyScalar(1/d);
  let moving = false;
  if(e.state === 'chase'){
    if(e.wolf && e.cd <= 0 && d < 5.2){ e.state = 'windup'; e.t = 0; }
    else if(d > (e.wolf ? 3.4 : e.reach*.85)){ e.pos.addScaledVector(v3, e.speed*dt); moving = true; }
    else if(!e.wolf && e.cd <= 0 && (foeSeb || !enemies.some(o => o !== e && o.kind === 'man' && !o.vsSeb && (o.state === 'windup')))){ e.state = 'windup'; e.t = 0; }
    else { const cs = e.wolf ? 3.6 : 1.5; e.pos.x += -v3.z*e.side*cs*dt; e.pos.z += v3.x*e.side*cs*dt; moving = true; if(Math.random() < dt*(e.wolf ? .9 : .4)) e.side = -e.side; }
  } else if(e.state === 'windup'){ e.t += dt;
    if(e.wolf && e.t > .5 && !e.leapt){ e.leapt = true; e.kb.copy(v3).multiplyScalar(Math.min(17, d*5.2)); }
    if(e.t > (e.wolf ? .72 : e.wind || .6)){ e.state = 'recover'; e.t = 0; e.leapt = false;
      if(!foeSeb && d < e.reach + .55){
        if(player.guard && player.guardT < .32){ e.state = 'stagger'; e.kb.copy(v3).multiplyScalar(-5); toast('Turned! He is open.', 1100); }
        else hurtPlayer(e.dmg); } }
  } else if(e.state === 'recover'){ e.t += dt; if(e.wolf && e.t > .25 && !e.back){ e.back = true; e.kb.copy(v3).multiplyScalar(-9); } if(e.t > (e.wolf ? .55 : .8)){ e.state = 'chase'; e.back = false; e.cd = e.wolf ? .7 + Math.random()*.8 : .5 + Math.random()*.9; } }
  else if(e.state === 'stagger'){ e.t += dt; if(e.t > 1.4){ e.state = 'chase'; e.cd = .4; } }
  for(const o of enemies){ if(o === e || o.dead) continue; const dx = e.pos.x-o.pos.x, dz = e.pos.z-o.pos.z, dd = dx*dx+dz*dz; if(dd < 1.4 && dd > 1e-4){ const k = (1.18-Math.sqrt(dd))*.5/Math.sqrt(dd); e.pos.x += dx*k; e.pos.z += dz*k; } }
  resolve(e.pos, .45); e.g.rotation.y = Math.atan2(v3.x, v3.z);
  if(moving) e.walk += dt*8; const sw = moving ? Math.sin(e.walk)*.6 : 0; A.leg1.rotation.x = sw; A['leg-1'].rotation.x = -sw; A.arm1.rotation.x = e.blockT > 0 ? -1.5 : -sw*.5;
  A['arm-1'].rotation.x = e.state === 'windup' ? -2.9*Math.min(1, e.t/.45) : e.state === 'recover' ? -2.9 + 2.7*Math.min(1, e.t*5) : e.blockT > 0 ? -1.4 : -.35;
  A['arm-1'].rotation.z = e.blockT > 0 ? .9 : 0; e.g.rotation.x = e.state === 'stagger' ? -.22 : e.wolf ? (e.state === 'windup' ? (e.t < .5 ? .62 : .2) : .42) : 0; e.g.position.y = e.wolf && e.state === 'windup' && e.t > .5 ? .35 : 0; if(e.wolf){ A.arm1.rotation.x = e.state === 'windup' ? -2.4 : -.9 - sw*.6; if(e.state !== 'windup' && e.state !== 'recover') A['arm-1'].rotation.x = -.9 + sw*.6; }
}

/* ---------- the ferry stair, and the edge of the wood ---------- */
