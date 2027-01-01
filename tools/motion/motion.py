# -*- coding: utf-8 -*-
"""Page transitions, one system for every page that has it. Idempotent: run it after any rebuild of these pages.

    python3 tools/motion/motion.py

Preview (2 Jan 2027): home/, home/v3/ (the walk), share-policy/v7/ and the Policy Portfolio page (index.html). The six home/work/
pages keep add-ux.py's plain crossfade and loader until Dhanesh approves; then add them to PAGES.

What it writes into each page, between <!-- motion:start --> and <!-- motion:end -->, just before </head>
(after add-ux.py's block, so its reduced-motion rule doesn't switch transitions off):
  1. Native cross-document view transitions (CSS only; no library). The old page fades out in 160 ms while the
     new one rises 12px into place. The header holds still and only its contents cross-fade.
  2. The Share Policy card's blue tile on home grows into the Share Policy hero; Back shrinks the hero into the
     tile again. Each page's CSS runs the arrival half, so the two directions mirror each other.
  3. The loader shows on the first page of a visit only (add-ux.py's #ldr); later pages arrive straight away.
  4. Same-site links are fetched on hover (speculation rules), so the new page is ready when the click lands.
Reduced motion: no morph and no rise, only a 150 ms crossfade. Browsers without cross-document view
transitions (Firefox today) load the page as before."""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A, B = '<!-- motion:start -->', '<!-- motion:end -->'
BLUE = '#2456d6'   # Share Policy's --blue, the tile and the hero

# page: (header selector, Share Policy shape selector or None, how this page's arrival ends the morph)
PAGES = {
    'home/index.html':            ('.hdr',     '#sp-card .t1', 'card'),
    'share-policy/v7/index.html': ('.hdr',     '.hero',        'page'),
    'index.html':                 ('.v15-hdr', None,           None),
    'home/v3/index.html':         ('.hdr',     '.spc .box',    'card'),
}

BASE = '''@view-transition{navigation:auto}
%(hdr)s{view-transition-name:mt-hdr}
html.mt-seen #ldr{display:none}
::view-transition-old(root){animation:mt-out .16s cubic-bezier(.3,0,1,1) both}
::view-transition-new(root){animation:mt-rise .36s cubic-bezier(.16,1,.3,1) .05s both}
::view-transition-group(mt-hdr){animation-duration:.3s;animation-timing-function:cubic-bezier(.2,.8,.2,1)}
@keyframes mt-out{to{opacity:0}}
@keyframes mt-fade{from{opacity:0}}
@keyframes mt-rise{from{opacity:0;transform:translateY(12px)}}'''

MORPH = '''
%(sp)s{view-transition-name:mt-sp}
::view-transition-group(mt-sp){animation-duration:.46s;animation-timing-function:cubic-bezier(.2,.8,.2,1)}
::view-transition-image-pair(mt-sp){background:%(blue)s;overflow:clip;animation:mt-r .46s cubic-bezier(.2,.8,.2,1) both}
::view-transition-old(mt-sp),::view-transition-new(mt-sp){width:100%%;height:100%%;object-fit:none;object-position:0 0}
::view-transition-old(mt-sp){animation:mt-out .14s linear both}
::view-transition-new(mt-sp){animation:mt-fade .26s ease-out .2s both}
@keyframes mt-r{from{border-radius:%(r0)s}to{border-radius:%(r1)s}}'''

CALM = '''
@media (prefers-reduced-motion:reduce){
  @view-transition{navigation:auto}
  %(names)s{view-transition-name:none}
  ::view-transition-old(root){animation:mt-out .15s linear both}
  ::view-transition-new(root){animation:mt-fade .15s linear both}
}'''

SEEN = "<script>try{if(sessionStorage.getItem('mt-seen'))document.documentElement.classList.add('mt-seen');sessionStorage.setItem('mt-seen','1')}catch(e){}</script>"
RULES = '<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>'


def block(hdr, sp, end):
    css = BASE % dict(hdr=hdr)
    names = hdr
    if sp:
        r0, r1 = ('0', '20px') if end == 'card' else ('20px', '0')
        css += MORPH % dict(sp=sp, blue=BLUE, r0=r0, r1=r1)
        names += ',' + sp
    css += CALM % dict(names=names)
    return A + '\n<style id="mt-css">\n' + css + '\n</style>\n' + SEEN + '\n' + RULES + '\n' + B


for rel, (hdr, sp, end) in PAGES.items():
    path = os.path.join(ROOT, rel)
    s = open(path).read()
    s = re.sub(r'\n?' + re.escape(A) + r'.*?' + re.escape(B), '', s, flags=re.S)
    assert s.count('</head>') == 1, rel
    s = s.replace('</head>', block(hdr, sp, end) + '\n</head>', 1)
    open(path, 'w').write(s)
    print('%-28s header %s%s' % (rel, hdr, ', morph ' + sp if sp else ''))
