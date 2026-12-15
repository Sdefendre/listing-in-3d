import * as T from 'three'
import { Kit, half, white, ink, oak, glass, lamp } from './kit'
import { legs, plant } from './fittings'
import type { Level, Sample } from './levels'

function lounger(k: Kit, blue: boolean) {
  legs(k, .57, 1.54, .246, blue ? ink : white)
  k.box(blue ? '#5f646e' : '#dbd8ce', 0, .276, .2, .68, .069, 1.342, .027)
  k.box(blue ? '#5f646e' : '#dbd8ce', 0, .543, -.68, .68, .073, .824, .027).rotation.x = .79
  k.box(white, 0, .345, .47, .591, .059, .31, .025)
}

function palm(k: Kit, h: number) {
  k.tube('#947052', 0, h / 2, 0, .097, h, .14)
  for (let i = 0; i < 10; i++) {
    const frond = k.at(0, h, 0, i * 2.4)
    for (let j = 0; j < 5; j++)
      frond.ball(
        ['#65883a', '#96a849', '#547338'][i % 3],
        .21 + j * .31,
        .12 + j * .133 - j * j * .054 + .095 * (i % 3),
        0,
        .364,
        .049,
        .185 - j * .016,
      ).rotation.z = .52 - j * .29
  }
}

function water(k: Kit, s: Sample, lake: boolean) {
  const curve = new T.Shape()
  curve.moveTo(-4, 0)
  curve.bezierCurveTo(-4, 1.97, -2.45, 1.7, 0, 1.67)
  curve.bezierCurveTo(2.65, 1.64, 4, 1.57, 4, 0)
  curve.bezierCurveTo(4, -2.5, lake ? 1.6 : 2.8, -1.12, 0, -1.59)
  curve.bezierCurveTo(-2.52, -2.01, -4, -1.68, -4, 0)
  const points = curve.getPoints(14)
  const waves = s('water', .5, .85, .19, 1.21)
  waves.map!.wrapS = waves.map!.wrapT = T.RepeatWrapping
  waves.emissive.set('#034f62')
  waves.metalness = .13
  const geo = new T.ShapeGeometry(curve, 14)
  k.part(geo, waves, 0, .032, 0).rotation.x = -half
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i]
    const edge = k.at((a.x + b.x) / 2, 0, -(a.y + b.y) / 2, Math.atan2(b.y - a.y, b.x - a.x))
    edge.box(lake ? '#67b7bf' : '#235489', 0, .081, 0, a.distanceTo(b) + .012, .129, .059)
    edge.box('#f6e8cf', 0, .158, 0, a.distanceTo(b) + .027, .046, .119)
  }
}

// A thin screen frame stays open above the pool in the cutaway. The trusses
// and the farther shoreline appear when looking out at eye level.
export function poolside(l: Level, s: Sample, lake: boolean) {
  const k = l.base,
    shell = l.high
  k.box(lake ? '#e3cfae' : '#ded9d3', 0, -.056, -8.55, 14, .128, 7.1)
  water(k.at(lake ? .8 : 0, 0, -9.56), s, lake)
  for (const x of [-6.82, 6.82]) {
    for (let i = 0; i < 4; i++) k.box(white, x, 1.2, -5.07 - i * 2.26, .052, 2.4, .055)
    k.box(white, x, 2.4, -8.46, .06, .066, 6.86)
  }
  for (let i = 0; i <= 7; i++) {
    const x = -6.82 + (i * 13.64) / 7
    k.box(white, x, 1.2, -11.85, .054, 2.4, .058)
    shell.beam(white, [x, 2.4, -11.85], [x, 3.34, -10.37], .039)
    shell.beam(white, [x, 3.34, -10.37], [x, 3.34, -6.2], .038)
    shell.beam(white, [x, 3.34, -6.2], [x, 2.67, -5], .038)
  }
  for (const y of [.763, 2.4]) k.box(white, 0, y, -11.85, 13.7, .059, .057)
  for (const z of [-10.37, -8.25, -6.2]) shell.box(white, 0, 3.34, z, 13.69, .059, .056)
  for (const x of [-6.65, 6.65]) k.box('#78954c', x, -.051, -8.6, .59, .188, 7.03)
  if (lake) {
    shell.box('#80a647', 0, -.24, -8, 58, .08, 12)
    for (const x of [-8.2, 8.2])
      for (let i = 0; i < 12; i++)
        shell.ball('#456f37', x, .4, -4 - i * .71, .951, .761 + (i % 3) * .153, .949)
    for (const x of [-11, -9, 10]) palm(shell.at(x, 0, -13.5), 3.93)
    k.box('#93ae55', 0, -.094, -12.59, 14, .146, 1.05)
    k.box('#529ba9', 0, -.16, -13.63, 14, .185, 1.08)
    shell.box('#7ea34d', 0, -.145, -14, 54, .1, 2.61)
    shell.box('#559bae', 0, -.166, -23, 52, .11, 16)
    for (let i = 0; i < 40; i++) shell.ball('#476742', i - 20, 0, -29, 1.6, .66 + (i % 4) * .19, 1.24)
    for (const x of [-5.9, 6.2]) palm(k.at(x, 0, -12.54), 3.35)
    for (const x of [-5.63, -4.65, -3.67, -2.69]) lounger(k.at(x, 0, -7.29, Math.PI), false)
    for (let i = 0; i < 11; i++) k.ball('#5c853d', 6.58, .562, -5.77 - i * .565, .45, .692, .576)
    const tab = k.at(.66, 0, -6.43)
    legs(tab, 1.542, .804, .76)
    tab.box(glass, 0, .803, 0, 1.804, .079, .963, .034)
    tab.tube(white, 0, 1.1, 0, .026, 2.2)
    tab.tube('#29b8b3', 0, 2.15, 0, .11, .446, 1.33, 8)
    for (const x of [-.69, 0, .69])
      for (const sign of [-1, 1]) {
        const chair = tab.at(x, 0, sign * .714, sign < 0 ? 0 : Math.PI)
        legs(chair, .38, .36, .45)
        chair.box('#ab9a87', 0, .45, 0, .449, .054, .44)
        chair.ring(ink, 0, .699, -.19, .223, .019)
      }
  } else {
    for (let i = 0; i < 5; i++)
      shell.at(-4.93, 2.32, -6.412, i * 1.257).box(white, .317, 0, 0, .593, .049, .128, .02)
    shell.tube(white, -4.93, 2.51, -6.412, .054, .415)
    shell.ball(lamp, -4.93, 2.21, -6.412, .133, .081, .133)
    for (const x of [-6.96, 6.96]) k.box('#efe9dd', x, .763, -8.65, .1, 1.525, 7.2)
    k.box('#f0e9de', 0, .763, -12, 14, 1.525, .115)
    for (let i = 0; i < 17; i++) k.box(white, i * .85 - 6.8, .765, -11.91, .05, 1.55, .055)
    for (const x of [-5.3, -1.83, 2.65, 5.2]) {
      k.tube('#263f8a', x, .244, -11.56, .216, .482, .152)
      plant(k.at(x, .32, -11.56), .67)
    }
    palm(k.at(5.91, 0, -11.38), 2.66)
    lounger(k.at(3.75, 0, -6.474, -.15), true)
    shell.box('#71afcb', 0, 1.54, -5.091, 14, 3.08, .064)
    shell.box('#71afcb', 0, 3.94, -5.086, 6.37, 1.739, .073)
    shell.box(white, 0, 4.83, -5.2, 6.555, .142, .322)
    shell.box(white, 0, 3.08, -5.196, 14.06, .142, .322)
    shell.box(white, -3.04, 1.17, -5.172, 1.06, 2.316, .088)
    shell.box('#466a7e', -3.04, 1.19, -5.229, .88, 2.07, .036)
    for (let i = 0; i < 6; i++) shell.box(white, -3.04, .329 + i * .35, -5.259, .89, .021, .022)
    for (const x of [-5.88, -4.63, -1.56, .045, 1.54, 4.7]) {
      const width = x === 4.7 ? 2.45 : 1.01
      shell.box(white, x, 1.42, -5.14, width + .13, 1.676, .05)
      shell.box('#68818c', x, 1.42, -5.18, width, 1.52, .047)
      for (let i = 0; i < 11; i++) shell.box(white, x, .738 + i * .135, -5.212, width, .027, .022)
      shell.box(white, x, 1.44, -5.224, .04, 1.56, .026)
    }
    const patio = k.at(-4.88, 0, -6.454)
    patio.box('#508928', 0, .053, 0, 4, .072, 2.864)
    patio.box(s('wicker', 3, 1), -.08, .287, -.941, 2.561, .392, .921, .056)
    patio.box(s('wicker', 3, 1), -.08, .68, -1.32, 2.561, .732, .185, .056)
    patio.box('#eee3d8', -.08, .524, -.845, 2.335, .169, .685, .08)
    patio.box('#eee3d8', -.08, .811, -1.23, 2.319, .513, .244, .098)
    for (const x of [-.91, .79]) patio.box('#28337b', x, .849, -1.041, .435, .452, .165, .076)
    patio.box(glass, 0, .572, .019, .861, .036, .663)
    patio.box('#604435', 0, .336, .019, .828, .43, .631, .028)
    plant(patio.at(1.596, .102, .856), .95)
    for (const x of [-6.8, -3.02, -2.6, 1.8]) k.box(white, x, 1.344, -7.8, .104, 2.688, .104)
    for (let i = 0; i < 11; i++) k.box(white, -2.7 + i * .451, 2.636, -6.42, .084, .107, 2.958)
    for (const z of [-7.72, -5.3]) k.box(white, -.4, 2.55, z, 4.55, .123, .106)
    shell.box('#b4dbed', -4.88, 2.719, -6.42, 4.15, .114, 2.968)
    for (let i = 0; i < 9; i++) shell.ball(lamp, -6.68 + i * .44, 2.49, -7.6, .044)
    legs(k.at(-.39, 0, -6.46), 1.74, .72, .72, oak)
    k.box('#925131', -.39, .753, -6.46, 2.05, .066, .81)
    for (const z of [-7.07, -5.792]) k.box('#874e32', -.39, .43, z, 2.03, .145, .273)
  }
}
