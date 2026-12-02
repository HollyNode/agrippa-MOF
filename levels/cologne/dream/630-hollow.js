mkPlace('hollow', { bounds:[HX-15.5,HX+15.5,-11.5,12.4], zoom:11, music:'crypt', label:'The ford below the pass · Wallachia', title:'The Ford', sub:'That night. Six men, a horse line, and a pen', mist:.3, grade:[6.2,.7] });
build(places.hollow, pl => {
  root.add(new THREE.HemisphereLight(0x6a7890, 0x2a2e38, .5));
  const snow = L(0xcfd5de), rockD = L(0x4c4e54), pine = L(0x16241b), wd = L(0x5c452e), felt = L(0x5a4a3a), feltD = L(0x3f342a);
  // the watchfire
  for(let i=0;i<8;i++){ const st = new THREE.Mesh(new THREE.DodecahedronGeometry(.2,0), rockD); st.position.set(HX+Math.cos(i*.8)*.85,.1,Math.sin(i*.8)*.85); root.add(st); }
  paintFire(pl, HX, .1, 0, .8); fire(HX,.3,0,46,0xffc890,1.1); fires[fires.length-1].f.visible = false; collide(HX-.8,-.8,HX+.8,.8);
  collide(HX+11.2,-5.8,HX+13.4,-.9);
  { const hay = L(0xb89a58); const h1 = new THREE.Mesh(new THREE.SphereGeometry(1.5,10,7,0,6.283,0,1.6), hay); h1.scale.y = .95; h1.position.set(HX+FOD[0],0,FOD[1]); h1.castShadow = true; root.add(h1); const h2 = new THREE.Mesh(new THREE.SphereGeometry(1,8,6,0,6.283,0,1.6), hay); h2.position.set(HX+FOD[0]+1.6,0,FOD[1]-.6); root.add(h2); collide(HX+FOD[0]-1.3,FOD[1]-1.3,HX+FOD[0]+2.4,FOD[1]+1.2);
    const n0 = (pl.flames || []).length; paintFire(pl, HX+FOD[0], .7, FOD[1], 1.5); paintFire(pl, HX+FOD[0]+1.5, .5, FOD[1]-.5, 1.1); pl.blaze = pl.flames.slice(n0).concat(pl.glws.slice(-2)); pl.blaze.forEach(m => m.visible = false); pl.blazeL = new THREE.PointLight(0xffb060, 0, 0, 2); pl.blazeL.position.set(HX+FOD[0],2.6,FOD[1]); root.add(pl.blazeL); }
  // the pen
  for(let i=0;i<14;i++){ const a = i/14*6.283; cyl(.05,.05,1.9,wd,HX+PEN[0]+Math.cos(a)*1.7,.95,PEN[1]+Math.sin(a)*1.7,root,5); } for(const hy of [.6,1.5]){ const rg = new THREE.Mesh(new THREE.TorusGeometry(1.7,.04,4,14), wd); rg.rotation.x = Math.PI/2; rg.position.set(HX+PEN[0],hy,PEN[1]); root.add(rg); } pl.penCol = collide(HX+PEN[0]-1.8,PEN[1]-1.8,HX+PEN[0]+1.8,PEN[1]+1.8);
  for(let i=0;i<4;i++){ const g = robed({robe:L([0x6a5a48,0x54483a,0x7a6a52,0x4f4436][i]), tall:.58 + (i%2)*.08}); g.position.set(HX+PEN[0]+Math.cos(i*1.6)*.8,0,PEN[1]+Math.sin(i*1.6)*.8); hol.boys.push(g); }
  { const g = new THREE.Group(), bk = L(0x08080a); const body = new THREE.Mesh(new THREE.CapsuleGeometry(.2,.5,4,10), bk); body.rotation.z = .95; body.position.set(-.05,.42,0); g.add(body); const hd = new THREE.Group(); hd.position.set(.22,.84,0); hd.add(new THREE.Mesh(new THREE.SphereGeometry(.16,10,8), bk)); box(.26,.11,.13,bk,.2,-.04,0,hd,false); for(const sz of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.055,.18,5), bk); er.position.set(-.04,.17,sz*.09); hd.add(er); const ey = new THREE.Mesh(new THREE.SphereGeometry(.022,6,5), glow(0xffb040)); ey.position.set(.12,.05,sz*.075); hd.add(ey); } g.add(hd); for(const sz of [-.12,.12]){ box(.09,.5,.09,bk,.2,.25,sz,g,false); box(.3,.1,.12,bk,-.2,.06,sz*1.4,g,false); } g.position.set(HX+2.6,0,11.6); g.rotation.y = 1.4; g.scale.setScalar(1.25); root.add(g); pl.dog = g; pl.dogHead = hd; }
  { const r0 = robed({robe:L(0x3f3a34), hat:L(0x2a221a), hatR:.25, tall:1.06}); cyl(.26,.3,.42,L(0x2a221a),0,1.34,0,r0,9); r0.position.set(HX-1.6,-.4,11.8); r0.rotation.y = Math.PI; }
  { const n = 600, pos = new Float32Array(n*3); for(let i=0;i<n;i++){ pos[i*3] = (Math.random()-.5)*34; pos[i*3+1] = Math.random()*12; pos[i*3+2] = (Math.random()-.5)*34; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos,3)); pl.snow = new THREE.Points(g, new THREE.PointsMaterial({color:0xffffff, size:.07, transparent:true, opacity:.7, depthWrite:false})); pl.snow.frustumCulled = false; root.add(pl.snow); noHatch.push(pl.snow); }
});
{ const r0 = root; root = places.hollow.group; hol.mFod = doorMark(HX+FOD[0]-1.9,2.4,FOD[1]+.6); hol.mPen = doorMark(HX+PEN[0],2.8,PEN[1]); hol.mRally = doorMark(HX,3,11.4); root = r0; hol.mPen.visible = hol.mRally.visible = false; }
const HOLP = [ [[-3,6.4],[5,6.4],[5,2.2],[-3,2.2]], [[8.5,3],[8.5,-3.5],[5,-9],[8.5,-3.5]] ], HOLS = [[-1.4,-1.2,.9],[1.3,-1.1,-.9],[.2,1.5,3.1]];
for(let i=0;i<6;i++){ const e = spawnMan(HX, 0, { place:'hollow', coat:[0x7a5a2a,0x3d5a3a,0x5a2a2a,0x6a5a3a,0x2f3550,0x7a4a2a][i], weapon:'sword', hat:false, hp:46, dmg:9, speed:4, block:.1, xp:20 }); turban(e); hol.men.push(e); }
const hl = (x, z, r, label, act, on) => interactables.push({ place:'hollow', pos:new THREE.Vector3(HX+x,0,z), r, on, label:() => label, act });
hl(FOD[0]-1.9, FOD[1]+.6, 2, 'Set the fodder alight', () => { hol.st = 2; hol.fireT = 0; places.hollow.blaze.forEach(m => m.visible = true); hol.mFod.visible = false; hol.mPen.visible = true; cine.shake = .15; toast('The fodder is alight. Every head in the camp turns to it. Now the pen.', 4200); }, () => hol.st === 1);
hl(PEN[0]+1.6, PEN[1]-1.4, 2.1, 'Draw the pin on the pen', () => { if(!hol.men[2].dead) return toast('The man at the pen is between you and the pin.', 2600); hol.pin = true; hol.bt = 0; places.hollow.penCol.off = true; hol.mPen.visible = false; hol.mRally.visible = true; say('hollow-01', [['A boy','Are you Turks?'],['Radu','No. Run. Up the hill, to the men with the wolf\'s teeth.']]); }, () => hol.st === 2 && !hol.pin);
hl(2.6, 11.6, 1.6, 'Look at the dog', () => say('hollow-02', [[MONS, hol.st >= 2 ? 'Do not stand admiring it. Hay burns quickly.' : 'I will stay here. I do not care for fire. I never have.']]), () => hol.st === 1 || hol.st === 2);
function holReset(){ hol.spot = 0; hol.pin = false; hol.fireT = 0; hol.chase = false; hol.st = 1; places.hollow.blaze.forEach(m => m.visible = false); places.hollow.blazeL.intensity = 0; places.hollow.penCol.off = false; hol.mFod.visible = true; hol.mPen.visible = hol.mRally.visible = false;
  hol.men.forEach((e, i) => { if(i < 2){ revive(e, HX+HOLP[i][0][0], HOLP[i][0][1], 0); e.pi = 0; e.yawS = 0; } else if(i === 2) revive(e, HX+PEN[0]+2.3, PEN[1]-1.6, Math.PI/2); else { const s = HOLS[i-3]; revive(e, HX+s[0], s[1], s[2]); e.g.scale.y = .72; } e.gx = null; });
  hol.boys.forEach((g, i) => { g.visible = true; g.position.set(HX+PEN[0]+Math.cos(i*1.6)*.8,0,PEN[1]+Math.sin(i*1.6)*.8); }); player.pos.set(HX, 0, 11.2); player.yaw = Math.PI; }
function holRetry(){ hol.men.forEach(e => { if(!e.dead) e.state = 'wait'; }); hol.st = 9; if(hol.hp0) player.hp = hol.hp0; $('seen').style.display = 'none'; say('hollow-03', RETRY(), () => { dream.retried = true; holReset(); }); }
function updateHollow(dt, time){ const pl = places.hollow; if(pl.riverT) pl.riverT.offset.x = time*.012;
  { const sp = pl.snow.geometry.attributes.position; for(let i=0;i<sp.count;i++){ let y = sp.getY(i) - dt*(.9 + (i%5)*.12); if(y < 0) y += 12; sp.setY(i, y); } sp.needsUpdate = true; pl.snow.position.set(player.pos.x, 0, player.pos.z);
    const th = player.atkT >= 0 ? Math.sin(Math.min(1,player.atkT)*Math.PI) : 0; raduFP.position.set(.36 - th*.16, -.34 + th*.1 + Math.abs(Math.sin(player.walk*.5))*.02 - .05*player.cr, -.62 - th*.5); raduFP.rotation.x = -.32 - th*1.05; raduFP.rotation.z = -.1 + th*.12; }
  if(trans.on) return;
  if(hol.st === 0){ if(dlg.lines) return; hol.st = 9; hol.hp0 = player.hp; holReset(); hol.st = 9; say('hollow-04', [
      [DRAG,'There. Six of them, and a pen. They come over the river every winter. They buy boys from men who cannot feed them, and the rest they take.'],
      [DRAG,'We are not here to kill six men. We are here for the pen. Their fodder is stacked on the far side, by the horses. Fire it, and every one of them will run to save the hay, because a raider without a horse is a dead man.'],
      [DRAG,'While they look at the fire, you open the pen. Then back here to me. If they see you before the fire is lit, we have lost the boys.'],
      [AG,'He means to beat six armed men with a haystack.']], () => { hol.st = 1; refreshQuest(); }); return; }
  if(hol.st === 9 || hol.st === 4 || dlg.lines) return;
  if(player.hit && !hol.hs){ hol.hs = true; if(!hol.chase){ const i = struckMan(hol.men); if(i >= 0){ manOut(hol.men[i], 'down'); cine.shake = .22; } } } if(player.atkT < 0) hol.hs = false;
  let sp = 0; const fx = HX+FOD[0], fz = FOD[1];
  hol.men.forEach((e, i) => { if(e.dead || hol.chase) return; let yaw = e.g.rotation.y;
    if(hol.st === 1){ if(i < 2){ const P = HOLP[i], t = P[(e.pi+1) % P.length], dx = HX+t[0]-e.pos.x, dz = t[1]-e.pos.z, d = Math.hypot(dx,dz); if(d < .15) e.pi = (e.pi+1) % P.length; else { let dy = Math.atan2(dx,dz) - e.yawS; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); e.yawS += dy*Math.min(1, dt*5); stride(e, e.pos.x + dx/d*1.7*dt, e.pos.z + dz/d*1.7*dt, e.yawS, time, i); } yaw = e.yawS; } }
    else if(i !== 2){ if(e.gx === null){ const a = -.4 + i*.75; e.gx = fx - 3.1*Math.cos(a) - 1; e.gz = fz + 3.1*Math.sin(a) + 1.2; e.g.scale.y = 1; } const dx = e.gx-e.pos.x, dz = e.gz-e.pos.z, d = Math.hypot(dx,dz);
      if(d > .3){ yaw = Math.atan2(dx,dz); stride(e, e.pos.x + dx/d*5*dt, e.pos.z + dz/d*5*dt, yaw, time*1.6, i); } else { yaw = Math.atan2(fx-e.pos.x, fz-e.pos.z); e.g.rotation.y = yaw; e.parts['arm-1'].rotation.x = -1.6 + Math.sin(time*6 + i)*.8; e.parts.arm1.rotation.x = -1.4 + Math.cos(time*6 + i)*.7; } }
    else { let dy = Math.atan2(fx-e.pos.x, fz-e.pos.z) - yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); yaw += dy*Math.min(1, dt*2.5); e.g.rotation.y = yaw; }
    if(i < 3 || hol.st === 2) sp = Math.max(sp, watches(e, yaw, pl.cols)); });
  if(hol.st === 2){ hol.fireT += dt; pl.blazeL.intensity = Math.min(120, hol.fireT*60)*(.85 + Math.sin(time*11)*.15);
    if(hol.fireT > 34 && !hol.chase){ hol.chase = true; toast('The hay is burning down. They are turning round.', 3600); hol.men.forEach(e => { if(!e.dead){ e.on = true; e.state = 'chase'; e.cd = Math.random(); } }); } }
  if(hol.pin){ hol.bt += dt; hol.boys.forEach((g, i) => { const tx = HX-3+i*1.2, tz = 13.2, dx = tx-g.position.x, dz = tz-g.position.z, d = Math.hypot(dx,dz); if(d > .4 && hol.bt > i*.35){ g.position.x += dx/d*5.4*dt; g.position.z += dz/d*5.4*dt; g.position.y = Math.abs(Math.sin(time*12 + i))*.08; g.rotation.y = Math.atan2(dx,dz); } else if(d <= .4) g.visible = false; }); }
  if(!hol.chase){ if(sp > 0) hol.spot += dt*sp; else hol.spot = Math.max(0, hol.spot - dt*.4); meter(hol.spot, sp > 0); if(hol.spot >= 1) return holRetry(); } else $('seen').style.display = 'none';
  if(player.hp < 14) return holRetry();
  if(hol.pin && Math.hypot(player.pos.x-HX, player.pos.z-11.4) < 2.3){ hol.st = 4; hol.men.forEach(e => { if(!e.dead) e.state = 'wait'; e.bar.style.display = 'none'; }); $('seen').style.display = 'none'; player.hp = hol.hp0; say('hollow-05', [
      [DRAG,'Four. Is that all of them?'], ['A boy','They took the big ones on Tuesday.'], [DRAG,'Then we are a week late for those. Move. They will have that fire out before long.'],
      [AG,'Six armed men, and not one of them touched. We never came to fight them at all.']], () => { dream.raid2 = true; refreshQuest(); lore('The Dragon','The Ford','Six raiders, a horse line and a pen of boys bought and stolen for the Sultan\'s army. The band fired the fodder, opened the pen while every man ran to the hay, and was gone.',50); travel('row', RWX, 8, Math.PI); }); }
}

/* ---- the row ---- */
const RWX = 6000, row = { st:0 };
