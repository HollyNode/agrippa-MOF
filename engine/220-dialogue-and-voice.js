const dlg = { lines:null, i:0, done:null, voice:null };
// one long-lived audio element per channel, started once inside a real key press or click, so that lines the game starts by itself are allowed to play in every browser
const AUD = {}, SIL = 'data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
function aud(tag){ if(!AUD[tag]){ AUD[tag] = new Audio(); AUD[tag].volume = SET.master*SET.voice; } return AUD[tag]; }
const SET = Object.assign({ master:1, music:1, voice:1, amb:1, q:1, fps:60, stats:false, handWait:4 }, (() => { try { return JSON.parse(localStorage.getItem('agrippaSet') || '{}'); } catch(e){ return {}; } })()), AMBEL = [];
// sound and cards are fetched ahead of need, in the order the night uses them, and played from memory once they are in
const BLOB = {}, MEDIA = ['open-narration.mp3', 'muster-sg-1.mp3', 'sergeantgotz-1.mp3', 'abbot-at-1.mp3', 'trithemius-1.mp3', 'dussack-card.jpg', 'dussack-card.mp4', 'meeting.mp3', 'amb-pit-1.mp3', 'amb-pit-2.mp3', 'amb-horse-1.mp3', 'amb-horse-2.mp3', 'amb-horse-3.mp3', 'amb-horse-4.mp3', 'amb-horse-5.mp3', 'amb-tavern.mp3', 'amb-pour-1.mp3', 'amb-pour-2.mp3', 'road-1.mp3', 'road-2.mp3', 'road-3.mp3', 'road-4.mp3', 'road-5.mp3', 'road-6.mp3', 'road-7.mp3', 'road-8.mp3', 'road-9.mp3', 'abbot-at-8.mp3', 'jakob-1.mp3', 'mothergriet-1.mp3', 'mothergriet-2.mp3', 'muster-sg-6.mp3', 'sergeantgotz-2.mp3', 'trithemius-2.mp3', 'narragonien.jpg', 'shipcut.jpg', 'spiegel.jpg', 'amb-owl-1.mp3', 'amb-owl-2.mp3'], MEDIA2 = ['amb-hearth-1.mp3', 'amb-hearth-2.mp3', 'chain.mp3', 'family.mp3', 'free.mp3', 'hooks.mp3', 'jakob-2.mp3', 'jakob-3.mp3', 'konrad.mp3', 'overstolz.mp3', 'read.mp3', 'stand.mp3', 'til.mp3', 'v-crypt.mp3', 'v-glass.mp3', 'v-gouges.mp3', 'v-ledger.mp3', 'v-receipt.mp3', 'v-sight.mp3', 'v-stair.mp3', 'v-tempel.mp3', 'v-tray.mp3', 'v-watch.mp3', 'dracole.jpg', 'emeis-wolf.jpg', 'emeis.jpg', 'libfender.png', 'libfire.png', 'vlad-letter.jpg', 'vlad-portrait.jpg', 'wolf-card.jpg', 'wolf-card.mp4', 'vr-1.mp3', 'vr-14.mp3', 'vr-2.mp3', 'vr-3.mp3', 'vr-4.mp3', 'vr-5.mp3', 'vr-6.mp3', 'vr-7.mp3', 'vr-after.mp3', 'vr-court.mp3', 'vr-father.mp3', 'vr-stakes.mp3', 'amb-eerie-1.mp3', 'amb-eerie-2.mp3', 'amb-eerie-3.mp3', 'amb-eerie-4.mp3', 'amb-beater.mp3', 'amb-paper-1.mp3', 'amb-paper-2.mp3', 'music-cathedral.mp3'], LOADED = { n:0, of:91, busy:false };
const media = src => BLOB[src] || src;
// fetched one at a time with a breath between, so the first minute is not spent fighting the downloads; the files for later in the night wait until play has settled
(() => { const get = f => { LOADED.busy = true; return fetch(f).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { BLOB[f] = URL.createObjectURL(b); }).catch(() => {}).then(() => { LOADED.n++; LOADED.busy = false; }); };
  const idle = (fn, ms) => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout:3000 }) : fn()), ms);
  let i = 0, j = 0; const next = () => { if(i < MEDIA.length){ get(MEDIA[i++]).then(() => idle(next, 250)); } else if(j < MEDIA2.length){ if(!started || performance.now() < late0){ setTimeout(next, 2000); return; } get(MEDIA2[j++]).then(() => idle(next, 1200)); } }; let late0 = Infinity; if(LEVEL.key !== 'cologne') return; const arm = setInterval(() => { if(started){ late0 = performance.now() + 75000; clearInterval(arm); } }, 500); setTimeout(next, 1500); })();
function setSrc(a, src){ if(a.dataset.src !== src){ a.src = media(src); a.dataset.src = src; } a.muted = false; return a; }
function bless(){ for(const t of ['voice','clip','banter','nar']){ const a = aud(t); if(a.blessed || a.dataset.src) continue; a.blessed = true; try { a.muted = true; a.dataset.src = 'sil'; a.src = SIL; const p = a.play(); if(p && p.then) p.then(() => { if(a.dataset.src === 'sil'){ a.pause(); a.dataset.src = ''; a.muted = false; } }).catch(() => { if(a.dataset.src === 'sil'){ a.dataset.src = ''; a.muted = false; a.blessed = false; } }); } catch(e){} } }
window.addEventListener('pointerdown', bless, true); window.addEventListener('keydown', bless, true); window.addEventListener('touchend', bless, true);
let voiceEl = null;
function stopVoice(){ if(voiceEl){ voiceEl.pause(); } dlg.voice = null; Music.duck(false); }
// Every conversation has an id. Its recording, if it has one, is looked up by that id in the level's voice data (levels/<level>/data/voice.json);
// a recording passed in the call wins, which is how the few conversations whose audio depends on the state of the game still choose theirs.
const VOICES = { cologne:VOICE_COLOGNE, valencia:VOICE_VALENCIA };
function say(id, lines, done, voice){ if(typeof id !== 'string'){ voice = done; done = lines; lines = id; id = null; } if(voice === undefined && id) voice = VOICES[LEVEL.key][id];
  dlg.id = id; dlg.lines = lines; dlg.i = 0; dlg.done = done; dlg.voice = null;
  if(voice){ try { if(!voiceEl){ voiceEl = aud('voice');
        voiceEl.addEventListener('timeupdate', () => { const v = dlg.voice; if(!v || !dlg.lines) return; const nx = v.cues[dlg.i+1]; if(nx !== undefined && voiceEl.currentTime >= nx - .05) advance(true); });
        voiceEl.addEventListener('ended', () => { if(dlg.voice && dlg.lines) setTimeout(() => { if(dlg.voice && dlg.lines) advance(true); }, 500); }); }
      setSrc(voiceEl, voice.src); dlg.voice = voice; try { voiceEl.currentTime = voice.cues[0]; } catch(e){} if(voiceEl.readyState < 1){ const t0 = voice.cues[0]; voiceEl.addEventListener('loadedmetadata', () => { if(dlg.voice === voice && dlg.i === 0 && Math.abs(voiceEl.currentTime - t0) > .3) voiceEl.currentTime = t0; }, { once:true }); } const pr = voiceEl.play(); if(pr && pr.catch) pr.catch(e => { if(dlg.voice === voice && !(e && e.name === 'AbortError')) dlg.voice = null; }); Music.duck(true); } catch(e){ dlg.voice = null; } } showLine(); $('dialog').style.display = 'block'; if(document.pointerLockElement) document.exitPointerLock(); }
function showLine(){ const l = dlg.lines[dlg.i]; $('dWho').textContent = l[0]; $('dTxt').textContent = l[1]; if(l[2]){ dlg.plate = true; showPlate(l[2]); } }
function advance(auto){ if(!dlg.lines) return; dlg.i++;
  if(dlg.voice && auto !== true && dlg.i < dlg.lines.length){ try { voiceEl.currentTime = dlg.voice.cues[dlg.i]; if(voiceEl.paused) voiceEl.play().catch(() => {}); } catch(e){} }
  if(dlg.i >= dlg.lines.length){ const d = dlg.done; dlg.lines = null; stopVoice(); dlg.plate = false; hidePlate(); $('dialog').style.display = 'none'; if(d) d(); } else showLine(); }
$('dialog').addEventListener('click', e => { e.stopPropagation(); advance(); });

let stage = 0, ended = false, started = false;
let stair = 0, fall = 0, ambush = 0, bath = 0;

// a question with numbered answers (the keys 1 to 9, or a click), and the short audio clips some answers play. Moved here from Level 1's lodging (brief L2-02, A1), unchanged
let askOpen = null;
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

/* a list of topics to talk about (brief L2-02, A2), built on ask(). A topic is { label, id, lines } (played with say) or { label, id, play(done) }, with on() if it is offered only sometimes.
   topics(key, who, q, list, done) shows the topics not yet heard and "Leave"; a chosen topic plays and the list comes back without it. When none is left the list
   does not open: topics() returns false and done(false) is called. Leaving calls done(true). What has been heard is kept by key in topicsHeard, which the save keeps.
   topicsLeft(key, list) is what a "talk to" prompt checks so that it is offered only while there is something left to say. Vlad's two questions are the precedent; they do not use this. */
const topicsHeard = {};
function topicsLeft(key, list){ const h = topicsHeard[key] || []; return list.filter(t => !h.includes(t.id) && (!t.on || t.on())); }
function topics(key, who, q, list, done){
  const left = topicsLeft(key, list).slice(0, 8);                      // ask() answers to the keys 1 to 9: eight topics and "Leave"
  if(!left.length){ if(done) done(false); return false; }
  ask(who, q || '', left.map(t => t.label).concat('Leave'), i => {
    if(i >= left.length){ if(done) done(true); return; }
    const t = left[i]; (topicsHeard[key] = topicsHeard[key] || []).push(t.id);
    const back = () => topics(key, who, q, list, done);
    if(t.play) t.play(back); else say(t.id, t.lines, back); });
  return true;
}
