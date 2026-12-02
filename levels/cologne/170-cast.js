// Sergeant Götz
const sergeant = robed({robe:M.red, hat:M.dark, hatR:.46, tall:1.08}); sergeant.position.set(-17.5,0,23); sergeant.rotation.y = 1.2;
box(.07,3,.07,M.wood,.5,1.5,.1,sergeant); box(.5,.5,.04,M.iron,.5,2.8,.1,sergeant).rotation.z = .78;
// Abbot Trithemius
const abbot = robed({robe:M.monk, tall:1.02}); abbot.position.set(-31,0,-12); abbot.rotation.y = Math.PI/2;
const cowl = new THREE.Mesh(new THREE.SphereGeometry(.26,10,8,0,6.283,0,1.9), M.monk); cowl.position.set(0,1.8,-.05); abbot.add(cowl);
box(.07,2.1,.07,M.wood,.45,1.05,.15,abbot);
// Margarethe
const marg = robed({robe:M.linen, tall:.97}); marg.position.set(28,.35,-26.85);
const hair = new THREE.Mesh(new THREE.SphereGeometry(.22,10,8,0,6.283,0,2.2), M.wood); hair.position.set(0,1.8,-.06); marg.add(hair);
box(.6,.06,.5,M.iron,0,1.15,-.1,marg,false);

