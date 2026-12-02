// the great dead elm in the churchyard, and what roosts in it
const elm = { perches:[], owls:[] };
{ const g = new THREE.Group(), r = tRnd(4242), tips = []; g.position.set(35,0,-16); root.add(g); const p1 = V3(.16,3.3,.1), p2 = V3(-.12,5.6,.22);
  limb(g, V3(0,0,0), p1, .66, .47, barkM, 9); limb(g, p1, p2, .47, .37, barkM, 8); for(let k=0;k<6;k++){ const a = k*1.05 + .3; limb(g, V3(Math.cos(a)*1.25, -.05, Math.sin(a)*1.25), V3(Math.cos(a)*.3, 1.1, Math.sin(a)*.3), .09, .26, barkM, 5); }
  { const hl = new THREE.Mesh(new THREE.SphereGeometry(.26,10,8), glow(0x050403)); hl.scale.set(.8,1.35,.45); hl.position.set(.36,1.9,.44); hl.rotation.y = .7; g.add(hl); const rim = new THREE.Mesh(new THREE.TorusGeometry(.27,.06,5,12), barkL); rim.scale.set(.85,1.35,1); rim.position.set(.38,1.9,.46); rim.rotation.y = .7; g.add(rim); for(const [bx, by, bz] of [[-.5,2.6,.2],[.2,4.2,-.4]]){ const k = new THREE.Mesh(new THREE.SphereGeometry(.2,7,5), barkL); k.scale.set(1,.8,.7); k.position.set(bx,by,bz); g.add(k); } }
  const A1 = V3(-2.5,7.3,-1.3), A2 = V3(-4.7,7.75,-2.3), B1 = V3(.55,8.3,.5), B2 = V3(1.3,10.6,.2), C1 = V3(2.3,7,1.5), C2 = V3(4.4,7.25,2.3), D1 = V3(-1.3,6.6,2), D2 = V3(-2.4,6.75,3.6);
  limb(g, p2, A1, .3, .2, barkM, 7); limb(g, A1, A2, .2, .12, barkM, 6); limb(g, p2, B1, .32, .2, barkM, 7); limb(g, B1, B2, .2, .09, barkM, 6); limb(g, p2, C1, .28, .18, barkM, 7); limb(g, C1, C2, .18, .11, barkM, 6); limb(g, p1.clone().lerp(p2,.6), D1, .2, .13, barkM, 6); limb(g, D1, D2, .13, .08, barkM, 6);
  limb(g, p1.clone().lerp(p2,.3), V3(1.4,5.2,-1.1), .18, .14, barkM, 6); limb(g, V3(1.4,5.2,-1.1), V3(1.75,5.5,-1.4), .14, .05, barkL, 5);
  for(const [a, d, l, rr] of [[A2,V3(-.8,.5,-.4),2.2,.1],[A1,V3(-.3,.9,-.7),2.4,.12],[A1.clone().lerp(A2,.5),V3(-.2,.8,.6),1.8,.08],[B2,V3(.2,1,-.1),1.7,.08],[B1,V3(-.6,.8,.3),2.2,.11],[B1.clone().lerp(B2,.5),V3(.8,.6,.3),1.7,.08],[C2,V3(.9,.4,.3),2,.09],[C1,V3(.5,.9,-.3),2.3,.11],[C1.clone().lerp(C2,.55),V3(.1,.7,.8),1.6,.07],[D2,V3(-.5,.5,.8),1.6,.07],[D1,V3(-.7,.8,-.1),1.7,.08]]) grow(g, a, d.normalize(), l, rr, 2, r, tips, {lift:.08, minY:-.3});
  elm.perches = [[A1.clone().lerp(A2,.62), .16, 2.5], [C1.clone().lerp(C2,.5), .15, .9], [D1.clone().lerp(D2,.6), .11, 1.6]].map(([p, rad, ry]) => ({ p:p.clone().add(V3(0, rad, 0)).applyAxisAngle(UPV, 0).add(g.position), ry })); }
// between the cathedral and the churchyard
[[17.1,-38.2,'f',8],[17.1,-35.6,'o',6],[15.3,-31,'d',6.5],[16.7,-28,'f',9],[15.5,-25,'o',7],[16.9,-22,'d',5.5],[16.4,-19.6,'f',7.5],[15.4,-15.6,'o',6.2],[17,-13.6,'d',5],
// before the gate, left and right of the path
 [17.6,-9.4,'o',6],[20.5,-7,'d',5.2],[22.8,-10.1,'f',7],[24.4,-6,'d',4.4],[19,-4.4,'f',5.5],[15.6,-8.6,'d',4.8],[21.6,-3.2,'d',3.6],
 [31.6,-9.8,'d',5.6],[33.9,-6.8,'o',5],[36.1,-10,'f',7.6],[37.2,-5,'d',4.6],[32.4,-4,'f',4.8],[35,-2.4,'d',3.8],
 // thickened: the wood closes in on the path, and stands inside the west and north rails
 [16.8,-6.2,'f',6.5],[22.4,-5.2,'f',6],[20.2,-10.3,'d',4.6],[34.6,-10.5,'f',6.2],[37.7,-8,'o',5.4],[36.7,-2.9,'f',5.6],[19.3,-38.2,'f',7],[37.3,-38,'f',8],[19.2,-34.6,'o',6]
].forEach(([x,z,k,h]) => (k === 'f' ? firTree : k === 'o' ? oakTree : deadTree)(x,z,h));
for(const [x,z,r,t] of [[21.7,-8.7,.3,.14],[18.7,-6.4,-.4,-.2],[34.9,-8.5,.2,.22],[31.3,-6.1,-.25,-.1],[23.4,-3.8,.6,.3],[36.4,-7.6,0,-.28]]){
  const g = box(.7,1,.18,M.stone,x,.48,z); g.rotation.y = r; g.rotation.z = t; if(t > .2) box(.5,.14,.16,M.stone,x,1.1,z).rotation.y = r; collide(x-.4,z-.22,x+.4,z+.22); }
// someone who did not get as far as the gate
{ const g = new THREE.Group(); g.position.set(25,0,-6.4); g.rotation.y = -.7; root.add(g);
  const sk = new THREE.Mesh(new THREE.SphereGeometry(.14,8,6), bone); sk.position.set(0,.86,.02); sk.scale.set(1,1.1,1.1); g.add(sk); box(.1,.06,.1,bone,0,.75,.1,g,false);
  box(.05,.5,.05,bone,0,.5,-.02,g,false).rotation.x = -.2; for(let k=0;k<4;k++){ const r = box(.34-.03*k,.035,.2,bone,0,.66-k*.08,.04,g,false); r.rotation.x = -.2; }
  box(.3,.06,.16,bone,0,.26,.02,g,false);
  for(const s of [-1,1]){ box(.05,.44,.05,bone,s*.2,.48,.08,g,false).rotation.z = s*.5; box(.05,.4,.05,bone,s*.34,.2,.22,g,false).rotation.x = 1.1;
    box(.06,.06,.5,bone,s*.1,.07,.3,g,false); box(.06,.06,.48,bone,s*.13,.07,.78,g,false).rotation.y = s*.2; } }
// crows
function crow(){ const g = new THREE.Group(); root.add(g); box(.34,.1,.12,M.dark,0,0,0,g,false); box(.12,.08,.08,M.dark,.2,.04,0,g,false); box(.14,.03,.12,M.dark,-.24,0,0,g,false);
  const w = [-1,1].map(s => { const p = new THREE.Group(); p.position.z = s*.05; g.add(p); box(.2,.02,.36,M.dark,0,0,s*.18,p,false); return p; }); return {g,w}; }
for(let i=0;i<9;i++){ const c = crow(); Object.assign(c, { cx:22+(i*5.3)%14, cz:-22+(i*7.1)%17, r:3+(i*2.7)%7, h:5.5+(i*1.9)%6, sp:(.5+(i%4)*.14)*(i%2?1:-1), ph:i*1.3 }); life.crows.push(c); }
for(const [x,y,z,ry] of [[26.2,2.52,-12,.6],[29.8,2.52,-12,2.4],[21.7,1.08,-8.7,1],[24.4,4.5,-6,-.5]]){ const c = crow(); c.g.position.set(x,y,z); c.g.rotation.y = ry; c.perch = true; c.ph = x; life.crows.push(c); }

