/* ================= models in named parts (made by tools/glb2js.py in its parts mode) drawn as one mesh; and the goods wagon ================= */
const bytesOf = b => { const t = atob(b), a = new Uint8Array(t.length); for(let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a; };
// one geometry from the chosen parts of a model, each where the model has it. The colours are linear in the file and stay so
const partsG = (MB, names) => { const use = []; let nv = 0, ni = 0; const one = new THREE.Vector3(1,1,1);
  for(const n of names){ const p = MB.parts[n], M = new THREE.Matrix4().compose(new THREE.Vector3(...p.at), p.rot ? new THREE.Quaternion(...p.rot) : new THREE.Quaternion(), one);
    for(const gr of MB.meshes[p.mesh]){ const q = new Int16Array(bytesOf(gr.pos).buffer), o = { M, q, nr:new Int8Array(bytesOf(gr.nor).buffer), c:bytesOf(gr.col), ix:new Uint16Array(bytesOf(gr.idx).buffer) }; use.push(o); nv += q.length/3; ni += o.ix.length; } }
  const pos = new Float32Array(nv*3), nor = new Float32Array(nv*3), col = new Float32Array(nv*3), idx = new Uint32Array(ni), v = new THREE.Vector3(), N = new THREE.Matrix3(); let o = 0, io = 0;
  for(const u of use){ const n = u.q.length/3; N.setFromMatrix4(u.M); for(let i = 0; i < n; i++){ v.set(u.q[i*3],u.q[i*3+1],u.q[i*3+2]).multiplyScalar(MB.scale).applyMatrix4(u.M).toArray(pos,(o+i)*3); v.set(u.nr[i*3],u.nr[i*3+1],u.nr[i*3+2]).applyMatrix3(N).normalize().toArray(nor,(o+i)*3); }
    for(let i = 0; i < u.c.length; i++) col[o*3+i] = u.c[i]/255; for(let i = 0; i < u.ix.length; i++) idx[io+i] = u.ix[i] + o; o += n; io += u.ix.length; }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(pos,3)); G.setAttribute('normal', new THREE.BufferAttribute(nor,3)); G.setAttribute('color', new THREE.BufferAttribute(col,3)); G.setIndex(new THREE.BufferAttribute(idx,1)); return G; };
// Matt's goods wagon, front +x, standing on y 0, its middle at x 0. light: the version with fewer facets and shafts for one horse. leave: parts not wanted. Wagons of one kind share their geometry
const goodsKept = {};
const goodsWagon = (light, leave = []) => { const MB = light ? window.MODEL_GOODSWAGON_LIGHT : window.MODEL_GOODSWAGON, k = light + leave.join(), g = new THREE.Group();
  const K = goodsKept[k] = goodsKept[k] || { body:partsG(MB, MB.scenes.goods_wagon.filter(n => n !== 'lantern_glass' && !leave.includes(n))), glass:partsG(MB, ['lantern_glass']), mat:new THREE.MeshLambertMaterial({vertexColors:true, color:0xe6ece6}) };
  const m = new THREE.Mesh(K.body, K.mat); m.castShadow = true; g.add(m); g.add(new THREE.Mesh(K.glass, glow(0xf0b050))); return g; };
