"""Original procedural textures for the astral voyage. No external images."""
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
W,H=1800,1050
rng=np.random.default_rng(722051)
X,Y=np.meshgrid(np.linspace(0,1,W,dtype=np.float32),np.linspace(0,1,H,dtype=np.float32))
def noise(gx,gy):
    a=rng.random((gy,gx),dtype=np.float32)
    return np.asarray(Image.fromarray(a).resize((W,H),Image.Resampling.BICUBIC),dtype=np.float32).clip(0,1)
def fbm():
    o=np.zeros((H,W),np.float32)
    total=0
    for k in range(7):
        p=2**k
        amp=.62**k
        o+=noise(5*p,3*p)*amp
        total+=amp
    return o/total
n=fbm(); n2=fbm(); n3=fbm(); detail=noise(90,56)*.3+noise(170,110)*.16
dx=X-.72; dy=(Y-.49)*.75
r=np.sqrt(dx*dx+dy*dy)
theta=np.arctan2(dy,dx)
warp=(n-.5)*.14+(n2-.5)*.09
swirl=np.exp(-((r-(.31+.055*np.sin(theta*2.0+2.5)+warp))/.13)**2)
cloud=np.power(np.clip((n-.23)*1.7,0,1),1.65)
filaments=np.clip((1-np.abs(n2-.5)*2.3),0,1)**2
cloud2=swirl*cloud*(.56+.8*filaments)
stream=np.exp(-((Y-(.83-.6*X+.07*np.sin(X*7)+(n3-.5)*.36))/.155)**2)*np.clip((n2-.26)*1.7,0,1)**1.3
halo=np.exp(-((dx/.41)**2+(dy/.37)**2)*2.6)
deep=np.exp(-((X-.91)/.35)**2-((Y-.11)/.39)**2)
void=np.clip(.16+.84/(1+np.exp(-(X-.36)*10)),0,1)
c=np.zeros((H,W,3),np.float32)
c[:]=[5,4,17]
for scalar,color in [
 (void*cloud2,[85,40,142]),(void*stream,[28,103,125]),(halo*.6,[40,23,85]),
 (void*deep*cloud,[104,40,82]),(void*swirl*np.power(np.clip(n3*1.7-.55,0,1),2),[65,29,68]),
 (void*stream*filaments*.3,[30,40,55]),(void*halo*np.clip((n-.32)*1.3,0,1),[22,15,38]),
 (void*detail*cloud2,[27,22,55])]:
    c+=scalar[...,None]*np.array(color)
# Subtle vignetting makes the central portal and the reading area legible.
c*=np.clip(1.08-.48*((X-.55)**2+(Y-.52)**2),.68,1)[...,None]
img=Image.fromarray(np.uint8(np.clip(c,0,255)),"RGB").convert("RGBA")
stars=Image.new("RGBA",(W,H)); d=ImageDraw.Draw(stars)
for j in range(1250):
    x=int(rng.integers(0,W));y=int(rng.integers(0,H))
    rr=float(rng.random())
    brightness=int(50+175*rng.random()**2)
    if x<W*.34: brightness=int(brightness*.65)
    if rr>.984:
        size=2; color=(251,218,176,brightness)
        d.ellipse((x-2,y-2,x+2,y+2),fill=color)
        d.line((x-6,y,x+6,y),fill=(251,224,191,brightness//3),width=1)
        d.line((x,y-6,x,y+6),fill=(251,224,191,brightness//3),width=1)
    else:
        size=1 if rr>.69 else 0
        color=(179,203,246,brightness) if rr<.55 else (244,215,185,brightness)
        d.ellipse((x-size,y-size,x+size,y+size),fill=color)
img=Image.alpha_composite(img,stars.filter(ImageFilter.GaussianBlur(.24))).convert("RGB")
img.save("nebulosa.webp",quality=83,method=6)
# Transparent foreground cloud layer, separate from the distant sky.
waves=.77+.10*np.sin(X*8+.6)+.085*np.sin(X*17+1.3)+(n2-.5)*.34
a=np.clip((Y-waves)*2.3,0,.74)*(.28+.72*cloud)
a*=np.clip(.25+(X/.7),.25,1)
f=np.zeros((H,W,4),np.uint8)
for k,col in enumerate([32,23,64]):
    f[:,:,k]=np.clip(col+(n2-.35)*55+(stream*45 if k==2 else 0),0,255).astype(np.uint8)
f[:,:,3]=np.uint8(a*255)
fg=Image.fromarray(f,"RGBA").filter(ImageFilter.GaussianBlur(1.6))
fg.save("nubes-frente.webp",quality=80,method=6)
img.resize((900,525)).save("nebulosa-revision.jpg",quality=90)
print(Path("nebulosa.webp").stat().st_size,Path("nubes-frente.webp").stat().st_size)
