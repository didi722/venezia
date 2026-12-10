#!/bin/bash
# Scarica i font Google (OFL) in assets/fonts e genera assets/css/fonts.css con URL locali.
# Uso: bash tools/fetch-fonts.sh
set -e
cd "$(dirname "$0")/.."
CSS_URL="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Alegreya+Sans:wght@400;500;700&display=swap"
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
mkdir -p assets/fonts
curl -sf -A "$UA" "$CSS_URL" -o /tmp/fonts-remote.css
python3 - <<'PY'
import re, urllib.request, os
css = open('/tmp/fonts-remote.css').read()
blocks = re.findall(r'/\* ([a-z\-]+) \*/\s*(@font-face \{.*?\})', css, re.S)
out = ["/* Generato da tools/fetch-fonts.sh. Font OFL: Cormorant Garamond, Alegreya Sans. */"]
for subset, b in blocks:
    if subset not in ('latin', 'latin-ext'):
        continue
    url = re.search(r'url\((https[^)]+)\)', b).group(1)
    fam = re.search(r"font-family: '([^']+)'", b).group(1).replace(' ', '')
    wt = re.search(r'font-weight: (\d+)', b).group(1)
    st = re.search(r'font-style: (\w+)', b).group(1)
    name = f"{fam}-{wt}{'i' if st=='italic' else ''}-{subset}.woff2"
    path = os.path.join('assets/fonts', name)
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={'User-Agent': 'VeneziaAtlas/0.1'})
        open(path, 'wb').write(urllib.request.urlopen(req, timeout=30).read())
    out.append(re.sub(r'url\([^)]+\) format\(\'woff2\'\)', f"url('../fonts/{name}') format('woff2')", b))
open('assets/css/fonts.css', 'w').write("\n".join(out) + "\n")
print(len(out) - 1, "font faces")
PY
