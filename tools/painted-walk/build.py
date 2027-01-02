import re,shutil,os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
R='../../home/v3/ideas/'
v3=open('../../home/v3/index.html').read()
logo=re.search(r'<svg class="logo".*?</svg>',v3,re.S).group(0)
him=open('him.js').read()
p=open('page3.html').read().replace('<!--LOGO-->',logo).replace('/*HIM*/',him).replace('/*APP*/',open('app3.js').read().replace('/*MAN*/',open('man.json').read())+open('extra.js').read())
p=re.sub(r'(?<=\d)(\.\d*?[1-9])0+(?=[^\d.])',r'\1',p)
os.makedirs(R+'img',exist_ok=True)
open(R+'index.html','w').write(p)
if 'img' in sys.argv:
    shutil.rmtree(R+'img',ignore_errors=True); os.makedirs(R+'img')
    for st in ('water','brush','ink','cut'): shutil.copytree('out/'+st,R+'img/'+st)
    for f in 'edge mall trail cutaway bank market canteen post falls goa matheran stall jaifull b-ss b-ko b-oz marine holi dal s-share s-cover s-rain s-shop s-end y-water y-brush y-ink y-cut'.split():
        if os.path.exists('img/'+f+'.webp'): shutil.copy('img/'+f+'.webp',R+'img/'+f+'.webp')
        else: print('MISSING',f)
print(len(p), sum(os.path.getsize(os.path.join(d,f)) for d,_,fs in os.walk(R+'img') for f in fs)//1024,'KB')
