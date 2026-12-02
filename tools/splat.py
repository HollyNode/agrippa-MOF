import sys, json, struct, io
import numpy as np
from PIL import Image
src,out,res=sys.argv[1],sys.argv[2],int(sys.argv[3])
f=open(src,'rb'); f.read(12); clen,_=struct.unpack('<I4s',f.read(8)); js=json.loads(f.read(clen)); blen,_=struct.unpack('<I4s',f.read(8)); buf=f.read(blen)
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=js['accessors'][i]; bv=js['bufferViews'][a['bufferView']]; off=bv.get('byteOffset',0)+a.get('byteOffset',0); n=NC[a['type']]; dt=np.dtype(CT[a['componentType']])
    return np.frombuffer(buf,dtype=dt,count=a['count']*n,offset=off).reshape(a['count'],n)
p=js['meshes'][0]['primitives'][0]; V=acc(p['attributes']['POSITION']).astype(np.float64); UV=acc(p['attributes']['TEXCOORD_0']).astype(np.float64); F=acc(p['indices']).reshape(-1,3)
mat=js['materials'][p.get('material',0)]; ti=js['textures'][mat['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
bvi=js['bufferViews'][js['images'][ti]['bufferView']]; im=np.asarray(Image.open(io.BytesIO(buf[bvi.get('byteOffset',0):bvi.get('byteOffset',0)+bvi['byteLength']])).convert('RGB')); H,W,_=im.shape
print('verts',len(V),'tris',len(F),'tex',im.shape,'nodes',[(n.get('name'),n.get('rotation'),n.get('scale'),n.get('translation')) for n in js['nodes']])
# sample dense points on triangles (barycentric centres + verts) and splat with a depth test, front (+z) and back (-z)
P=np.concatenate([V,(V[F[:,0]]+V[F[:,1]]+V[F[:,2]])/3]); T=np.concatenate([UV,(UV[F[:,0]]+UV[F[:,1]]+UV[F[:,2]])/3])
col=im[np.clip((T[:,1]%1)*H,0,H-1).astype(int),np.clip((T[:,0]%1)*W,0,W-1).astype(int)]
mn,mx=V.min(0),V.max(0); s=res/max(mx[0]-mn[0],mx[1]-mn[1]); w=int(np.ceil((mx[0]-mn[0])*s))+1; h=int(np.ceil((mx[1]-mn[1])*s))+1
for name,sgn in (('front',1),('back',-1)):
    x=((P[:,0]-mn[0])*s).astype(int) if sgn>0 else ((mx[0]-P[:,0])*s).astype(int); y=((mx[1]-P[:,1])*s).astype(int); o=np.argsort(P[:,2]*sgn)
    img=np.zeros((h,w,4),np.uint8); img[y[o],x[o],:3]=col[o]; img[y[o],x[o],3]=255
    dep=np.full((h,w),-9.0); dep[y[o],x[o]]=P[o,2]*sgn
    Image.fromarray(img).save(f'{out}_{name}.png'); np.save(f'{out}_{name}_d.npy',dep.astype(np.float32))
print('bounds',mn,mx,'img',w,h)
