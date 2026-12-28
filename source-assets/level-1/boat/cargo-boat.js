  // ---- the two boats by the ferry jetty: Matt's cargo boat in named parts (game/boatparts.js, made by tools/glb2js.py in its parts mode from source-assets/level-1/boat/).
  //      Drawn as one mesh of the chosen parts, and the lantern's glass. The model's origin is on the keel under the middle of the hull, front +x; she is set so that her deck (.9 m above the keel) stays clear of the water you see, the dark plane at y -.05, when she rocks
  const bytesOf = b => { const t = atob(b), a = new Uint8Array(t.length); for(let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a; };
  const partsG = (MB, names) => { const use = []; let nv = 0, ni = 0; const one = new THREE.Vector3(1,1,1);
    for(const n of names){ const p = MB.parts[n], M = new THREE.Matrix4().compose(new THREE.Vector3(...p.at), p.rot ? new THREE.Quaternion(...p.rot) : new THREE.Quaternion(), one);
      for(const gr of MB.meshes[p.mesh]){ const q = new Int16Array(bytesOf(gr.pos).buffer), o = { M, q, nr:new Int8Array(bytesOf(gr.nor).buffer), c:bytesOf(gr.col), ix:new Uint16Array(bytesOf(gr.idx).buffer) }; use.push(o); nv += q.length/3; ni += o.ix.length; } }
    const pos = new Float32Array(nv*3), nor = new Float32Array(nv*3), col = new Float32Array(nv*3), idx = new Uint32Array(ni), v = new THREE.Vector3(), N = new THREE.Matrix3(); let o = 0, io = 0;
    for(const u of use){ const n = u.q.length/3; N.setFromMatrix4(u.M); for(let i = 0; i < n; i++){ v.set(u.q[i*3],u.q[i*3+1],u.q[i*3+2]).multiplyScalar(MB.scale).applyMatrix4(u.M).toArray(pos,(o+i)*3); v.set(u.nr[i*3],u.nr[i*3+1],u.nr[i*3+2]).applyMatrix3(N).normalize().toArray(nor,(o+i)*3); }
      for(let i = 0; i < u.c.length; i++) col[o*3+i] = u.c[i]/255; for(let i = 0; i < u.ix.length; i++) idx[io+i] = u.ix[i] + o; o += n; io += u.ix.length; }   // the colours are linear in the file and stay so
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos,3)); G.setAttribute('normal', new THREE.BufferAttribute(nor,3)); G.setAttribute('color', new THREE.BufferAttribute(col,3)); G.setIndex(new THREE.BufferAttribute(idx,1)); return G; };
  const CARGO = ['barrel_large','barrel_mid','barrel_small','bale','cloth'], boatM = new THREE.MeshLambertMaterial({vertexColors:true});
  const cargoBoat = (x, z, ry, ph, working) => { const MB = window.MODEL_BOAT, all = MB.scenes.boat, g = new THREE.Group(); g.position.set(x,-.7,z); g.rotation.order = 'YXZ'; g.rotation.y = ry; root.add(g); river.boats.push({g, y:-.7, ph});
    g.add(new THREE.Mesh(partsG(MB, all.filter(n => working ? n !== 'lantern_glass' : !CARGO.includes(n) && n !== 'lantern_glass')), boatM)); g.add(new THREE.Mesh(partsG(MB, ['lantern_glass']), working ? glow(0xf0b050) : L(0x1c1a16))); return g; };
  cargoBoat(47.9,12,Math.PI/2,1,true); cargoBoat(48.2,33,-Math.PI/2 + .04,3.3,false);
  { const ll = new THREE.PointLight(0xffb060, 9, 0, 2); ll.position.set(47.45,2.6,16.3); root.add(ll); }   // the working boat's lantern
