"""Procedural cloud ribbons with soft feathered alpha for fast scrolling."""
import numpy as np
from PIL import Image
W,H=1440,540
xx,yy=np.meshgrid(np.linspace(0,1,W,dtype=np.float32),np.linspace(0,1,H,dtype=np.float32))
for variant in (0,1):
 rng=np.random.default_rng(8103+variant*911)
 def ns(sx,sy):
  return np.asarray(Image.fromarray(rng.random((sy,sx),dtype=np.float32)).resize((W,H),Image.Resampling.BICUBIC)).clip(0,1)
 n=np.zeros((H,W),np.float32);a0=0
 for k in range(6):
  f=2**k;a=.59**k;n+=a*ns(6*f,3*f);a0+=a
 n/=a0
 warp=(n-.5)*.09
 # Long overlapping cumulus shapes. The contour is lit across the upper cloud tops.
 density=np.zeros((H,W),np.float32)
 for i in range(18):
  cx=.04+i*.054+float(rng.uniform(-.035,.035))
  cy=.55+float(rng.uniform(-.13,.10))+.065*np.sin(cx*9+variant)
  rx=float(rng.uniform(.08,.19));ry=float(rng.uniform(.17,.37))
  gauss=np.exp(-(((xx-cx)/(rx+.01))**2+((yy-cy+warp)/(ry+.02))**2)*1.45)
  density=np.maximum(density,gauss*float(rng.uniform(.9,1.12)))
 detail=np.clip(density+(n-.5)*.48,0,1.2)
 edge=np.clip((detail-.15)*1.55,0,1)
 rim=np.clip((.68-yy)*1.4+n*.50,0,1)
 alpha=edge**1.15*np.clip(.80+(.5-n)*.34,0,1)
 # Feather all four borders; the moving image never exposes hard rectangular edges.
 alpha*=np.clip(xx*12,0,1)*np.clip((1-xx)*12,0,1)*np.clip(yy*12,0,1)*np.clip((1-yy)*9,0,1)
 rgb=np.zeros((H,W,4),np.uint8)
 base=np.array([87,82,135] if variant==0 else [74,91,126])
 light=np.array([213,193,246] if variant==0 else [186,214,245])
 for k in range(3):rgb[:,:,k]=np.uint8(np.clip(base[k]+(light[k]-base[k])*rim+15*(n-.5),0,255))
 rgb[:,:,3]=np.uint8(np.clip(alpha*230,0,255))
 img=Image.fromarray(rgb,"RGBA")
 img.save("nube-vuelo-"+str(variant)+".webp",quality=83,method=6)
 print(variant,img.size)
