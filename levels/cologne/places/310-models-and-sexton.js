// ---- sculpted assets: models supplied as files, reduced and packed by the build tools ----
function unpackModel(S, org=1, gain=1, calm=.6){
  const bytes = b => { const s = atob(b), a = new Uint8Array(s.length); for(let i=0;i<s.length;i++) a[i] = s.charCodeAt(i); return a; };
  const q = new Int16Array(bytes(S.pos).buffer), c8 = bytes(S.col), pos = new Float32Array(q.length), col = new Float32Array(c8.length);
  for(let i=0;i<q.length;i++) pos[i] = q[i]*S.scale; for(let i=0;i<c8.length;i++) col[i] = Math.pow(c8[i]/255, 2.2);
  const mean = [0,0,0]; for(let i=0;i<col.length;i++) mean[i%3] += col[i]*3/col.length; for(let i=0;i<col.length;i++) col[i] = Math.min(1, (mean[i%3]*calm + col[i]*(1-calm))*gain);   // calm the scan's speckle; the form should carry the light
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos,3)); g.setAttribute('color', new THREE.BufferAttribute(col,3));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(S.idx).buffer),1)); g.computeVertexNormals();
  g.setAttribute('aOrg', new THREE.BufferAttribute(new Float32Array(pos.length/3).fill(org),1)); return g;
}
if(window.STATUE_CHRISTOPHER) build(places.cathedral, () => {
  const x = CX+8.3, z = 15.3;
  cyl(1.0,1.1,.3,M.stone,x,.15,z,root,8); cyl(.8,.86,.9,M.stone,x,.75,z,root,8); cyl(.95,.82,.2,M.stone,x,1.3,z,root,8); collide(x-.95,z-.95,x+.95,z+.95);
  const m = new THREE.Mesh(unpackModel(STATUE_CHRISTOPHER), new THREE.MeshLambertMaterial({vertexColors:true}));
  m.scale.setScalar(3.5); m.position.set(x,1.4,z); m.rotation.y = STATUE_YAW; m.castShadow = m.receiveShadow = true; root.add(m); window.G_statue = m;
});
door('town', 0, -23.3, 'Enter the cathedral', 'cathedral', CX, 19.4, Math.PI, null, 3.3);
door('cathedral', CX, 21, 'Leave by the south portal', 'town', 0, -22.4, 0, null, 2.6);
const study = (key, x, z, r, title, lines, note) => interactables.push({ place:'cathedral', pos:new THREE.Vector3(x,0,z), r, label:() => 'Study the window — ' + title,
  act(){ showPlate(key); say('sexton-01', lines, () => { hidePlate(); if(lore('Art', title, note)) toast('Journal: ' + title, 2000); }); } });
study('horsemen', CX, -16.2, 2.6, 'The Four Horsemen', [
  ['The great window','Four riders in one stride: the bow, the sword, the scales, and Death on a starved nag. From the Apocalypse that Albrecht Dürer cut in pearwood at Nuremberg, nine years ago.'],
  [AG,'Look low on the left. The mouth of Hell takes a bishop first. The canons paid for this glass, and no one has told them.']],
  'After Dürer\'s Apocalypse woodcut, 1498. Under the hooves, the hell-mouth swallows a crowned churchman before any peasant.');
study('adam', CX-8.6, -10, 2.3, 'Adam and Eve', [
  ['The first west window','The Fall, after the Nuremberg engraving of 1504. Four beasts wait under the tree: the cat for choler, the hare for blood, the ox for phlegm, the elk for melancholy.'],
  [AG,'Four humours at peace until the fruit is taken. And for fifteen hundred years one of these two has carried the whole blame. The Malleus begins on this page.']],
  'After Dürer\'s engraving, 1504. Four animals for the four humours — and the root text of every sermon against women.');
study('michael', CX-8.6, 1, 2.3, 'St Michael and the Dragon', [
  ['The second west window','The archangel drives a spear down into a knot of devils, and beneath the battle a quiet German valley lies asleep. Also from the Apocalypse of 1498.'],
  [AG,'War in heaven, and the town does not wake. That is how it is done. The fight is always above the heads of the people it is about.']],
  'After Dürer\'s Apocalypse, 1498. The battle rages in the sky; the landscape below is untroubled.');
study('eustace', CX-8.6, 12, 2.3, 'St Eustace', [
  ['The third west window','A huntsman kneels in a forest. Between the antlers of the stag he was chasing hangs the crucified Christ. The largest plate the Nuremberg master ever engraved.'],
  [AG,'A soldier who met his God in a wood, with no priest between them. I should like to know what the Inquisitor makes of that.']],
  'After Dürer\'s engraving, c. 1501. A Roman soldier converted in the wilderness, without clergy.');

// the sexton and his spade
const brun = (() => { const r = root; root = places.cathedral.group; const b = robed({robe:M.cloth, hat:M.dark, hatR:.27, tall:.95}); b.position.set(CX+8.6,0,10.2); b.rotation.y = -1.9; b.rotation.x = -.12;
  box(1.6,.5,.5,M.wood,CX+9.3,.5,10.2); const sp = new THREE.Group(); box(.07,1.5,.07,M.wood,0,.75,0,sp); box(.3,.42,.04,M.iron,0,.05,0,sp); sp.position.set(CX+6.85,.18,7.5); sp.rotation.z = -.2; root.add(sp);
  const mk = doorMark(CX+6.9,2.5,7.5); root = r; return {sp, mk}; })();
const spade3 = new THREE.Group(); box(.06,1.3,.06,M.wood,0,.5,0,spade3); box(.28,.4,.04,M.iron,0,1.3,0,spade3); spade3.position.set(0,-.62,0); spade3.rotation.x = Math.PI/2; spade3.visible = false; P['arm-1'].add(spade3); if(AGR){ AGR.hold.add(spade3); spade3.position.set(-.04,0,.02); }
interactables.push({ place:'cathedral', pos:new THREE.Vector3(CX+8.6,0,10.2), r:2.6, label:() => 'Speak with the sexton', act(){
  if(stage >= 2 && !brun.k){ brun.k = true; return say('sexton-02', [['Old Brun','The churchyard key? Brother Konrad had it off my belt at compline, and two men with him who were no friars. I did not argue. One of them wore a soldier\'s boots.'],['Old Brun','Forty years I have locked that gate against dogs and drunkards. Tonight it is locked against me.']]); }
  if(sq < 2) say('sexton-03', [
    ['Old Brun, sexton','Forty years I have dug for this chapter. Every grave in that yard is mine. All but one.'],
    ['Old Brun','Under the dead elm. Dug before my time, and I am paid a groschen a month never to put a spade near it. The ground there rings hollow, lawyer.'],
    [AG,'Who pays you?'],
    ['Old Brun','The black friars. Who else has coin for holes they do not want dug? My spade is against the pillar. I am far too drunk to see who takes it.']
  ], () => setSq(player.spade ? 2 : 1));
  else say('sexton-04', [['Old Brun, sexton', sq < 5 ? 'I saw nothing. I am asleep. Under the elm, mind. Where it rings.' : 'You have the look of a man who read something. Fill the hole in after you. I shall not.']]);
}});
interactables.push({ place:'cathedral', pos:new THREE.Vector3(CX+6.9,0,7.5), r:2.2, on:() => !player.spade, label:() => 'Take the sexton\'s spade', act(){
  player.spade = true; brun.sp.visible = false; brun.mk.visible = false; toast('Taken: the sexton\'s spade'); setSq(2); }});

/* ---------- the dig ---------- */
const dig = { n:0, done:false, x:32.5, z:-18 };
dig.mound = new THREE.Mesh(new THREE.SphereGeometry(1,10,6), L(0x5a4c3c)); dig.mound.scale.set(1.25,.3,.95); dig.mound.position.set(dig.x,0,dig.z); dig.mound.receiveShadow = true; town.add(dig.mound);
dig.pile = new THREE.Mesh(new THREE.ConeGeometry(.9,.8,7), L(0x5a4c3c)); dig.pile.position.set(dig.x+1.9,.0,dig.z+.6); dig.pile.scale.setScalar(.01); dig.pile.castShadow = true; town.add(dig.pile);
dig.hole = box(1.5,.04,1.5,glow(0x000000),dig.x,.03,dig.z,town,false); dig.hole.visible = false;
dig.slab = box(1.6,.14,1.6,M.stone,dig.x-1.5,.1,dig.z-.5,town); dig.slab.rotation.y = .5; dig.slab.visible = false;
interactables.push({ pos:new THREE.Vector3(dig.x,0,dig.z), r:2.3, on:() => !dig.done, label:() => player.spade ? (dig.n ? 'Keep digging' : 'Dig here') : 'Disturbed earth',
  act(){
    if(!player.spade){ toast('The soil is soft and recently turned. You would need a spade.', 2400); return; }
    if(player.digT > 0) return;
    player.digT = .9; player.yaw = Math.atan2(dig.x-player.pos.x, dig.z-player.pos.z); dig.n++;
    dig.mound.scale.y = .3*(1-dig.n/3) + .02; dig.pile.scale.setScalar(.35*dig.n); dig.pile.position.y = .14*dig.n;
    if(dig.n === 1) toast('Loose earth. Someone has dug here before you.', 1800);
    if(dig.n === 2) toast('The spade strikes stone. It rings.', 1800);
    if(dig.n >= 3){ dig.done = true; dig.mound.visible = false; dig.hole.visible = true; dig.slab.visible = true; dig.mark.visible = true;
      toast('An iron ring. A slab. Under it, steps going down.', 3000); setSq(3); }
  }});

/* ---------- the crypt ---------- */
const KX = -300;
