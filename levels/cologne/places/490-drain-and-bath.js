const SWX = 2700, hatchPos = new THREE.Vector3(33.4,0,26.2), hatch = [];
{ const r0 = root; root = town;
  hatch.push(box(2,.06,2,L(0x050404),hatchPos.x,.04,hatchPos.z,town,false), box(2.3,.22,.2,M.stone,hatchPos.x,.11,hatchPos.z-1.05,town,false), box(2.3,.22,.2,M.stone,hatchPos.x,.11,hatchPos.z+1.05,town,false),
    box(.2,.22,2.3,M.stone,hatchPos.x-1.05,.11,hatchPos.z,town,false), box(.2,.22,2.3,M.stone,hatchPos.x+1.05,.11,hatchPos.z,town,false));
  const gr = new THREE.Group(); for(let i=0;i<6;i++) box(.07,.07,1.9,M.iron,-.8+i*.32,0,0,gr,false); box(1.8,.07,.07,M.iron,0,0,-.9,gr,false); box(1.8,.07,.07,M.iron,0,0,.9,gr,false);
  gr.position.set(hatchPos.x-1.7,.5,hatchPos.z); gr.rotation.z = 1.1; town.add(gr); hatch.push(gr); hatch.forEach(m => m.visible = false); root = r0; }
mkPlace('sewer', { bounds:[SWX-43.4,SWX+29.4,-4.5,4.5], zoom:10, music:'crypt', follow:true, spawn:[SWX+26,0], label:'Under Cologne', title:'The Roman Drain', sub:'Nine yards beneath Budengasse' });
build(places.sewer, pl => {
  root.add(new THREE.HemisphereLight(0x5a6672, 0x14100c, .12));
  const blk = tileMat('#7c766c','#6e685f',22,2), wet = new THREE.MeshLambertMaterial({color:0x1c2a30});
  floor(wet, SWX-2, 0, 66, 5.4); floor(tileMat('#6f6a62','#625d55',4,4), SWX-39, 0, 10.4, 10.4);
  for(const sz of [-1,1]) box(64,.16,.7,M.stone,SWX-2,.08,sz*2.2);   // kerb stones either side of the water
  // drain walls: north stays, south and vault are hidden in the isometric view
  const nw = new THREE.Mesh(new THREE.BoxGeometry(64,4.2,1), blk); nw.position.set(SWX-2,2.1,-3); root.add(nw); nw.receiveShadow = true;
  const sw = new THREE.Mesh(new THREE.BoxGeometry(64,4.2,1), blk); sw.position.set(SWX-2,2.1,3); root.add(sw); pl.hide.push(sw);
  { const v = box(64,.5,6,M.dark,SWX-2,5.5,0,root,false); pl.hide.push(v); }       // dark above the vault
  collide(SWX-34,-8,SWX+31,-2.5); collide(SWX-34,2.5,SWX+31,8);
  for(let x = SWX+24; x > SWX-32; x -= 8){ box(.5,4.2,.14,M.dark,x,2.1,-2.46,root,false); }                         // joints
  for(const x of [SWX+17, SWX-7, SWX-23]){ box(1.5,1.7,.3,L(0x040404),x,1.15,-2.42,root,false); box(1.9,.3,.4,M.stone,x,2.15,-2.4,root,false); for(let i=0;i<4;i++) box(.06,1.7,.06,M.iron,x-.55+i*.37,1.15,-2.3,root,false); }
  for(const x of [SWX+22, SWX+4, SWX-14, SWX-30]){ cyl(.05,.05,.7,M.iron,x,2.2,-2.3,root,5).rotation.x = -.5; fire(x,2.4,-2.1,26,0xffcf9a,.45); }
  // the mouth, east: a grating and the night beyond
  box(1,4.2,6,blk,SWX+30.5,2.1,0); box(.3,2.2,2,L(0x0a1016),SWX+29.95,1.3,0,root,false); for(let i=0;i<5;i++) box(.07,2.2,.07,M.iron,SWX+29.8,1.3,-.8+i*.4,root,false);
  // the watch fire and litter of Konrad's men
  fire(SWX+1,.1,1.4,34,0xffc890,.7); barrel(SWX-1.2,1.9); box(.9,.5,.6,M.wood,SWX+2.6,.25,1.9); box(.7,.05,.5,M.linen,SWX+2.6,.53,1.9,root,false);
  // ---- the foot of the shaft ----
  const N = -5.2, W = SWX-44.2;
  const wn = new THREE.Mesh(new THREE.BoxGeometry(11,13,1), blk); wn.position.set(SWX-39,6.5,N-.5); root.add(wn);
  const ww = new THREE.Mesh(new THREE.BoxGeometry(1,13,11.4), blk); ww.position.set(W-.5,6.5,0); root.add(ww);
  pl.hide.push(box(11,13,1,M.stone,SWX-39,6.5,5.7), box(1,8.6,2.9,M.stone,SWX-33.5,8.7,-3.85), box(1,8.6,2.9,M.stone,SWX-33.5,8.7,3.85), box(1,8.6,5,M.stone,SWX-33.5,8.7,0));
  box(1,4.4,2.7,blk,SWX-33.5,2.2,-3.85); pl.hide.push(box(1,4.4,2.7,blk,SWX-33.5,2.2,3.85));
  // round-arched niches up the shaft walls, and the stair winding into rubble
  for(let k=0;k<3;k++) for(const x of [SWX-41.5,SWX-38,SWX-35.6]){ box(.9,1.3,.2,L(0x050505),x+k*.4,5.4+k*2.6,N+.06,root,false); cyl(.45,.45,.2,L(0x050505),x+k*.4,6.05+k*2.6,N+.06,root,10).rotation.x = Math.PI/2; }
  for(let i=0;i<9;i++) box(1.5,.3,1.1,M.stone,W+.85,4.6+i*.5,3.6-i*1.05);
  for(let i=0;i<7;i++){ const rb = box(.7+Math.random()*.9,.5+Math.random()*.5,.7+Math.random()*.8,M.stone,W+1+Math.random()*1.2,9+Math.random()*1.4,-3.6+Math.random()*2,root,false); rb.rotation.set(Math.random(),Math.random(),Math.random()); }
  // the pool: three steps down to still water
  const px = SWX-40.3, pz = .4;
  for(let i=0;i<3;i++){ const w = 5.4-i*.9; box(w,.16,w,M.stone,px,-.08-i*.16,pz,root,false); }
  const water = new THREE.Mesh(new THREE.PlaneGeometry(2.9,2.9), new THREE.MeshLambertMaterial({color:0x0e2a36, emissive:0x0a2530})); water.rotation.x = -Math.PI/2; water.position.set(px,.02,pz); root.add(water);
  box(3.3,.1,.2,M.stone,px,.05,pz-1.6,root,false); box(3.3,.1,.2,M.stone,px,.05,pz+1.6,root,false); box(.2,.1,3.3,M.stone,px-1.6,.05,pz,root,false); box(.2,.1,3.3,M.stone,px+1.6,.05,pz,root,false);
  collide(px-1.5,pz-1.5,px+1.5,pz+1.5);
  const cold = new THREE.PointLight(0x7fd0ff, 16, 0, 2); cold.position.set(px,1.2,pz); root.add(cold); pl.cold = cold;
  // the chalk circle on the lowest step
  { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.clearRect(0,0,256,256); g.strokeStyle = '#efe9da'; g.lineWidth = 5; g.beginPath(); g.arc(128,128,112,0,7); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(128,128,86,0,7); g.stroke();
    g.fillStyle = '#efe9da'; g.font = '20px Georgia,serif'; g.textAlign = 'center'; for(let i=0;i<14;i++){ g.save(); g.translate(128,128); g.rotate(i/14*6.283); g.fillText('✶☌△☍□⚹☊'[i%7] || '+',0,-93); g.restore(); }
    g.strokeStyle = '#9a2a1c'; g.lineWidth = 4; g.beginPath(); for(let i=0;i<8;i++){ const a = i*3/7*6.283; g[i ? 'lineTo' : 'moveTo'](128+Math.sin(a)*84,128-Math.cos(a)*84); } g.stroke();
    const c = new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv), transparent:true})); c.rotation.x = -Math.PI/2; c.position.set(SWX-36.6,.03,2.4); root.add(c); }
  // the lintel mark on the west wall, and the Hebrew beside the water
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#5d5850'; g.fillRect(0,0,128,128); g.strokeStyle = '#1a1714'; g.lineWidth = 7; g.beginPath(); g.arc(64,64,50,0,7); g.stroke();
    g.fillStyle = '#1a1714'; for(let i=0;i<4;i++){ g.save(); g.translate(64,64); g.rotate(i*Math.PI/2); g.beginPath(); g.moveTo(0,0); g.lineTo(-17,-40); g.lineTo(17,-40); g.closePath(); g.fill(); g.restore(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m.rotation.y = Math.PI/2; m.position.set(W+.03,3.5,pz); root.add(m);
    box(.3,.5,3.6,M.stone,W+.15,2.7,pz); box(.3,2.6,.4,M.stone,W+.15,1.3,pz-1.6); box(.3,2.6,.4,M.stone,W+.15,1.3,pz+1.6); box(.1,2.4,2.8,L(0x060606),W+.06,1.25,pz,root,false);
    const hv = document.createElement('canvas'); hv.width = 256; hv.height = 64; const h = hv.getContext('2d'); h.fillStyle = '#69645b'; h.fillRect(0,0,256,64); h.fillStyle = '#231f1b'; h.font = '30px serif'; h.textAlign = 'center'; h.textBaseline = 'middle'; h.fillText('מקור מים חיים',128,34);
    const hb = new THREE.Mesh(new THREE.PlaneGeometry(2,.5), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(hv)})); hb.position.set(SWX-42,1.5,N+.03); root.add(hb); }
  // seven niches with lead tablets, along the north wall
  pl.tabs = []; for(let i=0;i<7;i++){ const x = SWX-34.8-i*.78; box(.56,.8,.14,L(0x050505),x,2.5,N+.05,root,false); cyl(.28,.28,.14,L(0x050505),x,2.9,N+.05,root,8).rotation.x = Math.PI/2;
    const t = box(.34,.46,.06,i ? M.iron : L(0x2a1410),x,2.42,N+.14,root,false); if(i){ box(.2,.1,.03,M.red,x,2.3,N+.18,root,false); } else { t.rotation.z = .25; const em = new THREE.Mesh(new THREE.SphereGeometry(.05,6,4), glow(0xff5a20)); em.position.set(x,2.4,N+.2); root.add(em); pl.em = em; }
    pl.tabs.push(t); }
  const tl = new THREE.PointLight(0xffb070, 5, 0, 2); tl.position.set(SWX-37,3,N+1.4); root.add(tl);
  collide(SWX-34.2,-9,SWX-32.8,-2.5); collide(SWX-34.2,2.5,SWX-32.8,9);
});
places.sewer.bounds = [SWX-43.5,SWX+29.4,-4.6,4.9];
{ const m = door('town', hatchPos.x, hatchPos.z, 'Climb down into the drain', 'sewer', SWX+26, 0, -Math.PI/2, () => stage === 6, 1.6); m.visible = false; hatch.push(m); }
door('sewer', SWX+28.6, 0, 'Climb back up to the quay', 'town', hatchPos.x-2.2, hatchPos.z, -Math.PI/2, null, 2.6);
const sewerMen = [spawnMan(SWX-.6,.9,{place:'sewer', coat:0x4a3a2c, weapon:'cudgel', yaw:1.57, exit:new THREE.Vector3(SWX+28,0,0), breaks:true}),
                  spawnMan(SWX+2.4,-1.2,{place:'sewer', coat:0x3a3f36, weapon:'knife', hat:false, vsSeb:true, yaw:1.57, hp:40, dmg:7, speed:3.9}),
                  spawnMan(SWX-3.2,-.6,{place:'sewer', coat:0x54483a, weapon:'cudgel', yaw:1.57, hp:52})];
sewerMen.forEach(m => m.g.visible = true);
const sewerBand = { men:sewerMen, done(){ earn(6, 'the watch-fire\'s dice money'); toast('Sebastian: “Three men to guard a ditch. What is at the end of it?”', 3800); } };
sewerMen.forEach(m => m.band = sewerBand);
const sw = (x, z, r, label, act, on) => interactables.push({ place:'sewer', pos:new THREE.Vector3(SWX+x,0,z), r, on, label:() => label, act });
const seen = { circle:false, hebrew:false, mark:false };
sw(-7, -1.6, 2, 'Look into the side drain', () => say('drain-01', [['The side drain','Choked with fallen brick a few yards in. A draught comes down it, and on the draught a smell of cold stone and old incense. It runs north, toward the cathedral.']]));
sw(-36.6, 2.4, 1.9, 'Examine the circle', () => say('drain-02', [
  ['The circle','Chalk, and something darker than chalk, on the lowest step. The letters round it are sure and quick. Whoever drew this has drawn it many times.'],
  [AG,'Konrad\'s hand shook tonight when he had only his own name to sign. This is not his hand. He was given a word, and here is where it was spoken: over the one water in Cologne that no priest watches.']],
  () => { seen.circle = true; lore('Arcana','The Circle at the Pool','The Familiar was bound at the foot of the old bath, over living water, by a practised hand that was not Brother Konrad\'s.',40); }));
sw(-42, -3.6, 1.9, 'Read the letters by the water', () => { seen.hebrew = true; player.hebrew
  ? say('drain-03', [['The inscription','Cut in the stone beside the water and worn soft. With Reuchlin in your head and a finger under each letter, you have it at last. Mekor mayim chayim. A spring of living water.'],
         [AG,'Jeremiah. They have forsaken me, the fountain of living waters. Whoever cleared this shaft could read that as well as I can. They knew exactly what they were fouling.']],
      () => lore('Letters','A Spring of Living Water','The Hebrew cut beside the pool, read with Reuchlin\'s grammar: mekor mayim chayim, a spring of living water. The words are Jeremiah\'s.',45))
  : say('drain-04', [['The inscription','Letters cut in the stone beside the water, square and worn soft. Hebrew. You know the shapes and nothing more.'],
         [AG,'I can plead in two laws and read three tongues, and I am blind here. Jakob will know.'],
         ['The inscription','You take a rubbing on the back of your enlistment paper.']],
      () => { player.rubbing = true; lore('Letters','A Rubbing from the Pool','Hebrew letters from the stone beside the pool, rubbed onto the back of an enlistment paper. Unread. Jakob will know.',20); }); });
sw(-43, .4, 2.1, 'Look at the mark over the arch', () => say('drain-05', [
  ['The mark','Above the arch, cut deep and long ago: a small cross with splayed arms inside a ring. No mason signs his work so. Its edges are soft with age. Two hundred years, perhaps more.'],
  ['Sebastian','The Temple held land at Deutz, across the ferry. My grandfather still called the farm by their name.'],
  [AG,'The Temple was burned out of the world before this bath was filled. What would its knights have wanted with a Jews\' well?'],
  ['Sebastian','Ask who wants it now. Whoever dug this out did not make that mark. They came looking for it.']],
  () => { seen.mark = true; lore('Statecraft','The Splayed Cross','An old mark over the arch at the pool: a splayed cross in a ring. The Order of the Temple held land at Deutz before it was suppressed. Whoever cleared the shaft came looking for the mark.',45); }));
sw(-37.2, -3.9, 2.3, 'Examine the seven niches', () => {
  if(!(seen.circle && seen.hebrew && seen.mark)) return say('drain-06', [['The niches','Seven small niches in the wall, each with a tablet of lead. Look at the rest of this place first. You will want to understand what you are reading.']]);
  say('drain-07', [['The niches','Seven niches, seven tablets of lead. On each a planet\'s sign and a name. Six are sealed with red wax. The seventh is split and scorched: the sign of Mars, and under it COLONIA.'],
       [AG,'Mars. Cologne. That was the thing in the churchyard. One of seven.'],
       ['The niches','You read the others by torchlight. Saturn. Jupiter. The Sun. Venus. Mercury. The Moon. Under the next sign along, a name: VALENTIA.'],
       ['Sebastian','Valencia. That is where the company is marching.'],
       [AG,'Then somebody knew the Emperor\'s road before the Emperor\'s captains did.'],
       ['The foot of the shaft','You turn for the drain. You do not see Sebastian stoop, lift the broken tablet from its niche, and put it inside his coat.']],
    () => { bath = 9; places.sewer.tabs[0].visible = false; if(places.sewer.em) places.sewer.em.visible = false; lore('Arcana','One of Seven','Seven lead tablets at the pool, one for each planet, each with a city\'s name. Mars and Cologne is broken. The next reads Valencia.',120); refreshQuest();
      sebBark('Up. I have had enough of the underside of this town.'); }); });
function updateSewer(dt, time){
  const px = player.pos.x - SWX; if(bath < 1) bath = 1;
  if(bath === 1 && !dlg.lines && !trans.on){ bath = 2; refreshQuest(); say('drain-08', [
    ['The drain','A barrel vault of grey blocks, each as long as a man, running west under the city into the dark. Water to the ankle. Nothing has drained here for a thousand years.'],
    ['Sebastian','Rome built this to carry filth to the river. Tonight it carried a friar the other way.'],
    [AG,'Nine yards of earth over our heads, and Cologne asleep on top of it. Nobody has walked here since the legions.'],
    ['Sebastian','Somebody has. Look at the torches.']]); }
  if(!sewerBand.on && px < 11 && !dlg.lines){ sewerBand.on = true; toast('Hired man: “Nobody comes up the drain. Friar\'s orders. Put them in the water!”', 3600); rouse(sewerBand); }
  if(bath === 2 && px < -32.5 && !dlg.lines){ bath = 3; refreshQuest(); say('drain-09', [
    ['The foot of the shaft','The drain opens into the bottom of a square shaft. A stair winds up its walls, past round-arched niches, into rubble and dark. At the bottom is a pool, perfectly still. The water is clean.'],
    [AG,'Living water. It rises and falls with the Rhine. This is the Jews\' bath, the one the council filled with rubble when it drove them out. Eighty years ago.'],
    ['Sebastian','Then somebody has spent a great many nights with a shovel.']]); }
  const pl = places.sewer; pl.cold.intensity = 14 + Math.sin(time*1.3)*3; if(pl.em) pl.em.scale.setScalar(1 + .5*Math.sin(time*8));
}

/* ---------- the Old Cathedral, under the choir: three layers down and back in time ---------- */
const OX = 3000, oldWall = {};
{ const r0 = root, c0 = colliders; root = places.crypt.group; colliders = places.crypt.cols;
  oldWall.patch = box(1.9,2.7,.16,L(0x9a9488),KX+5.3,1.35,-8.95,root,false); for(let i=0;i<5;i++) box(1.9,.04,.18,M.dark,KX+5.3,.3+i*.55,-8.94,root,false);
  oldWall.hole = box(1.5,2.2,.2,L(0x030303),KX+5.3,1.1,-8.93,root,false); oldWall.hole.visible = false;
  oldWall.rub = [];
  oldWall.bricks = []; for(let r=0;r<5;r++) for(let c=0;c<3;c++){ const m = box(.6,.5,.2,L(r%2 ? 0x9a9488 : 0x8e887c),KX+4.7+c*.62+(r%2 ? .1 : -.1),.27+r*.54,-8.92,root,false); m.visible = false; oldWall.bricks.push({ m, k:r >= 3 ? 0 : r >= 1 ? 1 : 2, v:null, w:0 }); }
  oldWall.dust = []; for(let i=0;i<15;i++){ const m = box(.16,.16,.16,L(0xcfc8b8),0,0,0,root,false); m.visible = false; oldWall.dust.push({ m, t:9, v:new THREE.Vector3() }); }
  root = r0; colliders = c0; }
interactables.push({ place:'crypt', pos:new THREE.Vector3(KX+5.3,0,-7.7), r:1.8, on:() => !oldWall.open, label:() => 'Examine the pale stretch of wall', act(){ say('drain-10', [
  ['The north wall','The mortar here is pale and soft, a lifetime newer than the rest. Somebody walled this up and wanted it forgotten. Old Brun said every grave in the yard was his but one.'],
  [AG,'Then this is the one.']], () => { oldWall.open = true; oldWall.patch.visible = false; oldWall.bricks.forEach(b => b.m.visible = true);
    const blow = k => () => { player.pos.set(KX+5.3,0,-7.5); player.yaw = Math.PI; player.digT = .85; setTimeout(() => { cine.shake = .22 + k*.08; if(k === 2) oldWall.hole.visible = true;
      oldWall.bricks.forEach((b,i) => { if(b.k <= k && !b.v){ b.v = new THREE.Vector3((Math.random()-.5)*2.4, 1.5+Math.random()*2.2, 2.2+Math.random()*2.6); b.w = (Math.random()-.5)*9; } });
      oldWall.dust.forEach((d,i) => { if(i%3 === k){ d.m.visible = true; d.t = 0; d.m.position.set(KX+5.3+(Math.random()-.5)*1.4, .5+Math.random()*1.8, -8.7); d.v.set((Math.random()-.5)*1.2, .5+Math.random(), .8+Math.random()*1.4); } }); }, 330); };
    play([[.15, () => cineStart(KX+5.3, -8, 6.2)], [.5, blow(0)], [1.5, blow(1)], [2.5, blow(2)],
      [3.3, () => toast('The spade goes through on the third blow. Cold air comes out of the dark, and a smell of old incense.', 3800)],
      [3.6, () => cineStart(KX+5.3, -9.2, 4.6)], [5.6, () => { cineEnd(); oldWall.mark.visible = true; }]]); }); } });
