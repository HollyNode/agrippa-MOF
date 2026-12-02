mkPlace('row', { bounds:[RWX-4.5,RWX+4.5,5.5,10.5], zoom:11, music:'crypt', label:'The road above the ford · Wallachia', title:'First Light', sub:'The road home', mist:.55, grade:[5,.74] });
build(places.row, pl => {
  root.add(new THREE.HemisphereLight(0xb0a8a8, 0x4a4650, .9));
  const snow = L(0xd8dbe0), pine = L(0x1f3326), dk = L(0x0c0b0b);
  pl.crows = []; for(let i=0;i<7;i++){ const c = crow(); c.g.scale.setScalar(1.6); pl.crows.push(Object.assign(c, { cx:RWX+4+(i-3)*3, cz:-19, r:3+i*1.1, h:8+i*.9, sp:(.35+i*.05)*(i%2?1:-1), ph:i*1.7 })); }
  const fur = L(0x2a221a); for(const [x,z,c] of [[-2.2,4.2,0x5a4a38],[-.6,3.2,0x4f4436],[1.6,3.9,0x62503a],[3,2.6,0x3f3a34],[-3.4,2.4,0x5a4a38]]){ const g = robed({robe:L(c), hat:fur, hatR:.25}); cyl(.26,.3,.42,fur,0,1.34,0,g,9); g.position.set(RWX+x,0,z); g.rotation.y = Math.PI; }
  { const g = new THREE.Group(), bk = L(0x08080a); const body = new THREE.Mesh(new THREE.CapsuleGeometry(.2,.5,4,10), bk); body.rotation.z = .95; body.position.set(-.05,.42,0); g.add(body); const hd = new THREE.Group(); hd.position.set(.22,.84,0); hd.add(new THREE.Mesh(new THREE.SphereGeometry(.16,10,8), bk)); box(.26,.11,.13,bk,.2,-.04,0,hd,false); for(const sz of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.055,.18,5), bk); er.position.set(-.04,.17,sz*.09); hd.add(er); } g.add(hd); for(const sz of [-.12,.12]){ box(.09,.5,.09,bk,.2,.25,sz,g,false); box(.3,.1,.12,bk,-.2,.06,sz*1.4,g,false); } g.position.set(RWX+2.4,0,6.6); g.rotation.y = 1.57; g.scale.setScalar(1.25); root.add(g); }
});
interactables.push({ place:'row', pos:new THREE.Vector3(RWX,0,6.4), r:3.4, on:() => row.st === 2, label:() => 'Walk on with the others', act(){ dream.raids = true; refreshQuest(); travel('poenari', DX-1.6, 2.4, Math.PI*.75); } });
function updateRow(dt, time){ const pl = places.row; if(pl.smk) pl.smk.forEach((sm, k) => { const t = (time*.05 + k/7) % 1; sm.position.set(RWX+34 + t*t*16 + Math.sin(time*.3 + k)*.8, -6 + t*34, -56 - t*6); sm.scale.setScalar(1 + t*3.4); sm.material.opacity = .5*(1 - t)*Math.min(1, t*6); }); for(const c of pl.crows){ const a = time*c.sp + c.ph; c.g.position.set(c.cx + Math.cos(a)*c.r, c.h + Math.sin(a*1.7)*.6, c.cz + Math.sin(a)*c.r); c.g.rotation.y = -a + (c.sp > 0 ? 0 : Math.PI); const f = Math.sin(time*8 + c.ph)*.7; c.w[0].rotation.x = f; c.w[1].rotation.x = -f; }
  if(row.st === 0 && !trans.on && !dlg.lines){ row.st = 1; say('road-01', [
    ['The road','On the rise above the ford, against the first light, a row of stakes. Nine. From here they are thin as pen-strokes, and each has a thing on it that was a man yesterday.'],
    ['Stoica','The ones who came for the boys last month. He had them up before we were back.'],
    ['The road','Nobody in the band looks away. Nobody says anything clever. Neagu crosses himself the Greek way, right to left.'],
    [AG,'I have seen this printed. I was a child, and I took it for a picture of Hell. It is a picture of a border.'],
    [MONS,'You are standing very still.'],
    [AG,'Radu has seen it before. I can feel that he has. It is I who have not.'],
    [MONS,'Yes. Remember which of you it was that flinched.']], () => { row.st = 2; refreshQuest(); lore('The Dragon','The Row','Nine stakes on a rise above the ford at first light, seen from the road. The men who came to take boys for the Sultan. Radu had seen such a thing before. Agrippa had only seen it printed.',60); }); } }
/* ================= Son of the Dragon, stage 5: the chapel on the crag ================= */
const CHX = 6300, LIK = 'The likeness', chap = { st:0, w:0, ls:'idle', lt:0, lx:CHX, lz:-1, lyaw:0, dogS:'heel', dogT:0, stkT:0, stk:null, snap:0, fold:0, holds:0, ink:[] },
  CHQ = ['It is only solid where it is not looking. Keep clear of it. When the dog makes it look down, get behind it and strike.', 'It is done. Look about you, and go out into the ward when you are ready.'];
function standDog(){ const g = new THREE.Group(), bk = L(0x08080a), o = { g, legs:[] };
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(.19,.62,4,10), bk); body.rotation.z = Math.PI/2; body.position.set(0,.62,0); body.castShadow = true; g.add(body);
  const hd = new THREE.Group(); hd.position.set(.52,.88,0); hd.add(new THREE.Mesh(new THREE.SphereGeometry(.16,10,8), bk)); box(.26,.11,.13,bk,.2,-.04,0,hd,false);
  for(const sz of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.055,.18,5), bk); er.position.set(-.04,.17,sz*.09); hd.add(er); const ey = new THREE.Mesh(new THREE.SphereGeometry(.022,6,5), glow(0xffb040)); ey.position.set(.12,.05,sz*.075); hd.add(ey); }
  box(.2,.22,.2,bk,.4,.76,0,g,false).rotation.z = .7; g.add(hd); o.hd = hd;
  for(const [lx,lz] of [[.34,.12],[.34,-.12],[-.34,.12],[-.34,-.12]]){ const lg = new THREE.Group(); lg.position.set(lx,.5,lz); box(.08,.5,.08,bk,0,-.25,0,lg,false); g.add(lg); o.legs.push(lg); }
  const tl = cyl(.03,.02,.45,bk,-.6,.62,0,g,5); tl.rotation.z = -.9; o.tail = tl; g.scale.setScalar(1.25); root.add(g); return o; }
function dogGo(o, tx, tz, sp, dt, time){ const dx = tx-o.g.position.x, dz = tz-o.g.position.z, d = Math.hypot(dx,dz); if(d < .12){ o.legs.forEach(l => l.rotation.z *= .8); return d; }
  const s = Math.min(d, sp*dt); o.g.position.x += dx/d*s; o.g.position.z += dz/d*s; o.g.rotation.y = Math.atan2(dx,dz) - Math.PI/2; o.legs.forEach((l, i) => l.rotation.z = Math.sin(time*(sp > 5 ? 20 : 11) + (i === 1 || i === 2 ? Math.PI : 0))*.6); return d; }
function dogFace(o, x, z, dt){ let a = Math.atan2(x-o.g.position.x, z-o.g.position.z) - Math.PI/2 - o.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); o.g.rotation.y += a*Math.min(1, dt*6); }
// the camp at night: the light on the crag, and the dog on his feet
build(places.poenari, pl => { pl.hemi = pl.group.children.find(c => c.isHemisphereLight); pl.sentry = pl.group.children.find(c => Math.abs(c.position.x-(DX+5.2)) < .01 && Math.abs(c.position.z+10.8) < .01);
  pl.chG = box(3.4,1.5,.1,glow(0xb8ffd8),DX+1,21.4,-19.9,root,false); noHatch.push(pl.chG); pl.chG.visible = false; pl.chL = new THREE.PointLight(0x9fe8c8, 0, 0, 2); pl.chL.position.set(DX+1,22,-17.5); root.add(pl.chL);
  pl.dog2 = standDog(); pl.dog2.g.position.set(DX+4.4,0,-8.8); pl.dog2.g.rotation.y = -1.2; pl.dog2.g.visible = false; });
const campNight = () => dream.raids && !dream.chapel;
pn(4.4, -8.8, 1.6, 'Look at the dog', () => say('road-02', dream.chapel ? [
  [MONS,'You were told to wait inside the walls. I should go back up, if I were you.']] : [[MONS,'I did not arrange this part. It happened, and you are here for it. Come up.'], [AG,'You know the way.'], [MONS,'I know the stair.']]), () => dream.raids && dream.dogUp);
pn(5.9, -10.6, 2, 'Climb the stair in the rock', () => travel('rock', RKX-6.4, .8, Math.PI/2), () => dream.raids && dream.dogUp);
const cp = (x, z, r, label, act, on) => interactables.push({ place:'chapel', pos:new THREE.Vector3(CHX+x,0,z), r, on, label:() => label, act });
cp(3, -7.3, 1.9, 'Look at the book on the lectern', () => say('road-03', [
  ['The lectern','A quarto in limp vellum, written in three hands and two alphabets. It lies open at the working. One leaf, both sides, with the ring drawn small in the margin and the north point left open.'],
  [AG,'It is all here. The whole of it is on one leaf.'],
  [MONS,'It is. Take it or leave it. I know which you will do, and I shall not say.']],
  () => ask('The lectern', 'The reader is bent over the boy by the wall. Nobody is watching the book.', ['Tear out the leaf','Leave the book as it lies'], i => { chap.book = true;
    if(i === 0){ dream.leaf = true; say('road-04', [[AG,'To know how it was done. Only to know.'], [MONS,'Of course.']]); }
    else say('road-05', [[AG,'No. I have seen what it makes.'], [MONS,'Hm. That is not how I remembered it. Well.']]); })), () => chap.st === 4 && !chap.book);
cp(1.4, 8.4, 1.6, 'Look at the dog', () => say('road-06', [[MONS, dream.leaf ? 'Fold it small. You will want it flat, later.' : 'He is counting what this cost him, and then he will see you. Go and look at his house while you wait. One is not often let in.']]), () => chap.st === 4);
cp(0, 9.4, 1.7, 'Go out into the ward', () => travel('ward', WDX, -4, 0), () => chap.st === 4);
/* ================= Son of the Dragon: Poenari castle, pass 1 (the spine) ================= */
const RKX = 6600, WDX = 6900, GRX = 7200, HLX = 7500, LDX = 7800, cstl = { seen:{}, cur:null };
let snowTex = null;
const cSnow = (pl, n=520) => { if(!snowTex){ const cv = document.createElement('canvas'); cv.width = cv.height = 32; const g = cv.getContext('2d'), gr = g.createRadialGradient(16,16,0,16,16,16); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.45,'rgba(255,255,255,.75)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0,0,32,32); snowTex = new THREE.CanvasTexture(cv); }
  pl.snowL = [[Math.round(n*1.5),40,.085,3.2,.9],[Math.round(n*1.7),84,.2,2.1,.5]].map(([m,sp,sz,px,op]) => { const pos = new Float32Array(m*3); for(let i=0;i<m;i++){ pos[i*3] = (Math.random()-.5)*sp; pos[i*3+1] = Math.random()*16 - 2; pos[i*3+2] = (Math.random()-.5)*sp; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos,3)); const pt = new THREE.Points(g, new THREE.PointsMaterial({color:0xffffff, map:snowTex, size:sz, transparent:true, opacity:op, depthWrite:false, alphaTest:.02})); pt.frustumCulled = false; root.add(pt); noHatch.push(pt); return { pt, sp, sz, px }; }); pl.snow = pl.snowL[0].pt; };
function snowFall(pl, dt, time, px, pz){ const gm = pl.gust || 1, gust = (1.5 + Math.sin(time*.21)*1.1 + Math.max(0, Math.sin(time*.67 + 1))*1.6)*gm, wx = gust*.9, wz = gust*.35 + Math.sin(time*.13)*.5;
  pl.snowL.forEach((Ly, k) => { const sp = Ly.pt.geometry.attributes.position, a = sp.array, h = Ly.sp/2; for(let i=0;i<sp.count;i++){ const j = i*3, ph = i*1.7; a[j] += (wx + Math.sin(time*1.3 + ph)*.5)*dt; a[j+2] += (wz + Math.cos(time*1.1 + ph)*.5)*dt; a[j+1] -= dt*(.75 + (i%7)*.11 + (k ? .1 : .3))*(.8 + gm*.2); if(a[j+1] < -2){ a[j+1] += 16; } if(a[j] > h) a[j] -= Ly.sp; else if(a[j] < -h) a[j] += Ly.sp; if(a[j+2] > h) a[j+2] -= Ly.sp; else if(a[j+2] < -h) a[j+2] += Ly.sp; }
    sp.needsUpdate = true; Ly.pt.position.set(px, 0, pz); Ly.pt.material.size = view === 'iso' ? Ly.px : Ly.sz; }); }
const cShell = (pl, X, w, d, h, wall, flr) => { floor(flr, X, 0, w+2, d+2); box(w+2,h,1,wall,X,h/2,-d/2-.5); box(1,h,d,wall,X-w/2-.5,h/2,0); pl.hide.push(box(1,h,d,wall,X+w/2+.5,h/2,0), box(w+2,h,1,wall,X,h/2,d/2+.5), box(w+2,.4,d+2,M.dark,X,h+.2,0)); };
const cSteps = (X, x, z, dir, mat) => { for(let i=0;i<7;i++) box(.46,.26*(i+1),1.5,mat,X+x+dir*i*.46,.13*(i+1),z); collide(X+x-.3+(dir < 0 ? -2.8 : 0),z-.8,X+x+.3+(dir > 0 ? 2.8 : 0),z+.8); };
const cSleeper = (x, z, ry, c) => { const g = robed({robe:L(c)}); g.rotation.set(0,ry,Math.PI/2); g.position.set(x,.28,z); box(1.9,.1,.8,L(0xb89a58),x,.05,z,root,false).rotation.y = ry; (window.sleepList = window.sleepList || []).push({ g, ry, ph:Math.random()*6, rate:.95 + Math.random()*.35, next:4 + Math.random()*14, t:9, to:0, from:0, off:0 }); return g; };
