# Chromium redondea el alto de la página y deja una línea blanca abajo: se recorta a 1200 x 675 pt
from pypdf import PdfReader, PdfWriter
from pypdf.generic import RectangleObject
f = __file__.rsplit('/', 1)[0] + '/mmilo-manual-de-marca.pdf'
w = PdfWriter(clone_from=PdfReader(f))
for p in w.pages:
    h = float(p.mediabox.height)
    for k in ('mediabox', 'cropbox', 'trimbox', 'bleedbox', 'artbox'):
        setattr(p, k, RectangleObject((0, h - 674.8, 1200, h)))
w.add_metadata({'/Title': 'Manual de marca de mmilo'})
w.write(f)
