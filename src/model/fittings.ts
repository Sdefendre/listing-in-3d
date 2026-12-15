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
  k.tube('#4b372b', 0, .302, 0, .177, .012)
  k.ring(white, 0, .303, 0, .182, .012).rotation.x = half
  for (let i = 0; i < 16; i++) {
    const leaf = k.at(0, .28, 0, i * 2.4)
    const blade = new T.PlaneGeometry(1, 1, 2, 6)
    const p = blade.attributes.position
    for (let j = 0; j < p.count; j++) {
      const t = p.getY(j) + .5,
        u = p.getX(j)
      p.setXYZ(
        j,
        t * (.428 - .02 * i),
        t * (.48 + i * .018) - .266 * t * t - .036 * Math.abs(u),
        .144 * u * Math.sin(t * 3.13),
      )
    }
    blade.computeVertexNormals()
    blade.name = 'drape'
    const color = finish(['#467450', '#799e48', '#325b32'][i % 3], 'grass', .68)
    color.side = T.DoubleSide
    leaf.part(blade, color, 0, 0, 0)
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
export function glassTop() {
  const top = glass.clone()
  top.opacity = .39
  top.color.set('#92b8b5')
  top.envMapIntensity = .72
  return top
}

export function vase(k: Kit, flowers = false) {
  k.tube(flowers ? '#69513f' : '#c4ad91', 0, .129, 0, .074, .254, .112, 24)
  k.ring(brass, 0, .254, 0, .071, .006).rotation.x = half
  for (let i = 0; i < 13; i++) {
    const sprig = k.at(0, .212, 0, i * 2.4)
    const x = .086 + .057 * Math.sin(i * 9),
      y = .16 + .064 * Math.sin(i * 7.6)
    sprig.beam(flowers ? '#627337' : '#af8545', [0, 0, 0], [x, y, 0], .004)
    if (flowers) {
      sprig.ball('#536b34', x * .87, y * .61, 0, .079, .026, .036).rotation.z = .35
      for (let j = 0; j < 5; j++)
        sprig
          .at(x, y, 0, j * 1.257)
          .ball(['#e29179', '#f5ceb9', '#faf0dc'][i % 3], .032, 0, 0, .035, .036, .025)
    } else {
      const head = sprig.at(x, y, 0)
      head.root.rotation.z = -x * 4
      for (let j = 0; j < 6; j++) {
        const side = j % 2 ? -1 : 1
        head.ball(
          i % 2 ? '#d8bb8b' : '#e6ca9a',
          .013 * side,
          .013 + j * .026,
          0,
          .013,
          .083,
          .012,
          0,
        ).rotation.z = -side * .24
      }
    }
  }
}

function diningChair(k: Kit, round: boolean, light: boolean, end: boolean) {
  const frame = light ? white : oak
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      k.beam(round ? oak : frame, [x * .219, 0, z * .206], [x * .16, .449, z * .163], .018, .032)
  k.shade(0, 0, .76, .77)
  const upholstered = !light && end
  const fabric = cloth(light ? white : '#dfc8af')
  k.box(upholstered || light ? fabric : oak, 0, .456, 0, .461, .078, .464, .035)
  if (upholstered) {
    k.box(fabric, 0, .755, -.244, .498, .643, .11, .051).rotation.x = -.153
    for (const x of [-.211, .211])
      k.box(fabric, x, .661, -.158, .069, .39, .175, .032).rotation.x = -.16
  } else if (round) {
    const shell = new T.BoxGeometry(.443, .414, .032, 12, 6, 1)
    const p = shell.attributes.position
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / .222,
        v = p.getY(i) / .207
      p.setXYZ(i, u * (.206 - .016 * v), .203 * v - .029 * u * u, p.getZ(i) + u * u * .117 - .066 * v)
    }
    shell.computeVertexNormals()
    k.part(shell, white, 0, .664, -.187)
  } else if (light) {
    const arc = Array.from({ length: 17 }, (_, i) => {
      const a = (i * Math.PI) / 16
      return new T.Vector3(Math.cos(a) * .238, .664 + Math.sin(a) * .363, -.246)
    })
    k.part(new T.TubeGeometry(new T.CatmullRomCurve3(arc), 20, .022, 6), white, 0, 0, 0)
    for (const sign of [-1, 1])
      k.beam(white, [sign * .191, .467, -.177], [sign * .238, .664, -.246], .022)
    for (let i = 2; i < 16; i += 2)
      k.beam(white, [.109 * Math.cos(i * .196), .49, -.197], arc[i].toArray(), .013)
  } else {
    for (const sign of [-1, 1]) {
      k.beam(oak, [sign * .191, .444, -.17], [sign * .191, 1.044, -.242], .026)
      k.box(oak, 0, .832 + sign * .187, -.217 - sign * .021, .413, .062, .051, .012)
    }
    for (let j = -3; j <= 3; j++) {
      k.beam('#ac7147', [j * .047, .663, -.201], [j * .047, .997, -.237], .01)
      k.beam('#975330', [-.172, .818 + j * .042, -.218], [.172, .818 + j * .042, -.218], .009)
    }
  }
}

export function table(k: Kit, chairs = 6, round = false, light = false) {
  if (round) {
    k.tube(glassTop(), 0, .787, 0, .735, .026, .735, 52)
    k.ring('#82a39c', 0, .789, 0, .733, .008).rotation.x = half
    for (let i = 0; i < 3; i++)
      k.at(0, 0, 0, 2.094 * i).box(oak, 0, .389, 0, .104, .99, .087).rotation.z = .77
  } else {
    legs(k, 1.72, .777, .773, light ? brass : oak, .039)
    k.box(light ? glassTop() : finish('#b9a18a', 'wood', .32), 0, .783, 0, 2.18, .052, 1.09, .019)
    if (!light) {
      k.tube(metal, .003, .85, .307, .123, .063, .051)
      for (let j = 0; j < 12; j++) k.at(.003, .868, .307, j * .524).ring(brass, .085, 0, 0, .042, .004)
      vase(k.at(.678, .813, 0))
    }
    for (const side of [-1, 1]) {
      k.box(light ? '#789a92' : oak, 0, .781, side * .539, 2.157, .018, .014)
      k.box(light ? '#789a92' : oak, side * 1.075, .781, 0, .013, .018, 1.077)
    }
  }
  for (let i = 0; i < chairs; i++) {
    const setting =
      i < 4 && !round
        ? k.at(((i % 2) - .5) * .924, 0, i < 2 ? -.733 : .733, i < 2 ? 0 : Math.PI)
        : k.at(0, 0, 0, (round ? i : i * 2 + 1) * half).at(0, 0, round ? -.872 : -1.231)
    diningChair(setting, round, light, i >= 4)
    if (!light) continue
    const plate = setting.at(0, .814, round ? .394 : .381)
    plate.tube('#c3a47a', 0, 0, 0, .194, .009, .194, 36)
    plate.tube(white, 0, .018, 0, .145, .024, .108, 32)
    plate.ring(brass, 0, .03, 0, .14, .004).rotation.x = half
    plate.box(cloth(round ? '#e0cab6' : '#c48775'), 0, .05, 0, .189, .037, .086, .017).rotation.y = .29
    plate.ring(brass, 0, .05, 0, .038, .006).rotation.y = half
    for (const sign of [-1, 1]) plate.box(brass, .16 * sign, .017, 0, .013, .009, .183)
    if (!round) {
      const goblet = plate.at(-.157, 0, .162)
      goblet.tube(brass, 0, .01, 0, .041, .008)
      goblet.tube(brass, 0, .052, 0, .008, .084)
      goblet.tube('#ab571c', 0, .148, 0, .053, .122, .039, 24)
      goblet.ring(gold, 0, .21, 0, .053, .003).rotation.x = half
    }
  }
  vase(k.at(0, .816, 0), light && !round)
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
      const handle = k.at(x + .219, y + (y > 1 ? -.236 : .236), d - .267)
      for (const dy of [-.059, .059]) handle.box(metal, 0, dy, 0, .014, .013, .048)
      handle.tube(metal, 0, 0, .027, .01, .166)
      for (const side of [-1, 1]) k.box(white, x + side * .244, y, d - .286, .027, .721, .017)
    }
  }
}
export function sink(k: Kit) {
  k.box(metal, 0, .94, 0, .59, .018, .411, .009)
  k.box('#777b7c', 0, .951, 0, .516, .009, .334)
  k.tube(metal, 0, 1.071, -.237, .021, .28)
  const arc = new T.TorusGeometry(.111, .017, 8, 24, Math.PI)
  k.part(arc, metal, 0, 1.203, -.127).rotation.y = half
  k.tube(metal, 0, 1.164, -.016, .022, .089)
  k.tube(metal, .116, 1.002, -.221, .023, .125)
  k.box(metal, .153, 1.067, -.219, .113, .017, .022)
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
  // Cut the sinks through the worktop so the drain sits below the lip.
  const slab = new T.Shape()
  const edge = w / 2 + .009
  slab.moveTo(-edge, -.302)
  slab.lineTo(-edge, .302)
  slab.lineTo(edge, .302)
  slab.lineTo(edge, -.302)
  slab.closePath()
  for (const x of taps) {
    const hole = new T.Path()
    hole.absellipse(x, -.054, .242, .164, 0, Math.PI * 2, false, 0)
    slab.holes.push(hole)
  }
  const worktop = new T.ExtrudeGeometry(slab, { depth: .079, bevelEnabled: false, curveSegments: 24 })
  k.part(worktop, stone, 0, .835, 0).rotation.x = -half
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
    bowl.root.scale.z = .68
    const section = [
      [0, -.078],
      [.099, -.074],
      [.168, -.058],
      [.202, -.036],
      [.225, -.007],
      [.233, 0],
      [.244, .001],
      [.25, -.005],
    ]
    const porcelain = new T.LatheGeometry(
      section.map(([r, y]) => new T.Vector2(r, y)),
      48,
    )
    porcelain.name = 'drape'
    const enamel = finish('#fffdf5', 'stone', .21)
    enamel.side = T.DoubleSide
    bowl.part(porcelain, enamel, 0, 0, 0)
    bowl.tube(metal, 0, -.073, 0, .024, .009)
    bowl.ring('#645d59', 0, -.067, 0, .022, .002).rotation.x = half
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
  k.box(ink, 0, 0, -.059, w * .34, .189, .073)
  for (const x of [-.228, .228]) k.box(metal, x, 0, -.027, .038, .423, .057)
  art(k, tv, 0, 0, 0, w, w * .56)
  k.face(glass, 0, 0, .021, w, w * .56)
  k.ball('#9c4340', w * .42, -w * .28 - .009, .018, .005)
}
