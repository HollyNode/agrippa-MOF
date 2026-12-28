/* ================= Level 2, Act I: under the wall, the ground for the fight for the path (brief L2-03, stage 1: the space) =================
   The strip is widened 20 m away from the wall to take a forest a man can walk in. Coordinates are the turned ones (799i): the wall south (+z), the path at about z = -2.6,
   the forest from z = -7 to z = -26. Nothing on the wall's side of the path has moved.
     the forest    two dense groves, east and west, with a thinner gap between. A trunk is solid: it stops a man, a sight line and (stage 3) a bolt. W.trunks
     bushes        clumps a man can walk into and crouch in. They stop nothing; what they hide is stage 2's. W.bushes
     the shed      in the gap, 6 by 4.5. Two window slits face the path and the wall; the door is at the back, out of the wall's sight (Matt, 25 Dec). Inside, a shelf with one empty place (the item is Matt's to name). W.shed
     path torches  three, lit, on iron poles on the forest side of the road, unevenly spaced. W.ptorch (their pools are stage 2's and 3's)
     the view      under the trees is a first-person place (Matt, 25 Dec): crossing the forest's edge turns the view to first person and V does nothing until he is out again.
                   So the canopy is drawn in first person only. Overhead, from the path, the forest shows as its trunks, its bushes and the shed.
   No guard, rule or word is changed here. */
build(places.fortWall, pl => { const X = VWX, W = FORT.w, K = FORT.q.kit, V3 = THREE.Vector3, L2 = LEVEL.key === 'valencia';
  let s = 9173; const R = () => (s = (s*16807)%2147483647)/2147483647, rr = (a, b) => a + R()*(b - a);
  const EDGE = -7, DEEP = -26.4; pl.bounds[2] = DEEP; W.forest = { edge:EDGE, deep:DEEP };

  // ---- the shed, in the gap. Walls with a doorway and a slit in the face toward the path
  const SH = { x0:X - 2, x1:X + 4, z0:-16, z1:-11.5, h:2.3, door:[X + 1.9, X + 2.9], slits:[[X - 1.05, X - .45], [X + 2.3, X + 2.9]] };
  { const wd = K.oakD, t = .16, { x0, x1, z0, z1, h } = SH, wall = (ax, az, bx, bz, y0 = 0, y1 = h, solid = true) => { box(Math.abs(bx - ax) + (ax === bx ? t : 0), y1 - y0, Math.abs(bz - az) + (az === bz ? t : 0), wd, (ax + bx)/2, (y0 + y1)/2, (az + bz)/2, root);
      if(solid) collide(Math.min(ax, bx) - t/2, Math.min(az, bz) - t/2, Math.max(ax, bx) + t/2, Math.max(az, bz) + t/2); };
    wall(x0, z0, x0, z1); wall(x1, z0, x1, z1); wall(x0, z0, SH.door[0], z0); wall(SH.door[1], z0, x1, z0); wall(SH.door[0], z0, SH.door[1], z0, 1.95, h, false);   // sides; the back, either side of the door; its lintel
    { const [a, b] = SH.slits; wall(x0, z1, a[0], z1); wall(a[1], z1, b[0], z1); wall(b[1], z1, x1, z1);                                                    // the front, between and beside the slits
      for(const q of SH.slits){ wall(q[0], z1, q[1], z1, 0, .85); pl.cols[pl.cols.length - 1].gap = [.85, 2]; wall(q[0], z1, q[1], z1, 2, h, false); } }   // a tall slit: a bolt goes through it, a man does not                                            // under and over each
    const roof = box(x1 - x0 + .7, .1, z1 - z0 + .7, K.oak, (x0 + x1)/2, h + .25, (z0 + z1)/2, root); roof.rotation.x = -.14;
    box(x1 - x0, .02, z1 - z0, L(0x3a3024), (x0 + x1)/2, .011, (z0 + z1)/2, root, false);                         // a trodden floor
    box(.34, .05, 1.5, K.oak, x0 + .26, 1.15, z0 + 2.2, root); for(const dz of [1.55, 2.85]) box(.3, .3, .05, wd, x0 + .24, 1, z0 + dz, root, false);   // the shelf, on the west wall
    box(.5, .4, .4, wd, x0 + .5, .2, z0 + .5, root); cyl(.24, .24, .6, K.oak, x1 - .5, .3, z1 - .5, root, 8);                                         // a box and a cask
    SH.shelf = new V3(x0 + .9, 0, z0 + 2.2); SH.inside = (x, z) => x > x0 && x < x1 && z > z0 && z < z1; SH.doorAt = new V3((SH.door[0] + SH.door[1])/2, 0, z0); SH.slitAt = SH.slits.map(q => new V3((q[0] + q[1])/2, 1.42, z1));
    for(const c of pl.cols) if(c.x1 - c.x0 > 60 && c.z0 > 6 && c.z1 < 11) c.shotTop = W.walkY;   // the fort wall stops a bolt up to its walk; a man on the walk stands above it
    interactables.push({ place:pl.key, pos:new V3(SH.doorAt.x, 0, z0 - .9), r:1.3, on:() => !SH.inside(player.pos.x, player.pos.z), label:() => 'Hide in the shed', act(){ player.pos.set(SH.doorAt.x, 0, z0 + 1); } });
    /* the key to the outflow (Matt, 27 Dec): the grate over the outflow is locked; its key is in a small box on this shelf, which he breaks open. fort.boxOpen, fort.drainKey.
       The words on screen here are placeholders of Claude's. */
    const kb = new THREE.Group(); kb.position.set(x0 + .28, 1.175, z0 + 2.2); root.add(kb); box(.2, .12, .28, wd, 0, .06, 0, kb, false); const lid = box(.22, .03, .3, K.oak, 0, .135, 0, kb, false); box(.03, .05, .05, M.iron, .11, .09, 0, kb, false); SH.box = kb; SH.lid = lid;
    interactables.push({ place:pl.key, pos:SH.shelf, r:1.1, on:() => !fort.boxOpen, label:() => 'Break open the box', act(){ fort.boxOpen = fort.drainKey = true; FORT.sfx('boxBreak'); toast('In the box: an iron key.', 2600); } });
    W.shed = SH; }
  { const sx = X + 35 - 70*2/3, bars = new THREE.Group(); root.add(bars); for(let i = 0; i < 6; i++) box(.045, 1.3, .045, M.iron, sx - .6 + i*.24, .67, 6.66, bars, false); box(1.4, .05, .05, M.iron, sx, .45, 6.66, bars, false); box(1.4, .05, .05, M.iron, sx, 1.05, 6.66, bars, false); W.grate = bars;
    const d = interactables.find(i => i.place === pl.key && i.label && i.label() === 'Crawl into the outflow');
    if(d && LEVEL.key === 'valencia'){ const go = d.act; d.label = () => fort.drainOpen ? 'Crawl into the outflow' : fort.drainKey ? 'Unlock the grate' : 'A grate over the outflow, locked';
      d.act = () => { if(fort.drainOpen) return go(); if(fort.drainKey){ fort.drainOpen = true; toast('The key turns. The grate swings in.', 2400); } else toast('It wants a key.', 1800); }; }
    if(LEVEL.key === 'valencia') LV.tick.push(() => { if(place !== pl) return; const lid = W.shed.lid; bars.visible = !fort.drainOpen; lid.rotation.z = fort.boxOpen ? .9 : 0; lid.position.set(fort.boxOpen ? -.12 : 0, fort.boxOpen ? .2 : .135, 0); }); }

  // ---- trees and bushes. Each grove is filled by trial: a tree goes where it is clear of the others, the great trees, the shed and the way to its door
  const big = [[25, -10.2, 1.3], [-9, -11.6, 1.4]], trunks = W.trunks = [], bushes = W.bushes = [];
  const lv = K.heap(K.cypM, true), oak = K.heap(K.greenM, true), tk = K.heap(K.oakD), bs = K.heap(K.greenM), bsD = K.heap(K.cypM);
  const free = (x, z, d) => trunks.every(t => Math.hypot(t.x - X - x, t.z - z) > d) && big.every(([bx, bz, br]) => Math.hypot(bx - x, bz - z) > br + d*.8) && !(x > -3.8 && x < 5.8 && z > -19.5 && z < -9.8);
  const plant = (x, z) => { const kind = R() < .55 ? 1 : 2, sc = rr(1.15, 1.6), r = .26*sc; K.tree(kind === 2 ? oak : lv, tk, kind, X + x, -.05, z, sc); collide(X + x - r, z - r, X + x + r, z + r); trunks.push({ x:X + x, z, r }); };
  const grove = (x0, x1, n, gap) => { for(let k = 0, got = 0; k < 900 && got < n; k++){ const x = rr(x0, x1), z = rr(DEEP + .9, EDGE - .6); if(free(x, z, gap)){ plant(x, z); got++; } } };
  grove(9, 33, 26, 2.7); grove(-33.5, -7, 28, 2.7); grove(-7, 9, 4, 4.2);
  for(const [bx, bz, br] of big) trunks.push({ x:X + bx, z:bz, r:br*.75 });
  const bush = (x, z, r) => { if(!free(x, z, r*.6 + .3)) return; bushes.push({ x:X + x, z, r }); const n = 6 + (r*4|0);
    for(let k=0;k<n;k++){ const a = R()*6.283, d = Math.sqrt(R())*r*.8; (k % 3 ? bs : bsD).add(K.leafG, X + x + Math.cos(a)*d, rr(.35, .85), z + Math.sin(a)*d, R()*3, R()*6, 0, rr(.55, .9), rr(.5, .75), rr(.55, .9)); } };
  for(const [x0, x1, n] of [[9, 33, 9], [-33.5, -7, 10], [-7, 9, 3]]) for(let k=0;k<n;k++) bush(rr(x0, x1), rr(DEEP + 1.5, EDGE - 1.5), rr(1, 1.7));
  for(const x of [29, 22.5, 13, 6.5, -4.5, -13, -19.5, -27]) bush(x + rr(-1, 1), EDGE + rr(-.5, .3), rr(.9, 1.3));   // along the forest's edge, where he steps off the road
  lv.done(true); oak.done(true); tk.done(true); bs.done(true); bsD.done(true);

  // ---- three torches on poles on the forest side of the road, burning
  const pathZ = x => -(2.6 + Math.sin(x*.21)*.9);
  W.ptorch = [19, 3.5, -21].map(x => { const z = pathZ(x) - 1.75, g = new THREE.Group(); g.position.set(X + x, 0, z); root.add(g);
    cyl(.045, .06, 2.5, M.iron, 0, 1.25, 0, g, 6); cyl(.12, .16, .08, M.iron, 0, .04, 0, g, 6);
    const bk = new THREE.Mesh(new THREE.CylinderGeometry(.2, .12, .3, 8, 1, true), new THREE.MeshLambertMaterial({color:0x26221e, side:THREE.DoubleSide})); bk.position.y = 2.62; g.add(bk);
    collide(X + x - .12, z - .12, X + x + .12, z + .12); fire(X + x, 2.85, z, 15, 0xff9a50, .55); torchFlame(pl, X + x, 2.72, z, .4); return { x:X + x, y:2.85, z, r:4.5 }; });

  // ---- under the trees he sees through his own eyes
  let forced = false; const under = () => place === pl && player.pos.z < EDGE + .2;
  if(L2) LV.key.push(e => e.code === 'KeyV' && under());
  if(L2) LV.tick.push(() => { if(place !== pl || trans.on) return;
    if(under()){ if(view === 'iso'){ toggleView(); forced = true; } } else if(forced && player.pos.z > EDGE + .8){ forced = false; if(view === 'fp') toggleView(); } });
});
