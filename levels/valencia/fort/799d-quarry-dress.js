/* ================= Level 2, Act I: the quarry dressed (first visual pass, after Matt's mockups in docs/Visual/Level-1/Level-2/Valencia1st.png and Valencia3rd.png) =================
   The grey box's faces, floor and props are replaced by: faces cut in stepped benches of sawn blocks, scored with pick marks; a floor of trodden earth and chips;
   rubble at the faces' feet; a block crane with its drum and hanging stone; cut blocks roped for lifting; baskets of stones; barrels; a crate; tools; a ladder;
   a torch on a pole and the mark painted on the face behind it; a banner; cypress and scrub along the rim.
   Everything the act's systems use (the fire, the sand table, the wagon, the lane and its three marks, the door, the colliders) stays where stage B put it.
   All of it is made here from primitives and painted canvas, like Level 1's interiors (shared/290-interior-kit.js), and drawn through the same hatch pass and grade. */
build(places.fortQuarry, pl => { const X = VQX, V3 = THREE.Vector3, R = IK.rng(1508), rr = (a, b) => a + R()*(b - a);
  // ---- painted surfaces
  const tex = (px, fn, rx=1, ry=1) => IK.cvs(px, px, fn, rx, ry), mat = (t, o) => IK.mat(t, o);
  // a quarry face: courses of sawn blocks, every block scored top to bottom by the pick, joints dark, edges caught by the light, cracks, and stain run down from the rim. 512 px to 4 m
  const faceT = (seed, col) => tex(512, (g, W, H) => { const r = IK.rng(seed); g.fillStyle = '#2a2016'; g.fillRect(0,0,W,H);
    const rows = [], n = 4; let tot = 0; for(let i=0;i<n;i++){ rows.push(.75 + r()*.5); tot += rows[i]; }
    let y = 0; for(const rh of rows){ const h = rh/tot*H; for(let x = -r()*120; x < W;){ const w = 150 + r()*190, v = .8 + r()*.28;
        for(const ox of x + w > W ? [0, -W] : [0]){ const bx = x + ox;
          g.fillStyle = `rgb(${col[0]*v|0},${col[1]*v|0},${col[2]*v|0})`; g.fillRect(bx+2, y+2, w-4, h-4);
          for(let k=0;k<w*.28;k++){ const sx = bx + 4 + r()*(w-8), sl = (r()-.5)*6, dk = r() < .55; g.strokeStyle = dk ? `rgba(70,48,24,${.05 + r()*.1})` : `rgba(255,240,205,${.06 + r()*.1})`;
            g.lineWidth = .8 + r()*1.4; g.beginPath(); const y0 = y + 3 + r()*h*.2, y1 = y + h - 3 - r()*h*.2; g.moveTo(sx, y0); g.lineTo(sx + sl, y1); g.stroke(); }
          g.fillStyle = 'rgba(255,240,210,.22)'; g.fillRect(bx+2, y+2, w-4, 5); g.fillStyle = 'rgba(40,24,10,.28)'; g.fillRect(bx+2, y+h-8, w-4, 6); g.fillRect(bx+w-7, y+2, 5, h-4);
          if(r() < .3){ g.fillStyle = 'rgba(30,20,10,.5)'; g.beginPath(); const cx = bx + r()*w, cy = y + r()*h; g.moveTo(cx, cy); for(let k=0;k<5;k++) g.lineTo(cx + (r()-.5)*30, cy + (r()-.5)*24); g.fill(); } }
        x += w; } y += h; }
    g.strokeStyle = 'rgba(24,14,6,.6)'; for(let i=0;i<6;i++){ let x = r()*W, yy = r()*H*.5; g.lineWidth = 1 + r()*1.5; g.beginPath(); g.moveTo(x, yy); for(let k=0;k<9;k++){ x += (r()-.5)*26; yy += 10 + r()*22; g.lineTo(x, yy); } g.stroke(); }
    for(let i=0;i<8;i++){ const x = r()*W, w = 6 + r()*30, gr = g.createLinearGradient(0,0,0,H*(.3 + r()*.6)); gr.addColorStop(0,`rgba(40,28,14,${.08 + r()*.14})`); gr.addColorStop(1,'rgba(30,22,12,0)'); g.fillStyle = gr; g.fillRect(x, 0, w, H); } });
  // the floor: trodden earth and sand, chips of stone, darker where the ground keeps the damp. 512 px to 6 m
  const groundT = tex(512, (g, W, H) => { const r = IK.rng(77); g.fillStyle = 'rgb(122,92,60)'; g.fillRect(0,0,W,H);
    const spot = (x, y, f) => { for(const ox of [-W,0,W]) for(const oy of [-H,0,H]) f(x+ox, y+oy); };
    for(let i=0;i<220;i++){ const x = r()*W, y = r()*H, s = 14 + r()*70, d = r() < .5; spot(x, y, (a, b) => { g.fillStyle = d ? `rgba(60,40,22,${.05 + r()*.08})` : `rgba(200,170,120,${.04 + r()*.07})`; g.beginPath(); g.ellipse(a, b, s, s*(.4 + r()*.6), r()*3, 0, 7); g.fill(); }); }
    for(let i=0;i<5000;i++){ g.fillStyle = r() < .5 ? `rgba(40,26,12,${.1 + r()*.2})` : `rgba(220,195,150,${.08 + r()*.18})`; g.fillRect(r()*W, r()*H, 1 + r()*2, 1 + r()*2); }
    for(let i=0;i<520;i++){ const x = r()*W, y = r()*H, s = 1 + r()*2.6; spot(x, y, (a, b) => { g.fillStyle = 'rgba(30,20,10,.3)'; g.beginPath(); g.ellipse(a+1, b+1.5, s, s*.7, 0, 0, 7); g.fill();
      const v = 125 + r()*45; g.fillStyle = `rgb(${v},${v*.86|0},${v*.66|0})`; g.beginPath(); g.ellipse(a, b, s, s*.7, r()*3, 0, 7); g.fill(); }); } }, 40/6, 30/6);
  // a cut block's face, pale and scored, its arrises worn. 256 px to 1.6 m
  const blockT = tex(256, (g, W, H) => { const r = IK.rng(31); g.fillStyle = 'rgb(198,170,126)'; g.fillRect(0,0,W,H);
    for(let k=0;k<160;k++){ const x = r()*W; g.strokeStyle = r() < .7 ? `rgba(60,40,20,${.07 + r()*.12})` : `rgba(255,240,210,${.08 + r()*.1})`; g.lineWidth = .7 + r(); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r()-.5)*5, H); g.stroke(); }
    for(let i=0;i<30;i++){ g.fillStyle = `rgba(70,50,30,${.05 + r()*.08})`; g.beginPath(); g.ellipse(r()*W, r()*H, 5 + r()*25, 4 + r()*14, r()*3, 0, 7); g.fill(); } });
  const topT = tex(256, (g, W, H) => { const r = IK.rng(5); g.fillStyle = 'rgb(84,70,46)'; g.fillRect(0,0,W,H); for(let i=0;i<900;i++){ g.fillStyle = r() < .55 ? `rgba(40,52,28,${.3 + r()*.4})` : `rgba(150,125,90,${.2 + r()*.3})`; g.beginPath(); g.ellipse(r()*W, r()*H, 1 + r()*6, 1 + r()*4, r()*3, 0, 7); g.fill(); } }, 2, 2);
  const weaveT = tex(128, (g, W, H) => { g.fillStyle = 'rgb(120,88,50)'; g.fillRect(0,0,W,H); for(let y=0;y<H;y+=8) for(let x=0;x<W;x+=16){ const o = (y/8)%2 ? 8 : 0; g.fillStyle = 'rgba(180,140,90,.8)'; g.fillRect(x+o, y+1, 12, 6); g.fillStyle = 'rgba(30,20,10,.5)'; g.fillRect(x+o+12, y, 3, 8); } }, 3, 1);
  const stripeT = tex(128, (g, W, H) => { g.fillStyle = 'rgb(214,200,170)'; g.fillRect(0,0,W,H); g.fillStyle = 'rgba(150,60,40,.75)'; for(const y of [18, 30, 96, 108]) g.fillRect(0, y, W, 5); for(let i=0;i<300;i++){ g.fillStyle = 'rgba(80,60,40,.06)'; g.fillRect(Math.random()*W, Math.random()*H, 2, 2); } });
  const faceM = [mat(faceT(11, [222,194,148])), mat(faceT(12, [206,178,134])), mat(faceT(13, [230,204,160]))];
  const blockM = mat(blockT), groundM = mat(groundT), topM = mat(topT), weaveM = mat(weaveT), clothM = mat(stripeT, { side:THREE.DoubleSide });
  const oak = IK.oak, oakD = IK.oakDark, oakP = IK.oakPale, iron = M.iron, ropeM = L(0x8a7550), rockM = L(0xbca27a), greenM = L(0x2c3a22), cypM = L(0x1d2a1a);
  // ---- geometry helpers
  // a box whose painting is laid at a fixed size on every face, so a long face and a short one carry the same grain
  const sbox = (w, h, d, m, x, y, z, t=4, shadow=true) => { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dims = [[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]], ox = R()*8, oy = R()*8;
    for(let f=0;f<6;f++) for(let k=0;k<4;k++){ const i = f*4 + k; uv.setXY(i, uv.getX(i)*dims[f][0]/t + ox, uv.getY(i)*dims[f][1]/t + oy); }
    const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; root.add(o); return o; };
  const slab = (x0, z0, x1, z1, y0, y1, m, t, hide) => { const o = sbox(x1-x0, y1-y0, z1-z0, m, X+(x0+x1)/2, (y0+y1)/2, (z0+z1)/2, t); if(hide) pl.hide.push(o); return o; };
  // a member between two points (a leg, a beam, a rope)
  const beam = (a, b, t, m, parent=root) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.BoxGeometry(t, d.length(), t), m); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new V3(0,1,0), d.normalize()); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o; };
  const rope = (a, b, r=.02) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 5), ropeM); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(new V3(0,1,0), d.normalize()); root.add(o); return o; };
  // many small things as one mesh: stones, scrub. aOrg marks them as rounded forms, so the hatch rings them instead of ruling them
  const heap = (m, hide) => { const parts = []; return { add(geo, x, y, z, rx, ry, rz, sx, sy, sz){ parts.push([geo, new THREE.Matrix4().compose(new V3(x,y,z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)), new V3(sx,sy,sz))]); },
    done(shadow){ if(!parts.length) return; const P = [], N = [], U = [], O = []; for(const [g0, mx] of parts){ const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(mx); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); const n = g.attributes.position.count; if(g.attributes.uv) U.push(...g.attributes.uv.array); else for(let i=0;i<n;i++) U.push(0,0); for(let i=0;i<n;i++) O.push(1); g.dispose(); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('aOrg', new THREE.Float32BufferAttribute(O, 1));
      const o = new THREE.Mesh(g, m); o.castShadow = !!shadow; o.receiveShadow = true; root.add(o); if(hide) pl.hide.push(o); return o; } }; };
  const rocks = heap(rockM), rocksH = heap(rockM, true), scrub = heap(greenM), scrubH = heap(greenM, true), stoneG = new THREE.DodecahedronGeometry(1, 0), leafG = new THREE.IcosahedronGeometry(1, 0);
  const pile = (h, x, z, n, spread, big) => { for(let k=0;k<n;k++){ const a = R()*6.283, d = Math.sqrt(R())*spread, s = rr(.12, big), y = Math.max(0, (1 - d/spread)*big*1.6) + s*.4; h.add(stoneG, X+x+Math.cos(a)*d, y, z+Math.sin(a)*d, R()*3, R()*3, R()*3, s*rr(.9,1.4), s*rr(.5,.9), s*rr(.8,1.2)); } };
  const tuft = (h, x, y, z, s) => { for(let k=0;k<4;k++) h.add(leafG, x+rr(-.5,.5)*s, y+rr(.1,.4)*s, z+rr(-.5,.5)*s, R()*3, R()*3, 0, s*rr(.35,.6), s*rr(.25,.45), s*rr(.35,.6)); };
  // trees as lobes of leaf on a trunk, many to one mesh: kind 0 a cypress (a plump spire), 1 a stone pine (a flat crown on a tall bare trunk), 2 a holm oak (a round head).
  // lv and tk are heaps (tk may be null: no trunk); far ones (lod) take fewer lobes, and may be given a plainer lobe. Its own run of numbers, so adding trees never moves the stone
  const K_leaf = leafG, trunkG = new THREE.CylinderGeometry(.5, .7, 1, 5), cyp = heap(cypM), cypH = heap(cypM, true), trk = heap(oakD), trkH = heap(oakD, true); let ts = 77; const TR = () => (ts = (ts*16807)%2147483647)/2147483647;
  const tree = (lv, tk, kind, x, y, z, s, lod, leafG = K_leaf) => {
    if(kind === 0){ if(tk) tk.add(trunkG, x, y + .4*s, z, 0, 0, 0, .2*s, .8*s, .2*s); const n = lod ? 3 : 5;
      for(let i=0;i<n;i++){ const f = i/(n-1), r = (.8 - .52*f)*s*(.9 + TR()*.25); lv.add(leafG, x + (TR()-.5)*.25*s, y + (1 + f*4.3)*s, z + (TR()-.5)*.25*s, 0, TR()*6, 0, r, (lod ? 1.7 : 1.1)*s*(1 - .3*f), r); } }
    else if(kind === 1){ if(tk) tk.add(trunkG, x, y + 2.2*s, z, 0, 0, (TR()-.5)*.14, .2*s, 4.4*s, .2*s); const n = lod ? 2 : 5;
      for(let i=0;i<n;i++){ const a = i/n*6.283 + TR(), k = 1.25*s; lv.add(leafG, x + Math.cos(a)*k, y + (4.7 + TR()*.5)*s, z + Math.sin(a)*k, 0, TR()*6, 0, s*(1.25 + TR()*.4), s*.72, s*(1.25 + TR()*.4)); }
      lv.add(leafG, x, y + 5.35*s, z, 0, TR()*6, 0, 1.7*s, .8*s, 1.7*s); }
    else { if(tk) tk.add(trunkG, x, y + .8*s, z, 0, 0, 0, .26*s, 1.6*s, .26*s); const n = lod ? 2 : 4;
      for(let i=0;i<n;i++) lv.add(leafG, x + (TR()-.5)*1.7*s, y + (2.1 + TR()*1.1)*s, z + (TR()-.5)*1.7*s, TR()*3, TR()*6, 0, s*(1.25 + TR()*.5), s*(1 + TR()*.3), s*(1.25 + TR()*.5)); } };
  const cypress = (x, y, z, s, hide) => { const k = TR() < .62 ? 0 : 1; tree(hide ? cypH : cyp, hide ? trkH : trk, k, x, y, z, s*(k ? .8 : 1.05)); };

  // ---- the floor
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), groundM); f.rotation.x = -Math.PI/2; f.position.set(X, .002, 0); f.receiveShadow = true; root.add(f);
    for(let k=0;k<170;k++){ const x = rr(-19.5, 19.5), z = rr(-14.5, 14.5); if(z < -8.5 && z > -13.5 && x < 15) continue; const s = rr(.03, .08); rocks.add(stoneG, X+x, s*.3, z, R()*3, R()*3, R()*3, s*1.3, s*.6, s); } }

  // ---- the faces: two benches, the upper set back; blocks of the lower bench stand a little proud here and there. The south and east faces are drawn only in first person
  const faces = [['n', -22, 22], ['w', -15, 15], ['e', -15, 15, true], ['s', -22, -2.5, true], ['s', 2.5, 22, true]], segs = FORT.q.segs = [];
  // the view from the top of the Needle (799f): south-west, to the city. No cypress on the rim in front of it
  const inView = (x, z) => { const dx = x + 1.8, dz = z + 4.8, d = Math.hypot(dx, dz); return (-.79*dx + .61*dz)/d > .8; };
  for(const [side, a0, a1, hide] of faces){ const rk = hide ? rocksH : rocks, sk = hide ? scrubH : scrub;
    // wall-local (a along the face, out = metres back from the pit's edge) to world
    const at = (a, out) => side === 'n' ? [a, -15 - out] : side === 's' ? [a, 15 + out] : side === 'w' ? [-20 - out, a] : [20 + out, a];
    const blk = (aA, aB, o0, o1, y0, y1, m) => { const [x0, z0] = at(aA, o0), [x1, z1] = at(aB, o1); return slab(Math.min(x0,x1), Math.min(z0,z1), Math.max(x0,x1), Math.max(z0,z1), y0, y1, m, 6, hide); };
    for(let a = a0; a < a1 - .01;){ const len = Math.min(a1 - a, rr(2.6, 5.2)), H = rr(8, 11.5), h1 = H*rr(.42, .62), back = rr(.5, 1.3), m = faceM[(R()*3)|0], keep = side === 'n' && ((a < 4.9 && a + len > 2.1) || (a < -13.4 && a + len > -15.6)), proud = !keep && R() < .3 ? rr(.15, .4) : 0;   // not where the painted mark and the banner hang
      blk(a, a + len, -proud, 1.6, 0, h1, m); blk(a, a + len, back, back + 2, h1, H, faceM[(R()*3)|0]); segs.push({ side, a, len, proud, h1, H });
      if(proud){ const [cx0, cz0] = at(a, -proud), [cx1, cz1] = at(a + len, 0); collide(X + Math.min(cx0,cx1), Math.min(cz0,cz1), X + Math.max(cx0,cx1), Math.max(cz0,cz1)); }
      // the rim: earth over the top, scrub, a cypress now and then; spoil on the lower bench
      const [tx0, tz0] = at(a, back - .1), [tx1, tz1] = at(a + len, back + 2.4); slab(Math.min(tx0,tx1), Math.min(tz0,tz1), Math.max(tx0,tx1), Math.max(tz0,tz1), H, H + .18, topM, 2, hide);
      for(let k=0;k<2;k++){ const [sx, sz] = at(a + rr(.3, len - .3), back + rr(.3, 1.8)); tuft(sk, X+sx, H + .1, sz, rr(.7, 1.3)); }
      if(R() < .45){ const [sx, sz] = at(a + rr(.5, len - .5), back + rr(.8, 1.6)), s = rr(.8, 1.25); if(!inView(sx, sz)) cypress(X+sx, H + .1, sz, s, hide); }
      { const [sx, sz] = at(a + len*R(), .3 + R()*(back - .3)); pile(rk, sx, sz, 5, .5, .22); for(const y of [h1]) rk.add(stoneG, X+sx, y + .1, sz, R()*3, R()*3, R()*3, .3, .15, .25); }
      if(R() < .22){ const [vx, vz] = at(a + rr(.4, len - .4), back - .02); for(let k=0;k<9;k++) sk.add(leafG, X+vx + (side === 'e' || side === 'w' ? 0 : rr(-.25,.25)), H - .2 - k*.32 - R()*.2, vz + (side === 'e' || side === 'w' ? rr(-.25,.25) : 0), R()*3, R()*3, 0, .24, .2, .24); }   // ivy hanging over the upper bench
      a += len; } }
  // rubble at the faces' feet (kept clear of the lane's line of shot along the north face)
  for(const [x, z, n, sp, b] of [[-19, -13, 26, 1.6, .45], [-18.6, 6, 20, 1.3, .4], [-19, 12.5, 16, 1.1, .35], [6, -14.3, 18, 1.2, .35], [16, -14, 22, 1.4, .4]]) pile(rocks, x, z, n, sp, b);
  for(const [x, z, n, sp, b] of [[19, -12, 22, 1.4, .45], [19, 10, 18, 1.2, .4], [-12, 14.3, 20, 1.4, .4], [12, 14.3, 16, 1.1, .35]]) pile(rocksH, x, z, n, sp, b);

  // ---- the crane by the west face: two A-frames, the drum between them with its rope wound on, a jib out over the floor, a block hanging in its sling
  { const cx = X-16.6, cz = -3.4, top = 3.6;
    for(const dx of [-.55, .55]){ beam(new V3(cx+dx, 0, cz-1.5), new V3(cx+dx, top, cz), .16, oak); beam(new V3(cx+dx, 0, cz+1.5), new V3(cx+dx, top, cz), .16, oak); beam(new V3(cx+dx, .08, cz-1.7), new V3(cx+dx, .08, cz+1.7), .18, oakD); beam(new V3(cx+dx, 1.6, cz-.85), new V3(cx+dx, 1.6, cz+.85), .1, oak); }
    beam(new V3(cx-.9, top+.06, cz), new V3(cx+2.6, top+.06, cz), .2, oakD);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, 1.0, 12), oakP); drum.rotation.z = Math.PI/2; drum.position.set(cx, 1.05, cz); drum.castShadow = true; root.add(drum);
    for(let k=0;k<6;k++){ const c = new THREE.Mesh(new THREE.TorusGeometry(.3, .035, 4, 14), ropeM); c.rotation.y = Math.PI/2; c.position.set(cx - .35 + k*.14, 1.05, cz); root.add(c); }
    for(const dx of [-.68, .68]){ beam(new V3(cx+dx, 1.05, cz), new V3(cx+dx, 1.05, cz+.45), .05, iron); beam(new V3(cx+dx, 1.05, cz+.45), new V3(cx+dx*1.25, 1.05, cz+.45), .05, iron); }
    const pul = new THREE.Mesh(new THREE.TorusGeometry(.16, .05, 5, 12), iron); pul.position.set(cx+2.4, top-.12, cz); root.add(pul);
    rope(new V3(cx, 1.33, cz), new V3(cx+2.4, top-.02, cz)); rope(new V3(cx+2.55, top-.12, cz), new V3(cx+2.55, 1.62, cz));
    const hb = sbox(.9, .8, .8, blockM, cx+2.55, 1.0, cz, 1.6); for(const [w, d] of [[.94, .06], [.06, .84]]) box(w, .86, d, ropeM, cx+2.55, 1.0, cz, root, false);
    rope(new V3(cx+2.55, 1.62, cz), new V3(cx+2.15, 1.4, cz)); rope(new V3(cx+2.55, 1.62, cz), new V3(cx+2.95, 1.4, cz));
    collide(cx-.8, cz-1.8, cx+.8, cz+1.8); collide(cx+2.05, cz-.45, cx+3.05, cz+.45); }

  // ---- cut blocks, some roped for lifting
  const block = (x, z, w, h, d, y=0, ry=0, roped=false, col=true) => { const o = sbox(w, h, d, blockM, X+x, y + h/2, z, 1.6); o.rotation.y = ry;
    if(roped) for(const [bw, bd] of [[w+.04, .05], [.05, d+.04]]){ const b = box(bw, h+.04, bd, ropeM, X+x, y + h/2, z, root, false); b.rotation.y = ry; }
    if(col){ const turned = Math.abs(ry) > .2, hw = turned ? Math.max(w, d)/2 : w/2, hd = turned ? Math.max(w, d)/2 : d/2; collide(X+x-hw, z-hd, X+x+hw, z+hd); } return o; };
  block(-18.2, 1.6, 1.3, .9, 1.1); block(-18.2, 1.6, 1.1, .8, .9, .9, .2); block(-16.2, 2.2, 1.0, .9, .9, 0, -.15, true);
  block(17.8, -8.6, 1.4, 1.0, 1.1); block(17.6, -8.4, 1.1, .8, .9, 1.0, .25); block(18.4, -6.6, 1.0, .8, .9, 0, .1);
  block(-8.5, 12.6, 1.6, .9, 1.1, 0, .05, true); block(-7.0, 12.9, 1.0, .9, 1.0, 0, -.2, true);
  // by where the act opens: a block with the masons' tools on it and a cloth over its end, a pick leaning on it, a coil of rope
  { const tx = 3.6, tz = .6; block(tx, tz, 1.5, .8, 1.0, 0, .35); block(tx-1.2, tz+.5, 1.0, .65, .9, 0, -.1);
    const top = .8, put = (o, ry) => { o.rotation.y = .35 + (ry || 0); return o; };
    put(box(.3, .14, .14, oakD, X+tx-.25, top+.07, tz+.05, root, false)); put(cyl(.025, .025, .5, oak, X+tx+.05, top+.07, tz+.12, root, 5)).rotation.z = Math.PI/2;   // mallet head and haft
    for(const k of [0, 1, 2]){ const c = box(.3, .025, .03, iron, X+tx-.15 + k*.08, top+.015, tz-.25 + k*.07, root, false); c.rotation.y = .5 + k*.1; }                  // chisels
    const cl = box(.6, .02, 1.04, clothM, X+tx+.55, top+.01, tz, root, false); cl.rotation.y = .35; const cl2 = box(.02, .55, 1.04, clothM, X+tx+.78, top-.27, tz+.27, root, false); cl2.rotation.y = .35;
    const pick = new THREE.Group(); pick.position.set(X+tx-.6, 0, tz-.75); pick.rotation.set(0, .6, .32); root.add(pick); cyl(.025, .03, 1.05, oak, 0, .52, 0, pick, 5); const ph = box(.62, .05, .05, iron, 0, 1.02, 0, pick, false); ph.rotation.z = .12;
    for(let k=0;k<4;k++){ const c = new THREE.Mesh(new THREE.TorusGeometry(.28 - k*.04, .03, 4, 14), ropeM); c.rotation.x = Math.PI/2; c.position.set(X+tx+.4, .03 + k*.045, tz+1.35); root.add(c); } }

  // ---- baskets of stone, barrels, a crate, a bucket, picks against the east face (the ladder that stood there went: the Needle's ladders are the ones that climb)
  const basket = (x, z) => { cyl(.34, .27, .38, weaveM, X+x, .19, z, root, 12); for(let k=0;k<7;k++) rocks.add(stoneG, X+x+rr(-.18,.18), .38 + R()*.08, z+rr(-.18,.18), R()*3, R()*3, R()*3, .1, .08, .1); collide(X+x-.3, z-.3, X+x+.3, z+.3); };
  basket(-15.0, 1.3); basket(16.9, -6.2); basket(-17.6, 7.2);
  const hoops = (o, r, h, n) => { for(let k=0;k<n;k++){ const t = new THREE.Mesh(new THREE.TorusGeometry(r*1.01, .02, 4, 16), iron); t.rotation.x = Math.PI/2; t.position.y = -h/2 + h*(k + .5)/n; o.add(t); } };
  { const b = cyl(.36, .36, .95, oak, X+18.2, .36, 9.4, root, 12); b.rotation.x = Math.PI/2; b.rotation.z = .6; hoops(b, .36, .95, 3); collide(X+17.7, 8.9, X+18.7, 9.9); }
  { const b = cyl(.36, .36, .95, oak, X+18.9, .48, 10.8, root, 12); hoops(b, .36, .95, 3); collide(X+18.5, 10.4, X+19.3, 11.2); }
  { const cx = X+10.5, cz = -14.1; sbox(1.2, .8, .8, oakP, cx, .4, cz, 1.2); for(const s of [-1, 1]){ const d = box(.06, 1.05, .05, oakD, cx, .4, cz + s*.42, root, false); d.rotation.z = .6*s; } collide(cx-.6, cz-.4, cx+.6, cz+.4);
    box(1.0, .03, .6, clothM, cx-.05, .815, cz, root, false); cyl(.08, .1, .22, L(0x6a4a2e), cx+.35, .93, cz-.1, root, 8); }                                                      // a jug on a cloth on the crate
  { const b = cyl(.2, .17, .32, oak, X-1.2, .16, 4.9, root, 10); hoops(b, .2, .32, 2); const hd = new THREE.Mesh(new THREE.TorusGeometry(.17, .012, 4, 12, Math.PI), iron); hd.position.set(X-1.2, .32, 4.9); root.add(hd); }
  for(const [z, ry] of [[-3.2, .2], [-2.6, -.15]]){ const p = new THREE.Group(); p.position.set(X+19.45, 0, z); p.rotation.set(-.05, ry, -.28); root.add(p); cyl(.025, .03, 1.05, oak, 0, .52, 0, p, 5); box(.05, .05, .6, iron, 0, 1.02, 0, p, false); }

  // ---- the torch on its pole before the north face, and the mark painted on the face behind it
  { const tx = X+3.5, tz = -14.2; cyl(.035, .045, 1.9, iron, tx, .95, tz, root, 6); cyl(.12, .06, .2, iron, tx, 1.95, tz, root, 8); FORT.q.torch = fire(tx, 1.98, tz, 16, 0xffa050, .38);
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.translate(128, 128); g.fillStyle = 'rgba(120,40,22,.6)';
    for(let k=0;k<4;k++){ g.save(); g.rotate(k*Math.PI/2); g.fillRect(-14, -96, 28, 96); g.beginPath(); g.arc(0, -96, 22, 0, 7); g.fill(); g.beginPath(); g.arc(-22, -80, 14, 0, 7); g.arc(22, -80, 14, 0, 7); g.fill(); g.restore(); }
    g.globalCompositeOperation = 'destination-out'; for(let i=0;i<500;i++){ g.fillStyle = `rgba(0,0,0,${Math.random()*.6})`; g.fillRect(Math.random()*256-128, Math.random()*256-128, 3, 3); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const mk = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshLambertMaterial({ map:t, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2 }));
    mk.position.set(tx, 3.4, -14.97); root.add(mk); }
  // ---- a banner hung from the north-west face: the bars of Aragon under a crown and a bat (see the note to Matt: heraldry to confirm)
  { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 256; const g = cv.getContext('2d');
    g.fillStyle = '#d6a542'; g.fillRect(0, 0, 128, 256); g.fillStyle = '#a4291c'; for(let k=0;k<4;k++) g.fillRect(14 + k*28, 96, 14, 150);
    g.fillStyle = '#e0cfa6'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#c99a32'; g.fillRect(36, 12, 56, 12); for(const x of [38, 58, 78]){ g.beginPath(); g.moveTo(x, 12); g.lineTo(x+6, 0); g.lineTo(x+12, 12); g.fill(); }
    g.fillStyle = '#1a1412'; g.beginPath(); g.ellipse(64, 56, 10, 18, 0, 0, 7); g.fill(); for(const s of [-1, 1]){ g.beginPath(); g.moveTo(64, 44); g.quadraticCurveTo(64 + s*40, 26, 64 + s*58, 48); g.lineTo(64 + s*44, 54); g.lineTo(64 + s*38, 70); g.lineTo(64 + s*26, 64); g.lineTo(64 + s*14, 78); g.closePath(); g.fill(); }
    for(let x=0;x<128;x+=8){ g.fillStyle = '#a4291c'; g.fillRect(x, 246, 5, 10); }
    for(let i=0;i<800;i++){ g.fillStyle = `rgba(40,25,10,${Math.random()*.12})`; g.fillRect(Math.random()*128, Math.random()*256, 2, 2); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const geo = new THREE.PlaneGeometry(1.4, 2.8, 6, 1), p = geo.attributes.position; for(let i=0;i<p.count;i++) p.setZ(i, Math.sin(p.getX(i)*7)*.06);
    const bn = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map:t, side:THREE.DoubleSide })); bn.position.set(X-14.5, 5.2, -14.85); root.add(bn);
    beam(new V3(X-15.4, 6.65, -14.8), new V3(X-13.6, 6.65, -14.8), .07, oakD); for(const dx of [-.8, .8]) rope(new V3(X-14.5+dx, 6.65, -14.8), new V3(X-14.5+dx*.3, 7.6, -14.98), .012); }

  // ---- the sand table: a cloth over one end and down its side, a scroll and an ink-pot on a stool beside it
  { const tb = FORT.q.table; box(1.0, .02, .3, clothM, tb.x+.45, .915, tb.z+.58, root, false); box(1.0, .5, .02, clothM, tb.x+.45, .66, tb.z+.715, root, false);
    sbox(.42, .5, .42, oakP, tb.x+2.3, .25, tb.z+.9, 1.2); collide(tb.x+2.09, tb.z+.69, tb.x+2.51, tb.z+1.11);
    const sc = cyl(.05, .05, .4, L(0xd9c9a0), tb.x+2.25, .55, tb.z+.85, root, 8); sc.rotation.z = Math.PI/2; cyl(.04, .05, .08, L(0x231a14), tb.x+2.42, .54, tb.z+1.0, root, 8); }

  // ---- the fire burns higher; the ring round it is of rough stones now
  { const fr = fires.find(f => f.l === FORT.q.fire); if(fr) fr.base = 42; }
  { const f = FORT.q.fire.position, fx = f.x, fz = f.z; for(const o of FORT.q.ring || []) o.visible = false;
    for(let k=0;k<11;k++){ const a = k/11*6.283 + R()*.2, s = rr(.16, .24); rocks.add(stoneG, fx + Math.cos(a)*.78, s*.5, fz + Math.sin(a)*.78, R()*3, R()*3, R()*3, s*1.2, s*.85, s); }
    for(let k=0;k<4;k++){ const a = k/4*6.283 + .4, l = cyl(.06, .07, .9, oakD, fx + Math.cos(a)*.18, .12 + k*.03, fz + Math.sin(a)*.18, root, 6); l.rotation.order = 'YXZ'; l.rotation.set(Math.PI/2 - .25, a, 0); } }
  // the night here: the moon a little warmer on the pale stone and the sky's fill with it, so the quarry reads in the warm key of the mockups
  { const N = FORT.q.night; if(N){ N.ml.color.set(0xc8c0b0); N.ml.intensity *= 1.25; N.hemi.color.set(0x8a7e70); N.hemi.groundColor.set(0x3a2a1a); N.hemi.intensity *= 1.4; } }
  // what the quarry's next part (799f, the hub) builds with: the same stone, wood, rope and cloth, and the same run of chance
  FORT.q.kit = { R, rr, sbox, slab, beam, rope, heap, pile, tuft, faceM, blockM, topM, groundM, oak, oakD, oakP, iron, ropeM, clothM, weaveM, stoneG, leafG, rockM, cypM, greenM, rocks, scrub, mat, tree, TR };
  FORT.q.kitDone = () => { rocks.done(true); rocksH.done(true); scrub.done(true); scrubH.done(true); cyp.done(true); cypH.done(true); trk.done(true); trkH.done(true); };
});
