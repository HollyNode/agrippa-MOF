/* ================= Level 2, Act I: under the wall, the first visual pass (after Matt's mock-up, docs/Visual/Level-1/Level-2/OutsideQuarry-Mockup-1st-Person.png) =================
   Nothing a man can walk into has moved: the bounds, the colliders, the ditch, the outflow, the sentries and their lamps are 795's and 799b's, untouched.
   The space was built and then mirrored (795, section 6), so here the wall stands to the south (+z), the path runs at about z = -2.6, and the open country is north (-z).
     the wall      its great base blocks and its coursed masonry painted as stone; run on east and west past the ends of the strip, to the vanishing point
     torches       four iron cressets on the wall face. One burns, near the east end; three are out. They are dressing: a sentry sees by his own lamp, as before
     the ground    earth and dry grass in place of the flat colour; the goat path a rutted dirt road; grass at the wall foot, ivy on the wall, stones
     the scrub     each bush a clump of leaf in place of a ball, on the same spot with the same collider
     the country   north of the path the ground rises into forest (first person only): the ten pines are now full trees (no longer drawn overhead, where they stood between the camera and the path), with some hundreds behind them,
                   and two very large old trees by the path, one near where he comes down, one half way along
     owls          three, each on a bough of a great tree or a tree top; now and then one flies to another perch
     the sky       the quarry's (799h): stars, a moon in the north-west that goes slowly on, two layers of cloud; the moonlight moved to come from the moon
   The overhead camera looks from the north, so the forest, the great trees and the owls are drawn in first person only; overhead shows the wall, ground, road, scrub and torches. */
build(places.fortWall, pl => { const X = VWX, W = FORT.w, K = FORT.q.kit, VS = FORT.vista, V3 = THREE.Vector3, L2 = LEVEL.key === 'valencia', R = VS.R, sm = VS.sm, fbm = VS.fbm, rr = (a, b) => a + R()*(b - a);
  const tex = (w, h, fn, rx=1, ry=1) => { const t = VS.paint(w, h, fn); t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }, lam = (map, o) => new THREE.MeshLambertMaterial(Object.assign({map}, o));
  const pathZ = x => -(2.6 + Math.sin(x*.21)*.9);
  // ---- the two ends of the strip (first person; Matt, 28 Dec: the wall must not seem to run on for ever). x is from the middle of the strip
  //      west: the ground climbs to a rocky hill across the wall's line, with a great tower at its foot standing forward of the wall; a bank comes down from the forest to face it, and the road passes between them and turns south behind the tower
  //      east: the corner tower is the corner. Past it the hill falls away south-east toward the sea, and the road goes down over the brow
  const TW = { x0:-78, x1:-66, z0:1, z1:11, h:19.6 }, BROW = 62;
  const lift = (x, z) => Math.max(22*sm(-88, -120, x), 7*sm(-60, -82, x)*sm(-5.5, -14, z)*sm(-200, -90, z)) - 34*sm(BROW - 2, 150, x)*sm(-60, -10, z);

  // ---- stone. A great block: one stone to a face, worn at its edges, stained and cracked. Masonry: courses of dressed blocks, twelve to the wall's height
  const megaT = (seed, c) => tex(256, 256, (g, S) => { let s = seed; const r = () => (s = (s*16807)%2147483647)/2147483647; g.fillStyle = `rgb(${c})`; g.fillRect(0, 0, S, S);
    for(let i=0;i<70;i++){ g.fillStyle = r() < .6 ? `rgba(60,48,34,${.04 + r()*.09})` : `rgba(255,244,214,${.04 + r()*.08})`; g.beginPath(); g.ellipse(r()*S, r()*S, 6 + r()*40, 4 + r()*22, r()*3, 0, 7); g.fill(); }
    for(let i=0;i<5;i++){ g.strokeStyle = `rgba(30,22,14,${.35 + r()*.3})`; g.lineWidth = 1 + r()*1.4; g.beginPath(); let x = r()*S, y = r()*S; g.moveTo(x, y); for(let k=0;k<6;k++){ x += (r()-.5)*40; y += 10 + r()*26; g.lineTo(x, y); } g.stroke(); }
    const e = g.createLinearGradient(0, 0, 0, S); e.addColorStop(0, 'rgba(255,246,220,.18)'); e.addColorStop(.12, 'rgba(0,0,0,0)'); e.addColorStop(.86, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(20,14,8,.5)'); g.fillStyle = e; g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(18,12,8,.85)'; g.lineWidth = 7; g.strokeRect(0, 0, S, S); });
  const masonT = (seed, c) => tex(1024, 640, (g, Wd, H) => { let s = seed; const r = () => (s = (s*16807)%2147483647)/2147483647, rows = 12, rh = H/rows; g.fillStyle = 'rgb(26,20,14)'; g.fillRect(0, 0, Wd, H);
    for(let j=0;j<rows;j++) for(let x = -r()*90; x < Wd;){ const w = 62 + r()*92, k = .82 + r()*.3; g.fillStyle = `rgb(${c.map(v => Math.round(v*k))})`; g.fillRect(x + 1.5, j*rh + 1.5, w - 3, rh - 3);
        g.fillStyle = 'rgba(255,244,214,.12)'; g.fillRect(x + 1.5, j*rh + 1.5, w - 3, 4); g.fillStyle = 'rgba(20,14,8,.22)'; g.fillRect(x + 1.5, (j+1)*rh - 7, w - 3, 5.5);
        if(r() < .3){ g.fillStyle = `rgba(40,34,22,${.1 + r()*.14})`; g.beginPath(); g.ellipse(x + w/2, j*rh + rh/2, w*.3, rh*.3, 0, 0, 7); g.fill(); } x += w; }
    for(let i=0;i<26;i++){ const x = r()*Wd, y0 = r()*H*.5; g.fillStyle = `rgba(24,20,14,${.05 + r()*.09})`; g.fillRect(x, y0, 8 + r()*30, H - y0); } });   // weather running down from the walk
  const megaM = [lam(megaT(3, '176,164,138')), lam(megaT(9, '160,148,124')), lam(megaT(21, '186,172,146'))], masonM = [lam(masonT(5, [150,138,116])), lam(masonT(8, [132,122,104]))], topM = L(0x6a645a);
  // ---- earth: dry ground with grass in it and small stones; the road, two ruts and a grown middle
  const groundT = (rx, ry) => tex(512, 512, (g, S) => { let s = 41; const r = () => (s = (s*16807)%2147483647)/2147483647; g.fillStyle = 'rgb(104,90,64)'; g.fillRect(0, 0, S, S);
    for(let i=0;i<260;i++){ g.fillStyle = r() < .5 ? `rgba(60,66,38,${.1 + r()*.2})` : `rgba(150,128,92,${.08 + r()*.14})`; g.beginPath(); g.ellipse(r()*S, r()*S, 8 + r()*46, 6 + r()*26, r()*3, 0, 7); g.fill(); }
    for(let i=0;i<1500;i++){ const x = r()*S, y = r()*S; g.strokeStyle = r() < .6 ? `rgba(70,80,44,${.35 + r()*.4})` : `rgba(170,150,96,${.3 + r()*.4})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r()-.5)*5, y - 3 - r()*7); g.stroke(); }
    for(let i=0;i<120;i++){ g.fillStyle = `rgba(${150 + r()*50|0},${140 + r()*40|0},${116 + r()*30|0},.8)`; g.beginPath(); g.ellipse(r()*S, r()*S, 1.5 + r()*4, 1 + r()*3, r()*3, 0, 7); g.fill(); } }, rx, ry);
  const roadT = tex(512, 128, (g, S, H) => { let s = 7; const r = () => (s = (s*16807)%2147483647)/2147483647; g.fillStyle = 'rgb(138,118,84)'; g.fillRect(0, 0, S, H);
    for(let i=0;i<220;i++){ g.fillStyle = r() < .5 ? `rgba(90,74,50,${.08 + r()*.14})` : `rgba(186,164,122,${.08 + r()*.12})`; g.beginPath(); g.ellipse(r()*S, r()*H, 6 + r()*30, 2 + r()*7, 0, 0, 7); g.fill(); }
    for(const y of [34, 94]){ g.fillStyle = 'rgba(60,46,30,.42)'; g.fillRect(0, y - 9, S, 18); g.fillStyle = 'rgba(30,22,14,.3)'; g.fillRect(0, y - 3, S, 6); }
    for(let i=0;i<420;i++){ const x = r()*S, e = r() < .5, y = e ? (r() < .5 ? r()*12 : H - r()*12) : 56 + r()*16; g.strokeStyle = `rgba(74,84,46,${.4 + r()*.4})`; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r()-.5)*5, y - 4 - r()*6); g.stroke(); }
    for(let i=0;i<60;i++){ g.fillStyle = 'rgba(176,160,128,.8)'; g.beginPath(); g.ellipse(r()*S, r()*H, 1.5 + r()*3, 1 + r()*2, 0, 0, 7); g.fill(); } });
  roadT.wrapS = THREE.RepeatWrapping;

  // ---- what 795 built, taken in hand: stone painted, the flat ground painted, the zigzag path and the cone pines taken away, the ball scrub remade
  const col = o => o.material && o.material.color ? o.material.color.getHex() : -1, pines = [], balls = [];
  for(const o of root.children.slice()){ if(!o.isMesh) continue; const c = col(o), gt = o.geometry.type, z = o.position.z;
    if(gt === 'BoxGeometry' && z > 3.5 && (c === 0xa39a86 || c === 0x9a8f78)){ const m = megaM[(R()*3)|0]; o.material = [m, m, topM, topM, m, m]; }
    else if(gt === 'BoxGeometry' && z > 3.5 && (c === 0x6f6a60 || c === 0x5f5a52)){ const m = o.geometry.parameters.height > 3 ? masonM[c === 0x6f6a60 ? 0 : 1] : megaM[1]; o.material = [m, m, topM, topM, m, m]; }
    else if(gt === 'BoxGeometry' && c === 0x7a6c55 && o.geometry.parameters.height < .05) root.remove(o);
    else if(gt === 'PlaneGeometry' && c === 0x5c5040 && o.geometry.parameters.width > 200) root.remove(o);   // the flat country, remade below with its hill and its brow
    else if(gt === 'PlaneGeometry' && c === 0x5c5040){ const w = o.geometry.parameters.width; o.material = lam(groundT(w/5, o.geometry.parameters.height/5), { side:THREE.DoubleSide }); }   // both sides: the mirror turned these planes face down
    else if(gt === 'SphereGeometry' && c === 0x2e3424){ balls.push([o.position.x, o.position.z, o.geometry.parameters.radius]); root.remove(o); }
    else if(gt === 'ConeGeometry' && z < -8){ if(o.geometry.parameters.radius > 1.1) pines.push([o.position.x, z, o.geometry.parameters.radius/1.3]); root.remove(o); }
    else if(gt === 'CylinderGeometry' && z < -8 && c === 0x3a2c1e) root.remove(o); }

  // ---- the wall run on past both ends, and the road with it. Boxes to one mesh for each stone
  const boxes = (list, mat, hide) => { const P = [], N = [], U = []; for(const [w, h, d, x, y, z] of list){ const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); U.push(...g.attributes.uv.array); g.dispose(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; root.add(m); if(hide) pl.hide.push(m); return m; };
  { const mg = [[], [], []], ms = [[], []], ml = [];
    for(const [a, b] of [[-100, -35]]){   // west only, into the hill; in the east the corner tower ends it for(let x = a; x < b;){ const len = Math.min(b - x, rr(2.4, 4.8)), h = rr(2.6, 3.2), out = R()*.25; mg[(R()*3)|0].push([len - .08, h, 2.5 + out, X + x + len/2, h/2, 8.25 - out/2]); x += len; }
      for(let x = a, k = 0; x < b - .1; x += 10, k++) ms[k % 2].push([Math.min(10, b - x), 6.2, 2.3, X + x + Math.min(10, b - x)/2, 5.9, 8.35]);
      for(let x = a + .5; x < b - 1; x += 2) ml.push([1.1, 1, .4, X + x + .55, 9.5, 7.4]); }
    mg.forEach((l, k) => boxes(l, megaM[k], true)); ms.forEach((l, k) => boxes(l, masonM[k], true)); boxes(ml, megaM[1], true); }
  { const C = [], zc = pathZ(TW.x0) + 9; for(let z = 44; z > zc; z -= 2) C.push([TW.x0 - 9, z]); for(let k=0;k<=8;k++){ const t = (1 - k/8)*Math.PI/2; C.push([TW.x0 - 9*Math.sin(t), zc - 9*Math.cos(t)]); }
    for(let x = TW.x0 + 1; x <= BROW; x++) C.push([x, pathZ(x)]); for(let x = BROW + 1; x <= 132; x++) C.push([x, pathZ(x) + (x - BROW)*(x - BROW)*.01]);
    const P = [], U = [], I = []; let d = 0; C.forEach(([x, z], k) => { const a = C[Math.max(0, k - 1)], b = C[Math.min(C.length - 1, k + 1)], tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz), nx = -tz/l*1.25, nz = tx/l*1.25; if(k) d += Math.hypot(x - C[k-1][0], z - C[k-1][1]);
      P.push(X + x + nx, lift(x + nx, z + nz) + .022, z + nz, X + x - nx, lift(x - nx, z - nz) + .022, z - nz); U.push(d/4, 0, d/4, 1); if(k < C.length - 1){ const i = k*2; I.push(i, i+2, i+1, i+1, i+2, i+3); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); if(g.attributes.normal.getY(0) < 0){ g.setIndex(I.map((v, k) => I[k - k%3 + [0, 2, 1][k%3]])); g.computeVertexNormals(); }
    const m = new THREE.Mesh(g, lam(roadT)); m.receiveShadow = true; root.add(m); }
  // ---- the open ground south of the forest's edge, out to both ends: level under the strip, climbing in the west, falling in the east
  { const xs = [], zs = [-150, -100, -60, -40, -28, -18, -10, -4, 0, 4, 8, 14, 22, 34, 50, 80], P = [], U = [], I = []; for(let x = -230; x <= 230; x += 5) xs.push(x);
    for(const z of zs) for(const x of xs){ P.push(X + x, lift(x, z) - .04, z); U.push(x/5, z/5); }
    for(let j=0;j<zs.length-1;j++) for(let i=0;i<xs.length-1;i++){ const a = j*xs.length + i, b = a + xs.length; I.push(a, b, a+1, b, b+1, a+1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    const t = groundT(1, 1); t.wrapS = THREE.RepeatWrapping; const m = new THREE.Mesh(g, lam(t)); m.receiveShadow = true; root.add(m); }
  // ---- the west tower: twice the wall's height, on great blocks, forward of the wall as far as the road. One slit shows a light
  { const T = TW, w = T.x1 - T.x0, dp = T.z1 - T.z0, cx = X + (T.x0 + T.x1)/2, cz = (T.z0 + T.z1)/2, mg = [[], [], []], ms = [[], []], mer = [];
    for(let x = T.x0; x < T.x1 - .1;){ const len = Math.min(T.x1 - x, rr(2.6, 4)), h = rr(3, 3.6); mg[(R()*3)|0].push([len - .08, h, 1.6, X + x + len/2, h/2, T.z0 + .5]); x += len; }
    for(let z = T.z0 + 1.3; z < T.z1 - .1;){ const len = Math.min(T.z1 - z, rr(2.6, 4)), h = rr(3, 3.6); mg[(R()*3)|0].push([1.6, h, len - .08, X + T.x1 - .5, h/2, z + len/2]); z += len; }
    for(let k=0;k<3;k++) ms[0].push([w - .5, 5.6, dp - .5, cx, 2.8 + 2.8 + k*5.6, cz]);
    for(let x = T.x0 + .5; x < T.x1 - 1; x += 2.1) mer.push([1.2, 1.1, .45, X + x + .6, T.h + .55, T.z0 + .5]); for(let z = T.z0 + .5; z < T.z1 - 1; z += 2.1) mer.push([.45, 1.1, 1.2, X + T.x1 - .5, T.h + .55, z + .6]);
    mg.forEach((l, k) => boxes(l, megaM[k], true)); ms.forEach((l, k) => boxes(l, masonM[k], true)); boxes(mer, megaM[1], true); boxes([[w - .5, 3, dp - .5, cx, 1.5, cz]], L(0x2a2620), true);
    const sl = box(.05, 1, .24, glow(0xf0a850), X + T.x1 - .22, 14.2, cz - 1.5, root, false); pl.hide.push(sl); }

  // ---- torches on the wall: an iron cresset on a bracket. The one near the east end burns; the others are cold
  W.torches = [21, 6, -9, -24].map((x, k) => { const y = 5.3, z = 6.62, g = new THREE.Group(); g.position.set(X + x, y, z); root.add(g);
    box(.06, .06, .62, M.iron, 0, 0, .3, g, false); const st = box(.05, .05, .6, M.iron, 0, -.3, .36, g, false); st.rotation.x = .85; box(.06, .7, .04, M.iron, 0, -.2, .58, g, false);
    const bk = new THREE.Mesh(new THREE.CylinderGeometry(.24, .15, .36, 8, 1, true), new THREE.MeshLambertMaterial({color:0x26221e, side:THREE.DoubleSide})); bk.position.y = .22; g.add(bk); cyl(.15, .15, .04, M.iron, 0, .05, 0, g, 8);
    for(let i=0;i<3;i++){ const c = box(.09, .3, .09, M.dark, (i - 1)*.1, .32, (i % 2)*.08 - .04, g, false); c.rotation.z = (i - 1)*.3; }
    const lit = k === 0; let f = null; if(lit){ f = fire(X + x, y + .3, z, 16, 0xff9a50, .6); torchFlame(pl, X + x, y + .34, z, .42); box(.5, 1.5, .02, new THREE.MeshBasicMaterial({color:0x0a0806, transparent:true, opacity:.45, depthWrite:false}), 0, 1.4, .575, g, false); }
    return { x:X + x, g, lit, f }; });

  // ---- growth: scrub as clumps of leaf (same spots, same colliders); ivy up the wall; dry grass at the wall foot and along the road; stones
  { const sc = K.heap(K.greenM), ivy = K.heap(K.cypM), straw = K.heap(L(0x6e6642)), strawH = K.heap(L(0x6e6642), true), st = K.heap(K.rockM), stH = K.heap(K.rockM, true), blade = new THREE.ConeGeometry(.022, 1, 3);
    for(const [x, z, r] of balls){ const n = 4 + (r*4|0); for(let k=0;k<n;k++){ const a = R()*6.283, d = R()*r*.55; sc.add(K.leafG, x + Math.cos(a)*d, r*rr(.3, .75), z + Math.sin(a)*d, R()*3, R()*6, 0, r*rr(.5, .8), r*rr(.4, .62), r*rr(.5, .8)); } }
    for(const x of [27, 14, 1.5, -4, -17, -29]){ const top = rr(4.5, 7.5); for(let y = .3; y < top; y += .3){ const w = .9*(1 - y/top*.6); ivy.add(K.leafG, X + x + rr(-w, w) + Math.sin(y*1.3)*.4, y, 6.86 + (y > 3 ? .3 : 0), R()*3, R()*3, 0, rr(.2, .34), rr(.18, .3), .1); } }
    const tuft = (h, x, z, s) => { for(let k=0;k<7;k++){ const hh = rr(.22, .42)*s; h.add(blade, x + rr(-.12, .12)*s, hh*.48, z + rr(-.12, .12)*s, rr(-.3, .3), R()*6, rr(-.3, .3), s, hh, s); } };
    for(let k=0;k<150;k++){ const x = rr(-34, 34); tuft(straw, X + x, k % 3 ? rr(6.2, 6.8) : pathZ(x) + (R() < .5 ? -1 : 1)*rr(1.3, 1.9), rr(.8, 1.5)); }
    for(let k=0;k<260;k++){ const x = rr(-80, 80), z = -rr(7, 30); if(Math.abs(lift(x, z)) < .3) tuft(strawH, X + x, z, rr(.9, 1.8)); }
    for(let k=0;k<26;k++){ const x = rr(-34, 34), s = rr(.12, .3); st.add(K.stoneG, X + x, s*.3, k % 2 ? rr(6.1, 6.7) : pathZ(x) + (R() < .5 ? -1 : 1)*rr(1.4, 2.2), R()*3, R()*3, R()*3, s*1.3, s*.7, s); }
    for(let k=0;k<70;k++){ const x = rr(-90, 90), z = -rr(7.2, 40), s = rr(.2, .9); stH.add(K.stoneG, X + x, s*.25 + Math.max(0, -z - 28)*.055 + lift(x, z), z, R()*3, R()*3, R()*3, s*1.4, s*.7, s); }
    for(let k=0;k<150;k++){ const w = k < 115, x = w ? rr(-112, -62) : rr(BROW + 1, 84), z = w ? rr(-22, 36) : rr(-24, 2), h = lift(x, z), s = w ? rr(.5, 2.6) : rr(.3, 1.1); if(w ? h < .6 : h > -.2) continue;   // rock breaking out of the hill and the bank; stones on the brow
      if(w && x > TW.x0 - 2.5 && z > TW.z0 - 2) continue; stH.add(K.stoneG, X + x, h + s*.2, z, R()*3, R()*3, R()*3, s*1.5, s*rr(.6, 1), s*1.2); }
    sc.done(true); ivy.done(false); straw.done(false); strawH.done(false); st.done(true); stH.done(false); }

  // ---- the country to the north: the ground rising from the strip's edge, bright by the road and dark under the trees
  const land = (x, z) => { const d = Math.max(0, -z - 28);   // level as far as the forest a man can walk in goes (799k), rising behind it
    return d*.055 + (fbm(x/40 + 3, z/40 + 3, 0, 3) - .45)*Math.min(10, d*.13) + lift(x, z); };
  { const xs = [], zs = [-7, -16, -24, -28, -30, -33, -38, -46, -58, -75, -100, -130, -165, -205], P = [], U = [], C = [], I = []; for(let x = -230; x <= 230; x += 10) xs.push(x);
    for(const z of zs) for(const x of xs){ P.push(X + x, land(x, z), z); U.push(x/5, z/5); const c = 1 - .97*sm(-30, -62, z); C.push(c, c, c); }
    for(let j=0;j<zs.length-1;j++) for(let i=0;i<xs.length-1;i++){ const a = j*xs.length + i, b = a + xs.length; I.push(a, a+1, b, b, a+1, b+1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
    const m = new THREE.Mesh(g, lam(groundT(1, 1), { vertexColors:true })); m.material.map.wrapS = THREE.RepeatWrapping; m.receiveShadow = true; root.add(m); pl.hide.push(m); W.land = m; }

  // ---- trees. The ten that were pines, where they stood; the forest behind them; two great old trees by the path
  const perch = [];
  { const lv = K.heap(K.cypM, true), oak = K.heap(K.greenM, true), tk = K.heap(K.oakD, true), lvN = K.heap(K.cypM, true), oakN = K.heap(K.greenM, true), tkN = K.heap(K.oakD, true), farT = K.heap(VS.darkM, true), octG = new THREE.OctahedronGeometry(1, 0);
    const big = [[25, -10.2, 1], [-9, -11.6, 1.12]], clearOf = (x, z, d) => big.every(([bx, bz]) => Math.hypot(x - bx, z - bz) > d);
    for(const [x, z, s] of []){ const k = R() < .5 ? 1 : R() < .5 ? 0 : 2; if(!clearOf(x - X, z, 5)) continue; K.tree(k === 2 ? oak : lv, tk, k, x, land(x - X, z) - .1, z, s*1.25); if(k === 1) perch.push(new V3(x, land(x - X, z) + 6.3*s*1.25, z)); }
    let n = 0, nn = 0; for(let k=0; k<5000 && n<620; k++){ const x = rr(-225, 225), z = -28.5 - Math.pow(R(), 1.7)*172; if(!clearOf(x, z, 6.5)) continue; const near = z > -60 && Math.abs(x) < 75 && nn < 170, kind = R() < .3 ? 0 : R() < .6 ? 1 : 2, s = rr(1, 1.7)*(1 + -z/300), y = land(x, z) - .15;
      if(near) nn++; K.tree(near ? (kind === 2 ? oakN : lvN) : farT, near || z > -80 ? tkN : null, kind, X + x, y, z, s, !near, near ? undefined : octG); n++; if(near && kind === 1 && z > -44 && R() < .4) perch.push(new V3(X + x, y + 6.3*s, z)); }
    for(let k=0, m=0; k<900 && m<70; k++){ const w = k % 5 > 0, x = w ? rr(-138, -63) : rr(BROW + 2, 92), z = w ? rr(-28, 40) : rr(-27, -4), h = lift(x, z); if(w ? h < 1.5 : h > -.3) continue; if(w && x > TW.x0 - 3 && z > TW.z0 - 3) continue;
      const kind = R() < .4 ? 0 : R() < .7 ? 1 : 2; const far = x < -86; K.tree(kind === 2 ? oakN : lvN, tkN, kind, X + x, h - .2, z, rr(1, 1.7)*(far ? 1.25 : 1), far, far ? octG : undefined); m++; }   // the wood comes down over the west hill and its bank, and thins out on the eastern brow
    // a great tree: a leaning, thickening trunk of several lengths, roots spread at its foot, four or five boughs, each ending in a mass of leaf
    const limbG = new THREE.CylinderGeometry(.72, 1, 1, 8), up = new V3(0, 1, 0), q = new THREE.Quaternion(), e = new THREE.Euler(), bark = K.heap(K.oakD, true), crown = K.heap(K.greenM, true);
    const limb = (a, b, r) => { const d = b.clone().sub(a), l = d.length(); q.setFromUnitVectors(up, d.normalize()); e.setFromQuaternion(q); bark.add(limbG, (a.x + b.x)/2, (a.y + b.y)/2, (a.z + b.z)/2, e.x, e.y, e.z, r, l*1.06, r); };
    for(const [bx, bz, s] of big){ collide(X + bx - .95*s, bz - .95*s, X + bx + .95*s, bz + .95*s); const lean = R()*6.283, p = new V3(X + bx, -.3, bz), sp = [p.clone()]; let r = 1.25*s;
      for(let k=0;k<5;k++){ const nx = p.clone().add(new V3(Math.cos(lean + k*.5)*.5*s, 1.35*s, Math.sin(lean + k*.5)*.5*s)); limb(p, nx, r); p.copy(nx); sp.push(p.clone()); r *= .86; }
      for(let k=0;k<7;k++){ const a = k/7*6.283 + R()*.5, f = sp[0].clone().add(new V3(0, .5, 0)), t = f.clone().add(new V3(Math.cos(a)*rr(2, 3.2)*s, -.7, Math.sin(a)*rr(2, 3.2)*s)); limb(f, t, .42*s); }
      const nb = 5; for(let k=0;k<nb;k++){ const a = k/nb*6.283 + R()*.7 + (k === 0 ? 0 : 0), from = sp[3 + (k % 2)], len = rr(4.5, 7)*s, mid = from.clone().add(new V3(Math.cos(a)*len*.5, rr(1.4, 2.4)*s, Math.sin(a)*len*.5)), end = from.clone().add(new V3(Math.cos(a)*len, rr(2, 3.6)*s, Math.sin(a)*len));
        limb(from, mid, .5*s); limb(mid, end, .3*s); perch.push(mid.clone().add(new V3(0, .5*s + .2, 0)));
        for(let j=0;j<5;j++) crown.add(K.leafG, end.x + rr(-1.6, 1.6)*s, end.y + rr(-.3, 1.5)*s, end.z + rr(-1.6, 1.6)*s, R()*3, R()*6, 0, rr(1.7, 2.6)*s, rr(1.1, 1.6)*s, rr(1.7, 2.6)*s); }
      for(let j=0;j<6;j++) crown.add(K.leafG, p.x + rr(-2, 2)*s, p.y + rr(2, 4)*s, p.z + rr(-2, 2)*s, R()*3, R()*6, 0, rr(2, 2.8)*s, rr(1.3, 1.8)*s, rr(2, 2.8)*s); }
    lv.done(true); oak.done(true); tk.done(true); lvN.done(true); oakN.done(true); tkN.done(true); farT.done(false); bark.done(true); crown.done(true); }

  // ---- the sky: the quarry's, with the moon in the north-west over the trees, and the moonlight brought round to come from it. Far wooded hills go with the sky
  { const mAt = [-125, 85, -115], S = W.sky = VS.mkSky(pl, X, mAt, { seed:3.7, drift:[.09, -.03] }), ml = W.night.ml; ml.position.set(X - 30, 62, -28); ml.target.position.set(X, 0, 0);   // from the moon's quarter but steeper than the moon stands, or the forest's shadow would lie over the whole strip
    const band = (r, y0, h, rep, o) => { const t = VS.paint(2048, 256, (g, Wd, H) => VS.woods(g, Wd, H, o)); t.repeat.x = rep; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 72, 1, true), new THREE.MeshBasicMaterial({map:t, alphaTest:.5, side:THREE.BackSide})); m.position.y = y0 + h/2; S.sky.add(m); };
    band(248, -6, 44, 3, { seed:51, f:9, r:15, trees:230, base:'#05080b', lit:'#0d151d', ridge:(u, n) => .36 + n*.4 });
    band(252, -4, 70, 2, { seed:57, f:6, r:9, trees:170, base:'#0a0f17', lit:'#111a26', ridge:(u, n) => .3 + n*.55 });
    band(255, 0, 90, 1, { seed:63, f:7, base:'#111a29', ridge:(u, n) => .14 + n*.6 });
    // the sea, east and south-east under the far shore: dark water, paler toward the horizon, a few long glints
    { const t = VS.paint(1024, 128, (g, Wd, H) => { let q = 77; const r = () => (q = (q*16807)%2147483647)/2147483647, gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1a2638'); gr.addColorStop(.06, '#111b2c'); gr.addColorStop(.4, '#090f1a'); gr.addColorStop(1, '#05080e'); g.fillStyle = gr; g.fillRect(0, 0, Wd, H);
        for(let i=0;i<260;i++){ const y = Math.pow(r(), 1.6)*H; g.fillStyle = `rgba(120,150,190,${.05 + r()*.1})`; g.fillRect(r()*Wd, y, 8 + r()*50*(.3 + y/H), 1); } });
      const m = new THREE.Mesh(new THREE.CylinderGeometry(243, 243, 44, 32, 1, true, -Math.PI*.12, Math.PI*.88), new THREE.MeshBasicMaterial({map:t, side:THREE.BackSide})); m.position.y = 2 - 22; S.sky.add(m); } }

  // ---- owls. Each sits on a perch, turning its head; now and then it drops off, flies to another on slow wings, and settles
  { const brown = L(0x5c4a34), pale = L(0xc8b690), owls = W.owls = []; if(perch.length < 4) return;
    for(let k=0;k<3;k++){ const g = new THREE.Group(), body = new THREE.Mesh(K.leafG, brown), hd = new THREE.Group(), wings = []; body.scale.set(.2, .3, .2); body.position.y = .3; g.add(body);
      hd.position.y = .66; g.add(hd); const h = new THREE.Mesh(K.leafG, brown); h.scale.setScalar(.17); hd.add(h); const fc = new THREE.Mesh(new THREE.CircleGeometry(.13, 10), pale); fc.position.z = .15; hd.add(fc);
      for(const sx of [-1, 1]){ box(.035, .035, .02, M.dark, sx*.055, .02, .16, hd, false); box(.05, .11, .05, brown, sx*.09, .17, 0, hd, false); const w = new THREE.Group(); w.position.set(sx*.14, .42, 0); g.add(w); box(.62, .03, .3, brown, sx*.31, 0, 0, w, false); box(.5, .012, .24, pale, sx*.3, -.02, 0, w, false); wings.push(w); }
      g.scale.setScalar(1.5); g.rotation.order = 'YXZ'; root.add(g); pl.hide.push(g); g.traverse(o => { o.castShadow = false; });
      const o = { g, hd, wings, at:(k*5 + 1) % perch.length, to:-1, t:0, wait:5 + k*9 + R()*6, look:0, lookT:0 }; g.position.copy(perch[o.at]); g.rotation.y = R()*6.283; owls.push(o); }
    const A = new V3(), B = new V3(), C2 = new V3(), P0 = new V3(), P1 = new V3();
    if(L2) LV.tick.push((dt, time) => { if(place !== pl || view !== 'fp') return; W.sky.tick(dt, time);
      for(const o of owls){ if(o.to < 0){ o.wait -= dt; for(const [i, w] of o.wings.entries()) w.rotation.z += ((i ? -1 : 1)*1.35 - w.rotation.z)*Math.min(1, dt*6);   // folded
          o.lookT -= dt; if(o.lookT < 0){ o.lookT = 1.5 + Math.random()*4; o.look = (Math.random() - .5)*2.6; } o.hd.rotation.y += (o.look - o.hd.rotation.y)*Math.min(1, dt*5); o.g.rotation.x *= 1 - Math.min(1, dt*4);
          if(o.wait < 0){ let j; do { j = (Math.random()*perch.length)|0; } while(j === o.at || owls.some(q => q !== o && (q.at === j || q.to === j))); o.to = j; o.t = 0; o.len = perch[o.at].distanceTo(perch[j]); } continue; }
        A.copy(perch[o.at]); B.copy(perch[o.to]); C2.copy(A).add(B).multiplyScalar(.5); C2.y = Math.min(A.y, B.y) - 1.2 - o.len*.05; o.t += dt*7.5/Math.max(4, o.len); const t = Math.min(1, o.t), bz = (out, tt) => out.copy(A).multiplyScalar((1-tt)*(1-tt)).addScaledVector(C2, 2*(1-tt)*tt).addScaledVector(B, tt*tt);
        bz(P0, t); bz(P1, Math.min(1, t + .02)); o.g.position.copy(P0); if(t < .98){ o.g.rotation.y = Math.atan2(P1.x - P0.x, P1.z - P0.z); o.g.rotation.x = clamp(-(P1.y - P0.y)/Math.max(.01, Math.hypot(P1.x - P0.x, P1.z - P0.z)), -.6, .6) + .9; }
        const flap = t > .86 ? .5 + .5*Math.sin(time*13) : Math.sin(time*8.5)*(t > .35 && t < .7 ? .12 : .75); for(const [i, w] of o.wings.entries()) w.rotation.z = (i ? -1 : 1)*-flap; o.hd.rotation.y *= .9;
        if(o.t >= 1){ o.at = o.to; o.to = -1; o.wait = 9 + Math.random()*24; } } }); }
});
