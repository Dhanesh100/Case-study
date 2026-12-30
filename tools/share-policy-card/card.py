# -*- coding: utf-8 -*-
"""The Share Policy card on the portfolio home page. Idempotent: run it after any change to card.css or card.js.

    python3 tools/share-policy-card/card.py        # rewrites the three marked blocks in home/index.html

It writes, between <!-- share-policy-card:start --> and <!-- share-policy-card:end -->:
  1. the card's styles (card.css), before </head>
  2. the card itself, first in the work grid
  3. its timeline (card.js), before </body>
The card is live HTML in the shape of the image cards beside it (1180 x 840). Screens come from
share-policy/img/, so nothing is copied and nothing is requested from outside the repo."""
import re, sys, html
import os
S = os.path.dirname(os.path.abspath(__file__)) + '/'
P = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(S.rstrip('/'))), 'home', 'index.html')
IMG = '../share-policy/img/'
# name, screen, pieces (img, x, y, w, z, fx, fy, fs, tap x, tap y or None)
SC = [('Home card', 'home_term', [('el_homecard', 51.98, 46.62, 65.93, .34, -15.5, -4.3, .704, 24, 90.5)]),
      ('Beside the nominee', 'detail_nominee', [('el_nominee', -7.84, 34.04, 107.91, .26, 3.6, -2.0, .855, None, None), ('el_sharebtn', 69.54, 40.86, 35.68, .44, -10.2, -4.0, .476, 50, 50)]),
      ('After purchase', 'success_group', [('el_question', -6.06, 55.06, 105.32, .24, 3.2, -4.3, .885, None, None), ('el_ramesh', -4.47, 59.96, 26.41, .42, 34.9, 4.6, .735, 50, 46), ('el_rohan', 22.48, 59.96, 26.41, .43, 17.5, 4.6, .735, None, None)]),
      ('First visit', 'empty_state', [('el_risk', .83, 29.02, 95.42, .22, 1.5, -1.4, .926, None, None), ('el_sharenow', 38.83, 93.52, 64.08, .46, -1.5, -24.4, .758, 50, 50)])]
STILL = 1
ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 L14 6 M7.5 6 H14 V12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def img(n): return '<img src="%s%s.webp" alt="" loading="lazy" decoding="async">' % (IMG, n)
o = ('<div class="card pre spw" id="sp-card">'
     '<a class="spa" href="../share-policy/v7/" aria-label="CoverSure Share Policy: right place, right moment, right reason to share. 3.2x more people started sharing in the first week after launch. View case study">'
     '<span class="spg">'
     '<span class="t t1"><span class="wm">CoverSure <i>Share Policy</i></span>'
     '<span class="hd"><b>Right place.</b><b>Right moment.</b><b>Right reason</b><b>to share.</b></span>'
     '<span class="ds">Share Policy lets people send their insurance to family. I designed where it shows up, what it says and the share flow.</span></span>'
     '<span class="t t2"><span class="st">')
for i, (n, scr, els) in enumerate(SC):
    o += '<span class="sc%s"><span class="vw">%s</span>' % (' on' if i == STILL else '', img(scr))
    for k, (im, x, y, w, z, fx, fy, fs, tx, ty) in enumerate(els):
        o += '<span class="el" style="--ex:%s;--ey:%s;--ew:%s;--z:%s;--k:%d;--fx:%s;--fy:%s;--fs:%s">%s%s</span>' % (
            x, y, w, z, k, fx, fy, fs, img(im), ('<i class="tp" style="--tx:%s;--ty:%s"></i>' % (tx, ty)) if tx is not None else '')
    o += '</span>'
o += ('</span></span>'
      '<span class="t t3"><b class="n">3.2x</b><span class="l">more people started sharing</span><span class="s">in the first week after launch, against the weekly average before</span></span>'
      '<span class="t t4" data-s="3"><span class="h">Then a short flow, already filled in.</span>'
      '<span class="sh sh1">%s<i class="tp" style="--tx:50;--ty:84"></i></span><span class="sh sh2">%s</span></span>' % (img('share_single'), img('share_success')))
o += '<span class="t t5"><span class="h">7 entry points</span><span class="s">4 moments, 3 always there</span><span class="ls">'
for i, (n, scr, els) in enumerate(SC):
    o += '<i%s>%s</i>' % (' class="on"' if i == STILL else '', n)
o += ('<b></b></span></span>'
      + '</span><span class="cta" aria-hidden="true"><span class="cta-t">View case study</span>' + ARROW + '</span></a>'
      '<button class="sppp" type="button" aria-label="Pause the Share Policy card motion"></button></div>')

A, B = '<!-- share-policy-card:start -->', '<!-- share-policy-card:end -->'
s = open(P).read()
def put(s, block, where, before=True):
    # replace an existing marked block of this kind, else insert at the anchor
    kind = block[:block.index('>') + 1]
    pat = re.compile(re.escape(A) + re.escape(kind) + '.*?' + re.escape(B) + r'\n?', re.S)
    full = A + block + B + '\n'
    if pat.search(s): return pat.sub(lambda m: full, s, count=1)
    assert s.count(where) == 1, (where, s.count(where))
    return s.replace(where, (full + where) if before else (where + full))
s = put(s, '<style id="sp-card-css">\n' + open(S + 'card.css').read() + '</style>', '</head>')
s = put(s, '<script id="sp-card-js">\n' + open(S + 'card.js').read() + '</script>', '</body>')
# the card itself: first in the work grid
cardpat = re.compile(re.escape(A) + r'<div class="card pre spw".*?' + re.escape(B) + r'\n?\s*', re.S)
full = A + o + B + '\n      '
if cardpat.search(s): s = cardpat.sub(lambda m: full, s, count=1)
else:
    w = '<a class="card pre" href="work/kotak/"'
    assert s.count(w) == 1; s = s.replace(w, full + w)
open(P, 'w').write(s)
print('card html', len(o), 'page', len(s))
