const journal = [];
function refreshKnow(){ const c = {}; journal.forEach(j => c[j.cat] = (c[j.cat]||0)+1);
  $('know').textContent = journal.length ? 'Knowledge — ' + Object.keys(c).map(k => k + ' ' + c[k]).join(' · ') : 'Knowledge — none yet'; }
function lore(cat, title, text, xp=15){
  if(journal.some(j => j.title === title)) return false;
  journal.push({cat,title,text}); refreshKnow();
  const d = document.createElement('div'); d.className = 'e'; d.innerHTML = '<i></i><b></b><span></span>';
  d.children[0].textContent = cat; d.children[1].textContent = title; d.children[2].textContent = text; $('jList').appendChild(d);
  gainXp(xp); return true;
}

/* ---------- side quest: What the Sexton Buried ---------- */
let sq = 0, found = 0;
function refreshSide(){
  const t = [null,
    'The sexton\'s spade leans against a pillar in the cathedral.',
    'Dig beneath the dead elm in the churchyard' + (gate.open ? '.' : ' — once its gate is open.'),
    'Descend into the crypt beneath the elm.',
    `Search the crypt (${found} of 3).`,
    'Done. You carry what the Dominicans buried.'][sq];
  $('side').style.display = t ? 'block' : 'none'; if(t){ $('sTitle').textContent = 'Side quest · What the Sexton Buried'; $('sText').textContent = t; }
}
function setSq(n){ if(n > sq){ sq = n; refreshSide(); } }

/* ---------- stained glass, after Dürer ---------- */
const LEAD = '#0a0705';
