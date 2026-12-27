"""Small copies of the project slides, for the screens in the room to show while the full ones load.
Run after changing slides by hand: python3 tools/small.py, then rebuild. Slides added in the editor
have no small copy and simply load in full."""
import json, os
from PIL import Image

names = []
for p in json.load(open('content.json'))['projects']:
    for s in p['slides']:
        im, name = Image.open(s['src']).convert('RGB'), os.path.basename(s['src'])
        im.resize((400, round(400 * im.height / im.width)), Image.LANCZOS).save(f'img/small/{name}', quality=80, method=6)
        names.append(s['src'])
open('src/small.js', 'w').write('// Written by tools/small.py: the slides that have a small copy in img/small.\nexport const SMALL = new Set(' + json.dumps(names, indent=2) + ');\n')
