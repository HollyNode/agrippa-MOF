/* ---- Level 2, Act I, stage C6: first light. Scene 8 is the first daylight in the game.
   A second sky and light state for the yard and parapet (B5) only: a low warm sun out of the east-north-east, over the sea, long shadows, the night lamps out.
   Smoke rising inland, behind him to the north and west (section 6): four thin columns, far off.
   fort.dawn holds it, so a save made at first light comes back at first light. The 'light' checkpoint starts with it; in the act it will come with the fade into scene 8 (stage D).
   The night's moonlight and sky light are turned into the sun's and the day's rather than replaced, so the number of lights never changes and nothing has to be rebuilt at the change. */
{ const L2 = LEVEL.key === 'valencia', V3 = THREE.Vector3, Y = FORT.y, pl = places.fortYard, X = VYX, N = Y.night;
  Object.assign(N, { mlColor:N.ml.color.getHex(), mlI:N.ml.intensity, mlPos:N.ml.position.clone(), hemiC:N.hemi.color.getHex(), hemiG:N.hemi.groundColor.getHex(), hemiI:N.hemi.intensity });   // the night as built (and turned)
  // the sun: azimuth 72 degrees from north (east-north-east, the June sunrise), 10 degrees up, just clear of the hills. North is -z, east +x
  const AZ = 72*Math.PI/180, EL = 10*Math.PI/180, SUN = new V3(Math.sin(AZ)*Math.cos(EL), Math.sin(EL), -Math.cos(AZ)*Math.cos(EL));
  const day = [];   // what is drawn only by day, all of it far off and seen only in first person, as the night sky is
  const add = m => { m.visible = false; pl.group.add(m); noHatch.push(m); day.push(m); return m; };
  // the sky: pale clear blue overhead, warm and bright low in the east, greyer to the west
  { const g = new THREE.SphereGeometry(214, 32, 16), c = [], p = g.attributes.position, d = new V3();
    for(let i=0;i<p.count;i++){ d.set(p.getX(i), p.getY(i), p.getZ(i)).normalize(); const up = Math.max(0, d.y), sunward = Math.max(0, d.dot(SUN)), low = Math.pow(1 - up, 3);
      const col = new THREE.Color(0x9bb4cc).lerp(new THREE.Color(0xd9d2c4), low*.8).lerp(new THREE.Color(0xffc583), Math.pow(sunward, 6)*low*.95); if(d.y < -.02) col.multiplyScalar(.55); c.push(col.r, col.g, col.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const sk = add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors:true, side:THREE.BackSide, depthWrite:false }))); sk.position.set(X, -8, 0); sk.renderOrder = -5; }
  // the sun's disc, just clear of the sea, and a haze about it
  { const at = SUN.clone().multiplyScalar(200).add(new V3(X, -8, 0)), sun = add(new THREE.Mesh(new THREE.CircleGeometry(6.5, 32), new THREE.MeshBasicMaterial({ color:0xfff1d6 }))); sun.position.copy(at); sun.lookAt(X, 0, 0);
    const hz = add(new THREE.Mesh(new THREE.CircleGeometry(26, 32), new THREE.MeshBasicMaterial({ color:0xffc27a, transparent:true, opacity:.22, depthWrite:false }))); hz.position.copy(at).lerp(new V3(X, -8, 0), .005); hz.lookAt(X, 0, 0); }
  // smoke inland, north and west: four columns, each a stack of soft puffs widening and thinning as they rise, leaning a little with the land wind off the hills
  { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'), gr = c.createRadialGradient(32,32,2,32,32,31);
    gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.55,'rgba(255,255,255,.55)'); gr.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0,0,64,64); const puff = new THREE.CanvasTexture(cv);
    for(const [ax, d, h, lean] of [[-28, 150, 70, .12], [-52, 185, 90, .08], [-70, 130, 55, .15], [-17, 210, 85, .1]]){ const a = ax*Math.PI/180, bx = X + Math.sin(a)*d, bz = -Math.cos(a)*d;   // degrees west of north
      for(let k = 0; k < 16; k++){ const y = k/15, sp = add(new THREE.Sprite(new THREE.SpriteMaterial({ map:puff, color:0x8a8680, transparent:true, opacity:.55*(1 - y*.75), depthWrite:false })));
        sp.position.set(bx + y*y*h*lean, -12 + y*h, bz + Math.sin(y*7 + ax)*1.5); sp.scale.setScalar(3 + y*14); } } }
  const fires0 = fires.filter(f => f.grp === pl.group);
  let shown = null;
  function apply(on){ shown = on;
    for(const m of [N.sk, N.mn, N.hl, N.st]){ const i = pl.hide.indexOf(m); if(on && i >= 0) pl.hide.splice(i, 1); if(!on && i < 0) pl.hide.push(m); m.visible = !on && view === 'fp'; }
    for(const m of day){ const i = pl.hide.indexOf(m); if(on && i < 0) pl.hide.push(m); if(!on && i >= 0) pl.hide.splice(i, 1); m.visible = on && view === 'fp'; }
    // the moon becomes the sun: warm, low, from the east-north-east, its shadows long across the yard
    const ml = N.ml; if(on){ ml.color.set(0xffd2a0); ml.intensity = 4.2; ml.position.copy(SUN).multiplyScalar(60).add(new V3(X, 0, 0)); }
    else { ml.color.set(N.mlColor); ml.intensity = N.mlI; ml.position.copy(N.mlPos); }
    ml.target.position.set(X, 0, 0); ml.target.updateMatrixWorld();
    if(on){ N.hemi.color.set(0xb4c6dc); N.hemi.groundColor.set(0x5c4a38); N.hemi.intensity = 2.1; } else { N.hemi.color.set(N.hemiC); N.hemi.groundColor.set(N.hemiG); N.hemi.intensity = N.hemiI; }
    // the sea takes the morning
    if(Y.sea){ if(N.sea === undefined) N.sea = [Y.sea.material.color.getHex(), Y.sea.material.emissive.getHex()]; Y.sea.material.color.set(on ? 0x5a7c92 : N.sea[0]); Y.sea.material.emissive.set(on ? 0x24343e : N.sea[1]); }
    // the torches are out
    for(const f of fires0){ if(f.base0 === undefined) f.base0 = f.base; f.base = on ? 0 : f.base0; f.f.visible = !on && !f.paint; if(f.paint) for(const m of f.paint) m.visible = !on; }
    renderer.shadowMap.needsUpdate = true; }
  FORT.dawn = on => { fort.dawn = !!on; apply(fort.dawn); };
  if(L2) LV.tick.push(() => { if(!!fort.dawn !== shown) apply(!!fort.dawn); });
}
