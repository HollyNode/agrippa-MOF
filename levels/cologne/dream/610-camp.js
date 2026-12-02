mkPlace('poenari', { bounds:[DX-16.5,DX+16.5,-11.6,12.5], zoom:11, music:'crypt', label:'Below Poenari · Wallachia', title:'The Camp', sub:'Below Poenari, in the mountains of Wallachia. Winter, 1459', mist:.35, grade:[4.4,.74] });
build(places.poenari, pl => {
  root.add(new THREE.HemisphereLight(0x9aa8c0, 0x4a4e5a, .95));
  const snow = L(0xdfe4ea), rock = L(0x6a6c70), rockD = L(0x4c4e54), pine = L(0x1f3326), hide = L(0x6a5540), fur = L(0x2a221a), wool = L(0x5a4a38), timber = L(0x6b5238);
  collide(DX-30,-40,DX+30,-12.2);   // the scenery of the camp is built further down, once the castle's helpers exist
  // the fire, and the band round it
  for(let i=0;i<9;i++){ const a = i*.7; const st = new THREE.Mesh(new THREE.DodecahedronGeometry(.22,0), rockD); st.position.set(DX+Math.cos(a)*.95,.12,Math.sin(a)*.95); root.add(st); }
  for(const a of [0,1.05,2.1]) cyl(.08,.08,1.5,L(0x2a1c12),DX,.2,0,root,6).rotation.set(Math.PI/2, 0, a);
  paintFire(pl, DX, .1, 0, .95); fire(DX,.3,0,70,0xffc890,1.2); fires[fires.length-1].f.visible = false; collide(DX-.9,-.9,DX+.9,.9);
  const man = (x, z, ry, o={}) => { const g = robed({robe:o.robe || wool, hat:fur, hatR:.25, tall:o.tall || 1}); cyl(.26,.3,.42,fur,0,1.34,0,g,9); const cap = new THREE.Mesh(new THREE.SphereGeometry(.21,8,6,0,6.283,0,1.5), fur); cap.position.y = 1.9; g.add(cap); g.position.set(DX+x,o.sit ? -.32 : 0,z); g.rotation.y = ry; if(!o.sit) collide(DX+x-.3,z-.3,DX+x+.3,z+.3); return g; };
  man(-2.3,-.9,1.2,{sit:1}); man(-.4,-2.5,0,{sit:1,robe:L(0x4f4436)}); man(2.4,-1.2,-1.2,{sit:1,robe:L(0x62503a)}); man(.9,2.6,3.4,{sit:1}); collide(DX-2.8,-3,DX+2.9,-.2); collide(DX+.3,2.1,DX+1.5,3.1);
  { const c = man(8,-2.2,-1.9,{tall:1.06,robe:L(0x3f3a34)}); cyl(.03,.03,2.6,timber,.42,1.3,.1,c,5); box(.06,.3,.02,M.iron,.42,2.72,.1,c,false); box(.5,.6,.08,L(0x7a2a20),-.38,1.05,.16,c,false); pl.captain = c; }
  { const sg = man(5.2,-10.8,.3,{tall:1.04}); cyl(.03,.03,2.6,timber,.42,1.3,.1,sg,5); box(.06,.3,.02,M.iron,.42,2.72,.1,sg,false); }
  { const ov = man(11.2,1.2,-.9,{robe:L(0x4f4436)}); cyl(.03,.03,2.4,timber,.42,1.2,.1,ov,5); }
  // a sheepskin where Radu was lying
  box(1.9,.08,.9,L(0xc9c2b0),DX-1.9,.05,1.9,root,false).rotation.y = .6;
  // the boyars, two to a block, between the stone pile and the foot of the stair
  pl.boyars = []; for(let i=0;i<3;i++){ const g = new THREE.Group(), cols = [[0x7d2a22,0x2f3550],[0x3d5a3a,0x6a3a5a],[0x5a4a6a,0x7a5a2a]][i]; for(const [k, dz] of [[0,-.6],[1,.6]]){ const r0 = root; root = g; const f = robed({robe:L(cols[k]), tall:.94}); root = r0; f.position.set(0,0,dz); f.rotation.x = .12; for(let t=0;t<3;t++) box(.14,.3,.03,L(0x1a1410),-.2+t*.2,.2+(t%2)*.12,dz > 0 ? dz+.36 : dz-.36,g,false); }
    box(.5,.34,.9,L(0x9a958a),0,.86,0,g,false); root.add(g); pl.boyars.push({g, ph:i/3}); }
  // Monsieur
  { const g = new THREE.Group(), bk = L(0x08080a); const body = new THREE.Mesh(new THREE.CapsuleGeometry(.2,.72,4,10), bk); body.rotation.z = Math.PI/2; body.position.set(0,.24,0); body.castShadow = true; g.add(body);
    const hd = new THREE.Group(); hd.position.set(.58,.3,0); const sk = new THREE.Mesh(new THREE.SphereGeometry(.16,10,8), bk); hd.add(sk); const sn = box(.26,.11,.13,bk,.2,-.04,0,hd,false); for(const sz of [-1,1]){ const er = new THREE.Mesh(new THREE.ConeGeometry(.055,.18,5), bk); er.position.set(-.04,.17,sz*.09); er.rotation.x = sz*.25; hd.add(er); const ey = new THREE.Mesh(new THREE.SphereGeometry(.022,6,5), glow(0xffb040)); ey.position.set(.12,.05,sz*.075); hd.add(ey); } g.add(hd);
    for(const [lx, lz] of [[.5,.16],[.5,-.16]]) box(.5,.09,.1,bk,lx+.2,.06,lz,g,false); for(const lz of [.2,-.2]) box(.36,.1,.14,bk,-.36,.07,lz,g,false); const tl = cyl(.03,.02,.5,bk,-.72,.1,.12,g,5); tl.rotation.set(Math.PI/2,0,.9);
    g.position.set(DX+1.9,0,1.5); g.rotation.y = 2.4; g.scale.setScalar(1.25); root.add(g); pl.dog = g; pl.dogHead = hd; }
  // falling snow
  { const n = 700, pos = new Float32Array(n*3); for(let i=0;i<n;i++){ pos[i*3] = (Math.random()-.5)*34; pos[i*3+1] = Math.random()*12; pos[i*3+2] = (Math.random()-.5)*34; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos,3)); pl.snow = new THREE.Points(g, new THREE.PointsMaterial({color:0xffffff, size:.07, transparent:true, opacity:.8, depthWrite:false})); pl.snow.frustumCulled = false; root.add(pl.snow); noHatch.push(pl.snow); }
});
// Radu's spear, in the hand
const raduFP = new THREE.Group(); { const sh = new THREE.Mesh(new THREE.CylinderGeometry(.018,.02,1.9,6), L(0x6b5238)); sh.position.y = .3; raduFP.add(sh); const hd = new THREE.Mesh(new THREE.ConeGeometry(.04,.26,4), L(0x8a8a90)); hd.position.y = 1.36; raduFP.add(hd); const mt = new THREE.Mesh(new THREE.SphereGeometry(.07,8,6), L(0x8a7a62)); mt.scale.set(1,1.3,1.1); mt.position.y = -.12; raduFP.add(mt); const cf = new THREE.Mesh(new THREE.CylinderGeometry(.075,.085,.2,8), L(0x2a221a)); cf.position.y = -.3; raduFP.add(cf); }
raduFP.position.set(.36,-.34,-.62); raduFP.rotation.set(-.32,0,-.1); raduFP.visible = false; fpCam.add(raduFP);
const pn = (x, z, r, label, act, on) => interactables.push({ place:'poenari', pos:new THREE.Vector3(DX+x,0,z), r, on, label:() => label, act });
pn(1.9, 1.5, 1.7, 'Look at the dog', () => { if(dream.met){ const go = false; return say('camp-01', [[MONS, go ? 'He has sent word down for you, and he will send again. Not tonight. Lie down. I will see you are fetched.' : dream.lessons && dream.s_fire2 ? 'Lie down on your sheepskin. Tomorrow he will want you on the road, and I should like you to have slept.' : dream.lessons ? 'Sit with them a while before you sleep. They are saying things you will not find printed.' : 'The captain is waiting for you. Go and be taught something. I will not always be able to do it for you.']], () => { if(go && !dream.out){ dream.out = true; dream.ph = 3; dream.t = 0; } }); }
  say('camp-02', [['The fire','A black dog lies across the fire from you, long in the leg, with its chin on its paws. The men step round it without looking down, the way one steps round a stone.'],
    ['The dog','You may stare. They cannot see you do it.'], [AG,'The voice in the dark.'], ['The dog','The same. I have a better view from here.'], [AG,'What are you?'],
    ['The dog','Tonight, a dog. You may call me Monsieur. It is not my name, but it is the one you will give me, so we may as well begin.'], [AG,'I will give you? When?'],
    [MONS,'Later. It is a long story and you have come in at the wrong end of it. Look about you first. You have read what Nuremberg says of this place. See what it is.'],
    [AG,'And how do I get back into my own skin?'], [MONS,'You do not get back. You are fetched. Go and look at the mountain.']], () => { dream.met = true; refreshQuest(); }); }, () => !(dream.raids && dream.dogUp));
const seenIt = k => { if(!dream['s_'+k]){ dream['s_'+k] = true; dream.seen = (dream.seen || 0) + 1; } };
pn(-1.6, -1.7, 1.9, 'Listen to the men at the fire', () => dream.lessons && !dream.s_fire2 ? say('camp-03', [
  ['Stoica','You know why he does not sleep? He was the Sultan\'s guest from a boy. Six years, he and the little brother. They taught him Turkish, and the Koran, and where to put a stake.'],
  ['Neagu','And sent him home to find his father in a marsh, and Mircea in the ground with his eyes out.'],
  ['Stoica','The little brother stayed. Radu the Handsome. He is there yet, in silk.'],
  ['Neagu','Not you, Radu. Nobody ever called you handsome.'],
  ['Stoica','So when the Saxons write to the King that our lord is a wolf, I say: and who raised him?'],
  [AG,'A hostage at twelve. At twelve I was learning my Latin verbs.']], () => { seenIt('fire2'); refreshQuest(); lore('The Dragon','Who Raised Him','The men at Poenari say their voivode was six years a hostage of the Sultan as a boy, with his younger brother, who is there still. He came home to a father murdered and an elder brother blinded and buried alive.',40); }) : say('camp-04', [
  ['Stoica','My grandfather paid the Turk in sheep. My father paid in silver. This one sent the tax-gatherers home with their turbans nailed on, and now we pay in winters like this.'],
  ['Neagu','I would rather pay in winters.'], ['Stoica','Say so again in March.']], () => seenIt('fire')));
pn(8, -2.2, 1.9, 'Speak with the captain', () => say('camp-05', [
  ['Captain Dragomir','Radu. You are with me tomorrow, above the pass road. Dan\'s people are bringing a train through. Saxon wagons, Saxon money.'],
  ['Captain Dragomir','We do not stand in front of wagons. We are forty and they are four hundred. We take the last three, and we are gone before the first three know of it.'],
  [AG,'Forty against four hundred, and he says it like a man ordering bread.'],
  ...(dream.met && !dream.lessons ? [['Captain Dragomir','Come. There is light enough left to teach you the three things before we eat.']] : dream.lessons ? [['Captain Dragomir','Eat, and sleep. Tomorrow it is iron.']] : [])], () => { seenIt('cap'); if(dream.met && !dream.lessons) travel('pass', PSX-3, -8.2, 0); }));
pn(11.6, 2.6, 2.6, 'Watch the people carrying stone', () => say('camp-06', [
  ['The stone road','A line of men and women carrying dressed stone up from the river, two to a block. One wears what was a court gown of red velvet, gone to rags at the knee. Nobody has given them other clothes since Easter.'],
  ['The overseer','The great families of Târgoviște. They put his brother in the ground alive, and his father they left in a marsh. He had them all to dinner at Easter, and they have been building his house ever since.'],
  [AG,'The pamphlet has the dinner. It leaves out the brother.']], () => { seenIt('boy'); lore('The Dragon','The Builders of Poenari','The boyars of Târgoviște, who killed the voivode\'s father and buried his elder brother alive, were taken at an Easter feast and set to rebuild Poenari in the clothes they stood in.',35); }));
pn(5.6, -10.4, 2.1, 'Go to the stair in the rock', () => say('camp-07', [
  ['The sentry','Nobody goes up but stone, and those he sends for. He has not sent for you.'], [AG,'Not yet.']], () => seenIt('stair')), () => !dream.raids);
pn(-3, -10.6, 2.6, 'Look up at the castle', () => say('camp-08', [
  ['The crag','The rock goes up four hundred feet, and on the top of it a wall is growing in the snow. One tower is roofed. The other is still a ring of scaffolding. There is a light in the roofed one.'],
  [AG,'He is up there. Doing his accounts, I daresay.']], () => seenIt('crag')));
function updatePoenari(dt, time, fx, bk){ const pl = places.poenari;
  if(dream.ph === 0){ if(place.key !== 'poenari' || trans.on){ dream.t = 0; bk.style.opacity = 1; return; }                    // arriving under the black
    if(!dream.arr){ dream.arr = true; dream.slow = 0; dream.drop = 1.3; pitch = .5; dream.roll = .3; swordFP.visible = false; raduFP.visible = true; document.body.classList.remove('dreaming'); document.body.classList.add('radu');
      dream.name0 = document.querySelector('#vitals .name').textContent; dream.rank0 = $('rank').textContent; document.querySelector('#vitals .name').textContent = 'Radu'; $('rank').textContent = 'Foot soldier of the voivode'; $('cross').style.opacity = ''; refreshQuest(); }
    const k = Math.min(1, dream.t/5.5), e = k*k*(3-2*k); bk.style.opacity = Math.max(0, 1 - e*1.6); dream.drop = 1.3*(1-e); pitch = .5*(1-e); dream.roll = .3*(1-e);
    if(k >= 1){ dream.ph = 2; dream.drop = 0; dream.roll = 0; say('camp-09', [
      ['The camp','Snow. A fire. A sheepskin stiff with frost under your cheek, and beyond the fire a wall of rock going up into cloud. The hands you push yourself up on are broad and scarred across the knuckles. They are not your hands.'],
      ['A soldier','Radu. Up. You sleep like a boyar.'],
      [AG,'He spoke no tongue I ever learned, and I had every word. Radu. I am to answer to Radu.']], () => { dream.ph = 1; dream.slow = 1; }); } }
  else if(dream.ph === 3){ const k = Math.min(1, dream.t/2.6); dream.slow = 0; bk.style.opacity = k; if(!dream.door){ dream.drop = 1.1*k*k; pitch += (-.3 - pitch)*Math.min(1, dt*2); }                                    // lying down again
    if(k >= 1){ dream.ph = 5; dream.noCard = true; raduFP.visible = false; document.body.classList.remove('radu'); document.body.classList.add('dreaming'); document.querySelector('#vitals .name').textContent = dream.name0; $('rank').textContent = dream.rank0; travel('olib', OL-1.7, -5.55, Math.PI); } }
  else if(dream.ph === 5){ bk.style.opacity = 1; if(place.key === 'olib' && !trans.on){ dream.ph = 4; dream.drop = .55; dream.noCard = false; swordFP.visible = view === 'fp' && player.sword; if(dream.vlad){ dream.st = 6; dream.t = 0; dream.woke = false; } else $('dreamCard').style.display = 'flex'; refreshQuest(); } }
  // the living camp
  if(dream.ph >= 1 && dream.ph <= 2 && $('rank').textContent !== 'Foot soldier of the voivode'){ dream.rank0 = $('rank').textContent; $('rank').textContent = 'Foot soldier of the voivode'; }
  if(place.key === 'pass') updatePass(dt, time); else if(place.key === 'hollow') updateHollow(dt, time); else if(place.key === 'row') updateRow(dt, time); else if(place.key === 'chapel') updateChapel(dt, time); else if(place.castle) updateCastle(dt, time); else if(place.key === 'vroom') updateVroom(dt, time);
  if(!place.castle){ cstl.cur = null; if(view === 'iso' && dream.ph >= 1) toggleView(); }
  if(place.key === 'poenari' && pl.dog2){ const nt = !!dream.raids, cn = campNight(), up = nt && !!dream.dogUp; pl.hemi.intensity = nt ? .4 : .95; if(pl.skyDome){ pl.skyDome.material.color.setScalar(nt ? .16 : 1); pl.keepL.intensity = nt ? 34 : 16; } pl.chG.visible = cn; pl.chL.intensity = cn ? 34*(.8 + Math.sin(time*9)*.12 + Math.sin(time*23)*.08) : 0; pl.dog.visible = !up; pl.dog2.g.visible = up; pl.sentry.visible = !nt;
    if(up) dogFace(pl.dog2, player.pos.x, player.pos.z, dt);
    if(cn && !dream.night && !trans.on && !dlg.lines && dream.ph === 1){ dream.night = true; say('camp-10', [
      ['The camp','It is dark again when the band comes in. The men at the fire have stopped talking. Every face in the camp is turned up to the crag. Up there, where the chapel wall stands, a light is burning that is the wrong colour for fire.'],
      ['Stoica','The chapel. The three of them have been at it every night since Saint Andrew\'s.'],
      ['Neagu','The masons will not go up after dark. And look at the stair. The sentry has left it.'],
      [DRAG,'He is in the tower with the door shut, and I am not the man to knock on it. Somebody goes up and sees. Radu. You were quiet enough at the ford.'],
      ['The camp','The black dog gets up from the fire. You have not seen it stand before. It walks to the foot of the stair, and there it waits.'],
      [AG,'Three learned men behind a wall with a book. I know exactly what sort of room that is. I have wanted to be let into one since I was fourteen.']], () => { dream.dogUp = true; refreshQuest(); }); } }
  if(place.key === 'poenari'){ const P = [[13.4,6.2],[10.5,2.5],[8.5,-6],[6.4,-11]], seg = (a, b) => Math.hypot(b[0]-a[0], b[1]-a[1]), tot = seg(P[0],P[1]) + seg(P[1],P[2]) + seg(P[2],P[3]);
    for(const b of pl.boyars){ let d = ((time*.045 + b.ph) % 1)*tot, i = 0; while(i < 2 && d > seg(P[i],P[i+1])){ d -= seg(P[i],P[i+1]); i++; } const L2 = seg(P[i],P[i+1]), ux = (P[i+1][0]-P[i][0])/L2, uz = (P[i+1][1]-P[i][1])/L2; b.g.position.set(DX+P[i][0]+ux*d, Math.abs(Math.sin(time*3 + b.ph*9))*.03, P[i][1]+uz*d); b.g.rotation.y = Math.atan2(ux,uz) + Math.PI/2; }
    const sp = pl.snow.geometry.attributes.position; for(let i=0;i<sp.count;i++){ let y = sp.getY(i) - dt*(.9 + (i%5)*.12); if(y < 0) y += 12; sp.setY(i, y); sp.setX(i, sp.getX(i) + Math.sin(time*.6 + i)*dt*.12); } sp.needsUpdate = true; pl.snow.position.set(player.pos.x, 0, player.pos.z);
    const dg = pl.dog, ang = Math.atan2(player.pos.x-dg.position.x, player.pos.z-dg.position.z) - dg.rotation.y - Math.PI/2; pl.dogHead.rotation.y += (clamp(Math.atan2(Math.sin(ang),Math.cos(ang)), -1.1, 1.1) - pl.dogHead.rotation.y)*Math.min(1, dt*2.5);
    raduFP.position.y = -.34 + Math.abs(Math.sin(player.walk*.5))*.02; raduFP.position.z = -.62; raduFP.rotation.x = -.32; if(dream.ph <= 2 && $('rank').textContent !== 'Foot soldier of the voivode'){ dream.rank0 = $('rank').textContent; $('rank').textContent = 'Foot soldier of the voivode'; } }
}

/* ================= Son of the Dragon, stage 3: the three lessons, above the pass road ================= */
const PSX = 5400, DRAG = 'Captain Dragomir', pass = { L:0, run:'idle', x:-17, t:0, spot:0, men:[], hs:false },
  PASSQ = ['The captain is waiting by the stone.', 'First lesson: lie up. Crouch (C) near the track and let all three go by without being seen.', 'Second lesson: the strike. Let two pass. Step out behind the last man and hit him (click or Space).', 'Third lesson: strike the last man, then run for the stone up the hill. Do not stay to fight.', 'The lessons are done. Go back down to the fire.'];
