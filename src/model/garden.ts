import { Kit, randomSeries, walnut, ink, steel, white, lamp, half } from './kit'

const random = randomSeries()
const greens = ['#628648', '#829b42', '#518353', '#89ac55', '#436d46', '#b1c956']
const pick = () => greens[Math.floor(random() * greens.length)]

function tree(k: Kit, h: number) {
  k.shade(0, 0, 3.78, 3.78, -.065)
  k.tube('#876047', 0, h * .33, 0, .082, h * .69, .184, 8)
  for (let i = 0; i < 8; i++) {
    const b = k.at(0, h * .36, 0, i * 2.4)
    const x = .54 + random() * .27,
      y = h * (.21 + random() * .33)
    b.beam(walnut, [0, 0, 0], [x, y, 0], .074, .031)
    b.ball(pick(), x, y, 0, .662, .824, .708)
    for (let j = 0; j < 4; j++)
      b.ball(pick(), x + random() - .5, y + random() * .87 - .47, random() - .5, .372, .482, .445, 0)
  }
  k.ball('#759e47', 0, h * .89, 0, .912, .937, .903)
}
function palm(k: Kit, h: number) {
  k.shade(0, 0, 2.45, 2.45, -.068)
  k.beam('#967054', [0, -.089, 0], [.268, h, 0], .178, .103)
  for (let i = 0; i < 17; i++)
    k.tube('#b08453', (.268 * i) / 17, (h * i) / 17, 0, .179 - i * .004, .074, .165 - i * .004, 8)
  for (let j = 0; j < 12; j++) {
    const b = k.at(.268, h, 0, j * 2.4)
    const rise = .279 + random() * .701
    const color = ['#608b36', '#3d8646', '#75ac47', '#9ebb42'][j % 4]
    for (let i = 0; i < 9; i++) {
      const t = i / 9,
        y = rise * 2 * t - 1.36 * t * t
      const w = .266 * Math.sin(t * Math.PI) + .066
      b.box(color, t * 1.64, y, 0, .261, .059, w).rotation.z = rise - 1.44 * t
      for (const side of [-1, 1])
        b.beam(
          color,
          [t * 1.64, y, 0],
          [t * 1.64 + .18, y - .112, side * w],
          .103 * (1 - t * .663),
          .015,
        )
    }
  }
}
function shrub(k: Kit, x: number, z: number, size: number, flowers = false) {
  k.shade(x, z, size * 3.35, size * 2.79, -.068)
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4
    k.ball(
      pick(),
      x + Math.sin(a) * size * .56,
      size * .497,
      z + Math.cos(a) * size * .56,
      size * .53,
      size * (.56 + random() * .557),
      size * .54,
      0,
    )
    if (flowers)
      k.ball(
        i % 2 ? '#fff2cf' : '#ed9671',
        x + .78 * size * Math.sin(a),
        size * 1.18,
        z + .78 * size * Math.cos(a),
        .078,
        .081,
        .079,
        0,
      )
  }
}
function car(k: Kit) {
  k.shade(0, 0, 3.25, 5.75, -.035)
  k.box('#215b8b', 0, .583, 0, 1.77, .732, 3.94, .221)
  k.box('#284252', 0, 1.03, -.207, 1.64, .789, 2.67, .247)
  k.box('#3672a0', 0, 1.42, -.285, 1.52, .149, 2.13, .064)
  k.box('#407091', 0, 1.08, 1.06, 1.48, .727, .05, .024).rotation.x = -.39
  for (const x of [-.696, .696]) {
    k.box('#183e5c', x, 1.08, 1.09, .062, .73, .081).rotation.x = -.39
    k.box('#2c5b82', x * 1.26, 1.1, .86, .26, .132, .17, .043)
  }
  k.box('#3672a0', 0, .888, 1.48, 1.67, .179, .891, .082)
  k.box(ink, 0, .527, 1.97, 1.06, .287, .044, .021)
  for (let i = 0; i < 3; i++) k.box(steel, 0, .459 + i * .07, 1.999, .906, .017, .039)
  k.box('#3b5261', 0, .296, 1.99, 1.54, .091, .097, .034)
  for (const x of [-.638, .638]) k.box(white, x, .716, 1.94, .337, .168, .083, .032)
  for (const side of [-1, 1]) {
    k.box('#1d557c', side * .817, 1.09, -.189, .068, .571, .085)
    for (const z of [-1.22, 1.23]) {
      k.tube(ink, side * .824, .314, z, .346, .222, .346).rotation.z = half
      k.tube(steel, side * .945, .314, z, .204, .032).rotation.z = half
    }
  }
}
export function garden() {
  const ground = new Kit(),
    foliage = new Kit(),
    drive = new Kit()
  ground.box('#987a56', 0, -.533, .372, 14.59, .887, 16.917, .331)
  ground.box('#839c49', 0, -.234, .372, 14.636, .28, 16.972, .136)
  ground.box('#93b86b', 0, -.151, .372, 14.622, .151, 16.961, .073)
  // Two concrete pours in an L, with narrow expansion joints.
  for (let i = 0; i < 2; i++)
    ground.box('#ccc6b9', -4.02, -.071, 5.88 + i * 1.96, 4.57, .087, 1.95, .035)
  for (let i = 0; i < 2; i++)
    ground.box('#d9d2c3', -.347 + i * 2.77, -.071, 6.22, 2.73, .087, 1.88, .034)
  ground.box('#d0cbc1', -1.62, -.063, 5.09, 2.22, .08, .7)
  for (let i = 0; i < 390; i++) {
    const x = random() * 14 - 7,
      z = random() * 16.353 - 7.58
    if ((Math.abs(x) < 5 && z > -7.22 && z < 5.17) || (z > 4 && ((x < 4.23 && z < 7.35) || x < -1.49)))
      continue
    ground.ball(random() > .52 ? '#8eb354' : '#bfd477', x, -.072, z, .088, .023, .051, 0)
  }
  for (const x of [-6.92, 6.92]) {
    for (let j = 0; j < 11; j++)
      ground.box(x < 0 ? '#b28f77' : '#f2ecdc', x, .29, -7 + j * 1.44, .14, .726, 1.44)
    for (let j = 0; j < 12; j++)
      ground.box(x < 0 ? '#a07859' : '#fff9ed', x, .369, -7.74 + j * 1.44, .213, .894, .17, .019)
  }
  for (let i = 0; i < 15; i++) {
    shrub(ground, 5.42 + random() * .794, -6.86 + i * .906, .341 + random() * .318, i % 3 === 0)
    if (i < 10) shrub(ground, -5.73, -6.71 + i * 1.17, .377 + random() * .243, i % 4 === 0)
  }
  for (let j = 0; j < 8; j++) shrub(ground, -.177 + j * .62, 5.09, .284, j % 2 === 0)
  for (let j = 0; j < 7; j++) shrub(ground, .214 + j * .876, -6.62, .389 + random() * .321, j % 2 === 0)
  for (const x of [-5.42, 5.83])
    for (const z of [-5.68, 4.21]) {
      ground.tube(ink, x, .408, z, .05, 1.02)
      ground.tube(lamp, x, .945, z, .088, .188)
      ground.tube(ink, x, 1.06, z, .086, .053, .132)
    }
  tree(foliage.at(5.61, 0, -5.72), 3.76)
  tree(foliage.at(-5.74, 0, -6.2), 3.24)
  palm(foliage.at(5.92, 0, 5.74), 3.27)
  palm(foliage.at(-5.91, 0, 2.88), 3.62)
  car(drive.at(-5.21, 0, 6.59))
  return { ground: ground.bake(), foliage: foliage.bake(), drive: drive.bake() }
}
