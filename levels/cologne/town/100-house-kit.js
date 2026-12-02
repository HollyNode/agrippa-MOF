const winMat = glow(0xe9a544);
function house(x,z,w,d,h,lit){
  box(w,h,d,M.plaster,x,h/2,z);
  prism(d+1,3.2,w+1,M.roof,x,h,z,true);
  // timber framing on the east face
  for(let i=-1;i<=1;i++) box(.12,h,.18,M.dark,x+w/2+.03,h/2,z+i*(d/2-.15),scene,false);
  box(.12,.2,d,M.dark,x+w/2+.03,h*.55,z,scene,false);
  box(.14,2.1,1.1,M.wood,x+w/2+.04,1.05,z-d*.2,scene,false);
  if(lit) box(.1,1,.8,winMat,x+w/2+.06,h*.75,z+d*.2,scene,false);
  collide(x-w/2,z-d/2,x+w/2,z+d/2);
}
