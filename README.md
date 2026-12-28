# Tang Yan Sheng's Portfolio

Personal portfolio website of Tang Yan Sheng, Business Administration student at Singapore Polytechnic.

Live site: https://woshitys-art.github.io

## What is on it
- **The well (`index.html`):** scroll to fall down a shaft of screens. Lit screens show real project slides; click one to open its slides. A door at the bottom leads to the art hallway. Below the well is the plain version: about, work, experience and contact.
- **The art hallway (`art.html`):** a curved 3D gallery with the artwork, plus a plain list.
- Without WebGL, or with reduced motion turned on, both pages show the plain version only.

## Files
- `index.html`, `art.html` pages
- `edit.html` the editor, and `content.json` everything it edits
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
- A still picture of the opening view (`img/opening.webp`, `img/opening-tall.webp`) and the words are there at once, and the real view fades in over it when it is built. If the opening view or the slides near the top change, make the picture again: `tools/opening.mjs`.
- On a first visit the opening view comes first, then the slides as small copies (`img/small`, made by `tools/small.py`), then the full slides, then the cat. The room below is prepared once the opening is up.
- Firefox is different (`preparesAlone` in `src/post.js`): it cannot prepare shaders quietly, and everything 3D stands still until they are done. So there the room, the gallery and the doorway pictures are all made ready while the opening is still a plain picture (`upFront` in `src/well.js`), and nothing is prepared later. A click on the start button meanwhile is kept. Any new shader made after the opening is a freeze in Firefox, so test there.
- That still picture has a film over it (`img/opening.webm` and `.mp4`, 12 seconds, started in `index.html`), so the ships, the water and the lights move from the first second. The film is the scene itself, and the 3D harbour goes on from the second the film has reached (`takeOver` in `src/well.js`). Phones held upright and visitors who save data get the still only. If the harbour or the opening view changes, make both again: `tools/opening.mjs`, then `tools/opening.py`.
- Lit shaders are the slow part, about 0.15 seconds each on a good graphics card, so all plain materials share one (`src/plain.js`). A material that changes its shader sets `customised = true` and costs one more. Things that repeat are baked into one shape with `repeated`, because instances need a shader of their own.
- Walks cover the loading: to the edge of the well, to the shelf, and to the gallery, which on computers is built out of sight in a frame (`prepare` and `go` in `src/turn.js`). That includes its first picture, sent to the graphics card a few pieces at a time (`firstPicture` in `src/post.js`). The visitor keeps walking through the door: one page fades over the other (`FADE`) and `go` hands over the pace and the footstep, so the gallery starts in mid-stride.
- Opened directly, the gallery shows a blurred picture of its first view at once (`img/hall-still*.webp`, behind `.veil` in `css/hall.css`), and the real hallway comes into focus over it when it is built. Blurred, so it still fits after the artworks change. If the hallway itself changes, make it again: `tools/gallery-still.mjs`.
- The doorway to the gallery shows the real gallery. Drawing both rooms for every step is too much for a smooth walk, so the page in the hidden frame draws its view once from each of seven spots on the way to the door (`lookIn` in `src/hall.js`, `hangPictures` in `src/well.js`), and `src/doorway.js` puts those pictures together by following each line of sight to the gallery's walls, floor and ceiling. At the sill the frame takes over the same view in mid-stride. The frame is kept after a visit on computers, so going in again costs nothing; phones let it go to save memory. Work done in the background is cut into small pieces (`breathe` and `rest` in `src/turn.js`, `compileInTurn` in `src/post.js`, `readyLibrary` in `src/book.js`): anything over about 40 ms shows as a hitch, so keep new decorations and textures to one piece each.
- Until those pictures are taken, and on phones for good, three ordinary ones hang in the doorway (`img/door-*.webp`, `DOOR` in `src/well.js`), so it shows the gallery from the start. When the gallery's first stretch changes (the first works, their walls, the decorations there), make them again with `tools/door-still.mjs`.
- Works hang as small copies first. The full picture goes up shortly before the visitor comes near and comes down once it is far behind (`load`, `sharpen` and `soften` in `src/hall.js`).
- In the gallery a see-through arrow on the floor (`src/arrow.js`) and the written hint show by themselves on the first visit (`guide-hall` in the browser's storage). Any click or key, or walking past the arrow, clears them, and the amber "?" button brings them back from wherever the visitor stands (`guide` in `src/hall.js`).
- The harbour across the water is modelled in 3D and photographed at night by `tools/harbour.py` (needs a Python with Blender's `bpy`; the commands are at its top). `src/quay.js` lays the pictures (`img/quay`) out by direction and moves what moves; where the cranes' booms are (`BOOMS`) comes from `booms.json`, which the script leaves beside its renders.
- The visitor arrives on a quay in Singapore's harbour at night (`src/quay.js`; `DECK` and `HOLE` in `src/well.js`), walks up to the mouth of the well, looks down and goes over (`stand()`); `edge` runs from 0 to 1 along that walk, and backwards after "Back to the start". Its light is worked out in its own shaders and vertex colours, so it adds no lights to the room below. The harbour moves (ships, cranes, windows, water, stars, an aeroplane, the cat) inside those same shaders, on `quay.step`, and stops when it is out of sight; `?still=SECONDS` holds it at one moment. The gallery's windows leave `ALIVE` undefined and stay still. The skyline is shared with the hallway's windows (`src/harbour.js`). Nothing in the shaft can be opened before the landing.
- In the library only `transform` and `opacity` may change while the row moves. Lamplight is sheets that fade, not colours that are recomputed, so scrolling does not repaint the books.
- Footsteps (`src/gait.js`) follow the distance walked, not a clock, and rest when you stop, open a picture or prefer reduced motion. Each heel strike sends a `footstep` event on `window`, ready for sound.
- `src/lean.js` leaves out work nobody sees: lights that do not reach a surface, walls behind furniture, and the shadow of still things (it keeps a copy and redraws only the projector's reels).
- The first picture of a room also draws what is out of view, so nothing has to be sent to the graphics card halfway down the fall. The room fetches the hallway's files while you look around, and the hallway's way out is the browser's own Back, which brings the room up at once.
- `src/hall.js` paints a mirrored strip of the paintings for the floor to reflect, instead of rendering the room twice.
- The library (`src/book.js`, `css/site.css`) is made of page elements, not WebGL. `src/bindings.js` paints its cloth, leather, page edges and wood, 256 px at most.
- If frames stay slower than about 21 ms, the page lowers its own sharpness, twice at most and never below 0.8 of a pixel. It ignores slow frames while a dialog is open. It also holds still during a walk and while the gallery is built out of sight (`hold` in `src/post.js`): a change there shows as a freeze and a jump in the doorway. The gallery starts with the sharpness the room settled on. A change of level must never rebuild a shader, so pass what differs as a uniform (`uSteps` in `src/shaft.js`). Add `?quality=0`, `1` or `2` to the address to look at one level.
- `src/doorway.js` draws the doorways: one flat pane that traces each eye line into a passage, so the view shifts as you move. With `views` it can also hang pictures of a real room in there.

## Changing what is on the site
Open https://woshitys-art.github.io/edit.html. It edits every artwork, book, project, picture and piece of text, shows a preview, and publishes to this repository. It can be installed as an app from the browser menu.
- Publishing needs a GitHub fine-grained token for this repository with Contents: Read and write. The page explains how to make one. The token stays in that browser and is sent only to GitHub.
- Drafts stay in the browser until published. Pictures are scaled down and lose their location data before they are uploaded.
- Everything is stored in `content.json`, which the pages read when they open, so no rebuild is needed. Publishing also writes the words into `index.html` and `art.html` for search engines.
- A removed picture disappears from the site but stays in this repository's history, which is public.

The rooms fit themselves to the content:
- **Hallway:** a pair of paintings every 5 metres or so. The hall gets longer with each pair; past about 20 works the curve opens out so it never closes on itself. Four real lamps follow the visitor however many works there are.
- **Bookshelf:** two rows in A to Z order. The lying pile goes first, then books get slimmer.
- **Reels:** up to three face the room, more turn edge on. The shelf holds 12; later projects open from their button or the plain version.
- **Clock:** three screens over the front wall show the date, the day and the time in Singapore (`src/clock.js`).
- **Moonlit windows:** `src/moonlight.js` puts one big arched window in every free stretch between two neighbouring paintings on the right wall. The moonlight is worked out in the floor shader and the beams skip the pictures, so no extra lights are added. Through the clear glass is a drawn view of Singapore's harbour at night (the `sky` shader: moon, stars, skyline, port cranes, a container ship, the sea).
- **Decorations:** `src/props.js` models the cat, globe, ship, crates, hat, palm, rug, statue, bench and easel. The cat's body is `models/cats.bin`, made by `node tools/sculpt-cats.mjs models/cats.bin`. Her coat (`COATS`) is a sheen, a strand texture and four thin layers of strand tips; how she idles in each place is `IDLE`. In the library she is three photographs (at rest, ear turned, eyes shut) that `css/site.css` swaps. The room places its things in `src/well.js` ("signs of life"), the hallway in `src/hall.js`. In the library, keepsakes stand beside books whose titles match a word in `KEEP` (`src/book.js`), each at most once; their pictures in `img/keep` are taken by `tools/shoot-props.html`. The globe's map is Natural Earth, public domain.
- **Cats at rest:** besides sitting or lying they stretch, curl up and loaf with their paws tucked in, 25 to 60 seconds each. The poses are made by `tools/cat-poses.mjs` with `tools/sculpt-cats.mjs`, are blended on the graphics card, and cost no extra drawing.
- **Decorations that fill the gallery:** every free stretch of wall gets one by itself, however long the gallery grows. `src/decor.js` draws them in a random order that is the same on every visit; the list is `src/decor-floor.js` (standing) and `src/decor-wall.js` (hanging, or low enough for under a window), and a new one added there joins in. Each comes as a light copy for afar and a full one that shows within five metres (`serve` in `src/hall.js`), at most two meshes in the shared plain materials (`src/pieces.js`), so they need no new shaders. Benches, windows, the statue, the easel and the brochures keep their places.
- **Left or right wall:** an artwork's `side` in `content.json` ("Wall" in the editor). Without one it goes to the emptier wall. The brass numbers follow the walk.
- **Visitor counter:** a click spins the globe, and as it slows the number of visitors shows on it, on a patch bent like the globe (`makeGlobe` in `src/props.js`); the figures shrink to fit. The number is kept by the free counter abacus.jasoncameron.dev (`src/visitors.js`): each browser counts once, nothing about the visitor is sent, and if the service is down the globe just spins. A counter nobody asks for six months is deleted there and starts again.
- **Clutter:** `src/clutter.js` holds the lived-in details (film cans, cable, stool, maps, conduit, polaroids, desk lamp, ropes, brochure stand, brass floor lines, coat, numbers). Dark, matt, no real lights, no clicks. The polaroids show the first photo of up to five books. The library's flat stacks, brass labels and second row of books are in `src/book.js`.
- **Phones:** `src/turn.js` turns Android phones sideways on the first tap (full screen plus an orientation lock) and shows a "turn your phone sideways" card where that is not allowed, as on iPhones. A page change would drop full screen, so while the phone is held sideways the hallway opens in a frame on top of the room (`go` in the same file) and going back only removes it. The sideways and upright phone layouts are the last blocks of `css/site.css` and `css/hall.css`, behind `pointer: coarse`, so laptops never use them. The height comes from `--tall`, which `src/turn.js` measures, because phones report the wrong one in full screen.

## Rebuilding the JavaScript
After editing `src/`, rebuild with esbuild and three.js installed:

```
rm js/shared-*.js
npx esbuild src/well.js src/hall.js --bundle --splitting --format=esm --minify --outdir=js --chunk-names='shared-[hash]' --alias:three-addons=./node_modules/three/examples/jsm
npx esbuild src/edit.js --bundle --format=esm --minify --outfile=js/edit.js
```

Then run `node src/stamp.mjs`, also after changing a file in `css/`, so that browsers fetch the new files. What the two rooms share, three.js most of all, is the one `js/shared-*.js`, so the gallery does not download it again.

Artwork and slide images are copyrighted by their creators and are not licensed for reuse.
