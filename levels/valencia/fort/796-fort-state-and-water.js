/* ================= Level 2, Act I: the act's state, Agrippa's lantern, and the water (stage C4 of docs/briefs/L2-01-black-fort.md) =================
   fort holds everything the act remembers and the save keeps. The five names the brief carries out of the act are kills, stuns, bellCut, ledger, lock;
   the rest is the act's own working state. Visuals are set from it every frame, so a save taken up again looks right without further work. */
const fort = { kills:0, stuns:0, bellCut:false, ledger:false, lock:false,
  lv:1, p:0, route:null, sA:false, sB:false, pit:0, loud:false, gateUp:0,      // the water: level, penstock opening, the first sluice opened, each sluice, the counterweight pit, the ditch heard; the gate
  xbow:false, buckler:false, brig:false, bolts:0, held:null, blockTips:0, ambushTip:false, dawn:false,
  // the quarry (brief L2-02, stage Q-D): which conversations have played; the wager (0 not tried, 1 lost, 2 won) and its prize; Monsieur (0 there, 1 spoken to, 2 gone); the crouch tip shown
  said:{ 'quarry-01':false, 'fort-01':false, 'fort-02':false, 'fort-03':false, 'quarry-02':false, 'fort-04':false, 'quarry-07':false, 'quarry-08':false, 'quarry-09':false, 'quarry-10':false, 'quarry-11':false, 'quarry-12':false, 'quarry-13':false, 'quarry-14':false, 'quarry-15':false, 'quarry-16':false, 'quarry-17':false, 'wagon-01':false }, wager:0, string:false, dog:0, steadyTip:false,
  // under the wall (brief L2-03): which of the three patrol patterns this telling of the act has (-1: not yet chosen); deaths on the path
  pathVar:-1, pathKills:0, coverTip:false, wagon:0, wreckX:0, scared:false, drainKey:false, boxOpen:false, drainOpen:false,
  // the undercroft (brief L2-04): the windlass wedged by Sebastian (counts as held); which hiding place he took (-1: none yet); he is out of it for a fight; the three hanging lamps
  wedge:false, sebAt:-1, sebOut:false, lamps:[true, true, true] };   // wagon: 1 once it has come and stands on the road                 // the arms from Ruprecht's wagon (scene 2), and what Sebastian holds
{ const Cn = FORT.c, Y = FORT.y, L2 = LEVEL.key === 'valencia';
  const R = { drain:.067, rise:.0285, creep:.2, crank:.5 };                    // per second: level fall at full opening, level rise when shut, penstock creep back, cranking
  const flooded = () => Cn.yAt(fort.lv) > Cn.walkY - .05;
  const fl0 = () => Cn.yAt(fort.lv) > Cn.walkY + .01;                         // any water at all on the walkway, for the wet it leaves                      // above the walkway (level .77 or more)
  const nearHold = (p, r) => place.key === 'fortCistern' && Math.hypot(player.pos.x - p.x, player.pos.z - p.z) < r;
  let crank = 0;                                                               // seconds of cranking left, while Agrippa works the windlass
  // the walkway's mouth: shut by the water while it is over the walkway. Only on the landing side, so a man caught out there is carried back, not walled in
  const mouth = (() => { const r = root, c = colliders; root = places.fortCistern.group; colliders = places.fortCistern.cols; const b = collide(Cn.walk[2]-.9, -4, Cn.walk[2]-.8, -2.8); root = r; colliders = c; b.off = true; return b; })();
  const ci = (pos, r, label, act, on) => interactables.push({ place:'fortCistern', pos, r, label, act, on });
  const sluice = (S, key) => ci(S.pos, 1.3, () => (fort[key] ? 'Shut sluice ' : 'Open sluice ') + S.name, () => { fort[key] = !fort[key]; if(fort[key] && !fort.route) fort.route = S.name; if(!fort.sA && !fort.sB) fort.route = null; });
  sluice(Cn.sluiceA, 'sA'); sluice(Cn.sluiceB, 'sB');
  ci(Cn.windlass.pos, 1.4, () => fort.p > .5 ? 'Wind the penstock up' : 'Work the windlass', () => { crank = fort.p > .5 ? -2 : 2; });
  // the ladder only while the walkway is clear
  for(const it of interactables) if(it.place === 'fortCistern' && it.label() === 'Climb to the hatch') it.on = () => !flooded();
  // the gate: it will lift only once the counterweight floats, that is, with the cistern drained to .2 (scene 6)
  interactables.push({ place:'fortYard', pos:Y.winchAt, r:2, label:() => 'Raise the gate',   /* at the winch, until stage C of brief L2-05 gives the gate its own play */ on:() => fort.gateUp === 0 && fort.lv <= .21, act(){ fort.gateUp = .001; } });
  // the act at each checkpoint, so each one starts where the story would have it
  FORT.setup = at => { const order = Object.keys(FORT.checkpoints), k = order.indexOf(at);
    if(k >= order.indexOf('wall')){ fort.xbow = fort.buckler = fort.brig = true; fort.bolts = 10; }
    if(k >= order.indexOf('water')) fort.drainKey = fort.boxOpen = fort.drainOpen = true;   // past the outflow's grate (Matt, 27 Dec)
    if(k >= order.indexOf('inside')){ fort.lv = .2; fort.route = 'B'; fort.sB = true; fort.pit = 1; fort.p = 1; fort.wedge = true; }   // Sebastian wedged the windlass and came up (L2-04)
    if(k >= order.indexOf('word')) fort.gateUp = 1;
    if(at === 'light') fort.dawn = true; };   // first light (C6)
  FORT.flooded = flooded; FORT.water = R;
  // the water answering (8.3): a swirl on the surface in front of an open sluice while the water goes out through it
  const swirl = S => { const g = new THREE.Group(); for(let k = 0; k < 3; k++){ const r = new THREE.Mesh(new THREE.RingGeometry(.12+k*.17,.17+k*.17,16), new THREE.MeshBasicMaterial({ color:0x9fc0cc, transparent:true, opacity:0, depthWrite:false, side:THREE.DoubleSide })); r.rotation.x = -Math.PI/2; g.add(r); }
    g.position.set(S.gate.position.x - .55, 0, S.gate.position.z); places.fortCistern.group.add(g); return g; };
  Cn.sluiceA.swirl = swirl(Cn.sluiceA); Cn.sluiceB.swirl = swirl(Cn.sluiceB);
  // the sounds of it, looped, once Matt supplies the files: the quiet way into the pit, the loud way into the ditch, the windlass turning
  const loops = {}, loop = (k, vol) => { const f = FORT.SOUNDS && FORT.SOUNDS[k]; if(!f) return; let a = loops[k];
    if(!a && vol > 0){ a = loops[k] = new Audio(f); a.loop = true; a.volume = 0; a.play().catch(() => {}); } if(a) a.volume = clamp(vol, 0, 1); };
  FORT.clock = 0;                                                              // game seconds in the act, for the checks: a slow machine plays fewer of them per real second
  LV.tick.push((dt, time) => { if(!L2) return; FORT.clock += dt;
    // Agrippa's lantern is shuttered while he crouches: the light visibly goes, and a shuttered lantern does not give him away (stage C2)
    player.shut = !!player.crouch; lantern.intensity += ((player.shut || fort.dawn ? 0 : 16) - lantern.intensity)*Math.min(1, dt*10);   // and put out by day (C6)
    // the windlass: cranked by Agrippa, held by Agrippa standing at it or by Sebastian ordered to; otherwise it creeps back and the penstock shuts
    if(crank > 0){ crank = Math.max(0, crank - dt); fort.p = Math.min(1, fort.p + R.crank*dt); } else if(crank < 0){ crank = Math.min(0, crank + dt); fort.p = Math.max(0, fort.p - R.crank*dt); }
    const held = crank !== 0 || fort.held === 'windlass' || fort.wedge || nearHold(Cn.windlass.hold, 1.6);
    if(!held && crank === 0) fort.p = Math.max(0, fort.p - R.creep*dt);
    // the level: it falls through the open penstock when a sluice gives it somewhere to go, and rises again as the penstock shuts
    const out = fort.route ? fort.p : 0, d = (-R.drain*out + R.rise*(1 - fort.p))*dt; fort.lv = clamp(fort.lv + d, .2, 1);
    if(d < 0 && fort.route === 'B') fort.pit = Math.min(1, fort.pit - d/.8);
    if(d < 0 && fort.route === 'A' && !fort.loud){ fort.loud = true; }        // the water into the ditch: heard on the wall and in the guardroom (stage C2)
    // what the eye sees: the water, the sluice gates and levers, the penstock and its windlass, the counterweight rising in its pit, the gate
    Cn.water.position.y = Cn.yAt(fort.lv);
    for(const [S, on] of [[Cn.sluiceA, fort.sA], [Cn.sluiceB, fort.sB]]){ S.gate.position.y += ((on ? 1.4 : 0) + Cn.y0/2 + .4 - S.gate.position.y)*Math.min(1, dt*4); S.lever.rotation.z = on ? .4 : -.4; }
    Cn.penstock.gate.position.y = (Cn.y0 - .2)/2 - fort.p*1.4; Cn.windlass.drum.rotation.y = fort.p*9; Cn.windlass.crank.rotation.z = fort.p*9;
    { const S = Cn.sluiceA, up = (S.gate.position.y - (Cn.y0/2 + .4))/1.4; S.wheel.rotation.x = up*12; S.screw.position.y = 1.2 + up*1.4; }   // A: the wheel turns and the screw climbs with the gate
    Cn.sluiceB.lever.rotation.z = fort.sB ? -.5 : .15;                                                                                // B: the bar down raises the gate
    // the rope off the drum to the penstock's head
    { const r = Cn.penstock.chain, a = r.userData.from, g = Cn.penstock.gate.position, hx = g.x, hy = g.y + 1.4, hz = g.z, dx = hx - a.x, dy = hy - a.y, len = Math.hypot(dx, dy);
      r.position.set((a.x + hx)/2, (a.y + hy)/2, hz); r.scale.set(1, len, 1); r.rotation.set(0, 0, Math.atan2(-dx, dy)); }
    // what moves while the water goes out: the run under the open sluice's grating, the swirl at its mouth
    const flow = fort.lv > .205 && fort.route ? fort.p : 0, wy = Cn.yAt(fort.lv);
    for(const [S, on] of [[Cn.sluiceA, fort.sA], [Cn.sluiceB, fort.sB]]){ const f = on ? flow : 0, A = S.name === 'A';
      S.run.material.opacity = f*(.55 + .25*Math.sin(time*(A ? 19 : 11) + S.gate.position.z*3));
      S.swirl.position.y = wy + .02; S.swirl.rotation.y = time*(A ? -3.2 : -1.8); S.swirl.children.forEach((c, k) => { c.material.opacity = Math.min(1, f*1.6)*(.75 - k*.18)*(.8 + .2*Math.sin(time*6 - k*1.7)); c.scale.setScalar(A ? 1.25 : .85); }); }
    // the walkway, its steps and the ladder's foot: wet while the water covers them, drying over a minute once it has gone
    Cn.wet = fl0() ? 1 : Math.max(0, Cn.wet - dt/60); Cn.wetM.opacity = .5*Cn.wet;
    if(place.key === 'fortCistern'){ loop('sluiceQuiet', fort.sB ? flow*.7 : 0); loop('sluiceLoud', fort.sA ? flow : 0); loop('windlass', crank !== 0 ? .6 : 0); } else for(const k in loops) loops[k].volume = 0;
    Y.cw.position.y = -2.4 + fort.pit*1.7; Y.cwChain.position.y = -.7 + fort.pit*.85;
    if(fort.gateUp > 0 && fort.gateUp < 1) fort.gateUp = Math.min(1, fort.gateUp + dt/3); Y.gate.position.y = fort.gateUp*3.9; Y.gateCol.off = fort.gateUp > .6; Y.frame();
    // the walkway's mouth, and a man caught on the walkway as it floods: the water carries him back to the landing
    const fl = flooded(), lw = Cn.walk[2]; mouth.off = !(fl && player.pos.x > lw - .3);
    if(fl && place.key === 'fortCistern' && player.pos.x < lw - .8 && player.pos.z < -2.8 && !trans.on) player.pos.x += 2.4*dt;
  });
}
