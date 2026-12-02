function glass(draw){
  const W = 256, H = 512, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  let s = 5; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
  const arch = () => { g.beginPath(); g.moveTo(4,H); g.lineTo(4,H*.3); g.quadraticCurveTo(10,H*.07,W/2,3); g.quadraticCurveTo(W-10,H*.07,W-4,H*.3); g.lineTo(W-4,H); g.closePath(); };
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = LEAD; g.lineWidth = 3;
  const T = {
    g, rnd, W, H,
    mosaic(cols, y0=0, y1=H){ for(let y=y0;y<y1;y+=30) for(let x=-10;x<W;x+=30){ g.fillStyle = cols[Math.floor(rnd()*cols.length)];
      g.beginPath(); g.moveTo(x+rnd()*6,y+rnd()*6); g.lineTo(x+30+rnd()*6,y+rnd()*6); g.lineTo(x+30+rnd()*6,y+30+rnd()*6); g.lineTo(x+rnd()*6,y+30+rnd()*6); g.closePath(); g.fill(); g.lineWidth = 2; g.stroke(); } g.lineWidth = 3; },
    poly(pts, fill){ g.beginPath(); pts.forEach((p,i) => i ? g.lineTo(p[0],p[1]) : g.moveTo(p[0],p[1])); g.closePath(); g.fillStyle = fill; g.fill(); g.stroke(); },
    ell(x,y,rx,ry,fill,rot=0){ g.beginPath(); g.ellipse(x,y,rx,ry,rot,0,7); g.fillStyle = fill; g.fill(); g.stroke(); },
    line(pts, col, w=5){ g.beginPath(); pts.forEach((p,i) => i ? g.lineTo(p[0],p[1]) : g.moveTo(p[0],p[1])); g.strokeStyle = LEAD; g.lineWidth = w+4; g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.strokeStyle = LEAD; g.lineWidth = 3; },
    at(x,y,sc,fn,flip){ g.save(); g.translate(x,y); g.scale(flip?-sc:sc,sc); fn(); g.restore(); },
    horse(col){ T.poly([[-28,4],[-52,24],[-46,29],[-20,13]],col); T.poly([[-18,8],[-30,34],[-24,37],[-8,13]],col); T.poly([[20,8],[48,16],[47,23],[18,15]],col); T.poly([[10,10],[30,32],[24,36],[4,15]],col);
      T.poly([[-30,-8],[-56,-18],[-52,2]],col); T.ell(0,0,34,15,col); T.poly([[18,-6],[38,-36],[52,-28],[34,6]],col); T.poly([[36,-38],[62,-30],[63,-21],[45,-20]],col); },
    man(robe, skin='#f0c9a0'){ T.poly([[-9,0],[9,0],[13,30],[-13,30]],robe); T.ell(0,-9,8,9,skin); },
    nude(skin, hair){ T.poly([[-9,0],[9,0],[7,34],[-7,34]],skin); T.poly([[-7,34],[-1,34],[-2,74],[-8,74]],skin); T.poly([[1,34],[7,34],[8,74],[2,74]],skin); if(hair) T.ell(0,-6,11,17,hair); T.ell(0,-10,8,9,skin); }
  };
  g.save(); arch(); g.clip(); draw(T); 
  g.strokeStyle = LEAD; g.lineWidth = 2; for(let y=96;y<H;y+=104){ g.beginPath(); g.moveTo(0,y); g.lineTo(W,y); g.stroke(); }
  g.restore(); g.lineWidth = 9; g.strokeStyle = LEAD; arch(); g.stroke();
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}
const GLASS = {
  horsemen: glass(T => { T.mosaic(['#1c3f8f','#274fb0','#3a2a86','#16306e']);
    T.poly([[0,512],[0,440],[90,470],[256,430],[256,512]],'#b3541c');
    T.poly([[0,470],[46,430],[74,452],[60,512],[0,512]],'#7a1810'); T.ell(40,468,9,10,'#f0c9a0'); T.poly([[30,456],[40,442],[50,456]],'#e8c23a');   // the hell-mouth takes a bishop
    T.at(128,64,1,() => { T.poly([[-12,6],[-60,-22],[-40,24]],'#f1ead2'); T.poly([[12,6],[60,-22],[40,24]],'#f1ead2'); T.man('#e8c23a'); });
    const cols = ['#f1ead2','#c8281c','#6a6488','#b9d28a'], pos = [[70,170,.95],[104,236,1.05],[140,306,1.15],[150,392,1.25]];
    pos.forEach((p,i) => T.at(p[0],p[1],p[2],() => { T.horse(cols[i]); T.at(-2,-36,1,() => T.man(['#274fb0','#e8c23a','#f1ead2','#8a8f6a'][i], i===3 ? '#d9d6c4' : '#f0c9a0'));
      if(i===0){ T.g.beginPath(); T.g.arc(16,-34,17,-1.2,1.2); T.g.lineWidth = 4; T.g.stroke(); T.g.lineWidth = 3; }
      if(i===1) T.line([[8,-28],[30,-70]],'#f1ead2',4);
      if(i===2){ T.line([[8,-30],[26,-52]],'#e8c23a',3); T.line([[14,-52],[38,-52]],'#e8c23a',3); T.ell(14,-44,5,3,'#e8c23a'); T.ell(38,-44,5,3,'#e8c23a'); }
      if(i===3){ T.line([[6,-24],[40,-50]],'#d9d6c4',3); T.line([[34,-56],[46,-44]],'#d9d6c4',3); } })); }),
  adam: glass(T => { T.mosaic(['#1f6a34','#2f8a44','#1a5230','#3b9a52'],0,400); T.mosaic(['#6a4a22','#7d5a2a','#57401e'],400,512);
    T.poly([[116,470],[122,150],[138,150],[146,470]],'#6b4423');
    [[90,120,44],[150,104,50],[128,160,40],[186,150,36],[64,160,34]].forEach(c => T.ell(c[0],c[1],c[2],c[2]*.8,'#14502a'));
    [[84,128],[150,96],[178,150],[112,166]].forEach(a => T.ell(a[0],a[1],8,8,'#c8281c'));
    T.line([[150,300],[118,270],[146,240],[122,214],[150,196],[168,204]],'#c9c23a',7); T.ell(172,204,9,6,'#c9c23a');
    T.at(66,300,1.5,() => T.nude('#f0c9a0')); T.at(196,300,1.5,() => T.nude('#f6d6b4','#d9a730'));
    T.line([[80,318],[108,300]],'#f0c9a0',6); T.line([[182,318],[166,222]],'#f6d6b4',6); T.ell(166,216,8,8,'#c8281c');
    T.ell(60,462,22,13,'#e9e2cc'); T.ell(78,448,7,6,'#e9e2cc'); T.poly([[76,444],[74,424],[80,442]],'#e9e2cc'); T.poly([[82,444],[86,426],[86,444]],'#e9e2cc');   // the hare
    T.ell(190,466,26,12,'#8a8a8a'); T.ell(214,456,8,7,'#8a8a8a'); T.poly([[210,450],[212,442],[216,450]],'#8a8a8a'); }),                                              // the cat
  michael: glass(T => { T.mosaic(['#a01c14','#c23a1a','#7d140f','#d0621e'],0,330); T.mosaic(['#27323f','#1e2732','#3a4654'],330,512);
    T.ell(128,96,30,30,'#e8c23a');
    T.poly([[112,130],[20,60],[44,190],[100,180]],'#f1ead2'); T.poly([[144,130],[236,60],[212,190],[156,180]],'#f1ead2');
    T.poly([[106,118],[150,118],[166,250],[92,250]],'#274fb0'); T.ell(128,100,15,17,'#f0c9a0'); T.poly([[92,250],[166,250],[176,290],[84,290]],'#b9bdc4');
    T.line([[176,70],[112,410]],'#e8c23a',5); T.line([[150,150],[168,120]],'#274fb0',7);
    T.poly([[40,380],[10,330],[70,350],[96,372]],'#1f5a2a'); T.poly([[210,372],[250,324],[196,348],[170,370]],'#1f5a2a');
    T.ell(128,430,70,36,'#2f8a44'); T.poly([[78,420],[40,410],[20,440],[60,452]],'#2f8a44'); T.poly([[20,440],[4,430],[10,452]],'#c8281c');
    T.line([[190,440],[226,470],[196,494],[160,484]],'#2f8a44',9); T.ell(40,422,4,4,'#e8c23a'); }),
  eustace: glass(T => { T.mosaic(['#2a58b8','#3a6ed0','#234a9a'],0,220); T.mosaic(['#2f7d3a','#3f9a48','#266a30','#4a8a3a'],220,512);
    T.poly([[10,220],[30,110],[90,90],[120,220]],'#6f7a52'); T.poly([[40,112],[40,60],[58,60],[58,104]],'#b9bdc4'); T.poly([[64,96],[64,40],[84,40],[84,92]],'#b9bdc4'); T.poly([[36,60],[49,36],[62,60]],'#c8281c'); T.poly([[60,40],[74,14],[88,40]],'#c8281c');
    T.at(184,250,.9,() => T.horse('#b5803a'), true);
    T.line([[150,214],[136,176]],'#b5803a',3); T.line([[142,196],[128,184]],'#b5803a',3); T.line([[156,214],[170,176]],'#b5803a',3); T.line([[164,194],[178,184]],'#b5803a',3);
    T.line([[153,206],[153,170]],'#e8c23a',4); T.line([[143,182],[163,182]],'#e8c23a',4);
    T.at(150,360,1.25,() => T.horse('#f1ead2'));
    T.at(58,356,1.5,() => { T.poly([[-9,30],[14,30],[20,44],[-9,44]],'#c8281c'); T.man('#8a2a1e'); }); T.line([[70,372],[92,350]],'#8a2a1e',6);
    [[60,470],[120,480],[190,468]].forEach(d => { T.ell(d[0],d[1],20,8,'#d9d2bc'); T.ell(d[0]+22,d[1]-7,7,5,'#d9d2bc'); }); }),
  quarry: glass(T => { const g = T.g; g.fillStyle = '#c9c58a'; g.fillRect(0,0,256,512); g.lineWidth = 2;
    for(let i=-520;i<520;i+=34){ g.beginPath(); g.moveTo(i,0); g.lineTo(i+512,512); g.stroke(); g.beginPath(); g.moveTo(i+512,0); g.lineTo(i,512); g.stroke(); }
    g.lineWidth = 3; T.ell(128,250,56,56,'#e8c23a'); T.poly([[128,206],[150,240],[176,232],[152,262],[160,294],[128,276],[96,294],[104,262],[80,232],[106,240]],'#1a1512'); })
};
function windowPane(tex, x, y, z, w, h, rotY, hidden){
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map:tex, transparent:true, alphaTest:.5, blending:THREE.CustomBlending, blendSrc:THREE.SrcAlphaFactor, blendDst:THREE.OneMinusSrcAlphaFactor, blendSrcAlpha:THREE.ZeroFactor, blendDstAlpha:THREE.ZeroFactor}));
  m.position.set(x,y,z); m.rotation.y = rotY; root.add(m); if(hidden) places.cathedral.hide.push(m); return m;
}
