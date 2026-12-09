// Agrippa
const player = { pos:new THREE.Vector3(3,0,73), yaw:Math.PI, hp:60, maxHp:60, mp:0, maxMp:0, level:1, xp:0,
  sword:false, sigil:false, atkT:-1, atkCd:0, castCd:0, guard:false, guardT:0, coin:0, flask:0, crouch:false, cr:0, swing:0, swingAt:-9, run:false, walk:0, hurtT:0, hit:false, digT:0, spade:false };
const pm = new THREE.Group(); scene.add(pm);
const P = {};
box(.6,.72,.34,M.blue,0,1.17,0,pm); box(.64,.9,.06,M.dark,0,1.05,-.22,pm).rotation.x = .12;
for(const s of [-1,1]){ const lg = new THREE.Group(); lg.position.set(s*.16,.82,0); pm.add(lg); box(.22,.82,.25,M.dark,0,-.41,0,lg); P['leg'+s] = lg; }
{ const h = new THREE.Mesh(new THREE.SphereGeometry(.2,10,8), M.skin); h.position.y = 1.74; h.castShadow = true; pm.add(h);
  const b = cyl(.3,.27,.1,M.red,.03,1.93,0,pm,12); b.rotation.z = -.18; }
for(const s of [-1,1]){ const a = new THREE.Group(); a.position.set(s*.4,1.46,0); pm.add(a); box(.16,.64,.16,M.blue,0,-.3,0,a); P['arm'+s] = a; }
function makeSword(){ const g = new THREE.Group();
  if(window.MODEL_DUSSACK){ const m = new THREE.Mesh(dussackGeo || (dussackGeo = unpackModel(MODEL_DUSSACK, 0, 1.2)), new THREE.MeshLambertMaterial({vertexColors:true}));
    m.scale.setScalar(.95); m.rotation.z = Math.PI; m.position.y = .83; m.castShadow = true; g.add(m); return g; } box(.1,.74,.025,L(0xd8d4c8),0,.45,0,g); box(.03,.2,.13,M.iron,0,.0,.07,g); box(.3,.045,.06,M.iron,0,.07,0,g); box(.05,.18,.05,M.wood,0,-.05,0,g); return g; }
let dussackGeo = null;
const sword3 = makeSword(); sword3.position.set(0,-.62,0); sword3.rotation.x = Math.PI/2; sword3.visible = false; P['arm-1'].add(sword3);
// Agrippa as a rigged figure: the cone man stays underneath as the fallback, hidden; the blade and the spade move to the right hand
const AGR = window.RIG_AGRIPPA ? (() => { const R = rigModel(RIG_AGRIPPA, { color:0xffffff, emissive:0x17171c }); for(const c of pm.children) c.visible = false; R.root.scale.setScalar(1.13); pm.add(R.root);
  const hold = new THREE.Object3D(), hb = R.bones[38]; hb.add(hold); pm.updateMatrixWorld(true); hold.quaternion.copy(hb.getWorldQuaternion(new THREE.Quaternion()).invert()); R.hold = hold; hold.add(sword3); sword3.position.set(-.05,-.035,0); sword3.rotation.set(Math.PI/2,0,0); sword3.scale.setScalar(1/1.13);
  const pb = R.bones[1], hh = new THREE.Object3D(); pb.add(hh); hh.quaternion.copy(pb.getWorldQuaternion(new THREE.Quaternion()).invert()); const hip = R.hip = makeSword(); hip.position.set(.235,.08,.09); hip.rotation.set(Math.PI + .6, Math.PI/2, 0); hip.scale.setScalar(1/1.13); hip.visible = false; hh.add(hip); return R; })() : null;
// first-person arms: two dedicated models fixed to the camera, the right for weapons and the left for the art. Each hand is put where its work is; the forearm trails back to an elbow below the view
const FPA = window.RIG_ARMR && window.RIG_ARML ? (() => { const V3 = THREE.Vector3, Q4 = THREE.Quaternion, M4 = THREE.Matrix4, s = .21;
  const mk = (RG, dig, left) => { const R = rigModel(RG, { color:0xffffff, emissive:0x0c0c0e }), B = R.bones; R.mesh.castShadow = false;
    R.mesh.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, diffuseColor.rgb*.6 + .004);\n#include <opaque_fragment>'); };   // the lantern sits at his head: without a ceiling the hands burn white
    const wp = B.map(b => b.getWorldPosition(new V3())), wq = B.map(b => b.getWorldQuaternion(new Q4())), rest = B.map(b => b.quaternion.clone()), par = RG.bones.map(b => b[0]), hb = 3;
    // the hand's own frame at rest: e1 from the little finger toward the forefinger, e2 along the fingers, pn out of the palm
    const f = dig.slice(1), dir = f.map(c => wp[c[c.length-1]].clone().sub(wp[c[1]]).normalize()), e1 = wp[f[0][1]].clone().sub(wp[f[3][1]]).normalize(), mid = dir[1].clone().add(dir[2]).normalize(), e3 = new V3().crossVectors(e1, mid).normalize(), e2 = new V3().crossVectors(e3, e1), pn = e3.clone().multiplyScalar(left ? -1 : 1);
    const pc = new V3(); f.forEach(c => pc.add(wp[c[1]])); pc.multiplyScalar(.25).lerp(wp[hb], .3).addScaledVector(pn, .05);
    const tc = dig[0], turnable = c => c.slice(1, -1).map(i => ({ i, pq:wq[par[i]], pqi:wq[par[i]].clone().invert() }));
    R.root.scale.setScalar(s); R.root.visible = false; fpCam.add(R.root);
    return { R, B, rest, hb, qH0:wq[hb], qH0i:wq[hb].clone().invert(), oL:pc.clone().sub(wp[hb]).applyQuaternion(wq[hb].clone().invert()), frameI:new Q4().setFromRotationMatrix(new M4().makeBasis(e1, e2, e3)).invert(),
      grip:new Q4().setFromRotationMatrix(new M4().makeBasis(e2.clone().negate(), e1, e3)).invert().multiply(wq[hb]),      // a haft lies across the palm, its business end out past the thumb
      d0:wp[2].clone().sub(wp[0]).normalize(), back:wp[0].clone().sub(wp[2]).normalize(), q0:wq[0], q02:wq[0].clone().invert().multiply(wq[2]), r1:R.restP[1].clone(), r12:R.restP[2].clone().applyQuaternion(rest[1]), r3:R.restP[3].clone(),
      fingers:f.map((c, k) => ({ bones:turnable(c), ax:new V3().crossVectors(dir[k], pn).normalize() })), thumb:{ bones:turnable(tc), ax:new V3().crossVectors(wp[tc[tc.length-1]].clone().sub(wp[tc[1]]).normalize(), pn).normalize(), inAx:mid } }; };
  const AR = mk(RIG_ARMR, [[4,5,6,7,8],[4,9,10,11,12],[23,24,25,26,27],[18,19,20,21,22],[13,14,15,16,17]], false), AL = mk(RIG_ARML, [[3,8,9,10],[3,15,16,17,18],[3,19,20,21,22],[3,11,12,13,14],[3,4,5,6,7]], true);
  const QA = new Q4(), Qn = new Q4(), Q0 = new Q4(), Q2 = new Q4(), Qd = new Q4(), Qt = new Q4(), Qx = new Q4(), p3 = new V3(), W = new V3(), dN = new V3(), dir = new V3(), ff = new V3(), u = new V3(), t1 = new V3(), E = new V3();
  // close the hand: curl for the four fingers, th for the thumb's own curl, tin to bring the thumb across the palm
  const hand = (a, curl, th, tin) => { for(const d of a.fingers) for(const b of d.bones){ QA.setFromAxisAngle(d.ax, curl); a.B[b.i].quaternion.copy(b.pqi).multiply(QA).multiply(b.pq).multiply(a.rest[b.i]); }
    a.thumb.bones.forEach((b, j) => { QA.setFromAxisAngle(a.thumb.ax, th); if(j === 0 && tin) QA.premultiply(Qn.setFromAxisAngle(a.thumb.inAx, tin)); a.B[b.i].quaternion.copy(b.pqi).multiply(QA).multiply(b.pq).multiply(a.rest[b.i]); }); };
  // G: where the middle of the palm must be, Qh: how the hand must be turned, home: where the elbow would like to be (all in the camera's space)
  const place = (a, G, Qh, home) => { const B = a.B; p3.copy(a.oL).applyQuaternion(Qh).multiplyScalar(-s).add(G); dN.copy(a.back).applyQuaternion(Qt.copy(Qh).multiply(a.qH0i)); W.copy(p3);
    for(let it=0; it<2; it++){ dir.subVectors(home, W).normalize().multiplyScalar(.5).addScaledVector(dN, .5).normalize(); if(dir.y > -.3){ dir.y = -.3; dir.normalize(); }
      ff.copy(dir).negate(); Qd.setFromUnitVectors(a.d0, ff); Qt.copy(Qd).multiply(a.qH0).invert().premultiply(Qh); if(Qt.w < 0) Qt.set(-Qt.x,-Qt.y,-Qt.z,-Qt.w);       // the forearm takes the hand's twist, so the cuff does not wring
      const pr = Qt.x*ff.x + Qt.y*ff.y + Qt.z*ff.z; Qx.set(ff.x*pr, ff.y*pr, ff.z*pr, Qt.w).normalize(); Q0.copy(Qx).multiply(Qd).multiply(a.q0); Q2.copy(Q0).multiply(a.q02);
      W.copy(a.r3).applyQuaternion(Q2).multiplyScalar(-s).add(p3); }
    t1.copy(a.r12).applyQuaternion(Q0).multiplyScalar(-s).add(W); u.copy(a.r1).applyQuaternion(Q0);       // t1: the joint halfway up the sleeve; above it the sleeve is let out until its open end is below the view
    const k = clamp(u.y > .05 ? (t1.y + .72)/(u.y*s) : 1, 1, 7); E.copy(t1).addScaledVector(u, -s*k);
    B[0].position.copy(E).multiplyScalar(1/s); B[0].quaternion.copy(Q0); B[1].position.copy(a.r1).multiplyScalar(k); B[a.hb].quaternion.copy(Q2).invert().multiply(Qh); };
  const CAST = new Q4().setFromRotationMatrix(new M4().makeBasis(new V3(.97,0,-.24), new V3(-.08,.94,-.33).normalize(), new V3().crossVectors(new V3(.97,0,-.24), new V3(-.08,.94,-.33)).normalize())).normalize().multiply(AL.frameI).multiply(AL.qH0);
  const G = new V3(), Qh = new Q4(), HR = new V3(.4,-.75,-.12), HL = new V3(-.4,-.75,-.12); let lk = 0, lg = 0;
  const update = (dt, time) => { const fp = view === 'fp', sp = fp && raduFP.visible, xb = fp && !sp && typeof XB !== 'undefined' && XB.up, sw = fp && !sp && !xb && swordFP.visible && (player.dk || 0) > .03, cast = fp && !sp && player.sigil && player.castCd > .16;
    lk += ((cast || sp ? 1 : 0) - lk)*Math.min(1, dt*(cast ? 20 : 8)); lg += ((sp ? 1 : 0) - lg)*Math.min(1, dt*10);
    AR.R.root.visible = sw || sp || xb; AL.R.root.visible = fp && (lk > .02 || xb);      // the crossbow (Level 2) takes both hands
    if(AR.R.root.visible && xb){ hand(AR, 1.25, .85, -.9); XB.hand('r', G, Qh); Qh.multiply(AR.grip); place(AR, G, Qh, HR); }
    else if(AR.R.root.visible){ const item = sp ? raduFP : swordFP; hand(AR, 1.3, .9, -.9); G.set(0, sp ? -.05 : 0, 0).applyQuaternion(item.quaternion).add(item.position); Qh.copy(item.quaternion).multiply(AR.grip); place(AR, G, Qh, HR); }
    if(AL.R.root.visible){ const e = lk*lk*(3 - 2*lk);
      if(xb){ hand(AL, 1.25, .85, .9); XB.hand('l', G, Qh); Qh.multiply(AL.grip); }
      else if(sp || lg > .5){ hand(AL, 1.3, .9, .9); G.set(0,.3,0).applyQuaternion(raduFP.quaternion).add(raduFP.position); G.y -= (1 - e)*.9; Qh.copy(raduFP.quaternion).multiply(AL.grip); }
      else { hand(AL, .1 + .5*(1 - e), .1, 0); G.set(-.15 + (cast ? Math.sin(time*31)*.004 : 0), -.1 - (1 - e)*.9, -.52 - e*.05); Qh.copy(CAST); }
      place(AL, G, Qh, HL); } };
  return { update, AR, AL }; })() : null;
const swordFP = makeSword(); swordFP.position.set(.3,-.3,-.6); swordFP.scale.setScalar(.55); swordFP.rotation.set(-.5,1.15,-.25); swordFP.visible = false; fpCam.add(swordFP);
const lantern = new THREE.PointLight(0xffc890, 16, 0, 2); scene.add(lantern);

/* ---------- enemies ---------- */
