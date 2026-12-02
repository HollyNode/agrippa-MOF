// the Overstolz house: a patrician's stone tower-house, its plaster lined out in red as false ashlar over a painted dado
const OVW = (seed, rx, dado='#7a2e22', ground=[206,194,166]) => IK.mat(IK.cvs(512, 512, (g, W, H) => { const r = IK.rng(seed); g.fillStyle = `rgb(${ground})`; g.fillRect(0,0,W,H);
  for(let i=0;i<200;i++){ const d = r() < .5 ? 0 : 255; g.fillStyle = `rgba(${d},${d*.95},${d*.85},${.02 + r()*.035})`; g.beginPath(); g.ellipse(r()*W, r()*H, 20 + r()*80, 12 + r()*50, r()*3, 0, 7); g.fill(); }
  const top = 40, bot = H*.74; g.strokeStyle = 'rgba(122,46,34,.62)'; for(let y=top, k=0; y<bot; y+=58, k++){ g.lineWidth = 2; g.beginPath(); g.moveTo(0,y); g.lineTo(W,y); g.moveTo(0,y+5); g.lineTo(W,y+5); g.stroke(); if(y+58 < bot + 30) for(let x=(k%2)*64; x<W; x+=128){ g.beginPath(); g.moveTo(x,y+5); g.lineTo(x,Math.min(y+58,bot)); g.moveTo(x+5,y+5); g.lineTo(x+5,Math.min(y+58,bot)); g.stroke(); } }
  g.fillStyle = dado; g.fillRect(0,bot,W,H-bot); g.fillStyle = '#c9a35a'; g.fillRect(0,bot,W,5); g.fillStyle = '#1e1a16'; g.fillRect(0,bot+9,W,3); for(let x=16;x<W;x+=64){ g.fillStyle = 'rgba(201,163,90,.55)'; g.beginPath(); g.moveTo(x+16,bot+30); g.lineTo(x+30,bot+52); g.lineTo(x+16,bot+74); g.lineTo(x+2,bot+52); g.fill(); }
  g.fillStyle = dado; g.fillRect(0,0,W,22); g.fillStyle = '#c9a35a'; g.fillRect(0,22,W,4);
  for(let i=0;i<900;i++){ g.fillStyle = `rgba(${ground},${r()*.5})`; g.fillRect(r()*W, r()*H, 1 + r()*3, 1 + r()*3); }
  const gr = g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'rgba(16,12,8,.5)'); gr.addColorStop(.25,'rgba(16,12,8,.05)'); gr.addColorStop(.8,'rgba(30,22,14,0)'); gr.addColorStop(1,'rgba(30,22,14,.4)'); g.fillStyle = gr; g.fillRect(0,0,W,H); }, rx, 1));
const ovCorbels = (pl, X, Z, w, d, h, n) => { for(let i=0;i<n;i++){ const u = -w/2 + (w/n)*(i+.5); box(.22,.2,.26,M.stone,X+u,h-.32,Z-d/2+.14,root,false); box(.16,.12,.16,M.stone,X+u,h-.48,Z-d/2+.09,root,false); } box(w,.16,.24,IK.oakDark,X,h-.14,Z-d/2+.13,root,false);
  for(let i=0;i<Math.round(d/1.5);i++){ const u = -d/2 + 1.5*(i+.5); box(.26,.2,.22,M.stone,X-w/2+.14,h-.32,Z+u,root,false); } box(.24,.16,d,IK.oakDark,X-w/2+.13,h-.14,Z,root,false); };
const ovHang = (x, y, z, len, hh, seed, alongX) => { const t = IK.cvs(256,160,(g,W,H) => { const r = IK.rng(seed); g.fillStyle = '#2c3a2e'; g.fillRect(0,0,W,H); for(let i=0;i<40;i++){ g.fillStyle = ['#5a6a3a','#7a2e22','#c9a35a','#3a4a5a'][i%4]; g.globalAlpha = .5; g.beginPath(); g.ellipse(r()*W, r()*H, 6 + r()*16, 10 + r()*22, r()*3, 0, 7); g.fill(); } g.globalAlpha = 1; g.strokeStyle = '#c9a35a'; g.lineWidth = 6; g.strokeRect(6,6,W-12,H-12); g.strokeStyle = '#7a2e22'; g.lineWidth = 4; g.strokeRect(14,14,W-28,H-28); for(let x=0;x<W;x+=3){ g.fillStyle = `rgba(0,0,0,${r()*.12})`; g.fillRect(x,0,1,H); } }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  const p = IK.plane(IK.mat(t), len, hh, x, y, z, alongX ? 0 : Math.PI/2); alongX ? box(len+.2,.05,.05,M.iron,x,y+hh/2+.03,z,root,false) : box(.05,.05,len+.2,M.iron,x,y+hh/2+.03,z,root,false); return p; };
build(places.ohall, pl => { const X = OH, w = 18, d = 12, h = 4.4;
  IK.ground(IK.flags(81,[176,166,146],4.5,3,[58,54,52]), X, 0, w, d); const pn = OVW(91,6), pw = OVW(92,4); IK.skins(pl, X, 0, w, d, h, { n:pn, s:pn, w:pw, e:pw });
  ovCorbels(pl, X, 0, w, d, h, 12); IK.joists(pl, X, 0, w, d, h, 9, false, IK.oak); for(const x of [-6,0,6]) pl.hide.push(box(.3,.34,d,IK.oakDark,X+x,h-.3,0,root,false));
  IK.win(pl, X, 0, w, d, 'w', -3.6, 2.6, 1.2, 1.5); ovHang(X-9+.05, 2.5, 3.6, 3, 1.7, 4, false);
  IK.sconce(pl, X-2.4, 2.4, -6+.02, 'n', 9); IK.sconce(pl, X+7.4, 2.4, -6+.02, 'n', 9); web(X-8.9,4.1,-5.9,1.2,Math.PI/4);
});
build(places.oup, pl => { const X = OU, w = 18, d = 12, h = 4;
  IK.ground(IK.boards(101,[108,80,52],4.5,6), X, 0, w, d); const pn = OVW(111,6,'#2e4636'), pw = OVW(112,4,'#2e4636'); IK.skins(pl, X, 0, w, d, h, { n:pn, s:pn, w:pw, e:pw });
  ovCorbels(pl, X, 0, w, d, h, 12); IK.joists(pl, X, 0, w, d, h, 9, false, IK.oak);
  IK.win(pl, X, 0, w, d, 'n', 5.6, 2.4, 1.2, 1.5); ovHang(X+1.2, 2.45, -6+.05, 3.2, 1.7, 9, true); IK.rug(X-5.3, -2.6, 3.4, 2.2, 8);
  IK.sconce(pl, X-9+.02, 2.3, -3, 'w', 8); web(X-8.9,3.7,-5.9,1.1,Math.PI/4);
});
build(places.oattic, pl => { const X = OA;
  IK.ground(IK.boards(121,[92,70,48],4,3.5), X, 0, 16, 7); const gm = IK.plaster(131,[176,166,146],1.6,.9); IK.plane(gm, 7.4, 5, X-8+.32, 2.5, 0, Math.PI/2); pl.hide.push(IK.plane(gm, 7.4, 5, X+8-.32, 2.5, 0, -Math.PI/2));
  // the underside of the roof: boards under the slates, and the laths that carry them
  const under = IK.boards(141,[70,52,36],5,2.5); for(const s of [-1,1]){ const p = new THREE.Mesh(new THREE.PlaneGeometry(16.3,5.5), under); p.position.set(X, 2.2 - .17*.652, s*(2.6 - .17*.758)); p.rotation.x = s < 0 ? .71 : Math.PI - .71; if(s > 0){ p.rotation.set(-.71 + Math.PI, 0, Math.PI); pl.hide.push(p); } root.add(p);
    for(let v=-2.5; v<=2.5; v+=.42){ const b = box(16.2,.035,.07,IK.oakDark,X, 2.2 - .2*.652 + v*.758, s*(2.6 - .2*.758 - v*.652), root, false); b.rotation.x = s*.86*-1; if(s > 0) pl.hide.push(b); } }
  // dust sheets, a split chest, bundled ledgers gone to the mice
  box(1.3,.55,.8,L(0xb8ad94),X+5.6,.28,-1.7).rotation.y = .2; box(1.5,.02,1,L(0xc8bea6),X+5.6,.57,-1.7,root,false).rotation.y = .25; collide(X+4.9,-2.2,X+6.3,-1.2);
  for(let k=0;k<4;k++){ const b = box(.4,.12,.3,L(0x54482e),X-2.6+(k%2)*.1,.06+k*.12,-2.1,root,false); b.rotation.y = k*.3; box(.42,.02,.02,M.dark,X-2.6+(k%2)*.1,.12+k*.12,-2.1,root,false).rotation.y = k*.3; }
  web(X-7.6,3.2,-1.8,1.4,Math.PI/2); web(X+2,3,-1.2,1.1,0);
});
build(places.ocell, pl => { const X = OC, h = 4;
  IK.ground(IK.flags(151,[98,92,84],3,2.75), X-3, 0, 12, 11); IK.ground(IK.flags(152,[70,66,60],1.5,2.75), X+6, 0, 6, 11);
  const sn = IK.stone(161,[112,106,98],3,1), so = IK.stone(162,[84,80,74],1.5,1), sw = IK.stone(163,[112,106,98],2.75,1);
  IK.plane(sn, 12, h, X-3, h/2, -5.4+.014, 0); IK.plane(so, 6, h, X+6, h/2, -5.4+.014, 0); IK.plane(sw, 12, h, X-8.9+.014, h/2, 0, Math.PI/2); pl.hide.push(IK.plane(sn, 18, h, X, h/2, 5.4-.014, Math.PI), IK.plane(sw, 11, h, X+8.9-.014, h/2, 0, -Math.PI/2));
  // standing water in the low flags, a drain, rings in the wall
  { const t = IK.cvs(128,128,(g,W,H) => { const gr = g.createRadialGradient(64,64,6,64,64,60); gr.addColorStop(0,'rgba(16,22,26,.85)'); gr.addColorStop(.7,'rgba(16,22,26,.6)'); gr.addColorStop(1,'rgba(16,22,26,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(64,64,60,44,0,0,7); g.fill(); g.strokeStyle = 'rgba(150,170,190,.3)'; g.beginPath(); g.ellipse(58,60,30,16,0,0,7); g.stroke(); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    for(const [x,z,s] of [[-4,3.6,2.2],[1.2,.4,1.5],[5.6,-2.8,1.8]]){ const p = new THREE.Mesh(new THREE.PlaneGeometry(s,s*.8), new THREE.MeshLambertMaterial({map:t, transparent:true, depthWrite:false, emissive:0x0a1014})); p.rotation.x = -Math.PI/2; p.rotation.z = x; p.position.set(X+x,.018,z); root.add(p); noHatch.push(p); } }
  box(.5,.03,.5,M.iron,X-7.2,.03,4,root,false); for(let i=0;i<4;i++) box(.44,.035,.03,M.dark,X-7.2,.04,3.84+i*.11,root,false);
  for(const z of [-2.5,2.6]){ const r = new THREE.Mesh(new THREE.TorusGeometry(.11,.02,5,10), M.iron); r.position.set(X-8.86,1.5,z); r.rotation.y = Math.PI/2; root.add(r); box(.06,.08,.08,M.iron,X-8.88,1.62,z,root,false); }
  web(X-8.7,3.6,-5.2,1.3,Math.PI/4);
});
build(places.study, pl => { const X = SX, w = 8, d = 7, h = 3.6;
  IK.ground(IK.boards(171,[100,76,50],2.2,3.6), X, 0, w, d); const pm = IK.plaster(181,[190,178,152],2,.7), pw = IK.plaster(182,[190,178,152],1.8,.7); IK.skins(pl, X, 0, w, d, h, { n:pm, s:pm, w:pw, e:pw });
  IK.frame(pl, X, 0, w, d, h, 'n', [-3.9,.05,3.9], { rail:[h-.1], brace:[[.6,1],[3.4,-1]], bh:1.1 }); IK.frame(pl, X, 0, w, d, h, 'w', [-3.4,-1.6,-.4,3.4], { rail:[h-.1,1.45,2.55], brace:[[2.8,-1]], bh:1 });
  IK.frame(pl, X, 0, w, d, h, 's', [-3.9,-1.3,1.3,3.9], { rail:[h-.1,1.9] }); IK.frame(pl, X, 0, w, d, h, 'e', [-3.4,0,3.4], { rail:[h-.1,2] }); IK.joists(pl, X, 0, w, d, h, 8);
  IK.win(pl, X, 0, w, d, 'w', -1, 2, .95, 1.05);
  // the bed made up: a straw tick, a grey blanket turned back, a bolster; his chest at the foot
  box(1.02,.1,1.5,L(0x6a6a62),X-3.3,.62,1.65,root,false); box(1.02,.11,.3,L(0xcfc6ae),X-3.3,.63,.86,root,false); const bo = cyl(.13,.13,.9,L(0xd8d0ba),X-3.3,.68,.55,root,8); bo.rotation.z = Math.PI/2;
  box(.9,.5,.5,IK.oak,X-3.3,.25,2.95); box(.94,.06,.54,IK.oakDark,X-3.3,.53,2.95,root,false); for(const u of [-.3,.3]) box(.05,.52,.52,M.iron,X-3.3+u,.26,2.95,root,false); box(.08,.1,.03,M.iron,X-3.3,.42,3.21,root,false); collide(X-3.8,2.65,X-2.8,3.25);
  // pegs on the west wall: the black gown, a hat, a satchel; a washstand under the window end
  box(.06,.06,1.5,IK.oakDark,X-3.93,2.3,1.6,root,false); for(const z of [1,1.6,2.2]) cyl(.018,.018,.14,IK.oakPale,X-3.86,2.3,z,root,5).rotation.z = Math.PI/2;
  { const gn = box(.1,1.25,.5,L(0x16151a),X-3.86,1.66,1,root,false); gn.rotation.x = .04; box(.12,.3,.56,L(0x1c1b22),X-3.85,2.16,1,root,false); cyl(.2,.2,.05,L(0x16151a),X-3.82,2.3,1.6,root,10).rotation.z = Math.PI/2; cyl(.12,.13,.1,L(0x16151a),X-3.76,2.3,1.6,root,10).rotation.z = Math.PI/2; box(.1,.34,.3,L(0x5a4630),X-3.86,2,2.2,root,false); }
  box(.5,.72,.5,IK.oak,X-3.6,.36,-2.9); cyl(.2,.13,.1,L(0xb8b0a0),X-3.6,.78,-2.9,root,10); cyl(.07,.1,.24,L(0x8a7a5a),X-3.6,.86,-2.6,root,8); box(.34,.5,.02,L(0xcfc6ae),X-3.34,.5,-2.9,root,false); collide(X-3.9,-3.2,X-3.3,-2.5);
  // what a young scholar pins up: a horoscope figure and a page of the heavens; books he cannot shelve yet, stacked by the table
  { const t = IK.cvs(256,256,(g,W,H) => { g.fillStyle = '#d8ccae'; g.fillRect(0,0,W,H); g.strokeStyle = '#2a2018'; g.lineWidth = 2.5; g.strokeRect(14,14,W-28,H-28); g.strokeRect(84,84,88,88); g.beginPath(); for(const [a,b,c,e] of [[14,14,84,84],[W-14,14,172,84],[14,H-14,84,172],[W-14,H-14,172,172],[128,14,84,84],[128,14,172,84],[128,H-14,84,172],[128,H-14,172,172],[14,128,84,84],[14,128,84,172],[W-14,128,172,84],[W-14,128,172,172]]){ g.moveTo(a,b); g.lineTo(c,e); } g.stroke(); g.fillStyle = '#5a1f1a'; g.font = '13px serif'; ['☉','☽','♂','☿','♃','♀','♄'].forEach((s,i) => g.fillText(s, 30 + (i*61)%190, 40 + (i*97)%180)); for(let i=0;i<300;i++){ g.fillStyle = `rgba(60,40,20,${Math.random()*.08})`; g.fillRect(Math.random()*W, Math.random()*H, 3, 3); } }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    const a = IK.plane(IK.mat(t), .62, .62, X+1.3, 2.05, -3.5+.03, 0); a.rotation.z = .04; const b = IK.plane(IK.mat(IK.cvs(128,128,(g) => { g.fillStyle = '#cfc2a2'; g.fillRect(0,0,128,128); g.strokeStyle = '#2a2018'; for(const r of [56,44,32,20,9]){ g.beginPath(); g.arc(64,64,r,0,7); g.stroke(); } g.beginPath(); g.moveTo(8,64); g.lineTo(120,64); g.moveTo(64,8); g.lineTo(64,120); g.stroke(); })), .46, .46, X+2.15, 2.2, -3.5+.03, 0); b.rotation.z = -.07; }
  for(let k=0;k<4;k++){ const b = box(.34,.08,.26,L([0x5a2a20,0x2e3a2a,0x54482e,0x2a2c3c][k]),X+3,.04+k*.085,-2.4,root,false); b.rotation.y = k*.4; } box(.34,.4,.34,IK.oakPale,X+.2,.2,-2.1); collide(X,-2.3,X+.4,-1.9);
  // the door to the stair down: planks on two long iron straps, in an oak frame, a ring to pull it by
  { const dx = X+3.94, dz = 2.3; box(.08,2,.96,IK.oak,dx,1,dz,root,false); for(const u of [-.24,0,.24]) box(.085,2,.012,IK.oakDark,dx,1,dz+u,root,false); for(const s of [-1,1]) box(.16,2.16,.13,IK.oakDark,dx-.02,1.08,dz+s*.545,root,false); box(.16,.15,1.22,IK.oakDark,dx-.02,2.085,dz,root,false);
    for(const y of [.45,1.6]){ box(.1,.07,.8,M.iron,dx-.01,y,dz+.06,root,false); box(.11,.11,.06,M.iron,dx-.01,y,dz+.46,root,false); } const rg = new THREE.Mesh(new THREE.TorusGeometry(.055,.012,5,10), M.iron); rg.position.set(dx-.06,1.02,dz-.33); rg.rotation.y = Math.PI/2; root.add(rg); box(.1,.1,.05,M.iron,dx-.02,1.08,dz-.33,root,false); box(.3,.04,1,IK.oakDark,dx-.12,.02,dz,root,false); }
  IK.rug(X-.6, .9, 2.6, 1.6, 12); IK.sconce(pl, X-4+.02, 1.9, -2.4, 'w', 7); web(X-3.9,3.3,-3.4,.9,Math.PI/4); web(X+3.9,3.3,-3.4,.8,-Math.PI/4);
});
build(places.glass, pl => { const X = WX, w = 14, d = 10, h = 8;
  IK.ground(IK.flags(191,[150,142,126],3.5,2.5), X, 0, w, d); const an = IK.ashlar(201,[176,168,150],5,5.5), aw = IK.ashlar(202,[176,168,150],3.6,5.5); IK.skins(pl, X, 0, w, d, h, { n:an, s:an, w:aw, e:aw });
  // a lodge built against the choir: a string course, two blind lancets on the west wall, a lean-to of rafters overhead
  box(.16,.14,d,M.stone,X-7+.08,3.6,0,root,false); box(w,.14,.16,M.stone,X,3.6,-5+.08,root,false);
  for(const z of [-2.6,3.4]){ box(.1,2.8,.12,M.stone,X-6.95,5.3,z-.55,root,false); box(.1,2.8,.12,M.stone,X-6.95,5.3,z+.55,root,false); const a = box(.1,.12,.8,M.stone,X-6.95,6.9,z-.3,root,false); a.rotation.x = .75; const b = box(.1,.12,.8,M.stone,X-6.95,6.9,z+.3,root,false); b.rotation.x = -.75; box(.03,2.9,1,L(0x2a2a2e),X-6.98,5.4,z,root,false); }
  for(let i=0;i<7;i++) pl.hide.push(box(.2,.26,d,IK.oakDark,X-6+i*2,h-.2,0,root,false));
  // crown glass in crates of straw; cullet in a bin; lead in coils and a pig; sand; the grozing irons on the wall
  for(const [x,z,ry] of [[5.6,-3.9,.1],[4.3,-4.1,-.15]]){ const g = new THREE.Group(); box(1.1,.7,.8,IK.oakPale,0,.35,0,g); for(const u of [-.4,0,.4]) box(.06,.72,.82,IK.oak,u,.36,0,g,false); box(1,.06,.7,L(0xc8b070),0,.7,0,g,false); for(let k=0;k<3;k++){ const dsk = cyl(.36,.36,.012,new THREE.MeshLambertMaterial({color:[0x7aa88a,0xa8c0b0,0x8ab0c8][k], emissive:0x10201a}),-.2+k*.2,.95,0,g,14); dsk.rotation.z = Math.PI/2 - .2; } g.position.set(X+x,0,z); g.rotation.y = ry; root.add(g); } collide(X+3.7,-4.6,X+6.2,-3.4);
  box(.9,.5,.7,IK.oak,X+6.3,.25,-1.2); { const r = IK.rng(9), cols = [0xa01c14,0x274fb0,0xe8c23a,0x2f8a44,0x6a2a7a,0xf1ead2]; for(let i=0;i<34;i++){ const s = box(.08 + r()*.1,.012,.06 + r()*.1,new THREE.MeshLambertMaterial({color:cols[Math.floor(r()*6)], emissive:0x141414}),X+6.3+(r()-.5)*.7,.5 + r()*.05,-1.2+(r()-.5)*.5,root,false); s.rotation.set(r()*.6,r()*3,r()*.6); } } collide(X+5.8,-1.6,X+6.8,-.8);
  for(const [x,z] of [[-2.6,3.9],[-2.2,4.25]]){ const c = new THREE.Mesh(new THREE.TorusGeometry(.2,.035,6,14), L(0x8a8f96)); c.rotation.x = Math.PI/2; c.position.set(X+x,.05,z); root.add(c); const c2 = c.clone(); c2.position.y = .12; c2.rotation.z = .5; root.add(c2); } box(.5,.1,.14,L(0x7a8088),X-3.2,.05,4.1,root,false).rotation.y = .4;
  cyl(.34,.3,.6,IK.oak,X-4.6,.3,-4.2,root,10); cyl(.3,.3,.02,L(0xd8c890),X-4.6,.58,-4.2,root,10); collide(X-5,-4.6,X-4.2,-3.8);
  box(.05,.06,1.8,IK.oakDark,X-6.94,1.9,4,root,false); for(let i=0;i<5;i++){ const t = box(.03,.5 + (i%2)*.14,.03,M.iron,X-6.9,1.6 - (i%2)*.07,3.3+i*.34,root,false); box(.05,.05,.1,M.iron,X-6.9,1.33 - (i%2)*.14,3.3+i*.34,root,false); }
  // the cut-line drawing chalked on a whitened table is theirs already; add the vidimus pinned up and the pattern shelf
  IK.shelf(X-6.82,2.9,-.3,1.6,false); IK.books(X-6.82,2.93,-.3,1.5,false,21); IK.sconce(pl, X-7+.02, 2.4, 3, 'w', 10); web(X-6.9,7.4,-4.9,1.5,Math.PI/4);
});
build(places.cathedral, pl => { const X = CX, w = 22, d = 44, h = 16;
  const an = IK.ashlar(211,[168,160,144],6,10,true), aw = IK.ashlar(212,[168,160,144],12,10,true); IK.skins(pl, X, 0, w, d, h, { n:an, s:an, w:aw, e:aw });
  // ledger stones let into the paving of the aisles
  { const slab = seed => IK.mat(IK.cvs(128,256,(g,W,H) => { const r = IK.rng(seed); g.fillStyle = '#4a4640'; g.fillRect(0,0,W,H); g.strokeStyle = 'rgba(20,18,16,.9)'; g.lineWidth = 4; g.strokeRect(3,3,W-6,H-6); g.strokeStyle = 'rgba(190,180,160,.5)'; g.lineWidth = 2; g.strokeRect(12,12,W-24,H-24); g.beginPath(); g.moveTo(64,50); g.lineTo(64,200); g.moveTo(40,90); g.lineTo(88,90); g.stroke(); g.beginPath(); g.arc(64,214,14,0,7); g.stroke(); for(let i=0;i<9;i++){ g.fillStyle = 'rgba(190,180,160,.35)'; g.fillRect(18 + i*10.4,20,6,2 + r()*9); g.fillRect(18 + i*10.4,236 - r()*9,6,6); } for(let i=0;i<60;i++){ g.fillStyle = `rgba(0,0,0,${r()*.2})`; g.beginPath(); g.ellipse(r()*W, r()*H, 4 + r()*14, 3 + r()*8, 0, 0, 7); g.fill(); } }));
    for(const [x,z,ry,s] of [[-8.6,6,0,1],[8.4,-4,0,2],[-8.8,-13,0,3],[8.6,10,0,4],[8.5,17.5,Math.PI/2,5]]){ const p = IK.ground(slab(s), X+x, z, 1.1, 2.2, .012); p.rotation.z = ry; } }
  // the sanctuary lamp on its chain, and consecration crosses painted where the bishop's thumb went
  { const y = 6.2; pl.hide.push(cyl(.008,.008,h-y,M.iron,X-3.4,(h+y)/2,-17.2,root,4)); cyl(.12,.05,.2,L(0xc9a44a),X-3.4,y-.1,-17.2,root,8); const gl = new THREE.Mesh(new THREE.SphereGeometry(.09,8,6), glow(0xd03a24)); gl.position.set(X-3.4,y+.05,-17.2); root.add(gl); const l = new THREE.PointLight(0xe04a30, 2.2, 6, 2); l.position.set(X-3.4,y,-17.2); root.add(l); }
  { const t = IK.cvs(64,64,(g) => { g.clearRect(0,0,64,64); g.fillStyle = '#d8ccb0'; g.beginPath(); g.arc(32,32,30,0,7); g.fill(); g.strokeStyle = '#8a2a1e'; g.lineWidth = 3; g.beginPath(); g.arc(32,32,27,0,7); g.stroke(); g.fillStyle = '#8a2a1e'; g.beginPath(); for(let k=0;k<4;k++){ const a = k*Math.PI/2; g.moveTo(32,32); g.lineTo(32+Math.cos(a-.32)*24,32+Math.sin(a-.32)*24); g.lineTo(32+Math.cos(a+.32)*24,32+Math.sin(a+.32)*24); } g.fill(); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; const m = new THREE.MeshLambertMaterial({map:t, transparent:true, alphaTest:.5});
    for(const z of [-16,-4.5,6.5,17.5]){ const p = new THREE.Mesh(new THREE.CircleGeometry(.34,16), m); p.position.set(X-11+.05,3.6,z); p.rotation.y = Math.PI/2; root.add(p); } for(const x of [-7.5,7.5]){ const p = new THREE.Mesh(new THREE.CircleGeometry(.34,16), m); p.position.set(X+x,3.6,-22+.05); root.add(p); } }
});
