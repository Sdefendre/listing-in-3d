import { Kit, ink, white, steel, oak, half } from './kit'
import { legs } from './fittings'
import type { Sample } from './levels'

export function hockey(k: Kit, s?: Sample) {
  legs(k, 1.685, .767, .68, ink, .086)
  k.box(ink, 0, .68, 0, 2.133, .324, 1.126, .103)
  k.box(s ? s('ice', 2, 2) : '#39505b', 0, .843, 0, 2.007, .025, 1.016, .01)
  k.ring(white, 0, .86, 0, .19, .012).rotation.x = half
  k.box(white, 0, .858, 0, .013, .007, 1)
  for (const x of [-.706, .61]) {
    k.tube('#ce1831', x, .875, .18, .075, .037)
    k.tube('#d22134', x, .916, .18, .03, .074)
  }
}
export function arcade(k: Kit, s: Sample) {
  k.box(ink, 0, .495, 0, .622, .99, .596)
  k.box('#53abc8', 0, 1.266, -.054, .622, .731, .497)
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
  k.box('#117556', 0, .814, 0, 2.34, .026, 1.218)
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
  k.box('#344355', 0, .663, .619, 1.131, .07, 1.55).rotation.x = .204
  k.ball('#ec772a', 0, .755, 1.018, .161)
}
export function tennis(k: Kit) {
  legs(k, 2.15, 1.022, .734)
  k.box('#486497', 0, .75, 0, 2.741, .056, 1.527)
  for (const z of [-.749, 0, .749]) k.box(white, 0, .781, z, 2.74, .005, .017)
  k.box('#252e40', 0, .862, 0, .02, .165, 1.621)
  k.box(white, 0, .947, 0, .024, .01, 1.625)
  k.tube('#cf423c', -.923, .801, .39, .092, .023)
  k.box(oak, -1.051, .805, .39, .114, .019, .039)
  k.ball(white, -.76, .801, .426, .021)
}
export function foosball(k: Kit) {
  legs(k, 1.139, .568, .757, ink, .057)
  k.box(ink, 0, .783, 0, 1.431, .26, .85, .026)
  k.box('#359049', 0, .92, 0, 1.346, .017, .785)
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
