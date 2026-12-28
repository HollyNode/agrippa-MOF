// fire sources
const fires = [], smokes = [];
// the painted fire: three copies of one flame turning to the camera, out of step, over a soft glow
let glowTex = null;
function paintFire(pl, x, y, z, s=1){ const ft = picTex('libfire.png');
  if(!glowTex){ const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), gr = g.createRadialGradient(64,64,4,64,64,64); gr.addColorStop(0,'rgba(255,190,90,.95)'); gr.addColorStop(.35,'rgba(255,120,30,.45)'); gr.addColorStop(1,'rgba(255,80,10,0)'); g.fillStyle = gr; g.fillRect(0,0,128,128); glowTex = new THREE.CanvasTexture(cv); }
  const mk = (w, h, op, dx) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w*s,h*s), new THREE.MeshBasicMaterial({map:ft, transparent:true, depthWrite:false, opacity:op, side:THREE.DoubleSide})); m.geometry.translate(0,h*s/2,0); m.position.set(x,y,z); m.userData.dx = dx*s; root.add(m); noHatch.push(m); return m; };
  const glw = new THREE.Mesh(new THREE.PlaneGeometry(2.6*s,2.2*s), new THREE.MeshBasicMaterial({map:glowTex, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending})); glw.position.set(x,y+.72*s,z); root.add(glw); noHatch.push(glw);
  (pl.flames = pl.flames || []).push(mk(1.25,1.75,1,0), mk(.95,1.3,.85,-.42), mk(.8,1.1,.8,.45)); (pl.glws = pl.glws || []).push(glw); }
function animFlames(pl, time){ const cam = view === 'iso' ? isoCam : fpCam; cam.getWorldDirection(v3); const yw = Math.atan2(-v3.x, -v3.z), rx = Math.cos(yw), rz = -Math.sin(yw);
  pl.flames.forEach((f, k) => { const j = k % 3, w = time*(5.5+j*1.7) + k*2.1, sx = (j === 1 ? -1 : 1)*(1 + Math.sin(w*1.3)*.07); if(f.userData.ox === undefined){ f.userData.ox = f.position.x; f.userData.oz = f.position.z; }
    f.position.x = f.userData.ox + rx*f.userData.dx; f.position.z = f.userData.oz + rz*f.userData.dx; f.rotation.y = yw; f.scale.set(sx, 1 + Math.sin(w)*.09 + Math.sin(w*2.7)*.05, 1); f.material.opacity = (j ? .8 : 1) - Math.abs(Math.sin(w*.9))*.12; });
  (pl.glws || []).forEach(g => { g.rotation.y = yw; g.material.opacity = .75 + Math.sin(time*7)*.12 + Math.sin(time*17)*.06; });
  if(pl.lanGlow){ pl.lanGlow.rotation.y = yw; pl.lanGlow.material.opacity = .7 + Math.sin(time*9.3)*.1 + Math.sin(time*23)*.05; } }
// a torch or cresset: the painted flame in place of the cone of the fire() just made; the fire keeps its light, and remembers its flame so both can be put out together
function torchFlame(pl, x, y, z, s){ const n = (pl.flames || []).length; paintFire(pl, x, y, z, s); const fr = fires[fires.length - 1]; fr.f.visible = false; fr.paint = pl.flames.slice(n).concat(pl.glws.slice(-1)); return fr; }
const AMBF = [], AMBH = [];
function fire(x,y,z,intensity,color=0xffd6a6,size=1){ if(y <= 1 && intensity >= 20 && size >= .4) AMBF.push({ root, x, z, size });
  const l = new THREE.PointLight(color,intensity,0,2); l.position.set(x,y+.6*size,z); root.add(l);
  const f = new THREE.Mesh(new THREE.ConeGeometry(.28*size,.9*size,6), glow(0xffc46a)); f.position.set(x,y+.45*size,z); root.add(f);
  const fr = {l,f,base:intensity,ph:Math.random()*9,grp:root}; fires.push(fr);
  if(root === town && size >= .6) for(let k=0;k<3;k++){ const m = new THREE.Mesh(new THREE.TorusGeometry(.3,.028,4,10,4.2), M.dark); root.add(m); smokes.push({m,x,y:y+.9*size,z,ph:k/3+Math.random()*.2,s:size}); }
  return l;
}
// one shadow-casting light that sits in whichever fire is nearest Agrippa, so the pool he stands in throws real shadows
const key = new THREE.PointLight(0xffd6a6, 0, 0, 2); key.castShadow = true; key.shadow.mapSize.set(512,512); key.shadow.camera.near = .2; key.shadow.camera.far = 34; key.shadow.bias = -.006; scene.add(key);
let keyFire = null, keyAmt = 0;
const pitFires = [];
function pitFlame(x, y, z){ const prof = [[0,0],[.3,.06],[.42,.22],[.36,.5],[.2,.82],[.07,1.08],[0,1.25]].map(p => new THREE.Vector2(p[0], p[1])), G = new THREE.LatheGeometry(prof, 9), T = []; for(const [col, op, s, h, ox, oz] of [[0xc8431a,.8,1.05,.95,0,0],[0xe0601a,.85,.78,1.15,.16,.1],[0xe0601a,.85,.72,1,-.17,.06],[0xf28a24,.9,.6,1.2,.04,-.16],[0xf9b445,.95,.52,1.05,-.03,.03],[0xffe29a,1,.3,.8,.02,.02]]){ const m = new THREE.Mesh(G, new THREE.MeshBasicMaterial({color:col, transparent:op < 1, opacity:op, depthWrite:op >= 1})); m.position.set(x+ox,y,z+oz); root.add(m); T.push({m, s, h, ox, oz, ph:Math.random()*9}); }
  const sp = []; for(let k=0;k<9;k++){ const m = new THREE.Mesh(new THREE.OctahedronGeometry(.028), new THREE.MeshBasicMaterial({color:0xffc260})); root.add(m); sp.push({m, ph:k/9 + Math.random()*.1, a:Math.random()*6.28, r:.1 + Math.random()*.25}); } pitFires.push({x, y, z, T, sp}); }
function pitStep(time){ for(const p of pitFires){ const wind = Math.sin(time*.7 + p.x)*.1; for(const t of p.T){ const w = time*7 + t.ph, f = 1 + Math.sin(w)*.16 + Math.sin(w*2.3 + 1)*.1 + Math.sin(w*.37)*.12; t.m.scale.set(t.s*(1.04 - (f-1)*.4), t.h*f, t.s*(1.04 - (f-1)*.4)); t.m.rotation.z = wind + Math.sin(w*.8)*.07; t.m.rotation.x = Math.sin(w*.6 + 2)*.06; t.m.rotation.y = time*1.3 + t.ph; t.m.position.x = p.x + t.ox + Math.sin(w*.9)*.025; }
    for(const s of p.sp){ const u = (time*.33 + s.ph) % 1; s.m.position.set(p.x + Math.cos(s.a + u*3)*s.r*(1 + u) - wind*u*2.4, p.y + .5 + u*2.6, p.z + Math.sin(s.a + u*3)*s.r*(1 + u)); s.m.scale.setScalar(u < .1 ? u*10 : 1.25 - u); s.m.visible = u < .92; } } }
function brazier(x,z,i){ if(!window.MODEL_FIREPIT){ cyl(.5,.3,.25,M.iron,x,1.05,z,scene,8); for(let k=0;k<3;k++){ const a=k*2.094; box(.07,1,.07,M.iron,x+Math.cos(a)*.3,.5,z+Math.sin(a)*.3); } collide(x-.45,z-.45,x+.45,z+.45); return fire(x,1.15,z,i); }
  const m = new THREE.Mesh(unpackModel(MODEL_FIREPIT, 1, 1.5, .25), new THREE.MeshLambertMaterial({vertexColors:true, emissive:0x1a0f06})); m.scale.setScalar(.95); m.position.set(x,0,z); m.rotation.y = (x*7 + z*3) % 6.28; m.castShadow = true; root.add(m);
  for(let k=0;k<5;k++){ const lg = cyl(.07,.08,.8,L(0x2a1c12),x,.52,z,root,6); lg.rotation.set(Math.PI/2 - .35,k*1.257,0); } cyl(.48,.48,.06,glow(0xd8601c),x,.4,z,root,10);
  collide(x-.72,z-.72,x+.72,z+.72); const l = fire(x,.6,z,i,0xffb878,.72); fires[fires.length-1].f.visible = false; pitFlame(x,.42,z); return l; }
brazier(3.2,7.2,70);
brazier(-19,24,75);
