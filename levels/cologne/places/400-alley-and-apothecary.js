// the alley between the apothecary and the Abbot's lodging
places.town.bounds[0] = -40.3;
collide(-42,-41,-33.4,-19.95); collide(-42,-16.55,-33.4,81);
box(1.1,2.1,.2,M.dark,-37,1.05,-19.96,town,false); box(1.4,.16,.3,M.stone,-37,2.2,-19.94,town,false); box(.16,.22,.24,L(0xc9a44a),-36.62,1.05,-19.92,town,false);
box(1.5,.08,.08,M.iron,-32.8,4.2,-24,town,false); cyl(.3,.2,.34,M.stone,-32.2,3.7,-24,town,8); box(.06,.5,.06,M.wood,-32.1,4.05,-24,town,false).rotation.z = .5;
barrel(-35.4,-17.3); box(.9,.7,.9,M.wood,-39.2,.35,-17.4,town); collide(-39.7,-17.9,-38.7,-16.9);
const alleyMark = doorMark(-37,2.6,-19.5);
interactables.push({ pos:new THREE.Vector3(-37,0,-19.3), r:1.6, label:() => player.key ? 'Unlock the side door' : 'A side door, locked',
  act(){ if(!player.key){ toast('A stout lock with a unicorn on the plate. Someone has the key.', 2600); return; } travel('apothecary', AX+2.6, 2.2, -Math.PI/2); } });

const AX = 1500;
mkPlace('apothecary', { bounds:[AX-3.6,AX+3.6,-3.1,3.1], zoom:6.8, music:'lodging', label:'The Unicorn · still-room', title:'The Still-Room', sub:'Behind the apothecary at the sign of the Unicorn' });
build(places.apothecary, pl => {
  root.add(new THREE.HemisphereLight(0x7a8690, 0x241c14, .2));
  floor(tileMat('#6f5a44','#63503c',8,2), AX, 0, 8, 7);
  box(9,3.8,1,M.plaster,AX,1.9,-4); box(1,3.8,8,M.plaster,AX-4.5,1.9,0);
  pl.hide.push(box(1,3.8,8,M.plaster,AX+4.5,1.9,0), box(9,3.8,1,M.plaster,AX,1.9,4), box(9,.4,8,M.wood,AX,4,0), box(.3,2.2,1.1,M.wood,AX+3.95,1.1,2.2,root,false));
  // shelves of jars along the north wall
  box(6.4,2.8,.5,M.wood,AX-.4,1.4,-3.3); collide(AX-3.7,-3.6,AX+2.9,-2.95);
  let s = 31; const rnd = () => (s = (s*16807)%2147483647)/2147483647; const jar = [M.linen, M.stone, L(0x6a7a52), M.red, M.blue];
  for(let r=0;r<3;r++){ box(6.2,.06,.44,M.dark,AX-.4,.55+r*.8,-3.28,root,false); for(let x=-3.3;x<2.4;x+=.42+rnd()*.2){ const h = .26+rnd()*.22; cyl(.11,.13,h,jar[Math.floor(rnd()*jar.length)],AX+x,.58+r*.8+h/2,-3.1,root,7); } }
  // herbs drying from the beams
  for(const z of [-1,1]) pl.hide.push(box(8,.2,.2,M.dark,AX,3.7,z,root,false));
  for(let i=0;i<9;i++){ const m = new THREE.Mesh(new THREE.ConeGeometry(.16,.7,5), L(0x5f6d44)); m.position.set(AX-3+i*.72,3.1,(i%2?1:-1)); m.rotation.x = Math.PI; m.castShadow = true; root.add(m); }
  // the still
  box(1.6,.9,1,M.stone,AX-3.1,.45,1.6); collide(AX-3.95,1,AX-2.3,2.2); const brass = L(0xc9a44a);
  { const b = new THREE.Mesh(new THREE.SphereGeometry(.34,10,8), brass); b.position.set(AX-3.3,1.2,1.6); b.castShadow = true; root.add(b); const hd = new THREE.Mesh(new THREE.ConeGeometry(.24,.5,8), brass); hd.position.set(AX-3.3,1.72,1.6); root.add(hd);
    const arm = cyl(.035,.035,.9,brass,AX-2.9,1.7,1.6,root,5); arm.rotation.z = 1.1; cyl(.12,.14,.3,M.linen,AX-2.5,1.05,1.6,root,7); }
  fire(AX-3.1,.05,.95,16,0xffb070,.3);
  // work table, mortar, scales
  box(2.2,.1,1,M.wood,AX+.4,.95,.4); for(const a of [-1,1]) box(.1,.95,.9,M.wood,AX+.4+a*1,.47,.4); collide(AX-.7,-.1,AX+1.5,.9);
  cyl(.16,.11,.2,M.stone,AX-.2,1.1,.4,root,8); box(.04,.3,.04,M.wood,AX-.14,1.3,.4,root,false).rotation.z = .4;
  box(.04,.4,.04,brass,AX+1,1.2,.5,root,false); box(.6,.03,.03,brass,AX+1,1.4,.5,root,false); for(const d of [-.28,.28]) cyl(.1,.1,.02,brass,AX+1+d,1.22,.5,root,8);
  // the reading desk and the notebook
  box(.5,1.05,.5,M.wood,AX+2.9,.52,-1.6); const top = box(.85,.07,.65,M.wood,AX+2.9,1.1,-1.6); top.rotation.z = .3; const nb = box(.55,.05,.42,M.linen,AX+2.88,1.17,-1.6); nb.rotation.z = .3; collide(AX+2.5,-2,AX+3.3,-1.2);
  cyl(.03,.03,.24,M.linen,AX+3.2,1.3,-2.1,root,5); fire(AX+3.2,1.36,-2.1,14,0xffdcb0,.26);
  doorMark(AX+2.9,2.3,-1.6);
});
door('apothecary', AX+3.2, 2.2, 'Slip back into the alley', 'town', -37, -18.4, Math.PI/2, null, 2.5);
interactables.push({ place:'apothecary', pos:new THREE.Vector3(AX+2.1,0,-1.4), r:1.7, label:() => player.readHohenheim ? 'The notebook, left as it lay' : 'Read the notebook on the desk', act(){
  if(player.readHohenheim) return say('apothecary-01', [[AG,'Hohenheim. I shall remember the name.']]);
  say('apothecary-02', [
    ['The notebook','Not a printed book. A quire of notes in a cramped Swiss hand, sent north from Villach "to the herb-wife of Cologne, who knows more than the faculty." Signed: Theophrastus von Hohenheim.'],
    ['The notebook','"The physician is not made by Galen, nor by Avicenna, but by the sick. All things are poison, and nothing is without poison; the dose alone decides. What the miner breathes, he becomes."'],
    ['The notebook','"Three things are in every body: that which burns, that which smokes, and that which is left as ash. Call them sulphur, mercury and salt. Sickness is their quarrel."'],
    [AG,'He reads the body as the Abbot reads the heavens: one more book in the same hand. The stars above, the metals below, and a man between them, made of both.'],
    [AG,'A physician who is also a magus. I had not thought the two could be one trade.'],
    [AG,'This is hers, and she will want it when she comes home. I leave it where it lies. But I shall remember the name.']
  ], () => { player.readHohenheim = true; lore('Medicine','The Hohenheim Notebook','Notes by one Theophrastus von Hohenheim: the dose makes the poison; the body is sulphur, mercury and salt; the sick teach more than the books. You read it and left it.',60); toast('Journal: The Hohenheim Notebook', 2600); }); } });
interactables.push({ place:'apothecary', pos:new THREE.Vector3(AX-.4,0,-2.3), r:1.7, label:() => 'Look along the shelves', act(){ say('apothecary-03', [
  ['The shelves','Theriac. Oil of scorpions. Powdered pearl. And under them, in plain crocks with a woman\'s neat labels: willow bark, foxglove, feverfew, poppy. The cheap row is the one that has been used.'],
  [AG,'The faculty sells the top shelf. She healed with the bottom one. I begin to see why a physician named her.']],
  () => { if(lore('Medicine','Margarethe\'s Shelves','An apothecary\'s costly compounds above, a herb-wife\'s simples below. The simples are the ones that work.')) toast('Journal: Margarethe\'s Shelves', 2000); }); } });
interactables.push({ place:'apothecary', pos:new THREE.Vector3(AX-2.2,0,1.5), r:1.6, label:() => 'Examine the still', act(){ say('apothecary-04', [
  ['The still','A copper alembic over a banked fire, still warm. Someone has been drawing spirit of lavender, and stopped in the middle of the work when they came for her.']]); } });

/* ================= the wood by the churchyard, the life of the town, the glaziers' workshop ================= */
const life = { crows:[], walkers:[], dogs:[], idlers:[], workers:[] }; for(const q of (window.__idl || [])) life.idlers.push(q);
const leafA = L(0x39452f), leafB = L(0x2c3a2c), bone = L(0xd9d2bc);
const barkM = L(0x241d17), barkL = L(0x3a2f25), leafC = L(0x4a4a26), leafD = L(0x5c4322), firA = L(0x1f2e24), firB = L(0x2a3a2a);
const tRnd = s => () => (s = (s*1103515245 + 12345) & 0x7fffffff)/0x7fffffff, V3 = (x, y, z) => new THREE.Vector3(x, y, z), UPV = new THREE.Vector3(0,1,0);
function limb(g, a, b, r0, r1, mat=barkM, seg=6){ const d = new THREE.Vector3().subVectors(b, a), len = d.length(), m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, seg), mat); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(UPV, d.normalize()); m.castShadow = true; g.add(m); return m; }
function grow(g, a, dir, len, r, depth, rnd, tips, o={}){ const b = a.clone().addScaledVector(dir, len); b.y += len*(o.lift ?? .12); limb(g, a, b, r, r*.62, o.mat || barkM, depth > 1 ? 6 : 5); if(depth <= 0){ tips.push(b); return; }
  const n = depth > 1 ? 3 : 2; for(let i=0;i<n;i++){ const ax = V3(rnd()-.5, rnd()-.5, rnd()-.5).normalize(), nd = dir.clone().applyAxisAngle(ax, .45 + rnd()*.55).normalize(); nd.y = Math.max(nd.y, o.minY ?? -.15); grow(g, i === 0 ? b : a.clone().lerp(b, .45 + rnd()*.45), nd, len*(.6 + rnd()*.18), r*.6, depth-1, rnd, tips, o); } }
function deadTree(x,z,h){ const g = new THREE.Group(), r = tRnd(Math.round(x*71 + z*131 + 9)); g.position.set(x,0,z); g.rotation.y = x*1.7+z; root.add(g); const lean = V3((r()-.5)*.16, 1, (r()-.5)*.16).normalize(), top = lean.clone().multiplyScalar(h*.5), tips = [];
  limb(g, V3(0,0,0), top, .05*h + .07, .03*h + .03, barkM, 7); for(let k=0;k<3;k++){ const a = k*2.1 + r()*1.2; limb(g, V3(Math.cos(a)*.05*h + Math.cos(a)*.16, 0, Math.sin(a)*.05*h + Math.sin(a)*.16), V3(0, h*.1, 0), .05, .09, barkM, 5); }
  for(let k=0;k<4;k++){ const a = k*1.6 + r()*1.1, d = V3(Math.cos(a)*.75, .5 + r()*.4, Math.sin(a)*.75).normalize(); grow(g, lean.clone().multiplyScalar(h*(.3 + k*.065)), d, h*(.2 + r()*.08), .022*h + .02, 2, r, tips, {lift:.1}); }
  grow(g, top, lean, h*.24, .03*h + .03, 2, r, tips, {lift:0}); collide(x-.3,z-.3,x+.3,z+.3); return g; }
function firTree(x,z,h){ const g = new THREE.Group(), r = tRnd(Math.round(x*53 + z*97 + 3)); g.position.set(x,0,z); root.add(g); limb(g, V3(0,0,0), V3((r()-.5)*.1, h*.96, (r()-.5)*.1), .035*h + .05, .01, barkM, 6); const N = 6;
  for(let k=0;k<N;k++){ const t = k/(N-1), rad = h*(.3 - .22*t)*(.9 + r()*.2), ht = h*(.3 - .1*t), G = new THREE.ConeGeometry(rad, ht, 9, 1, true), p = G.attributes.position; for(let i=0;i<p.count;i++){ if(p.getY(i) < 0){ const q = .78 + r()*.4; p.setX(i, p.getX(i)*q); p.setZ(i, p.getZ(i)*q); p.setY(i, p.getY(i) - r()*ht*.22); } } G.computeVertexNormals();
    const m = new THREE.Mesh(G, new THREE.MeshLambertMaterial({color:k%2 ? 0x2a3a2a : 0x1f2e24, side:THREE.DoubleSide, flatShading:true})); m.position.set((r()-.5)*.08*h, h*(.3 + .6*t) , (r()-.5)*.08*h); m.rotation.y = r()*6; m.castShadow = m.receiveShadow = true; g.add(m); }
  collide(x-.3,z-.3,x+.3,z+.3); return g; }
function oakTree(x,z,h){ const g = new THREE.Group(), r = tRnd(Math.round(x*37 + z*113 + 5)); g.position.set(x,0,z); root.add(g); const top = V3((r()-.5)*.3, h*.42, (r()-.5)*.3), tips = [];
  limb(g, V3(0,0,0), top, .05*h + .1, .035*h + .05, barkL, 7); for(let k=0;k<4;k++){ const a = k*1.57 + r(); limb(g, V3(Math.cos(a)*(.07*h + .2), 0, Math.sin(a)*(.07*h + .2)), V3(0, h*.1, 0), .05, .1, barkL, 5); }
  for(let k=0;k<4;k++){ const a = k*1.57 + r()*1.2, d = V3(Math.cos(a)*.7, .55 + r()*.35, Math.sin(a)*.7).normalize(); grow(g, top.clone().multiplyScalar(.8 + k*.07), d, h*(.22 + r()*.08), .022*h + .03, 1, r, tips, {lift:.14, mat:barkL}); }
  tips.push(top.clone().add(V3(0, h*.3, 0))); const mats = [leafA, leafB, leafA, leafC, leafB, leafD];
  for(const t of tips) for(let j=0;j<2;j++){ const G = new THREE.IcosahedronGeometry(h*(.13 + r()*.07), 1), p = G.attributes.position; for(let i=0;i<p.count;i++){ const q = .78 + ((Math.sin(p.getX(i)*31 + p.getY(i)*17 + p.getZ(i)*23) + 1)/2)*.44; p.setXYZ(i, p.getX(i)*q, p.getY(i)*q*.8, p.getZ(i)*q); } G.computeVertexNormals(); const mm = mats[Math.floor(r()*6)].clone(); mm.flatShading = true; const m = new THREE.Mesh(G, mm); m.position.copy(t).add(V3((r()-.5)*h*.16, (r()-.3)*h*.1, (r()-.5)*h*.16)); m.castShadow = m.receiveShadow = true; g.add(m); }
  collide(x-.35,z-.35,x+.35,z+.35); return g; }
