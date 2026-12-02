// talk on the road: short exchanges that play as the two of them walk, without stopping the game
const SB = 'Sebastian';
const banters = [
  { zone:[0,34,5], lines:[[SB,'Why the army, truly? A licentiate could be dining with a bishop.'],[AG,'Bishops dine at home. The Emperor\'s army goes to Italy, and Spain, and anywhere there is a library I have not seen.'],[SB,'You enlisted for the books.'],[AG,'And you for the bread. Between us we make one honest soldier.']] },
  { zone:[0,-17,7], lines:[[SB,'Two hundred and fifty years, and they have built a choir and half a tower.'],[AG,'They will finish it.'],[SB,'At a stone a year. God is patient. I notice His builders are too.']] },
  { zone:[0,6,5], lines:[[SB,'My uncle says a man is saved by grace or not at all, and nothing he does can buy it.'],[AG,'And what do you say?'],[SB,'That it is a hard thing to tell a hungry man. But I should like to believe it. It would be restful.']] },
  { zone:[-27,-10,7], on:() => stage >= 2, lines:[[SB,'Your abbot looked at me as though he were reading the back of my skull.'],[AG,'He reads everything. It is his chief fault.'],[SB,'What did he give you? You came away holding your hand as if it were scalded.'],[AG,'Advice. It is much the same thing.']] },
  { zone:[28,-4,6], on:() => stage < 3, lines:[[SB,'I do not like this. Crows do not gather at night.'],[AG,'Then they are not here for the night.'],[SB,'That is not a comfort, Heinrich.']] },
  { on:() => hasLore('The Ledger of the Condemned'), lines:[[SB,'You are very quiet.'],[AG,'I have read an account book. Every woman they burned owned something.'],[SB,'Wickedness may be rich as well as poor.'],[AG,'It may. But it is not usually so tidy about the division.']] },
  { zone:[35,12,5], lines:[[SB,'When this is over I shall go to Wittenberg. There is a new university there, and my uncle has the ordering of it.'],[AG,'To teach?'],[SB,'To be told what is true, by men who are certain. You cannot think how I long for that.'],[AG,'I can. I think it is the most dangerous wish a clever man can have.']] },
  { on:() => jq >= 1, lines:[[SB,'That was a Jew.'],[AG,'That was Jakob. He taught me more Hebrew on that stair than Paris did in a year.'],[SB,'I say nothing against him. Only that men are watched for less.'],[AG,'Then let them watch. I should like to be watched doing something worth the trouble.']] },
  { on:() => sight.seen && stage < 5, lines:[[AG,'You knew the friar by his walk.'],[SB,'My family is thick with churchmen. A kinsman of mine stands high among the Augustinians, and the Augustinians keep a careful watch on the Preachers.'],[AG,'And what does your kinsman say of this one?'],[SB,'That Konrad is nobody. A lecturer in logic, sent here to be useful. And nobody hands a nobody the key of a churchyard and a purse for hired men unless somebody wants a thing done and not signed.']] }
];
let bq = null, bWait = 4;
const banterEl = document.createElement('div'); banterEl.id = 'banter'; $('hud').appendChild(banterEl);
function showBanter(){ const l = bq.b.lines[bq.i]; banterEl.innerHTML = '<b></b><span></span>'; banterEl.firstChild.textContent = l[0]; banterEl.lastChild.textContent = l[1]; banterEl.style.opacity = 1; bq.t = 1.7 + l[1].length*.058; }
const ROAD = [[0,4.7,13.3,15.2],[0,5.45,7.1],[0,6.3,7.85],[0,4.3,8.1,13.0],[0,4.5,7.0],[0,3.0,8.5,11.8],[0,7.05,8.3,15.4],[0,1.6,8.1,12.25],[0,2.58,11.77,14.2]];
banters.forEach((b,k) => b.audio = { src:'road-'+(k+1)+'.mp3', cues:ROAD[k] });
function endBanter(){ if(bq && bq.a){ bq.a.pause(); Music.duck(false); } bq = null; bWait = 7; banterEl.style.opacity = 0; }
function updateBanter(dt){
  if(bq){ if(place.key !== 'town'){ endBanter(); return; }
    if(dlg.lines || modal){ if(bq.a && !bq.a.paused) bq.a.pause(); return; }
    if(bq.a){ const a = bq.a, c = bq.b.audio.cues;
      if(a.ended){ endBanter(); return; }
      if(a.paused){ a.play().catch(() => {}); Music.duck(true); }
      let k = 0; while(k+1 < c.length && a.currentTime >= c[k+1] - .05) k++;
      if(k !== bq.i){ bq.i = k; showBanter(); } return; }
    if(bq.loading) return;
    bq.t -= dt; if(bq.t <= 0){ bq.i++; if(bq.i >= bq.b.lines.length) endBanter(); else showBanter(); } return; }
  if(!metSeb || fin.done || place.key !== 'town' || dlg.lines || modal || trans.on || ended) return;
  bWait -= dt; if(bWait > 0 || enemies.some(e => !e.dead && (!e.place || e.place === 'town') && ['chase','windup','recover','stagger','flee'].includes(e.state))) return;
  for(const b of banters){ if(b.done || (b.on && !b.on())) continue; if(b.zone && Math.hypot(player.pos.x-b.zone[0], player.pos.z-b.zone[1]) > b.zone[2]) continue;
    b.done = true; const q = bq = {b, i:0, t:0, a:null, loading:!!b.audio}; showBanter();
    if(b.audio){ try { const a = setSrc(aud('banter'), b.audio.src); try { a.currentTime = 0; } catch(e){} a.play().then(() => { if(bq === q){ q.a = a; Music.duck(true); } else a.pause(); q.loading = false; }).catch(() => { q.loading = false; }); } catch(e){ q.loading = false; } }
    break; }
}
refreshJakob();

/* ================= ambience: fires that rise as you come up to them, horses, the taproom, the castle's whispers ================= */
const Amb = (() => {
  const OUT = { town:1, poenari:1, pass:1, hollow:1, row:1, rock:1, ward:1, ramp:1, chapel:1 }, EERIE = { prison:.6, cave:.6, chapel:.7, lord:.8, rock:.9, ramp:.9, hall:1, ward:1.1, garr:1.7, kitch:1.7 };
  const el = src => { const a = new Audio(); a.preload = 'auto'; a.dataset.src = src; a.src = media(src); a.volume = 0; AMBEL.push(a); return a; };
  // a loop on two players, the tail of one laid under the head of the next
  const loop = src => ({ src, a:null, b:null, v:0, x:1, idle:0 });
  const L = { pit:[loop('amb-pit-1.mp3'), loop('amb-pit-2.mp3')], hearth:[loop('amb-hearth-1.mp3'), loop('amb-hearth-2.mp3')], tavern:[loop('amb-tavern.mp3')], cath:[Object.assign(loop('music-cathedral.mp3'), { top:true })] };
  const shots = {}; let em = null, key = '', horseT = 3, horseEl = null, horseE = null, pourEl = null, pourT = 0, nearBar = false, eerieT = 14, eerieEl = null, last = -1;
  const fall = (d, r0, r1) => { const t = Math.min(1, Math.max(0, (r1 - d)/(r1 - r0))); return t*t*(3 - 2*t); };
  const keyOf = o => { for(let g = o; g; g = g.parent) for(const k in places) if(places[k].group === g) return k; return 'town'; };
  const runLoop = (lp, target, dt) => { target *= SET.master*(lp.top ? SET.music : SET.amb); lp.v += (target - lp.v)*Math.min(1, dt*3); if(lp.v < .004 && target === 0){ lp.v = 0; lp.idle += dt; if(lp.idle > 1.5 && lp.a && !lp.a.paused){ lp.a.pause(); if(lp.b) lp.b.pause(); } return; } lp.idle = 0;
    if(!lp.a){ lp.a = el(lp.src); lp.b = el(lp.src); } if(lp.a.paused && lp.b.paused){ lp.x = 1; try { lp.a.currentTime = lp.top ? 0 : Math.random()*4; } catch(e){} lp.a.play().catch(() => {}); }
    const X = 1.4, cur = lp.a, d = cur.duration; if(d && cur.currentTime > d - X && lp.b.paused){ try { lp.b.currentTime = 0; } catch(e){} lp.b.play().catch(() => {}); lp.x = 0; }
    if(lp.x < 1 && !lp.b.paused){ lp.x = Math.min(1, lp.x + dt/X); cur.volume = Math.min(1, lp.v*(1 - lp.x)); lp.b.volume = Math.min(1, lp.v*lp.x); if(lp.x >= 1){ cur.pause(); lp.a = lp.b; lp.b = cur; } } else cur.volume = Math.min(1, lp.v); };
  const shot = (src, vol) => { const a = shots[src] || (shots[src] = el(src)); try { a.currentTime = 0; } catch(e){} a.volume = Math.min(1, vol*SET.master*SET.amb); a.play().catch(() => {}); return a; };
  const pick = (name, n) => { let k; do k = 1 + Math.floor(Math.random()*n); while(n > 1 && k === last); last = k; return `amb-${name}-${k}.mp3`; };
  function update(dt){ if(!started || ended){ for(const k in L) for(const lp of L[k]) runLoop(lp, 0, dt); return; }
    if(!em){ em = { f:[], h:[] }; AMBF.forEach(e => { e.key = keyOf(e.root); if(!em.f.some(o => o.key === e.key && Math.hypot(o.x-e.x, o.z-e.z) < 1.2)) em.f.push(e); }); em.f.forEach((e, i) => e.n = i%2); AMBH.forEach(e => { e.key = keyOf(e.root); em.h.push(e); }); }
    const k = place.key, px = player.pos.x, pz = player.pos.z, talk = dlg.lines || (bq && bq.a) ? .45 : 1, quiet = trans.on ? 0 : 1;
    if(k === 'town') yard(dt); if(k !== key){ if(key === 'print') leave(); key = k; eerieT = 9 + Math.random()*14; horseT = 1.5 + Math.random()*2.5; nearBar = false; }
    // fires: silent beyond about two body lengths, full at arm's length
    const t = { pit:[0,0], hearth:[0,0] }; for(const e of em.f){ if(e.key !== k) continue; const v = fall(Math.hypot(px-e.x, pz-e.z), 1.2, 4.6 + e.size), kind = OUT[k] ? 'pit' : 'hearth'; t[kind][e.n] = Math.max(t[kind][e.n], v); }
    L.pit.forEach((lp, i) => runLoop(lp, t.pit[i]*.6*talk*quiet, dt)); L.hearth.forEach((lp, i) => runLoop(lp, t.hearth[i]*.5*talk*quiet, dt)); runLoop(L.tavern[0], k === 'tavern' ? (dlg.lines ? .1 : .19)*quiet : 0, dt);
    // the cathedral and the lodge off its choir: the lute, in place of the organ, under speech when there is any
    runLoop(L.cath[0], (k === 'cathedral' || k === 'glass') && !Music.muted ? (dlg.lines || modal ? .1 : .34) : 0, dt);
    // horses: a snort or a stamp now and then while you stand by one
    let hv = 0, he = null; for(const e of em.h){ if(e.key !== k) continue; const v = fall(Math.hypot(px-e.x, pz-e.z), 1.4, 5.2); if(v > hv){ hv = v; he = e; } }
    if(horseEl && !horseEl.paused && horseE){ horseEl.volume = Math.min(1, fall(Math.hypot(px-horseE.x, pz-horseE.z), 1.4, 6)*.95*talk); }
    if(hv > .05){ horseT -= dt; if(horseT <= 0 && !(horseEl && !horseEl.paused)){ horseE = he; horseEl = shot(pick('horse', 5), hv*.95*talk); horseT = 7 + Math.random()*9; } } else horseT = Math.min(horseT, 2.5);
    // the bar: a pot drawn as you come up to it
    pourT -= dt; if(k === 'tavern'){ const d = Math.hypot(px-(TX+1), pz+3.6); if(d < 2.3 && !nearBar){ nearBar = true; if(pourT <= 0){ pourEl = shot(pick('pour', 2), .5*talk); pourT = 22; } } else if(d > 3.4) nearBar = false; }
    // the castle: something that is nearly a voice, seldom, and never over speech
    if(EERIE[k]){ eerieT -= dt; if(eerieT <= 0){ if(dlg.lines || modal || trans.on) eerieT = 6; else { eerieEl = shot(pick('eerie', 4), .85); eerieT = (32 + Math.random()*40)*EERIE[k]; } } }
    else if(eerieEl && !eerieEl.paused){ eerieEl.volume = Math.max(0, eerieEl.volume - dt*.6); if(eerieEl.volume <= .01) eerieEl.pause(); }
    if(k !== 'tavern' && pourEl && !pourEl.paused) pourEl.pause(); }
  // the press: the beater while the forme is inked, a sheet laid on the tympan, a sheet lifted off to the pile
  let beat = null, beatOn = false, bv = 0, pt = 0, nearYard = false, owlT = 0;
  function press(t){ const d = Math.hypot(player.pos.x-press0.x, player.pos.z-press0.z), v = (.35 + .65*fall(d, 2, 9))*(dlg.lines ? .45 : 1);
    if(t < pt){ beat = shot('amb-beater.mp3', 0); try { beat.currentTime = Math.random()*11; } catch(e){} beatOn = true; } if(pt < 1.7 && t >= 1.7){ beatOn = false; shot('amb-paper-1.mp3', v*.75); } if(pt < 7.4 && t >= 7.4) shot('amb-paper-2.mp3', v*.75);
    if(beat){ bv = Math.max(0, Math.min(1, bv + (beatOn ? .12 : -.07))); beat.volume = bv*Math.min(1, v + .1); if(!beatOn && bv <= 0 && !beat.paused) beat.pause(); } pt = t; }
  const press0 = { x:0, z:0 };
  function owl(vol){ shot('amb-owl-1.mp3', vol); }
  // coming up to the churchyard and its trees from the square: one owl, once, before you are among them
  function yard(dt){ owlT -= dt; const d = Math.hypot(player.pos.x-28, player.pos.z+12); if(d < 14 && !nearYard){ nearYard = true; if(owlT <= 0 && !dlg.lines){ shot('amb-owl-2.mp3', .7); owlT = 50; } } else if(d > 19) nearYard = false; }
  const leave = () => { if(beat && !beat.paused) beat.pause(); beatOn = false; pt = 0; };
  return { update, L, get em(){ return em; }, shots, press, press0, owl, yard, leave };
})();

/* ================= the print shop on the west row ================= */
const PX = 2100, PRN = 'Meister Kilian';
box(1.5,.08,.08,M.iron,-32.8,4.3,-3.6,town,false); box(.07,.9,1,M.wood,-32.2,3.75,-3.6,town,false); box(.09,.5,.5,glow(0xe9a544),-32.15,3.78,-3.6,town,false); box(.1,1,.8,winMat,-33.44,2.2,-.4,town,false);
const press = {};
