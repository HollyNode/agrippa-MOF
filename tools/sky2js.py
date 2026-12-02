# Reads the supplied sky chart and writes a star catalogue + Milky Way glow samples for the game to draw as points on the dome.
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as ndi
im=Image.open(sys.argv[1]).convert('RGB'); W0,H0=im.size
a=np.asarray(im.resize((4000,round(H0*4000/W0)),Image.LANCZOS)).astype(np.float32)/255; H,W,_=a.shape
lum=a.max(axis=2)
bg=ndi.median_filter(ndi.zoom(lum,.125,order=1),size=9); bgF=ndi.zoom(bg,(H/bg.shape[0],W/bg.shape[1]),order=1)   # the glow without the stars
lab,n=ndi.label((lum-bgF)>.16); idx=np.arange(1,n+1)
area=ndi.sum(np.ones_like(lum),lab,idx); peak=ndi.maximum(lum,lab,idx); com=ndi.center_of_mass(lum,lab,idx)
rng=np.random.default_rng(7); stars=[]
OFF=.258                                            # same orientation as before: chart north over the cathedral
def place(x,y):
    az=((x/W - (OFF+.25)) % 1.0)*2*np.pi            # 0 = north, increasing eastward
    alt=(0.5 - y/H)*np.pi
    return az,alt
for i in range(n):
    if area[i]>6000: print('dropped disc of area',area[i],'at',com[i]); continue      # the Sun
    y,x=com[i]; az,alt=place(x,y)
    if alt<.035: continue
    if rng.random()>np.cos(alt)**.9+.08: continue    # the chart is stretched toward the top; thin it so the zenith does not crowd
    yy,xx=int(y),int(x); col=a[max(0,yy-1):yy+2,max(0,xx-1):xx+2].reshape(-1,3).max(axis=0); col=col/max(col.max(),1e-3)
    mag=float(np.sqrt(area[i])*peak[i])
    stars.append([round(float(az),4),round(float(alt),4),round(mag,2)]+[int(c*255) for c in col])
stars.sort(key=lambda s:-s[2]); print('stars',len(stars),'brightest',stars[:3])
glow=[]; gh,gw=bg.shape; small=np.asarray(im.resize((gw,gh),Image.BILINEAR)).astype(np.float32)/255
for gy in range(0,gh,2):
    for gx in range(0,gw,2):
        v=bg[gy,gx]
        if v<.07: continue
        az,alt=place((gx+rng.random()*2)*W/gw,(gy+rng.random()*2)*H/gh)
        if alt<.02 or rng.random()>np.cos(alt)+.05: continue
        c=ndi.uniform_filter(small,size=(5,5,1))[gy,gx] if False else small[max(0,gy-2):gy+3,max(0,gx-2):gx+3].reshape(-1,3).mean(axis=0)
        if c.max()>.75: continue                     # skip the halo of the dropped disc
        glow.append([round(float(az),3),round(float(alt),3),round(float(min(v,.5)),3)]+[int(x*255) for x in c/max(c.max(),1e-3)])
print('glow samples',len(glow))
open(sys.argv[2],'w').write('window.SKY_1507 = '+json.dumps({'stars':stars,'glow':glow},separators=(',',':'))+';\n')
import os; print(os.path.getsize(sys.argv[2]))
