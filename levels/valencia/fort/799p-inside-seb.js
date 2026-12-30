/* ================= Level 2, Act I: Sebastian in the undercroft (brief L2-04, stage A, "Sebastian") =================
   1  He gets up there with Agrippa. If he holds the windlass when Agrippa goes up through the hatch, he wedges it (fort.wedge: it counts as held, 796) and follows a few seconds later.
   2  If Agrippa goes up without him holding it, nothing is changed: the water comes back.
   3  On coming up he takes one hiding place, 1, 2 or 12 (I.nooks): the nearest that no guard can see at that moment. fort.sebAt keeps which.
   4  He stays there, crouched. T gets "I'll keep here." and he does not move (798). The guards never notice him.
   5  He comes out only for a melee: an alerted guard within reach of Agrippa, blows being struck. He walks out by the aisles, then fights as he does under the wall (Level 1's code, with LV.ally's blows).
   6  When it is over he goes back to the same place.
   7  When Agrippa takes the stair to the yard he comes up behind him.
   Mine, not the brief's (for Matt): if Agrippa goes back down the hatch with the windlass NOT wedged, Sebastian leaves his place and goes down with him, so that he can be set to hold it. Otherwise nobody could. */
{ const L2 = LEVEL.key === 'valencia', I = FORT.i, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const guards = () => FORT.watch.filter(e => e.place === 'fortInside' && !e.dead && e.w.mode !== 'down');
  // can any guard see this spot just now?
  const seen = (x, z) => guards().some(e => { if(e.w.kind === 'sleep') return false; const dx = x - e.pos.x, dz = z - e.pos.z, d = Math.hypot(dx, dz); return d < 9 && Math.abs(wrap(Math.atan2(dx, dz) - e.yaw)) < .96 && !segBlocked(e.pos.x, e.pos.z, x, z, places.fortInside.cols); });
  const end = k => k.path[k.path.length - 1];
  // send him to his place: by the aisles to the west aisle's north crossing, then the place's own way in
  function toNook(){ const s = seb.g.position; if(fort.sebAt < 0){ fort.sebAt = Math.max(0, I.nooks.findIndex(k => !seen(end(k)[0], end(k)[1]))); }
    const k = I.nooks[fort.sebAt], first = k.path[0], wp = FORT.gpath(s.x, s.z, first[0], first[1]).concat(k.path.slice(1));
    fort.order = { kind:'nook', place:'fortInside', x:wp[0][0], z:wp[0][1], wp, i:0, yaw:k.yaw }; fort.held = null; fort.sebOut = false; }
  const melee = () => { const now = performance.now()/1000, struck = player.sword && now - (player.swingAt || -9) < 1;
    return guards().some(e => e.w.mode === 'alert' && Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z) < 3 && (struck || e.state === 'windup' || e.state === 'recover' || e.state === 'stagger')); };
  const fighting = () => guards().some(e => e.w.mode === 'alert');
  let was = null, up = 0, calm = 0;
  if(L2) LV.tick.push(dt => { const here = place.key, o = fort.order; if(!metSeb || trans.on){ return; }
    if(here !== was){   // he has just come into a place
      if(here === 'fortInside' && was === 'fortCistern' && o && o.kind === 'hold' && fort.held === 'windlass' && !fort.wedge){ fort.wedge = true; toast('Sebastian wedges the windlass and comes up after you.', 3600); }
      if(here === 'fortYard' && o && o.kind === 'nook'){ fort.order = null; fort.sebOut = false; seb.away = true; }                           // 7: up the stair behind him
      if(here === 'fortCistern' && o && o.kind === 'nook' && !fort.wedge){ fort.order = null; fort.sebOut = false; seb.away = true; }          // mine: down again to hold the windlass
      was = here; up = 0; }
    if(here !== 'fortInside') return; up += dt;
    if(o && o.kind === 'hold' && o.place === 'fortCistern' && fort.wedge){ if(up > 3){ seb.g.position.set(I.hatch.x + .2, 0, I.hatch.z + 1.2); places.fortInside.group.add(seb.g); toNook(); } return; }   // 1: a few seconds behind
    if(!o && !fort.sebOut){ if(seb.g.parent === place.group && !seb.away) toNook(); return; }                                                 // 3: he came up with Agrippa
    if(o && o.kind === 'nook' && !o.out && melee()){ const s = seb.g.position, wp = FORT.gpath(s.x, s.z, player.pos.x, player.pos.z); wp.pop(); if(!wp.length) wp.push([s.x, s.z]); fort.sebOut = true; calm = 0; fort.order = { kind:'nook', out:true, place:'fortInside', x:wp[0][0], z:wp[0][1], wp, i:0, yaw:0 }; return; }   // 5
    if(fort.sebOut){ calm = fighting() ? 0 : calm + dt; if(calm > 1.5) toNook(); } });                                                        // 6
  // his walk: one waypoint after another; at the last, in his place, he crouches and keeps still
  const prev = LV.seb;
  let sy = 1;   // his height: the quarry's code (799g) sets it back to 1 each frame, so it is kept here and put on after
  LV.seb = (dt, time) => { const o = fort.order, g = seb.g; let low = false, r;
    if(o && o.kind === 'nook'){ const q = o.wp[o.i]; o.x = q[0]; o.z = q[1]; r = prev(dt, time); const d = Math.hypot(g.position.x - q[0], g.position.z - q[1]);
      if(d < .1){ if(o.i < o.wp.length - 1) o.i++; else if(o.out) fort.order = null; else { low = true; g.rotation.y = o.yaw; g.position.y = 0; } } }
    else r = prev ? prev(dt, time) : false;
    if(low || sy !== 1){ sy += ((low ? .62 : 1) - sy)*Math.min(1, dt*8); if(!low && sy > .995) sy = 1; g.scale.y = sy; } return r; };
  FORT.sebNook = toNook;
}
