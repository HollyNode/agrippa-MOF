/* ================= Level 2, Act I: the yard, its two walks, and the outer court (brief L2-05, stage B; docs/briefs/L2-05-plan.png) =================
   Built on the real map, with no turning afterwards: north is -z, east is +x. The overhead camera looks from the north-west (isoSide), as it did.
   The yard is 34 by 28 (x -17..17, z -14..14). The south wall carries the old walk, over the city and the sea; the north wall carries the new one, over the gate arch.
   The court is 30 by 22, north of the gate (x -15..15, z -38.5..-16.5). One place with the yard. It is drawn only when it can be seen (Y.frame).
   Overhead, the north wall's upper part, its walk and its stair are drawn only while he is on them (Y.northTop), so they do not cover the yard.
   FURNITURE: each piece is one unit (Y.units.<name>): its drawing in one group, its colliders and its hiding places with it. unit.remove() takes all three away,
   so a piece can be swapped for a model without touching the rest. A hiding place follows the undercroft's rule (799b).
   The gate is solid oak faced with iron. It lifts in a frame that stands above the walk's inner edge, so the walk passes behind it.
   Mine, not the brief's: that frame; where each thing stands to the half metre; the colours. */
{ const { make, C, V, merged, nightSky } = FORT.kit, S = FORT.stone, X = VYX, Y = FORT.y, TOP = 5, HW = 7, RISE = TOP/15;
  const cobT = S.paint(512, 512, (g, W) => { const r = S.rng(41); g.fillStyle = 'rgb(34,28,22)'; g.fillRect(0, 0, W, W);
    for(let j = 0; j < 22; j++) for(let i = 0; i < 22; i++){ const k = .75 + r()*.4, x = i*W/22 + (j%2)*11 + (r() - .5)*5, y = j*W/22 + (r() - .5)*5; g.fillStyle = `rgb(${[128,112,90].map(v => Math.round(v*k))})`; g.beginPath(); g.ellipse(x, y, 8.5 + r()*2.5, 8 + r()*2.5, r()*3, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,236,200,.1)'; g.beginPath(); g.ellipse(x - 2, y - 2.5, 4, 3, 0, 0, 7); g.fill(); } });
  const ironM = C.iron, thatchM = L(0x7a6a42), tileM = L(0x7a4a34), sackM = L(0x9a8a66), brassM = L(0xb08a3a);
  // ground: cobbles by the tile, and over them one painted sheet with the cart track and the dirt
  const ground = (x0, z0, x1, z1, par, track) => { const t = cobT.clone(); t.needsUpdate = true; t.repeat.set((x1 - x0)/4, (z1 - z0)/4); const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), S.lam(t)); m.rotation.x = -Math.PI/2; m.position.set(X + (x0 + x1)/2, 0, (z0 + z1)/2); m.receiveShadow = true; par.add(m);
    const o = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshLambertMaterial({ map:S.paint(512, 512, (g, W) => { g.clearRect(0, 0, W, W); track(g, W, x => (x - x0)/(x1 - x0)*W, z => (z - z0)/(z1 - z0)*W); }), transparent:true, depthWrite:false })); o.material.map.wrapS = o.material.map.wrapT = THREE.ClampToEdgeWrapping;
    o.rotation.x = -Math.PI/2; o.position.set(X + (x0 + x1)/2, .015, (z0 + z1)/2); par.add(o); noHatch.push(o); };
  const ruts = (g, pts, w) => { for(const dx of [-w, w]){ g.strokeStyle = 'rgba(14,10,6,.5)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x + dx, y) : g.moveTo(x + dx, y)); g.stroke(); } };
  const dirt = (g, W, n, seed) => { const r = S.rng(seed); for(let i = 0; i < n; i++){ g.fillStyle = `rgba(16,12,8,${.04 + r()*.1})`; g.beginPath(); g.ellipse(r()*W, r()*W, 14 + r()*50, 10 + r()*34, r()*3, 0, 7); g.fill(); } };

  make('fortYard', { bounds:[X-19.6, X+19.6, -41.2, 16.9], zoom:13, title:'The Black Fort', sub:'The yard', isoSide:[-1, -1] }, pl => {
    Y.night = nightSky(X, [70, 85, 150]);   // kept: first light turns it to day (799c). The moon stands south, over the sea
    const courtG = Y.courtG = new THREE.Group(), northTop = Y.northTop = new THREE.Group(); root.add(courtG, northTop); Y.units = {}; Y.hides = [];
    // a block of stone, its picture laid by the metre
    const blk = (x0, z0, x1, z1, y0, y1, mat, ku, kv, par, sh) => { const w = x1 - x0, h = y1 - y0, d = z1 - z0, g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dm = [[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
      for(let f = 0; f < 6; f++) for(let i = 0; i < 4; i++){ const j = f*4 + i; uv.setXY(j, uv.getX(j)*dm[f][0]/ku + (x0 + z0)*.13, uv.getY(j)*dm[f][1]/(f === 2 || f === 3 ? ku : kv)); }
      const m = new THREE.Mesh(g, mat); m.position.set(X + (x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2); m.castShadow = sh !== false; m.receiveShadow = true; (par || root).add(m); return m; };
    // a wall: great worn blocks at its foot, golden masonry above. low: its upper part is drawn in first person only (it stands between the camera and the ground). top: the collider lets a man on a walk pass over it
    const wall = (x0, z0, x1, z1, h, o = {}) => { const par = o.par || root, foot = o.low ? 1.2 : 1.5; blk(x0, z0, x1, z1, 0, foot, S.romanM, 5.2, foot, par);
      const up = blk(x0, z0, x1, z1, foot, h, S.gothM, 4, 2.4, o.up || par); if(o.low && !o.up) pl.hide.push(up); if(o.col !== false) collide(X + x0, z0, X + x1, z1, o.top); return up; };
    const merlons = (x0, x1, z0, z1, par) => { blk(x0, z0, x1, z1, TOP, TOP + .5, S.gothM, 4, 2.4, par); for(let x = x0 + .1; x < x1 - .9; x += 1.6) blk(x, z0, x + .9, z1, TOP + .5, TOP + 1.2, S.gothM, 4, 2.4, par, false); };
    const stair = (xFoot, dir, run, z0, z1, par, down) => { for(let k = 0; k < 15; k++){ const a = xFoot + dir*k*run, b = a + dir*run, h = down ? TOP - (k + 1)*RISE : (k + 1)*RISE; if(h > .01) blk(Math.min(a, b), z0, Math.max(a, b), z1, 0, h, (k < 4) !== !!down ? S.romanM : S.gothM, 3, 1.5, typeof par === 'function' ? par(k) : par, k > 9); } };
    const hideUp = m => { pl.hide.push(m); return m; };

    /* ---- the yard ---- */
    ground(-17, -14, 17, 14, root, (g, W, gx, gz) => { dirt(g, W, 60, 7); ruts(g, [[gx(0), gz(-14)], [gx(0), gz(-7)], [gx(4), gz(0)], [gx(9), gz(3.2)]], 11); ruts(g, [[gx(0), gz(-8)], [gx(-6), gz(-1)], [gx(-11), gz(5)]], 11); });
    // west wall (nearest the camera with the north one): low overhead. The door from the undercroft is in it
    wall(-19.5, -16.5, -17, -3.6, HW, { low:true }); wall(-19.5, -2.4, -17, 16.5, HW, { low:true }); hideUp(blk(-19.5, -3.6, -17, -2.4, 2.6, HW, S.gothM, 4, 2.4)); collide(X-19.5, -3.6, X-17.4, -2.4);
    blk(-17.04, -3.5, -17, -2.5, 0, 2.5, C.pit, 1, 1, root, false); door('fortYard', X-16.2, -3, 'Down to the undercroft', 'fortInside', VFX+12.8, -4.8, 0, undefined, 3.1);
    wall(17, -16.5, 19.5, 16.5, HW);   // east wall, whole
    // south wall: the old walk on it, the city and the sea beyond. Held by height and by its parapet
    wall(-17, 14, 17, 16.5, TOP, { top:TOP - .1 }); merlons(-17, 17, 16.1, 16.5); collide(X-17, 16.1, X+17, 16.6); Y.parapet = V(X, TOP, 15.2);
    stair(-5.4, -1, .45, 12.6, 14); blk(-14.5, 12.6, -12.15, 14, 0, TOP, S.gothM, 4, 2.4);
    // north wall: the gate arch through it, the new walk over. Its foot is always drawn; the rest is Y.northTop
    for(const [a, b] of [[-17, -1.6], [1.6, 17]]) wall(a, -16.5, b, -14, TOP, { low:true, up:northTop, top:TOP - .1 }); blk(-1.6, -16.5, 1.6, -14, 4.4, TOP, S.gothM, 4, 2.4, northTop);
    for(const [a, b] of [[-17, 14.1], [14.9, 17]]){ merlons(a, b, -16.5, -16.1, northTop); if(a < -1.6){ collide(X + a, -16.6, X - 1.6, -16.1); collide(X + 1.6, -16.6, X + b, -16.1); } else collide(X + a, -16.6, X + b, -16.1); }
    blk(14.0, -16.5, 14.1, -16.1, TOP, TOP + 2.1, S.woodM, 1, 2, northTop, false); blk(14.9, -16.5, 15.0, -16.1, TOP, TOP + 2.1, S.woodM, 1, 2, northTop, false); blk(14.0, -16.5, 15.0, -16.1, TOP + 2.1, TOP + 2.3, S.woodM, 1, 2, northTop, false);   // the small door to the court stair, standing open
    Y.courtDoor = V(X+14.5, TOP, -16.3);
    stair(14.6, -1, .45, -14, -12.6, k => k < 3 ? root : northTop); blk(5.5, -14, 7.85, -12.6, 0, TOP, S.gothM, 4, 2.4, northTop);   // overhead, the first three steps show where the stair is
    // the gate: oak faced with iron, no gaps. It lifts between two posts that stand above the walk's inner edge
    { const g = new THREE.Group(); g.position.set(X, 0, -14.12); root.add(g); box(3.2, 4.4, .18, S.lam(S.woodM.map, { emissive:0x1c120a }), 0, 2.2, 0, g); for(const y of [.5, 2.2, 3.9]) box(3.2, .2, .04, ironM, 0, y, .11, g, false);   // three iron straps and rows of studs: it must not read as a grille
      for(let i = 0; i < 4; i++) for(let k = 0; k < 5; k++) box(.07, .07, .05, ironM, -1.2 + i*.8, .35 + k*.95, .14, g, false);
      Y.gate = g; Y.gateCol = collide(X-1.6, -14.3, X+1.6, -13.95, TOP - .1);
      for(const s of [-1, 1]) box(.24, 4.2, .24, S.woodM, X + s*1.72, TOP + 2.1, -14.12, northTop); box(3.9, .26, .3, S.woodM, X, TOP + 4.3, -14.12, northTop);
      // the pin, on the walk over the arch: an iron bar through the frame. Stage C gives it its use
      const pin = box(.9, .09, .09, ironM, X+1.9, TOP + .9, -14.12, northTop, false); box(.16, .3, .16, ironM, X+2.4, TOP + .9, -14.12, northTop, false); Y.pin = pin; Y.pinAt = V(X+2.2, TOP, -14.9); }
    // the weight pit, east of the arch, under its grating
    { const px = 3.7, pz = -11.35, W = 1.1, D = .65; blk(px-W, pz-D, px+W, pz+D, -3.1, -3, C.pit, 1, 1, root, false); for(let k = 0; k < 8; k++) box(.06, .06, D*2, ironM, X+px-W+.14+k*.27, .04, pz, root, false); box(W*2, .06, .06, ironM, X+px, .04, pz-D, root, false); box(W*2, .06, .06, ironM, X+px, .04, pz+D, root, false);
      Y.cw = box(1.2, .9, .8, S.gothD, X+px, -2.4, pz, root, false); Y.cwChain = cyl(.03, .03, 2.6, ironM, X+px, -.7, pz+.2, root, 5); Y.pit = V(X+px, 0, pz); collide(X+px-W, pz-D, X+px+W, pz+D); }
    // the strongroom, south-east: its door shut until morning, the garrison's pay chest inside
    { const x0 = 13, x1 = 17, z0 = 9.9, z1 = 14; wall(x0, z0, x1, z0 + .3, 3.2, { low:true }); wall(x0, z0 + .3, x0 + .3, 11.3, 3.2, { low:true }); wall(x0, 12.5, x0 + .3, z1, 3.2, { low:true }); hideUp(blk(x0, 11.3, x0 + .3, 12.5, 2.4, 3.2, S.gothM, 4, 2.4)); hideUp(blk(x0, z0, x1, z1, 3.2, 3.5, S.gothD, 4, 4, root, false));
      Y.strongDoor = blk(x0 + .08, 11.3, x0 + .2, 12.5, 0, 2.4, S.woodM, 1.2, 2.4); Y.strongCol = collide(X+x0, 11.3, X+x0+.3, 12.5); Y.strongAt = V(X+x0-.6, 0, 11.9);
      Y.chest = box(1, .6, .6, S.woodM, X+x1-1.4, .3, z1-1, root); collide(X+x1-1.9, z1-1.3, X+x1-.9, z1-.7); Y.chestAt = V(X+x1-1.4, 0, z1-1.9); }

    /* ---- furniture. unit(name, x, z, build): build(g, U) draws into g about its own origin; U.col and U.hide take rectangles about the same origin ---- */
    const unit = (name, lx, lz, fn, par) => { const g = new THREE.Group(); g.name = name; g.position.set(X + lx, 0, lz); (par || root).add(g);
      const U = Y.units[name] = { name, g, at:V(X + lx, 0, lz), cols:[], hides:[], tall:[],
        col(x0, z0, x1, z1, top){ const c = collide(X + lx + x0, lz + z0, X + lx + x1, lz + z1, top); U.cols.push(c); return c; },
        hide(x0, z0, x1, z1){ const h = { unit:name, x0:X + lx + x0, z0:lz + z0, x1:X + lx + x1, z1:lz + z1 }; U.hides.push(h); Y.hides.push(h); return h; },
        up(m){ pl.hide.push(m); U.tall.push(m); return m; },   // a part drawn in first person only (a roof, a wall's upper half)
        remove(){ if(g.parent) g.parent.remove(g); for(const c of U.cols) c.off = true; for(const h of U.hides){ const i = Y.hides.indexOf(h); if(i >= 0) Y.hides.splice(i, 1); } if(U.fire){ U.fire.base = 0; U.fire.l.intensity = 0; } delete Y.units[name]; } };
      U.blk = (x0, z0, x1, z1, y0, y1, mat, ku, kv) => { const m = blk(x0, z0, x1, z1, y0, y1, mat, ku, kv, g); m.position.x -= X; return m; };   // stone, about the unit's own origin
      U.flame = () => { const fr = U.fire = fires[fires.length - 1]; g.add(fr.f); fr.f.position.x -= X + lx; fr.f.position.z -= lz; };          // the fire() just made: its flame goes with the unit, its light stays in the place
      fn(g, U); return U; };
    const post = (g, x, z, h) => box(.16, h, .16, S.woodM, x, h/2, z, g);
    // a lean-to against a wall on its west side: posts, a back, a roof (first person only). w wide (x), d deep (z)
    const leanTo = (g, U, w, d, roofM) => { for(const z of [-d/2 + .1, 0, d/2 - .1]) post(g, w - .1, z, 2.3); box(.12, 1.2, d, S.woodM, .06, .6, 0, g); U.up(box(.12, 1.6, d, S.woodM, .06, 2, 0, g));
      const rf = U.up(box(w + .5, .12, d + .4, roofM, w/2 + .1, 2.75, 0, g)); rf.rotation.z = -.2; };
    const brazier = (name, lx, lz, par) => unit(name, lx, lz, (g, U) => { for(const [a, b] of [[-.22, -.22], [.22, -.22], [0, .25]]) cyl(.025, .025, .8, ironM, a, .4, b, g, 4); cyl(.34, .2, .26, ironM, 0, .9, 0, g, 8);
      fire(X + lx, .95, lz, 16, 0xffa860, .55); U.flame(); U.col(-.3, -.3, .3, .3); }, par);
    const barrel = (g, x, z, U) => { cyl(.34, .3, .95, S.woodM, x, .475, z, g, 9); for(const y of [.2, .75]) cyl(.35, .35, .05, ironM, x, y, z, g, 9); U.col(x - .32, z - .32, x + .32, z + .32); };
    const cart = (g, U, load) => { box(2.6, .14, 1.3, S.woodM, 0, .75, 0, g); for(const s of [-1, 1]){ box(2.6, .4, .06, S.woodM, 0, 1.02, s*.62, g); const w = cyl(.55, .55, .09, S.woodM, .2, .55, s*.75, g, 12); w.rotation.x = Math.PI/2; } box(1.5, .08, .08, S.woodM, -2, .7, .3, g); box(1.5, .08, .08, S.woodM, -2, .7, -.3, g);
      if(load){ for(const [x, z, h] of [[-.7, 0, .5], [.1, .2, .62], [.8, -.1, .45], [.2, -.3, .4]]) box(.8, h, .6, sackM, x, .82 + h/2, z, g).rotation.y = x; } U.col(-1.3, -.7, 1.3, .7); };

    unit('forge', -17, -11.05, (g, U) => { leanTo(g, U, 4.5, 4.9, tileM); box(1.5, .9, 1.3, S.romanM, 1, .45, -1.2, g); box(1.1, .12, .9, C.pit, 1, .92, -1.2, g, false); box(.5, 1.5, .5, S.gothD, .45, 1.65, -1.2, g);   // hearth and hood
      box(.5, .55, .3, S.woodM, 2.6, .275, -.9, g); box(.62, .16, .2, ironM, 2.6, .63, -.9, g, false);                                                                                                   // the anvil on its block
      for(const z of [1, 1.3, 1.6, 1.9, 2.2]){ const p = box(.05, 2.5, .05, S.woodM, .34, 1.25, z, g, false); p.rotation.z = -.12; box(.03, .34, .1, ironM, .5, 2.45, z, g, false); } box(.12, .08, 1.7, S.woodM, .3, 1.5, 1.6, g, false);   // the rack of pole arms
      U.col(0, -2.45, .2, 2.45); U.col(.25, -1.85, 1.75, -.55); U.col(2.3, -1.1, 2.9, -.7); U.hide(1.75, -2.4, 4.4, -.2); U.hide(.2, .4, 2.2, 2.4); U.examine = V(X-14, 0, -10.4); });
    unit('stable', -17, 5.9, (g, U) => { leanTo(g, U, 4.5, 7, thatchM); for(const z of [-1.17, 1.17]){ box(3.2, 1.1, .1, S.woodM, 1.7, .55, z, g); U.col(.1, z - .08, 3.3, z + .08); } U.col(0, -3.5, .2, 3.5);
      for(const z of [-2.3, 0, 2.3]) box(2.6, .05, 1.6, thatchM, 1.6, .03, z, g, false); U.hide(.2, -3.4, 3.3, -1.3); U.hide(.2, -1.05, 3.3, 1.05); U.hide(.2, 1.3, 3.3, 3.4); });   // three stalls, empty for now
    unit('trough', -11.65, 5.9, (g, U) => { box(.7, .1, 2.8, S.romanM, 0, .25, 0, g); for(const s of [-1, 1]){ box(.1, .5, 2.8, S.romanM, s*.3, .45, 0, g); box(.7, .5, .1, S.romanM, 0, .45, s*1.35, g); } box(.5, .02, 2.6, L(0x1c2a30), 0, .6, 0, g, false); U.col(-.35, -1.4, .35, 1.4); U.hide(.35, -1.4, 1.2, 1.4); });
    unit('well', -8, -5.3, (g, U) => { cyl(1, 1.05, .8, S.romanM, 0, .4, 0, g, 14); cyl(.78, .78, .04, C.pit, 0, .81, 0, g, 14); for(const s of [-1, 1]) post(g, s*.92, 0, 2.3); const ax = cyl(.07, .07, 1.9, S.woodM, 0, 2.1, 0, g, 6); ax.rotation.z = Math.PI/2; cyl(.012, .012, 1.1, ironM, 0, 1.55, 0, g, 4); box(.26, .28, .26, S.woodM, 0, .96, 0, g, false);
      U.col(-.95, -.95, .95, .95); U.hide(-1.9, -1.9, 1.9, 1.9); U.examine = V(X-8, 0, -3.9); });
    unit('cart', 11.25, 3.5, (g, U) => { cart(g, U, true); U.hide(-1.3, .7, 1.3, 1.6); U.hide(-1.3, -1.6, 1.3, -.7); });
    unit('barrels', 11.4, 12.4, (g, U) => { barrel(g, .3, -.7, U); barrel(g, -.6, .3, U); barrel(g, .3, .5, U); U.hide(-1.6, -1.6, 1.1, 1.3); });
    unit('barrack', 17, -6.1, (g, U) => { const w = 4.4, d = 7.2;   // against the east wall: a long lean-to building, one door on the yard
      for(const [z0, z1] of [[-d/2, -.6], [.6, d/2]]) U.blk(-w, z0, -w + .3, z1, 0, 3, S.gothM, 4, 2.4); for(const s of [-1, 1]) U.blk(-w + .3, s > 0 ? d/2 - .3 : -d/2, 0, s > 0 ? d/2 : -d/2 + .3, 0, 3, S.gothM, 4, 2.4); U.blk(-w, -.6, -w + .3, .6, 2.3, 3, S.gothM, 4, 2.4);
      box(.1, 2.3, 1.2, S.woodM, -w + .15, 1.15, 0, g); const rf = box(w + .4, .14, d + .5, tileM, -w/2, 3.25, 0, g); rf.rotation.z = .16;
      U.col(-w, -d/2, 0, d/2); U.hide(-w - .9, -d/2, -w, -.7); U.hide(-w - .9, .7, -w, d/2); U.hide(-w, d/2, 0, d/2 + .9); U.examine = V(X+17-w-.8, 0, -6.1); });
    unit('niche', 17, .15, (g, U) => { box(.1, 1.5, 1, C.pit, -.03, 1.75, 0, g, false); box(.34, .1, 1.2, S.gothM, -.17, 1, 0, g); box(.2, .1, 1.2, S.gothM, -.1, 2.55, 0, g); box(.05, .5, .32, brassM, -.12, 1.55, 0, g, false); box(.05, .12, .5, brassM, -.12, 1.7, 0, g, false);   // a cross in a recess
      cyl(.05, .06, .1, brassM, -.2, 1.1, .34, g, 6); fire(X+16.8, 1.14, .49, 5, 0xffb070, .12); U.flame(); U.examine = V(X+16.1, 0, .15); });
    brazier('brazierGate', -9.4, -11.9); brazier('brazierStair', -4.5, 11.9);
    // the winch, west of the arch: a drum on a frame, two cranks, the chain going up to the gate
    unit('winch', -5.15, -11.8, (g, U) => { for(const s of [-1, 1]){ box(.16, 1.3, 1.1, S.woodM, s*.8, .65, 0, g); } const d = cyl(.3, .3, 1.5, S.woodM, 0, .95, 0, g, 10); d.rotation.z = Math.PI/2; for(const s of [-1, 1]){ box(.05, .5, .05, ironM, s*.95, .95, 0, g, false); box(.3, .05, .05, ironM, s*1.08, 1.2, 0, g, false); }
      const ch = box(.04, .04, 3.6, ironM, 1.8, 2.6, -.6, g, false); ch.rotation.set(.9, .5, 0); U.col(-.95, -.6, .95, .6); U.drum = d; });
    Y.winchAt = V(X-5.15, 0, -10.7);

    /* ---- beyond the south parapet: the city's roofs falling away, the sea past them, the country inland ---- */
    { const R = [], B = []; let s = 29; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
      for(let i = 0; i < 190; i++){ const x = -95 + rnd()*190, z = 24 + rnd()*82, y0 = -6 - (z - 24)*.32, w = 3.5 + rnd()*4, d = 4 + rnd()*5, h = 4 + rnd()*5, ry = (rnd() - .5)*.5; B.push([w, h, d, X+x, y0 + h/2, z, ry]); R.push([w*.72, 1.6, d*1.02, X+x, y0 + h + .8, z, ry + Math.PI/4]); }
      pl.hide.push(merged(B, C.plaster), merged(R, L(0x6a4a38)));
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(420, 110), new THREE.MeshLambertMaterial({ color:0x0a1420, emissive:0x04080e })); sea.rotation.x = -Math.PI/2; sea.position.set(X, -36, 156); root.add(sea); pl.hide.push(sea); Y.sea = sea;
      for(const [hx, hz, r, h] of [[120,30,40,40],[150,-40,46,52],[-125,20,38,36],[-150,-50,44,48],[60,-140,50,46],[-60,-150,46,50],[0,-170,60,40]]){ const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), L(0x2a2e36)); m.position.set(X+hx, h/2-12, hz); root.add(m); pl.hide.push(m); } }

    /* ---- the outer court: high walls, the main gate north, bare in the middle. All of it is in courtG ---- */
    { const N0 = -38.5, S0 = -16.5, cw = (x0, z0, x1, z1, low) => { return wall(x0, z0, x1, z1, HW, { par:courtG, low }); };
      ground(-15, N0, 15, S0, courtG, (g, W, gx, gz) => { dirt(g, W, 50, 19); ruts(g, [[gx(0), gz(N0)], [gx(0), gz(S0)]], 13); ruts(g, [[gx(0), gz(-30)], [gx(-9), gz(-26.5)], [gx(-12.5), gz(-26.5)]], 13); });
      // the arch's floor, between the two
      { const t = cobT.clone(); t.needsUpdate = true; t.repeat.set(.8, .65); const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.5), S.lam(t)); m.rotation.x = -Math.PI/2; m.position.set(X, 0, -15.25); m.receiveShadow = true; root.add(m); }
      cw(-17.5, N0, -15, S0, true); cw(15, N0, 17.5, S0, false); cw(-17.5, N0 - 2.5, -1.8, N0, true); cw(1.8, N0 - 2.5, 17.5, N0, true); pl.hide.push(blk(-1.8, N0 - 2.5, 1.8, N0, 4.6, HW, S.gothM, 4, 2.4, courtG));
      // the main gate: two leaves of oak, barred
      for(const s of [-1, 1]){ box(1.78, 4.6, .2, S.woodM, X + s*.9, 2.3, N0 - .3, courtG); for(const y of [.6, 2.2, 3.8]) box(1.7, .16, .05, ironM, X + s*.9, y, N0 - .18, courtG, false); } box(3.4, .22, .22, S.woodM, X, 1.5, N0 - .1, courtG); collide(X-1.8, N0 - .5, X+1.8, N0); Y.mainGate = V(X, 0, N0 + 1);
      // the stair down from the walk's small door, along the wall: fifteen steps, east to west
      blk(14, -17.9, 15, S0, 0, TOP, S.gothM, 4, 2.4, courtG); stair(14, -1, .4, -17.9, S0, courtG, true);
      // the drain, at the foot of the wall: a grated mouth
      box(1.5, .5, .1, C.pit, X-12.65, .25, S0 - .04, courtG, false); for(let k = 0; k < 6; k++) box(.05, .5, .05, ironM, X-13.3 + k*.26, .25, S0 - .1, courtG, false); Y.drain = V(X-12.65, 0, S0 - .9);
      brazier('brazierCourtW', -6.1, -34, courtG); brazier('brazierCourtE', 5.9, -34, courtG);
      unit('courtCarts', -13.6, -26.5, (g, U) => { const a = new THREE.Group(), b = new THREE.Group(); a.position.set(0, 0, -1.4); a.rotation.y = Math.PI/2 + .1; b.position.set(.1, 0, 1.6); b.rotation.y = Math.PI/2 - .15; g.add(a, b); const fake = { col(){} }; cart(a, fake, false); cart(b, fake, false);
        U.col(-.9, -2.8, .9, 3); U.hide(.9, -2.8, 1.8, 3); }, courtG);
      unit('smithy', 15, -29.5, (g, U) => { for(const z of [-2.4, 0, 2.4]) post(g, -3.1, z, 2.3); box(.12, 1.2, 5, S.woodM, -.06, .6, 0, g); const rf = U.up(box(3.7, .12, 5.4, tileM, -1.6, 2.75, 0, g)); rf.rotation.z = .2; box(1.2, .8, 1.1, S.romanM, -.8, .4, -1.4, g); box(.5, .55, .3, S.woodM, -2, .275, .6, g); box(.62, .16, .2, ironM, -2, .63, .6, g, false);
        U.col(-1.4, -1.95, -.2, -.85); U.col(-2.3, .4, -1.7, .8); U.hide(-3.1, -2.4, -1.4, .2); U.hide(-1.6, 1, -.2, 2.4); }, courtG); }

    // the dark country north of the court, seen from the new walk: black hills already stand there (above); a pale road runs out from the main gate
    { const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 60), L(0x4a4438)); m.rotation.x = -Math.PI/2; m.position.set(X, -.4, -72); courtG.add(m); const gnd = new THREE.Mesh(new THREE.PlaneGeometry(300, 140), L(0x14160f)); gnd.rotation.x = -Math.PI/2; gnd.position.set(X, -.5, -111); courtG.add(gnd); pl.hide.push(m, gnd); }

    // torches: one at the undercroft door, one by the strongroom
    for(const [tx, tz] of [[-16.8, -1.9], [12.7, 10.6]]){ box(.06, .5, .06, ironM, X+tx, 2.1, tz, root, false); fire(X+tx, 2.3, tz, 12, 0xffb070, .3); torchFlame(pl, X+tx, 2.33, tz, .28); }

    /* ---- heights. A walk crosses the arch, so under it the answer depends on how high he already stands ---- */
    pl.heightAt = (x, z, hy) => { const lx = x - X, at = hy === undefined ? (player.hy || 0) : hy;
      if(z > 14) return TOP;
      if(z >= 12.6 && lx >= -14.5 && lx <= -5.4){ const k = Math.floor((-5.4 - lx)/.45); return k >= 15 ? TOP : (k + 1)*RISE; }
      if(z < -14 && z >= -16.5) return Math.abs(lx) < 1.6 && at < 2.5 ? 0 : TOP;
      if(z <= -12.6 && z >= -14 && lx >= 5.5 && lx <= 14.6){ const k = Math.floor((14.6 - lx)/.45); return k >= 15 ? TOP : (k + 1)*RISE; }
      if(z < -16.5 && z >= -17.9 && lx >= 8 && lx <= 15){ if(lx >= 14) return TOP; const k = Math.floor((14 - lx)/.4); return k >= 14 ? 0 : TOP - (k + 1)*RISE; }
      return 0; };

    /* ---- what is drawn when. Called every frame from 796 ---- */
    Y.frame = () => { const p = player.pos, up = (player.hy || 0) > 1, onN = up && p.z < -11.5, inCourt = p.z < -15.2, fp = view === 'fp';
      northTop.visible = fp || onN; courtG.visible = fp ? (inCourt || up || fort.gateUp > 0) : (inCourt || onN); };
  });
}
