# python3 sheet.py out.png title in1.png in2.png ... : tiles screenshots, each labelled with its file's size suffix
import sys
from PIL import Image, ImageDraw, ImageFont
out, title, files = sys.argv[1], sys.argv[2], sys.argv[3:]
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
H = 420
ims = []
for f in files:
    im = Image.open(f).convert('RGB'); k = H / im.height
    ims.append((f.rsplit('-', 1)[1][:-4], im.resize((int(im.width * k), H), Image.LANCZOS)))
cols, x, y, rows, rowh = 3, 0, 40, [], 0
W = 0; pos = []
for n, (lab, im) in enumerate(ims):
    if n % cols == 0 and n: x = 0; y += H + 40
    pos.append((x, y)); x += im.width + 16; W = max(W, x)
sheet = Image.new('RGB', (W, y + H + 40), '#333')
d = ImageDraw.Draw(sheet)
d.text((10, 8), title, fill='white', font=font)
for (lab, im), (x, y) in zip(ims, pos):
    sheet.paste(im, (x, y + 30)); d.text((x + 4, y + 4), lab, fill='#ffd27a', font=font)
sheet.save(out)
