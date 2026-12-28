# Build brief L2-02: Level 2, Act I, the quarry as a hub

Written 22 December 2026 from the Game Design Bible, tab "Level 2 script — The Quarry", which Matt approved the same evening. It extends brief L2-01 and replaces that brief's scenes 1 and 2 (the quarry and the arms). Everything else in L2-01, with its addenda, still stands, including its ground rules: grey-box and placeholders first, Level 1 must not change, say when saves are invalidated, stop and ask Matt where this file is unclear.

Work on branch `split`.

## 0. What this is

The quarry was two conversations and a shooting lesson. It becomes the level's first hub: a place to walk, climb, talk and find things before the night's work.

- **A short required spine:** arrive, the sand table, the arms, leave.
- **Everything else is optional:** the fire with Sebastian, the people of the camp, the Needle and Monsieur, the stone, Ruprecht's wager.
- **Leaving is final for the night.**

Matt's decisions behind this brief:

1. Real, working ladders, climbed within a place. Not door-style.
2. Monsieur is at the top of the Needle.
3. The drawings Agrippa translated in Andorra are the pattern for the crossbow he is given.
4. Monsieur's lines are approved as written.
5. The muleteer is Guillem and the quarryman is Pau. Ruprecht and Barrientos are still placeholder names; keep each speaker a single constant.

Nothing here is recorded. Do not add entries to `voice.json`. Do not reword any line below.

## 1. Build order

### Stage Q-A. Engine pieces (no story in them)

**A1. Move `ask()` into the engine.** It lives in `levels/cologne/places/340-lodging.js`. Level 2 only reaches it because every Cologne part is still built at load. Move it, unchanged in behaviour, and run the Cologne checks.

**A2. A topic list on top of `ask()`.** Given a speaker and a set of topics, each with a label and a conversation id: show the topics not yet heard, plus "Leave"; play the chosen one; return to the list; a heard topic drops out; when none are left the list does not open and the speaker has nothing more to say. What has been heard is saved. Vlad's "Ask me. Two." scene in `710-cave-and-voivode.js` is the precedent; do not change that scene.

**A3. Ladders climbed within a place.**

- A ladder is an object with a foot, a top and a facing. At either end the player is offered "Climb"; E mounts.
- On the ladder: W goes up, S goes down, he faces the ladder, he can look about a little, he cannot draw, guard, shoot or cast. He steps off automatically at the top or the foot.
- In first person the ladder's rungs pass in front of him. In the overhead view he is shown on the ladder. Say what you chose for the overhead camera on tall ladders.
- No jumping and no falling. A ledge edge is a wall.
- Sebastian does not climb. Under the "follow" order he waits at the foot.
- Enemies do not use ladders. None are needed in this brief.
- Write it as an engine feature a level opts into, because the fort and the tower will want it. It must do nothing in Cologne. `game/ladder.js` is an existing ladder model.

**A4. Height that blocks correctly.** `collide()` boxes ignore height, so a box at the foot of a ledge would also block a man standing on top. Shape the ledges through the place's height map. Say how you handled it.

Done when: a test place with one ladder and one ledge can be climbed up and down in both views, and the four Cologne checks pass.

### Stage Q-B. The quarry grows

Grow it upward before outward. Matt found the scale right when empty and expects it to feel small with people in it; the Needle and its ledges are the answer to that, not a bigger floor. Enlarge the floor only as far as the new fixtures need, and say by how much. The checkpoint positions and `check_l2_crossbow` (which uses the lane) will need updating; do that in the same change.

Fixtures, all grey-box:

- **The Needle.** A pillar of uncut rock in the middle of the floor, about 5 by 5 at the base and 12 high (the real one is about 20; this is the compacted quarry). Three ladders lashed up it, with a ledge after the first and after the second, each big enough to stand and turn on. The top is a flat of rock the size of a small room, about 5 by 4, with a broken edge on the side facing the city.
- **The view from the top.** The moon, and the city on its hill with the fort black at its high corner, clear and unobstructed. This is the reason the Needle exists. If the overhead view cannot serve the top, make the top first person only and say so.
- **The fire**, with a place for Sebastian to sit and a place beside it for Landulph's bag.
- **The sand table**, as now.
- **Ruprecht's wagon and the lane**, as now, plus a sack on a long rope that can be set swinging (stage Q-D, the wager).
- **The horse lines**, with mules. Guillem stands here. Barrientos stands apart, near them.
- **A quarryman's hut** against one face. Pau stands at its door.
- **A shrine niche** cut into a face, at head height, empty, old. Perotti stands by it.
- **The way out**, as now.

The dressing cannot be instanced because of the hatch pass. Give the frame rate and the draw-call count in the quarry before and after this stage, in both views.

Do not turn the quarry's compass here unless the turn in L2-01 section 6 has already been done; if it has not, do that first, so the Needle's view is built facing the right way once.

### Stage Q-C. The people

Placeholder figures until Matt's rigged models arrive. Each stands at his place, turns to face Agrippa when spoken to, and can be told from the others at a glance by build, height or one plain mark of dress. Use whatever Level 1 already has for robed and armed figures.

| Who | Where | Notes for the placeholder |
|---|---|---|
| Sebastian | The fire, seated | Existing figure. He rides in with Agrippa and then stays at the fire until Agrippa leaves. |
| Juanetin | The sand table | A lord: the best-dressed man here. |
| Landulph | The sand table; after `fort-01`, at his bag by the fire | Young, a scholar's gown over a soldier's coat. |
| Barrientos | By the horses, apart | Tall, plain, armed. He does not sit. |
| Ruprecht | The wagon | Broad, a leather apron. |
| Brother Perotti | The shrine niche | A Franciscan: grey habit, cord. |
| Guillem | The horse lines | A muleteer: short cloak, staff. |
| Old Pau | His hut | Old, stooped. |
| Stephen | Near the wagon | A boy: clearly smaller than the men. |
| Monsieur | The top of the Needle | The black dog. Reuse the dog from the dream. He sits at the broken edge, facing the fort. |

### Stage Q-D. The script

New speakers: PEROTTI, GUILLEM, PAU, STEPHEN. MONSIEUR exists. JUANETIN, LANDULPH, RUPRECHT and BARRIENTOS come from L2-01.

**Changes to L2-01's table.** `fort-02` and `fort-04` are unchanged. `fort-01` and `fort-03` are replaced by the versions below. Neither was recorded.

#### The spine

*Card:* "Tarragona. June 1508." First person. Agrippa and Sebastian lead their horses in by the south path. The first frame holds the Needle against the moon, and beyond the rim the city and the fort.

| Id | Where, when | Lines |
|---|---|---|
| `quarry-01` | Walking in, straight after the card | SEBASTIAN: Fires. Germans. And nobody has hanged us. We are in time. / AGRIPPA: By a day. / SEBASTIAN: A day is in time. I am going to sit down on something that is not a horse. |
| `fort-01` (replaces L2-01's) | At the sand table | BARRIENTOS: The scholar. You have the Andorra drawings? / AGRIPPA: Here, Captain. In Catalan, as ordered. / JUANETIN: There. My grandfather's roof is under that wall. Tonight I sleep beneath it. / LANDULPH: Tonight you sleep wherever Cornelius says you may. It is his device. / AGRIPPA: It is the fort's own. A place that size must drink. Find where it drinks and you have found its door. / BARRIENTOS: And if the door is shut? / AGRIPPA: Then I come back wet, Captain, and you may storm the wall as you wished to. |
| `fort-02` (unchanged) | From the table toward the wagon. Sebastian has risen from the fire to walk with him for this, and goes back after. | SEBASTIAN: The Castilian does not like you. / AGRIPPA: He does not like being told to wait. No soldier does. / SEBASTIAN: He was not looking at you like a soldier. He was counting. |
| `fort-03` (replaces L2-01's) | At the wagon, on using Ruprecht | RUPRECHT: The pair from Cologne. Late, and alive. Which of you is the one who reads? / AGRIPPA: I am. / RUPRECHT: Then this is yours before it is anyone's. First one off your pattern. Those mountain smiths can file, I'll give them that. / RUPRECHT: Now show me the sword. Hm. Cologne work. Honest, and too light for you. / AGRIPPA: It has served. / RUPRECHT: Against men on foot. Wait until one comes at you on a horse. Then come and talk to me about light. |
| `quarry-02` | At the first mark, as the player first spans | RUPRECHT: Claws over the string. Wind till the nut takes it. Lay the bolt. Now the skin. Don't snatch at it. |
| `fort-04` (unchanged) | When the third mark is hit | RUPRECHT: You think before you loose. Most men loose and then think. Keep the bow. Bring it back or bring me its price. |

After `fort-03` he has the brigandine, the buckler and the crossbow. The three marks are as built: the wineskin at 10 m, the lantern at 20 m, the taut rope at 15 m.

*Guide tip, new on-screen text, not dialogue:* after two misses at the rope, show once: "Crouch and hold still to steady the bow."

*Leaving:* the south path asks, "Go down to the wall? You will not come back tonight." It is available once `fort-04` has played.

In `fort-01` Agrippa hands the drawings to Barrientos. A small roll of paper passing from one figure to the other is enough.

#### The fire with Sebastian

Using Sebastian at the fire opens a topic list (A2). Labels as given. Available from arrival until Agrippa leaves.

| Id | Label | Lines |
|---|---|---|
| `quarry-03` | The ride | SEBASTIAN: Forty-one days. I counted them on the saddle. / AGRIPPA: Götz went by sea, with his officers and the old soldiers. We had a horse each and a date. / SEBASTIAN: And a rope if we missed it. "Deserters, to be hunted." They read it out twice in case we were slow. / AGRIPPA: We were not slow. / SEBASTIAN: You were not slow. I was following the man who could read the milestones. |
| `quarry-04` | Andorra | SEBASTIAN: I still don't see why they sent a recruit over the mountains to a forge. / AGRIPPA: The drawings were in German and Latin, and the smiths read Catalan. A captain heard me arguing with a priest at an inn and decided I was useful. / SEBASTIAN: A valley nobody owns, with hammers going all night. I did not like it. / AGRIPPA: Nor did I. I liked the drawings. That is what I did not like. |
| `quarry-05` | Paired | SEBASTIAN: They put us together at the muster because we were standing next to each other. / AGRIPPA: Götz pairs every new man. One watches while the other sleeps. / SEBASTIAN: And which am I? / AGRIPPA: The one who watches. I had thought that was settled somewhere in France. |
| `quarry-06` | This business | AGRIPPA: I wrote to Landulph from the road that I misliked it. A lord who needs foreigners to take a fort from his own people. / SEBASTIAN: You came anyway. / AGRIPPA: I had a date and a rope, the same as you. And I wanted to see whether it could be done. / SEBASTIAN: It's the second one that worries me. |

#### The camp

One conversation each. Once heard, the person has nothing more to say.

| Id | Who, where, when | Lines |
|---|---|---|
| `quarry-07` | Juanetin, at the table, after `fort-01` | JUANETIN: When I have my own again, Cornelius, no man here goes home poor. Land, for those who want it. I have said so to all of them. / AGRIPPA: And those who hold the land now? / JUANETIN: Hold it of me. They have forgotten. Tonight reminds them. |
| `quarry-08` | Landulph, at his bag, after `fort-01` | LANDULPH: Lint, a saw, a flask of something the Catalans drink. I came to Paris to learn physic and I am going to end by practising it in a ditch. / AGRIPPA: You could have stayed in Paris. / LANDULPH: So could you. We are very bad at staying. |
| `quarry-09` | Barrientos, by the horses, after `fort-01` | BARRIENTOS: The drawings. Who has read them besides you? / AGRIPPA: The smiths who worked from them. The smith here. Why? / BARRIENTOS: I like to know how many men know a thing. Go and get your arms. |
| `quarry-10` | Brother Perotti, at the shrine niche, any time | PEROTTI: The men who cut this prayed here. Not to anyone I could name to my bishop. / AGRIPPA: You are a long way from a cloister, Brother. / PEROTTI: I am where the dying will be. There is a new master of the Holy Office in Castile this year, and another in Aragon, and each watches the other's door. A poor friar does well to be out of doors himself. |
| `quarry-11` | Guillem, at the horse lines, any time | GUILLEM: You're the Germans' clever one. Then tell me. My father paid the bad customs to a lord like yours. The King's sentence ended them. Twenty years we have had it. / AGRIPPA: I know nothing of your customs. / GUILLEM: No. You know a wall and a way in. I hold his mules, sir. I do not hold with him. Remember there was one who said so before. |
| `quarry-12` | Old Pau, at his hut, any time | PAU: They cut the city out of this hole. Wall, market, the place where they killed the beasts. Then the church, after. / AGRIPPA: And left that standing. / PAU: So God could see how deep they'd gone. That's what my grandfather said. Go up it, if they'll let you. The stone's full of the sea up there. |
| `quarry-13` | Stephen, near the wagon, any time | STEPHEN: I can carry that, master. I can carry anything. I carried for the smith till he said I talked. / AGRIPPA: Do you talk? / STEPHEN: Only when there's something to say, master. There's nearly always something. |

#### The Needle

Three ladders. Nothing to fight and nothing to fall from. Monsieur sits at the broken edge, looking at the fort. Using him plays:

| Id | Lines |
|---|---|
| `quarry-14` | AGRIPPA: You. / MONSIEUR: You climbed. Good. I had begun to think you would stand at that table all night being clever. / AGRIPPA: Nine months. Not a word since the voivode's door. / MONSIEUR: You were riding. One does not interrupt a man who is trying not to be hanged for lateness. / AGRIPPA: Why now? / MONSIEUR: Because you came up a ladder to look at a wall, and it is not the first wall I have watched a clever young man look at. / AGRIPPA: You think I should not do it. / MONSIEUR: I think you have decided, and hoped to be told otherwise by a dog. I will not oblige you. Only this. Be careful what you give your word to tonight. You are the sort who keeps it. / MONSIEUR: Go down. The smith is waiting, and you will want both hands. |

When it ends, Monsieur is gone. He is not seen leaving. He is not anywhere else in the quarry afterwards.

**The stone.** Only after `quarry-14`: at the broken edge where he sat, a place to examine. Using it plays:

| Id | Lines |
|---|---|
| `quarry-15` | AGRIPPA: A shell. A sea-shell, whole, shut in the rock. And another. The stone is made of them. / AGRIPPA: Sixty feet above the floor of a quarry, two leagues from the water. The priests will say the Flood left them. The Flood did not lay them down in beds, one age upon another. / AGRIPPA: Somebody ought to write that down. Not tonight. |

These are Agrippa's thoughts; show them as his thoughts were shown in the dream. Then:

- He takes the shell-stone. Add it to what he carries, with a toast in the existing form. Name on screen: "A shell-stone from the quarry".
- Save it in state that belongs to the level, not to the fort (it leaves this act and this level). Say what you called it.
- A lore entry, title "The stone of the Mèdol". Placeholder text until Matt supplies his own: "The golden stone of Tarragona's walls is made of sea-shells pressed into rock. The quarrymen have always known it. Nobody has explained it."
- The script gives no hint of what the stone is for. Add none.

#### Ruprecht's wager

Using Ruprecht again after `fort-04`:

| Id | Lines |
|---|---|
| `quarry-16` | RUPRECHT: Three standing marks. A child could. See the sack on the long rope? I'll set it swinging. Cut it down before I count twenty, and I'll find you a better string and a half-dozen bolts I was keeping for someone I like. |
| `quarry-16w` (won) | RUPRECHT: Hm. I like you a little. Don't tell the others. |
| `quarry-16l` (lost) | RUPRECHT: Twenty. Keep the string you have. It's the string you deserve. |

- The sack swings on its rope across the lane. The player has 20 seconds from the first swing to cut the rope with a bolt. Show the count on screen.
- It can be tried again after a loss. `quarry-16` plays once; later tries start on using Ruprecht.
- The reward is given once: six bolts, and "a better string". Proposal for what the string does: spanning takes a fifth less time. Matt to confirm; build it so the number is one constant.

### Stage Q-E. Checks

- `check_l2_ladder.py`: up and down each of the Needle's ladders in both views; cannot shoot or guard on a ladder; Sebastian waits at the foot.
- `check_l2_quarry.py`: the spine start to finish; the topic list drops heard topics, offers "Leave", and remembers across a save; each camp conversation plays once; the stone cannot be taken before `quarry-14` and can after; the wager's reward is given once; the leave prompt appears only after `fort-04`.
- Update `check_l2_walk.py`, `check_l2_load.py` and `check_l2_crossbow.py` for the new bounds.
- Stills of the Needle's top in first person, with the moon and the fort in frame, for Matt.
- The usual end-of-system set, with `AGRIPPA_GPU=1`, one check at a time in the foreground. Matt's machine ran out of memory on the last long background run.

Say what ran and what did not. How the ladders feel, whether the hub is too slow or too thin, and whether the view from the top lands are Matt's to judge by playing.

## 2. New lines, for the recording list

Sixteen new conversation ids (`quarry-01` to `quarry-16`, with `16w` and `16l`), and two revised (`fort-01`, `fort-03`). About ninety lines: Agrippa about 30, Sebastian 15, Ruprecht 12, Monsieur 5, and two to four each for Juanetin, Landulph, Barrientos, Perotti, Guillem, Pau and Stephen. None is recorded. Two new pieces of on-screen text that are not dialogue: the crouch tip and the leave prompt.

## 3. Not to be decided here

- What the shell-stone is for.
- The final names of Ruprecht and Barrientos.
- Whether Monsieur appears again in Act I.
- Matt's rigged models for any of these people.

## 4. Out of scope

Everything in L2-01's out-of-scope list, plus: enemies on ledges, falling, and any ladder outside the quarry.

## 5. Addendum, 25 December 2026: the crossbow is a cranequin bow

Matt is making a higher-fidelity crossbow model, and its winding gear is a cranequin: a toothed rack with claws that hook the string, wound back by a crank. It has no stirrup and is not drawn by hand.

- **`quarry-02` is reworded**, above. It was "Foot in the stirrup. Draw. Lay the bolt. Now the skin. Don't snatch at it." It is now "Claws over the string. Wind till the nut takes it. Lay the bolt. Now the skin. Don't snatch at it." Unrecorded. If the old line is already wired in, change it.
- **Spanning should look like winding**, not pulling: the right hand turns a crank at the side of the tiller. The time it takes does not change.
- **The model, when it comes.** The design chat has advised Matt to supply it as separate rigid parts in one file, not as a skinned rig: `tiller`, `prod_upper`, `prod_lower`, `trigger`, `nut`, `crank`, `rack`, `bolt`, with two empty markers `hand_R` and `hand_L` for the first-person hands, and no string, the string being drawn by the game from the limb tips to the nut. `tools/glb2js.py` merges a static model into one mesh at present. Tell Matt whether you can keep named parts separate, and what you would need from the export, before he prepares it.
