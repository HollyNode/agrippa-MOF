# rigged GLB -> compact JS: quantised mesh, skin, bone tree, base-colour JPEG
import json,struct,sys,base64,io,numpy as np
from PIL import Image
src,out,name,tex=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4])
f=open(src,'rb'); f.read(12); n,_=struct.unpack('<II',f.read(8)); j=json.loads(f.read(n)); bl,_=struct.unpack('<II',f.read(8)); B=f.read(bl)
def acc(i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; ct={5126:'f4',5123:'u2',5121:'u1',5125:'u4'}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
    o=bv.get('byteOffset',0)+a.get('byteOffset',0); st=bv.get('byteStride'); sz=np.dtype(ct).itemsize*k
    if st and st!=sz: return np.array([np.frombuffer(B,ct,k,o+st*r) for r in range(a['count'])])
    return np.frombuffer(B,ct,a['count']*k,o).reshape(a['count'],k)
p=j['meshes'][0]['primitives'][0]; A=p['attributes']
P=acc(A['POSITION']).astype(np.float64); UV=acc(A['TEXCOORD_0']).astype(np.float64); J=acc(A['JOINTS_0']); W=acc(A['WEIGHTS_0']).astype(np.float64); I=acc(p['indices']).reshape(-1)
W=W/W.sum(1,keepdims=True); W8=np.round(W*255).astype(int); W8[:,0]+=255-W8.sum(1); 
s=j['skins'][0]; jn=s['joints']; N=j['nodes']; par={}
for i,nd in enumerate(N):
    for c in nd.get('children',[]): par[c]=i
bones=[]
for i in jn:
    nd=N[i]; bones.append([jn.index(par[i]) if par.get(i) in jn else -1]+[round(v,6) for v in nd.get('translation',[0,0,0])+nd.get('rotation',[0,0,0,1])])
ibm=acc(s['inverseBindMatrices']).reshape(-1,16)
sc=np.abs(P).max()/32000; b64=lambda a:base64.b64encode(a.tobytes()).decode()
print('uv range',UV.min(0),UV.max(0),'verts',len(P),'tris',len(I)//3)
uq=np.round(np.clip(UV,0,1)*65535).astype('<u2')
mat=j['materials'][0]; ti=j['textures'][mat['pbrMetallicRoughness']['baseColorTexture']['index']]['source']; bv=j['bufferViews'][j['images'][ti]['bufferView']]
im=Image.open(io.BytesIO(B[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB'); print('tex',im.size); im.save('/home/claude/work/vladtex_full.png')
im=im.resize((tex,tex),Image.LANCZOS); bio=io.BytesIO(); im.save(bio,'JPEG',quality=84); 
d=dict(scale=sc,pos=b64(np.round(P/sc).astype('<i2')),uv=b64(uq),ji=b64(J.astype('u1')),jw=b64(W8.astype('u1')),idx=b64(I.astype('<u4') if len(P)>65535 else I.astype('<u2')),bones=bones,ibm=[[round(float(v),6) for v in m] for m in ibm],tex='data:image/jpeg;base64,'+base64.b64encode(bio.getvalue()).decode())
open(out,'w').write('window.'+name+' = '+json.dumps(d,separators=(',',':'))+';\n'); import os; print(os.path.getsize(out)//1024,'KB')
