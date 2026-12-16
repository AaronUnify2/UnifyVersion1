# gags.py — the timing of the five jokes with Boots, in seconds. Change a time
# here and run `python3 gags.py`: it writes the keyframes into src/style.css,
# between the two "gags" lines. Then build as usual.
#
# k(name, rows): rows are (seconds, what it looks like[, how it eases to the
# next]). swap(name, [(from, to), …]) shows a drawing only between those times;
# with out=True it hides it between them instead.
import re
OUT = []
T = 1
def gag(n, seconds, note):
    global T, N
    T, N = seconds, n; OUT.append(f'  /* page {n - 400}: {note} */')
def pc(t): return f'{round(t / T * 100, 2):g}%'
def k(name, rows, ease='ease-in-out', origin=None, box=None):
    cls = f'{name}{N}'
    if origin: OUT.append(f'  .{cls} {{ {"transform-box: fill-box; " if box else ""}transform-origin: {origin}; }}')
    OUT.append(f'  .gag{N} .{cls} {{ animation: gag-{cls} {T}s {ease} both; }}')
    body = ' '.join(f'{pc(r[0])} {{ {r[1]}{"; animation-timing-function: " + r[2] if len(r) > 2 else ""} }}' for r in rows)
    OUT.append(f'  @keyframes gag-{cls} {{ {body} }}')
def tr(v): return 'transform: ' + (v or 'none')
def swap(name, spans, out=False):
    on, off = ('0', '1') if out else ('1', '0')
    rows = {0: off}
    for a, b in spans: rows[a] = on; rows[b] = off
    cls = f'{name}{N}'
    if not out: OUT.append(f'  .{cls} {{ opacity: 0; }}')
    OUT.append(f'  .gag{N} .{cls} {{ animation: gag-{cls} {T}s step-end both; }}')
    OUT.append(f'  @keyframes gag-{cls} {{ ' + ' '.join(f'{pc(t)} {{ opacity: {v}; }}' for t, v in sorted(rows.items())) + ' }')
def steps(a, b, d=.15):
    # the times at which the second step of a walk is shown
    r = []; t = a + d
    while t < b - .02: r.append((round(t, 3), round(min(t + d, b), 3))); t += 2 * d
    return r

# ---- page 19 ----
# The sign creaks. Boots reads it ("hmm?"), then strolls under the gate and up
# the path ("la la la"). "Oh!" Back he comes, straightens the sign ("there."),
# and goes back to his place. It slips crooked again.
gag(419, 6.6, 'the creaky sign')
k('sign', [(0, tr('')), (.2, tr('rotate(16deg)')), (.45, tr('rotate(-12deg)')), (.7, tr('rotate(7deg)')), (.95, tr('rotate(-3deg)')), (1.15, tr('')), (4.5, tr('')), (4.78, tr('rotate(-20deg)')), (4.98, tr('rotate(-13deg)')), (5.85, tr('rotate(-13deg)'), 'ease-in'), (6.05, tr('rotate(9deg)')), (6.25, tr('rotate(-5deg)')), (6.42, tr('rotate(2deg)')), (6.6, tr(''))])
k('go', [(0, tr('')), (1.55, tr(''), 'linear'), (2.2, tr('translate(-176px, -38px)')), (4.0, tr('translate(-176px, -38px)')), (4.4, tr('translate(-79px, 9px)')), (5.3, tr('translate(-79px, 9px)'), 'linear'), (5.8, tr('')), (6.6, tr(''))])
k('duck', [(0, tr('')), (2.1, tr('')), (2.32, tr('scale(1, .3)')), (4.0, tr('scale(-1, .3)')), (4.2, tr('scale(-1, 1)')), (4.39, tr('scale(-1, 1)')), (4.4, tr('scale(1, .72)')), (4.5, tr('scale(1, .7)')), (4.78, tr('scale(1, 1)')), (4.98, tr('scale(1, .9)')), (5.29, tr('scale(1, .9)')), (5.3, tr('scale(-1, 1)')), (5.84, tr('scale(-1, 1)')), (5.94, tr('')), (6.6, tr(''))], origin='824px 788px')
swap('gone', [(2.32, 4.0)], out=True)
swap('walkB', steps(1.55, 2.32) + steps(4.0, 4.4) + steps(5.3, 5.8))
swap('walkA', steps(1.55, 2.32) + steps(4.0, 4.4) + [(4.4, 5.3)] + steps(5.3, 5.8), out=True)
swap('reach', [(4.4, 5.3)])
swap('look', [(6.0, 6.5)])
k('tilt', [(0, tr('')), (.75, tr('')), (.95, tr('rotate(-15deg)')), (1.35, tr('rotate(-15deg)')), (1.55, tr('')), (6.6, tr(''))], origin='50% 85%', box=1)
swap('in', [(2.32, 4.0)])
k('path', [(0, tr('translate(646px, 742px) scale(1.15, .35)')), (2.32, tr('translate(646px, 742px) scale(1.15, .35)')), (2.5, tr('translate(640px, 730px) scale(1.1)'), 'linear'), (3.3, tr('translate(603px, 628px) scale(.74)')), (3.6, tr('translate(603px, 628px) scale(.74)'), 'ease-in'), (3.86, tr('translate(640px, 730px) scale(1.1)')), (4.0, tr('translate(646px, 742px) scale(1.15, .35)')), (6.6, tr('translate(646px, 742px) scale(1.15, .35)'))], origin='0 0')
swap('back', [(0, 3.36)])
swap('front', [(3.36, 4.0)])
k('sway', [(0, tr(''))] + [(round(2.5 + i * .16, 2), tr(f'rotate({(-5, 5)[i % 2]}deg) translateY({(-3, 0)[i % 2]}px)')) for i in range(6)] + [(3.36, tr('')), (6.6, tr(''))], origin='0 0')

css = '  /* gags: written by gags.py; change the times there, not here */\n' + '\n'.join(OUT) + '\n  /* end of gags */\n'
p = 'src/style.css'; s = open(p).read()
if '/* gags: written' in s: s = re.sub(r'  /\* gags: written.*?/\* end of gags \*/\n', lambda m: css, s, flags=re.S)
else:
    i = s.index('  @media (prefers-reduced-motion: reduce) {\n'); s = s[:i] + css + s[i:]
open(p, 'w').write(s); print(len(OUT), 'lines written')
