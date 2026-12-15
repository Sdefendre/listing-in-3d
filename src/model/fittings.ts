import * as T from 'three'
import { Kit, glass, half, ink, lamp, oak, steel, white, type Finish } from './kit'
import type { Sample } from './levels'
const metal = new T.MeshStandardMaterial({ color: '#dadbdc', metalness: .66, roughness: .32 })
const mirror = new T.MeshStandardMaterial({ color: '#d1d5d4', metalness: .56, roughness: .21 })
export const gold = '#c29a58'
export function art(
  k: Kit,
  f: Finish,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  frame: Finish = ink,
) {
  k.box(frame, x, y, z, w + .04, h + .04, .033)
  k.face(f, x, y, z + .019, w, h)
}
export function legs(k: Kit, w: number, d: number, h: number, f: Finish = ink, r = .027) {
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) k.tube(f, x, h / 2, z, r, h)
  k.shade(0, 0, w * 1.8, d * 2.2)
}
export function plant(k: Kit, s = 1) {
  k.root.scale.setScalar(s)
  k.tube(white, 0, .15, 0, .19, .3, .13)
  for (let i = 0; i < 10; i++) {
    const leaf = k.at(0, .28, 0, i * 2.4)
    leaf.ball(
      ['#467450', '#6f9949', '#2c5833'][i % 3],
      .12,
      .18 + i * .013,
      0,
      .078,
      .31,
      .038,
    ).rotation.z = -.87 + i * .064
  }
}
export function lampStand(k: Kit, square = false) {
  k.tube(gold, 0, .021, 0, .101, .042)
  k.tube(gold, 0, .18, 0, .015, .32)
  if (square) k.box(lamp, 0, .355, 0, .34, .178, .202, .014)
  else {
    k.ball(mirror, 0, .158, 0, .085, .095, .085)
    k.tube(lamp, 0, .367, 0, .127, .167, .145)
  }
}
export function chest(
  k: Kit,
  w: number,
  h: number,
  d: number,
  drawers = 3,
  body: Finish = white,
  front: Finish = body,
) {
  k.box(body, 0, h / 2, 0, w, h, d, .015)
  k.box(body, 0, h + .01, 0, w + .03, .028, d + .03, .009)
  for (let i = 0; i < drawers; i++) {
    const y = .06 + ((h - .06) * (i + .5)) / drawers
    k.box(front, 0, y, d / 2, w - .033, (h - .06) / drawers - .012, .033, .008)
    k.box(gold, 0, y, d / 2 + .026, .115, .019, .038, .009)
  }
  k.shade(0, 0, w * 1.6, d * 2.4)
}
export function pillow(k: Kit, x: number, y: number, z: number, w: number, h: number, f: Finish, tilt = 0) {
  const p = k.box(f, x, y, z, w, h, .187, Math.min(.092, h / 4))
  p.rotation.set(-.24, 0, tilt)
}
export function bed(k: Kit, w: number, blanket: Finish, head: Finish, accent: Finish, twin = false) {
  k.shade(0, 1, w * 1.69, 3.65)
  k.box(head, 0, .23, 1.02, w + .055, .37, 2.08, .052)
  k.box(head, 0, .65, .07, w + .08, 1.21, .125, .045)
  k.box(white, 0, .473, 1.05, w, .24, 2.01, .095)
  k.box(blanket, 0, .594, 1.29, w + .064, .147, 1.64, .073)
  for (const side of [-1, 1]) {
    k.box(blanket, side * (w / 2 + .012), .466, 1.312, .069, .32, 1.604, .032)
    if (!twin) {
      pillow(k, side * w * .237, .804, .299, w * .458, .436, white, side * .037)
      pillow(k, side * w * .253, .774, .478, w * .397, .36, accent, side * .075)
    }
  }
  k.box(blanket, 0, .43, 2.087, w + .06, .4, .095, .046)
  k.box(blanket, 0, .666, .613, w + .08, .077, .328, .038)
  pillow(
    k,
    0,
    .792,
    twin ? .322 : .56,
    twin ? w * .78 : .38,
    twin ? .41 : .35,
    twin ? white : accent,
    .014,
  )
}
export function nightstands(k: Kit, dx: number, body: Finish = white, square = false) {
  for (const side of [-1, 1]) {
    const table = k.at(side * dx, 0, .316)
    chest(table, .6, .55, .5, 2, body)
    lampStand(table.at(0, .574, 0), square)
  }
}
export function sofa(k: Kit, w: number, color: Finish, accent: Finish, seats = 3) {
  legs(k, w - .27, .65, .16)
  k.box(color, 0, .252, 0, w, .29, .91, .095)
  k.box(color, 0, .613, -.36, w, .68, .22, .088)
  const size = (w - .34) / seats
  for (let i = 0; i < seats; i++) {
    const x = (i - (seats - 1) / 2) * size
    k.box(color, x, .43, .058, size - .008, .186, .749, .089)
    k.box(color, x, .74, -.258, size - .01, .548, .244, .108).rotation.x = -.19
  }
  for (const s of [-1, 1]) {
    k.box(color, s * (w / 2 - .1), .508, 0, .216, .414, .899, .094)
    pillow(k, s * (w / 2 - .435), .704, -.068, .392, .384, accent, -s * .18)
  }
}
export function table(k: Kit, f: Finish, chairs = 6, round = false, light = false) {
  const seat = light ? white : '#ae5e36'
  if (round) {
    k.tube(glass, 0, .77, 0, .735, .055, .735, 48)
    for (let i = 0; i < 3; i++)
      k.at(0, 0, 0, 2.094 * i).box(oak, 0, .37, 0, .104, .99, .087).rotation.z = .77
  } else {
    legs(k, 1.72, .777, .737, seat, .06)
    k.box(f, 0, .77, 0, 2.018, .08, 1.02, .036)
  }
  for (let i = 0; i < chairs; i++) {
    const chair =
      i < 4 && !round
        ? k.at(((i % 2) - .5) * .91, 0, i < 2 ? -.726 : .726, i < 2 ? 0 : Math.PI)
        : k.at(0, 0, 0, (round ? i : i * 2 + 1) * half).at(0, 0, round ? -.875 : -1.19)
    legs(chair, .352, .33, .446, oak)
    chair.box(seat, 0, .46, 0, .449, .077, .461, .036)
    chair.box(seat, 0, .707, -.19, .45, .51, .077, .037).rotation.x = -.114
    chair.tube('#c3a47a', 0, .817, .432, .181, .014)
    chair.tube(white, 0, .834, .432, .133, .019, .104)
  }
  k.tube('#94836a', 0, .982, 0, .065, .35, .106)
  for (let i = 0; i < 9; i++)
    k
      .at(0, 1.12, 0, i * 2.4)
      .ball(light ? '#e7bb88' : '#eab4a3', .086, .124 + i * .013, 0, .041, .161, .049).rotation.z =
      -.45
}
export function cabinets(k: Kit, n: number, top: Finish, upper = true) {
  k.box('#b6aca1', 0, .425, 0, n * .586, .85, .596)
  k.box(top, 0, .899, 0, n * .586 + .05, .08, .687, .014)
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * .586
    for (const y of upper ? [.46, 1.96] : [.46]) {
      const d = y > 1 ? .356 : .61
      k.box(white, x, y, (d - .61) / 2, .579, .775, d, .015)
      k.box('#f4f0e8', x, y, d - .297, .478, .675, .022)
      k.box(steel, x + .224, y + (y > 1 ? -.256 : .256), d - .268, .027, .158, .039, .01)
    }
  }
}
export function sink(k: Kit) {
  k.box(metal, 0, .94, 0, .59, .018, .411, .009)
  k.box('#777b7c', 0, .951, 0, .516, .009, .334)
  k.tube(metal, 0, 1.071, -.237, .021, .28)
  k.ring(metal, 0, 1.196, -.127, .111, .018).rotation.y = half
}
export function stools(k: Kit, n: number) {
  for (let i = 0; i < n; i++) {
    const stool = k.at((i - (n - 1) / 2) * .64, 0, 0)
    legs(stool, .39, .35, .62, ink, .014)
    stool.box(oak, 0, .634, 0, .43, .057, .41, .027)
    for (const x of [-.193, .193]) stool.tube(ink, x, .784, .185, .017, .315)
    stool.box(ink, 0, .933, .185, .423, .057, .045)
    stool.box(ink, 0, .249, -.176, .404, .027, .031)
  }
}
export function vanity(k: Kit, w: number, double = false, top: Finish = white, wood: Finish = white) {
  chest(k, w, .838, .55, 2, wood)
  k.box(top, 0, .884, 0, w + .023, .066, .6, .019)
  for (const x of double ? [-w * .244, w * .244] : [0]) {
    k.tube('#dad7ce', x, .922, 0, .213, .021, .187, 32).scale.z = .711
    k.tube(metal, x, 1.007, -.204, .019, .187)
    k.box(metal, x, 1.095, -.137, .042, .04, .16)
    if (double) {
      k.tube(mirror, x, 1.608, -.274, .401, .024, .4, 48).rotation.x = half
      k.ring(gold, x, 1.608, -.246, .403, .015)
    } else art(k, mirror, x, 1.6, -.265, w * .88, .909, white)
    for (const dx of [-.134, 0, .134]) k.ball(lamp, x + dx, 2.16, -.138, .056)
  }
}
export function shower(k: Kit, curtain?: Finish) {
  k.box(white, 0, .088, 0, 1.443, .176, .834, .05)
  k.box(curtain ?? glass, 0, 1.13, .39, 1.41, 1.87, .019)
  k.box(metal, 0, 2.079, .39, 1.45, .035, .038)
  k.tube(steel, 0, 1.58, -.344, .017, .737)
  k.tube(metal, 0, 1.965, -.236, .12, .046)
}
export function toilet(k: Kit) {
  k.box(white, 0, .512, -.231, .43, .675, .191, .066)
  k.ball(white, 0, .257, 0, .227, .219, .305)
  k.tube(white, 0, .442, .035, .229, .066, .223, 28).scale.z = 1.225
}
export function screen(k: Kit, sample: Sample, w = 1.18) {
  const tv = sample('tv')
  tv.emissiveMap = tv.map
  tv.emissive.setScalar(.51)
  art(k, tv, 0, 0, 0, w, w * .56)
}
