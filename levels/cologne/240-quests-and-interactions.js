const marker = new THREE.Mesh(new THREE.OctahedronGeometry(.28), glow(0xffe2a0)); scene.add(marker);
const Q = [
  ['The Night Muster', 'With Sebastian, report to Sergeant Götz in the muster yard: north through the wall, south-west of the well.', () => sergeant.position],
  ['The Abbot\'s Errand', 'Abbot Trithemius waits under the lantern by the scholar\'s lodging on the west row.', () => abbot.position],
  ['The Warded Gate', 'Break the ward on the churchyard gate, north-east beside the cathedral.', () => new THREE.Vector3(28,0,-12)],
  ['Unlicensed Guardians', '', () => null],
  ['The Familiar', 'Destroy Brother Konrad\'s Familiar.', () => boss ? boss.pos : null],
  ['Counsel for the Accused', 'Cut Margarethe free from the stake.', () => marg.position],
  ['The Night Muster', 'She is free. The square is yours to walk.', () => null]
];
function refreshQuest(){
  if(dream.st === 4){ $('qTitle').textContent = 'Son of the Dragon'; $('qText').textContent = !dream.met ? 'You are in another man\'s body, in another man\'s winter. There is a black dog by the fire that nobody else looks at.' : !dream.lessons ? (place.key === 'pass' ? PASSQ[Math.floor(pass.L)] : 'Look about the camp. Captain Dragomir is by the spear rack, and he has something to teach you before dark.') : !dream.s_fire2 ? 'Sit with the men at the fire before you sleep.' : !dream.raid1 ? (place.key === 'pass' ? 'Dan\'s train is on the road. Lie up. Take the last man of the rear guard, cut the traces of the last wagon, and run for the stone.' : 'Lie down on the sheepskin by the fire. Tomorrow it is iron.') : !dream.raid2 ? 'The raiders\' camp at the ford. Fire the fodder by the horses, unseen. While they run to it, open the pen. Then back to the trees.' : !dream.raids ? 'Walk on with the others.' : place.key === 'chapel' ? CHQ[chap.st >= 3 ? 1 : 0] : !dream.chapel ? (place.castle ? 'The light is coming from the chapel, on the north side of the outer ward.' :  'There is a light on the crag that is the wrong colour for fire. The dog has got up, and is waiting at the foot of the stair.') : 'Wait inside the walls. Look at his house. When you are ready, the voivode\'s door is at the top of the old keep. (V changes the view inside the castle.)'; return; }
  const q = Q[stage]; $('qTitle').textContent = q[0];
  $('qText').textContent = stage === 3 ? `Banish the Inquisitor's shades (${enemies.filter(e => !e.boss && !e.kind && e.dead).length} of 4).` : q[1];
  if(stair > 0 && stair < 3){ $('qTitle').textContent = 'The Ferry Stair'; $('qText').textContent = stair < 2 ? 'Shouting carries up from the river. The ferry stair is on the east quay.' : 'Drive the friar\'s hired men off the stair. Hold Q to guard; a guard raised at the last moment turns the blow.'; }
  if(stage === 2 && ambush < 3){ $('qTitle').textContent = 'Preachers\' Lane'; $('qText').textContent = ambush < 2 ? 'Konrad has men in the town tonight. Before you try the gate, learn who pays them: the notary\'s table stands at the Preachers\' gate, up the lane north-west of the cathedral.' : 'Ruprecht Eisenbeiss and his men hold the lane. Break them. A man who yields is left alive.'; }
  if(stage === 6 && bath < 9){ $('qTitle').textContent = bath < 1 ? 'The River' : 'Under Cologne'; $('qText').textContent = bath < 1 ? 'Konrad ran for the Rhine. On the east quay, beside the ferry stair his men were keeping, an iron grating has been lifted aside.' : bath < 3 ? 'Follow the Roman drain west, under the city.' : 'The foot of the shaft. Look at everything before you leave.'; }
  if(stage === 6 && bath >= 9){ $('qTitle').textContent = fin.done ? 'Cologne, before dawn' : 'The Ship'; $('qText').textContent = fin.done ? 'The night is over. The town is yours until the drum.' : fin.st >= 4 ? 'The last table.' : 'Climb out. Sebastian is buying.'; }
  if(fall === 1 && stage === 5){ $('qTitle').textContent = 'The Edge of the Wood'; $('qText').textContent = 'Something white is on its knees under the trees, at the western edge of the churchyard.'; }
  if(stage === 0 && !metSeb){ $('qTitle').textContent = 'The Ship'; $('qText').textContent = 'The muster signs recruits in pairs. Find a file-mate at the tavern called The Ship, on the west side of the Fish Market.'; }
}
function setStage(s){ stage = s; refreshQuest(); if(typeof refreshJakob === 'function') refreshJakob(); }

const AG = 'Agrippa';
const interactables = [
  { pos:sergeant.position, r:3, label:() => 'Speak with Sergeant Götz', act(){
      if(stage === 0 && !metSeb){ say([['Sergeant Götz','One man? I sign them in pairs, so that each has someone to carry him home. Find yourself a file-mate and come back. Try The Ship, on the Fish Market. Half my company is under its tables.']], null, { src:'muster-sg-1.mp3', cues:[0] }); return; }
      if(stage === 0) say([
        ['Sergeant Götz','Another scholar. Cologne breeds them like rats. Name?'],
        [AG,'Heinrich Cornelius Agrippa, of Nettesheim. Licentiate in both laws.'],
        ['Sergeant Götz','Then you can read the oath you swore. The Emperor owns you until the campaign ends, and you get nothing from me you have not earned.'],
        ['Sergeant Götz','But no man of mine walks these streets unarmed tonight. The Dominicans are burning again. Take this. It is ugly and it is honest.']
      ], () => { player.sword = true; sword3.visible = true; $('gArm').textContent = 'Dussack'; setStage(1); startStair(); setTimeout(() => earn(12, 'enlistment money'), 9000); showReward({ src:'dussack-card.mp4', poster:'dussack-card.jpg', label:'Earned · a soldier\'s sidearm', done:() => toast('Earned: a soldier\'s dussack. Hold Q to guard.', 3600) }); }, { src:'sergeantgotz-1.mp3', cues:[0, 5.1, 11.1, 19.4] });
      else say([['Sergeant Götz', stage < 6 ? 'Edge toward the enemy, lawyer. The rest is footwork.' : 'They say a churchyard gate broke itself last night. I saw nothing. Neither did you.']], null, { src: stage >= 6 ? 'sergeantgotz-2.mp3' : 'muster-sg-6.mp3', cues:[0] });
  }},
  { pos:abbot.position, r:3, label:() => 'Speak with Abbot Trithemius', act(){
      if(bookReady()){ discussBook(); return; }
      if(stage === 0) say([['Abbot Trithemius','Your sergeant is waiting, Heinrich. Go and be counted. Then come back to me — armed.']], null, { src:'abbot-at-1.mp3', cues:[0] });
      else if(stage === 1 && stair < 3) toast('Shouting carries up from the river. See to that first.', 2800);
      else if(stage === 1) say([
        ['Abbot Trithemius','So you enlisted. I had hoped the law would keep you from the sword, and the sword from my library.'],
        ['Abbot Trithemius','Listen. Brother Konrad has taken the herbalist Margarethe. No advocate, no trial. He has set things to guard her that no court ever licensed.'],
        ['Abbot Trithemius','He condemns sorcery by day and practises it by night.'],
        [AG,'Then the law has failed her. What remains?'],
        ['Abbot Trithemius','What I have forbidden you until now. Hold out your hand. This is the Sigil of Mars: the first of seven, and the least. It will break his ward.'],
        ['Abbot Trithemius','Do not come to love it.']
      ], () => { player.sigil = true; player.maxMp = player.jupiter ? 85 : 60; player.mp = player.maxMp; $('gArt').textContent = 'Sigil of Mars'; toast('Learned: Sigil of Mars — press F'); setStage(2); }, { src:'trithemius-1.mp3', cues:[0, 7.05, 16.75, 20.25, 23.85, 34.0] });
      else say([['Abbot Trithemius', stage < 6 ? 'The gate, Heinrich. Dawn is not your friend tonight.' : 'You opened a door tonight that does not close. Write down what you saw. All of it. Then hide the book.']], null, { src: stage >= 6 ? 'trithemius-2.mp3' : 'abbot-at-8.mp3', cues:[0] });
  }},
  { pos:new THREE.Vector3(0,0,4), r:3.1, label:() => 'Drink from the well', act(){
      player.hp = player.maxHp; player.mp = player.maxMp; toast('The water is cold and clean. You are restored.', 1800); }},
  { pos:new THREE.Vector3(28,0,-11.2), r:2.6, on:() => !gate.open, label:() => stage >= 2 ? 'Break the ward' : 'A ward seals the gate', act(){
      if(stage < 2){ toast('The iron hums under your palm. You have no art to answer it.', 2400); return; }
      if(ambush < 3){ toast('Not blind. First learn who is paying for the friar\'s guards: Preachers\' Lane, north-west of the cathedral.', 3800); return; }
      gate.open = true; gate.k = 0; gate.col.off = true; gate.parts.forEach(p => p.visible = false); gate.light.intensity = 0;
      toast('The ward shatters. Something in the churchyard turns to look.'); setStage(3); refreshSide(); sebBark('Heinrich. What did you just do with your hand?'); }},
  { pos:marg.position, r:3.6, on:() => stage === 5 && fall === 2, label:() => 'Cut her free', act(){
      say([
        ['Margarethe','You are no priest. And no soldier, with those hands.'],
        [AG,'An advocate, madam. I am told you were denied one.'],
        ['Margarethe','They will say you consorted with a witch.'],
        [AG,'They will say it regardless. Let them say it in a court, where I can answer.'],
        ['Margarethe','That book on the stand is his. He reads from it while they build the fire. The Hammer of Witches.'],
        [AG,'The Malleus. I have heard it named in the faculty. I have never seen it open.'],
        ['Margarethe','There are friars who do nothing else. They are not the Inquisition you know. They are a thing inside it, and someone feeds them. Find out who, lawyer.'],
        ['Margarethe','I have nothing to pay an advocate with. Take this. Rue, cut this morning, before they came. The herb of grace. Old women say it turns a witch\'s eye. I say it reminds a man what he did once, when it would have been easier not to.'],
        [AG,'Then I shall keep it where I can find it.']
      ], () => { player.token = true; $('gKeep').textContent = 'A sprig of rue'; lore('Statecraft','The Witch-Hunters','Margarethe says a faction within the Inquisition does nothing but hunt witches, by the book called the Malleus Maleficarum.',30); setStage(6); marg.position.set(30.5,0,-23); hatch.forEach(m => m.visible = true); setTimeout(() => toast('Sebastian: “He ran for the river, Heinrich. Friars do not swim.”', 4200), 3800); }, { src:'free.mp3', cues:[0, 4.35, 8.9, 11.4, 16.2, 22.7, 27.95, 38.1, 53.2] });
  }}
];

/* ================= places, doors and the reveal ================= */
