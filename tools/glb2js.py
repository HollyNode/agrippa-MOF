import sys, json, struct, base64, io
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
import fast_simplification as fs
src, out, target = sys.argv[1], sys.argv[2], int(sys.argv[3]); NAME = sys.argv[4] if len(sys.argv)>4 else 'STATUE_CHRISTOPHER'; PCA = len(sys.argv)>5
f=open(src,'rb'); f.read(12); clen,_=struct.unpack('<I4s',f.read(8)); js=json.loads(f.read(clen)); blen,_=struct.unpack('<I4s',f.read(8)); buf=f.read(blen)
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=js['accessors'][i]; bv=js['bufferViews'][a['bufferView']]; off=bv.get('byteOffset',0)+a.get('byteOffset',0); n=NC[a['type']]; dt=np.dtype(CT[a['componentType']])
    stride=bv.get('byteStride',0)
    if stride and stride!=dt.itemsize*n:
        raw=np.frombuffer(buf,dtype=np.uint8,count=stride*a['count'],offset=off).reshape(a['count'],stride)[:,:dt.itemsize*n].copy(); return raw.view(dt).reshape(a['count'],n)
    return np.frombuffer(buf,dtype=dt,count=a['count']*n,offset=off).reshape(a['count'],n)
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
