import * as T from 'three'
import { duvet, cloth, cushion } from './textiles'
import { reflect } from './reflections'
import { finish } from './surface'
import { white, ink, steel, oak, glass, lamp, half } from './kit'
import {
  bed,
  art,
  cabinets,
  brass,
  chest,
  legs,
  lampStand,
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
  l.high.box(l.wallColor, -3, 2.47, -2, .144, .61, 6)
  const rail = l.high.at(2.37, 2.698, -2, -half)
  rail.box(white, 0, 0, 0, 6, .148, .202)
  rail.box(white, 0, .97, 0, 6, .091, .146)
  for (let i = 0; i < 36; i++) rail.box(white, -2.91 + i * .166, .49, 0, .044, .98, .052)
  l.high.box(l.wallColor, 3.83, 3.94, -2, .106, 2.44, 6.04)
  l.high.box(white, 3.12, 4.95, -2, 1.6, .16, 6)
  const stair = l.high.at(2.19, 2.631, .314, -half)
  for (let i = 0; i < 10; i++) {
    const post = stair.at(.068 * i, -.062 * i, 0)
    post.box(white, 0, .471, 0, .039, .937, .039)
    post.box(l.wallColor, 0, -.145, 0, .072, .296, .274)
  }
  for (const y of [.016, .947]) stair.beam(white, [0, y, 0], [.681, y - .62, 0], .054)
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
    for (let i = 0; i < 15; i++) {
      const strip = wall.at(x, 0, .194, i * .419)
      strip.beam(ink, [.061, 0, 0], [.136, .421, 0], .01)
      strip.beam(ink, [.136, .421, 0], [.039, .921, 0], .01)
      strip.beam(ink, [.039, .921, 0], [.038, 1.069, 0], .009)
    }
    for (const [r, y] of [
      [.061, .016],
      [.136, .421],
      [.04, 1.069],
    ])
      wall.ring(ink, x, y, .194, r, .011).rotation.x = half
  }
  for (const z of [-4.229, -.842]) plant(l.high.at(3.13, 2.83, z), .75)
  const couch = k.at(-1.857, 0, -2.625, half)
  sofa(couch, 3.04, '#f0ddd1', s('pillow'))
  couch.box('#eedaca', -1.083, .262, .811, .871, .451, 1.252, .095)
  sofa(k.at(-.567, 0, -4.397, .291), 1.214, '#d2c6b8', '#ddcabc', 1)
  k.box(s('rug', 3, 4), -.21, .019, -2.55, 2.931, .031, 3.86)
  const basket = s('basket', 6, 1, .86, 1.74)
  k.tube(basket, -.114, .262, -2.41, .527, .477, .511, 42)
  k.tube('#ded3bc', -.114, .508, -2.41, .519, .02, .525, 42)
  k.shade(-.114, -2.41, 1.82, 1.82, .044)
  for (let j = 0; j < 12; j++)
    k.ring('#c8b696', -.114, .523, -2.41, .028 + j * .043, .009).rotation.x = half
  const display = k.at(-.114, .523, -2.41)
  display.tube('#cfb994', 0, .103, 0, .045, .206, .072)
  for (let i = 0; i < 8; i++) {
    const stem = display.at(0, .182, 0, i * 2.4)
    const h = .226 + .163 * Math.sin(i * 8)
    stem.beam('#826445', [0, 0, 0], [.146, h, 0], .003)
    for (let j = 1; j < 5; j++)
      stem.ball(j % 2 ? '#f5e0b6' : '#b07843', j * .036, (j * h) / 4, 0, .019, .023, .014)
  }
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
  table(k.at(-5.395, 0, -3.658), 4, true, true)
  for (let i = 0; i < 14; i++) l.roof.at(-5.39, 2.48, -3.658, i * .449).tube(lamp, .169, 0, 0, .019, .273)
  glass.opacity = .092
  // Keep the glazed garden door open to the modelled lanai.
  for (const x of [-4.05, -3.274]) l.high.box(white, x, 1.12, -4.942, .062, 2.218, .055)
  for (let j = 0; j < 5; j++) l.high.box(white, -3.664, .466 + j * .339, -4.94, .792, .024, .014)
  const run = k.at(-6.577, 0, .165, half)
  for (const x of [-3.88, -5.936])
    for (const z of [-1.363, .714]) l.roof.tube(lamp, x, 2.747, z, .071, .021)
  const quartz = finish('#f8f5ed', 'stone', .38)
  cabinets(run, 6, quartz)
  run.box(s('splash', 6, 2), 0, 1.247, -.239, 3.51, .613, .073)
  for (const x of [-1.14, -.92, -.703]) {
    run.tube(steel, x, 1.057, .081, .081, .232)
    run.tube(ink, x, 1.173, .081, .085, .019)
  }
  run.box(ink, .443, 1.106, .056, .272, .333, .257, .033)
  run.box(steel, .443, 1.198, .197, .253, .084, .043)
  run.tube(steel, .443, 1.012, .214, .056, .126)
  plant(run.at(-1.13, 2.342, 0), .43)
  run.box(steel, -.34, .446, .311, .514, .793, .088)
  run.box(ink, -.34, .519, .363, .408, .44, .017)
  run.box(ink, -.34, .944, 0, .571, .028, .539)
  run.box(steel, -.34, 1.737, .104, .562, .331, .118)
  run.box(ink, -.373, 1.732, .169, .436, .26, .026)
  const bar = k.at(-3.512, 0, -.516, -half)
  cabinets(bar, 4, quartz, false)
  sink(bar.at(-.18, 0, 0))
  cabinets(k.at(-4.112, 0, -1.526), 3, quartz, false)
  k.tube(oak, -4.192, .958, -1.51, .213, .034)
  for (const dx of [-.071, .071]) {
    k.tube('#ccc4af', -4.192 + dx, 1.061, -1.52, .041, .181)
    k.tube(brass, -4.192 + dx, 1.153, -1.52, .042, .013)
  }
  stools(k.at(-2.818, 0, -.751, -half), 3)
  k.box(l.wallColor, -3.05, 1.33, 1.038, .109, 2.65, 1.857)
  k.box(steel, -4.077, 1.03, 1.334, .836, 2.064, .969, .047)
  for (let i = 0; i < 3; i++) {
    const jar = k.at(-3.52, 2.342, .093 + i * .307)
    jar.tube(brass, 0, .118, 0, .089, .247, .089, 8)
    jar.tube(ink, 0, .243, 0, .095, .016)
  }
  k.box(white, -3.52, 2.16, .342, .593, .348, .976)
  k.box('#f6f2eb', -3.52, 2.127, -.16, .559, .26, .026, .012)
  k.box(brass, -3.52, 2.028, -.186, .096, .011, .018)
  k.box(white, -3.51, 1.696, .295, .574, .596, .849)
  k.box('#ede9de', -3.52, 1.693, -.133, .547, .54, .034, .013)
  k.box(brass, -3.288, 1.55, -.161, .014, .117, .019)
  for (const z of [.112, .571]) {
    k.box(white, -3.829, 2.16, z, .041, .344, .452, .011)
    k.tube(brass, -3.87, 2.079, z, .009, .132)
  }
  const fridge = k.at(-4.077, 1.04, .838, Math.PI)
  fridge.face(s('fridge'), 0, 0, 0, .822, 1.991)
  for (const x of [-.049, .049]) fridge.box(steel, x, .106, .044, .023, .806, .062, .01)
  fridge.box(white, 0, 1.21, -.184, .874, .374, .538, .014)
  fridge.box(ink, 0, 1.209, .086, .005, .365, .005)
  for (const x of [-.273, .238]) plant(fridge.at(x, 1.406, -.183), .303)
  cabinets(k.at(-3.526, 0, .019, -half), 1, quartz, false)
  plant(k.at(-3.45, .944, .362), .34)
  for (const x of [-3.39, -3.906])
    for (const y of [.226, .649]) k.box(white, x, y, -1.858, .484, .393, .021, .007)
  for (let i = 0; i < 4; i++) {
    const canister = k.at(-6.36, .946, -1.43 + i * .212)
    canister.tube(white, 0, .097, 0, .082, .192)
    canister.tube(oak, 0, .198, 0, .085, .017)
  }
  l.high.box(l.wallColor, -2.47, 1.357, 3.83, .125, 2.714, 3.56)
  for (let i = 0; i < 2; i++) l.high.box(white, -2.58, 1.486 + i * .39, 3.837, .302, .044, 2.38)
  for (const z of [3.02, 3.39, 4.534]) plant(l.high.at(-2.65, 1.908, z), .49)
  for (const z of [3.13, 4.15, 4.677]) l.high.tube(oak, -2.65, 1.649, z, .05, .287, .096)
  l.floor(tile, -4.75, 4.75, 4.5, 5.5, true)
  l.ceiling(-4.75, 4.75, 4.5, 5.5)
  l.wall(-7, 4.75, 5.5, half)
  l.wall(-4.75, 7.5, 4.5, Math.PI, [[0, 2.704, 'window']])
  table(k.at(-4.643, 0, 4.647, half))
  k.box(s('rug', 2, 3), -4.643, .008, 4.65, 2.794, .012, 3.695)
  for (const [x, z, y] of [
    [-4.64, 4.65, 2.174],
    [-5.39, -3.66, 2.293],
  ]) {
    l.roof.tube(brass, x, (2.76 + y) / 2, z, .014, 2.76 - y)
    for (const dy of [0, .166]) l.roof.ring(brass, x, y + dy, z, .214, .009).rotation.x = half
    for (let i = 0; i < 16; i++) {
      const stem = l.roof.at(x, y, z, i * .393)
      stem.tube(brass, .213, .083, 0, .007, .166)
      stem.ball(lamp, .205, -.035, 0, .017, .052, .016)
    }
    l.roof.ball(lamp, x, y + .056, z, .136, .098, .136)
  }
}
function mainBedroom(l: Level, s: Sample) {
  const k = l.base
  room(l, 4.75, -2.9, 4.5, 4.2, s('wood', 4, 5, .57), [[0, 2.836, 'view']])
  const b = k.at(6.86, 0, -2.96, -half)
  bed(b, 1.887, white, '#eee4d3', s('pillow'))
  for (const side of [-1, 1]) {
    const stand = b.at(side * 1.4, 0, .358)
    legs(stand, .469, .338, .191, oak)
    chest(stand.at(0, .184, 0), .526, .421, .43, 2, oak, white)
    lampStand(stand.at(0, .636, 0))
  }
  for (const side of [-1, 1]) cushion(b, side * .456, .932, .453, .682, .526, '#bca897', side * .07)
  cushion(b, 0, .873, .601, .436, .406, s('pillow'))
  for (let i = 0; i < 11; i++) l.high.tube(cloth('#c8c2b7'), 3.366 + i * .043, 1.164, -4.82, .064, 2.328)
  l.roof.tube(brass, 4.64, 2.58, -2.679, .021, .382)
  for (let i = 0; i < 12; i++)
    l.roof.at(4.64, 2.31, -2.679, i * .524).ball(lamp, .177, 0, 0, .037, .104, .032)
  b.box(s('flowers'), 0, .018, 2.432, 2.38, .031, .841)
  const tv = k.at(2.858, 0, -3.641, half - .317)
  chest(tv, 1.686, .794, .511, 3, oak, white)
  plant(tv.at(0, .834, 0), .58)
  screen(tv.at(0, 1.685, -.041), s)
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
  wash.box(white, 0, 1.268, -.293, .096, .135, .039)
  wash.beam(ink, [0, 1.3, -.261], [.073, .974, -.16], .006)
  for (const x of [-.425, .425]) {
    wash.box(white, x, .49, 0, .82, .978, .75, .052)
    wash.box('#f4f4f1', x, 1.077, -.286, .813, .246, .178, .028).rotation.x = -.286
    wash.box('#e6e5df', x, .987, .05, .669, .03, .495, .014)
    wash.box(white, x, 2.078, -.144, .808, .674, .384, .026)
    for (let i = 0; i < 3; i++) {
      const dx = x - .222 + i * .222
      wash.tube(white, dx, 1.107, -.18, i === 1 ? .056 : .039, .044).rotation.x = half
      wash.ring('#969792', dx, 1.107, -.158, i === 1 ? .057 : .04, .003)
      wash.box('#a5a395', dx, 1.121, -.153, .006, .023, .008)
    }
    wash.box(white, x, .998, .319, .264, .024, .071, .009)
    for (const dx of [-.193, .193]) {
      wash.box(white, x + dx, 2.073, .061, .364, .639, .026, .011)
      wash.ball(steel, x + dx * .207, 1.879, .093, .021)
    }
  }
  art(l.high, s('sign'), .06, 1.86, 5.104, .853, .268, oak)
  l.floor(tile, -.5, 3, 4, 4, true)
  l.floor(tile, 2.25, 1.5, 1.5, 1)
  l.ceiling(-.5, 3, 4, 4)
  stairs(k.at(.825, 0, 1.22), 3.584)
  room(l, 4.25, 4.75, 5.5, 5.5, finish('#b7aaa0', 'stone'))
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
  for (const z of [2.547, 6.96]) for (const x of [2.05, 6.432]) l.roof.tube(lamp, x, 2.747, z, .071, .021)
  const pendant = l.roof.at(4.95, 2.18, 4.432, half)
  for (const x of [-.54, .54]) pendant.tube(ink, x, .292, 0, .009, .584)
  for (const z of [-.12, .12])
    for (const y of [-.107, .107]) pendant.box(ink, 0, y, z, 1.131, .014, .018)
  for (const x of [-.557, .557]) {
    for (const z of [-.117, .117]) pendant.box(ink, x, 0, z, .018, .228, .018)
    for (const y of [-.107, .107]) pendant.box(ink, x, y, 0, .02, .018, .252)
  }
  for (let i = 0; i < 5; i++) pendant.ball(lamp, i * .213 - .426, 0, 0, .056, .081, .056)
  const drinks = k.at(6.277, 0, 3.141)
  drinks.tube(ink, 0, .501, 0, .032, .973)
  drinks.tube(ink, 0, .029, 0, .289, .042)
  drinks.tube(oak, 0, .993, 0, .381, .046, .381, 36)
  for (const sign of [-1, 1]) {
    const stool = drinks.at(-.114, 0, sign * .471)
    stool.tube('#e5aa28', 0, .691, 0, .174, .043)
    legs(stool, .241, .239, .679, '#e6aa2e', .017)
    stool.ring('#e0a423', 0, .247, 0, .172, .012).rotation.x = half
  }
  tennis(k.at(5.513, 0, 5.366, half))
  hockey(k.at(2.731, 0, 4.795, half))
  foosball(k.at(3.271, 0, 6.719))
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
  const upper = bunk.at(.246, 0, 0)
  duvet(upper, 1.012, white, 1.63, 2.061, .115, .131)
  cushion(upper, 0, 1.716, .322, .757, .216, white)
  for (const side of [-1, 1])
    cushion(bunk, side * .33, .82, .601, .511, .369, s('taupe', 1, 1), side * .071)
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
  dresser.box(white, 0, .932, 0, .663, .156, .24, .012)
  for (let i = -1; i <= 1; i++) plant(dresser.at(i * .192, .967, 0), .392)
  screen(dresser.at(0, 1.65, -.167), s)
  const arch = l.high.at(-3.44, 2.15, -2.891)
  arch.part(new T.CircleGeometry(.538, 36, 0, Math.PI), l.pane, 0, 0, .025)
  arch.part(new T.TorusGeometry(.539, .026, 8, 36, Math.PI), white, 0, 0, .041)
  arch.box(white, 0, 0, .041, 1.138, .056, .048)
  for (const x of [-5.35, -4.655]) art(l.high, s('block'), x, 1.517, -2.89, .489, .548)
  room(l, 0, -.75, 4, 4.5, carpet, [[-1.003, .922, 'window']], 1)
  const guest = k.at(0, 0, -2.869)
  bed(guest, 1.67, s('quilt', 2, 2, .89, 1.47), '#c3a898', '#e1d4c5')
  for (const sign of [-1, 1]) {
    const side = guest.at(sign * 1.257, 0, .361)
    for (const x of [-1, 1])
      for (const z of [-1, 1])
        side.beam(oak, [x * .225, 0, z * .183], [x * .172, .31, z * .153], .016, .027)
    chest(side.at(0, .26, 0), .549, .303, .415, 2, white, s('drawer'))
    lampStand(side.at(0, .588, 0))
    cushion(guest, sign * .434, 1.009, .361, .674, .631, white, sign * .049)
    cushion(guest, sign * .433, .883, .567, .472, .487, s('accent'), sign * .113)
  }
  guest.box(cloth('#b79a8b'), 0, 1.042, .054, 1.775, .727, .137, .039)
  const glassWall = l.high.at(1.891, 0, .326, -half)
  glassWall.box(white, 0, 1.095, 0, .732, 1.823, .036)
  reflect(glassWall, new T.PlaneGeometry(.68, 1.772), 0, 1.095, .023, ['guest'])
  for (const h of [1.16, 1.696])
    art(l.high.at(1.897, 0, -.803, -half), s('flowerprint'), 0, h, 0, .413, .414, white)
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
  const loftWindow = l.high.at(2.118, 0, -1.623, half)
  loftWindow.box(l.pane, 0, 1.328, 0, 1.56, 1.726, .032)
  for (const x of [-.74, 0, .74]) loftWindow.box(white, x, 1.324, .024, .039, 1.716, .04)
  for (const y of [.49, 2.178]) loftWindow.box(white, 0, y, .021, 1.57, .047, .044)
  art(loftWindow, s('abstract'), 1.29, 1.627, 0, .567, .388, white)
  const chair = k.at(2.532, 0, -.078, half + .41)
  chair.box(cloth('#ad9e94'), 0, .433, 0, .714, .141, .626, .049)
  chair.box(cloth('#ad9e94'), 0, .736, -.262, .698, .571, .132, .061).rotation.x = -.212
  for (const side of [-1, 1]) {
    chair.box(oak, side * .366, .64, 0, .051, .045, .715, .012)
    for (const end of [-1, 1])
      chair.beam(oak, [side * .366, 0, end * .327], [side * .366, .629, end * .237], .021, .031)
    for (const y of [.643, .803]) chair.ball('#86746b', side * .161, y, -.186, .019)
    loft.box(white, side * .39, 1.172, .32, .69, 2.142, .034)
    for (const y of [.693, 1.686]) loft.box('#f2eee8', side * .39, y, .35, .554, .885, .028)
    loft.box(brass, side * .109, 1.408, .384, .023, .223, .046)
    for (const y of [.211, 1.31, 1.887]) plant(loft.at(side * .989, y, .401), .355)
    for (let j = 0; j < 7; j++)
      l.high.tube(cloth('#cac5ba'), 2.22, 1.24, -1.731 + side * .711 + j * .045, .068, 2.423)
  }
  art(l.high.at(2.114, 0, .621, half), s('abstract'), 0, 1.633, 0, .604, .423, white)
  const drop = l.roof.at(4.0, 2.313, -.811)
  drop.tube(brass, 0, .234, 0, .026, .474)
  for (let i = 0; i < 18; i++) {
    const bead = drop.at(0, 0, 0, i * .349)
    bead.beam(brass, [0, .232, 0], [.234, 0, 0], .007)
    bead.ball(lamp, .202, -.024, 0, .029, .068, .024)
    bead.ball(lamp, .121, -.103, 0, .03, .057, .027)
  }
  chest(k.at(5.551, 0, .338, -half), 1.316, .657, .441, 3, oak)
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
      [1.652, 1.5, -1.813],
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
