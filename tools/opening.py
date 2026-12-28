"""Packs the pictures from tools/opening.mjs into img/, and a blurred thumbnail of each into css/site.css,
so that something is there with the very first paint. The film goes into img/opening.webm and .mp4."""
import base64, io, re, subprocess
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

# Colours as the browsers expect them for video (bt709), or the harbour would change shade when the 3D takes over
color = ['-vf', 'format=gbrp,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv']
take = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '24', '-i', '/tmp/opening/%04d.jpg', *color, '-an']
runs = [subprocess.Popen([*take, *how]) for how in (
    ['-c:v', 'libvpx-vp9', '-crf', '34', '-b:v', '0', '-row-mt', '1', '-cpu-used', '2', '-g', '300', 'img/opening.webm'],
    ['-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-tune', 'film', '-movflags', '+faststart', 'img/opening.mp4'])]
assert not any(r.wait() for r in runs)
