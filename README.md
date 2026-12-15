# listing-in-3d

[Explore The Orlando House in 3D](https://listing-in-3d.vercel.app/) · [Watch the MP4](docs/media/tour.mp4)

See how the rooms of a renovated Orlando home fit together. Browse 19 listing photos, then open the cutaway and select a room to compare it with the original photograph. Switch to Night to see the lamps come on.

[![The tour opens from the gallery, flies into the living room, switches to Night and returns to the overview](docs/media/tour.gif)](https://listing-in-3d.vercel.app/)

Houseview is an independent design concept, not affiliated with Airbnb. The layout is an estimate. This static site has no booking service, analytics or remote asset requests. Save remembers one preference in the current browser.

## Run locally

Use Node.js 22.12 or newer and npm. The privacy check uses the ExifTool distribution installed with the development dependencies.

```sh
git clone https://github.com/Sdefendre/listing-in-3d.git
cd listing-in-3d
npm ci
npm run dev
```

For a production preview, run these commands and open the local URL printed by Vite. Run the privacy check with a clean staging state or stage the complete contents of each edited file. The checker rejects partially staged files.

```sh
npm run privacy
npm run build
npm run preview
```

## Explore

The guided tour starts at the front entrance, visits the backyard at stop 9 and ends at parking at stop 10. Each stop has a practical note and a photo.

* Click a marker or a room on the floor plan. On a phone, open the floor plan to see the numbered room list.
* Drag to orbit. Scroll, pinch or use the zoom buttons to get closer. The eye button hides the labels.
* Choose Day, Sunset or Night. The sun, ambient light and lamps change in the model. The photos retain their original lighting.
* Start or pause the guided tour. Use the left and right arrow keys to move between places. Home returns to the overview.
* Swipe a photo or use its arrows. Select the photo to open the full gallery. Escape closes the current dialog.

The model needs WebGL 2. The gallery works without it. The tour honors reduced motion by jumping directly to the next view.

## Screenshots

Captured from the live site with Playwright. Select an image to see it at full size.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [![Listing gallery and 3D tour tile](docs/media/desktop-landing.png)](docs/media/desktop-landing.png) | [![The listing on a phone](docs/media/phone-landing.png)](docs/media/phone-landing.png) |
| [![Daylight cutaway with ten room markers and the floor plan](docs/media/desktop-overview.png)](docs/media/desktop-overview.png) | [![Numbered touch controls on the cutaway](docs/media/phone-overview.png)](docs/media/phone-overview.png) |
| [![Kitchen model beside the original kitchen photo](docs/media/desktop-kitchen.png)](docs/media/desktop-kitchen.png) | [![Kitchen photo and note below the model](docs/media/phone-kitchen.png)](docs/media/phone-kitchen.png) |
| [![The house at night with the lamps on and markers hidden](docs/media/desktop-night.png)](docs/media/desktop-night.png) | [![The illuminated cutaway on a phone](docs/media/phone-night.png)](docs/media/phone-night.png) |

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
5. **Check privacy before every commit.** Run `npm run privacy`. The [checker](scripts/privacy-check.mjs) scans tracked and unignored files for source references, long identifiers and geographic patterns. ExifTool checks the images and recordings. Inspect the images, text, filenames, social preview, staged changes and commit message yourself too. Exclude names, precise locations, travel details, booking data and review information. A recognizable photo can still lead back to its source through image search.
6. **Test the production build.** Walk every stop and inspect the lighting, labels, keyboard flow and touch targets on desktop and phone. Capture a clean render of your own scene for the entry tile and social preview. Check the missing page and the gallery fallback.
7. **Deploy when ready.** Set `SITE_ORIGIN` in [vite.config.js](vite.config.js) to your public HTTPS origin. Run `npm run build` and publish only `dist` at the root of a static host. Configure missing paths to return `404.html` with status 404. Verify the social image and update the live link above. This demo uses [vercel.json](vercel.json) and deploys from `main` on Vercel.

## License and photos

The project code is available under the [MIT License](LICENSE). The photographs are excluded from that license. Replace them with your own when adapting the demo.

Photos come from the property's public listing and are used for a non-commercial demo.

If you own these photos and want them removed, open an issue.
