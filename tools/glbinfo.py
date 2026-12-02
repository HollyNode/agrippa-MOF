import sys, json, struct
f=open(sys.argv[1],'rb'); magic,ver,length=struct.unpack('<4sII',f.read(12)); print(magic,ver,length)
clen,ctype=struct.unpack('<I4s',f.read(8)); js=json.loads(f.read(clen)); 
print('asset',js.get('asset')); print('ext',js.get('extensionsUsed'),js.get('extensionsRequired'))
print('scenes',len(js.get('scenes',[])),'nodes',len(js.get('nodes',[])),'meshes',len(js.get('meshes',[])),'materials',len(js.get('materials',[])),'textures',len(js.get('textures',[])),'images',[ (i.get('mimeType'), js['bufferViews'][i['bufferView']]['byteLength']) for i in js.get('images',[]) if 'bufferView' in i],'anims',len(js.get('animations',[])))
for n in js.get('nodes',[]): print('node',{k:v for k,v in n.items() if k!='children'})
for m in js.get('meshes',[]):
    for p in m['primitives']:
        a=js['accessors']; pos=a[p['attributes']['POSITION']]; idx=a[p['indices']] if 'indices' in p else None
        print('prim attrs',list(p['attributes'].keys()),'verts',pos['count'],'tris',(idx['count']//3 if idx else pos['count']//3),'min',pos.get('min'),'max',pos.get('max'),'mode',p.get('mode'),'ext',p.get('extensions'))
for m in js.get('materials',[]): print('mat',json.dumps(m)[:300])
