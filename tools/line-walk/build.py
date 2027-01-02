"""Writes home/v3/line/index.html from page.html, man.js, world.js, ride.js, people.js, dance.js and app.js, and the paper grain."""
import os,re,random
from PIL import Image,ImageFilter
os.chdir(os.path.dirname(os.path.abspath(__file__))); R='../../home/v3/line/'; os.makedirs(R+'img',exist_ok=True)
r=lambda f:open(f).read()
logo=re.search(r'<svg class="logo".*?</svg>',r('../../home/v3/index.html'),re.S).group(0)
js=lambda s:re.sub(r'(?<=\d)(\.\d*?[1-9])0+(?=[^\d.])',r'\1',s)
p=r('page.html').replace('<!--LOGO-->',logo).replace('/*MAN*/',js(r('man.js'))).replace('/*WORLD*/',js(r('world.js'))).replace('/*RIDE*/',js(r('ride.js'))).replace('/*PEOPLE*/',js(r('people.js'))).replace('/*DANCE*/',js(r('dance.js'))).replace('/*APP*/',js(r('app.js').replace('/*SOUND*/',r('sound.js'))))
open(R+'index.html','w').write(p)
random.seed(4); S=320; g=Image.new('L',(S*3,S*3)); t=[random.gauss(128,40) for _ in range(S*S)]
one=Image.new('L',(S,S)); one.putdata([max(0,min(255,int(v))) for v in t]); [g.paste(one,(a*S,b*S)) for a in range(3) for b in range(3)]
g=g.filter(ImageFilter.GaussianBlur(.7)).crop((S,S,2*S,2*S)); im=Image.new('RGBA',(S,S)); im.putdata([(255,252,244,int(min(70,(v-138)*3.2))) if v>138 else (60,48,40,int(min(22,(118-v)*1.1))) if v<118 else (0,0,0,0) for v in g.getdata()])
im.save(R+'img/grain.webp',quality=60,method=6); 
# the brushed edge of the colour: rows of bristles, each ending where it likes
random.seed(9); W,H=240,1620; m=Image.new('L',(W,H),0); px=m.load(); y=0; base=150
while y<H:
    base=max(70,min(205,base+random.gauss(0,22))); band=random.randint(10,46)
    for k in range(band):
        if y+k>=H: break
        e=base+random.gauss(0,7)+(random.random()<.12)*random.uniform(-50,24); dry=random.random()<.3
        for x in range(W):
            if x<e: px[x,y+k]=255 if not(dry and x>e-60 and random.random()<(x-e+60)/95) else 40
    y+=band
m=m.filter(ImageFilter.GaussianBlur(.8)); im=Image.new('RGBA',(W,H),(0,0,0,0)); im.putalpha(m); im.save(R+'img/edge.webp',quality=70,method=6)
print(len(p)//1024,'KB page,',os.path.getsize(R+'img/grain.webp')//1024,'KB grain')
