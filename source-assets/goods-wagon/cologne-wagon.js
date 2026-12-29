  if(window.MODEL_GOODSWAGON_LIGHT){ const w = goodsWagon(true); w.position.x = .45; g.add(w);
    for(const o of [-.1,1.4]) collide(x+c*o-1.25,z-s*o-1.25,x+c*o+1.25,z-s*o+1.25); horse(x+c*4.05,z-s*4.05,ry,coat,true); return g; }
