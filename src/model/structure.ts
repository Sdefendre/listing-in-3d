import * as T from 'three'
import {reflect} from './reflections'
import type { Occlusion } from './occlusion'
import { Kit, half, ink, lamp, white, glass, steel, walnut, pool } from './kit'
import {
  cedar, chairPrint, dryerFront, floor, front, gardenView, horses,
  landscape, led, mandala, mirror, pane, plaster, reflection,
  rug, screen, seascape, stainless, stars, stone, timber,
  washerFront, welcome, wicker, wood,
} from './patterns'
import { dining, firstBedroom, frame, kitchen, living, secondBedroom, tvWall } from './furniture'

const slate = '#485561'
const siding = '#dededb'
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
    k.box(door === 'front' ? ink : white, center, top, 0, w + .14, .095, .29)
    for (const x of [a, b]) k.box(door === 'front' ? ink : white, x, (base + top) / 2, 0, .084, top - base, .284)
    if (door) {
      k.box(door === 'front' ? walnut : white, center, 1.08, 0, w, 2.17, .122)
      if (door === 'front') {
        // Only the already obscured door panel is sampled. Keep the outer
        // trim separate and omit the exterior handle mesh.
        const porch = k.at(center, 0, -.065, Math.PI)
        porch.face(front, 0, 1.086, 0, w, 2.172)
        for (const side of [-1, 1]) {
          porch.box('#262528', side * (w / 2 + .035), 1.1, .079, .085, 2.23, .167)
          for (const y of [.589, 1.44, 1.92])
            k.box('#89532d', center + side * .196, y, .074, .323, y < 1 ? .884 : .364, .041, .016)
        }
        porch.box('#242527', 0, 2.223, .078, w + .172, .102, .177)
        porch.box('#d3cec4', 0, .048, .108, w + .161, .096, .284)
      } else {
        k.face(gardenView, center, 1.18, .072, w - .28, 1.775)
        k.box(white, center, 1.18, .078, .021, 1.79, .018)
        for (const y of [.989, 1.52]) k.box(white, center, y, .078, w - .223, .036, .018)
      }
      if (door === 'rear') k.tube(ink, a + .129, 1, .098, .036, .054).rotation.x = half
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
    stack.tube(stainless, .038, y, .395, .238, .026, .238, 48).rotation.x = half
    stack.tube(screen, .038, y, .407, .204, .006, .204, 48).rotation.x = half
    stack.ring(steel,.038,y,.413,.215,.006)
    stack.box(ink,.297,y,.414,.036,.164,.026,.012)
    for (let j=0;j<5;j++) stack.box(steel,.039+j*.031,.31,.369,.02,.006,.014)
    stack.tube(glass, .038, y, .412, .229, .014, .229, 48).rotation.x = half
    stack.ring(ink, .038, y, .406, .264, .026)
    stack.ring(stainless, .038, y, .389, .292, .011)
  }
  l.tube('#775a89', .137, 1.955, .42, .066, .21, .079)
  l.tube(white, .137, 2.079, .42, .038, .046)
  l.box(ink, -.213, 2.226, .764, 1.47, .069, .052)
  const door = l.at(-.671, 0, .779)
  door.box('#bcb9af', 0, 1.089, 0, .735, 2.178, .033)
  for (const x of [-.34, .34]) door.box(white, x, 1.089, .029, .065, 2.178, .057)
  for (const y of [.045, 1.09, 2.13]) door.box(white, 0, y, .029, .646, .086, .057)
  for (let i = 0; i < 27; i++)
    for (const y of [.109, 1.153])
      door.box('#f8f6ed', 0, y + i * .0354, .038, .627, .026, .031).rotation.x = -.43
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
  for (const x of [-1.093,-.7]) {
    for (const dx of [-.159,.159]) b.box('#b2b3b8',x+dx,.43,.632,.047,.596,.017)
    for (const y of [.157,.706]) b.box('#b2b3b8',x,y,.632,.363,.044,.017)
  }
  b.tube(white,-.623,1.071,.16,.034,.182)
  b.box(ink,-.621,1.19,.178,.017,.042,.056)
  b.tube(white, -1.24, 1.06, .092, .043, .178)
  b.tube(ink, -1.24, 1.16, .092, .021, .044)
  b.box(ink, -.894, 1.09, .129, .047, .22, .04)
  b.box(ink, -.894, 1.19, .209, .042, .041, .18)
  for (const x of [-1.08, -.71]) b.tube(ink, x, 1.01, .133, .037, .085)
  b.tube(mirror, -.894, 1.64, .058, .388, .061, .388, 36).rotation.x = half
  reflect(b,new T.CircleGeometry(.384,56),-.894,1.64,.093,['bathroom'])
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
  reflect(k,new T.PlaneGeometry(.801,1.946),-.138,1.13,-3.702,['bathroom'],.16)
  k.box(glass, -.138, 1.13, -3.72, .831, 1.964, .021)
  for (const x of [-.536, .274]) k.box(stainless, x, 1.128, -3.72, .016, 1.973, .029)
  k.box(stainless, -.13, .164, -3.72, .844, .02, .04)
  k.box(steel, .079, 2.14, -3.72, 1.37, .047, .053)
  k.box(stainless, .22, 1.13, -3.684, .027, .397, .042)
  k.box(steel, -.354, 2.17, -4.18, .42, .029, .03)
  k.tube(steel, -.15, 2.1, -4.18, .118, .058)
  const spot=k.at(.18,2.51,-2.95)
  spot.box(steel,0,0,0,.28,.055,.106,.012)
  spot.tube(stainless,0,-.078,0,.06,.113).rotation.z=.39
  spot.ball(led,.026,-.135,0,.059,.021,.06)
}
function patio(k: Kit) {
  k.box('#dddcd4', -2.54, -.046, -6.22, 4.33, .086, 2.83)
  k.box(rug, -2.41, .004, -6.38, 1.99, .017, 3.05).rotation.y = half
  k.box(wood, -2.03, .022, -5.19, .883, .034, .47)
  for (const z of [-7.33, -4.95]) k.box(walnut, -4.46, 1.23, z, .143, 2.46, .14)
  for (let i = 0; i < 16; i++) k.box(cedar, -4.53, .179 + i * .152, -6.17, .078, .14, 2.54)
  for (const z of [-7.13, -5.13]) k.box(walnut, -4.22, .22, z, .409, .438, .104)
  k.box(cedar, -4.22, .45, -6.14, .49, .075, 2.37, .017)
  k.tube(wicker, -3.61, .289, -6.9, .258, .56, .253, 36)
  k.tube('#7e7365', -3.61, .575, -6.9, .232, .018)
  k.ring('#373433', -3.61, .578, -6.9, .243, .016).rotation.x = half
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
  k.box('#4a4c4c', -2.56, 2.5, 5.52, 4.18, .051, 1.476)
  k.box(ink, -2.92, 1.917, 5.01, .159, .284, .156)
  k.box(lamp, -2.92, 1.92, 5.081, .118, .209, .054)
}

export function structure(occlusion: Occlusion) {
  const base = new Kit()
  base.box('#b8afa5', .125, -.16, 0, 9.71, .28, 9.88, .04)
  base.box(floor, .125, -.033, 0, 9.44, .066, 9.59)
  base.box('#c9c8c4', -2.58, -.05, 5.53, 4.18, .093, 1.46, .02)
  base.box('#876849', -3.59, .009, 5.39, .801, .022, .364)
  base.shade(-3.59, 5.39, .804, .367, .022, welcome)
  patio(base)
  base.box(stars, .198, .01, -2.08, 1.54, .022, 5.38)
  // Low courses outline the plan even when an upper wall is hidden.
  for (const [x, z, w, d] of [
    [-.65, -2.08, .167, 5.45],
    [1.05, -3.25, .167, 3.1],
    [1.05, 2.855, .167, 3.89],
    [2.95, 0, 3.8, .164],
    [-1, .65, 2.16, .166],
    [-4.32, .65, .556, .166],
    [-.44, -1.85, .424, .166],
    [.954, -1.85, .103, .166],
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
  const back = north.at(-2.055, 0, -4.952, Math.PI)
  back.box(ink, -1.11, 1.954, .092, .224, .13, .184)
  back.box(lamp, -1.11, 1.899, .092, .178, .038, .119)
  back.box('#212427', 0, 1.109, 0, .945, 2.183, .083)
  back.face(reflection, 0, 1.172, .044, .581, 1.673)
  for (const side of [-1, 1]) {
    back.box(white, side * .513, 1.114, .043, .062, 2.211, .087)
    for (let j = 0; j < 11; j++)
      back.box('#bdc4c3', side * .778, .093 + j * .197, -.016, .491, .177, .041)
  }
  frame(north, -3.5, 1.56, -4.68, 1.12, 1.13, mandala)
  frame(north, 3.42, 1.63, -4.68, .486, .645, chairPrint)
  exterior(south, .125, 4.8, Math.PI, 9.45, [
    [-2.52, 1.56],
    [3.76, .933, 'front'],
  ])
  frame(south.at(-1.14, 1.73, 4.68, Math.PI), 0, 0, 0, 1.23, 1.08)
  exterior(east, 4.85, 0, -half, 9.6, [[-3.35, 1.53]])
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
  tv.box(timber, -4.31, 1.11, .748, .535, 2.22, .047)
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
  // Jambs and lintel frame the opening from the utility hall.
  wall(bath.at(.2, 0, -1.85), -.77, -.51)
  wall(bath.at(.2, 0, -1.85), .747, .77)
  wall(bath.at(.2, 0, -1.85), -.51, .73, 2.29)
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
