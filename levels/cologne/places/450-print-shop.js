mkPlace('print', { bounds:[PX-6.4,PX+6.4,-4.4,4.4], zoom:8.6, music:'lodging', label:'The Sign of the Pelican · printer', title:'The Print Shop', sub:'Meister Kilian, at the sign of the Pelican' });
build(places.print, pl => {
  const imgTex = src => { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; }; im.src = src; return t; };
  root.add(new THREE.HemisphereLight(0x9a917c, 0x2a2018, .26));
  floor(tileMat('#74563a','#664b31',14,2), PX, 0, 14, 10);
  box(15,4.6,1,M.plaster,PX,2.3,-5.5); box(1,4.6,12,M.plaster,PX-7.5,2.3,0);
  pl.hide.push(box(1,4.6,12,M.plaster,PX+7.5,2.3,0), box(15,4.6,1,M.plaster,PX,2.3,5.5), box(15,.4,12,M.wood,PX,4.8,0), box(.3,2.3,1.2,M.wood,PX+6.9,1.15,0,root,false));
  for(const z of [-2.5,2.5]) pl.hide.push(box(14,.3,.3,M.dark,PX,4.45,z,root,false));
  // the press
  const px = PX-2.2, pz = -1.6;
  for(const s of [-.75,.75]){ box(.28,3.3,.34,M.wood,px+s,1.65,pz); box(.2,.2,1.5,M.wood,px+s,.1,pz,root,false); }
  box(1.9,.34,.4,M.wood,px,3.2,pz); box(1.9,.3,.4,M.wood,px,2.3,pz); press.screw = cyl(.09,.09,1,M.iron,px,1.95,pz,root,8); for(let k=0;k<5;k++) cyl(.11,.11,.03,M.dark,0,-.4+k*.2,0,press.screw,8); box(.5,.2,.5,M.iron,px,2.08,pz,root,false);
  press.platen = new THREE.Group(); press.platen.position.set(px,1.44,pz); root.add(press.platen); box(1.1,.16,.8,M.wood,0,0,0,press.platen); cyl(.07,.07,.3,M.iron,0,.2,0,press.platen,6); for(const a of [-.4,.4]) for(const b of [-.28,.28]) box(.03,.5,.03,M.iron,a,.3,b,press.platen,false);
  press.bar = new THREE.Group(); press.bar.position.set(px,2.0,pz); root.add(press.bar); box(1.25,.07,.07,M.wood,.62,0,0,press.bar); cyl(.06,.06,.3,M.wood,1.2,0,0,press.bar,6).rotation.z = Math.PI/2;
  box(1.3,.9,2.6,M.wood,px,.5,pz+.5); box(.08,.06,2.6,M.iron,px-.42,.97,pz+.5,root,false); box(.08,.06,2.6,M.iron,px+.42,.97,pz+.5,root,false);
  press.car = new THREE.Group(); press.car.position.set(px,1.0,pz+1.15); root.add(press.car); box(1,.1,.84,M.stone,0,.05,0,press.car); box(.86,.06,.7,M.iron,0,.12,0,press.car,false); box(.74,.05,.58,M.dark,0,.14,0,press.car,false);
  press.tymp = new THREE.Group(); press.tymp.position.set(0,.19,.44); press.car.add(press.tymp); box(.92,.03,.8,M.wood,0,0,-.4,press.tymp); box(.8,.012,.68,M.cloth,0,-.02,-.4,press.tymp,false);
  press.sheet = box(.6,.012,.5,L(0xe9dfc4),0,-.035,-.4,press.tymp,false);
  press.rounce = cyl(.16,.16,.05,M.iron,px+.62,.8,pz+.5,root,8); press.rounce.rotation.z = Math.PI/2; box(.05,.3,.05,M.wood,.03,0,.14,press.rounce,false);
  press.balls = new THREE.Group(); root.add(press.balls); for(const sgn of [-1,1]){ const g = new THREE.Group(); g.position.x = sgn*.17; press.balls.add(g); const bl = new THREE.Mesh(new THREE.SphereGeometry(.11,8,6), M.dark); bl.scale.y = .7; g.add(bl); cyl(.03,.04,.2,M.wood,0,.14,0,g,5); }
  box(.5,.06,.4,M.dark,px+.2,.98,pz+1.72,root,false);
  box(.6,.62,.6,M.wood,px-1.45,.31,pz+1.3); collide(px-1.75,pz+1,px-1.15,pz+1.6); press.pile = box(.6,.02,.5,L(0xe9dfc4),px-1.45,.64,pz+1.3,root,false);
  press.fly = box(.6,.012,.5,L(0xe9dfc4),0,0,0,root,false); press.fly.visible = false; press.x = px; press.z = pz; press.n = 0;
  // sheets that have slid off the lines
  for(const [x,z,ry,rx] of [[-.7,3.1,.5,0],[-3.6,1.5,-.9,.06],[2.1,-1.7,2.2,0],[-4.6,-2.6,1.3,-.08],[.3,3.6,-.3,0]]){ const m = box(.62,.012,.86,L(0xe9dfc4),PX+x,.03+Math.abs(rx)*2,z,root,false); m.rotation.set(rx,ry,rx*.6); m.receiveShadow = true; }
  { const m = box(.62,.012,.86,L(0xe9dfc4),PX-5.35,.36,-3.75,root,false); m.rotation.set(-1.05,.5,0); } collide(px-1,pz-.6,px+1,pz+1.8);
  pl.hide.push(box(.3,1.2,.3,M.wood,px-.75,3.9,pz), box(.3,1.2,.3,M.wood,px+.75,3.9,pz));
  const worker = (x,z,ry,robe,base,amp,sp) => { const g = robed({robe, hat:M.cloth, hatR:.22, tall:.94}); g.position.set(x,0,z); g.rotation.y = ry; const arm = new THREE.Group(); arm.position.set(.26,1.36,.04); g.add(arm); box(.1,.5,.1,robe,0,-.22,.1,arm,false); box(.04,.04,.7,M.iron,0,-.46,.36,arm,false); life.workers.push({g,arm,base,amp,sp,ph:x}); };
  worker(px+1.5,pz+.25,-Math.PI/2,L(0x4a4034),-1.5,.55,1.3); press.man = life.workers.pop();
  // type cases under the north wall
  for(const x of [1.4,4]){ box(2.2,1,.9,M.wood,PX+x,.5,-4.3); const c = box(2.2,.1,1.3,M.wood,PX+x,1.35,-4.25); c.rotation.x = .55;
    for(let i=0;i<7;i++){ const l = box(.03,.06,1.2,M.dark,PX+x-.9+i*.3,1.42,-4.24,root,false); l.rotation.x = .55; } for(let i=0;i<4;i++){ const l = box(2.1,.06,.03,M.dark,PX+x,1.14+i*.19,-3.8-i*.3,root,false); } }
  collide(PX+.2,-5,PX+5.2,-3.6); worker(PX+2.7,-3,Math.PI,L(0x5a4a3a),-1.3,.3,3.4);
  // the imposing stone, with a forme half locked up
  box(1.9,.14,1.2,M.stone,PX+.6,.98,.9); for(const a of [-.8,.8]) for(const b of [-.45,.45]) box(.12,.92,.12,M.wood,PX+.6+a,.46,.9+b); collide(PX-.4,.25,PX+1.6,1.55);
  box(1.1,.07,.8,M.iron,PX+.5,1.09,.9,root,false); box(.9,.08,.6,M.dark,PX+.5,1.1,.9,root,false); box(.2,.06,.12,M.wood,PX+1.3,1.08,.6,root,false);
  // wet sheets on the lines
  for(const z of [2.2,3.3]){ pl.hide.push(box(13.6,.03,.03,M.dark,PX,3.3,z,root,false));
    for(let i=0;i<7;i++){ const m = new THREE.Mesh(new THREE.PlaneGeometry(.62,.86), new THREE.MeshLambertMaterial({color:0xd9cfb4, side:THREE.DoubleSide})); m.position.set(PX-5.4+i*1.75+(z>3?.8:0),2.86,z); m.rotation.y = (i%3-1)*.25; m.castShadow = true; root.add(m); pl.hide.push(m); } }
  // the counter and the night's work, stacked
  box(3.6,1,.9,M.wood,PX+3.9,.5,2.6); collide(PX+2.1,2.1,PX+5.7,3.1);
  for(let k=0;k<5;k++) box(.5,.05,.36,M.linen,PX+2.8,1.03+k*.05,2.6,root,false).rotation.y = k*.07;
  for(let k=0;k<4;k++) box(.44,.12,.6,M.red,PX+4,1.06+k*.12,2.6,root,false).rotation.y = -k*.05;
  { const a = picSheet('spiegel.jpg', .34, .46, root); a.rotation.x = -Math.PI/2; a.rotation.z = .28; a.position.set(PX+2.8,1.262,2.6);
    const b = picSheet('spiegel.jpg', .34, .46, root); b.rotation.x = -Math.PI/2; b.rotation.z = -.5; b.position.set(PX+2.25,1.012,2.75);
    const c = picSheet('shipcut.jpg', 1.42, 1.1, root); c.position.set(PX+3.2,2.8,-4.97); box(1.56,1.24,.05,M.dark,PX+3.2,2.8,-5,root,false);
    const d = picSheet('spiegel.jpg', .9, 1.22, root); d.position.set(PX+5,2.8,-4.97); box(1.02,1.34,.05,M.dark,PX+5,2.8,-5,root,false); }
  for(let k=0;k<3;k++) box(.4,.1,.56,M.cloth,PX+5,1.05+k*.1,2.6,root,false);
  cyl(.03,.03,.26,M.linen,PX+5.5,1.13,2.9,root,5); fire(PX+5.5,1.2,2.9,24,0xffdcb0,.28);
  // single sheets for sale: the Nuremberg master, pinned along the west wall
  if(window.DURER) ['horsemen','michael','adam','eustace'].forEach((k,i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.6), new THREE.MeshLambertMaterial({map:imgTex(DURER[k])})); m.position.set(PX-6.96,2.2,-3.2+i*1.75); m.rotation.y = Math.PI/2; root.add(m); box(.06,1.7,1.25,M.dark,PX-6.99,2.2,-3.2+i*1.75,root,false); });
  cyl(.1,.1,2.6,M.iron,PX-5.6,1.3,3.6,root,6); fire(PX-5.6,2.5,3.6,46,0xffd6a6,.6); cyl(.03,.03,.26,M.linen,PX+1.4,1.18,1.3,root,5); fire(PX+1.4,1.24,1.3,18,0xffdcb0,.26);
  for(const [x,z] of [[-5.8,-3.9],[-4.9,-4.1]]){ cyl(.4,.4,.9,M.wood,PX+x,.45,z,root,9); collide(PX+x-.4,z-.4,PX+x+.4,z+.4); }
  const k = robed({robe:L(0x3a3a4a), hat:M.dark, hatR:.3, tall:1.02}); k.position.set(PX+3.4,0,1.2); k.rotation.y = -2.2; box(.5,.7,.06,M.cloth,0,.9,.3,k,false);
  doorMark(PX+.5,2.2,.9); doorMark(PX+2.8,2.1,2.6); doorMark(PX+4,2.3,2.6);
});
door('town', -32.6, -3.6, 'Enter the print shop', 'print', PX+5.2, 0, -Math.PI/2, null, 2.7);
door('print', PX+6, 0, 'Step out into the square', 'town', -32.2, -3.6, Math.PI/2, null, 2.5);
const pr = { met:false, forme:false };
// one pull of the press, over and over: ink, lay the sheet, fold the tympan, run in, pull, run out, lift, stack
function updatePress(time){
  const ss = (a,b,x) => { x = clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); }, t = time % 9, P = press; Amb.press0.x = P.x; Amb.press0.z = P.z + .6; Amb.press(t);
  const ink = t < 1.5, fold = ss(2.2,3,t) - ss(6.6,7.3,t), inn = ss(3,3.9,t) - ss(5.6,6.5,t), pull = ss(3.9,4.6,t) - ss(4.9,5.5,t);
  P.car.position.z = P.z + 1.15 - 1.15*inn; P.rounce.rotation.x = inn*7;
  P.tymp.rotation.x = 1.75*(1-fold);
  P.platen.position.y = 1.44 - .19*pull; P.screw.rotation.y = pull*2.4; P.bar.rotation.y = -pull*1.05 + .25;
  P.sheet.visible = t > 1.7 && t < 7.4;
  P.balls.visible = ink; if(ink){ const k = t*8.5; P.balls.position.set(P.x + Math.sin(k*.5)*.12, 1.3 + Math.abs(Math.sin(k))*.14, P.z + 1.15 + Math.cos(k*.37)*.14); P.balls.rotation.y = Math.sin(k*.3)*.5; }
  const f = ss(7.4,8.4,t); P.fly.visible = t >= 7.4 && t < 8.4;
  if(P.fly.visible){ P.fly.position.set(P.x - 1.45*f, 1.5 + Math.sin(f*Math.PI)*.5 - .86*f, P.z + 1.15 + .15*f); P.fly.rotation.z = Math.sin(f*Math.PI)*.5; }
  const n = Math.floor(time/9); if(n !== P.n){ P.n = n; } P.pile.scale.y = 1 + (n % 14)*1.6; P.pile.position.y = .63 + .01*(1 + (n % 14)*1.6);
  const m = P.man; m.arm.rotation.x = ink ? -1.25 + Math.sin(t*8.5)*.3 : -1.1 - pull*.8 - (t > 7.2 && t < 8.4 ? .5 : 0); m.g.rotation.z = -pull*.16; m.g.position.z = P.z + .25 + (ink || t > 6.4 ? .75 : .75*(1-ss(2.9,3.8,t)));
}
const pshop = (x, z, r, label, act, on) => interactables.push({ place:'print', pos:new THREE.Vector3(PX+x,0,z), r, on, label:() => label, act });
pshop(3.4, 1.2, 1.8, 'Speak with the printer', () => {
  if(!pr.met) return say('print-shop-01', [
    [PRN,'Mind the lines, the sheets are wet. If you want indulgences, they are a pfennig the dozen and the ink is dry on those.'],
    [AG,'What are you printing tonight?'],
    [PRN,'What sells. Brant\'s fools, for the scholars. A grammar, for the boys. And that one for the Dominicans, who pay in advance, God keep them.']], () => { pr.met = true; });
  if(!pr.forme) return say('print-shop-02', [
    [PRN,'You read, soldier? Latin? Then you are worth more than my compositor, who has gone home with a toothache and left a line pied on the stone.'],
    [PRN,'Type sits in the stick upside down and back to front. Tell me what I am holding and you may have your pick of the Nuremberg sheets.']], () =>
    ask(PRN, 'I need the word NARRENSCHIFF. Read from my left hand to my right, as the type lies in the stick, which line is it?', ['N A R R E N S C H I F F','F F I H C S N E R R A N','F F I H C S N A R R E N'], a => a !== 1
      ? say('print-shop-03', [[PRN,'Then it prints as gibberish. The paper sees the type in a mirror, soldier. Try again.']])
      : ask(PRN, 'Good. Now one sort. In my hand, face up, it looks like the letter d. What will it print?', ['d','p','b'], b => b !== 2
        ? say('print-shop-04', [[PRN,'No. That is why we tell the apprentices to mind their sorts. Look again.']])
        : say('print-shop-05', [[PRN,'A b. You have the eye. Left is right and right is left, and every word is set from its tail.'],
               [AG,'So every book in Christendom is written backwards by a man who cannot afford to read it.'],
               [PRN,'I can read. I have not the time. Take a sheet. The horsemen sell best.']],
            () => { pr.forme = true; gainXp(50); if(lore('Letters','The Forme','Type is set mirrored and upside down, locked in an iron chase, inked and pressed. A page takes a day to set and a minute to print three hundred times.')) toast('Earned: Dürer\'s Four Horsemen, a single sheet', 3000); }))));
  say('print-shop-06', [[PRN,'Three hundred a day, soldier, when the paper comes. A scribe did two a year.']]);
});
pshop(2.8, 3.4, 1.5, 'Look at the Dominicans\' pamphlet', () => say('print-shop-07', [
  ['The pamphlet','A small quarto in German: Der Juden Spiegel, by Johannes Pfefferkorn, lately a Jew and now baptised. It urges his former people to Christ. It asks the princes to end their usury and take away their books. And on one leaf it says plainly that the tale of murdered Christian children is a lie.','spiegel'],
  [AG,'He defends them from one slander and hands them over to the next. Take away their books. He does not say who is to read them first.'],
  [PRN,'The friars say the books are the root of it.']], () => {
    if(player.spoke !== undefined) return;
    ask(AG, 'The compositor has stopped to listen. So has the pressman.', ['Say what you think, aloud','Hold your tongue'], a => { player.spoke = a === 0;
      if(a === 0) say('print-shop-08', [[AG,'The friars cannot read them. I have begun to, and what is in them is older than anything in this shop. You do not burn a library because you lack the grammar.'],
                       [PRN,'Softly, soldier. I have a journeyman who carries tales to the Blackfriars for his supper.']], () => lore('Statecraft','Spoken in the Print Shop','You said aloud, before witnesses, that the Hebrew books should not be taken. Someone will remember.',20));
      else say('print-shop-09', [[AG,'Not here. Not yet.']]); }); }));
pshop(4, 3.4, 1.5, 'Look at the tall stack', () => say('print-shop-10', [
  ['The tall stack','Malleus Maleficarum. The sixth printing, or the seventh. The printer has lost count.'],
  [AG,'The same press. The same customers. One book names the witch and the other names the Jew, and both end with someone\'s goods in a friar\'s cellar.'],
  [PRN,'I print, soldier. I do not read.'],
  [AG,'Then you are the most powerful man in Cologne, and you do not know it.']],
  () => { if(lore('Statecraft','The Press Prints Anything','The Malleus and Pfefferkorn\'s pamphlet come off the same press as Brant\'s satire. A book spreads because it can be printed, whatever it says.',30)) toast('Journal: The Press Prints Anything', 2400); }));
pshop(-5.6, -.6, 2, 'Look at the sheets on the wall', () => say('print-shop-11', [
  ['The single sheets','Four prints, a few pfennigs each. In the corner of every one, the same device: a large A with a small D standing inside it.'],
  [AG,'He signs them. A craftsman, and he puts his mark on the work as a notary puts his on a deed. So that from Antwerp to Venice a man may say: that is a Dürer.'],
  [AG,'These are the windows in the cathedral. The canons have had his sheets copied in glass.']],
  () => { if(lore('Art','The Monogram','Albrecht Dürer signs every print with his AD. An artist\'s name now travels on paper, and can be owned for a few pfennigs.')) toast('Journal: The Monogram', 2000); }));
pshop(-2.2, .9, 1.8, 'Watch the press', () => say('print-shop-12', [
  ['The press','The pressman inks the forme with two leather balls, lays the damp sheet, runs the bed under the platen and hauls the bar. A groan of oak, and a page that took a day to set exists three hundred times by morning.'],
  [AG,'A wine press, turned to another vintage. Whoever first thought of it has changed more than any emperor.']]));

let nearest = null;

/* ---------- input ---------- */
