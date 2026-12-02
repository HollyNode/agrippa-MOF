mkPlace('olib', { bounds:[OL-12.5,OL+12.5,-9.4,9.4], zoom:12.5, music:'lodging', label:'The Tempelhaus · Rheingasse', title:'The Library', sub:'Behind the panelling' });
build(places.olib, pl => {
  root.add(new THREE.HemisphereLight(0x94887a, 0x2e2218, .7));
  const oak = L(0x3d2a1a), pale = L(0xbdb4a0);
  const spine = (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#2a1c12'; g.fillRect(0,0,256,128);
    const cols = ['#6b2a1e','#3d4a34','#7a6238','#2f3550','#5a4030','#8a7a5a','#4a2030','#c9b88e'];
    for(let r=0;r<3;r++){ let x = 3; while(x < 252){ const w = 5 + Math.random()*9, h = 28 + Math.random()*8; g.fillStyle = cols[Math.floor(Math.random()*cols.length)]; g.fillRect(x, r*42 + 38 - h, w, h); if(Math.random() < .3){ g.fillStyle = '#d6b85a'; g.fillRect(x+1, r*42 + 38 - h*.7, w-2, 2); } x += w + 1; } g.fillStyle = '#1a110a'; g.fillRect(0, r*42+38, 256, 4); }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const caseSeg = (x0,z0,x1,z1) => { const along = Math.abs(x1-x0) > Math.abs(z1-z0), len = Math.max(Math.abs(x1-x0), Math.abs(z1-z0)), w = along ? len : .7, d = along ? .7 : len, cx = OL+(x0+x1)/2, cz = (z0+z1)/2;
    const mk = (h, y) => { const t = spine.clone(); t.needsUpdate = true; t.repeat.set(len/3.2, h/1.5); const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), new THREE.MeshLambertMaterial({map:t})); m.position.set(cx,y,cz); m.castShadow = m.receiveShadow = true; root.add(m); return m; };
    mk(1.5,.75); pl.hide.push(mk(2.9,2.95)); box(w+.1,.08,d+.1,oak,cx,1.52,cz,root,false); collide(cx-w/2,cz-d/2,cx+w/2,cz+d/2); };
  floor(tileMat('#6a5238','#5a452e',10,8), OL, 0, 26, 20);
  { const rug = new THREE.Mesh(new THREE.PlaneGeometry(6,4), new THREE.MeshLambertMaterial({color:0x6a2a22})); rug.rotation.x = -Math.PI/2; rug.position.set(OL,.02,-6.6); root.add(rug); const r2 = new THREE.Mesh(new THREE.PlaneGeometry(5.2,3.2), new THREE.MeshLambertMaterial({color:0x8a6a3a})); r2.rotation.x = -Math.PI/2; r2.position.set(OL,.03,-6.6); root.add(r2); }
  // outer walls: north and west are books to the ceiling
  { const t = spine.clone(); t.needsUpdate = true; t.repeat.set(8,3); const wn = new THREE.Mesh(new THREE.BoxGeometry(27,4.6,1), new THREE.MeshLambertMaterial({map:t})); wn.position.set(OL,2.3,-10.4); root.add(wn);
    const t2 = spine.clone(); t2.needsUpdate = true; t2.repeat.set(6,3); const ww = new THREE.Mesh(new THREE.BoxGeometry(1,4.6,21), new THREE.MeshLambertMaterial({map:t2})); ww.position.set(OL-13.4,2.3,0); root.add(ww); }
  pl.hide.push(box(1,4.6,21,oak,OL+13.4,2.3,0), box(27,4.6,1,oak,OL,2.3,10.4), box(27,.4,21,M.dark,OL,4.8,0));
  // the maze of cases
  for(const sg of [[4,5.5,12.9,5.5],[4,5.5,4,1.5],[0,9.9,0,3],[-4,7,-4,0],[-9,7,-4,7],[8,1.5,8,-3],[4,1.5,11,1.5],[-8,3,-8,-3],[-12.9,-1.5,-10.4,-1.5]]) caseSeg(...sg);
  // the great hearth, and the wolf over it
  collide(OL-2.3,-10,OL+2.3,-8.55);
  if(window.MODEL_FIREPLACE){
    // sandbox for the painted look: skinned wall, modelled fireplace, painted fire and fender
    const fp = new THREE.Mesh(unpackModel(MODEL_FIREPLACE, 1, 1.5, 0), new THREE.MeshLambertMaterial({vertexColors:true})); fp.scale.setScalar(3.3); fp.position.set(OL,0,-10.12); fp.castShadow = fp.receiveShadow = true; root.add(fp);
    const skin = n => { const t = picTex('libwall'+n+'.jpg'); t.anisotropy = 4; return new THREE.MeshLambertMaterial({map:t, emissive:0x7a6a58, emissiveMap:t}); };
    const SK = [skin(1), skin(2), skin(3)]; [1,3,2,1].forEach((n, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.6), SK[n-1]); m.position.set(OL-12.65+2.3+i*4.6, 2.3, -9.885); m.receiveShadow = true; root.add(m); });
    if(window.MODEL_SHIPFRAME){ const sp = new THREE.Mesh(unpackModel(MODEL_SHIPFRAME, 1, 1.5, 0), new THREE.MeshLambertMaterial({vertexColors:true, emissive:0x2a2218})); sp.scale.setScalar(2.5); sp.position.set(OL-5.24, 2.02, -9.77); sp.castShadow = true; root.add(sp); }
    paintFire(pl, OL, .22, -9.42, 1);
    for(const dx of [-.5,.1,.6]) cyl(.09,.09,1,M.wood,OL+dx,.3,-9.4,root,6).rotation.z = Math.PI/2;
    const fd = new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.69), new THREE.MeshLambertMaterial({map:picTex('libfender.png'), alphaTest:.5, side:THREE.DoubleSide, emissive:0x3a2a18})); fd.position.set(OL,.845,-8.5); root.add(fd); noHatch.push(fd);
    fire(OL,.5,-8.9,42,0xffdcb4,1.5); fires[fires.length-1].f.visible = false; fire(OL,1.2,-7.4,16,0xffd0a0,.8); fires[fires.length-1].f.visible = false;
  } else {
  box(4.4,3.4,.9,M.stone,OL,1.7,-9.6); box(2.6,1.8,.5,L(0x070605),OL,.9,-9.2,root,false); box(4.8,.3,1.1,M.stone,OL,3.5,-9.55); box(3,.2,.9,M.stone,OL,.1,-8.9,root,false);
  fire(OL,.5,-9,90,0xffb060,1.5); fire(OL-.5,.4,-9.05,30,0xff8030,.8); for(const dx of [-.5,.1,.6]) cyl(.09,.09,1,M.wood,OL+dx,.22,-9,root,6).rotation.z = Math.PI/2;
  }
  if(window.MODEL_WOLFHEAD && window.MODEL_FIREPLACE){ const wh = new THREE.Mesh(unpackModel(MODEL_WOLFHEAD, 1, 1.7, 0), new THREE.MeshLambertMaterial({vertexColors:true})); wh.scale.setScalar(1.22); wh.position.set(OL, 3.3, -9.72); wh.castShadow = true; root.add(wh); } else { const wolfH = new THREE.Group(), fur = L(0x77746e); box(.9,1.1,.1,oak,0,0,0,wolfH,false); const hd = new THREE.Mesh(new THREE.SphereGeometry(.3,10,8), fur); hd.position.set(0,.05,.28); wolfH.add(hd); const sn = box(.24,.2,.5,fur,0,-.04,.62,wolfH,false); sn.rotation.x = .18; box(.12,.08,.1,M.dark,0,-.02,.88,wolfH,false);
    box(.2,.05,.36,L(0x8a2a22),0,-.15,.62,wolfH,false); for(const sx of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.09,.26,5), fur); er.position.set(sx*.17,.36,.2); wolfH.add(er); box(.05,.04,.03,glow(0xffc040),sx*.11,.12,.54,wolfH,false); for(const dz of [.7,.8]) box(.025,.07,.025,M.linen,sx*.08,-.13,dz,wolfH,false); }
    box(.5,.1,.02,L(0xb8a060),0,-.46,.06,wolfH,false); wolfH.position.set(OL,4.05,-9.1); wolfH.scale.setScalar(1.25); root.add(wolfH); }
  const mdl = (S, gain) => { const m = new THREE.Mesh(unpackModel(S, 1, gain || 1.5, 0), new THREE.MeshLambertMaterial({vertexColors:true})); m.castShadow = m.receiveShadow = true; root.add(m); return m; };
  if(window.MODEL_LIBCHAIR){ const cg = unpackModel(MODEL_LIBCHAIR, 1, 1.6, 0), cm = new THREE.MeshLambertMaterial({vertexColors:true}); for(const sx of [-1.7,1.7]){ const c = new THREE.Mesh(cg, cm); c.scale.setScalar(1.55); c.position.set(OL+sx,0,-6.5); c.rotation.y = sx < 0 ? Math.PI/2 : -Math.PI/2; c.castShadow = true; root.add(c); collide(OL+sx-.45,-6.95,OL+sx+.45,-6.05); } } else {
  for(const sx of [-1.7,1.7]){ box(.9,.5,.9,oak,OL+sx,.25,-6.9); box(.9,1.1,.14,oak,OL+sx,.9,-6.5+ (0),root,false).position.z = -6.48 + .0; collide(OL+sx-.45,-7.35,OL+sx+.45,-6.4); }
  }
  box(.6,.5,.6,oak,OL,.25,-6.4); for(let i=0;i<8;i++) for(let j=0;j<8;j++) if((i+j)%2) box(.06,.01,.06,M.linen,OL-.21+i*.06,.51,-6.61+j*.06,root,false); for(const [dx,dz,c] of [[-.1,-.1,M.linen],[.1,.05,M.dark],[0,.15,M.linen],[-.15,.1,M.dark],[.14,-.14,M.linen]]) cyl(.02,.025,.08,c,OL+dx,.55,-6.4+dz,root,6); collide(OL-.3,-6.7,OL+.3,-6.1);
  // the desk, west of the hearth, with three open books and a sheet
  if(window.MODEL_LIBDESK){ const d = mdl(MODEL_LIBDESK, 1.6); d.scale.set(1.55,1.02,1.15); d.position.set(OL-5.6,0,-6.6); collide(OL-6.95,-7.32,OL-4.25,-5.88); } else {
  box(3,.12,1.4,oak,OL-5.6,.95,-6.6); for(const [dx,dz] of [[-1.35,-.55],[1.35,-.55],[-1.35,.55],[1.35,.55]]) box(.14,.95,.14,oak,OL-5.6+dx,.475,-6.6+dz,root,false); box(2.6,.3,.1,oak,OL-5.6,.75,-5.95,root,false); collide(OL-7.1,-7.3,OL-4.1,-5.9);
  }
  const openBook = (x, z, ry, c) => { const g = new THREE.Group(); box(.66,.05,.46,c,0,0,0,g,false); box(.3,.02,.42,M.linen,-.16,.035,0,g,false).rotation.z = .08; box(.3,.02,.42,M.linen,.16,.035,0,g,false).rotation.z = -.08; box(.07,.07,.07,glow(0xd9b24a),-.24,.05,-.13,g,false); box(.2,.005,.3,L(0x2f3550),.16,.05,0,g,false); g.position.set(OL+x,1.04,z); g.rotation.y = ry; root.add(g); };
  openBook(-6.45,-6.7,.2,M.red); openBook(-5.62,-6.55,-.1,L(0x2f3550)); box(.34,.01,.46,M.linen,OL-4.8,1.02,-6.6,root,false).rotation.y = .3; box(.16,.012,.2,L(0xe8dcc0),OL-4.74,1.03,-6.52,root,false).rotation.y = .3;
  cyl(.05,.07,.12,M.iron,OL-6.72,1.08,-6.2,root,6); box(.02,.3,.02,M.linen,OL-6.72,1.21,-6.2,root,false).rotation.z = .4;
  if(window.MODEL_LIBLANTERN){ const lx = OL-4.55, lz = -6.98, ln = mdl(MODEL_LIBLANTERN, 1.7); ln.scale.setScalar(.56); ln.position.set(lx,1.02,lz); ln.material.emissive = new THREE.Color(0x3a2408);
    const core = new THREE.Mesh(new THREE.SphereGeometry(.05,8,6), glow(0xffe2a0)); core.position.set(lx,1.2,lz); core.scale.y = 1.7; root.add(core);
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; { const g = cv.getContext('2d'), gr = g.createRadialGradient(64,64,2,64,64,64); gr.addColorStop(0,'rgba(255,225,150,.9)'); gr.addColorStop(.3,'rgba(255,170,70,.4)'); gr.addColorStop(1,'rgba(255,120,30,0)'); g.fillStyle = gr; g.fillRect(0,0,128,128); }
    pl.lanGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv), transparent:true, depthWrite:false, blending:THREE.AdditiveBlending})); pl.lanGlow.position.set(lx,1.24,lz); root.add(pl.lanGlow); noHatch.push(pl.lanGlow);
    fire(lx,1.3,lz,20,0xffd9a0,.26); fires[fires.length-1].f.visible = false; }
  else { cyl(.04,.04,.3,M.linen,OL-4.3,1.16,-7,root,5); fire(OL-4.3,1.36,-7,16,0xffdcb0,.26); }
  box(.7,.9,.7,oak,OL-5.6,.45,-5.2); box(.7,1.1,.1,oak,OL-5.6,1.2,-4.86,root,false); collide(OL-5.95,-5.55,OL-5.25,-4.85);
  // the globe, east of the hearth
  { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const g = cv.getContext('2d'); g.fillStyle = '#d9cba6'; g.fillRect(0,0,1024,512); const P = (lo,la) => [(lo+180)/360*1024, (90-la)/180*512];
    g.strokeStyle = 'rgba(90,70,40,.35)'; g.lineWidth = 1; for(let lo=-180; lo<=180; lo+=30){ g.beginPath(); g.moveTo(...P(lo,85)); g.lineTo(...P(lo,-85)); g.stroke(); } for(let la=-60; la<=60; la+=30){ g.beginPath(); g.moveTo(...P(-180,la)); g.lineTo(...P(180,la)); g.stroke(); }
    const land = (pts, c) => { g.beginPath(); pts.forEach((p,i) => g[i ? 'lineTo' : 'moveTo'](...P(p[0],p[1]))); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 2; g.stroke(); };
    land([[-10,36],[-9,43],[-1,44],[-5,48],[2,51],[8,54],[12,56],[20,55],[28,60],[40,62],[40,47],[28,41],[23,37],[15,38],[12,44],[3,43],[0,38]],'#a8b488');
    land([[-17,21],[-6,35],[10,37],[32,31],[43,11],[51,11],[40,-15],[32,-28],[20,-34],[12,-17],[9,4],[-8,5],[-17,14]],'#c9a868');
    land([[40,62],[60,68],[100,72],[140,68],[140,50],[122,38],[120,22],[105,10],[98,8],[92,21],[80,8],[72,20],[60,25],[48,30],[36,36],[28,41],[40,47]],'#c48a6a');
    land([[-78,48],[-60,50],[-55,46],[-66,40],[-78,26],[-82,10],[-62,10],[-35,-6],[-40,-22],[-58,-36],[-70,-50],[-74,-20],[-80,-4],[-84,8],[-92,16],[-96,26],[-86,30]],'#9aa8a0');
    g.fillStyle = '#2a1c12'; g.font = 'italic 22px Georgia,serif'; g.textAlign = 'center'; for(const [t,lo,la] of [['EVROPA',18,50],['AFRICA',18,8],['ASIA',90,45],['AMERICA',-60,-14],['OCEANVS OCCIDENTALIS',-38,30]]) g.fillText(t, ...P(lo,la));
    g.font = '13px Georgia,serif'; for(const [t,lo,la] of [['Colonia',7,51],['Valentia',-.4,39.5],['Walachia',25,44.5],['Hierusalem',35,31.8]]){ const q = P(lo,la); g.fillStyle = '#8f1a10'; g.beginPath(); g.arc(q[0],q[1],4,0,7); g.fill(); g.fillStyle = '#2a1c12'; g.fillText(t,q[0]+30,q[1]+16); }
    const gl = new THREE.Mesh(new THREE.SphereGeometry(.62,28,18), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); gl.position.set(OL+6,1.5,-6.6); gl.rotation.z = .41; root.add(gl); pl.globe = gl; pl.globeYaw = 0;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.68,.025,6,28), L(0xb8a060)); ring.position.copy(gl.position); ring.rotation.z = .41; root.add(ring); cyl(.04,.04,.8,L(0xb8a060),OL+6,.45,-6.6,root,6); cyl(.4,.46,.1,oak,OL+6,.05,-6.6,root,10); collide(OL+5.5,-7.1,OL+6.5,-6.1); }
  // the gallery of arms along the west wall
  const harness = (z, east) => { const g = new THREE.Group(), stl = east ? L(0x6a6a70) : L(0x9a9aa2); box(.7,.2,.7,oak,0,.1,0,g); cyl(.05,.05,1.6,oak,0,.9,0,g,6); box(.6,.75,.36,stl,0,1.25,0,g); box(.5,.3,.3,stl,0,.75,0,g,false);
    for(const sx of [-1,1]){ box(.17,.7,.17,stl,sx*.4,1.2,0,g,false); box(.2,.8,.2,stl,sx*.16,.42,0,g,false); const pa = new THREE.Mesh(new THREE.SphereGeometry(.14,8,6), stl); pa.position.set(sx*.38,1.6,0); g.add(pa); }
    if(east){ const hm = new THREE.Mesh(new THREE.ConeGeometry(.2,.46,10), stl); hm.position.set(0,1.98,0); g.add(hm); box(.03,.26,.03,stl,0,1.74,.2,g,false); box(.4,.3,.03,stl,0,1.62,-.16,g,false); for(let i=0;i<5;i++) box(.6,.02,.37,L(0x3a3a40),0,.95+i*.14,0,g,false); }
    else { const hm = new THREE.Mesh(new THREE.SphereGeometry(.2,10,8), stl); hm.position.set(0,1.86,0); g.add(hm); box(.3,.05,.06,M.dark,0,1.86,.19,g,false); }
    g.position.set(OL-11.7,0,z); g.rotation.y = Math.PI/2; root.add(g); collide(OL-12.1,z-.4,OL-11.3,z+.4); return g; };
  harness(-7.6,false); harness(-5.6,false); harness(-3.4,true);
  { const sab = new THREE.Group(); for(let i=0;i<7;i++){ const b = box(.05,.02,.16,L(0xd8d4c8),0,0,-.5+i*.15,sab,false); b.position.y = Math.pow((i-3)/3,2)*.09; b.rotation.x = (i-3)*-.06; } box(.2,.03,.04,L(0xb8a060),0,.09,-.58,sab,false); box(.04,.04,.16,M.dark,0,.1,-.68,sab,false); sab.position.set(OL-12.8,2.5,-2.2); sab.rotation.set(0,0,Math.PI/2); root.add(sab);
    cyl(.03,.03,.7,M.wood,OL-12.82,2.5,-4.5,root,6).rotation.x = Math.PI/2; const mh = new THREE.Mesh(new THREE.SphereGeometry(.09,6,5), M.iron); mh.position.set(OL-12.82,2.5,-4.1); root.add(mh); for(let i=0;i<6;i++){ const f = box(.02,.16,.1,M.iron,OL-12.82,2.5,-4.1,root,false); f.rotation.z = i*Math.PI/3; }
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#7d1a14'; g.beginPath(); g.moveTo(14,10); g.lineTo(114,10); g.lineTo(114,70); g.quadraticCurveTo(64,128,14,70); g.closePath(); g.fill(); g.strokeStyle = '#d6b85a'; g.lineWidth = 9; g.beginPath(); g.arc(64,56,30,.6,5.6); g.stroke(); g.fillStyle = '#d6b85a'; g.beginPath(); g.moveTo(86,34); g.lineTo(108,26); g.lineTo(96,48); g.fill(); g.lineWidth = 5; g.beginPath(); g.arc(78,74,10,0,7); g.stroke(); g.fillStyle = '#f1ead2'; g.fillRect(60,40,8,30); g.fillRect(50,50,28,8);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(.9,.9), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv), transparent:true})); sh.rotation.y = Math.PI/2; sh.position.set(OL-12.86,2.5,-3.4); root.add(sh); noHatch.push(sh); }
  // the cabinet in the south-west pocket: the pamphlet, and Til's own account
  box(1.8,1,.7,oak,OL-6.5,.5,9); box(1.8,.06,.7,L(0x8fb4d8),OL-6.5,1.03,9,root,false); box(.3,.02,.4,M.linen,OL-6.9,1.07,9,root,false); { const wc = picSheet('dracole.jpg', .28, .44, root); wc.rotation.x = -Math.PI/2; wc.position.set(OL-6.9,1.085,9); } box(.5,.03,.36,L(0xe8dcc0),OL-6.1,1.07,9,root,false).rotation.y = .2; collide(OL-7.4,8.6,OL-5.6,9.4);
  cyl(.035,.035,.24,M.linen,OL-5.5,.12,8.4,root,5); fire(OL-5.5,.3,8.4,14,0xffdcb0,.24);
  // the dead end: a glass under a nailed sheet
  box(1.1,2.3,.14,oak,OL+5.2,1.15,3.4); box(1.2,2.36,.06,M.linen,OL+5.2,1.18,3.5,root,false); for(const [dx,dy] of [[-.5,1],[.5,1],[-.5,2.2],[.5,2.2]]) box(.04,.04,.04,M.iron,OL+5.2+dx,dy,3.55,root,false); collide(OL+4.6,3.2,OL+5.8,3.7);
  // the red spine, and the alcove behind the last case on the north wall
  box(.09,.36,.06,glow(0xc8452e),OL+10.2,1.2,-9.86,root,false);
  pl.alc = new THREE.Group(); root.add(pl.alc);
  { const pt = picSheet('vlad-portrait.jpg', .96, 1.28, pl.alc); pt.position.set(OL+10.2,2.95,-9.8); box(1.08,1.4,.04,L(0xb8a060),OL+10.2,2.95,-9.83,pl.alc,false);
    const dr = new THREE.Mesh(new THREE.TorusGeometry(.09,.022,6,14,5.2), L(0xd8d8d0)); dr.position.set(OL+10.2,2.07,-9.82); pl.alc.add(dr);
    pl.alcL = new THREE.PointLight(0xffd8a8, 0, 0, 2); pl.alcL.position.set(OL+10.2,2.9,-8.7); pl.alc.add(pl.alcL);
    // a false front of book-spines on a hinge, shut over the picture until the red book is pulled
    const t = spine.clone(); t.needsUpdate = true; t.repeat.set(1.18/3.2, 1.78/1.5); t.offset.set(.31,.2);
    pl.door = new THREE.Group(); pl.door.position.set(OL+10.79,2.76,-9.74); const dm = new THREE.Mesh(new THREE.BoxGeometry(1.18,1.78,.07), new THREE.MeshLambertMaterial({map:t})); dm.position.set(-.59,0,0); dm.castShadow = true; pl.door.add(dm); root.add(pl.door); }
  // an owl on the case-top, a ladder on a rail, dust sheets, webs
  pl.owl = crow(); pl.owl.g.scale.setScalar(1.3); pl.owl.g.position.set(OL-4,1.72,3.5); pl.owl.home = pl.owl.g.position.clone(); pl.owl.fly = 0;
  if(window.MODEL_LADDER){ const ld = new THREE.Mesh(unpackModel(MODEL_LADDER, 1, 1.5, 0), new THREE.MeshLambertMaterial({vertexColors:true})); ld.scale.setScalar(4.3); ld.position.set(OL+11.9,0,-9.05); ld.rotation.x = -.17; ld.castShadow = true; root.add(ld); } else { for(const dx of [-.3,.3]) box(.07,4,.07,M.wood,OL+9+dx,2,-9.5,root,false).rotation.x = -.14; for(let i=0;i<8;i++) box(.6,.05,.07,M.wood,OL+9,.4+i*.45,-9.3-i*.06,root,false); }
  box(1.6,.9,1,M.linen,OL+10.6,.45,8.2); box(1,.7,.8,M.linen,OL-11.4,.35,5.4); collide(OL+9.8,7.7,OL+11.4,8.7); collide(OL-11.9,5,OL-10.9,5.8);
  web(OL-12.9,4,-9.6,1.6,Math.PI/2); web(OL+2.6,4.1,-9.85,1.3,0); web(OL-8,1.9,0,1.2,Math.PI/2,0,true); web(OL+4,1.9,3.5,1.2,Math.PI/2,0,true); web(OL+5.2,2.3,3.56,1,0,0,true); web(OL-11.7,2.1,-3.4,1,Math.PI/2,0,true);
});
lib.mark = door('oup', OU+2.2, -4.5, 'Go through the panel', 'olib', OL+10.2, 8.2, Math.PI/2, () => lib.found, 2.3); lib.mark.visible = false;
door('olib', OL+12, 8.4, 'Back through the panel', 'oup', OU+2.2, -3.6, 0, null, 2.2);
const ol = (x, z, r, label, act, on) => interactables.push({ place:'olib', pos:new THREE.Vector3(OL+x,0,z), r, on, label:() => label, act });
ol(0, -7.9, 2, 'Look at the hearth', () => say('library-01', [
  ['The hearth','A fire is burning, banked and fed. Somebody lays it every evening, for a man who has not come down in eleven years. Over it, on an oak shield, is a wolf\'s head, grey and enormous, with glass eyes. A brass plate: "Taken in the Ardennes, 1481. T.O."'],
  [AG,'His own trophy. He hunted wolves before he was one. And I have seen the rest of this animal, or the shape it left on a wall.']],
  () => lore('The Wolf','Taken in the Ardennes','The wolf\'s head over the library fire was Til\'s own kill, in 1481. The skin that hung over his brother\'s bed came off the same animal.',25)));
ol(0, -5.6, 1.4, 'Look at the chessboard', () => say('library-02', [['The board','A game left in the middle. White has a won game and has not played the move. The dust on the pieces is eleven years deep.']]));
ol(-11, -5.6, 2.2, 'Look at the harnesses', () => say('library-03', [
  ['The gallery of arms','Three harnesses on stands. Two are Nuremberg plate, plain and good. The third was never made in Germany: a shirt of mail with plates laced into it, a pointed helm with a sliding nose-bar, and on the wall beside it a curved sabre and a mace with a flanged head.'],
  [AG,'Hungarian work, or from further east. The arms of the Turkish march. What is a Cologne wool merchant doing with these?']]));
ol(-11.4, -3.2, 1.6, 'Look at the painted shield', () => say('library-04', [
  ['The shield','Red, with a golden dragon curled into a ring, its tail wound round its own neck and a cross laid along its back.'],
  [AG,'The Society of the Dragon. The Emperor Sigismund\'s order, sworn against the Turk. A man who wore that badge was called Dracul, the Dragon, and his sons after him.']],
  () => lore('The Dragon','The Society of the Dragon','A shield in Til\'s library bears the badge of the Emperor Sigismund\'s order, founded against the Turk: a dragon curled in a ring with a cross on its back.',30)));
ol(-6.9, 8.2, 1.6, 'Read the pamphlet in the cabinet', () => say('library-05', [
  ['The pamphlet','A thin quarto, much handled. On its cover a lord sits at dinner in a forest of impaled bodies, while a man at his feet chops the dead into a cauldron. "Here begins a very cruel and frightening story of the wild tyrant Dracole Wayda." Strasbourg, 1500.','dracole'],
  [AG,'I had this read to me as a boy, to make me behave. He boiled beggars and nailed men\'s hats to their heads. Every child in Germany knows it.']],
  () => { lib.pam = true; lore('The Dragon','Dracole Wayda','The pamphlet every German child knows: the voivode of Wallachia dining among the impaled. First printed at Nuremberg in 1488 and many times since.',25); }));
ol(-6.1, 8.2, 1.6, 'Read the pages lying beside it', () => { if(!lib.pam) return toast('Read the pamphlet first. These pages are somebody\'s answer to it.', 2600); say('library-06', [
  ['Til\'s hand','"I was at Buda in the year seventy-five with my uncle\'s wool, and I saw him. A man of middle height and very broad, with a great moustache. Twelve years the King\'s prisoner, and kept like a guest."'],
  ['Til\'s hand','"They call him Dracula, which is no more than son of Dracul, his father having worn the Emperor\'s Dragon. He was the Turk\'s hostage as a boy. In the year sixty-two he rode into the Sultan\'s own camp by night to kill him in his tent, and all but did it."'],
  ['Til\'s hand','"The pamphlets are the work of the Saxon merchants he taxed and killed, and of the King\'s own court, which needed a reason for having arrested the one prince who fought. I do not say he was a good man. I say he was a man."'],
  [AG,'So. The same person: a monster in Nuremberg and a captain in Buda, and the difference is who paid the printer.'],
  [AG,'Til knew how a monster is made twenty years before his brother made one of him.']],
  () => { lib.tilv = true; lore('The Dragon','A Man, Says Til','Til Overstolz saw Vlad of Wallachia at Buda in 1475. Dracula means only son of Dracul. He was a hostage of the Turks, raided the Sultan\'s camp by night in 1462, and was twelve years a prisoner of the King of Hungary. The pamphlets were his enemies\' work.',70); }); });
const GL = [['Colonia','A dot on the Rhine no bigger than a flea, and the whole of tonight inside it.',7],['Valentia', () => bath >= 9 ? 'The name on the next tablet. On the globe it is a hand\'s breadth from Cologne.' : 'Where the company marches. On the globe it is a hand\'s breadth away.', -1],
  ['Walachia','Beyond Hungary, where the Danube bends. The mapmaker has written it smaller than Cologne.',25],['Hierusalem','No longer at the centre. On a ball, nothing is.',35],
  ['America','A long thin land with nothing behind it, and one new word across it. Named this spring, at Saint-Dié, for a Florentine clerk.',-60]];
const GLAND = [[[[-10,36],[-9,43],[-1,44],[-5,48],[2,51],[8,54],[12,56],[20,55],[28,60],[40,62],[40,47],[28,41],[23,37],[15,38],[12,44],[3,43],[0,38]],'#a8b488'],
  [[[-17,21],[-6,35],[10,37],[32,31],[43,11],[51,11],[40,-15],[32,-28],[20,-34],[12,-17],[9,4],[-8,5],[-17,14]],'#c9a868'],
  [[[40,62],[60,68],[100,72],[140,68],[140,50],[122,38],[120,22],[105,10],[98,8],[92,21],[80,8],[72,20],[60,25],[48,30],[36,36],[28,41],[40,47]],'#c48a6a'],
  [[[-78,48],[-60,50],[-55,46],[-66,40],[-78,26],[-82,10],[-62,10],[-35,-6],[-40,-22],[-58,-36],[-70,-50],[-74,-20],[-80,-4],[-84,8],[-92,16],[-96,26],[-86,30]],'#9aa8a0']];
const GPIN = [[7,51],[-.4,39.5],[25,44.5],[35,31.8],[-60,-14]], GNAME = [['EVROPA',18,50],['AFRICA',18,8],['ASIA',90,45],['OCEANVS OCCIDENTALIS',-38,30]];
const globe = { open:false, l0:-40, p0:20, vl:0, found:[0,0,0,0,0], sel:-1, hover:-1, drag:null };
(() => { const el = document.createElement('div'); el.id = 'globeUI'; el.innerHTML = '<div id="globeW"><canvas id="globeC" width="560" height="560"></canvas><div id="globeP"><div id="globeK">The globe</div><h2 id="globeT"></h2><p id="globeX"></p><p id="globeA"></p><div id="globeL"></div><div id="globeH">Drag to turn it &middot; touch a red mark &middot; E to step back</div></div></div>'; document.body.appendChild(el);
  const st = document.createElement('style'); st.textContent = '#globeUI{position:fixed;inset:0;display:none;z-index:38;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(20,12,4,.8),rgba(0,0,0,.95));font-family:Georgia,serif;color:#e8dcc0}#globeUI.on{display:flex}#globeW{display:flex;gap:28px;align-items:center;max-width:96vw;flex-wrap:wrap;justify-content:center}#globeC{width:min(560px,82vmin);height:min(560px,82vmin);cursor:grab;touch-action:none}#globeC.grab{cursor:grabbing}#globeP{width:min(340px,90vw);min-height:300px}#globeK{font-size:12px;letter-spacing:.3em;text-transform:uppercase;opacity:.6}#globeT{font-size:30px;margin:6px 0 10px;font-weight:normal;min-height:36px}#globeX{font-size:16px;line-height:1.5;min-height:96px;margin:0}#globeA{font-size:16px;line-height:1.5;font-style:italic;margin:10px 0 0;min-height:24px}#globeL{margin-top:16px;font-size:14px;line-height:1.9;opacity:.85}#globeL span{display:inline-block;margin-right:14px;cursor:pointer}#globeL span.no{opacity:.35;cursor:default}#globeH{margin-top:16px;font-size:12px;font-style:italic;opacity:.55}'; document.head.appendChild(st);
  const cv = el.querySelector('#globeC'), g = cv.getContext('2d'), R = 250, C = 280, D = Math.PI/180;
  const proj = (lo, la) => { const dl = (lo-globe.l0)*D, p = la*D, p0 = globe.p0*D, cc = Math.sin(p0)*Math.sin(p) + Math.cos(p0)*Math.cos(p)*Math.cos(dl); let x = Math.cos(p)*Math.sin(dl), y = Math.cos(p0)*Math.sin(p) - Math.sin(p0)*Math.cos(p)*Math.cos(dl);
    if(cc < 0){ const m = Math.hypot(x,y) || 1; x /= m; y /= m; } return [C + x*R, C - y*R, cc]; };
  const path = (pts, close) => { g.beginPath(); let n = 0; for(let i=0;i<pts.length - (close ? 0 : 1);i++){ const a = pts[i], b = pts[(i+1)%pts.length], steps = Math.max(2, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1])/4)); for(let k=0;k<steps;k++){ const q = proj(a[0]+(b[0]-a[0])*k/steps, a[1]+(b[1]-a[1])*k/steps); g[n++ ? 'lineTo' : 'moveTo'](q[0], q[1]); } } if(close) g.closePath(); };
  globe.draw = () => { g.clearRect(0,0,560,560); g.save(); g.beginPath(); g.arc(C,C,R,0,7); g.fillStyle = '#d9cba6'; g.fill(); g.clip();
    g.strokeStyle = 'rgba(90,70,40,.3)'; g.lineWidth = 1; for(let lo=-180; lo<180; lo+=30){ g.beginPath(); let n = 0; for(let la=-84; la<=84; la+=6){ const q = proj(lo,la); if(q[2] > 0) g[n++ ? 'lineTo' : 'moveTo'](q[0],q[1]); else n = 0; } g.stroke(); }
    for(let la=-60; la<=60; la+=30){ g.beginPath(); let n = 0; for(let lo=-180; lo<=180; lo+=6){ const q = proj(lo,la); if(q[2] > 0) g[n++ ? 'lineTo' : 'moveTo'](q[0],q[1]); else n = 0; } g.stroke(); }
    for(const [pts, c] of GLAND){ const vis = pts.some(q => proj(q[0],q[1])[2] > 0); if(!vis) continue; path(pts, true); g.fillStyle = c; g.fill(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = '#2a1c12'; g.textAlign = 'center'; g.font = 'italic 19px Georgia,serif'; for(const [t,lo,la] of GNAME){ const q = proj(lo,la); if(q[2] > .25){ g.globalAlpha = Math.min(1,(q[2]-.25)*3); g.fillText(t,q[0],q[1]); } } g.globalAlpha = 1;
    GPIN.forEach((pn, i) => { const q = proj(pn[0],pn[1]); if(q[2] < .12) return; const hot = i === globe.hover || i === globe.sel; g.beginPath(); g.arc(q[0],q[1],hot ? 8 : 5.5,0,7); g.fillStyle = globe.found[i] ? '#8f1a10' : '#c8452e'; g.fill(); g.strokeStyle = '#2a1c12'; g.lineWidth = 1.5; g.stroke();
      if(!globe.found[i]){ g.beginPath(); g.arc(q[0],q[1],11 + Math.sin(performance.now()/300 + i)*2.5,0,7); g.strokeStyle = 'rgba(200,69,46,.55)'; g.stroke(); } else { g.font = (i === 4 ? 'italic 19px' : '14px') + ' Georgia,serif'; g.fillStyle = '#2a1c12'; g.textAlign = 'left'; g.fillText(GL[i][0], q[0]+11, q[1]+5); g.textAlign = 'center'; } });
    const sh = g.createRadialGradient(C-90,C-110,30,C,C,R); sh.addColorStop(0,'rgba(255,250,230,.25)'); sh.addColorStop(.6,'rgba(0,0,0,0)'); sh.addColorStop(1,'rgba(30,15,0,.55)'); g.fillStyle = sh; g.fillRect(0,0,560,560); g.restore();
    g.beginPath(); g.arc(C,C,R+7,0,7); g.strokeStyle = '#b8a060'; g.lineWidth = 7; g.stroke(); g.beginPath(); g.arc(C,C,R+11,0,7); g.strokeStyle = '#5a4a28'; g.lineWidth = 1.5; g.stroke(); for(let a=0;a<360;a+=10){ const r0 = R+4, r1 = R+10; g.beginPath(); g.moveTo(C+Math.cos(a*D)*r0, C+Math.sin(a*D)*r0); g.lineTo(C+Math.cos(a*D)*r1, C+Math.sin(a*D)*r1); g.strokeStyle = '#5a4a28'; g.lineWidth = 1; g.stroke(); } };
  const panel = () => { const i = globe.sel, n = globe.found.filter(Boolean).length; $('globeT').textContent = i < 0 ? '' : GL[i][0]; $('globeX').textContent = i < 0 ? 'A ball of pasteboard the size of a man\'s head, on a brass meridian, covered in printed paper gores with the ink still sharp.' : (typeof GL[i][1] === 'function' ? GL[i][1]() : GL[i][1]);
    $('globeA').textContent = i === 4 ? 'Agrippa: "If a printer can christen a continent, what can he not do?"' : ''; $('globeL').innerHTML = GL.map((s, k) => globe.found[k] ? '<span data-i="'+k+'">'+s[0]+'</span>' : '<span class="no">&middot; &middot; &middot;</span>').join('') + '<br><i>' + n + ' of 5 places found</i>'; };
  const pick = (ex, ey) => { const r = cv.getBoundingClientRect(), x = (ex-r.left)*560/r.width, y = (ey-r.top)*560/r.height; let best = -1, bd = 22; GPIN.forEach((pn, i) => { const q = proj(pn[0],pn[1]); if(q[2] < .12) return; const d = Math.hypot(q[0]-x, q[1]-y); if(d < bd){ bd = d; best = i; } }); return best; };
  globe.choose = i => { globe.sel = i; if(!globe.found[i]){ globe.found[i] = 1; gainXp(8); if(i === 4) lore('Letters','America','Til\'s globe is covered in gores printed this year at Saint-Dié, and gives the new lands in the west a name: America.',30);
      if(globe.found.every(Boolean)) setTimeout(() => toast('Five places, and the whole world between them. The globe has no more marks on it.', 3600), 600); } globe.tl = GPIN[i][0]; globe.tp = Math.max(-50, Math.min(50, GPIN[i][1]*.6)); panel(); };
  cv.addEventListener('pointerdown', e => { globe.drag = { x:e.clientX, y:e.clientY, m:0 }; globe.tl = undefined; cv.setPointerCapture(e.pointerId); cv.classList.add('grab'); });
  cv.addEventListener('pointermove', e => { const d = globe.drag; if(!d){ globe.hover = pick(e.clientX, e.clientY); cv.style.cursor = globe.hover >= 0 ? 'pointer' : ''; return; } const dx = e.clientX-d.x, dy = e.clientY-d.y; d.m += Math.abs(dx)+Math.abs(dy); d.x = e.clientX; d.y = e.clientY; globe.l0 -= dx*.32; globe.p0 = Math.max(-60, Math.min(60, globe.p0 + dy*.32)); globe.vl = -dx*.32; });
  const up = e => { const d = globe.drag; globe.drag = null; cv.classList.remove('grab'); if(d && d.m < 6){ globe.vl = 0; const i = pick(e.clientX, e.clientY); if(i >= 0) globe.choose(i); } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { globe.drag = null; });
  $('globeL').addEventListener('click', e => { const i = e.target.dataset && e.target.dataset.i; if(i !== undefined) globe.choose(+i); });
  el.addEventListener('click', e => { if(e.target === el) globe.close(); });
  globe.show = () => { globe.open = true; modal = true; if(document.pointerLockElement) document.exitPointerLock(); el.classList.add('on'); globe.sel = -1; panel(); const loop = () => { if(!globe.open) return; if(!globe.drag){ if(globe.tl !== undefined){ let d = ((globe.tl-globe.l0+540)%360)-180; globe.l0 += d*.09; globe.p0 += (globe.tp-globe.p0)*.09; if(Math.abs(d) < .3) globe.tl = undefined; } else { globe.l0 += globe.vl; globe.vl *= .95; } }
      if(globe.kd) globe.l0 += globe.kd*1.6; globe.draw(); places.olib.globeYaw = -globe.l0*D - Math.PI/2; places.olib.globe.rotation.y = places.olib.globeYaw; requestAnimationFrame(loop); }; loop(); };
  globe.close = () => { globe.open = false; globe.kd = 0; modal = false; el.classList.remove('on'); };
  window.addEventListener('keydown', e => { if(!globe.open) return; e.stopImmediatePropagation(); e.preventDefault(); if(e.code === 'Escape' || e.code === 'KeyE') globe.close(); else if(e.code === 'ArrowLeft' || e.code === 'KeyA') globe.kd = -1; else if(e.code === 'ArrowRight' || e.code === 'KeyD') globe.kd = 1; }, true);
  window.addEventListener('keyup', e => { if(globe.open) globe.kd = 0; }, true);
})();
ol(6, -5.6, 1.7, 'Turn the globe', () => globe.show());
const readMs = () => { lib.ms++; if(lib.ms === 3) toast('Under the desk-top, a drawer with no handle.', 3000); };
ol(-6.6, -5.6, 1.3, 'Read the bestiary', () => say('library-07', [
  ['The bestiary','Open at the wolf. In a gold initial a grey wolf carries off a lamb. "The wolf, if it sees a man first, takes away his voice." In the margin, in a small clear hand: "And if the man sees the wolf first? T."']], () => { if(!lib.m1){ lib.m1 = true; readMs(); } }));
ol(-5.6, -5.5, 1.1, 'Read the Ovid', () => say('library-08', [
  ['The Ovid','A French hand, the capitals in blue and red. King Lycaon serves the god a dish of human flesh and is made a wolf: the same grey hair, the same violence in the face. In the margin: "The poet says the gods do it. The preacher says the Devil cannot. The physician says black bile. Who is right? T."']], () => { if(!lib.m2){ lib.m2 = true; readMs(); } }));
ol(-4.7, -5.6, 1.2, 'Read the sheet from Strasbourg', () => say('library-09', [
  ['The sheet','A letter from Strasbourg in a clerk\'s quick hand, with a slip pinned to it: the cathedral preacher\'s heads for a sermon. Seven causes why wolves do harm, and eat children and people.','wolfnotes'],
  [AG,'Hunger, savageness, old age, experience, madness, the Devil, God. He has put a mark against the fifth.'],
  [AG,'He examined himself and chose madness. That is the most reasonable thing anybody in this house has done.']],
  () => { if(!lib.m3){ lib.m3 = true; readMs(); lore('The Wolf','Seven Causes','The Strasbourg preacher\'s seven causes why wolves kill: hunger, savageness, old age, experience, madness, the Devil, God. Til marked the fifth against himself.',40); } }));
ol(-5.6, -5.9, 1.5, 'Press the carved wolf\'s eye under the desk', () => say('library-10', [
  ['Til\'s day-book','"1496, after Martinmas. The fever again. My brother brings the draught himself now and will not let the apothecary\'s boy near me. I dream of the forest. I have begun to feel it under the skin."'],
  ['Til\'s day-book','It is the last entry. The rest of the book is blank.'],
  [AG,'His brother brought the draught himself. I cannot prove anything by that, not after eleven years. But I know a poisoner\'s kindness when I read it.']],
  () => { lib.day = true; lore('The Wolf','The Last Entry','Til\'s day-book ends in 1496: the fever, the forest in his dreams, and his brother bringing the draught with his own hands.',50); }), () => lib.ms >= 3 && !lib.day);
ol(5.2, 4.4, 1.5, 'Look at the covered glass', () => say('library-11', [['The glass','A tall mirror under a linen sheet. Somebody has nailed the sheet to the frame, with a great many more nails than it needed.'],[AG,'He did not want to meet what was looking back.']]));
ol(10.2, -8.6, 1.5, 'Pull the one red book', () => { lib.alc = true; lib.door = .001; cineStart(OL+10.2, -9.2, 5.2); cine.pitch = .5; cine.shake = .2; }, () => !lib.alc);
function faceScene(){ say('library-12', [
  ['The alcove','The case swings a hand\'s breadth and stops. Behind it, a portrait: a man in a tall red cap banded with gold and pinned with a star of pearls, hair to his shoulders, a long nose, a great moustache, eyes looking off to one side. The painter has set him under a Gothic arch, and in the corners two crowned skeletons hold back the curtain. No name. Under it on a nail hangs a dragon in tarnished silver.','vladface'],
  [AG,'So that is his face. He looks like a man doing sums.'],
  [AG,'I will leave the dragon on its nail. It is Til\'s, and Til is still alive.']],
  () => { cineEnd(); lore('The Dragon','The Face','Behind a case in Til\'s library: a portrait of the voivode in a red hat sewn with pearls, and a silver dragon of the Order. Left where it hangs.',40); }); }

ol(10.2, -8.6, 1.5, 'Stand before the portrait a while', () => say('library-13', [
  [AG,'My nurse had a story about you for every winter. You dined among the dying. You walked the Kronstadt road at night with your head under your arm. If I left the shutter open, you would come in and count my fingers.','vladface'],
  [AG,'They say you fell in a winter fight near Bucharest thirty years ago, and that the Turks sent your head to the Sultan in a jar of honey. They say. I have never met a man who saw the body.'],
  [AG,'A head in a jar is very good proof that somebody died. It is rather worse proof of who.'],
  [AG,'Thirty years. He would be nearer eighty than seventy. Old men exist.'],
  [AG,'Stop it, Heinrich. You came in here laughing at a wolf-man, and you are going out afraid of a dead Wallachian.'],
  [AG,'Still. If I ever come home a proper knight, with the right to open my mouth at court, I will ask the Emperor Maximilian himself. His father wore the crown through all of it, and emperors keep letters. Somebody in that chancery knows what became of the most ghoulish hero in Christendom.'],
  [AG,'And if the Emperor changes the subject, that will be an answer too.']],
  () => { lib.vow = true; lore('The Dragon','A Question for the Emperor','Nobody Agrippa has met saw the voivode\'s body. If he is ever a knight, he means to ask the Emperor Maximilian what the chancery knows.',45); }), () => lib.alc && !lib.vow);
/* ---------- Son of the Dragon, stage 1: the frame (letter, weariness, the voice, waking) ---------- */
