// Which level this page plays, read once at start-up.
// Development switches, honoured only while DEV is true (a release build, "npm run release", sets it false and always plays Level 1):
//   ?level=cologne | valencia     which level; absent means cologne, exactly as before
//   &at=<checkpoint>              start at a named checkpoint of that level (Level 2, Act I: quarry arms wall water inside gate word light)
//   &profile=<name>               carry in a player who finished Level 1, from levels/<level>/data/profiles/<name>.json
const LEVEL = (() => { const LEVELS = ['cologne', 'valencia'], q = new URLSearchParams(DEV ? location.search : '');
  let key = (q.get('level') || 'cologne').toLowerCase(); if(!LEVELS.includes(key)){ console.warn('No level called "' + key + '". Playing cologne.'); key = 'cologne'; }
  return { key, at:q.get('at') || null, profile:q.get('profile') || null }; })();
// Where a level hooks into the shared loop. Empty for Cologne, so Level 1 runs exactly as it did.
//   tick(dt, time)  every frame, after the cast and Sebastian have moved
//   key(e)          a key pressed in play; return true to take it
//   atk(), cast()   a strike or a cast is wanted; return true to take it (the crossbow, raised, takes both)
//   slow()          a multiplier on Agrippa's walking speed (spanning the crossbow holds him still)
//   seb(dt, time)   Sebastian under a level's orders; return true and Level 1's following is skipped that frame
//   look()          a multiplier on turning with the mouse, first person (the crossbow's zoom slows it)
const LV = { tick:[], key:[], atk:null, cast:null, slow:null, seb:null, look:null, hold:null, fell:null, ally:null, hardBlow:false, arm:null, arms:null };   // arm(): the weapon in his right hand, { dmg, quick, reach } against the dussack's 1, 1, 2.7; arms(it): the sheet's Arms block   // fell(man, hard, ally): the level decides what becomes of a man whose health is ended (true: it has); ally(dmg): what a companion's blow is worth   // hold: true while the level wants no save taken
