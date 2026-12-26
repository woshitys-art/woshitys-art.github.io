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

## How the rooms are drawn
- `src/textures.js` paints every surface at load (steel, wood, plaster, concrete, leather, brass), 512 px at most.
- `src/shaft.js` is the light you can see: the projector beam, its dust and the moonlight.
- `src/post.js` is the shared film finish for the well and the hallway: bloom, tone, grain, and the automatic quality drop.
- `src/hall.js` paints a mirrored strip of the paintings for the floor to reflect, instead of rendering the room twice.
- The library (`src/book.js`, `css/site.css`) is made of page elements, not WebGL. `src/bindings.js` paints its cloth, leather, page edges and wood, 256 px at most.
- If frames stay slower than about 21 ms, the page lowers its own sharpness, twice at most and never below 0.8 of a pixel. It ignores slow frames while a dialog is open. Add `?quality=0`, `1` or `2` to the address to look at one level.
- `src/doorway.js` draws the doorways: one flat pane that traces each eye line into a passage, so the view shifts as you move.

## Filling in the bookshelf
Each certificate or event is a book in `books` in `src/data.js`.
1. Put the files in `img/books/<id>/` (for example `img/books/maritime/`).
2. List certificates in `certs` and photos in `photos`, each as `{ src, caption }`. Add `wide: true` to landscape pictures so two share a page.
3. Optionally set `cover` to an image; leave it out for a plain cloth cover.
4. Rebuild the JavaScript (below). Books with nothing listed show labelled empty pages. Clicking a picture in an open book shows it full size.

## Rebuilding the JavaScript
After editing `src/`, rebuild with esbuild and three.js installed:

```
npx esbuild src/well.js --bundle --format=esm --minify --outfile=js/well.js --alias:three-addons=./node_modules/three/examples/jsm
npx esbuild src/hall.js --bundle --format=esm --minify --outfile=js/hall.js --alias:three-addons=./node_modules/three/examples/jsm
```

Artwork and slide images are copyrighted by their creators and are not licensed for reuse.
