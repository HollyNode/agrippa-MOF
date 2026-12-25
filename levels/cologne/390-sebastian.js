// ---- Sebastian, at his shoulder ----
const seb = { g:robed({robe:M.cloth, hat:M.red, hatR:.3, tall:1}), cd:0, away:true };
seb.arm = new THREE.Group(); seb.arm.position.set(-.34,1.4,0); seb.g.add(seb.arm); box(.07,.8,.03,L(0xd8d4c8),0,-.55,.3,seb.arm).rotation.x = Math.PI/2.4;
seb.g.visible = false; seb.g.position.set(-31,0,55.5);
function updateSeb(dt, time){
  if(!metSeb || fin.done) return; if(LV.seb && LV.seb(dt, time)) return; if(place.key !== 'town' && !place.follow){ seb.away = true; return; }
  { const grp = place.key === 'town' ? town : place.group; if(seb.g.parent !== grp){ grp.add(seb.g); seb.away = true;
    // he was made inside whichever place was being built at the time, and Perf froze his matrix there; moved, he must be redrawn where he stands
    seb.g.traverse(o => { o.matrixAutoUpdate = true; }); } }
  if(climbSeb(dt, time)) return;                                      // a place with ladders and ledges (255-climb); none in Level 1
  const s = seb.g.position;
  if(seb.hold){ s.copy(seb.hold); seb.away = false; seb.g.rotation.y = seb.holdYaw; seb.arm.rotation.x = -1.25; return; }
  if(seb.away || Math.hypot(s.x-player.pos.x, s.z-player.pos.z) > 30){ s.set(player.pos.x-1.2,0,player.pos.z+1.2); resolve(s,.4); seb.away = false; }
  let tgt = null, best = 90; for(const e of enemies){ if(e.dead || e.state === 'idle' || e.state === 'wait') continue; const dd = (e.pos.x-player.pos.x)**2 + (e.pos.z-player.pos.z)**2; if(dd < best){ best = dd; tgt = e; } }
  seb.cd -= dt; const goal = tgt ? tgt.pos : player.pos, keep = tgt ? 1.7 : 2.3;
  const dx = goal.x-s.x, dz = goal.z-s.z, d = Math.hypot(dx,dz);
  if(d > keep){ const sp = Math.min(6.2, 2.5+d)*dt; s.x += dx/d*sp; s.z += dz/d*sp; resolve(s,.4); seb.g.rotation.y = Math.atan2(dx,dz); s.y = Math.abs(Math.sin(time*9))*.05; }
  else { s.y = 0; if(tgt && seb.cd <= 0){ seb.cd = 1.1; seb.arm.rotation.x = -1.9; hurtEnemy(tgt, 7, v3.set(dx,0,dz).normalize(), true); } }
  seb.arm.rotation.x += (0-seb.arm.rotation.x)*Math.min(1,dt*7);
}

/* ================= St Christopher; the alley, the Unicorn key and the still-room ================= */
interactables.push({ place:'cathedral', pos:new THREE.Vector3(CX+8.3,0,16.9), r:2.2, on:() => !!window.STATUE_CHRISTOPHER, label:() => 'Study the statue', act(){ say('sebastian-01', [
  ['The statue','St Christopher: the giant who carried a child across a river and found he had the weight of the world on his shoulder. Travellers look on him at daybreak. It is said that no one who has seen him dies that day unshriven.'],
  [AG,'A patron for men on the road. I had better look at him well. I march at dawn.']],
  () => { if(lore('Art','St Christopher','The giant who bore the Christ child across the river. Patron of travellers; to see him in the morning is to be safe until night.')) toast('Journal: St Christopher', 2000); }); } });

