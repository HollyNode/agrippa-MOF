const L = c => new THREE.MeshLambertMaterial({color:c});
const M = { stone:L(0x8d887c), plaster:L(0xb5aa94), roof:L(0x4b3b31), wood:L(0x6b5238), dark:L(0x1c1814), iron:L(0x33302c),
  cloth:L(0x7b6a52), linen:L(0xcfc4aa), skin:L(0xc9a98a), red:L(0x7a2a1e), blue:L(0x2f4257), monk:L(0x3a3128), water:L(0x0d1218) };
const glow = c => new THREE.MeshBasicMaterial({color:c});
let colliders = [];
const town = new THREE.Group(); scene.add(town);
let root = town;                       // everything built lands in the current place
const places = { town:{ key:'town', group:town, cols:colliders, bounds:[-33,38.8,-39.5,38.8], zoom:12.5, hide:[],
  label:'Cologne · Friday, 10 September 1507', title:'Cologne', sub:'The cathedral square, by night' } };
function collide(x0,z0,x1,z1,top){ const b={x0,z0,x1,z1,off:false}; if(top !== undefined) b.top = top; colliders.push(b); return b; }   // top: a thing on a ledge or a floor below it does not stop a man standing higher than its top (brief L2-02, A4)
function box(w,h,d,mat,x,y,z,parent=root,shadow=true){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat); m.position.set(x,y,z);
  m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
function cyl(rt_,rb,h,mat,x,y,z,parent=root,seg=10){
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt_,rb,h,seg), mat); m.position.set(x,y,z);
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function prism(w,h,d,mat,x,y,z,alongX=false){
  const s = new THREE.Shape(); s.moveTo(-w/2,0); s.lineTo(w/2,0); s.lineTo(0,h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}); g.translate(0,0,-d/2);
  const m = new THREE.Mesh(g, mat); m.position.set(x,y,z); if(alongX) m.rotation.y = Math.PI/2;
  m.castShadow = true; m.receiveShadow = true; root.add(m); return m;
}

/* ---------- world ---------- */
(function ground(){
  let s = 7; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
  // river cobbles: rounded stones on a jittered grid, each lit from one side, dark joints, the tile wraps
  const cobble = (tone, moss) => { const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'); g.fillStyle = '#2e2b25'; g.fillRect(0,0,N,N); const st = 18.2857, rows = 56;
    for(let r=0;r<rows;r++) for(let q=0;q<rows;q++){ const cx = (q + (r%2 ? .5 : 0))*st + (rnd()-.5)*5, cy = r*st + (rnd()-.5)*5, rx = 7.2 + rnd()*2.6, ry = 6.4 + rnd()*2.4, rot = rnd()*3.14, v = tone + Math.floor(rnd()*46), wm = rnd()*14, col = `rgb(${v+wm*.5|0},${v-2+wm*.3|0},${v-10})`, hi = `rgb(${v+34},${v+30},${v+18})`, lo = `rgb(${v-34},${v-34},${v-38})`;
      for(const ox of [-N,0,N]) for(const oy of [-N,0,N]){ const x = cx + ox, y = cy + oy; if(x < -12 || x > N+12 || y < -12 || y > N+12) continue; const gr = g.createRadialGradient(x-rx*.35,y-ry*.4,1,x,y,rx*1.15); gr.addColorStop(0,hi); gr.addColorStop(.45,col); gr.addColorStop(1,lo); g.fillStyle = gr; g.beginPath(); g.ellipse(x,y,rx,ry,rot,0,7); g.fill(); } }
    for(let i=0;i<moss;i++){ const x = rnd()*N, y = rnd()*N; g.fillStyle = `rgba(${60+rnd()*20|0},${78+rnd()*20|0},${44},${.1+rnd()*.14})`; g.beginPath(); g.ellipse(x,y,10+rnd()*30,6+rnd()*18,rnd()*3,0,7); g.fill(); }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const plane = (tx, x, z, w, d) => { tx.repeat.set(w/8.4, d/8.4); const m = new THREE.Mesh(new THREE.PlaneGeometry(w,d), new THREE.MeshLambertMaterial({map:tx})); m.rotation.x = -Math.PI/2; m.position.set(x,0,z); m.receiveShadow = true; root.add(m); };
  plane(cobble(104, 60), 0, 0, 84, 84); plane(cobble(92, 110), 0, 61.5, 84, 39); window.__cobble = cobble;
  // what lies on the stones: worn lanes and wheel ruts, flagged aprons, the earth of the churchyard and the wood, mud and straw at the camp, damp under the walls, standing water
  { const K = 24, W = 84*K, H = 123*K, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), X = x => (x + 42)*K, Z = z => (z + 42)*K;
    const blot = (x, z, r, col, a, n=1) => { for(let i=0;i<n;i++){ const px = X(x + (n > 1 ? (rnd()-.5)*r*1.3 : 0)), pz = Z(z + (n > 1 ? (rnd()-.5)*r*1.3 : 0)), rr = r*K*(n > 1 ? .35 + rnd()*.5 : 1), gr = g.createRadialGradient(px,pz,rr*.1,px,pz,rr); gr.addColorStop(0,`rgba(${col},${a})`); gr.addColorStop(1,`rgba(${col},0)`); g.fillStyle = gr; g.fillRect(px-rr,pz-rr,rr*2,rr*2); } };
    for(let i=0;i<260;i++) blot(-42 + rnd()*84, -42 + rnd()*123, 3 + rnd()*7, rnd() < .55 ? '20,18,14' : '190,180,155', .05 + rnd()*.08);
    const lane = (pts, w, col, a) => { g.strokeStyle = `rgba(${col},${a})`; g.lineCap = g.lineJoin = 'round'; for(const k of [1,.62,.3]){ g.lineWidth = w*K*k; g.beginPath(); pts.forEach(([x, z], i) => i ? g.lineTo(X(x),Z(z)) : g.moveTo(X(x),Z(z))); g.stroke(); } };
    const ruts = (pts, gap=.75) => { for(const sd of [-1,1]){ g.strokeStyle = 'rgba(18,15,11,.34)'; g.lineWidth = .16*K; g.beginPath(); pts.forEach(([x, z], i) => { const j = pts[Math.min(pts.length-1,i+1)], h = pts[Math.max(0,i-1)], dx = j[0]-h[0], dz = j[1]-h[1], l = Math.hypot(dx,dz) || 1, px = X(x - dz/l*gap*sd), pz = Z(z + dx/l*gap*sd); i ? g.lineTo(px,pz) : g.moveTo(px,pz); }); g.stroke(); } };
    const L1 = [[0,80],[0.6,58],[0,42],[-.4,24],[.5,8],[0,-10],[0,-22]], L2 = [[-32,-3.6],[-20,-2],[-6,2],[10,6],[24,10],[38,12]], L3 = [[0,34],[-10,28],[-20,25]], L4 = [[2,60],[16,58],[30,57]], L5 = [[-31,54.5],[-18,57],[-2,60]], L6 = [[4,-8],[16,-7],[27,-4],[28,-11]];
    for(const l of [L1,L2,L3,L4,L5,L6]) lane(l, l === L1 ? 5.4 : 3.6, '176,166,140', .09); for(const l of [L1,L2,L4]) lane(l, 1.6, '26,22,16', .1); ruts(L1); ruts(L2,.7); ruts(L4,.7);
    // flagstones: slabs laid in courses, before the cathedral doors and round the well
    const flags = (x0, z0, x1, z1, clip) => { g.save(); g.beginPath(); clip ? clip() : g.rect(X(x0),Z(z0),(x1-x0)*K,(z1-z0)*K); g.clip(); g.fillStyle = '#35322b'; g.fillRect(X(x0),Z(z0),(x1-x0)*K,(z1-z0)*K); for(let z=z0, r=0; z<z1; r++){ const h = .7 + rnd()*.5; for(let x=x0 - rnd()*1.2; x<x1;){ const w = .9 + rnd()*1.1, v = 112 + Math.floor(rnd()*34); g.fillStyle = `rgb(${v},${v-3},${v-12})`; g.fillRect(X(x)+1.5,Z(z)+1.5,w*K-3,h*K-3); g.fillStyle = 'rgba(255,245,220,.1)'; g.fillRect(X(x)+1.5,Z(z)+1.5,w*K-3,2); if(rnd() < .12){ g.strokeStyle = 'rgba(20,18,14,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X(x+w*rnd()),Z(z)); g.lineTo(X(x+w*rnd()),Z(z+h)); g.stroke(); } x += w; } z += h; } g.restore(); };
    flags(-6.6,-25.2,6.6,-17.5); flags(-13.9,-21.6,-6.6,-19.8); flags(6.6,-21.6,13.9,-19.8); flags(-4.2,-.2,4.2,8.2, () => g.arc(X(0),Z(4),3.9*K,0,7)); flags(-33.5,-40,-31.4,13); flags(-33.5,42.4,-31.6,80.4);
    // earth: the churchyard, and the wood before its gate
    const earth = (x0, z0, x1, z1, soft) => { g.save(); g.beginPath(); g.rect(X(x0),Z(z0),(x1-x0)*K,(z1-z0)*K); g.clip(); const gr = g.createLinearGradient(0,Z(z0),0,Z(z1)); gr.addColorStop(0,'rgba(44,40,30,1)'); gr.addColorStop(soft ? .55 : 1,'rgba(44,40,30,1)'); gr.addColorStop(1,`rgba(44,40,30,${soft ? 0 : 1})`); g.fillStyle = gr; g.fillRect(X(x0),Z(z0),(x1-x0)*K,(z1-z0)*K);
      for(let i=0;i<(x1-x0)*(z1-z0)*5;i++){ const x = x0 + rnd()*(x1-x0), z = z0 + rnd()*(z1-z0); if(soft && (z - z0)/(z1 - z0) > .55 + rnd()*.45) continue; const q = rnd(); g.fillStyle = q < .4 ? `rgba(${34+rnd()*18|0},${46+rnd()*22|0},${26},.55)` : q < .7 ? `rgba(${70+rnd()*30|0},${52+rnd()*20|0},${30},.4)` : 'rgba(20,18,13,.4)'; g.beginPath(); g.ellipse(X(x),Z(z),(.12+rnd()*.5)*K,(.08+rnd()*.3)*K,rnd()*3,0,7); g.fill(); }
      g.strokeStyle = 'rgba(56,76,40,.7)'; g.lineWidth = 1.2; for(let i=0;i<(x1-x0)*(z1-z0)*3;i++){ const x = x0 + rnd()*(x1-x0), z = z0 + rnd()*(z1-z0); if(soft && (z - z0)/(z1 - z0) > .5 + rnd()*.4) continue; g.beginPath(); g.moveTo(X(x),Z(z)); g.lineTo(X(x)+(rnd()-.5)*5,Z(z)-3-rnd()*5); g.stroke(); } g.restore(); };
    earth(18.2,-39.3,38.3,-12.2); earth(14.4,-40,18,-11.8); earth(14.4,-11.8,25.2,-1.2,true); earth(30.8,-11.8,38.8,-1.2,true);
    lane([[28,-12.2],[28,-20],[28,-24.5]], 2.6, '120,104,78', .16); lane([[28,-21],[31.5,-19],[32.5,-18]], 1.4, '120,104,78', .13); blot(28,-27,4.2,'14,12,10',.5); blot(28,-27,7,'30,24,16',.3,10); lane([[28,-1],[28,-11.6]], 3, '90,78,58', .16);
    // the camp: churned mud, straw, ash round the fires
    blot(-24.5,26,9,'52,40,24',.5,16); blot(-13,27,4,'52,40,24',.4,6); blot(-29.6,64.4,3,'52,40,24',.4,5); blot(20,70,4.5,'52,40,24',.35,6); blot(-11,57,4.5,'52,40,24',.35,6);
    g.lineWidth = 1.6; for(const [sx, sz, sr, n] of [[-24.5,26,8,700],[-12.5,26.8,3.2,260],[-29.6,64.4,2.4,160],[-11,57,3.4,220],[24,71,3.4,220],[24.8,12,2,120]]) for(let i=0;i<n;i++){ const a = rnd()*6.28, d = Math.sqrt(rnd())*sr, x = X(sx + Math.cos(a)*d), z = Z(sz + Math.sin(a)*d), b = rnd()*3.14; g.strokeStyle = `rgba(${176+rnd()*40|0},${150+rnd()*30|0},${78},${.3+rnd()*.4})`; g.beginPath(); g.moveTo(x,z); g.lineTo(x+Math.cos(b)*(4+rnd()*7),z+Math.sin(b)*(4+rnd()*7)); g.stroke(); }
    for(const [fx, fz] of [[3.2,7.2],[-19,24],[-30.4,58.2],[4.5,62]]){ blot(fx,fz,2.1,'16,14,12',.6); blot(fx,fz,3.2,'120,116,108',.14,8); }
    // damp along the house fronts, the cathedral, the quay and the walls
    const damp = (x0, z0, x1, z1, hz) => { const gr = hz ? g.createLinearGradient(X(x0),0,X(x1),0) : g.createLinearGradient(0,Z(z0),0,Z(z1)); gr.addColorStop(0,'rgba(14,16,18,.42)'); gr.addColorStop(1,'rgba(14,16,18,0)'); g.fillStyle = gr; g.fillRect(X(Math.min(x0,x1)),Z(Math.min(z0,z1)),Math.abs(x1-x0)*K,Math.abs(z1-z0)*K); };
    damp(-31.4,-40,-29.2,13,true); damp(-31.6,42.4,-29.4,80.4,true); damp(39.2,-42,36.4,81,true); damp(-14,-21.6,14,-18.6,false); damp(-40,39.2,40,37.2,false); damp(-40,40,40,42.2,false);
    // standing water in the low places: dark, with a pale edge and a few stars in it
    for(const [px, pz, pr] of [[-9,14,1.5],[11,-3,1.2],[-22,-9,1.7],[17,22,1.3],[-4,31,1.1],[-16,50,1.8],[9,72,1.5],[25,48,1.3],[-25,72,1.2],[30,30,1.1],[5,-15,1]]){ g.save(); g.translate(X(px),Z(pz)); g.rotate(rnd()*3); const path = () => { g.beginPath(); for(let k=0;k<=14;k++){ const a = k/14*6.283, rr = pr*K*(.7 + .3*Math.sin(a*3 + px) + .12*Math.sin(a*5 + pz)); k ? g.lineTo(Math.cos(a)*rr*1.3,Math.sin(a)*rr*.8) : g.moveTo(Math.cos(a)*rr*1.3,Math.sin(a)*rr*.8); } g.closePath(); };
      path(); g.strokeStyle = 'rgba(150,150,140,.28)'; g.lineWidth = 5; g.stroke(); path(); const gr = g.createRadialGradient(-pr*K*.3,-pr*K*.2,2,0,0,pr*K*1.3); gr.addColorStop(0,'rgba(44,54,72,.92)'); gr.addColorStop(1,'rgba(12,15,22,.92)'); g.fillStyle = gr; g.fill(); g.clip(); for(let i=0;i<7;i++){ g.fillStyle = `rgba(230,236,250,${.35+rnd()*.5})`; g.fillRect((rnd()-.5)*pr*K*2,(rnd()-.5)*pr*K*1.2,1.6,1.6); } g.restore(); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.Mesh(new THREE.PlaneGeometry(84,123), new THREE.MeshLambertMaterial({map:t, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2})); m.rotation.x = -Math.PI/2; m.position.set(0,.012,19.5); m.receiveShadow = true; m.renderOrder = 1; root.add(m); }
  const far = new THREE.Mesh(new THREE.PlaneGeometry(600,600), M.dark); far.rotation.x = -Math.PI/2; far.position.y = -.05; root.add(far);
  { const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d'); g.fillStyle = '#0c1119'; g.fillRect(0,0,512,512); for(let i=0;i<900;i++){ const y = rnd()*512, x = rnd()*512, w = 8 + rnd()*46, a = rnd(); g.fillStyle = a < .7 ? `rgba(70,86,112,${.08+rnd()*.14})` : `rgba(170,184,210,${.06+rnd()*.12})`; for(const ox of [-512,0,512]) g.fillRect(x+ox,y,w,1 + rnd()*1.4); } for(let i=0;i<40;i++){ g.fillStyle = 'rgba(4,6,10,.2)'; g.fillRect(0,rnd()*512,512,3+rnd()*8); }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14,9); t.colorSpace = THREE.SRGBColorSpace; t.rotation = Math.PI/2; const rhine = new THREE.Mesh(new THREE.PlaneGeometry(130,420), new THREE.MeshLambertMaterial({map:t, emissive:0x05080c})); rhine.rotation.x = -Math.PI/2; rhine.position.set(106,-.3,10); root.add(rhine); window.__rhine = t; }
})();

