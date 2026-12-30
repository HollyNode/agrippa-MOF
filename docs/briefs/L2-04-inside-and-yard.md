# Build brief L2-04: the undercroft, the yard and the gate

Written 29 December 2026 from Matt's direction in the design chat. Level 2, Act I, scenes 5 and 6. The plan is `L2-04-plan.png` beside this file; its sizes and places are starting points, so move a thing if it plays badly and say so. North is up on the plan.

Where this differs from briefs L2-01 to L2-03, this one is right.

## 0. What Matt asked for

1. The undercroft looks better and is larger, with more places for Agrippa to hide.
2. Sebastian picks one hiding place and keeps to it. He leaves it only if Agrippa is in a melee.
3. The yard is larger and looks better, with a second stair to a second stretch of wall like the existing one.
4. A start on how the closed gate is opened, which leads to the place where the garrison yields and is killed. **Corrected by Matt, 29 December, evening:** the gate opens onto a new area beyond it, and the killing happens there, not in the yard.

**Order of work. Stop after each stage so Matt can play it.**

| Stage | What | Status |
|---|---|---|
| A | The undercroft, and Sebastian in it | Build |
| B to E | The yard, the gate, the court and the end of the act | See brief L2-05 |

**No line of dialogue is added, changed or removed in stages A and B.**

## 1. Stage A: the undercroft

### Size and shape
- From 12 by 8 to **22 by 16**, by growing west, north and south. Its east wall stays at X+6, so **the stores, the guardroom, the stair and their doorways stay where they are.** The hatch moves to the west end; move its door, the cistern's door to it and the `inside` checkpoint with it.
- 4.2 high in the undercroft; the east rooms keep 3.2.
- Fifteen stone piers, 4 metres apart. The two alcoves go.

### Look
The quality bar is Matt's quarry (`docs/Visual/Level-1/Level-2/Valencia1st.png` and `Valencia3rd.png`) and what `799i` did for the wall: painted stone, worn edges, warm light against deep dark. No flat grey left.
- **Roman below, Gothic above.** The lowest courses are the same great worn blocks as under the wall. The piers and the ribbed vault on them are later, smaller, golden limestone. Draw the vault in first person only.
- A stone floor, uneven, with a worn track along the guards' beats, a drain channel, damp near the hatch, straw and spilt grain.
- **Three hanging lamps** with real pools of light and dark bays between them. Keep the number of real lights low; use painted glow for the rest.
- What a garrison keeps: three great wine tuns on cradles, oil jars, sacks, timber, a handcart, rope and tackle, straw. One bay of the vault has fallen, leaving rubble.
- The stores and guardroom get the same stone, so they do not look left behind.

### Hiding
- Fourteen places, numbered on the plan: behind and between things, under the handcart, in the rubble, in the straw. The stores' shelves (13) and the space under the stair (14) stay.
- No more than about 5 metres from any one to the next, on both routes to the stair.
- **One rule the player can learn:** crouched in one of these and not watched as he went in, he is not seen beyond 1.5 metres. Reuse the bush rule from under the wall (`PA.cover`, `PA.hidOK`). Say "Hidden" on the meter.
- The three hanging lamps are targets. A bolt puts one out and darkens its bay. A guard who sees it go comes to look and relights it, as the sentries do.

### The guards
- Still six. Do not add any: the ledger says nineteen men are at their posts, and the act's men now add up to that.
- `b1` walks the west half. `b2` walks the east half and looks into the stores. The two at dice and the two asleep stay.
- All their sight, hearing, stun and kill rules stay as they are. Only the routes change, `routeTo` included.

### Sebastian
1. **He gets up there with Agrippa.** Now the windlass creeps back unless he stays on it, and the gate needs the water low, so he could not come. New: when Agrippa goes up through the hatch while Sebastian holds the windlass, Sebastian **wedges it** and follows a few seconds later. On screen: "Sebastian wedges the windlass and comes up after you." Keep it as a saved flag that counts as held. The water stays down, and scene 7 still works: Agrippa will knock the wedge out.
2. **If Agrippa goes up without him holding it,** nothing changes from now: the water comes back, and Agrippa must go down and settle it.
3. **He picks one place.** On coming up he goes to 1, 2 or 12: the nearest that no guard can see at that moment. He crouches there. Save which.
4. **He stays.** He does not follow Agrippa about the undercroft, the stores or the guardroom. Guards do not notice him there. T in here gets his existing "I'll keep here." (`order-01`) and he does not move.
5. **He comes out only for a melee:** an alerted guard within reach of Agrippa, blows being struck. Being seen is not enough, nor a stun, a quiet kill or a bolt. Then he fights as he does under the wall, with the same rules for his blows. He has no path-finding, so give him a few waypoints between the piers; he must not push through them or stick.
6. **When it is over** he goes back to the same place.
7. **When Agrippa takes the stair to the yard,** Sebastian comes up behind him, whichever place he was in.

## 2 and 3. The yard and the gate

Replaced by brief `L2-05-gate-court-and-word.md`. The yard half of `L2-04-plan.png` is out of date too.

## 4. Checks

Follow "Testing" in `CLAUDE.md`. Stages A and B are level 2 work each. Most likely to break, so check first:
- A: hatch to stair on foot by both routes; the six guards walk their beats without sticking; Sebastian hides, stays when Agrippa is only seen, comes out for a melee, goes back, and follows to the yard; the wedge holds through a save and load.
- `check_l2_walk.py`, `check_l2_watch.py` and `check_l2_orders.py` hold coordinates that will move. Update them; run only the parts that cover the stage.

Two still frames for each stage, one in each view. Give the frame rate in each room beside the old one. Say when saves stop working.
