#!/usr/bin/env python3
"""Prepara un'immagine per l'atlante: file ridimensionato + miniatura in t/ accanto.

Uso:
  python3 tools/optimize-image.py SORGENTE USCITA [--crop x0,y0,x1,y1] [--max 1800] [--q 82]

Esempio:
  python3 tools/optimize-image.py ~/Scaricati/originale.jpg assets/img/san-marco/nome.jpg --crop 36,26,1888,1424

Scrive USCITA (lato lungo <= --max, JPEG progressivo) e <cartella>/t/<nome> (lato lungo 520 px).
Stampa larghezza e altezza da copiare in `w` e `h` della voce in data/<luogo>/media.js.
Richiede Pillow (pip install pillow)."""
import argparse
import os
import sys

from PIL import Image


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('sorgente')
    ap.add_argument('uscita')
    ap.add_argument('--crop', help='x0,y0,x1,y1 in pixel della sorgente (taglia i bordi)')
    ap.add_argument('--max', type=int, default=1800, help='lato lungo massimo in pixel (default 1800)')
    ap.add_argument('--q', type=int, default=82, help='qualità JPEG del file grande (default 82)')
    a = ap.parse_args()

    im = Image.open(a.sorgente).convert('RGB')
    if a.crop:
        box = tuple(int(v) for v in a.crop.split(','))
        if len(box) != 4:
            sys.exit('--crop vuole quattro numeri: x0,y0,x1,y1')
        im = im.crop(box)
    w, h = im.size
    s = min(1.0, a.max / max(w, h))
    if s < 1:
        im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)

    outdir = os.path.dirname(os.path.abspath(a.uscita))
    os.makedirs(os.path.join(outdir, 't'), exist_ok=True)
    im.save(a.uscita, 'JPEG', quality=a.q, optimize=True, progressive=True)
    t = im.copy()
    t.thumbnail((520, 520), Image.LANCZOS)
    t.save(os.path.join(outdir, 't', os.path.basename(a.uscita)), 'JPEG', quality=76, optimize=True, progressive=True)

    print(f'{a.uscita}: w: {im.size[0]}, h: {im.size[1]}  ({os.path.getsize(a.uscita) // 1024} KB)')


if __name__ == '__main__':
    main()
