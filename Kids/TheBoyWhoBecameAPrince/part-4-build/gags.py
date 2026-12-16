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

# ---- page 21 ----
# "RAAAH!" A button flies off his coat, hits the ceiling, and bounces over to
# Boots, who is yawning. He stretches, and bats it straight back: "plink!"
gag(421, 4.8, 'the flying button')
k('shake', [(0, tr(''))] + [(round(.08 + i * .08, 2), tr(('translate(-5px, 2px) rotate(-.6deg)', 'translate(5px, -2px) rotate(.6deg)')[i % 2])) for i in range(12)] + [(1.1, tr('')), (2.78, tr(''), 'ease-out'), (2.86, tr('translate(5px, 2px) rotate(.8deg)')), (3.05, tr('')), (4.8, tr(''))])
swap('roarface', [(0.02, 1.1)]); swap('downface', [(2.95, 4.5)])
swap('hole', [(.36, 2.78)]); swap('fly', [(.36, 2.78)])
k('flyx', [(0, tr('translateX(652px)')), (.36, tr('translateX(652px)')), (1.2, tr('translateX(430px)')), (2.38, tr('translateX(298px)')), (2.78, tr('translateX(652px)')), (4.8, tr('translateX(652px)'))], ease='linear')
UP, DOWN = 'cubic-bezier(.2, .6, .4, 1)', 'cubic-bezier(.6, 0, .8, .4)'
k('flyy', [(0, tr('translateY(357px)')), (.36, tr('translateY(357px)'), UP), (.72, tr('translateY(44px)'), DOWN), (1.2, tr('translateY(772px)'), UP), (1.6, tr('translateY(570px)'), DOWN), (2.0, tr('translateY(772px)'), UP), (2.38, tr('translateY(640px)'), UP), (2.66, tr('translateY(330px)'), DOWN), (2.78, tr('translateY(357px)')), (4.8, tr('translateY(357px)'))])
k('spin', [(0, tr('scale(.5)')), (.36, tr('scale(.5)')), (.6, tr('rotate(-200deg) scale(1.1)')), (2.38, tr('rotate(-900deg) scale(1.1)')), (2.6, tr('rotate(-500deg) scale(1)')), (2.78, tr('rotate(0deg) scale(.5)')), (4.8, tr('scale(.5)'))], ease='linear')
swap('still', [(1.1, 3.6)], out=True); swap('yawn', [(1.1, 3.6)])
swap('armsA', [(1.1, 2.3), (3.3, 3.6)]); swap('armsB', [(2.3, 2.46), (3.16, 3.3)]); swap('armsC', [(2.46, 3.16)])
k('nod', [(0, tr('')), (1.1, tr('')), (1.6, tr('rotate(-9deg) translateY(-1px)')), (2.3, tr('rotate(-9deg) translateY(-1px)')), (2.5, tr('rotate(7deg) translateY(-3px)')), (3.1, tr('rotate(7deg) translateY(-3px)')), (3.55, tr('')), (4.8, tr(''))], origin='0 -108px')
k('maw', [(0, tr('scale(.5, .1)')), (1.1, tr('scale(.5, .1)')), (1.6, tr('scale(.9, .8)')), (2.3, tr('scale(1, 1)')), (2.5, tr('scale(1.2, 1.2)')), (3.1, tr('scale(1.2, 1.2)')), (3.55, tr('scale(.5, .1)')), (4.8, tr('scale(.5, .1)'))], origin='0 -121px')

# ---- page 24 ----
# Boots slides a book out ("ooh!") and reads it, while the rest drop into the
# gap and wobble. The ogre's feet come down, THUMP! "Shh," says Boots, and puts
# the book back. Up go the feet again: "hmph!"
gag(424, 6.4, 'the wobbling books')
k('step', [(0, tr('')), (.14, tr('translate(30px, 0) rotate(2deg)')), (.55, tr('translate(-96px, 0)')), (4.5, tr('translate(-96px, 0)')), (4.95, tr('translate(26px, 0) rotate(2deg)')), (5.2, tr('')), (6.4, tr(''))], origin='394px 790px')
swap('tiptoe', [(.55, 4.5)], out=True); swap('sat', [(.55, 4.5)])
swap('reading', [(0, 3.65)]); swap('shh', [(3.65, 4.5)])
k('hop', [(0, tr('')), (2.9, tr(''), 'ease-out'), (3.05, tr('translateY(-40px)'), 'ease-in'), (3.2, tr(''), 'ease-out'), (3.27, tr('translateY(-9px)'), 'ease-in'), (3.34, tr('')), (6.4, tr(''))])
k('pull', [(0, tr('')), (.14, tr('')), (.55, tr('translate(-400px, 110px) rotate(-12deg) scale(.45)')), (4.5, tr('translate(-400px, 110px) rotate(-12deg) scale(.45)')), (4.95, tr('')), (6.4, tr(''))], origin='50% 50%', box=1)
swap('book', [(.55, 4.5)], out=True)
D = 'translateY(56px) '
k('up', [(0, tr('')), (.42, tr(''), 'ease-in'), (.56, tr(D)), (.64, tr('translateY(47px)')), (.72, tr(D)), (1.0, tr(D + 'rotate(-2.5deg)')), (1.35, tr(D + 'rotate(3deg)')), (1.7, tr(D + 'rotate(-4deg)')), (2.05, tr(D + 'rotate(5deg)')), (2.4, tr(D + 'rotate(-6deg)')), (2.75, tr(D + 'rotate(3deg)')), (4.6, tr(D + 'rotate(3deg)')), (4.78, tr('translateY(-10px)')), (4.95, tr('translateY(-10px)'), 'ease-in'), (5.05, tr('')), (5.48, tr('')), (5.54, tr('scale(1.01, .98)')), (5.66, tr('')), (6.4, tr(''))], origin='706px 598px')
swap('soles', [(2.82, 5.22)], out=True); swap('legs', [(2.82, 5.22)])
for side, q in (('L', -1), ('R', 1)):
    away = f'translate({q * 90}px, 150px) rotate({q * 24}deg) scale(.9, .42)'
    k(f'foot{side}', [(0, tr('')), (2.5, tr('')), (2.66, tr('translateY(-24px)'), 'ease-in'), (2.82, tr(away)), (5.22, tr(away), 'ease-out'), (5.4, tr('translateY(-26px)'), 'ease-in'), (5.5, tr('scale(1.04, .95)')), (5.64, tr('')), (6.4, tr(''))], origin='0 0')
k('land', [(0, tr('')), (2.82, tr('translateY(-70px)'), 'ease-in'), (2.9, tr('scale(1.03, .93)')), (3.06, tr('')), (5.08, tr(''), 'ease-in'), (5.22, tr('translateY(-70px)')), (6.4, tr('translateY(-70px)'))], origin='706px 780px')
k('jolt', [(0, tr('')), (2.88, tr('')), (2.93, tr('translateY(9px)')), (3.02, tr('translateY(-8px)')), (3.11, tr('translateY(5px)')), (3.2, tr('translateY(-3px)')), (3.3, tr('')), (6.4, tr(''))])
swap('cross', [(2.88, 3.7)]); swap('hush', [(3.7, 5.22)])

# ---- page 28 ----
# The rail sags, Boots swings on it, and it springs straight: BOING! (The
# bending is in swing428, in src/64-house.js.)
gag(428, 5, 'the swinging curtains')
swap('shut', [(3.2, 3.75), (4.2, 4.95)])

# ---- page 31 ----
# Lick, lick… HIC! Out comes a squeak in a bubble, and the hat jumps. The
# ogre's moustache is on Boots's lip. He admires it, and wipes it off.
gag(431, 6.3, 'the hiccup')
swap('licks', [(1.15, 6)], out=True)
swap('wide', [(1.15, 2.65), (3.8, 4)]); swap('vain', [(2.65, 3.8)]); swap('wipe', [(4, 4.7)]); swap('polite', [(4.7, 6)])
k('hic', [(0, tr('')), (1.15, tr('')), (1.44, tr('scale(1.05, .9)'), 'ease-out'), (1.6, tr('translateY(-30px) scale(.95, 1.1)'), 'ease-in'), (1.8, tr('scale(1.07, .88)')), (1.95, tr('')), (2.2, tr(''), 'ease-out'), (2.28, tr('translateY(-5px)')), (2.38, tr('')), (6.3, tr(''))], origin='0 0')
k('hat', [(0, tr('')), (1.5, tr(''), 'ease-out'), (1.84, tr('translate(16px, -170px) rotate(200deg)'), 'ease-in'), (2.14, tr('rotate(360deg)'), 'ease-out'), (2.24, tr('translateY(-14px) rotate(360deg)'), 'ease-in'), (2.34, tr('rotate(360deg)')), (6.3, tr('rotate(360deg)'))], origin='0 0')
OUT.append('  .bubble431 { opacity: 0; }')
k('bubble', [(0, 'opacity: 0; transform: translate(10px, -168px) scale(.1)'), (1.54, 'opacity: 0; transform: translate(10px, -168px) scale(.1)'), (1.56, 'opacity: 1; transform: translate(10px, -168px) scale(.1)', 'ease-out'), (1.85, 'opacity: 1; transform: translate(92px, -196px) scale(1)'), (2.3, 'opacity: 1; transform: translate(116px, -218px) scale(.96)'), (2.8, 'opacity: 1; transform: translate(106px, -262px) scale(1.02)', 'ease-out'), (2.92, 'opacity: 0; transform: translate(106px, -266px) scale(1.3)'), (6.3, 'opacity: 0; transform: translate(10px, -168px) scale(.1)')], origin='0 0')
swap('lip', [(2.2, 4.6)])
k('tache', [(0, tr('scale(0)')), (2.2, tr('scale(0)'), 'ease-out'), (2.36, tr('scale(1.35)')), (2.48, tr('scale(1)')), (2.75, tr('')), (2.85, tr('rotate(-9deg)')), (2.95, tr('rotate(8deg)')), (3.05, tr('rotate(-7deg)')), (3.15, tr('')), (4.12, tr('')), (4.3, tr('translate(-20px, 2px) rotate(-28deg)')), (4.6, tr('translate(-48px, 40px) rotate(-120deg)')), (6.3, tr('scale(0)'))], origin='0 -65px')
k('sweep', [(0, tr('')), (4.0, tr('rotate(8deg) scale(1, .9)')), (4.12, tr('')), (4.3, tr('rotate(-42deg) scale(1.2)')), (4.45, tr('')), (4.58, tr('rotate(-36deg) scale(1.2)')), (4.7, tr('rotate(6deg) scale(1, .85)')), (6.3, tr(''))], origin='12px -40px')
k('nod', [(0, tr('')), (4.9, tr('')), (5.15, tr('translateY(7px)')), (5.5, tr('translateY(7px)')), (5.8, tr('')), (6.3, tr(''))])

css = '  /* gags: written by gags.py; change the times there, not here */\n' + '\n'.join(OUT) + '\n  /* end of gags */\n'
p = 'src/style.css'; s = open(p).read()
if '/* gags: written' in s: s = re.sub(r'  /\* gags: written.*?/\* end of gags \*/\n', lambda m: css, s, flags=re.S)
else:
    i = s.index('  @media (prefers-reduced-motion: reduce) {\n'); s = s[:i] + css + s[i:]
open(p, 'w').write(s); print(len(OUT), 'lines written')
