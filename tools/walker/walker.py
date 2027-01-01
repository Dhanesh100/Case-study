# -*- coding: utf-8 -*-
"""The walker on the portfolio home page. Idempotent: run it after any change to walker.css or walker.js.

    python3 tools/walker/walker.py        # rewrites the three marked blocks in home/index.html

Dhanesh (2 Jan 2027): "i like to walk a lot, i do solo trip so can walk anywhere and everywhere in my trip.
i can walk 15km easily everyday on my trip. so add charector that walk with everyscroll and move on home page."

It writes, between <!-- walker:start --> and <!-- walker:end -->:
  1. the styles (walker.css), before </head>
  2. the figure and its tag, just after <body>
  3. the script (walker.js), before </body>
The figure is an inline SVG drawn for this page: no image, no request."""
import os, re, sys

S = os.path.dirname(os.path.abspath(__file__)) + '/'
P = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(S.rstrip('/'))), 'home', 'index.html')
A, B = '<!-- walker:start -->', '<!-- walker:end -->'

FIG = ('<div id="wk" aria-hidden="true"><svg viewBox="0 0 48 74" fill="none" stroke-linecap="round" stroke-linejoin="round">'
       '<ellipse id="wk-sh" class="wk-sh" cx="23" cy="71.6" rx="8" ry="1.6"/>'
       '<polyline id="wk-fa" class="wk-far" stroke-width="5" points="25,23 25,34 26.7,43.8"/>'
       '<polyline id="wk-fl" class="wk-far" stroke-width="6" points="23,40 23,54 23,68"/>'
       '<g id="wk-up">'
       '<rect class="wk-pack" x="12.5" y="20.5" width="10" height="17" rx="3.5"/>'
       '<line class="wk-ink" stroke-width="9" x1="23" y1="40" x2="25.5" y2="20.5"/>'
       '<line class="wk-strap" stroke-width="2" x1="27.2" y1="21.5" x2="22.6" y2="33.5"/>'
       '<circle class="wk-body" cx="27" cy="10.5" r="6"/>'
       '<path class="wk-pack" d="M20.9 9.6a6.1 6.1 0 0 1 12.2 0z"/>'
       '<line class="wk-ink" stroke-width="2.2" x1="31.5" y1="9.6" x2="36" y2="10.2"/>'
       '</g>'
       '<polyline id="wk-nl" class="wk-ink" stroke-width="6" points="23,40 23,54 23,68"/>'
       '<polyline id="wk-na" class="wk-ink" stroke-width="5" points="25,23 25,34 26.7,43.8"/>'
       '</svg></div><div id="wk-t" aria-hidden="true"></div>')


def put(s, kind, block, where, before=True):
    """replace an existing marked block of this kind, else insert at the anchor"""
    pat = re.compile(re.escape(A) + re.escape(kind) + '.*?' + re.escape(B) + r'\n?', re.S)
    full = A + block + B + '\n'
    if pat.search(s): return pat.sub(lambda m: full, s, count=1)
    if where.startswith('<body'):
        m = re.search(r'<body[^>]*>\n?', s); return s[:m.end()] + full + s[m.end():]
    assert s.count(where) == 1, (where, s.count(where))
    return s.replace(where, (full + where) if before else (where + full))


s = open(P).read()
s = put(s, '<style id="wk-css">', '<style id="wk-css">\n' + open(S + 'walker.css').read() + '</style>', '</head>')
s = put(s, '<div id="wk"', FIG, '<body')
s = put(s, '<script id="wk-js">', '<script id="wk-js">\n' + open(S + 'walker.js').read() + '</script>', '</body>')
open(P, 'w').write(s)
print('walker written to', os.path.relpath(P))
