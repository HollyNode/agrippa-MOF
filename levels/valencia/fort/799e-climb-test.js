/* ================= A test place for ladders and ledges (brief L2-02, stage Q-A) =================
   One ladder up one ledge, to try the engine's ladders (engine/255-climb.js) before the Needle uses them. Built only in a development build playing Level 2:
   ?level=valencia&at=climb. It is not part of the act and no door leads to it.
   The ledge is a block 4 by 4 and 3 high, shaped by the height map, with no collider: from the floor its edge is a wall, from the top a drop he will not take.
   On it a crate whose collider has a top, so it would not stop a man below its top's height; and a step of .3 at its east side, which he walks up as before. */
const VTX = 22500;
if(DEV && LEVEL.key === 'valencia'){
  mkPlace('climbTest', { bounds:[VTX-9, VTX+9, -9, 9], zoom:13, label:'A ladder (test)', title:'A ladder', sub:'test place', music:'file', follow:true });
  build(places.climbTest, pl => { const X = VTX, stone = L(0x9a8f78), stoneD = L(0x80765f), earth = L(0x6a5c48), wood = M.wood;
    root.add(new THREE.HemisphereLight(0xb8c4d4, 0x4a3a2a, 1.6));
    const sun = new THREE.DirectionalLight(0xffe2c0, 2.2); sun.position.set(X+20, 30, 14); sun.target.position.set(X, 0, 0); root.add(sun, sun.target);
    floor(earth, X, 0, 18, 18);
    // the ledge: x X-2..X+2, z -6..-2, 3 high; the ladder on its south face, climbed facing north
    box(4, 3, 4, stone, X, 1.5, -4);
    box(.9, .3, 1.2, stoneD, X+2.45, .15, -4);                                  // a step he can walk up
    box(.8, .8, .8, wood, X-1.1, 3.4, -5.1); collide(X-1.5, -5.5, X-.7, -4.7, 3.8);  // a crate on the ledge
    pl.heightAt = heightField([[X-2, -6, X+2, -2, 3], [X+2, -4.6, X+2.9, -3.4, .3]]);
    FORT.climbTest = ladder('climbTest', new THREE.Vector3(X+.6, 0, -1.93), new THREE.Vector3(X+.6, 3, -1.98), Math.PI);
    // the walls of the space, so the overhead view has an edge
    for(const [x0, z0, x1, z1] of [[-9, -9.4, 9, -9], [-9.4, -9, -9, 9]]) { box(x1-x0, 2, z1-z0, stoneD, X+(x0+x1)/2, 1, (z0+z1)/2); }
  });
  FORT.tests = { climb:{ place:'climbTest', x:VTX+.6, z:1.5, yaw:Math.PI, quest:'Test place: one ladder and one ledge.' } };
}
