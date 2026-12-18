# python3 pdfimgs.py file.pdf : lists every raster image in a PDF (width x height, colour, bytes),
# including ones pdfimages skips (inside patterns), and the effective resolution if the page is known.
import re, sys
from collections import Counter
data = open(sys.argv[1], 'rb').read()
c = Counter(); total = 0
for m in re.finditer(rb'/Subtype\s*/Image\s*/Width (\d+)\s*/Height (\d+)\s*/ColorSpace /(\w+)(.*?)/Length (\d+)', data, re.S):
    c[(int(m.group(1)), int(m.group(2)), m.group(3).decode())] += 1; total += int(m.group(5))
for k, v in sorted(c.items(), key=lambda kv: -kv[0][0] * kv[0][1]): print(f'{v} x {k[0]}x{k[1]} {k[2]}')
print('image bytes', total, 'of', len(data))
