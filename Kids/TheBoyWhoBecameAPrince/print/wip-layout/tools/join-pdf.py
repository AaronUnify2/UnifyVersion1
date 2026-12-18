# python3 join-pdf.py out.pdf bleed_mm a.pdf b.pdf ... : joins PDFs and marks each page's trim and
# bleed boxes for the print shop (TrimBox = page less the bleed all round, BleedBox = the page).
import sys
from pypdf import PdfWriter
from pypdf.generic import RectangleObject
out, bleed, files = sys.argv[1], float(sys.argv[2]) / 25.4 * 72, sys.argv[3:]
w = PdfWriter()
for f in files: w.append(f)
for p in w.pages:
    x0, y0, x1, y1 = [float(v) for v in p.mediabox]
    p.bleedbox = RectangleObject([x0, y0, x1, y1])
    p.trimbox = RectangleObject([x0 + bleed, y0 + bleed, x1 - bleed, y1 - bleed])
w.add_metadata({'/Title': 'The Boy Who Became a Prince - print sample'})
w.write(out)
print(out, len(w.pages), 'pages; trim box', [round(float(v), 1) for v in w.pages[0].trimbox])
