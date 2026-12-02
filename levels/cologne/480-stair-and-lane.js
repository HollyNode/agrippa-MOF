const stairPos = new THREE.Vector3(34.4,0,20.4);
const stairMen = [spawnMan(32.4,19.0,{coat:0x4a3a2c, weapon:'cudgel', breaks:true, yaw:1.2, exit:new THREE.Vector3(8,0,36)}),
                  spawnMan(33.0,22.3,{coat:0x3a3f36, weapon:'knife', hat:false, vsSeb:true, yaw:1.9, hp:40, dmg:7, speed:3.9})];
const stairBand = { men:stairMen, done(){ say([
    [JK,'You should not have. Now they will say a Jew set soldiers on Christians.'],
    [AG,'They will say it anyway. Let it at least be true that someone stood here.'],
    ['Sebastian','Who is he to you?'],
    [AG,'A friend.'],
    ['Sebastian','Then I am glad of it. Though I would have done as much for a stranger\'s dog. It was a good stair.']],
  () => { stair = 3; earn(5, 'a purse dropped on the stair'); refreshQuest(); refreshJakob(); lore('Statecraft','The Friar\'s Hired Men','Two men with a cudgel and a knife were keeping the ferry stair on a friar\'s orders. Someone is paying for muscle in Cologne tonight.',25); if(jq === 0) setTimeout(jakob1, 700); }, { src:'v-stair.mp3', cues:[27.06, 32.17, 37.03, 38.22, 39.9] }); } };
stairMen.forEach(m => m.band = stairBand);
function startStair(){ if(stair) return; stair = 1; stairMen.forEach(m => m.g.visible = true); refreshQuest(); refreshJakob(); }
const konrad = (() => { const r0 = root; root = town; const g = robed({robe:M.linen, tall:1.06}); root = r0;
  box(.86,1.25,.1,M.dark,0,.95,-.3,g,false).rotation.x = .16; const c = new THREE.Mesh(new THREE.SphereGeometry(.25,10,8,0,6.283,0,1.9), M.dark); c.position.set(0,1.8,-.05); g.add(c);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(.1,8,6), L(0x0c0a0a)); hand.position.set(-.42,.86,.3); g.add(hand);
  const em = new THREE.Mesh(new THREE.SphereGeometry(.045,6,4), glow(0xff5a20)); em.position.set(-.42,.9,.36); g.add(em);
  g.position.set(20.6,0,-31.5); g.rotation.y = 1.2; g.scale.y = .74*1.06; g.visible = false; return { g, em, leave:0 }; })();
function startFallout(){ fall = 1.5; const k = konrad.g.position; seb.hold = new THREE.Vector3(k.x+.2,0,k.z+1.25); seb.holdYaw = Math.PI;
  say([
    ['The edge of the wood','A man is on his knees in the leaves. The white of his habit is the only clean thing in the churchyard. His right hand is black to the wrist, and it smokes.'],
    ['Brother Konrad','It was bound to the hand. They did not tell me it was bound to the hand.'],
    [AG,'Who did not tell you?'],
    ['Brother Konrad','You think I made it? A lecturer in logic? I was given a book, and a word, and a woman to try them on. I am an obedient man. It is the whole of my talent.'],
    ['The edge of the wood','Sebastian is there before you. His blade is under the friar\'s chin.'],
    ['Sebastian','One stroke, and Cologne is rid of him. No one saw. The wood is full of dead men already.'],
    ['Brother Konrad','Staupitz. Yes, I know the name. Ask your kinsman what the Augustinians would give to have a Preacher killed by one of theirs. Then ask him what it would cost.'],
    ['Sebastian','Get up. Go. Before I think better of it.'],
    [AG,'You let him go.'],
    ['Sebastian','Kill a friar and we hang, the pair of us, and the woman burns anyway for our crime. Let him carry that hand back to whoever lent it to him.'],
    ['Brother Konrad','Agrippa of Nettesheim. Licentiate in both laws. I have it written down.']],
  () => { fall = 2; seb.hold = null; konrad.leave = .001; konrad.g.scale.y = 1.06; refreshQuest();
    if(lore('Statecraft','The Burned Hand','The Familiar was bound to Brother Konrad\'s right hand, and he was not told. Someone gave him the book and the word. He is a tool. Sebastian let him go.',60)) toast('Journal: The Burned Hand', 2600); }); }

/* ---------- Preachers' Lane: the notary's table and Ruprecht's men ---------- */
const lanePos = new THREE.Vector3(-24.3,0,-68);
(function lane(){ const r0 = root; root = town;
  const {S, rng, tim, stn, fwMat, P, TUFF, BAS, storey, render, slate, fmHouse} = FMK, GO = window.__goth; let sd = 31; const rnd = () => (sd = (sd*16807)%2147483647)/2147483647;
  // ---- the ground: cobbles in the lane, and on them ruts, damp, mud; stone dust and chippings in the masons' yard
  { const tx = window.__cobble(96, 90); tx.repeat.set(20/8.4, 46/8.4); const m = new THREE.Mesh(new THREE.PlaneGeometry(20,46), new THREE.MeshLambertMaterial({map:tx})); m.rotation.x = -Math.PI/2; m.position.set(-24.25,0,-64.4); m.receiveShadow = true; root.add(m);
    const K = 24, x0 = -34.4, z0 = -87.4, W = 20*K, H = 47.4*K, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), X = x => (x - x0)*K, Z = z => (z - z0)*K;
    const blot = (x, z, r, col, a, n=1) => { for(let i=0;i<n;i++){ const px = X(x + (n > 1 ? (rnd()-.5)*r*1.3 : 0)), pz = Z(z + (n > 1 ? (rnd()-.5)*r*1.3 : 0)), rr = r*K*(n > 1 ? .35 + rnd()*.5 : 1), gr = g.createRadialGradient(px,pz,rr*.1,px,pz,rr); gr.addColorStop(0,`rgba(${col},${a})`); gr.addColorStop(1,`rgba(${col},0)`); g.fillStyle = gr; g.fillRect(px-rr,pz-rr,rr*2,rr*2); } };
    for(let i=0;i<70;i++) blot(-34 + rnd()*14, -85 + rnd()*45, 2 + rnd()*5, rnd() < .55 ? '20,18,14' : '190,180,155', .05 + rnd()*.08);
    g.lineCap = 'round'; for(const [w, col, a] of [[4.6,'176,166,140',.09],[2.8,'176,166,140',.07],[1.5,'26,22,16',.1]]){ g.strokeStyle = `rgba(${col},${a})`; g.lineWidth = w*K; g.beginPath(); g.moveTo(X(-24.2),Z(-40)); g.lineTo(X(-24.6),Z(-60)); g.lineTo(X(-24.2),Z(-84.6)); g.stroke(); } for(const o of [-.7,.7]){ g.strokeStyle = 'rgba(18,15,11,.34)'; g.lineWidth = .16*K; g.beginPath(); g.moveTo(X(-24.2+o),Z(-40)); g.lineTo(X(-24.6+o),Z(-60)); g.lineTo(X(-24.2+o),Z(-84.6)); g.stroke(); }
    { const gr = g.createLinearGradient(X(-28),0,X(-25.8),0); gr.addColorStop(0,'rgba(14,16,18,.45)'); gr.addColorStop(1,'rgba(14,16,18,0)'); g.fillStyle = gr; g.fillRect(X(-28),Z(-84.9),2.2*K,45*K); const g2 = g.createLinearGradient(0,Z(-84.9),0,Z(-82.6)); g2.addColorStop(0,'rgba(14,16,18,.5)'); g2.addColorStop(1,'rgba(14,16,18,0)'); g.fillStyle = g2; g.fillRect(X(-34),Z(-84.9),14*K,2.3*K); }
    for(let z=-84.9, r=0; z<-82.9; r++){ const h = .65 + rnd()*.4; for(let x=-27 - rnd(); x<-21.4;){ const w = .9 + rnd()*1, v = 108 + Math.floor(rnd()*30); g.fillStyle = '#35322b'; g.fillRect(X(x),Z(z),w*K,h*K); g.fillStyle = `rgb(${v},${v-3},${v-12})`; g.fillRect(X(x)+1.5,Z(z)+1.5,w*K-3,h*K-3); x += w; } z += h; }
    blot(-26.4,-51.6,4.4,'52,40,24',.42,7); g.lineWidth = 1.6; for(let i=0;i<260;i++){ const a = rnd()*6.28, d = Math.sqrt(rnd())*3.2, x = X(-26.2 + Math.cos(a)*d), z = Z(-52 + Math.sin(a)*d), bb = rnd()*3.14; g.strokeStyle = `rgba(${176+rnd()*40|0},${150+rnd()*30|0},78,${.3+rnd()*.4})`; g.beginPath(); g.moveTo(x,z); g.lineTo(x+Math.cos(bb)*(4+rnd()*7),z+Math.sin(bb)*(4+rnd()*7)); g.stroke(); }
    for(const [px, pz, pr] of [[-25.6,-45.4,1.1],[-22.6,-66.6,1.3],[-26.2,-77,1]]){ g.save(); g.translate(X(px),Z(pz)); g.rotate(rnd()*3); g.beginPath(); for(let k=0;k<=14;k++){ const a = k/14*6.283, rr = pr*K*(.7 + .3*Math.sin(a*3 + px) + .12*Math.sin(a*5 + pz)); k ? g.lineTo(Math.cos(a)*rr*1.3,Math.sin(a)*rr*.8) : g.moveTo(Math.cos(a)*rr*1.3,Math.sin(a)*rr*.8); } g.closePath(); g.strokeStyle = 'rgba(150,150,140,.28)'; g.lineWidth = 5; g.stroke(); const gr = g.createRadialGradient(-pr*K*.3,-pr*K*.2,2,0,0,pr*K*1.3); gr.addColorStop(0,'rgba(44,54,72,.92)'); gr.addColorStop(1,'rgba(12,15,22,.92)'); g.fillStyle = gr; g.fill(); g.restore(); }
    // the yard
    g.fillStyle = '#5d584c'; g.fillRect(X(-20.5),Z(-84.9),6*K,45*K); for(let i=0;i<900;i++){ const x = -20.4 + rnd()*5.8, z = -84.8 + rnd()*44.6, q = rnd(); g.fillStyle = q < .5 ? `rgba(${170+rnd()*40|0},${164+rnd()*36|0},${140+rnd()*30|0},${.25+rnd()*.4})` : q < .8 ? 'rgba(30,27,22,.3)' : `rgba(${50+rnd()*20|0},${66+rnd()*20|0},36,.4)`; g.beginPath(); g.ellipse(X(x),Z(z),(.06+rnd()*.3)*K,(.05+rnd()*.2)*K,rnd()*3,0,7); g.fill(); }
    for(const [bx, bz] of [[-17.6,-45],[-16.4,-48.6],[-18,-54],[-16.8,-60.5],[-17.8,-67],[-16.2,-72.5],[-18.2,-78],[-16.5,-57.4],[-16.5,-70]]){ const px = X(bx), pz = Z(bz), gr = g.createRadialGradient(px,pz,4,px,pz,2.4*K); gr.addColorStop(0,'rgba(196,188,164,.5)'); gr.addColorStop(1,'rgba(196,188,164,0)'); g.fillStyle = gr; g.fillRect(px-2.4*K,pz-2.4*K,4.8*K,4.8*K); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const om = new THREE.Mesh(new THREE.PlaneGeometry(20,47.4), new THREE.MeshLambertMaterial({map:t, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2})); om.rotation.x = -Math.PI/2; om.position.set(x0+10,.012,z0+23.7); om.receiveShadow = true; om.renderOrder = 1; root.add(om); }
  places.town.bounds[2] = -84.4;
  collide(-14.6,-92,42,-39.7); collide(-44,-92,-34.4,-40.6);
  // ---- the west side: four houses of the lane
  { const gT = (seed, o) => (g, ge, W, H) => { const r = rng(seed); P.plaster(g,0,0,W,H,o.base || '#cfc2a2',r); P.ashlar(g,0,H-28,W,28,r,BAS); const ww = (o.ww || 1.2)*S, wh = 1.1*S, wy = H*.26; for(const u of o.wins){ const wx = W*u - ww/2; P.win(g,ge,wx,wy,ww,wh,o.lit,r); if(o.shut) for(const s2 of [-1,1]){ g.fillStyle = '#4a3826'; const shx = s2 < 0 ? wx - 26 : wx + ww + 4; g.fillRect(shx,wy-3,22,wh+6); g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeRect(shx+.5,wy-2.5,21,wh+5); } P.brace(g,wx-14,H-28,wx+ww/2,wy+wh+12,8); P.brace(g,wx+ww+14,H-28,wx+ww/2,wy+wh+12,8); } P.door(g,W*.7-.55*S,H-28-2*S+24,1.1*S,2*S,'seg',r,false); for(const px of [0,W*.57,W*.86,W-.17*S]) P.beam(g,px,0,.17*S,H-28,r); P.beam(g,0,0,W,.2*S,r); P.beam(g,0,wy+wh+8,W*.57,.13*S,r); };
    const gS = (seed, lit) => (g, ge, W, H) => { const r = rng(seed); P.ashlar(g,0,0,W,H,r,TUFF); P.ashlar(g,0,H-34,W,34,r,BAS); for(const u of [.16,.4]){ const ww = .9*S, wh = 1.2*S, wx = W*u - ww/2, wy = H - 1.1*S - wh; P.win(g,ge,wx,wy,ww,wh,lit,r,true); g.fillStyle = '#9c927e'; g.fillRect(wx-9,wy+wh+4,ww+18,7); } P.door(g,W*.7-.62*S,H-2.3*S,1.24*S,2.3*S,'round',r,true); };
    fmHouse({ x:-31.2, z:-45.6, w:6.4, d:9.6, gh:5.4, seed:311, glit:true, chim:[[-1,-2.2,2.2]], fl:[ { h:3, draw:gT(901, {wins:[.17,.42], lit:true, ww:1}) }, { h:2.7, draw:storey(312, {win:[1,2,5,6], lit:[1,2], mann:true}) }, { h:2.4, draw:storey(313, {win:[2,3,4,5], lit:[5], mann:false}) } ] });
    fmHouse({ x:-31.2, z:-55.6, w:6.4, d:9.6, gh:5.2, seed:321, step:true, jut:0, glit:false, chim:[[-1.4,2.2,2.3]], fl:[ { h:3.2, plain:true, draw:(g, ge, W, H) => { const r = rng(902); P.plaster(g,0,0,W,H,'#c4baa2',r); P.ashlar(g,0,H-34,W,34,r,BAS); P.quoins(g,W,H-34,r); for(const u of [.2,.42]){ const ww = .8*S, wh = 1.4*S, wx = W*u - ww/2, wy = H - 1.05*S - wh; P.win(g,ge,wx,wy,ww,wh,false,r,true); g.strokeStyle = '#15120f'; g.lineWidth = 2; for(let k=1;k<4;k++){ g.beginPath(); g.moveTo(wx+k*ww/4,wy); g.lineTo(wx+k*ww/4,wy+wh); g.stroke(); } } P.door(g,W*.7-.6*S,H-2.4*S,1.2*S,2.4*S,'point',r,true); g.fillStyle = '#9c927e'; g.fillRect(0,0,W,8); } }, { h:2.9, plain:true, draw:render(322, {n:3, lit:[]}) }, { h:2.5, plain:true, draw:render(323, {n:3, lit:[]}) } ] });
    fmHouse({ x:-31.2, z:-65.6, w:6.4, d:9.6, gh:5, seed:331, hoist:true, glit:false, chim:[[-1,-2,2]], fl:[ { h:3.1, stone:TUFF, draw:gS(903,true) }, { h:2.7, draw:storey(332, {win:[1,2,3,6,7], lit:[6,7], mann:false}) } ] });
    fmHouse({ x:-31.2, z:-75.6, w:6.4, d:9.6, gh:5.4, seed:341, glit:true, chim:[[-1,2.4,2.2]], fl:[ { h:3, draw:gT(904, {wins:[.3], lit:true, shut:true}) }, { h:2.7, draw:storey(342, {win:[1,2,5,6], lit:[5,6], mann:true}) }, { h:2.4, draw:storey(343, {win:[2,3,4], lit:[], mann:false}) } ] });
    for(const zc of [-45.6,-55.6,-65.6,-75.6]) box(.6,.14,1.5,stn,-27.7,.07,zc + 4.8 - 6.72,town,false); }
  // ---- the east side: the cathedral masons' yard behind a low wall
  { const wl = fwMat(44,1.3,(g, ge, W, H) => { P.ashlar(g,0,0,W,H,rng(91),TUFF); P.ashlar(g,0,H-18,W,18,rng(92),BAS); }); wl.emissive = new THREE.Color(0); box(.8,1.3,44,M.stone,-20.1,.65,-62.6); const wm = new THREE.Mesh(new THREE.PlaneGeometry(44,1.3), wl); wm.rotation.y = -Math.PI/2; wm.position.set(-20.52,.65,-62.6); root.add(wm); box(.96,.12,44,L(0x9a9080),-20.1,1.36,-62.6,town,false); for(let i=0;i<9;i++) box(.56,1.5,.56,M.stone,-20.1,.75,-84+i*5.4,town,false); collide(-20.5,-84.9,-14.6,-40.4);
    const blk = fwMat(1,1,(g, ge, W, H) => { const r = rng(93); g.fillStyle = '#a79c82'; g.fillRect(0,0,W,H); g.strokeStyle = 'rgba(60,52,38,.32)'; g.lineWidth = 1; for(let i=-H;i<W;i+=4){ g.beginPath(); g.moveTo(i,0); g.lineTo(i+H,H); g.stroke(); } g.strokeStyle = 'rgba(230,222,200,.45)'; g.lineWidth = 5; g.strokeRect(2.5,2.5,W-5,H-5); g.strokeStyle = 'rgba(40,34,26,.5)'; g.lineWidth = 1; g.strokeRect(.5,.5,W-1,H-1); for(let i=0;i<10;i++){ g.fillStyle = 'rgba(60,52,38,.12)'; g.fillRect(r()*W,r()*H,6+r()*14,3+r()*6); } }); blk.emissive = new THREE.Color(0);
    for(const [x,z,w,h,d,ry] of [[-17.6,-45,2.2,1,1.3,.2],[-16.4,-48.6,1.6,.8,1.6,-.3],[-18,-54,2.6,.7,1.1,.1],[-16.8,-60.5,1.4,1.4,1.4,.5],[-17.8,-67,2.4,.9,1.2,-.15],[-16.2,-72.5,1.8,.6,1.8,.3],[-18.2,-78,2,1.1,1,0]]){ const gq = new THREE.Group(); gq.position.set(x,0,z); gq.rotation.y = ry; root.add(gq); for(const s2 of [-1,1]) box(.16,.14,d+.3,tim,s2*w*.3,.07,0,gq,false); box(w,h,d,blk,0,.14+h/2,0,gq); }
    // work in hand: column drums, a capital, a pinnacle lying on its side, a ring of tracery, a second course of blocks
    for(let i=0;i<3;i++) cyl(.42,.42,.5,blk,-18.6+(i === 2 ? .1 : 0),.25+(i === 2 ? .5 : 0),-50.8+(i === 2 ? .45 : i*.9),town,12); { const cp = cyl(.6,.4,.5,blk,-16.2,.39,-64.6,town,8); box(1.25,.18,1.25,blk,-16.2,.73,-64.6,town,false); box(.9,.14,.9,tim,-16.2,.07,-64.6,town,false); }
    { const pg = new THREE.Group(); box(.5,1.1,.5,GO.panelMat(1,.5),0,.55,0,pg,false); const c = new THREE.Mesh(new THREE.ConeGeometry(.34,1.9,4), blk); c.rotation.y = Math.PI/4; c.position.y = 2.05; pg.add(c); pg.rotation.set(Math.PI/2 - .04,0,.3); pg.position.set(-18.6,.34,-62.4); root.add(pg); for(const o of [0,1.6]) box(.8,.14,.16,tim,-18.3-o*.1,.07,-62.2+o,town,false); }
    { const tr = new THREE.Mesh(new THREE.TorusGeometry(.62,.1,6,18), blk); tr.position.set(-15.3,.74,-55.2); tr.rotation.y = 1.2; tr.rotation.x = -.16; root.add(tr); for(let k=0;k<4;k++){ const q = new THREE.Mesh(new THREE.TorusGeometry(.24,.06,5,12), blk); q.position.set(-15.3 + Math.cos(k*1.571 + .785)*.12, .74 + Math.sin(k*1.571 + .785)*.3, -55.2 + Math.cos(k*1.571 + .785)*.28); q.rotation.y = 1.2; root.add(q); } }
    box(1.2,.5,.8,blk,-17.5,1.4,-45.05,town,false).rotation.y = .5; box(.9,.4,.7,blk,-18.1,.9,-54.1,town,false).rotation.y = -.2; box(.8,.5,.8,blk,-17.9,1.5,-77.9,town,false).rotation.y = .4;
    for(let i=0;i<46;i++){ const c = box(.07+rnd()*.14,.05+rnd()*.07,.07+rnd()*.12,L(0xaaa08a),-20+rnd()*5,.04,-84+rnd()*43,town,false); c.rotation.y = rnd()*3; }
    // the lodges: two lean-tos with a banker (the mason's bench), a block on it, mallet and chisels
    for(const z of [-57.4,-70]){ for(const [px, ph] of [[-17.5,2.3],[-15.5,2.9]]) for(const pz of [-.75,.75]) box(.14,ph,.14,tim,px,ph/2,z+pz,town,false); const rf = box(2.6,.1,2,slate,-16.5,2.68,z,town,false); rf.rotation.z = .29; box(.08,2.6,1.7,L(0x4a3826),-15.42,1.3,z,town,false); for(let k=0;k<5;k++) box(.1,2.6,.03,L(0x33271b),-15.47,1.3,z-.7+k*.35,town,false);
      box(1.3,.12,.8,L(0x5a4630),-16.5,.86,z,town,false); for(const [lx, lz] of [[-.55,-.3],[.55,-.3],[-.55,.3],[.55,.3]]) box(.1,.8,.1,tim,-16.5+lx,.4,z+lz,town,false); box(.7,.4,.5,blk,-16.55,1.12,z,town,false).rotation.y = .2; cyl(.09,.11,.16,L(0x6a5238),-16.05,1,z+.22,town,8); cyl(.025,.025,.3,L(0x6a5238),-16.05,1.16,z+.22,town,5); for(let k=0;k<3;k++) box(.03,.02,.24,M.iron,-16.95+k*.08,.93,z-.24,town,false).rotation.y = .3*k; }
    // sheerlegs, with a block hanging from the tackle
    { const tx = -17, tz = -74.6; for(let k=0;k<3;k++){ const a = k*2.094 + .4; limb(root, V3(tx+Math.cos(a)*1.5,0,tz+Math.sin(a)*1.5), V3(tx,4.6,tz), .07, .05, tim, 5); } box(.14,.2,.14,M.iron,tx,4.3,tz,town,false); box(.025,2.6,.025,L(0xb89a58),tx,3,tz,town,false); box(.7,.5,.5,blk,tx,1.45,tz,town,false); for(const o of [-.2,.2]) box(.02,.5,.02,L(0xb89a58),tx+o,1.85,tz,town,false).rotation.z = -o*1.2; }
    for(const [x,z,hh] of [[-16.2,-52.4,5.2],[-16,-76.4,5.6]]) deadTree(x,z,hh); oakTree(-15.5,-47,6.2); oakTree(-15.6,-66.6,5.6); firTree(-15.4,-81.4,7); firTree(-15.2,-60,5.4); }
  // ---- the Preachers' wall and gate, and the friars' church behind it: a preaching church, long and plain, with a turret on the ridge instead of a tower
  { const wall = fwMat(22,6.4,(g, ge, W, H) => { const r = rng(94); P.ashlar(g,0,0,W,H,r,TUFF); P.ashlar(g,0,H-40,W,40,r,BAS); for(let i=0;i<W/40;i++){ const sx = r()*W, sg = g.createLinearGradient(0,0,0,H*(.3+r()*.6)); sg.addColorStop(0,'rgba(20,18,14,.4)'); sg.addColorStop(1,'rgba(20,18,14,0)'); g.fillStyle = sg; g.fillRect(sx,0,4+r()*9,H); } for(const u of [.14,.86]){ g.fillStyle = '#12100e'; g.fillRect(W*u-4,H*.3,8,H*.2); g.strokeStyle = '#9c927e'; g.lineWidth = 3; g.strokeRect(W*u-5,H*.3,10,H*.2); } }); wall.emissive = new THREE.Color(0);
    box(22,6.4,1.2,M.stone,-24.25,3.2,-85.6); const wm = new THREE.Mesh(new THREE.PlaneGeometry(22,6.4), wall); wm.position.set(-24.25,3.2,-84.985); root.add(wm); collide(-36,-86.4,-13,-84.9); const cp = box(22.4,.14,1.9,slate,-24.25,6.62,-85.3,town,false); cp.rotation.x = .28; box(22.4,.2,.3,L(0x2c3038),-24.25,6.86,-85.85,town,false);
    for(const bx of [-33.6,-29.4,-19.1,-14.9]){ box(.9,4.6,.8,M.stone,bx,2.3,-84.75); const c = box(.9,1,.8,M.stone,bx,4.85,-84.9,town,false); c.rotation.x = -.6; box(1,.16,.9,L(0x9a9080),bx,.08,-84.72,town,false); }
    const gate = GO.gMat(4.4,5.4,(g, ge, W, H) => { const r = GO.rng(95); GO.stone(g,W,H,r); const aw = W*.62, ax = (W-aw)/2; for(let k=0;k<4;k++){ const o = k*5; GO.arch(g,ax+o,H*.3+o*1.2,aw-2*o,H*.7-o*1.2); g.fillStyle = k%2 ? '#676256' : '#9f9887'; g.fill(); g.strokeStyle = 'rgba(22,19,15,.7)'; g.lineWidth = 1; g.stroke(); }
        const ix = ax+20, iw = aw-40, iy = H*.3+24, ih = H*.7-24; GO.arch(g,ix,iy,iw,ih); g.save(); g.clip(); g.fillStyle = '#2a2018'; g.fillRect(ix,iy,iw,ih); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 1.5; for(let k=1;k<iw/7;k++){ g.beginPath(); g.moveTo(ix+k*7,iy); g.lineTo(ix+k*7,iy+ih); g.stroke(); } g.fillStyle = '#14110e'; for(const f of [.3,.52,.74,.93]) g.fillRect(ix,iy+ih*f,iw,3.5); for(const f of [.3,.52,.74,.93]) for(let k=0;k<iw/9;k++){ g.fillStyle = '#5a5248'; g.fillRect(ix+k*9+3,iy+ih*f+.5,2.4,2.4); } g.fillStyle = '#0c0a08'; g.fillRect(ix+iw/2-1.5,iy,3,ih); g.restore(); g.strokeStyle = '#14110e'; g.lineWidth = 2; g.strokeRect(ix+iw*.56,iy+ih*.58,iw*.3,ih*.42);
        { const nx = W/2, ny = H*.06; g.fillStyle = '#2e2a23'; g.beginPath(); g.moveTo(nx-15,ny+46); g.lineTo(nx-15,ny+14); g.quadraticCurveTo(nx-15,ny,nx,ny-4); g.quadraticCurveTo(nx+15,ny,nx+15,ny+14); g.lineTo(nx+15,ny+46); g.closePath(); g.fill(); g.strokeStyle = '#aaa391'; g.lineWidth = 4; g.stroke(); GO.figure(g,nx,ny+18,9); } GO.blind(g,6,H*.06,W*.2,H*.16); GO.blind(g,W-6-W*.2,H*.06,W*.2,H*.16); g.fillStyle = '#4e4a41'; g.fillRect(0,H-9,ax,9); g.fillRect(ax+aw,H-9,W,9); });
    gate.emissive = new THREE.Color(0); box(4.4,5.4,.7,M.stone,-24.25,2.7,-85.05); const gm = new THREE.Mesh(new THREE.PlaneGeometry(4.4,5.4), gate); gm.position.set(-24.25,2.7,-84.69); root.add(gm); for(const sx of [-1,1]){ box(.5,5.4,.5,GO.panelMat(1,1.5),-24.25+sx*2.3,2.7,-84.8); GO.pinn(-24.25+sx*2.3,5.4,-84.8,.6); } prism(5,1.5,1.1,slate,-24.25,5.4,-85.1); box(2.6,.1,.5,L(0x9a9080),-24.25,.05,-84.4,town,false);
    box(.14,1.5,.14,M.linen,-24.25,7.6,-85.1,town,false); box(.9,.14,.14,M.linen,-24.25,7.85,-85.1,town,false);
    // the church
    const CH = 15, sf = GO.gMat(11,CH,(g, ge, W, H) => { const r = GO.rng(96); GO.stone(g,W,H,r); for(let k=0;k<3;k++){ const cx = W*(k+.5)/3; GO.lancet(g,ge,cx-W*.085,H*.14,W*.17,H*.52,2,r,.45); } GO.gallery(g,0,0,W,14); g.fillStyle = '#4e4a41'; g.fillRect(0,H-12,W,12); }), ef = GO.gMat(9,CH,(g, ge, W, H) => { const r = GO.rng(97); GO.stone(g,W,H,r); GO.lancet(g,ge,W*.3,H*.12,W*.4,H*.56,3,r,.45); GO.gallery(g,0,0,W,14); });
    box(11,CH,9,M.stone,-25,CH/2,-96); { const m1 = new THREE.Mesh(new THREE.PlaneGeometry(11,CH), sf); m1.position.set(-25,CH/2,-91.48); root.add(m1); for(const sx of [-1,1]){ const m2 = new THREE.Mesh(new THREE.PlaneGeometry(9,CH), ef); m2.position.set(-25+sx*5.52,CH/2,-96); m2.rotation.y = sx*Math.PI/2; root.add(m2); } }
    for(const bx of [-30.5,-26.83,-23.17,-19.5]){ box(.8,10.5,1,GO.panelMat(1,2.5),bx,5.25,-91.2); const c = box(.8,1.4,1,M.stone,bx,10.9,-91.45,town,false); c.rotation.x = -.7; }
    prism(9.6,6.6,11.4,slate,-25,CH,-96,true); box(11.6,.2,.3,L(0x2c3038),-25,CH+6.65,-96,town,false);
    { const tx = -22.6, ty = CH+6.2; const dr = cyl(.55,.62,2.2,L(0x474c55),tx,ty+1.1,-96,town,8); for(let k=0;k<8;k++) box(.07,1.2,.07,L(0x2c3038),tx+Math.cos(k*.785)*.56,ty+1.2,-96+Math.sin(k*.785)*.56,town,false); const sp = new THREE.Mesh(new THREE.ConeGeometry(.66,5,8), L(0x474c55)); sp.position.set(tx,ty+4.7,-96); root.add(sp); box(.06,.9,.06,M.iron,tx,ty+7.6,-96,town,false); box(.46,.06,.06,M.iron,tx,ty+7.7,-96,town,false); } }
  for(const sx of [-1,1]){ cyl(.07,.07,3,M.iron,-24.25+sx*3.1,1.5,-84.2,town,6); fire(-24.25+sx*3.1,2.9,-84.2,44,0xffd0a0,.6); }
  // the notary's table
  box(2,.1,.95,M.wood,-21.9,.92,-81.6); for(const sx of [-.9,.9]) for(const sz of [-.4,.4]) box(.09,.9,.09,M.wood,-21.9+sx,.45,-81.6+sz,town,false); collide(-22.95,-82.1,-20.85,-81.1);
  box(.5,.03,.36,M.linen,-22.3,.99,-81.6,town,false).rotation.y = .2; box(.42,.03,.32,M.linen,-21.6,.99,-81.5,town,false).rotation.y = -.3; box(.3,.2,.22,M.wood,-21.1,1.07,-81.75,town,false);
  cyl(.03,.03,.3,M.linen,-22.75,1.12,-81.85,town,6); cyl(.05,.05,2.5,M.iron,-20.7,1.25,-82.3,town,6); fire(-20.7,2.4,-82.3,34,0xffd6a6,.5);
  const nt = robed({robe:M.dark, hat:M.red, hatR:.3, tall:.9}); nt.position.set(-21.9,0,-82.55); nt.rotation.y = 0;
  [[-23.6,-80.6,.9,3],[-24.7,-79.7,1.1,6]].forEach(([x,z,ry,i]) => { const t = townsman(i); t.position.set(x,0,z); t.rotation.y = ry; });
  // the lane itself
  cyl(.07,.07,3,M.iron,-27.5,1.5,-42.6,town,6); fire(-27.5,2.9,-42.6,40,0xffd6a6,.6);
  cyl(.07,.07,3,M.iron,-21.2,1.5,-63.4,town,6); fire(-21.2,2.9,-63.4,36,0xffd6a6,.6);
  wagon(-26.4,-51.6,1.45,false,0x5a4a3a); collide(-27.4,-53.4,-25.4,-49.2);
  barrel(-21.4,-49.8); barrel(-21.4,-50.8); barrel(-27.4,-62.2); { const cm = FMK.fwMat(1,1,(g, ge, W, H) => { g.fillStyle = '#6a5238'; g.fillRect(0,0,W,H); for(let k=0;k<5;k++){ g.fillStyle = k%2 ? '#5e4830' : '#725a3e'; g.fillRect(0,k*H/5,W,H/5-1.5); } g.fillStyle = '#4a3826'; g.fillRect(0,0,7,H); g.fillRect(W-7,0,7,H); g.fillRect(0,0,W,6); g.fillRect(0,H-6,W,6); g.strokeStyle = '#3a2a1c'; g.lineWidth = 6; g.beginPath(); g.moveTo(6,6); g.lineTo(W-6,H-6); g.stroke(); g.fillStyle = '#17130f'; for(const [x, y] of [[3,3],[W-6,3],[3,H-6],[W-6,H-6]]) g.fillRect(x,y,3,3); }); cm.emissive = new THREE.Color(0); box(1.1,.8,1.1,cm,-27.3,.4,-58.4); box(.9,.6,.9,cm,-27.2,1.1,-58.3,town,false).rotation.y = .3; box(.7,.5,.7,cm,-27.35,.25,-57.2,town,false).rotation.y = -.2; const sk = cyl(.3,.34,.5,L(0x8a7a5c),-27.3,.25,-59.6,town,8); box(.3,.14,.02,L(0x6a5a40),-27.3,.52,-59.6,town,false); } collide(-27.9,-59,-26.7,-57.8);
  for(const [x,z,m] of [[-27.95,-47.4,M.red],[-27.95,-72.6,M.blue]]){ box(.9,.07,.07,M.iron,x+(x < -24 ? .45 : -.45),3.5,z,town,false); box(.06,.7,.6,m,x+(x < -24 ? .75 : -.75),3.05,z,town,false); }
  root = r0;
})();
const rup = spawnMan(-24.3,-71.6,{leader:true, weapon:'sword', coat:0x5a2c22, hp:96, dmg:11, block:.42, speed:3.6, xp:90});
const laneMen = [rup, spawnMan(-26.6,-70.4,{coat:0x4a3a2c, weapon:'cudgel', breaks:true, exit:new THREE.Vector3(-24.3,0,-83)}),
  spawnMan(-22.2,-70.6,{coat:0x3a3f36, weapon:'knife', hat:false, vsSeb:true, hp:40, dmg:7, speed:3.9}),
  spawnMan(-25.4,-74,{coat:0x54483a, weapon:'cudgel', hp:50, exit:new THREE.Vector3(-24.3,0,-83)})];
const laneExtra = spawnMan(-23,-74.2,{coat:0x2f2a26, weapon:'knife', hp:40, dmg:7, speed:3.9, breaks:true, exit:new THREE.Vector3(-24.3,0,-83)});
laneMen.forEach(m => { m.exit = m.exit.z > -80 ? new THREE.Vector3(-24.3,0,-83) : m.exit; m.g.visible = true; });
const laneBand = { men:laneMen, done(){ say([
    ['Ruprecht','Enough. Enough! I yield. Kill a yielded man and it is murder, lawyer. You know that better than I do.'],
    [AG,'I do. Who pays you?'],
    ['Ruprecht','The notary counts it out. The friar never touches coin. Eight albus a night to keep the lane, and a florin for any man who comes asking after the herb-woman.']],
  () => ask(AG, 'Ruprecht is on one knee with his sword in the gutter.', ['Let him run','Hold him for the watch'], a => { player.ruprecht = a === 0 ? 'ran' : 'held';
    say(a === 0 ? [['Ruprecht','You will regret the mercy. He will ask me who it was, and I will tell him.']]
                : [['Sebastian','The watch will have him back on the street by Sunday. But it will be written down, and you like things written down.']],
      () => { ambush = 3; earn(24, 'the florin Ruprecht was promised, left in the gutter'); refreshQuest(); if(a === 0){ rup.g.scale.y = 1; rup.state = 'flee'; rup.t = 0; rup.exit = new THREE.Vector3(-24.3,0,-41); }
        if(lore('Statecraft','The Paymaster','Ruprecht Eisenbeiss, struck off the Emperor\'s roll, keeps Preachers\' Lane for Brother Konrad. The notary at the gate counts out the pay. The friar never touches coin.',70)) toast('Journal: The Paymaster', 2600); }); })); } };
laneMen.forEach(m => m.band = laneBand);
let notaryMet = false;
interactables.push({ pos:new THREE.Vector3(-21.9,0,-80.6), r:2.4, label:() => 'Speak with the notary', act(){
  if(notaryMet) return say([['Meister Hilger','Name of the party denounced, name of the party denouncing, and four albus. Or stand aside.']]);
  say([['Meister Hilger','Name of the party denounced, name of the party denouncing, and four albus for the writing. The second name is kept close. Brother Konrad\'s word on it.'],
       [AG,'Four albus. And if the denunciation fails, what does the accuser forfeit?'],
       ['Meister Hilger','Fails?'],
       [AG,'In the Emperor\'s courts a man who accuses and cannot prove it bears the penalty he asked for. It keeps accusers thoughtful.'],
       ['Meister Hilger','This is not the Emperor\'s court, young master. Here no one has yet failed. Next.'],
       ['Sebastian','Nine names on that sheet since vespers. I counted while you were being clever.']],
    () => { notaryMet = true; if(lore('Law','The Notary\'s Table','At the Preachers\' gate a notary takes denunciations for four albus. The accuser\'s name is kept secret, and no accuser has yet failed. In the Emperor\'s courts the accuser risks the penalty he asks for.',45)) toast('Journal: The Notary\'s Table', 2600); }); } });
/* ---------- SIGHT: Konrad crosses the cathedral square, once ---------- */
const sight = { st:0, t:0, men:[], seen:false }, SIGHTP = [[1,-19.4],[-17.6,-19.4],[-24.2,-29],[-24.3,-54]];
(() => { const r0 = root; root = town;
  const mk = (o, dx, dz, torch) => { const g = robed(o); g.visible = false; if(torch){ cyl(.03,.03,.95,M.wood,.38,1.2,.15,g,5); box(.14,.2,.14,glow(0xffb050),.38,1.76,.15,g,false); const lt = new THREE.PointLight(0xffb060, torch === 2 ? 14 : 0, 0, 2); lt.position.set(.38,1.9,.15); g.add(lt); } sight.men.push({g,dx,dz}); return g; };
  const cape = (g, w) => { box(w,1.25,.1,M.dark,0,.95,-.3,g,false).rotation.x = .16; const c = new THREE.Mesh(new THREE.SphereGeometry(.25,10,8,0,6.283,0,1.9), M.dark); c.position.set(0,1.8,-.05); g.add(c); };
  const man = {robe:L(0x3a3f36), hat:M.dark, hatR:.22, tall:1};
  mk(man, .9, 1.6, 2); cape(mk({robe:M.linen, tall:1.06}, 0, 0), .86); { const f = mk({robe:M.linen, tall:.94}, -.55, -1.5); cape(f, .8); box(.3,.38,.1,M.red,0,1.05,.3,f,false); }
  mk({robe:L(0x4a3a2c), hat:M.dark, hatR:.22, tall:1.02}, -1, -3.1, 1); mk(man, .8, -3.5);
  root = r0; })();
function updateSight(dt, time){ if(sight.st === 2) return;
  if(sight.st === 0){ if(!(player.sword && metSeb && stage < 5 && fall < 1 && !dlg.lines && !modal && !trans.on && !cine.on && !seq.length && !bq && Math.hypot(player.pos.x+3, player.pos.z+9) < 9.5) || enemies.some(e => !e.dead && e.state !== 'idle' && e.state !== 'wait' && e.state !== 'gone' && e.state !== 'down' && (e.place || 'town') === 'town' && Math.hypot(e.g.position.x-player.pos.x, e.g.position.z-player.pos.z) < 30)) return;
    sight.st = 1; sight.t = 0; sight.men.forEach(m => m.g.visible = true); cineStart(-4, -19.4, 9.5);
    say([['The square','Torches cross the square. A tall friar in black over white, a younger one behind him carrying a book, and three men who walk like soldiers and are dressed like nobody.'],
         ['Sebastian','That is him. Konrad. Do not stare. He likes to be looked at, and he remembers who did.'],
         [AG,'You know his face.'],
         ['Sebastian','Everyone\'s father knows somebody\'s confessor, Heinrich. Walk.']],
      () => { cineEnd(); sight.seen = true; lore('Statecraft','The Friar in the Square','Brother Konrad of the Preachers, seen crossing the cathedral square by torchlight with a younger friar and three hired men, toward Preachers\' Lane. Sebastian knew him on sight.',15); }, { src:'v-sight.mp3', cues:[0, 11.23, 18.2, 20.3] }); }
  sight.t += dt; let d = sight.t*1.45, x = 0, z = 0, ux = 0, uz = 1, i = 0;
  for(; i < SIGHTP.length-1; i++){ const a = SIGHTP[i], b = SIGHTP[i+1], L2 = Math.hypot(b[0]-a[0], b[1]-a[1]); ux = (b[0]-a[0])/L2; uz = (b[1]-a[1])/L2; if(d <= L2 || i === SIGHTP.length-2){ x = a[0]+ux*d; z = a[1]+uz*d; break; } d -= L2; }
  if(i === SIGHTP.length-2 && d > Math.hypot(SIGHTP[i+1][0]-SIGHTP[i][0], SIGHTP[i+1][1]-SIGHTP[i][1])){ sight.st = 2; sight.men.forEach(m => m.g.visible = false); return; }
  const yaw = Math.atan2(ux, uz); sight.men.forEach((m, k) => { m.g.position.set(x + uz*m.dx + ux*m.dz, Math.abs(Math.sin(time*5.5 + k*1.3))*.035, z - ux*m.dx + uz*m.dz); m.g.rotation.y += Math.atan2(Math.sin(yaw-m.g.rotation.y), Math.cos(yaw-m.g.rotation.y))*Math.min(1, dt*4); });
  if(cine.on && dlg.lines) cine.focus.set(x, 0, z); }
function updateLane(){
  if(ambush === 0 && stage >= 2 && !dlg.lines && !modal && !trans.on && player.pos.z < -64.5 && player.pos.x < -19){ ambush = 1;
    if(player.spoke){ laneExtra.band = laneBand; laneBand.men.push(laneExtra); laneExtra.g.visible = true; }
    say([['Ruprecht','That is far enough, scholars. The friar\'s yard is closed tonight, and I am paid to say so.'],
         ['Sebastian','Eisenbeiss. Yesterday the Emperor\'s coat, tonight a Dominican\'s purse. You change masters faster than shirts.'],
         ['Ruprecht','The Dominican pays on the day. Put down the sergeant\'s toy, lawyer, and go back to your books.'],
         [AG,'I was told tonight that the edge goes toward the enemy. I had been wondering who that was.']],
      () => { ambush = 2; refreshQuest(); rouse(laneBand); }); }
}

/* ---------- the last act: the Roman drain and the bath at the foot of the shaft ---------- */
