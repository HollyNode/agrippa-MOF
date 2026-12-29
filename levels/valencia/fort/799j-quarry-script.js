/* ================= Level 2, Act I: the quarry's script (brief L2-02, stage Q-D) =================
   Every line here is the brief's, word for word. None is recorded: there is no entry for any of these ids in levels/valencia/data/voice.json.
   The spine     quarry-01 on arriving; fort-01 at the sand table; fort-02 walking from the table toward the wagon; fort-03 on using Ruprecht (he arms Agrippa);
                 quarry-02 as he first spans the bow; fort-04 when the third mark is hit; then the south path will let him leave, and asks first.
   Optional      Sebastian at the fire (four topics); one conversation each with Juanetin, Landulph, Barrientos, Perotti, Guillem, Pau and Stephen;
                 Monsieur on the Needle, and after him the shell-stone; Ruprecht's wager.
   What is remembered is in fort.said (796) and topicsHeard (engine), both saved; the shell-stone is player.shellStone, which belongs to the man and not to the fort,
   so it leaves this act and this level with him. Where people stand follows from what has been said, so a save taken up again puts them right.
   Who moves: Sebastian walks in with Agrippa, goes to the log, rises to walk with him from the table toward the wagon, and goes back. After fort-01 Landulph goes
   to his bag by the fire and Barrientos to stand apart by the horses, with the roll of drawings Agrippa has handed him.
   Mine, not the brief's (for Matt): the words on the prompts ('Speak with ...', 'The sand table', 'The black dog', 'Look at the broken edge', 'Go down' / 'Stay');
   ten bolts with the bow; and that the lane never runs dry, so no one is left unable to finish (the quiver is made up to ten whenever it is empty here, and on leaving). */
{ const L2 = LEVEL.key === 'valencia', X = VQX, Q = FORT.q, P = FORT.people, V3 = THREE.Vector3, S = P.sebastian, said = id => fort.said[id], QK = 'fortQuarry';
  const AGR = 'Agrippa', SEB = 'Sebastian';
  const L = {
    'quarry-01': [[SEB, `Fires. Germans. And nobody has hanged us. We are in time.`], [AGR, `By a day.`], [SEB, `A day is in time. I am going to sit down on something that is not a horse.`]],
    'fort-01': [[BARRIENTOS, `The scholar. You have the Andorra drawings?`], [AGR, `Here, Captain. In Catalan, as ordered.`], [JUANETIN, `There. My grandfather's roof is under that wall. Tonight I sleep beneath it.`],
      [LANDULPH, `Tonight you sleep wherever Cornelius says you may. It is his device.`], [AGR, `It is the fort's own. A place that size must drink. Find where it drinks and you have found its door.`],
      [BARRIENTOS, `And if the door is shut?`], [AGR, `Then I come back wet, Captain, and you may storm the wall as you wished to.`]],
    'fort-02': [[SEB, `The Castilian does not like you.`], [AGR, `He does not like being told to wait. No soldier does.`], [SEB, `He was not looking at you like a soldier. He was counting.`]],
    'fort-03': [[RUPRECHT, `The pair from Cologne. Late, and alive. Which of you is the one who reads?`], [AGR, `I am.`], [RUPRECHT, `Then this is yours before it is anyone's. First one off your pattern. Those mountain smiths can file, I'll give them that.`],
      [RUPRECHT, `Now show me the sword. Hm. Cologne work. Honest, and too light for you.`], [AGR, `It has served.`], [RUPRECHT, `Against men on foot. Wait until one comes at you on a horse. Then come and talk to me about light.`]],
    'quarry-02': [[RUPRECHT, `Claws over the string. Wind till the nut takes it. Lay the bolt. Now the skin. Don't snatch at it.`]],
    'fort-04': [[RUPRECHT, `You think before you loose. Most men loose and then think. Keep the bow. Bring it back or bring me its price.`]],
    'quarry-03': [[SEB, `Forty-one days. I counted them on the saddle.`], [AGR, `Götz went by sea, with his officers and the old soldiers. We had a horse each and a date.`], [SEB, `And a rope if we missed it. "Deserters, to be hunted." They read it out twice in case we were slow.`],
      [AGR, `We were not slow.`], [SEB, `You were not slow. I was following the man who could read the milestones.`]],
    'quarry-04': [[SEB, `I still don't see why they sent a recruit over the mountains to a forge.`], [AGR, `The drawings were in German and Latin, and the smiths read Catalan. A captain heard me arguing with a priest at an inn and decided I was useful.`],
      [SEB, `A valley nobody owns, with hammers going all night. I did not like it.`], [AGR, `Nor did I. I liked the drawings. That is what I did not like.`]],
    'quarry-05': [[SEB, `They put us together at the muster because we were standing next to each other.`], [AGR, `Götz pairs every new man. One watches while the other sleeps.`], [SEB, `And which am I?`], [AGR, `The one who watches. I had thought that was settled somewhere in France.`]],
    'quarry-06': [[AGR, `I wrote to Landulph from the road that I misliked it. A lord who needs foreigners to take a fort from his own people.`], [SEB, `You came anyway.`], [AGR, `I had a date and a rope, the same as you. And I wanted to see whether it could be done.`], [SEB, `It's the second one that worries me.`]],
    'quarry-07': [[JUANETIN, `When I have my own again, Cornelius, no man here goes home poor. Land, for those who want it. I have said so to all of them.`], [AGR, `And those who hold the land now?`], [JUANETIN, `Hold it of me. They have forgotten. Tonight reminds them.`]],
    'quarry-08': [[LANDULPH, `Lint, a saw, a flask of something the Catalans drink. I came to Paris to learn physic and I am going to end by practising it in a ditch.`], [AGR, `You could have stayed in Paris.`], [LANDULPH, `So could you. We are very bad at staying.`]],
    'quarry-09': [[BARRIENTOS, `The drawings. Who has read them besides you?`], [AGR, `The smiths who worked from them. The smith here. Why?`], [BARRIENTOS, `I like to know how many men know a thing. Go and get your arms.`]],
    'quarry-10': [[PEROTTI, `The men who cut this prayed here. Not to anyone I could name to my bishop.`], [AGR, `You are a long way from a cloister, Brother.`],
      [PEROTTI, `I am where the dying will be. There is a new master of the Holy Office in Castile this year, and another in Aragon, and each watches the other's door. A poor friar does well to be out of doors himself.`]],
    'quarry-11': [[GUILLEM, `You're the Germans' clever one. Then tell me. My father paid the bad customs to a lord like yours. The King's sentence ended them. Twenty years we have had it.`], [AGR, `I know nothing of your customs.`],
      [GUILLEM, `No. You know a wall and a way in. I hold his mules, sir. I do not hold with him. Remember there was one who said so before.`]],
    'quarry-12': [[PAU, `They cut the city out of this hole. Wall, market, the place where they killed the beasts. Then the church, after.`], [AGR, `And left that standing.`],
      [PAU, `So God could see how deep they'd gone. That's what my grandfather said. Go up it, if they'll let you. The stone's full of the sea up there.`]],
    'quarry-13': [[STEPHEN, `I can carry that, master. I can carry anything. I carried for the smith till he said I talked.`], [AGR, `Do you talk?`], [STEPHEN, `Only when there's something to say, master. There's nearly always something.`]],
    'quarry-14': [[AGR, `You.`], [MONS, `You climbed. Good. I had begun to think you would stand at that table all night being clever.`], [AGR, `Nine months. Not a word since the voivode's door.`],
      [MONS, `You were riding. One does not interrupt a man who is trying not to be hanged for lateness.`], [AGR, `Why now?`], [MONS, `Because you came up a ladder to look at a wall, and it is not the first wall I have watched a clever young man look at.`],
      [AGR, `You think I should not do it.`], [MONS, `I think you have decided, and hoped to be told otherwise by a dog. I will not oblige you. Only this. Be careful what you give your word to tonight. You are the sort who keeps it.`],
      [MONS, `Go down. The smith is waiting, and you will want both hands.`]],
    'quarry-15': [[AGR, `A shell. A sea-shell, whole, shut in the rock. And another. The stone is made of them.`],
      [AGR, `Sixty feet above the floor of a quarry, two leagues from the water. The priests will say the Flood left them. The Flood did not lay them down in beds, one age upon another.`], [AGR, `Somebody ought to write that down. Not tonight.`]],
    'quarry-16': [[RUPRECHT, `Three standing marks. A child could. See the sack on the long rope? I'll set it swinging. Cut it down before I count twenty, and I'll find you a better string and a half-dozen bolts I was keeping for someone I like.`]],
    'quarry-17': [[RUPRECHT, `There were two wagons. This one, and the one with the powder in it.`], [AGR, `Where is the other?`], [RUPRECHT, `Somebody else's, since Thursday. They took it off the coast road, Emperor's eagle and all. If you see it, don't stand near it with a light.`]],
    'quarry-16w': [[RUPRECHT, `Hm. I like you a little. Don't tell the others.`]],
    'quarry-16l': [[RUPRECHT, `Twenty. Keep the string you have. It's the string you deserve.`]],
    // the barks: never played with say(). They show as toasts, through FORT.bark, from the files that own them (798 the orders, 799m the wagon)
    'order-01': [[SEB, `I’ll keep here.`]],
    'order-02': [[SEB, `With you.`]],
    'order-03': [[SEB, `I have it.`]],
    'order-04': [[SEB, `I can’t reach that.`]],
    'wagon-02': [[SEB, `Wagon. On the road.`]],
    'wagon-01': [[SEB, `That's the Emperor's eagle. That's one of ours.`], [AGR, `It was. It's the one with the powder.`]] };
  FORT.lines = L; FORT.bark = (id, ms, i = 0) => toast(L[id][i][0] + ': “' + L[id][i][1] + '”', ms);
  const play = (id, who, done) => { for(const p of who) p.talk = true; say(id, L[id], () => { for(const p of who) p.talk = false; if(id in fort.said) fort.said[id] = true; sig = state(); if(done) done(); }); };
  const use = (pos, r, label, on, act) => interactables.push({ place:QK, pos, r, label:() => label, on:() => !dlg.lines && on(), act });
  const floorOnly = () => (player.hy || 0) < 1 && !player.climb, onTop = () => (player.hy || 0) > 11 && !player.climb;

  // ---- where people stand, from what has been said. Called when the act is set up or a save comes back; the walks between are the game's own
  const bagStand = [X - 2.2, 5.05, Math.PI], apart = [Q.apart.x, Q.apart.z, -Math.PI/2], table = { landulph:[X + 1.2, 4.85, Math.PI], barrientos:[X + 2.7, 3.5, -Math.PI/2] };
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .3, 6), new THREE.MeshLambertMaterial({color:0xe6dcc0})); roll.rotation.z = 1.2; roll.visible = false; places[QK].group.add(roll);
  const rollHeld = () => { P.barrientos.g.add(roll); roll.position.set(-.42, .86, .12); roll.visible = true; };
  const state = () => JSON.stringify([fort.said, fort.dog]); let sig = '';
  const sync = () => { sig = state(); const after = said('fort-01');
    if(!P.landulph.go) FORT.settle(P.landulph, ...(after ? bagStand : table.landulph)); if(!P.barrientos.go) FORT.settle(P.barrientos, ...(after ? apart : table.barrientos));
    for(const k of ['landulph', 'barrientos']) P[k].g.rotation.y = P[k].yaw; if(after) rollHeld(); else { roll.visible = false; places[QK].group.add(roll); }
    if(S.mode !== 'go') S.mode = !said('quarry-01') || (after && !said('fort-02')) ? 'with' : null;
    const M = P.monsieur; M.g.visible = fort.dog < 2; M.col.off = fort.dog >= 2; };
  const sebBack = from => { S.mode = 'go'; S.way = [...from, new V3(X - 2, 0, 6.4), new V3(X - 5.9, 0, 4.9), new V3(S.home.x, 0, S.home.z)]; };
  // the act at each checkpoint (796): from the arms on, the table is behind him; from the wall on, so is the quarry
  { const s0 = FORT.setup; FORT.setup = at => { s0(at); const order = Object.keys(FORT.checkpoints), k = order.indexOf(at), spine = ['quarry-01', 'fort-01', 'fort-02', 'fort-03', 'quarry-02', 'fort-04'];
      if(k >= order.indexOf('arms')) for(const id of spine.slice(0, 3)) fort.said[id] = true; if(k >= order.indexOf('wall')) for(const id of spine) fort.said[id] = true; }; }

  // ---- the spine
  use(Q.table, 2.4, 'The sand table', () => said('quarry-01') && !said('fort-01') && floorOnly(), () => { handed = 0; play('fort-01', [P.juanetin, P.landulph, P.barrientos], () => {
    rollHeld(); P.landulph.go = [new V3(bagStand[0], 0, bagStand[1])]; P.landulph.goYaw = bagStand[2]; P.barrientos.go = [new V3(apart[0], 0, apart[1])]; P.barrientos.goYaw = apart[2]; S.mode = 'with'; }); });
  let handed = -1;                                                                    // the roll passing from Agrippa to the Captain, on Agrippa's second line: 0 to 1 over a little under a second
  use(P.ruprecht.home, 2.3, 'Speak with Ruprecht', () => floorOnly() && !wager.on && (said('fort-02') && !said('fort-03') || said('fort-04') && (fort.wager < 2 || !said('quarry-17'))), () => {
    if(!said('fort-03')) return play('fort-03', [P.ruprecht], () => { fort.xbow = fort.buckler = fort.brig = true; fort.bolts = 10; });
    if(!said('quarry-17')) return play('quarry-17', [P.ruprecht]);   // the stolen wagon (brief L2-03, section 13): it plays first; the next use begins the wager
    if(!said('quarry-16')) play('quarry-16', [P.ruprecht], startWager); else startWager(); });
  // leaving: the south path, once the bow is his. It asks, because he does not come back tonight
  for(const it of interactables) if(it.place === QK && it.label() === 'Go down to the wall'){ const go = it.act; it.on = () => said('fort-04') && !wager.on;
    it.act = () => ask('', 'Go down to the wall? You will not come back tonight.', ['Go down', 'Stay'], i => { if(i === 0){ fort.bolts = Math.max(fort.bolts, 10 + (fort.wager === 2 ? 6 : 0)); go(); } }); }
  for(const d of DOORS) if(d.from === QK && d.to === 'fortWall') d.on = () => said('fort-04');
  if(L2){ for(const it of interactables) if(it.place === 'fortWall' && it.label() === 'Back up to the quarry') it.on = () => false; for(const d of DOORS) if(d.from === 'fortWall' && d.to === QK) d.on = () => false; }

  // ---- the fire with Sebastian: four topics
  const sebTopics = [['quarry-03', 'The ride'], ['quarry-04', 'Andorra'], ['quarry-05', 'Paired'], ['quarry-06', 'This business']].map(([id, label]) => ({ id, label, lines:L[id] }));
  use(S.home, 2.2, 'Speak with Sebastian', () => said('quarry-01') && !S.mode && floorOnly() && topicsLeft('sebFire', sebTopics).length > 0, () => { S.talk = true; if(!topics('sebFire', SEB, '', sebTopics, () => { S.talk = false; })) S.talk = false; });

  // ---- the camp: one conversation each
  const camp = (id, p, name, when) => use(p.home, 2, 'Speak with ' + name, () => !said(id) && !p.go && said('quarry-01') && floorOnly() && (!when || when()), () => play(id, [p]));
  camp('quarry-07', P.juanetin, JUANETIN, () => said('fort-01')); camp('quarry-08', P.landulph, LANDULPH, () => said('fort-01')); camp('quarry-09', P.barrientos, BARRIENTOS, () => said('fort-01'));
  camp('quarry-10', P.perotti, PEROTTI); camp('quarry-11', P.guillem, GUILLEM); camp('quarry-12', P.pau, PAU); camp('quarry-13', P.stephen, STEPHEN);

  // ---- the Needle: Monsieur, who is gone once Agrippa has looked away; then the stone where he sat
  const edge = new V3().copy(P.monsieur.home);   // where the two prompts of the top are felt from. The ladder's head is a pace away: while Agrippa faces the edge, this moves to his feet, so it is the nearer (tick, below)
  use(edge, 2.4, 'The black dog', () => onTop() && !said('quarry-14'), () => play('quarry-14', [P.monsieur], () => { fort.dog = 1; }));
  use(edge, 2.4, 'Look at the broken edge', () => onTop() && fort.dog === 2 && !said('quarry-15'), () => play('quarry-15', [], () => {
    player.shellStone = true; toast('Taken: a shell-stone from the quarry', 3000);
    lore('Natural Philosophy', 'The stone of the Mèdol', 'The golden stone of Tarragona\'s walls is made of sea-shells pressed into rock. The quarrymen have always known it. Nobody has explained it.'); }));

  // ---- Ruprecht's wager: the sack set swinging on its long rope; twenty seconds to cut it down with a bolt
  const wager = { on:false, t:0, cut:0, rest:false }, SW = Q.swing, [ropeM, sackM] = SW.g.children, WAGER = 20;
  const count = document.createElement('div'); count.id = 'wagerCount'; count.style.cssText = 'position:absolute;left:50%;top:21%;transform:translateX(-50%);font:54px/1 "UnifrakturCook","IM Fell English",serif;color:#e8dcc0;text-shadow:0 2px 6px #000;display:none;pointer-events:none'; $('hud').appendChild(count);
  const startWager = () => { ropeM.visible = true; sackM.position.y = -SW.len - .3; SW.ang = 0; SW.vel = 0; SW.push(1.1); Object.assign(wager, { on:true, t:0, cut:0, rest:false }); };
  FORT.targets.push({ place:QK, live:() => wager.on, hit:(a, b, d, len) => { const top = SW.g.position, end = new V3(top.x, top.y - SW.len*Math.cos(SW.ang), top.z - SW.len*Math.sin(SW.ang)); return FORT.hitRope(top, end, .09)(a, b, d, len); },
    act(){ wager.on = false; wager.cut = .001; ropeM.visible = false; } });
  FORT.wager = wager;

  // ---- each frame
  let t01 = 0, t04 = 0, lastShot = null, pend = null, misses = 0;
  if(L2) LV.tick.push((dt, time) => { if(place.key !== QK) return; if(sig !== state()) sync();
    const free = !dlg.lines && !trans.on && !modal && !Death.on;
    // arriving: Sebastian at his shoulder, and what he says; then he goes and sits
    if(!said('quarry-01') && free && (t01 += dt) > 1.2) play('quarry-01', [], () => sebBack([new V3(X + 5, 0, 5.5)]));
    // from the table toward the wagon, Sebastian beside him
    if(said('fort-01') && !said('fort-02') && free && floorOnly() && player.pos.x > X + 5) play('fort-02', [], () => sebBack([]));
    // the roll of drawings changing hands
    if(dlg.lines && dlg.id === 'fort-01' && dlg.i >= 1 && handed >= 0 && handed < 1){ handed = Math.min(1, handed + dt*1.3); const b = P.barrientos.g.position; places[QK].group.add(roll); roll.visible = true;
      roll.position.set(player.pos.x + (b.x - .3 - player.pos.x)*handed, 1.2 - .3*handed + .25*Math.sin(handed*Math.PI), player.pos.z + (b.z - player.pos.z)*handed); if(handed >= 1) rollHeld(); }
    // the lesson: the first span; the third mark
    if(said('fort-03') && !said('quarry-02') && free && XB.span > 0) play('quarry-02', [P.ruprecht]);
    if(said('fort-03') && !said('fort-04') && Q.hits.skin && Q.hits.lantern && Q.hits.rope){ if(free && (t04 += dt) > .9) play('fort-04', [P.ruprecht]); }
    if(said('fort-03') && fort.bolts <= 0 && !XB.loaded) fort.bolts = 10;                    // the lane does not run dry
    // two misses at the rope: the tip, once. A miss is a bolt loosed within a pace or so of the rope that did not cut it
    if(said('fort-03') && !fort.steadyTip && !Q.hits.rope){ if(XB.last && XB.last !== lastShot){ lastShot = XB.last; const c = Q.rope.position.clone().sub(lastShot.eye), al = c.dot(lastShot.dir); if(al > 0 && c.addScaledVector(lastShot.dir, -al).length() < 1.3) pend = 1; }
      if(pend && (pend -= dt) <= 0){ pend = null; if(!Q.hits.rope && ++misses >= 2){ fort.steadyTip = true; Guide.prompt('steady', 7); } } }
    { const h = P.monsieur.home, dx = h.x - player.pos.x, dz = h.z - player.pos.z, d = Math.hypot(dx, dz) || 1; if(onTop() && d < 2.3 && (Math.sin(player.yaw)*dx + Math.cos(player.yaw)*dz)/d > .5) edge.set(player.pos.x, h.y, player.pos.z); else edge.copy(h); }
    // Monsieur: spoken to, he is gone as soon as he is out of Agrippa's sight
    if(fort.dog === 1 && !dlg.lines){ const M = P.monsieur, dx = M.home.x - player.pos.x, dz = M.home.z - player.pos.z, d = Math.hypot(dx, dz) || 1;
      if(!onTop() || view !== 'fp' || (Math.sin(player.yaw)*dx + Math.cos(player.yaw)*dz)/d < .15){ fort.dog = 2; sync(); } }
    // the wager's count, its end, and the sack coming down or coming to rest
    if(wager.on && free){ wager.t += dt; if(wager.t >= WAGER){ wager.on = false; wager.rest = true; play('quarry-16l', [P.ruprecht], () => { fort.wager = Math.max(fort.wager, 1); }); } }
    count.style.display = wager.on ? 'block' : 'none'; if(wager.on) count.textContent = Math.min(WAGER, Math.floor(wager.t) + 1);
    if(wager.cut){ const first = wager.cut < 1; wager.cut = Math.min(1, wager.cut + dt*2.2); sackM.position.y = -SW.len - .3 - (SW.g.position.y - SW.len - .75)*wager.cut*wager.cut; SW.vel *= Math.exp(-3*dt);
      if(first && wager.cut >= 1 && !wager.paid){ wager.paid = true; } }
    if(wager.paid && free){ wager.paid = false; play('quarry-16w', [P.ruprecht], () => { fort.wager = 2; if(!fort.string){ fort.string = true; fort.bolts += 6; } }); }
    if(wager.rest){ SW.vel *= Math.exp(-1.6*dt); SW.ang *= Math.exp(-1.6*dt); if(Math.abs(SW.ang) < .003 && Math.abs(SW.vel) < .003){ SW.ang = SW.vel = 0; SW.g.rotation.x = 0; wager.rest = false; } } });
}
