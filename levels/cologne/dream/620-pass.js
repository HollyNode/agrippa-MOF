mkPlace('pass', { bounds:[PSX-17,PSX+17,-11.5,7.2], zoom:11, music:'crypt', label:'Above the pass road · Wallachia', title:'The Pass Road', sub:'A drill, with staves. The last light of the afternoon', mist:.3, grade:[4.6,.74] });
build(places.pass, pl => {
  root.add(new THREE.HemisphereLight(0xa6b0c4, 0x4e525e, 1));
  const snow = L(0xdfe4ea), rock = L(0x6a6c70), rockD = L(0x4c4e54), pine = L(0x1f3326), fur = L(0x2a221a), timber = L(0x6b5238);
  collide(PSX-3,-11.2,PSX-1,-9.6);   // the scenery of the pass is built further down, once the castle's helpers exist
  { const r0 = root, g = robed({robe:L(0x3f3a34), hat:fur, hatR:.25, tall:1.06}); cyl(.26,.3,.42,fur,0,1.34,0,g,9); cyl(.03,.03,2.6,timber,.42,1.3,.1,g,5); box(.06,.3,.02,M.iron,.42,2.72,.1,g,false); g.position.set(PSX-.2,0,-9.6); g.rotation.y = .1; collide(PSX-.5,-9.9,PSX+.1,-9.3); }
  { const g = new THREE.Group(), bk = L(0x08080a); const body = new THREE.Mesh(new THREE.CapsuleGeometry(.2,.5,4,10), bk); body.rotation.z = .95; body.position.set(-.05,.42,0); g.add(body); const hd = new THREE.Group(); hd.position.set(.22,.84,0); hd.add(new THREE.Mesh(new THREE.SphereGeometry(.16,10,8), bk)); box(.26,.11,.13,bk,.2,-.04,0,hd,false); for(const sz of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.055,.18,5), bk); er.position.set(-.04,.17,sz*.09); hd.add(er); const ey = new THREE.Mesh(new THREE.SphereGeometry(.022,6,5), glow(0xffb040)); ey.position.set(.12,.05,sz*.075); hd.add(ey); } g.add(hd);
    for(const sz of [-.12,.12]){ box(.09,.5,.09,bk,.2,.25,sz,g,false); box(.3,.1,.12,bk,-.2,.06,sz*1.4,g,false); } g.position.set(PSX-4.3,0,-9.4); g.rotation.y = -1.2; g.scale.setScalar(1.25); root.add(g); pl.dog = g; pl.dogHead = hd; }
  { const n = 600, pos = new Float32Array(n*3); for(let i=0;i<n;i++){ pos[i*3] = (Math.random()-.5)*34; pos[i*3+1] = Math.random()*12; pos[i*3+2] = (Math.random()-.5)*34; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos,3)); pl.snow = new THREE.Points(g, new THREE.PointsMaterial({color:0xffffff, size:.07, transparent:true, opacity:.8, depthWrite:false})); pl.snow.frustumCulled = false; root.add(pl.snow); noHatch.push(pl.snow); }
});
{ const r0 = root; root = places.pass.group; pass.cover = [doorMark(PSX-9,2,1.2), doorMark(PSX-1,2,1.1), doorMark(PSX+7,2,1.3)]; pass.rally = doorMark(PSX-2,3,-8.6); root = r0; pass.cover.forEach(m => m.visible = false); pass.rally.visible = false; }
for(let i=0;i<3;i++){ const e = spawnMan(PSX-17-i*2.6, 5, { place:'pass', coat:[0x5a4a38,0x4f4436,0x62503a][i], hat:false, hp:70, dmg:5, speed:4.1, block:0, xp:1, yaw:Math.PI/2 }); e.g.visible = true; const cap = new THREE.Mesh(new THREE.SphereGeometry(.23,8,6,0,6.283,0,1.6), L(0x2a221a)); cap.position.y = 1.78; e.g.add(cap); pass.men.push(e); }
const ps = (x, z, r, label, act, on) => interactables.push({ place:'pass', pos:new THREE.Vector3(PSX+x,0,z), r, on, label:() => label, act });
ps(-.2, -9.6, 1.9, 'Speak with the captain', () => say('pass-01', [[DRAG, pass.mode === 'raid' ? 'Lie up. The last man. The traces. Then here. Go.' : pass.L >= 4 ? 'Go down and eat. Tomorrow it is iron.' : pass.L === 1 ? 'Down behind a stone, near the track, and let them go by. That is all. It is harder than it sounds.' : pass.L === 2 ? 'The last man. Let two go by you, then step out behind the third.' : 'Strike the last man and run for this stone. Do not stay.']]), () => pass.L >= 1 && pass.run !== 'chase');
ps(-4.3, -9.4, 1.6, 'Look at the dog', () => say('pass-02', pass.mode === 'raid' ? [[MONS,'This one is not a drill. I can give you a wrong turn back. I cannot make it not hurt.']] : pass.L >= 4 ? [[MONS,'You run very well. Do not be ashamed of it. It is most of what he knows.'],[AG,'Who? The captain?'],[MONS,'The one in the tower.']] : [[MONS,'I am only watching. Go on. They are waiting to be ambushed.']]), () => pass.run !== 'chase');
ps(-2, -7.6, 2.4, 'Go back down to the fire', () => { $('seen').style.display = 'none'; travel('poenari', DX+6, -.6, Math.PI/2); }, () => pass.L >= 4 && pass.mode !== 'raid');
function passReset(wait){ pass.run = 'pause'; pass.t = wait === undefined ? 1.6 : wait; pass.x = -17; pass.spot = 0; pass.passed = false; pass.near = false; pass.rally.visible = false;
  pass.men.forEach((e, i) => { e.dead = false; e.on = false; e.state = 'wait'; e.hp = e.maxHp; e.t = 0; e.kb.set(0,0,0); e.flash = 0; e.bar.style.display = 'none'; e.g.visible = true; e.g.rotation.set(0,Math.PI/2,0); e.g.scale.y = 1; e.pos.set(PSX-17-i*2.6, 0, 5); e.out = false; }); }
function passFail(lines){ pass.men.forEach(e => { if(!e.dead) e.state = 'wait'; }); pass.run = 'talk'; if(pass.hp0) player.hp = pass.hp0; say('pass-03', lines, () => passReset()); }
function passStrike(){ const f = fwd(); let tgt = -1, bd = 3;
  pass.men.forEach((e, i) => { if(e.out) return; const dx = e.pos.x-player.pos.x, dz = e.pos.z-player.pos.z, d = Math.hypot(dx,dz); if(d < bd && (d < .9 || (dx*f.x + dz*f.z)/d > .3)){ bd = d; tgt = i; } });
  if(tgt < 0) return;
  if(pass.L === 1) return passFail([[DRAG,'Not yet! First you learn to lie still. Go back and do nothing, and do it well.']]);
  if(tgt !== 2 || pass.spot > .65) return passFail(tgt !== 2 ? [[DRAG,'Not the front! Now you have two men behind you and both of them awake. The last man, Radu. The last.']] : [['Neagu','He heard you coming, Radu. So did I, and I am half deaf.']]);
  const e = pass.men[2]; e.out = true; e.g.rotation.x = -1.5; e.pos.y = .14; cine.shake = .25;
  if(pass.L === 2){ pass.run = 'talk'; say('pass-04', [
      ['Vlaicu','God\'s wounds, Radu. That was my kidney.'],
      [DRAG,'That is the blow. One, perhaps two, and then you are finished in that place, whatever is still standing.'],
      [DRAG,'Third thing, and it is the one that keeps you alive. When you have struck, you run. Up to the stone where I am standing. You do not look back and you do not stay to win.'],
      [AG,'Everything I was ever taught of war says that a man stands. Nobody here has heard of it.']], () => { pass.L = 3; refreshQuest(); passReset(); }); }
  else { pass.run = 'chase'; pass.hp0 = player.hp; pass.hpL = player.hp; pass.hits = 0; pass.rally.visible = true; pass.cover.forEach(m => m.visible = false); for(const o of pass.men) if(!o.out){ o.on = true; o.state = 'chase'; o.cd = .5 + Math.random()*.5; } toast('Run. The stone, up the hill.', 3000); } }
function updatePass(dt, time){ const pl = places.pass;
  { const sp = pl.snow.geometry.attributes.position; for(let i=0;i<sp.count;i++){ let y = sp.getY(i) - dt*(.9 + (i%5)*.12); if(y < 0) y += 12; sp.setY(i, y); } sp.needsUpdate = true; pl.snow.position.set(player.pos.x, 0, player.pos.z);
    const dg = pl.dog, ang = Math.atan2(player.pos.x-dg.position.x, player.pos.z-dg.position.z) - dg.rotation.y - Math.PI/2; pl.dogHead.rotation.y += (clamp(Math.atan2(Math.sin(ang),Math.cos(ang)), -1.2, 1.2) - pl.dogHead.rotation.y)*Math.min(1, dt*2.5);
    const th = player.atkT >= 0 ? Math.sin(Math.min(1,player.atkT)*Math.PI) : 0; raduFP.position.set(.36 - th*.16, -.34 + th*.1 + Math.abs(Math.sin(player.walk*.5))*.02 - .05*player.cr, -.62 - th*.5); raduFP.rotation.x = -.32 - th*1.05; raduFP.rotation.z = -.1 + th*.12; }
  if(trans.on) return;
  if(pass.mode === 'raid') return updateRaid1(dt, time);
  if(pass.L === 0){ if(dlg.lines) return; pass.L = .5; dream.arm = true; say('pass-05', [
      [DRAG,'This is the pass road, near enough. Neagu and two more will walk it. Today they are Dan\'s men, and God forgive them.'],
      [DRAG,'First thing. You do not fight. You lie where you can see the track and they cannot see you, and you let them go by. Get down behind a stone and stay down.']], () => { pass.L = 1; refreshQuest(); passReset(2.5); toast('C to crouch. The marks show good cover.', 4200); }); return; }
  if(pass.L < 1 || dlg.lines) return;
  if(player.hit && !pass.hs){ pass.hs = true; if(pass.run === 'march') passStrike(); } if(player.atkT < 0) pass.hs = false;
  const marching = pass.run === 'march'; pass.cover.forEach(m => m.visible = pass.L < 4 && pass.run !== 'chase'); $('seen').style.display = marching ? 'block' : 'none';
  if(pass.run === 'pause'){ pass.t -= dt; if(pass.t <= 0 && pass.L < 4) pass.run = 'march'; }
  else if(marching){ pass.x += 2.3*dt; let spotted = false; const R = player.crouch ? 3 : 10;
    pass.men.forEach((e, i) => { if(e.out) return; e.pos.set(PSX + pass.x - i*2.6, Math.abs(Math.sin(time*7 + i))*.03, 5); e.g.rotation.y = Math.PI/2; const sw = Math.sin(time*7 + i*2)*.55; e.parts.leg1.rotation.x = sw; e.parts['leg-1'].rotation.x = -sw; e.parts.arm1.rotation.x = -sw*.5; e.parts['arm-1'].rotation.x = -.35;
      const vx = player.pos.x-e.pos.x, vz = player.pos.z-e.pos.z, vd = Math.hypot(vx,vz); let da = Math.atan2(vx,vz) - Math.PI/2; da = Math.abs(Math.atan2(Math.sin(da), Math.cos(da)));
      const sees = vd < R && da < 1.0 && !segBlocked(e.pos.x,e.pos.z,player.pos.x,player.pos.z,pl.cols), hears = player.run && player.walk !== 0 && vd < 6;
      if(sees || hears){ spotted = true; pass.spot += dt*(sees ? (player.crouch ? .9 : 1.9)*(1.5 - vd/R) : 1.2); } });
    if(!spotted) pass.spot = Math.max(0, pass.spot - dt*.4);
    $('seenB').style.width = Math.min(100, pass.spot*100) + '%'; $('seenT').textContent = pass.spot <= 0 ? (player.crouch ? 'Unseen · crouched' : 'Unseen · standing') : spotted ? 'A head is turning your way' : 'They are listening';
    const rearX = PSX + pass.x - 5.2; if(!pass.passed && rearX > player.pos.x + .6){ pass.passed = true; pass.near = player.crouch && Math.abs(player.pos.z - 5) <= 5.6 && Math.abs(player.pos.x-PSX) < 14; }
    if(pass.spot >= 1) passFail([['Neagu','I see you, Radu. So would a blind priest.']]);
    else if(pass.x > 21){ if(pass.L === 1){ if(pass.near){ pass.run = 'talk'; say('pass-06', [
            [DRAG,'Good. They went by you and never knew. That is nine parts of it.'],
            [DRAG,'Second thing. When they come again, let the first two go by. Step out behind the last man and put him down. The last man. Nobody is looking at him.']], () => { pass.L = 2; refreshQuest(); passReset(); }); }
          else passFail([[DRAG,'Nearer, and lower. A man who cannot reach the track is only a man lying in the snow.']]); }
        else passFail([[DRAG, pass.L === 2 ? 'They are gone, and you are still behind your stone. The last man, as he goes by.' : 'Again. Strike the last man, and then run.']]); } }
  else if(pass.run === 'chase'){ if(player.hp < pass.hpL - .5) pass.hits++; pass.hpL = player.hp;
    if(pass.hits >= 2 || player.hp < 14) passFail([[DRAG,'You stayed. Two of them and one of you, and you stayed. That is how I lose a man every week.']]);
    else if(Math.hypot(player.pos.x-(PSX-2), player.pos.z+8.6) < 2.3){ pass.men.forEach(e => { if(!e.dead) e.state = 'wait'; e.bar.style.display = 'none'; }); pass.run = 'talk'; pass.rally.visible = false; player.hp = pass.hp0; say('pass-07', [
        [DRAG,'There. They will follow thirty paces into the trees and stop, because the trees belong to us. Tomorrow we do it with iron.'],
        [AG,'It is not cowardice. It is arithmetic.']], () => { pass.L = 4; pass.run = 'done'; dream.lessons = true; refreshQuest(); lore('The Dragon','The Three Things','Lie up unseen. Strike the last man. Be gone before the rest have turned. So forty men fight four hundred in the passes above the Argeș.',50); }); } }
}

/* ================= Son of the Dragon, stage 4: the two raids, and the row of stakes ================= */
const RETRY = () => [[MONS, dream.retried ? 'No. Again.' : 'No. That is not how it went, and I have gone to some trouble over this. Again.']];
function revive(e, x, z, yaw){ e.dead = false; e.on = false; e.state = 'wait'; e.hp = e.maxHp; e.t = 0; e.kb.set(0,0,0); e.flash = 0; e.bar.style.display = 'none'; e.g.visible = true; e.g.rotation.set(0, yaw || 0, 0); e.g.scale.y = 1; e.pos.set(x, 0, z); e.out = false; }
function stride(e, x, z, yaw, time, k){ e.pos.set(x, Math.abs(Math.sin(time*7 + k))*.03, z); e.g.rotation.y = yaw; const sw = Math.sin(time*7 + k*2)*.55; e.parts.leg1.rotation.x = sw; e.parts['leg-1'].rotation.x = -sw; e.parts.arm1.rotation.x = -sw*.5; e.parts['arm-1'].rotation.x = -.35; }
function watches(e, yaw, cols){ const R = player.crouch ? 3 : 10, vx = player.pos.x-e.pos.x, vz = player.pos.z-e.pos.z, vd = Math.hypot(vx,vz); let da = Math.atan2(vx,vz) - yaw; da = Math.abs(Math.atan2(Math.sin(da), Math.cos(da)));
  if(vd < R && da < 1.0 && !segBlocked(e.pos.x,e.pos.z,player.pos.x,player.pos.z,cols)) return (player.crouch ? .9 : 1.9)*(1.5 - vd/R); return player.run && player.walk !== 0 && vd < 6 ? 1.2 : 0; }
function struckMan(list){ const f = fwd(); let tgt = -1, bd = 3; list.forEach((e, i) => { if(e.dead) return; const dx = e.pos.x-player.pos.x, dz = e.pos.z-player.pos.z, d = Math.hypot(dx,dz); if(d < bd && (d < .9 || (dx*f.x + dz*f.z)/d > .3)){ bd = d; tgt = i; } }); return tgt; }
function meter(v, spotted){ $('seen').style.display = 'block'; $('seenB').style.width = Math.min(100, v*100) + '%'; $('seenT').textContent = v <= 0 ? (player.crouch ? 'Unseen · crouched' : 'Unseen · standing') : spotted ? 'A head is turning your way' : 'They are listening'; }
const turban = e => { const t = new THREE.Mesh(new THREE.SphereGeometry(.25,8,6), L(0xe6dfcc)); t.scale.y = .7; t.position.y = 1.92; e.g.add(t); };

/* ---- the first raid: Dan's train on the pass road ---- */
const raid = { st:0, cx:-22, t:0, spot:0, hs:false, wag:[], ox:[], dan:[], van:[], cutPos:new THREE.Vector3(PSX,0,5) };
build(places.pass, pl => { const wd = L(0x5c452e), cv = L(0xc9c2b0), oxm = L(0x4a3626);
  for(let i=0;i<3;i++){ const g = new THREE.Group(); box(2.7,.7,1.3,wd,0,1.0,0,g); const tl = new THREE.Mesh(new THREE.CylinderGeometry(.68,.68,2.6,12), cv); tl.rotation.z = Math.PI/2; tl.scale.x = 1.25; tl.position.y = 1.4; tl.castShadow = true; g.add(tl);
    for(const [wx,wz] of [[-.9,.72],[.9,.72],[-.9,-.72],[.9,-.72]]){ const w = cyl(.5,.5,.1,L(0x2a1c12),wx,.5,wz,g,12); w.rotation.x = Math.PI/2; }
    if(i === 2) box(.8,.5,.6,L(0x33302c),-.6,1.6,0,g,false);
    const ox = new THREE.Group(); box(2,.06,.06,wd,2.2,.9,0,ox,false); for(const oz of [-.42,.42]){ box(1.3,.75,.5,oxm,2.6,.85,oz,ox); box(.4,.4,.36,oxm,3.4,1.05,oz,ox,false); for(const lx of [2.15,3.05]) box(.14,.5,.14,oxm,lx,.25,oz,ox,false); } g.add(ox);
    g.visible = false; root.add(g); raid.wag.push(g); raid.ox.push(ox); } });
for(let i=0;i<3;i++){ const e = spawnMan(PSX-60, 5, { place:'pass', coat:0x6a2a22, weapon:'sword', hp:46, dmg:9, speed:3.9, block:.1, xp:20, yaw:Math.PI/2 }); raid.dan.push(e); }
for(let i=0;i<4;i++){ const e = spawnMan(PSX-60, 5, { place:'pass', coat:0x2f3550, weapon:'sword', hp:50, dmg:10, speed:4.2, block:.15, xp:20, yaw:Math.PI/2 }); raid.van.push(e); }
interactables.push({ place:'pass', pos:raid.cutPos, r:2.6, on:() => pass.mode === 'raid' && raid.st === 2 && !raid.cut, label:() => 'Cut the traces', act(){ raid.cut = true; raid.oxT = 0; toast('The traces are cut. The oxen go on without their wagon. Now the stone.', 3600); } });
function raid1Reset(){ raid.cx = -24; raid.spot = 0; raid.alarm = false; raid.cut = false; raid.t = 0; raid.w3 = null; pass.rally.visible = false;
  raid.dan.forEach(e => revive(e, PSX-60, 5, Math.PI/2)); raid.van.forEach(e => revive(e, PSX-60, 5, Math.PI/2)); raid.wag.forEach(g => g.visible = true); raid.ox.forEach(o => o.position.set(0,0,0));
  revive(pass.men[0], PSX-5.2, 2.15, 0); revive(pass.men[1], PSX+3.1, 2.25, 0); pass.men[0].g.scale.y = pass.men[1].g.scale.y = .7; pass.men[2].g.visible = false; raid.st = 1; }
function raid1Retry(){ [...raid.dan, ...raid.van].forEach(e => { if(!e.dead) e.state = 'wait'; }); raid.st = 9; if(raid.hp0) player.hp = raid.hp0; say('pass-08', RETRY(), () => { dream.retried = true; raid1Reset(); }); }
function updateRaid1(dt, time){ const pl = places.pass, T = Math.PI/2;
  if(raid.st === 0){ if(dlg.lines) return; raid.st = 9; dream.arm = true; raid.hp0 = player.hp; say('pass-09', [
      [DRAG,'No staves today. That is Dan\'s train on the road. Saxon wagons, and the last of them carries the pay chest.'],
      [DRAG,'The same three things. Lie up. Take the last man of the rear guard; Stoica and Neagu will have the other two. Then cut the traces of the last wagon and be gone. The head of that column will come back, and there are a great many of them.']], () => { raid1Reset(); refreshQuest(); }); return; }
  if(raid.st === 9 || raid.st === 4 || dlg.lines) return;
  if(player.hit && !raid.hs){ raid.hs = true; if(raid.st === 1){ const i = struckMan(raid.dan); if(i === 2 && raid.spot < .65){ manOut(raid.dan[2], 'down'); cine.shake = .25; raid.st = 2; raid.t = 0; raid.w3 = Math.max(PSX-13, Math.min(raid.wag[2].position.x, PSX+12)); raid.wag[2].position.x = raid.w3; raid.wag[2].visible = true; raid.dan[0].on = raid.dan[1].on = true; raid.dan[0].state = raid.dan[1].state = 'chase'; pass.men[0].g.scale.y = pass.men[1].g.scale.y = 1; pass.cover.forEach(m => m.visible = false); }
      else if(i >= 0 || struckMan(raid.van) >= 0) return raid1Retry(); } } if(player.atkT < 0) raid.hs = false;
  raid.cx += 2.4*dt; const show = (o, x) => { o.visible = Math.abs(x-PSX) < 21; };
  raid.wag.forEach((g, i) => { if(i === 2 && raid.w3 !== null) return; const x = PSX + raid.cx - 9 - i*6.5; g.position.set(x, Math.sin(time*5 + i)*.015, 5); show(g, x); });
  raid.cutPos.set(raid.wag[2].position.x + 1.6, 0, 5); if(raid.st === 2 && !raid.cut) raid.wag[2].visible = true;
  if(raid.cut){ raid.oxT += dt; raid.ox[2].position.x += 3.2*dt; if(raid.oxT > 9) raid.ox[2].position.x = 400; }
  if(raid.st === 1){ let sp = 0; pass.cover.forEach(m => m.visible = true);
    raid.van.forEach((e, j) => { const x = PSX + raid.cx - j*1.7; stride(e, x, 5 + (j%2 ? .5 : -.5), T, time, j); show(e.g, x); sp = Math.max(sp, e.g.visible ? watches(e, T, pl.cols) : 0); });
    raid.dan.forEach((e, k) => { const x = PSX + raid.cx - 29.5 - k*2.6; stride(e, x, 5, T, time, k+4); show(e.g, x); sp = Math.max(sp, e.g.visible ? watches(e, T, pl.cols) : 0); });
    if(sp > 0) raid.spot += dt*sp; else raid.spot = Math.max(0, raid.spot - dt*.4); meter(raid.spot, sp > 0);
    if(raid.spot >= 1 || PSX + raid.cx - 34.7 > Math.max(player.pos.x + 9, PSX + 10)) raid1Retry(); }
  else if(raid.st === 2){ raid.t += dt; $('seen').style.display = 'none';
    raid.van.forEach((e, j) => { if(raid.alarm) return; const x = PSX + raid.cx - j*1.7; stride(e, x, 5, T, time, j); show(e.g, x); });
    [0,1].forEach(a => { const al = pass.men[a], d = raid.dan[a]; if(d.dead){ al.parts['arm-1'].rotation.x = -.35; return; } const k = Math.min(1, dt*4.5); al.pos.x += (d.pos.x - .9 - al.pos.x)*k; al.pos.z += (d.pos.z - .5 - al.pos.z)*k; al.g.rotation.y = Math.atan2(d.pos.x-al.pos.x, d.pos.z-al.pos.z); al.parts['arm-1'].rotation.x = -2.6*Math.abs(Math.sin(time*9));
      if(raid.t > 1.3 + a*.7){ manOut(d, 'down'); } });
    if(raid.t > 4.2 && !raid.alarm){ raid.alarm = true; pass.rally.visible = true; raid.van.forEach((e, j) => { revive(e, PSX+18.5+j*1.3, 4.4+(j%2)*1.2, -T); e.on = true; e.state = 'chase'; e.cd = .6 + j*.3; }); toast('The head of the column has turned back. ' + (raid.cut ? 'Run for the stone.' : 'Cut the traces and go.'), 4200); }
    if(player.hp < 14) return raid1Retry();
    if(Math.hypot(player.pos.x-(PSX-2), player.pos.z+8.6) < 2.3){ if(!raid.cut){ if(!raid.warn || time - raid.warn > 5){ raid.warn = time; toast('Captain Dragomir: “And the wagon? Go back and cut it loose.”', 3200); } }
      else { raid.st = 4; raid.van.forEach(e => { if(!e.dead) e.state = 'wait'; e.bar.style.display = 'none'; }); pass.rally.visible = false; player.hp = raid.hp0; say('pass-10', [
        [DRAG,'There. One wagon of Saxon silver, and nobody of ours to bury. Hold out your hand.'],
        ['The pass','A wolf\'s tooth, drilled, on a greasy cord.'],
        [DRAG,'Every man of mine wears one after his first wagon. It does nothing. Wear it anyway.'],
        [AG,'I will.'],
        [DRAG,'Sleep while there is light. Tonight we go down to the ford. There are men there buying boys for the Sultan, and I want the boys.']],
        () => { dream.tooth = true; dream.raid1 = true; refreshQuest(); travel('hollow', HX, 11.2, Math.PI); }); } } }
}

/* ---- the second raid: the recruiters' camp at the ford, by night ---- */
const HX = 5700, hol = { st:0, spot:0, t:0, hs:false, men:[], boys:[], fireT:0 }, FOD = [10,-8], PEN = [-9,4.4];
