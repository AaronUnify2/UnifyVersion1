# python3 images300-to-pdf.py out.pdf width_mm height_mm a.png b.png ...
# Joins 300 dpi sheet images into one PDF, each page exactly width x height mm (bleed included).
import sys
from PIL import Image
out, wmm, hmm, files = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4:]
W, H = round(wmm / 25.4 * 300), round(hmm / 25.4 * 300)
pages = [Image.open(f).convert('RGB').resize((W, H), Image.LANCZOS) for f in files]
pages[0].save(out, save_all=True, append_images=pages[1:], resolution=300, quality=92)
print(out, len(pages), 'pages', W, 'x', H, 'px')
