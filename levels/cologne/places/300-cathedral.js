mkPlace('cathedral', { bounds:[CX-10.4,CX+10.4,-21.4,21.3], zoom:14, label:'The Cathedral of St Peter', title:'The Cathedral', sub:'The choir of St Peter — glass from a Nuremberg hand' });
build(places.cathedral, pl => {
  const cst = IK.ashlar(77,[150,144,130],1,2);
  const cvs = (w,h,fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'),w,h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const rep = (t,rx,ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx,ry); c.needsUpdate = true; return c; };
  const star = (g,x,y,R,r,n,col) => { g.beginPath(); for(let i=0;i<n*2;i++){ const a = i*Math.PI/n - Math.PI/2, q = i%2 ? r : R; g.lineTo(x+Math.cos(a)*q, y+Math.sin(a)*q); } g.closePath(); g.fillStyle = col; g.fill(); };
  // textures drawn in code: paving, the inlaid planetary compass, the runner, the banner, the blind arcade
  const tPave = cvs(256,256,(g) => { let s = 9; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
    for(let y=0;y<4;y++) for(let x=0;x<4;x++){ const d = (x+y)%2, v = (d ? 96 : 158) + Math.floor(rnd()*22); g.fillStyle = `rgb(${v},${v-5},${v-16})`; g.fillRect(x*64,y*64,64,64);
      g.strokeStyle = 'rgba(30,24,18,.9)'; g.lineWidth = 3; g.strokeRect(x*64+1.5,y*64+1.5,61,61);
      if(rnd() < .35){ g.strokeStyle = 'rgba(30,24,18,.45)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x*64+rnd()*64,y*64); g.lineTo(x*64+rnd()*64,y*64+64); g.stroke(); } } });
  const tCompass = cvs(512,512,(g) => { g.translate(256,256); g.fillStyle = 'rgba(38,32,26,.92)'; g.beginPath(); g.arc(0,0,250,0,7); g.fill();
    g.strokeStyle = '#e6c56a'; g.lineWidth = 6; for(const r of [244,196,120]){ g.beginPath(); g.arc(0,0,r,0,7); g.stroke(); }
    g.lineWidth = 3; for(let i=0;i<56;i++){ const a = i*Math.PI/28; g.beginPath(); g.moveTo(Math.cos(a)*196,Math.sin(a)*196); g.lineTo(Math.cos(a)*(i%2?208:218),Math.sin(a)*(i%2?208:218)); g.stroke(); }
    star(g,0,0,186,30,8,'#b98a36'); star(g,0,0,118,22,8,'#f0d78c'); g.fillStyle = '#26201a'; g.beginPath(); g.arc(0,0,12,0,7); g.fill();
    g.fillStyle = '#f0d78c'; g.font = '34px "Segoe UI Symbol","Apple Symbols","DejaVu Sans",serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    ['☉','☽','♂','☿','♃','♀','♄'].forEach((c,i) => { const a = i*2*Math.PI/7 - Math.PI/2; g.fillText(c, Math.cos(a)*228, Math.sin(a)*228); }); });
  const tRunner = cvs(128,256,(g) => { g.fillStyle = '#9a1a12'; g.fillRect(0,0,128,256); g.fillStyle = '#6e100c'; g.fillRect(0,0,128,256/2);
    g.fillStyle = '#9a1a12'; g.fillRect(0,0,128,256); g.strokeStyle = '#e3bd5c'; g.lineWidth = 4; g.beginPath(); g.moveTo(9,0); g.lineTo(9,256); g.moveTo(119,0); g.lineTo(119,256); g.stroke();
    g.lineWidth = 1.5; g.beginPath(); g.moveTo(17,0); g.lineTo(17,256); g.moveTo(111,0); g.lineTo(111,256); g.stroke();
    star(g,64,64,26,9,8,'#e9c765'); star(g,64,192,26,9,8,'#e9c765'); star(g,30,128,9,3.5,4,'#d2a94e'); star(g,98,128,9,3.5,4,'#d2a94e'); star(g,30,0,9,3.5,4,'#d2a94e'); star(g,98,0,9,3.5,4,'#d2a94e'); star(g,30,256,9,3.5,4,'#d2a94e'); star(g,98,256,9,3.5,4,'#d2a94e'); });
  const tBanner = cvs(128,340,(g) => { g.beginPath(); g.moveTo(4,0); g.lineTo(124,0); g.lineTo(124,280); g.lineTo(64,336); g.lineTo(4,280); g.closePath(); g.fillStyle = '#9a1a12'; g.fill(); g.strokeStyle = '#e3bd5c'; g.lineWidth = 6; g.stroke();
    g.save(); g.translate(64,120); g.strokeStyle = '#e9c765'; g.lineWidth = 4; for(let i=0;i<16;i++){ const a = i*Math.PI/8; g.beginPath(); g.moveTo(Math.cos(a)*30,Math.sin(a)*30); g.lineTo(Math.cos(a)*(i%2?42:52),Math.sin(a)*(i%2?42:52)); g.stroke(); }
    g.fillStyle = '#e9c765'; g.beginPath(); g.arc(0,0,27,0,7); g.fill(); g.fillStyle = '#7a140e'; g.beginPath(); g.arc(-9,-6,3,0,7); g.arc(9,-6,3,0,7); g.fill(); g.strokeStyle = '#7a140e'; g.lineWidth = 2.5; g.beginPath(); g.arc(0,4,11,.3,2.84); g.stroke(); g.restore();
    star(g,64,226,14,5,4,'#e9c765'); g.fillStyle = '#e3bd5c'; g.fillRect(14,20,100,4); g.fillRect(14,260,100,4); });
  const tArcade = cvs(128,128,(g) => { g.fillStyle = '#a49d8c'; g.fillRect(0,0,128,128); g.fillStyle = '#3c3830';
    g.beginPath(); g.moveTo(16,120); g.lineTo(16,56); g.quadraticCurveTo(18,14,64,8); g.quadraticCurveTo(110,14,112,56); g.lineTo(112,120); g.closePath(); g.fill();
    g.strokeStyle = '#d9d1ba'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#a49d8c';
    for(const [x,y] of [[64,44],[46,64],[82,64],[64,84]]){ g.beginPath(); g.arc(x,y,15,0,7); g.fill(); g.stroke(); }
    g.fillStyle = '#3c3830'; g.beginPath(); g.arc(64,64,9,0,7); g.fill(); g.strokeStyle = '#2a261f'; g.lineWidth = 4; g.strokeRect(0,0,128,128); });
  const gold = L(0xc9a44a), wax = M.linen;
  const flat = (tex,w,d,x,y,z,transparent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w,d), new THREE.MeshLambertMaterial({map:tex, transparent:!!transparent, depthWrite:!transparent})); m.rotation.x = -Math.PI/2; m.position.set(x,y,z); m.receiveShadow = true; root.add(m); return m; };
  const panel = (tex,w,h,x,y,z,ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshLambertMaterial({map:tex})); m.position.set(x,y,z); m.rotation.y = ry; m.receiveShadow = true; root.add(m); return m; };

  root.add(new THREE.HemisphereLight(0xa89878, 0x3a2c1c, .3));
  // floor, runner, inlays, and the cut edge of the slab on the two near sides
  flat(rep(tPave,5.5,11), 22, 44, CX, 0, 0);
  flat(rep(tRunner,1,7), 2.5, 35, CX, .012, 2.3);
  for(const [x,z,r] of [[-8,17.5,5.2],[8.2,-15,4.6],[CX-CX,18.6,0]]) if(r) flat(tCompass, r, r, CX+x, .014, z, true);
  panel(rep(tArcade,11,1), 22, 2, CX, -1, 22.01, 0); panel(rep(tArcade,22,1), 44, 2, CX+11.01, -1, 0, Math.PI/2); box(22,2,.5,cst,CX,-1,21.74,root,false); box(.5,2,44,cst,CX+10.74,-1,0,root,false);
  // walls, blind arcade, string course
  box(24,16,1,cst,CX,8,-22.5); box(1,16,46,cst,CX-11.5,8,0);
  pl.hide.push(box(1,16,46,cst,CX+11.5,8,0), box(24,16,1,cst,CX,8,22.5), box(24,.6,46,M.dark,CX,16.3,0), box(3.4,5.4,.3,M.wood,CX,2.7,21.9,root,false));
  panel(rep(tArcade,20,1), 44, 2.2, CX-10.97, 1.5, 0, Math.PI/2); panel(rep(tArcade,10,1), 22, 2.2, CX, 1.5, -21.97, 0);
  box(.22,.16,44,cst,CX-10.9,2.72,0,root,false); box(22,.16,.22,cst,CX,2.72,-21.9,root,false); box(.3,.3,44,cst,CX-10.86,.15,0,root,false); box(22,.3,.3,cst,CX,.15,-21.86,root,false);
  // clustered piers with bases and capitals; the upper shafts and arches show in first person only
  for(const z of [-14,-7,0,7,14]) for(const sx of [-5.6,5.6]){ const x = CX+sx;
    cyl(1.06,1.12,.3,cst,x,.15,z,root,8); cyl(.9,.98,.28,cst,x,.44,z,root,8); cyl(.76,.8,.14,cst,x,.65,z,root,12);
    cyl(.6,.64,4.3,cst,x,2.87,z,root,12); for(let k=0;k<4;k++){ const a = k*Math.PI/2 + Math.PI/4; cyl(.15,.15,4.3,cst,x+Math.cos(a)*.6,2.87,z+Math.sin(a)*.6,root,6); }
    cyl(.78,.78,.12,cst,x,5.06,z,root,12); cyl(1.02,.7,.62,cst,x,5.43,z,root,8); box(2.15,.2,2.15,cst,x,5.84,z);
    for(let k=0;k<8;k++){ const a = k*Math.PI/4; const lf = box(.16,.34,.1,cst,x+Math.cos(a)*.9,5.42,z+Math.sin(a)*.9,root,false); lf.rotation.y = -a + Math.PI/2; lf.rotation.x = -.35; }
    pl.hide.push(cyl(.56,.6,10.1,cst,x,10.99,z,root,10));
    if(z < 14) for(const d of [-1,1]){ const ar = box(.7,.6,4.6,cst,x,7.55,z+3.5+d*1.72,root,false); ar.rotation.x = d*.76; pl.hide.push(ar); }
    if(sx < 0) for(const d of [-1,1]){ const ar = box(7,.5,.6,cst,CX+d*2.8,11.2,z,root,false); ar.rotation.z = d*.62; pl.hide.push(ar); }
    collide(x-.98,z-.98,x+.98,z+.98); }
  // banners on four piers, turned toward the eye
  const banner = (x,z,ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.05,2.8), new THREE.MeshLambertMaterial({map:tBanner, alphaTest:.5, side:THREE.DoubleSide})); m.position.set(x,3.45,z); m.rotation.y = ry; m.castShadow = true; root.add(m);
    const bar = box(1.3,.07,.07,gold,x,4.88,z,root,false); bar.rotation.y = ry; };
  banner(CX-4.76,-7,Math.PI/2); banner(CX-4.76,7,Math.PI/2); banner(CX+5.6,.84,0); banner(CX+5.6,14.84,0);
  // sanctuary: steps, altar with a red frontal, a gilded retable
  box(11,.2,6.2,cst,CX,.1,-18.9); box(8,.2,4.4,cst,CX,.3,-19.8); collide(CX-5.5,-22,CX+5.5,-15.8);
  box(3.8,1.1,1.5,wax,CX,.95,-20.2); box(3.84,.92,.05,M.red,CX,.9,-19.43,root,false); box(.5,.92,.06,gold,CX,.9,-19.41,root,false);
  box(4.4,2.3,.25,gold,CX,2.75,-21.2); for(const d of [-1,1]){ const w = box(1.5,2,.2,gold,CX+d*2.85,2.6,-20.95); w.rotation.y = -d*.5; }
  { const g = new THREE.Mesh(new THREE.ConeGeometry(1.5,1.3,4), gold); g.position.set(CX,4.55,-21.2); g.rotation.y = Math.PI/4; g.scale.z = .2; g.castShadow = true; root.add(g); }
  for(const d of [-1,0,1]) box(1.1,1.7,.06,M.blue,CX+d*1.4,2.75,-21.05,root,false);
  box(.14,1.3,.14,glow(0xe6c56a),CX,2.2,-20.2,root,false); box(.7,.14,.14,glow(0xe6c56a),CX,2.5,-20.2,root,false);
  for(const d of [-1.4,1.4]){ cyl(.05,.1,.5,gold,CX+d,1.75,-20.2,root,6); cyl(.035,.035,.4,wax,CX+d,2.2,-20.2,root,5); const f = new THREE.Mesh(new THREE.ConeGeometry(.05,.18,5), glow(0xffc46a)); f.position.set(CX+d,2.5,-20.2); root.add(f); }
  // candelabra: one light each, five flames
  const candelabrum = (x,z,i) => { cyl(.3,.42,.12,M.iron,x,.06,z,root,8); cyl(.05,.08,2.1,M.iron,x,1.15,z,root,6); cyl(.2,.06,.14,M.iron,x,2.2,z,root,8);
    box(1.1,.05,.05,M.iron,x,2.1,z,root,false); box(.05,.05,1.1,M.iron,x,2.1,z,root,false);
    for(const [dx,dz,h] of [[0,0,.5],[.52,0,.34],[-.52,0,.34],[0,.52,.34],[0,-.52,.34]]){ cyl(.04,.04,h,wax,x+dx,2.14+h/2,z+dz,root,5); if(dx || dz){ const f = new THREE.Mesh(new THREE.ConeGeometry(.055,.2,5), glow(0xffc46a)); f.position.set(x+dx,2.24+h,z+dz); root.add(f); } }
    fire(x,2.62,z,i,0xffdcb0,.22); collide(x-.32,z-.32,x+.32,z+.32); };
  candelabrum(CX-3.7,-15,40); candelabrum(CX+3.7,-15,40); candelabrum(CX-9.3,-4.4,32); candelabrum(CX+9.4,3.4,32); candelabrum(CX-6.9,19.2,30); candelabrum(CX+7,19.4,30);
  // pews with shaped ends
  for(let z=-9.6;z<=14.6;z+=3){ for(const sx of [-1,1]){ const x = CX+sx*3.25;
    box(3.5,.1,.55,M.wood,x,.5,z); box(3.5,.48,.07,M.wood,x,.25,z-.22,root,false); box(3.5,.95,.09,M.wood,x,.82,z+.3); box(3.5,.07,.3,M.wood,x,.18,z-.62,root,false);
    for(const e of [-1.78,1.78]){ box(.13,1.2,.82,M.wood,x+e,.6,z+.02); const cap = cyl(.41,.41,.13,M.wood,x+e,1.2,z+.02,root,10); cap.rotation.z = Math.PI/2; box(.15,.3,.3,M.dark,x+e,.75,z+.02,root,false); }
    collide(x-1.85,z-.7,x+1.85,z+.45); } }
  // statues in canopied niches
  const niche = (x,z,ry) => { const g = new THREE.Group(); g.position.set(x,0,z); g.rotation.y = ry; root.add(g);
    box(1.5,3.6,.16,M.dark,0,3.6,.1,g,false); box(1.2,1.7,.9,cst,0,.85,.5,g); box(1.4,.14,1.05,cst,0,1.74,.52,g,false); box(.16,3.4,.3,cst,-.78,3.5,.22,g,false); box(.16,3.4,.3,cst,.78,3.5,.22,g,false);
    const cn = new THREE.Mesh(new THREE.ConeGeometry(1,1.5,4), cst); cn.position.set(0,6,.4); cn.rotation.y = Math.PI/4; cn.castShadow = true; g.add(cn); box(1.5,.16,.9,cst,0,5.25,.45,g,false);
    const r = root; root = g; const st = robed({robe:cst, head:cst, tall:1.28}); root = r; st.position.set(0,1.8,.55);
    box(.34,.44,.1,cst,0,1.25,.3,st,false); const halo = cyl(.3,.3,.03,gold,0,1.86,-.12,st,12); halo.rotation.x = Math.PI/2; };
  niche(CX-10.95,-4.5,Math.PI/2); niche(CX-10.95,6.5,Math.PI/2); niche(CX-7.6,-21.95,0); niche(CX+7.6,-21.95,0);
  // window surrounds
  const frame = (x,y,z,w,h,ry) => { const g = new THREE.Group(); g.position.set(x,y,z); g.rotation.y = ry; root.add(g); const sp = h*.21;
    for(const d of [-1,1]){ box(.3,h-sp-h*.28+.4,.34,cst,d*(w/2+.12),-(sp+h*.28)/2+.1,0,g,false); const a = box(.3,Math.hypot(w/2,h*.3)+.3,.34,cst,d*w/4,h/2-h*.15+.05,0,g,false); a.rotation.z = d*Math.atan2(w/2,h*.3); }
    box(w+.9,.2,.44,cst,0,-h/2-.08,0,g,false); };
  // glass
  PANES.horsemen = windowPane(GLASS.horsemen, CX, 8.6, -21.96, 5.6, 11.2, 0); frame(CX,8.6,-21.86,5.6,11.2,0);
  lightPool(GLASS.horsemen, CX, -11.5, 5, 7.4, 0, 0x4a6ad8);
  const west = [['adam',-10],['michael',1],['eustace',12]], cols = {adam:0x4aa85a, michael:0xd8522a, eustace:0x4a7ad8};
  for(const [k,z] of west){ PANES[k] = windowPane(GLASS[k], CX-10.96, 7.2, z, 3.6, 7.6, Math.PI/2); frame(CX-10.86,7.2,z,3.6,7.6,Math.PI/2); lightPool(GLASS[k], CX-8.2, z, 3.2, 4.6, -Math.PI/2, cols[k]); }
  for(const z of [-10,1,12]) windowPane(GLASS.quarry, CX+10.96, 7.2, z, 3.6, 7.6, -Math.PI/2, true);
  // a censer on its chain, smoking
  cyl(.015,.015,5.2,M.iron,CX-9.3,5.4,16.4,root,4); { const b = new THREE.Mesh(new THREE.SphereGeometry(.26,10,8), gold); b.position.set(CX-9.3,2.6,16.4); b.castShadow = true; root.add(b); cyl(.03,.2,.3,gold,CX-9.3,2.92,16.4,root,8); cyl(.16,.1,.14,gold,CX-9.3,2.32,16.4,root,8); }
  for(let k=0;k<3;k++){ const m = new THREE.Mesh(new THREE.TorusGeometry(.3,.03,4,10,4.2), wax); root.add(m); smokes.push({m,x:CX-9.3,y:3,z:16.4,ph:k/3,s:.55}); }
});
const STATUE_YAW = 0;
