"""Traces the head of Dhanesh's drawing (character.png) into vector paths and writes head.js. Needs potracer, opencv."""
import numpy as np, cv2, potrace
from PIL import Image
im=np.array(Image.open('character.png')).astype(int); H,W=420,1024
rgb,a=im[:H,:,:3],im[:H,:,3]
pal={'ink':(12,12,14),'hair':(40,40,40),'skin':(221,162,112),'white':(255,255,255),'yellow':(231,189,88)}
n=list(pal); d=np.stack([((rgb-np.array(pal[k]))**2).sum(2) for k in n]); lab=d.argmin(0); lab[a<128]=-1
def poly(p): m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.array(p)],1); return m.astype(bool)
head=poly([(340,0),(740,0),(740,350),(600,345),(566,396),(556,390),(470,322),(452,322),(380,310),(340,160)])
collar=poly([(400,420),(455,318),(478,330),(560,386),(575,420)])
ink=(lab==0)&head&~collar
ink&=~poly([(340,40),(432,40),(446,70),(446,118),(405,150),(340,150)])      # back wisps: drawn as live strokes instead
ink&=~poly([(385,235),(432,246),(425,312),(385,312)])
ink&=~poly([(620,188),(645,188),(645,212),(620,212)])                         # eye: drawn live, so he can blink
# colour runs under the ink, so no gap shows
col=np.where(lab<=0,0,lab); src=((col==1)|(col==2)).astype(np.uint8)
dist,idx=cv2.distanceTransformWithLabels(1-src,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
ys,xs=np.where(src); look=np.zeros(idx.max()+1,int); look[idx[ys,xs]]=col[ys,xs]
near=np.where((dist<7)&(lab==0),look[idx],col)
big=lambda m:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3))).astype(bool)
neck=poly([(470,320),(590,335),(560,420),(490,380)])
hair=big((near==1)&head); skin=big(((near==2)|poly([(618,186),(647,186),(647,214),(618,214)]))&head)|(neck&(lab!=1)&poly([(478,300),(592,338),(566,400),(470,330)]))
def path(m):
    o=[]; f=lambda p:f'{p.x:.0f} {p.y:.0f}'
    for c in potrace.Bitmap(~m.astype(bool)).trace(turdsize=12,alphamax=1.1,opttolerance=.6):
        s='M'+f(c.start_point)
        for g in c.segments: s+=('L'+f(g.c)+'L'+f(g.end_point)) if g.is_corner else 'C'+f(g.c1)+' '+f(g.c2)+' '+f(g.end_point)
        o.append(s+'z')
    return ''.join(o)
p={k:path(m) for k,m in(('skin',skin),('hair',hair),('ink',ink))}
open('head.js','w').write('const HEAD='+repr(p)+';\n'); print({k:len(v) for k,v in p.items()})
