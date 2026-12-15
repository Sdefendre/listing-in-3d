import { Kit, ink, white, steel, oak, half } from './kit'
import { TorusGeometry } from 'three'
import { finish, metal } from './surface'
import { legs } from './fittings'
import type { Sample } from './levels'

export function hockey(k: Kit, s?: Sample) {
  legs(k, 1.685, .767, .68, ink, .086)
  k.box(ink, 0, .68, 0, 2.133, .324, 1.126, .103)
  k.box(s ? s('ice', 2, 2) : '#39505b', 0, .843, 0, 2.007, .025, 1.016, .01)
  k.ring(white, 0, .86, 0, .19, .012).rotation.x = half
  k.box(white, 0, .858, 0, .013, .007, 1)
  for (const sign of [-1, 1]) {
    k.box('#343738', 0, .853, sign * .536, 2.089, .067, .084, .029)
    k.box('#343738', sign * 1.026, .853, 0, .083, .067, 1.096, .028)
    k.box(metal, 0, .871, sign * .536, 1.995, .038, .011)
    k.box(ink, sign * 1.067, .73, 0, .039, .114, .453, .018)
    k.box('#171718', sign * 1.091, .743, 0, .012, .056, .315)
    for (const z of [-.284, .284]) {
      k.ring(white, sign * .597, .857, z, .087, .006).rotation.x = half
      k.tube(metal, sign * .839, .091, z * 1.36, .084, .126)
    }
    const crease = k.part(new TorusGeometry(.234, .009, 6, 32, Math.PI), white, sign * .953, .858, 0)
    crease.rotation.set(half, 0, sign * half)
  }
  k.tube(ink, -.528, .865, -.133, .05, .019)
  for (const x of [-.706, .61]) {
    k.tube('#ce1831', x, .875, .18, .075, .037)
    k.tube('#d22134', x, .916, .18, .03, .074)
  }
}
export function arcade(k: Kit, s: Sample) {
  k.box(ink, 0, .495, 0, .622, .99, .596)
  k.box('#53abc8', 0, 1.266, -.054, .622, .731, .497)
  for (const sign of [-1, 1]) {
    k.box('#52aeca', .314 * sign, 1.282, .189, .022, .611, .173).rotation.x = -.096
    k.box('#ffcf31', .321 * sign, 1.282, .276, .013, .611, .014).rotation.x = -.096
    k.box('#ffdd39', .313 * sign, .48, .306, .013, .868, .014)
    k.box('#484545', sign * .109, .651, .313, .153, .151, .025, .016)
    k.box(ink, sign * .109, .676, .327, .062, .014, .014)
    k.tube(steel, sign * .109, .627, .332, .019, .015).rotation.x = half
  }
  k.box(ink, 0, 1.268, .201, .589, .699, .031)
  k.face(s('cabinet'), 0, 1.532, .224, .577, .172)
  k.face(s('game'), 0, 1.204, .224, .488, .338)
  k.box(ink, 0, .936, .256, .932, .094, .392, .028)
  k.box('#70cbde', 0, .994, .254, .921, .029, .391, .014)
  for (const x of [-.31, .31]) k.box('#ffdc34', x, .912, .306, .014, 1.434, .018)
  for (const [i, f] of ['#dc2828', '#2880bb', '#d1ee23', '#ffcb34'].entries()) {
    const x = i * .229 - .35
    k.tube(ink, x, 1.04, .22, .009, .086)
    k.ball(f, x, 1.088, .22, .029)
    for (const dx of [.04, .084]) k.tube(f, x + dx, 1.014, .302, .019, .024)
  }
}
export function billiards(k: Kit) {
  legs(k, 2, .913, .69, ink, .1)
  k.box('#472f1e', 0, .701, 0, 2.46, .24, 1.34, .052)
  k.box(finish('#117556', 'linen'), 0, .814, 0, 2.34, .026, 1.218)
  for (const sign of [-1, 1]) {
    for (const side of [-1, 1]) k.box(oak, side * .56, .842, sign * .61, 1.014, .061, .115, .024)
    k.box(oak, sign * 1.168, .842, 0, .104, .066, 1.071, .027)
    for (let i = -4; i <= 4; i++) k.ball(white, i * .251, .873, sign * .63, .008)
  }
  for (const x of [-1.13, 0, 1.13]) for (const z of [-.583, .583]) k.tube(ink, x, .83, z, .058, .017)
  for (let i = 0; i < 5; i++)
    for (let j = 0; j <= i; j++)
      k.ball(
        ['#efac32', '#e2d8bc', '#965966', '#1946ae'][(i + j) % 4],
        .285 + i * .058,
        .86,
        (j - i / 2) * .063,
        .031,
      )
  k.ball(white, -.598, .86, 0, .031)
  k.beam(oak, [-1, .849, -.42], [.685, .849, -.281], .016, .006)
}
export function hoops(k: Kit) {
  for (const x of [-.551, .551]) k.beam(ink, [x, 0, .82], [x, 1.946, 0], .047)
  k.box(ink, 0, 1.89, 0, 1.241, .618, .088)
  k.box(white, 0, 1.88, .049, .69, .397, .014)
  k.ring('#f07a27', 0, 1.62, .243, .232, .024).rotation.x = half
  for (let j = 0; j < 12; j++) {
    const strand = k.at(0, 1.62, .243, j * .524)
    for (const sign of [-1, 1]) strand.beam(white, [.224, 0, 0], [.132, -.312, sign * .074], .005)
  }
  k.ring(white, 0, 1.309, .243, .149, .005).rotation.x = half
  k.box('#344355', 0, .663, .619, 1.131, .07, 1.55).rotation.x = .204
  k.ball('#ec772a', 0, .755, 1.018, .161)
}
export function tennis(k: Kit) {
  legs(k, 2.15, 1.022, .734)
  k.box('#486497', 0, .75, 0, 2.741, .056, 1.527)
  for (const z of [-.749, 0, .749]) k.box(white, 0, .781, z, 2.74, .005, .017)
  for (const x of [-1.07, 1.075])
    for (const z of [-.511, .511]) {
      k.tube(ink, x, .052, z, .049, .048).rotation.x = half
      k.beam(ink, [x, .342, z], [x * .498, .732, z], .016)
    }
  for (let i = -30; i <= 30; i++) k.box(ink, 0, .864, i * .027, .004, .166, .003)
  for (let j = 0; j < 6; j++) k.box(ink, 0, .802 + j * .026, 0, .004, .004, 1.62)
  k.box(white, 0, .947, 0, .024, .01, 1.625)
  k.tube('#cf423c', -.923, .801, .39, .092, .023)
  k.box(oak, -1.051, .805, .39, .114, .019, .039)
  k.ball(white, -.76, .801, .426, .021)
}
export function foosball(k: Kit) {
  legs(k, 1.139, .568, .757, ink, .057)
  k.box(ink, 0, .783, 0, 1.431, .26, .85, .026)
  k.box('#359049', 0, .92, 0, 1.346, .017, .785)
  for (const sign of [-1, 1]) {
    k.box(ink, 0, .977, sign * .407, 1.409, .158, .037)
    k.box(metal, 0, 1.054, sign * .411, 1.39, .018, .042)
    k.box(ink, sign * .697, .959, 0, .062, .148, .842, .018)
    for (let i = -2; i <= 2; i++) k.ball(sign > 0 ? white : '#efa432', sign * .694, 1.067, i * .043, .02)
  }
  k.ring(white, 0, .931, 0, .126, .005).rotation.x = half
  k.box(white, 0, .931, 0, .008, .004, .81)
  for (let i = 0; i < 8; i++) {
    const x = i * .167 - .585
    k.tube(steel, x, .996, 0, .013, 1.251).rotation.x = half
    k.tube(ink, x, .996, i % 2 ? .585 : -.585, .025, .166).rotation.x = half
    for (const z of [-.25, 0, .25]) {
      k.box(i % 2 ? '#ffdf39' : white, x, .98, z, .041, .107, .042)
      k.ball('#d7ac7b', x, 1.052, z, .024)
    }
  }
}
