/* ================= Level 2, Act I: The Black Fort. Tarragona, June 1508 =================
   Stage B of docs/briefs/L2-01-black-fort.md: the five spaces, grey-boxed from the primitives. Sizes are the brief's starting points, in metres. North is -z.
   Everything the act's systems (stage C) will drive is kept on FORT, by space: FORT.q quarry, FORT.w under the wall, FORT.c drain and cistern, FORT.i fort interior, FORT.y yard.
   These places are built on every load, Level 1 included, and are shown only when the page plays Level 2 (see levels/valencia/820-valencia-start.js). */
const FORT = { t0:performance.now(), q:{}, w:{}, c:{}, i:{}, y:{} };
const VQX = 20000, VWX = 20300, VCX = 20600, VFX = 20900, VYX = 21200;   // quarry, under the wall, drain and cistern, fort interior, yard
{ let pl = null;
  const V = (x, y, z) => new THREE.Vector3(x, y, z), C = {
    rock:L(0x9a8f78), rockD:L(0x80765f), sand:L(0xb8a47c), earth:L(0x5c5040), path:L(0x7a6c55), scrub:L(0x2e3424), pine:L(0x1f2a1e), bark:L(0x3a2c1e),
    mega:L(0xa39a86), mason:L(0x6f6a60), masonD:L(0x5f5a52), wet:L(0x1c2a30), pit:L(0x050505), iron:M.iron, wood:M.wood, dark:M.dark, linen:M.linen,
    flags:L(0x6a645a), plaster:L(0x8a8070), canvas:L(0xc9c2b0), sack:L(0x9a8a68) };
  // a solid from (x0,z0) to (x1,z1), y0 to y1. o.col: collide; o.hide: drawn only in first person
  const slab = (x0, z0, x1, z1, y0, y1, mat, o={}) => { if(x1 < x0) [x0, x1] = [x1, x0]; if(z1 < z0) [z0, z1] = [z1, z0]; const m = box(x1-x0, y1-y0, z1-z0, mat, (x0+x1)/2, (y0+y1)/2, (z0+z1)/2, root, o.shadow !== false);
    if(o.hide) pl.hide.push(m); if(o.col) collide(Math.min(x0,x1), Math.min(z0,z1), Math.max(x0,x1), Math.max(z0,z1)); return m; };
  // an inner wall: low enough to see over from overhead, full height in first person (as in the Overstolz house)
  const part = (x0, z0, x1, z1, h, mat) => { slab(x0, z0, x1, z1, 0, 1.2, mat, { col:true }); slab(x0, z0, x1, z1, 1.2, h, mat, { hide:true }); };
  // a run of wall along x or z with doorways: gaps are [from, to] in the wall's own coordinate
  const run = (ox, a0, a1, b0, b1, h, mat, alongX, gaps, how) => { if(alongX){ a0 += ox; a1 += ox; gaps = gaps.map(g => [g[0]+ox, g[1]+ox]); } else { b0 += ox; b1 += ox; } const cuts = [a0, ...gaps.flat(), a1];
    for(let i=0;i<cuts.length;i+=2){ const s = cuts[i], e = cuts[i+1]; if(e - s < .01) continue;
      if(how === 'part') alongX ? part(s, b0, e, b1, h, mat) : part(b0, s, b1, e, h, mat); else alongX ? slab(s, b0, e, b1, 0, h, mat, { col:true, hide:how === 'hide' }) : slab(b0, s, b1, e, 0, h, mat, { col:true, hide:how === 'hide' }); } };
  // one geometry from many boxes, for the far city: one draw call, and the hatch pass still sees every face
  const merged = (list, mat) => { const P = [], N = [];
    for(const [w, h, d, x, y, z, ry] of list){ const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.rotateY(ry || 0); g.translate(x, y, z); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); g.dispose(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); const m = new THREE.Mesh(g, mat); root.add(m); return m; };
  const flat = (mat, x, z, w, d, y=0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w,d), mat); m.rotation.x = -Math.PI/2; m.position.set(x,y,z); m.receiveShadow = true; root.add(m); return m; };
  const pine = (x, y, z, s) => { cyl(.12*s, .18*s, 2.4*s, C.bark, x, y + 1.2*s, z, root, 6); for(const [r, h, k] of [[1.3, 2.6, 2.2], [.95, 2.2, 3.4], [.55, 1.6, 4.4]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r*s, h*s, 7), C.pine); c.position.set(x, y + k*s, z); c.castShadow = true; root.add(c); } };
  const barrel = (x, z, r=.4, h=1) => { cyl(r, r, h, C.wood, x, h/2, z, root, 10); collide(x-r, z-r, x+r, z+r); };
  // night over an outdoor space: a graded dome, the moon, stars, and the light they give. Enough to see by once Agrippa shutters his lantern
  const nightSky = (X, moonAt) => { const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const g = cv.getContext('2d'), gr = g.createLinearGradient(0,0,0,256);
    gr.addColorStop(0,'#04060c'); gr.addColorStop(.4,'#0b1020'); gr.addColorStop(.5,'#1c2538'); gr.addColorStop(.56,'#29324c'); gr.addColorStop(1,'#141a26'); g.fillStyle = gr; g.fillRect(0,0,4,256);
    const sk = new THREE.Mesh(new THREE.SphereGeometry(215,20,14), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv), side:THREE.BackSide, depthWrite:false})); sk.position.set(X,-8,0); sk.renderOrder = -5; root.add(sk); noHatch.push(sk); pl.hide.push(sk);
    const mn = new THREE.Mesh(new THREE.CircleGeometry(5,24), new THREE.MeshBasicMaterial({color:0xe4e7ee})); mn.position.set(X+moonAt[0], moonAt[1], moonAt[2]); mn.lookAt(X,0,0); root.add(mn); noHatch.push(mn); pl.hide.push(mn);
    const hl = new THREE.Mesh(new THREE.CircleGeometry(15,24), new THREE.MeshBasicMaterial({color:0x8fa0c8, transparent:true, opacity:.13, depthWrite:false})); hl.position.set(X+moonAt[0]*.995, moonAt[1]*.995, moonAt[2]*.995); hl.lookAt(X,0,0); root.add(hl); noHatch.push(hl); pl.hide.push(hl);
    let s = 91; const rnd = () => (s = (s*16807)%2147483647)/2147483647, sp = new Float32Array(260*3);
    for(let i=0;i<260;i++){ const a = rnd()*6.283, e = .2 + rnd()*1.25; sp[i*3] = X + Math.cos(a)*Math.cos(e)*205; sp[i*3+1] = Math.sin(e)*205 - 8; sp[i*3+2] = Math.sin(a)*Math.cos(e)*205; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp,3)); const st = new THREE.Points(sg, new THREE.PointsMaterial({color:0xdfe6f4, size:1.1, sizeAttenuation:false})); root.add(st); noHatch.push(st); pl.hide.push(st);
    const hemi = new THREE.HemisphereLight(0x6a7c9a, 0x221a14, .34); root.add(hemi);
    const ml = new THREE.DirectionalLight(0xaec2de, .6); ml.position.set(X + moonAt[0]*.4, moonAt[1]*.4, moonAt[2]*.4); ml.target.position.set(X,0,0); ml.castShadow = true; ml.shadow.mapSize.set(1024,1024);
    Object.assign(ml.shadow.camera, { left:-48, right:48, top:48, bottom:-48, near:1, far:200 }); ml.shadow.bias = -.0008; root.add(ml, ml.target); return { ml, hemi, sk, mn, hl, st }; };
  let curKey = null; const make = (key, o, fn) => { mkPlace(key, Object.assign({ music:'file', follow:true, label:'Tarragona · June 1508' }, o)); curKey = key; pl = places[key];
    const i0 = interactables.length, d0 = DOORS.length; build(pl, fn); if(o.turn) turnPlace(pl, o.turn, o.cx, i0, d0, o.store); };
  // Turning a space to the real map (section 6 of the brief), after it is built as drawn: 'mirror' reflects it north to south, about z = 0 ('start (east)' stays east);
  // 'half' turns it half round about (cx, 0). Everything goes with it: what is drawn, its colliders, its doors and things to use, the points kept on FORT, its bounds and its heights.
  // A mirror keeps every shape the right way out only because the grey boxes are symmetric in z; the night's stars are points, and are reflected point by point.
  function turnPlace(pl, how, cx, i0, d0, store){ const G = pl.group, M = how === 'mirror', qh = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0), Math.PI);
    const pt = v => { if(M) v.z = -v.z; else { v.x = 2*cx - v.x; v.z = -v.z; } };
    if(M) G.traverse(o => { if(o === G) return; o.position.z = -o.position.z; o.quaternion.set(-o.quaternion.x, -o.quaternion.y, o.quaternion.z, o.quaternion.w);
      if(o.isPoints){ const a = o.geometry.attributes.position; for(let i=0;i<a.count;i++) a.setZ(i, -a.getZ(i)); a.needsUpdate = true; } });
    else for(const o of G.children){ pt(o.position); o.quaternion.premultiply(qh); }
    for(const c of pl.cols){ const z0 = c.z0, x0 = c.x0; c.z0 = -c.z1; c.z1 = -z0; if(!M){ c.x0 = 2*cx - c.x1; c.x1 = 2*cx - x0; } }
    for(let i = i0; i < interactables.length; i++) if(interactables[i].place === pl.key) pt(interactables[i].pos);
    for(let i = d0; i < DOORS.length; i++) if(DOORS[i].from === pl.key){ const d = { x:DOORS[i].x, z:DOORS[i].z }; pt(d); DOORS[i].x = d.x; DOORS[i].z = d.z; }
    if(store) for(const k in store){ const v = store[k]; if(v && v.isVector3) pt(v); else if(Array.isArray(v) && v.length && v[0] && v[0].isVector3) v.forEach(pt); }
    const b = pl.bounds; pl.bounds = M ? [b[0], b[1], -b[3], -b[2]] : [2*cx - b[1], 2*cx - b[0], -b[3], -b[2]];
    if(pl.heightAt){ const h = pl.heightAt; pl.heightAt = M ? (x, z) => h(x, -z) : (x, z) => h(2*cx - x, -z); }
    // the overhead camera turns with the space, so it sees it as it did before (and what is hidden from it is still the right thing)
    pl.isoSide = M ? [1, -1] : [-1, -1]; }

  /* ---- B1. The quarry: a cut-rock bowl 40 by 30, one way in from the south. The city on its hill over the south-west rim (section 6), the fort a black block at its highest corner ---- */
  make('fortQuarry', { bounds:[VQX-19.5,VQX+19.5,-14.5,18], zoom:13, title:'Tarragona', sub:'June 1508' }, () => { const X = VQX, Q = FORT.q;
    Q.night = nightSky(X, [60, 80, -150]);
    floor(C.path, X, 16.5, 5, 3.5); flat(C.earth, X, 0, 300, 300, -.04);
    // the floor and the faces, and the quarry's furniture, are in 799d-quarry-dress.js (the first visual pass)
    door('fortQuarry', X, 16.6, 'Go down to the wall', 'fortWall', VWX+32, -3, -Math.PI/2);
    collide(X-22,-18,X+22,-15); collide(X-23,-15,X-20,15); collide(X+20,-15,X+23,15); collide(X-22,15,X-2.5,18); collide(X+2.5,15,X+22,18);
    // the fire, and the sand table beside it with the city modelled in sand: the hill, the wall along its crest, the fort a block at the top
    Q.ring = []; for(let k=0;k<9;k++){ const a = k/9*6.283; Q.ring.push(box(.32,.22,.28,C.rockD,X-4+Math.cos(a)*.75,.11,3+Math.sin(a)*.75,root,false)); } Q.fire = fire(X-4, .1, 3, 30, 0xffb070, .8); collide(X-4.8,2.2,X-3.2,3.8);
    Q.table = V(X+.5, 0, 3.5); slab(X-.6,2.8,X+1.6,4.2,.72,.84,C.wood); for(const [dx, dz] of [[-.5,-.6],[1.5,-.6],[-.5,.6],[1.5,.6]]) box(.1,.72,.1,C.wood,X+dx,.36,3.5+dz,root,false);
    slab(X-.5,2.9,X+1.5,4.1,.84,.9,C.sand,{shadow:false}); { const h = new THREE.Mesh(new THREE.SphereGeometry(.5,12,6,0,6.283,0,1.57), C.sand); h.scale.set(1.3,.42,.7); h.position.set(X+.5,.9,3.4); root.add(h); }
    for(let k=0;k<7;k++) box(.16,.06,.05,C.mason,X-.05+k*.17,.9+.18*Math.sin((k+1)/8*3.1),3.18,root,false); box(.14,.12,.12,C.dark,X+1.05,1.08,3.25,root,false); collide(X-.6,2.8,X+1.6,4.2);
    // Ruprecht's wagon on the east side: a covered armourer's wagon, tailboard down toward the fire
    { const wx = X+15.6, wz = 2; slab(wx-.85,wz-1.7,wx+.85,wz+1.7,.75,1.2,C.wood); for(const dz of [-1.1,1.1]) for(const dx of [-.9,.9]){ const w = cyl(.55,.55,.1,C.bark,wx+dx,.55,wz+dz,root,12); w.rotation.z = Math.PI/2; }
      const tl = new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,3.2,12,1,true,0,Math.PI), C.canvas); tl.rotation.x = Math.PI/2; tl.rotation.y = Math.PI/2; tl.position.set(wx,1.2,wz); tl.material.side = THREE.DoubleSide; tl.castShadow = true; root.add(tl);
      slab(wx-1.5,wz-.7,wx-.85,wz+.7,.6,.68,C.wood); box(.5,.5,.7,C.wood,wx-1.7,.25,wz+1.4); box(1.2,.05,.4,C.iron,wx-1.4,.72,wz-.2,root,false); collide(wx-1.2,wz-1.8,wx+1.1,wz+1.8); Q.wagon = V(wx-1.9, 0, wz); }
    // the shooting lane along the north face: a firing line at the east end, marks at 10, 15 and 20 metres, a butt of spoil at 25
    { const z = -11, x0 = X+14; Q.lane = { from:V(x0,0,z) }; slab(x0-.15,z-1.2,x0+.15,z+1.2,0,.08,C.linen,{shadow:false}); slab(x0-26,z-2,x0-24,z+2,0,2.2,C.earth,{col:true});
      for(let k=0;k<12;k++) box(.3,.16,.3,C.rockD,x0-2-k*2,.08,z+1.8,root,false);
      // 10 m: a wineskin hung from an arm
      { const x = x0-10; cyl(.07,.08,2.4,C.wood,x,1.2,z-1,root,6); box(.06,.06,1.1,C.wood,x,2.35,z-.5,root,false); box(.02,.5,.02,C.linen,x,2.05,z,root,false);
        const sk = new THREE.Mesh(new THREE.SphereGeometry(.22,10,8), L(0x5c3a22)); sk.scale.set(1,1.4,.8); sk.position.set(x,1.55,z); root.add(sk); Q.skin = sk; collide(x-.15,z-1.15,x+.15,z-.85); }
      // 15 m: a sack held up by one taut rope from a beam
      { const x = x0-15; for(const dz of [-1,1]) cyl(.07,.08,2.8,C.wood,x,1.4,z+dz,root,6); box(.1,.1,2.2,C.wood,x,2.8,z,root,false);
        const rp = cyl(.018,.018,1.1,C.linen,x,2.2,z,root,5); const sa = cyl(.24,.3,.7,C.sack,x,1.3,z,root,8); Q.rope = rp; Q.sack = sa; collide(x-.15,z-1.15,x+.15,z-.85); collide(x-.15,z+.85,x+.15,z+1.15); }
      // 20 m: a lit lantern on a post
      { const x = x0-20; cyl(.07,.08,2.2,C.wood,x,1.1,z-.5,root,6); box(.06,.06,.6,C.wood,x,2.15,z-.25,root,false); const ln = box(.2,.3,.2,glow(0xffd9a0),x,1.85,z,root,false);
        const ll = new THREE.PointLight(0xffd0a0, 6, 0, 2); ll.position.set(x,1.85,z+.2); root.add(ll); Q.lantern = ln; Q.lanternLight = ll; collide(x-.15,z-.65,x+.15,z-.35); } }
    // over the south-west rim, far off (section 6: the city lies south and west of the quarry): the city hill and its wall against the sky, and the fort at the highest corner. Flat, unhatched, a silhouette.
    // Built facing north from the act's opening spot, then turned there to face south-west
    // Built at 140 m from where the act opens and scaled out half as far again, past 200 m, where the picture stops cutting far things lighter
    { const ink = new THREE.MeshBasicMaterial({color:0x07080d}), black = new THREE.MeshBasicMaterial({color:0x000000}), sil = new THREE.Group(), Z = -162, crest = x => 72 - Math.pow((x-25)/62, 2)*62;
      sil.position.set(X+7, 1.68, -3); sil.rotation.y = Math.PI*.75; sil.scale.setScalar(1.5); root.add(sil); pl.hide.push(sil);
      const add = (geo, mat, x, y, z, sx=1, sy=1, sz=1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); sil.add(m); noHatch.push(m); return m; }, dome = new THREE.SphereGeometry(1,24,12,0,6.283,0,1.57);
      add(dome, ink, 25, 10, Z, 66, 62, 10); add(dome, ink, -40, 6, Z+4, 70, 30, 8);
      for(let x = -30; x < 24; x += 3){ const y = crest(x+1.5); add(new THREE.BoxGeometry(3.2,5,2), ink, x+1.5, y+1.5, Z+12); if(x % 12 === 0) add(new THREE.BoxGeometry(3.5,9,3.5), ink, x+1.5, y+3.5, Z+12); }
      add(new THREE.BoxGeometry(16,15,12), black, 27, crest(27)+6, Z+14); add(new THREE.BoxGeometry(5,5,5), black, 32, crest(27)+15, Z+14); }
  });

  /* ---- B2. Under the wall: a strip 70 by 14 along the wall foot. Megalithic base to 3 m, masonry to the sentries' walk at 9 m, the alarm bell on the corner tower, the outflow two thirds along ---- */
  make('fortWall', { bounds:[VWX-34.5,VWX+34.5,-6.4,6.6], zoom:12, title:'Under the Wall', sub:'Tarragona, the north-east corner', turn:'mirror', cx:VWX, store:FORT.w }, () => { const X = VWX, W = FORT.w;
    nightSky(X, [-50, 90, 160]);
    floor(C.earth, X, 0, 70, 14); flat(C.earth, X, 0, 300, 300, -.04);
    let s = 17; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
    // the goat path, wandering a little, east to west
    for(let x = -34; x < 34; x += 2){ const z = 2.6 + Math.sin(x*.21)*.9; const m = box(2.3,.02,1.1,C.path,X+x+1,.012,z,root,false); m.rotation.y = Math.cos(x*.21)*.2; }
    // the base: great blocks laid without mortar, each a different length, their tops uneven
    for(let x = -35; x < 35;){ const len = Math.min(35 - x, 2.4 + rnd()*2.4), h = 2.6 + rnd()*.6, out = rnd()*.25; slab(X+x+.04, -9.5, X+x+len-.04, -7+out, 0, h, rnd() < .5 ? C.mega : C.rock); x += len; }
    // masonry above, to the walk; merlons along the outer edge
    for(let x = -35; x < 35; x += 10) slab(X+x, -9.5, X+x+10, -7.2, 2.8, 9, x % 20 ? C.mason : C.masonD);
    for(let x = -34.5; x < 29; x += 2) slab(X+x, -7.6, X+x+1.1, -7.2, 9, 10, C.mason);
    collide(X-36, -10, X+36, -6.9);
    door('fortWall', X+33.6, 5.4, 'Back up to the quarry', 'fortQuarry', VQX, 15.6, Math.PI);
    W.walkY = 9; W.walkZ = -8.4; W.walk = [V(X-33,9,-8.4), V(X+28,9,-8.4)];   // the sentries' beat runs along here (stage C)
    // the corner brazier on the walk, where a sentry goes to relight a lamp that has been shot out (8.2)
    { const bx = X+26.2, bz = -9.1; cyl(.32,.18,.5,C.iron,bx,9.55,bz,root,8); cyl(.05,.05,.3,C.iron,bx,9.15,bz,root,5); fire(bx,9.85,bz,10,0xff9a50,.45); W.brazier = V(bx, 9, bz+.75); }
    // the corner tower at the east end, standing forward of the wall; the alarm bell hangs on its west face, its rope running taut up to the walk
    slab(X+29, -11, X+35, -4, 0, 3.2, C.mega); slab(X+29, -11, X+35, -4.2, 3.2, 13, C.mason); for(let k=0;k<3;k++) slab(X+29.2+k*2, -4.4, X+30.3+k*2, -4, 13, 14, C.mason); collide(X+29, -11, X+35, -4);
    { const bx = X+28.3, by = 8.4, bz = -5.4; box(1.2,.14,.14,C.iron,bx+.4,by+.9,bz,root,false); const bell = new THREE.Mesh(new THREE.CylinderGeometry(.22,.42,.7,12,1,true), new THREE.MeshLambertMaterial({color:0x6a5a3a, side:THREE.DoubleSide})); bell.position.set(bx,by+.4,bz); root.add(bell);
      const a = V(bx,by+.8,bz), b = V(X+27.2,W.walkY+1.1,-7.5), d = b.clone().sub(a), rope = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,d.length(),5), C.linen); rope.position.copy(a).addScaledVector(d,.5); rope.quaternion.setFromUnitVectors(V(0,1,0), d.clone().normalize()); root.add(rope);
      cyl(.08,.08,1.3,C.wood,X+27.2,W.walkY+.65,-7.5,root,6); W.bell = bell; W.rope = rope; W.ropeEnds = [a, b]; }
    // the outflow: a dark slot 1.2 high in the base, two thirds of the way along from the east, the stain under it, a wet channel down into the dry ditch
    { const x = X+35-70*2/3; W.slot = V(x,0,-6.9); slab(x-.7,-7.1,x+.7,-6.7,.15,1.35,C.pit,{shadow:false}); slab(x-.9,-6.95,x+.9,-5.6,0,.015,C.wet,{shadow:false}); slab(x-2.4,-6.6,x-.6,-5.9,0,.012,C.wet,{shadow:false});
      door('fortWall', x, -5.9, 'Crawl into the outflow', 'fortCistern', VCX+8, 0, -Math.PI/2, undefined, 1.9); }
    // the dry ditch: west of the outflow, along the wall foot
    { const x0 = X-35, x1 = X+35-70*2/3-2.4; slab(x0,-6.9,x1,-4.6,-.6,.01,C.dark,{shadow:false}); slab(x0,-4.75,x1,-4.45,0,.18,C.earth); collide(x0,-6.9,x1,-4.5); W.ditch = [x0, x1]; }
    // scrub on the slope: low cover, here and there a thicket big enough to stop a man
    for(let i=0;i<46;i++){ const x = -33 + rnd()*66, z = -4 + rnd()*10.5; if(Math.abs(z - (2.6 + Math.sin(x*.21)*.9)) < 1 || (x > -14 && x < -10 && z < -2)) continue; const r = .35 + rnd()*.6, b = new THREE.Mesh(new THREE.SphereGeometry(r,8,6), C.scrub); b.scale.y = .7; b.position.set(X+x,r*.5,z); b.castShadow = true; root.add(b); if(r > .8) collide(X+x-r*.7,z-r*.7,X+x+r*.7,z+r*.7); }
    for(let i=0;i<10;i++){ const x = -32 + rnd()*64; pine(X+x, -1.5, 9 + rnd()*6, .9 + rnd()*.5); }
  });

  /* ---- B3. The Roman drain, 2 wide, 2.2 high, 18 long, rising west into the cistern: 10 by 8, vaulted 6 high. The same grey blocks as the drain under Cologne ---- */
  FORT.w.walkZ = -FORT.w.walkZ; FORT.w.out = -1;   // the walk's z, turned with the rest; out: from the wall toward the path, along z

  make('fortCistern', { bounds:[VCX-18.6,VCX+8.6,-3.6,3.6], zoom:10, music:'crypt', title:'The Drain', sub:'Under the Black Fort' }, () => { const X = VCX, Cn = FORT.c;
    root.add(new THREE.HemisphereLight(0x5a6672, 0x14100c, .14));
    const blk = (rx, ry) => tileMat('#7c766c','#6e685f',rx,ry), brick = IK.stone(43, [128,100,80], 10, 2);
    // the drain: its floor climbs .8 from the outflow to the cistern; kerbs, joints, the vault drawn only in first person
    { const len = 18, rise = .8, f = box(len,.1,2,C.wet,X,-rise/2-.05,0,root,false); f.rotation.z = -Math.atan2(rise,len);
      slab(X-9,-1.5,X+9,-1,-.8,1.2,blk(6,1)); slab(X-9,1,X+9,1.5,-.8,1.2,blk(6,1),{hide:true}); collide(X-9,-2.5,X+9,-1); collide(X-9,1,X+9,2.5);
      for(let x = -7; x < 9; x += 3) box(.3,1.9,.06,C.dark,X+x,.2,-.97,root,false);
      const v = new THREE.Mesh(new THREE.CylinderGeometry(1,1,18,14,1,true,0,Math.PI), brick); v.material.side = THREE.DoubleSide; v.rotation.z = Math.PI/2; v.position.set(X,1.2,0); root.add(v); pl.hide.push(v);
      // the outflow end: the slot, and the night beyond it
      slab(X+9,-1.5,X+9.5,1.5,-.8,2.4,blk(1,1),{hide:true}); slab(X+8.98,-.7,X+9.02,.7,-.6,.6,new THREE.MeshBasicMaterial({color:0x0c1422}),{shadow:false}); collide(X+9,-1.5,X+9.5,1.5);
      door('fortCistern', X+8.3, 0, 'Back out to the ditch', 'fortWall', VWX+35-70*2/3, 5, Math.PI, undefined, 1.6); }
    // the cistern: a landing where the drain comes in, three steps down to a walkway along the north wall, and the rest water
    const W0 = X-19, E0 = X-9.5, LW = X-11.5, WY = -1, FY = -3;
    slab(W0,-4.5,E0,-4,FY,2,blk(4,2)); slab(W0-.5,-4.5,W0,4.5,FY,2,blk(3,2)); slab(W0,4,E0,4.5,FY,2,blk(4,2),{hide:true}); slab(E0,-4.5,E0+.5,-1,FY,2,blk(1,2),{hide:true}); slab(E0,1,E0+.5,4.5,FY,2,blk(1,2),{hide:true}); slab(E0,-1,E0+.5,1,1.2,2,blk(1,1),{hide:true}); slab(W0-.5,-4.5,W0,4.5,2,6.1,blk(3,1),{shadow:false}); slab(E0,-4.5,E0+.5,4.5,2,6.1,blk(3,1),{hide:true, shadow:false});   // the end walls, up into the vault
    collide(W0-1,-5,E0+.5,-4); collide(W0-1,4,E0+.5,5); collide(W0-1,-4,W0,4); collide(E0,-4,E0+.5,-1); collide(E0,1,E0+.5,4);
    { const v = new THREE.Mesh(new THREE.CylinderGeometry(4,4,9.5,24,1,true,0,Math.PI), brick); v.material.side = THREE.DoubleSide; v.rotation.z = Math.PI/2; v.position.set((W0+E0)/2,2,0); root.add(v); pl.hide.push(v); }
    slab(LW,-4,E0,4,FY,0,blk(1,4)); slab(LW-.4,-4,LW,-2.8,FY,-.333,blk(1,1)); slab(LW-.8,-4,LW-.4,-2.8,FY,-.667,blk(1,1)); slab(W0,-4,LW-.8,-2.8,FY,WY,blk(3,1));
    flat(C.wet, (W0+LW)/2, .6, LW-W0, 6.8, FY);
    // the water: one surface, its height set by the cistern level (stage C). At 1 it stands .6 over the walkway; at .2 the walkway and the ladder foot are clear
    Cn.y0 = FY; Cn.y1 = -.4; Cn.walkY = WY; Cn.yAt = lv => Cn.y0 + (Cn.y1 - Cn.y0)*lv;
    { const w = new THREE.Mesh(new THREE.PlaneGeometry(LW-W0, 8), new THREE.MeshLambertMaterial({color:0x0e2a36, emissive:0x0a2530, transparent:true, opacity:.92})); w.rotation.x = -Math.PI/2; w.position.set((W0+LW)/2, Cn.y1, 0); root.add(w); Cn.water = w; }
    // the high-water mark: a dark line where the water has stood, and the walls darker below it. The surface falls away from it as the cistern drains (8.3)
    { const stain = new THREE.MeshBasicMaterial({ color:0x000000, transparent:true, opacity:.28, depthWrite:false }), line = L(0x2a2a26), Y1 = Cn.y1;
      for(const [x0,z0,x1,z1,hide] of [[W0,-4,LW,-3.99,false],[W0,-4,W0+.01,4,false],[W0,3.99,LW,4,true],[LW-.01,-2.8,LW,4,true]]){
        const ln = slab(x0-.005,z0-.005,x1+.005,z1+.005,Y1-.04,Y1+.03,line,{shadow:false}); const wash = slab(x0-.002,z0-.002,x1+.002,z1+.002,FY,Y1-.04,stain,{shadow:false}); if(hide) pl.hide.push(ln, wash); } }
    // wet: the walkway, its steps and the ladder's foot stay dark a while after the water has left them
    Cn.wetM = new THREE.MeshBasicMaterial({ color:0x061016, transparent:true, opacity:0, depthWrite:false }); Cn.wet = 1;
    flat(Cn.wetM, (W0+LW-.8)/2, -3.4, LW-.8-W0, 1.2, WY+.012); flat(Cn.wetM, LW-.6, -3.4, .4, 1.2, -.667+.012); flat(Cn.wetM, LW-.2, -3.4, .4, 1.2, -.333+.012);
    // the walkway, kept so the water can shut it (stage C), and the ladder at its west end up to the hatch in the vault
    Cn.walk = [W0, -4, LW, -2.8]; Cn.ladder = V(W0+.6, WY, -3.4);
    { const lx = W0+.25, top = 2 + Math.sqrt(16 - 3.4*3.4); for(const dz of [-.25,.25]) box(.07,top-WY,.07,C.wood,lx,(top+WY)/2,-3.4+dz,root,false); for(let y = WY+.3; y < top; y += .32) box(.06,.05,.5,C.wood,lx,y,-3.4,root,false);
      for(const dz of [-.25,.25]) box(.085,Cn.y1-WY,.085,Cn.wetM,lx,(Cn.y1+WY)/2,-3.4+dz,root,false); box(.075,.065,.52,Cn.wetM,lx,WY+.3,-3.4,root,false);   // the foot of the ladder, wet below the mark
      slab(lx-.4,-4,lx+.6,-2.8,top-.05,top+.05,C.dark,{shadow:false}); door('fortCistern', W0+.7, -3.4, 'Climb to the hatch', 'fortInside', VFX-4.5, 2.4, Math.PI/2, undefined, WY+2.6); }
    // two sluices in the landing's edge (A to the ditch, B to the gate's counterweight pit) and the windlass that works the main penstock in the pool below
    // each reads as what it does (brief 8.3). A, to the ditch: an iron-banded gate raised on a screw by a hand-wheel, a wide grating behind it over the culvert to the drain.
    // B, to the counterweight pit: a plain timber gate raised by a long bar on a post, a narrow grating, a lead pipe running off south toward the gatehouse
    const sluice = (z, name) => { const A = name === 'A'; slab(LW-.12,z-.6,LW+.12,z-.45,FY,.9,blk(1,1)); slab(LW-.12,z+.45,LW+.12,z+.6,FY,.9,blk(1,1)); slab(LW-.12,z-.6,LW+.12,z+.6,.8,.95,blk(1,1));
      const gate = slab(LW-.05,z-.45,LW+.05,z+.45,FY+.2,.6,C.wood); if(A) for(const y of [-.9,.1]) box(.12,.08,.92,C.iron,0,y,0,gate,false);   // the bands ride with the gate
      let lever, wheel = null, screw = null;
      if(A){ screw = cyl(.04,.04,1.6,C.iron,LW,1.2,z,root,6); wheel = new THREE.Group(); wheel.position.set(LW+.14,1.35,z); root.add(wheel);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(.32,.035,5,14), C.iron); rim.rotation.y = Math.PI/2; wheel.add(rim);
        for(let k = 0; k < 3; k++){ const sp = box(.03,.62,.03,C.iron,0,0,0,wheel,false); sp.rotation.x = k*Math.PI/3; }
        lever = box(.01,.01,.01,C.iron,LW+.55,.45,z,root,false); lever.visible = false; }
      else { box(.14,1.1,.14,C.wood,LW+.35,.55,z+.35,root,false);                                  // the post
        lever = new THREE.Group(); lever.position.set(LW+.35,1.05,z+.35); root.add(lever); box(1.5,.08,.08,C.wood,-.25,0,0,lever,false); box(.06,.5,.06,C.iron,-.95,-.25,0,lever,false); }
      // the grating over the culvert behind the gate, and the water to be seen running under it while the gate is up and the penstock open
      const gw = A ? .9 : .5, run = new THREE.Mesh(new THREE.PlaneGeometry(1.6, gw), new THREE.MeshBasicMaterial({ color:0x2c4a58, transparent:true, opacity:0, depthWrite:false })); run.rotation.x = -Math.PI/2; run.position.set(LW+.95, -.25, z); root.add(run);
      slab(LW+.15,z-gw/2,LW+1.75,z+gw/2,-.3,-.29,C.pit,{shadow:false}); for(let k=0;k<6;k++) box(.04,.04,gw,C.iron,LW+.25+k*.28,.01,z,root,false);
      if(!A){ const pipe = cyl(.07,.07,3.6,L(0x585c60),LW+1.7,.07,z+2.1,root,6); pipe.rotation.x = Math.PI/2; }
      const tag = box(.3,.2,.02,C.linen,LW+.13,.6,z+.62,root,false); return { name, gate, lever, wheel, screw, run, tag, pos:V(LW+.6,0,z), open:false }; };
    Cn.sluiceA = sluice(3.1, 'A'); Cn.sluiceB = sluice(1.4, 'B');
    { const wz = -1.1, wx = LW+1.1; for(const dz of [-.65,.65]) slab(wx-.12,wz+dz-.12,wx+.12,wz+dz+.12,0,1.1,C.wood); const drum = cyl(.22,.22,1.2,C.wood,wx,1,wz,root,10); drum.rotation.x = Math.PI/2;
      const crank = new THREE.Group(); crank.position.set(wx,1,wz+.7); root.add(crank); box(.06,.5,.06,C.iron,0,.25,0,crank,false); box(.06,.06,.25,C.iron,0,.5,.12,crank,false);
      const pen = slab(LW-1.6,wz-.9,LW-1.4,wz+.9,FY,-.2,C.wood); slab(LW-1.75,wz-1,LW-1.25,wz-.9,FY,.2,blk(1,1)); slab(LW-1.75,wz+.9,LW-1.25,wz+1,FY,.2,blk(1,1));
      // the rope: wound on the drum, and run off it down to the penstock's head. Its run is redrawn as the penstock moves
      const ropeM = L(0x8a7550); for(let k = 0; k < 5; k++){ const c = new THREE.Mesh(new THREE.TorusGeometry(.235,.028,4,12), ropeM); c.position.set(0, -.3 + k*.13, 0); c.rotation.x = Math.PI/2; drum.add(c); }
      const chain = cyl(.025,.025,1,ropeM,LW-.4,.3,wz,root,5); chain.userData.from = V(wx-.2,1.18,wz);
      collide(wx-.2,wz-.85,wx+.2,wz+.85); Cn.windlass = { drum, crank, pos:V(wx+.5,0,wz), hold:V(wx+.55,0,wz+.9), holdYaw:-Math.PI/2 }; Cn.penstock = { gate:pen, chain }; }
    // a little cold light from the hatch's edges and from the drain mouth; Agrippa's own lantern does the rest
    { const l1 = new THREE.PointLight(0x7f9ab8, 3, 9, 2); l1.position.set(W0+1,3.5,-3); root.add(l1); const l2 = new THREE.PointLight(0x7f9ab8, 2, 6, 2); l2.position.set(X+8,.6,0); root.add(l2); }
    pl.heightAt = (x, z) => { if(x >= E0) return x > X-9 ? -.8*(x-(X-9))/18 : 0; if(x >= LW) return 0; if(z < -2.8){ if(x >= LW-.4) return -.333; if(x >= LW-.8) return -.667; return WY; } return FY; };
  });

  /* ---- B4. Inside: the undercroft (12 by 8, pillars, barrels), the stores (6 by 6), the guardroom (6 by 5, the watch ledger, four cots), and the stair up to the yard ---- */
  make('fortInside', { bounds:[VFX-5.6,VFX+13.2,-5.1,5.1], zoom:10, music:'crypt', title:'The Black Fort', sub:'The undercroft' }, () => { const X = VFX, I = FORT.i, H = 3.2;
    root.add(new THREE.HemisphereLight(0x5a6672, 0x18130e, .12));
    floor(C.flags, X+3.8, 0, 20, 11.2);
    // outer walls: north and west full; south and east only in first person. Inner walls low from overhead
    run(X, -6, 6, -4.4, -4, H, C.mason, true, [[-1.7,-.3], [2.3,3.7]], 'full'); run(X, 6, 13.6, -5.9, -5.5, H, C.mason, true, [], 'full');
    // two alcoves off the undercroft's north side, 1.4 wide and 1.2 deep: room to stand out of a sight line (section 7)
    for(const ax of [-1, 3]){ slab(X+ax-1.1, -5.6, X+ax+1.1, -5.2, 0, H, C.mason, { col:true }); for(const s of [-1, 1]) slab(X+ax+s*.7-(s < 0 ? .4 : 0), -5.2, X+ax+s*.7+(s > 0 ? .4 : 0), -4.4, 0, H, C.mason, { col:true }); pl.hide.push(slab(X+ax-1.1, -5.6, X+ax+1.1, -4, H, H+.3, C.dark, { shadow:false })); }
    run(X, -4, 4, -6.4, -6, H, C.mason, false, [], 'full'); run(X, -5.5, -4, 5.6, 6, H, C.mason, false, [], 'full'); run(X, 4, 5.5, 5.6, 6, H, C.mason, false, [], 'full');
    run(X, -6, 6, 4, 4.4, H, C.mason, true, [], 'hide'); run(X, 6, 13.6, 5.5, 5.9, H, C.mason, true, [], 'hide'); run(X, -5.5, 3.4, 13.6, 14, H, C.mason, false, [], 'hide'); run(X, 3.4, 5.5, 13.6, 14, H, C.mason, false, [], 'hide');
    run(X, -4, 4, 5.85, 6.15, H, C.masonD, false, [[-3.3,-1.9], [1.9,3.3]], 'part');    // undercroft | stores and guardroom: both doorways 1.4 clear
    run(X, 6, 12, .35, .65, H, C.masonD, true, [[6.2,7.6]], 'part');                    // stores | guardroom, 1.4 clear
    run(X, -5.5, 5.5, 11.85, 12.15, H, C.masonD, false, [[-5.4,-4.1], [2.2,3.6]], 'part');   // stores and guardroom | stair, 1.4 clear; and from behind the stores' shelves, under the stair
    run(X, 12, 13.6, 3.6, 3.9, H, C.masonD, true, [], 'part');                           // the stair's foot
    for(const [x0, x1, z0, z1] of [[-6,6,-4,4],[6,12,-5.5,.5],[6,12,.5,5.5],[12,13.6,-5.5,3.4]]) pl.hide.push(slab(X+x0, z0, X+x1, z1, H, H+.3, C.dark, { shadow:false }));
    // the undercroft: six pillars, barrels along the walls; the hatch from the cistern at its west end
    for(const px of [-3, 0, 3]) for(const pz of [-1.4, 1.4]) slab(X+px-.3, pz-.3, X+px+.3, pz+.3, 0, H, C.masonD, { col:true });
    for(const [bx, bz] of [[-5.3,-3.3],[-4.5,-3.4],[-3.7,-3.3],[-5.3,-2.5],[1,-3.4],[1.8,-3.4],[5.3,-.5],[5.3,.4],[-1.2,3.4]]) barrel(X+bx, bz);
    // stacks to crouch behind (section 7): by the south wall on the way to the guardroom, and against the north wall short of the stores
    for(const [cx, cz, n] of [[3.4,3.4,2],[-2.4,3.4,1],[4.6,-3.4,2],[-.2,3.45,1]]) { box(.8,.8,.8,C.wood,X+cx,.4,cz); if(n > 1) box(.7,.7,.7,C.wood,X+cx+.05,1.15,cz,root,false); collide(X+cx-.4,cz-.4,X+cx+.4,cz+.4); }
    I.hatch = V(X-4.5, 0, 1.1); slab(X-5.1,.5,X-3.9,1.7,0,.02,C.pit,{shadow:false}); { const lid = box(1.2,.08,1.2,C.wood,X-4.5,.6,1.7-.04,root,false); lid.rotation.x = -1.3; lid.position.z = 2.25; }
    door('fortInside', X-4.5, 1.1, 'Go down the ladder', 'fortCistern', VCX-18.3, -3.4, Math.PI/2, undefined, 1.6);
    { const l = new THREE.PointLight(0xffc890, 5, 8, 2); l.position.set(X+.2,2.2,-1.1); root.add(l); box(.16,.24,.16,glow(0xffd9a0),X,2,-1.1,root,false); I.lamp = l; }
    // the stores: shelves, sacks, crates
    // the shelves stand pulled off the north wall, a metre out: room behind them to crouch, and the way under the stair (section 7)
    for(let k=0;k<3;k++){ IK.shelf(X+7.65+k*1.35, 1.1, -4.2, 1.25, true); IK.shelf(X+7.65+k*1.35, 1.8, -4.2, 1.25, true); box(1.25,1.9,.08,C.wood,X+7.65+k*1.35,.95,-4.48); } collide(X+7,-4.55,X+11,-3.9);
    for(const [sx, sz] of [[11.3,-3.5],[11.3,-2.7],[10.6,-3.2],[11.3,-1.9]]) cyl(.28,.33,.75,C.sack,X+sx,.37,sz,root,8);
    for(const [cx, cz, ch] of [[8.7,-2.4,.7],[8.7,-1.5,.6],[9.5,-2,.5]]) { box(.8,ch,.8,C.wood,X+cx,ch/2,cz); collide(X+cx-.4,cz-.4,X+cx+.4,cz+.4); } collide(X+10.2,-3.9,X+11.6,-1.5);
    // the guardroom: a table with dice and the watch ledger, four cots (two of them occupied, stage C), a fire
    { const tx = X+9, tz = 3.6; slab(tx-.8,tz-.4,tx+.8,tz+.4,.72,.8,C.wood); for(const [dx, dz] of [[-.7,-.3],[.7,-.3],[-.7,.3],[.7,.3]]) box(.08,.72,.08,C.wood,tx+dx,.36,tz+dz,root,false); collide(tx-.8,tz-.4,tx+.8,tz+.4);
      for(const [sx, sz] of [[-.4,-.85],[.4,.85]]) box(.35,.45,.35,C.wood,tx+sx,.22,tz+sz); I.ledger = box(.32,.06,.42,L(0x4a2a1a),tx-.35,.83,tz,root,false); I.ledgerPos = V(tx-.35,0,tz); I.table = V(tx,0,tz);
      for(let k=0;k<3;k++) box(.04,.04,.04,C.linen,tx+.3+k*.08,.82,tz-.1+k*.05,root,false); }
    // the cots stand on legs, high enough to crawl under (section 7): their colliders give way while he is crouched (stage C2)
    I.cots = []; I.cotCols = []; for(const [cx, cz] of [[8.95,1.25],[10.95,1.25],[7.35,4.85],[9.35,4.85]]){ slab(X+cx-.95,cz-.4,X+cx+.95,cz+.4,.62,.72,C.wood); for(const [lx, lz] of [[-.88,-.33],[.88,-.33],[-.88,.33],[.88,.33]]) box(.07,.62,.07,C.wood,X+cx+lx,.31,cz+lz,root,false);
      box(1.6,.1,.7,C.canvas,X+cx+.1,.77,cz,root,false); I.cots.push(V(X+cx,0,cz)); I.cotCols.push(collide(X+cx-.95,cz-.4,X+cx+.95,cz+.4)); }
    { const hx = X+11.4, hz = 4.6; slab(hx-.4,hz-.4,hx+.4,hz+.4,0,.3,C.masonD,{col:true}); fire(hx,.3,hz,14,0xffb070,.5); I.hearth = V(hx-.7,0,hz-.7); }
    // the stair: from the guardroom's east door, north, up 3.2 to the yard door
    const N = 10, RISE = H/N, RUN = .7, Z0 = 2.4;
    for(let k=0;k<N;k++) slab(X+12, Z0-(k+1)*RUN, X+13.6, Z0-k*RUN, k < 6 ? 0 : (k+1)*RISE-.22, (k+1)*RISE, C.mason, { shadow:k > 5 });
    slab(X+12, -5.5, X+13.6, Z0-N*RUN, H-.25, H, C.mason); I.stairTop = V(X+12.8, H, -5);
    // under the stair (section 7): open from the stores, closed at its low end by a boarding that is there only for a man on the floor
    box(1.4,1.9,.08,C.wood,X+12.8,.95,Z0-6*RUN-.04); I.underStair = collide(X+12.1, Z0-6*RUN-.15, X+13.6, Z0-6*RUN+.05);
    door('fortInside', X+12.8, -5, 'Up to the yard', 'fortYard', VYX-10.1, -3, Math.PI/2, () => player.pos.y > 1.5, H+2.3);
    pl.heightAt = (x, z) => { const lx = x - X; if(lx < 12 || lx > 13.6 || z > Z0) return 0; const k = Math.floor((Z0 - z)/RUN), h = k >= N ? H : (k+1)*RISE; return player.pos.y < 1.2 && h > 1.9 ? 0 : h; };
  });

  /* ---- B5. The yard (22 by 18 inside its walls), the gatehouse on the south side with a gate that lifts and its counterweight pit, the strongroom, and the stair to the parapet on the north wall ---- */
  make('fortYard', { bounds:[VYX-13.4,VYX+13.4,-11.4,10.4], zoom:12, title:'The Black Fort', sub:'The yard', turn:'half', cx:VYX, store:FORT.y }, () => { const X = VYX, Y = FORT.y, TOP = 5;
    Y.night = nightSky(X, [-70, 85, -150]);   // kept: first light turns it to day (C6)
    for(const [x0, x1, z0, z1] of [[-11,11,-9,5.6],[-11,2,5.6,6.9],[4.2,11,5.6,6.9],[-11,11,6.9,9]]) flat(C.flags, X+(x0+x1)/2, (z0+z1)/2, x1-x0, z1-z0);
    // the north wall carries the walk; Agrippa walks its top, so it is held by height, not a collider. The others are plain
    slab(X-13.5, -11.5, X+13.5, -9, 0, TOP, C.mason); for(let x = -13.4; x < 13.4; x += 1.6) slab(X+x, -11.9, X+x+.9, -11.5, TOP, TOP+1.2, C.mason); slab(X-13.5,-11.9,X+13.5,-11.5,TOP,TOP+.5,C.mason);
    slab(X-13.5, -9, X-11, 9, 0, 7, C.mason, { col:true }); slab(X+11, -9, X+13.5, 2.4, 0, 7, C.mason, { col:true, hide:true }); slab(X+11, 3.6, X+13.5, 9, 0, 7, C.mason, { col:true, hide:true }); slab(X+11, 2.4, X+13.5, 3.6, 2.6, 7, C.mason, { hide:true }); collide(X+11.4, 2.4, X+13.5, 3.6);
    slab(X+11, 2.4, X+13.5, 9, 0, 1.2, C.masonD); slab(X+11, -9, X+13.5, 2.4, 0, 1.2, C.masonD);
    slab(X+10.96, 2.5, X+11, 3.5, 0, 2.5, C.pit, { shadow:false }); door('fortYard', X+10.2, 3, 'Down to the undercroft', 'fortInside', VFX+12.8, -4.8, 0, undefined, 3.1);
    // the gatehouse: two towers and the arch between, a gate that lifts, and beside it, under a grating, the pit where its counterweight sits
    for(const s of [-1, 1]){ slab(X+s*1.6, 7, X+s*4.5, 11.5, 0, 9, C.mason, { col:true, hide:true }); slab(X+s*1.6, 7, X+s*4.5, 11.5, 0, 1.2, C.masonD); }
    slab(X-11, 9, X-4.5, 11.5, 0, 7, C.mason, { col:true, hide:true }); slab(X+4.5, 9, X+11, 11.5, 0, 7, C.mason, { col:true, hide:true }); slab(X-11, 9, X-4.5, 11.5, 0, 1.2, C.masonD); slab(X+4.5, 9, X+11, 11.5, 0, 1.2, C.masonD);
    slab(X-1.6, 7, X+1.6, 11.5, 4.4, 9, C.mason, { hide:true });
    { const g = new THREE.Group(); g.position.set(X, 0, 10.3); root.add(g); for(let k=0;k<7;k++) box(.1,4.3,.1,C.iron,-1.5+k*.5,2.15,0,g,false); for(let k=0;k<5;k++) box(3.2,.1,.1,C.iron,0,.3+k*.95,0,g,false); box(3.3,.25,.25,C.wood,0,4.3,0,g,false);
      Y.gate = g; Y.gateCol = collide(X-1.6, 10.1, X+1.6, 10.5); Y.gateUp = 0; }
    { const px = X+3.1, pz = 6.25, W = 1.1, D = .65; slab(px-W,pz-D,px+W,pz+D,-3.1,-3,C.pit,{shadow:false}); for(let k=0;k<8;k++) box(.06,.06,D*2,C.iron,px-W+.14+k*.27,.04,pz,root,false); box(W*2,.06,.06,C.iron,px,.04,pz-D,root,false); box(W*2,.06,.06,C.iron,px,.04,pz+D,root,false);
      for(const s of [-1,1]){ slab(px-W,pz+s*D-.05,px+W,pz+s*D+.05,-3,0,C.masonD,{shadow:false}); slab(px+s*W-.05,pz-D,px+s*W+.05,pz+D,-3,0,C.masonD,{shadow:false}); }
      const cw = box(1.2,.9,.8,C.masonD,px,-2.4,pz,root,false); const ch = cyl(.03,.03,2.6,C.iron,px,-.7,pz+.2,root,5); Y.cw = cw; Y.cwChain = ch; Y.cwY = -2.4; Y.pit = V(px,0,pz); collide(px-W,pz-D,px+W,pz+D); }
    // the strongroom, in the north-west corner: its door shut until morning (scene 8), the garrison's pay chest inside
    { const x0 = X-11, x1 = X-7, z0 = -9, z1 = -5; slab(x0, z1-.3, x1, z1, 0, 1.2, C.masonD, { col:true }); slab(x0, z1-.3, x1, z1, 1.2, 3.2, C.mason, { hide:true });
      slab(x1-.3, z0, x1, -7.6, 0, 1.2, C.masonD, { col:true }); slab(x1-.3, -6.4, x1, z1-.3, 0, 1.2, C.masonD, { col:true }); slab(x1-.3, z0, x1, z1-.3, 1.2, 3.2, C.mason, { hide:true }); slab(x1-.3, -7.6, x1, -6.4, 2.4, 3.2, C.mason);
      pl.hide.push(slab(x0, z0, x1, z1, 3.2, 3.5, C.dark, { shadow:false }));
      const dr = slab(x1-.22, -7.6, x1-.1, -6.4, 0, 2.4, C.wood); box(.06,.2,.2,C.iron,x1-.04,1.1,-6.7,root,false); Y.strongDoor = dr; Y.strongCol = collide(x1-.3, -7.6, x1, -6.4); Y.strongAt = V(x1+.6, 0, -7);
      const chest = box(1,.6,.6,C.wood,x0+1.4,.3,z0+1,root); box(.18,.22,.04,C.iron,x0+1.4,.4,z0+1.31,root,false); collide(x0+.9,z0+.7,x0+1.9,z0+1.3); Y.chest = chest; Y.chestAt = V(x0+1.4, 0, z0+1.9); }
    // the stair to the parapet, against the north wall: fifteen steps west to east, a landing, then the walk
    const N = 15, RISE = TOP/N, RUN = .45, S0 = 2.5;
    for(let k=0;k<N;k++) slab(X+S0+k*RUN, -9, X+S0+(k+1)*RUN, -7.8, 0, (k+1)*RISE, C.mason, { shadow:k > 9 });
    slab(X+S0+N*RUN, -9, X+11, -7.8, 0, TOP, C.mason); Y.parapet = V(X, TOP, -10.2);
    pl.heightAt = (x, z) => { const lx = x - X; if(z < -9) return TOP; if(z <= -7.8 && lx >= S0){ const k = Math.floor((lx - S0)/RUN); return k >= N ? TOP : (k+1)*RISE; } return 0; };
    // torches: two at the gate, one by the strongroom, one at the stair door
    for(const [tx, tz] of [[-1.9, 6.8], [1.9, 6.8], [-6.7, -4.6], [10.7, 2.1]]) { box(.06,.5,.06,C.iron,X+tx,2.1,tz,root,false); fire(X+tx, 2.3, tz, 12, 0xffb070, .3); }
    // beyond the parapet: the city's roofs falling away, the sea past them, the country inland to east and west. As written in the brief (see the hand-back)
    { const R = [], B = []; let s = 29; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
      for(let i=0;i<190;i++){ const x = -95 + rnd()*190, z = -18 - rnd()*82, y0 = -6 - (-z - 18)*.32, w = 3.5 + rnd()*4, d = 4 + rnd()*5, h = 4 + rnd()*5, ry = (rnd()-.5)*.5; B.push([w, h, d, X+x, y0 + h/2, z, ry]); R.push([w*.72, 1.6, d*1.02, X+x, y0 + h + .8, z, ry + Math.PI/4]); }
      pl.hide.push(merged(B, C.plaster), merged(R, L(0x6a4a38)));
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(420, 110), new THREE.MeshLambertMaterial({color:0x0a1420, emissive:0x04080e})); sea.rotation.x = -Math.PI/2; sea.position.set(X, -36, -150); root.add(sea); pl.hide.push(sea); Y.sea = sea;
      for(const [hx, hz, r, h] of [[-120,-30,40,40],[-150,40,46,52],[125,-20,38,36],[150,50,44,48],[-60,120,50,46],[60,130,46,50]]){ const m = new THREE.Mesh(new THREE.ConeGeometry(r,h,7), L(0x2a2e36)); m.position.set(X+hx,h/2-12,hz); root.add(m); pl.hide.push(m); } }
  });
}
// The act's checkpoints, in order, and where each one puts the player. setup will put the act's state where it should be at that point, once the act has state (stage C).
FORT.checkpoints = {
  quarry: { place:'fortQuarry', x:VQX+7,    z:-3,   yaw:-Math.PI/4, view:'fp', quest:'Grey box. The quarry: the fire and the sand table. Over the south-west rim, the city and the fort.' },
  arms:   { place:'fortQuarry', x:VQX+12.8, z:2,    yaw:Math.PI/2,  quest:'Grey box. The quarry: Ruprecht\'s wagon and the shooting lane.' },
  wall:   { place:'fortWall',   x:VWX+32,   z:-3,   yaw:-Math.PI/2, quest:'Grey box. Under the wall, at the east end of the path.' },
  water:  { place:'fortCistern',x:VCX+8,    z:0,    yaw:-Math.PI/2, quest:'Grey box. The Roman drain, rising to the cistern.' },
  inside: { place:'fortInside', x:VFX-4.5,  z:2.4,  yaw:Math.PI/2,  quest:'Grey box. The undercroft, at the top of the ladder.' },
  gate:   { place:'fortYard',   x:VYX,      z:-5,   yaw:Math.PI,        quest:'Grey box. The yard, by the gatehouse.' },
  word:   { place:'fortYard',   x:VYX,      z:0,    yaw:0,      quest:'Grey box. The yard, after the fight.' },
  light:  { place:'fortYard',   x:VYX,      z:10.2, yaw:0,      quest:'Grey box. The parapet, first light.' } };
FORT.buildMs = performance.now() - FORT.t0;
