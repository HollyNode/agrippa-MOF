# Build brief L2-03: Level 2, Act I, under the wall becomes a fight for the path

Written 25 December 2026 from Matt's direction in the design chat the same day, and from his plan `docs/Visual/Level-1/Level-2/` ("Under the Wall (Expansion Proposal)": the wall, the path, a forest strip beside it with a shed among the trees). It extends scene 3 of brief L2-01. The ground rules of L2-01 stand: placeholders first, Level 1 must not change, say when saves are invalidated, stop and ask Matt where this file is unclear.

Work on branch `split`. **Report before building.** Several things here reuse what C2 (stealth) built; say what you will reuse, what is new, and what it costs in frame rate with this many men, before you start.

## 0. What Matt wants, in his words and in order

1. As built, "Agrippa and Sebastian simply walk the path, wait for the guards with lights to pass and enter the drain." That is too easy.
2. Guards patrol the path. Getting by them takes stealth or a fight.
3. If they are caught, the fight is "considerably more difficult than any skirmish up until this point", and the sentries on the wall shoot crossbows at them.
4. Agrippa's stance: "his primary position is stun, immobilize, cause the conquered to flee." Killing can happen here; it is not what he sets out to do.
5. They can hide in the woods and the bushes.
6. A shed among the trees. They can slip into it if undetected, or use it as cover when bolts are flying, and from it Agrippa can put the wall's crossbowmen out of the fight.
7. If they are detected, at some point a wagon of soldiers arrives: six soldiers and a driver.
8. Path torches stand along the road, besides the ones on the wall. Agrippa can light a bolt at one and shoot the wagon's top, setting it alight and scattering a random number of the soldiers. Who flees, and who is stunned or knocked out, is random.
9. Bolts from the wall bring leaves and branches down around them, now and then. No harm to health. It is there to feel real and to give them one more thing to watch.
10. An item to be found in the shed. Not decided yet; leave a place for it.
11. Cutting the bell rope becomes a second- or third-order strategy.
12. The present crossbow and its controls stay as they are for now. Matt is making a new model.

## 1. The space

The strip is 69 by 13 today (`fortWall`, bounds `[VWX-34.5, VWX+34.5, -6.4, 6.6]`), with the wall on one long side. Widen it away from the wall by about 20 to take the forest. Keep the wall, the path, the ditch, the outflow, the bell and the three sentries where they are. Update the checkpoint, the walk check and the watch check for the new bounds in the same change.

From the wall outward:

- **The wall**, as built.
- **The path**, as built, with **three standing torches** along it on iron poles, unevenly spaced, lit. Each throws a pool of light. A man in a torch's pool is as visible as in a lamp's.
- **The forest.** Trees as cover: a trunk blocks a sight line and a bolt. **Bushes** in clumps: a man crouched in a bush is not seen beyond 1.5 m, and cannot be seen at all from the wall. Two dense groves, as on Matt's plan, with a thinner gap between them.
- **The shed**, in the gap, its door facing the path, about 4 by 3. One window slit on the wall side. Inside: room for two men, and one empty place on a shelf for an item to come (see section 6).

The overhead view must still read under the trees. Say how you handle the canopy: hidden or faded over the player.

## 2. The men

### On the wall: three sentries, now crossbowmen

Unaware, they are as built: beats, lanterns on poles, pools of light, a shot lamp sends its man to relight.

Once the alarm is up (section 3):

- A sentry shoots at Agrippa or Sebastian whenever one of them is in a lit pool (a lantern's or a torch's) or on open ground within about 25 m. He cannot see into the bushes, behind a trunk, or into the shed.
- **Every shot is announced:** he stops, shoulders the bow, a short call (a sound, no words), about a second's pause, then the bolt. It can be sidestepped, taken on the buckler with a timed guard, or stopped by a tree.
- He needs about five seconds between shots.
- A hit hurts about as much as a strong blow. Tune it so two sentries in the open are deadly and one is survivable.
- **He can be put out of the fight.** A bolt from Agrippa that strikes him drops him behind the parapet: wounded, alive, out for the night. Count it in `fort.stuns`. This replaces the old rule that a bolt striking a sentry gets Agrippa caught. From the shed's door or window slit the wall is in range and the sentries cannot see in, which is the shed's purpose.

### On the path: two patrols

- A pair with one lantern between them, and a single man with his own.
- They use the guard behaviour built for inside the fort: cone, hearing, suspicious, goes to look, alerted, lamp can be shot out.
- **Not random, and not fixed.** Three pre-set variations of routes and pauses; one is chosen when the player enters the strip, and it stays chosen through retries until the act is restarted. Matt asked for random guards; the design chat's advice, which he has seen, is that a pattern the player can watch and learn is what makes stealth fair, and it keeps the checks repeatable. Let the checks choose the variation.
- In a fight they are a step harder than Level 1's men: a little more health, a shorter wind-up. Say the numbers.

### The wagon: six soldiers and a driver

Only if the alarm reaches the gate (section 3).

- It comes down the path from the west end, announced well ahead: hooves and iron tyres, a lantern swinging on the box, growing. Give the player a clear ten seconds between first hearing it and its arrival.
- A covered wagon: a canvas tilt over hoops. Two horses. Placeholders are fine; Matt has no horse model yet.
- It stops about mid-strip. If nothing is done, the six climb down over about four seconds and fight, the driver stays on the box, and the fight with six, plus the patrols, plus bolts from the wall, is meant to be nearly unwinnable in the open.

## 3. Alarm, and what follows from it

Being seen no longer restarts the night. The old rule (the meter fills, the night begins again at the east end) is removed. Dying returns him to the start of the strip as any death does.

| Event | Consequence |
|---|---|
| A path guard or a sentry becomes alerted | The alarm is up on the strip. The other patrol comes. The sentries start to shoot. |
| The alarm is up and the bell rope is whole | A sentry rings the bell within a few seconds. The wagon arrives about 40 seconds later. `fort.bellCut` stays false, so the yard fight is the larger one, as already built. |
| The alarm is up and the bell rope was cut | No bell. A sentry leaves the wall to run for help. The wagon arrives about 100 seconds later. If that sentry is dropped by a bolt before he is off the wall, no wagon comes. |
| Everyone on the strip is down or fled, and no wagon is coming | The alarm ends. The way to the outflow is clear. |

So cutting the rope early buys time or, with one more good shot, prevents the wagon altogether. That is the second- and third-order play Matt wants.

## 4. Fire

- At a standing torch, with the bow raised and a bolt laid: "Light the bolt" (E). The laid bolt burns for about twelve seconds, then goes out and is an ordinary bolt again. A lit bolt gives Agrippa away like a lantern.
- A lit bolt that strikes the wagon's tilt sets it alight. A lit bolt that strikes anything else goes out.
- When the tilt catches:
  - (Replaced on 27 December: the wagon now burns and blows up where it stands. See section 11.)
  - Each of the six is decided at random, separately: **flees** (runs for the west end and is gone), is **knocked out** (lies where he lands, alive, for the rest of the act), or **fights**. Weight it so that on average three flee, one or two are knocked out and one or two fight, and never fewer than one flees. If the tilt is lit before they have climbed down, as above. If some are already down and fighting, only those still aboard are decided; the ones on the ground fight on.
  - Count fled and knocked-out men in neither kill counter. Knocked-out men count in `fort.stuns`.
- The fire is light. For as long as the wagon burns on the strip, the ground around it is lit for the sentries.

## 5. Hiding, cover, and the leaves

- Crouched in a bush: unseen beyond 1.5 m by path guards, unseen entirely from the wall. Running into a bush while watched does not hide him; he must break the sight line first.
- A trunk blocks sight and bolts.
- The shed: entering it unseen hides both men completely. Entered while seen, the men outside know where they are and will come to the door, but the sentries still cannot shoot in.
- Sebastian: under "follow" he crouches when Agrippa crouches and keeps to cover with him; under "wait" he stays hidden where he is put. Once the alarm is up he fights beside Agrippa as he did in Level 1, and the guards no longer ignore him. He can be hurt; say what happens when he is beaten (Level 1's rule, if it has one).
- **Leaves and branches.** When a sentry's bolt passes through or strikes the canopy, a scatter of leaves and now and then a small branch comes down at that spot over a second or two, with a rustle and a crack. No damage, no collision. It should happen often enough in a fight to be noticed and not so often that it becomes weather. It also tells the player where the last bolt went.

## 6. Who can die here

Matt's rulings, 25 December: Agrippa's stance is to stun, immobilize and make men run. "Hard fights can end in death. We will escalate consequences for this as the game progresses, but for now a hard kill is a hard kill." And the cost applies: a kill on the path counts against him at the end of the act.

So a death in the open is possible, it comes from how hard he hits, and the player can learn the rule:

- **A man whose health is ended by an ordinary cut** is knocked out (alive, where he falls) or flees (wounded, runs for the west end). Decide at random, about half and half.
- **A man whose health is ended by a hard blow dies.** A hard blow is any of: a cut landed while he is staggered from a turned blow (the 1.7 times window); the ambush strike carried in from Cologne; a crossbow bolt.
- **A strike from behind on an unaware path guard kills**, as inside the fort. E stuns, as inside.
- **Sentries dropped from the wall by a bolt** are the exception to the bolt rule: wounded, alive, out for the night, counted in `fort.stuns`. Matt's word for them was "immobilize".
- **Men from the wagon** follow the same rules once they are on the ground and fighting. Those scattered by the fire are fled or knocked out, never dead.

**The tally.** Count every death on the strip in `fort.pathKills`. `fort-10` (Bernat's "Your word, German.") now plays only if `fort.kills` and `fort.pathKills` are both 0. Matt has confirmed this cost. Update L2-01's flow check for it.

Say plainly in the hand-back how often a careful fighter ends up with a death he did not intend. If it is common, the design chat will want to look at the rule again with Matt.

## 7. What stays

- `fort-05` (the megalithic stones) plays as before, when they are first near the wall's base and nobody is alerted. If the alarm is up when they reach it, hold it until the strip is quiet.
- The outflow, the examine at the base, the two optional shots (a lamp, the bell rope) are unchanged.
- The crossbow's controls are unchanged. For the record: R raises it and goes to first person; a tap of R lowers it; holding R, standing still, spans and lays a bolt; click or Space looses; the right mouse button zooms; Q lowers the bow and guards with the sword.
- The shed's item: one empty, examinable place on a shelf. Using it shows nothing yet. Matt will say what lies there.

## 8. Words and sounds

No conversation is added and none is changed.

New on-screen text, not dialogue: "Light the bolt"; "Hide in the shed"; a one-time tip the first time bolts fly, "Trees and the shed stop a bolt. A bush hides you from the wall."

One new bark for Sebastian, on-screen text in the existing form, approved by Matt: when the wagon is first heard, Sebastian: "Wagon. On the road."

Sounds wanted from Matt (silent until supplied; give each a named slot as `FORT.SOUNDS` does): a sentry's call before he shoots; a bolt striking wood; a bolt passing; leaves and a branch falling; the bell; hooves and wheels approaching; the tilt catching fire; horses bolting; men shouting as they run.

## 9. Checks

- `check_l2_path.py`: each of the three patrol variations loads and walks; a clean stealth run reaches the outflow with no alarm; a seen run raises the alarm without restarting; the bell rings when the rope is whole and not when it is cut; the wagon comes at about 40 s with the bell and about 100 s without, and not at all if the runner is dropped; a lit bolt lights the tilt and an unlit one does not; after the fire, the six sort into fled, knocked out and fighting with at least one fled; a bush hides from the wall; the shed stops bolts; a bolt drops a sentry; an ordinary finishing cut never kills; a finishing cut on a staggered man, an ambush strike and a bolt do, and each adds to `fort.pathKills`; a strike from behind adds to it; `fort-10` is withheld when it is above 0.
- Update `check_l2_watch.py`, `check_l2_walk.py` and `check_l2_load.py`.
- Frame rate on the strip at the worst moment (three sentries, three patrol men, seven from the wagon, the fire, falling leaves), in both views.
- Stills: the forest and shed overhead and in first person; the wagon burning.

Whether the fight is hard in the right way, whether hiding feels fair, and whether the wagon is a thrill or a wall are Matt's to judge by playing.

## 10. Out of scope

The shed's item. Horses that can be ridden. The new crossbow model. Any change to the quarry, the drain, the fort or Cologne.

## 11. Addendum, 27 December 2026: the blast

Where this section differs from anything above, this section wins.

**Already built, on Matt's direction in Claude Code, and recorded here:** a lit bolt sets the tilt alight where the wagon stands; it burns for three and a half seconds; the powder under it goes up; the tilt and boards are thrown; the driver is knocked from his box; the horses break loose and run east; every man still on the wall flees; the wreck smoulders and stays.

**Who the blast hurts (Matt, 27 December).**

| Distance from the wagon | Effect |
|---|---|
| Up to 2 m | Knocked out |
| Over 2 m, up to 6 m | Loses 50% of full health |
| Over 6 m, up to 8 m | Loses 10% of full health |
| Over 8 m | Nothing |

How the design chat reads the points the ruling leaves open. Each waits for Matt; make each easy to change:

- *Distance* is measured from the nearest side of the wagon's body, not its centre. The wagon is over 3 m long, so from the centre the 2 m ring would barely clear its ends.
- *Everyone counts alike:* Agrippa, Sebastian, the patrols and the six. The sentries on the wall are out of reach and flee as built.
- *Percentages are of full health.* A man who has less than that left goes down knocked out.
- *The blast never kills.* Men it puts down count in `fort.stuns`, never in `fort.pathKills`.
- *Agrippa knocked out* is Agrippa beaten: the same as any defeat, back to the start of the strip. Sebastian knocked out follows whatever rule he has now for being beaten; say what that is.
- *Cover does not reduce it* for now.
- Men already decided when the tilt caught (fled, knocked out) are not decided twice.

The burn gives a player who stands too near three and a half seconds to run. Make that readable: the fire should visibly climb.

**Checks.** Extend the path check: a man at 1.5, 4, 7 and 9 m, measured as above, is knocked out, loses half, loses a tenth, and loses nothing; the same for Agrippa; a man at 4 m with a third of his health left is knocked out; no blast adds to `fort.pathKills`.

**The wagon's model.** Matt means to make it in named parts, whole and broken, so the blast can throw real wheels and boards. `tools/glb2js.py` reads only the first mesh of a GLB and recentres and rescales it, so a model in parts would lose all but one. Add a parts mode: every named object kept separate, with its own pivot and position, at one shared scale; the existing mode unchanged. The crossbow needs it too and will come first.

## 12. Addendum, 27 December 2026 (evening): the wagon's model

Three files are in `source-assets/level-2/wagon/`. They replace the placeholder wagon in `799m-path-wagon.js`; the horses, the driver and the men stay as they are.

| File | What it is |
|---|---|
| `wagon.glb` | Two scenes. `whole`: the node `wagon` with 38 named pieces. `broken`: the node `wagon_broken` with 13, each already standing where its whole one was, so a swap does not jump. |
| `wagon.parts.json` | For each piece: pivot, place, size, weight, triangles, what the blast does with it (`blast`), and what it turns into (`becomes`). Also the places of the driver's seat, the fire, the powder, the tailboard to search, and the two horses. |
| `wagon-cover.jpg` | The painted cover, from Matt's own drawing. Also inside the GLB. |

- **Axes:** metres; front +x, up +y, the wagon's own right +z; ground at y = 0. The placeholder faces +x too, but its body is centred at x = -1.2 and this one at x = 0: move the group, not the pieces.
- **Colours** are vertex colours, with one material for everything but the outside of the cover, which uses the picture. Keep them linear.
- **Triangles:** 22,272 whole, 12,208 broken. The two sides are 9,096 of the whole.
- **Draw calls:** 39 if every piece is its own mesh. Until the blast, draw it as few merged meshes: the body, the four turning wheels, the cover. Split it into pieces only at the blast.
- **`blast` is a proposal**, for Matt to change: `stays`, `thrown`, `swapped`, `debris` (with a suggested number of copies) and `spare`.
- **Converter:** this is the first real test of the parts mode asked for in section 11. `glb2js.py` drops pictures, so load the cover's picture as the banner's is, or say what you would rather do.
- **Checks:** all 51 names arrive; the wheels turn about their hubs; nothing jumps at the swap; frame rate on the strip at the blast, in both views.

The wagon is one of Maximilian's, stolen on the road; that is why the garrison's relief carries his eagle. The lines for it are approved; see section 13.

## 13. Addendum, 27 December 2026 (night): the stolen wagon's lines, approved

Approved by Matt as written. New and unrecorded: add nothing to `voice.json`, and do not reword them. The step-by-step for the model is `source-assets/level-2/wagon/INSTRUCTIONS.md`.

| Id | Where, when | Lines |
|---|---|---|
| `quarry-17` | The quarry, on using Ruprecht after `fort-04`. It plays first; the next use begins the wager, `quarry-16`, as built. Once only, saved with the others in `fort.said`. | RUPRECHT: There were two wagons. This one, and the one with the powder in it. / AGRIPPA: Where is the other? / RUPRECHT: Somebody else's, since Thursday. They took it off the coast road, Emperor's eagle and all. If you see it, don't stand near it with a light. |
| `wagon-01` | Under the wall, once, when the wagon first comes into clear sight. | SEBASTIAN: That's the Emperor's eagle. That's one of ours. / AGRIPPA: It was. It's the one with the powder. |

`wagon-01` comes in the middle of a fight, so it must not stop play: show it as two on-screen lines in the form of Sebastian's barks, one after the other, after "Wagon. On the road." has gone. If Sebastian is not there or is down, show neither. It does not depend on `quarry-17` having been heard.
