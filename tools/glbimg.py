import sys, json, struct
f=open(sys.argv[1],'rb'); f.read(12); clen,_=struct.unpack('<I4s',f.read(8)); js=json.loads(f.read(clen)); blen,_=struct.unpack('<I4s',f.read(8)); start=f.tell()
bv=js['bufferViews'][js['images'][0]['bufferView']]; f.seek(start+bv.get('byteOffset',0)); open(sys.argv[2],'wb').write(f.read(bv['byteLength']))
