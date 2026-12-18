# python3 compare.py : the comparison image for Aaron (columns: today, A, B, C; rows: three pages)
import json
from PIL import Image, ImageDraw, ImageFont
L = '/tmp/claude-0/s/651394954239/scratchpad/layout/'
M = json.load(open(L + 'reports/metrics.json'))
bold = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 40)
big = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 56)
reg = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 32)
cols = [('today', 'base', 'Today'), ('optA', 'optA', 'A  Words beside the picture'),
        ('optB', 'optB', 'B  Words under the picture'), ('optC', 'optC', 'C  Picture and diagram side by side')]
rows = [('p1-s8', 'part-1', 'Part One, page 8'), ('p2-s20', 'part-2', 'Part Two, page 19 (the map)'), ('p4-s7', 'part-4', 'Part Four, page 6 (longest words)')]
CW, CH, GAP, HEAD, CAP = 1240, 775, 30, 170, 64
W = len(cols) * CW + (len(cols) + 1) * GAP
H = HEAD + len(rows) * (CH + CAP + 60) + 40
img = Image.new('RGB', (W, H), '#231710')
d = ImageDraw.Draw(img)
d.text((GAP, 24), 'The Boy Who Became a Prince: sideways tablet layouts (1280 x 800, Android font)', fill='#f3e4c3', font=big)
for c, (key, mkey, title) in enumerate(cols):
    x = GAP + c * (CW + GAP)
    d.text((x, HEAD - 62), title, fill='#ffd27a', font=bold)
for r, (shot, part, rtitle) in enumerate(rows):
    y = HEAD + r * (CH + CAP + 60)
    d.text((GAP, y + 4), rtitle, fill='#e9d8b0', font=reg)
    for c, (key, mkey, title) in enumerate(cols):
        x = GAP + c * (CW + GAP)
        im = Image.open(f'{L}shots/x2-{key}-{shot}.png').convert('RGB').resize((CW, CH), Image.LANCZOS)
        img.paste(im, (x, y + 50))
        m = M[f'{mkey} {part}']
        dia = f"diagram {m['plate']} px wide" if m['plate'] else 'DIAGRAM LEFT OUT'
        d.text((x, y + 50 + CH + 10), f"picture {m['pic']} px  ·  {dia}  ·  words {m['fs']} px", fill='#ff8a7a' if not m['plate'] else '#f3e4c3', font=reg)
img.save(L + 'compare-options.jpg', quality=88)
img.resize((W // 2, H // 2), Image.LANCZOS).save(L + 'compare-options-small.jpg', quality=88)
print(img.size)
