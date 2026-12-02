let place = places.town;
const trans = { on:false, ph:0, t:0 };
const marks = [];
function doorMark(x,y,z){
  const g = new THREE.Group(); g.position.set(x,y,z); g.userData.y = y;
  g.add(new THREE.Mesh(new THREE.TorusGeometry(.42,.045,6,20), glow(0xffe2a0)));
  g.add(new THREE.Mesh(new THREE.OctahedronGeometry(.13), glow(0xffe2a0)));
  root.add(g); marks.push(g); return g;
}
function mkPlace(key, o){ const g = new THREE.Group(); g.visible = false; scene.add(g); return places[key] = Object.assign({key, group:g, cols:[], hide:[]}, o); }
function build(pl, fn){ const r = root, c = colliders; root = pl.group; colliders = pl.cols; fn(pl); root = r; colliders = c; }
function applyView(){ for(const k in places) for(const m of places[k].hide) m.visible = view === 'fp'; }
function showCard(t, sub){ $('cTitle').textContent = t; $('cSub').textContent = sub || ''; const c = $('card'); c.style.opacity = 1; clearTimeout(showCard.h); showCard.h = setTimeout(() => c.style.opacity = 0, 3400); }
function setPlace(key){
  for(const k in places) places[k].group.visible = k === key;
  place = places[key]; colliders = place.cols; SAVE.soon(); Music.set(key === 'cathedral' || key === 'glass' ? 'file' : (place.music || key)); $('where').textContent = place.label; applyView();
  for(const b of bolts) scene.remove(b.m); bolts.length = 0;
}
function travel(key,x,z,yaw){ if(trans.on) return; Death.inAt = [key,x,z,yaw]; if(!dlg.lines) hidePlate(); Object.assign(trans,{on:true,ph:0,t:0,key,x,z,yaw,z0:isoZoom}); $('prompt').style.display = 'none'; }
// Leaving: the plate is inked shut around Agrippa. Arriving: the new block is cut — line first, then hatching, then tint — as the view pulls back.
function stepTrans(dt){
  trans.t += dt; const u = postMat.uniforms;
  if(trans.ph === 0){
    const k = Math.min(1, trans.t/.75), e = k*k;
    u.iris.value = 1.5*(1-e); isoZoom = trans.z0*(1-.32*e); fpCam.fov = 72 - 22*e;
    if(k >= 1){ setPlace(trans.key); player.pos.set(trans.x,0,trans.z); player.hy = place.heightAt ? place.heightAt(trans.x, trans.z) : 0; player.pos.y = player.hy; player.yaw = trans.yaw; pitch = 0; player.walk = 0;
      trans.ph = 1; trans.t = 0; u.reveal.value = 0; if(!dream.noCard) showCard(place.title, place.sub); }
  } else {
    const k = Math.min(1, trans.t/2.8), e = 1 - Math.pow(1-k,3);
    u.iris.value = .04 + 1.9*Math.min(1,k*1.35); u.reveal.value = k;
    isoZoom = place.zoom*(.58 + .42*e); fpCam.fov = 72 + 24*(1-e);
    if(k >= 1){ trans.on = false; u.iris.value = 3; u.reveal.value = 1; isoZoom = place.zoom; fpCam.fov = 72; }
  }
  setIso(); fpCam.updateProjectionMatrix();
}
const DOORS = [];
function door(placeKey, x, z, label, toKey, tx, tz, tyaw, on, markY=2.9){ DOORS.push({ from:placeKey, x, z, to:toKey, on, label });
  const pl = places[placeKey], r = root; root = pl.group; const m = doorMark(x, markY, z); root = r;
  interactables.push({ place:placeKey, pos:new THREE.Vector3(x,0,z), r:2.7, on, label:() => label, act(){ travel(toKey,tx,tz,tyaw); } });
  return m;
}

/* ---------- journal & knowledge ---------- */
