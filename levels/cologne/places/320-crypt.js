mkPlace('crypt', { bounds:[KX-6.4,KX+6.4,-8.4,8.3], zoom:9.5, label:'Beneath the Churchyard', title:'The Sealed Crypt', sub:'Beneath the dead elm' });
build(places.crypt, pl => {
  root.add(new THREE.HemisphereLight(0x6a7684, 0x1c1610, .14));
  floor(tileMat('#77716a','#69635c',5,6), KX, 0, 14, 18);
  box(16,5,1,M.stone,KX,2.5,-9.5); box(1,5,20,M.stone,KX-7.5,2.5,0);
  pl.hide.push(box(1,5,20,M.stone,KX+7.5,2.5,0), box(16,5,1,M.stone,KX,2.5,9.5), box(16,.5,20,M.dark,KX,5.25,0));
  for(let i=0;i<4;i++) box(2.4,.3*(i+1),.6,M.stone,KX,.15*(i+1),7+i*.6);
  for(const sx of [-3.4,3.4]) for(const z of [-3.5,3.2]){ box(.9,1.6,.9,M.stone,KX+sx,.8,z); pl.hide.push(box(.9,3.4,.9,M.stone,KX+sx,3.3,z)); collide(KX+sx-.5,z-.5,KX+sx+.5,z+.5); }
  for(const z of [-5.5,-1.2,3.1]){ box(1.3,.8,2.7,M.stone,KX-5.8,.4,z); box(1.5,.18,2.9,M.stone,KX-5.8,.9,z); collide(KX-6.5,z-1.4,KX-5.1,z+1.4); }
  box(5,.14,.5,M.stone,KX-3.6,1.5,-8.8); for(let i=0;i<6;i++){ const sk = new THREE.Mesh(new THREE.SphereGeometry(.17,8,6), M.linen); sk.position.set(KX-5.6+i*.8,1.75,-8.8); sk.castShadow = true; root.add(sk); }
  // the table of Jupiter, cut into the north wall
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'); g.fillStyle = '#0b1016'; g.fillRect(0,0,256,256);
  g.strokeStyle = '#bfe2ff'; g.fillStyle = '#d6efff'; g.lineWidth = 3; g.font = 'bold 34px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  [4,14,15,1,9,7,6,12,5,11,10,8,16,2,3,13].forEach((n,i) => { const x = 8+(i%4)*60, y = 8+Math.floor(i/4)*60; g.strokeRect(x,y,60,60); g.fillText(n,x+30,y+32); });
  const sqm = new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)})); sqm.position.set(KX+2.2,2.4,-8.97); root.add(sqm);
  const cold = new THREE.PointLight(0x8fc4ff, 7, 0, 2); cold.position.set(KX+2.2,2.4,-7.9); root.add(cold);
  // lectern and ledger
  box(.5,1.1,.5,M.wood,KX+5,.55,-2); const top = box(.9,.08,.7,M.wood,KX+5,1.18,-2); top.rotation.z = .3; const bk = box(.6,.07,.5,M.linen,KX+4.98,1.26,-2); bk.rotation.z = .3; collide(KX+4.6,-2.4,KX+5.4,-1.6);
  cyl(.04,.04,.3,M.linen,KX+5.3,1.45,-2.5,root,5); fire(KX+5.3,1.5,-2.5,13,0xffdcb0,.3);
  // iron-bound chest
  box(1.5,.7,.9,M.wood,KX-1.6,.35,-8.2); box(1.56,.12,.96,M.iron,KX-1.6,.74,-8.2); box(.1,.74,.94,M.iron,KX-2.1,.37,-8.2); box(.1,.74,.94,M.iron,KX-1.1,.37,-8.2); collide(KX-2.4,-8.8,KX-.8,-7.7);
  doorMark(KX+5,2.3,-2); doorMark(KX-1.6,1.9,-8.2); doorMark(KX+2.2,4.1,-8.6);
});
dig.mark = door('town', dig.x, dig.z, 'Descend into the crypt', 'crypt', KX, 5.6, Math.PI, () => dig.done, 2.2); dig.mark.visible = false;
door('crypt', KX, 7.4, 'Climb back to the churchyard', 'town', dig.x-1.6, dig.z+1.8, 0, null, 2.6);
function cryptFind(){ found++; setSq(4); refreshSide();
  if(found >= 3){ sq = 5; refreshSide(); gainXp(80); setTimeout(() => toast('Side quest complete — What the Sexton Buried', 3400), 2300); } }
interactables.push({ place:'crypt', pos:new THREE.Vector3(KX+4.4,0,-2), r:2, label:() => 'Read the ledger on the lectern', act(){ say([
  ['The ledger','A Dominican account book in a clerk\'s careful hand. Down the left margin, the names of the condemned. Beside each: a mill at Deutz. A brewhouse. A widow\'s house on the Hohe Straße. Forty morgen of vineyard.'],
  ['The ledger','A third to the court. A third to the treasury. A third to the one who named her.'],
  [AG,'Not one name in this book is poor. Not one has a husband living. This is not a hunt for witches. It is a conveyance of title.']
], () => { if(lore('Statecraft','The Ledger of the Condemned','Every woman burned in Cologne owned something. Her property was split three ways: court, treasury, informant. The trials pay for themselves.',40)){ toast('Journal: The Ledger of the Condemned', 2200); cryptFind(); } }, { src:'v-crypt.mp3', cues:[0, 16.28, 21.74, 31.5] }); }});
interactables.push({ place:'crypt', pos:new THREE.Vector3(KX-1.6,0,-7.2), r:2, label:() => 'Open the iron-bound chest', act(){ say([
  ['The chest','Wrapped in oilcloth: the Pimander of Hermes in Ficino\'s Latin. Reuchlin\'s De Verbo Mirifico. A Picatrix, copied by a hand that shook. And unsigned sheets of cipher you know at once — the Abbot\'s own Steganographia.'],
  [AG,'They did not burn these. They kept them. They read them.'],
  [AG,'The natural world, the celestial, the divine. Three worlds, and no one has yet set them in one order. Three books would do it.']
], () => { if(lore('Arcana','The Forbidden Shelf','Hermes, Reuchlin, the Picatrix, Trithemius — confiscated by the Inquisition and studied in secret. The seed of three books of occult philosophy.',40)){ toast('Journal: The Forbidden Shelf', 2200); cryptFind(); } }, { src:'v-crypt.mp3', cues:[31.61, 47.67, 52.18, 62.4] }); }});
interactables.push({ place:'crypt', pos:new THREE.Vector3(KX+2.2,0,-7.4), r:2, label:() => 'Study the carved table', act(){ say([
  ['The carved table','4 · 14 · 15 · 1\n9 · 7 · 6 · 12\n5 · 11 · 10 · 8\n16 · 2 · 3 · 13'],
  [AG,'Every row, every column, both diagonals: thirty-four. The Table of Jupiter.'],
  [AG,'Number is not a description of the world. It is the frame the world hangs on.']
], () => { if(lore('Arcana','The Table of Jupiter','A four-by-four square in which every line sums to 34. Planetary tables like this one bind number to the heavens.',30)){
    if(player.maxMp){ player.maxMp += 25; player.mp = player.maxMp; toast('Learned: Table of Jupiter — your will deepens', 2600); } else { player.jupiter = true; toast('Journal: The Table of Jupiter', 2200); }
    cryptFind(); } }, { src:'v-crypt.mp3', cues:[62.5, 65.88, 73.4] }); }});

/* ================= Dürer's plates: toggle the glass, show the print ================= */
const PRINT = {}; let showPrints = false;
const PLATE = { horsemen:'Albrecht Dürer — The Four Horsemen, from the Apocalypse. Woodcut, 1498.', adam:'Albrecht Dürer — Adam and Eve. Engraving, 1504.',
  michael:'Albrecht Dürer — St Michael Fighting the Dragon, from the Apocalypse. Woodcut, 1498.', eustace:'Albrecht Dürer — St Eustace. Engraving, c. 1501.' };
function printGlass(key){
  const W = 512, H = 1024, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const arch = () => { g.beginPath(); g.moveTo(8,H); g.lineTo(8,H*.3); g.quadraticCurveTo(20,H*.07,W/2,6); g.quadraticCurveTo(W-20,H*.07,W-8,H*.3); g.lineTo(W-8,H); g.closePath(); };
  const paint = img => {
    g.save(); arch(); g.clip(); g.fillStyle = '#857a58'; g.fillRect(0,0,W,H);
    g.strokeStyle = LEAD; g.lineWidth = 3; for(let i=-1100;i<1100;i+=56){ g.beginPath(); g.moveTo(i,0); g.lineTo(i+1024,1024); g.stroke(); g.beginPath(); g.moveTo(i+1024,0); g.lineTo(i,1024); g.stroke(); }
    if(img){ const w = W-44, h = w*img.height/img.width, y = H-h-26; g.fillStyle = LEAD; g.fillRect(14,y-8,w+16,h+16); g.drawImage(img,22,y,w,h); g.fillStyle = 'rgba(10,7,5,.46)'; g.fillRect(22,y,w,h); }
    g.restore(); g.lineWidth = 18; g.strokeStyle = LEAD; arch(); g.stroke(); tx.needsUpdate = true;
  };
  paint(null);
  if(window.DURER && DURER[key]){ const img = new Image(); img.onload = () => paint(img); img.src = DURER[key]; }
  return tx;
}
for(const k in PANES) PRINT[k] = printGlass(k);
function toggleGlass(){
  showPrints = !showPrints;
  for(const k in PANES){ PANES[k].material.map = showPrints ? PRINT[k] : GLASS[k]; PANES[k].material.needsUpdate = true; }
  toast(showPrints ? 'The windows as Dürer cut them' : 'The windows in painted glass', 1800);
}
const PLATES = { vladletter:['vlad-letter.jpg','A receipt in the name of Ladislaus Dragwlya, voivode of Wallachia. 1475.'], dracole:['dracole.jpg','Dracole Wayda. Title page of the Strasbourg pamphlet, 1500: the voivode at table among the impaled.'], vladface:['vlad-portrait.jpg','The portrait behind the case.'], wolfnotes:['emeis-wolf.jpg','The preacher\'s heads for a Lenten sermon at Strasbourg: seven causes why wolves do harm, and eat children and people.'], emeis:['emeis.jpg','Geiler von Kaysersberg — Die Emeis. A page of the index. Strasbourg, 1517.'], spiegel:['spiegel.jpg','Johannes Pfefferkorn — Der Judenspiegel. Title woodcut, dated 1507 in the block.'],
  shipcut:['shipcut.jpg','The Ship of Fools — the fools put to sea. Woodcut after the Basel cuts of 1494.'],
  narr:['narragonien.jpg','Dat nye schip van Narragonien — Brant\'s Ship of Fools in Low German. Title page, Rostock, Ludwig Dietz, 1519.'] };
function showPlate(key){ let src, cap; if(PLATES[key]) [src, cap] = PLATES[key]; else if(window.DURER && DURER[key]){ src = DURER[key]; cap = PLATE[key]; } else return;
  $('plateImg').src = media(src); $('plateCap').textContent = cap; $('plate').style.display = 'block'; }
const picTex = src => { const t = new THREE.Texture(); t.colorSpace = THREE.SRGBColorSpace; const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; }; im.src = src; return t; };
// painted cut-outs: a model's face rendered flat with its own outline, hung as a card; a few darker slices behind give it an edge
function cardTex(u){ const c = cardTex.c = cardTex.c || {}; if(!c[u]){ const t = c[u] = new THREE.TextureLoader().load(u); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; } return c[u]; }
function cardPut(c, g, par, oy, t, flip){ const w = c.w*g, h = c.h*g, tx = cardTex(c.u), geo = new THREE.PlaneGeometry(w,h); for(let i=0;i<5;i++){ const edge = i === 0 || i === 4, back = i === 0, m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({map:tx, alphaTest:.5, side:edge ? (back && !flip ? THREE.BackSide : THREE.FrontSide) : THREE.DoubleSide, color:edge ? 0xffffff : 0x3c3228})); m.position.set((c.x + c.w/2)*g, -(c.y + c.h/2)*g + oy, (i/2 - 1)*t); if(back && flip) m.rotation.y = Math.PI; par.add(m); } }
function picSheet(src, w, h, parent){ const m = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshLambertMaterial({map:picTex(src), side:THREE.DoubleSide})); parent.add(m); return m; }
