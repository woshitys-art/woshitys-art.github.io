"""Blurs and packs the pictures from tools/gallery-still.mjs into img/. Blurred, so that the artworks in it
need not match the ones hanging now: it reads as the hallway coming into focus."""
from PIL import Image, ImageFilter

for name in ('hall-still', 'hall-still-tall'):
    im = Image.open(f'/tmp/{name}.png').convert('RGB')
    w, h = im.size
    im = im.resize((w // 4, h // 4), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3)).resize((w // 2, h // 2), Image.LANCZOS)
    im.save(f'img/{name}.webp', quality=70, method=6)
