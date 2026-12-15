import { Kit, type Finish, glass, half, ink, lamp, oak, pool, steel, walnut, white } from './kit'
import { appliances, tabletop, splash, marble, screen, stainless, cushion, darkWood, ivory, medallions, print, timber, weave, wood } from './patterns'

export function frame(k: Kit, x: number, y: number, z: number, w: number, h: number, art: Finish = print) {
  k.box(walnut, x, y, z, w, h, .055)
  k.face(art, x, y, z + .029, w - .032, h - .032)
}

function legs(k: Kit, w: number, h: number, d: number, r = .024, color = ink) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) k.tube(color, (i * w) / 2, h / 2, (j * d) / 2, r, h, r * .82, 8)
}
export function lampTable(k: Kit, dark = false) {
  const base = dark ? ink : oak
  k.shade(0, 0, .97, .96)
  legs(k, .39, .18, .4)
  k.box(base, 0, .37, 0, .5, .46, .49, .02)
  for (const y of [.27, .48]) {
    k.box(dark ? '#383638' : '#c3865b', 0, y, .252, .46, .193, .018)
    k.ball(dark ? steel : ink, 0, y, .28, .029)
  }
  k.tube(ink, 0, .625, 0, .106, .046, .13)
  k.tube(ink, 0, .83, 0, .022, .38)
  k.tube(lamp, 0, 1.11, 0, .145, .26, .19, 24)
  k.shade(0, 0, 1.8, 1.8, .025, pool)
}
export function living(k: Kit) {
  // Sofa and console face the TV wall. Positive local Z is the seat front.
  const s = k.at(-1.14, 0, 4.18, Math.PI)
  s.shade(0, 0, 3.9, 1.84)
  legs(s, 2, .24, .66, .056, walnut)
  s.box('#126162', 0, .27, 0, 2.38, .26, .9, .09)
  for (let i = -1; i <= 1; i++) {
    s.box('#357e7e', i * .66, .46, .067, .65, .21, .78, .087)
    for (let j = -1; j <= 1; j++) {
      s.box('#477f7f', i * .66 + j * .22, .77, -.307, .236, .74, .31, .087).rotation.x = -.13
    }
  }
  for (const side of [-1, 1]) {
    s.box('#25817e', side * 1.12, .52, 0, .238, .51, .91, .1)
    const pillow = s.box(
      side === 1 ? cushion : weave,
      side * .794,
      .817,
      .02,
      .5,
      .5,
      .2,
      .095,
    )
    pillow.rotation.set(-.25, side * -.35, side * .23)
    const end = s.at(side * 1.57, 0, -.012)
    legs(end, .493, .631, .432, .017)
    end.box(wood, 0, .62, 0, .561, .083, .54, .009)
    if (side < 0) {
      end.tube(ink, 0, .684, 0, .119, .042)
      end.tube(ink, 0, 1.05, 0, .022, .765)
      for (const y of [.855, 1.095, 1.29]) end.ball('#292725', 0, y, 0, .056, .13, .056, 2)
      end.tube(lamp, 0, 1.52, 0, .24, .29, .267, 36)
    } else end.tube(glass, 0, .792, 0, .061, .261)

  }
  const table = k.at(-.945, 0, 2.68)
  table.shade(0, 0, 2.37, 1.53)
  for (const side of [-1, 1]) {
    for (const y of [.045, .33]) table.box(ink, side * .638, y, 0, .048, .05, .78)
    for (const z of [-.36, .36]) table.box(ink, side * .638, .18, z, .048, .3, .048)
  }
  table.box(darkWood, 0, .421, 0, 1.4, .226, .82, .012)
  table.box(darkWood, 0, .54, 0, 1.413, .027, .837, .006)
  table.box(ink, .44, .575, -.18, .075, .04, .19, .016).rotation.y = .26
  const console = k.at(-4.295, 0, 2.77, half)
  console.shade(0, 0, 2.44, .82)
  legs(console, 1.72, .76, .31)
  console.box(wood, 0, .75, 0, 1.96, .13, .43, .02)
  console.tube('#ebceab', .36, .887, 0, .17, .14, .08)
  for (let j = 0; j < 6; j++)
    console.ball(
      j % 2 ? '#fff4d8' : '#ad7959',
      .36 + .09 * Math.sin(j),
      .967,
      .085 * Math.cos(j),
      .052,
    )

}
export function tvWall(k: Kit) {
  k.box(timber, -1, 1.295, .745, 2.16, 2.59, .035)
  k.box(ink, -1, 1.79, .85, 1.74, 1.01, .127, .037)
  k.box(screen, -1, 1.79, .922, 1.68, .944, .015)
  for (const x of [-1.16, -.889]) k.beam(ink, [x, 1.08, .853], [x + .023, .841, .781], .006)
  k.box(white, -.418, .411, .771, .071, .126, .017)
}
export function dining(k: Kit) {
  const d = k.at(-3.89, 0, -2.1)
  d.shade(0, 0, 2.4, 3.83)
  for (const x of [-.406, .406])
    for (const z of [-.94, .94]) d.tube(walnut, x, .377, z, .028, .755, .016, 8)
  d.box(tabletop, 0, .769, 0, .97, .045, 2.18, .008)
  // Two places on the aisle and one at each end. The window side stays clear.
  for (const [x, z, angle] of [[.56, -.43, half], [.56, .43, half], [0, 1.11, 0], [0, -1.11, Math.PI]]) {
    const chair = d.at(x, 0, z, angle)
    for (const side of [-1, 1]) {
      chair.beam(steel, [.225 * side, .02, -.204], [.208 * side, .462, -.16], .012)
      chair.beam(steel, [.225 * side, .02, .23], [.212 * side, .816, .217], .012)
    }
    chair.box('#582818', 0, .452, 0, .426, .033, .442, .016)
    chair.box('#643222', 0, .706, .198, .446, .225, .042, .02).rotation.x = .13
    const mat = chair.at(0, .797, -.347)
    for (let i = 0; i < 3; i++)
      mat.box(['#5a524b', '#a1998e', '#e8dac5'][i], (i - 1) * .15, 0, 0, .15, .005, .347)
  }
}

export function ceilingFixtures(k: Kit) {
  const drop = k.at(-3.83, 2.04, -2.1)
  drop.box(ink, 0, .517, 0, .166, .05, .253)
  for (const side of [-1, 1]) {
    drop.box(ink, side * .22, 0, 0, .021, .036, .88)
    drop.box(lamp, side * .22, -.02, 0, .019, .009, .88)
    drop.box(ink, 0, 0, side * .43, .45, .036, .02)
    drop.box(lamp, 0, -.02, side * .43, .45, .009, .021)
    for (const end of [-1, 1])
      drop.beam(ink, [.22 * side, 0, end * .43], [.052 * side, .51, end * .08], .003)
  }
  for (const [x, z] of [[-1.35, 2.84], [2.63, -2.95], [3.05, 2.59]]) {
    const fan = k.at(x, 2.31, z)
    fan.tube(stainless, 0, .228, 0, .094, .09, .05)
    fan.tube(stainless, 0, .14, 0, .022, .164)
    fan.tube(stainless, 0, 0, 0, .12, .154, .106, 32)
    fan.tube(white, 0, -.086, 0, .089, .028)
    const blades = x > 3 ? 3 : 5
    for (let i = 0; i < blades; i++) {
      const blade = fan.at(0, 0, 0, i * Math.PI * 2 / blades + .38)
      blade.box(stainless, .155, 0, 0, .16, .019, .04)
      blade.box(blades === 3 ? white : '#42261a', .459, 0, 0, .554, .018, .139, .008).rotation.x = .19
    }
  }
  for (const [x, z] of [[-1.9, -1.94], [.22, -2.58]]) {
    k.tube(stainless, x, 2.56, z, .101, .065)
    k.tube(lamp, x, 2.523, z, .074, .013)
  }
}

export function kitchen(k: Kit) {
  // Positive local X runs from the patio to the range.
  const row = k.at(-.76, 0, -2.29, -half)
  row.shade(0, .41, 6.4, 1.48)
  row.box('#545352', -1.99, 1, .371, .87, 2, .75, .024)
  row.face(appliances.fridge, -1.99, 1, .75, .864, 1.98)
  row.box('#393736', -1.99, .648, .76, .867, .026, .048)
  row.box('#cec9bc', -.156, .45, .318, 2.76, .835, .608)
  row.box(marble, -.155, .898, .354, 2.8, .056, .708)
  row.box(splash, .47, 1.39, .04, 4, 1.1, .063)
  const panel = (x: number, y: number, w: number, h: number, depth: number, upper = false) => {
    row.box('#e5e2d9', x, y, depth, w, h, .038)
    for (const side of [-1, 1]) {
      row.box(white, x + side * (w / 2 - .029), y, depth + .025, .058, h, .027)
      row.box(white, x, y + side * (h / 2 - .032), depth + .025, w - .116, .064, .027)
    }
    row.box(stainless, x, y + (upper ? -1 : 1) * (h / 2 - .018), depth + .057, .099, .013, .04)
  }
  for (const [x, w] of [[-1.349, .359], [.867, .711]]) {
    panel(x, .786, w, .14, .651)
    for (const y of [.25, .552]) panel(x, y, w, .292, .651)
  }
  panel(.099, .786, .776, .14, .651)
  for (const x of [-.096, .298]) panel(x, .404, .38, .601, .651)
  row.box(stainless, -.737, .469, .65, .821, .795, .081, .016)
  row.box(stainless, -.737, .749, .722, .743, .038, .084, .014)
  for (let i = 0; i < 8; i++) {
    const x = -1.313 + i * .459
    const h = i >= 6 ? .512 : i === 3 || i === 4 ? .61 : 1.05
    row.box('#e1ded7', x, 2.55 - h / 2, .211, .458, h, .422)
    panel(x, 2.55 - h / 2, .45, h, .435, true)
  }
  row.box(stainless, .098, .928, .39, .731, .018, .456, .009)
  row.box('#464543', .098, .939, .39, .677, .011, .389)
  row.tube(stainless, .098, 1.08, .154, .021, .32)
  for (let i = 0; i < 12; i++) {
    const arc = (j: number) => [.098, 1.24 + .099 * Math.sin(j * Math.PI / 12), .253 - .099 * Math.cos(j * Math.PI / 12)]
    row.beam(stainless, arc(i), arc(i + 1), .021)
  }
  row.tube(stainless, .098, 1.2, .352, .029, .119)
  row.box('#232221', -1.19, 1.12, .239, .266, .387, .27, .046)
  row.tube(stainless, -1.19, 1.06, .419, .095, .16)
  row.tube(ink, -1.19, 1.275, .395, .117, .096)
  row.box(stainless, 1.72, .473, .385, .948, .94, .766, .014)
  row.face(appliances.oven, 1.72, .476, .771, .941, .928)
  row.box(stainless, 1.72, .783, .802, .891, .049, .084, .019)
  row.box(screen, 1.72, .952, .374, .942, .025, .744)
  for (const x of [1.5, 1.95])
    for (const z of [.193, .526]) row.ring('#8a8686', x, .966, z, .125, .004).rotation.x = half
  row.box(stainless, 1.7, 1.786, .251, .953, .489, .49)
  row.face(appliances.microwave, 1.7, 1.786, .501, .941, .484)
}

export function firstBedroom(k: Kit) {
  const b = k.at(3.4, 0, -4.63)
  bed(b, true)
  const desk = k.at(1.72, 0, -4.33)
  desk.shade(0, 0, 1.85, 1.67)
  legs(desk, 1, .74, .508)
  desk.box(white, 0, .74, 0, 1.04, .11, .652, .02)
  desk.box('#ded9cb', 0, .67, 0, .99, .039, .587)
  desk.tube(ink, -.39, .823, 0, .11, .052)
  desk.beam(steel, [-.39, .83, 0], [-.39, 1.33, 0], .019)
  desk.beam(steel, [-.39, 1.33, 0], [.028, 1.22, .035], .019)
  desk.tube(white, .042, 1.17, .041, .061, .149, .128).rotation.z = .35
  const seat = desk.at(.013, 0, .574)
  seat.tube(steel, 0, .278, 0, .043, .471)
  for (let i = 0; i < 5; i++) {
    const caster = seat.at(0, 0, 0, (i * 2 * Math.PI) / 5)
    caster.beam(steel, [0, .14, 0], [.27, .08, 0], .019)
    caster.ball(ink, .27, .063, 0, .05)
  }
  seat.box(walnut, 0, .49, 0, .49, .088, .453, .042)
  seat.box(oak, 0, .686, .19, .49, .423, .081, .039).rotation.x = .108
  const chair = k.at(4.42, 0, -.564, -half - .322)
  legs(chair, .37, .45, .34, .023, oak)
  chair.tube(oak, 0, .461, 0, .254, .05)
  for (let i = -2; i <= 2; i++) chair.tube(oak, .096 * i, .74, -.155, .015, .521)
  chair.box(oak, 0, .98, -.15, .521, .066, .048, .02)
}
export function secondBedroom(k: Kit) {
  bed(k.at(1.16, 0, 2.68, half), false)
  k.box('#e6e2d8', 3.59, 1.13, .379, 2.35, 2.26, .57)
  for (let i = 0; i < 4; i++) {
    const x = 2.72 + i * .573
    k.box(white, x, 1.14, .68, .56, 2.24, .05)
    for (const y of [.644, 1.64]) k.box('#f3efe6', x, y, .713, .44, .865, .019)
    if (i === 1 || i === 2) k.ball(ink, x + (i === 1 ? .21 : -.21), .97, .741, .028)
  }
}
function bed(k: Kit, gold: boolean) {
  k.shade(0, 1.15, 3.34, 3.98)
  k.box(gold ? '#716b60' : '#ded8c9', 0, .59, .071, 1.65, 1.13, .127, .044)
  k.box('#ad9b84', 0, .236, 1.15, 1.55, .386, 2.17, .048)
  k.box(white, 0, .524, 1.15, 1.62, .27, 2.17, .11)
  const fabric = gold ? medallions : ivory
  k.box(fabric, 0, .56, 1.45, 1.73, .316, 1.74, .109)
  k.box(fabric, 0, .723, .69, 1.73, .117, .257, .05)
  for (const side of [-1, 1]) {
    k.box(weave, side * .383, .8, .383, .741, .438, .334, .126).rotation.x = -.376
    if (!gold || side > 0) lampTable(k.at(side * 1.13, 0, .35), !gold)
  }
}
