const Death = { on:false, t:0, slow:1, inAt:null, mode:'save',
  start(){ if(this.on) return; this.on = true; this.t = 0; this.slow = .35; for(const k in keys) keys[k] = false; if(document.pointerLockElement) document.exitPointerLock(); cine.shake = Math.max(cine.shake, .5);
    const d = SAVE.read(), ok = d && d.sig === SAVE.sig; this.mode = SAVE.inDream() ? 'dream' : ok ? 'save' : 'new';
    $('deathL').textContent = this.mode === 'dream' ? 'In another man’s body, on another man’s mountain.' : 'The muster will be one man short.'; $('deathW').textContent = place.label || '';
    $('deathGo').textContent = this.mode === 'dream' ? 'Wake, and try again' : this.mode === 'save' ? 'Return to the last save' : 'Begin the night again';
    $('deathN').textContent = this.mode === 'save' ? 'Kept ' + Math.max(0, Math.round((Date.now() - d.at)/60000)) + ' min ago · ' + (places[d.place] ? places[d.place].title : '') : this.mode === 'dream' ? 'The dream is not kept; you wake where this part of it began.' : 'Nothing had been kept yet.';
    $('deathNew').style.display = this.mode === 'new' ? 'none' : ''; const el = $('death'); el.className = 'on'; Music.duck(true); stopVoice(); this.knell(); },
  step(dt){ this.t += dt; const t = this.t, k = Math.min(1, t/2.6), e = k*k*(3 - 2*k), el = $('death'), q = (a, b) => Math.min(1, Math.max(0, (t - a)/(b - a)));
    this.slow = Math.max(0, .35*(1 - t/1.5)); canvas.style.filter = `grayscale(${e.toFixed(3)}) brightness(${(1 - .62*e).toFixed(3)}) contrast(${(1 + .25*e).toFixed(3)})`;
    const f = Math.min(1, t/.85), ff = f*f; pm.rotation.x = -1.5*ff; pm.position.y = .16*ff; pm.scale.y = 1;
    el.querySelector('.dv').style.opacity = Math.min(1, t/.5)*(1 - .25*q(2.4,4)); el.querySelector('.dk').style.opacity = .5*q(2,4.2);
    el.querySelector('.dc').style.opacity = q(1.9,2.6); const h = el.querySelector('h1'); h.style.opacity = q(2.1,3.1); h.style.transform = `scale(${1.25 - .25*q(2.1,3.4)})`; h.style.filter = `blur(${(6*(1 - q(2.1,3)).toFixed(2))}px)`;
    el.querySelector('.dl').style.opacity = q(3.1,3.9); el.querySelector('.dw').style.opacity = q(3.5,4.2); el.querySelector('.dr').style.opacity = q(4.3,5); if(t > 4.3 && !el.classList.contains('cta')) el.classList.add('cta'); },
  knell(){ const ac = Music.ac; if(!ac) return; const t = ac.currentTime + .02, out = ac.createGain(); out.gain.value = .6*SET.master; out.connect(ac.destination);
    const tone = (f0, f1, d, len, vol, type='sine') => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t+d); if(f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t+d+len); g.gain.setValueAtTime(0, t+d); g.gain.linearRampToValueAtTime(vol, t+d+.015); g.gain.exponentialRampToValueAtTime(.0006, t+d+len); o.connect(g); g.connect(out); o.start(t+d); o.stop(t+d+len+.05); };
    tone(140, 34, 0, .7, .7); tone(70, 28, 0, 1.1, .5); tone(330, 52, .05, 2.6, .12, 'triangle');                      // the blow, and the fall
    for(const [d, v] of [[.55,.4],[.8,.3],[1.5,.3],[1.78,.22],[2.75,.2]]) tone(62, 36, d, .22, v);                           // a heart, slowing
    for(const [f, v, l] of [[98,.22,5],[196.5,.12,4],[246,.08,3.2],[293,.06,2.6],[415,.03,2]]) tone(f, f, 3.05, l, v);       // one bell
    for(const [f, v, l] of [[98,.12,4],[196.5,.06,3]]) tone(f, f, 5.4, l, v); },
  go(){ if(!this.on || this.t < 4.3) return; if(this.mode === 'dream'){ this.wake(); return; } try { if(this.mode === 'save') sessionStorage.setItem('agrippaResume', '1'); } catch(e){} location.reload(); },
  wake(){ this.on = false; this.slow = 1; $('death').className = ''; canvas.style.filter = ''; pm.rotation.x = 0; pm.position.y = 0; Music.duck(false); player.hp = player.maxHp; player.mp = player.maxMp; player.hurtT = 0;
    if(place.spawn) player.pos.set(place.spawn[0], 0, place.spawn[1]); else if(this.inAt && this.inAt[0] === place.key){ player.pos.set(this.inAt[1], 0, this.inAt[2]); player.yaw = this.inAt[3]; }
    enemies.forEach(e => { if(!e.dead){ e.hp = e.maxHp; e.pos.copy(e.home); e.state = e.boss || e.kind ? 'chase' : 'idle'; if(e.kind && !e.on) e.state = 'wait'; e.t = 0; e.kb.set(0,0,0); e.bar.style.display = 'none'; } }); canvas.focus(); } };
$('deathGo').addEventListener('click', () => Death.go());
$('deathNew').addEventListener('click', e => { const b = e.target; if(b.dataset.sure){ SAVE.clear(); location.reload(); } else { b.dataset.sure = 1; b.textContent = 'Lose the saved night? Click again'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Begin the night anew'; }, 3500); } });
window.addEventListener('keydown', e => { if(Death.on){ e.stopImmediatePropagation(); if(['KeyE','Enter','Space'].includes(e.code)){ e.preventDefault(); Death.go(); } } }, true);
for(const ev of ['pointerdown','keydown']) window.addEventListener(ev, () => { if(Music.ac && Music.ac.state === 'suspended' && !Pause.on) Music.ac.resume().catch(() => {}); }, true);

/* ================= pausing, settings, and keeping the night ================= */
const Pause = { on:false, held:[], set(on){ if(on === this.on || !started || ended || Death.on) return; this.on = on; $('pause').classList.toggle('on', on);
    if(on){ if(document.pointerLockElement) document.exitPointerLock(); for(const k in keys) keys[k] = false; this.held = [...Object.values(AUD), ...AMBEL, $('cardV')].filter(a => a && !a.paused); this.held.forEach(a => a.pause()); if(Music.ac) Music.ac.suspend().catch(() => {}); $('pauseS').textContent = SAVE.note(); $('pSave').disabled = !SAVE.quiet(); }
    else { this.held.forEach(a => a.play().catch(() => {})); this.held = []; if(Music.ac) Music.ac.resume().catch(() => {}); canvas.focus(); } } };
function applySet(){ Music.vol(SET.master*SET.music); for(const k in AUD) AUD[k].volume = Math.min(1, SET.master*SET.voice); const v = $('cardV'); if(v) v.volume = Math.min(1, SET.master*SET.voice);
  const pr = Math.min(window.devicePixelRatio || 1, 2)*SET.q; if(Math.abs(renderer.getPixelRatio() - pr) > .01){ renderer.setPixelRatio(pr); resize(); }
  for(const [id, k] of [['vMaster','master'],['vMusic','music'],['vVoice','voice'],['vAmb','amb']]){ const e = $(id); e.value = Math.round(SET[k]*100); e.nextElementSibling.textContent = e.value; } $('vQual').value = String(SET.q); $('vFps').value = String(SET.fps || 0); $('vStats').value = SET.stats ? '1' : '0'; $('vHand').value = String(SET.handWait); Stats.show(SET.stats);
  try { localStorage.setItem('agrippaSet', JSON.stringify(SET)); } catch(e){} }
for(const [id, k] of [['vMaster','master'],['vMusic','music'],['vVoice','voice'],['vAmb','amb']]) $(id).addEventListener('input', e => { SET[k] = e.target.value/100; applySet(); });
$('vQual').addEventListener('change', e => { SET.manualQ = true; SET.q = +e.target.value; applySet(); render(performance.now()/1000); });
$('vFps').addEventListener('change', e => { SET.fps = +e.target.value; applySet(); });
$('vHand').addEventListener('change', e => { SET.handWait = +e.target.value; applySet(); });
$('vStats').addEventListener('change', e => { SET.stats = e.target.value === '1'; applySet(); });
window.addEventListener('keydown', e => { if(e.code === 'F3'){ e.preventDefault(); SET.stats = !SET.stats; applySet(); } }, true);
$('pResume').addEventListener('click', () => Pause.set(false));
$('pSave').addEventListener('click', () => { const ok = SAVE.write(); $('pauseS').textContent = ok ? 'Saved.' : 'Not now: something is still happening. Try when it is quiet.'; });
$('pNew').addEventListener('click', e => { const b = e.target; if(b.dataset.sure){ SAVE.clear(); Guide.reset(); location.reload(); } else { b.dataset.sure = 1; b.textContent = 'Lose this night? Click again'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Start the night again'; }, 3500); } });
document.addEventListener('visibilitychange', () => { if(document.hidden && started && !ended) Pause.set(true); });
document.addEventListener('pointerlockchange', () => { if(!document.pointerLockElement && view === 'fp' && started && !ended && !dlg.lines && !modal && !sheetOpen && !caseOpen && !trans.on && !Pause.on && Pause.lockAt && performance.now() - Pause.lockAt > 400) Pause.set(true); if(document.pointerLockElement) Pause.lockAt = performance.now(); });

