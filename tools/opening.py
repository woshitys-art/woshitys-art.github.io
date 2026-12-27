"""Packs the pictures from tools/opening.mjs into img/, and a blurred thumbnail of each into css/site.css,
so that something is there with the very first paint."""
import base64, io, re
from PIL import Image

css = open('css/site.css').read()
for name, small in (('opening', (40, 19)), ('opening-tall', (18, 24))):
    im = Image.open(f'/tmp/{name}.png').convert('RGB')
    im.save(f'img/{name}.webp', quality=62, method=6)
    out = io.BytesIO()
    im.resize(small, Image.LANCZOS).save(out, 'WEBP', quality=60, method=6)
    data = 'data:image/webp;base64,' + base64.b64encode(out.getvalue()).decode()
    css, n = re.subn(r'(url\(\.\./img/' + name + r'\.webp\) center / cover, )url\([^)]*\)', lambda m: f'{m[1]}url({data})', css)
    assert n == 1, name
open('css/site.css', 'w').write(css)
