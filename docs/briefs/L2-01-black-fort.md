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

**C5. Block with the buckler.** Level 1 has a guard. Check what it does. Act I needs: a timed block that turns a blow and opens the enemy for one answer. Teach it with two on-screen prompts in the yard fight, then stop prompting.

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
