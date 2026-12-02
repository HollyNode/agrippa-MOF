// sleeping on the sheepskin takes Radu to the next day
pn(-1.9, 1.9, 1.5, 'Lie down on the sheepskin', () => { pass.mode = 'raid'; raid.st = 0; places.pass.title = 'The Pass Road'; places.pass.sub = 'The next day. Iron'; travel('pass', PSX-3, -8.2, 0); }, () => dream.lessons && dream.s_fire2 && !dream.raid1);
let libIn = false;
function updateLib(dt, time){ const pl = places.olib;
  if(lib.door > 0 && lib.door < 1){ lib.door = Math.min(1, lib.door + dt/2.6); const k = lib.door, e = k*k*(3-2*k); pl.door.rotation.y = e*1.95; pl.alcL.intensity = e*e*7; if(lib.door >= 1) faceScene(); }
  if(!libIn && !dlg.lines && !trans.on){ libIn = true; say([
    ['Behind the panel','There is no gallery behind it. There is a room the length of a church aisle, walled with books to the ceiling and cut into alleys by more books, and at the far end of it a fire is burning.'],
    [AG,'Nobody builds this for show and then hides the door. This is where somebody lived.']]); }
  let d = pl.globeYaw - pl.globe.rotation.y; pl.globe.rotation.y += d*Math.min(1, dt*2.5);
  const o = pl.owl; if(o.fly <= 0 && !o.gone && Math.hypot(player.pos.x-o.home.x, player.pos.z-o.home.z) < 3.2){ o.fly = .001; toast('Something white and silent leaves the top of the case.', 2400); }
  if(o.fly > 0 && !o.gone){ o.fly += dt; o.g.position.set(o.home.x + o.fly*3.2, o.home.y + Math.sin(o.fly*1.2)*1.1 + o.fly*.3, o.home.z - o.fly*4.2); o.g.rotation.y = 1; const f = Math.sin(time*12)*.8; o.w[0].rotation.x = f; o.w[1].rotation.x = -f; if(o.fly > 3){ o.gone = true; o.g.position.set(OL+9,3.9,-9.4); o.w[0].rotation.x = o.w[1].rotation.x = 0; } }
}
function howl(delay=0, vol=.5){ const ac = Music.ac; if(!ac) return; const t = ac.currentTime + delay, out = ac.createGain(), bp = ac.createBiquadFilter(), bp2 = ac.createBiquadFilter(), wet = ac.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 2.2; bp2.type = 'bandpass'; bp2.frequency.value = 1250; bp2.Q.value = 4; out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(vol, t+.5); out.gain.setValueAtTime(vol, t+2.4); out.gain.exponentialRampToValueAtTime(.001, t+4.4);
  const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(7, t+2.2); lfo.connect(lg); lfo.start(t); lfo.stop(t+4.6);
  for(const [type, det, g] of [['sawtooth',0,.5],['triangle',6,.7],['sawtooth',-1200,.12]]){ const o = ac.createOscillator(), og = ac.createGain(); o.type = type; o.detune.value = det; og.gain.value = g;
    o.frequency.setValueAtTime(250, t); o.frequency.exponentialRampToValueAtTime(455, t+.7); o.frequency.linearRampToValueAtTime(470, t+2.3); o.frequency.exponentialRampToValueAtTime(330, t+3.6); o.frequency.exponentialRampToValueAtTime(230, t+4.4);
    lg.connect(o.frequency); o.connect(og); og.connect(bp); og.connect(bp2); o.start(t); o.stop(t+4.6); }
  const g2 = ac.createGain(); g2.gain.value = .35; bp2.connect(g2); g2.connect(out); bp.connect(out); out.connect(ac.destination); wet.gain.value = 1.4; out.connect(wet); if(Music.rev) wet.connect(Music.rev); }
function updateWolfCard(){ if(wolf.q && !wolf.card && place.key === 'town' && !dlg.lines && !trans.on && !modal && Math.hypot(player.pos.x-3.4, player.pos.z-93.3) < 6.5){ wolf.card = true;
  howl(.5, .5); howl(3.4, .22); showReward({ src:'wolf-card.mp4', poster:'wolf-card.jpg', label:'A matter to look into', hint:'E — go on', wide:true }); } }
function updateScenes(dt, time){
  updateDream(dt, time); updateDreamAfter(); updateFinale(dt);
  if(place.flames) animFlames(place, time);
  updateBleed(dt, time); updateWolfCard(); if(place.key === 'olib') updateLib(dt, time); if(place.key === 'ocell') updateCell(dt, time);
  if(place.sentries) updateHall(dt, time); else if(place.key === 'pass' || place.key === 'hollow' || place.key === 'chapel'){ } else if($('seen').style.display !== 'none'){ $('seen').style.display = 'none'; spot = 0; }
  if(place.key === 'sewer') updateSewer(dt, time);
  if(place.key === 'oldcath') updateOld(dt, time);
  if(place.key === 'crypt') updateWall(dt);
  if(place.key !== 'town') return;
  updateLane(); updateSight(dt, time);
  if(stair === 1 && !dlg.lines && !modal && !trans.on && Math.hypot(player.pos.x-stairPos.x, player.pos.z-stairPos.z) < 8.5){ stair = 1.5;
    say([['Hired man','Ferry is shut to your kind after dark, Jew. Friar\'s orders. Leave the bundle.'],
         [JK,'There is nothing in it but bread and a book.'],
         ['Hired man','The book, then.'],
         [AG,'He is under the Emperor\'s protection. All of them are. It is written in his chamber rolls, and they pay dearly for the writing. Step off the stair.'],
         ['Sebastian','Two of them, two of us, and a stair to throw them down. Heinrich, you do find the best quarrels.']],
      () => { stair = 2; refreshQuest(); rouse(stairBand); }, { src:'v-stair.mp3', cues:[0, 5.89, 8.78, 9.94, 20.36, 27.0] }); }
  if(fall === 1 && stage === 5 && !dlg.lines && !modal && Math.hypot(player.pos.x-konrad.g.position.x, player.pos.z-konrad.g.position.z) < 4.2) startFallout();
  konrad.em.scale.setScalar(1 + .5*Math.sin(time*9));
  if(konrad.leave > 0 && konrad.g.visible){ konrad.leave += dt; const p = konrad.g.position; p.x -= 1.5*dt*.55; p.z -= 1.5*dt; konrad.g.rotation.y = Math.PI + .35; p.y = Math.abs(Math.sin(time*6))*.04; if(konrad.leave > 5.5) konrad.g.visible = false; }
}

/* ---------- update ---------- */
const v3 = new THREE.Vector3();
