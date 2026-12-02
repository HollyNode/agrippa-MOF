const VOICE = 'A voice';
{ const r0 = root; root = places.olib.group; dream.marks = [doorMark(OL-1.7,2.5,-6.5), doorMark(OL+1.7,2.5,-6.5)]; root = r0; dream.marks.forEach(m => m.visible = false); }
ol(-6.5, 8.2, 1.7, 'Take up the paper under Til\'s pages', () => say('dream-01', [
  ['The cabinet','Under Til\'s pages, flat against the wood, a single sheet with a red wax seal. Nine lines of Latin in a chancery hand. "Nos Ladislaus Dragwlya, vaivoda partium Transalpinarum." We, Ladislaus Dragwlya, voivode of the lands beyond the mountains.','vladletter'],
  [AG,'His own name, from his own chancery. It is a receipt. The mayor of Hermannstadt has paid him two hundred florins, and he gives the town quittance for it. Fourteen seventy-five.'],
  [AG,'I am a lawyer\'s son. I know this paper. Monsters do not give receipts.'],
  [AG,'And he signs himself Dragwlya. They made a curse of that name, and he puts it at the head of his letters.'],
  ['The cabinet','The lines will not hold still. At the far end of the room the fire is suddenly very loud.'],
  [AG,'I must sit down.']],
  () => { lore('The Dragon','The Receipt','A receipt of 1475 in the name of Ladislaus Dragwlya, voivode of Wallachia, for two hundred florins paid by the town of Hermannstadt. He used the name his enemies cursed him by.',40); dreamStart(); }),
  () => lib.pam && lib.tilv && lib.alc && !dream.done && !dream.st);
function thump(vol){ const ac = Music.ac; if(!ac) return; const t = ac.currentTime; for(const d of [0,.19]){ const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(62, t+d); o.frequency.exponentialRampToValueAtTime(34, t+d+.16); g.gain.setValueAtTime(0, t+d); g.gain.linearRampToValueAtTime(vol*(d ? .6 : 1), t+d+.02); g.gain.exponentialRampToValueAtTime(.001, t+d+.24); o.connect(g); g.connect(ac.destination); o.start(t+d); o.stop(t+d+.3); } }
function dreamStart(){ { const v = $('dcardV'); v.preload = 'auto'; try { v.load(); } catch(e){} } dream.st = 1; dream.t = 0; dream.slow = .62; dream.beat = 0; dream.push = 0; document.body.classList.add('dreaming'); dream.marks.forEach(m => m.visible = true);
  if(view !== 'fp') toggleView(); player.crouch = false; player.run = false; toast('The chairs by the fire.', 4200); }
function dreamFall(){ dream.hp0 = player.hp; dream.st = 2; dream.t = 0; dream.slow = 0; dream.marks.forEach(m => m.visible = false); dream.p0 = pitch; $('toast').style.opacity = 0; }
function updateDream(dt, time){ if(!dream.st) return; dream.t += dt; const fx = $('dreamFx'), bk = $('dreamBlack');
  if(dream.st === 1){ const k = Math.min(1, dream.t/34), k2 = k*k;                              // weary: the room narrows, the feet will not go where they are sent
    dream.slow = .62 - .34*k; dream.roll = Math.sin(time*1.25)*(.035 + .09*k) + Math.sin(time*2.9)*.02*k; player.yaw += (Math.sin(time*.83)*.34 + Math.sin(time*1.9)*.16)*k*dt;
    dream.push -= dt; if(dream.push < -(2.6 - 1.2*k)){ dream.push = .45; dream.side = Math.random() < .5 ? -1 : 1; cine.shake = .12 + .14*k; }
    if(dream.push > 0){ const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw); player.pos.x += -cy*dream.side*1.5*k*dt; player.pos.z += sy*dream.side*1.5*k*dt; resolve(player.pos, .45); }
    const blink = Math.max(0, Math.sin(time*(.5 + k)))**18*(.25 + .5*k); fx.style.opacity = 1; fx.style.background = 'radial-gradient(ellipse at center, rgba(0,0,0,' + (.05 + .2*k + blink).toFixed(3) + ') ' + (48 - 34*k2).toFixed(1) + '%, rgba(0,0,0,' + (.55 + .43*k).toFixed(3) + ') ' + (96 - 44*k2).toFixed(1) + '%)';
    dream.beat -= dt; if(dream.beat <= 0){ dream.beat = 1.15 - .45*k; thump(.2 + .35*k); }
    const near = Math.min(Math.hypot(player.pos.x-(OL-1.7), player.pos.z+6.5), Math.hypot(player.pos.x-(OL+1.7), player.pos.z+6.5));
    if(near < 1.35){ dream.chair = true; dreamFall(); } else if(k >= 1){ dream.chair = false; dreamFall(); } }
  else if(dream.st === 2){ const k = Math.min(1, dream.t/2.2), e = k*k; dream.drop = (dream.chair ? .55 : 1.25)*e; pitch = dream.p0 + ((dream.chair ? -.5 : -1.05) - dream.p0)*e; dream.roll += ((dream.chair ? .12 : .5) - dream.roll)*Math.min(1, dt*2); bk.style.opacity = Math.min(1, k*1.25);
    if(k >= 1){ dream.st = 3; fx.style.opacity = 0; say('dream-02', [
      [VOICE,'Be easy. You are not dying. I would have been told.'],
      [VOICE,'This is not sleep, either. Sleep is a room you have the key to.'],
      [VOICE,'You have spent an hour reading what other men said of him. Now you will stand where his men stood, in a body that is not yours. What it learns, you may keep. What it suffers will stay behind with it.'],
      [VOICE,'Do not look for me yet. I will be the one by the fire that nobody else looks at.'],
      [VOICE,'Open his eyes.']], () => { dream.st = 4; dream.ph = 0; dream.t = 0; dream.noCard = false; dream.keepView = true; travel('poenari', DX-1.6, 1.5, Math.PI*.75); }); } }
  else if(dream.st === 4) updatePoenari(dt, time, fx, bk)
  else if(dream.st === 6){
    // the name of what he has been through, shown on the dark before his eyes open: the card fades in and plays, and the library comes up under its last second
    if(dream.card < 2){ const dc = $('dcard'), v = $('dcardV'); if(!dream.card){ dream.card = 1; dream.cardAt = performance.now(); dc.classList.add('on'); try { v.currentTime = 0; v.volume = Math.min(1, SET.master*SET.music); const pr = v.play(); if(pr && pr.then) pr.then(() => { dream.cardAt = performance.now(); }, () => { dream.cardAt = -1e9; }); } catch(e){ dream.cardAt = -1e9; } }
      const el = (performance.now() - dream.cardAt)/1000, len = v.duration > 0 ? v.duration : 6; if(el > len - 1.2 || v.ended){ dream.card = 2; dc.classList.remove('on'); } else { dream.t = 0; bk.style.opacity = 1; return; } }
    const k = Math.min(1, dream.t/4.2), e = k*k*(3-2*k); dream.drop = .55*(1-e); pitch = -.5*(1-e); dream.roll = .12*(1-e); bk.style.opacity = 1 - e;
    if(k >= 1 && !dlg.lines && !dream.woke){ dream.woke = true; say('dream-03', [
      ['The library','The same log is falling in the fire. On the board, white has still not played the move. The paper is in your hand, and the wax of the seal is not even warm.'],
      [AG,'I was weeks in those mountains. I can feel the cold in these hands. And the candle has not burned a finger\'s breadth.'],
      [AG,'He asked me something. I had the answer in my mouth.']],
      () => { dream.st = 0; dream.done = true; dream.arm = false; dream.drop = 0; dream.roll = 0; document.body.classList.remove('dreaming'); if(dream.hp0) player.hp = dream.hp0; if(dream.tooth && !dream.toothGiven){ dream.toothGiven = true; if(!player.ward || player.ward > .85){ player.ward = .85; $('gWard').textContent = 'A wolf\'s tooth'; } lore('The Dragon','A Wolf\'s Tooth','A wolf\'s tooth, drilled and strung on a greasy cord. Captain Dragomir gave it to a soldier called Radu in the winter of 1459. It was round Agrippa\'s neck when he woke.',40); setTimeout(() => toast('There is a cord round your neck that was not there before. On it, a wolf\'s tooth.', 5200), 7400); }
        if(dream.leaf && !dream.leafGiven){ dream.leafGiven = true; player.leaf = true; lore('Arcana','The Chapel Leaf','One leaf from the book the three were using in the chapel at Poenari, written on both sides, with the ring drawn small in the margin and the north point left open. It was folded inside Til\'s receipt when Agrippa woke. It is the first page of real practice he owns.',50); setTimeout(() => toast('Folded inside the receipt there is a leaf that was not there before. A ring is drawn small in its margin.', 5600), 13400); }
        if(cstl.north) player.northPoint = true;
        if(dream.lessons && !player.ambush){ player.ambush = true; setTimeout(() => toast('Learned: the ambush strike. A blow from a crouch lands hard and staggers.', 5200), 1600); } refreshQuest(); lore('The Dragon','Son of the Dragon','In Til\'s library, with the voivode\'s receipt in his hand, Agrippa fell into something that was not sleep and woke in the same moment he left. He was asked a question there and did not answer it.',60); }); } } }
function dreamOn(){ if(dream.st !== 4 || dream.ph !== 4) return; $('dreamCard').style.display = 'none'; dream.st = 5; say('dream-04', [
  ['The voivode','You may tell me or not, as you like. But there is one thing I will ask you, since you have come so far to stand in my room.'],
  ['The voivode','Do you know the dog?']],
  () => { dream.st = 6; dream.t = 0; dream.woke = false; dream.card = 0; }); }
$('dreamCard').addEventListener('click', dreamOn); window.addEventListener('keydown', e => { if(dream.st === 4 && dream.ph === 4 && (e.code === 'KeyE' || e.code === 'Enter' || e.code === 'Space')){ e.stopImmediatePropagation(); dreamOn(); } else if(dream.st && ['Tab','KeyI','KeyJ','KeyB','KeyG','KeyH','KeyF','KeyQ'].includes(e.code)){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
function updateDreamAfter(){ if(dream.done && !dream.seb && place.key === 'town' && metSeb && !dlg.lines && !modal && !trans.on && !cine.on && !(player.bleed > 0) && !bq){ dream.seb = true; say('dream-05', [
  [AG,'Sebastian. What is the hour?'],
  ['Sebastian','The hour? The same it was when you went in, near enough. The bell has not rung since.'],
  [AG,'And it is still Friday.'],
  ['Sebastian','It is still Friday, we still march for Spain in the morning, and you are as white as a shirt. What is in that house?'],
  [AG,'A library.'],
  ['Sebastian','God help us. Come away from it.']]); } }

/* ================= Son of the Dragon, stage 2: the camp below Poenari, winter 1459 ================= */
const DX = 5100, MONS = 'Monsieur';
