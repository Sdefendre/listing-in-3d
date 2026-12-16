# Houseview · Three Central Florida homes in 3D

[Open Houseview](https://listing-in-3d.vercel.app/) · [See the desktop and phone captures](docs/media/three-stays/)

Choose a home to see its listing, or use **Explore in 3D** on the photo to go straight to the furnished cutaway. The three tours share one site and one viewer. Each home was modeled from its listing photos. Layouts and dimensions are approximate.

[![Picker for The Orlando House, Lakeside Villa and Blue Pool House](docs/media/three-stays/after-desktop.png)](docs/media/three-stays/after-desktop.png)

| Home | Route | Photos | Stops | Inside the tour |
| --- | --- | ---: | ---: | --- |
| The Orlando House | `/orlando` | 19 | 10 | Teal living room, open kitchen, workspace and garden patio |
| Lakeside Villa | `/lakeside-villa` | 21 | 14 | Lake-facing pool, dining lanai, arcade games and two themed twin rooms upstairs |
| Blue Pool House | `/blue-pool-house` | 24 | 15 | Fireplace beneath an open loft, games tables, blue lanai and screened pool |

Houseview is an independent design concept with no affiliation with Airbnb. The static site has no booking service, analytics or remote asset requests. Save remembers each home separately in the current browser.

## Run locally

Use Node.js 22.12 or newer and npm. The privacy check uses the ExifTool distribution installed with the development dependencies.

```sh
git clone https://github.com/Sdefendre/listing-in-3d.git
cd listing-in-3d
npm ci
npm run dev
```

For a production preview, run these commands and open the local URL printed by Vite.

```sh
npm run privacy
npm run build
npm run preview
```

## Explore

* Click a marker or a numbered room on the floor plan. On a phone, open **Floor plan** to see a room list. Use **Main floor** and **Upstairs** to switch levels in the two larger houses.
* Drag to orbit the cutaway. Use the eye button to hide its markers. Scroll, pinch or use the zoom buttons to get closer.
* Choose a room to see its matching photo. Drag to look around, use the cube to switch to a cutaway and use the eye to return. Reset restores the starting view. Orlando’s parking stop stays in cutaway.
* Choose Day, Sunset or Night to change the sun, ambient light and lamps. The photos keep their original lighting.
* Start or pause the guided tour. Use the left and right arrow keys to step between places. Home returns to the current floor’s overview.
* Swipe a photo or use its arrows. Select the photo to open the full gallery. Escape closes the current dialog.

The model needs WebGL 2. The gallery works without it. The tour honors reduced motion by jumping directly to the next view.

Append `#tour` to a house route to open the model. Old links to the root with a query or fragment still open Orlando with the same query and fragment. A plain `/` opens the picker.

## Photo comparisons

Each pair shows the listing photo on the left and the matching Day camera on the right. Both views use the proportions of the source photo.

| Home | Living area | Outdoors | Bedroom |
| --- | --- | --- | --- |
| The Orlando House | [Living room](docs/media/realism-2/orlando-living-room-compare.webp) | [Patio](docs/media/realism-2/orlando-patio-compare.webp) | [First bedroom](docs/media/realism-2/orlando-bedroom-one-quilt-compare.webp) |
| Lakeside Villa | [Lounge](docs/media/realism-2/lakeside-lounge-compare.webp) | [Pool and lake](docs/media/realism-2/lakeside-pool-compare.webp) | [Themed twins](docs/media/realism-2/lakeside-twins-compare.webp) |
| Blue Pool House | [Fireplace](docs/media/realism-2/blue-fireplace-compare.webp) | [Pool and pergola](docs/media/realism-2/blue-pool-compare.webp) | [Bunks](docs/media/realism-2/blue-bunks-compare.webp) |

[![The Lakeside Villa lounge next to its tour camera](docs/media/realism-2/lakeside-lounge-compare.webp)](docs/media/realism-2/lakeside-lounge-compare.webp)

The [comparison index](docs/media/realism-2/) links all 38 room pairs and the 24 desktop and phone screens from before and after the lighting and materials update. Parking is visible in Orlando’s overview and has no separate camera.

The [three-home gallery](docs/media/three-stays/) shows the Orlando landing page, the home picker, all three cutaways and the room cards. The landing page and picker were recaptured with the updated photos. The [earlier Orlando gallery](docs/media/realism/) contains nine more photo comparisons. The [MP4](docs/media/tour.mp4) and [GIF](docs/media/tour.gif) follow the Orlando tour from the landing page to the living room and back to the night overview.

## How it was made

Built with Astra 6.3 in T3 Code using TypeScript and procedural three.js. Vite generates a small static picker and a separate HTML page with social metadata for each home. The listing loads its own data. Opening the tour loads three.js, the selected model and its local finishes. Geist and the icons ship locally.

Room cameras use an estimated eye position, heading, pitch and vertical field of view. Door frames, window edges, counter runs and bed corners guide the alignment. The cutaway and the room cameras share the same geometry. The viewer switches floor layers in the two larger models.

Small WebP samples from the published photos supply wood grain, fabric, artwork, tiles and appliance faces. The viewer generates tileable normal and roughness maps locally. Window light and warm fixtures vary by floor and time of day. A RoomEnvironment probe, filtered shadows and a grid of occupied space give the furniture and architecture depth. All three homes use ACES filmic tone mapping.

The pools bend the view of a textured floor and reflect the surrounding geometry. Mirrors and pools use a second camera only in selected views. The smaller screen tier uses 256-pixel reflection targets and a 1024-pixel shadow map. Larger screens use 640 and 2048 pixels respectively. Cloud patterns, ripples and fabric folds stay still between camera moves.

The photos leave gaps in the floor plans, particularly around stairways, doors and adjoining rooms. Lakeside Villa lists four baths. Three are represented in the photos and tour. Blue Pool House lists four bedrooms and five beds. The fourth sleeping space is an open loft. Its white cabinet is shown closed, as photographed.

| File | What to change |
| --- | --- |
| [src/catalog.ts](src/catalog.ts) | Picker cards, facts, highlights and hero photos |
| [scripts/pages.ts](scripts/pages.ts) and [listing.html](listing.html) | Static listing pages and social previews |
| [src/houses](src/houses/) | Per-home photos, stops, notes, floor plans, camera poses and amenities |
| [src/model](src/model/) | Individual house builders, surfaces, furnishings and outdoor geometry |
| [src/model/levels.ts](src/model/levels.ts) | Floor layers, openings and local material samples |
| [src/model/occlusion.ts](src/model/occlusion.ts) | Contact shading from the assembled model |
| [src/model/scene.ts](src/model/scene.ts) | Shared cameras, lighting and rendering |
| [src/tour.ts](src/tour.ts) | Guided tour, room cards, markers and floor plans |
| [src/main.ts](src/main.ts) | Listing interactions, lightbox and on-demand model loading |

## Make one for your listing

1. **Collect photos.** Use pictures you have permission to publish. Keep originals outside the repository. Get a wide shot from each doorway and a reverse angle wherever possible. Group the images by room and remove duplicates.
2. **Describe the evidence.** Give the builder a list of known facts, then ask it to separate observations from guesses. A sample prompt follows.

   > Build a static Vite and TypeScript listing with a procedural three.js cutaway. Identify the rooms, connections, colors, fixtures and furniture visible in my photos. Flag uncertain connections. Give each room a camera view, a floor plan button, a photo and a practical note. Support touch, keyboard and reduced motion. Keep private details and original files outside the project.

3. **Prepare public images.** Crop or obscure numbers, plates, signs, neighboring buildings and personal details. Inspect reflections and window views. Export fresh WebPs without metadata and give them descriptive names. Keep each new set under `public/<slug>/photos` and put its surface samples under `public/<slug>/materials`.
4. **Build the layout.** Sketch the rooms with simple rectangles first. Match connected openings from both sides before adding furniture. In the model, Y points up and the front of the home faces positive Z. Update the stops, floor plan, camera targets, house facts and notes together.
5. **Check privacy before every commit.** Run `npm run privacy`. The [checker](scripts/privacy-check.mjs) scans tracked and unignored files for source references, long identifiers and geographic patterns. ExifTool checks the images and recordings. Inspect the images, text, filenames, social preview, staged changes and commit message yourself too. Exclude names, precise locations, travel details, booking data and review information. A recognizable photo can still lead back to its source through image search.
6. **Test the production build.** Walk every stop and inspect the lighting, labels, keyboard flow and touch targets on desktop and phone. Capture a clean render of your own scene for the entry tile and social preview. Check the missing page and the gallery fallback.
7. **Deploy when ready.** Set `SITE_ORIGIN` in [vite.config.js](vite.config.js) to your public HTTPS origin. Run `npm run build` and publish only `dist` at the root of a static host. Route each home to its generated HTML page and configure missing paths to return `404.html` with status 404. Verify the social image and update the live link above. This demo uses [vercel.json](vercel.json) and deploys from `main` on Vercel.

## License and photos

The project code is available under the [MIT License](LICENSE). The photographs and surface samples derived from them are excluded from that license. Replace them with your own when adapting the demo.

Photos come from the three properties’ public listings and are used for a non-commercial demo.

If you own these photos and want them removed, open an issue.
