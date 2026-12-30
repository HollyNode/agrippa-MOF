/* ================= things in the hand (brief X-01) =================
   A paper thing held up to be looked at: tilted, turned over, opened, its leaves turned. Stage B: the pamphlet.
   Two ways in        on its own (takeInHand): play stands still, the keys are its own, a click on nothing puts it down.
                     during talk (showPlate, engine/246-plates.js): shut, in the picture's place; it can be tilted and turned over, the talk never waits for it,
                     and it goes when the talk ends. Only F is taken from the keys, and only a press on the thing itself from the pointer.
   How it is drawn   in its own scene with its own camera and lights, never added to the game's scene (the save counts that scene's objects).
                     When something is open, render() calls Hand.draw after its last pass: the thing is drawn into a smoothed buffer of its own,
                     and that buffer is laid over the finished frame. So it gets no hatching and no grade, and small print keeps clean edges.
                     The viewer is drawn at the screen's own grain (up to 2), whatever the Detail setting: while a thing is open the canvas is
                     raised to that, and the game's picture is drawn at its usual size into a buffer (Hand.under) and laid in beneath.
                     When nothing is open, Hand.draw is one test and returns.
   What it costs     nothing closed. The buffer, the page pictures and the geometry are made when a thing is taken up and freed when it is put down.
   The list          levels/<level>/data/ephemera/<key>.json, one file for each thing, read by the build.
   The actions       are named (ACT) and the keys only point at them, so a controller can be given the same names later.
   Mine, not the brief's (for Matt): the words on the hints and the button; the dimming behind; where the light stands;
                     the faded type on pages that have no words of their own is the object's own real text, started at another word, too faint to read. */
let handRead = {};                                    // pages already read in English, 'spiegel:26r': true. Saved.
const Hand = (() => {
  const LISTS = { cologne:EPHEMERA_COLOGNE }, EPH = LISTS[LEVEL.key] || {};
  const NS = 24, PAPER = .00021, PW = 2048, FW = 1024, STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const H = { on:false, key:null, want:null }; let S = null;        // S: everything that exists only while a thing is open
  const lerp = (a, b, t) => a + (b - a)*t, ss = t => { t = Math.max(0, Math.min(1, t)); return t*t*(3 - 2*t); }, ease = t => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  const sound = n => { try { const a = new Audio(media('amb-paper-' + n + '.mp3')); a.volume = Math.min(1, .5*SET.master*SET.amb); a.play().catch(() => {}); } catch(e){} };

  // ---- the words over it: caption, hints, and the button for English
  const ui = document.createElement('div'); ui.id = 'handUI';
  ui.innerHTML = '<div id="handCap"><b class="fraktur" id="handT"></b><span id="handC"></span><i id="handP"></i></div><button id="handR"></button><div id="handK"><span data-h="turn"><kbd>A</kbd><kbd>D</kbd><em id="handTk"></em></span><span data-h="tilt"><kbd>Drag</kbd>tilt</span><span data-h="flip"><kbd>F</kbd>turn it over</span><span data-h="closer"><kbd>Z</kbd>closer</span><span data-h="read"><kbd>R</kbd><em id="handRk"></em></span><span data-h="down"><kbd>E</kbd>put it down</span></div>';
  document.body.appendChild(ui);

  // ---- one face of a leaf: a strip of NS quads along the leaf, bent by giving it a line of [x, z] points from the spine outward.
  //      A recto is seen from the front with the picture's left edge at the spine; a verso from behind, with its right edge there.
  function face(verso){ const g = new THREE.BufferGeometry(), n = (NS + 1)*2, uv = new Float32Array(n*2), ix = [];
    for(let i = 0; i <= NS; i++){ const u = verso ? 1 - i/NS : i/NS; uv.set([u, 0, u, 1], i*4); if(i < NS){ const a = i*2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n*3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
    const m = new THREE.Mesh(g, paper(verso)); m.frustumCulled = false; m.userData.verso = verso; return m; }
  // paper that can show a second picture above a line that moves down the leaf: the page turning into English, on the one sheet
  function paper(verso){ const m = new THREE.MeshLambertMaterial({ side:verso ? THREE.BackSide : THREE.FrontSide }), U = m.userData.U = { map2:{ value:null }, turnK:{ value:0 } };
    m.onBeforeCompile = sh => { sh.uniforms.map2 = U.map2; sh.uniforms.turnK = U.turnK;
      sh.fragmentShader = 'uniform sampler2D map2; uniform float turnK;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n vec4 sampledDiffuseColor = texture2D(map, vMapUv);\n if(turnK > 0.){ float yb = turnK*1.09 - .09; sampledDiffuseColor = mix(sampledDiffuseColor, texture2D(map2, vMapUv), 1. - smoothstep(yb, yb + .09, 1. - vMapUv.y)); }\n diffuseColor *= sampledDiffuseColor;\n#endif'); };
    return m; }
  function bend(m, line, h){ const p = m.geometry.attributes.position; for(let i = 0; i <= NS; i++){ p.setXYZ(i*2, line[i][0], -h/2, line[i][1]); p.setXYZ(i*2 + 1, line[i][0], h/2, line[i][1]); } p.needsUpdate = true; m.geometry.computeVertexNormals(); }
  // the cut edges of a block of leaves: a skirt from its top line down to the table
  function skirt(m, line, h){ const v = [], q = (a, b, c, d) => v.push(...a, ...b, ...c, ...b, ...d, ...c);
    for(let i = 0; i < NS; i++){ const [x0, z0] = line[i], [x1, z1] = line[i + 1]; for(const y of [-h/2, h/2]) q([x0, y, 0], [x1, y, 0], [x0, y, z0], [x1, y, z1]); }
    for(const [x, z] of [line[0], line[NS]]) q([x, -h/2, 0], [x, h/2, 0], [x, -h/2, z], [x, h/2, z]);
    m.geometry.dispose(); const g = m.geometry = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); }

  // ---- the pages' pictures
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const texOf = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  // the largest type that sets these words on one leaf
  function fit(o, c){ const k = c.getContext('2d');
    // verse is not broken: the type is no larger than its longest line allows
    if(o.verse){ k.font = '100px ' + o.font; const sp = k.measureText(' ').width || 27, wide = Math.max(...o.text.map(t => (o.old ? longS(t) : t).split(/\s+/).filter(Boolean).reduce((a, w, i) => a + k.measureText(w).width + (i ? sp : 0), 0))); o = Object.assign({}, o, { size:Math.min(o.size, c.width*.75/(wide/100)/c.height) }); }
    for(let s = o.size; s > .012; s -= .0006){ const t = Object.assign({}, o, { size:s, lead:s*o.leadK }); if(setText(k, c.width, c.height, t, 0)/c.height < .925) return t; } return Object.assign({}, o, { size:.012, lead:.012*o.leadK }); }
  function pages(e, key, single){ const W = PW, Hh = Math.round(PW*e.size_mm[1]/e.size_mm[0]), P = { W, Hh, map:{}, read:{}, faded:[], all:[] }, seed0 = 1507 + key.length*31;
    const words = Object.values(e.pages).filter(p => p.text).flatMap(p => p.text).join(' ').split(/\s+/), from = n => [words.slice(n % words.length).concat(words.slice(0, n % words.length)).join(' ')];
    const scratch = cv(W, Hh);
    // four leaves of type too faded to read, shared by every page that has neither picture nor words
    // a single sheet has no filler: a side with nothing given is bare paper
    if(single || e.printed){ const c = cv(FW, Math.round(FW*Hh/W)); drawPaper(c.getContext('2d'), c.width, c.height, seed0 + 9); P.blank = texOf(c); P.all.push(P.blank); }
    if(!single) for(let i = 0; i < 4; i++){ const c = cv(FW, Math.round(FW*Hh/W)); if(words.length) drawLeaf(c, { text:from(37 + i*61), through:from(11 + i*83), font:'Schwabacher', size:.021, lead:.0262, ink:.15, old:true, seed:seed0 + 40 + i }); else drawPaper(c.getContext('2d'), c.width, c.height, seed0 + 40 + i);
      const t = texOf(c); P.faded.push(t); P.all.push(t); }
    for(const name in e.pages){ const p = e.pages[name];
      if(p.img){ const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const im = new Image(); im.onload = () => { if(S && S.P === P){ t.image = im; t.needsUpdate = true; if(P.sized) P.sized(im); } };
        // 'plate:<key>' is a picture a level keeps elsewhere (Cologne's Dürer prints), found as showPlate finds it
        const src = p.img.startsWith('plate:') ? (plateFrom.map(f => f(p.img.slice(6))).find(Boolean) || [])[0] : media(p.img); if(src) im.src = src; P.map[name] = t; P.all.push(t); }
      else if(p.text){ const seed = seed0 + parseInt(name), thru = from(211), a = cv(W, Hh), b = p.reading ? cv(W, Hh) : null;
        drawLeaf(a, fit({ text:p.text, through:thru, font:'Schwabacher', size:.031, leadK:1.2, ink:.72, old:true, seed, verse:p.verse }, scratch));
        if(b) drawLeaf(b, fit({ text:p.reading, through:thru, font:'"IM Fell English"', size:.034, leadK:1.24, ink:.8, old:false, seed, verse:p.verse }, scratch));
        const ta = texOf(a), tb = b ? texOf(b) : ta, r = { name, ta, tb, k:handRead[key + ':' + name] ? 1 : 0, to:0, wait:0, has:!!b }; r.to = r.k; ta.userData.r = r; P.map[name] = ta; P.read[name] = r; P.all.push(ta); if(b) P.all.push(tb); } }
    return P; }

  // ---- the pamphlet: leaves sewn through the fold. Leaves 1..L lie turned to the left, the rest to the right, and up to three are in the air.
  function pamphlet(e, key, single){ const w = e.size_mm[0]/1000, h = e.size_mm[1]/1000, N = single ? 1 : e.leaves, g = new THREE.Group(), P = pages(e, key, single);
    // a book's leaves after its printed ones ("printed") are bare paper
    const tex = name => P.map[name] || (P.blank && (single || parseInt(name) > e.printed) ? P.blank : null) || P.faded[(parseInt(name)*2 + (name.endsWith('v') ? 1 : 0)) % 4];
    const edge = new THREE.MeshLambertMaterial({ color:0xb9a67c, side:THREE.DoubleSide });
    const B = { g, w, h, N, P, single:!!single, L:0, fly:[], open:0, shift:-w/2, tex,
      rTop:face(false), rBot:face(true), lTop:face(true), lBot:face(false), rEdge:new THREE.Mesh(new THREE.BufferGeometry(), edge), lEdge:new THREE.Mesh(new THREE.BufferGeometry(), edge), leaves:[0, 1, 2].map(() => [face(false), face(true)]) };
    B.faces = [B.rTop, B.rBot, B.lTop, B.lBot, ...B.leaves.flat()]; for(const m of [...B.faces, B.rEdge, B.lEdge]){ g.add(m); m.frustumCulled = false; }
    // a block's top line: n leaves thick, rising from the fold when the thing lies open
    B.rest = (n, side) => { const T = n*PAPER, o = B.open, line = []; for(let i = 0; i <= NS; i++){ const s = i/NS; line.push([side*s*w*(1 - .012*o*(1 - s)), T*lerp(1, 1 - Math.exp(-s/.045), o) + o*.0052*6.75*s*(1 - s)*(1 - s)*Math.min(1, n/6 + .35)]); } return line; };
    B.flat = side => { const line = []; for(let i = 0; i <= NS; i++) line.push([side*i/NS*w, 0]); return line; };
    B.lay = () => { const F = B.fly.length, R = N - B.L - F; B.sig = B.L + ':' + F + ':' + B.open.toFixed(3);
      B.rTop.visible = B.rBot.visible = B.rEdge.visible = R > 0; B.lTop.visible = B.lBot.visible = B.lEdge.visible = B.L > 0;
      if(R > 0){ const line = B.rest(R, 1); bend(B.rTop, line, h); bend(B.rBot, B.flat(1), h); skirt(B.rEdge, line, h); B.rTop.material.map = tex((N - R + 1) + 'r'); B.rBot.material.map = tex(N + 'v'); }
      if(B.L > 0){ const line = B.rest(B.L, -1); bend(B.lTop, line, h); bend(B.lBot, B.flat(-1), h); skirt(B.lEdge, line, h); B.lTop.material.map = tex(B.L + 'v'); B.lBot.material.map = tex('1r'); }
      for(const m of [B.rTop, B.rBot, B.lTop, B.lBot]) m.material.needsUpdate = true; };
    // a leaf in the air: bent as if round a cylinder that rolls from the free edge to the spine, so the edge leads and the fold follows
    B.curl = () => { const F = B.fly.length, R = N - B.L - F, K = .62;
      B.leaves.forEach((pair, i) => { const f = B.fly[i]; pair[0].visible = pair[1].visible = !!f; if(!f) return;
        const under = B.fly.filter(o => o.n > f.n).length, over = B.fly.filter(o => o.n < f.n).length, a0 = B.rest(R + under + 1, 1), a1 = B.rest(B.L + over + 1, -1), line = []; let x = 0, z = 0;
        for(let j = 0; j <= NS; j++){ const s = j/NS, a = Math.PI*ss(f.p*(1 + K) - K*(1 - s)), t = a/Math.PI; if(j){ x += Math.cos(a)*w/NS; z += Math.sin(a)*w/NS; } line.push([x, z + lerp(a0[j][1], a1[j][1], t) + .0003]); }
        bend(pair[0], line, h); bend(pair[1], line, h);
        if(f.set !== f.n){ f.set = f.n; pair[0].material.map = tex(f.n + 'r'); pair[1].material.map = tex(f.n + 'v'); pair[0].material.needsUpdate = pair[1].material.needsUpdate = true; } }); };
    B.turn = (dir, dur, held) => { if(B.fly.length >= 3 || B.fly.some(f => f.dir !== dir)) return null; const F = B.fly.length; let f;
      if(dir > 0){ if(B.L + F >= N) return null; f = { n:B.L + F + 1, p:0, dir, dur, held }; } else { if(B.L < 1) return null; f = { n:B.L, p:1, dir, dur, held }; B.L--; }
      B.fly.push(f); sound(1 + (f.n & 1)); B.lay(); return f; };
    B.step = dt => { let landed = false; for(const f of B.fly){ if(f.held) continue; f.p += f.dir*dt/Math.max(.001, f.dur); if(f.p >= 1 && f.dir > 0){ f.done = true; B.L++; landed = true; } else if(f.p <= 0 && f.dir < 0){ f.done = true; landed = true; } }
      if(landed) B.fly = B.fly.filter(f => !f.done); const o = B.wide ? B.wide() : B.L > 0 || B.fly.length ? 1 : 0, was = B.open; B.open = STILL ? o : lerp(B.open, o, Math.min(1, dt*7)); if(Math.abs(B.open - o) < .002) B.open = o;
      const all = B.L >= N && !B.fly.length; B.shift = lerp(B.shift, all ? w/2 : B.open > .5 ? 0 : -w/2, STILL ? 1 : Math.min(1, dt*6)); g.position.x = B.shift;
      if(landed || was !== B.open || B.sig === undefined) B.lay(); B.curl(); };
    B.free = () => { for(const t of P.all) t.dispose(); g.traverse(m => { if(m.geometry) m.geometry.dispose(); if(m.material) m.material.dispose(); }); };
    // a sheet takes its height from its picture, so nothing is stretched
    if(single) P.sized = im => { const k = (w*im.height/im.width)/h; g.scale.y = k; B.h = h*k; };
    B.step(0); return B; }
  // ---- the letter: one sheet folded in three each way. Folded, the top and bottom thirds lie on the middle, and then the two sides on that.
  //      It unfolds in two steps: the sides swing out, then the top and bottom. B.f runs from 1 (folded) to 0 (flat); the written side is '1r'.
  function letter(e, key){ const w = e.size_mm[0]/1000, h = e.size_mm[1]/1000, g = new THREE.Group(), P = pages(e, key, true), c = e.crop || [0, 0, 0, 0];
    const front = new THREE.MeshLambertMaterial({ side:THREE.FrontSide, map:P.map['1r'] || P.blank }), back = new THREE.MeshLambertMaterial({ side:THREE.BackSide, map:P.map['1v'] || P.blank });
    const B = { g, w, h, N:1, P, single:true, kind:'letter', L:0, fly:[], open:0, faces:[], hits:[], f:1, fTo:1, cols:[], rows:[] };
    for(const cx of [-1, 0, 1]){ const col = new THREE.Group(); col.position.x = cx*w/6; g.add(col); if(cx) B.cols.push([col, cx]);
      for(const ry of [-1, 0, 1]){ const row = new THREE.Group(); row.position.y = ry*h/6; col.add(row); if(ry) B.rows.push([row, ry]);
        for(const m of [front, back]){ const q = new THREE.PlaneGeometry(w/3, h/3), uv = q.attributes.uv, x0 = (cx + 1)/3, y0 = (ry + 1)/3;
          for(let i = 0; i < 4; i++){ const u = x0 + uv.getX(i)/3, v = y0 + uv.getY(i)/3; if(m === front) uv.setXY(i, c[0] + u*(1 - c[0] - c[2]), c[3] + v*(1 - c[1] - c[3])); else uv.setXY(i, 1 - u, v); }
          const p = new THREE.Mesh(q, m); p.position.set(cx*w/6, ry*h/6, 0); p.frustumCulled = false; row.add(p); B.hits.push(p); } } }
    B.turn = dir => { const to = Math.max(0, Math.min(1, B.fTo - dir*.5)); if(to === B.fTo) return null; B.fTo = to; sound(1 + (to > .25)); return true; };
    B.start = own => { B.f = B.fTo = own || e.open === false ? 1 : 0; B.step(0); };
    B.step = dt => { const d = dt/.55*.5; B.f = STILL ? B.fTo : B.fTo > B.f ? Math.min(B.fTo, B.f + d) : Math.max(B.fTo, B.f - d);
      const ca = ss((B.f - .5)*2), ra = ss(B.f*2); for(const [col, cx] of B.cols) col.rotation.y = -cx*ca*(Math.PI - (cx < 0 ? .1 : .2)); for(const [row, ry] of B.rows) row.rotation.x = ry*ra*(Math.PI - (ry > 0 ? .06 : .12)); };
    P.sized = im => { const k = (w*(im.height*(1 - c[1] - c[3]))/(im.width*(1 - c[0] - c[2])))/h; g.scale.y = k; B.h = h*k; };
    B.free = () => { for(const t of P.all) t.dispose(); front.dispose(); back.dispose(); for(const m of B.hits) m.geometry.dispose(); };
    B.step(0); return B; }
  // ---- the bound book: the supplied model (MODEL_BOUNDBOOK, posed by poseBook) round the pamphlet's own leaves.
  //      It arrives shut. The first turn undoes the clasp and swings the front board over; turning back past leaf 1 shuts and fastens it.
  //      It never closes over on its back board: one leaf always stays on the right.
  function book(e, key){ const B = pamphlet(e, key), T = Math.max(.010, B.N*PAPER), MB = window.MODEL_BOUNDBOOK, lea = new THREE.Color(e.leather || '#6a4a30'), mat = new THREE.MeshLambertMaterial({ vertexColors:true }), p = {};
    for(const n in MB.parts){ const pos = [], nor = [], col = [], idx = []; MB.meshes[MB.parts[n].mesh].forEach((gr, gi) => { const q = new Int16Array(bytesOf(gr.pos).buffer), nr = new Int8Array(bytesOf(gr.nor).buffer), c = bytesOf(gr.col), ix = new Uint16Array(bytesOf(gr.idx).buffer), o = pos.length/3, k = gi === 0 && n !== 'clasp' && n !== 'tip' ? lea : null;   // the first group is the leather, white in the file
        for(let i = 0; i < q.length; i += 3){ pos.push(q[i]*MB.scale, q[i + 1]*MB.scale, q[i + 2]*MB.scale); nor.push(nr[i]/127, nr[i + 1]/127, nr[i + 2]/127); col.push(c[i]/255*(k ? k.r : 1), c[i + 1]/255*(k ? k.g : 1), c[i + 2]/255*(k ? k.b : 1)); } for(const j of ix) idx.push(j + o); });
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); G.setIndex(idx);
      p[n] = new THREE.Mesh(G, mat); p[n].frustumCulled = false; B.g.add(p[n]); }
    B.kind = 'book'; B.o = B.c = B.oTo = 0; B.solid = [p.front, p.back]; B.closed = () => B.o < 1; B.wide = () => B.oTo && B.o >= 1 ? 1 : 0;
    const turn0 = B.turn, step0 = B.step;
    B.turn = (dir, dur, held) => { if(!B.oTo){ if(dir < 0 || held) return null; B.oTo = 1; sound(2); return true; } if(B.o < 1) return null;
      if(dir > 0 && B.L + B.fly.length >= B.N - 1) return null; if(dir < 0 && B.L === 0 && !B.fly.length){ if(held) return null; B.oTo = 0; sound(1); return true; } return turn0(dir, dur, held); };
    B.step = dt => { if(STILL){ B.o = B.c = B.oTo; } else if(B.oTo){ B.c = Math.min(1, B.c + dt/.35); if(B.c >= 1) B.o = Math.min(1, B.o + dt/.8); } else { B.o = Math.max(0, B.o - dt/.8); if(B.o <= 0) B.c = Math.max(0, B.c - dt/.35); }
      poseBook(p, T, ss(B.o), ss(B.c)); step0(dt); };
    B.step(0); return B; }
  // a sheet is one leaf that does not open: printed on one side or both ('1r', '1v')
  const KINDS = { pamphlet, sheet:(e, key) => pamphlet(e, key, true), letter, book };

  // ---- the viewer's own scene
  function open(key, opt = {}){ const e = EPH[key]; if(!e || !KINDS[e.kind] || S) return false; H.on = true; H.key = key; const t0 = performance.now();
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, .02, 6), lamp = new THREE.DirectionalLight(0xffe9cf, 2.35), pivot = new THREE.Group(), B = KINDS[e.kind](e, key);
    sc.add(new THREE.AmbientLight(0x90867a, 1.1)); lamp.position.set(-.5, .55, 1); sc.add(lamp); const cool = new THREE.DirectionalLight(0x6f86a8, .5); cool.position.set(.8, -.2, .6); sc.add(cool);
    pivot.add(B.g); sc.add(pivot);
    const ov = new THREE.Scene(), dim = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color:0x060403, transparent:true, opacity:0, depthTest:false, depthWrite:false })),
      lay = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ transparent:true, depthTest:false, depthWrite:false, toneMapped:false, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor }));
    dim.position.z = lay.position.z = -.5; dim.renderOrder = 0; lay.renderOrder = 1; ov.add(dim, lay);
    // the game's own picture, when it is drawn smaller than the screen's grain: laid in first, as it is, with no change of colour
    const base = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms:{ t:{ value:null } }, depthTest:false, depthWrite:false, vertexShader:'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.); }', fragmentShader:'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.); }' }));
    base.position.z = -.5; base.renderOrder = -1; base.visible = false; ov.add(base);
    S = { e, key, B, P:B.P, sc, cam, lamp, pivot, ov, dim, lay, base, low:null, rt:null, t:0, in:STILL ? 1 : 0, out:0, tx:0, ty:0, flip:0, flipTo:0, zoom:1, zoomTo:1, own:opt.own !== false, shut:!!opt.shut || e.open === false || (B.single && !B.kind), done:opt.done, to:null, toT:0, last:performance.now(), ray:new THREE.Raycaster(), ptr:new Map(), drag:null };
    if(B.start) B.start(S.own);
    if(opt.to){ const n = parseInt(opt.to); S.to = Math.max(0, Math.min(B.N, opt.to.endsWith('v') ? n : n - 1)); S.toT = STILL ? 0 : 1.5; if(STILL){ B.L = S.to; S.to = null; B.open = B.L ? 1 : 0; B.lay(); } }
    if(document.pointerLockElement) document.exitPointerLock();   // the pointer is wanted for the thing. In talk this cannot open the pause menu: that needs no talk running (engine/800)
    ui.classList.add('on'); ui.classList.toggle('talk', !S.own); document.body.classList.toggle('handtalk', !S.own); if(S.own){ modal = true; document.body.classList.add('inhand'); for(const k in keys) keys[k] = false; }
    for(const n in B.P.read){ renderer.initTexture(B.P.read[n].ta); renderer.initTexture(B.P.read[n].tb); }   // sent to the card now, not when the page first shows
    $('handT').textContent = e.title; label(); H.built = Math.round(performance.now() - t0); return true; }
  // the canvas's grain as the game sets it (engine/800, applySet), and the screen's own
  const grain = () => Math.min(window.devicePixelRatio || 1, 2)*SET.q, FULL = () => Math.min(window.devicePixelRatio || 1, 2);
  function close(){ if(!S) return; const s = S, read = Object.keys(s.B.P.read).some(n => handRead[s.key + ':' + n]); S = null; H.on = false; H.key = null; s.B.free(); if(s.rt) s.rt.dispose(); if(s.low) s.low.dispose(); s.base.geometry.dispose(); s.base.material.dispose(); if(Math.abs(renderer.getPixelRatio() - grain()) > .01) renderer.setPixelRatio(grain()); s.dim.geometry.dispose(); s.dim.material.dispose(); s.lay.geometry.dispose(); s.lay.material.dispose();
    ui.classList.remove('on', 'talk', 'near'); document.body.classList.remove('handtalk'); if(s.own){ modal = false; document.body.classList.remove('inhand'); } if(s.done) s.done(read); }
  // which readable page lies in view, if any
  const shown = () => { const B = S.B; if(B.fly.length || S.flipTo || (B.closed && B.closed())) return null; const R = B.N - B.L; return (R > 0 && B.P.read[(B.L + 1) + 'r']) || (B.L > 0 && B.P.read[B.L + 'v']) || null; };
  function label(){ const B = S.B, r = shown(), R = B.N - B.L, front = B.L === 0 && !B.fly.length && !S.flipTo, p1 = S.e.pages['1r'] || {};
    const leaf = B.kind === 'book' && B.oTo && !S.flipTo ? (S.e.pages[(B.L + 1) + 'r'] || {}).caption || (H.cap[S.key] && H.cap[S.key](B.L + 1)) : null;   // an open book names the leaf on the right
    $('handC').textContent = leaf || (front && p1.caption && B.kind !== 'book' ? p1.caption : S.e.caption || '');
    $('handTk').textContent = B.kind === 'letter' ? 'unfold, fold' : 'turn a leaf';
    $('handP').textContent = S.flipTo ? 'The back' : B.kind === 'letter' ? (B.fTo === 0 ? 'Open' : B.fTo === 1 ? 'Folded' : 'Half open') : B.single ? 'The front' : B.kind === 'book' && !B.oTo ? 'Shut' : B.L === 0 ? (B.kind === 'book' ? 'Leaf 1' : 'Leaf 1, the front') : R <= 0 ? 'Leaf ' + B.N + ', the back' : 'Leaves ' + B.L + ' and ' + (B.L + 1);
    const b = $('handR'), can = { turn:!S.flipTo && !S.shut, tilt:true, flip:true, closer:S.own, read:!!(r && r.has) && S.own, down:S.own }; b.style.display = can.read ? 'block' : 'none'; if(r){ b.textContent = r.to ? 'R · the original' : 'R · in English'; $('handRk').textContent = r.to ? 'the original' : 'English'; }
    for(const el of ui.querySelectorAll('[data-h]')) el.style.display = can[el.dataset.h] ? '' : 'none'; }

  // ---- what the player can do, by name
  const ACT = {
    next(){ if(S.shut || S.flipTo || S.to !== null) return; if(S.B.turn(1, STILL ? 0 : .62)) label(); },
    prev(){ if(S.shut || S.flipTo || S.to !== null) return; if(S.B.turn(-1, STILL ? 0 : .62)) label(); },
    flip(){ S.flipTo = S.flipTo ? 0 : 1; if(STILL) S.flip = S.flipTo; label(); },
    closer(){ S.zoomTo = S.zoomTo > 1.2 ? 1 : 1.5; },
    read(){ const r = shown(); if(!r || !r.has) return; r.to = r.to ? 0 : 1; r.fast = true; r.wait = -1; if(STILL) r.k = r.to; label(); },
    down(){ if(S.out) return; S.out = STILL ? 1 : .001; } };
  const KEYS = { KeyD:'next', ArrowRight:'next', KeyA:'prev', ArrowLeft:'prev', KeyF:'flip', KeyZ:'closer', KeyR:'read', KeyE:'down', Escape:'down' };
  window.addEventListener('keydown', e => { if(!S || Pause.on) return; if(!S.own){ if(e.code === 'KeyF' && !S.out){ e.stopImmediatePropagation(); if(!e.repeat) ACT.flip(); } return; } e.stopImmediatePropagation(); e.preventDefault(); if(e.repeat && !/^(Key[AD]|Arrow)/.test(e.code)) return; const a = KEYS[e.code]; if(a) ACT[a](); }, true);
  window.addEventListener('keyup', e => { if(S && S.own) e.stopImmediatePropagation(); }, true);
  $('handR').addEventListener('click', e => { e.stopPropagation(); if(S) ACT.read(); }); $('handR').addEventListener('pointerdown', e => e.stopPropagation());

  // the pointer: an edge of a page turns its leaf, anywhere else tilts, a click on nothing puts it down
  const hit = e => { const B = S.B; S.ray.setFromCamera({ x:e.clientX/innerWidth*2 - 1, y:-(e.clientY/innerHeight*2 - 1) }, S.cam); S.sc.updateMatrixWorld();
    const h = S.ray.intersectObjects(B.hits || [B.rTop, B.lTop, B.rBot, B.lBot].filter(m => m.visible).concat(B.solid || []), false)[0]; if(!h) return null; if(B.hits || !h.uv) return { m:h.object, s:0 }; const u = h.object.userData.verso ? 1 - h.uv.x : h.uv.x; return { m:h.object, s:u }; };
  const down = e => { if(!S || S.out) return; if(!S.own && !hit(e)) return; S.ptr.set(e.pointerId, [e.clientX, e.clientY]); if(S.own) try { ui.setPointerCapture(e.pointerId); } catch(_){} else e.stopPropagation();
    if(S.ptr.size === 2){ const [a, b] = [...S.ptr.values()]; S.pinch = { d:Math.hypot(a[0] - b[0], a[1] - b[1]), z:S.zoomTo }; if(S.drag && S.drag.f){ S.drag.f.held = false; S.drag.f.dir = S.drag.f.p > .5 ? 1 : -1; } S.drag = null; return; }
    const h = hit(e), B = S.B, d = S.drag = { x:e.clientX, y:e.clientY, m:0, on:!!h, tx:S.tx, ty:S.ty, f:null };
    if(h && h.s > .55 && !S.flipTo && !S.shut && S.to === null){ d.edge = h.m === B.rTop ? 1 : h.m === B.lTop ? -1 : 0; } };
  const move = e => { if(!S || !S.ptr.has(e.pointerId)) return; S.ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if(S.pinch && S.ptr.size === 2 && S.own && !S.shut){ const [a, b] = [...S.ptr.values()]; S.zoomTo = Math.max(1, Math.min(2.4, S.pinch.z*Math.hypot(a[0] - b[0], a[1] - b[1])/S.pinch.d)); return; }
    const d = S.drag; if(!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d.m = Math.max(d.m, Math.abs(dx) + Math.abs(dy));
    if(d.edge){ if(!d.f && d.m > 6){ d.f = S.B.turn(d.edge, .3, true); if(!d.f) d.edge = 0; else d.p0 = d.f.p; } if(d.f){ d.f.p = Math.max(0, Math.min(1, d.p0 - dx/(innerHeight*.42))); return; } }
    if(!d.edge){ S.ty = Math.max(-1, Math.min(1, d.ty + dx*.0055)); S.tx = Math.max(-.8, Math.min(.8, d.tx + dy*.0055)); } };
  const up = e => { if(!S) return; S.ptr.delete(e.pointerId); if(S.ptr.size < 2) S.pinch = null; const d = S.drag; S.drag = null; if(!d) return;
    if(d.f){ d.f.held = false; d.f.dir = d.f.p > .5 ? 1 : -1; d.f.dur = .3; label(); }
    else if(d.m < 6){ if(d.edge > 0) ACT.next(); else if(d.edge < 0) ACT.prev(); else if(!d.on && S.own) ACT.down(); } };
  ui.addEventListener('pointerdown', down); ui.addEventListener('pointermove', move); ui.addEventListener('pointerup', up); ui.addEventListener('pointercancel', up);
  // during talk the words over it let the pointer through, so the same three are heard on the window, and only a press on the thing itself is taken
  window.addEventListener('pointerdown', e => { if(S && !S.own) down(e); }, true); window.addEventListener('pointermove', e => { if(S && !S.own) move(e); }, true);
  for(const n of ['pointerup', 'pointercancel']) window.addEventListener(n, e => { if(S && !S.own) up(e); }, true);
  ui.addEventListener('wheel', e => { if(S && S.own && !S.shut){ e.preventDefault(); S.zoomTo = Math.max(1, Math.min(2.4, S.zoomTo*(e.deltaY < 0 ? 1.12 : .89))); } }, { passive:false });

  function step(dt){ const B = S.B, e = S.e; S.t += dt;
    if(S.out){ S.out = Math.min(1, S.out + dt/.3); if(S.out >= 1){ close(); return false; } } else S.in = Math.min(1, S.in + dt/1.0);
    // turning to a leaf by itself: no more than three in the air
    if(S.to !== null && S.in >= 1){ S.toT -= dt; if(S.toT <= 0){ const at = B.L + B.fly.length; if(at === S.to){ if(!B.fly.length){ S.to = null; label(); } } else if(B.turn(at < S.to ? 1 : -1, .27)) S.toT = .085; } }
    const had = B.fly.length, hadL = B.L, hadO = B.o < 1; B.step(dt); if((had && !B.fly.length) || hadL !== B.L || hadO !== (B.o < 1)) label();
    // the page turns into English by itself, once, after the wait
    for(const n in B.P.read){ const r = B.P.read[n], vis = shown() === r; if(vis && r.has && !r.k && !r.to && r.wait >= 0 && S.to === null && S.in >= 1){ r.wait += dt; if(r.wait >= (SET.handWait === undefined ? 4 : SET.handWait)){ r.to = 1; r.fast = false; label(); } }
      if(r.k !== r.to){ const d = dt/(r.fast ? 1.1 : 3.5); r.k = r.to > r.k ? Math.min(1, r.k + d) : Math.max(0, r.k - d); if(STILL) r.k = r.to; if(r.k >= 1) handRead[S.key + ':' + n] = true; } }
    for(const m of B.faces){ const t = m.material.map, r = t && t.userData.r, U = m.material.userData.U; U.map2.value = r ? r.tb : t; U.turnK.value = r ? r.k : 0; }
    // where it is held: handed up from below, leaning back a little, and wherever the player has tilted it
    const a = ease(S.in)*(1 - ss(S.out)), k = STILL ? 1 : Math.min(1, dt*9); S.flip = STILL ? S.flipTo : lerp(S.flip, S.flipTo, Math.min(1, dt*6)); S.zoom = lerp(S.zoom, S.zoomTo, k);
    const p = S.pivot; p.rotation.set(-.2 + S.tx + (1 - a)*-.9, S.ty + S.flip*Math.PI + (1 - a)*.7, (1 - a)*.25); p.position.set((1 - a)*.16, (1 - a)*-.34, (1 - a)*.1);
    // far enough to hold the open spread, in a wide window or a narrow one; closer goes to the page that can be read
    const c = S.cam, asp = innerWidth/innerHeight, th = Math.tan(c.fov*Math.PI/360), z = S.zoom, zk = (z - 1)/.5; if(c.aspect !== asp){ c.aspect = asp; c.updateProjectionMatrix(); } ui.classList.toggle('near', z > 1.15);
    if(S.own){ const fitH = B.h*1.62, fitW = B.w*(B.single ? 1 : 2)*1.3, d0 = Math.max(fitH/(2*th), fitW/(2*th*asp)); c.position.set(lerp(0, (B.open > .5 ? (B.L >= B.N ? -1 : 1) : 0)*B.w*.5, Math.min(1, zk))*(S.flipTo ? -1 : 1), .012, d0/z); c.lookAt(c.position.x, 0, 0); }
    // during talk: in the picture's place, the size the picture was (engine/ui/styles.css, #plate img), and no wider than the window allows
    else { const hp = Math.round(Math.min(.54*innerHeight, 520, Math.min(.52*innerWidth, 600)*B.h/B.w)), d0 = B.h/(2*th)*innerHeight/hp, off = (.5 - (.03*innerHeight + 10 + hp/2)/innerHeight)*2*d0*th; c.position.set(0, -off, d0); c.lookAt(0, -off, 0); if(S.hp !== hp){ S.hp = hp; ui.style.setProperty('--hp', hp + 'px'); } }
    S.lamp.intensity = 2.35*(1 + .03*Math.sin(S.t*9.1) + .02*Math.sin(S.t*23.7)); S.dim.material.opacity = S.own ? .8*a : 0; return true; }

  // called by render() before its last pass: where that pass should draw. Nothing open, or the canvas already at the screen's grain: the screen, as ever.
  H.under = () => { if(!S) return null; const full = FULL(), q = grain(); if(Math.abs(renderer.getPixelRatio() - full) > .01) renderer.setPixelRatio(full);
    if(q > full - .01){ S.base.visible = false; return null; } const w = Math.floor(innerWidth*q), h = Math.floor(innerHeight*q);
    if(!S.low || S.low.width !== w || S.low.height !== h){ if(S.low) S.low.dispose(); S.low = new THREE.WebGLRenderTarget(w, h); S.base.material.uniforms.t.value = S.low.texture; } S.base.visible = true; return S.low; };
  // called by render() after its last pass
  H.draw = () => { if(!S){ const w = H.want; if(w && w.ready && started && ((w.opt && w.opt.own === false) || (!dlg.lines && !trans.on && !modal))){ H.want = null; open(w.key, w.opt); } return; }
    const now = performance.now(), dt = Math.min(.1, (now - S.last)/1000)*H.rate, under = S.base.visible; S.last = now;
    if(!step(dt)){ if(under){ renderer.setRenderTarget(null); renderer.render(postScene, postCam); } return; }   // put down this frame: the game's picture goes to the screen after all
    const sz = renderer.getDrawingBufferSize(new THREE.Vector2()); if(!S.rt || S.rt.width !== sz.x || S.rt.height !== sz.y){ if(S.rt) S.rt.dispose(); S.rt = new THREE.WebGLRenderTarget(sz.x, sz.y, { samples:4, colorSpace:THREE.SRGBColorSpace }); S.lay.material.map = S.rt.texture; S.lay.material.needsUpdate = true; }
    const auto = renderer.autoClear; renderer.setRenderTarget(S.rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(S.sc, S.cam);
    renderer.setRenderTarget(null); renderer.autoClear = false; renderer.clearDepth(); renderer.render(S.ov, postCam); renderer.autoClear = auto; };
  // take a thing in hand. opt.to: a page to turn to by itself ('26r'). opt.own false: shown during talk, without taking the keys (stage B, part 2).
  H.take = (key, opt) => { if(!EPH[key]) return false; if(S){ if(S.out || !S.own) close(); else return false; } const w = H.want = { key, opt, ready:false }, go = () => { w.ready = true; };
    Promise.race([Promise.all([document.fonts.load('30px Schwabacher'), document.fonts.load('30px "IM Fell English"')]), new Promise(r => setTimeout(r, 1500))]).then(go, go); return true; };
  // the talk is over, or has moved on: what was shown during it goes. A thing held on its own is not touched
  H.hush = () => { if(H.want && H.want.opt && H.want.opt.own === false) H.want = null; if(S && !S.own && !S.out) S.out = STILL ? 1 : .001; };
  H.put = () => { if(S) ACT.down(); }; H.act = ACT; H.cap = {}; H.rate = 1; /* H.cap[key] = leaf number => its caption: a level's own titles for a book's leaves. H.rate: 0 holds it still, for a check's picture */ H.has = key => !!EPH[key];
  Object.defineProperty(H, 'state', { get(){ return S && { board:S.B.o, fold:S.B.fTo, own:S.own, shut:S.shut, tilt:[+S.tx.toFixed(2), +S.ty.toFixed(2)], L:S.B.L, fly:S.B.fly.length, to:S.to, in:S.in, flip:S.flipTo, zoom:S.zoomTo, read:Object.fromEntries(Object.entries(S.B.P.read).map(([n, r]) => [n, +r.k.toFixed(2)])), shown:(shown() || {}).name || null }; } });
  // development address: ?hand=<key> puts the thing in his hands as soon as the game is in play, and turns to its first readable page
  if(DEV){ const k = new URLSearchParams(location.search).get('hand'); if(k && EPH[k]){ const e = EPH[k], to = Object.keys(e.pages).find(n => e.pages[n].text); H.take(k, { to }); } else if(k) console.warn('Nothing called "' + k + '" in this level\'s ephemera.'); }
  return H; })();
const takeInHand = (key, opt) => Hand.take(key, opt), putDown = () => Hand.put();
