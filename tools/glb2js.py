import sys, json, struct, base64, io
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
import fast_simplification as fs
# Two modes.
#   python tools/glb2js.py in.glb out.js <triangles> NAME [pca]   one mesh: the first in the file, simplified, recentred, rescaled, its picture baked into vertex colours
#   python tools/glb2js.py in.glb out.js parts NAME [leave,out]   a model in named parts: every node that carries a mesh is kept, under its own name, with its own pivot and place.
#                                                                 Nothing is simplified, recentred or rescaled; see parts() below for what is written
PARTS = sys.argv[3] == 'parts'
src, out, target = sys.argv[1], sys.argv[2], 0 if PARTS else int(sys.argv[3]); NAME = sys.argv[4] if len(sys.argv)>4 else 'STATUE_CHRISTOPHER'; PCA = len(sys.argv)>5
f=open(src,'rb'); f.read(12); clen,_=struct.unpack('<I4s',f.read(8)); js=json.loads(f.read(clen)); blen,_=struct.unpack('<I4s',f.read(8)); buf=f.read(blen)
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=js['accessors'][i]; bv=js['bufferViews'][a['bufferView']]; off=bv.get('byteOffset',0)+a.get('byteOffset',0); n=NC[a['type']]; dt=np.dtype(CT[a['componentType']])
    stride=bv.get('byteStride',0)
    if stride and stride!=dt.itemsize*n:
        raw=np.frombuffer(buf,dtype=np.uint8,count=stride*a['count'],offset=off).reshape(a['count'],stride)[:,:dt.itemsize*n].copy(); return raw.view(dt).reshape(a['count'],n)
    return np.frombuffer(buf,dtype=dt,count=a['count']*n,offset=off).reshape(a['count'],n)
def parts():
    """window.NAME = { scale, scenes, parts, meshes }
       scenes   { sceneName: [part names] }, every scene in the file, in the file's order
       parts    { name: { mesh, at:[x,y,z], rot:[x,y,z,w] (only when turned) } }: the node's place under its scene's root, in the model's own units. `at` is the pivot
       meshes   [ [ group, ... ] ], shared where the file shares them (the four wheels are one mesh). A group is one primitive:
                { pos: int16 x3 (times scale, about the pivot), nor: int8 x3 (over 127), idx: uint16, and either col: uint8 x3, the file's COLOR_0 as it stands (linear), or
                  uv: uint16 x2 (over 65535, v turned over so a picture loaded the ordinary way sits right) with tex: the picture's name in the file }
       One scale for every mesh, so the pieces fit together as drawn."""
    def mat(n):
        m=np.eye(4)
        if 'matrix' in n: return np.array(n['matrix'],dtype=np.float64).reshape(4,4).T
        if 'rotation' in n:
            x,y,z,w=n['rotation']; m[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
        if 'scale' in n: m[:3,:3]=m[:3,:3]*np.array(n['scale'],dtype=np.float64)
        if 'translation' in n: m[:3,3]=n['translation']
        return m
    def quat(R):
        w=np.sqrt(max(0,1+R[0,0]+R[1,1]+R[2,2]))/2; x=np.sqrt(max(0,1+R[0,0]-R[1,1]-R[2,2]))/2; y=np.sqrt(max(0,1-R[0,0]+R[1,1]-R[2,2]))/2; z=np.sqrt(max(0,1-R[0,0]-R[1,1]+R[2,2]))/2
        x=np.copysign(x,R[2,1]-R[1,2]) if w>1e-9 else x; y=np.copysign(y,R[0,2]-R[2,0]) if w>1e-9 else y; z=np.copysign(z,R[1,0]-R[0,1]) if w>1e-9 else z
        if w<=1e-9:                                   # a half turn: take the signs from the off-diagonal terms
            if x>=y and x>=z: y=np.copysign(y,R[0,1]); z=np.copysign(z,R[0,2])
            elif y>=z: x=np.copysign(x,R[0,1]); z=np.copysign(z,R[1,2])
            else: x=np.copysign(x,R[0,2]); y=np.copysign(y,R[1,2])
        return [round(float(v),6)+0 for v in (x,y,z,w)]
    P={}; S={}; used=[]; LEAVE=set(sys.argv[5].split(',')) if len(sys.argv)>5 else set()   # names to leave out, with commas between
    def walk(i,M,scene,top):
        n=js['nodes'][i]; M=M if top else M@mat(n)      # the scene's own root is the frame the places are given in
        if 'mesh' in n and n['name'] not in LEAVE:
            name=n['name']; assert name not in P, 'two parts are called '+name
            R=M[:3,:3]; assert np.allclose(R@R.T,np.eye(3),atol=1e-5), name+' is scaled or sheared; parts mode keeps one scale'
            if n['mesh'] not in used: used.append(n['mesh'])
            P[name]={'mesh':used.index(n['mesh']),'at':[round(float(v),5)+0 for v in M[:3,3]]}
            if not np.allclose(R,np.eye(3),atol=1e-6): P[name]['rot']=quat(R)
            S[scene].append(name)
        for c in n.get('children',[]): walk(c,M,scene,False)
    for sc in js['scenes']:
        S[sc['name']]=[]
        for r in sc['nodes']: walk(r,np.eye(4),sc['name'],len(sc['nodes'])==1 and 'mesh' not in js['nodes'][r])
    prims=[js['meshes'][m]['primitives'] for m in used]
    big=max(float(np.abs(acc(p['attributes']['POSITION'])).max()) for ps in prims for p in ps); scale=big/32767
    b64=lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode(); tris=0; verts=0; MS=[]
    for ps in prims:
        G=[]
        for p in ps:
            A=p['attributes']; V=acc(A['POSITION']).astype(np.float64); F=acc(p['indices']).reshape(-1); assert len(V)<65536 and p.get('mode',4)==4
            g={'pos':b64(np.round(V/scale).astype(np.int16)),'idx':b64(F.astype(np.uint16))}; tris+=len(F)//3; verts+=len(V)
            if 'NORMAL' in A: g['nor']=b64(np.round(acc(A['NORMAL']).astype(np.float64)*127).astype(np.int8))
            tex=js['materials'][p['material']].get('pbrMetallicRoughness',{}).get('baseColorTexture') if 'material' in p else None
            if 'COLOR_0' in A:
                a=js['accessors'][A['COLOR_0']]; C=acc(A['COLOR_0']).astype(np.float64); C=C/{5121:255.0,5123:65535.0}.get(a['componentType'],1.0)
                g['col']=b64(np.round(C[:,:3]*255).clip(0,255).astype(np.uint8))
            if tex is not None and 'TEXCOORD_0' in A:
                UV=acc(A['TEXCOORD_0']).astype(np.float64); assert UV.min()>=-1e-6 and UV.max()<=1+1e-6, 'a picture that repeats is not handled'
                UV[:,1]=1-UV[:,1]; g['uv']=b64(np.round(UV.clip(0,1)*65535).astype(np.uint16)); im=js['images'][js['textures'][tex['index']]['source']]; g['tex']=im.get('name') or im.get('uri')
            assert 'col' in g or 'uv' in g, 'a piece with neither colours nor a picture'
            G.append(g)
        MS.append(G)
    open(out,'w').write('window.'+NAME+' = '+json.dumps({'scale':scale,'scenes':S,'parts':P,'meshes':MS},separators=(',',':'))+';\n')
    import os
    for k,v in S.items(): print(k,len(v),'parts')
    print(len(P),'names,',len(MS),'meshes,',verts,'vertices,',tris,'triangles; scale',scale,'; wrote',os.path.getsize(out))
if PARTS: parts(); sys.exit()
p=js['meshes'][0]['primitives'][0]
V=acc(p['attributes']['POSITION']).astype(np.float64); UV=acc(p['attributes']['TEXCOORD_0']).astype(np.float64); F=acc(p['indices']).reshape(-1,3).astype(np.int64)
print('in',V.shape,F.shape)
# weld duplicate positions (uv seams) so the simplifier sees a closed surface
key=np.round(V*20000).astype(np.int64); _,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); Vw=V[first]; Fw=inv.reshape(-1)[F]
Fw=Fw[(Fw[:,0]!=Fw[:,1])&(Fw[:,1]!=Fw[:,2])&(Fw[:,0]!=Fw[:,2])]; print('welded',Vw.shape,Fw.shape)
Vo,Fo=fs.simplify(Vw.astype(np.float32),Fw.astype(np.int32),target_count=target); print('out',Vo.shape,Fo.shape)
bvi=js['bufferViews'][js['images'][0]['bufferView']]; im=np.asarray(Image.open(io.BytesIO(buf[bvi.get('byteOffset',0):bvi.get('byteOffset',0)+bvi['byteLength']])).convert('RGB')).astype(np.float64)
H,W,_=im.shape; tree=cKDTree(V); d,idx=tree.query(Vo,k=4)
cols=np.zeros((len(Vo),3))
for k in range(4):
    uv=UV[idx[:,k]]; x=np.clip((uv[:,0]%1.0)*W,0,W-1).astype(int); y=np.clip((uv[:,1]%1.0)*H,0,H-1).astype(int); cols+=im[y,x]
cols=(cols/4).clip(0,255).astype(np.uint8)
if PCA:
    c=Vo.mean(0); u,sv,vt=np.linalg.svd(Vo-c,full_matrices=False); R=np.stack([vt[2],vt[0],vt[1]])   # thin->X, long->Y, width->Z
    if np.linalg.det(R)<0: R[0]*=-1
    Vo=(Vo-c)@R.T
    # hilt = the end whose cross-section is widest; put it at the bottom
    y=Vo[:,1]; lo=Vo[y<np.percentile(y,20)]; hi=Vo[y>np.percentile(y,80)]
    if np.ptp(hi[:,2])+np.ptp(hi[:,0]) > np.ptp(lo[:,2])+np.ptp(lo[:,0]): Vo[:,1]*=-1; Vo[:,0]*=-1
    mn,mx=Vo.min(0),Vo.max(0); print('aligned bounds',mn,mx); h=mx[1]-mn[1]; Vo=(Vo-np.array([0,mn[1],0]))/h
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    fig,ax=plt.subplots(1,2,figsize=(6,9)); ax[0].scatter(Vo[:,2],Vo[:,1],s=.2,c=cols/255); ax[0].set_aspect('equal'); ax[0].set_title('Z (width) vs Y'); ax[1].scatter(Vo[:,0],Vo[:,1],s=.2,c=cols/255); ax[1].set_aspect('equal'); ax[1].set_title('X (thin) vs Y'); fig.savefig(out+'.png',dpi=90)
else:
    mn,mx=Vo.min(0),Vo.max(0); print('bounds',mn,mx)
    Vo=Vo-np.array([(mn[0]+mx[0])/2,mn[1],(mn[2]+mx[2])/2]); h=mx[1]-mn[1]; Vo=Vo/h      # feet at origin, height 1
assert len(Vo)<65536
b64=lambda a: base64.b64encode(a.tobytes()).decode()
q=np.round(Vo*30000).astype(np.int16)
open(out,'w').write('window.'+NAME+' = {scale:1/30000, pos:"%s", col:"%s", idx:"%s"};\n'%(b64(q),b64(cols),b64(Fo.astype(np.uint16))))
import os; print('wrote',os.path.getsize(out))
