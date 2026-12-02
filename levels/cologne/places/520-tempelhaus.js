mkPlace('ohall', { ox:OH, bounds:[OH-8.5,OH+8.5,-5.5,5.5], zoom:10.5, music:'lodging', label:'The Tempelhaus · Rheingasse', title:'The Overstolz House', sub:'Ground floor' });
build(places.ohall, pl => {
  root.add(new THREE.HemisphereLight(0x6a7480, 0x1a1410, .2));
  const pale = IK.plaster(77,[200,190,166],1,.25);
  floor(tileMat('#7a6a52','#6c5d48',9,6), OH, 0, 18, 12);
  box(19,4.4,1,pale,OH,2.2,-6.5); box(1,4.4,13,pale,OH-9.5,2.2,0);
  pl.hide.push(box(1,4.4,13,M.stone,OH+9.5,2.2,0), box(19,4.4,1,M.stone,OH,2.2,6.5), box(19,.4,13,M.dark,OH,4.6,0));
  // partitions: low in the isometric view, full height in first person
  const part = (x0,z0,x1,z1) => { const w = Math.abs(x1-x0)+.3, d = Math.abs(z1-z0)+.3, cx = (x0+x1)/2, cz = (z0+z1)/2; box(w,1.25,d,pale,OH+cx,.625,cz); pl.hide.push(box(w,3.15,d,pale,OH+cx,2.83,cz)); collide(OH+cx-w/2,cz-d/2,OH+cx+w/2,cz+d/2); };
  part(-3,-6,-3,-2.1); part(-3,-.5,-3,2.5); part(-3,4,-3,6); part(-9,1,-6.5,1); part(-5.1,1,-3,1);
  // the painted hall
  { const cv = document.createElement('canvas'); cv.width = 768; cv.height = 240; const g = cv.getContext('2d'); g.fillStyle = '#c9b78e'; g.fillRect(0,0,768,240); g.fillStyle = '#7d2a1e'; g.fillRect(0,0,768,16); g.fillRect(0,224,768,16);
    const knight = (x, dir, c1, c2) => { g.save(); g.translate(x,150); g.scale(dir,1); g.fillStyle = c1; g.beginPath(); g.ellipse(0,0,70,34,0,0,7); g.fill(); g.fillStyle = c2; for(let i=0;i<4;i++) g.fillRect(-56+i*30,-10,15,30);
      g.fillStyle = c1; g.fillRect(52,-46,22,44); g.beginPath(); g.ellipse(80,-52,22,14,-.4,0,7); g.fill(); for(const lx of [-44,-22,26,48]) g.fillRect(lx,24,9,48);
      g.fillStyle = '#3b3a44'; g.fillRect(-8,-70,26,46); g.beginPath(); g.arc(5,-84,15,0,7); g.fill(); g.fillStyle = c2; g.fillRect(-2,-112,14,16); g.fillStyle = c1; g.beginPath(); g.moveTo(12,-62); g.lineTo(40,-50); g.lineTo(26,-24); g.lineTo(8,-30); g.fill();
      g.strokeStyle = '#3a2a1a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-30,-44); g.lineTo(170,-66); g.stroke(); g.restore(); };
    knight(190,1,'#274fb0','#e8c23a'); knight(578,-1,'#8f2a1e','#f1ead2'); g.fillStyle = '#3d5a2a'; g.fillRect(0,206,768,18);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(8.6,2.7), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m.position.set(OH+2.2,2.5,-5.97); root.add(m); }
  box(5.2,.12,1.3,M.wood,OH+2.6,.9,.4); for(const sx of [-2.3,2.3]) box(.16,.9,1.1,M.wood,OH+2.6+sx,.45,.4,root,false); for(const sz of [-1.05,1.05]) box(4.6,.1,.4,M.wood,OH+2.6,.5,.4+sz); collide(OH-.1,-.4,OH+5.3,1.2);
  cyl(.06,.06,.2,M.iron,OH+1.2,1.06,.3,root,6); cyl(.09,.07,.14,M.iron,OH+3.9,1.03,.5,root,8); box(.34,.02,.24,M.linen,OH+4.1,.97,.25,root,false).rotation.y = .4;
  fire(OH+2.6,3.3,.4,26,0xffd9b0,.4); cyl(.02,.02,1.2,M.iron,OH+2.6,3.9,.4,root,4);
  box(1.2,2.2,.5,M.wood,OH+7.4,1.1,-5.6); collide(OH+6.7,-6,OH+8.1,-5.2);
  // the stair up, north-east, and a man asleep across it
  for(let i=0;i<6;i++) box(1.5,.26,.5,M.wood,OH+7.6,.13+i*.26,-2.2-i*.5); collide(OH+6.8,-5.3,OH+8.5,-1.9);
  const slp = robed({robe:L(0x54483a), tall:.95}); slp.position.set(OH+6.1,0,-2.4); slp.rotation.set(0,-1.2,1.35); slp.position.y = .35;
  // the cellar trap, south-east
  box(1.5,.08,1.5,M.wood,OH+7.2,.04,4.4,root,false); box(.3,.05,.05,M.iron,OH+7.2,.1,3.9,root,false); for(const dz of [-.5,.5]) box(1.5,.03,.06,M.iron,OH+7.2,.09,4.4+dz,root,false);
  // the counting room, north-west
  box(2,.1,1,M.wood,OH-6.4,.95,-4.4); for(const sx of [-.9,.9]) box(.1,.95,.9,M.wood,OH-6.4+sx,.475,-4.4,root,false); collide(OH-7.5,-5,OH-5.3,-3.8);
  box(.6,.08,.44,M.red,OH-6.6,1.04,-4.4,root,false).rotation.y = .15; box(.5,.03,.36,M.linen,OH-5.9,1.02,-4.3,root,false); cyl(.035,.035,.24,M.linen,OH-7.2,1.12,-4.6,root,5); fire(OH-7.2,1.3,-4.6,16,0xffdcb0,.26);
  box(1,.7,.6,M.wood,OH-8.3,.35,-1.2); box(1.04,.08,.64,M.iron,OH-8.3,.72,-1.2,root,false); collide(OH-8.9,-1.6,OH-7.7,-.8);
  box(.4,2.4,2.4,M.wood,OH-8.7,1.2,-4); for(let i=0;i<3;i++) for(let j=0;j<4;j++) box(.3,.42,.12,[M.red,M.dark,M.linen][(i+j)%3],OH-8.6,.5+i*.72,-4.9+j*.5,root,false);
  // the kitchen, south-west
  box(1.6,2.4,.6,M.stone,OH-8.6,1.2,3.4); box(1,.9,.1,L(0x080808),OH-8.28,.6,3.4,root,false).rotation.y = Math.PI/2; fire(OH-8.1,.3,3.4,24,0xff9a50,.45); collide(OH-9,2.5,OH-7.8,4.3);
  box(1.7,.1,.9,M.wood,OH-5.2,.9,3.2); for(const sx of [-.75,.75]) box(.1,.9,.8,M.wood,OH-5.2+sx,.45,3.2,root,false); collide(OH-6.1,2.7,OH-4.3,3.7);
  box(.6,.04,.4,M.wood,OH-5.3,.97,3.2,root,false); cyl(.13,.1,.1,M.wood,OH-5.4,1.04,3.2,root,8); box(.14,.05,.1,M.red,OH-5.1,1.01,3.25,root,false);
  box(.7,.5,.04,L(0x1c1c1c),OH-5.2,1.9,.84+.34,root,false);
  const cook = robed({robe:L(0x7a705e), tall:.9}); cook.position.set(OH-7.9,0,1.9); cook.rotation.y = 1.2; cook.scale.y = .7; box(1.4,.4,.5,M.wood,OH-7.9,.2,1.7);
  box(1.1,2.1,.14,M.wood,OH-7.4,1.05,5.92,root,false);
  // the sentries: servants with lanterns
  pl.sentries = mkSentries(OH, [[[-.8,-3.6],[6,-3.6],[6,2.9],[-1.4,2.9],[-1.4,-1.3]], [[-5.8,-2.6],[-5.8,-1.2],[-1.6,-1.3],[-1.6,3.3],[-4.2,4.6],[-1.6,3.3],[-1.6,-1.3]]]);
});
door('ohall', OH-7.4, 5.2, 'Slip back out to the yard', 'town', -9, 108.4, 0, null, 2.3);
const oh = (x, z, r, label, act, on) => interactables.push({ place:'ohall', pos:new THREE.Vector3(OH+x,0,z), r, on, label:() => label, act });
oh(-5.2, 2.3, 1.7, 'Look at the tray on the kitchen table', () => say('tempelhaus-01', [
  ['The kitchen','A tray set ready: a wooden bowl, no knife, no spoon, and meat cut small as for a child. Chalked on the slate above it: ATTIC. TWICE DAILY. NO LIGHT.'],
  [AG,'Somebody is fed up there in the dark, by people who will not trust him with a knife.']],
  () => clue('tray','A Tray for the Attic','A wooden bowl, no knife, meat cut small. The slate says ATTIC, TWICE DAILY, NO LIGHT. Someone is kept at the top of the house.')));
oh(-6.4, -3.2, 1.7, 'Read the house ledger', () => say('tempelhaus-02', [
  ['The counting room','The house ledger. Herr Overstolz is owed a fortune and owes a larger one, in Antwerp, at twelve in the hundred. Three times this year he has tried to pledge the house. Three times the lender\'s notary has written the same four words in the margin: not his to pledge.'],
  [AG,'Not his. A man does not try to borrow on his brother\'s roof unless the brother cannot object. And cannot be shown to the lender.']],
  () => clue('ledger','Not His to Pledge','Overstolz is deep in debt and cannot pledge the Tempelhaus. It is held in another name. He lends at nine in the hundred and borrows at twelve.')));
oh(3.9, 1.5, 1.7, 'Look at the paper under the wine cup', () => say('tempelhaus-03', [
  ['The hall','A receipt in a notary\'s hand. "Received of a person of this house, four albus, for the writing of a denunciation against one dwelling under the same roof, for the crime of changing his shape. Hilger, notary, at the Preachers\' gate." It is dated the feast of Saint Giles.'],
  [AG,'The first of September. The first body was found on the seventh. He was denounced as a wolf six days before the wolf killed anyone.'],
  [AG,'And the notary is Konrad\'s notary. The friar was promised a werewolf.']],
  () => clue('letter','Denounced Before the Deed','A receipt from Hilger, Konrad\'s notary, for a denunciation of someone in the house for changing his shape. It is dated six days before the first killing.')));
oh(2.2, -4.6, 2.2, 'Look at the painted wall', () => say('tempelhaus-04', [['The hall','Painted knights the height of a man ride at each other across the whole north wall, in blue and gold and red, as bright as the day the first Overstolz paid for them. Nearly three hundred years of a family telling itself who it is.']], null));
oh(6.2, -2.6, 1.6, 'Step over the man asleep on the stair', () => { if(!player.crouch) return toast('He sleeps across the foot of the stair with a cudgel in his lap. Standing, your shadow falls across his face and he stirs. Get low first (C).', 4200); travel('oup', OU+6.6, -2.6, -Math.PI/2); });
oh(7.2, 3.6, 1.5, 'Lift the bar on the trapdoor', () => { if(![wolf.gouge,wolf.ledger,wolf.letter,wolf.tray,wolf.pelt,wolf.book,wolf.chain].every(Boolean)) return toast('Iron-bound and barred. Cold comes up round its edges. You do not yet know what you would be looking for down there.', 3800); if(wolf.q < 3){ wolf.q = 3; refreshWolf(); } travel('ocell', OC-1.5, -3.2, Math.PI/2); });
/*SENT*/function mkSentries(ox, paths){ return paths.map((path, k) => {
    const g = robed({robe:L(k ? 0x3a3f36 : 0x4a3a2c), hat:M.dark, hatR:.22, tall:.98}); box(.16,.24,.16,glow(0xffd9a0),.42,1.05,.2,g,false); const lt = new THREE.PointLight(0xffd0a0, 8, 0, 2); lt.position.set(.42,1.2,.3); g.add(lt);
    const TH = .96, R = 7, cone = new THREE.Mesh(new THREE.CircleGeometry(R, 18, -Math.PI/2-TH, TH*2), new THREE.MeshBasicMaterial({color:0xffd9a0, transparent:true, opacity:.14, depthWrite:false})); cone.rotation.x = -Math.PI/2; cone.position.y = .04; g.add(cone); noHatch.push(cone);
    g.position.set(ox+path[0][0],0,path[0][1]); return { g, cone, path, i:0, wait:0, yaw:0, walk:0, sp:1.55+k*.15 }; }); }
function segBlocked(ax, az, bx, bz, cols){ const n = Math.ceil(Math.hypot(bx-ax, bz-az)/.3); for(let i=1;i<n;i++){ const x = ax + (bx-ax)*i/n, z = az + (bz-az)*i/n; for(const c of cols) if(!c.off && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return true; } return false; }
let spot = 0;
function updateHall(dt, time){ const pl = place, OX0 = pl.ox;
  if(!wolf.in){ wolf.in = true; refreshWolf(); toast('Sebastian: “I will keep the yard. Whistle if they are killing you.”', 3600); playClip('v-tempel.mp3', [[14.95, 18.7]]); }
  let spotted = false; const moving = player.walk !== 0, R = player.crouch ? 3.7 : 7;
  for(const s of pl.sentries){ const p = s.g.position, t = s.path[(s.i+1) % s.path.length], dx = OX0+t[0]-p.x, dz = t[1]-p.z, d = Math.hypot(dx,dz);
    if(!dlg.lines){ if(s.wait > 0){ s.wait -= dt; s.yaw += Math.sin(time*1.7 + s.sp*9)*dt*1.1; }
      else if(d < .15){ s.i = (s.i+1) % s.path.length; s.wait = .9 + (s.i%2)*.9; }
      else { p.x += dx/d*s.sp*dt; p.z += dz/d*s.sp*dt; let dy = Math.atan2(dx,dz) - s.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); s.yaw += dy*Math.min(1, dt*6); s.walk += dt*7; p.y = Math.abs(Math.sin(s.walk))*.03; } }
    s.g.rotation.y = s.yaw;
    const vx = player.pos.x-p.x, vz = player.pos.z-p.z, vd = Math.hypot(vx,vz); let da = Math.atan2(vx,vz) - s.yaw; da = Math.abs(Math.atan2(Math.sin(da), Math.cos(da)));
    const sees = vd < R && da < .96 && !segBlocked(p.x,p.z,player.pos.x,player.pos.z,pl.cols), hears = player.run && moving && vd < 5.5;
    if(!dlg.lines && (sees || hears)){ spotted = true; spot += dt*(sees ? (player.crouch ? .75 : 1.7)*(1.5 - vd/R) : 1.1); }
    s.cone.material.color.setHex(sees ? 0xff6a40 : 0xffd9a0); s.cone.material.opacity = sees ? .26 : .14; s.cone.scale.setScalar(R/7); }
  if(!spotted) spot = Math.max(0, spot - dt*.45);
  $('seen').style.display = 'block'; $('seenB').style.width = Math.min(100, spot*100) + '%'; $('seenT').textContent = spot <= 0 ? (player.crouch ? 'Unseen · crouched' : 'Unseen') : spotted ? 'A lantern turns your way' : 'They are listening';
  if(spot >= 1 && !trans.on){ spot = 0; toast('“Thief! Out with him!” Hands, a door, the cobbles of the yard.', 3800); pl.sentries.forEach(s => { s.i = 0; s.wait = 0; s.g.position.set(OX0+s.path[0][0],0,s.path[0][1]); }); travel('town', -8.6, 108.6, Math.PI/2); }
}

/* ---- round two: the upper floor and the attic ---- */
const OU = 3600, OA = 3900;
mkPlace('oup', { ox:OU, bounds:[OU-8.5,OU+8.5,-5.5,5.5], zoom:10.5, music:'lodging', label:'The Tempelhaus · Rheingasse', title:'The Overstolz House', sub:'The upper floor' });
build(places.oup, pl => {
  root.add(new THREE.HemisphereLight(0x5a6672, 0x18130e, .16));
  const pale = IK.plaster(77,[200,190,166],1,.25);
  floor(tileMat('#6a5238','#5c4630',16,2), OU, 0, 18, 12);
  box(19,4,1,pale,OU,2,-6.5); box(1,4,13,pale,OU-9.5,2,0);
  pl.hide.push(box(1,4,13,M.stone,OU+9.5,2,0), box(19,4,1,M.stone,OU,2,6.5), box(19,.4,13,M.dark,OU,4.2,0));
  const part = (x0,z0,x1,z1) => { const w = Math.abs(x1-x0)+.3, d = Math.abs(z1-z0)+.3, cx = (x0+x1)/2, cz = (z0+z1)/2; box(w,1.25,d,pale,OU+cx,.625,cz); pl.hide.push(box(w,2.75,d,pale,OU+cx,2.63,cz)); collide(OU+cx-w/2,cz-d/2,OU+cx+w/2,cz+d/2); };
  part(-2,-6,-2,-3.4); part(-2,-1.9,-2,1); part(-9,1,-2,1); part(2.5,2,2.5,6); part(2.5,2,5.4,2); part(6.9,2,9,2);
  // the stair head, north-east
  box(1.6,.1,2.6,M.wood,OU+7.7,.05,-4.2,root,false); for(const z of [-5.4,-3]) box(.12,1,.12,M.wood,OU+6.9,.5,z,root,false); box(.1,.1,2.5,M.wood,OU+6.9,1,-4.2,root,false);
  // his chamber, north-west: the bed, the empty hooks, the family book
  box(2.2,.5,3,M.wood,OU-7.6,.25,-3.8); box(2,.2,2.8,M.red,OU-7.6,.6,-3.8,root,false); box(.5,.2,.9,M.linen,OU-7.6,.76,-5,root,false); for(const [dx,dz] of [[-1,-1.4],[1,-1.4],[-1,1.4],[1,1.4]]) box(.14,2.2,.14,M.wood,OU-7.6+dx,1.1,-3.8+dz,root,false); box(2.3,.1,3.1,M.red,OU-7.6,2.2,-3.8,root,false);
  collide(OU-8.8,-5.4,OU-6.4,-2.2);
  { const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#bdb4a0'; g.fillRect(0,0,128,128); g.fillStyle = '#d6cfbe'; g.beginPath(); g.moveTo(34,16); g.lineTo(94,16); g.lineTo(104,60); g.lineTo(116,112); g.lineTo(96,104); g.lineTo(84,70); g.lineTo(64,84); g.lineTo(44,70); g.lineTo(32,104); g.lineTo(12,112); g.lineTo(24,60); g.closePath(); g.fill();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.7), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m.position.set(OU-4.6,2.4,-5.97); root.add(m); for(const dx of [-.5,.5]) box(.06,.06,.18,M.iron,OU-4.6+dx,3.1,-5.9,root,false); }
  box(.5,1.1,.5,M.wood,OU-3.4,.55,-.6); const fb = box(.7,.08,.5,M.red,OU-3.4,1.16,-.6,root,false); fb.rotation.x = -.3; box(.62,.02,.44,M.linen,OU-3.4,1.21,-.58,root,false).rotation.x = -.3; collide(OU-3.8,-1,OU-3,-.2);
  cyl(.035,.035,.24,M.linen,OU-2.9,.12,-.1,root,5); fire(OU-2.9,.3,-.1,14,0xffdcb0,.24);
  box(1.1,1.9,.5,M.wood,OU-8.6,.95,.2); collide(OU-9,-.2,OU-8,.6);
  // the gallery: chests, a maid asleep in the window seat
  box(1.4,.6,.6,M.wood,OU+1,.3,-5.5); box(1.4,.6,.6,M.wood,OU+3.4,.3,-5.5); collide(OU+.2,-6,OU+4.2,-5.1);
  box(.1,1.3,.9,winMat,OU-9.4+.56,2,3.4,root,false); box(1.8,.4,.7,M.wood,OU+5.8,.2,5.2); const maid = robed({robe:L(0x7a705e), tall:.86}); maid.position.set(OU+5.8,.38,5.2); maid.rotation.set(0,.4,1.4);
  // the ladder to the attic, south-west
  for(const dx of [-.3,.3]) box(.08,4,.08,M.wood,OU-7.4+dx,2,4.9,root,false).rotation.x = .16; for(let i=0;i<8;i++) box(.6,.05,.07,M.wood,OU-7.4,.4+i*.45,4.6+i*.07,root,false);
  box(1.2,.08,1.2,L(0x040404),OU-7.4,4.02,5,root,false);
  pl.sentries = mkSentries(OU, [[[4.6,-.4],[-.6,-.4],[-.6,3.6],[-5.5,3.6],[-.6,3.6],[-.6,-.4]], [[6.2,3.6],[6.15,.8],[0,-2.6],[-4.6,-2.6],[0,-2.6],[6.15,.8]]]);
});
door('oup', OU+7.6, -2.9, 'Creep back down the stair', 'ohall', OH+5.4, -2.4, -Math.PI/2, null, 2.2);
door('oup', OU-7.4, 4.3, 'Climb the ladder to the attic', 'oattic', OA-5.2, 1.6, Math.PI/2, null, 2.2);
const ou = (x, z, r, label, act, on) => interactables.push({ place:'oup', pos:new THREE.Vector3(OU+x,0,z), r, on, label:() => label, act });
ou(-4.9, -4.4, 1.9, 'Look at the hooks over the bed', () => say('tempelhaus-05', [
  ['His chamber','Two iron hooks, and between them a pale shape on the plaster where something hung for years: wide at the top, with four trailing ends. A few stiff grey hairs are caught on the lower hook. The bed has not been slept in.'],
  [AG,'A wolfskin. A hunting trophy, by the size of it. It hung here until very lately, and it is not here now. Neither is he.']],
  () => clue('pelt','The Pale Shape on the Wall','A wolfskin hung over Overstolz\'s bed for years and has lately been taken down. His bed is unslept in.')));
ou(-3.4, .3, 1.7, 'Read the family book', () => say('tempelhaus-06', [
  ['The family book','Three hundred years of births, marriages and offices, in a dozen hands. The last entry but one: "Til, first-born. To him the house in the Rheingasse and all within it." Under it, in another hand: "Afflicted, 1496." Under that, nothing. The younger brother has not written his own name in the book at all.'],
  [AG,'He cannot. While Til lives, and is not condemned, the book is true and the house is Til\'s. A madman cannot sign it away, and no lender will take a madman\'s roof.']],
  () => clue('book','Til, First-Born','The Overstolz family book gives the Tempelhaus to Til, the elder brother, "afflicted" since 1496. The younger has no claim while Til lives uncondemned.')));
mkPlace('oattic', { bounds:[OA-7.4,OA+7.4,-3,3], zoom:9, music:'crypt', label:'The Tempelhaus · Rheingasse', title:'The Attic', sub:'Under the stepped gable' });
build(places.oattic, pl => {
  root.add(new THREE.HemisphereLight(0x55606c, 0x100d0a, .12));
  floor(tileMat('#5a452f','#4e3b28',20,2), OA, 0, 16, 7);
  // the roof: the north slope stays, the south slope and gable ends are for first person
  const ns = box(16.4,.3,5.6,M.roof,OA,2.2,-2.6); ns.rotation.x = -.86; const ss = box(16.4,.3,5.6,M.roof,OA,2.2,2.6); ss.rotation.x = .86; pl.hide.push(ss);
  box(.6,5,7.4,L(0xbdb4a0),OA-8,2.5,0); pl.hide.push(box(.6,5,7.4,L(0xbdb4a0),OA+8,2.5,0));
  for(let x = OA-6; x <= OA+6; x += 4){ box(.26,4.2,.26,M.wood,x,2.1,0); const a = box(.2,.2,4.6,M.wood,x,2.3,-1.9,root,false); a.rotation.x = -.86; const b = box(.2,.2,4.6,M.wood,x,2.3,1.9,root,false); b.rotation.x = .86; pl.hide.push(b); box(.2,.2,5,M.wood,x,1.9,0,root,false); collide(x-.2,-.2,x+.2,.2); }
  box(.14,1.3,.5,L(0x8fb4d8),OA-7.66,1.9,0,root,false); const moon = new THREE.PointLight(0x8fb8e8, 9, 0, 2); moon.position.set(OA-6.4,2,0); root.add(moon);
  box(1.2,.08,1.2,L(0x040404),OA-5.2,.04,2.2,root,false);
  box(1.2,.8,.8,M.wood,OA-1,.4,-2); box(.9,.6,.9,M.wood,OA+.4,.3,-2.2).rotation.y = .4; barrel(OA-3.2,-2.1); collide(OA-1.7,-2.6,OA+1,-1.5);
  web(OA-2,2.6,-.1,1.4,0,0,true); web(OA+2,2.5,.1,1.3,0,0,true); web(OA-7.6,3.2,-1.4,1.4,Math.PI/2); web(OA+4.2,1.2,-2.3,1.1,0,0,true); web(OA-4.4,1.7,-2.2,1.2,.3,0,true);
  // Til, at the east end, chained to the king-post
  box(3,.12,2.4,L(0x9a8a58),OA+5.6,.06,.2,root,false); cyl(.16,.13,.1,M.wood,OA+4.4,.11,1.3,root,8);
  const til = robed({robe:L(0x6e6654), tall:1.02}); til.position.set(OA+5.9,0,.5); til.rotation.y = -1.9; til.scale.y = .72; pl.til = til;
  box(.34,.1,.34,M.iron,0,1.52,0,til,false); for(let i=0;i<7;i++){ const c = box(.07,.07,.2,M.iron,OA+5.9-i*.03,1.05-i*.02+Math.sin(i*1.1)*.12,.3-i*.08,root,false); c.rotation.x = i*.5; } box(.2,.2,.2,L(0x6a3a1c),OA+6,1.1,.06,root,false);
  for(let i=0;i<9;i++) box(.03,.3,.02,L(0xd8d0bc),OA+6.14,1.9,-.28+i*.07,root,false);
  const tl = new THREE.PointLight(0xffc890, 3, 0, 2); tl.position.set(OA+4.6,1.4,1); root.add(tl);
});
door('oattic', OA-5.2, 2.2, 'Climb back down', 'oup', OU-7.4, 3.6, Math.PI, null, 2);
const oa = (x, z, r, label, act, on) => interactables.push({ place:'oattic', pos:new THREE.Vector3(OA+x,0,z), r, on, label:() => label, act });
oa(4.6, .5, 2.2, 'Speak to the man in the straw', () => say('tempelhaus-07', wolf.til ? [['Til','He said someone kind would come before the fire. He said not to believe it.']] : [
  ['Til','Do not come close. I bite. He says I bite.'],
  [AG,'Who says?'],
  ['Til','My brother. He comes in the morning with the meat and tells me where I went in the night. The Rheingasse, he says. A watchman, he says. I do not remember it. Wolves do not remember.'],
  [AG,'What is your name?'],
  ['Til','Til. Til Overstolz. I was the elder. Now I am the other thing.'],
  [AG,'How long have you been a wolf, Til?'],
  ['Til','Since the fever. Eleven winters. I felt the hair grow on the inside of my skin. It is on the inside, you understand. That is why nobody can see it.'],
  [AG,'And when you go out at night. How do you get out of that collar?'],
  ['Til','I do not know. He says the Devil lets me out and puts me back.']], () => { wolf.til = true; }, wolf.til ? null : { src:'til.mp3', cues:[0, 4.6, 5.65, 18.6, 20.15, 26.9, 30.4, 41.15, 45.7] }));
oa(6, -.6, 1.7, 'Examine the chain', () => { if(!wolf.til) return toast('He flinches from you. Speak to him first.', 2200); say('tempelhaus-08', [
  ['The chain','An iron collar on a yard of chain, stapled into the king-post. The padlock is a ball of rust. No key has turned in it for years. Under the collar his neck is one old scar. His feet are soft and clean, and somebody keeps his nails pared short.'],
  [AG,'This man has not been down those stairs in eleven years. He could not have killed a mouse in the Rheingasse. And someone tells him every morning that he did.'],
  [AG,'Til. Listen to me. You went nowhere. Whatever is on the inside of your skin, you went nowhere.'],
  ['Til','That is kind. He said someone kind would come before the fire. He said not to believe it.']],
  () => clue('chain','The Rusted Lock','Til Overstolz is chained by the neck in the attic and the lock has rusted shut. He has not left in eleven years. His brother tells him each morning that he killed in the night.')); });

/* ---- round three: the cellars, the case, the wolf, the wound ---- */
const OC = 4200; let caseOpen = false;
function toggleCase(){ if(!caseOpen && (modal || dlg.lines || trans.on)) return; caseOpen = !caseOpen; modal = caseOpen; $('case').style.display = caseOpen ? 'block' : 'none'; if(!caseOpen) return; if(document.pointerLockElement) document.exitPointerLock();
  const rows = [['Hunger', wolf.gouge, 'It killed and left. A hungry animal eats.'], ['Savageness', wolf.pelt, 'The wildness hung on two hooks over a bed until this month.'], ['Old age', wolf.q, 'It went over a wall the height of a man.'],
    ['Experience', wolf.tray, 'A beast with the taste for men is not fed minced meat from a bowl, in the dark, twice daily.'], ['Madness', wolf.chain, 'The madman is chained by the neck and the lock is rusted shut.'],
    ['The Devil', wolf.letter, 'The Devil was named to a notary six days early. He is seldom so punctual.'], ['God', wolf.ledger && wolf.book, 'God\'s judgments do not arrive at twelve in the hundred, to the profit of a younger brother.']];
  const all = rows.every(r => r[1]);
  $('caseG').innerHTML = rows.map(r => `<div class="cz${r[1] ? ' x' : ''}"><b>${r[0]}</b><span>${r[1] ? r[2] : 'Not yet answered.'}</span></div>`).join('') + (all ? '<div class="fin">None of the seven. A man, with a skin, a claw and a debt.</div>' : ''); }
$('case').addEventListener('click', () => { if(caseOpen) toggleCase(); });
mkPlace('ocell', { bounds:[OC-8.5,OC+8.5,-5,5], zoom:10.5, music:'crypt', follow:false, spawn:[OC-1.5,-3.2], label:'The Tempelhaus · Rheingasse', title:'The Cellars', sub:'Older than the house' });
build(places.ocell, pl => {
  root.add(new THREE.HemisphereLight(0x55606c, 0x120f0c, .13));
  const st = tileMat('#77716a','#6a645d',6,3), old = tileMat('#5a554e','#4c4842',3,2);
  floor(tileMat('#5e574d','#55504a',8,5), OC-3, 0, 12, 11); floor(tileMat('#4a4640','#403c37',4,6), OC+6, 0, 6, 11);
  const wn = new THREE.Mesh(new THREE.BoxGeometry(12,4,1), st); wn.position.set(OC-3,2,-5.9); root.add(wn); const wn2 = new THREE.Mesh(new THREE.BoxGeometry(6,4,1), old); wn2.position.set(OC+6,2,-5.9); root.add(wn2);
  const ww = new THREE.Mesh(new THREE.BoxGeometry(1,4,12), st); ww.position.set(OC-9.4,2,0); root.add(ww);
  pl.hide.push(box(1,4,12,M.stone,OC+9.4,2,0), box(19,4,1,M.stone,OC,2,5.9), box(19,.4,12,M.dark,OC,4.2,0));
  for(const [x,z] of [[-6,-1.6],[-6,1.8],[-1.8,-1.6],[-1.8,1.8]]){ cyl(.34,.4,3.9,M.stone,OC+x,1.95,z,root,8); box(1,.3,1,M.stone,OC+x,3.85,z,root,false); collide(OC+x-.4,z-.4,OC+x+.4,z+.4); }
  // wine tuns along the north wall
  for(const x of [-7.6,-5.2,-2.8]){ const t = cyl(.95,.95,1.9,M.wood,OC+x,1.05,-4.6,root,12); t.rotation.x = Math.PI/2; for(const dz of [-.6,.6]){ const h = cyl(.98,.98,.08,M.iron,OC+x,1.05,-4.6+dz,root,12); h.rotation.x = Math.PI/2; } box(1.6,.2,.3,M.wood,OC+x,.1,-4.6,root,false); }
  collide(OC-8.6,-5.4,OC-1.8,-3.7);
  // the stair down from the hall
  for(let i=0;i<5;i++) box(1.3,.24,.45,M.wood,OC-.3,.12+i*.24,-4-i*.42); collide(OC-1,-5.4,OC+.4,-3.9);
  // the cooper's bench with what he used
  box(2.2,.1,1,M.wood,OC-5.6,.9,3.6); for(const sx of [-1,1]) box(.12,.9,.9,M.wood,OC-5.6+sx,.45,3.6,root,false); collide(OC-6.8,3,OC-4.4,4.2);
  cyl(.07,.13,.4,L(0xb9a878),OC-6.2,1.02,3.5,root,8).rotation.z = 1.3; box(.26,.1,.12,M.wood,OC-5.7,1,3.8,root,false); box(.3,.06,.12,L(0x8a8a86),OC-5.3,.98,3.4,root,false);
  box(.22,.12,.2,L(0x4a3222),OC-4.9,1.01,3.7,root,false); for(let i=0;i<4;i++){ const h = box(.03,.03,.3,M.iron,OC-4.9-.08+i*.055,1.06,3.92,root,false); h.rotation.x = -.5; }
  box(.4,.02,.3,M.linen,OC-6.3,.96,3.9,root,false); box(.06,.02,.06,M.red,OC-6.2,.975,3.95,root,false); cyl(.06,.06,.3,M.iron,OC-4.6,1.1,3.3,root,6); fire(OC-4.6,1.3,3.3,18,0xffd2a0,.3);
  // the yard hatch stair, south-west
  for(let i=0;i<4;i++) box(1.4,.26,.45,M.stone,OC-7.6,.13+i*.26,4.6-i*.01+i*.0,root,false).position.z = 4.9 - i*.42; box(1.5,.1,.08,M.iron,OC-7.6,1.25,3.3,root,false);
  // the wall between the house's cellar and the old vault: low for the eye, with a round arch
  for(const [z0,z1] of [[-5,-1],[1,5]]){ const d = z1-z0; box(.7,1.3,d,old,OC+3,.65,(z0+z1)/2); pl.hide.push(box(.7,2.7,d,old,OC+3,2.65,(z0+z1)/2)); collide(OC+2.65,z0,OC+3.35,z1); }
  pl.hide.push(box(.7,1.1,2,old,OC+3,3.45,0));
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#4f4a44'; g.fillRect(0,0,128,128); g.strokeStyle = '#151210'; g.lineWidth = 7; g.beginPath(); g.arc(64,64,50,0,7); g.stroke(); g.fillStyle = '#151210';
    for(let i=0;i<4;i++){ g.save(); g.translate(64,64); g.rotate(i*Math.PI/2); g.beginPath(); g.moveTo(0,0); g.lineTo(-17,-40); g.lineTo(17,-40); g.closePath(); g.fill(); g.restore(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.9,.9), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m.position.set(OC+6,2.6,-5.37); root.add(m);
    const m2 = new THREE.Mesh(new THREE.PlaneGeometry(.7,.7), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m2.rotation.y = -Math.PI/2; m2.position.set(OC+2.63,1.0,-2.2); root.add(m2); }
  // the old vault: a stone chest, iron rings, nothing else
  box(2.2,.8,1,M.stone,OC+7.4,.4,-3.9); box(2.3,.14,1.1,M.stone,OC+7.2,.87,-3.7,root,false).rotation.y = .14; collide(OC+6.2,-4.5,OC+8.6,-3.3);
  for(const x of [4.4,5.6,7.9]){ const r = new THREE.Mesh(new THREE.TorusGeometry(.14,.025,6,12), M.iron); r.position.set(OC+x,1.5,-5.36); root.add(r); }
  web(OC+3.6,3,-5.3,1.3,0); web(OC-9,3,-5,1.4,Math.PI/2); web(OC-1.8,2.6,1.8,1.2,.6,0,true);
  cyl(.06,.06,.6,M.iron,OC+5,1.6,-5.2,root,5).rotation.x = -.5; fire(OC+5,1.9,-5,20,0xffc890,.36); fire(OC-.9,2.2,1.9,20,0xffd2a0,.34);
});
door('ocell', OC-.3, -3.1, 'Climb back up to the hall', 'ohall', OH+6.4, 3.4, -Math.PI/2, () => wolf.q < 5, 2);
door('ocell', OC-7.6, 3.6, 'Up the hatch stair to the yard', 'town', -11.4, 108.2, Math.PI/2, () => wolf.hatch, 2);
const ovz = spawnMan(OC+6.6,.6,{ place:'ocell', leader:true, weapon:'none', coat:0x2c2622, hp:130, dmg:12, speed:5.2, block:0, xp:160, hat:false, yaw:-Math.PI/2 });
{ const g = ovz.g, fur = L(0x6c6a66), dark = L(0x2a2826); ovz.wolf = true; ovz.reach = 2.1;
  box(.74,.9,.2,fur,0,1.2,-.24,g,false); box(.5,.6,.16,fur,0,.6,-.26,g,false); for(const sx of [-1,1]){ box(.2,.7,.2,fur,sx*.42,1.25,-.06,g,false); box(.12,.5,.1,fur,sx*.2,.2,-.3,g,false); }
  const hd = new THREE.Mesh(new THREE.SphereGeometry(.25,10,8,0,6.283,0,1.8), fur); hd.position.set(0,1.78,-.02); g.add(hd); const sn = box(.2,.16,.36,fur,0,1.9,.26,g,false); sn.rotation.x = .25; box(.1,.06,.08,dark,0,1.9,.46,g,false);
  for(const sx of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.07,.2,5), fur); er.position.set(sx*.14,2.08,-.02); g.add(er); box(.05,.03,.03,glow(0xffc040),sx*.08,1.94,.3,g,false); }
  for(let i=0;i<4;i++){ const h = box(.03,.03,.34,M.iron,-.06+i*.04,-.72,.14,ovz.parts['arm-1'],false); h.rotation.x = .5; } box(.2,.12,.2,L(0x4a3222),0,-.58,0,ovz.parts['arm-1'],false);
  g.visible = true; }
const ovBand = { men:[ovz], done(){ wolf.q = 6; refreshWolf(); say('tempelhaus-09', [
    ['Herr Overstolz','It was mine. It was always going to be mine.'],
    [AG,'It was Til\'s. Now it will be the court\'s, and they will give the friar his third after all. You have changed nothing except which brother dies.']],
  () => { if(!wolf.stab) return wolfEnd(); say('tempelhaus-10', [
      ['Sebastian','Hold still. Hold still, damn you.'],
      ['The vault','Sebastian packs the wound with his own shirt. It slows. It does not stop.'],
      ['Sebastian','That wants a barber, and I am not one. Götz has sewn up half the company. Go. I will sit on this one until the watch comes.']],
    () => { player.hp = Math.min(player.maxHp, player.hp + player.maxHp*.1); player.bleed = 80; wolf.hatch = true; refreshWolf(); toast('You are bleeding. You cannot run. Reach Sergeant Götz at the muster yard.', 4600); }); }); } };
ovz.band = ovBand;
function wolfEnd(){ wolf.q = 9; wolf.hatch = true; player.bleed = 0; refreshWolf(); gainXp(150); if(wolf.stab) earn(36, 'the purse he dropped');
  lore('The Wolf','None of the Seven','The wolf of the Rheingasse was Herr Overstolz in his own hunting trophy, with four trap-hooks on a cuff. He killed two strangers so that his brother Til would burn for it, by arrangement with Brother Konrad.',80);
  say('tempelhaus-11', [['First light','By first light the watch has Herr Overstolz, the notary\'s receipt, the friar\'s letter and the claw. Two Alexian brothers come to the Rheingasse for Til with a hand-cart and a blanket.'],
       ['First light','He asks them whether wolves are permitted in a religious house. One of them says they have had worse.']]); }
const oc2 = (x, z, r, label, act, on) => interactables.push({ place:'ocell', pos:new THREE.Vector3(OC+x,0,z), r, on, label:() => label, act });
oc2(-5.6, 2.7, 1.8, 'Look at the cooper\'s bench', () => say('tempelhaus-12', [
  ['The bench','Under a lantern: a watchman\'s horn with the cord cut. A child\'s wooden shoe. A whetstone. And a second claw, not yet finished: four wolf-trap hooks riveted to a leather cuff. Beside them is a letter with a Dominican seal.'],
  ['The letter','"...the house to remain with your family undisturbed. One third of the movable goods, in coin, to the Holy Office upon sentence. And the matter to be made notorious in the city before Michaelmas, that the people may see what walks among them. K."'],
  [AG,'Made notorious. He needed the bodies. Konrad does not only hunt monsters. He takes orders for them.']],
  () => { wolf.bench = true; if(wolf.q < 4){ wolf.q = 4; refreshWolf(); } lore('The Wolf','Made Notorious','A letter signed K., with a Dominican seal: the house to stay with the family, a third of its goods to the Holy Office on sentence, and the matter to be made notorious before Michaelmas.',60); }));
oc2(-7.6, 3.4, 1.7, 'Draw the bolts on the yard hatch', () => { wolf.hatch = true; places.ocell.follow = true; toast('Sebastian: “It smells like a kennel down here. Where is he?”', 3600); }, () => !wolf.hatch);
oc2(2.2, -2.2, 1.6, 'Look at the mark by the arch', () => say('tempelhaus-13', [['The arch','The wall changes here. The stones beyond are bigger, darker, and laid by different hands, long before there was a house on top of them. Cut beside the arch is a splayed cross in a ring.' + (bath >= 3 ? ' You have seen it once already tonight, over a pool.' : ' You have not seen its like.')]]));
function updateCell(dt, time){
  if(wolf.q >= 3 && wolf.q < 5 && !dlg.lines && !trans.on && player.pos.x > OC+3.7){ wolf.q = 5; refreshWolf(); if(!wolf.hatch){ wolf.hatch = true; places.ocell.follow = true; }
    say('tempelhaus-14', [['The old vault','Round-arched, and far older than the house above it. In the middle of it stands a thing with a wolf\'s head and a man\'s hands. On the right hand are four iron hooks.'],
         ['Herr Overstolz','The lawyer. You read my debtor\'s letter so prettily. I should have known you would read mine.'],
         [AG,'Two strangers dead, a brother chained, and a friar promised a burning. For a house.'],
         ['Herr Overstolz','For three hundred years of a name! Til cannot hold it. Til cannot hold a spoon. And the law will not let me take what is already mine until he is dead or damned. So I chose damned. It is quicker, and the Church pays its own costs.'],
         ['Sebastian','He talks a great deal for a wolf.'],
         ['Herr Overstolz','Here. Forty florins, Antwerp weight. Walk up those steps, both of you. By Michaelmas there is no wolf in Cologne, and no one is the poorer but a madman.']],
      () => ask(AG, 'He holds out a purse in his left hand.', ['Take the purse','Draw'], a => { wolf.stab = a === 0;
        if(a === 0) say('tempelhaus-15', [['The old vault','You reach for it. The purse is in his left hand, and you are watching the left hand.'],['The old vault','The hooks go in under your ribs.'],['Herr Overstolz','Lawyers. Always the purse.']],
          () => { player.hp = Math.max(1, player.hp - player.maxHp*.33); player.hurtT = 1; cine.shake = .5; ovBand.over = false; rouse(ovBand); toast('He drops to a crouch and comes at you like an animal.', 3000); });
        else say('tempelhaus-16', [[AG,'I have been bought once tonight already, Herr Overstolz. By a sergeant, for twelve albus. He had the better bargain.']], () => { rouse(ovBand); toast('He drops to a crouch and comes at you like an animal.', 3000); }); })); }
  if(ovz.on && !ovz.dead && Math.random() < dt*.12) toast('He howls. It is a very good howl. He has practised.', 1800);
}
function updateBleed(dt, time){ const b = player.bleed > 0; $('bleed').style.display = b ? 'block' : 'none'; $('bleedV').style.opacity = b ? .45 + .3*Math.sin(time*5) : 0; if(!b) return;
  if(!dlg.lines && !modal && !trans.on && !cine.on){ player.bleed -= dt; player.hp = Math.max(1, player.hp - dt*.25); }
  const t = Math.max(0, Math.ceil(player.bleed)); $('bleed').textContent = 'Bleeding · reach Sergeant Götz · ' + Math.floor(t/60) + ':' + String(t%60).padStart(2,'0');
  if(player.bleed <= 0 && !trans.on){ player.bleed = 0; toast('The cobbles come up to meet you.', 3000); travel('town', -15.6, 23.6, -1.2);
    setTimeout(() => say('tempelhaus-17', [['Sergeant Götz','Sebastian carried you the last of it. That is twice tonight you owe that boy. Lie still, I am not finished.']], () => { player.hp = Math.round(player.maxHp*.35); wolfEnd(); }), 1900); }
}
interactables.unshift({ pos:sergeant.position, r:3.4, on:() => player.bleed > 0, label:() => 'Show Götz the wound', act(){ player.bleed = 0; say('tempelhaus-18', [
  ['Sergeant Götz','Hooks. Who fights with hooks? Bite on this.'],
  ['The muster yard','He sews you with sail-thread and washes it with wine, and says nothing gentle the whole time.'],
  ['Sergeant Götz','You will live. Next time take the money with your left hand and keep your right on your knife.']],
  () => { player.hp = Math.round(player.maxHp*.65); wolfEnd(); }); } });

/* ================= Til's library: a hidden wing of the Tempelhaus ================= */
const OL = 4500, lib = { ms:0 };
interactables.push({ place:'oup', pos:new THREE.Vector3(OU+2.2,0,-4.6), r:1.6, on:() => !lib.found, label:() => 'Lean on the panelling between the chests', act(){ say('tempelhaus-19', [
  ['The gallery','The panel between the two chests is warmer than the wall on either side of it. When you put your weight on it, it turns on a pin without a sound.']], () => { lib.found = true; lib.mark.visible = true; }); } });
