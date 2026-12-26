/* ================= Level 2, Act I: the people of the quarry (brief L2-02, stage Q-C) =================
   Placeholder figures until Matt's rigged models come: Level 1's robed figure and a plain boxed man, each told from the rest at a glance by build, height
   or one mark of dress. Each stands at his place (FORT.q, set by 799f) and turns to face Agrippa when he comes close or is spoken to (set .talk; stage Q-D).
     Sebastian    the fire, seated on the log. Level 1's own figure. In the quarry he does not follow and takes no orders: he stays at the fire.
     Juanetin     the sand table      a lord: crimson and gold, a cloak, a plumed cap, a sword
     Landulph     the sand table      young; a scholar's dark gown and square cap over a soldier's buff coat
     Barrientos   by the horses       the tallest; plain grey, bare-headed, armed
     Ruprecht     the wagon           broad; a leather apron, a hammer
     Perotti      the shrine niche    a Franciscan: grey habit, cowl, white cord
     Guillem      the horse lines     a muleteer: short cloak, wide hat, staff
     Pau          his hut             old and stooped, white-haired, on a stick
     Stephen      near the wagon      a boy, a head shorter than the men
     Monsieur     the top of the Needle, at the broken edge, facing the fort: the black dog of the dream (standDog), sitting
   The speakers' names, each one constant, so a rename is one line (Ruprecht and Barrientos are placeholders). */
const JUANETIN = 'Juanetin', LANDULPH = 'Landulph', RUPRECHT = 'Ruprecht', BARRIENTOS = 'Barrientos', PEROTTI = 'Brother Perotti', GUILLEM = 'Guillem', PAU = 'Old Pau', STEPHEN = 'Stephen';
FORT.people = {};
build(places.fortQuarry, pl => { const X = VQX, Q = FORT.q, P = FORT.people, V3 = THREE.Vector3, L2 = LEVEL.key === 'valencia', dkM = M.dark, steel = L(0xb8b4a8);
  // a plain man: coat, hose, arms, head; o.hat 'flat' | 'wide' | 'none'; o.hair for a bare head. Returns the group; parts hang on it by name
  const man = o => { const g = new THREE.Group(), coat = L(o.coat), hose = L(o.hose || 0x1c1814);
    box(.58, .7, .34, coat, 0, 1.16, 0, g); box(.6, .1, .36, L(o.belt || 0x1c1814), 0, .84, 0, g, false);
    for(const s of [-1, 1]){ box(.22, .82, .25, hose, s*.16, .41, 0, g); const a = new THREE.Group(); a.position.set(s*.4, 1.46, 0); g.add(a); box(.16, .62, .16, coat, 0, -.3, 0, a); g['arm' + s] = a; }
    const h = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), M.skin); h.position.y = 1.72; h.castShadow = true; g.add(h);
    if(o.hat === 'flat') cyl(.3, .34, .1, L(o.hatC || 0x1c1814), 0, 1.9, 0, g, 10).rotation.z = .12;
    else if(o.hat === 'wide'){ cyl(.44, .44, .05, L(o.hatC || 0x3a3026), 0, 1.88, 0, g, 12); cyl(.2, .23, .16, L(o.hatC || 0x3a3026), 0, 1.97, 0, g, 10); }
    else { const hr = new THREE.Mesh(new THREE.SphereGeometry(.215, 10, 8, 0, 6.283, 0, 1.7), L(o.hair || 0x2a1e14)); hr.position.set(0, 1.74, -.03); g.add(hr); }
    g.scale.set((o.wide || 1)*(o.tall || 1), o.tall || 1, (o.wide || 1)*(o.tall || 1)); root.add(g); return g; };
  const sword = g => { const s = box(.05, .78, .03, steel, -.36, .62, -.08, g, false); s.rotation.x = .5; box(.16, .04, .05, M.iron, -.36, .98, .1, g, false); };
  // put a figure at its place: where it stands, the way it faces when left alone, a small collider
  const stand = (key, who, g, at, yaw, o={}) => { g.position.set(at.x, at.y || 0, at.z); g.rotation.y = yaw; const c = o.col === false ? null : collide(at.x - .3, at.z - .3, at.x + .3, at.z + .3);
    return P[key] = Object.assign({ key, who, g, home:new V3(at.x, at.y || 0, at.z), yaw, col:c, talk:false, ph:Math.random()*6 }, o); };
  const at = (x, z) => new V3(X + x, 0, z);

  // Juanetin: the best-dressed man here
  { const g = man({ coat:0x7a1f24, hose:0x2a1c1c, belt:0xc9a23a, hat:'flat', hatC:0x3a1014, tall:1.02 }), gold = L(0xc9a23a);
    box(.6, .05, .36, gold, 0, 1.5, 0, g, false); box(.6, .05, .36, gold, 0, .92, 0, g, false); box(.08, .56, .36, gold, 0, 1.2, 0, g, false);           // gold at the collar, the hem and down the front
    const ck = box(.72, 1.0, .07, L(0x232a4a), 0, 1.05, -.21, g, true); ck.rotation.x = -.06;                                                                    // a cloak
    const pl2 = box(.04, .3, .1, L(0xe6e0d0), .16, 2.05, -.06, g, false); pl2.rotation.set(-.5, 0, -.3); sword(g);                                             // the plume
    stand('juanetin', JUANETIN, g, at(.3, 2.2), 0); }
  // Landulph: a scholar's gown over a soldier's coat
  { const g = robed({ robe:L(0x20222e), tall:.98 }), buff = L(0x9a7a4a);
    const fr = box(.2, 1.0, .05, buff, 0, .78, .33, g, false); fr.rotation.x = -.17; box(.24, .07, .06, dkM, 0, .98, .34, g, false);                        // the buff coat showing where the gown hangs open, and its belt
    box(.36, .07, .36, dkM, 0, 1.97, 0, g, false).rotation.y = .78; box(.05, .2, .03, M.iron, -.28, .95, .2, g, false);                                      // the square cap; a hilt at his side
    stand('landulph', LANDULPH, g, at(1.2, 4.85), Math.PI); }
  // Barrientos: tall, plain, armed. He does not sit
  { const g = man({ coat:0x4d463c, hose:0x26221c, hat:'none', hair:0x18120e, tall:1.13 }); box(.6, .34, .36, L(0x6a665e), 0, 1.3, 0, g, false); sword(g);       // a plain steel breast over the coat
    stand('barrientos', BARRIENTOS, g, at(2.7, 3.5), -Math.PI/2); }                                                       // at the table until fort-01 is done; then apart, by the horses (799j)
  // Ruprecht: broad, a leather apron, a hammer in his hand
  { const g = man({ coat:0x6a5a48, hose:0x2a221c, hat:'none', hair:0x3a2a1c, wide:1.28, tall:.98 }), lea = L(0x5c3a22);
    box(.5, .9, .04, lea, 0, .98, .19, g, false); box(.06, .3, .04, lea, -.2, 1.5, .18, g, false); box(.06, .3, .04, lea, .2, 1.5, .18, g, false);
    cyl(.02, .02, .42, M.wood, 0, -.66, .1, g['arm-1'], 5).rotation.x = Math.PI/2; box(.08, .08, .16, M.iron, 0, -.66, .3, g['arm-1'], false);
    stand('ruprecht', RUPRECHT, g, at(13.6, 4.35), -Math.PI/2); }
  // Brother Perotti: a Franciscan's grey habit, its cowl, the white cord with its knots
  { const grey = L(0x77736c), cord = L(0xe0dccf), g = robed({ robe:grey, tall:1 });
    const cw = new THREE.Mesh(new THREE.SphereGeometry(.26, 10, 8, 0, 6.283, 0, 1.9), grey); cw.position.set(0, 1.8, -.05); g.add(cw);
    const t = new THREE.Mesh(new THREE.TorusGeometry(.345, .022, 5, 16), cord); t.rotation.x = Math.PI/2; t.position.y = .95; g.add(t);
    cyl(.018, .018, .5, cord, .2, .7, .3, g, 5); for(const y of [.62, .52, .42]) box(.05, .04, .05, cord, .2, y, .3, g, false);
    const n = Q.niche; stand('perotti', PEROTTI, g, new V3(n.x, 0, n.z), Math.atan2(-1.3, -.5)); }                                                              // turned to the niche
  // Guillem: a muleteer, short cloak, wide hat, staff
  { const g = man({ coat:0x5b5a3a, hose:0x33291e, hat:'wide', tall:.97 }); box(.8, .46, .44, L(0x3c3226), 0, 1.33, 0, g, true);
    cyl(.025, .03, 1.85, M.wood, -.5, .93, .14, g, 5);
    stand('guillem', GUILLEM, g, new V3(Q.horseLines.x, 0, Q.horseLines.z), Math.PI); }
  // Old Pau: stooped, white-haired, leaning on a stick
  { const g = man({ coat:0x6a6258, hose:0x3a342c, hat:'none', hair:0xd8d4c8, tall:.9 }); g.rotation.order = 'YXZ'; g.rotation.x = .2; cyl(.02, .025, 1.1, M.wood, -.46, .56, .3, g, 5).rotation.x = -.2;
    stand('pau', PAU, g, new V3(Q.hutDoor.x, 0, Q.hutDoor.z), Math.PI/2, { lean:.2 }); }
  // Stephen: a boy
  { const g = man({ coat:0x7a6a44, hose:0x3a2e22, hat:'none', hair:0x5a3e24, tall:.68 }); stand('stephen', STEPHEN, g, at(12.9, -.5), .31); }
  // Monsieur: on the top of the Needle, sitting at the broken edge, looking at the fort. Drawn with the Needle's upper part, so he is not left in the air overhead
  { const d = standDog(), g = d.g, e = Q.needleEdge, toFort = Math.atan2(-.61, -.79); root.remove(g); Q.needleHigh.add(g);
    g.rotation.order = 'YXZ'; g.position.set(e.x, e.y - .1, e.z); g.rotation.set(0, toFort, .52);                    // haunches down, chest up
    d.legs[0].rotation.z = d.legs[1].rotation.z = -.52; d.legs[2].rotation.z = d.legs[3].rotation.z = 1.0; d.hd.rotation.z = -.5; d.tail.rotation.z = -1.5;
    P.monsieur = { key:'monsieur', who:MONS, g, d, home:new V3(e.x, e.y, e.z), yaw:toFort, col:collide(e.x - .35, e.z - .35, e.x + .35, e.z + .35), talk:false, dog:true }; }

  // ---- Sebastian in the quarry: seated on the log by the fire. He does not follow here and takes no orders (798 asks place.sebStays)
  pl.sebStays = true; P.sebastian = { key:'sebastian', who:SB, g:seb.g, home:Q.sebSeat.pos.clone(), yaw:Q.sebSeat.yaw, talk:false, seated:true };
  if(L2){ const prev = LV.seb, S = P.sebastian, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    LV.seb = (dt, time) => { const g = seb.g;
      if(place !== pl || !metSeb || S.away){ if(g.scale.y !== 1){ g.scale.setScalar(1); } return prev ? prev(dt, time) : false; }
      if(g.parent !== pl.group){ pl.group.add(g); g.traverse(o => { o.matrixAutoUpdate = true; }); } g.visible = true; seb.away = false; fort.order = null;
      if(S.mode){ g.scale.setScalar(1); g.position.y = 0;   // on his feet: 'with' walks at Agrippa's shoulder; 'go' walks S.way, point by point, back to the log
        const way = S.mode === 'go' ? S.way : null, tx = way ? way[0].x : player.pos.x - Math.sin(player.yaw)*1.0 + Math.cos(player.yaw)*1.0, tz = way ? way[0].z : player.pos.z - Math.cos(player.yaw)*1.0 - Math.sin(player.yaw)*1.0;
        const mx = tx - g.position.x, mz = tz - g.position.z, d = Math.hypot(mx, mz), st = (way ? 1.9 : 3.2)*dt; if(d > 14){ g.position.x = tx; g.position.z = tz; }
        else if(d > (way ? st : .45)){ if(way || (player.hy || 0) < 1){ g.position.x += mx/d*Math.min(st, d); g.position.z += mz/d*Math.min(st, d); g.rotation.y += wrap(Math.atan2(mx, mz) - g.rotation.y)*Math.min(1, dt*8); } }
        else if(way){ way.shift(); if(!way.length){ S.mode = null; S.way = null; } } else g.rotation.y += wrap(Math.atan2(player.pos.x - g.position.x, player.pos.z - g.position.z) - g.rotation.y)*Math.min(1, dt*4);
        seb.arm.rotation.x += (0 - seb.arm.rotation.x)*Math.min(1, dt*7); return true; }
      g.position.set(S.home.x, .1, S.home.z); g.scale.set(1, .8, 1); seb.arm.rotation.x += (0 - seb.arm.rotation.x)*Math.min(1, dt*7);
      const dx = player.pos.x - S.home.x, dz = player.pos.z - S.home.z, near = S.talk || (Math.hypot(dx, dz) < 2.8 && Math.abs(player.pos.y) < 1);
      g.rotation.y += wrap((near ? Math.atan2(dx, dz) : S.yaw) - g.rotation.y)*Math.min(1, dt*4); return true; }; }

  // a figure put at a place: where he stands, the way he faces left alone, his collider with him
  FORT.settle = (p, x, z, yaw) => { p.home.set(x, p.home.y, z); p.g.position.x = x; p.g.position.z = z; p.yaw = yaw; if(p.col){ p.col.x0 = x - .3; p.col.x1 = x + .3; p.col.z0 = z - .3; p.col.z1 = z + .3; p.col.off = false; } };
  // ---- each frame: whoever Agrippa stands close to, or is speaking with, turns to him; left alone, each turns back to what he was looking at
  if(L2) LV.tick.push((dt, time) => { if(place !== pl) return; const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    for(const k in P){ const p = P[k]; if(p.seated || !p.g.visible) continue;
      if(p.go){ const to = p.go[0], mx = to.x - p.g.position.x, mz = to.z - p.g.position.z, d = Math.hypot(mx, mz), st = 1.5*dt; if(p.col) p.col.off = true;   // walking to a new place (799j)
        if(d <= st){ p.go.shift(); if(!p.go.length){ p.go = null; FORT.settle(p, to.x, to.z, p.goYaw); } } else { p.g.position.x += mx/d*st; p.g.position.z += mz/d*st; p.g.rotation.y += wrap(Math.atan2(mx, mz) - p.g.rotation.y)*Math.min(1, dt*8); } continue; }
      const dx = player.pos.x - p.home.x, dz = player.pos.z - p.home.z, near = p.talk || (Math.hypot(dx, dz) < 2.8 && Math.abs(player.pos.y - p.home.y) < 1);
      if(p.dog){ const a = near ? clamp(wrap(Math.atan2(dx, dz) - Math.PI/2 - p.yaw), -1.2, 1.2) : 0; p.d.hd.rotation.y += (a - p.d.hd.rotation.y)*Math.min(1, dt*3); continue; }   // the dog turns only his head
      p.g.rotation.y += wrap((near ? Math.atan2(dx, dz) : p.yaw) - p.g.rotation.y)*Math.min(1, dt*4);
      p.g.rotation.z = .012*Math.sin(time*.8 + p.ph); } });
});
