function lightPool(tex, x, z, w, d, rotZ, color){
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w,d), new THREE.MeshBasicMaterial({map:tex, transparent:true, opacity:.2, alphaTest:.1, blending:THREE.CustomBlending, blendSrc:THREE.SrcAlphaFactor, blendDst:THREE.OneFactor, blendSrcAlpha:THREE.ZeroFactor, blendDstAlpha:THREE.ZeroFactor, depthWrite:false}));
  m.rotation.x = -Math.PI/2; m.rotation.z = rotZ; m.position.set(x,.03,z); root.add(m);
  const l = new THREE.PointLight(color, 14, 0, 2); l.position.set(x,3.2,z); root.add(l);
}
function tileMat(a,b,rx,rz){ const cv = document.createElement('canvas'); cv.width = cv.height = 2; const g = cv.getContext('2d'); g.fillStyle = a; g.fillRect(0,0,2,2); g.fillStyle = b; g.fillRect(0,0,1,1); g.fillRect(1,1,1,1);
  const tx = new THREE.CanvasTexture(cv); tx.magFilter = THREE.NearestFilter; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(rx,rz); tx.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshLambertMaterial({map:tx}); }
function floor(mat, x, z, w, d){ const m = new THREE.Mesh(new THREE.PlaneGeometry(w,d), mat); m.rotation.x = -Math.PI/2; m.position.set(x,0,z); m.receiveShadow = true; root.add(m); }

