# Tang Yan Sheng's Portfolio

Personal portfolio website of Tang Yan Sheng, Business Administration student at Singapore Polytechnic.

Live site: https://woshitys-art.github.io

## What is on it
- **The well (`index.html`):** scroll to fall down a shaft of screens. Lit screens show real project slides; click one to open its slides. A door at the bottom leads to the art hallway. Below the well is the plain version: about, work, experience and contact.
- **The art hallway (`art.html`):** a curved 3D gallery with the artwork, plus a plain list.
- Without WebGL, or with reduced motion turned on, both pages show the plain version only.

## Files
- `index.html`, `art.html` pages
- `css/` styles
- `src/` JavaScript source (three.js scenes, data, slide viewer)
- `js/` bundled JavaScript that the pages load (built from `src/`)
- `img/` project slides and artwork
- `cv/` CV without phone number
- `fonts/` Big Shoulders Display and IBM Plex Sans (SIL Open Font License, see `fonts/LICENSES.txt`)

## Rebuilding the JavaScript
After editing `src/`, rebuild with esbuild and three.js installed:

```
npx esbuild src/well.js --bundle --format=esm --minify --outfile=js/well.js
npx esbuild src/hall.js --bundle --format=esm --minify --outfile=js/hall.js
```

Artwork and slide images are copyrighted by their creators and are not licensed for reuse.
