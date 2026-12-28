/* ================= Level 2, Act I: the buckler and the block lesson (stage C5 of docs/briefs/L2-01-black-fort.md) =================
   The block is Level 1's guard, unchanged (engine/750-update.js, engine/470-men.js): Q held with the sword; raised less than 0.32 s before a
   man's blow lands, it turns the blow and he staggers for 1.4 s, open to 1.7 times the damage; held longer, the blow lands at three tenths.
   What Level 2 adds: the buckler itself, seen once he has it from Ruprecht's wagon (fort.buckler): in his left fist overhead, and raised into the
   lower left of the view in first person while he guards. Q with the crossbow raised lowers it, since the bow takes both hands.
   And the lesson: in the yard fight, the guide's own guard prompt is shown at the moment a man near him begins his blow, twice, then never again
   (fort.blockTips, saved). The words are the existing ones; nothing new to record. */
{ const L2 = LEVEL.key === 'valencia', V3 = THREE.Vector3, oak = L(0x3a2a1c), iron = L(0x9a9aa2), rim = L(0x6c6c72);
  const disc = (r, parent) => { const g = new THREE.Group(); const f = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .025, 20), oak); f.rotation.x = Math.PI/2; g.add(f);
    const b = new THREE.Mesh(new THREE.TorusGeometry(r, .012, 6, 24), rim); g.add(b); const boss = new THREE.Mesh(new THREE.SphereGeometry(r*.28, 10, 8, 0, Math.PI*2, 0, Math.PI/2), iron); boss.rotation.x = Math.PI/2; boss.position.z = .012; g.add(boss);
    parent.add(g); g.visible = false; return g; };
  // overhead: in his left fist (bone 13 of the rig), facing forward as he stands; it goes where the hand goes, so the guard pose raises it
  let held3 = null;
  if(typeof AGR !== 'undefined' && AGR){ const hb = AGR.bones[13], h = new THREE.Object3D(); hb.add(h); pm.updateMatrixWorld(true); h.quaternion.copy(hb.getWorldQuaternion(new THREE.Quaternion()).invert());
    held3 = disc(.19, h); held3.position.set(.02, .03, .05); held3.scale.setScalar(1/1.13); }
  // first person: low in the left of the view, raised toward the middle while he guards
  const fpB = disc(.13, fpCam); let up = 0;
  // the rodela from the wagon (799n): the model's face is its -x, its foot at y = 0; turned here to face +z and centred
  let rodGeo = null; const rod = (dia, parent) => { const g = new THREE.Group(); if(L2 && window.MODEL_RODELA){ const m = new THREE.Mesh(rodGeo || (rodGeo = unpackModel(MODEL_RODELA, 0, 1.2)), new THREE.MeshLambertMaterial({ vertexColors:true, color:0x8f8a80 })); m.rotation.y = Math.PI/2; m.scale.setScalar(dia); m.position.y = -dia/2; g.add(m); } parent.add(g); g.visible = false; return g; };
  const rod3 = held3 ? rod(.6, held3.parent) : null, fpR = rod(.42, fpCam); if(rod3){ rod3.position.copy(held3.position); rod3.scale.copy(held3.scale); }
  // Q with the bow raised: down with the bow, up with the guard
  LV.key.push(e => { if(L2 && e.code === 'KeyQ' && XB.up) XB.lower(); return false; });
  let tipCd = 0; FORT.blockTipCd = () => tipCd;
  LV.tick.push((dt, time) => { if(!L2) return;
    const left = FORT.left ? FORT.left() : (fort.buckler ? 'buckler' : null), has = !!left && player.sword, shield = left === 'rodela'; if(held3){ held3.visible = has && !shield; rod3.visible = has && shield; }
    up += ((has && player.guard ? 1 : 0) - up)*Math.min(1, dt*(player.guard ? 18 : 8));
    const fpOn = has && view === 'fp' && up > .02 && !XB.up; fpB.visible = fpOn && !shield; fpR.visible = fpOn && shield;
    fpB.position.set(-.36 + .12*up, -.46 + .3*up, -.5 + .04*up); fpB.rotation.set(-.5*(1-up), .55 - .35*up, .25*(1-up)); fpR.position.copy(fpB.position); fpR.position.y -= .06; fpR.rotation.copy(fpB.rotation);
    // the lesson: twice, in the yard, as a man near him begins his blow
    tipCd -= dt;
    if(place.key === 'fortYard' && player.sword && fort.blockTips < 2 && tipCd <= 0 && !dlg.lines)
      for(const e of enemies){ if(e.dead || e.kind !== 'man' || (e.place || 'town') !== place.key || e.state !== 'windup' || e.t > .15) continue;
        if(e.pos.distanceTo(player.pos) > 3.5) continue; Guide.prompt('guard', 3.2); fort.blockTips++; tipCd = 8; break; } });
}
