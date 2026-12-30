const keys = {}; const mouse = new THREE.Vector2(); let wantAtk = false, wantCast = false;
const dream = { st:0, t:0, slow:1, drop:0, roll:0, done:false };       // Son of the Dragon: 1 weary, 2 falling, 3 the voice, 4 the dream, 5 the question, 6 waking
window.addEventListener('keydown', e => {
  if(e.repeat) return; keys[e.code] = true;
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
  if(!started || ended) return;
  if(Pause.on){ if(e.code === 'Escape' || e.code === 'KeyP'){ e.preventDefault(); Pause.set(false); } return; }
  if(e.code === 'KeyP' && started && !ended){ Pause.set(true); return; }
  if(e.code === 'Escape' && started && !ended && !sheetOpen && !caseOpen && !modal && !(typeof globe !== 'undefined' && globe.open) && $('journal').style.display !== 'block'){ Pause.set(true); return; }
  if(e.code === 'KeyM' && started){ const m = Music.toggle(); toast(m ? 'Music off' : 'Music on', 1200); }
  if(e.code === 'Tab' || e.code === 'KeyI'){ e.preventDefault(); toggleSheet(); return; }
  if(sheetOpen){ if(e.code === 'Escape') toggleSheet(); return; }
  if(caseOpen){ if(e.code === 'Escape' || e.code === 'KeyB') toggleCase(); return; }
  if(e.code === 'KeyJ'){ const j = $('journal'); j.style.display = j.style.display === 'block' ? 'none' : 'block'; }
  if(modal){ if(cardOpen){ if(['KeyE','Space','Enter','Escape'].includes(e.code)) closeReward(); } else if(askOpen){ if(/^Digit[1-9]$/.test(e.code)) pickAsk(+e.code[5]-1); } else if(e.code === 'Escape') closeLock(); return; }
  if(e.code === 'KeyG' && !dlg.lines) toggleGlass();
  if(trans.on && trans.ph === 0) return;
  if(e.code === 'KeyE'){ if(dlg.lines) advance(); else if(nearest) nearest.act(); }
  if(dlg.lines) return;
  for(const f of LV.key) if(f(e)) return;
  if(e.code === 'KeyV' && (!dream.st || (dream.st === 4 && dream.ph === 1 && place.castle && !trans.on && !dlg.lines))) toggleView();
  if(e.code === 'KeyC'){ player.crouch = !player.crouch; }
  if(e.code === 'KeyB' && wolf.q) toggleCase();
  if(e.code === 'KeyH') drink();
  if(e.code === 'Space' && (!dream.st || dream.arm)) wantAtk = true;
  if(e.code === 'KeyF') wantCast = true;
});
window.addEventListener('keyup', e => keys[e.code] = false);
window.addEventListener('blur', () => { for(const k in keys) keys[k] = false; });
canvas.addEventListener('mousemove', e => {
  mouse.set(e.clientX/window.innerWidth*2-1, -(e.clientY/window.innerHeight*2-1));
  if(view === 'fp' && document.pointerLockElement === canvas){ const lk = LV.look ? LV.look() : 1; player.yaw -= e.movementX*.0024*lk; pitch = clamp(pitch - e.movementY*.0022*lk, -1.2, 1.2); }
});
canvas.addEventListener('mousedown', e => {
  if(!started || ended || dlg.lines || modal || trans.on && trans.ph === 0) return;
  if(view === 'fp' && document.pointerLockElement !== canvas){ try { const p = canvas.requestPointerLock(); if(p && p.catch) p.catch(() => {}); } catch(_){} }
  if(e.button === 0 && (!dream.st || dream.arm)){ if(view === 'iso') aimAtMouse(); wantAtk = true; }
  if(e.button === 2){ if(view === 'iso') aimAtMouse(); wantCast = true; }
});
canvas.addEventListener('contextmenu', e => e.preventDefault());
/* ---- touch playtest controls: every button sends the same key the keyboard would ---- */
if(TOUCH){ document.body.classList.add('touch');
  const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, {code}));
  document.querySelectorAll('#tc .tb').forEach(b => { const k = b.dataset.k, z = b.dataset.z;
    b.addEventListener('touchstart', e => { e.preventDefault(); b.classList.add('on'); if(k) key('keydown', k); else window.dispatchEvent(new WheelEvent('wheel', {deltaY:+z})); }, {passive:false});
    const up = e => { e.preventDefault(); b.classList.remove('on'); if(k) key('keyup', k); }; b.addEventListener('touchend', up, {passive:false}); b.addEventListener('touchcancel', up, {passive:false}); });
  const pad = $('tcPad'), base = $('tcBase'), knob = $('tcKnob'), held = {}; let sid = null, ox = 0, oy = 0;
  const setKeys = (dx, dy) => { const want = { KeyW:dy < -16, KeyS:dy > 16, KeyA:dx < -16, KeyD:dx > 16, ShiftLeft:Math.hypot(dx,dy) > 50 };
    for(const c in want) if(!!held[c] !== want[c]){ held[c] = want[c]; key(want[c] ? 'keydown' : 'keyup', c); } };
  pad.addEventListener('touchstart', e => { e.preventDefault(); if(sid !== null) return; const t = e.changedTouches[0], r = pad.getBoundingClientRect(); sid = t.identifier; ox = t.clientX; oy = t.clientY;
    base.style.left = (ox - r.left) + 'px'; base.style.top = (oy - r.top) + 'px'; }, {passive:false});
  pad.addEventListener('touchmove', e => { e.preventDefault(); for(const t of e.changedTouches) if(t.identifier === sid){ let dx = t.clientX - ox, dy = t.clientY - oy; const m = Math.hypot(dx,dy), k = m > 52 ? 52/m : 1;
    knob.style.transform = `translate(${dx*k}px,${dy*k}px)`; setKeys(dx, dy); } }, {passive:false});
  const end = e => { for(const t of e.changedTouches) if(t.identifier === sid){ sid = null; knob.style.transform = ''; base.style.left = ''; base.style.top = ''; setKeys(0,0); } };
  pad.addEventListener('touchend', end); pad.addEventListener('touchcancel', end);
  let lid = null, lx = 0, ly = 0;   // drag on the picture to look around in first person
  canvas.addEventListener('touchstart', e => { e.preventDefault(); if(lid === null){ const t = e.changedTouches[0]; lid = t.identifier; lx = t.clientX; ly = t.clientY; } }, {passive:false});
  canvas.addEventListener('touchmove', e => { e.preventDefault(); for(const t of e.changedTouches) if(t.identifier === lid){ if(view === 'fp' && !dlg.lines && !modal){ player.yaw -= (t.clientX - lx)*.006; pitch = clamp(pitch - (t.clientY - ly)*.005, -1.2, 1.2); } lx = t.clientX; ly = t.clientY; } }, {passive:false});
  const lend = e => { for(const t of e.changedTouches) if(t.identifier === lid) lid = null; }; canvas.addEventListener('touchend', lend); canvas.addEventListener('touchcancel', lend);
}
window.addEventListener('wheel', e => { if(view === 'iso'){ isoZoom = clamp(isoZoom + Math.sign(e.deltaY)*1.5, 8, 26); setIso(); } }, {passive:true});
const ray = new THREE.Raycaster(), groundPlane = new THREE.Plane(new THREE.Vector3(0,1,0), 0), tmp = new THREE.Vector3();
function aimAtMouse(){ ray.setFromCamera(mouse, isoCam); if(ray.ray.intersectPlane(groundPlane, tmp)){ const dx = tmp.x-player.pos.x, dz = tmp.z-player.pos.z; if(dx*dx+dz*dz > .09) player.yaw = Math.atan2(dx,dz); } }
function toggleView(){
  view = view === 'iso' ? 'fp' : 'iso'; pitch = 0;
  pm.visible = view === 'iso'; swordFP.visible = view === 'fp' && player.sword && dream.st !== 4; applyView(); $('cross').style.display = view === 'fp' ? 'block' : 'none';
  if(view === 'iso' && document.pointerLockElement) document.exitPointerLock();
  toast(view === 'fp' ? (TOUCH ? 'First person — drag the picture to look' : 'First person — click to capture the mouse') : 'Isometric', 1500);
}

/* ---------- combat ---------- */
const bolts = []; const boltLight = new THREE.PointLight(0xff5a30, 0, 0, 2); scene.add(boltLight);
function fwd(){ return new THREE.Vector3(Math.sin(player.yaw),0,Math.cos(player.yaw)); }
function hurtEnemy(e, dmg, dir, ally){
  if(e.kind === 'man') return hurtMan(e, dmg, dir, ally);
  if(e.dead) return; const hp0 = e.hp; e.hp -= dmg;
  if(e.boss && e.hp > 0){ const h = e.maxHp*.5, q = e.maxHp*.25;
    if(hp0 > h && e.hp <= h){ e.speed = 4.8; e.dmg = 20; e.rage = true; toast('Brother Konrad: “Stand, I said! I was promised it would stand!”', 3600); }
    else if(hp0 > q && e.hp <= q) toast('Brother Konrad: “You do not know what you are breaking, boy. It is not mine to lose.”', 4200); } e.flash = .14; e.kb.copy(dir).multiplyScalar(e.boss?3:7); if(e.state === 'idle') e.state = 'chase';
  if(e.hp <= 0){ e.dead = true; e.state = 'dead'; e.t = 0; e.bar.style.display = 'none'; gainXp(e.xp);
    if(!e.boss){ refreshQuest(); if(enemies.every(x => x.boss || x.kind || x.dead)) summonBoss(); }
    else { toast('The Familiar comes apart like smoke.'); fall = 1; konrad.g.visible = true; setStage(5); sebBark('We tell no one what we saw here. No one.'); } }
}
function gainXp(n){ player.xp += n; while(player.xp >= player.level*100){ player.xp -= player.level*100; player.level++; player.maxHp += 20; player.hp = player.maxHp;
  if(player.maxMp){ player.maxMp += 15; player.mp = player.maxMp; } rankFx(player.level); } }
// a rank gained: the numeral struck in the middle of the screen, the vitals panel lit, and a short fanfare of fifths over a drum
function rankFx(n){ const el = $('lvl'); $('lvlN').textContent = n; $('lvlG').textContent = '+20 vigour' + (player.maxMp ? '  ·  +15 spirit' : ''); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  const v = $('vitals'); if(v){ v.classList.remove('up'); void v.offsetWidth; v.classList.add('up'); } if(typeof cine !== 'undefined') cine.shake = Math.max(cine.shake, .12);
  const ac = Music.ac; if(!ac) return; const t = ac.currentTime + .02, out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
  const tone = (f, d, len, vol, type='triangle') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t+d); g.gain.setValueAtTime(0, t+d); g.gain.linearRampToValueAtTime(vol, t+d+.02); g.gain.exponentialRampToValueAtTime(.0008, t+d+len); o.connect(g); g.connect(out); o.start(t+d); o.stop(t+d+len+.05); };
  { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(40, t+.3); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t+.5); o.connect(g); g.connect(out); o.start(t); o.stop(t+.55); }
  [[293.66,0],[440,.13],[587.33,.26],[880,.4]].forEach(([f,d]) => { tone(f, d, .9, .16); tone(f*2, d, .5, .05, 'sine'); tone(f*3.01, d, .25, .02, 'sine'); });
  for(const f of [293.66,440,587.33,739.99,880]){ tone(f, .58, 2.4, .09); tone(f*1.004, .58, 2.4, .05, 'sine'); } tone(1760, .6, 1.6, .03, 'sine'); tone(2637, .66, 1.2, .018, 'sine'); }
function summonBoss(){
  say('sheet-01', [['A voice in the smoke','Who troubles the Lord\'s work at this hour? A lawyer. How fitting.'],
       ['Brother Konrad','Then plead your case, advocate. My Familiar will hear it.']],
      () => { boss = spawnShade(28,-21,true); boss.state = 'chase'; setStage(4); });
}
function hurtPlayer(d){
  if(player.hp <= 0) return; if(player.guard) d *= .3; player.hp -= d*(player.ward || 1); player.hurtT = player.guard ? .35 : 1;
  if(player.hp <= 0){ player.hp = 0; Death.start(); }
}



/* ---------- the character sheet: everything Agrippa has earned, learned and carries ---------- */
let sheetOpen = false;
function toggleSheet(){ if(!started || ended) return; if(!sheetOpen && (modal || dlg.lines || trans.on)) return;
  sheetOpen = !sheetOpen; modal = sheetOpen; $('sheet').style.display = sheetOpen ? 'block' : 'none'; if(sheetOpen){ if(document.pointerLockElement) document.exitPointerLock(); renderSheet(); } }
$('sheetX').addEventListener('click', () => { if(sheetOpen) toggleSheet(); });
// a paper in the pack can be taken in hand (engine/245-in-hand.js): the sheet shuts and the thing comes up, shut, with every leaf to turn
$('sheetG').addEventListener('click', e => { const u = e.target.closest && e.target.closest('[data-hand]'); if(u && sheetOpen){ toggleSheet(); takeInHand(u.dataset.hand); } });
function renderSheet(){
  const it = (have, tag, name, desc, img, slot, hand) => `<div class="it${have ? '' : ' no'}"><div class="ic"${have && img ? ` style="background-image:url(${img})"` : ''}>${have && img ? '' : tag}</div><div><i>${slot}</i><b>${have ? name : '—'}</b>${have ? `<small>${desc}</small>` : ''}${have && hand && Hand.has(hand) ? `<u data-hand="${hand}">Take in hand</u>` : ''}</div></div>`;
  const row = (a, b) => `<div class="row"><span>${a}</span><b>${b}</b></div>`;
  const bar = (v, m, col) => `<div class="big"><i style="width:${m ? clamp(v/m*100,0,100) : 0}%;background:${col}"></i></div>`;
  const cats = {}; journal.forEach(j => cats[j.cat] = (cats[j.cat]||0)+1);
  const n = pageCount(), need = player.level*100;
  $('sheetSub').textContent = (player.sword ? 'Soldier of the Empire' : 'Recruit') + ', licentiate in both laws · Cologne, 10 September 1507';
  const man = `<h3>The man</h3>${row('Rank', player.level)}${row('Experience', Math.floor(player.xp) + ' / ' + need)}${bar(player.xp, need, 'var(--parch)')}
    ${row('Health', Math.ceil(Math.max(0,player.hp)) + ' / ' + player.maxHp)}${bar(player.hp, player.maxHp, 'var(--blood)')}
    ${row('Purse', coinText(player.coin))}
    ${row('Will', player.maxMp ? Math.floor(player.mp) + ' / ' + player.maxMp : 'untrained')}${bar(player.mp, player.maxMp, '#3f6f8f')}
    <h3>In a fight</h3>${row('Cut', player.sword ? Math.round((13 + player.level*4)*(LV.arm ? LV.arm().dmg : 1)) : '—')}${row('Sigil', player.sigil ? (24 + player.level*5) + ' at range, costs 18 will' : '—')}${row('Guard', player.sword ? 'blows land at a third' : '—')}${row('Ward', player.ward ? 'blows land at three-quarters' : 'none')}
    <h3>What he has done</h3>
    ${row('The file-mate', metSeb ? 'Sebastian von Staupitz' : 'none yet')}
    ${row('In the print shop', player.spoke === undefined ? '—' : player.spoke ? 'spoke aloud' : 'held his tongue')}
    ${row('Ruprecht Eisenbeiss', !player.ruprecht ? '—' : player.ruprecht === 'ran' ? 'let run' : 'held for the watch')}
    ${row('Brother Konrad', fall >= 2 ? 'spared by Sebastian' : '—')}
    ${row('Herr Overstolz', wolf.q < 9 ? '—' : wolf.stab ? 'took his purse, and his hooks' : 'refused his purse')}
    ${row('Margarethe', stage >= 6 ? 'cut free' : '—')}
    ${row('The Frankish gold', !player.gold ? '—' : { seb:'Sebastian carries it', toAbbot:'carried, for the Abbot', toMarg:'carried, for Margarethe', abbot:'with the Abbot', marg:'given to Margarethe' }[player.gold])}`;
  const gear = `<h3>Arms</h3>${LV.arms ? LV.arms(it) : it(player.sword, 'arms', 'Dussack', 'A soldier\'s sidearm, ugly and honest. Three cuts in turn; hold Q to guard.', 'dussack-card.jpg', 'Sidearm')}
    <h3>Worn and carried</h3>
    ${it(player.ward, 'ward', 'The Abbot\'s Pentacle', 'A parchment seal by Trithemius. Blows land softer.', '', 'Ward')}
    ${it(player.token, 'keep', 'A sprig of rue', 'Margarethe\'s thanks. Rue against the evil eye.', '', 'Keepsake')}
    ${it(player.spade, 'tool', 'The sexton\'s spade', 'Old Brun\'s. Opens what the churchyard has closed.', '', 'Tool')}
    ${it(player.key, 'key', 'The Unicorn key', 'Balthasar\'s side door, in the alley off the west row.', '', 'Key')}
    ${it(player.letter, 'letter', 'A letter for Tuviah', 'From Jakob ben Asher to his uncle, a ship\'s pilot in Valencia.', '', 'Letter')}
    ${it(player.flask > 0, 'wine', 'Spiced wine ×' + player.flask, 'Mother Griet\'s. Press H to drink; mends 30 health.', '', 'Provision')}
    ${it(jq >= 1, 'paper', 'Der Juden Spiegel', 'Pfefferkorn\'s pamphlet, taken from Jakob to read.', 'spiegel.jpg', 'Paper', 'spiegel')}
    ${player.shellStone ? it(true, 'stone', 'A shell-stone from the quarry', '', '', 'Stone') : ''}`;
  const arts = `<h3>Arts</h3>
    ${it(player.sigil, 'art', 'Sigil of Mars', 'Taught by Trithemius. A bolt of force. Press F.', '', 'First art')}
    ${it(player.jupiter || player.maxMp >= 85, 'art', 'Table of Jupiter', 'The magic square from the crypt. Deepens the will.', '', 'Planetary table')}
    ${it(player.saturn, 'art', 'Table of Saturn', 'Scratched on the old font under the choir. He endures more.', '', 'Planetary table')}
    <h3>Library</h3>
    ${it(n > 0, 'book', 'The Ship of Fools', bookDone ? 'Sebastian Brant. All ten leaves, read with the Abbot and bound in red.' : `Sebastian Brant. ${n} of 10 leaves found.`, 'shipcut.jpg', bookDone ? 'Bound, on the shelf' : 'Loose leaves', bookDone ? 'narrenschiff' : '')}
    <div class="pips">${got.map((g,i) => `<s class="${g ? 'on' : ''}">${i+1}</s>`).join('')}</div>
    ${it(player.readHohenheim, 'book', 'The Hohenheim notebook', 'Read in the still-room and left there. The dose makes the poison.', '', 'Read, not kept')}
    ${it(player.hebrew, 'book', 'De Rudimentis Hebraicis', 'Reuchlin, 1506. Bought from Kilian. He can read Hebrew letters, slowly.', '', 'Bought')}
    ${it(player.print, 'print', 'A sheet of the Apocalypse', 'Dürer, 1498. Bought loose, for the garret wall.', '', 'Print')}
    <h3>Knowledge</h3>${Object.keys(cats).length ? Object.keys(cats).sort().map(k => row(k, cats[k] + (cats[k] === 1 ? ' entry' : ' entries'))).join('') : row('Nothing written yet', '')}
    <div class="row" style="margin-top:6px"><span style="font-style:italic">J opens the journal</span><b></b></div>`;
  $('sheetG').innerHTML = `<div>${man}</div><div>${gear}</div><div>${arts}</div>`;
}


/* ---------- money: albus and florins, and people who sell things ---------- */
const coinText = n => { const f = Math.floor(n/24), a = n % 24; return n === 0 ? 'empty' : (f ? f + (f === 1 ? ' florin' : ' florins') : '') + (f && a ? ', ' : '') + (a || !f ? a + ' albus' : ''); };
function earn(n, why){ player.coin += n; toast('+' + coinText(n) + (why ? ' — ' + why : ''), 2600); }
function drink(){ if(!player.flask || dlg.lines || modal) return; if(player.hp >= player.maxHp){ toast('You are not hurt.', 1200); return; } player.flask--; player.hp = Math.min(player.maxHp, player.hp + 30); toast('Spiced wine. It helps. (' + player.flask + ' left)', 1800); }
function shop(who, greet, items){
  const live = items.filter(i => !i.gone || !i.gone());
  ask(who, greet + '  Your purse: ' + coinText(player.coin) + '.', live.map(i => i.name + ' — ' + coinText(i.price)).concat(['Nothing more']), k => {
    if(k >= live.length) return; const i = live[k];
    if(player.coin < i.price){ toast('You cannot afford it.', 1600); return shop(who, greet, items); }
    const no = i.can && i.can(); if(no){ toast(no, 1800); return shop(who, greet, items); }
    player.coin -= i.price; i.buy(); shop(who, greet, items); });
}
tv(2.4, -2.4, 'Buy from Mother Griet', () => shop('Mother Griet', 'Coin first, soldier.', [
  { name:'Bread, cheese and small beer (restores health)', price:2, can:() => player.hp >= player.maxHp ? 'You are not hungry.' : '', buy(){ player.hp = player.maxHp; toast('You eat. The night looks more possible.', 2000); } },
  { name:'A flask of spiced wine (carry up to 3; H to drink)', price:4, can:() => player.flask >= 3 ? 'You can carry no more.' : '', buy(){ player.flask++; toast('Taken: a flask of spiced wine', 1800); } } ]));
pshop(5.3, 1.7, 1.5, 'Buy from Meister Kilian', () => shop('Meister Kilian', 'Books are not cheap, and I do not give credit to soldiers.', [
  { name:'Reuchlin, De Rudimentis Hebraicis (learn to read Hebrew letters)', price:30, gone:() => player.hebrew, buy(){ player.hebrew = true;
      if(lore('Letters','De Rudimentis Hebraicis','Johann Reuchlin\'s Hebrew grammar and lexicon, printed last year at Pforzheim. The first by a Christian for Christians. With it, slowly, you can read what is cut in Hebrew.',40)) toast('Bought: Reuchlin\'s Hebrew grammar', 2600); } },
  { name:'A sheet from Dürer\'s Apocalypse (for the garret wall)', price:10, gone:() => player.print, buy(){ player.print = true;
      if(lore('Art','A Sheet of the Apocalypse','One woodcut from Dürer\'s book of 1498, bought loose. He cut his own name into the block. No craftsman did that before him.',15)) toast('Bought: a Dürer woodcut', 2400); } } ]));

/* ---------- men: Konrad's hired hands ---------- */
