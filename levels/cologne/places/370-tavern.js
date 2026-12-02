// ---- The Ship ----
const TX = 900, sq1 = { jost:0, crispin:0, over:0, balt:0, wendel:0 };
let sebT = null, baltT = null;
mkPlace('tavern', { bounds:[TX-6.4,TX+6.4,-4.4,4.4], zoom:8.5, music:'town', label:'The Ship · Fish Market', title:'The Ship', sub:'A tavern on the Fish Market, the night before the muster' });
build(places.tavern, pl => {
  root.add(new THREE.HemisphereLight(0x8a8676, 0x2a2018, .2));
  floor(tileMat('#74563a','#664b31',14,2), TX, 0, 14, 10);
  box(15,4.4,1,M.plaster,TX,2.2,-5.5); box(1,4.4,12,M.plaster,TX-7.5,2.2,0);
  pl.hide.push(box(1,4.4,12,M.plaster,TX+7.5,2.2,0), box(15,4.4,1,M.plaster,TX,2.2,5.5), box(15,.4,12,M.wood,TX,4.6,0));
  if(window.MODEL_TAVDOOR){ const dr = new THREE.Mesh(unpackModel(MODEL_TAVDOOR, 1, 1.6, 0), new THREE.MeshLambertMaterial({vertexColors:true, emissive:0x1c120a})); dr.scale.setScalar(2.45); dr.rotation.y = -Math.PI/2; dr.position.set(TX+6.9,0,1); root.add(dr); pl.hide.push(dr, box(.12,2.6,.16,L(0x2a1b0e),TX+6.92,1.3,.3,root,false), box(.12,2.6,.16,L(0x2a1b0e),TX+6.92,1.3,1.7,root,false), box(.12,.16,1.56,L(0x2a1b0e),TX+6.92,2.6,1,root,false)); }
  else pl.hide.push(box(.3,2.3,1.2,M.wood,TX+6.9,1.15,1,root,false));
  for(const z of [-2.5,2.5]) pl.hide.push(box(14,.3,.3,M.dark,TX,4.25,z,root,false));
  const mdl = (S, gain) => { const m = new THREE.Mesh(unpackModel(S, 1, gain || 1.5, 0), new THREE.MeshLambertMaterial({vertexColors:true})); m.castShadow = m.receiveShadow = true; root.add(m); return m; };
  // wainscot: dark boards to shoulder height, the old plaster above
  { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#3a2717'; g.fillRect(0,0,256,256);
    for(let i=0;i<8;i++){ g.fillStyle = ['#3f2a19','#35230f','#412c1a','#392614'][i%4]; g.fillRect(i*32+1,0,30,256); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(i*32,0); g.lineTo(i*32,256); g.stroke(); g.strokeStyle = 'rgba(255,220,170,.05)'; for(let k=0;k<5;k++){ const x = i*32+4+Math.random()*24; g.beginPath(); g.moveTo(x,0); g.bezierCurveTo(x+3,80,x-3,170,x+1,256); g.stroke(); } }
    g.fillStyle = '#2a1b0e'; g.fillRect(0,0,256,14); g.fillRect(0,236,256,20);
    const wt = len => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(len/2.6,1); return new THREE.MeshLambertMaterial({map:t}); };
    box(14,2,.08,wt(14),TX,1,-4.96); box(.08,2,10,wt(10),TX-6.96,1,0); box(14,.1,.16,L(0x2a1b0e),TX,2.04,-4.94,root,false); box(.16,.1,10,L(0x2a1b0e),TX-6.94,2.04,0,root,false);
    pl.hide.push(box(14,2,.08,wt(14),TX,1,4.96), box(.08,2,10,wt(10),TX+6.96,1,0)); }
  if(window.MODEL_TAVFIRE){ const fp = mdl(MODEL_TAVFIRE, 1.5); fp.scale.setScalar(2.6); fp.rotation.y = Math.PI/2; fp.position.set(TX-6.52,0,0); collide(TX-7,-1.6,TX-5.5,1.6);
    paintFire(pl, TX-6.2, .2, 0, .78); for(const dz of [-.4,.05,.45]) cyl(.08,.08,.85,M.wood,TX-6.2,.26,dz,root,6).rotation.x = Math.PI/2 + dz*.3;
    fire(TX-5.9,.1,0,48,0xffdcb4,.8); fires[fires.length-1].f.visible = false;
    // a plain wrought-iron fender
    const fx = TX-5.72, ir = L(0x24201c); box(.04,.04,1.8,ir,fx,.5,0,root,false); box(.04,.04,1.8,ir,fx,.1,0,root,false); for(let i=-5;i<=5;i++) box(.025,.4,.025,ir,fx,.3,i*.16,root,false);
    for(const sz of [-.9,.9]){ cyl(.04,.05,.62,ir,fx,.31,sz,root,6); const b = new THREE.Mesh(new THREE.SphereGeometry(.065,8,6), ir); b.position.set(fx,.66,sz); root.add(b); box(.3,.04,.04,ir,fx-.14,.02,sz,root,false); }
  } else {
  box(.9,2.4,3,M.stone,TX-6.6,1.2,0); box(.5,1.3,1.6,glow(0x000000),TX-6.3,.65,0,root,false); box(1.3,.25,3.4,M.stone,TX-6.5,2.5,0); collide(TX-7,-1.6,TX-6,1.6); fire(TX-5.9,.1,0,55,0xffd0a0,.8);
  }
  // bar, kegs, stair
  box(5,1.1,.7,M.wood,TX+.5,.55,-3.3); box(5.1,.07,.82,L(0x4a3622),TX+.5,1.13,-3.3,root,false); collide(TX-2,-3.7,TX+3,-2.95);
  for(const sx of [-1.25,-.3]){ const g = new THREE.Group(); cyl(.23,.2,.07,L(0x5c452e),0,.72,0,g,10); for(let k=0;k<3;k++){ const a = k*2.094 + sx, lg = cyl(.03,.035,.74,L(0x4a3622),Math.cos(a)*.15,.36,Math.sin(a)*.15,g,5); lg.rotation.z = -Math.cos(a)*.16; lg.rotation.x = Math.sin(a)*.16; } const rg = new THREE.Mesh(new THREE.TorusGeometry(.16,.014,4,12), L(0x4a3622)); rg.rotation.x = Math.PI/2; rg.position.y = .26; g.add(rg); g.position.set(TX+sx,0,-2.55); root.add(g); collide(TX+sx-.16,-2.71,TX+sx+.16,-2.39); }
  // split logs stacked beside the hearth
  { const bark = [L(0x4f3a26), L(0x5e4630), L(0x46331f)], cut = L(0xb89a68); let n = 0;
    for(const [cnt, y] of [[5,.1],[4,.27],[3,.44],[2,.61]]) for(let i=0;i<cnt;i++){ const z = -2.22 + (i - (cnt-1)/2)*.2 + (n%2 ? .012 : -.01), len = .66 + (n*37%9)*.012, lg = cyl(.095,.095,len,bark[n%3],TX-6.56,y,z,root,7); lg.rotation.z = Math.PI/2; lg.rotation.x = n*.7; const e = cyl(.08,.08,.012,cut,TX-6.56+len/2+.004,y,z,root,7); e.rotation.z = Math.PI/2; n++; }
    collide(TX-6.95,-2.8,TX-6.15,-1.65); }
  // casks stacked in the far corner
  { const prof = [[.34,0],[.4,.12],[.45,.36],[.47,.52],[.45,.7],[.4,.93],[.34,1.05]].map(a => new THREE.Vector2(a[0],a[1])), kg = new THREE.LatheGeometry(prof, 14), km = L(0x6a4a2c), hoop = L(0x24201c), lid = L(0x54391f);
    const cask = (x, z, y=0, sc=1) => { const g = new THREE.Group(); const b = new THREE.Mesh(kg, km); b.castShadow = b.receiveShadow = true; g.add(b); for(const [hy, hr] of [[.1,.4],[.34,.455],[.71,.455],[.95,.4]]){ const h = new THREE.Mesh(new THREE.TorusGeometry(hr,.016,5,18), hoop); h.rotation.x = Math.PI/2; h.position.y = hy; g.add(h); } cyl(.34,.34,.03,lid,0,1.04,0,g,14); g.position.set(TX+x,y,z); g.scale.setScalar(sc); root.add(g); };
    cask(-6.1,-4.35); cask(-5.1,-4.38); cask(-6.12,-3.35); cask(-5.6,-4.3,1.06,.86); collide(TX-6.6,-4.9,TX-4.6,-3.9); collide(TX-6.6,-3.9,TX-5.62,-2.85); }
  // the back-bar behind Mother Griet
  if(window.MODEL_TAVBAR){ const bb = mdl(MODEL_TAVBAR, 1.6); bb.scale.setScalar(2.7); bb.position.set(TX+1,0,-4.66); collide(TX-.2,-5,TX+2.2,-4.22); }
  // a winding stair in the corner, climbing half a turn round a newel and into the wall
  { const px = TX+5.5, pz = -3.6, R = 1.3, N = 10, RISE = .22, sm = [L(0x6b5238), L(0x5c452e)];
    for(let i=1;i<=N;i++){ const w = new THREE.Mesh(new THREE.CylinderGeometry(R,R,i*RISE,5,1,false,-Math.PI/2 + (i-1)*Math.PI/N, Math.PI/N), sm[i%2]); w.position.set(px,i*RISE/2,pz); w.castShadow = w.receiveShadow = true; root.add(w);
      const a = Math.PI - (i-.5)*Math.PI/N; cyl(.025,.025,.9,M.dark,px+Math.cos(a)*(R-.06),i*RISE+.45,pz+Math.sin(a)*(R-.06),root,5); }
    cyl(.18,.18,4.4,L(0x4a3622),px,2.2,pz,root,10); collide(px-.16,pz-.16,px+.16,pz+.16);
    box(1.32,N*RISE,1.4,sm[0],px+.84,N*RISE/2,-4.3); box(.06,.9,1.3,M.dark,px+.2,N*RISE+.45,-4.3,root,false);
    box(.96,1.9,.07,L(0x050403),px+.84,N*RISE+.95,-4.955,root,false); box(1.16,.12,.1,L(0x2a1b0e),px+.84,N*RISE+1.96,-4.94,root,false); for(const dx of [-.54,.54]) box(.1,1.9,.1,L(0x2a1b0e),px+.84+dx,N*RISE+.95,-4.94,root,false);
    pl.heightAt = (x, z) => { const dx = x-px, dz = z-pz, r = Math.hypot(dx,dz); if(dz >= 0 && r <= R){ const a = Math.atan2(dz,dx); return Math.min(N, Math.floor((Math.PI-a)/Math.PI*N)+1)*RISE; } if(dz < 0 && dx > .18 && dx < 1.55) return N*RISE; return 0; }; }
  // tables
  const table = (x,z,candle) => { cyl(.75,.75,.08,M.wood,TX+x,.85,z,root,10); cyl(.1,.14,.85,M.wood,TX+x,.42,z,root,6); collide(TX+x-.6,z-.6,TX+x+.6,z+.6);
    if(candle){ cyl(.03,.03,.24,M.linen,TX+x,1.01,z,root,5); fire(TX+x,1.08,z,13,0xffdcb0,.26); } };
  table(-3.6,-2.6,true); table(-3.4,2.7,false); table(.2,.6,true); table(3.8,2.9,false); table(.6,3.6,false);
  const seat = (x,z,ry,robe,hat,hatR,tall) => { const g = robed({robe, hat, hatR:hatR||.3, tall:tall||.9}); g.position.set(TX+x,-.18,z); g.rotation.y = ry; return g; };
  seat(-4.5,-2.6,1.5,L(0x4a4034),M.dark,.24);            // Wendel
  seat(-4.3,2.7,1.5,L(0x6a3a2a),M.cloth,.3);             // Jost
  box(.07,.07,.07,M.linen,TX-3.3,.93,2.6,root,false); box(.07,.07,.07,M.linen,TX-3.5,.93,2.85,root,false);
  sebT = seat(1.1,.6,-1.5,M.cloth,M.red,.3,.98);
  seat(4.7,2.9,-1.5,L(0x2c3550),L(0x2c3550),.2,.92);     // Crispin
  pl.over = seat(.6,4.4,Math.PI,L(0x3a2a3a),M.dark,.36,.95);       // Overstolz
  baltT = robed({robe:L(0x5a5a3a), hat:M.dark, hatR:.42, tall:1}); baltT.position.set(TX-5,0,2.2); baltT.rotation.y = 1.2;
  const gr = robed({robe:M.linen, tall:.95}); gr.position.set(TX+1,0,-3.97);
});
door('town', tavernDoor.x, tavernDoor.z, 'Enter The Ship', 'tavern', TX+5, 1, -Math.PI/2, null, 2.7);
door('tavern', TX+6, 1, 'Step out into the Fish Market', 'town', -32, 54.6, Math.PI/2, null, 2.5);
const tv = (x, z, label, act, on) => interactables.push({ place:'tavern', pos:new THREE.Vector3(TX+x,0,z), r:1.7, on, label:() => label, act });
tv(1.1, .6, 'Speak with the student', () => say('tavern-01', [
  ['A student','You are reading at a tavern table. So you are either a spy or a scholar, and spies drink more.'],
  [AG,'Law. Until yesterday. Tomorrow I belong to the Emperor.'],
  ['The student','Theology. Until my purse gave out. Sebastian von Staupitz. My uncle is an Augustinian of some standing, which is why I am here and not at home.'],
  [AG,'Heinrich Cornelius Agrippa. They sign recruits in pairs, I am told.'],
  ['Sebastian','Then God has a sense of economy. A lawyer and a theologian. Between us we can condemn a man and absolve him in the same breath.']
], () => { metSeb = true; sebT.visible = false; seb.g.visible = true; seb.away = true; refreshQuest(); toast('Sebastian von Staupitz will stand with you', 3000); }), () => !metSeb);
tv(1, -2.4, 'Speak with Mother Griet', () => say('tavern-02', [['Mother Griet', pageCount() < 10
  ? 'Wendel\'s book? He bought it unbound and the wind off the Rhine took the sheets. One went up the crane, I saw that. The sexton pocketed one for the cathedral. The Abbot\'s boy carried one home. The rest is in this room, in the hands of fools who will want something for it.'
  : 'All ten? Then take them to someone who reads. Not Wendel.']], null, pageCount() < 10 ? { src:'mothergriet-1.mp3', cues:[0] } : { src:'mothergriet-2.mp3', cues:[0] }));
tv(-4.5, -2.6, 'Speak with Magister Wendel', () => { if(sq1.wendel) return say('tavern-03', [['Magister Wendel','I have four hundred volumes, young man. I intend to open one at Michaelmas.']]);
  say('tavern-04', [['Magister Wendel','A new book from Basel, they said, so naturally I bought it. Unbound. Then the door opened and the Rhine wind had nine parts of it.'],
       [AG,'You did not go after them?'],
       ['Magister Wendel','Go after them? I had not read the one that stayed. Here. Keep it, and any other you find. A book is a thing to own, not a thing to chase.']],
    () => { sq1.wendel = 1; addPage(0); }); });
tv(-4.3, 2.7, 'Speak with Jost the gambler', () => {
  if(sq1.jost === 0) say('tavern-05', [['Jost','Eleven throws. Eleven. A Frisian with a patch took my wages and my boots and left me his dice out of pity. Look at them. Tell me that is luck.']], () => sq1.jost = 1);
  else if(sq1.jost === 1) say('tavern-06', [['Jost','The dice are on the table, lawyer. Look for yourself.']]);
  else if(sq1.jost === 2) say('tavern-07', [[AG,'One face shaved, and lead under the six. You were robbed, and by a craftsman.'],
       ['Jost','Ha! Then I am not a fool. Only a victim. That is much better. Here: he wrapped them in this. It is no use to me, I cannot read.']], () => { sq1.jost = 3; addPage(1); gainXp(30); });
  else say('tavern-08', [['Jost','I shall win it back tomorrow. I have a feeling.']]); });
tv(-3.2, 2.2, 'Examine the dice', () => say('tavern-09', [['The dice','Bone, well made. One rolls a little long. Under the thumbnail one face is flatter than its opposite, and it is heavier on the six than it should be.']], () => sq1.jost = 2), () => sq1.jost === 1);
tv(4.7, 2.9, 'Speak with Meister Crispin', () => {
  if(sq1.crispin) return say('tavern-10', [['Meister Crispin','Thirty-four. I have told three clients it is my own discovery.']]);
  say('tavern-11', [['Meister Crispin','Crispin, astrologer. A client wants a talisman of Jupiter and I have the square by heart, all but the sum. Each row adds to the same figure. Which?']], () => {
    if(!hasLore('The Table of Jupiter')) return say('tavern-12', [[AG,'I would be guessing, and you would sell my guess. Give me a night. I think I know where such a table is cut.']]);
    ask('Meister Crispin','What does every row of Jupiter\'s table add to?', ['Twenty-eight','Thirty-four','Forty'], a => a !== 1
      ? say('tavern-13', [['Meister Crispin','No, no. That I would have remembered.']])
      : say('tavern-14', [['Meister Crispin','Thirty-four! Rows, columns, corners. You have seen one. Take this for your trouble; it came wrapped round my ephemeris and it is rude about my profession.']], () => { sq1.crispin = 1; addPage(2); gainXp(30); earn(6, 'Crispin\'s fee for the square'); })); }); });
tv(.6, 4.4, 'Look at the empty bench', () => toast('Herr Overstolz has gone home. His cup is still half full.', 2800), () => wolf.q);
tv(.6, 4.4, 'Speak with Herr Overstolz', () => {
  if(sq1.over) return say('tavern-15', [['Herr Overstolz','Peace. At nine in the hundred. I am a reasonable man.']], null);
  say('tavern-16', [['Herr Overstolz','You are the lawyer. A debtor of mine sends this in place of payment. Three letters: P, B, Z. Is it an insult? I should like to know before I take his house.']], () => {
    const OV = 'overstolz.mp3';
    if(!hasLore('The Abbot\'s Cipher')) return say('tavern-17', [[AG,'A cipher. I know a man who makes them, and he lodges on the cathedral square. Let me ask how his are read.']], null, { src:OV, cues:[11.75, 19.9] });
    playClip(OV, [[20, 23.7],[25.2, 35.45]]);
    ask('Herr Overstolz','P · B · Z. What does my debtor say?', ['PAX. He sues for peace and asks for terms.','PBZ. It is only his initials.','REX. He appeals over your head to the king.'], a => a !== 0
      ? say('tavern-18', [['Herr Overstolz','That does not sound like him. Think again.']], null, { src:OV, cues:[35.6, 38.5] })
      : say('tavern-19', [[AG,'The Abbot\'s method. The first letter stands, the second has stepped one forward, the third two. Walk them back: PAX.'],
             ['Herr Overstolz','Peace. Hm. Cheaper than a lawsuit. This was folded in with it; I have no use for verses.']], () => { sq1.over = 1; addPage(3); gainXp(30); earn(18, 'Overstolz pays for his peace'); }, { src:OV, cues:[38.7, 49.4, 56.5] })); }); }, () => !wolf.q);
tv(-5, 2.2, 'Speak with Doktor Balthasar', () => {
  if(!hasLore('The Ledger of the Condemned')) return say('tavern-20', [['Doktor Balthasar','Balthasar, physician. One salve, nine ailments. Trade has been excellent since the herb-woman was taken up. A public service, that. Someone had to say what she was.']]);
  say('tavern-21', [[AG,'I have read a ledger tonight, Doctor. A third to the court, a third to the treasury, a third to the one who names her. Margarethe had a garden and a house on it. Who named her?'],
       ['Doktor Balthasar','You cannot prove a word.'],
       [AG,'I am a lawyer. Proving words is the whole of the trade. Shall we begin with yours?'],
       ['Doktor Balthasar','I spoke to Brother Konrad, as any Christian might. At the notary\'s table by the Preachers\' gate, with my name kept out of it. He was most civil. He asked whether she had property.'],
       ['Mother Griet','He is gone out the back, and left his bag.'],
       ['Mother Griet','A leaf of your book in it. And a key with a unicorn on the bow. That is the apothecary\'s still-room, where the herb-woman worked: down the alley beside the Abbot\'s lodging. He had no right to it.']],
    () => { sq1.balt = 1; player.key = true; setTimeout(() => toast('Taken: the Unicorn key', 2600), 3200); baltT.visible = false; addPage(4); player.hp = player.maxHp; gainXp(50); lore('Statecraft','Who Named Her','Doktor Balthasar, a quack with a rival, denounced Margarethe and stood to take a third of what she owned.',0); });
}, () => !sq1.balt);

