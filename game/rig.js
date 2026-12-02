// skinned figures from a packed rig file: mesh, bone tree, and poses set as turns about the figure's own axes at rest
function rigModel(R, o = {}){
  const bytes = b => { const s = atob(b), a = new Uint8Array(s.length); for(let i=0;i<s.length;i++) a[i] = s.charCodeAt(i); return a; };
  const q = new Int16Array(bytes(R.pos).buffer), pos = new Float32Array(q.length); for(let i=0;i<q.length;i++) pos[i] = q[i]*R.scale;
  const u = new Uint16Array(bytes(R.uv).buffer), uv = new Float32Array(u.length); for(let i=0;i<u.length;i++) uv[i] = u[i]/65535;
  const geo = new THREE.BufferGeometry(), nv = pos.length/3, ib = bytes(R.idx);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(bytes(R.ji)), 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(bytes(R.jw), 4, true));
  geo.setAttribute('aOrg', new THREE.BufferAttribute(new Float32Array(nv).fill(1), 1));
  geo.setIndex(new THREE.BufferAttribute(nv > 65535 ? new Uint32Array(ib.buffer) : new Uint16Array(ib.buffer), 1)); geo.computeVertexNormals();
  const bones = R.bones.map(b => { const bn = new THREE.Bone(); bn.position.set(b[1],b[2],b[3]); bn.quaternion.set(b[4],b[5],b[6],b[7]); return bn; }), root = new THREE.Group();
  R.bones.forEach((b, i) => (b[0] < 0 ? root : bones[b[0]]).add(bones[i]));
  const tex = new THREE.TextureLoader().load(R.tex); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mesh = new THREE.SkinnedMesh(geo, new THREE.MeshLambertMaterial({ map:tex, color:o.color ?? 0xffffff, emissive:o.emissive ?? 0, side:THREE.DoubleSide }));
  root.add(mesh); root.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(bones, R.ibm.map(m => new THREE.Matrix4().fromArray(m))), new THREE.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = true;
  root.updateMatrixWorld(true);
  const rest = bones.map(b => b.quaternion.clone()), restP = bones.map(b => b.position.clone()), pw = bones.map(b => b.parent.isBone ? b.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion()), pwi = pw.map(q => q.clone().invert());
  const E = new THREE.Euler(), Q = new THREE.Quaternion(), cur = bones.map(() => new THREE.Quaternion());
  // pose: { boneIndex:[x,y,z] } in radians about the figure's axes (x right-hand pitch, y turn, z roll); k eases toward it
  const pose = (P, k = 1) => { for(let i=0;i<bones.length;i++){ const a = P[i]; if(a) Q.setFromEuler(E.set(a[0],a[1],a[2],'YXZ')); else Q.identity(); cur[i].slerp(Q, k); bones[i].quaternion.copy(pwi[i]).multiply(cur[i]).multiply(pw[i]).multiply(rest[i]); } };
  return { root, mesh, bones, pose, restP };
}
