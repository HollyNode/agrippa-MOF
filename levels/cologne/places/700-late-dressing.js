// ---- the upper floor at Poenari, dressed: a floor half built, and the one finished door
build(places.lord, pl => { const X = LDX, h = 4.6, nz = -3 + .016, nw = IK.stone(332,[150,146,136],1,1), old = IK.stone(333,[100,94,86],2,1), big = IK.stone(334,[150,146,136],3,1), tim = IK.oakPale;
  IK.ground(IK.boards(331,[98,78,56],5,2.4), X, 0, 16, 6); for(const [x, w] of [[-7.2,1.6],[-3.3,1.8],[.7,1.8]]) IK.plane(nw, w, h, X+x, h/2, nz, 0); for(const x of [-5.3,-1.3]) IK.plane(nw, 2.2, 1.6, X+x, 3.8, nz, 0);
  IK.plane(old, 6.4, h, X+4.8, h/2, -2.95+.016, 0); IK.plane(big, 6, h, X-8+.016, h/2, 0, Math.PI/2); IK.plane(IK.stone(335,[150,146,136],5,1), 16, h, X, h/2, 3-.016, Math.PI, pl.hide); IK.plane(big, 6, h, X+8-.016, h/2, 0, -Math.PI/2, pl.hide); IK.joists(pl, X, 0, 16, 6, h, 9);
  // the voivode's door: a round arch of old stone, a ring to knock with, a torch either side
  { const dx = X+4.6, dz = -2.86, st = L(0x8a857a); for(const sx of [-1,1]){ box(.3,2.5,.24,st,dx+sx*.93,1.25,dz,root,false); box(.36,.14,.3,L(0x9a958a),dx+sx*.93,2.52,dz,root,false); } for(let k=0;k<9;k++){ const a = Math.PI*(k+.5)/9, v = box(.34,.3,.24,k === 4 ? L(0x9a958a) : st,dx+Math.cos(a)*.93,2.58+Math.sin(a)*.93,dz,root,false); v.rotation.z = a - Math.PI/2; }
    const tp = new THREE.Mesh(new THREE.CircleGeometry(.78,16,0,Math.PI), new THREE.MeshLambertMaterial({color:0x2e2218})); tp.position.set(dx,2.5,-2.81); root.add(tp); const rg = new THREE.Mesh(new THREE.TorusGeometry(.09,.016,5,12), M.iron); rg.position.set(dx+.45,1.3,-2.78); root.add(rg); box(.08,.08,.04,M.iron,dx+.45,1.4,-2.8,root,false); for(const sx of [-.6,-.2,.2,.6]) for(const hy of [.5,1.25,2]){ const sd = new THREE.Mesh(new THREE.SphereGeometry(.03,6,4), M.iron); sd.position.set(dx+sx,hy,-2.79); root.add(sd); }
    for(const sx of [-1.75,1.75]){ cyl(.03,.03,.5,M.iron,dx+sx,2.1,-2.86,root,4).rotation.x = .3; if(sx > 0) fire(dx+sx,2.36,-2.76,12,0xffb070,.36); } }
  // between the doorways: a woven hanging; on the next pier a round shield and two boar spears
  { const t = IK.cvs(128,256,(g, W, H) => { const r = IK.rng(8); g.fillStyle = '#5a1c18'; g.fillRect(0,0,W,H); for(let j=0;j<8;j++) for(let i=0;i<4;i++){ const cx = 16 + i*32, cy = 16 + j*32; g.fillStyle = (i+j)%2 ? '#b08a3c' : '#24303c'; g.beginPath(); g.moveTo(cx,cy-13); g.lineTo(cx+13,cy); g.lineTo(cx,cy+13); g.lineTo(cx-13,cy); g.closePath(); g.fill(); } g.strokeStyle = '#b08a3c'; g.lineWidth = 5; g.strokeRect(4,4,W-8,H-8); for(let i=0;i<500;i++){ g.fillStyle = `rgba(20,12,8,${.05 + r()*.12})`; g.fillRect(r()*W, r()*H, 1, 3 + r()*9); } g.fillStyle = 'rgba(10,8,6,.3)'; g.fillRect(0,H*.82,W,H*.18); });
    IK.plane(IK.mat(t), 1.25, 2.5, X-3.3, 2.75, nz+.03, 0); box(1.4,.05,.05,tim,X-3.3,4.03,nz+.05,root,false);
    const sh = cyl(.42,.42,.06,L(0x6a1c18),X+.7,2.6,nz+.06,root,16); sh.rotation.x = Math.PI/2; const bs = cyl(.1,.12,.1,M.iron,X+.7,2.6,nz+.12,root,10); bs.rotation.x = Math.PI/2; const rm = new THREE.Mesh(new THREE.TorusGeometry(.42,.02,5,18), M.iron); rm.position.set(X+.7,2.6,nz+.09); root.add(rm); for(const sx of [-1,1]){ const sp = cyl(.022,.022,2.7,tim,X+.7,2.5,nz+.04,root,5); sp.rotation.z = sx*.5; const hd = new THREE.Mesh(new THREE.ConeGeometry(.045,.3,4), M.iron); hd.position.set(X+.7-sx*.72,2.5+1.32,nz+.04); hd.rotation.z = sx*.5; root.add(hd); } }
  // the unfinished end: scaffold poles lashed across a doorway, dressed stone waiting, a mortar trough; an arrow slit in the west wall
  for(const sx of [-1.25,1.25]) cyl(.05,.05,h-.2,tim,X-5.3+sx,(h-.2)/2,-2.7,root,5); for(const hy of [1.4,3.05]) cyl(.04,.04,2.9,tim,X-5.3,hy,-2.66,root,5).rotation.z = Math.PI/2; box(2.2,.05,.5,tim,X-5.3,1.46,-2.5,root,false);
  for(const [dx, dz, w, hh, ry] of [[-7.2,-2.2,.6,.34,.1],[-7.1,-2.2,.56,.34,.4],[-6.5,-2.4,.6,.34,-.1],[-7.3,-1.5,.5,.3,.7]]){ const b = box(w,hh,.4,L(0xb4ae9e),X+dx,dz === -2.2 && ry === .4 ? .51 : hh/2,dz,root,false); b.rotation.y = ry; } box(.9,.2,.44,tim,X-6.3,.1,-1.6,root,false); box(.8,.03,.34,L(0xc8c4b6),X-6.3,.2,-1.6,root,false); collide(X-7.6,-2.6,X-5.9,-1.3);
  IK.win(pl, X, 0, 16, 6, 'w', .6, 2.5, .34, 1.5);
  // by the door: the guard's brazier, a chest, a bench under the south wall; a runner worn along the middle
  { const bx = X+7.3, bz = .9; cyl(.3,.2,.2,M.iron,bx,.62,bz,root,10); for(let k=0;k<3;k++){ const lg = cyl(.02,.02,.66,M.iron,bx+Math.cos(k*2.1)*.2,.3,bz+Math.sin(k*2.1)*.2,root,4); lg.rotation.z = Math.cos(k*2.1)*.25; lg.rotation.x = -Math.sin(k*2.1)*.25; } fire(bx,.78,bz,18,0xff9a50,.5); collide(bx-.3,bz-.3,bx+.3,bz+.3); }
  box(1.1,.55,.55,IK.oak,X+2.2,.28,2.3); box(1.14,.07,.59,IK.oakDark,X+2.2,.59,2.3,root,false); for(const u of [-.38,.38]) box(.05,.57,.57,M.iron,X+2.2+u,.29,2.3,root,false); collide(X+1.6,2,X+2.8,2.6); box(3,.08,.4,IK.oak,X-2.6,.45,2.72,root,false); for(const u of [-1.3,1.3]) box(.08,.45,.36,IK.oak,X-2.6+u,.22,2.72,root,false);
  IK.rug(X-.6, 0, 11, 1.5, 21); web(X-7.9,4.3,-2.9,1,Math.PI/4); });
// ---- the Roman drain, dressed: banded masonry, a brick vault, ribs, the water moving; and the bath at its end in close-jointed ashlar
build(places.sewer, pl => { const X = SWX, r = IK.rng(77);
  const roman = (seed, rx) => IK.mat(IK.cvs(512,512,(g, W, H) => { const q = IK.rng(seed); g.fillStyle = '#17150f'; g.fillRect(0,0,W,H); let y = 0, band = 0; while(y < H){ const brick = band%6 >= 4, hh = brick ? 15 : 38; for(let x=-q()*40;x<W;){ const w = brick ? 62 + q()*26 : 44 + q()*50, v = .72 + q()*.36, c = brick ? [134,76,52] : [124,116,100]; g.fillStyle = `rgb(${c[0]*v|0},${c[1]*v|0},${c[2]*v|0})`; g.fillRect(x+1.5,y+1.5,w-3,hh-3); if(x+w > W) g.fillRect(x-W+1.5,y+1.5,w-3,hh-3); x += w; } y += hh; band++; }
    let gr = g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'rgba(6,5,4,.5)'); gr.addColorStop(.35,'rgba(6,5,4,.05)'); gr.addColorStop(.7,'rgba(14,26,16,.25)'); gr.addColorStop(1,'rgba(8,16,12,.78)'); g.fillStyle = gr; g.fillRect(0,0,W,H);
    for(let i=0;i<22;i++){ const x = q()*W; g.fillStyle = `rgba(214,220,204,${.04 + q()*.08})`; g.fillRect(x, H*q()*.4, 2 + q()*7, H*(.25 + q()*.5)); } for(let i=0;i<40;i++){ g.fillStyle = `rgba(${40 + q()*30|0},${70 + q()*40|0},${36 + q()*20|0},${.1 + q()*.2})`; g.beginPath(); g.ellipse(q()*W, H*(.78 + q()*.22), 8 + q()*30, 4 + q()*12, 0, 0, 7); g.fill(); } }, rx, 1));
  IK.plane(roman(41,16), 64, 4.2, X-2, 2.1, -2.5+.016, 0); IK.plane(roman(42,16), 64, 4.2, X-2, 2.1, 2.5-.016, Math.PI, pl.hide);
  const brick = IK.mat(IK.cvs(256,256,(g, W, H) => { const q = IK.rng(5); g.fillStyle = '#1a1410'; g.fillRect(0,0,W,H); for(let j=0;j<8;j++) for(let x=-(j%2)*32;x<W;x+=64){ const v = .62 + q()*.4; g.fillStyle = `rgb(${128*v|0},${74*v|0},${52*v|0})`; g.fillRect(x+1.5,j*32+1.5,61,29); } for(let i=0;i<30;i++){ g.fillStyle = `rgba(8,6,4,${.1 + q()*.2})`; g.beginPath(); g.ellipse(q()*W,q()*H,10 + q()*40,6 + q()*20,0,0,7); g.fill(); } for(let i=0;i<8;i++){ g.fillStyle = `rgba(214,220,204,${.06 + q()*.08})`; g.fillRect(q()*W,0,3 + q()*6,H); } }, 6, 40), {side:THREE.DoubleSide});
  { const vg = new THREE.CylinderGeometry(2.5,2.5,64,18,1,true,0,Math.PI); vg.rotateZ(Math.PI/2); const v = new THREE.Mesh(vg, brick); v.position.set(X-2,3.35,0); v.scale.y = .7; root.add(v); pl.hide.push(v);
    const rb = L(0x8a8478); for(let x = X+24; x > X-32; x -= 8){ const g2 = new THREE.CylinderGeometry(2.44,2.44,.5,18,1,true,0,Math.PI); g2.rotateZ(Math.PI/2); const a = new THREE.Mesh(g2, new THREE.MeshLambertMaterial({color:0x8a8478, side:THREE.DoubleSide})); a.position.set(x,3.35,0); a.scale.y = .7; root.add(a); pl.hide.push(a); box(.56,3.35,.16,rb,x,1.68,-2.42,root,false); box(.66,.16,.22,rb,x,3.36,-2.4,root,false); pl.hide.push(box(.56,3.35,.16,rb,x,1.68,2.42,root,false)); } }
  // the kerbs laid in big slabs; the channel with a slow skin of light on it
  for(const sz of [-1,1]) IK.ground(IK.flags(43 + sz,[112,106,94],24,.4), X-2, sz*2.2, 64, .7, .166);
  { const t = IK.cvs(256,256,(g, W, H) => { const q = IK.rng(3); g.clearRect(0,0,W,H); for(let i=0;i<70;i++){ const x = q()*W, y = q()*H, w = 30 + q()*80; g.strokeStyle = `rgba(150,196,206,${.05 + q()*.12})`; g.lineWidth = 1 + q()*1.5; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+w/2,y+(q()-.5)*10,x+w,y); g.stroke(); if(x+w > W){ g.beginPath(); g.moveTo(x-W,y); g.quadraticCurveTo(x-W+w/2,y+(q()-.5)*10,x-W+w,y); g.stroke(); } } }, 16, 1.2);
    const w = new THREE.Mesh(new THREE.PlaneGeometry(64,3.7), new THREE.MeshBasicMaterial({map:t, transparent:true, opacity:.5, depthWrite:false, blending:THREE.AdditiveBlending})); w.rotation.x = -Math.PI/2; w.position.set(X-2,.02,0); w.onBeforeRender = () => { t.offset.x = (performance.now()*.00002)%1; t.offset.y = Math.sin(performance.now()*.0004)*.02; }; root.add(w); }
  // the side drains under brick arches; a stamped tile; what has fallen and what has grown
  for(const x of [X+17, X-7, X-23]) for(let k=0;k<9;k++){ const a = Math.PI*(k+.5)/9, v = box(.3,.26,.12,L(k%2 ? 0x8a4a34 : 0x7a4230),x+Math.cos(a)*.92,2.02+Math.sin(a)*.92,-2.4,root,false); v.rotation.z = a - Math.PI/2; }
  { const t = IK.cvs(128,64,(g, W, H) => { g.fillStyle = '#8a4a34'; g.fillRect(0,0,W,H); g.fillStyle = 'rgba(30,14,8,.5)'; g.fillRect(6,10,W-12,H-20); g.fillStyle = '#b06a4c'; g.font = 'bold 30px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('C·C·A·A',W/2,H/2+2); }); IK.plane(IK.mat(t), .44, .22, X+9.4, 1.42, -2.5+.03, 0); }
  for(let i=0;i<26;i++){ const x = X+28 - r()*58, sz = .14 + r()*.3, b = box(sz,sz*.6,sz*.8,L(r() < .3 ? 0x7a4230 : 0x6e685e),x,.2 + sz*.3,-2.25 + r()*.25,root,false); b.rotation.set(r()*.4,r()*3,r()*.4); }
  for(let i=0;i<16;i++){ const x = X+26 - r()*56, len = .5 + r()*1.3; pl.hide.push(cyl(.012,.004,len,L(0x2a2218),x,4.95 - len/2,(r()-.5)*2.4,root,4)); }
  for(const [x, z] of [[X+12.5,2.1],[X-18,-2.1]]){ const p = cyl(.2,.26,.5,L(0x8a5a40),x,.42,z,root,9); p.rotation.z = 1.3; const n = cyl(.07,.1,.24,L(0x8a5a40),x+.3,.5,z,root,7); n.rotation.z = 1.3; }
  // ---- the bath: ashlar on every wall, a sill and an arch to each niche, columns at the west door, lamps on the coping
  const W0 = X-44.2, N = -5.2, ash = (seed, rx, ry) => IK.ashlar(seed,[150,142,126],rx,ry);
  IK.plane(ash(341,3,8), 10.4, 13, X-39, 6.5, N+.016, 0); IK.plane(ash(342,3,8), 10.4, 13, W0+.016, 6.5, 0, Math.PI/2); IK.plane(ash(343,3,8), 11, 13, X-39, 6.5, 5.2-.016, Math.PI, pl.hide); IK.plane(ash(344,1,3), 2.7, 4.4, X-34.016, 2.2, -3.85, -Math.PI/2); IK.plane(ash(345,1,3), 2.7, 4.4, X-34.016, 2.2, 3.85, -Math.PI/2, pl.hide); IK.plane(ash(346,3,5), 10.4, 8.6, X-34.016, 8.7, 0, -Math.PI/2, pl.hide);
  IK.ground(IK.flags(347,[126,120,106],3,3), X-39, 0, 10.4, 10.4, .012);
  { const st = L(0xa49c8a); for(let k=0;k<3;k++) for(const x of [X-41.5,X-38,X-35.6]){ const nx = x + k*.4, ny = 5.4 + k*2.6; box(1.14,.1,.2,st,nx,ny-.7,N+.1,root,false); const ar = new THREE.Mesh(new THREE.TorusGeometry(.5,.055,5,14,Math.PI), st); ar.position.set(nx,ny+.65,N+.1); root.add(ar); for(const sx of [-.5,.5]) box(.1,1.3,.1,st,nx+sx,ny,N+.1,root,false); cyl(.045,.045,1.3,st,nx,ny,N+.14,root,6); }
    const px = X-40.3, pz = .4; for(const sz of [-1.9,1.9]){ cyl(.17,.19,2.5,st,W0+.36,1.25,pz+sz,root,10); box(.46,.2,.46,st,W0+.36,2.6,pz+sz,root,false); box(.46,.14,.46,st,W0+.36,.07,pz+sz,root,false); }
    for(const [sx, sz] of [[-1.62,-1.62],[1.62,-1.62],[-1.62,1.62]]){ cyl(.07,.05,.05,L(0x8a5a40),px+sx,.13,pz+sz,root,8); const fl = new THREE.Mesh(new THREE.SphereGeometry(.03,6,4), glow(0xffc070)); fl.scale.y = 1.8; fl.position.set(px+sx+.05,.2,pz+sz); root.add(fl); }
    box(5.6,.16,.34,st,X-37.2,1.92,N+.17,root,false); for(const u of [-2.4,0,2.4]) box(.2,.3,.26,st,X-37.2+u,1.72,N+.13,root,false);
    // the water: a faint moving light on it, and the same light thrown on the wall above the west door
    const t = IK.cvs(128,128,(g, Wd, H) => { const q = IK.rng(6); g.clearRect(0,0,Wd,H); for(let i=0;i<26;i++){ g.strokeStyle = `rgba(170,220,236,${.08 + q()*.16})`; g.lineWidth = 1 + q()*2; g.beginPath(); g.ellipse(q()*Wd, q()*H, 8 + q()*22, 4 + q()*10, q()*3, 0, 7); g.stroke(); } }, 1, 1);
    const rp = new THREE.Mesh(new THREE.PlaneGeometry(2.9,2.9), new THREE.MeshBasicMaterial({map:t, transparent:true, opacity:.3, depthWrite:false, blending:THREE.AdditiveBlending})); rp.rotation.x = -Math.PI/2; rp.position.set(px,.035,pz); rp.onBeforeRender = () => { const s = performance.now()*.0001; t.offset.set(Math.sin(s)*.06, Math.cos(s*1.3)*.06); }; root.add(rp);
    for(let i=0;i<8;i++){ const b = box(.2 + r()*.4,.14 + r()*.2,.2 + r()*.3,L(0x8a8478),W0+.6 + r()*1.6,.1,-4.6 + r()*1.4,root,false); b.rotation.y = r()*3; } for(let i=0;i<6;i++){ const len = 1 + r()*2.6; cyl(.014,.005,len,L(0x2a2218),W0+.3 + r()*.3,12.6 - len/2,-4.4 + r()*8,root,4); } }
});
door('garr', GRX+6.4, -2.4, 'Go down to the kitchen', 'kitch', KTX-3.3, 1.6, Math.PI/2);
door('kitch', KTX-3.9, 1.6, 'Go up to the garrison', 'garr', GRX+6.4, -1.7, 0);
door('prison', PRX-5.2, 1.4, 'Go up to the ward', 'ward', WDX-9, 3.4, Math.PI/2);
door('lord', LDX-5.3, -2.3, 'Climb the ladder to the wall walk', 'ramp', RMX-9.4, 0, Math.PI/2, null, 3.6);
door('ramp', RMX-10, 0, 'Go down the ladder', 'lord', LDX-5.3, -1.2, 0);
const ci = (pl, x, z, r, label, act, on) => interactables.push({ place:pl, pos:new THREE.Vector3(x,0,z), r, on, label:() => label, act });
ci('kitch', KTX+.2, -.2, 1.9, 'Speak with the cook', () => cstl.bread ? say('castle-01', [['The cook', cstl.bread > 1 ? 'They ate it? Good. Then somebody down there still means to live.' : 'The grate, under the gate tower. Before it goes cold.']]) : say('castle-02', [
  ['The cook','You are the one who was in the chapel. Do not sit down, you are covered in something. Stand there and eat.'],
  ['The cook','He eats what the garrison eats, from this pot, after they have had theirs. He had a taster in the autumn. He said the man was growing fat on another man\'s fear, and sent him to carry stone.'],
  [AG,'And the builders in the yard?'],
  ['The cook','The same pot. He is particular about it. He says a man who is to be worked till he drops is owed his bread while he stands.'],
  [AG,'That is the most frightening kind thing I have ever heard said.'],
  ['The cook','Since you are up. Take this loaf down to the grate under the gate tower. The key is on the nail by old Oprea\'s elbow, and he will not stop you. He likes them fed.']],
  () => { cstl.bread = 1; toast('A loaf, still warm. The prison grate is in the outer ward, at the foot of the gate tower.', 5200); lore('The Dragon','The Same Pot','The cook at Poenari says the voivode eats what his garrison eats, after them, and feeds the builders in the yard from the same pot.',25); }));
ci('garr', GRX+.4, .9, 1.7, 'Speak with the man at the table', () => say('castle-03', [
  ['Oprea','Cannot sleep? Nobody can who has been in that chapel. Sit.'],
  ['Oprea','The square tower is Black Voda\'s. My grandfather could not have told you who he was. The rest is ours, since Easter.'],
  ['Oprea','You know why he wanted this rock? There is one way up. He said to the captain: I have been a guest in other men\'s houses since I was a boy. I want one door, and I want it to be mine.'],
  [AG,'The Sultan\'s house, then the Hungarians\'. I had thought of those as years. He thinks of them as houses.'],
  ...(cstl.bread === 1 ? [['Oprea','For the grate? Take the key. Bring it back, or it is my ears.']] : [])],
  () => lore('The Dragon','One Door','The old tower at Poenari was there before him; men call it Black Voda\'s. The garrison says the voivode chose the rock because it has one way up, and because he had been a guest in other men\'s houses all his life.',30)));
ci('garr', GRX-7.2, 2.2, 1.6, 'Look at the arms on the wall', () => say('castle-04', [
  ['The armoury','Boar spears, bills, a few crossbows of the Saxon pattern with the maker\'s mark filed off. Arrows by the barrel. And on the wall a row of shields, every one with a different coat of arms, and none of them his.'],
  [AG,'Taken, every one. He arms his men from the people he has beaten, and hangs up the receipts.']]));
ci('hall', HLX+1, -1, 1.9, 'Speak with the clerk', () => say('castle-05', [
  ['The clerk','Do not touch the table. That is the Kronstadt letter, and it is the fourth draft.'],
  ['The clerk','He dictates in Slavonic. I put it into Latin. He reads the Latin and makes it shorter. He says the Saxons count words like coin, and he will not overpay them.'],
  [AG,'What does it say?'],
  ['The clerk','That two years ago they swore to put a certain man out of their town. That the man is back in it. That he knows the street. It is very polite. The polite ones frighten them most.'],
  [AG,'He writes receipts, and he writes his threats in good Latin. Nuremberg left that out as well.']],
  () => lore('The Dragon','The Fourth Draft','In the bare hall at Poenari a clerk was turning the voivode\'s Slavonic into Latin for the town of Kronstadt: they had sworn to expel the pretender Dan, and Dan was back.',30)));
ci('hall', HLX-8.2, -2.3, 1.5, 'Look at the chair', () => say('castle-06', [
  ['The hall','One chair, plain oak, set with its back to the wall and the whole length of the hall in front of it. No canopy and no cushion.'],
  [AG,'He sits where nobody can come at his back. So do I, in taverns. I had always called it caution.']]));
ci('prison', PRX-4, .5, 1.8, 'Speak to the men in the first cell', () => say('castle-07', [
  ...(cstl.pr1 ? [] : [['A prisoner','You. You were at the wagons. You came up out of the snow behind Petru, and he never turned his head.'],
  ['A prisoner','I am not asking you for anything. I wanted to see what you look like standing up.'],
  [AG,'Yesterday he was a shape on a road. I did not look at his face. Radu did not need to.']]),
  ...(cstl.bread === 1 ? [['The prison','You put the loaf through the bars. He breaks it in two without looking at it, and passes half to the man behind him.'],
  ['A prisoner','Bread. Then he has not decided about us. I had rather he had.']] : cstl.pr1 ? [['The prison','He has said what he had to say. He is looking at the wall.']] : [])],
  () => { cstl.pr1 = true; if(cstl.bread === 1){ cstl.bread = 2; lore('The Dragon','The Men from the Wagons','Two of Dan\'s rear guard, taken on the pass road, are held under the gate tower at Poenari. One of them knew the soldier who came up behind his friend. They were given bread.',40); } }));
ci('prison', PRX, .5, 1.8, 'Speak to the man in the second cell', () => say('castle-08', [
  ['The merchant','I sell cloth. I have sold cloth in this country for twenty years. In the spring he named three towns where a Kronstadt man might trade, and I was found in a fourth.'],
  ['The merchant','My brothers will pay. And when I am home they will ask me what I saw here, and I shall tell them: a lime pit, a wheel, and a clerk who writes better Latin than our notary.'],
  ['The merchant','They will not print that. They will print what sells.'],
  [AG,'He is right. I have read what they printed.']],
  () => lore('The Dragon','The Fourth Town','A cloth merchant of Kronstadt is held at Poenari for trading outside the three towns the voivode allowed. He expects to be ransomed, and does not expect to be believed.',30)));
ci('prison', PRX+4, .5, 1.8, 'Look into the far cell', () => say('castle-09', cstl.bridle === 2 ? [['The far cell','He has turned his back again. The bridle hangs on the bars, and he is looking at it.']] : [
  ['The far cell','A man sits with his back to the bars, in a white cloak gone grey. He does not turn round. On the wall beside him, scratched with a nail, is a ring with the north point closed.']]), () => cstl.bridle !== 1);
ci('prison', PRX+8.9, -2.2, 1.3, 'Look at the marks on the wall', () => say('castle-10', [['The open cell','Strokes scratched into the stone in fives, row under row. The last row stops at two. Whoever kept the count was let out, or was moved, or stopped counting.']]));
ci('prison', PRX+10.7, -1.7, 1.2, 'Look at the manacle', () => say('castle-11', [['The open cell','A cuff on a chain let into the wall, sawn half through with something small. A buckle, a spur rowel. He did not finish. Low in the corner three stones have been worked loose, and behind them there is only more stone.']]));
ci('prison', PRX+8.5, 10.4, 1.5, 'Look down the pit', () => say('castle-12', [['The pit','A grating over a shaft cut straight down into the rock. Cold air comes up through it, and no smell at all. The rope on the windlass is new.']]));
ci('ramp', RMX+1.6, -.2, 1.7, 'Speak with the sentry', () => say('castle-13', [
  ['The sentry','South. You see nothing, and nothing is what I am set to watch. When it comes it will be fires, a line of them, from the river to here.'],
  ['The sentry','He comes up most nights and stands where you are standing. He does not ask me anything. He looks south and moves his lips.'],
  [AG,'Praying?'], ['The sentry','Counting. I have stood near enough to hear.']],
  () => lore('The Dragon','The Wall Walk','The sentry on the north wall at Poenari watches the south for a line of fires. He says the voivode comes up most nights, looks the same way, and counts.',25)));
ci('ramp', RMX-2.4, -.7, 1.6, 'Look out over the wall', () => say('castle-14', [
  ['The wall','Four hundred feet of nothing, and then the river, black between white banks. Far down the gorge there is one point of orange: the band\'s fire. From here Stoica and Neagu are not even specks.'],
  [AG,'I was down there this morning, and I took it for the whole world.'],
  [MONS,'Everybody is small from a wall. It is why people build them.']]));
Object.assign(CAST_IN, {
  kitch:[['The kitchen','Below the garrison, cut half into the rock: a hearth big enough to stand in, a cauldron on a chain, and a woman kneading tomorrow\'s bread at the hour when everybody else is asleep.']],
  prison:[['The prison','Twelve steps down under the gate tower. Three cells cut in the rock, one torch, and water running somewhere behind the wall.'], [AG,'It is colder than the yard. I had not thought that could be done.']],
  ramp:[['The wall walk','The top of the north wall, and nothing above it. Half the walk is flagged. The rest is bare joists over the drop, roped off, and beyond the rope stands a tower that is still only scaffolding.'], [AG,'And the wind. He builds in this.']] });
Object.assign(CAST_DOG, { kitch:() => 'I should eat, if I were you. The body is not yours, but it is hungry, and it has been very patient.', prison:() => 'A prison tells you what a man is afraid of. Look who is in it, and who is not.', ramp:() => 'He likes a height. Most of them do, in the end.' });
for(const k of ['kitch','prison','ramp']) interactables.push({ place:k, pos:places[k].dog.g.position, r:1.5, on:() => !dlg.lines, label:() => 'Look at the dog', act(){ say('castle-15', [[MONS, CAST_DOG[k]()]]); } });
/* ================= Poenari castle, pass 3: the cave under the wall, and the man in the far cell ================= */
const CVX = 9000;
