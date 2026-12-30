/* ================= Level 2, Act I: inside the fort (brief L2-04, stage A). The undercroft, 22 by 16, with the stores, the guardroom and the stair east of it =================
   The undercroft's east wall is at X+6, where it was, so the stores, the guardroom, the stair and their doorways have not moved. It grew west, north and south, and is 4.2 high; the east rooms keep 3.2.
   Roman below, Gothic above: the lowest courses are great worn blocks, the piers and what stands on them later, smaller, golden limestone. The ribbed vault is drawn in first person only.
   Fifteen piers 4 apart. Three hanging lamps (I.hang): real lights, each a target (799b). The rest of the light is painted.
   Fourteen hiding places (I.hides), numbered as on docs/briefs/L2-04-plan.png: crouched in one, and not watched as he went in, he is not seen beyond 1.5 m (799b).
   Sebastian takes 1, 2 or 12 (I.nooks; 799p). The guards keep to the aisles between the piers when they are off their beats (799b, gpath).
   Mine, not the brief's: where each thing stands to the half metre; the drain channel's course; the colours. */
{ const { slab, make, C, V } = FORT.kit, X = VFX, I = FORT.i, H = 4.2, HE = 3.2;
  const rng = s => () => (s = (s*16807)%2147483647)/2147483647;
  const paint = (w, h, fn) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
  const lam = (map, o) => new THREE.MeshLambertMaterial(Object.assign({ map }, o));
  // coursed stone: rows of blocks of uneven length, each a little its own colour, a light top edge and a dark foot, stains, a crack here and there
  const courses = (seed, c, rows, wMin, wMax, worn) => paint(1024, 512, (g, W, Hh) => { const r = rng(seed), rh = Hh/rows; g.fillStyle = 'rgb(22,17,12)'; g.fillRect(0, 0, W, Hh);
    for(let j = 0; j < rows; j++) for(let x = -r()*wMax; x < W;){ const w = wMin + r()*(wMax - wMin), k = .8 + r()*.32, e = worn ? 3 + r()*4 : 1.5; g.fillStyle = `rgb(${c.map(v => Math.round(v*k))})`;
        g.beginPath(); g.roundRect(x + e*.5, j*rh + e*.5, w - e, rh - e, worn ? 7 + r()*9 : 2); g.fill();
        g.fillStyle = 'rgba(255,240,206,.13)'; g.fillRect(x + e, j*rh + e, w - 2*e, rh*.09); g.fillStyle = 'rgba(18,12,6,.26)'; g.fillRect(x + e, (j + 1)*rh - e - rh*.12, w - 2*e, rh*.12);
        for(let i = 0; i < (worn ? 5 : 2); i++){ g.fillStyle = r() < .6 ? `rgba(46,36,22,${.05 + r()*.1})` : `rgba(255,238,200,${.04 + r()*.07})`; g.beginPath(); g.ellipse(x + r()*w, j*rh + r()*rh, 5 + r()*w*.3, 3 + r()*rh*.3, r()*3, 0, 7); g.fill(); }
        if(worn && r() < .5){ g.strokeStyle = `rgba(24,16,10,${.35 + r()*.3})`; g.lineWidth = 1 + r(); g.beginPath(); let cx = x + r()*w, cy = j*rh + 4; g.moveTo(cx, cy); for(let q = 0; q < 5; q++){ cx += (r() - .5)*22; cy += rh*.2; g.lineTo(cx, cy); } g.stroke(); } x += w; }
    for(let i = 0; i < 22; i++){ const x = r()*W, y0 = r()*Hh*.6; g.fillStyle = `rgba(20,16,10,${.04 + r()*.08})`; g.fillRect(x, y0, 6 + r()*26, Hh - y0); } });
  const romanM = lam(courses(11, [150,138,114], 2, 250, 440, true)), gothM = lam(courses(23, [198,166,108], 6, 80, 170, false)), gothD = lam(gothM.map, { color:0x8a7c66 });
  const woodM = lam(paint(256, 256, (g, S) => { const r = rng(5); g.fillStyle = 'rgb(96,66,38)'; g.fillRect(0, 0, S, S); for(let x = 0; x < S; x += 43){ g.fillStyle = `rgba(${r() < .5 ? '40,24,10' : '150,110,66'},${.08 + r()*.14})`; g.fillRect(x, 0, 41, S); g.fillStyle = 'rgba(20,12,6,.7)'; g.fillRect(x + 41, 0, 2, S); }
    for(let i = 0; i < 260; i++){ g.strokeStyle = `rgba(30,18,8,${.08 + r()*.16})`; g.lineWidth = 1; const x = r()*S, y = r()*S; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5)*3, y + 12 + r()*50); g.stroke(); } }));
  FORT.stone = { rng, paint, lam, courses, romanM, gothM, gothD, woodM };   // the yard and the court are built of the same (795c)
  const ironM = C.iron, jarM = L(0x9a5a34), strawM = L(0xb0923f), ropeM = L(0x8a7550);

  make('fortInside', { bounds:[X-16.1, X+13.2, -8.1, 8.1], zoom:11, music:'crypt', title:'The Black Fort', sub:'The undercroft' }, pl => {
    root.add(new THREE.HemisphereLight(0x5a6672, 0x18130e, .07));
    // a block of stone from (x0,z0) to (x1,z1), its picture laid by the metre: ku by kv metres to one picture
    const blk = (x0, z0, x1, z1, y0, y1, mat, ku, kv, o = {}) => { const w = x1 - x0, h = y1 - y0, d = z1 - z0, g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dm = [[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
      for(let f = 0; f < 6; f++) for(let i = 0; i < 4; i++){ const j = f*4 + i; uv.setXY(j, uv.getX(j)*dm[f][0]/ku + x0*.13, uv.getY(j)*dm[f][1]/(f === 2 || f === 3 ? ku : kv)); }
      const m = new THREE.Mesh(g, mat); m.position.set(X + (x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2); m.castShadow = o.shadow !== false; m.receiveShadow = true; root.add(m); if(o.hide) pl.hide.push(m); if(o.col) collide(X + x0, z0, X + x1, z1); return m; };
    // a wall along x or z with doorways. full: great blocks to 1.5 and masonry above; part: low from overhead, whole in first person; hide: first person only
    const wall = (alongX, a0, a1, b0, b1, h, gaps, how) => { const cuts = [a0, ...gaps.flat(), a1], R = (s, e, y0, y1, mat, ku, kv, o) => alongX ? blk(s, b0, e, b1, y0, y1, mat, ku, kv, o) : blk(b0, s, b1, e, y0, y1, mat, ku, kv, o), lo = how === 'part' ? 1.2 : 1.5;
      for(let i = 0; i < cuts.length; i += 2){ const s = cuts[i], e = cuts[i + 1]; if(e - s < .01) continue; R(s, e, 0, lo, romanM, 5.2, 1.5, { col:true, hide:how === 'hide' }); R(s, e, lo, h, gothM, 4, 2.4, { hide:how !== 'full' }); }
      for(const [s, e] of gaps) R(s, e, 2.25, h, gothM, 4, 2.4, { hide:true }); };
    // ---- the walls. North and west whole; south and east in first person only; inner walls low from overhead
    wall(true, -16.4, 6.4, -8.4, -8, H, [], 'full'); wall(false, -8.4, 8.4, -16.4, -16, H, [], 'full'); wall(true, -16.4, 6.4, 8, 8.4, H, [], 'hide');
    wall(false, -8, -5.5, 5.85, 6.25, H, [], 'part'); wall(false, 5.5, 8, 5.85, 6.25, H, [], 'part');
    wall(false, -5.5, 5.5, 5.85, 6.15, H, [[-3.3,-1.9], [1.9,3.3]], 'part');                 // undercroft | stores and guardroom: both doorways 1.4 clear, where they were
    wall(true, 6.15, 14, -5.9, -5.5, HE, [], 'full'); wall(true, 6.15, 14, 5.5, 5.9, HE, [], 'hide'); wall(false, -5.5, 5.5, 13.6, 14, HE, [], 'hide');
    wall(true, 6.15, 11.85, .35, .65, HE, [[6.2,7.6]], 'part');                              // stores | guardroom
    wall(false, -5.5, 5.5, 11.85, 12.15, HE, [[-5.4,-4.1], [2.2,3.6]], 'part');              // stores and guardroom | stair; and from behind the stores' shelves, under the stair
    wall(true, 12.15, 13.6, 3.6, 3.9, HE, [], 'part');                                       // the stair's foot
    for(const [x0, x1, z0, z1] of [[6,12,-5.5,.5],[6,12,.5,5.5],[12,13.6,-5.5,3.4]]) pl.hide.push(slab(X+x0, z0, X+x1, z1, HE, HE+.3, C.dark, { shadow:false }));

    // ---- the floors. The undercroft's is one picture: uneven flags, the track the guards' feet have worn, a drain channel, damp by the hatch, straw and spilt grain
    const S = 2048/22.4, fx = x => (x + 16.2)*S, fz = z => (z + 8.2)*S;
    const floorT = paint(2048, Math.round(16.4*S), (g, W, Hh) => { const r = rng(77); g.fillStyle = 'rgb(20,16,12)'; g.fillRect(0, 0, W, Hh);
      for(let y = 0; y < Hh;){ const rh = (.55 + r()*.4)*S; for(let x = -r()*S; x < W;){ const w = (.6 + r()*.8)*S, k = .72 + r()*.36; g.fillStyle = `rgb(${[122,110,90].map(v => Math.round(v*k))})`; g.beginPath(); g.roundRect(x + 2, y + 2, w - 4, rh - 4, 5); g.fill();
          g.fillStyle = 'rgba(255,240,206,.08)'; g.fillRect(x + 3, y + 3, w - 6, 4); g.fillStyle = 'rgba(14,10,6,.2)'; g.fillRect(x + 3, y + rh - 8, w - 6, 5); x += w; } y += rh; }
      for(let i = 0; i < 420; i++){ g.fillStyle = r() < .6 ? `rgba(30,22,14,${.05 + r()*.1})` : `rgba(230,210,170,${.03 + r()*.05})`; g.beginPath(); g.ellipse(r()*W, r()*Hh, 20 + r()*110, 14 + r()*70, r()*3, 0, 7); g.fill(); }
      // the worn track: the two beats, and the ways to the doors
      g.lineCap = g.lineJoin = 'round'; const track = (pts, a) => { for(const [wd, al] of [[1.1, a*.5], [.7, a*.7], [.35, a]]){ g.strokeStyle = `rgba(226,204,160,${al})`; g.lineWidth = wd*S; g.beginPath(); pts.forEach(([x, z], i) => i ? g.lineTo(fx(x), fz(z)) : g.moveTo(fx(x), fz(z))); g.stroke(); } };
      track([[-10,-2.6],[-2,-2.6],[-2,2.6],[-10,2.6],[-10,-2.6]], .09); track([[2.6,-5.2],[2.6,-2.6],[6.2,-2.6]], .08); track([[5.2,-2.6],[5.2,2.6],[2.6,2.6]], .08); track([[-14,3.2],[-10,2.6]], .06); track([[-2,2.6],[6.2,2.6]], .07); track([[-2,-2.6],[2.6,-2.6]], .07);
      // damp about the hatch, and the channel that takes it away along the south side to a grating
      for(const [x, z, R, a] of [[-14.6,3.2,3.2,.5],[-13,4.8,2.2,.35],[-8,5.3,1.6,.22],[-1,5.3,1.4,.18]]){ const gr = g.createRadialGradient(fx(x), fz(z), 0, fx(x), fz(z), R*S); gr.addColorStop(0, `rgba(8,14,18,${a})`); gr.addColorStop(1, 'rgba(8,14,18,0)'); g.fillStyle = gr; g.fillRect(fx(x) - R*S, fz(z) - R*S, 2*R*S, 2*R*S); }
      g.strokeStyle = 'rgba(6,5,4,.9)'; g.lineWidth = .16*S; g.beginPath(); g.moveTo(fx(-13.6), fz(4.4)); g.lineTo(fx(-12.6), fz(5.3)); g.lineTo(fx(3.6), fz(5.3)); g.stroke(); g.strokeStyle = 'rgba(200,180,140,.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx(-12.6), fz(5.3) - .1*S); g.lineTo(fx(3.6), fz(5.3) - .1*S); g.stroke();
      g.fillStyle = 'rgb(8,7,6)'; g.fillRect(fx(3.4), fz(5.05), .5*S, .5*S); g.strokeStyle = 'rgb(70,64,56)'; g.lineWidth = 3; for(let k = 0; k < 4; k++){ g.beginPath(); g.moveTo(fx(3.46 + k*.13), fz(5.05)); g.lineTo(fx(3.46 + k*.13), fz(5.55)); g.stroke(); }
      // straw, and grain spilt from the sacks
      for(let i = 0; i < 1700; i++){ const a = r()*6.3, d = Math.pow(r(), .7)*1.9, x = fx(-2 + Math.cos(a)*d), y = fz(7 + Math.sin(a)*d*.6), b = r()*3.1; g.strokeStyle = `rgba(${190 + r()*40|0},${160 + r()*30|0},${70 + r()*30|0},${.35 + r()*.45})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b)*14, y + Math.sin(b)*14); g.stroke(); }
      for(const [cx, cz] of [[-14.4,-.3],[-5.6,1.1],[3.2,6.2]]) for(let i = 0; i < 380; i++){ const a = r()*6.3, d = r()*r()*.9; g.fillStyle = `rgba(214,186,112,${.4 + r()*.5})`; g.fillRect(fx(cx + Math.cos(a)*d), fz(cz + Math.sin(a)*d), 2.5, 2); } });
    floorT.wrapS = floorT.wrapT = THREE.ClampToEdgeWrapping;
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 16.4), lam(floorT)); m.rotation.x = -Math.PI/2; m.position.set(X - 5, 0, 0); m.receiveShadow = true; root.add(m); }
    { const t = courses(41, [120,108,90], 5, 150, 300, true); t.repeat.set(2.2, 4); const m = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 11.4), lam(t)); m.rotation.x = -Math.PI/2; m.position.set(X + 10.1, 0, 0); m.receiveShadow = true; root.add(m); }

    // ---- fifteen piers, 4 apart: a worn Roman footing, golden limestone above. Low from overhead, as the inner walls are
    const PX = [-12, -8, -4, 0, 4], PZ = [-4, 0, 4];
    for(const px of PX) for(const pz of PZ){ blk(px-.42, pz-.42, px+.42, pz+.42, 0, .55, romanM, 2.6, 1.5, { col:true }); blk(px-.34, pz-.34, px+.34, pz+.34, .55, 1.3, gothM, 2, 2.4); blk(px-.34, pz-.34, px+.34, pz+.34, 1.3, 2.75, gothM, 2, 2.4, { hide:true }); blk(px-.46, pz-.46, px+.46, pz+.46, 2.75, 2.95, gothM, 2, 2.4, { hide:true }); }
    // ---- the vault (first person): pointed ribs from pier to pier and across each bay, under a dark stone ceiling. One bay has fallen
    { const P = [], N = [], U = [], q = new THREE.Quaternion(), up = new THREE.Vector3(0, 0, 1), a = new THREE.Vector3(), b = new THREE.Vector3(), M4 = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
      const rib = (x0, z0, x1, z1, t) => { const n = 8, y = k => 2.9 + 1.22*(1 - Math.pow(Math.abs(2*k/n - 1), 1.7)); for(let k = 0; k < n; k++){ a.set(X + x0 + (x1 - x0)*k/n, y(k), z0 + (z1 - z0)*k/n); b.set(X + x0 + (x1 - x0)*(k + 1)/n, y(k + 1), z0 + (z1 - z0)*(k + 1)/n);
          const d = b.clone().sub(a), g = new THREE.BoxGeometry(t, t, d.length() + .04).toNonIndexed(); q.setFromUnitVectors(up, d.clone().normalize()); g.applyMatrix4(M4.compose(a.clone().add(b).multiplyScalar(.5), q, one)); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); U.push(...g.attributes.uv.array); g.dispose(); } };
      const XS = [-16, ...PX, 6], ZS = [-8, ...PZ, 8], fallen = (x, z) => x === -4 && z === -8;
      for(const z of PZ) for(let i = 0; i < XS.length - 1; i++) rib(XS[i], z, XS[i + 1], z, .26); for(const x of PX) for(let j = 0; j < ZS.length - 1; j++) if(!(x === -4 && ZS[j] === -8) && !(x === 0 && ZS[j] === -8)) rib(x, ZS[j], x, ZS[j + 1], .26);
      for(let i = 0; i < XS.length - 1; i++) for(let j = 0; j < ZS.length - 1; j++){ if(fallen(XS[i], ZS[j])) continue; rib(XS[i], ZS[j], XS[i + 1], ZS[j + 1], .18); rib(XS[i + 1], ZS[j], XS[i], ZS[j + 1], .18); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); const m = new THREE.Mesh(g, gothM); root.add(m); pl.hide.push(m);
      const t = gothM.map.clone(); t.needsUpdate = true; t.repeat.set(5.6, 6.8); const c = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 16.4), lam(t, { color:0x6a5c48 })); c.rotation.x = Math.PI/2; c.position.set(X - 5, H + .02, 0); root.add(c); pl.hide.push(c);
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.4), new THREE.MeshBasicMaterial({ color:0x030302 })); hole.rotation.x = Math.PI/2; hole.position.set(X - 2, H, -6.1); root.add(hole); pl.hide.push(hole); }

    // ---- what a garrison keeps. Each thing a man cannot walk through has its collider; I.hides are the places to crouch
    const hides = [], hide = (n, x0, z0, x1, z1, o) => hides.push(Object.assign({ n, x0:X + x0, z0, x1:X + x1, z1 }, o));
    const crate = (x, z, s, y = 0, ry = 0) => { const m = box(s, s, s, woodM, X + x, y + s/2, z); m.rotation.y = ry; return m; }, sack = (x, z, y = 0, lie) => { const m = cyl(.26, .32, .74, C.sack, X + x, y + (lie ? .28 : .37), z, root, 8); if(lie) m.rotation.z = Math.PI/2; return m; };
    const cask = (x, z, r = .36, h = .9) => { cyl(r*.88, r*.88, h, woodM, X + x, h/2, z, root, 10); for(const y of [.18, h - .18]) cyl(r*.92, r*.92, .05, ironM, X + x, y, z, root, 10); cyl(r, r, h*.4, woodM, X + x, h/2, z, root, 10); collide(X + x - r, z - r, X + x + r, z + r); };
    // 1, 2, 3: three great wine tuns on cradles along the north wall, a way behind them and between them
    for(const tx of [-14, -11.4, -8.8]){ const tz = -6, t = cyl(.8, .8, 1.7, woodM, X + tx, 1.08, tz, root, 16); t.rotation.x = Math.PI/2; const bl = cyl(.86, .86, .9, woodM, X + tx, 1.08, tz, root, 16); bl.rotation.x = Math.PI/2;
      for(const dz of [-.72, -.3, .3, .72]){ const h = cyl(dz*dz < .2 ? .875 : .83, dz*dz < .2 ? .875 : .83, .06, ironM, X + tx, 1.08, tz + dz, root, 16); h.rotation.x = Math.PI/2; } for(const dz of [-.55, .55]){ box(1.5, .34, .2, woodM, X + tx, .17, tz + dz); for(const sx of [-1, 1]) box(.2, .5, .2, woodM, X + tx + sx*.62, .4, tz + dz, root, false); }
      { const tap = cyl(.03, .03, .2, ironM, X + tx, .62, tz + .93, root, 6); tap.rotation.x = Math.PI/2; } collide(X + tx - .8, tz - .85, X + tx + .8, tz + .85); }
    hide(1, -14.8, -8, -11.5, -6.85); hide(1, -13.2, -6.85, -12.2, -5.3); hide(2, -11.5, -8, -8.9, -6.85); hide(2, -10.6, -6.85, -9.6, -5.3);
    cask(-7.35, -6.25); cask(-6.55, -6.5, .32, .8); hide(3, -8, -8, -6.2, -6.9);
    // 4: the fallen bay, its stones where they came down
    { const r = rng(9); for(const [cx, n] of [[-4.5, 7], [-2.1, 7], [-3.3, 5]]) for(let k = 0; k < n; k++){ const s = .3 + r()*.45, front = cx === -3.3, m = box(s*1.3, s, s, r() < .5 ? gothM : romanM, X + cx + (r() - .5)*.8, s/2 + (front ? 0 : r()*.7), front ? -5.9 - r()*.6 : -7.4 + (r() - .5)*1.1, root, false); m.rotation.set((r() - .5)*.6, r()*3, (r() - .5)*.6); }
      collide(X - 4.95, -8, X - 4.05, -6.7); collide(X - 2.55, -8, X - 1.65, -6.7); hide(4, -4.05, -8, -2.55, -6.4); }
    // 5: crates against the north wall short of the stores, and a stack in the corner
    crate(1.1, -6.4, .9); crate(2, -6.45, .8); crate(1.5, -6.4, .7, .9, .3); collide(X + .65, -6.9, X + 2.4, -5.95); hide(5, .5, -8, 2.5, -6.9);
    crate(4.7, -7.3, 1); crate(4.75, -7.3, .8, 1, .4); sack(3.8, -7.5); collide(X + 4.2, -7.85, X + 5.25, -6.8);
    // 12: sacks and a crate against the west wall
    crate(-15.45, -1.25, .9); sack(-15.5, -2, 0); sack(-15.3, -.5, 0, true); sack(-15.45, -1.9, .74, true); collide(X - 15.95, -2.3, X - 14.95, -.7); hide(12, -16, -3.7, -14.9, -2.3);
    // 10, 11: two stacks in the middle, each with a pier beside it
    crate(-6.3, -.2, 1); crate(-5.7, .25, .75); sack(-6.3, .4, 1); sack(-5.75, -.35, .75, true); collide(X - 6.8, -.7, X - 5.3, .7); hide(10, -5.3, -.65, -4.4, .65);
    cask(1.7, -.4, .4, 1); cask(2.3, .35, .4, 1); crate(1.65, .4, .7); collide(X + 1.3, -.8, X + 2.7, .8); hide(11, 2.7, -.7, 3.6, .7);
    // 6: oil jars by the south wall
    for(const jx of [-13.3, -12.3, -11.3]){ const j = new THREE.Mesh(new THREE.SphereGeometry(.42, 12, 10), jarM); j.scale.y = 1.3; j.position.set(X + jx, .56, 6.6); j.castShadow = true; root.add(j); cyl(.2, .26, .22, jarM, X + jx, 1.16, 6.6, root, 10); cyl(.23, .23, .05, jarM, X + jx, 1.28, 6.6, root, 10); collide(X + jx - .4, 6.2, X + jx + .4, 7); }
    hide(6, -13.8, 7, -10.8, 8);
    // 7: the handcart. A man crouched can get under it; standing, it stops him (its collider gives way as the cots' do, 799b)
    I.lows = []; I.cotCols = [];
    { const cx = -7.2, cz = 6.6; box(1.9, .1, 1.05, woodM, X + cx, .82, cz); for(const dz of [-.5, .5]){ box(1.9, .3, .06, woodM, X + cx, 1, cz + dz, root, false); const w = cyl(.5, .5, .08, woodM, X + cx - .2, .5, cz + dz*1.2, root, 14); w.rotation.x = Math.PI/2; box(1.5, .06, .06, woodM, X + cx + 1.6, .8, cz + dz*.8, root, false); }
      for(const dz of [-.4, .4]) box(.07, .78, .07, woodM, X + cx + .85, .39, cz + dz, root, false); I.cotCols.push(collide(X + cx - .95, cz - .52, X + cx + .95, cz + .52)); I.lows.push({ x:X + cx, z:cz, hx:.95, hz:.52 }); hide(7, cx - .95, cz - .52, cx + .95, cz + .52); }
    // 8: straw. 9: timber, with rope and tackle on it
    { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8, 0, 6.283, 0, 1.57), strawM); m.scale.set(1.5, .5, .9); m.position.set(X - 2, 0, 7.15); root.add(m); hide(8, -3.3, 6.3, -.7, 8); }
    for(let k = 0; k < 6; k++) box(2.5, .24, .24, woodM, X + 2.4 + (k % 2)*.08, .12 + Math.floor(k/3)*.25, 5.85 + (k % 3)*.27); collide(X + 1.15, 5.7, X + 3.65, 6.55); hide(9, 1.1, 6.55, 3.7, 8);
    { const c = new THREE.Mesh(new THREE.TorusGeometry(.26, .06, 6, 14), ropeM); c.rotation.x = Math.PI/2; c.position.set(X + 3, .57, 6.1); root.add(c); box(.16, .24, .1, woodM, X + 2, .62, 6.1, root, false); sack(4.9, 6.9); sack(5.3, 6.3, 0, true); }

    // ---- the hatch from the cistern, at the west end
    I.hatch = V(X - 14.6, 0, 3.2); slab(X-15.2, 2.6, X-14, 3.8, 0, .02, C.pit, { shadow:false }); { const lid = box(1.2, .08, 1.2, woodM, X - 14.6, .6, 4.35, root, false); lid.rotation.x = -1.3; }
    door('fortInside', X - 14.6, 3.2, 'Go down the ladder', 'fortCistern', VCX-18.3, -3.4, Math.PI/2, undefined, 1.6);
    // ---- three hanging lamps over the aisles: real lights, with a painted pool under each. Kept on I.hang; 799b makes each a target
    I.hang = [[-10, -2.6], [-2, 2.6], [2.6, -2.6]].map(([lx, lz]) => { pl.hide.push(cyl(.015, .015, H - 2.78, ironM, X + lx, (H + 2.78)/2, lz, root, 4)); box(.24, .04, .24, ironM, X + lx, 2.78, lz, root, false); box(.26, .04, .26, ironM, X + lx, 2.44, lz, root, false);
      const gl = box(.19, .3, .19, glow(0xffd9a0), X + lx, 2.61, lz, root, false), lt = new THREE.PointLight(0xffc890, 13, 8.5, 2); lt.position.set(X + lx, 2.5, lz); root.add(lt);
      const pool = new THREE.Mesh(new THREE.CircleGeometry(3.4, 28), new THREE.MeshBasicMaterial({ map:paint(64, 64, (g, W) => { const gr = g.createRadialGradient(W/2, W/2, 0, W/2, W/2, W/2); gr.addColorStop(0, 'rgba(255,200,130,.34)'); gr.addColorStop(.5, 'rgba(255,180,110,.12)'); gr.addColorStop(1, 'rgba(255,170,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, W); }), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending }));
      pool.rotation.x = -Math.PI/2; pool.position.set(X + lx, .025, lz); root.add(pool); noHatch.push(pool); return { at:V(X + lx, 2.61, lz), gl, lt, pool, base:13, on:true }; });

    // ---- the stores: shelves pulled a metre off the north wall (13: room behind them to crouch, and the way under the stair), sacks, crates. As they were
    for(let k=0;k<3;k++){ IK.shelf(X+7.65+k*1.35, 1.1, -4.2, 1.25, true); IK.shelf(X+7.65+k*1.35, 1.8, -4.2, 1.25, true); box(1.25,1.9,.08,woodM,X+7.65+k*1.35,.95,-4.48); } collide(X+7,-4.55,X+11,-3.9); hide(13, 6.9, -5.5, 11.9, -4.55);
    for(const [sx, sz] of [[11.3,-3.5],[11.3,-2.7],[10.6,-3.2],[11.3,-1.9]]) cyl(.28,.33,.75,C.sack,X+sx,.37,sz,root,8);
    for(const [cx, cz, ch] of [[8.7,-2.4,.7],[8.7,-1.5,.6],[9.5,-2,.5]]) { box(.8,ch,.8,woodM,X+cx,ch/2,cz); collide(X+cx-.4,cz-.4,X+cx+.4,cz+.4); } collide(X+10.2,-3.9,X+11.6,-1.5);
    // ---- the guardroom: a table with dice and the watch ledger, four cots (two occupied), a fire. As it was
    { const tx = X+9, tz = 3.6; slab(tx-.8,tz-.4,tx+.8,tz+.4,.72,.8,woodM); for(const [dx, dz] of [[-.7,-.3],[.7,-.3],[-.7,.3],[.7,.3]]) box(.08,.72,.08,woodM,tx+dx,.36,tz+dz,root,false); collide(tx-.8,tz-.4,tx+.8,tz+.4);
      for(const [sx, sz] of [[-.4,-.85],[.4,.85]]) box(.35,.45,.35,woodM,tx+sx,.22,tz+sz); I.ledger = box(.32,.06,.42,L(0x4a2a1a),tx-.35,.83,tz,root,false); I.ledgerPos = V(tx-.35,0,tz); I.table = V(tx,0,tz);
      for(let k=0;k<3;k++) box(.04,.04,.04,C.linen,tx+.3+k*.08,.82,tz-.1+k*.05,root,false); }
    I.cots = []; for(const [cx, cz] of [[8.95,1.25],[10.95,1.25],[7.35,4.85],[9.35,4.85]]){ slab(X+cx-.95,cz-.4,X+cx+.95,cz+.4,.62,.72,woodM); for(const [lx, lz] of [[-.88,-.33],[.88,-.33],[-.88,.33],[.88,.33]]) box(.07,.62,.07,woodM,X+cx+lx,.31,cz+lz,root,false);
      box(1.6,.1,.7,C.canvas,X+cx+.1,.77,cz,root,false); I.cots.push(V(X+cx,0,cz)); I.cotCols.push(collide(X+cx-.95,cz-.4,X+cx+.95,cz+.4)); I.lows.push({ x:X+cx, z:cz, hx:.95, hz:.4 }); }
    { const hx = X+11.4, hz = 4.6; blk(11, 4.2, 11.8, 5, 0, .3, romanM, 2.6, 1.5, { col:true }); fire(hx,.3,hz,14,0xffb070,.5); I.hearth = V(hx-.7,0,hz-.7); }
    // ---- the stair: from the guardroom's east door, north, up 3.2 to the yard door. As it was
    const N = 10, RISE = HE/N, RUN = .7, Z0 = 2.4;
    for(let k=0;k<N;k++) blk(12, Z0-(k+1)*RUN, 13.6, Z0-k*RUN, k < 6 ? 0 : (k+1)*RISE-.22, (k+1)*RISE, gothD, 2, 2.4, { shadow:k > 5 });
    blk(12, -5.5, 13.6, Z0-N*RUN, HE-.25, HE, gothD, 2, 2.4); I.stairTop = V(X+12.8, HE, -5);
    // 14: under the stair, open from the stores, closed at its low end by a boarding that is there only for a man on the floor
    box(1.4,1.9,.08,woodM,X+12.8,.95,Z0-6*RUN-.04); I.underStair = collide(X+12.1, Z0-6*RUN-.15, X+13.6, Z0-6*RUN+.05); hide(14, 12.15, -5.5, 13.6, -1.95, { floor:true });
    door('fortInside', X+12.8, -5, 'Up to the yard', 'fortYard', VYX-15.6, -3, Math.PI/2, () => player.pos.y > 1.5, HE+2.3);
    pl.heightAt = (x, z) => { const lx = x - X; if(lx < 12 || lx > 13.6 || z > Z0) return 0; const k = Math.floor((Z0 - z)/RUN), h = k >= N ? HE : (k+1)*RISE; return player.pos.y < 1.2 && h > 1.9 ? 0 : h; };
    I.hides = hides;
    // Sebastian's three places (799p), nearest the hatch first, and the way he walks to each from the west aisle
    I.nooks = [{ n:12, path:[[-14,-2.6],[-15.45,-3]], yaw:Math.PI/2 }, { n:1, path:[[-14,-2.6],[-15.4,-4.6],[-15.4,-7.4],[-12.7,-7.4]], yaw:0 }, { n:2, path:[[-14,-2.6],[-15.4,-4.6],[-15.4,-7.4],[-10.1,-7.4]], yaw:0 }].map(k => Object.assign(k, { path:k.path.map(q => [X + q[0], q[1]]) }));
  });
}
