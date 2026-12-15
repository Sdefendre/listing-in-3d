import { cloth, cushion, duvet, seam } from './textiles'
import * as T from 'three'
import { Kit, glass, half, ink, lamp, oak, steel, white, type Finish } from './kit'
import { circles, reflect } from './reflections'
import { metal, quartz, finish } from './surface'
import type { Sample } from './levels'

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
  k.tube(brass, 0, .293, 0, .022, .084)
  k.tube(gold, 0, .021, 0, .101, .042)
  k.tube(gold, 0, .18, 0, .015, .32)
  if (square) k.box(lamp, 0, .355, 0, .34, .178, .202, .014)
  else {
    k.ball(mirror, 0, .158, 0, .085, .095, .085)
    k.tube(lamp, 0, .382, 0, .135, .192, .152, 32)
    for (const sign of [-1, 1])
      k.ring('#d0b694', 0, .382 + sign * .095, 0, .144 - sign * .009, .004).rotation.x = half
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
  cushion(k, x, y, z, w, h, f, tilt)
}
export function bed(k: Kit, w: number, blanket: Finish, head: Finish, accent: Finish, twin = false) {
  k.shade(0, 1, w * 1.69, 3.65)
  k.box(head, 0, .221, 1.02, w + .055, .347, 2.08, .032)
  if (!twin) {
    k.box(cloth(head), 0, .627, .07, w + .08, 1.167, .128, .042)
    for (const side of [-1, 1]) k.box(head, side * (w / 2 + .012), .697, .079, .048, 1.055, .146, .019)
    k.box(head, 0, 1.21, .071, w + .136, .052, .165, .021)
  }
  k.box(white, 0, .471, 1.05, w, .24, 2.01, .087)
  duvet(k, w, blanket, .662, 2.04, twin ? .277 : .43)
  if (!twin)
    for (const side of [-1, 1]) {
      pillow(k, side * w * .23, .887, .308, w * .463, .478, white, side * .052)
      pillow(k, side * w * .233, .811, .478, w * .398, .413, accent, -side * .069)
    }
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
  color = cloth(color)
  legs(k, w - .27, .65, .16)
  k.box(color, 0, .252, 0, w, .29, .91, .095)
  k.box(color, 0, .613, -.36, w, .68, .22, .088)
  const size = (w - .34) / seats
  for (let i = 0; i < seats; i++) {
    const x = (i - (seats - 1) / 2) * size
    k.box(color, x, .43, .058, size - .008, .186, .749, .089)
    seam(k.at(x, 0, .058), color, size - .008, .749, .485)
    const back = k.at(x, .744, -.271)
    back.root.rotation.x = -.19
    back.box(color, 0, 0, 0, size - .01, .538, .226, .073)
    for (const sign of [-1, 1]) back.box(color, sign * (size / 2 - .07), 0, .105, .01, .421, .012, .004)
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
  const stone = top === white ? quartz : typeof top === 'string' ? finish(top, 'stone', .22) : top
  const base = wood === white || typeof wood !== 'string' ? wood : finish(wood, 'wood', .51)
  const taps = double ? [-w * .244, w * .244] : [0]
  k.box('#494238', 0, .087, 0, w - .09, .168, .46)
  k.box(base, 0, .459, 0, w, .737, .53)
  for (let i = 0; i < (double ? 3 : 2); i++) {
    const dx = w / (double ? 3 : 2),
      x = (i - (double ? 1 : .5)) * dx,
      drawers = double && i === 1
    const rows = drawers ? 3 : 1
    for (let row = 0; row < rows; row++) {
      const y = .116 + (.71 * (row + .5)) / rows
      k.box(base, x, y, .274, dx - .011, .71 / rows - .012, .027, .005)
      if (drawers) k.box(metal, x, y, .311, .128, .014, .029, .005)
      else k.box(metal, x - Math.sign(x) * (dx / 2 - .058), .665, .311, .016, .128, .03, .005)
    }
  }
  k.box(stone, 0, .874, 0, w + .018, .079, .604, .008)
  if (wood === white) k.box(stone, 0, .964, -.279, w, .13, .046)
  if (double) reflect(k, circles(w * .244, .388), 0, 1.608, -.251, ['shower', 'double'])
  else {
    art(k, mirror, 0, 1.6, -.265, w * .88, .909, white)
    reflect(k, new T.PlaneGeometry(w * .88, .908), 0, 1.6, -.24, [
      'powder',
      'flamingo',
      'vanity',
      'paris-bath',
    ])
  }
  for (const x of taps) {
    const faucet = top !== white ? metal : double ? metal : brass
    // Narrow sloping bowl with an inset drain and a rolled porcelain rim.
    const bowl = k.at(x, .915, .054)
    bowl.root.scale.z = .69
    bowl.tube('#d1ccc0', 0, .004, 0, .231, .009, .219, 48)
    bowl.tube('#ebe8df', 0, .011, 0, .184, .007, .196, 48)
    bowl.ring(white, 0, .009, 0, .228, .012).rotation.x = half
    bowl.tube(metal, 0, .018, -.044, .024, .004)
    k.tube(faucet, x, 1.003, -.185, .019, .181)
    k.beam(faucet, [x, 1.092, -.185], [x, 1.091, -.039], .019)
    k.tube(faucet, x, 1.077, -.039, .021, .042)
    for (const sign of [-1, 1]) {
      k.tube(faucet, x + sign * .112, .947, -.171, .028, .066, .037)
      k.box(faucet, x + sign * .142, .987, -.171, .1, .016, .021, .006)
    }
    if (double) {
      k.tube(mirror, x, 1.608, -.274, .4, .024, .4, 48).rotation.x = half
      k.ring(gold, x, 1.608, -.246, .403, .019)
    }
    if (typeof wood !== 'string') continue
    k.box(faucet, x, 2.227, -.218, .572, .082, .105, .014)
    for (const dx of [-.213, 0, .213]) {
      k.tube(faucet, x + dx, 2.195, -.119, .041, .079)
      k.tube(lamp, x + dx, 2.119, -.119, .059, .125, .083, 24)
    }
  }
  if (double) {
    plant(k.at(0, .917, -.024), .35)
    for (const sign of [-1, 1]) {
      const r = k.at(sign * (w / 2 + .096), 1.5, -.187)
      r.ring(brass, 0, 0, 0, .103, .009)
      r.box(white, 0, -.239, .034, .128, .32, .066, .03)
    }
  } else {
    k.tube('#e4d8c1', w * .375, 1.012, -.151, .045, .205)
    k.tube(metal, w * .375, 1.132, -.151, .016, .044)
  }
  k.shade(0, 0, w * 1.53, 1.12)
}
export const brass = finish('#c39a66', 'steel', .38)
export function towel(k: Kit, color: Finish = white) {
  k.box(metal, 0, 0, 0, .789, .026, .039, .01)
  for (const x of [-.175, .175]) {
    k.box(color, x, -.235, .022, .309, .497, .063, .029)
    for (const y of [-.411, -.435]) k.box(color, x, y, .058, .309, .012, .008)
  }
}
export function shower(k: Kit, curtain?: Finish) {
  k.box(white, 0, .088, 0, 1.443, .176, .834, .05)
  if (curtain) {
    const pleats = new T.PlaneGeometry(1.44, 1.922, 72, 12)
    const p = pleats.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i)
      p.setZ(i, .038 * Math.sin(37 * x + .28 * y) + .012 * Math.sin(65 * x - y))
    }
    pleats.computeVertexNormals()
    k.part(pleats, curtain, 0, 1.057, .39)
    for (let j = 0; j < 10; j++)
      k.ring(metal, -.65 + j * .144, 2.047, .395, .044, .006).rotation.y = half
  } else {
    k.box(glass, 0, 1.13, .39, 1.41, 1.87, .016)
    for (const x of [-.69, .69]) k.box(metal, x, 1.13, .39, .021, 1.87, .023)
    for (const y of [.87, 1.29]) k.box(metal, .386, y, .43, .032, .035, .111)
    k.tube(metal, .386, 1.08, .464, .015, .448)
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 3; j++)
        k.box(
          finish('#dedbd4', 'stone', .38),
          (j - 1) * .472,
          .199 + i * .355,
          -.367,
          .469,
          .352,
          .026,
        )
    }
    k.box(quartz, 0, .915, -.281, .412, .032, .151)
    for (const x of [-.083, .057]) k.tube(x > 0 ? '#ab8866' : '#697248', x, 1.021, -.28, .041, .19)
  }
  k.box(metal, 0, 2.079, .39, 1.45, .035, .038)
  k.tube(steel, 0, 1.58, -.344, .017, .737)
  k.tube(metal, 0, 1.965, -.236, .12, .046)
}
export function toilet(k: Kit) {
  k.box('#f9f7f1', 0, .512, -.231, .43, .675, .191, .063)
  k.box(white, 0, .869, -.231, .465, .046, .215, .022)
  k.tube(metal, 0, .898, -.23, .028, .011)
  k.tube(white, 0, .136, 0, .121, .247, .176).scale.z = 1.4
  k.ball(white, 0, .299, 0, .218, .163, .29, 2)
  k.tube('#c5bcb2', 0, .41, .035, .215, .012, .216, 32).scale.z = 1.25
  k.tube(white, 0, .437, .035, .225, .034, .219, 40).scale.z = 1.25
  k.tube(white, 0, .462, .035, .218, .014, .225, 40).scale.z = 1.25
}
export function screen(k: Kit, sample: Sample, w = 1.18) {
  const tv = sample('tv')
  tv.emissiveMap = tv.map
  tv.emissive.setScalar(.51)
  art(k, tv, 0, 0, 0, w, w * .56)
}
