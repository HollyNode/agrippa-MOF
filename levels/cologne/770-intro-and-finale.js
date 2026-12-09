const Intro = (() => {
  const el = $('intro'), img = $('inImg'), txt = $('inTxt'), logo = $('inLogo'), D = k => (window.DURER && DURER[k]) || '';
  const CARDS = [
    { dur:5.2, html:'<div class="co">Histocracy Games<b>presents</b></div>' },
    { dur:5.4, img:() => D('eustace'), pan:'a', html:'<div class="pl">Christendom</div><div class="yr">Anno Domini 1507</div>' },
    { dur:8.3, nar:0, img:() => 'shipcut.jpg', pan:'b', html:'<div class="pl">Mainz · Basel · Cologne</div><div class="ln">Fifty years ago a goldsmith taught lead to speak. Now every city has a press, and no word that is printed can be called back.</div>' },
    { dur:7.67, img:() => D('adam'), pan:'a', html:'<div class="pl">Nuremberg · Florence</div><div class="ln">A painter has begun to sign his own name. In a hospital in Florence an old man cuts open the dead, to draw how the living are made.</div>' },
    { dur:7.92, img:() => D('eustace'), pan:'b', html:'<div class="pl">Lorraine · Erfurt</div><div class="ln">A mapmaker writes a new word across the edge of the world: America. A miner\'s son says his first Mass, and his hands shake.</div>' },
    { dur:6.3, img:() => D('horsemen'), pan:'a', html:'<div class="pl">Rome · Speyer</div><div class="ln">The Pope sells forgiveness to build a church. And from the same presses comes a book that teaches judges how to find a witch.</div>' },
    { dur:2.5, img:() => D('michael'), pan:'b', html:'<div class="ln">The old world is ending.<br>No one has told it yet.</div>' },
    { dur:8.4, clear:true, html:'<div class="pl">Cologne on the Rhine</div><div class="ln">Here a lawyer\'s son of twenty has read too much to be afraid,<br>and not enough to be careful.</div>' },
    { dur:8.5, logo:true, html:'' } ];
  let i = -1, timer = 0, running = false, done = null, nar = null;
  const narStop = () => { if(nar){ nar.pause(); nar = null; try { Music.duck(false); } catch(e){} } };
  const step = () => { clearTimeout(timer); i++; if(i >= CARDS.length) return finish(); const c = CARDS[i];
    txt.classList.remove('show'); img.classList.remove('show'); logo.classList.toggle('show', !!c.logo); el.classList.toggle('clear', !!c.clear);
    setTimeout(() => { if(!running) return; txt.innerHTML = c.html; if(c.nar !== undefined){ try { nar = setSrc(aud('nar'), 'open-narration.mp3'); nar.currentTime = c.nar; const pr = nar.play(); if(pr && pr.catch) pr.catch(() => {}); if(Music.ac) Music.master.gain.setTargetAtTime(.26, Music.ac.currentTime, .4); } catch(e){} } if(c.logo) narStop();
      if(c.img){ img.className = ''; void img.offsetWidth; img.style.backgroundImage = 'url(' + c.img() + ')'; img.className = 'show ' + c.pan; } txt.classList.add('show'); }, i ? 1150 : 60);
    timer = setTimeout(step, c.dur*1000 + (i ? 1150 : 0)); };
  const finish = () => { if(!running) return; running = false; clearTimeout(timer); narStop(); el.classList.add('out'); try { localStorage.setItem('agrippaIntro', '1'); } catch(e){}
    try { Music.set('town'); } catch(e){} $('title').style.visibility = $('hud').style.visibility = ''; setTimeout(() => { el.className = ''; txt.classList.remove('show'); logo.classList.remove('show'); img.className = ''; if(done) done(); }, 1650); };
  const begin = () => { clearTimeout(timer); $('inGate').style.display = 'none'; $('inSkip').textContent = TOUCH ? 'Tap to skip' : 'Click or Esc to skip'; running = true; i = -1; el.t0 = performance.now(); try { Music.start('cathedral'); Music.set('cathedral'); } catch(e){} step(); };
  // a click while it fades out (the second of a double click to skip) must not start it again, unseen, with its narration to come
  el.addEventListener('click', () => { if(el.classList.contains('out')) return; if(!running) begin(); else if(performance.now() - el.t0 > 900) finish(); });
  window.addEventListener('keydown', e => { if(el.classList.contains('on') && running && e.code === 'Escape') finish(); });
  return { open(gate, cb){ done = cb || null; el.className = 'on'; txt.innerHTML = ''; $('title').style.visibility = $('hud').style.visibility = 'hidden'; if(gate){ running = false; $('inGate').style.display = ''; $('inSkip').textContent = ''; } else begin(); },
    get seen(){ try { return localStorage.getItem('agrippaIntro') === '1'; } catch(e){ return false; } } };
})();
if(LEVEL.key === 'cologne' && !/[?&]nointro\b/.test(location.search) && !Intro.seen) Intro.open(true);
$('replay').addEventListener('click', () => Intro.open(false));
$('begin').addEventListener('click', () => { $('title').style.display = 'none'; started = true; canvas.focus(); Music.start('town'); SAVE.soon();
  Object.assign(trans,{on:true,ph:1,t:0}); showCard(place.title, place.sub); });
/* ================= the end of the first night: the climb out, and the last table at The Ship ================= */
var fin = { st:0, pressed:null, told:null, done:false, cam:0 };
{ const st = document.createElement('style'); st.textContent = '#finFade{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity 2.6s ease;z-index:40}#finFade.on{opacity:1}#end{z-index:41}#end .row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}#endNext{display:none;max-width:560px;color:var(--parch-dim);font-style:italic}'; document.head.appendChild(st); const f = document.createElement('div'); f.id = 'finFade'; document.body.appendChild(f); }
build(places.tavern, pl => { const d = standDog(); d.g.position.set(TX+5.6,-.2,-.9); d.g.rotation.order = 'YZX'; d.g.rotation.set(0,Math.PI*.94,-.42); d.lt = new THREE.PointLight(0x8a96b8, 0, 0, 2); d.lt.position.set(TX+4.9,1.5,-.4); root.add(d.lt); d.legs[0].rotation.z = d.legs[1].rotation.z = .5; d.legs[2].rotation.z = d.legs[3].rotation.z = 1.5; d.hd.rotation.z = .3; d.g.visible = false; fin.dog = d; sebT.rotation.order = 'YXZ'; });
const finOpen = () => stage === 6 && bath >= 9 && !fin.done && fin.st < 4;
function updateFinale(dt){
  if(sebT){ const want = !metSeb || finOpen() || fin.st >= 4; if(sebT.visible !== want) sebT.visible = want; }
  if(fin.cam > 0 && view === 'fp'){ const d = fin.dog.g.position, want = Math.atan2(d.x - player.pos.x, d.z - player.pos.z); let dy = want - player.yaw; while(dy > Math.PI) dy -= 2*Math.PI; while(dy < -Math.PI) dy += 2*Math.PI; player.yaw += dy*Math.min(1, dt*1.6); pitch += (-.22 - pitch)*Math.min(1, dt*1.6); }
  if(!finOpen() || dlg.lines || modal || trans.on || cine.on || bq || place.key !== 'town') return;
  const dh = Math.hypot(player.pos.x - hatchPos.x, player.pos.z - hatchPos.z), dt2 = Math.hypot(player.pos.x - tavernDoor.x, player.pos.z - tavernDoor.z);
  if(fin.st === 0){ fin.st = 1; say('finale-01', [
    ['Sebastian','Air. I had forgotten it could smell of anything but drains.'],
    [AG,'Fish, tar and the tanners. I will never complain of it again.'],
    ['Sebastian','You will complain of it by Sunday. Come. The Ship is still lit, and somebody owes me a drink.']]); }
  else if(fin.st === 1 && dh > 22){ fin.st = 2; say('finale-02', [
    [AG,'Count it with me. One woman off a stake. One friar with a hand he will not be showing his prior.'],
    ['Sebastian','One thing in a churchyard that I am not going to name, and you are not going to name it either.'],
    [AG,'You said we tell no one.'],
    ['Sebastian','I say it again, now that I have had time to think. No one. A soldier who sees devils gets short rations and long watches.']]); }
  else if(fin.st < 3 && dt2 < 7){ fin.st = 3; say('finale-03', [
    ['Sebastian','Our table is free. Sit down with me and we do not get up till the drum. If you have business left in this town, lawyer, do it first.']]); } }
interactables.unshift({ place:'tavern', pos:new THREE.Vector3(TX+.2,0,.6), r:2.1, on:finOpen, label:() => 'Sit down with Sebastian (this ends the night)', act(){
  ask('The Ship', 'Sit down with Sebastian? The night ends at this table. Anything left undone in Cologne tonight should be done first.', ['Sit down','Not yet'], i => { if(i === 0) finTable(); }); } });
interactables.push({ place:'tavern', pos:new THREE.Vector3(TX+1.1,0,.6), r:1.7, on:() => fin.done, label:() => 'Look at Sebastian', act(){ say('finale-04', [['The table','Sebastian is asleep with one arm for a pillow. His other hand is inside his coat.']]); } });
function finTable(){ fin.st = 4; player.pos.set(TX-.75,0,.6); player.yaw = Math.PI/2; pitch = 0; refreshQuest();
  const SB = 'Sebastian', L1 = [
    ['Mother Griet','Two of you, and both still walking. I had money against it. That jug is not charity. It goes on the slate.'],
    [SB,'Put it on the Emperor\'s. We are his from the morning.'],
    [SB,'So. Spain. Tell me why you are going, and do not say the Emperor, because I have seen you salute.']];
  if(player.letter) L1.push([AG,'You know one reason. You stood there while Jakob gave it to me.'], [SB,'A letter for a pilot with a broken leg who goes to Mass and means none of it. You could burn for the paper it is written on.'], [AG,'Then I will carry it close. He asked me because there was nobody else he could ask. That is not a thing a man hands back.']);
  else L1.push([AG,'Books. I told you on the road, and you laughed. There are libraries in Spain that nobody has finished reading.'], [SB,'And you mean to finish them between drills.']);
  if(player.rubbing) L1.push([AG,'And now this. Hebrew, off the stone beside that pool. I cannot read a line of it, and Jakob is across the river behind a locked gate.'], [AG, player.letter ? 'His uncle will read it for me.' : 'Somebody in Valencia will. There are men there who had the tongue from their fathers, whatever they answer to on a Sunday.'], [SB,'You mean to walk into the Holy Office\'s own kingdom with Jews\' writing in your shirt.'], [AG,'Folded very small.']);
  L1.push([AG,'Now you.'],
    [SB,'Mine is simpler. A younger son gets a horse or a habit, and I had no wish for the habit. Maximilian pays late, but he pays in rank, and rank is a thing I can carry home.'],
    [AG,'That is one reason. I gave you more than one.'], [SB,'I am a simpler man than you.'],
    [AG,'Then here is one we share. Konrad did not buy that gate, those men on the stair and a cellar full of lead out of a friar\'s purse. Somebody lent him the money, and somebody lent him the thing in the churchyard.'],
    [SB,'And the next tablet says Valencia.'],
    [AG,'And the Emperor is kind enough to march us there. I should like to know who is waiting at the other end.'],
    [SB,'So should I. On that you have my hand.'],
    [AG,'Seven niches. Six sealed, and Mars split down the middle. I should have brought the pieces up. A broken seal tells you who broke it, if you know how to look.'],
    [SB,'You had a drain to climb and a friend hurrying you. Let it lie. Lead does not walk.'],
    ['The table','His hand rests flat on the breast of his coat. He does not seem to know it is there.']);
  say('finale-05', L1, () => ask('Agrippa', 'The broken tablet. He has not quite answered you.', ['Let it lie','Press him'], i => { fin.pressed = i === 1;
    say('finale-06', i === 0 ? [[AG,'No. It will keep.'], [SB,'Everything down there has kept a thousand years. Drink.']]
      : [[AG,'Did you see where the pieces fell? You were behind me at the niches.'],
         [SB,'I saw a wall, a pool and your back. I was watching the dark for a friar, which one of us had to.'],
         [AG,'That is not quite an answer.'],
         [SB,'It is the one I have. Drink, lawyer. You cross-examine in your sleep.'],
         ['The table','You let it go. You notice that you have let it go.']], finHouse); })); }
function finHouse(){ const SB = 'Sebastian', open = [
    [SB,'Now mine. You went into that house with colour in your face and came out without it, and when I asked, you said "a library," the way a man says "a fever." What happened in there?'],
    [AG,'I read. Til kept a room behind a wall, and in it every sheet the presses ever ran about the voivode of Wallachia. The one who put his enemies on stakes.'],
    [SB,'The Impaler. My nurse used him to get me to bed.']],
  paper = [
    [AG,'So did the printers, for anyone with a penny. And beside the pamphlets, letters, one in his own hand, and it does not read like a monster\'s. Somebody made him one with a press. Tonight I watched a friar try the same on a herb-woman. It is one workshop, Sebastian. Different blocks.'],
    [SB,'You should like to argue with them. That is your whole sickness.']];
  if(!dream.done){ if(lib.ms > 0 || lib.alc || lib.vow){ fin.told = 'paper'; return say('finale-07', open.concat(paper), finToast); } return finToast(); }
  say('finale-08', open, () => ask('Agrippa', 'How much do you tell him?', ['Tell it as it was: a dream','Only what was on the shelves'], i => { fin.told = i === 0 ? 'dream' : 'paper';
    say('finale-09', i === 1 ? paper.slice(0,1).concat([[SB,'That is all? Old paper turned you that colour?'], [AG,'Old paper and no supper.'], paper[1]]) : [
      [AG,'So did the printers, for anyone with a penny. And beside the pamphlets, letters. One in his own hand. I sat down by the fire with it and I slept, I suppose. Or fainted. The room went.'],
      [SB,'And?'],
      [AG,'And I dreamed a winter. Months of it. A camp under a castle, a war against the Turk, and the man himself at the end, across a table, as near as you are. He was not what the woodcuts sell. He was a prince with too few men, doing what he judged would hold a border, and knowing what it would cost him in the telling.'],
      [SB,'Months. In the time it took me to walk the length of the street.'],
      [AG,'I know how it sounds. Bad air in a shut room, old paper, no supper. I have told myself all of it.'],
      [SB,'But.'],
      [AG,'But here is what I cannot put down, dream or no dream. Somebody took a living prince and made a monster of him with a press, for money and for policy. Tonight I watched a friar try the same on a herb-woman, with a book called the Hammer. Jakob\'s pamphlet is the same trade again. It is one workshop, Sebastian. Different blocks.'],
      [SB,'You think Konrad\'s masters printed pamphlets about a dead Wallachian.'],
      [AG,'I think whoever they are, they learned long ago that you need not kill a man if you can first tell everyone what he is. I should like to meet the people who do the telling.'],
      [SB,'You should like to argue with them. That is your whole sickness. Did he say anything to you? Your prince.'],
      [AG,'He asked me a question. I woke before I could answer.'],
      [SB,'What question?'],
      [AG,'I have forgotten. It will come back.']], finToast); })); }
function finToast(){ const SB = 'Sebastian'; fin.dog.g.visible = true; fin.dog.lt.intensity = 3.2; say('finale-10', [
    [SB,'Enough. Stand up. No, sit, I am too tired to stand. Götz said he signs men in pairs so that each has someone to carry him home.'],
    [AG,'He did.'],
    [SB,'Then to that. I carry you, you carry me, and God help whoever has to carry your books.'],
    [AG,'To Spain. And to whatever is at the other end of it.'],
    [SB,'To getting there first.']],
  () => { fin.cam = 1; ended = true; $('prompt').style.display = 'none'; const d = fin.dog.g.position; if(view !== 'fp') cineStart(d.x - 1.9, d.z + .3, 6.2); else $('bars').classList.add('on');
    setTimeout(() => $('finFade').classList.add('on'), 4200);
    setTimeout(() => { fin.cam = 0; fin.done = true; cineEnd(); seb.g.visible = false; sebT.rotation.x = .62; sebT.position.y = -.3; fin.dog.g.visible = false; fin.dog.lt.intensity = 0; finCard(); $('end').style.display = 'flex'; if(document.pointerLockElement) document.exitPointerLock(); refreshQuest(); }, 7200); }); }
setTimeout(() => { G.fin = fin; G.ev = c => eval(c); G.dlgOn = () => !!dlg.lines; G.finSet = o => { metSeb = true; seb.g.visible = true; fall = 2; setStage(6); bath = 9; player.letter = o.letter; player.rubbing = o.rub; dream.done = o.dream; dream.seb = true; lib.alc = o.lib; refreshQuest(); }; }, 0);
function finCard(){ const li = ['Next: Valencia, 1508.', 'Carried south: ' + ['the dussack', player.letter && 'Jakob\'s letter for Tuviah', player.rubbing && 'the rubbing from the pool', player.token && 'a sprig of rue'].filter(Boolean).join(', ') + '.', 'Still to earn: armour, rank, six more planetary sigils, a name at court.']; $('endList').innerHTML = li.map(t => '<li>' + t + '</li>').join(''); }
$('again').addEventListener('click', () => { $('end').style.display = 'none'; $('finFade').classList.remove('on'); $('bars').classList.remove('on'); $('endNext').style.display = 'none'; ended = false; });
$('cont').addEventListener('click', () => { $('endNext').style.display = 'block'; });
canvas.tabIndex = 0;
resize(); refreshQuest(); refreshSide(); refreshKnow(); applyView(); pm.position.copy(player.pos);
window.G = { vl, cstl, chap, raid, hol, row, pass, dream, dreamStart, sight, globe, howl, lib, ovz, ovBand, get place(){ return place; }, wolf, get spot(){ return spot; }, places, oldWall, get bath(){ return bath; }, sewerBand, dbgSewer(){ setStage(6); hatch.forEach(m => m.visible = true); }, earn, toggleSheet, got, get ambush(){ return ambush; }, laneBand, pickAsk, dbgFall(){ fall = 1; konrad.g.visible = true; setStage(5); }, seb, get stair(){ return stair; }, get fall(){ return fall; }, startStair, stairMen, konrad, showReward, closeReward, showPlate, hidePlate, addPage, player, enemies, get stage(){ return stage; }, interactables, toggleView, get boss(){ return boss; }, advance, hurtEnemy, travel, setStage, trans, get place(){ return place.key; }, Music, get sq(){ return sq; }, get metSeb(){ return metSeb; }, get jq(){ return jq; }, banters, pageCount, sq1, seb };
/* ================= keeping it quick: only the place you are in is in the scene; things that stand still are not re-measured every frame; only the nearest lights burn ================= */
