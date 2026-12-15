# listing-in-3d

[Explore The Orlando House in 3D](https://listing-in-3d.vercel.app/) · [Compare the nine rooms](#photo-comparisons)

Explore a renovated Orlando home modeled from 19 listing photos. Choose a room in the cutaway to see it from the photographer’s viewpoint. Drag to look around, switch to Night to see the lamps come on, or use the cube to see how the rooms fit together.

[![The kitchen in the listing photo and the 3D tour](docs/media/realism/kitchen-compare.png)](docs/media/realism/kitchen-compare.png)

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
* In the overview, drag to orbit and use the eye button to hide the labels.
* Nine places open at eye level. Drag to look around, use the cube to switch to a cutaway and use the eye to return. Reset restores the starting view. Parking stays in cutaway.
* Scroll, pinch or use the zoom buttons to get closer.
* Choose Day, Sunset or Night. The sun, ambient light and lamps change in the model. The photos retain their original lighting.
* Start or pause the guided tour. Use the left and right arrow keys to move between places. Home returns to the overview.
* Swipe a photo or use its arrows. Select the photo to open the full gallery. Escape closes the current dialog.

The model needs WebGL 2. The gallery works without it. The tour honors reduced motion by jumping directly to the next view.

## Photo comparisons

Each pair shows the listing photo on the left and the matching Day camera on the right. Select a room for the full-size comparison.

| Living areas | Bedrooms and desk | Other spaces |
| --- | --- | --- |
| [Living room](docs/media/realism/living-room-compare.png) | [Bedroom 1](docs/media/realism/bedroom-1-compare.png) | [Bathroom](docs/media/realism/bathroom-compare.png) |
| [Kitchen and dining](docs/media/realism/kitchen-compare.png) | [Bedroom 2](docs/media/realism/bedroom-2-compare.png) | [Laundry](docs/media/realism/laundry-compare.png) |
| [Patio](docs/media/realism/patio-compare.png) | [Workspace](docs/media/realism/workspace-compare.png) | [Front entrance](docs/media/realism/front-entrance-compare.png) |

## Screenshots

The screenshots below show the production build. [Earlier screenshots and comparisons](docs/media/realism/) include fresh captures of the previous live tour. The [MP4](docs/media/tour.mp4) and [GIF](docs/media/tour.gif) show the earlier cutaway tour.

| Desktop · 1440 × 900 | Phone · 390 × 844 |
| --- | --- |
| [![Daylight cutaway with markers](docs/media/realism/after-desktop-overview.png)](docs/media/realism/after-desktop-overview.png) | [![Daylight cutaway with markers](docs/media/realism/after-phone-overview.png)](docs/media/realism/after-phone-overview.png) |
| [![Kitchen and room card](docs/media/realism/after-desktop-kitchen.png)](docs/media/realism/after-desktop-kitchen.png) | [![Kitchen and room card](docs/media/realism/after-phone-kitchen.png)](docs/media/realism/after-phone-kitchen.png) |
| [![Night cutaway with markers hidden](docs/media/realism/after-desktop-night.png)](docs/media/realism/after-desktop-night.png) | [![Night cutaway with markers hidden](docs/media/realism/after-phone-night.png)](docs/media/realism/after-phone-night.png) |

## How it was made

Built with Astra 6.3 in T3 Code from the listing photos, using procedural three.js and no 3D scans. Vite builds the static HTML, CSS and TypeScript. The page loads three.js only when someone opens the tour. Geist and the icons ship locally.

Room cameras use an estimated eye position, heading, pitch and vertical field of view. Door frames, window edges, counter runs and bed corners provide the alignment cues. Each view retains the aspect ratio of its source, even when the card moves below the model on a phone. The cutaway and the room cameras share one set of geometry.

Small WebP samples from the shipped photos supply wood grain, fabric, artwork, tiles and appliance faces. The samples follow their surfaces as you turn. The renderer builds an indoor reflection map locally, adds daylight at the windows and estimates contact shadows from a grid of occupied space. The light presets are illustrative. Reflections, fabric folds and the parts of objects outside the photos are approximate.

The view through the living room opening connects the dining table, kitchen and patio door. The hall opening sits on the other side of the TV. These sightlines informed the model. Room sizes, the arrangement beyond the hall and the grounds are inferred. Both wide views of the living room show the same teal sofa facing the TV.

| File | What to change |
| --- | --- |
| [src/house.ts](src/house.ts) | Photo descriptions, stops, notes, camera poses and floor plan rectangles |
| [src/model/structure.ts](src/model/structure.ts) | Roof, walls, windows, bathroom, laundry and patio |
| [src/model/furniture.ts](src/model/furniture.ts) | Beds, kitchen, seating and workspace |
| [src/model/patterns.ts](src/model/patterns.ts) | Sampled finishes and procedural plaster |
| [src/model/occlusion.ts](src/model/occlusion.ts) | Contact shading from the assembled model |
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

The project code is available under the [MIT License](LICENSE). The photographs and surface samples derived from them are excluded from that license. Replace them with your own when adapting the demo.

Photos come from the property's public listing and are used for a non-commercial demo.

If you own these photos and want them removed, open an issue.
