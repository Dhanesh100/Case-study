"""Writes home/v3/line/index.html from page.html, man.js, world.js, ride.js, people.js and app.js, and the paper grain."""
import os,re,random
from PIL import Image,ImageFilter
os.chdir(os.path.dirname(os.path.abspath(__file__))); R='../../home/v3/line/'; os.makedirs(R+'img',exist_ok=True)
r=lambda f:open(f).read()
logo=re.search(r'<svg class="logo".*?</svg>',r('../../home/v3/index.html'),re.S).group(0)
js=lambda s:re.sub(r'(?<=\d)(\.\d*?[1-9])0+(?=[^\d.])',r'\1',s)
p=r('page.html').replace('<!--LOGO-->',logo).replace('/*MAN*/',js(r('man.js'))).replace('/*WORLD*/',js(r('world.js'))).replace('/*RIDE*/',js(r('ride.js'))).replace('/*PEOPLE*/',js(r('people.js'))).replace('/*APP*/',js(r('app.js').replace('/*SOUND*/',r('sound.js'))))
open(R+'index.html','w').write(p)
random.seed(4); S=320; g=Image.new('L',(S*3,S*3)); t=[random.gauss(128,40) for _ in range(S*S)]
one=Image.new('L',(S,S)); one.putdata([max(0,min(255,int(v))) for v in t]); [g.paste(one,(a*S,b*S)) for a in range(3) for b in range(3)]
g=g.filter(ImageFilter.GaussianBlur(.7)).crop((S,S,2*S,2*S)); im=Image.new('RGBA',(S,S)); im.putdata([(255,252,244,int(min(70,(v-138)*3.2))) if v>138 else (60,48,40,int(min(22,(118-v)*1.1))) if v<118 else (0,0,0,0) for v in g.getdata()])
im.save(R+'img/grain.webp',quality=60,method=6); print(len(p)//1024,'KB page,',os.path.getsize(R+'img/grain.webp')//1024,'KB grain')
