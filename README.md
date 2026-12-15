# listing-in-3d

Explore a renovated Orlando home in a browser. Browse 19 photographs or open a cutaway model of The Orlando House. The guided tour starts at the front entrance, visits the backyard at stop 9 and ends at parking at stop 10. Each stop pairs a view of the model with a photograph and a practical note.

**Live demo** · Link pending deployment.

![A rendered cutaway of the furnished home, patio and garden](public/house.webp)

Houseview is an independent design concept, not affiliated with Airbnb. The layout is an estimate. This static site has no booking service, analytics or remote asset requests. Save remembers one preference in the current browser.

## Run locally

Once published, clone the repository with the first two commands below. If you have a local copy, start with `npm ci`. Use Node.js 22.12 or newer and npm. The privacy check uses the ExifTool distribution installed with the development dependencies.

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

* Click a marker or a room on the floor plan. On a phone, open the floor plan to see the numbered room list.
* Drag to orbit. Scroll, pinch or use the zoom buttons to get closer. The eye button hides the labels.
* Choose Day, Sunset or Night. The sun, ambient light and lamps change in the model. The photos retain their original lighting.
* Start or pause the guided tour. Use the left and right arrow keys to move between places. Home returns to the overview.
* Swipe a photo or use its arrows. Select the photo to open the full gallery. Escape closes the current dialog.

The model needs WebGL 2. The gallery works without it. The tour honors reduced motion by jumping directly to the next view.

## How it was made

Built with Astra 6.3 in T3 Code from the listing photos, using procedural three.js and no 3D scans. Vite builds the static HTML, CSS and TypeScript. The page loads three.js only when someone opens the tour. Geist and the icons ship locally.

The view through the living room opening connects the dining table, kitchen and patio door. The hall opening sits on the other side of the TV. These sightlines informed the model. Room sizes, the arrangement beyond the hall and the grounds are inferred. Both wide views of the living room show the same teal sofa facing the TV.

| File | What to change |
| --- | --- |
| [src/house.ts](src/house.ts) | Photo descriptions, stops, notes, camera poses and floor plan rectangles |
| [src/model/structure.ts](src/model/structure.ts) | Roof, walls, windows, bathroom, laundry and patio |
| [src/model/furniture.ts](src/model/furniture.ts) | Beds, kitchen, seating and workspace |
| [src/model/patterns.ts](src/model/patterns.ts) | Procedural floorboards, textiles and wall art |
| [src/model/garden.ts](src/model/garden.ts) | Garden and parking |
| [src/model/kit.ts](src/model/kit.ts) | Shape helpers, local transforms and geometry batching |
| [src/model/scene.ts](src/model/scene.ts) | Camera, lighting, visibility and rendering |
| [src/tour.ts](src/tour.ts) | Guided tour, room cards, markers and plan |
| [src/main.ts](src/main.ts) | Gallery, amenities and house notes |

## Make one for your listing

1. **Collect photos.** Use pictures you have permission to publish. Keep originals outside the repository. Get a wide shot from each doorway and a reverse angle wherever possible. Group the images by room and remove duplicates.
2. **Describe the evidence.** Give the builder a list of known facts, then ask it to separate observations from guesses. A sample prompt follows.

   > Build a static Vite and TypeScript listing with a procedural three.js cutaway. Identify the rooms, connections, colors, fixtures and furniture visible in my photos. Flag uncertain connections. Give each room a camera view, a floor plan button, a photo and a practical note. Support touch, keyboard and reduced motion. Keep private details and original files outside the project.

3. **Prepare public images.** Crop or obscure numbers, plates, signs, neighboring buildings and personal details. Inspect reflections and window views. Export fresh WebPs without metadata and give them descriptive names. Place only these exports in `public/photos`.
4. **Build the layout.** Sketch the rooms with simple rectangles first. Match connected openings from both sides before adding furniture. In the model, Y points up and the front of the home faces positive Z. Update the stops, floor plan, camera targets, house facts and notes together.
5. **Check privacy before every commit.** Run `npm run privacy`. The [checker](scripts/privacy-check.mjs) scans tracked and unignored files for source references, long identifiers and geographic patterns. ExifTool checks the images. Inspect the images, text, filenames, social preview, staged changes and commit message yourself too. Exclude names, precise locations, travel details, booking data and review information. A recognizable photo can still lead back to its source through image search.
6. **Test the production build.** Walk every stop and inspect the lighting, labels, keyboard flow and touch targets on desktop and phone. Capture a clean render of your own scene for the entry tile and social preview. Check the missing page and the gallery fallback.
7. **Deploy when ready.** Run `npm run build` and publish only `dist` at the root of a static host. Configure missing paths to return `404.html` with status 404. Replace the placeholder `SITE_ORIGIN` in `vite.config.js` with the public HTTPS origin before building. Verify the social image and add the live link above.

## License and photos

The project code is available under the [MIT License](LICENSE). The photographs are excluded from that license. Replace them with your own when adapting the demo.

Photos come from the property's public listing and are used for a non-commercial demo.

If you own these photos and want them removed, open an issue.
