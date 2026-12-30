/* ================= Level 2, Act I: orders to Sebastian (stage C3 of docs/briefs/L2-01-black-fort.md) =================
   T, with Agrippa looking at something (first person: the middle of the view; overhead: the mouse):
     at a thing that can be held (the windlass)   he goes to it and holds it          "I have it."
     at a spot on the ground                       he goes there and keeps there       "I'll keep here."
     at Sebastian himself, or at nothing           he follows again, letting go        "With you."   (or, if he is already following, keeps where he stands)
   If he cannot walk there in a straight line (a wall, a drop, water over it, too far) he says so and stays as he was: "I can't reach that."
   The barks are the four approved in section 6 of the brief, shown in the existing on-screen form.
   He walks straight, as he does in Level 1; there is no path-finding. The order is kept in fort.order, so a save keeps it, and while he
   holds the windlass in the cistern he stays there when Agrippa goes on: the water stays down behind him (scene 5). */
FORT.holds = [{ key:'windlass', place:'fortCistern', at:FORT.c.windlass.pos, hold:FORT.c.windlass.hold, yaw:FORT.c.windlass.holdYaw }];
{ const L2 = LEVEL.key === 'valencia', V3 = THREE.Vector3, SPEED = 3.4, REACH = 24;
  const BARK = { wait:'order-01', follow:'order-02', hold:'order-03', cannot:'order-04' };   // the words are in the quarry's table (799j)
  const bark = k => FORT.bark(BARK[k], 2400);
  const floorAt = (x, z) => place.heightAt ? place.heightAt(x, z) : 0;
  // the water over a spot, in the cistern: he will not wade into it
  const wet = (x, z) => place.key === 'fortCistern' && FORT.c.yAt(fort.lv) > floorAt(x, z) + .3;
  // can he walk straight from a to b? No wall, no step over .34 (the rule Agrippa's feet keep), no water over the way
  const reach = (a, b) => { const d = Math.hypot(b.x - a.x, b.z - a.z); if(d > REACH) return false; const n = Math.max(1, Math.ceil(d/.2)); let h0 = floorAt(a.x, a.z);
    for(let i = 1; i <= n; i++){ const x = a.x + (b.x - a.x)*i/n, z = a.z + (b.z - a.z)*i/n, h = floorAt(x, z); if(blocked(x, z) || Math.abs(h - h0) > .34 || wet(x, z)) return false; h0 = h; } return true; };
  const here = () => place.sebStays ? false : fort.order ? fort.order.place === place.key : !!(metSeb && place.follow && seb.g.parent === place.group);
  // ---- what he is looking at
  const sph = new THREE.Sphere(), hitAt = new V3(), rc = new THREE.Raycaster();
  const look = () => { let r; if(view === 'fp'){ rc.set(fpCam.getWorldPosition(new V3()), new V3(0,0,-1).applyQuaternion(fpCam.quaternion)); } else rc.setFromCamera(mouse, isoCam); r = rc.ray;
    let best = null, bd = 1e9; const near = (kind, c, rad, o) => { sph.set(c, rad); if(r.intersectSphere(sph, hitAt)){ const d = hitAt.distanceTo(r.origin); if(d < bd){ bd = d; best = { kind, o, p:c.clone() }; } } };
    if(here()) near('seb', seb.g.position.clone().setY(seb.g.position.y + 1), .6);
    for(const H of FORT.holds) if(H.place === place.key) near('hold', H.at.clone().setY(H.at.y + .9), .8, H);
    // the ground, only if he is not looking at Sebastian or a thing to hold (those win: the floor under a windlass is not what he means)
    // walked out along the line of sight, first person; met on the plane of his feet, overhead
    if(best) return best;
    if(view === 'fp'){ const q = r.origin.clone(), st = r.direction.clone().multiplyScalar(.2); for(let i = 0; i < 100; i++){ q.add(st); const h = floorAt(q.x, q.z);
        if(blocked(q.x, q.z) && q.y < h + 3){ q.sub(st); break; } if(q.y <= h){ break; } }
      const d = q.distanceTo(r.origin); if(d < bd && d < 20){ bd = d; best = { kind:'spot', p:new V3(q.x, floorAt(q.x, q.z), q.z) }; } }
    else { const pl = new THREE.Plane(new V3(0,1,0), -player.pos.y); if(r.intersectPlane(pl, hitAt)) best = { kind:'spot', p:new V3(hitAt.x, floorAt(hitAt.x, hitAt.z), hitAt.z) }; }
    return best; };
  // ---- a ring on the ground where he is sent, for a moment
  const ring = new THREE.Mesh(new THREE.RingGeometry(.32, .42, 28), glow(0xe6d5ae)); ring.rotation.x = -Math.PI/2; ring.visible = false; ring.material.transparent = true; scene.add(ring); let ringT = 0;
  const mark = p => { ring.position.set(p.x, p.y + .04, p.z); ring.visible = true; ringT = 1.2; };
  const order = () => { if(fort.sebOut) return; if(!here() || Death.on) return; const t = look(), s = seb.g.position, o = fort.order;
    if(o && o.kind === 'nook') return bark('wait');   // in his hiding place in the undercroft he keeps it (L2-04)
    const follow = () => { fort.order = null; fort.held = null; seb.away = false; bark('follow'); };
    if(!t || t.kind === 'seb'){ if(o) follow(); else { fort.order = { kind:'wait', place:place.key, x:s.x, z:s.z }; bark('wait'); } return; }
    if(t.kind === 'hold'){ const H = t.o; if(o && o.kind === 'hold' && o.key === H.key) return bark('hold');
      if(!reach(s, H.hold)) return bark('cannot'); fort.held = null; fort.order = { kind:'hold', key:H.key, place:place.key, x:H.hold.x, z:H.hold.z, yaw:H.yaw }; mark(H.hold); return bark('hold'); }
    if(!reach(s, t.p)) return bark('cannot');
    fort.held = null; fort.order = { kind:'wait', place:place.key, x:t.p.x, z:t.p.z }; mark(t.p); bark('wait'); };
  FORT.order = order; FORT.look = look; FORT.reach = reach;
  LV.key.push(e => { if(!L2 || e.code !== 'KeyT') return false; order(); return true; });
  // ---- Sebastian under orders: walks to the spot, then keeps it or holds what is there. Returns true so Level 1's following is skipped
  // robed() put him in whichever place was being built when Level 1's code made him, and Perf froze his matrix there: moved into the fort's
  // places he would never be redrawn where he stands. He moves, so he keeps a live matrix (he and his arm)
  const live = () => { if(!seb.g.matrixAutoUpdate) seb.g.traverse(o => { o.matrixAutoUpdate = true; }); };
  LV.seb = (dt, time) => { const o = fort.order; if(!o) return false; live(); const pl = places[o.place], s = seb.g.position;
    if(seb.g.parent !== pl.group){ pl.group.add(seb.g); } seb.g.visible = true; seb.away = false;
    const fy = pl.heightAt || (() => 0), dx = o.x - s.x, dz = o.z - s.z, d = Math.hypot(dx, dz);
    if(d > .08){ const st = Math.min(d, SPEED*dt); s.x += dx/d*st; s.z += dz/d*st; seb.g.rotation.y = Math.atan2(dx, dz); s.y = fy(s.x, s.z) + Math.abs(Math.sin(time*9))*.05; if(o.kind === 'hold') fort.held = null; }
    else { s.set(o.x, fy(o.x, o.z), o.z);
      if(o.kind === 'hold'){ seb.g.rotation.y = o.yaw; seb.arm.rotation.x += (-1.25 - seb.arm.rotation.x)*Math.min(1, dt*7); fort.held = o.key; }
      else if(o.place === place.key){ const want = Math.atan2(player.pos.x - s.x, player.pos.z - s.z); seb.g.rotation.y += Math.atan2(Math.sin(want - seb.g.rotation.y), Math.cos(want - seb.g.rotation.y))*Math.min(1, dt*3); } }
    if(o.kind !== 'hold') seb.arm.rotation.x += (0 - seb.arm.rotation.x)*Math.min(1, dt*7);
    return true; };
  // on arriving in a place, Level 1 puts him a step to the south-west of Agrippa, which suited a view that always faced north. Here he comes in behind Agrippa's left shoulder, whichever way he faces (section 6)
  let arrived = null;
  LV.tick.push(() => { if(!L2 || !metSeb || fort.order || trans.on) return; if(arrived === place.key) return; arrived = place.key; if(!place.follow || seb.g.parent !== place.group) return;
    // the first free spot of: behind his left shoulder, behind his right, at his left, at his right, a step ahead to either side; else where Level 1 puts him
    const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw), B = place.bounds, s = seb.g.position, q = new V3();
    for(const [b, l] of [[1.4, .7], [1.4, -.7], [0, 1.1], [0, -1.1], [-1.2, .9], [-1.2, -.9]]){ q.set(player.pos.x - sy*b + cy*l, 0, player.pos.z - cy*b - sy*l);
      if(q.x < B[0]+.5 || q.x > B[1]-.5 || q.z < B[2]+.5 || q.z > B[3]-.5) continue; const x = q.x, z = q.z; resolve(q, .4); if(Math.hypot(q.x - x, q.z - z) < .05 && !(place.heightAt && place.heightAt(q.x, q.z) < -.1)){ s.copy(q); return; } } });
  LV.tick.push((dt, time) => { if(!L2) return; if(metSeb) live();
    // following, he keeps to the floor's height as Agrippa does (the stairs, the cistern steps): Level 1's code puts him at 0
    if(!fort.order && metSeb && seb.g.parent === place.group && place.heightAt && !place.ladders) seb.g.position.y += place.heightAt(seb.g.position.x, seb.g.position.z);
    if(ringT > 0){ ringT -= dt; ring.material.opacity = Math.min(1, ringT*2); ring.visible = ringT > 0 && ring.position.distanceTo(player.pos) < 60; } });
}
