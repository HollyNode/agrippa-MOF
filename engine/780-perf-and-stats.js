const Perf = (() => { const lists = {}, NL = 12; let lk = '', lights = [], lt = 0, acc = 0, cnt = 0, warm = 0, downs = 0; const wp = new THREE.Vector3();
  scene.updateMatrixWorld(true);
  for(const k in places){ const a = []; places[k].group.traverse(o => { if(o === places[k].group || o.isBone || o.isSkinnedMesh) return; a.push(o); }); const c = new Float64Array(a.length*10), par = a.map(o => o.parent);
    a.forEach((o, i) => { o.updateMatrix(); o.matrixAutoUpdate = false; const j = i*10, p = o.position, q = o.quaternion, sc = o.scale; c[j] = p.x; c[j+1] = p.y; c[j+2] = p.z; c[j+3] = q.x; c[j+4] = q.y; c[j+5] = q.z; c[j+6] = q.w; c[j+7] = sc.x; c[j+8] = sc.y; c[j+9] = sc.z; }); lists[k] = { a, c, par }; }
  function pre(){ const k = place.key, L = lists[k];
    // one place in the scene at a time
    for(const q in places){ const g = places[q].group; if(g.visible && g.parent !== scene) scene.add(g); else if(!g.visible && g.parent === scene) scene.remove(g); }
    // anything that has moved, turned, grown or changed hands since last frame gets its matrix rebuilt; the rest keep theirs
    if(L){ const a = L.a, c = L.c, par = L.par; for(let i=0, j=0; i<a.length; i++, j+=10){ const o = a[i], p = o.position, q = o.quaternion, sc = o.scale;
        if(c[j] !== p.x || c[j+1] !== p.y || c[j+2] !== p.z || c[j+3] !== q.x || c[j+4] !== q.y || c[j+5] !== q.z || c[j+6] !== q.w || c[j+7] !== sc.x || c[j+8] !== sc.y || c[j+9] !== sc.z || par[i] !== o.parent){
          c[j] = p.x; c[j+1] = p.y; c[j+2] = p.z; c[j+3] = q.x; c[j+4] = q.y; c[j+5] = q.z; c[j+6] = q.w; c[j+7] = sc.x; c[j+8] = sc.y; c[j+9] = sc.z; par[i] = o.parent; o.updateMatrix(); o.matrixWorldNeedsUpdate = true; } } }
    // the dozen lights that matter most from where you stand; the count is held steady so nothing has to be rebuilt as you walk
    if(k !== lk){ lk = k; lights = []; place.group.traverse(o => { if(o.isPointLight && !o.castShadow) lights.push(o); }); lt = 0; }
    if(--lt <= 0){ lt = 12; const cand = lights.filter(l => l.visible || l.userData.lp); if(cand.length <= NL){ for(const l of cand){ if(l.userData.lp){ l.userData.lp = false; l.visible = true; } } }
      else { for(const l of cand){ l.getWorldPosition(wp); const d2 = (wp.x-player.pos.x)**2 + (wp.z-player.pos.z)**2; l.userData.sc = (l.intensity + .01)/(d2 + 9)*(l.userData.lp ? 1 : 1.35); } cand.sort((x, y) => y.userData.sc - x.userData.sc);
        cand.forEach((l, i) => { const on = i < NL; if(on && l.userData.lp){ l.userData.lp = false; l.visible = true; } else if(!on && !l.userData.lp){ l.userData.lp = true; l.visible = false; } }); } } }
  // the first frame in a place draws all of it once, off screen and unseen, so that nothing has to be prepared for the graphics card later, mid-stride
  const warmed = {}; let rtW = null;
  function prewarm(){ const k = place.key; if(warmed[k]) return; warmed[k] = 1; try { const cam = view === 'iso' ? isoCam : fpCam, fc = [], hid = [], mask = cam.layers.mask; if(!rtW) rtW = new THREE.WebGLRenderTarget(64, 64);
      place.group.traverse(o => { if((o.isMesh || o.isPoints || o.isLine) && o.frustumCulled){ o.frustumCulled = false; fc.push(o); } });
      for(const o of (place.hide || [])){ if(o && !o.visible){ let lit = false; o.traverse(c => { if(c.isLight) lit = true; }); if(!lit){ o.visible = true; hid.push(o); } } }
      cam.layers.enableAll(); const bg = scene.background, tgt = renderer.getRenderTarget(); renderer.shadowMap.needsUpdate = true; renderer.setRenderTarget(rtW); renderer.render(scene, cam); scene.background = null; scene.overrideMaterial = hatchMat; renderer.render(scene, cam); scene.overrideMaterial = null; scene.background = bg; renderer.setRenderTarget(tgt);
      cam.layers.mask = mask; for(const o of fc) o.frustumCulled = true; for(const o of hid) o.visible = false; } catch(e){ console.warn('warm', e); } }
  // in first person, small things a long way off are left out: a quarter of the place is looked over each frame
  let fk = '', fi = 0, fpOn = false; const fc = new THREE.Vector3();
  function far(){ const k = place.key, L = lists[k]; if(!L) return; const fp = view === 'fp' && L.a.length > 2500; if(k !== fk || fp !== fpOn){ if(fpOn && lists[fk]) for(const o of lists[fk].a) if(o.userData.far){ o.userData.far = false; o.layers.set(0); } fk = k; fpOn = fp; fi = 0; } if(!fp) return;
    const a = L.a, n = Math.ceil(a.length/4), cx = fpCam.position.x, cy = fpCam.position.y, cz = fpCam.position.z; for(let c=0; c<n; c++, fi = (fi+1) % a.length){ const o = a[fi]; if(!o.isMesh) continue; const g = o.geometry; if(!g.boundingSphere) g.computeBoundingSphere(); const e = o.matrixWorld.elements, r = g.boundingSphere.radius*Math.max(Math.hypot(e[0],e[1],e[2]), Math.hypot(e[4],e[5],e[6]), Math.hypot(e[8],e[9],e[10]));
      if(r > 2.6){ continue; } fc.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld); const d = Math.hypot(fc.x-cx, fc.y-cy, fc.z-cz), out = d > 30 + r*46 + (o.userData.far ? 0 : 4); if(out !== !!o.userData.far){ o.userData.far = out; o.layers.set(out ? 1 : 0); } } }
  // if the picture cannot keep thirty frames a second, drop the detail a step, once or twice, and say so
  function watch(real){ if(!started || ended || trans.on || Death.on || SET.manualQ || downs >= 2 || document.hidden) return; warm += real; if(warm < 3) return; acc += real; cnt++; if(acc >= 4){ const avg = acc/cnt; acc = cnt = 0; if(avg > .038 && SET.q > .56){ SET.q = SET.q > .8 ? .75 : .55; downs++; warm = 0; applySet(); toast('Detail lowered to keep the night moving. You can change it under Pause.', 4200); } } }
  return { pre(){ pre(); prewarm(); far(); }, watch, lists, get lights(){ return lights; } }; })();

/* ================= the readout: what each frame costs, for tuning; F3 or the pause sheet ================= */
const Stats = (() => { const el = $('stats'), gl = renderer.getContext(), ext = gl.getExtension && gl.getExtension('EXT_disjoint_timer_query_webgl2'); let on = false, q = null, pend = null, gpu = 0, gpuN = 0, acc = 0, fr = 0, cu = 0, cr = 0, calls = 0, tris = 0, worst = 0, card = '';
  try { const d = gl.getExtension('WEBGL_debug_renderer_info'); card = d ? String(gl.getParameter(d.UNMASKED_RENDERER_WEBGL)).replace(/^ANGLE \(([^,]+), ([^,(]+).*$/, '$2').trim() : ''; } catch(e){}
  let g1 = 0, g2 = 0, out = { fps:0, gpu:0 };
  function show(v){ if(v === on) return; on = v; el.classList.toggle('on', on); renderer.info.autoReset = !on; if(!on) el.textContent = ''; acc = fr = cu = cr = worst = gpu = gpuN = 0; }
  function begin(){ if(!on) return; renderer.info.reset(); if(ext && !pend){ try { q = gl.createQuery(); gl.beginQuery(ext.TIME_ELAPSED_EXT, q); } catch(e){ q = null; } } }
  function end(real, upd, ren){ if(!on) return; if(q){ try { gl.endQuery(ext.TIME_ELAPSED_EXT); pend = q; } catch(e){} q = null; }
    else if(pend){ try { if(gl.getQueryParameter(pend, gl.QUERY_RESULT_AVAILABLE)){ if(!gl.getParameter(ext.GPU_DISJOINT_EXT)){ gpu += gl.getQueryParameter(pend, gl.QUERY_RESULT)/1e6; gpuN++; } gl.deleteQuery(pend); pend = null; } } catch(e){ pend = null; } }
    acc += real; fr++; cu += upd; cr += ren; worst = Math.max(worst, real); calls += renderer.info.render.calls; tris += renderer.info.render.triangles;
    if(acc >= .5){ const fps = fr/acc, g = gpuN ? gpu/gpuN : 0; if(gpuN){ g1 = g; } out = { fps, gpu:g1 }; const W = renderer.domElement.width, H = renderer.domElement.height, low = g1*12 + cu/fr*2.2 + cr/fr*2.2;
      el.innerHTML = `<b>${fps.toFixed(0)}</b> frames a second <i>(${(1000/fps).toFixed(1)} ms, worst ${(worst*1000).toFixed(0)} ms${SET.fps ? ', held to ' + SET.fps : ''})</i>\n` +
        `game <b>${(cu/fr).toFixed(2)}</b> ms   drawing, processor <b>${(cr/fr).toFixed(2)}</b> ms   drawing, graphics card <b>${ext ? (g1 ? g1.toFixed(2) : '…') : 'n/a'}</b> ms\n` +
        `draw calls <b>${Math.round(calls/fr)}</b>   triangles <b>${(tris/fr/1000).toFixed(0)}k</b> <i>(averaged, shadows included)</i>   lights <b>${Perf.lights.filter(l => l.visible).length}</b>   picture <b>${W}×${H}</b> <i>(detail ${SET.q})</i>\n` +
        `<i>${card || 'graphics card unknown'} · ${place.key} · ${view} · sound and pictures ${LOADED.n}/${LOADED.of}${LOADED.busy ? ', fetching' : ''} · last save took ${SAVE.ms.toFixed(0)} ms</i>` + (g1 ? `\nrough guess for laptop built-in graphics: <b>${low.toFixed(0)}</b> ms a frame <i>(about ${(1000/Math.max(low,1)).toFixed(0)} a second)</i>` : '');
      acc = fr = cu = cr = worst = gpu = gpuN = calls = tris = 0; } }
  return { show, begin, end, get on(){ return on; }, get out(){ return out; } }; })();

/* ================= finding the way: where the task in hand is, an arrow to it on request, a plan of the town, and each key taught when it is first wanted ================= */
