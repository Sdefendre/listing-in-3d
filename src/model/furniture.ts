import { Kit, half, ink, lamp, oak, pool, steel, walnut, white } from './kit'
import { landscape, medallions, print } from './patterns'

export function frame(k: Kit, x: number, y: number, z: number, w: number, h: number, scenic = false) {
  k.box(walnut, x, y, z, w, h, .055)
  k.box(scenic ? landscape : print, x, y, z + .033, w - .055, h - .055, .015)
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
    s.box('#278687', i * .66, .46, .067, .65, .21, .78, .087)
    for (let j = -1; j <= 1; j++) {
      s.box('#359593', i * .66 + j * .22, .77, -.307, .236, .74, .31, .087).rotation.x = -.13
    }
  }
  for (const side of [-1, 1]) {
    s.box('#25817e', side * 1.12, .52, 0, .238, .51, .91, .1)
    const cushion = s.box(
      side === 1 ? '#8ac4b4' : '#f7e8c8',
      side * .73,
      .817,
      .02,
      .5,
      .5,
      .2,
      .095,
    )
    cushion.rotation.set(-.25, side * -.35, side * .23)
    lampTable(s.at(side * 1.58, 0, 0))
  }
  const table = k.at(-1.14, 0, 2.66)
  table.shade(0, 0, 2.37, 1.53)
  for (const side of [-1, 1]) {
    for (const y of [.045, .33]) table.box(ink, side * .638, y, 0, .048, .05, .78)
    for (const z of [-.36, .36]) table.box(ink, side * .638, .18, z, .048, .3, .048)
  }
  table.box(walnut, 0, .422, 0, 1.4, .227, .82, .025)
  for (let i = -2; i <= 2; i++)
    table.box(i % 2 ? '#975639' : '#8b4b30', 0, .546, i * .163, 1.39, .025, .158, .01)
  table.box(ink, .44, .575, -.18, .075, .04, .19, .016).rotation.y = .26
  const console = k.at(-4.29, 0, 2.57, half)
  console.shade(0, 0, 2.44, .82)
  legs(console, 1.72, .76, .31)
  console.box(oak, 0, .75, 0, 1.96, .13, .43, .02)
  console.tube('#ebceab', .36, .887, 0, .17, .14, .08)
  for (let j = 0; j < 6; j++)
    console.ball(
      j % 2 ? '#fff4d8' : '#ad7959',
      .36 + .09 * Math.sin(j),
      .967,
      .085 * Math.cos(j),
      .052,
    )
  console.tube(ink, 0, .25, .39, .022, .49)
  console.tube(walnut, 0, .51, .39, .2, .066)
}
export function tvWall(k: Kit) {
  for (let i = 0; i < 10; i++)
    k.box(i % 3 === 0 ? '#a0856c' : '#ac9077', -1, .36 + i * .23, .745, 2.16, .228, .035)
  k.box(ink, -1, 1.48, .85, 1.74, 1.01, .127, .037)
  k.box('#17202c', -1, 1.48, .922, 1.68, .944, .015)
  k.box('#141416', -1, .903, .872, 1.1, .069, .088, .024)
}
export function dining(k: Kit) {
  const d = k.at(-3.55, 0, -2.22)
  d.shade(0, 0, 2.4, 3.63)
  legs(d, .78, .755, 1.91, .048, walnut)
  d.box(oak, 0, .786, 0, .99, .084, 2.13, .026)
  for (const side of [-1, 1])
    for (const z of [-.51, .51]) {
      d.box('#f5debd', side * .283, .834, z, .35, .009, .52)
      const chair = d.at(side * .67, 0, z, side * half)
      legs(chair, .34, .43, .34, .02, steel)
      chair.box('#934a29', 0, .45, 0, .46, .069, .45, .029)
      chair.box('#a45631', 0, .695, .191, .452, .41, .06, .029).rotation.x = .1
    }
}

export function kitchen(k: Kit) {
  // Single run, from the fridge by the back door to the range by the living room.
  const row = k.at(-.76, 0, -2.13, -half)
  row.shade(0, .39, 6.4, 1.48)
  row.box(steel, -1.97, 1.01, .385, .84, 2.02, .768, .04)
  for (const [h, y] of [
    [.624, .35],
    [1.31, 1.35],
  ]) {
    row.box('#c8d0cf', -1.97, y, .791, .84, h, .064, .029)
    row.box('#676e71', -1.64, y, .838, .032, h * .52, .045)
  }
  row.box('#b3a692', .015, .45, .325, 3.05, .86, .645)
  row.box('#f5eada', .015, .917, .35, 3.1, .082, .713, .018)
  row.box('#414345', .39, 1.35, .036, 3.82, .82, .086)
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 5; j++)
      row.box('#25262c', -1.36 + i * .316, 1.03 + j * .157, .084, .307, .149, .02, .009)
  for (let i = 0; i < 6; i++) {
    const x = -1.24 + i * .5
    if (i === 1) {
      row.box(steel, x, .46, .691, .62, .8, .055)
      row.box('#4a4d52', x, .76, .728, .47, .048, .045)
    } else {
      row.box(white, x, .49, .683, .478, .74, .054, .012)
      row.box('#ede9de', x, .485, .715, .39, .61, .019)
      row.box(ink, x, .739, .733, .132, .024, .04)
    }
  }
  for (let i = 0; i < 7; i++) {
    const x = -1.19 + i * .518
    const h = i === 6 ? .37 : .749
    row.box(white, x, 2.45 - h / 2, .242, .5, h, .492, .013)
    row.box('#f4f0e6', x, 2.45 - h / 2, .5, .405, h - .115, .02)
    row.box('#595956', x + .143, 2.56 - h, .526, .027, .105, .025)
  }
  row.box(steel, .263, .965, .378, .73, .024, .452, .01)
  row.box('#515c64', .263, .981, .378, .644, .02, .381, .009)
  row.tube(steel, .26, 1.11, .166, .025, .323)
  row.box(steel, .26, 1.26, .259, .051, .044, .227)
  row.tube(steel, .26, 1.23, .354, .024, .107)
  row.box('#323337', -1.19, 1.13, .244, .266, .363, .27, .026)
  row.tube(steel, -1.19, 1.06, .415, .095, .139)
  row.box(steel, 1.99, .475, .365, .788, .95, .73, .025)
  row.box(ink, 1.99, .441, .741, .691, .584, .036, .017)
  row.box(steel, 1.99, .736, .79, .716, .048, .097)
  row.box('#222731', 1.99, .957, .365, .78, .03, .704)
  for (const x of [1.81, 2.16])
    for (const z of [.193, .526]) row.ring('#8a8686', x, .978, z, .125, .009).rotation.x = half
  row.box(steel, 1.92, 1.85, .265, .859, .44, .489)
  row.box(ink, 1.9, 1.85, .523, .775, .35, .024)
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
  const fabric = gold ? medallions : '#f8e6c6'
  k.box(fabric, 0, .56, 1.45, 1.73, .316, 1.74, .109)
  k.box(fabric, 0, .723, .69, 1.73, .117, .257, .05)
  if (!gold) for (let i = -5; i <= 5; i++) k.box('#efdcbd', i * .142, .72, 1.53, .011, .005, 1.35)
  for (const side of [-1, 1]) {
    k.box(white, side * .383, .8, .383, .741, .438, .334, .126).rotation.x = -.376
    if (!gold || side > 0) lampTable(k.at(side * 1.13, 0, .35), !gold)
  }
}
