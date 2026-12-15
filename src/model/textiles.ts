import * as T from 'three'
import { Kit, type Finish } from './kit'
import { finish } from './surface'

const low = innerWidth <= 700
export const cloth = (value: Finish) => (typeof value === 'string' ? finish(value, 'linen') : value)

// Two convex faces meet along a compressed, piped edge. The corners
// project beyond the filling and the fabric gathers near the stitched hem.
export function cushion(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  material: Finish,
  tilt = 0,
) {
  const pad = k.at(x, y, z)
  pad.root.rotation.set(-.22, 0, tilt)
  function point(u: number, v: number, sign: number) {
    const filling = Math.max(0, (1 - u * u) * (1 - v * v))
    const seam = .017 * Math.sin(23 * u + v * 6) * Math.cos(16 * v + 3 * u)
    return new T.Vector3(
      u * w * .5 * (.925 + .075 * v * v),
      v * h * .5 * (.92 + .08 * u * u),
      sign *
        (.006 +
          Math.min(.134, h * .34) * Math.pow(filling, .49) +
          seam * Math.sin(Math.PI * Math.pow(filling, .34))),
    )
  }
  const n = low ? 10 : 18
  for (const sign of [1, -1]) {
    const geo = new T.PlaneGeometry(2, 2, n, n)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...point(p.getX(i) * sign, p.getY(i), sign).toArray())
    geo.name = 'drape'
    geo.computeVertexNormals()
    pad.part(geo, cloth(material), 0, 0, 0)
  }
  const edge: T.Vector3[] = []
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 6; i++) {
      const t = i / 3 - 1
      const v = point([t, 1, -t, -1][j], [-1, t, 1, -t][j], 0)
      edge.push(v)
    }
  pad.part(
    new T.TubeGeometry(new T.CatmullRomCurve3(edge, true), low ? 24 : 48, .008, 4, true),
    cloth(material),
    0,
    0,
    0,
  )
  return pad.root
}

// One continuous sheet with extra cloth at the corners and a folded cuff.
// The UVs follow the material over both sides and around the foot.
export function duvet(
  k: Kit,
  width: number,
  material: Finish,
  y = .664,
  end = 2.035,
  drop = .4,
  start = .441,
) {
  const n = low ? 28 : 52
  const sheet = new T.PlaneGeometry(width + 2 * drop, end - start + drop, n, n)
  const p = sheet.attributes.position
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i),
      v = (end + start + drop) / 2 - p.getY(i)
    const side = Math.max(0, Math.abs(u) - width / 2 + .041),
      foot = Math.max(0, v - end + .048)
    const extra = Math.hypot(side, foot)
    const wrap = (q: number) => .092 * Math.tanh(q / .092)
    const ripple =
      .008 * Math.sin(17 * u + 4 * v + Math.cos(6 * u)) +
      .006 * Math.sin(21 * v - 5 * u) +
      .004 * Math.cos(36 * u - 12 * v)
    const gather = 1.9 * extra + .15
    const cuff = .028 * Math.exp(-Math.pow((v - start - .119) / .089, 2))
    const lift = .012 * Math.sin(8 * u + 2 * v) + .006 * Math.cos(13 * v - 4 * u)
    p.setXYZ(
      i,
      u - Math.sign(u) * (side - wrap(side)) + ripple * side * 2,
      y - extra + wrap(extra) + ripple * gather + lift + cuff,
      v - foot + wrap(foot) + ripple * foot * 1.6,
    )
  }
  sheet.name = 'drape'
  sheet.computeVertexNormals()
  k.part(sheet, cloth(material), 0, 0, 0)
}
export function seam(k: Kit, f: Finish, w: number, d: number, y: number) {
  const path: T.Vector3[] = []
  for (const [x, z] of [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ]) {
    path.push(new T.Vector3(x * (w / 2 - .029), y, z * (d / 2 - .029)))
  }
  for (let i = 0; i < 4; i++) k.beam(f, path[i].toArray(), path[(i + 1) % 4].toArray(), .006)
}
