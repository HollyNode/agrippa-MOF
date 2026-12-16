# Build brief L2-01: Level 2, Act I, "The Black Fort"

Written 2 December 2026 from the Game Design Bible, tab "Level 2 script — Act I" (first draft, approved by Matt the same night with the words "looks good and has continuity from Level 1").

This file is the contract for the build. The bible is not in this repository. If something here is unclear or looks wrong, stop and ask Matt; do not fill the gap by invention. If the build forces a change to a line of dialogue, a scene or a rule, tell Matt so the bible and this brief can be corrected together.

Work on branch `split`. Do not merge to `main`.

## 0. Ground rules for this brief

- **Grey-box first.** Build every space from the existing primitives and the interior kit. No new models are expected. Matt supplies art later. A space is done when it plays, not when it is pretty.
- **Nothing here is recorded.** All fifteen conversations are new. Give each the id written below. Do not add entries to any `voice.json` for them.
- **Level 1 must not change.** After every stage, `npm run check` and the four `tools/tests/check_*.py` checks must still pass for Cologne, and Level 1 must still be what loads by default.
- **Three names are placeholders:** Ruprecht, Barrientos, Bernat. Declare each speaker once, as a constant, so a rename is one line.
- **Report before you build stage C.** Several systems below may already half-exist in Level 1 (guarding, Sebastian following, enemy states). Read the code first and tell Matt what exists, what you will reuse and what is new.
- Every stage that changes the built page invalidates saves. Say so when it happens.

## 1. What Act I is

Tarragona, June 1508, one night ending at first light. Agrippa takes a fort on the city wall by a trick with its water. The garrison yields on his word and is then killed by his own side while he is below. He is made a captain and blamed.

It teaches, in this order: the crossbow on foot, stealth, giving Sebastian an order, the buckler block.

History and licence, for the record:

- Record: the fort fell by a device, the method is not described, Agrippa was blamed, the garrison was massacred.
- Licence: the device itself, every named person in the garrison and the company except Juanetin and Landulph, the fort's 1508 form (the bastion standing there today dates from about 1549), the quarry as the hiding place.

## 2. Build order

### Stage A. Start a level by name (do this first)

This is stage 3 of `docs/STRUCTURE.md`, cut down to what Act I needs.

1. The page reads `?level=`. Absent or `cologne` loads Level 1 exactly as now. `valencia` loads Level 2.
2. `&at=<checkpoint>` starts at a named checkpoint. Act I checkpoints: `quarry`, `arms`, `wall`, `water`, `inside`, `gate`, `word`, `light`.
3. `&profile=<name>` loads a carry-over profile: a small JSON file describing a player who finished Level 1. Put them in `levels/valencia/data/profiles/`. Ship two: `thorough.json` and `rushed.json`. Ask Matt what each should hold; start from what `engine/810-save.js` already records as named state at the end of Level 1.
4. These three are development switches. Put them behind one flag so a release build can turn them off.
5. Level 2 source goes in `levels/valencia/`, Act I in `levels/valencia/fort/`. Its conversations' recordings will live in `levels/valencia/data/voice.json`, built in as `VOICE_VALENCIA`. Create the file empty (`{}`). `say` currently looks ids up in `VOICE_COLOGNE`; make the lookup use the loaded level's table.
6. Decide, and tell Matt, how Level 2 avoids building Cologne's scene at start-up. The parts share one scope and Cologne's parts build at load. The cheap honest answer may be "both build, only one is shown" for now. Say which you chose and what it costs in load time.

Done when: the default address plays Level 1 unchanged; `?level=valencia&at=quarry&profile=thorough` puts the player in an empty grey quarry with the profile's gear.

### Stage B. The spaces, grey-boxed

Eight checkpoints, five spaces. Sizes are in metres and are starting points.

**B1. Quarry (scenes 1 and 2).** Outdoor, night. A cut-rock bowl about 40 by 30, walls 8 to 12 high, pines on the rim. One way in from the south. A fire, a sand table near it, Ruprecht's wagon on the east side with a 25 metre shooting lane along the north wall. Above the north rim, far off, the city hill and wall as a silhouette with the fort a black block at its highest corner. That silhouette is the act's establishing image; get it into the first frame.

**B2. Under the wall (scene 3).** Outdoor, night. A strip about 70 long and 14 wide running east to west along the wall foot.

```
 north (top of wall, sentries' walk, 9 m up)
 ██████████████████████████████████████████  megalithic base 0-3 m, masonry above
 [bell at corner]         [outflow slot]→ into B3
 . . scrub . . goat path . . . . dry ditch . .
 start (east)                          (west)
```

Three sentries walk the top with lamps, on fixed beats. The alarm bell hangs on the outside of the corner tower, its rope reachable by a bolt from the path. The outflow is a dark slot 1.2 high in the base, two thirds of the way along, with a wet stain under it.

**B3. Drain and cistern (scene 4, and the first half of scene 7).** Interior. A Roman drain 2 wide, 2.2 high, 18 long, rising into a cistern chamber about 10 by 8 with a vaulted roof 6 high. Reuse the Roman masonry and brick vault from `levels/cologne/places/490-drain-and-bath.js` so the two drains visibly rhyme. In the cistern: a water surface whose height is a variable, a walkway along one wall that is under water when the cistern is full, a ladder to a hatch, two sluices (A to the ditch, B to the gate's counterweight pit) and one windlass that raises or lowers the main penstock.

**B4. Fort interior (scene 5).** Interior, three linked rooms and a stair: undercroft (12 by 8, pillars, barrels), stores (6 by 6), guardroom (6 by 5, table, the watch ledger, four cots, two occupied), stair up to the yard. Six guards in all: two asleep, two at dice in the guardroom, two on fixed beats.

**B5. Yard, gatehouse and parapet (scenes 6, 7, 8).** Outdoor. Yard about 22 by 18 inside walls. Gatehouse on the south side with a gate that lifts, its counterweight pit visible through a grating. A strongroom door off the yard (opened in scene 8) with the pay chest inside. A stair to the parapet on the north wall, looking out over the city roofs, the sea beyond, and inland.

### Stage C. Systems

Report first (see ground rules). Then build the smallest version of each that makes the scene work.

**C1. Crossbow.** A two-handed weapon in first and third person. Span (hold, about 1.5 s), aim, loose. One bolt loaded at a time. Bolts drop slightly with range. It must be able to hit three kinds of target: a person, a lamp (puts it out) and a rope under tension (cuts it). Bolt count shown on screen. For first person, the right arm holds the stock and the left supports; say what the existing arm rigs can and cannot do here.

**C2. Stealth.** Each guard has a view cone and a hearing radius. States: unaware, suspicious (goes to look), alerted (fights and shouts). Light matters: a guard whose lamp is out sees a shorter distance. Noise matters: running, and the overflow in C4. The player can pass, stun from behind (non-lethal, the guard stays down for the act) or kill. Keep two counters for the act: `fort.kills` and `fort.stuns`.

**C3. Orders to Sebastian.** Three orders, given by looking at a spot or object and pressing one key: wait here, follow, hold that (a lever, a windlass). He acknowledges with a short bark, not a conversation. Only "hold that" is required by this act.

**C4. The water.** One number, the cistern level, 0 to 1. It starts at 1.
- Opening sluice B first, then lowering the penstock with the windlass, drains the cistern quietly into the counterweight pit. The level falls to 0.2, the walkway and ladder come clear, and the gate's counterweight floats off its seat.
- Opening sluice A first sends the water loudly into the ditch. It still drains, but the three sentries in B2 become suspicious and one guard in B4 starts awake.
- The windlass creeps back unless someone holds it. Sebastian must be ordered to hold it while Agrippa crosses the walkway. If he is not holding it the level rises and the walkway floods again in about 20 seconds.
- In scene 7 the same rule runs against the player: when he closes the water the level rises and the walkway floods behind him, so the only way up is the long way through B4.

**C5. Block with the buckler.** Level 1 has a guard. Check what it does. Act I needs the block exactly as Level 1 has it (see the addendum of 5 December; the earlier words "one answer" were a drafting error). Teach it with two on-screen prompts in the yard fight, then stop prompting.

**C6. First light.** Scene 8 is the first daylight in the game. A second sky and light state for B5 only: low warm sun from the east, long shadows, the night lamps out. Smoke columns inland, three or four, thin. Check the hatch pass and the materials in daylight and tell Matt what looks wrong; he expects some of it to.

### Stage D. The script

Speakers: AGRIPPA, SEBASTIAN (existing), and new JUANETIN, LANDULPH, RUPRECHT (placeholder), BARRIENTOS (placeholder), BERNAT (placeholder).

The lines below are final for this build. Do not reword them.

| Id | Where, when | Lines |
|---|---|---|
| `fort-01` | Quarry, at the sand table, on arrival | JUANETIN: There. My grandfather's roof is under that wall. Tonight I sleep beneath it. / LANDULPH: Tonight you sleep wherever Cornelius says you may. It is his device. / AGRIPPA: It is the fort's own. A place that size must drink. Find where it drinks and you have found its door. / BARRIENTOS: And if the door is shut? / AGRIPPA: Then I come back wet, Captain, and you may storm the wall as you wished to. |
| `fort-02` | Walking from the table to the wagon | SEBASTIAN: The Castilian does not like you. / AGRIPPA: He does not like being told to wait. No soldier does. / SEBASTIAN: He was not looking at you like a soldier. He was counting. |
| `fort-03` | At the wagon, on using Ruprecht | RUPRECHT: Scholar's hands. Show me the sword. Hm. Cologne work. Honest, and too light for you. / AGRIPPA: It has served. / RUPRECHT: Against men on foot. Wait until one comes at you on a horse. Then come and talk to me about light. |
| `fort-04` | After the third mark is hit | RUPRECHT: You think before you loose. Most men loose and then think. Keep the bow. Bring it back or bring me its price. |
| `fort-05` | Under the wall, first time near the megalithic base | SEBASTIAN: Those stones at the bottom. No mason cut those. / AGRIPPA: The townsfolk say giants. The priests say Hercules. I say men with levers and a great deal of time. / SEBASTIAN: You always say men. / AGRIPPA: I am usually right. |
| `fort-06` | Cistern, on first seeing the windlass | AGRIPPA: Roman below, Gothic above, and a Catalan carpenter's windlass on top of both. Every age trusts the one before it to hold. / SEBASTIAN: Does it? / AGRIPPA: Tonight we had better hope so. |
| `fort-07` | Guardroom, on reading the ledger | AGRIPPA: Forty men on the roll. Nineteen at their posts. Somebody thinned this watch before we ever came. A kindness to us. I should like to know whose. |
| `fort-08` | Yard, when the fight ends | BERNAT: Enough. Enough! Who commands here? / AGRIPPA: I opened your gate. Speak to me. / BERNAT: A German. God help us. My men are farmers' sons, sir. Your word that they live, and you have the keys. / AGRIPPA: You have it. |
| `fort-09` | Straight after `fort-08` | JUANETIN: Yes. Yes, quarter, of course. Take their arms. Bernat, I knew your father. / BERNAT: You did, my lord. He would not know you. |
| `fort-10` | Yard, on Agrippa's return, **only if `fort.kills` is 0** | BERNAT: Your word, German. |
| `fort-11` | Yard, after `fort-10` or in its place | AGRIPPA: They had yielded. They had my word! / BARRIENTOS: Your word. Not mine. Nobody asked for mine. / AGRIPPA: Don Juanetin. / JUANETIN: I did not order it. Cornelius, I swear before God, I gave no order. / AGRIPPA: You gave no order against it. |
| `fort-12` | Straight after `fort-11` | SEBASTIAN: Henricus. The town will say you did this. It was your door. / AGRIPPA: Then the town will be half right. |
| `fort-13` | Parapet, first light | JUANETIN: Captain Agrippa. You have earned it ten times tonight. / AGRIPPA: I have earned something tonight. I doubt it is that. |
| `fort-14` | Strongroom, on examining the pay chest | LANDULPH: The pay chest in the strongroom. Look at the lock plate. / AGRIPPA: Toledo work. / LANDULPH: In an Aragonese fort, in the archbishop's own quarter. Who pays a Catalan garrison out of a Castilian chest? / AGRIPPA: Someone who wanted it paid. And then wanted it gone. |
| `fort-15` | Parapet, alone, last thing in the act | AGRIPPA: I found where it drinks. God forgive me, I found its door. |

Note on `fort-14`: Landulph's first line names the strongroom, so he speaks it on the parapet and the remaining three lines play at the chest. If that split is awkward to build, ask Matt; do not rewrite it.

Note on `fort-12`: whether Sebastian calls him "Henricus" is to be checked against Level 1 by Matt. Build it as written.

**Scene flow and triggers**

1. *Card:* "Tarragona. June 1508." Then the quarry. `fort-01` at the table. Quest: speak to the armourer.
2. `fort-02` on the walk. At the wagon, `fort-03`. Player receives brigandine, buckler and crossbow. Three marks: a hanging wineskin at 10 m, a lit lantern at 20 m, a taut rope at 15 m holding up a sack. `fort-04` when the third is hit. Quest: go to the wall.
3. Under the wall. `fort-05` near the base. Examining the base gives a lore entry (text from Matt; put a placeholder) and marks the outflow. Putting out a lamp and cutting the bell rope are both optional. Record `fort.bellCut`.
4. Drain and cistern. `fort-06`. The water puzzle (C4). Up the ladder into the undercroft.
5. Inside. Stealth (C2). The ledger is optional: `fort-07`, record `fort.ledger`, first entry in the case "Who sold the garrison".
6. Gatehouse. Raise the gate (possible only with the cistern at 0.2). Three lamp flashes, automatic. The company enters. Yard fight with the block lesson (C5): six garrison men if the bell was cut, ten if not. When it ends, `fort-08`, `fort-09`.
7. Barrientos asks Agrippa to close the water (one on-screen line of quest text, no conversation). Agrippa goes down alone; Sebastian stays in the yard. At the windlass, when the player starts to close it: sound only, from above, down the shaft, for about 15 seconds. Men shouting, then not. No words that need recording. The walkway floods; the way back is through B4. In the yard: the garrison dead, torchlight, the company standing. Hold the camera's first look for two seconds before giving control back. Show nothing in motion. If `fort.kills` is 0, Bernat is against the wall, alive, and speaks `fort-10`, then is still. Otherwise he is already dead with the keys in his hand. Then `fort-11`, `fort-12`.
8. Fade. First light (C6). Parapet. `fort-13`: rank of captain awarded. Landulph's line, then the strongroom and the chest: rest of `fort-14`, record `fort.lock`, second entry in the case. Back on the parapet alone, `fort-15`. *Card:* "The country is up." End of act.

**What the massacre scene must not do.** No killing on screen. No slow pan across bodies. No music sting. The scene's force is in `fort-08` and in arriving too late. Matt's instruction is that the game does not look away and is not gratuitous.

**State carried out of the act**

| Name | Type | Set by |
|---|---|---|
| `fort.kills` | number | Guards killed in B4 |
| `fort.stuns` | number | Guards stunned in B4 |
| `fort.bellCut` | yes or no | Scene 3 |
| `fort.ledger` | yes or no | Scene 5 |
| `fort.lock` | yes or no | Scene 8 |

Add these to the save. They are read in Act II.

### Stage E. Checks

Add to `tools/tests/`:

- `check_l2_load.py`: each of the eight checkpoints loads without a console error, with both profiles.
- `check_l2_water.py`: drive the cistern both ways with `G.ev` and assert the level, the walkway state and the gate state.
- `check_l2_flow.py`: play the act's spine with `G.ev` (skip talk, teleport between triggers) once with `fort.kills` 0 and once with 1, and assert that `fort-10` plays only in the first.
- Still frames of each space in both views, saved by `shots.py`, for Matt to look at.

Say plainly in the hand-back which of these ran, on what, and what was not checked. Feel, pacing, the crossbow's handling, whether stealth is fair and whether the yard reads in daylight are for Matt to judge by playing.

## 3. Questions for Matt, not for guessing

1. The three placeholder names.
2. What the two carry-over profiles hold.
3. The lore text for the megalithic wall.
4. Whether Monsieur is at the quarry. The script has him present with no lines. Leave him out of the build until Matt says.
5. Keys for the three orders and for spanning the crossbow, on keyboard and on a controller.
6. Why the garrison was killed is not settled in the design. Nothing in this act depends on it.

## 4. Out of scope

Riding, the great sword, Vila-rodona, the tower, the chase, Valencia, any recording, any new model, any change to Cologne, the Electron shell, and the merge to `main`.

## 5. Addendum, 5 December 2026: decisions after the stage C report

Where this section differs from anything above, this section wins.

**Decided by Matt**

| Matter | Decision |
|---|---|
| Order of work | Stage B before stage C. Done. |
| Keys | R spans and switches to the crossbow. T orders Sebastian. No controller support in this brief; it is logged as a separate job. |
| Stun or kill | From behind an unaware guard, E stuns and a strike kills. |
| Aiming | Raising the crossbow puts the game in first person. No aiming in the overhead view. |
| The block | Unchanged from Level 1: the 0.32 s window, the 1.4 s stagger, the same damage. No Level 2-only rule. |
| Agrippa's lantern | It shutters when he crouches, visibly, and a shuttered lantern does not give him away. The stealth spaces get enough moonlight to play by. |
| Ambush strike | Carried in by any profile that has it, with a one-line reminder and no re-teaching. |
| Sebastian | Both profiles mark him as met. |
| The Sigil | Cannot be cast while the crossbow is raised. Intended. |

**Who dies**

Nobody dies in Level 1, and Act I is where that changes, so the rule is narrow on purpose.

- In the yard fight (scene 6) the garrison go down and yield, exactly as beaten men do in Level 1. None of them is killed by the player. They must be alive to surrender in `fort-08`.
- The only men Agrippa can kill in this act are the six guards inside the fort (space B4), and only by the player's deliberate strike from behind. `fort.kills` counts those and nothing else.

**Checks: how often**

The rule in section 0 was heavier than it needed to be. Use this instead.

- After a visual change: one targeted load of the checkpoint concerned (for example `check_l2_load.py quarry:thorough`) and a still frame.
- At the end of each system in stage C, and before every commit: `npm run check`, the four Cologne checks, and the full `check_l2_load.py`.
- Run them with `AGRIPPA_GPU=1` on Matt's machine. Headless software rendering takes about half an hour for the full set.

**Sebastian's barks (provisional)**

On-screen text only, in the existing form. These are new lines. They are drafts from the design chat and wait for Matt's approval; build with them so the orders can be tested.

| Order | Bark |
|---|---|
| Wait here | Sebastian: "I'll keep here." |
| Follow | Sebastian: "With you." |
| Hold that | Sebastian: "I have it." |
| Cannot do it | Sebastian: "I can't reach that." |

**Open, for Matt**

1. Compass. The spaces were built as section 2 wrote them, which does not match Tarragona: the fort stands at the upper town's high northern corner, with the city and the sea to the south and east and the country inland to the north and west. The design chat recommends turning the spaces to the real map while they are still grey boxes. Do not turn them until Matt says.
2. The contents of the two carry-over profiles. List the named state each draft holds, with values, for Matt to take to the design chat.
3. The three placeholder names, the wall's lore text, and Monsieur, as in section 3.

## 6. Addendum, 5 December 2026 (evening): Matt's confirmations

- **Who dies: confirmed.** Agrippa can kill only the six guards inside the fort. Everyone else he beats is incapacitated or too hurt to go on, as in Level 1.
- **Sebastian's four barks: approved** as written in section 5. They are no longer provisional.
- **Compass: turn the spaces to the real map.** The fort is at the upper town's high northern corner. City and sea lie to the south and east; the country is inland to the north and west. So: the quarry sees the city's silhouette to the south-west, not the north; the strip under the wall runs along the wall's outer, northern face; the parapet looks south and east over the roofs to the sea, where the sun rises in scene 8, and the smoke of the rising is inland, behind him, to the north and west. Sizes and layouts do not change. The design chat read Matt's reply as agreement to this; if he tells you otherwise, he is right.
- **Compaction.** Act I and Act II stay compact. Valencia itself (Act III) will be a larger map than anything so far; do not carry Act I's scale assumptions into it.

## 7. Addendum, 5 December 2026 (night): Matt's first walk through the grey boxes

Matt walked the five spaces on localhost. The quarry's first frame, the scale and both views are approved as a start. Load time is fine.

**Blocker: the undercroft cannot be left.** Matt could not get past "three boxes and a barrel" to reach the stair, so the yard and parapet are unwalked. Reading `levels/valencia/fort/795-fort-places.js`, both doorways in the wall at x = X+6 look blocked by their own dressing:

- The stores doorway (z -3.2 to -2): the crates at (X+7, -2.6) and (X+7, -1.6) stand 0.45 from the wall, directly across the opening.
- The guardroom doorway (z 1.9 to 3.1): the barrels at (X+4.8, 3.3) and (X+5.2, 2.5) stand across it on the undercroft side.

Confirm that by walking it, then clear both doorways with at least 1.2 of free width through each. Add a walk-through to the checks: from the hatch to the yard door on foot, by each doorway, with no teleport. A load check cannot catch this kind of fault.

**More cover inside the fort.** Matt wants more places for Agrippa to hide under and behind. In B4 add, still in grey:

- Two alcoves off the undercroft, deep enough to stand in out of a sight line.
- Barrel and crate stacks placed as cover along both routes, not across them.
- The space under the stair, open and enterable.
- Something to get under in the guardroom (the cots) and something to get behind in the stores (the shelves, pulled off the wall).
- Keep two complete routes from the hatch to the stair: through the stores and through the guardroom.

Scale note from Matt: the spaces feel right empty and may feel small once people are in them. Do not enlarge anything yet; judge again when the six guards are in.

**The cistern.** Its parts are hard to read in grey. Leave that to the art pass. See the open question below before building C4.

**Not yet judged:** whether the bell rope and a sentry's lamp can be hit from the path (wait for the crossbow), and the yard's size (blocked by the fault above).

**Open, for Matt, before C4**

Wading. Matt likes the player trying to push through the water to the ladder. Proposal from the design chat: with the cistern full the water is over Agrippa's head and he is turned back; once it is partly lowered he can wade the walkway, slowly and loudly, which the guards above can hear; fully lowered, he walks it dry and silent. That gives an impatient player a risky shortcut. Not agreed. Build C4 as section 2 has it unless Matt says yes.

## 8. Addendum, 14 December 2026: Matt's play of the water, the crossbow and the yard

Matt played C1, C3 and C4 and walked the yard. All four work. His notes, with the design chat's reading of each. Where a number or a key is given it is a starting point; say what you chose.

**8.1 The crossbow: a dynamic crosshair and a modest zoom**

Matt: "needs fine-tuning, needs a dynamic cross-hairs system, that has a modest zoom function."

- *The crosshair shows the shot's spread.* Four ticks that sit close when he is steady and open out when he is not. Widest just after spanning and while moving; tighter standing still; tightest crouched and still. The bolt lands somewhere inside the ticks, so what the player sees is true.
- *It settles.* After he stops, the ticks close over about a second. A patient shot is an accurate one, which is what Ruprecht says of him in `fort-04`.
- *It tells him what he is on.* The crosshair changes, in shape and not only in colour, when it is over something a bolt can affect: a man, a lamp, a taut rope. Nothing else in the world gets this.
- *It shows the drop.* A small second mark below the centre at long range, so he learns to hold over without a lesson.
- *Zoom.* Holding a second control while the bow is raised narrows the view modestly, about a quarter to a third, and slows turning to match. No scope, no vignette, no change of speed for the bolt. Propose the control; the right mouse button is the obvious one if it is free.
- No crosshair when the bow is not raised or not spanned.

**8.2 The sentries' lamps**

Matt: "requires more work, distinction and details." The lamp is a target the player must find at night from below, so it has to read at a glance.

- Give it a shape of its own: a lantern on a short pole, carried, swinging a little with the walk.
- Give it a pool: its light falls on the walk, on the sentry and down the wall face, and the pool moves with him. This is also how the player reads where the sentry can see.
- Give it a state the player can see. Lit; hit (glass breaks, the light goes, a sound); and what the sentry does next. Proposal: he stops, swears under his breath (a sound, no words to record), and after a while goes to relight it at the corner brazier, which takes him off his beat. That makes the shot a tool for opening a gap, not only for dimming a man.
- Each of the three sentries should be tellable from the others at a distance, by gait or by the lamp's height.

**8.3 The sluices and the windlass**

Matt: they work "but could use more details." He said earlier that the cistern's parts are hard to read.

- Each control should look like what it does: a wheel or a bar on each sluice, a drum and rope on the windlass, and the two sluices different enough to tell apart without a label.
- Show the water answering: it moves at the mouth of whichever sluice is open, the surface falls against a stained line on the wall, and the sound differs between the quiet way and the loud way.
- Show the consequence across the room: the walkway coming clear, the ladder's wet rungs, the counterweight lifting in its pit.

**8.4 The yard**

Matt: "large enough but could use more objects and spaces for fun interactivity and gameplay." Do not enlarge it. Fill it, keeping the centre open for the fight. Candidates, for Matt to choose from before anything is built:

- A well head with a windlass and bucket.
- A lean-to stable with two stalls.
- A small forge or armourer's bench with a rack of pole arms.
- A cart, standing loaded.
- A brazier at the gate and one at the foot of the parapet stair.
- A chapel niche in the wall with a lamp.
- A stack of barrels and sacks by the strongroom.
- A washing trough.

Uses in play, also for Matt to choose: cover and height for the fight; things a bolt can act on (a brazier knocked over, a rope holding a load); things to examine for lore; places for the garrison to be standing when they yield.

**Order.** 8.1 next, since the crossbow is already built and the rest of the act leans on it. 8.2 belongs with C2 (stealth). 8.3 can go any time. 8.4 waits for Matt's choices.

## 9. Addendum, 15 December 2026: after the stealth build (C2)

**9.1 Correction: every player can kill.** C2 lets a strike from behind kill only if the profile learned the ambush in Cologne. That takes the act's one moral choice away from any player who did not, and for him `fort-10` would always play. Matt's decision in section 5 was "from behind an unaware guard, E stuns and a strike kills", with no condition. The design chat's line about the ambush in section 5 was loosely put and is the cause. Make the strike from behind an unaware guard kill for every profile. The ambush strike carried in from Cologne keeps whatever it does in an open fight; it is not what makes the kill possible.

**9.2 The reminder's wording.** "E only stuns" leans on the player. Say both plainly and let him choose. Proposed text, shown once on entering the fort, to every profile: "From behind, unseen: E stuns. A strike kills." Matt may reword it.

**9.3 Confirmed as built**, unless Matt says otherwise after playing: a bolt that strikes a sentry gets Agrippa caught (the sentries are not among the men he can kill); guards beaten in an open fight are down and alive and count in neither counter; no crouch is needed for the kill; the small dark patch and nothing more.

**9.4 Proposal, not yet agreed: Sebastian stays on the windlass.** The windlass creeps back unless held, and the gate can only be raised with the cistern low. So through scenes 5 and 6 Sebastian should still be below, holding it, and come up into the yard with the company once the gate is open. That also removes the oddity of six guards ignoring a second man in their undercroft. Say how it works now, and do not change it until Matt agrees.

**9.5 For Matt to judge in play:** the sight and hearing ranges, how forgiving the meter is, and whether an alerted guard calling everyone within 9 m empties the fort onto him.
