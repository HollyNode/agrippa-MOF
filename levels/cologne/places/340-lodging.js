mkPlace('lodging', { bounds:[LX-5.5,LX+5.5,-4.5,4.5], zoom:8.5, label:'The Scholar\'s Lodging', title:'The Abbot\'s Lodging', sub:'Rooms kept for Johannes Trithemius, late of Sponheim' });
build(places.lodging, pl => {
  root.add(new THREE.HemisphereLight(0x8a8676, 0x2a2018, .2));
  floor(tileMat('#7a5a3a','#6c4f33',12,2), LX, 0, 12, 10);
  box(13,4.8,1,M.plaster,LX,2.4,-5.5); box(1,4.8,12,M.plaster,LX-6.5,2.4,0);
  for(const x of [-6,-2,2,6]) box(.25,4.8,.2,M.dark,LX+x*.98,2.4,-4.95,root,false);
  pl.hide.push(box(1,4.8,12,M.plaster,LX+6.5,2.4,0), box(13,4.8,1,M.plaster,LX,2.4,5.5), box(13,.4,12,M.wood,LX,5,0), box(.3,2.3,1.2,M.wood,LX+5.9,1.15,0,root,false));
  for(const z of [-3,0,3]) pl.hide.push(box(12,.3,.3,M.dark,LX,4.65,z,root,false));
  // hearth
  box(.9,2.4,3,M.stone,LX-5.6,1.2,0); box(.5,1.3,1.6,glow(0x000000),LX-5.3,.65,0,root,false); box(1.3,.25,3.4,M.stone,LX-5.5,2.5,0); collide(LX-6,-1.6,LX-5,1.6);
  fire(LX-4.9,.1,0,55,0xffd0a0,.8);
  // shelves and books
  let s = 21; const rnd = () => (s = (s*16807)%2147483647)/2147483647; const spines = [M.red, M.blue, M.cloth, M.linen, M.dark, M.monk, L(0x4a5a34)];
  for(const sx of [-3.4,-.4,2.6]){ box(2.7,3.4,.55,M.wood,LX+sx,1.7,-4.7);
    for(let r=0;r<4;r++){ let x = -1.2; while(x < 1.15){ const w = .09+rnd()*.1, h = .42+rnd()*.24; box(w,h,.3,spines[Math.floor(rnd()*spines.length)],LX+sx+x+w/2,.32+r*.8+h/2,-4.42,root,false); x += w+.015; if(rnd()<.08) x += .2; } } }
  collide(LX-4.8,-5,LX+4,-4.3);
  // writing desk
  box(2.4,.1,1.2,M.wood,LX+1.2,1,1.6); for(const a of [-1,1]) for(const b of [-1,1]) box(.1,1,.1,M.wood,LX+1.2+a*1.1,.5,1.6+b*.5); collide(LX,1,LX+2.4,2.2);
  box(.5,.02,.36,M.linen,LX+1,1.07,1.6,root,false).rotation.y = .3; box(.34,.02,.24,M.linen,LX+1.7,1.07,1.8,root,false).rotation.y = -.5; cyl(.07,.09,.12,M.dark,LX+.5,1.11,1.3,root,6);
  cyl(.03,.03,.28,M.linen,LX+2.1,1.2,1.2,root,5); fire(LX+2.1,1.3,1.2,16,0xffdcb0,.28);
  box(.6,.08,.6,M.wood,LX+1.2,.6,2.9); box(.6,.9,.08,M.wood,LX+1.2,1.05,3.2); collide(LX+.9,2.6,LX+1.5,3.2);
  // armillary sphere
  const brass = L(0xc9a44a); cyl(.5,.6,.2,M.wood,LX-2.8,.1,2.6,root,8); cyl(.05,.05,1.3,brass,LX-2.8,.75,2.6,root,6); collide(LX-3.3,2.1,LX-2.3,3.1);
  const arm = new THREE.Group(); arm.position.set(LX-2.8,1.9,2.6); root.add(arm); spinners.push(arm);
  [[0,0],[Math.PI/2,0],[Math.PI/2,.41],[1.1,.2]].forEach((r,i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(i===3?.56:.62,.022,6,28), brass); t.rotation.set(r[0],0,r[1]); t.castShadow = true; arm.add(t); });
  arm.add(new THREE.Mesh(new THREE.SphereGeometry(.12,8,6), M.blue));
  // the alchemist's bench
  box(2.2,.1,1,M.wood,LX+4.2,.95,-3.4); for(const a of [-1,1]) box(.1,.95,.9,M.wood,LX+4.2+a*1,.47,-3.4); collide(LX+3.1,-4,LX+5.3,-2.8);
  cyl(.3,.36,.7,M.stone,LX+3.7,1.35,-3.4,root,8); const fl = new THREE.Mesh(new THREE.SphereGeometry(.2,10,8), glow(0x86e09a)); fl.position.set(LX+3.7,1.92,-3.4); root.add(fl); cyl(.05,.07,.3,M.linen,LX+3.7,2.2,-3.4,root,6);
  const gl = new THREE.PointLight(0x7ae090, 5, 0, 2); gl.position.set(LX+3.7,2.1,-3); root.add(gl);
  for(const [x,h] of [[4.4,.3],[4.7,.2],[5,.36]]) cyl(.07,.1,h,M.linen,LX+x,1+h/2,-3.3,root,6);
  // the locked cabinet
  box(1.1,2.6,.9,M.wood,LX-5.4,1.3,-3.5); for(const y of [.5,1.3,2.1]) box(.06,.1,.94,M.iron,LX-4.84,y,-3.5,root,false); cyl(.09,.09,.05,brass,LX-4.83,1.3,-3.5,root,8).rotation.z = Math.PI/2; collide(LX-6,-4,LX-4.8,-3);
  // bed
  box(1.2,.5,2.4,M.wood,LX-5.2,.25,3.5); box(1.1,.16,2.2,M.linen,LX-5.2,.58,3.5); box(1.2,1,.1,M.wood,LX-5.2,.6,4.72); collide(LX-5.9,2.3,LX-4.6,4.8);
  doorMark(LX+1,2.1,1.6); doorMark(LX-4.6,3.2,-3.5);
});
door('town', -32.6, -13.8, 'Enter the scholar\'s lodging', 'lodging', LX+4.3, 0, -Math.PI/2, null, 2.7);
door('lodging', LX+5.2, 0, 'Step out into the square', 'town', -32.2, -14.4, Math.PI/2, null, 2.5);
const look = (x, z, r, label, cat, title, lines, note, xp) => interactables.push({ place:'lodging', pos:new THREE.Vector3(x,0,z), r, label:() => label,
  act(){ say('lodging-01', lines, () => { if(lore(cat, title, note, xp)) toast('Journal: ' + title, 2000); }); } });
look(LX+1.2, .6, 1.7, 'Read the slip under the inkwell', 'Arcana', 'The Abbot\'s Cipher', [
  ['A slip of paper','M  B  I  L\n\n"Heinrich — the first letter stands as it is written. The second has stepped one place forward, the third two, the fourth three. Walk them home, and the cabinet is yours. — J.T."'],
  [AG,'His progressive cipher. Each letter one step further from the truth than the last.']],
  'Trithemius shifts each letter one place further than the one before. The slip reads M B I L. Walk each letter back to open his cabinet.', 20);
look(LX-.4, -3.6, 1.9, 'Look over the shelves', 'Letters', 'The Lost Library of Sponheim', [
  ['The shelves','Perhaps two hundred volumes: Greek, Hebrew, Chaldee. A remnant. At Sponheim the Abbot gathered two thousand, the finest library in the German lands, until his own monks turned on him and he left it all behind.'],
  [AG,'A man can lose his house for reading too much. I should take note of that.']],
  'Trithemius built a library of some two thousand volumes at Sponheim and lost it when his monks drove him out in 1506.');
look(LX-2.8, 1.7, 1.8, 'Turn the armillary sphere', 'Natural Philosophy', 'The Fixed Earth', [
  ['The armillary sphere','Brass rings for the equator, the tropics, the slanted road of the sun. The Earth sits fixed at the centre, where Ptolemy put it.'],
  [AG,'Fixed. Everyone is very sure. Yet they say a canon in Ermland, one Koppernigk, has begun to doubt it.']],
  'Ptolemy\'s cosmos in brass, the Earth at the centre. Not everyone still believes it.');
look(LX+3.9, -2.3, 1.8, 'Examine the furnace', 'Natural Philosophy', 'The Athanor', [
  ['The furnace','An athanor, the alchemist\'s slow oven, banked to hold one even heat for forty days. In the flask above it something green is deciding what to become.'],
  [AG,'He calls this the lesser work. He has never told me what the greater one is.']],
  'A slow furnace for the long digestions of alchemy. The Abbot keeps one burning.');
// the letter lock
const lock = { v:[0,0,0,0], open:false, fails:0 };
(function(){ const d = $('dials');
  lock.v.forEach((_,i) => { const c = document.createElement('div'); c.className = 'dial'; c.innerHTML = '<button aria-label="Next letter">▲</button><span>A</span><button aria-label="Previous letter">▼</button>';
    c.children[0].addEventListener('click', () => { lock.v[i] = (lock.v[i]+1)%26; c.children[1].textContent = String.fromCharCode(65+lock.v[i]); });
    c.children[2].addEventListener('click', () => { lock.v[i] = (lock.v[i]+25)%26; c.children[1].textContent = String.fromCharCode(65+lock.v[i]); });
    d.appendChild(c); });
  $('lClose').addEventListener('click', closeLock);
  $('lTry').addEventListener('click', () => {
    if(lock.v.map(n => String.fromCharCode(65+n)).join('') !== 'MAGI'){ lock.fails++; $('lMsg').textContent = lock.fails === 1
      ? 'The latch does not move. Agrippa: "The slip is the word in disguise. I must undo his steps, not repeat them: leave the first letter, pull the second back one place, the third back two, the fourth back three."'
      : 'The latch does not move. Agrippa: "B was an A before he pushed it forward. The others the same way, each a little further."'; return; }
    lock.open = true; closeLock();
    say('lodging-02', [['The cabinet','The rings fall into line and the door swings out. On black velvet: a disc of virgin parchment in a brass bezel, inked with a six-pointed seal and a ring of Hebrew letters.'],
         [AG,'A pentacle of protection. He made this for me before I ever thought to ask.']],
      () => { player.ward = .75; $('gWard').textContent = 'The Abbot\'s Pentacle'; toast('Earned: The Abbot\'s Pentacle — blows land softer'); lore('Arcana','The Abbot\'s Pentacle','A parchment seal made by Trithemius. Worn against the skin, it turns aside a quarter of every blow.',40); });
  });
})();
function openLock(){ modal = true; $('lMsg').textContent = ''; $('lock').style.display = 'block'; if(document.pointerLockElement) document.exitPointerLock(); }
function closeLock(){ modal = false; $('lock').style.display = 'none'; }
interactables.push({ place:'lodging', pos:new THREE.Vector3(LX-4.3,0,-3.3), r:1.9, label:() => lock.open ? 'The open cabinet' : 'Try the locked cabinet',
  act(){ if(lock.open) say('lodging-03', [['The cabinet','Empty velvet, and the smell of cedar.']]); else openLock(); } });

/* ================= Level one, expanded: the Fish Market, The Ship, Sebastian, the book ================= */
const hasLore = t => journal.some(j => j.title === t);
let metSeb = false, askOpen = null, bookDone = false;
const tavernDoor = new THREE.Vector3(-32.6,0,54.3);
function ask(who, q, opts, cb){
  modal = true; askOpen = {opts, cb}; $('aWho').textContent = who; $('aTxt').textContent = q; const o = $('aOpts'); o.innerHTML = '';
  opts.forEach((t,i) => { const b = document.createElement('button'); b.textContent = (i+1) + '.  ' + t; b.addEventListener('click', () => pickAsk(i)); o.appendChild(b); });
  $('ask').style.display = 'block'; if(document.pointerLockElement) document.exitPointerLock();
}
let clipEl = null, clipQ = [];
function stopClip(){ clipQ = []; if(clipEl){ clipEl.pause(); Music.duck(false); } }
function playClip(src, segs){ try { if(!clipEl){ clipEl = aud('clip'); clipEl.addEventListener('timeupdate', () => { if(!clipQ.length) return; if(clipEl.currentTime >= clipQ[0][1]){ clipQ.shift(); if(clipQ.length) clipEl.currentTime = clipQ[0][0]; else { clipEl.pause(); Music.duck(false); } } }); }
  setSrc(clipEl, src); clipQ = segs.map(x => x.slice()); clipEl.currentTime = clipQ[0][0]; const pr = clipEl.play(); if(pr && pr.catch) pr.catch(() => {}); Music.duck(true); } catch(e){} }
function pickAsk(i){ stopClip(); if(!askOpen || i >= askOpen.opts.length) return; const cb = askOpen.cb; askOpen = null; modal = false; $('ask').style.display = 'none'; cb(i); }
const sebBark = t => { if(metSeb) setTimeout(() => toast('Sebastian: “' + t + '”', 3400), 2900); };

