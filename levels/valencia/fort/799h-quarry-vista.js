/* ================= Level 2, Act I: the quarry's country and its sky. First person only; the overhead camera draws none of it =================
   The quarry is a pit cut down into a hillside, so the land outside it stands at the height of its rim and rises away. From the nearest outward:
     the land        a skirt of ground from the back of the rim to 200 m, rolling, with a cutting where the road leaves by the south
     the forest      cypress, stone pine and holm oak on that ground (the trees of 799d), thick enough to close the country in
     the far woods   three painted bands past 220 m: a wooded ridge, higher hills behind it, and far hills that fall away toward the sea in the south-east
     the city        Matt's painting of the fort on its hill (game/fort-vista.png, made by tools/vista.py), on a curved card to the south-west, its foot in the woods, as a film's matte painting stands behind its set; torches burn on it
     the sky         stars that keep still and tremble, a moon that goes slowly down the west toward the fort, a little cloud drifting over it
   Past 200 m the picture is shown as supplied, with no ink and no hatching (engine/030-renderer.js), so everything far is painted in its own night colours.
   The first-person camera sees 260 m and no further. The far things stand between 220 and 236 m from the middle of the quarry; the sky goes with his eye, at 258 to 260 m. */
build(places.fortQuarry, pl => { const X = VQX, Q = FORT.q, K = Q.kit, V3 = THREE.Vector3, L2 = LEVEL.key === 'valencia';
  let sd = 4242; const R = () => (sd = (sd*16807)%2147483647)/2147483647, sm = (a, b, x) => { const t = clamp((x-a)/(b-a), 0, 1); return t*t*(3-2*t); };
  const far = o => { root.add(o); noHatch.push(o); pl.hide.push(o); o.matrixAutoUpdate = true; return o; };
  // noise that comes round again in x (period px), for things painted round the horizon; and plain noise over the ground
  const tab = Array.from({length:4096}, () => R()), hsh = (i, j) => tab[((i*73 + j*179) % 4096 + 4096) % 4096];
  const vn = (x, y, px) => { const i = Math.floor(x), j = Math.floor(y), fx = x-i, fy = y-j, u = fx*fx*(3-2*fx), v = fy*fy*(3-2*fy), w = k => px ? ((k % px) + px) % px : k;
    return (hsh(w(i), j)*(1-u) + hsh(w(i+1), j)*u)*(1-v) + (hsh(w(i), j+1)*(1-u) + hsh(w(i+1), j+1)*u)*v; };
  const fbm = (x, y, px, oct=4) => { let s = 0, a = .5, n = 0; for(let o=0;o<oct;o++){ s += a*vn(x, y + o*17, px); n += a; x *= 2; y *= 2; px *= 2; a *= .5; } return s/n; };
  const darkM = new THREE.MeshBasicMaterial({color:0x04060a});   // ground and far trees at night: no light on them, so the cut makes them dark masses with a pale line at their edges
  const FB = [-.79, .61], thK = Math.atan2(FB[0], FB[1]);   // the way to the fort's keep from the top of the Needle, and its bearing

  // ---- the land outside: from inside the rim's upper blocks outward. Rings of a rectangle pushed out along its radii
  const HX = 21.6, HZ = 16.6, out = (x, z) => Math.max(Math.abs(x) - HX, Math.abs(z) - HZ, 0);
  const land = (x, z) => { const d = out(x, z), h = 7.7 + Math.min(d, 210)*.036 + (fbm(x/42 + 9, z/42 + 9, 0, 3) - .45)*Math.min(11, d*.09);
    return z > 12 ? h*sm(3.2, 10, Math.abs(x)) : h; };                                                             // the road's cutting, south
  { const N = 132, D = [0, 2, 5, 9, 15, 23, 34, 48, 66, 88, 114, 145, 180, 203], P = [], U = [], I = [], per = 4*(HX + HZ);
    for(let k=0;k<N;k++){ let s = k/N*per, x, z; if(s < 2*HX){ x = -HX + s; z = -HZ; } else if((s -= 2*HX) < 2*HZ){ x = HX; z = -HZ + s; } else if((s -= 2*HZ) < 2*HX){ x = HX - s; z = HZ; } else { s -= 2*HX; x = -HX; z = HZ - s; }
      const l = Math.hypot(x, z); for(const d of D){ const px = x + x/l*d, pz = z + z/l*d; P.push(X + px, land(px, pz), pz); U.push(px/8, pz/8); } }
    for(let k=0;k<N;k++) for(let j=0;j<D.length-1;j++){ const a = k*D.length + j, b = ((k+1)%N)*D.length + j; I.push(a, b, a+1, b, b+1, a+1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    const m = new THREE.Mesh(g, darkM); root.add(m); pl.hide.push(m); Q.land = m; }

  // ---- the forest on it. Nothing tall where it would stand between Agrippa and the fort, seen from where the act opens or from the top of the Needle
  { const octG = new THREE.OctahedronGeometry(1, 0), lvN = K.heap(K.cypM, true), lvF = K.heap(darkM, true), oakN = K.heap(K.greenM, true), oakF = lvF, tk = K.heap(K.oakD, true);
    const eyes = [[7, 1.7, -3, .27], [-1.8, 13.6, -4.8, .11]], clear = (x, y, z) => eyes.every(([ex, ey, ez, lim]) => { const dx = x - ex, dz = z - ez, d = Math.hypot(dx, dz); return (dx*FB[0] + dz*FB[1])/d < .8 || (y - ey)/d < lim; });
    let n = 0, nn = 0; for(let k=0; k<4000 && n<900; k++){ const a = R()*6.283, r0 = 22 + Math.pow(R(), 1.9)*190, x = Math.sin(a)*r0*1.12, z = Math.cos(a)*r0, d = out(x, z); if(d < 3.2 || d > 196) continue;
      if(z > 12 && Math.abs(x) < 11) continue; const kind = R() < .36 ? 0 : R() < .55 ? 1 : 2, s = (.9 + R()*.5)*(1 + d/260), y = land(x, z) - .15, top = y + [5.6, 6.2, 4.4][kind]*s;
      if(!clear(x, top, z)) continue; const near = d < 28 && nn < 150; if(near) nn++; K.tree(kind === 2 ? (near ? oakN : oakF) : (near ? lvN : lvF), near || d < 70 ? tk : null, kind, X + x, y, z, s, !near, near ? undefined : octG); n++; }   // the far ones plain: eight faces to a lobe
    lvN.done(true); oakN.done(true); tk.done(true); lvF.done(false); }

  // ---- the far woods: painted bands round the whole horizon. A ridge line, crowns along it, and the moon's edge on the crowns within
  const paint = (W, H, fn) => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; fn(cv.getContext('2d'), W, H); const t = new THREE.CanvasTexture(cv); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
  const woods = (g, W, H, o) => { const ry = []; for(let x=0;x<W;x++) ry.push(H*(1 - o.ridge(x/W, fbm(x/W*o.f + o.seed, o.seed, o.f, 4))));
    g.fillStyle = o.base; g.beginPath(); g.moveTo(0, H); for(let x=0;x<W;x++) g.lineTo(x, ry[x]); g.lineTo(W, H); g.fill(); if(!o.trees) return;
    const el = (x, y, a, b, c) => { for(const dx of [-W, 0, W]){ g.fillStyle = c; g.beginPath(); g.ellipse(x + dx, y, a, b, 0, 0, 7); g.fill(); } };
    const crown = (x, y, r, kind) => { const lit = (cx, cy, a, b) => { el(cx - a*.14, cy - b*.16, a, b, o.lit); el(cx + a*.12, cy + b*.14, a*.97, b*.97, o.base); };
      if(kind === 0) lit(x, y - r*1.5, r*.36, r*1.7); else if(kind === 1){ g.fillStyle = o.base; g.fillRect(x - 1, y - r*1.5, 2.2, r*1.6); lit(x, y - r*1.6, r*1.35, r*.5); } else lit(x, y - r*.45, r, r*.82); };
    for(let x = 0; x < W; x += 3 + R()*8){ const xi = Math.min(W-1, x|0); crown(x, ry[xi] + 3, o.r*(.6 + R()*.7), R() < .22 ? 0 : R() < .3 ? 1 : 2); }
    for(let k=0;k<o.trees;k++){ const x = R()*W, y0 = ry[x|0], y = y0 + 6 + R()*R()*(H - y0); crown(x, y, o.r*(.5 + R()*1.1), R() < .15 ? 0 : 2); } };
  const band = (r, y0, h, rep, tex) => { const t = paint(2048, 256, tex); t.repeat.x = rep; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 72, 1, true), new THREE.MeshBasicMaterial({map:t, alphaTest:.5, side:THREE.BackSide}));
    m.position.set(X, y0 + h/2, 0); return far(m); };
  band(220, 2, 40, 3, (g, W, H) => woods(g, W, H, { seed:3, f:9, r:15, trees:230, base:'#05080b', lit:'#0d151d', ridge:(u, n) => .42 + n*.42 }));
  band(234.5, 6, 62, 2, (g, W, H) => woods(g, W, H, { seed:11, f:6, r:9, trees:170, base:'#0a0f17', lit:'#111a26', ridge:(u, n) => .3 + n*.6 }));
  band(236, 8, 84, 1, (g, W, H) => woods(g, W, H, { seed:23, f:7, base:'#111a29', ridge:(u, n) => { const a = Math.min(Math.abs(u - .125), 1 - Math.abs(u - .125))*6.283;   // low toward the sea (south-east)
    return .12 + n*(.18 + .62*sm(.5, 1.7, a)); } }));

  // ---- the city: the painting on a curved card, its keep on the fort's bearing; a wooded foothill before its foot
  { const A = 62*Math.PI/180, r = 224, h = r*A*682/2048, y0 = 17, seg = (rr, th0, len, yy, hh, map) => { const g = new THREE.CylinderGeometry(rr, rr, hh, 40, 1, true, th0, len), uv = g.attributes.uv; for(let i=0;i<uv.count;i++) uv.setX(i, 1 - uv.getX(i));   // seen from inside, so turned to read the right way round
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({map, alphaTest:.5, side:THREE.BackSide})); m.position.set(X, yy + hh/2, 0); return far(m); };
    const t = new THREE.TextureLoader().load('fort-vista.png'); t.anisotropy = 8; Q.city = seg(r, thK - .28*A, A, y0, h, t);
    const fh = paint(1024, 256, (g, W, H) => woods(g, W, H, { seed:31, f:5, r:17, trees:120, base:'#05080b', lit:'#0d151d', ridge:(u, n) => (.3 + n*.5)*sm(0, .16, u)*sm(1, .84, u) })); fh.wrapS = THREE.ClampToEdgeWrapping;
    seg(222, thK - .28*A - .12, A + .24, 2, 46, fh); }

  // ---- torches at the fort: the watch is awake. Small warm lights on the painting, at the gate, on the tower heads, along the wall walk and in the keep's windows, each guttering in its own time.
  // Placed by where they fall on Matt's original painting, in its own pixels (2108 by 746), so they can be moved by looking at it
  { const T = [[1158,322,1],[1236,322,1], [552,436,.9],[782,364,.9],[974,284,.9],[1240,188,.9], [1402,50,1],[1640,46,1], [660,452,.6],[880,383,.6],[1090,316,.6], [1416,152,.5],[1504,150,.5],[1508,232,.5]];
    const A = 62*Math.PI/180, r = 223.2, h = 224*A*682/2048, y0 = 17, n = T.length, P = new Float32Array(n*3), S = new Float32Array(n), F = new Float32Array(n);
    T.forEach(([px, py, k], i) => { const u = (px - 8)/2099, v = (py - 25)/699, th = thK + .72*A - u*A; P[i*3] = X + Math.sin(th)*r; P[i*3+1] = y0 + (1 - v)*h; P[i*3+2] = Math.cos(th)*r; S[i] = k; F[i] = R(); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.BufferAttribute(S, 1)); g.setAttribute('aF', new THREE.BufferAttribute(F, 1));
    const m = new THREE.ShaderMaterial({ uniforms:{ uT:{value:0}, uPx:{value:DPR} }, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
      vertexShader:`attribute float aS, aF; uniform float uT, uPx; varying float vK; void main(){ float t = uT*(5. + aF*4.) + aF*90.; vK = aS*(.72 + .16*sin(t) + .12*sin(t*2.7 + 1.3)*sin(t*.37)); gl_PointSize = (9. + 7.*aS)*uPx; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,
      fragmentShader:`varying float vK; void main(){ float d = length(gl_PointCoord - .5)*2.; float core = smoothstep(.28, .0, d), halo = pow(max(1. - d, 0.), 2.2); gl_FragColor = vec4((vec3(1., .78, .42)*core + vec3(1., .46, .14)*halo*.55)*vK, 1.); }` });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; far(pts); Q.torches = pts; }

  // ---- the sky. It goes with his eye, so none of it is ever nearer or further than the rest. One maker, so the act's other outdoor places have the same sky (799i).
  // o.drift: how far the moon goes in all, [bearing, height] in radians, over about eighteen minutes; o.seed: which clouds
  const mkSky = (plc, X0, moonAt, o={}) => { const sky = new THREE.Group(), seed = o.seed || 0, drift = o.drift || [-.12, -.035], S = { sky, t:0 }; plc.group.add(sky); noHatch.push(sky); plc.hide.push(sky); sky.position.set(X0, 0, 0);
    // stars: of several sizes and tints, a band of faint ones across the top (the Milky Way), each trembling in its own time
    { const N = 1700, P = new Float32Array(N*3), Sz = new Float32Array(N), F = new Float32Array(N), C = new Float32Array(N*3), ax = new V3(.5, .55, -.67).normalize(), e1 = new V3(1, 0, 0).cross(ax).normalize(), e2 = ax.clone().cross(e1), v = new V3();
      for(let i=0;i<N;i++){ const mw = i >= 1050;
        do { if(mw){ const a = R()*6.283, q = (R() + R() + R() - 1.5)*.2; v.copy(e1).multiplyScalar(Math.cos(a)).addScaledVector(e2, Math.sin(a)).addScaledVector(ax, q).normalize(); } else { const a = R()*6.283, y = R(); v.set(Math.cos(a)*Math.sqrt(1 - y*y), y, Math.sin(a)*Math.sqrt(1 - y*y)); } } while(v.y < .05);
        P[i*3] = v.x*259.5; P[i*3+1] = v.y*259.5; P[i*3+2] = v.z*259.5; const b = mw ? .25 + R()*.3 : Math.pow(R(), 3); Sz[i] = mw ? 1.1 + R()*.5 : 1.2 + b*2.6; F[i] = R();
        const w = R(), k = mw ? .5 : .55 + .45*b; C[i*3] = k*(w < .2 ? 1 : .86); C[i*3+1] = k*(w < .2 ? .9 : .92); C[i*3+2] = k*(w < .2 ? .76 : 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aS', new THREE.BufferAttribute(Sz, 1)); g.setAttribute('aF', new THREE.BufferAttribute(F, 1)); g.setAttribute('aC', new THREE.BufferAttribute(C, 3));
      const m = new THREE.ShaderMaterial({ uniforms:{ uT:{value:0}, uPx:{value:DPR} }, transparent:true, depthWrite:false,
        vertexShader:`attribute float aS, aF; attribute vec3 aC; uniform float uT, uPx; varying vec3 vC; void main(){ vC = aC*(.8 + .2*sin(uT*(1.2 + aF*2.4) + aF*60.)); gl_PointSize = aS*uPx; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }`,
        fragmentShader:`varying vec3 vC; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vC, smoothstep(.5, .12, d)); }` });
      const st = new THREE.Points(g, m); st.frustumCulled = false; st.renderOrder = -4; sky.add(st); S.stars = st; }
    // the moon: a full disc with its seas, a soft edge, and a glow round it
    { const disc = paint(256, 256, (g, W) => { const c = W/2, gr = g.createRadialGradient(c - 14, c - 14, 10, c, c, c - 3); gr.addColorStop(0, '#f6f4ea'); gr.addColorStop(.75, '#e4e4de'); gr.addColorStop(.97, '#c9ccd2'); gr.addColorStop(1, 'rgba(201,204,210,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill(); g.save(); g.beginPath(); g.arc(c, c, c - 5, 0, 7); g.clip(); g.filter = 'blur(5px)';
        for(const [x, y, a, b, r, k] of [[92, 78, 34, 26, .3, .3], [128, 60, 20, 16, 0, .26], [150, 92, 30, 22, -.4, .28], [100, 128, 28, 36, .2, .24], [78, 110, 16, 22, 0, .22], [168, 126, 16, 12, 0, .2], [120, 170, 22, 14, .5, .16], [186, 70, 12, 14, 0, .2]]){ g.fillStyle = `rgba(86,96,118,${k})`; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); }
        g.filter = 'blur(1.5px)'; for(const [x, y, r] of [[150, 190, 7], [70, 160, 5], [190, 150, 4], [112, 206, 4]]){ g.fillStyle = 'rgba(255,255,250,.5)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.restore(); });
      const halo = paint(128, 128, (g, W) => { const c = W/2, gr = g.createRadialGradient(c, c, 0, c, c, c); gr.addColorStop(0, 'rgba(150,170,215,.5)'); gr.addColorStop(.22, 'rgba(120,140,190,.26)'); gr.addColorStop(.55, 'rgba(90,110,160,.08)'); gr.addColorStop(1, 'rgba(80,100,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, W); });
      const mk = (map, r, ro) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2*r, 2*r), new THREE.MeshBasicMaterial({map, transparent:true, depthWrite:false})); m.renderOrder = ro; sky.add(m); return m; }, mr = o.moonR || 13.5;
      S.moon = { disc:mk(disc, mr, -2), halo:mk(halo, mr*4.15, -3), az:Math.atan2(moonAt[0], moonAt[2]), el:Math.atan2(moonAt[1], Math.hypot(moonAt[0], moonAt[2])) }; }
    // cloud: two thin layers of it low in the sky, each drifting its own way
    { const tex = (sd0, cut) => paint(1024, 256, (g, W, H) => { const im = g.createImageData(W, H), d = im.data; for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const n = fbm(x/W*7 + sd0, y/H*5 + sd0, 7, 5), v = y/H, a = sm(cut, cut + .2, n)*sm(0, .3, v)*sm(1, .6, v), i = (y*W + x)*4;
          d[i] = 58 + n*40; d[i+1] = 70 + n*42; d[i+2] = 104 + n*44; d[i+3] = a*150; } g.putImageData(im, 0, 0); });
      const mk = (r, el0, el1, rep, t, ro) => { t.repeat.x = rep; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 6, 0, 6.2832, Math.PI/2 - el1, el1 - el0), new THREE.MeshBasicMaterial({map:t, transparent:true, depthWrite:false, side:THREE.BackSide})); m.renderOrder = ro; sky.add(m); return m; };
      S.clouds = [mk(258.3, .16, .62, 2, tex(5 + seed, .5), -1), mk(258.6, .3, .95, 1, tex(40 + seed, .56), -1)]; S.clouds[0].rotation.y = seed; S.clouds[1].rotation.y = seed*2.3; }
    const placeMoon = () => { const mo = S.moon, k = Math.min(1, S.t/1100), az = mo.az + drift[0]*k, el = mo.el + drift[1]*k, c = Math.cos(el);
      for(const [q, r] of [[mo.disc, 259], [mo.halo, 259.2]]){ q.position.set(Math.sin(az)*c*r, Math.sin(el)*r, Math.cos(az)*c*r); q.lookAt(sky.position); } };
    placeMoon();
    // each frame: the sky to his eye; the stars' time; the moon a little further on; the cloud across
    S.tick = (dt, time) => { sky.position.set(player.pos.x, 0, player.pos.z); S.stars.material.uniforms.uT.value = time; S.t += dt; placeMoon(); S.clouds[0].rotation.y += dt*.0011; S.clouds[1].rotation.y -= dt*.0006; };
    return S; };
  Q.skyKit = mkSky(pl, X, Q.moonAt);   // the moon goes slowly down the west toward the fort, and stops well short of the keep
  FORT.vista = { mkSky, paint, woods, fbm, sm, darkM, R };
  if(L2) LV.tick.push((dt, time) => { if(place !== pl || view !== 'fp') return; Q.skyKit.tick(dt, time); Q.torches.material.uniforms.uT.value = time; });
});
