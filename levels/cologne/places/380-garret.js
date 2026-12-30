// ---- the garret: his study ----
const SX = 1200; let shelfBook = null, benchPam = null;
mkPlace('study', { bounds:[SX-3.4,SX+3.4,-2.9,2.9], zoom:6.5, music:'lodging', label:'Your Garret · above The Ship', title:'The Garret', sub:'A room, a table, a shelf. It will fill.' });
build(places.study, pl => {
  root.add(new THREE.HemisphereLight(0x8a8676, 0x2a2018, .2));
  floor(tileMat('#74563a','#664b31',8,2), SX, 0, 8, 7);
  box(9,3.6,1,M.plaster,SX,1.8,-4); box(1,3.6,8,M.plaster,SX-4.5,1.8,0);
  pl.hide.push(box(1,3.6,8,M.plaster,SX+4.5,1.8,0), box(9,3.6,1,M.plaster,SX,1.8,4), box(9,.4,8,M.wood,SX,3.8,0));
  box(2.6,2.6,.5,M.wood,SX-1.6,1.3,-3.3); for(let r=0;r<3;r++) box(2.4,.06,.44,M.dark,SX-1.6,.5+r*.8,-3.28,root,false); collide(SX-3,-3.6,SX-.2,-3);
  shelfBook = box(.16,.5,.32,M.red,SX-2.4,1.59,-3.1,root,false); shelfBook.visible = false;
  benchPam = picSheet('spiegel.jpg', .34, .46, root); benchPam.rotation.x = -Math.PI/2; benchPam.rotation.z = .22; benchPam.position.set(SX+1.45,1.012,-2.55); benchPam.visible = false;
  box(2,.1,1,M.wood,SX+1.6,.95,-2.6); for(const a of [-1,1]) box(.1,.95,.9,M.wood,SX+1.6+a*.9,.47,-2.6); collide(SX+.6,-3.2,SX+2.6,-2.1);
  cyl(.03,.03,.26,M.linen,SX+2.2,1.13,-2.7,root,5); fire(SX+2.2,1.2,-2.7,20,0xffdcb0,.28);
  box(1.1,.45,2.2,M.wood,SX-3.3,.22,1.4); box(1,.14,2,M.linen,SX-3.3,.52,1.4); collide(SX-3.9,.3,SX-2.7,2.5);
  box(.1,.9,.7,glow(0x3c5066),SX-3.96,2,-1,root,false);
});
door('tavern', TX+6.34, -4.3, 'Go through to your garret', 'study', SX+2.4, 1.6, Math.PI, () => (player.hy || 0) > 1.9, 3.95);
door('study', SX+3, 2.3, 'Go down to the taproom', 'tavern', TX+6.34, -4.1, 0, null, 2.4);
interactables.push({ place:'study', pos:new THREE.Vector3(SX-1.6,0,-2.3), r:1.7, label:() => 'Look over your shelf', act(){ say('garret-01', [['The shelf', bookDone
  ? 'One book, bound in red: The Ship of Fools. There is room for a great many more.' : 'Bare boards. A scholar is measured by his shelf, and yours has nothing on it yet.', bookDone ? 'narrenschiff' : null]], () => { if(bookDone) takeInHand('narrenschiff'); }); } });
interactables.push({ place:'study', pos:new THREE.Vector3(SX+1.6,0,-1.6), r:1.6, on:() => jq !== 1, label:() => 'Stand at the workbench', act(){ say('garret-02', [['The workbench','A table, a candle, and nothing else. In time: a furnace, glass, and the lesser work.']]); } });
interactables.push({ place:'study', pos:new THREE.Vector3(SX-2.4,0,1.4), r:1.7, label:() => 'Rest', act(){ player.hp = player.maxHp; player.mp = player.maxMp; toast('You sleep an hour. It is still dark over the Rhine.', 2200); } });

