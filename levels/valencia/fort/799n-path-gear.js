/* ================= Level 2, Act I: the gear in the wagon (Matt, 25 and 26 Dec; beyond brief L2-03) =================
   The wagon that answers the alarm carries three things. While it stands whole, "Search the wagon" at its tailboard takes all three, and he keeps them.
   If it is burnt first, the blast throws the three clear and each lies on the ground to be taken up (Matt, 27 Dec; player.gear.scat, where each lies):
     rodela   a round shield (models: source-assets/level-2/, converted to game/rodela.js, espada.js, daga.js)
     daga     an ear dagger (daga de orejas)
     espada   a Spanish sword (espada de pitones)
   Taking the rodela, from the wagon or from the ground, asks (Matt, 27 Dec): take it on his arm (the buckler goes to his pack), carry it, or leave it. Left, it lies where it was.
   Hands (player.gear, saved with the player): the right hand always holds one melee weapon (r); the left holds the buckler, the rodela, or nothing (l).
     While the left hand holds anything he cannot work the Will (F does nothing but say so). He empties it from the effects sheet (Tab).
     The rodela, raised (Q), stops a sentry's bolt however long it has been up; the buckler and the bare guard still have to be raised in time (799l).
   Weapons, against the dussack's cut and pace (LV.arm, read by engine/750-update.js):
     dussack  the cut, the pace, the reach as in Level 1
     espada   eight tenths of the cut, 1.3 times the pace
     daga     fifty-five hundredths of the cut, twice the pace, a shorter reach
   On taking the gear a prompt asks whether to take the Spanish sword in hand; the dussack then goes to his pack. From the sheet anything carried can be taken
   in hand, and a thing from the wagon that is not in a hand can be dropped for good (asked twice). The dussack and the buckler cannot be dropped. Selling comes later.
   The numbers, the names and every word on the sheet here are placeholders of Claude's, for Matt. */
{ const L2 = LEVEL.key === 'valencia', V3 = THREE.Vector3, pl = places.fortWall, W = FORT.w, WG = W.wagon;
  const ITEMS = FORT.gear = {
    dussack:{ hand:'r', name:'Dussack', slot:'Sidearm', desc:'A soldier\'s sidearm, ugly and honest. Three cuts in turn; hold Q to guard.', img:'dussack-card.jpg', dmg:1, quick:1, reach:2.7 },
    espada: { hand:'r', name:'Espada de pitones', slot:'Spanish sword', desc:'Lighter than the dussack. It cuts less deep, and comes round sooner.', dmg:.8, quick:1.3, reach:2.7, loot:true },
    daga:   { hand:'r', name:'Daga de orejas', slot:'Ear dagger', desc:'A hand knife. A small wound, twice as often, and from closer.', dmg:.55, quick:2, reach:2.1, loot:true },
    buckler:{ hand:'l', name:'Buckler', slot:'From Ruprecht\'s wagon', desc:'Raised at the last moment, it turns a blow.' },
    rodela: { hand:'l', name:'Rodela', slot:'Round shield', desc:'Raised, it stops a bolt from the wall.', loot:true } };
  const G = () => { let g = player.gear; if(!g) g = player.gear = { r:'dussack', l:null, own:['dussack'], bk:false, raid:false, scat:{} };
    if(fort.buckler && !g.bk){ g.bk = true; g.own.push('buckler'); g.l = 'buckler'; } return g; };
  FORT.left = () => L2 ? G().l : null; FORT.right = () => L2 ? G().r : 'dussack';
  const equip = id => { const g = G(), it = ITEMS[id]; if(!it || !g.own.includes(id)) return false; g[it.hand] = id; return true; };
  const putAway = () => { G().l = null; };
  const drop = id => { const g = G(), it = ITEMS[id]; if(!it || !it.loot || g.r === id || g.l === id || !g.own.includes(id)) return false; g.own = g.own.filter(k => k !== id); return true; };
  const take = () => { const g = G(); if(g.raid) return false; g.raid = true; for(const k of ['daga', 'espada']) if(!g.own.includes(k)) g.own.push(k); return true; };   // the rodela is asked about (shield, below)
  Object.assign(FORT, { equip, putAway, dropGear:drop, takeGear:take });
  if(L2){
    LV.arm = () => ITEMS[G().r] || ITEMS.dussack;
    // the Will needs an empty left hand
    const prevCast = LV.cast; LV.cast = () => { if(prevCast && prevCast()) return true; if(!G().l) return false; if(player.sigil) toast('His left hand is full.', 1400); return true; };

    // ---- the models, beside the dussack wherever it is drawn: in his fist overhead, at his hip, and in the first-person hand. The group's +y runs up the blade from the grip
    const geo = {}, mats = new THREE.MeshLambertMaterial({ vertexColors:true }), has = window.MODEL_DUSSACK && window.MODEL_ESPADA && window.MODEL_DAGA;
    const blade = (id, MODEL, len, grip) => { const m = new THREE.Mesh(geo[id] || (geo[id] = unpackModel(MODEL, 0, 1.2)), mats); m.scale.setScalar(len); m.position.y = -grip*len; m.castShadow = true; m.visible = false; return m; };
    const sets = has ? [sword3, typeof AGR !== 'undefined' && AGR && AGR.hip, swordFP].filter(Boolean).map(grp => { const s = { dussack:grp.children[0], espada:blade('espada', MODEL_ESPADA, 1, .1), daga:blade('daga', MODEL_DAGA, .42, .2) }; grp.add(s.espada, s.daga); return s; }) : [];
    let shownR = '';
    // ---- the wagon's tailboard
    const tail = new V3(), spot = { place:pl.key, pos:tail, r:1.9, on:() => (WG.state === 2 || WG.state === 3) && !G().raid, label:() => 'Search the wagon',
      act(){ if(!take()) return; toast('In the wagon: a rodela, an ear dagger, a Spanish sword.', 3600);
        sword(() => shield(() => { G().scat.rodela = [+tail.x.toFixed(2), +tail.z.toFixed(2)]; })); } };
    interactables.push(spot);
    const sword = then => ask('', 'Take the Spanish sword in hand? The dussack goes to his pack.', ['Take it in hand', 'Carry it'], i => { if(i === 0) equip('espada'); if(then) setTimeout(then, 60); });
    // the rodela: on his arm, in his pack, or left where it is (left() says what leaving means here)
    const shield = left => ask('', 'The rodela. Take it on his arm? The buckler goes to his pack.', ['Take it on his arm', 'Carry it', 'Leave it'], i => { const g = G(); if(i === 2){ if(left) left(); return; } if(!g.own.includes('rodela')) g.own.push('rodela'); delete g.scat.rodela; if(i === 0) equip('rodela'); });
    // ---- thrown clear by the blast: where each lands, about the wreck; a mesh on the ground and a prompt for each
    const LAND = { rodela:[-4.6, -3.4], daga:[3.2, -4.4], espada:[5.2, 2.2] }, WORD = { rodela:'Take up the rodela', daga:'Take up the dagger', espada:'Take up the Spanish sword' };
    const lying = { espada:has ? blade('espada', MODEL_ESPADA, 1, .5) : null, daga:has ? blade('daga', MODEL_DAGA, .42, .5) : null,
      rodela:window.MODEL_RODELA ? new THREE.Mesh(unpackModel(MODEL_RODELA, 0, 1.2), new THREE.MeshLambertMaterial({ vertexColors:true, color:0x8f8a80 })) : null };
    for(const k in lying){ const grp = new THREE.Group(), m = lying[k]; pl.group.add(grp); grp.visible = false; if(m){ m.visible = true; m.castShadow = false; grp.add(m); if(k === 'rodela'){ m.scale.setScalar(.6); m.rotation.z = -Math.PI/2; m.position.set(-.3, 0, 0); } else { m.rotation.z = Math.PI/2; m.position.x += m.scale.x*.5; m.position.y = .03; } } else box(.4, .05, .1, M.iron, 0, .03, 0, grp, false);
      grp.rotation.y = k.length*1.3; lying[k] = grp;
      interactables.push({ place:pl.key, pos:grp.position, r:1.5, on:() => !!(G().scat && G().scat[k]), label:() => WORD[k], act(){ if(k === 'rodela') return shield(); const g = G(); delete g.scat[k]; if(!g.own.includes(k)) g.own.push(k); if(k === 'espada') sword(); } }); }
    WG.onBlast.push(x => { const g = G(); if(g.raid) return; g.raid = true; g.scat = {}; const wx = WG.g.position.x, wz = WG.g.position.z; for(const k in LAND) g.scat[k] = [+(wx + LAND[k][0]).toFixed(2), +clamp(wz + LAND[k][1], -6.5, 5.6).toFixed(2)]; });
    LV.tick.push(() => { const g = G();
      if(shownR !== g.r){ shownR = g.r; for(const s of sets) for(const k in s) s[k].visible = k === g.r; if(player.sword) $('gArm').textContent = (ITEMS[g.r] || ITEMS.dussack).name; }
      if(place === pl && WG.g.visible) tail.set(WG.at.search[0] - .55, 0, 0).applyMatrix4(WG.wg.matrixWorld).setY(0);
      if(place === pl) for(const k in lying){ const at = g.scat && g.scat[k]; lying[k].visible = !!at; if(at) lying[k].position.set(at[0], 0, at[1]); } });

    // ---- the effects sheet: what is in each hand, what is carried, and the buttons
    let sure = '';
    const btn = (act, text) => `<button data-gear="${act}">${text}</button>`;
    LV.arms = it => { const g = G(), row = (id, state, btns) => { const d = ITEMS[id]; return it(true, d.hand === 'r' ? 'arms' : 'shield', d.name, d.desc, d.img || '', d.slot + ' · ' + state) + (btns ? `<div class="gb">${btns}</div>` : ''); };
      const carried = id => row(id, 'carried', btn('equip:' + id, 'Take in hand') + (ITEMS[id].loot ? btn('drop:' + id, sure === id ? 'Drop it for good?' : 'Drop') : ''));
      const rs = g.own.filter(k => ITEMS[k].hand === 'r' && k !== g.r), ls = g.own.filter(k => ITEMS[k].hand === 'l' && k !== g.l);
      return (player.sword ? row(g.r, 'in his right hand') : it(false, 'arms', '', '', '', 'Sidearm')) + rs.map(carried).join('')
        + `<h3>Left hand</h3>` + (g.l ? row(g.l, 'in his left hand', btn('away', 'Put away')) + `<div class="gn">While his left hand is full he cannot work the Will.</div>` : `<div class="gn">Empty. The Will is his to use.</div>`) + ls.map(carried).join(''); };
    $('sheetG').addEventListener('click', e => { const b = e.target.closest('[data-gear]'); if(!b) return; const [act, id] = b.dataset.gear.split(':');
      if(act === 'equip'){ equip(id); sure = ''; } else if(act === 'away'){ putAway(); sure = ''; } else if(act === 'drop'){ if(sure === id){ drop(id); sure = ''; } else sure = id; }
      renderSheet(); });
  }
}
