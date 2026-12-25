/* ================= Level 2, Act I: the quarry as a hub (brief L2-02, stage Q-B). The quarry grows upward =================
   The floor stays 40 by 30: everything new fits on it, so the bounds, the checkpoints and the lane are as they were.
   The Needle: a pillar of uncut rock off the middle of the floor, about 6 by 5 at the base and 12 high. Three ladders, all on the faces the overhead camera sees:
     the first up the east buttress to the first ledge (4 m), the second from there up the south buttress to the second ledge (8 m), the third up the pillar's south face to the top.
     The top is about 4.4 by 3.6, its south-west corner broken away, toward the city.
   Its height is the place's height map (engine/255-climb.js): no colliders, the ledges' edges are walls from below and drops he will not take from above.
   Overhead, the Needle is cut off at 4 m while he is on the floor, as the tall inner walls are, so it does not hide a third of the quarry; climbing, he sees all of it.
   The top is first person only: what it is for is the view to the city and the fort under the moon, which the overhead camera cannot show.
   Also: the fire with a log for Sebastian and a stone for Landulph's bag; a quarryman's hut against the west face; an old empty shrine niche cut into the west face;
   the horse lines with three mules; and on the lane, beyond the 20 m mark, a sack on a long rope from a gallows frame, which stage Q-D sets swinging.
   Built with the dressing's own stone, wood and rope (FORT.q.kit, 799d). The people who stand at these places come in stage Q-C. */
build(places.fortQuarry, pl => { const X = VQX, Q = FORT.q, K = Q.kit, V3 = THREE.Vector3, R = K.R, rr = K.rr, L2 = LEVEL.key === 'valencia';
  const { sbox, slab, beam, rope, faceM, blockM, topM, oak, oakD, oakP, iron, ropeM, clothM, stoneG, rocks, scrub, leafG } = K;
  const before = new Set(root.children);                                   // what was here before this part: the dressing, which it leaves as it is
  const log = (a, b, r, m) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r*1.08, d.length(), 8), m); o.position.copy(a).add(b).multiplyScalar(.5);
    o.quaternion.setFromUnitVectors(new V3(0,1,0), d.normalize()); o.castShadow = o.receiveShadow = true; root.add(o); return o; };

  /* ---- the Needle. Local x (add X), world z. Core x -4..0.4, z -6.6..-3, to 12; east buttress x 0.4..1.9, z -6.6..-1.5, to 4; south buttress x -4..0.4, z -3..-1.5, to 8 */
  const N = { core:[-4, -6.6, .4, -3], east:[.4, -6.6, 1.9, -1.5], south:[-4, -3, .4, -1.5], top:12, broke:1.3, brokeY:11.2 };
  const high = new THREE.Group(); root.add(high); Q.needleHigh = high;                    // all of it above 4 m: drawn overhead only while he is up there
  const part = (r, y0, y1, m, grp) => { const o = slab(r[0], r[1], r[2], r[3], y0, y1, m, 6); if(grp){ root.remove(o); grp.add(o); } return o; };
  part(N.core, 0, 4, faceM[0]); part(N.core, 4, N.brokeY, faceM[0], high);
  part(N.east, 0, 4, faceM[1]);
  part(N.south, 0, 4, faceM[2]); part(N.south, 4, 8, faceM[2], high);
  // the top, .8 thick over the core, its south-west corner broken off in a ragged line; the broken corner is left at 11.2
  { const [x0, z0, x1, z1] = N.core, b = N.broke, pts = [[x0, z0], [x1, z0], [x1, z1], [x0 + b, z1]];
    for(let k = 1; k < 5; k++){ const t = k/5; pts.push([x0 + b*(1 - t) + rr(-.12, .12), z1 - b*t + rr(-.12, .12)]); } pts.push([x0, z1 - b]);
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ExtrudeGeometry(sh, { depth:N.top - N.brokeY, bevelEnabled:false });
    g.rotateX(-Math.PI/2); g.translate(X, N.brokeY, 0); const uv = g.attributes.uv; for(let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)/6, uv.getY(i)/6);
    const top = new THREE.Mesh(g, faceM[1]); top.castShadow = top.receiveShadow = true; high.add(top);
    // the broken corner: lumps of the fallen lip on the step below, and loose stones on the top
    for(let k = 0; k < 7; k++){ const t = R(), x = x0 + b*.45*(1 - t), z = z1 - b*.45*t, s = rr(.18, .38); const m = new THREE.Mesh(stoneG, K.rockM); m.position.set(X + x + rr(-.15, .15), N.brokeY + s*.45, z + rr(-.15, .15)); m.rotation.set(R()*3, R()*3, R()*3); m.scale.set(s*1.2, s*.7, s); m.castShadow = true; high.add(m); }
    for(let k = 0; k < 5; k++){ const m = new THREE.Mesh(stoneG, K.rockM), s = rr(.06, .14); m.position.set(X + rr(x0 + 1.6, x1 - .3), N.top + s*.3, rr(z0 + .3, z1 - .4)); m.scale.set(s*1.3, s*.6, s); high.add(m); }
    for(let k = 0; k < 3; k++){ const m = new THREE.Mesh(leafG, L(0x2c3a22)), s = rr(.3, .5); m.position.set(X + rr(x0 + .4, x1 - .4), N.top + .05, rr(z0 + .3, z0 + 1.2)); m.scale.set(s, s*.6, s); high.add(m); } }
  // the ledges' floors: loose spoil and a tuft or two, kept off where the ladders land
  for(const [x, z, y, grp] of [[1.6, -6.1, 4, null], [1.5, -5.4, 4, null], [-3.6, -1.9, 8, high], [-3.2, -2.6, 8, high]]){ const m = new THREE.Mesh(stoneG, K.rockM), s = rr(.12, .22); m.position.set(X + x, y + s*.4, z); m.rotation.set(R()*3, R()*3, R()*3); m.scale.set(s*1.3, s*.7, s); m.castShadow = true; (grp || root).add(m); }
  // rubble round its foot, not at the ladder
  for(const [x, z, n, sp] of [[-4.4, -6.9, 10, .9], [-4.3, -2, 8, .8], [1.9, -6.9, 7, .7], [-1.5, -1.2, 6, .7]]) K.pile(rocks, x, z, n, sp, .25);
  // its height. The top's broken corner is lower than the top by more than a step: he cannot walk onto it, or off the top that way
  { const HF = heightField([[N.east[0], N.east[1], N.east[2], N.east[3], 4], [N.south[0], N.south[1], N.south[2], N.south[3], 8], [N.core[0], N.core[1], N.core[2], N.core[3], N.top]]);
    pl.heightAt = (x, z) => { const lx = x - X, h = HF(lx, z); return h === N.top && (lx - N.core[0]) + (N.core[3] - z) < N.broke ? N.brokeY : h; }; }
  // the three ladders: up the east buttress (climbed facing west), up the south buttress from the first ledge (facing west), up the pillar from the second (facing north)
  Q.ladders = [ ladder('fortQuarry', new V3(X+1.97, 0, -4.2), new V3(X+1.92, 4, -4.2), -Math.PI/2, { mat:oakP }),
                ladder('fortQuarry', new V3(X+.47, 4, -2.25), new V3(X+.42, 8, -2.25), -Math.PI/2, { mat:oakP }),
                ladder('fortQuarry', new V3(X-2, 8, -2.93), new V3(X-2, 12, -2.98), Math.PI, { mat:oakP }) ];
  for(const Ld of Q.ladders.slice(1)){ pl.group.remove(Ld.mesh); high.add(Ld.mesh); }
  // lashings where each ladder's head meets the rock
  for(const Ld of Q.ladders) for(const s of [-1, 1]){ const p = Ld.top.clone().add(new V3(Ld.d.z, 0, -Ld.d.x).multiplyScalar(s*.23)); const c = new THREE.Mesh(new THREE.TorusGeometry(.06, .018, 4, 8), ropeM); c.position.set(p.x, p.y + .15, p.z); (Ld === Q.ladders[0] ? root : high).add(c); }
  Q.needleTop = new V3(X - 1.8, N.top, -4.8); Q.needleEdge = new V3(X + N.core[0] + .9, N.top, N.core[3] - .5);   // the middle of the top, and the broken edge facing the city (Monsieur, stage Q-C)

  /* ---- the fire: a log on its west side where Sebastian sits, and a flat stone on its east where Landulph puts his bag */
  { const f = Q.fire.position, fx = f.x, fz = f.z;
    log(new V3(fx-1.55, .2, fz-.55), new V3(fx-1.3, .2, fz+.75), .19, oakD); collide(fx-1.85, fz-.7, fx-1.05, fz+.9, .4);
    Q.sebSeat = { pos:new V3(fx-1.42, 0, fz+.1), yaw:Math.PI/2 };                          // seated, facing the fire
    const st = sbox(.62, .12, .5, blockM, fx+1.75, .06, fz+1.15, 1.6); st.rotation.y = .3; Q.bagSpot = new V3(fx+1.75, .12, fz+1.15); }

  /* ---- the quarryman's hut against the west face: dry-stone walls, a lean-to roof of boards weighted with stones, the door on the east */
  { const x0 = -20, x1 = -17.2, z0 = 7.6, z1 = 11, t = .3, h = 2.3, dz0 = 8.85, dz1 = 9.75;
    slab(x0, z0, x1, z0 + t, 0, h, blockM); slab(x0, z1 - t, x1, z1, 0, h, blockM);
    slab(x1 - t, z0, x1, dz0, 0, h, blockM); slab(x1 - t, dz1, x1, z1, 0, h, blockM); slab(x1 - t, dz0, x1, dz1, 1.85, h, blockM);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(dz1 - dz0, 1.85), new THREE.MeshLambertMaterial({ color:0x120d0a })); dark.position.set(X + x1 - t - .05, .925, (dz0 + dz1)/2); dark.rotation.y = Math.PI/2; root.add(dark);
    const door = box(.05, 1.8, .85, oakD, X + x1 + .35, .9, dz1 + .1, root, true); door.rotation.y = -1.15;       // the door, standing open
    const roof = new THREE.Group(); roof.position.set(X + (x0 + x1)/2, 2.55, (z0 + z1)/2); roof.rotation.z = -.22; root.add(roof);
    for(let k = 0; k < 7; k++) box(3.4, .06, .52, k % 2 ? oakD : oak, 0, 0, -1.6 + k*.53, roof, true);
    for(let k = 0; k < 6; k++){ const m = new THREE.Mesh(stoneG, K.rockM), s = rr(.14, .22); m.position.set(rr(-1.2, 1.2), .08 + s*.3, rr(-1.4, 1.4)); m.scale.set(s*1.3, s*.6, s); roof.add(m); }
    collide(X + x0, z0, X + x1, z1); Q.hutDoor = new V3(X + x1 + .9, 0, (dz0 + dz1)/2);
    // a little outside it: a chopping block, a stack of split wood
    log(new V3(X + x1 + .7, 0, 11.6), new V3(X + x1 + .7, .45, 11.6), .22, oak); collide(X + x1 + .45, 11.35, X + x1 + .95, 11.85);
    for(let k = 0; k < 9; k++){ const y = .1 + Math.floor(k/3)*.18, z = 7.0 + (k % 3)*.2 - (k >= 6 ? .1 : 0); log(new V3(X + x1 - .9, y, z), new V3(X + x1 + .1, y, z), .08, k % 2 ? oak : oakD); } collide(X + x1 - 1, 6.8, X + x1 + .2, 7.5); }

  /* ---- the shrine niche, cut into the west face at head height: old, worn, empty */
  { const z = -8, sg = Q.segs.find(s => s.side === 'w' && s.a <= z - .6 && s.a + s.len >= z + .6) || { proud:0 }, fx = -20 + sg.proud;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(.66, .86), new THREE.MeshLambertMaterial({ color:0x1e1712 })); back.position.set(X + fx + .012, 1.98, z); back.rotation.y = Math.PI/2; root.add(back);
    for(const s of [-1, 1]) sbox(.1, 1.02, .14, blockM, X + fx + .05, 1.98, z + s*.4, 1.6);                         // the jambs, worn round
    sbox(.12, .14, .98, blockM, X + fx + .06, 2.5, z, 1.6);                                                    // the lintel
    const sill = sbox(.2, .07, .9, blockM, X + fx + .1, 1.52, z, 1.6); sill.rotation.x = .04;                  // the sill, dished where things once stood
    Q.niche = new V3(X + fx + 1.3, 0, z + .5); }

  /* ---- the horse lines in the south-east: a picket rope on three posts, three mules tied to it, hay along it */
  { const z = 11.4, xs = [6.5, 10, 13.5], muleM = [L(0x5d4b3c), L(0x4b3d31), L(0x6a5a4a)], dk = L(0x2a221c);
    for(const x of xs){ log(new V3(X + x, 0, z), new V3(X + x, 1.4, z), .07, oakD); }
    rope(new V3(X + xs[0], 1.25, z), new V3(X + xs[2], 1.25, z), .018);
    for(let k = 0; k < 9; k++){ const m = new THREE.Mesh(new THREE.SphereGeometry(.4, 8, 5), L(0xa8915a)); m.position.set(X + 7.2 + k*.72 + rr(-.1, .1), .08, z + .45); m.scale.set(1, .32, .8); root.add(m); }
    Q.mules = [];
    for(const [k, x] of [[0, 7.9], [1, 10.1], [2, 12.3]]){ const g = new THREE.Group(), m = muleM[k]; g.position.set(X + x, 0, 9.85); g.rotation.y = rr(-.12, .12); root.add(g);
      box(.56, .62, 1.45, m, 0, 1.08, 0, g, true);                                                           // barrel
      for(const [lx, lz] of [[-.17, -.55], [.17, -.55], [-.17, .52], [.17, .52]]) cyl(.06, .05, .8, m, lx, .4, lz, g, 5);
      const nk = new THREE.Group(); nk.position.set(0, 1.25, .66); g.add(nk);                                  // neck and head on a pivot at the withers
      const n = box(.26, .64, .3, m, 0, .24, .12, nk, true); n.rotation.x = .75;
      const hd = box(.24, .28, .56, m, 0, .5, .5, nk, true); hd.rotation.x = .45; box(.2, .16, .1, dk, 0, .38, .76, nk, false);
      for(const s of [-1, 1]){ const e = box(.06, .34, .08, m, s*.09, .76, .3, nk, false); e.rotation.z = s*.3; }   // the long ears
      const tl = new THREE.Group(); tl.position.set(0, 1.25, -.72); g.add(tl); cyl(.03, .05, .7, dk, 0, -.35, 0, tl, 5);
      if(k === 1){ box(.62, .3, .7, oakD, 0, 1.5, -.05, g, true); box(.7, .05, .9, clothM, 0, 1.4, -.05, g, false); }   // a pack saddle on the middle one
      Q.mules.push({ nk, tl, ph:R()*6 }); }
    collide(X + 6.3, 9.0, X + 13.7, 11.7); Q.horseLines = new V3(X + 10, 0, 8.3); Q.apart = new V3(X + 15.4, 0, 7.6); }

  /* ---- on the lane, at 22 m beyond the lantern: a gallows frame with a sack on a long rope. At rest it hangs still; Q.swing.push(v) sets it going (stage Q-D, the wager) */
  { const x = X - 8, z = -11, h = 4.4, len = 2.8;
    for(const dz of [-2.6, 2.6]){ log(new V3(x, 0, z + dz), new V3(x, h, z + dz), .09, oakD); collide(x - .15, z + dz - .15, x + .15, z + dz + .15); }
    beam(new V3(x, h - .05, z - 2.75), new V3(x, h - .05, z + 2.75), .16, oak);
    for(const s of [-1, 1]) beam(new V3(x, h - .8, z + s*2.6), new V3(x, h - .1, z + s*1.9), .08, oak);           // the braces
    const g = new THREE.Group(); g.position.set(x, h - .12, z); root.add(g);
    const rp = new THREE.Mesh(new THREE.CylinderGeometry(.016, .016, len, 5), ropeM); rp.position.y = -len/2; g.add(rp);
    const sk = new THREE.Mesh(new THREE.CylinderGeometry(.24, .3, .72, 8), L(0x9a8a68)); sk.position.y = -len - .3; sk.castShadow = true; g.add(sk);
    Q.swing = { g, sack:sk, len, ang:0, vel:0, push(v){ this.vel += v; } }; }

  // ---- each frame in the quarry: the Needle overhead, the top in first person only, the sack on its rope, the mules
  let topFp = false;
  if(L2) LV.key.push(e => e.code === 'KeyV' && place === pl && !player.climb && (player.hy || 0) > 11);     // on the top, V does nothing: it is a first-person place
  if(L2) LV.tick.push((dt, time) => { if(place !== pl) return;
    const up = !!player.climb || (player.hy || 0) > 3.5;
    high.visible = view === 'fp' || up;
    const onTop = !player.climb && (player.hy || 0) > 11;
    if(onTop && view === 'iso' && !trans.on){ toggleView(); topFp = true; }
    else if(topFp && !onTop){ topFp = false; if(view === 'fp') toggleView(); }
    const S = Q.swing; if(Math.abs(S.ang) > 1e-4 || Math.abs(S.vel) > 1e-4){ S.vel += (-9.8/S.len*Math.sin(S.ang) - .06*S.vel)*dt; S.ang += S.vel*dt; S.g.rotation.x = S.ang; }
    for(const m of Q.mules){ m.nk.rotation.x = .1*Math.sin(time*.45 + m.ph) - .04; m.tl.rotation.z = .25*Math.sin(time*1.3 + m.ph*2); } });

  /* ---- one draw call per material for everything here that never moves: the many small pieces (boards, stones, logs, legs) would otherwise each be one.
     Not the sack and its rope, nor the mules' heads and tails, which move. The Needle above 4 m is merged on its own, so it can still be hidden overhead */
  const bake = (list, into) => { const by = new Map();
    for(const o of list){ o.updateWorldMatrix(true, false); const m = o.material, k = m.type + m.color.getHex() + (m.map ? m.map.uuid : '') + m.side;
      if(!by.has(k)) by.set(k, { m, P:[], N:[], U:[], sh:false }); const b = by.get(k), g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      b.P.push(...g.attributes.position.array); b.N.push(...g.attributes.normal.array); const uv = g.attributes.uv; if(uv) b.U.push(...uv.array); else b.U.push(...new Float32Array(g.attributes.position.count*2));
      b.sh = b.sh || o.castShadow; g.dispose(); o.parent.remove(o); }
    for(const b of by.values()){ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.U, 2));
      g.translate(-into.position.x, -into.position.y, -into.position.z); const mesh = new THREE.Mesh(g, b.m); mesh.castShadow = b.sh; mesh.receiveShadow = true; into.add(mesh); } };
  { const low = [], hi = [], moving = new Set([Q.swing.g, ...Q.mules.flatMap(m => [m.nk, m.tl])]);
    const take = (o, out) => { if(moving.has(o)) return; if(o.isMesh && !o.material.transparent) out.push(o); else if(o.isGroup) for(const c of o.children) take(c, out); };
    for(const o of root.children) if(!before.has(o) && o !== high) take(o, low);
    for(const o of high.children) take(o, hi);
    bake(low, root); bake(hi, high); }

  Q.kitDone();
});
