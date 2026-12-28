/* ================= Level 2, Act I: the crossbow (stage C1 of docs/briefs/L2-01-black-fort.md) =================
   R raises it, and raising it puts the game in first person; a tap of R lowers it again and gives back the view it came from.
   Held up and empty, hold R to span it (about 1.5 s, standing still) and lay a bolt. Strike (click or Space) looses. One bolt at a time.
   A bolt drops a little with range. It hits what has registered itself in FORT.targets: men, lamps (put out) and taut ropes (cut).
   While it is up the Sigil cannot be cast (Matt: intended) and the sword stays sheathed.
   Aim (section 8.1 of the brief): once spanned, four ticks show the shot's spread and the bolt goes somewhere inside them; they open with
   spanning and moving and close over about a second when he is still, tightest crouched. Over a man, a lamp or a taut rope the ticks turn to
   an X with a dot. At range a small mark below the centre shows where the bolt will fall. Holding the right mouse button zooms modestly. */
const XB = { STRING:.8,   // Ruprecht's better string (the wager's prize, L2-02): spanning takes this share of the time. Matt to confirm the number
  up:false, loaded:false, span:0, held:-1, from:'iso', fp:null, anchors:{}, flying:[] };
FORT.targets = [];       // { place, live(), hit(a, b) -> distance along a->b or null, act(point, dir) }
{ const L2 = LEVEL.key === 'valencia', V3 = THREE.Vector3, G9 = 2, SPEED = 55, SPAN = 1.5, TAP = .25;
  const wood = L(0x5c4128), dark = L(0x2a2018), steel = L(0x8a8a90), cord = L(0xcfc4aa);
  // ---- the bow in his hands, first person: tiller along -z, the prod across its head, the string, the nut, a bolt when one is laid
  const g = new THREE.Group(); g.visible = false; fpCam.add(g); XB.fp = g;
  box(.06,.07,.78,wood,0,0,-.2,g,false); box(.05,.11,.16,wood,0,-.07,.12,g,false);                      // tiller, and the butt under the cheek
  const prod = []; for(const s of [-1,1]){ const p = box(.42,.035,.05,steel,s*.2,.01,-.57,g,false); p.rotation.y = s*.16; prod.push(p); }
  box(.04,.05,.06,dark,0,.045,-.1,g,false);                                                              // the nut
  const str = [box(.006,.006,.3,cord,-.2,.02,-.4,g,false), box(.006,.006,.3,cord,.2,.02,-.4,g,false)];
  const bolt = box(.018,.018,.42,dark,0,.055,-.32,g,false); box(.03,.03,.06,steel,0,.055,-.55,bolt,false).position.set(0,0,-.22);
  // a bolt lit at a torch (brief L2-03, section 4): it burns about twelve seconds, then is an ordinary bolt again. XB.lit is the seconds left
  const flameM = glow(0xffa040), flame = new THREE.Mesh(new THREE.OctahedronGeometry(.035, 0), flameM); flame.position.set(0, .02, -.24); flame.scale.y = 1.8; bolt.add(flame); flame.visible = false; noHatch.push(flame);
  const stir = box(.14,.02,.02,steel,0,-.02,-.62,g,false);
  // where his hands go: the right round the tiller behind the nut, the left under the fore-end. Each anchor's +y runs along the tiller, as a haft lies in the hand
  for(const [k, z] of [['r', .02], ['l', -.36]]){ const a = new THREE.Object3D(); a.position.set(0, -.04, z); a.rotation.set(-Math.PI/2, 0, k === 'r' ? 0 : Math.PI); g.add(a); XB.anchors[k] = a; }
  XB.hand = (k, G, Qh) => { const a = XB.anchors[k]; G.copy(a.position).applyQuaternion(g.quaternion).add(g.position); Qh.copy(g.quaternion).multiply(a.quaternion); };
  // ---- slung on his back, third person
  const back = new THREE.Group(); box(.06,.07,.8,wood,0,0,0,back,false); box(.85,.035,.05,steel,0,0,-.36,back,false); back.position.set(0,1.2,-.36); back.rotation.set(Math.PI/2 - .1,0,.5); back.visible = false; pm.add(back);   // flat across his back: the tiller upright, the prod on a slant
  // ---- the readout: bolts in the quiver, and the state of the bow while it is up
  const hud = document.createElement('div'); hud.id = 'xb'; hud.innerHTML = '<span></span><i><b></b></i>'; $('hud').appendChild(hud);
  // ---- raising and lowering
  const raise = () => { if(XB.up || !fort.xbow || dlg.lines || trans.on || Death.on) return; XB.up = true; XB.from = view; if(view !== 'fp') toggleView(); swordFP.visible = false; $('cross').style.display = 'none'; };
  const lower = () => { if(!XB.up) return; XB.up = false; XB.span = 0; if(XB.from === 'iso' && view === 'fp') toggleView(); else swordFP.visible = view === 'fp' && player.sword; $('cross').style.display = view === 'fp' ? 'block' : 'none'; xc.style.display = 'none'; };
  XB.raise = raise; XB.lower = lower;
  // ---- aim: the spread (half-angle, radians) for each state; the zoom narrows the view from 72 to 52 degrees and slows turning to match
  const SPREAD = { wide:.06, moving:.045, still:.012, crouched:.005 }, FOV = 72, ZFOV = 52;
  Object.assign(XB, { SPREAD, spread:SPREAD.wide, zoom:false, on:null, dist:0, px:0, pz:0, last:null });
  canvas.addEventListener('mousedown', e => { if(e.button === 2) XB.zoom = true; });
  window.addEventListener('mouseup', e => { if(e.button === 2) XB.zoom = false; }); window.addEventListener('blur', () => { XB.zoom = false; });
  LV.look = () => XB.up ? fpCam.fov/FOV : 1;
  const xc = document.createElement('div'); xc.id = 'xbc'; xc.innerHTML = '<i></i><i></i><i></i><i></i><b></b><u></u>'; $('hud').appendChild(xc);
  const ticks = [...xc.querySelectorAll('i')], dropM = xc.querySelector('u');
  // what is under the crosshair, along the line of sight: the first wall or ground, and any mark a bolt can act on before it
  const eye = new V3(), fwd = new V3();
  const probe = () => { fpCam.getWorldPosition(eye); fwd.set(0,0,-1).applyQuaternion(fpCam.quaternion); let solid = 60;   // 60 m: nothing there (the sky), so no range and no drop mark
    for(let t = .4; t < 60; t += .3){ const x = eye.x + fwd.x*t, y = eye.y + fwd.y*t, z = eye.z + fwd.z*t; if(y < (place.heightAt ? place.heightAt(x, z) : 0) || FORT.shotStops({ x, y, z })){ solid = t; break; } }
    let on = null, bt = solid + .01; const far = eye.clone().addScaledVector(fwd, solid);
    for(const T of FORT.targets){ if(T.place !== place.key || (T.live && !T.live())) continue; const t = T.hit(eye, far, fwd, solid); if(t !== null && t < bt){ bt = t; on = T; } }
    XB.on = on; XB.dist = on ? bt : solid; };
  LV.key.push(e => { if(!L2 || !fort.xbow) return false;
    if(e.code === 'KeyR'){ XB.held = 0; XB.wasUp = XB.up; raise(); return true; }
    if(e.code === 'KeyV' && XB.up){ XB.from = 'iso'; lower(); return true; }
    return false; });
  LV.climb.push(() => { if(XB.up) lower(); });                         // taking hold of a ladder, he puts the bow away (255-climb)
  LV.atk = () => { if(!XB.up) return false; if(XB.loaded && XB.span >= 1) loose(); return true; };
  LV.cast = () => XB.up;
  LV.slow = () => !XB.up ? 1 : XB.held >= TAP && !XB.loaded ? 0 : .6;
  // ---- loosing, and the flight: from the eye along the line of sight, so the crosshair is honest; it falls 2 m/s², so about 13 cm at 20 m
  const loose = () => { const lit = XB.lit > 0; XB.lit = 0; XB.loaded = false; XB.span = 0; const s = XB.spread*Math.sqrt(Math.random()), th = Math.random()*Math.PI*2; XB.last = { spread:XB.spread, off:s, eye:fpCam.getWorldPosition(new V3()), dir:new V3(0,0,-1).applyQuaternion(fpCam.quaternion) };
    const d = new V3(Math.tan(s)*Math.cos(th), Math.tan(s)*Math.sin(th), -1).normalize().applyQuaternion(fpCam.quaternion), p = fpCam.getWorldPosition(new V3()).addScaledVector(d, .4);
    const m = box(.02,.02,.45,dark,0,0,0,scene,false); m.position.copy(p); if(lit){ const fl = new THREE.Mesh(flame.geometry, flameM); fl.scale.setScalar(3); fl.position.z = .2; m.add(fl); }
    XB.flying.push({ m, p, lit, shot:XB.last, v:d.multiplyScalar(SPEED), life:2.2, stuck:0, place:place.key }); g.position.z += .05; };
  // what stops a bolt at a point: any collider, up to the height a man cannot see over. A collider may say how high it stands (shotTop: the fort wall, whose walk is above it) or leave a gap (gap: the shed's slits)
  FORT.shotStops = q => { for(const c of colliders) if(!c.off && q.x > c.x0 && q.x < c.x1 && q.z > c.z0 && q.z < c.z1 && q.y < (c.shotTop === undefined ? 13 : c.shotTop) && !(c.gap && q.y > c.gap[0] && q.y < c.gap[1])) return true; return false; };
  const a = new V3(), b = new V3(), dir = new V3();
  const fly = dt => { for(let i = XB.flying.length-1; i >= 0; i--){ const f = XB.flying[i];
      if(f.stuck){ f.stuck -= dt; if(f.stuck <= 0 || f.place !== place.key){ scene.remove(f.m); XB.flying.splice(i,1); } continue; }
      f.life -= dt; a.copy(f.p); f.v.y -= G9*dt; f.p.addScaledVector(f.v, dt); b.copy(f.p); dir.subVectors(b, a); const len = dir.length(); dir.normalize();
      let best = null, bt = 1e9; for(const T of FORT.targets){ if(T.place !== place.key || (T.live && !T.live())) continue; const t = T.hit(a, b, dir, len); if(t !== null && t < bt){ bt = t; best = T; } }
      // the first solid thing on the way: a wall (taller than he can see over) or the ground
      // tested every 10 cm, so a long frame cannot carry the wall in front of a mark hung just before it
      let solid = null; const n = Math.max(1, Math.ceil(len/.1)); for(let k = 1; k <= n; k++){ const q = a.clone().addScaledVector(dir, len*k/n), fl = place.heightAt ? place.heightAt(q.x, q.z) : 0; if(q.y < fl + .02 || FORT.shotStops(q)){ solid = len*k/n; break; } }
      if(best && (solid === null || bt <= solid + .01)){ const pt = a.clone().addScaledVector(dir, bt); best.act(pt, dir.clone(), f); scene.remove(f.m); XB.flying.splice(i,1); continue; }
      if(solid !== null || f.life <= 0 || f.place !== place.key){ if(f.lit){ f.lit = false; f.m.remove(f.m.children[f.m.children.length - 1]); }   // lit, it goes out on anything but the wagon's tilt
        f.p.copy(a).addScaledVector(dir, solid || 0); f.stuck = solid !== null ? 8 : .01; }
      f.m.position.copy(f.p); f.m.lookAt(f.p.clone().add(dir)); } };
  // ---- geometry for the targets: the distance along a segment at which it passes within r of a point, or of another segment
  FORT.hitSphere = (c, r) => (a, b, d, len) => { const t = clamp(c.clone().sub(a).dot(d), 0, len), q = a.clone().addScaledVector(d, t); return q.distanceTo(c) <= r ? t : null; };
  // the closest approach of the bolt's step a->b to a rope p->q (Ericson, Real-Time Collision Detection, 5.1.9)
  FORT.hitRope = (p, q, r) => (a, b, d, len) => { const d1 = b.clone().sub(a), d2 = q.clone().sub(p), w = a.clone().sub(p), A = d1.dot(d1), E = d2.dot(d2), F = d2.dot(w), C = d1.dot(w), B = d1.dot(d2), den = A*E - B*B;
    let s = den > 1e-9 ? clamp((B*F - C*E)/den, 0, 1) : 0, t = (B*s + F)/E; if(t < 0){ t = 0; s = clamp(-C/A, 0, 1); } else if(t > 1){ t = 1; s = clamp((B - C)/A, 0, 1); }
    return a.clone().addScaledVector(d1, s).distanceTo(p.clone().addScaledVector(d2, t)) <= r ? s*len : null; };
  FORT.hitMan = e => (a, b, d, len) => { const n = Math.max(8, Math.ceil(len/.15)); for(let k = 0; k <= n; k++){ const t = len*k/n, q = a.clone().addScaledVector(d, t); if(q.y > e.pos.y && q.y < e.pos.y + 1.95 && Math.hypot(q.x - e.pos.x, q.z - e.pos.z) < .36) return t; } return null; };
  // men: whoever is up and in this place. A bolt does what a blow does; it does not kill (Level 1's rule: only the six guards inside the fort can die, and only by the strike from behind)
  const menTarget = { get place(){ return place.key; }, live:() => true, hit(a, b, d, len){ let bt = null; this.e = null; for(const e of enemies){ if(e.dead || e.kind !== 'man' || (e.place || 'town') !== place.key || !e.g.visible) continue; const t = FORT.hitMan(e)(a, b, d, len); if(t !== null && (bt === null || t < bt)){ bt = t; this.e = e; } } return bt; },
    act(pt, d){ const e = this.e; if(!e) return; if(e.onBolt) return e.onBolt(pt, d); hurtEnemy(e, 30 + player.level*4, d.setY(0).normalize()); } };
  FORT.targets.push(menTarget);
  // ---- the quarry's three marks (scene 2): a wineskin at 10 m, a lit lantern at 20 m, a taut rope holding up a sack at 15 m. FORT.q.hits counts them for fort-04 (stage D)
  { const Q = FORT.q; Q.hits = {}; const mark = (k, T) => FORT.targets.push(Object.assign({ place:'fortQuarry', live:() => !Q.hits[k] }, T, { act(pt, d){ Q.hits[k] = true; T.act(pt, d); } }));
    mark('skin', { hit:FORT.hitSphere(Q.skin.position, .28), act(){ Q.skin.scale.set(.8,.6,.5); Q.skin.position.y -= .25; } });
    mark('lantern', { hit:FORT.hitSphere(Q.lantern.position, .2), act(){ Q.lantern.visible = false; Q.lanternLight.intensity = 0; } });
    const rp = Q.rope.position; mark('rope', { hit:FORT.hitRope(new V3(rp.x, rp.y-.55, rp.z), new V3(rp.x, rp.y+.55, rp.z), .09), act(){ Q.rope.visible = false; Q.sackFall = .001; } }); }
  // ---- the alarm bell's rope, under the wall (scene 3): cut, and the bell cannot be rung. fort.bellCut is carried out of the act
  { const W = FORT.w; FORT.targets.push({ place:'fortWall', live:() => !fort.bellCut, hit:FORT.hitRope(W.ropeEnds[0], W.ropeEnds[1], .09), act(){ fort.bellCut = true; } }); }
  LV.tick.push((dt, time) => { if(!L2) return;
    // R held: past a tap, on an empty bow, it spans; let go short and the span is lost; a tap on a raised bow lowers it
    if(XB.held >= 0){ if(keys.KeyR){ XB.held += dt; if(XB.up && !XB.loaded && XB.held >= TAP && fort.bolts > 0 && !dlg.lines && !trans.on){ XB.span = Math.min(1, XB.span + dt/(SPAN*(fort.string ? XB.STRING : 1))); if(XB.span >= 1){ XB.loaded = true; fort.bolts--; XB.spread = SPREAD.wide; } } }
      else { if(XB.held < TAP && XB.wasUp) lower(); else if(!XB.loaded) XB.span = 0; XB.held = -1; } }
    if(XB.up && (dlg.lines || trans.on || Death.on || view !== 'fp')) lower();
    // the bow in his hands: held to the eye; while spanning, down at the stirrup and drawn back; a kick when it looses
    const sp = XB.held >= TAP && !XB.loaded ? 1 : 0, k = Math.min(1, dt*10); g.visible = XB.up && view === 'fp';
    g.position.x += ((sp ? .05 : .09) - g.position.x)*k; g.position.y += ((sp ? -.26 : -.2) - g.position.y)*k; g.position.z += ((sp ? -.4 : -.36) - g.position.z)*k;
    g.rotation.x += ((sp ? -.42 : .02) - g.rotation.x)*k; g.rotation.z += ((sp ? .15 : 0) - g.rotation.z)*k;
    const draw = XB.loaded ? 1 : XB.span, nz = -.57 + draw*.47; for(const s of [0,1]){ const sx = s ? .38 : -.38, m = str[s], dx = -sx, dz = nz - (-.6), l = Math.hypot(dx, dz); m.position.set(sx/2, .03, (-.6 + nz)/2); m.scale.z = l/.3; m.rotation.y = Math.atan2(dx, dz); }
    XB.lit = XB.loaded ? Math.max(0, (XB.lit || 0) - dt) : 0; flame.visible = XB.lit > 0; if(flame.visible) flame.scale.set(1 + Math.sin(time*31)*.3, 1.8 + Math.sin(time*23)*.5, 1);
    bolt.visible = XB.loaded; stir.visible = true; back.visible = fort.xbow && !XB.up;
    // aim: the spread opens fast and settles over about a second; the zoom; the ticks, what they are on, and the drop
    { const mv = Math.hypot(player.pos.x - XB.px, player.pos.z - XB.pz)/Math.max(dt, 1e-4); XB.px = player.pos.x; XB.pz = player.pos.z;
      const goal = mv > .4 ? SPREAD.moving : player.crouch ? SPREAD.crouched : SPREAD.still; XB.spread += (goal - XB.spread)*Math.min(1, dt*(goal > XB.spread ? 10 : 3.5));
      if(!trans.on){ const want = XB.up && XB.zoom && view === 'fp' ? ZFOV : FOV; if(fpCam.fov !== want){ fpCam.fov += (want - fpCam.fov)*Math.min(1, dt*12); if(Math.abs(fpCam.fov - want) < .05) fpCam.fov = want; fpCam.updateProjectionMatrix(); } }
      if(XB.up && view === 'fp') $('cross').style.display = 'none';
      const show = XB.up && XB.loaded && view === 'fp'; xc.style.display = show ? 'block' : 'none';
      if(show){ probe(); const px = innerHeight/2/Math.tan(fpCam.fov*Math.PI/360), r = Math.max(3, Math.tan(XB.spread)*px); xc.classList.toggle('on', !!XB.on);
        ticks.forEach((t, i) => { t.style.transform = `translate(-50%,-50%) rotate(${i*Math.PI/2 + (XB.on ? Math.PI/4 : 0)}rad) translateY(${-(r + 4)}px)`; });
        const d = XB.dist, drop = .5*G9*(d/SPEED)**2, dp = d > 12 && d < 60 ? drop/d*px : 0; XB.dropPx = dp; dropM.style.display = dp > 3 ? 'block' : 'none'; dropM.style.transform = `translate(-50%,${dp}px)`; } }
    // the readout
    hud.style.display = fort.xbow ? 'block' : 'none'; if(fort.xbow){ hud.firstChild.textContent = fort.bolts + (fort.bolts === 1 ? ' bolt' : ' bolts') + (XB.up ? (XB.loaded ? ' · laid' : ' · hold R to span') : ''); hud.querySelector('b').style.width = (XB.up && !XB.loaded ? XB.span*100 : 0) + '%'; }
    // the quarry's sack, falling when its rope is cut
    const Q = FORT.q; if(Q.sackFall){ Q.sackFall = Math.min(1, Q.sackFall + dt*3); Q.sack.position.y = 1.3 - 1.0*Q.sackFall*Q.sackFall; }
    FORT.w.rope.visible = !fort.bellCut;
    fly(dt); });
}
