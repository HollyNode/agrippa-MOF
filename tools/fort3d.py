"""The Black Fort as a far model for Level 2's quarry: every mesh of the GLB, grouped by material, with its textures beside it.
   python tools/fort3d.py "docs/Visual/Level-1/Level-2/Agrippa-Black-Fort-LOD.glb" game/blackfort
   Writes game/blackfort.js (window.MODEL_BLACKFORT) and game/blackfort-<n>.jpg, one per material.
   Each corner is 18 bytes: position (3 x uint16 across the bounds), normal (3 x int8), a pad byte, uv (2 x uint16 across the uv range), colour (3 x uint8), a pad byte."""
import sys, json, struct, base64
import numpy as np
src, out = sys.argv[1], sys.argv[2]
f = open(src, 'rb'); f.read(12); clen, _ = struct.unpack('<I4s', f.read(8)); js = json.loads(f.read(clen)); blen, _ = struct.unpack('<I4s', f.read(8)); buf = f.read(blen)
CT = {5120:np.int8, 5121:np.uint8, 5122:np.int16, 5123:np.uint16, 5125:np.uint32, 5126:np.float32}; NC = {'SCALAR':1, 'VEC2':2, 'VEC3':3, 'VEC4':4}
def acc(i):
    a = js['accessors'][i]; bv = js['bufferViews'][a['bufferView']]; off = bv.get('byteOffset', 0) + a.get('byteOffset', 0); n = NC[a['type']]; dt = np.dtype(CT[a['componentType']]); st = bv.get('byteStride', 0)
    if st and st != dt.itemsize*n: v = np.frombuffer(buf, np.uint8, st*a['count'], off).reshape(a['count'], st)[:, :dt.itemsize*n].copy().view(dt).reshape(a['count'], n)
    else: v = np.frombuffer(buf, dt, a['count']*n, off).reshape(a['count'], n)
    v = v.astype(np.float64)
    if a.get('normalized') and dt.kind in 'ui': v /= np.iinfo(dt).max
    return v
by = {}
for m in js['meshes']:
    for p in m['primitives']:
        A = p['attributes']; I = acc(p['indices']).astype(np.int64).reshape(-1)
        col = acc(A['COLOR_0'])[:, :3] if 'COLOR_0' in A else np.ones((js['accessors'][A['POSITION']]['count'], 3))
        by.setdefault(p['material'], []).append(np.hstack([acc(A['POSITION']), acc(A['NORMAL']), acc(A['TEXCOORD_0']), col])[I])
mats = sorted(by); V = np.vstack([np.vstack(by[k]) for k in mats]); groups = []; s = 0
for k in mats: n = sum(len(a) for a in by[k]); groups.append({'tex':js['textures'][js['materials'][k]['pbrMetallicRoughness']['baseColorTexture']['index']]['source'], 'start':s, 'count':n, 'name':js['materials'][k]['name']}); s += n
mn, mx = V[:, :3].min(0), V[:, :3].max(0); u0, u1 = V[:, 6:8].min(0), V[:, 6:8].max(0); print('corners', len(V), 'bounds', mn, mx, 'uv', u0, u1, 'colour', V[:, 8:].min(), V[:, 8:].max())
rec = np.zeros(len(V), dtype=[('p', '<u2', 3), ('n', 'i1', 3), ('_', 'u1'), ('u', '<u2', 2), ('c', 'u1', 3), ('__', 'u1')])
rec['p'] = np.round((V[:, :3] - mn)/(mx - mn)*65535); rec['n'] = np.round(V[:, 3:6]*127); rec['u'] = np.round((V[:, 6:8] - u0)/(u1 - u0)*65535); rec['c'] = np.round(np.clip(V[:, 8:11], 0, 1)*255)
for g in groups:
    im = js['images'][g['tex']]; bv = js['bufferViews'][im['bufferView']]; name = f"{out}-{g['tex']}.jpg"; open(name, 'wb').write(buf[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']]); g['tex'] = name.split('/')[-1]
open(out + '.js', 'w').write('window.MODEL_BLACKFORT=' + json.dumps({'n':len(V), 'min':mn.tolist(), 'max':mx.tolist(), 'uv0':u0.tolist(), 'uv1':u1.tolist(), 'groups':groups, 'b64':base64.b64encode(rec.tobytes()).decode()}) + ';')
print(groups)
