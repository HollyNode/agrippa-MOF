mkPlace('oldcath', { bounds:[OX-5.5,OX+5.5,-16.4,8.4], zoom:10, music:'crypt', follow:true, label:'Under the Choir', title:'The Old Cathedral', sub:'Beneath the new one' });
build(places.oldcath, pl => {
  root.add(new THREE.HemisphereLight(0x687480, 0x18130e, .15));
  const st = tileMat('#77716a','#6a645d',6,3);
  floor(tileMat('#8a3a2c','#cfc6b2',7,5), OX, 5.3, 12, 7.4);                    // the Old Cathedral's marble floor
  floor(tileMat('#5e574d','#55504a',3,3), OX, -2, 12, 8);                      // earth and rubble, the graves
  floor(tileMat('#9a5a3c','#8a4e34',10,9), OX, -11.4, 12, 10.8);               // Roman brick
  const wn = new THREE.Mesh(new THREE.BoxGeometry(13,4.4,1), st); wn.position.set(OX,2.2,-17.3); root.add(wn);
  const ww = new THREE.Mesh(new THREE.BoxGeometry(1,4.4,27), st); ww.position.set(OX-6.5,2.2,-4); root.add(ww);
  pl.hide.push(box(1,4.4,27,M.stone,OX+6.5,2.2,-4), box(13,4.4,1,M.stone,OX,2.2,9.5), box(13,.5,27,M.dark,OX,4.65,-4));
  // a pier of the Gothic choir, sunk straight through everything
  box(2.6,4.4,2.6,st,OX-4.4,2.2,5.6); box(3.1,.5,3.1,M.stone,OX-4.4,.25,5.6); collide(OX-6,4.1,OX-2.9,7.1);
  // layer one: column stumps, a fallen capital
  for(const [x,z] of [[OX+3.6,6.6],[OX+3.6,3.4]]){ cyl(.42,.46,1.1,M.stone,x,.55,z,root,10); collide(x-.45,z-.45,x+.45,z+.45); }
  const cap = cyl(.62,.4,.6,M.stone,OX+.6,.32,4.6,root,8); cap.rotation.z = 1.2; box(.9,.2,.9,M.stone,OX+1.1,.2,5.2).rotation.y = .5; collide(OX+.1,4.1,OX+1.5,5.6);
  // ruined cross-walls between the layers, low enough to see over
  for(const z of [1.9,-6]){ box(4.6,1.3,.7,st,OX-3.7,.65,z); box(3.8,1.0,.7,st,OX+4.1,.5,z); box(1.2,.5,.7,st,OX+1.8,.25,z+.1).rotation.y = .2; collide(OX-6,z-.4,OX-1.4,z+.4); collide(OX+2.2,z-.4,OX+6,z+.4); }
  for(let i=0;i<3;i++) box(3.4,.14,.5,M.stone,OX+.4,.07,-5.4-i*.5,root,false);
  // layer two: the Frankish graves, a woman and a boy
  pl.gold = []; pl.bones = []; pl.st = 0; pl.rattle = 0;
  pl.rats = []; for(let i=0;i<8;i++){ const g = new THREE.Group(); box(.3,.12,.13,M.dark,0,.07,0,g,false); box(.1,.09,.1,M.dark,.19,.08,0,g,false); box(.26,.025,.025,M.dark,-.27,.06,0,g,false); g.visible = false; root.add(g); pl.rats.push({ g, on:false, t:0, vx:0, vz:0 }); }
  pl.bats = []; for(let i=0;i<5;i++){ const c = crow(); c.g.scale.setScalar(.75); pl.bats.push(Object.assign(c, { cx:OX+(i%2 ? 1.2 : -1.4), cz:-4-(i%3)*2.5, r:2+(i*1.3)%2.2, h:2.5+(i*.37)%1.1, sp:(1.5+(i%3)*.4)*(i%2 ? 1 : -1), a:i*1.7, ph:i*2.1, burst:0 })); }
  // cobwebs: in the corners, across the stumps, over the graves and the font
  web(OX-5.98,3.3,-16.2,1.6,Math.PI/2); web(OX-5.4,3.4,-16.78,1.5,0); web(OX-5.98,3.2,3.4,1.5,Math.PI/2); web(OX-5.98,3.4,-6.4,1.3,Math.PI/2); web(OX+2,3.5,-16.78,1.4,0); web(OX+5,3.3,-16.78,1.5,0);
  web(OX-3.05,3.3,5.6,1.3,Math.PI/2); web(OX-4.4,3.4,4.28,1.2,0); web(OX+3.6,1.5,5,1.5,Math.PI/2,0,true); web(OX-1.9,.9,-3.3,1.3,.3,-.5,true); web(OX-3.7,1.5,1.9,1.1,0,0,true);
  web(OX+4.1,1.3,-6,1.2,0,0,true); web(OX-3.6,.95,-9.2,1.5,0,-Math.PI/2,true); web(OX+2.4,.6,-12.4,1.7,0,-Math.PI/2,true); web(OX+4.6,1.2,-6.6,1,.2,0,true); web(OX-1,2.6,-16.78,1.2,0,0,true);
  for(const [gx,len,boy] of [[OX-2.9,2.3,false],[OX-.9,1.5,true]]){ const gz = -2.2;
    box(.12,.5,len,M.stone,gx-.5,.25,gz); box(.12,.5,len,M.stone,gx+.5,.25,gz); box(1.1,.5,.12,M.stone,gx,.25,gz-len/2); box(1.1,.5,.12,M.stone,gx,.25,gz+len/2); box(.9,.04,len-.1,L(0x0d0b09),gx,.05,gz,root,false);
    const sk = new THREE.Mesh(new THREE.SphereGeometry(boy ? .1 : .13,8,6), M.linen); sk.position.set(gx,.16,gz-len/2+.3); root.add(sk); pl.bones.push({ m:sk, y:.16, ry:0 });
    for(const [dx,dz,l,ry] of [[0,.1,len*.5,0],[-.2,-.1,.45,.5],[.2,0,.5,-.4],[-.12,.5,.4,.2],[.14,.55,.4,-.15]]){ const bn = box(.06,.05,l,M.linen,gx+dx,.1,gz+dz,root,false); bn.rotation.y = ry; pl.bones.push({ m:bn, y:.1, ry }); }
    if(boy){ const hm = new THREE.Mesh(new THREE.SphereGeometry(.13,8,6,0,6.283,0,1.6), glow(0xd9b24a)); hm.position.set(gx+.28,.2,gz-len/2+.3); root.add(hm); }
    else for(const [dx,dz] of [[0,-.72],[.12,-.5],[-.1,-.42],[.2,.1],[-.22,.3]]){ pl.gold.push(box(.09,.05,.09,glow(0xffd070),gx+dx,.2,gz+dz,root,false)); }
    const lid = box(1.2,.1,len+.2,M.stone,gx+(boy ? .95 : -1.1),.36,gz+.2); lid.rotation.z = boy ? -.5 : .5; collide(gx-.6,gz-len/2-.1,gx+.6,gz+len/2+.1); }
  const gl = new THREE.PointLight(0xffc860, 5, 0, 2); gl.position.set(OX-2,1.1,-2); root.add(gl); pl.gl = gl;
  // layer three: a Roman room with the brick stacks of its heated floor, and a painted wall
  for(let i=0;i<5;i++) for(let j=0;j<4;j++){ box(.3,.55,.3,L(0xa85f40),OX-5+i*.85,.275,-8+ -j*.85,root,false); }
  box(2.9,.1,2.2,L(0xb7a48c),OX-4.2,.6,-9.7); box(1.3,.1,1.1,L(0xb7a48c),OX-1.9,.42,-8.4,root,false).rotation.z = -.4; collide(OX-6,-11.2,OX-1.2,-7.5);
  { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#8f2a1e'; g.fillRect(0,0,256,128); g.strokeStyle = '#e8d9b0'; g.lineWidth = 4; g.strokeRect(10,10,236,108);
    g.fillStyle = '#e8d9b0'; g.beginPath(); g.ellipse(128,70,30,16,-.2,0,7); g.fill(); g.beginPath(); g.arc(160,54,10,0,7); g.fill(); g.beginPath(); g.moveTo(168,52); g.lineTo(186,56); g.lineTo(168,60); g.fill(); g.beginPath(); g.moveTo(102,72); g.lineTo(66,58); g.lineTo(72,84); g.fill();
    g.strokeStyle = '#3d5a2a'; g.lineWidth = 5; g.beginPath(); g.moveTo(40,104); g.quadraticCurveTo(128,84,216,104); g.stroke(); g.fillStyle = '#5f3a2a'; g.fillRect(0,96,60,32); g.fillRect(190,0,66,40);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3,1.5), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m.position.set(OX-2.2,2,-16.78); root.add(m); }
  // the eight-sided basin
  const bx = OX+2.4, bz = -12.4; cyl(2,2.1,.34,M.stone,bx,.17,bz,root,8).rotation.y = Math.PI/8; cyl(1.5,1.5,.36,L(0x0c0c0c),bx,.18,bz,root,8).rotation.y = Math.PI/8; cyl(1.5,1.1,.3,M.stone,bx,.05,bz,root,8).rotation.y = Math.PI/8;
  cyl(1.05,1.05,.32,L(0x080808),bx,.06,bz,root,8).rotation.y = Math.PI/8; collide(bx-1.9,bz-1.9,bx+1.9,bz+1.9);
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#77716a'; g.fillRect(0,0,128,128); g.strokeStyle = '#1c1916'; g.fillStyle = '#1c1916'; g.lineWidth = 2; g.font = '26px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    [4,9,2,3,5,7,8,1,6].forEach((n,i) => { const x = 16+(i%3)*32, y = 12+Math.floor(i/3)*32; g.strokeRect(x,y,32,32); g.fillText(n,x+16,y+17); }); g.font = 'italic 14px Georgia,serif'; g.fillText('fr. A.',64,118);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.6,.6), new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)})); m.rotation.x = -Math.PI/2; m.rotation.z = -.4; m.position.set(bx-1.55,.36,bz+.75); root.add(m); }
  const cold = new THREE.PointLight(0x9fd0ff, 5, 0, 2); cold.position.set(bx,1.4,bz); root.add(cold);
  // the blocked Roman drain, leaving south-east
  box(1.3,1.3,.3,L(0x040404),OX+4.6,.65,-6.52,root,false); box(1.7,.3,.4,M.stone,OX+4.6,1.45,-6.5,root,false); for(let i=0;i<3;i++) box(.5,.3,.4,L(0xa85f40),OX+4.2+i*.4,.15+((i*5)%2)*.2,-6.9,root,false);
  // stubs of candle left burning
  for(const [x,z] of [[OX+4.6,7.6],[OX+4.9,-1],[OX-1,-14.6]]){ cyl(.04,.04,.24,M.linen,x,.12,z,root,5); fire(x,.2,z,15,0xffdcb0,.28); }
});
oldWall.mark = door('crypt', KX+5.3, -7.9, 'Crawl through into the dark', 'oldcath', OX+1.2, 7.4, Math.PI, () => oldWall.open, 2.4); oldWall.mark.visible = false;
door('oldcath', OX+1.2, 8.1, 'Crawl back to the crypt', 'crypt', KX+5.3, -6.6, 0, null, 2.4);
const oc = (x, z, r, label, act, on) => interactables.push({ place:'oldcath', pos:new THREE.Vector3(OX+x,0,z), r, on, label:() => label, act });
let ocIn = false;
oc(.8, 5.4, 1.8, 'Look at the fallen capital', () => say('old-cathedral-01', [['The capital','Its leaves are cut deep and a little clumsily. Not Roman, though it wanted to be. Somebody eight hundred years ago had seen a Roman capital and was doing his best.']]));
oc(-2, -.6, 2.2, 'Look into the graves', () => say('old-cathedral-02', [
  ['The graves','Two graves lined with stone slabs, side by side. A woman, and beside her a boy of six or seven. They were laid here in their best: gold at her brow and her throat, garnets, and for him a little helmet made to a child\'s measure. Nobody has touched them in a thousand years.'],
  ['Sebastian','That is a year\'s pay for a regiment, lying in the dirt.'],
  [AG,'Franks. Royal, or near it. Older than the old cathedral, and the new one was built over them without anyone troubling to look.'],
  [AG,'She has no use for it now, and there is a woman in the churchyard who may need to buy her way out of Cologne. I will answer for it.'],
  ['The graves','You take the brooch, the rings and the coins. You leave the boy his helmet.']],
  () => { places.oldcath.gold.forEach(g => g.visible = false); places.oldcath.gl.intensity = 1.5;
    ask(AG, 'Gold is a dangerous thing to be found carrying. Who holds it?', ['Sebastian carries it','Take it to the Abbot','Keep it for Margarethe\'s road'], a => { player.gold = ['seb','toAbbot','toMarg'][a];
      lore('Statecraft','The Frankish Gold','Taken from a Frankish woman\'s grave under the cathedral choir. The boy beside her kept his helmet.',40);
      if(a === 0) say('old-cathedral-03', [['Sebastian','Give it here. A lawyer with gold in his purse gets searched. A von Staupitz does not.']]);
      else toast(a === 1 ? 'Carried: the Frankish gold, for the Abbot' : 'Carried: the Frankish gold, for Margarethe', 2600); }); }), () => !player.gold && places.oldcath.st >= 4);
oc(-3.6, -7.2, 2, 'Look at the brick stacks', () => say('old-cathedral-04', [
  ['The Roman room','Lower still. Squat stacks of brick in rows, knee high, holding up what is left of a floor. The Romans ran their fires underneath. On the far wall is a panel of red plaster with a painted bird, as bright as the day it dried.'],
  [AG,'A warm floor in a German winter. We have spent a thousand years forgetting how to do that.']]));
oc(2.4, -10.2, 2.1, 'Look at the eight-sided basin', () => say('old-cathedral-05', [
  ['The basin','An eight-sided basin sunk in the floor, wide enough to stand in and stepped on the inside. Dry now. Men and women went down into this water as one thing and came up as another.'],
  [AG, bath >= 3 ? 'A bath of living water under the town hall and a bath of baptism under the choir. The same city and the same wish, a few hundred yards apart.' : 'Eight sides. The eighth day, the one after the world ends. They built their font in the shape of the hope.']]));
oc(.9, -11.6, 1.5, 'Read the scratches on the rim', () => say('old-cathedral-06', [
  ['The rim','Scratched on the rim by a later hand, small and careful: nine numbers in a square. Four, nine, two. Three, five, seven. Eight, one, six. Every row is fifteen. Beside it, two letters: fr. A.'],
  [AG,'The Table of Saturn. And a friar\'s initial. Brother Albert taught in this city two hundred years ago, and they say he knew more than he preached.']],
  () => { player.saturn = true; player.maxHp += 20; player.hp = player.maxHp; toast('Learned: Table of Saturn — you endure more', 2800);
    lore('Arcana','The Table of Saturn','Nine numbers in a square, every row fifteen, scratched on the rim of the old font beside the letters fr. A. The oldest of the planetary tables. Saturn gives endurance.',60); }), () => !player.saturn);
oc(4.4, -7.6, 1.7, 'Look into the drain', () => say('old-cathedral-07', [['The drain','A Roman drain a yard square, leaving the room to the south. Blocked with fallen brick after a few yards. Cold air moves in it, and far off there is the sound of water.' + (bath >= 2 ? ' You know where the other end comes out.' : '')]]));
interactables.unshift({ pos:abbot.position, r:3.4, on:() => player.gold === 'toAbbot', label:() => 'Give the Frankish gold to the Abbot', act(){ say('old-cathedral-08', [
  [AG,'From under the choir, Father. Two graves nobody knew were there. I would rather it sat with you than with me.'],
  ['Abbot Trithemius','Frankish. And you bring it to a Benedictine. Either you are honest, Heinrich, or you are very clever, and tonight I cannot tell which. It will be at Würzburg when you need it.']],
  () => { player.gold = 'abbot'; toast('Given: the Frankish gold, to the Abbot', 2400); }); } });
interactables.unshift({ pos:marg.position, r:3.4, on:() => player.gold === 'toMarg' && stage >= 6, label:() => 'Give Margarethe the gold for the road', act(){ say('old-cathedral-09', [
  ['Margarethe','I cannot take this.'],
  [AG,'You can. It was a woman\'s, and it has waited long enough to be useful.'],
  ['Margarethe','Then I shall owe a queen as well as a lawyer.']],
  () => { player.gold = 'marg'; toast('Given: the Frankish gold, to Margarethe', 2400); }); } });
function updateWall(dt){ if(!oldWall.open) return;
  for(const b of oldWall.bricks){ if(!b.v || b.done) continue; b.v.y -= 9.8*dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += b.w*dt; b.m.rotation.z += b.w*.6*dt; if(b.m.position.y < .13){ b.m.position.y = .13; b.done = true; b.m.rotation.set(0, b.w, 0); } }
  for(const d of oldWall.dust){ if(d.t > 1.4) { d.m.visible = false; continue; } d.t += dt; d.m.position.addScaledVector(d.v, dt); d.v.multiplyScalar(1 - dt*1.5); d.m.scale.setScalar(1 + d.t*2.2); if(d.t > 1.4) d.m.visible = false; } }
function updateOld(dt, time){ const pl = places.oldcath, gx = OX-1.9, gz = -2.2, dg = Math.hypot(player.pos.x-gx, player.pos.z-gz);
  for(const b of pl.bats){ const sp = b.burst > 0 ? 3.2 : 1; b.burst = Math.max(0, b.burst - dt); b.a += b.sp*sp*dt; b.g.position.set(b.cx + Math.cos(b.a)*b.r, b.h + Math.sin(time*2.3+b.ph)*.35, b.cz + Math.sin(b.a)*b.r*1.9); b.g.rotation.y = -b.a - (b.sp > 0 ? Math.PI/2 : -Math.PI/2) + Math.PI/2;
    const f = Math.sin(time*(b.burst > 0 ? 26 : 17) + b.ph)*.9; b.w[0].rotation.x = f; b.w[1].rotation.x = -f; }
  const rt = pl.rattle; if(rt > 0) pl.bones.forEach((b,i) => { b.m.position.y = b.y + Math.abs(Math.sin(time*(19+i*3)))*.07*rt; b.m.rotation.y = b.ry + Math.sin(time*(13+i*2))*.5*rt; b.m.rotation.z = Math.sin(time*(17+i))*.3*rt; });
  for(const r of pl.rats){ if(!r.on) continue; r.t += dt; r.g.position.x += r.vx*dt; r.g.position.z += r.vz*dt; r.g.position.y = r.t < .35 ? Math.sin(r.t/.35*Math.PI)*.55 : Math.abs(Math.sin(r.t*24))*.03; r.g.rotation.y = Math.atan2(r.vx, r.vz) - Math.PI/2; if(r.t > 2.6){ r.on = false; r.g.visible = false; } }
  if(pl.st === 1 && !dlg.lines && !seq.length && player.pos.z < 4.7){ pl.st = 2; pl.rattle = 1; pl.bats.forEach(b => b.burst = 3.5);
    play([[.05, () => cineStart(gx, gz, 5.4)], [1.3, () => toast('Sebastian: “Heinrich. The dead are moving.”', 2600)], [3.9, () => toast('Agrippa: “The dead do not move. Something is moving them.”', 2800)], [6.2, () => { cineEnd(); pl.rattle = .55; }]]); }
  if(pl.st === 2 && !dlg.lines && !seq.length && !cine.on && dg < 3.5){ pl.st = 3;
    play([[.05, () => cineStart(gx, gz, 4.3)], [.5, () => { cine.shake = .3; pl.rattle = 0; pl.bones.forEach((b,i) => { b.m.position.y = b.y; b.m.rotation.set(0, b.ry + (i%2 ? .9 : -.6), i%3 ? 0 : 1.2); });
        pl.rats.forEach((r,i) => { const a = i/pl.rats.length*6.283 + .4; r.g.visible = true; r.on = true; r.t = 0; r.g.position.set(gx + (i%2 ? -1 : 1), 0, gz + (i%3-1)*.5); r.vx = Math.cos(a)*(3.4+i%3); r.vz = Math.sin(a)*(3.4+i%3); }); pl.bats.forEach(b => b.burst = 2.5); }],
      [1.5, () => toast('Sebastian: “Rats. God\'s blood. Rats.”', 2400)], [3.8, () => toast('Agrippa: “The dead keep still, Sebastian. It is the living who make the noise.”', 3600)], [5.6, () => { cineEnd(); pl.st = 4; }]]); }
  if(!ocIn && !dlg.lines && !trans.on){ ocIn = true; say('old-cathedral-10', [
  ['Under the choir','A crawl through rubble, and then room to stand. Under your boots is a floor of red and white marble squares, laid for a church that is no longer there. A pier of the new cathedral comes down through the middle of it like a tree through a roof.'],
  ['Sebastian','There was a cathedral here before the cathedral.'],
  [AG,'Hildebold\'s. Charlemagne\'s friend. They pulled it down by inches as the new choir went up, and built on its bones.']], () => { pl.st = 1; }); } }

/* ================= The Wolf of the Rheingasse, round one: the street, the Tempelhaus, the ground floor ================= */
