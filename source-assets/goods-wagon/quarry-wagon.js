    // Ruprecht's wagon on the east side: Matt's goods wagon (game/goodswagon.js), unhitched, its pole taken off, its right side toward the fire; and the armourer's bench beside it
    { const wx = X+15.6, wz = 2, wg = goodsWagon(false, ['pole','draw_bar']); wg.position.set(wx,0,wz); wg.rotation.y = -Math.PI/2; root.add(wg);
      slab(wx-1.85,wz-.7,wx-1.25,wz+.7,.6,.68,C.wood); for(const dx of [-1.78,-1.32]) for(const dz of [-.6,.6]) box(.08,.6,.08,C.wood,wx+dx,.3,wz+dz,root,false); box(.5,.5,.7,C.wood,wx-1.7,.25,wz+1.4); box(1.2,.05,.4,C.iron,wx-1.55,.72,wz-.2,root,false);
      collide(wx-1.1,wz-1.75,wx+1.1,wz+2.1); collide(wx-1.85,wz-.7,wx-1.1,wz+.7); Q.wagon = V(wx-2.3, 0, wz); }
