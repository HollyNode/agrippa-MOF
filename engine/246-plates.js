/* ================= pictures shown during talk =================
   A line of talk may name a picture in its third place (engine/220, showLine); it stays up until the talk ends.
   If the name is a thing in this level's ephemera, the thing itself is held up, shut, in the picture's place (engine/245-in-hand.js).
   Each level adds its own flat pictures: PLATES[key] = [file, caption], or a function in plateFrom that answers [file, caption] for a key. */
const PLATES = {}, plateFrom = []; let plateT = 0;
function showPlate(key){ if(Hand.has(key)){ $('plate').style.display = 'none'; Hand.take(key, { own:false, shut:true }); return; }
  let src, cap; if(PLATES[key]) [src, cap] = PLATES[key]; else { for(const f of plateFrom){ const r = f(key); if(r){ [src, cap] = r; break; } } if(!src) return; }
  $('plateImg').src = media(src); $('plateCap').textContent = cap; $('plate').style.display = 'block'; }
function hidePlate(){ clearTimeout(plateT); $('plate').style.display = 'none'; Hand.hush(); }
$('plate').addEventListener('click', () => { if(!dlg.lines) hidePlate(); });
