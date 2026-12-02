// ---- reward cards ----
let cardOpen = null;
function showReward(o){ const el = $('rcard'), v = $('cardV'); cardOpen = { done:o.done, t:performance.now() }; modal = true; if(document.pointerLockElement) document.exitPointerLock();
  $('cardT').textContent = o.label || ''; $('cardH').textContent = o.hint || 'E — take it up'; el.className = o.wide ? 'on wide' : 'on'; v.poster = o.poster ? media(o.poster) : ''; if(v.dataset.src !== o.src){ v.src = media(o.src); v.dataset.src = o.src; }
  try { v.currentTime = 0; } catch(e){} const pr = v.play(); if(pr && pr.catch) pr.catch(() => {}); Music.duck(true);
  const c = cardOpen; v.onended = () => { if(cardOpen !== c) return; el.classList.add('rdy'); setTimeout(() => { if(cardOpen === c) closeReward(true); }, 3200); };
  setTimeout(() => { if(cardOpen === c && !c.closing) el.classList.add('rdy'); }, 2500); }
function closeReward(force){ const c = cardOpen; if(!c || c.closing || (!force && performance.now() - c.t < 1300)) return; c.closing = true; const el = $('rcard'); el.classList.add('out');
  setTimeout(() => { $('cardV').pause(); el.className = ''; cardOpen = null; modal = false; Music.duck(false); if(c.done) c.done(); }, 560); }
$('rcard').addEventListener('click', e => { e.stopPropagation(); closeReward(); });
let plateT = 0;
function hidePlate(){ clearTimeout(plateT); $('plate').style.display = 'none'; }
$('plate').addEventListener('click', () => { if(!dlg.lines) hidePlate(); });

/* ================= the scholar's lodging ================= */
const LX = 600, spinners = [];
let modal = false;
