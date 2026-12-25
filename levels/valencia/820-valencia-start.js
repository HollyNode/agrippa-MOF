/* ================= starting Level 2 =================
   How Level 2 avoids Cologne: it does not, yet. Every part builds at load, Cologne included, and Level 2 simply starts in its own place,
   so Cologne's scene sits hidden (only the place you are in is drawn). Load time is Level 1's plus the little Level 2 adds (FORT.buildMs).
   What is skipped in Level 2: the opening, Cologne's background audio downloads, the Cologne guide's objectives and quest panel. */
if(LEVEL.key === 'valencia'){
  // a carry-over profile: a player who finished Level 1. The fields are those Level 1 itself sets on the way (see levels/valencia/data/profiles/)
  const applyProfile = p => {
    player.level = p.rank || 1; player.xp = 0; player.maxHp = 60 + 20*(player.level - 1); player.hp = player.maxHp;
    if(p.arms === 'dussack'){ player.sword = true; $('gArm').textContent = 'Dussack'; }
    player.jupiter = !!p.jupiter;
    if(p.art === 'mars'){ player.sigil = true; player.maxMp = (p.jupiter ? 85 : 60) + 15*(player.level - 1); player.mp = player.maxMp; $('gArt').textContent = 'Sigil of Mars'; }
    if(p.ward === 'pentacle'){ player.ward = .75; $('gWard').textContent = 'The Abbot\'s Pentacle'; } else if(p.ward === 'tooth'){ player.ward = .85; $('gWard').textContent = 'A wolf\'s tooth'; }
    if(p.keepsake === 'rue'){ player.token = true; $('gKeep').textContent = 'A sprig of rue'; }
    player.letter = !!p.letter; player.rubbing = !!p.rubbing; dream.done = !!p.dream; lib.alc = !!p.library; player.coin = p.coin || 0; player.flask = p.flask || 0;
    player.ambush = !!p.ambush;                                         // learned in the dream; it is not what lets him kill in the fort (brief 9.1)
    if(p.seb){ metSeb = true; seb.g.visible = true; seb.away = true; } };   // Sebastian is in the main story, so every profile has met him
  const CPS = Object.assign({}, FORT.checkpoints, FORT.tests);           // FORT.tests: places for trying a system, development builds only (799e-climb-test)
  let cpName = LEVEL.at || 'quarry'; if(!CPS[cpName]){ console.warn('No checkpoint called "' + cpName + '". Starting at quarry.'); cpName = 'quarry'; }
  const cp = CPS[cpName];
  if(LEVEL.profile){ const p = PROFILES_VALENCIA[LEVEL.profile]; if(p) applyProfile(p); else console.warn('No profile called "' + LEVEL.profile + '". Known: ' + Object.keys(PROFILES_VALENCIA).join(', ') + '.'); }
  FORT.setup(cpName);
  LEVEL.quest = () => { $('qTitle').textContent = 'The Black Fort'; $('qText').textContent = cp.quest; };
  setPlace(cp.place); player.hy = place.heightAt ? place.heightAt(cp.x, cp.z) : 0; player.pos.set(cp.x, player.hy, cp.z); player.yaw = cp.yaw; pitch = 0; pm.position.copy(player.pos); Death.inAt = [cp.place, cp.x, cp.z, cp.yaw];
  if(cp.view === 'fp' && view !== 'fp') toggleView();                // the quarry opens in first person: the city and the fort over the north rim are the act's first frame
  isoZoom = place.zoom; setIso(); refreshQuest(); FORT.at = cpName;
  // the title's Begin starts the Cologne score; Level 2 has none yet, so hand the music back to the place
  $('begin').addEventListener('click', () => Music.set(place.music || place.key));
  Object.assign(window.G, { LEVEL, FORT });
}
