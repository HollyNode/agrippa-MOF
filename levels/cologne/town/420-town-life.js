// ---- horses, carts, dogs, people ----
// a horse from a model, with no bones: weights by where a vertex sits (neck and head, tail, barrel, one hind leg) give it breath and small movements
function nagGeo(S, turn){ const g = unpackModel(S, 1, 1.2, .2); g.rotateY(turn); const p = g.attributes.position.array, n = p.length/3, w = new Float32Array(n*4), ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a)/(b - a))); return t*t*(3 - 2*t); };
  for(let i=0;i<n;i++){ const x = p[i*3], y = p[i*3+1], z = p[i*3+2]; w[i*4] = ss(.22,.46,x)*ss(.5,.68,y); w[i*4+1] = ss(-.47,-.6,x)*ss(.84,.7,y); w[i*4+2] = ss(.38,.5,y)*ss(.9,.72,y)*ss(-.5,-.3,x)*ss(.36,.18,x)*(1 - w[i*4]); w[i*4+3] = x < -.12 && z > 0 ? ss(.44,.1,y)*ss(-.12,-.2,x) : 0; }
  return { g, base:p.slice(), w }; }
function nagStep(q, time){ const p = q.geo.attributes.position.array, b = q.base, w = q.w, t = time + q.ph, br = Math.sin(t*1.5)*.011, dip = Math.max(0, Math.sin(t*.19 + q.ph) - .72)/.28, nod = Math.sin(t*.55)*.035 + dip*.42 + Math.max(0, Math.sin(t*3.1 + q.ph*2) - .93)*1.1, cs = Math.cos(nod), sn = Math.sin(nod), turn = Math.sin(t*.31 + 1)*.05,
    sw = Math.sin(t*1.9)*.05 + Math.max(0, Math.sin(t*.43 + 2) - .8)*Math.sin(t*9)*.22, lift = Math.max(0, Math.sin(t*.27 + q.ph*3) - .86)/.14, PX = .26, PY = .7;
  for(let i=0, j=0;i<p.length;i+=3, j+=4){ let x = b[i], y = b[i+1], z = b[i+2]; const wn = w[j], wt = w[j+1], wb = w[j+2], wl = w[j+3];
    if(wb) z *= 1 + br*wb; if(wn){ const dx = x - PX, dy = y - PY, rx = dx*cs + dy*sn, ry = -dx*sn + dy*cs; x += (PX + rx - x)*wn; y += (PY + ry - y)*wn; z += (x - PX)*turn*wn; }
    if(wt){ z += sw*wt*(.9 - y)*1.4; x += Math.abs(sw)*wt*(.9 - y)*.25; } if(wl){ y += lift*wl*.035; x += lift*wl*.03*(.44 - y); }
    p[i] = x; p[i+1] = y; p[i+2] = z; }
  q.geo.attributes.position.needsUpdate = true; }
function horse(x,z,ry,coat,imperial){ AMBH.push({ root, x, z }); const S = imperial ? window.MODEL_IHORSE : window.MODEL_HORSE, g = new THREE.Group(); g.position.set(x,0,z); g.rotation.y = ry; root.add(g);
  if(!S){ const m = L(coat); box(1.5,.62,.5,m,0,1.2,0,g); for(const [lx,lz] of [[.58,.17],[.58,-.17],[-.58,.17],[-.58,-.17]]) box(.13,.92,.13,m,lx,.46,lz,g); collide(x-.75,z-.75,x+.75,z+.75); return g; }
  const n = nagGeo(S, imperial ? Math.PI : Math.PI/2), k = ((coat >> 16) & 255)/255, tint = new THREE.Color(.72 + k*.7, .7 + k*.66, .68 + k*.6), mesh = new THREE.Mesh(n.g, new THREE.MeshLambertMaterial({vertexColors:true, color:imperial ? 0xffffff : tint, emissive:0x0c0906})); mesh.scale.setScalar(imperial ? 1.9 : 1.82); mesh.castShadow = true; mesh.frustumCulled = false; g.add(mesh);
  collide(x-.8,z-.8,x+.8,z+.8); life.idlers.push({nag:true, geo:n.g, base:n.base, w:n.w, ph:(x*1.7 + z*2.3) % 20}); return g; }
function wagon(x,z,ry,covered,coat){ const g = new THREE.Group(); g.position.set(x,0,z); g.rotation.y = ry; root.add(g); const c = Math.cos(ry), s = Math.sin(ry);
  if(window.MODEL_IWAGON){ const wg = unpackModel(MODEL_IWAGON, 1, 1.45, .2); wg.rotateY(Math.PI); const m = new THREE.Mesh(wg, new THREE.MeshLambertMaterial({vertexColors:true, emissive:0x0c0906})); m.scale.setScalar(2.55); m.position.x = .65; m.castShadow = true; g.add(m);
    for(const o of [-.9,.9]) collide(x+c*o-1.25,z-s*o-1.25,x+c*o+1.25,z-s*o+1.25); horse(x+c*4.05,z-s*4.05,ry,coat,true); return g; }
  box(3,.16,1.5,M.wood,0,.82,0,g); for(const sd of [-.74,.74]) box(3,.5,.07,M.wood,0,1.1,sd,g);
  for(const wx of [-1,1]) for(const wz of [-.86,.86]){ const w = cyl(.62,.62,.1,M.wood,wx,.62,wz,g,12); w.rotation.x = Math.PI/2; }
  collide(x-1.9,z-1.9,x+1.9,z+1.9); horse(x+c*2.9,z-s*2.9,ry,coat); return g; }
horse(-13.4,25.6,.3,0x5a3d28); horse(-11.2,27.8,-.5,0x3a302a); horse(-29.6,64.4,1.3,0x8a8478); horse(24.8,12,0,0x6a4a30);
wagon(-15,57,.25,true,0x4a3626); wagon(20,70.5,2.9,false,0x77695a);
function dog(coat){ const m = L(coat), g = new THREE.Group(); root.add(g); box(.62,.26,.22,m,0,.4,0,g); box(.24,.2,.2,m,.4,.52,0,g); box(.16,.1,.12,m,.56,.48,0,g,false);
  for(const [lx,lz] of [[.22,.08],[.22,-.08],[-.22,.08],[-.22,-.08]]) box(.07,.32,.07,m,lx,.16,lz,g,false);
  const tail = new THREE.Group(); tail.position.set(-.32,.5,0); g.add(tail); box(.3,.05,.05,m,-.14,.06,0,tail,false).rotation.z = -.5; return {g,tail}; }
const garb = [M.cloth, M.monk, L(0x4a5a44), L(0x5a3a3a), M.blue, L(0x6a6048), M.linen, L(0x3a3a4a)], hats = [M.dark, M.red, M.cloth, null, M.linen, null];
function townsman(i){ const g = robed({robe:garb[i%garb.length], hat:hats[i%hats.length], hatR:.24+(i%3)*.07, tall:.86+(i%5)*.045}); return g; }
[ [[-8,30],[0,36.5],[0,43],[10,56],[0,43],[0,36.5]], [[-10,10],[8,16],[14,2],[-4,-6],[-20,4]], [[-20,48],[-5,61],[15,72],[25,55],[8,46]],
  [[30,30],[30,-1],[8,-18],[-25,-8],[-28,30],[0,33]], [[31,22],[31,0],[31,36]], [[-24,70],[-8,74],[10,66],[-10,50]], [[12,24],[-6,22],[-24,12],[-6,22]], [[22,44],[30,62],[14,60]]
].forEach((pts,i) => { const g = townsman(i); g.position.set(pts[0][0],0,pts[0][1]); if(i === 3){ box(.05,1.9,.05,M.wood,.34,.95,.1,g,false); box(.16,.2,.16,glow(0xffc46a),.34,1.98,.1,g,false); }
  life.walkers.push({g, pts, i:1, sp:1.05+(i%3)*.28, wait:i*.7, ph:i}); });
for(const [x,z,ry,i] of [[-6,16,.9,8],[-5,16.7,-2.2,9],[11,48.4,0,10],[12.6,48.5,.4,11],[4.4,-22.6,2.6,12],[-27.6,57.4,1.6,13],[18.6,59.3,-1.2,14]]){ const g = townsman(i); g.position.set(x,i === 12 ? -.5 : 0,z); g.rotation.y = ry; life.idlers.push({sway:g, ph:x}); }
{ const d = dog(0x6a5a44); life.dogs.push(Object.assign(d,{follow:life.walkers[1], off:[.9,.8]})); const e = dog(0x2e2a26); life.dogs.push(Object.assign(e,{follow:life.walkers[2], off:[-1,.6]}));
  const f = dog(0x8a7a5c); f.g.position.set(4.9,-.18,8.3); f.g.rotation.set(0,2.2,0); f.g.scale.y = .8; life.dogs.push(Object.assign(f,{sleep:true}));
  const h = dog(0x4a4038); life.dogs.push(Object.assign(h,{follow:life.walkers[5], off:[.7,-1]})); }

function updateLife(dt, time){
  if(place.key === 'town'){ updateOwls(dt, time);
    for(const c of life.crows){ if(c.perch){ c.g.rotation.x = Math.sin(time*.9+c.ph) > .93 ? .5 : 0; continue; }
      const a = time*c.sp*.5 + c.ph; c.g.position.set(c.cx+Math.cos(a)*c.r, c.h+Math.sin(time*.7+c.ph)*.8, c.cz+Math.sin(a)*c.r*.8);
      c.g.rotation.y = -a - Math.sign(c.sp)*Math.PI/2; c.g.rotation.z = -Math.sign(c.sp)*.3; const f = Math.sin(time*11+c.ph)*.9; c.w[0].rotation.x = f; c.w[1].rotation.x = -f; }
    for(const w of life.walkers){ const s = w.g.position;
      if(w.wait > 0){ w.wait -= dt; s.y = 0; continue; }
      if(Math.hypot(s.x-player.pos.x, s.z-player.pos.z) < 1.2){ w.g.rotation.y = Math.atan2(player.pos.x-s.x, player.pos.z-s.z); s.y = 0; continue; }
      const t = w.pts[w.i], dx = t[0]-s.x, dz = t[1]-s.z, d = Math.hypot(dx,dz);
      if(d < .5){ w.i = (w.i+1)%w.pts.length; w.wait = (w.i%2) ? 0 : 1.5+(w.ph%3); continue; }
      s.x += dx/d*w.sp*dt; s.z += dz/d*w.sp*dt; resolve(s,.4); s.y = Math.abs(Math.sin(time*7+w.ph))*.045;
      let r = Math.atan2(dx,dz) - w.g.rotation.y; r = Math.atan2(Math.sin(r),Math.cos(r)); w.g.rotation.y += r*Math.min(1,dt*6); w.moving = true; }
    for(const d of life.dogs){ d.tail.rotation.y = Math.sin(time*(d.sleep?1.2:9)+d.g.position.x)*(d.sleep?.1:.6); if(d.sleep) continue;
      const f = d.follow.g.position, ry = d.follow.g.rotation.y, tx = f.x+Math.cos(ry)*d.off[0]+Math.sin(ry)*d.off[1], tz = f.z-Math.sin(ry)*d.off[0]+Math.cos(ry)*d.off[1], s = d.g.position, dx = tx-s.x, dz = tz-s.z, dd = Math.hypot(dx,dz);
      if(dd > .35){ const sp = Math.min(3.4,1+dd*1.6)*dt; s.x += dx/dd*sp; s.z += dz/dd*sp; resolve(s,.3); d.g.rotation.y = Math.atan2(dx,dz) - Math.PI/2; s.y = Math.abs(Math.sin(time*13))*.04; } else s.y = 0; }
    for(const q of life.idlers){ if(q.fn) q.fn(time); else if(q.nag) nagStep(q, time); else if(q.neck){ q.neck.rotation.z = Math.sin(time*.5+q.ph)*.12 - (Math.sin(time*.23+q.ph) > .8 ? .5 : 0); q.tail.rotation.x = Math.sin(time*2.1+q.ph)*.35; } else q.sway.rotation.z = Math.sin(time*.8+q.ph)*.025; }
  } else for(const w of life.workers){ w.arm.rotation.x = w.base + Math.sin(time*w.sp+w.ph)*w.amp; w.g.rotation.z = Math.sin(time*.6+w.ph)*.02; }
}

