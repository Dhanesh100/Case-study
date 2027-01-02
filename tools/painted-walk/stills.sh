cd "$(dirname "$0")"
perl -e 'alarm 170; exec @ARGV' node walk.mjs t/s 'share:2369:3200,cover:3290:3200,rain:4330:3600,shopin:5330:v6,shop:5730:5200,end:9570:6500' 1440 810 1.5 | sort | uniq | grep -v '/[sy]-'
for s in water brush ink cut; do Q="?style=$s" perl -e 'alarm 60; exec @ARGV' node walk.mjs t/y "$s:5700:5200" 1440 810 1.5 | grep -v '/[sy]-'; done
python3 - <<'EOP'
from PIL import Image
n=['s-share','s-cover','s-rain','s-shop','s-end','y-water','y-brush','y-ink','y-cut','s-shopin']
W=Image.new('RGB',(1440,406*5),'white')
for i,f in enumerate(n):
    im=Image.open(f't/{f}.png').convert('RGB'); c=im.crop((0,96,im.width,im.height)).resize((1800,933),Image.LANCZOS)
    if f!='s-shopin': c.save(f'img/{f}.webp',quality=78,method=6)
    W.paste(im.resize((716,402)),((i%2)*722,(i//2)*406))
W.save('t/stills.png')
EOP
