import type { Occlusion } from './occlusion'
import { Kit, half, ink, lamp, white, glass, steel, walnut, oak, pool } from './kit'
import { screen, dryerFront, washerFront, stone, mirror, led, stainless, timber, gardenView, pane, floor, stars, rug, horses, chairPrint, landscape, mandala, seascape } from './patterns'
import { dining, firstBedroom, frame, kitchen, living, secondBedroom, tvWall } from './furniture'

const plaster = '#faf9f4'
const slate = '#485561'
const siding = '#a8b6b5'
function wall(k: Kit, a: number, b: number, lo = 0, hi = 2.59) {
  if (b <= a) return
  k.box(plaster, (a + b) / 2, (lo + hi) / 2, 0, b - a, hi - lo, .16)
  if (lo === 0) k.box(white, (a + b) / 2, .075, 0, b - a, .15, .19)
}

type Opening = [center: number, width: number, door?: 'front' | 'rear']

// Sections of an exterior wall in local space, with the room on the +Z side.
function facade(k: Kit, length: number, openings: Opening[], course: Kit) {
  // Keep the cutaway outline under windows, but leave both thresholds clear.
  let start = -length / 2
  function lowWall(end: number) {
    if (end > start) course.box(white, (start + end) / 2, .152, 0, end - start, .304, .19)
  }
  function panel(a: number, b: number, lo = 0, hi = 2.59) {
    wall(k, a, b, lo, hi)
    for (let i = 0; i < 14; i++) {
      const y = Math.max(lo, i * .185),
        end = Math.min(hi, (i + 1) * .185)
      if (end > y) k.box(siding, (a + b) / 2, (end + y) / 2, -.095, b - a, end - y - .005, .046)
    }
  }
  let cursor = -length / 2
  for (const [center, w, door] of openings) {
    const a = center - w / 2,
      b = center + w / 2
    panel(cursor, a)
    const base = door ? 0 : .88,
      top = 2.21
    if (door) {
      lowWall(a)
      start = b
    } else panel(a, b, 0, base)
    panel(a, b, top)
    k.box(white, center, top, 0, w + .14, .095, .29)
    for (const x of [a, b]) k.box(white, x, (base + top) / 2, 0, .084, top - base, .284)
    if (door) {
      k.box(door === 'front' ? walnut : white, center, 1.08, 0, w, 2.17, .122)
      if (door === 'front') {
        for (const x of [-.198, .198])
          for (const y of [.492, 1.24, 1.87]) {
            k.box('#5b3527', center + x, y, .079, .31, y > 1.7 ? .29 : .64, .04, .017)
            k.box('#9b5528', center + x, y, -.079, .31, y > 1.7 ? .29 : .64, .04, .017)
          }
      } else {
        k.face(gardenView, center, 1.18, .072, w - .28, 1.775)
        k.box(white, center, 1.18, .078, .021, 1.79, .018)
        for (const y of [.989, 1.52]) k.box(white, center, y, .078, w - .223, .036, .018)
      }
      k.tube(ink, a + .129, 1, 0, .049, .255).rotation.x = half
    } else {
      k.box(pane, center, 1.54, 0, w, 1.3, .062)
      for (let i = 0; i < 27; i++)
        k.box('#f1f0e6', center, .917 + i * .048, .076, w, .033, .042).rotation.x = .21
      k.box(white, center, 1.49, 0, w, .057, .213)
      k.box(white, center, .875, 0, w + .16, .081, .321)
    }
    cursor = b
  }
  panel(cursor, length / 2)
  lowWall(length / 2)
}
function laundry(k: Kit) {
  const l = k.at(-.52, 0, -.78, half)
  for (const x of [-.597, .498]) l.box(plaster, x, 1.18, .336, .083, 2.36, .813)
  l.box('#878580', -.04, 2.287, .335, 1.03, .127, .791)
  for (const [i, face] of [washerFront, dryerFront].entries()) {
    const stack = l.at(.018, .472 + i * .902, .324)
    stack.box('#e5e5dd', 0, 0, 0, .796, .892, .703, .021)
    stack.face(face, .123, 0, .355, .539, .884)
    stack.box('#f2f2ec', -.22, .286, .363, .321, .015, .016)
    stack.box(steel, -.19, .352, .374, .164, .018, .027)
    stack.tube(steel, .289, .371, .37, .041, .046, .041, 32).rotation.x = half
    const y = i === 0 ? -.064 : .023
    stack.tube('#252526', .038, y, .369, .292, .043, .292, 48).rotation.x = half
    stack.tube(screen, .038, y, .395, .238, .026, .238, 48).rotation.x = half
    stack.tube(glass, .038, y, .412, .229, .014, .229, 48).rotation.x = half
    stack.ring(ink, .038, y, .406, .264, .026)
    stack.ring(stainless, .038, y, .389, .292, .011)
  }
  l.tube('#775a89', .137, 1.955, .42, .066, .21, .079)
  l.tube(white, .137, 2.079, .42, .038, .046)
  l.box(ink, -.213, 2.226, .764, 1.47, .069, .052)
  const door = l.at(-.605, 0, .779)
  door.box('#e2e0d6', 0, 1.089, 0, .735, 2.178, .033)
  for (const x of [-.34, .34]) door.box(white, x, 1.089, .029, .065, 2.178, .057)
  for (const y of [.045, 1.09, 2.13]) door.box(white, 0, y, .029, .646, .086, .057)
  for (let i = 0; i < 27; i++)
    for (const y of [.109, 1.153])
      door.box('#f8f6ed', 0, y + i * .0354, .038, .627, .032, .032).rotation.x = -.43
}

function bathroom(k: Kit) {
  k.box(white, .201, .073, -4.23, 1.56, .135, .943)
  const b = k.at(-.541, 0, -3.29, half)
  const rear = k.at(.199, 0, -4.677)
  const right = k.at(.943, 0, -4.194, -half)
  for (const [y, h, c] of [
    [.403, .806, stone],
    [.963, .314, '#e9e4d9'],
    [1.491, .742, stone],
    [2.045, .366, '#e9e4d9'],
    [2.41, .364, stone],
  ] as const) {
    for (const [wall, length] of [[b, 2.817], [right, 1.055], [rear, 1.486]] as const) {
      const count = c === stone ? Math.ceil(length / .79) : Math.ceil(length / .382)
      const rows = c === stone ? 1 : 3
      for (let i = 0; i < count; i++) {
        const width = length / count
        for (let j = 0; j < rows; j++)
          wall.box(c, (i + .5) * width - length / 2, y + ((j + .5) / rows - .5) * h,
            0, width - .004, h / rows - .004, .038)
      }
    }
  }
  rear.box(white, -.021, 1.59, .046, .474, .986, .062)
  rear.face(pane, -.021, 1.59, .081, .409, .932)
  rear.box(white, -.021, 1.586, .1, .411, .023, .025)
  rear.box(white, -.021, 1.086, .112, .51, .048, .185)
  for (const x of [.035, .114]) {
    rear.tube(x > .1 ? white : '#65742a', x, 1.185, .134, .029, .153)
    rear.tube(ink, x, 1.276, .134, .016, .029)
  }
  b.shade(-.887, .382, 1.25, 1.31, .032)
  b.box('#878993', -.894, .452, .311, .88, .843, .56, .023)
  b.box(white, -.894, .898, .32, .926, .063, .631, .019)
  for (const x of [-1.27, -.518]) b.box(white, x, .952, .32, .173, .055, .631)
  b.box(white, -.894, .952, .087, .582, .055, .167)
  b.box(white, -.894, .952, .586, .582, .055, .099)
  b.box('#e8e5d9', -.894, .932, .357, .589, .014, .368)
  b.box('#aaa9af', -.894, .809, .614, .798, .121, .035)
  b.box(ink, -.894, .819, .671, .431, .016, .021)
  b.tube(ink, -.894, .942, .385, .034, .009)
  for (const x of [-1.09, -.699]) {
    b.box('#adaeb3', x, .431, .61, .369, .598, .03, .01)
    b.box(ink, x + (-.894 - x) * .71, .617, .639, .024, .219, .026)
  }
  b.tube(white, -1.24, 1.06, .092, .043, .178)
  b.tube(ink, -1.24, 1.16, .092, .021, .044)
  b.box(ink, -.894, 1.09, .129, .047, .22, .04)
  b.box(ink, -.894, 1.19, .209, .042, .041, .18)
  for (const x of [-1.08, -.71]) b.tube(ink, x, 1.01, .133, .037, .085)
  b.tube(mirror, -.894, 1.64, .058, .388, .061, .388, 36).rotation.x = half
  b.ring(led, -.894, 1.64, .103, .336, .018)
  b.shade(-.886, .38, 1.86, 1.4, .035, pool)
  b.box(white, .007, .42, .116, .446, .78, .214, .058)
  b.tube(white, .007, .204, .513, .147, .342, .181, 32).scale.z = 1.36
  b.ball(white, .007, .315, .545, .229, .121, .287, 3)
  b.tube(white, .007, .641, .318, .208, .044, .208, 40).rotation.x = half
  b.tube(white, .212, .632, .462, .068, .132).rotation.x = half
  b.tube(white, .007, .43, .545, .221, .061, .217, 24).scale.z = 1.3
  b.tube('#bdd1d8', .007, .468, .545, .15, .01).scale.z = 1.34
  b.ring(white, .007, .472, .545, .188, .032).rotation.x = half
  k.box(glass, -.138, 1.13, -3.72, .831, 1.964, .021)
  for (const x of [-.536, .274]) k.box(stainless, x, 1.128, -3.72, .016, 1.973, .029)
  k.box(stainless, -.13, .164, -3.72, .844, .02, .04)
  k.box(steel, .079, 2.14, -3.72, 1.37, .047, .053)
  k.box(stainless, .22, 1.13, -3.684, .027, .397, .042)
  k.box(steel, -.354, 2.17, -4.18, .42, .029, .03)
  k.tube(steel, -.15, 2.1, -4.18, .118, .058)
}
function patio(k: Kit) {
  k.box('#d6cebf', -2.54, -.046, -5.93, 4.33, .086, 2.29)
  k.box(rug, -2.07, .004, -5.91, 2.77, .017, 1.64)
  k.box(oak, -2.03, .022, -5.11, .828, .034, .47)
  for (const z of [-6.95, -4.95]) k.box(walnut, -4.52, 1.09, z, .124, 2.18, .11)
  for (let i = 0; i < 14; i++) k.box('#955b42', -4.53, .227 + i * .14, -5.95, .078, .126, 2.12)
  for (const z of [-6.71, -5.2]) k.box(walnut, -4.22, .22, z, .409, .438, .104)
  k.box(oak, -4.22, .467, -5.96, .49, .075, 1.95, .02)
  k.tube(ink, -3.44, .294, -6.41, .244, .57, .21)
  k.tube('#7e7365', -3.44, .581, -6.41, .219, .019)
}
function roof(k: Kit) {
  const pitch = .255
  for (const side of [-1, 1]) {
    const wing = k.at(.125 + side * 2.56, 3.25, 0)
    wing.root.rotation.z = -side * pitch
    wing.box(slate, 0, 0, 0, 5.34, .166, 10.478)
    for (let i = 0; i < 24; i++) wing.box('#5e6972', 0, .089, -5.11 + i * .442, 5.28, .017, .04)
    for (const z of [-5.22, 5.22]) wing.box(white, 0, 0, z, 5.32, .21, .101)
  }
  for (const z of [-4.81, 4.81]) {
    for (let i = 0; i < 27; i++) k.box(slate, .125, 2.58 + i * .047, z, 9.58 - i * .355, .051, .12)
  }
  for (const x of [-4.46, -.664]) k.box(white, x, 1.25, 6.08, .213, 2.5, .218)
  for (const side of [-1, 1]) {
    const wing = k.at(-2.56 + side * 1.05, 2.71, 5.53)
    wing.root.rotation.z = -side * .224
    wing.box(slate, 0, 0, 0, 2.18, .107, 1.77)
    wing.box(white, 0, 0, .867, 2.24, .155, .117)
  }
  k.box(ink, -3.0, 1.79, 5.01, .184, .326, .186)
  k.box(lamp, -3.0, 1.8, 5.1, .137, .222, .085)
}

export function structure(occlusion: Occlusion) {
  const base = new Kit()
  base.box('#b8afa5', .125, -.16, 0, 9.71, .28, 9.88, .04)
  base.box(floor, .125, -.033, 0, 9.44, .066, 9.59)
  base.box('#d5c8b6', -2.58, -.05, 5.53, 4.18, .093, 1.46, .02)
  base.box('#b58051', -3.63, .009, 5.16, .889, .019, .453)
  patio(base)
  base.box(stars, .198, .01, -2.08, 1.54, .022, 5.38)
  // Low courses outline the plan even when an upper wall is hidden.
  for (const [x, z, w, d] of [
    [-.65, -2.08, .167, 5.45],
    [1.05, -3.25, .167, 3.1],
    [1.05, 2.71, .167, 4.19],
    [2.95, 0, 3.8, .164],
    [-1, .65, 2.16, .166],
    [-4.32, .65, .556, .166],
    [-.44, -1.85, .424, .166],
    [.875, -1.85, .35, .166],
  ]) {
    base.box(white, x, .198, z, w, .396, d)
  }
  living(base)
  dining(base)
  firstBedroom(base)
  secondBedroom(base)
  const north = new Kit(),
    south = new Kit(),
    east = new Kit(),
    west = new Kit()
  function exterior(side: Kit, x: number, z: number, angle: number, length: number, openings: Opening[]) {
    facade(side.at(x, 0, z, angle), length, openings, base.at(x, 0, z, angle))
  }
  exterior(north, .125, -4.8, 0, 9.45, [
    [-2.18, .961, 'rear'],
    [.06, .628],
    [1.64, .882],
  ])
  north.box(ink, -3.03, 1.82, -4.986, .244, .142, .184)
  north.box(lamp, -3.035, 1.74, -4.986, .194, .04, .119)
  for (const x of [-2.502, -1.61]) north.box(ink, x, 1.1, -4.887, .066, 2.228, .04)
  for (const y of [.262, 2.047]) north.box(ink, -2.06, y, -4.887, .874, .115, .041)
  frame(north, -3.5, 1.56, -4.68, 1.12, 1.13, mandala)
  frame(north, 3.42, 1.63, -4.68, .486, .645, chairPrint)
  exterior(south, .125, 4.8, Math.PI, 9.45, [
    [-2.52, 1.56],
    [2.98, .482],
    [3.76, .933, 'front'],
  ])
  frame(south.at(-1.14, 1.73, 4.68, Math.PI), 0, 0, 0, 1.23, 1.08)
  exterior(east, 4.85, 0, -half, 9.6, [[-3.39, 1.175]])
  frame(east.at(4.72, 1.48, -.837, -half), 0, 0, 0, 1.02, .873, landscape)
  exterior(west, -4.6, 0, half, 9.6, [
    [-2.85, 2.4],
    [2.56, 1.15],
  ])
  frame(west.at(-4.48, 1.51, -1.14, half), 0, 0, 0, .758, 1.016)
  const tv = new Kit(),
    divider = new Kit(),
    closet = new Kit(),
    hall = new Kit(),
    bath = new Kit(),
    cooking = new Kit()
  wall(tv.at(-1, 0, .65), -1.08, 1.08)
  wall(tv.at(-4.32, 0, .65), -.28, .28)
  tvWall(tv)
  tv.box(timber, -3.36, 2.398, .702, 2.56, .384, .12)
  tv.box(timber, .565, 2.398, .702, .97, .384, .12)
  for (const x of [-4.035, -2.1, .1]) tv.box(white, x, 1.106, .686, .053, 2.212, .198)
  tv.box(white, -3.06, 2.18, .686, 1.97, .052, .198)
  wall(divider.at(1.05, 0, 0, half), -4.8, -.91)
  const bedroomDoor = divider.at(1.05, 0, .454, half)
  wall(bedroomDoor, -.456, .456, 2.2)
  bedroomDoor.box(white, 0, 1.1, 0, .91, 2.2, .085)
  for (const y of [.577, 1.61]) bedroomDoor.box('#edece6', 0, y, .044, .71, .872, .022)
  bedroomDoor.ball(steel, -.362, 1, .084, .031)
  wall(divider.at(1.05, 0, 0, half), 1.66, 4.8)
  frame(divider.at(1.17, 1.52, -3.931, half), 0, 0, 0, .62, .41, seascape)
  const picture = divider.at(1.17, 1.72, 3.11, half)
  picture.box(ink, 0, 0, 0, 1.024, .771, .042)
  picture.box(horses, 0, 0, .026, .983, .731, .016)
  wall(closet.at(0, 0, 0), 1.05, 4.85)
  wall(hall.at(-.65, 0, 0, half), -.65, 4.8)
  const washer = new Kit()
  laundry(washer)
  bathroom(bath)
  kitchen(cooking)
  const top = new Kit()
  // The porch chair stays on the slab when the roof lifts.
  const chair = base.at(-1.54, 0, 5.45, -.17)
  for (const x of [-.224, .224])
    for (const z of [-.195, .195]) chair.tube(walnut, x, .21, z, .026, .42)
  for (let i = 0; i < 5; i++) {
    chair.box(walnut, 0, .432, -.204 + i * .101, .524, .04, .091)
    chair.box(walnut, 0, .524 + i * .098, -.228 - i * .017, .524, .086, .04)
  }
  for (const x of [-.226, .226]) chair.box(walnut, x, .69, -.294, .048, .55, .052).rotation.x = -.17
  roof(top)
  return {
    base: base.bake(occlusion),
    north: north.bake(occlusion),
    south: south.bake(occlusion),
    east: east.bake(occlusion),
    west: west.bake(occlusion),
    tv: tv.bake(occlusion),
    divider: divider.bake(occlusion),
    closet: closet.bake(occlusion),
    hall: hall.bake(occlusion),
    laundry: washer.bake(occlusion),
    bath: bath.bake(occlusion),
    cooking: cooking.bake(occlusion),
    roof: top.bake(),
  }
}
