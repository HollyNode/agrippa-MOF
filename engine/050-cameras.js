const isoCam = new THREE.OrthographicCamera(-10,10,10,-10,1,220);
const fpCam = new THREE.PerspectiveCamera(72, 1, .08, 260);
fpCam.rotation.order = 'YXZ';
scene.add(fpCam);
let view = 'iso', isoZoom = 12.5, pitch = 0;
const ISO_SE = [1, 1];   // the overhead camera looks from the south-east (+x, +z) unless a place says otherwise (place.isoSide: Level 2's spaces turned to the real map)

function resize(){
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  const pw = Math.floor(w*DPR), ph = Math.floor(h*DPR);
  if(rt) { rt.depthTexture.dispose(); rt.dispose(); }
  rt = new THREE.WebGLRenderTarget(pw, ph, {depthTexture:new THREE.DepthTexture(pw, ph)});
  if(rtH) rtH.dispose(); rtH = new THREE.WebGLRenderTarget(pw, ph); postMat.uniforms.tHatch.value = rtH.texture;
  postMat.uniforms.tColor.value = rt.texture;
  postMat.uniforms.tDepth.value = rt.depthTexture;
  postMat.uniforms.res.value.set(pw, ph);
  fpCam.aspect = w/h; fpCam.updateProjectionMatrix();
  setIso();
}
function setIso(){
  const a = window.innerWidth/window.innerHeight;
  isoCam.top = isoZoom; isoCam.bottom = -isoZoom; isoCam.left = -isoZoom*a; isoCam.right = isoZoom*a;
  isoCam.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

/* ---------- materials ---------- */
