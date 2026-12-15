import * as T from 'three'
import {cushion as pillowForm,cloth,seam} from './textiles'
import {reflect} from './reflections'
import { Kit, type Finish, glass, half, ink, lamp, oak, pool, steel, walnut, white } from './kit'
import {
  appliances, cushion, darkWood, ivory, marble, medallions, print,
  screen, splash, stainless, tabletop, timber, weave, wood,
} from './patterns'

export function frame(k: Kit, x: number, y: number, z: number, w: number, h: number, art: Finish = print) {
  k.box(walnut, x, y, z, w, h, .055)
  k.face(art, x, y, z + .029, w - .032, h - .032)
}

function legs(k: Kit, w: number, h: number, d: number, r = .024, color = ink) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) k.tube(color, (i * w) / 2, h / 2, (j * d) / 2, r, h, r * .82, 8)
}
export function living(k: Kit) {
  // Sofa and console face the TV wall. Positive local Z is the seat front.
  const s = k.at(-1.14, 0, 4.1, Math.PI)
  s.shade(0, 0, 3.9, 1.84)
  legs(s, 2, .24, .66, .056, walnut)
  const velvet=cloth('#437c7b')
  s.box('#285b5e', 0, .27, 0, 2.38, .26, .9, .09)
  for (let i = -1; i <= 1; i++) {
    s.box(velvet,i*.66,.46,.067,.65,.21,.78,.072)
    seam(s.at(i*.66,0,.067),cloth('#61928e'),.651,.794,.504)
    for (let j = -1; j <= 1; j++) {
      s.box(velvet, i * .66 + j * .22, .77, -.307, .236, .74, .31, .087).rotation.x = -.13
    }
  }
  for (const side of [-1, 1]) {
    s.box(velvet, side * 1.12, .52, 0, .238, .51, .91, .1)
    const throwPillow=pillowForm(s,side*.763,.795,.004,.477,.445,side===1?cushion:weave,side*.21)
    throwPillow.rotation.y=-side*.316
    const end = s.at(side * 1.57, 0, side > 0 ? -.012 : .094)
    legs(end, .493, .631, .432, .017)
    end.box(tabletop, 0, .62, 0, .561, .083, .54, .009)
    if (side < 0) {
      end.tube(ink, 0, .684, 0, .119, .042)
      end.tube(ink, 0, 1.05, 0, .022, .765)
      for (const y of [.855, 1.095, 1.29]) end.ball('#292725', 0, y, 0, .056, .13, .056, 2)
      end.tube(lamp,0,1.52,0,.248,.295,.273,36)
      for(const side of [-1,1])end.ring('#d3b682',0,1.52+side*.144,0,.261-side*.012,.005).rotation.x=half
    } else {
      end.tube(glass, 0, .792, 0, .061, .261)
      end.ring(steel,0,.92,0,.058,.003).rotation.x=half
      for(let j=0;j<5;j++) {
        const sprig=end.at(0,.693,0,j*2.4)
        const h=.332+.072*Math.sin(7*j)
        sprig.beam('#808155',[0,0,0],[.064,h,0],.002)
        sprig.ball('#738156',.068,h,0,.017,.046,.009).rotation.z=-.52
      }
    }
  }
  const table = k.at(-.889, 0, 2.627)
  table.shade(0, 0, 2.37, 1.53)
  for (const side of [-1, 1]) {
    for (const y of [.045, .33]) table.box(ink, side * .638, y, 0, .048, .05, .78)
    for (const z of [-.36, .36]) table.box(ink, side * .638, .18, z, .048, .3, .048)
  }
  table.box(darkWood, 0, .421, 0, 1.4, .226, .82, .012)
  table.box(darkWood, 0, .54, 0, 1.413, .027, .837, .006)
  for(const z of [-.206,0,.206])table.box('#51311e',0,.555,z,1.39,.003,.005)
  table.box(ink, .44, .575, -.18, .075, .04, .19, .016).rotation.y = .26
  const console = k.at(-4.295, 0, 2.9, half)
  console.shade(0, 0, 2.44, .82)
  legs(console, 1.72, .76, .31)
  console.box(tabletop, 0, .75, 0, 1.96, .13, .43, .02)
  console.tube('#c4a586', -.178, .867, .027, .152, .111, .084, 32)
  for (let j = 0; j < 6; j++)
    console.ball(
      j % 2 ? '#fff4d8' : '#ad7959',
      -.178 + .09 * Math.sin(j),
      .918,
      .085 * Math.cos(j),
      .052,
    )
}
export function tvWall(k: Kit) {
  k.box(timber, -1, 1.295, .745, 2.16, 2.59, .035)
  k.box(ink, -1, 1.79, .85, 1.74, 1.01, .127, .037)
  for(const x of [-1.3,-.7])k.box(ink,x,1.75,.797,.067,.669,.095)
  k.box(screen, -1, 1.79, .922, 1.68, .944, .015)
  reflect(k,new T.PlaneGeometry(1.68,.944),-1,1.79,.933,['living-room'],.18)
  k.box('#78807d',-1,1.302,.931,.063,.007,.007)
  for (const x of [-1.16, -.889]) {
    k.beam(ink, [x, 1.32, .853], [x + .023, 1.06, .781], .005)
    k.beam(ink, [x + .023, 1.06, .781], [x + .021, .994, .781], .005)
  }
  k.tube('#242426', -2.255, .362, .38, .151, .716, .139, 32)
  k.tube(ink, -2.255, .739, .38, .144, .074, .168, 32)
  k.box(white, -.418, .411, .771, .071, .126, .017)
}
export function dining(k: Kit) {
  const d = k.at(-3.81, 0, -2.04)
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
  const drop = k.at(-3.74, 2.04, -2.1)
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
  bed(k.at(3.44, 0, -4.63), true)
  const desk = k.at(1.68, 0, -4.33)
  desk.shade(0, 0, 1.85, 1.67)
  desk.box(white, -.541, .234, 1.036, .026, .134, .094)
  const cord = [[-.511, .235, 1.036], [-.423, .204, 1.03], [-.381, .023, .976],
    [-.426, .009, .81], [-.447, .017, .476], [-.413, .025, .31], [-.317, .774, -.189]]
  for (let j = 1; j < cord.length; j++) desk.beam(ink, cord[j - 1], cord[j], .005)
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      for (const spread of [-1, 1])
        desk.beam('#492c1d', [side * .46, .012, end * .235], [side * .384, .646, end * .18 + spread * .06], .007)
    desk.box(white, side * .46, .71, 0, .024, .118, .567)
    desk.box(white, 0, .71 + side * .058, 0, .943, .021, .573)
  }
  desk.box('#cac7b7', 0, .71, -.273, .934, .104, .018)
  desk.tube(ink, -.28, .797, 0, .109, .037)
  desk.beam(steel, [-.28, .81, 0], [-.25, 1.36, 0], .009)
  desk.beam(steel, [-.25, 1.36, 0], [.144, 1.26, .05], .008)
  desk.ball(ink, -.25, 1.36, 0, .019)
  desk.tube(white, .126, 1.19, .054, .036, .137, .079).rotation.z = -.49
  const seat = desk.at(.035, 0, .476, -.074)
  seat.tube(stainless, 0, .278, 0, .027, .405)
  for (let i = 0; i < 5; i++) {
    const caster = seat.at(0, 0, 0, (i * 2 * Math.PI) / 5)
    caster.beam(stainless, [0, .14, 0], [.225, .075, 0], .012)
    caster.ball(ink, .225, .047, 0, .031, .034, .026)
  }
  seat.box(wood, 0, .447, 0, .398, .048, .359, .022)
  const back = new T.BoxGeometry(.38,.366,.021,16,6,1)
  const vertices = back.attributes.position
  for (let i=0; i<vertices.count; i++) {
    const u=vertices.getX(i)/.19, v=vertices.getY(i)/.183
    vertices.setXYZ(i, u*(.164-.021*v), .177*v-.014*v*u*u, vertices.getZ(i)-.041*u*u)
  }
  back.computeVertexNormals()
  seat.part(back, wood, 0,.648,.194).rotation.x=.13
  const chair = k.at(4.42, 0, -.564, -half - .322)
  legs(chair, .37, .45, .34, .023, oak)
  chair.tube(oak, 0, .461, 0, .254, .05)
  for (let i = -2; i <= 2; i++) chair.tube(oak, .096 * i, .74, -.155, .015, .521)
  chair.box(oak, 0, .98, -.15, .521, .066, .048, .02)
}

export function secondBedroom(k: Kit) {
  bed(k.at(1.16, 0, 3.11, half), false)
  k.box('#e6e2d8', 3.41, 1.13, .44, 2.7, 2.26, .706)
  for (let i = 0; i < 4; i++) {
    const x = 2.4 + i * .672
    k.box(white, x, 1.14, .837, .662, 2.24, .05)
    for (const y of [.644, 1.64]) k.box('#f3efe6', x, y, .871, .529, .865, .019)
    if (i === 1 || i === 2) k.ball(white, x + (i === 1 ? .271 : -.271), .97, .901, .028)
  }
}

// Keep a single UV sheet over the top and all three drops. The surplus
// length falls into deeper folds where two edges meet.
function cover(k: Kit, gold: boolean) {
  const cloth = new T.PlaneGeometry(2.35, 2.41, 80, 80)
  const p = cloth.attributes.position
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i), v = 1.468 - p.getY(i)
    const side = Math.max(0, Math.abs(u) - .715)
    const foot = Math.max(0, v - 2.14)
    const excess = Math.hypot(side, foot)
    const fold = .014 * Math.sin(34 * u + 9 * v) + .012 * Math.cos(24 * v - 4 * u)
    const wave = (.19 + excess * 1.57) * fold
    const turn = (distance: number) => .137 * Math.tanh(distance / .137)
    const x = u - Math.sign(u) * (side - turn(side)) + wave * side * 3
    const z = v - foot + turn(foot) + wave * foot * 3
    const y = .705 - (excess - turn(excess)) + wave + .016 * Math.cos(8 * u + 3 * v)
    p.setXYZ(i, x, y, z)
  }
  cloth.computeVertexNormals()
  k.root.add(new T.Mesh(cloth, gold ? medallions : ivory))
}

function bed(k: Kit, gold: boolean) {
  k.shade(0, 1.15, 3.34, 3.98)
  k.box(gold ? '#625f57' : '#deddd4', 0, .58, .071, 1.65, 1.13, .127, .023)
  k.box(gold ? '#776d59' : '#d8d5c7', 0, .236, 1.15, 1.55, .386, 2.17, .038)
  k.box(white, 0, .523, 1.15, 1.61, .296, 2.15, .092)
  cover(k, gold)
  for (const side of [-1, 1]) {
    const pillow = pillowForm(k,side*.367,.913,.362,.727,.431,gold?weave:cloth('#eee5cf'))
    pillow.rotation.set(-.317, .056 * side, .032 * side)
    const end = k.at(side * 1.08, 0, .371)
    end.shade(0, 0, .896)
    if (gold && side > 0) {
      legs(end, .39, .543, .39, .019, walnut)
      end.box(wood, 0, .494, 0, .458, .182, .437, .009)
      end.ball(ink, 0, .494, .228, .016)
      for (const y of [.119, .291]) end.box(walnut, 0, y, .19, .39, .021, .022)
    } else {
      const width=gold?.57:.448
      end.box(gold?wood:'#151415',0,.317,0,width,.569,.473,.012)
      for(const y of [.178,.449]){
        end.box(gold?wood:ink,0,y,.239,width-.014,.263,.02,.006)
        end.box(gold?walnut:steel,0,y+.083,.26,.105,.01,.022)
      }
      end.box(gold ? wood : ink, 0, .608, 0, width+.019, .026, .484)
      end.tube(gold ? oak : white, 0, .634, 0, .079, .031)
      if (gold) {
        end.tube(oak, 0, .763, 0, .017, .282)
        end.tube(lamp, 0, .917, 0, .064, .169, .096, 24)
      } else {
        end.beam(steel, [0, .63, 0], [0, .87, -.024], .008)
        end.beam(steel, [0, .87, -.024], [side * .029, 1.024, 0], .008)
        end.tube(white, -.013 * side, 1.029, .031, .038, .098, .067).rotation.set(-1.21, 0, -.64 * side)
      }
      end.shade(0, 0, 1.8, 1.8, .025, pool)
    }
  }
}
