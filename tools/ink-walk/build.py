"""Writes home/v4/index.html. With --preview FILE it also writes one self-contained copy, with every image and font inside."""
import os,re,sys,base64,io
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__))); R='../../home/v4/'; os.makedirs(R,exist_ok=True); r=lambda f:open(f).read()
ARROW='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11L11 3M4.5 3H11v6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
B=[('icici','ozone','ICICI Ozone','ICICI Bank’s Ozone: a one-stop solution for campus efficiency. 4K+ active users. 30K+ saved per vendor.'),
('invesco','invesco','Invesco Mutual Fund','Invesco Mutual Fund: 2x boosted distributor efficiency. 40,000 distributors empowered.'),
('kotak','kotak','Kotak Bank','Kotak Bank: a scalable design language for digital banking, for 32.7 million users. 25% reduction in banking task time.'),
('shoppers','shoppers','Shoppers Stop','Shoppers Stop: a dynamic personalised system that evolves with every interaction. 800+ trusted brands, 40M+ users.'),
('kingdom','kingdom','Kingdom OTT','Kingdom OTT: building family bonds through an OTT platform for U.S. viewers.'),
('shapoorji','shapoorji','Shapoorji Pallonji','Shapoorji Pallonji Real Estate: 680% organic leads growth. Cost per lead via website reduced 5x.')]
href={'shoppers':'shoppers-stop'}
bentos='\n'.join(f'<article class="k" id="{i}"><a href="../work/{href.get(i,i)}/"><div class="in"><img class="full" src="../img/work-{f}.webp" width="740" height="527" alt="{a}"></div><span class="go">{n}{ARROW}</span></a></article>' for i,f,n,a in B)
logo=re.search(r'<svg class="logo".*?</svg>',r('../../home/v3/index.html'),re.S).group(0)
p=r('page.html').replace('<!--LOGO-->',logo).replace('<!--BENTOS-->',bentos).replace('<!--ARROW-->',ARROW)
for k,f in(('HEAD','head.js'),('MAN','man.js'),('WORLD','world.js'),('APP','app.js')): p=p.replace(f'/*{k}*/',r(f))
for u in re.findall(r'(?:src|href)="(\.\./[^"?]*)',p): assert os.path.exists(R+u),u
open(R+'index.html','w').write(p); print(len(p)//1024,'KB page')
if '--preview' in sys.argv:
    def inl(m):
        f=R+m.group(2); d=open(f,'rb').read(); t='font/woff2'
        if f.endswith('.webp'):
            im=Image.open(f); im.thumbnail((1480,1480)); b=io.BytesIO(); im.save(b,'webp',quality=82); d=b.getvalue(); t='image/webp'
        return m.group(1)+f'data:{t};base64,'+base64.b64encode(d).decode()
    q=re.sub(r'((?:src="|url\("))(\.\./[^"]*)',inl,p)
    L='https://dhanesh100.github.io/Case-study/'
    q=q.replace('href="../work/',f'target="_blank" href="{L}home/work/').replace('href="../../',f'target="_blank" href="{L}')
    q=q.replace('</title>','</title>\n<meta name="claude:search" content="Portfolio landing page of a product designer. Scroll and a hand-drawn man with a yellow backpack walks past eight case study boards, through a city, tea hills, a sea bridge, Jaipur, snow and a sunset promenade. Flat colour, bold ink line.">',1)
    open(sys.argv[-1],'w').write(q); print(len(q)//1024,'KB preview')
