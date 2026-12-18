# python3 sheet.py OUT.jpg "Title" COLS THUMB_W file1 file2 ...
# Tiles screenshots into a contact sheet, each labelled with its file name.
import sys, os
from PIL import Image, ImageDraw, ImageFont
out, title, cols, tw, files = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5:]
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
big = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
ims = []
for f in files:
    im = Image.open(f).convert('RGB')
    k = tw / im.width
    ims.append((os.path.splitext(os.path.basename(f))[0], im.resize((tw, round(im.height * k)), Image.LANCZOS)))
th = max(im.height for _, im in ims)
rows = (len(ims) + cols - 1) // cols
gap, lab, top = 12, 24, 44
W = cols * (tw + gap) + gap
H = top + rows * (th + lab + gap) + gap
sheet = Image.new('RGB', (W, H), '#2a2a2a')
d = ImageDraw.Draw(sheet)
d.text((gap, 8), title, fill='white', font=big)
for n, (name, im) in enumerate(ims):
    x = gap + (n % cols) * (tw + gap)
    y = top + (n // cols) * (th + lab + gap)
    d.text((x + 2, y + 2), name, fill='#ffd27a', font=font)
    sheet.paste(im, (x, y + lab))
sheet.save(out, quality=88)
print(out, sheet.size)
