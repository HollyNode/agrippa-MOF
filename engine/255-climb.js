/* ================= Ladders climbed within a place, and ledges (brief L2-02, A3 and A4) =================
   A level opts in, place by place: ladder() puts a ladder in a place, and the place's height map (heightField) raises the ledges it leads to.
   Nothing here does anything in a place without ladders, so Level 1 is untouched.

   Ledges (A4). A ledge is a raised rectangle of the place's height map, not a collider. Agrippa climbs .34 at a step (750-update), so the edge of a ledge
   is a wall from below and a drop he will not take from above: no jumping, no falling. A collider is flat (it ignores height), so one at the foot of a ledge
   would also stop a man standing on top; give such a collider a top (collide's fifth argument) and it stops only those standing lower than that.

   On a ladder (A3): W up, S down. He faces the ladder; in first person he can look about a little (CLIMB.look either way) and up and down. He cannot draw,
   guard, shoot or cast. At the top or the foot he steps off by himself. Overhead, the camera rises and falls with him in a place that has ladders, so he
   stays in the middle of the frame however high he climbs (climbCamY). Sebastian does not climb: in a place with ladders he follows only on Agrippa's own
   level and keeps to its height; while Agrippa is on a ladder or on another level, he waits where he is, turned toward him (climbSeb). */
const CLIMB = { speed:1.7, back:.4, look:.95, stand:.75, camY:0, r:.32 };
const LADDER_M = new THREE.MeshLambertMaterial({ color:0x7a5a3a });

// can a man whose feet are at height hy stand at (x, z)? In a place with ladders, the floor must be his level under his whole body (CLIMB.r about him), so he does
// not walk half into a rock face; elsewhere only the point he stands on is asked, as it always was
function stepOk(x, z, hy){ const H = place.heightAt, r = place.ladders ? CLIMB.r : 0; if(Math.abs(H(x, z) - hy) > .34) return false;
  return !r || (Math.abs(H(x+r, z) - hy) <= .34 && Math.abs(H(x-r, z) - hy) <= .34 && Math.abs(H(x, z+r) - hy) <= .34 && Math.abs(H(x, z-r) - hy) <= .34); }
// a place's height map from rectangles [x0, z0, x1, z1, h]; where they overlap, the highest wins
function heightField(rects, base=0){ return (x, z) => { let h = base; for(const r of rects) if(x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3] && r[4] > h) h = r[4]; return h; }; }

// a ladder in place key, its rails standing on foot (a point on the lower floor) and reaching top (a point at the height of the upper floor), climbed facing yaw.
// The rails go on a metre above the top, to be held while stepping off. o.label: the prompt at either end ('Climb')
function ladder(key, foot, top, yaw, o={}){
  const pl = places[key], d = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), side = new THREE.Vector3(d.z, 0, -d.x);
  const L = { pl, key, foot:foot.clone(), top:top.clone(), yaw, d, len:Math.max(.5, top.y - foot.y),
    footStand:foot.clone().addScaledVector(d, -CLIMB.stand), topStand:top.clone().addScaledVector(d, CLIMB.stand) };
  L.footStand.y = foot.y; L.topStand.y = top.y;
  // two rails and the rungs, one geometry
  const P = [], N = [], add = (g, a, b) => { const m = new THREE.Vector3().subVectors(b, a), len = m.length(); g.scale(1, len, 1); g.translate(0, len/2, 0);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0), m.normalize())); g.translate(a.x, a.y, a.z); g = g.toNonIndexed();
      P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); g.dispose(); },
    up = new THREE.Vector3().subVectors(top, foot), reach = up.clone().multiplyScalar((L.len + 1)/L.len), w = .23;
  for(const s of [-1, 1]){ const a = foot.clone().addScaledVector(side, s*w); add(new THREE.BoxGeometry(.07, 1, .06), a, a.clone().add(reach)); }
  for(let y = .3; y < L.len + .05; y += .3){ const c = foot.clone().addScaledVector(up, y/L.len); add(new THREE.CylinderGeometry(.022, .022, 1, 5), c.clone().addScaledVector(side, -w), c.clone().addScaledVector(side, w)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  const mesh = new THREE.Mesh(g, o.mat || LADDER_M); mesh.castShadow = mesh.receiveShadow = true; pl.group.add(mesh); L.mesh = mesh;
  // a prompt at either end, offered only to a man standing on that end's floor
  const lab = () => o.label || 'Climb', level = y => !player.climb && Math.abs((player.hy || 0) - y) < .5;
  interactables.push({ place:key, pos:L.footStand, r:1.4, label:lab, on:() => level(L.foot.y), act(){ climbOn(L, 0); } });
  interactables.push({ place:key, pos:L.topStand, r:1.4, label:lab, on:() => level(L.top.y), act(){ climbOn(L, 1); } });
  (pl.ladders = pl.ladders || []).push(L); return L;
}
// where he stands on ladder L at t (0 the foot, 1 the top): in front of the rails, his feet on the rung
function climbAt(L, t, out){ out.lerpVectors(L.foot, L.top, t).addScaledVector(L.d, -CLIMB.back); out.y = L.foot.y + (L.top.y - L.foot.y)*t; return out; }
function climbOn(L, t){ if(player.climb) return; player.crouch = false; for(const f of LV.climb) f();
  player.climb = { L, t, ph:'mount', k:0, dur:t ? .45 : .3, a:player.pos.clone(), b:climbAt(L, t, new THREE.Vector3()) }; }
function climbOff(C, to, y){ C.ph = 'off'; C.k = 0; C.dur = .4; C.a = player.pos.clone(); C.b = to.clone(); C.b.y = y; }
// each frame while he is on a ladder, in place of walking (750-update). free: nothing (a conversation, a menu, a cut-scene) is holding him
function climbStep(dt, free){ const C = player.climb, L = C.L, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  if(place !== L.pl){ player.climb = null; return; }
  if(C.ph === 'on'){ const f = free ? (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0) : 0;
    C.t = clamp(C.t + f*CLIMB.speed/L.len*dt, 0, 1); player.walk += Math.abs(f)*dt*5; climbAt(L, C.t, player.pos);
    if(f > 0 && C.t >= 1) climbOff(C, L.topStand, L.top.y); else if(f < 0 && C.t <= 0) climbOff(C, L.footStand, L.foot.y); }
  else { C.k = Math.min(1, C.k + dt/C.dur); const e = C.k*C.k*(3 - 2*C.k); player.pos.lerpVectors(C.a, C.b, e);
    if(C.k >= 1){ if(C.ph === 'mount') C.ph = 'on'; else { player.climb = null; player.hy = place.heightAt ? place.heightAt(player.pos.x, player.pos.z) : C.b.y; player.pos.y = player.hy; player.walk = 0; } } }
  if(view === 'fp' && C.ph === 'on') player.yaw = L.yaw + clamp(wrap(player.yaw - L.yaw), -CLIMB.look, CLIMB.look);
  else player.yaw += wrap(L.yaw - player.yaw)*Math.min(1, dt*10);
}
// overhead, the height the camera looks at: his own, eased, in a place with ladders; the floor everywhere else
function climbCamY(dt){ const want = place.ladders ? player.pos.y : 0; CLIMB.camY = Math.abs(want - CLIMB.camY) > 8 ? want : CLIMB.camY + (want - CLIMB.camY)*Math.min(1, dt*6); return CLIMB.camY; }
// Sebastian in a place with ladders (called from his own update, after orders): returns true when it has moved him
function climbSeb(dt, time){ if(!place.ladders || !place.heightAt || seb.hold) return false;
  const s = seb.g.position, H = place.heightAt, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  if(seb.away || Math.hypot(s.x - player.pos.x, s.z - player.pos.z) > 30){ s.set(player.pos.x - 1.2, 0, player.pos.z + 1.2); resolve(s, .4); seb.away = false; }   // as Level 1 does: too far behind, he catches up
  const sh = H(s.x, s.z), same = !player.climb && Math.abs((player.hy || 0) - sh) < .5, dx = player.pos.x - s.x, dz = player.pos.z - s.z, d = Math.hypot(dx, dz);
  let moving = false;
  if(same && d > 2.3){ const st = Math.min(6.2, 2.5 + d)*dt, nx = s.x + dx/d*st, nz = s.z + dz/d*st, ok = (x, z) => stepOk(x, z, sh);
    if(ok(nx, nz)){ s.x = nx; s.z = nz; } else if(ok(nx, s.z)) s.x = nx; else if(ok(s.x, nz)) s.z = nz;
    resolve(s, .4); moving = true; seb.g.rotation.y = Math.atan2(dx, dz); }
  else seb.g.rotation.y += wrap(Math.atan2(dx, dz) - seb.g.rotation.y)*Math.min(1, dt*3);
  s.y = H(s.x, s.z) + (moving ? Math.abs(Math.sin(time*9))*.05 : 0);
  seb.arm.rotation.x += (0 - seb.arm.rotation.x)*Math.min(1, dt*7);
  return true;
}
// on a ladder, the keys for the crossbow, crouching, guarding, striking and the Will do nothing; a level adds to LV.climb what must be put away as he takes hold
LV.climb = [];
LV.key.push(e => !!player.climb && ['KeyR', 'KeyC', 'KeyQ', 'KeyF', 'Space'].includes(e.code));
