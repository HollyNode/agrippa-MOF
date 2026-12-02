// sky
(function sky(){
  const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const g = cv.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0,0,2048,1024);
  let s = 3; const rnd = () => (s = (s*16807)%2147483647)/2147483647;
  g.fillStyle = '#fff'; for(let i=0;i<520;i++){ const r = rnd()<.1 ? 1.5 : .8; g.beginPath(); g.arc(rnd()*2048, rnd()*500, r, 0, 7); g.fill(); }
  g.beginPath(); g.arc(500,240,34,0,7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(515,230,31,0,7); g.fill();
  const tx = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.SphereGeometry(230,32,16), new THREE.MeshBasicMaterial({map:tx, side:THREE.BackSide, fog:false}));
  root.add(m);
  // the sky is drawn, not skinned: every star in the supplied chart for 10 September 1507 becomes a point of light on the dome,
  // and the Milky Way is laid in as soft glows sampled from the same chart. No seam, no stretching, sharp at any angle.
  if(window.SKY_1507 && SKY_1507.stars){
    m.material.map = null; m.material.color.setHex(0x010207); m.material.needsUpdate = true;
    const R = 224, P = [], C = [], S = [], put = (az,alt,ang,r,g,b,k) => { const ca = Math.cos(alt); P.push(Math.sin(az)*ca*R, Math.sin(alt)*R, -Math.cos(az)*ca*R); C.push(r*k/255,g*k/255,b*k/255); S.push(ang); };
    for(const q of SKY_1507.glow) put(q[0],q[1],-.15,q[3],q[4],q[5],q[2]*.36);
    for(const q of SKY_1507.stars){ const mag = q[2]; put(q[0],q[1],.0055+Math.min(.026,mag*.0006),q[3],q[4],q[5],Math.min(1,.5+mag*.035)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P,3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C,3)); g.setAttribute('ang', new THREE.Float32BufferAttribute(S,1));
    skyMat = new THREE.ShaderMaterial({ uniforms:{ k:{value:600}, time:{value:0} }, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
      vertexShader:`attribute float ang; attribute vec3 color; uniform float k, time; varying vec3 vC; varying float vSoft;
        void main(){ vSoft = step(ang, 0.); float tw = 1. + (1.-vSoft)*.16*sin(time*(1.7+fract(position.x*.37)*2.3) + position.z);
          vC = color*tw; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize = max(1.5, abs(ang)*k); }`,
      fragmentShader:`precision highp float; varying vec3 vC; varying float vSoft;
        void main(){ float d = length(gl_PointCoord-.5)*2.; float a = mix(smoothstep(1.,.0,d)*smoothstep(1.,.25,d) + .9*smoothstep(.45,.0,d), pow(max(0.,1.-d),1.6), vSoft); gl_FragColor = vec4(vC*a, 1.); }` });
    const pts = new THREE.Points(g, skyMat); pts.frustumCulled = false; pts.userData.noHatch = true; root.add(pts); skyPts = pts;
  }
})();

// light: moon + faint sky fill
const moon = new THREE.DirectionalLight(0xaec2de, .5); moon.position.set(-34,52,26); moon.castShadow = true;
moon.shadow.mapSize.set(2048,2048); Object.assign(moon.shadow.camera,{left:-95,right:95,top:95,bottom:-95,near:1,far:240}); moon.shadow.bias = -.0006;
root.add(moon); root.add(new THREE.HemisphereLight(0x6a7c9a, 0x221a14, .2));

/* ---------- figures ---------- */
function robed({robe=M.monk, head=M.skin, hat=null, hatR=.3, tall=1}={}){
  const g = new THREE.Group();
  cyl(.2,.46,1.45,robe,0,.73,0,g,9); cyl(.24,.2,.3,robe,0,1.5,0,g,9);
  const h = new THREE.Mesh(new THREE.SphereGeometry(.19,10,8), head); h.position.y = 1.78; h.castShadow = true; g.add(h);
  if(hat) cyl(hatR,hatR,.09,hat,0,1.95,0,g,12);
  g.scale.setScalar(tall); root.add(g); return g;
}
