import * as T from 'three'
import { finish } from './surface'
import { white, ink, steel, oak, glass, lamp, half } from './kit'
import {
  bed,
  art,
  cabinets,
  chest,
  legs,
  lampStand,
  nightstands,
  plant,
  screen,
  shower,
  sink,
  sofa,
  stools,
  table,
  toilet,
  vanity,
} from './fittings'
import { tennis, hockey, foosball } from './games'
import { room, stairs, twoFloors, type Level, type Sample } from './levels'
import { poolside } from './poolside'

function lounge(l: Level, s: Sample) {
  const k = l.base
  l.floor(s('tile', 6, 6, .49), -.25, -2, 5.5, 6, true)
  l.wall(
    -.25,
    -5,
    5.5,
    0,
    [
      [-1.18, 1.14, 'window'],
      [.79, 1.14, 'window'],
    ],
    4.86,
  )
  l.wall(2.5, -2, 6, -half, [[1.861, .978, 'door']])
  l.ceiling(-.25, -2, 5.5, 6, 4.86)
  l.high.box(l.wallColor, -3, 3.79, -2, .138, 2.12, 6)
  l.high.box(l.wallColor, -.25, 3.79, 1, 5.5, 2.12, .139)
  for (const z of [-5, 1]) l.high.box(l.wallColor, 3.19, 3.831, z, 1.67, 2.322, .149)
  l.high.box(white, 3.21, 2.754, -2, 1.69, .105, 6.084)
  l.high.box(l.wallColor, 2.16, 1.41, 1.08, 1.54, 2.851, .249)
  l.high.box(white, 1.94, 2.972, .969, 1.24, .076, .116).rotation.z = .51
  l.high.box(l.wallColor, -3, 2.47, -2, .144, .61, 6)
  const rail = l.high.at(2.37, 2.698, -2, -half)
  rail.box(white, 0, 0, 0, 6, .148, .202)
  rail.box(white, 0, .97, 0, 6, .091, .146)
  for (let i = 0; i < 36; i++) rail.box(white, -2.91 + i * .166, .49, 0, .044, .98, .052)
  l.high.box(l.wallColor, 3.83, 3.94, -2, .106, 2.44, 6.04)
  l.high.box(white, 3.12, 4.95, -2, 1.6, .16, 6)
  const wall = k.at(2.349, 0, -2.75, -half)
  const stone = s('stones', 2, 6, .73)
  wall.box(stone, 0, 1.33, 0, 2.153, 2.66, .228)
  wall.box(stone, 0, .212, .199, 2.572, .424, .689)
  wall.box(white, 0, .446, .191, 2.614, .051, .723)
  wall.box(white, 0, 1.416, .135, 2.256, .101, .402)
  screen(wall.at(0, 2.02, .137), s, 1.642)
  art(wall, s('hearth'), 0, .938, .15, 1.576, .554)
  for (const side of [-1, 1]) {
    art(wall, s('print'), side * 1.64, 1.683, -.038, .379, .921)
    const x = side * 1.77
    wall.tube(ink, x, .72, .194, .042, .747, .142)
    wall.tube(ink, x, .213, .194, .145, .426, .079)
  }
  for (const z of [-4.229, -.842]) plant(l.high.at(3.13, 2.83, z), .75)
  const couch = k.at(-1.857, 0, -2.625, half)
  sofa(couch, 3.04, '#f0ddd1', s('pillow'))
  couch.box('#eedaca', -1.083, .262, .811, .871, .451, 1.252, .095)
  sofa(k.at(-.567, 0, -4.397, .291), 1.214, '#d2c6b8', '#ddcabc', 1)
  k.box(s('rug', 3, 4), -.21, .019, -2.55, 2.931, .031, 3.86)
  const basket = s('basket', 6, 1)
  k.tube(basket, -.114, .262, -2.41, .527, .477, .511, 42)
  k.tube('#ded3bc', -.114, .508, -2.41, .519, .02, .525, 42)
  k.shade(-.114, -2.41, 1.82, 1.82, .044)
  plant(k.at(-.114, .523, -2.41), .52)
  k.tube(basket, -1.73, .244, -.724, .311, .488)
  for (let i = 0; i < 8; i++)
    l.high.at(-.23, 3.967, -2.25, (i * Math.PI) / 4).box('#756856', .561, 0, 0, .984, .043, .121)
  for (const x of [.85, 1.31]) k.beam(ink, [x, 0, -4.43], [x, 1.91, -4.855], .018)
  for (let i = 0; i < 6; i++) k.box(ink, 1.08, .183 + i * .299, -4.475 - i * .066, .468, .029, .028)
}

function meals(l: Level, s: Sample) {
  const k = l.base,
    tile = s('tile', 5, 5, .46)
  l.floor(tile, -5, -1.5, 4, 7, true)
  l.ceiling(-5, -1.5, 4, 7)
  l.wall(-7, -1.5, 7, half, [[2.21, 1.4, 'window']])
  l.wall(-5, -5, 4, 0, [
    [-.63, 1.65, 'window'],
    [1.326, .889, 'sliding'],
  ])
  l.wall(-5, 2, 4, Math.PI, [[.061, .958, 'open']])
  table(k.at(-5.395, 0, -3.658), glass, 4, true, true)
  for (let i = 0; i < 14; i++) l.roof.at(-5.39, 2.48, -3.658, i * .449).tube(lamp, .169, 0, 0, .019, .273)
  glass.opacity = .092
  l.high.box(white, -3.66, 1.14, -5.033, .883, 2.24, .025)
  l.high.box('#8aaeb5', -3.66, 1.15, -5.002, .78, 2.044, .043)
  for (let j = 0; j < 5; j++) l.high.box(white, -3.664, .466 + j * .339, -4.94, .792, .024, .014)
  const run = k.at(-6.577, 0, .165, half)
  cabinets(run, 6, white)
  run.box(steel, -.34, .446, .311, .514, .793, .088)
  run.box(ink, -.34, .519, .363, .408, .44, .017)
  run.box(ink, -.34, .944, 0, .571, .028, .539)
  run.box(steel, -.34, 1.737, .104, .562, .331, .118)
  run.box(ink, -.373, 1.732, .169, .436, .26, .026)
  const bar = k.at(-3.512, 0, -.516, -half)
  cabinets(bar, 4, white, false)
  sink(bar.at(-.18, 0, 0))
  cabinets(k.at(-4.112, 0, -1.526), 3, white, false)
  stools(k.at(-2.818, 0, -.751, -half), 3)
  k.box('#548832', -3.05, 1.33, 1.038, .109, 2.65, 1.857)
  k.box(steel, -3.59, 1.03, 1.334, .836, 2.064, .969, .047)
  k.at(-4.02, 1.04, 1.334, -half).face(s('fridge'), 0, 0, 0, .924, 1.991)
  cabinets(k.at(-3.526, 0, .337, -half), 1, white)
  plant(k.at(-3.45, 2.389, .362), .34)
  l.floor(tile, -4.75, 4.75, 4.5, 5.5, true)
  l.ceiling(-4.75, 4.75, 4.5, 5.5)
  l.wall(-7, 4.75, 5.5, half)
  l.wall(-4.75, 7.5, 4.5, Math.PI, [[0, 2.704, 'window']])
  table(k.at(-4.643, 0, 4.647, half), '#957860')
  k.box('#c6bfb0', -4.643, .008, 4.65, 2.624, .012, 3.641)
}
function mainBedroom(l: Level, s: Sample) {
  const k = l.base
  room(l, 4.75, -2.9, 4.5, 4.2, s('wood', 4, 5, .57), [[0, 2.836, 'window']])
  const b = k.at(6.86, 0, -2.96, -half)
  bed(b, 1.887, white, '#eee4d3', s('pillow'))
  for (const side of [-1, 1]) {
    const stand = b.at(side * 1.4, 0, .358)
    legs(stand, .469, .338, .191, oak)
    chest(stand.at(0, .184, 0), .526, .421, .43, 2, oak, white)
    lampStand(stand.at(0, .636, 0))
  }
  b.box(s('flowers'), 0, .018, 2.432, 2.38, .031, .684)
  const tv = k.at(2.858, 0, -3.33, half)
  chest(tv, 1.686, .794, .511, 3, oak, white)
  plant(tv.at(0, .834, 0), .58)
  screen(tv.at(0, 1.685, -.18), s)
  room(l, 5, .6, 4, 2.8, finish('#dfd3bf', 'stone', .44))
  k.box(s('carpet', 3, 2), 4.5, .009, .638, 1.622, .017, .697)
  const arch = l.high.at(5.43, 1.704, -.696)
  arch.box(l.pane, 0, -.286, 0, .901, .62, .027)
  arch.tube(l.pane, 0, 0, 0, .45, .03, .45, 48).rotation.x = half
  arch.part(new T.TorusGeometry(.458, .026, 8, 36, Math.PI), white, 0, 0, .027)
  for (const y of [-.59, -.31, .006]) arch.box(white, 0, y, .036, .95, .032, .048)
  for (const x of [-.464, .464]) arch.box(white, x, -.288, .036, .042, .633, .054)
  vanity(k.at(6.589, 0, .55, -half), 2.22, true)
  shower(k.at(4.131, 0, -.25))
  toilet(k.at(4.16, 0, 1.518, Math.PI))
}
function utilities(l: Level, s: Sample) {
  const k = l.base,
    tile = s('tile', 3, 3)
  room(l, -1.75, 6.25, 1.5, 2.5, tile)
  const bright = new T.MeshBasicMaterial({ color: 0xffface })
  const rim = k.at(-2.097, 1.6, 5.918, half)
  for (const sign of [-1, 1]) {
    rim.box(bright, sign * .537, 0, -.236, .011, .899, .011)
    rim.box(bright, 0, sign * .442, -.236, 1.084, .012, .011)
  }
  vanity(k.at(-2.097, 0, 5.918, half), 1.24, false, white, s('vanity', 1, 1, .49, 1.69))
  for (let i = 0; i < 3; i++)
    art(l.high, s(i === 1 ? 'bouquet' : 'leaf'), -2.167 + i * .411, 1.62, 5.104, .33, .495, oak)
  toilet(k.at(-1.699, 0, 7.008, Math.PI))
  room(l, .25, 6.25, 2.5, 2.5, tile)
  plant(k.at(-2.15, .943, 6.391), .36)
  const wash = k.at(1.025, 0, 6.107, -half)
  wash.box(s('splash', 2, 2), 0, 1.416, -.334, 2.06, 1.036, .024)
  for (const x of [-.425, .425]) {
    wash.box(white, x, .49, 0, .82, .978, .75, .052)
    wash.box('#f4f4f1', x, 1.077, -.286, .813, .246, .178, .028).rotation.x = -.286
    wash.box('#e6e5df', x, .987, .05, .669, .03, .495, .014)
    wash.box(white, x, 2.078, -.144, .808, .674, .384, .026)
    for (let i = 0; i < 3; i++)
      wash.tube(steel, x - .222 + i * .222, 1.108, -.18, .042, .045).rotation.x = half
  }
  art(l.high, s('sign'), .06, 1.86, 5.104, .853, .268, oak)
  l.floor(tile, -.5, 3, 4, 4, true)
  l.floor(tile, 2.25, 1.5, 1.5, 1)
  l.ceiling(-.5, 3, 4, 4)
  stairs(k.at(.825, 0, 1.22), 3.584)
  room(l, 4.25, 4.75, 5.5, 5.5, '#ac9e93')
  const feature = l.high.at(6.899, 0, 4.75, -half)
  feature.box(s('brick', 8, 2), 0, 1.356, 0, 5.33, 2.695, .038)
  feature.ring(ink, .15, 1.663, .047, .412, .023)
  for (let i = 0; i < 12; i++)
    feature
      .at(.15, 1.663, .049)
      .box(ink, .332 * Math.sin(i * .524), .332 * Math.cos(i * .524), 0, .023, .073, .018)
  feature.box('#c8232b', -1.213, 1.69, .062, .769, .319, .04, .017)
  for (let j = 0; j < 6; j++) l.high.box('#ebe7dd', 4.25, .249 + j * .425, 7.39, 5.175, .402, .034)
  for (const x of [1.97, 3.54, 5.11, 6.64]) l.high.box('#988d82', x, 1.29, 7.317, .035, 2.581, .054)
  for (const y of [.461, .88, 1.299, 1.72, 2.14]) l.high.box('#948f82', 4.25, y, 7.32, 5.173, .03, .046)
  l.high.box(white, 6.8, 2.15, 3.561, .169, .337, .89, .039)
  for (const rotation of [-.79, .79])
    feature.box(white, 1.67, 1.639, .064, .695, .108, .04).rotation.z = rotation
  tennis(k.at(5.513, 0, 5.366, half))
  hockey(k.at(2.731, 0, 3.982, half))
  foosball(k.at(3.271, 0, 6.41))
  screen(k.at(4.35, 1.73, 2.119), s)
  legs(k.at(4.39, 0, 2.447), 2.234, .349, .961)
  k.box('#755037', 4.39, .982, 2.45, 2.696, .082, .501)
  stools(k.at(4.34, 0, 2.98), 3)
}
function upstairs(l: Level, s: Sample) {
  const k = l.base,
    carpet = s('carpet', 8, 9, .93)
  room(l, -4, -.75, 4, 4.5, carpet, [[.564, 1.14, 'window']])
  const bunk = k.at(-2.913, 0, -2.67)
  bed(bunk, 1.416, s('taupe', 2, 3), steel, '#e3d4b8')
  for (const z of [.02, 2.1]) for (const x of [-.233, .74]) bunk.tube(steel, x, .907, z, .033, 1.814)
  bunk.box(white, .247, 1.504, 1.05, .993, .207, 2.093, .08)
  for (const y of [1.39, 1.666, 1.82]) {
    for (const x of [-.236, .74]) bunk.box(steel, x, y, 1.056, .055, .048, 2.156, .023)
    for (const z of [0, 2.1]) bunk.box(steel, .249, y, z, .98, .052, .056, .025)
  }
  for (const x of [-.233, .16]) bunk.beam(steel, [x - .381, 0, 2.122], [x, 1.82, 2.122], .033)
  for (let i = 0; i < 6; i++)
    bunk.box(steel, -.36 + i * .064, .208 + i * .291, 2.135, .411, .039, .066)
  const dresser = k.at(-5.616, 0, -.702, half)
  chest(dresser, 1.58, .82, .466, 3, oak)
  plant(dresser.at(0, .85, 0), .45)
  screen(dresser.at(0, 1.65, -.167), s)
  for (const x of [-5.35, -4.655]) art(l.high, s('block'), x, 1.517, -2.89, .489, .548)
  room(l, 0, -.75, 4, 4.5, carpet, [[.44, 1.176, 'window']], 1)
  const guest = k.at(0, 0, -2.869)
  bed(guest, 1.67, s('quilt', 2, 2, .89, 1.47), '#c3a898', '#e1d4c5')
  nightstands(guest, 1.248)
  art(l.high, s('abstract'), 0, 1.84, -2.89, 1.282, .692, '#e2d9ca')
  chest(k.at(1.272, 0, 1.105, Math.PI), 1.206, .884, .476)
  screen(k.at(1.272, 1.64, 1.361, Math.PI), s, 1.048)
  l.floor(carpet, 4, -.75, 4, 4.5)
  l.wall(4, -3, 4, 0, [[-1.11, 1.281, 'window']])
  l.wall(6, -.75, 4.5, -half)
  l.ceiling(4, -.75, 4, 4.5)
  const loft = k.at(4.568, 0, -2.594)
  loft.box(white, 0, 1.212, 0, 2.39, 2.424, .537)
  for (const sign of [-1, 1]) {
    loft.box('#eeeae2', sign * .388, 1.208, .281, .747, 2.242, .044)
    loft.box('#e2dcd1', sign * .986, 1.208, .277, .372, 2.238, .032)
    for (let i = 0; i < 5; i++) loft.box(white, sign * .986, .131 + i * .542, .396, .394, .052, .24)
    plant(loft.at(sign * .986, .724, .391), .399)
  }
  sofa(k.at(2.676, 0, -1.211, half), 1.026, '#b5a08f', '#c2ae97', 1)
  screen(k.at(5.88, 1.601, .382, -half), s)
  l.floor(carpet, 1.75, 2.75, 8.5, 2.5)
  l.wall(6, 2.75, 2.5, -half)
  l.wall(1.75, 4, 8.5, Math.PI)
  l.ceiling(1.75, 2.75, 8.5, 2.5)
  k.box(white, 4, .96, 1.49, 3.97, .069, .073)
  for (let i = 0; i < 24; i++) k.box(white, 2.092 + i * .166, .484, 1.49, .044, .968, .054)
  room(l, -4.25, 2.75, 3.5, 2.5, s('tile'), [[0, 1.137, 'window']], 1)
  vanity(k.at(-4.355, 0, 1.926), 2.171, true)
  const plaque = l.high.at(-2.97, 1.76, 1.596)
  for (let i = 0; i < 12; i++)
    plaque
      .at(0, 0, 0)
      .ring('#a28763', Math.sin(i * .524) * .077, Math.cos(i * .524) * .077, 0, .069, .004)
  shower(k.at(-5.52, 0, 2.931, half))
}
export const build = twoFloors(
  'blue-pool-house',
  '#eee3d2',
  [
    [-.41, 2.08, -2.42],
    [-5.5, 2.19, -3.4],
    [-5.14, 2.08, 4.68],
    [5.71, 1.29, -1.435],
    [5.63, 1.26, -4.34],
    [4.55, 2.06, 4.57],
    [-2.09, 1.97, 5.911],
  ],
  [
    [-.51, 1.6, -4.61],
    [-6.53, 1.58, -3.416],
    [-3.06, 1.54, -4.61],
    [4.24, 1.54, -4.622],
    [1.679, 1.47, -.72],
    [-4.59, 1.61, 7.06],
  ],
  {
    lamps: [
      [-4.7, 1.64, -2.63],
      [-1.25, 1.01, -2.56],
      [1.23, 1.01, -2.56],
      [3, 2.28, -.93],
      [-4.35, 2.04, 1.97],
    ],
    windows: [
      [-3.48, 1.58, -2.74],
      [1.78, 1.5, -.41],
      [2.84, 1.63, -2.67],
      [-2.83, 1.53, 2.9],
    ],
  },
  (l, upper, s) => {
    poolside(l, s, false)
    lounge(l, s)
    meals(l, s)
    mainBedroom(l, s)
    utilities(l, s)
    upstairs(upper, s)
  },
)
