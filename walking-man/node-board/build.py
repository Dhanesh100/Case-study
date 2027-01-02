"""Builds index.html (one self-contained file) from board.html, board.js and the painted walk's own figure and paintings."""
import base64, io, json, re
from pathlib import Path
from PIL import Image
H = Path(__file__).parent; ROOT = H.parent.parent
IMG = ROOT / 'home/v3/ideas/img'; TOOL = ROOT / 'tools/painted-walk'
PAPER = (255, 253, 246)
man = json.load(open(TOOL / 'man.json'))['water']

def enc(im, w=960, q=74):
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); b = io.BytesIO(); im.save(b, 'WEBP', quality=q)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

def layers(name, x0=0):
    """Stack one place's painted layers, in the order the walk stacks them, and cut a 1440 x 810 view from x0."""
    out = Image.new('RGB', (1440, 810), PAPER)
    for k, v in man.items():
        if not k.startswith(name + '-') or 'p' not in v: continue
        x, y, w, h = v['p']; im = Image.open(IMG / 'water' / (k + '.webp')).convert('RGBA').resize((round(w), round(h)))
        out.paste(im, (round(x - x0), round(y)), im)
    return out

def scene(name):
    im = Image.open(IMG / (name + '.webp')).convert('RGBA'); out = Image.new('RGB', im.size, PAPER); out.paste(im, (0, 0), im)
    return out

S = {'ghat': layers('bombay'), 'tea': layers('tea', 560), 'rain': layers('rain'), 'jaipur': layers('jaipur'), 'snow': layers('snow', 560),
     'marine': layers('marine'), **{k: scene(k) for k in ('falls', 'holi', 'stall', 'goa', 'matheran', 'dal')}}
def font(f): return 'data:font/woff2;base64,' + base64.b64encode((ROOT / 'home/fonts' / f).read_bytes()).decode()
t = (H / 'board.html').read_text()
t = re.sub(r'\{\{font:(.+?)\}\}', lambda m: font(m[1]), t)
t = t.replace('/*HIM*/', (TOOL / 'him.js').read_text()).replace('/*SCENES*/', 'var SC=' + json.dumps({k: enc(v) for k, v in S.items()}) + ';')
t = t.replace('/*BOARD*/', (H / 'board.js').read_text())
(H / 'index.html').write_text(t); print(len(t) // 1024, 'KB')
