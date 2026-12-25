const enemies = [];
const barsEl = $('bars');
function spawnShade(x,z,boss=false){
  const g = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({color:0x2a2c33, emissive:boss?0x2c1410:0x1c2732});
  const body = new THREE.Mesh(new THREE.ConeGeometry(.6,2.2,7,1,true), mat); body.position.y = 1.2; body.castShadow = true; g.add(body);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(.3,8,6), mat); hd.position.y = 2.25; hd.castShadow = true; g.add(hd);
  const eyeM = glow(boss?0xff7038:0xd8f0ff);
  for(const s of [-1,1]){ const e = new THREE.Mesh(new THREE.SphereGeometry(.055,6,4), eyeM); e.position.set(s*.11,2.3,.26); g.add(e); }
  for(const s of [-1,1]){ const a = box(.12,1.1,.12,mat,s*.55,1.5,.35,g); a.rotation.x = -1.1; }
  if(boss) for(const s of [-1,1]){ const h = new THREE.Mesh(new THREE.ConeGeometry(.09,.6,5), M.linen); h.position.set(s*.22,2.65,0); h.rotation.z = -s*.5; g.add(h); }
  g.scale.setScalar(boss?1.7:1); g.position.set(x,0,z); root.add(g);
  const bar = document.createElement('div'); bar.innerHTML = '<i></i>'; bar.style.display = 'none'; barsEl.appendChild(bar);
  const e = { g, mat, boss, home:new THREE.Vector3(x,0,z), pos:g.position, hp:boss?150:42, maxHp:boss?150:42, dmg:boss?17:9, speed:boss?3.9:3.1,
    reach:boss?2.5:1.8, xp:boss?120:25, state:'idle', t:0, flash:0, kb:new THREE.Vector3(), bar, ph:Math.random()*6, dead:false };
  enemies.push(e); return e;
}
[[22,-20],[34,-21],[23,-33],[33,-34]].forEach(p => spawnShade(p[0],p[1]));
let boss = null;

/* ---------- collision ---------- */
function resolve(p, r){
  for(const b of colliders){ if(b.off || (b.top !== undefined && p.y >= b.top - .05)) continue;
    const cx = clamp(p.x,b.x0,b.x1), cz = clamp(p.z,b.z0,b.z1), dx = p.x-cx, dz = p.z-cz, d2 = dx*dx+dz*dz;
    if(d2 >= r*r) continue;
    if(d2 > 1e-8){ const d = Math.sqrt(d2); p.x = cx+dx/d*r; p.z = cz+dz/d*r; }
    else { const a=p.x-b.x0, c=b.x1-p.x, e=p.z-b.z0, f=b.z1-p.z, m=Math.min(a,c,e,f);
      if(m===a) p.x=b.x0-r; else if(m===c) p.x=b.x1+r; else if(m===e) p.z=b.z0-r; else p.z=b.z1+r; }
  }
  const B = place.bounds; p.x = clamp(p.x,B[0],B[1]); p.z = clamp(p.z,B[2],B[3]);
}
function blocked(x,z){ for(const b of colliders){ if(!b.off && x>b.x0 && x<b.x1 && z>b.z0 && z<b.z1) return true; } return false; }

/* ---------- UI: toast, dialogue, quest ---------- */
let toastT = null;
function toast(s, ms=2600){ const t = $('toast'); $('toastTx').textContent = s; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on'); t.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => t.style.opacity = 0, Math.max(ms, 1800)); }
