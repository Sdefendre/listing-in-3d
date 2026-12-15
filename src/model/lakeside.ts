import { duvet, cloth } from './textiles'
import { finish } from './surface'
import { glass, half, ink, lamp, white } from './kit'
import {
  art,
  bed,
  cabinets,
  chest,
  gold,
  glassTop,
  brass,
  lampStand,
  legs,
  nightstands,
  pillow,
  plant,
  shower,
  sink,
  sofa,
  stools,
  table,
  toilet,
  towel,
  vanity,
} from './fittings'
import { arcade, billiards, hockey, hoops } from './games'
import { room, stairs, twoFloors, type Level, type Sample } from './levels'
import { poolside } from './poolside'

function living(l: Level, s: Sample) {
  const k = l.base
  l.floor(s('carpet', 7, 7, .97, 3.25), 0, -2.25, 6, 5.5)
  l.wall(
    0,
    -5,
    6,
    0,
    [
      [-1.51, 1.98, 'sliding'],
      [1.83, 1.22, 'window'],
    ],
    3.44,
  )
  l.ceiling(0, -2.25, 6, 5.5, 3.44)
  for (const side of [-1, 1]) l.high.box(white, 3 * side, 3.088, -2.25, .14, .79, 5.5)
  l.high.box(white, 0, 3.088, .5, 6, .79, .14)
  l.high.tube(white, 0, 3.21, -2.25, .031, .442)
  l.high.box(white, 0, 3.1, -2.25, 1.35, .038, .168)
  l.high.box(white, 0, 3.1, -2.25, .168, .038, 1.35)
  l.high.ball(lamp, 0, 3.02, -2.25, .133)
  const cream = '#f4e7d1'
  sofa(k.at(.72, 0, -4.35), 2.48, cream, gold)
  sofa(k.at(2.365, 0, -2.42, -half), 2.644, cream, s('palm', 2, 2))
  sofa(k.at(-1.31, 0, -.642, Math.PI - .34), 1.13, s('palm', 3, 3), cream, 1)
  pillow(k, .74, .734, -4.29, .58, .31, s('palm'))
  const tv = k.at(-2.63, 0, -2.577, half)
  tv.box(white, 0, .027, 0, 1.94, .054, .467)
  tv.box(white, 0, .491, 0, 1.957, .046, .484)
  tv.box('#a7a19b', 0, .261, -.221, 1.92, .436, .036)
  for (const x of [-.944, -.318, .318, .944]) tv.box(white, x, .249, 0, .031, .45, .466)
  for (const x of [-.63, 0, .63]) {
    tv.box(white, x, .152, .005, .598, .198, .459, .009)
    tv.box(gold, x, .154, .253, .063, .009, .037)
    tv.box(white, x, .261, 0, .621, .024, .467)
  }
  tv.box(ink, 0, .314, .045, .447, .064, .274)
  for (const x of [-.49, .49]) tv.beam(ink, [x, .582, .024], [x * 1.18, .51, .171], .013)
  tv.box(ink, 0, .962, .046, 1.531, .854, .066, .02)
  art(l.high.at(-2.9, 0, -2.577, half), s('trees'), 0, 1.967, 0, .766, .824, gold)
  art(l.high, s('fruit'), .45, 1.81, -4.89, .696, .991, white)
  const coffee = k.at(.19, 0, -2.28, -half)
  for (const sign of [-1, 1]) {
    for (const z of [-.303, .303]) {
      const leg = coffee.at(sign * .569, 0, z)
      leg.beam('#824c31', [sign * .118, 0, 0], [0, .241, 0], .016, .028)
      leg.beam('#824c31', [0, .241, 0], [sign * .087, .489, 0], .028, .016)
    }
    coffee.box(brass, 0, .447, sign * .303, 1.301, .032, .022)
    coffee.box(brass, sign * .649, .447, 0, .022, .032, .62)
  }
  glass.opacity = .094
  coffee.box(glassTop(), 0, .497, 0, 1.524, .058, .867, .027)
  for (const x of [-.396, .396]) {
    coffee.tube(brass, x, .546, 0, .139, .036, .089, 24)
    for (let i = 0; i < 6; i++)
      coffee.at(x, .581, 0, i * 1.047).ball(gold, .091, 0, 0, .078, .022, .031).rotation.z = .35
  }
  chest(k.at(2.41, 0, -4.36), .64, .539, .592, 1)
  lampStand(k.at(2.41, .57, -4.36))
  k.tube(ink, -2.63, .675, -4.37, .017, 1.35)
  k.tube(lamp, -2.63, 1.39, -4.37, .118, .272, .218)
}

function kitchen(l: Level, s: Sample) {
  const k = l.base
  l.floor(s('tile', 6, 6, .44), .5, 3.25, 5, 5.5, true)
  l.ceiling(.5, 3.25, 5, 5.5)
  l.high.box(white, 3, 3.06, -1.85, .14, .76, 6.55)
  l.wall(3, 1.78, 2.56, -half)
  l.wall(3, 4.54, 2.92, -half, [[.24, 1.27, 'open']])
  l.wall(.5, 6, 5, Math.PI, [[.63, 2.76, 'picture']])
  for (const x of [1.51, 2.537])
    art(l.high.at(x, 0, 5.898, Math.PI), s('trees'), 0, 1.613, 0, .41, .543, gold)
  const run = k.at(2.597, 0, 1.83, -half)
  cabinets(run.at(-.417, 0, 0), 3, '#a4866d')
  run.box(white, .835, .984, 0, .753, 1.968, .676, .017)
  run.face(s('fridge'), .835, .982, .341, .751, 1.933)
  run.face(s('range'), -.414, .47, .344, .632, .904)
  for (const x of [-.588, -.239]) run.tube(ink, x, .948, 0, .112, .014)
  cabinets(k.at(2.597, 0, 3.114, -half), 1, '#af967a')
  run.box('#363333', -.95, 1.074, .04, .241, .26, .237, .04)
  plant(run.at(-.847, 2.37, -.087), .42)
  run.box(white, -.41, 1.749, .071, .636, .395, .248)
  run.face(s('micro'), -.41, 1.749, .197, .612, .342)
  run.box(white, -.414, .63, .391, .571, .032, .061)
  for (const x of [.03, .167, .313]) {
    run.tube('#995e40', x, 1.094, .136, .038, .307)
    run.tube(ink, x, 1.256, .136, .03, .032)
  }
  for (const y of [.679, 1.492]) run.box(white, .512, y, .372, .03, .472, .046)
  plant(run.at(.231, 2.357, 0), .32)
  cabinets(k.at(.854, 0, .777), 5, '#ad947e', false)
  sink(k.at(.835, 0, .754))
  stools(k.at(.537, 0, .101, Math.PI), 3)
  cabinets(k.at(-.919, 0, 1.68, half), 4, '#b09680', false)
  stools(k.at(-1.568, 0, 2.038, half), 2)
  table(k.at(.21, 0, 4.654), 6, false, true)
  for (const z of [4.35, 5.243])
    art(l.high.at(2.885, 0, z, -half), s('fruit'), 0, 1.562, 0, .391, .561, gold)
  l.roof.tube(gold, .21, 2.49, 4.654, .027, .51)
  for (let i = 0; i < 6; i++) {
    const arm = l.roof.at(.21, 2.26, 4.654, (i * Math.PI) / 3)
    arm.beam(gold, [0, 0, 0], [.36, -.11, 0], .018)
    arm.tube(lamp, .36, -.06, 0, .095, .105, .05)
  }
}

function upstairs(l: Level, s: Sample) {
  const k = l.base,
    carpet = s('carpet', 6, 6, .96, 1.95)
  room(l, -4, -1, 4, 4, carpet, [[0, 1.3, 'window']], 1)
  const bedstead = k.at(-4, 0, -2.87)
  bed(bedstead, 1.672, s('quilt'), '#45404a', '#d6c4a9')
  nightstands(bedstead, 1.211, '#d4c3a3', true)
  art(l.high, s('tower'), -4, 1.955, -2.89, .477, .96, '#dbd6cd')
  pillow(bedstead, 0, 1.046, .48, .46, .419, '#e4d8bb', .54)
  for (const side of [-1, 1])
    pillow(bedstead, side * .33, .781, .655, .454, .303, '#c9aa80', side * -.49)
  plant(k.at(-5.411, .578, -2.587), .319)
  for (let i = 0; i < 21; i++)
    l.high.tube(s('quilt'), -2.13, 2.11, -1.674 + .067 * i, .056, .334 + .027 * Math.sin(i))
  l.high.box(white, -5.91, 1.131, .138, .054, 2.26, 1.039)
  for (const y of [.651, 1.711]) l.high.box('#ece7dd', -5.866, y, .138, .034, .891, .891)
  art(l.high.at(-5.89, 0, -1.181, half), s('tower'), 0, 1.721, 0, .344, .496)
  chest(k.at(-2.36, 0, -.167, -half), 1.245, .744, .56, 3, '#d4c3a3')
  for (const x of [0, 4]) {
    const mouse = x === 4
    room(
      l,
      x,
      -1,
      4,
      4,
      carpet,
      mouse
        ? [
            [-1.25, .873, 'high'],
            [1.25, .873, 'high'],
          ]
        : [[0, 1.3, 'window']],
      mouse ? 0 : -1,
    )
    for (const sign of [-1, 1]) {
      const b = k.at(x + sign * 1.209, 0, -2.86)
      bed(b, 1.064, mouse ? s('navy', 1.5, 2) : white, white, ink, true)
      b.box(cloth('#2b2a38'), 0, .264, 1.08, 1.135, .386, 2.123, .051)
      b.box(white, 0, .6, .082, 1.12, .935, .151, .069)
      duvet(
        b,
        1.134,
        mouse ? s('ribbon', 4, 2, .86, 1.29) : s('shield', 4, 1.2, .91, 2.27),
        .709,
        2.095,
        .421,
        1.659,
      )
      pillow(b, 0, .844, .491, .414, .385, mouse ? ink : s('ink'), sign * .118)
      if (mouse) {
        pillow(b, -sign * .031, .774, .685, .314, .237, sign < 0 ? '#bc192d' : '#e34450', sign * .19)
        for (const dx of [-.061, .061]) b.tube(white, dx, .809, .806, .022, .009).rotation.x = half
        const task = k.at(x + sign * .227, .902, -2.616)
        task.tube(white, 0, .016, 0, .077, .032)
        task.beam('#94795b', [0, 0, 0], [sign * .11, .344, 0], .008)
        task.tube(white, sign * .124, .349, 0, .039, .146, .074).rotation.z = sign * .869
        const trim = s('border', 4, 1)
        l.high.face(trim, x, 2.65, -2.91, 3.886, .166)
        l.high.at(x + sign * 1.914, 0, -1, -half * sign).face(trim, 0, 2.649, 0, 3.886, .166)
        for (const dx of [-.145, 0, .145]) l.high.ball(lamp, x + sign * 1.253 + dx, 1.21, -2.852, .047)
      } else {
        duvet(b, .927, s('crest'), .691, 1.569, .047, .753)
        const hat = l.high.at(x + sign * 1.3, 1.75, -2.815)
        hat.tube('#633c28', 0, .069, 0, .012, .193, .103)
        hat.tube('#3b2921', 0, -.018, 0, .138, .023)
        hat.box(gold, 0, .012, .093, .042, .028, .015)
      }
    }
    chest(k.at(x, 0, -2.617), 1.013, .864, .517)
    if (mouse) {
      art(l.high, s('silhouette'), x, 1.94, -2.894, .613, .917)
      art(l.high.at(5.89, 0, -1.413, -half), s('mouse'), 0, 1.718, 0, .591, .81)
      const tv = k.at(4.82, 0, .671, Math.PI)
      legs(tv, .986, .357, .422)
      tv.box(ink, 0, .442, 0, 1.058, .034, .468)
      tv.box('#a42730', 0, .726, 0, .569, .511, .358, .077)
      tv.box(ink, 0, .737, .174, .464, .355, .041, .02)
    } else {
      lampStand(k.at(0, .894, -2.619))
      const garland = l.high.at(-1.9, 2.53, -1.926, half)
      for (let i = 0; i < 11; i++) {
        const x = i * .146 - .73,
          y = .513 * x * x - .195
        garland.box(ink, x, y, 0, .149, .012, .012).rotation.z = x
        garland.tube(i === 5 ? gold : ink, x, y - .071, 0, .063, .126, .003, 3).scale.z = .13
      }
      art(l.high, s('castle'), 0, 1.89, -2.894, .682, 1.055)
    }
  }
  l.floor(carpet, 0, 2.5, 6, 3)
  l.ceiling(0, 2.5, 6, 3)
  l.wall(0, 4, 6, Math.PI)
  // Balustrade along the landing.
  k.box(white, 0, .912, 3.479, 3.1, .06, .073)
  for (let i = 0; i < 21; i++) k.box(white, -1.5 + i * .15, .452, 3.479, .044, .902, .044)
  for (const x of [-4.5, 4.5]) {
    l.floor(finish('#ddcbb5', 'stone', .62), x, 2.5, 3, 3, true)
    l.wall(x, 1, 3, 0, x > 0 ? [[-.98, .67, 'high']] : [])
    l.wall(x - 1.5, 2.5, 3, half)
    l.wall(x + 1.5, 2.5, 3, -half)
    l.wall(x, 4, 3, Math.PI, [[0, .87, 'door']])
    l.ceiling(x, 2.5, 3, 3)
    const pink = x > 0
    shower(
      k.at(x - 1, 0, pink ? 1.96 : 2.37, half),
      s(pink ? 'fabric' : 'curtain', pink ? 2 : 1, pink ? 3 : 1, .92, pink ? 1.28 : 1.13),
    )
    toilet(k.at(x, 0, 1.469))
    vanity(k.at(x + .98, 0, 1.98, -half), 1.43, false, pink ? '#243460' : white)
    if (!pink) towel(l.high.at(x, 1.63, 1.148))
    k.tube('#5a4439', x + .344, .148, 1.498, .132, .294, .095)
    if (pink) {
      art(l.high, s('flamingo'), 4.52, 1.87, 1.106, .65, .647, white)
      for (const x of [4.37, 4.67]) {
        k.box('#bc3966', x, 1.23, 1.131, .267, .374, .062, .03)
        k.box(white, x - .062, 1.26, 1.171, .104, .351, .042, .019)
      }
    }
  }
}

export const build = twoFloors(
  'lakeside-villa',
  '#f6f2ee',
  [
    [-2.6, 1.42, -4.31],
    [2.34, 1.15, -4.29],
    [.16, 2.16, 4.62],
    [-5, 1.86, 2.46],
    [4.96, 1.89, -2.69],
    [-5.01, 1.22, -2.53],
    [1.34, 1.83, -.86],
  ],
  [
    [-1.55, 1.51, -4.69],
    [2.4, 1.51, -3.8],
    [.35, 1.49, 5.7],
    [-6.66, 1.56, -2.29],
    [3.3, 1.47, -2.53],
    [-2.43, 1.47, -.54],
  ],
  {
    lamps: [
      [-5.15, 1.03, -2.53],
      [-2.85, 1.03, -2.53],
      [0, 1.19, -2.57],
      [4, 1.23, -2.65],
      [-3.61, 2.05, 2.07],
      [5.27, 2.13, 2.19],
    ],
    windows: [
      [-2.28, 1.5, -.92],
      [-1.79, 1.4, -1.06],
      [2.71, 1.79, -2.67],
      [5.3, 1.8, -2.68],
      [3.66, 1.81, 1.38],
    ],
  },
  (l, upper, s) => {
    const k = l.base
    poolside(l, s, true)
    living(l, s)
    kitchen(l, s)
    const carpet = s('carpet', 5, 5, .95, 2.13)
    room(l, -5, -3, 4, 4, carpet, [[-1.36, .733, 'window']])
    const king = k.at(-4.859, 0, -4.874)
    bed(king, 1.961, s('stripes', 1, 2), '#b9b3aa', '#8494a3')
    nightstands(king, 1.33)
    duvet(king, 2.012, s('stripes', 1, 2, .79, 1.33), .696, 2.105, .538, .614)
    for (const side of [-1, 1])
      pillow(king, side * .467, .862, .541, .792, .399, '#8395a5', side * .018)
    pillow(king, 0, .811, .619, .339, .346, white)
    king.box('#b8afa1', 0, 1.124, .079, 2.021, .694, .133, .022)
    king.face(s('carving'), 0, 1.122, .149, 1.979, .637)
    art(l.high.at(-6.89, 0, -3.497, half), s('boat'), 0, 1.657, 0, .915, .921)
    room(l, 5, -2.75, 4, 4.5, carpet, [[.2, 1.56, 'window']], -1)
    const coast = k.at(5, 0, -4.866)
    bed(coast, 1.665, s('leaves', 2, 2, .87, 1.644), white, gold)
    nightstands(coast, 1.263)
    for (let i = -4; i <= 4; i++) coast.box(white, i * .152, 1.086, .164, .079, .448, .053, .012)
    coast.box(white, 0, 1.329, .143, 1.847, .078, .129)
    coast.box(white, 0, .712, 2.17, 1.788, .053, .118)
    for (const side of [-1, 1]) {
      pillow(coast, side * .396, .911, .513, .669, .474, s('leaves'), side * .073)
      pillow(coast, side * .396, .846, .688, .447, .323, s('goldstripe'), side * .041)
      coast.box(white, side * .818, .341, 2.179, .084, .688, .139)
    }
    art(l.high.at(3.105, 0, -4.319, half), s('heron'), 0, 1.866, 0, .469, .581, white)
    coast.box(white, 0, .333, 2.17, 1.744, .666, .104)
    art(l.high, s('gold'), 5, 1.97, -4.88, 1.516, .868, white)
    room(l, 5.5, .75, 3, 2.5, finish('#cdb99f', 'stone'))
    l.high.box('#ece6d9', 5.34, 1.375, .074, .089, 2.75, 1.099)
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < 5; j++) {
        const color = ['#bbaa92', '#5a4940', '#e6dccf', '#948371', '#c4ada5'][
          (i * 7 + j * j + Math.floor(i / 2)) % 5
        ]
        k.box(color, 5.45 + i * .099 + (j % 2) * .038, .948 + j * .036, -.309, .096, .033, .03)
        if (i < 4) k.box(color, 5.397, .948 + j * .036, -.302 + i * .149, .025, .033, .145)
      }
    // Return wall and shower channel seen in the vanity mirror.
    l.high.box(glass, 6.51, 1.09, 1.782, .84, 2.18, .021)
    for (const x of [6.09, 6.83]) l.high.box('#868882', x, 1.09, 1.776, .029, 2.18, .027)
    towel(l.high.at(6.851, 1.61, 1.19, -half))
    vanity(k.at(6.104, 0, -.078), 1.422)
    shower(k.at(4.549, 0, .445, half))
    room(l, -4.5, 3.25, 5, 5.5, s('wood', 5, 5))
    arcade(k.at(-6.247, 0, .972), s)
    for (let i = 0; i < 4; i++)
      k.beam(
        i % 2 ? ink : gold,
        [-4.19 + i * .093, .03, .748],
        [-4.04 + i * .093, 1.485, .638],
        .018,
        .008,
      )
    l.high.box(ink, -5.02, 1.447, .604, .891, .032, .051)
    for (let i = 0; i < 5; i++) l.high.box(ink, -5.39 + .18 * i, 1.381, .633, .015, .133, .025)
    hockey(k.at(-4.358, 0, 1.955), s)
    hoops(k.at(-2.75, 0, .74))
    billiards(k.at(-4.5, 0, 4.48))
    l.floor(carpet, -5, -.25, 4, 1.5)
    l.ceiling(-5, -.25, 4, 1.5)
    l.wall(-7, -.25, 1.5, half)
    l.floor(carpet, -2.5, 3.25, 1, 5.5)
    l.ceiling(-2.5, 3.25, 1, 5.5)
    l.floor(carpet, 3.5, .75, 1, 2.5)
    l.floor(carpet, 5, 4, 4, 4)
    l.ceiling(5, 4, 4, 4)
    l.wall(7, 4, 4, -half)
    l.wall(5, 6, 4, Math.PI, [[.86, 1.123, 'door']])
    stairs(k.at(6.194, 0, 2.135), 3.499)
    upstairs(upper, s)
  },
)
