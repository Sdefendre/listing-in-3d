import * as T from 'three'

// Height, normal and microsurface variation are generated once, with a
// periodic derivative at the tile boundaries. None of these maps use sRGB.
type Surface = 'linen' | 'plaster' | 'carpet' | 'wood' | 'steel' | 'stone' | 'grass' | 'ripples'
const cache = new Map<Surface, [T.Texture, T.Texture]>()
const tau = Math.PI * 2
function maps(kind: Surface): [T.Texture, T.Texture] {
  const cached = cache.get(kind)
  if (cached) return cached
  const n = 128,
    count = n * n
  const normal = new Uint8Array(count * 4),
    rough = new Uint8Array(count * 4)
  const height = new Float32Array(count)
  let seed = 5921
  const noise = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - .5
  const { sin, cos } = Math
  const rows = Float32Array.from({ length: n }, noise)
  for (let i = 0; i < count; i++) {
    const x = ((i % n) * tau) / n,
      y = (Math.floor(i / n) * tau) / n,
      r = noise()
    switch (kind) {
      case 'linen':
        height[i] = sin(32 * x) * cos(32 * y) * .34 + r * .17
        break
      case 'carpet':
        height[i] = r * .88 + sin(x * 18 + cos(y * 14)) * .12
        break
      case 'wood':
        height[i] = sin(26 * y + sin(x * 2 + 2 * cos(y))) * .18 + rows[i >> 7] * .29 + r * .09
        break
      case 'steel':
        height[i] = rows[i >> 7] * .33 + r * .043
        break
      case 'grass':
        height[i] = r * .91 + .12 * sin(27 * x + 4 * sin(y * 3))
        break
      case 'ripples':
        height[i] =
          .44 * sin(6 * x + 2 * cos(8 * y)) +
          .23 * cos(13 * y + 3 * sin(5 * x)) +
          .12 * sin(23 * x + 4 * cos(13 * y)) +
          .06 * cos(37 * y + 3 * cos(17 * x)) +
          r * .04
        break
      case 'stone':
        height[i] = .24 * r + .06 * cos(4 * x + 7 * sin(3 * y)) + (r > .451 ? .23 : 0)
        break
      default:
        height[i] = r * .31 + .055 * sin(x * 21) * cos(y * 19)
    }
  }
  const get = (x: number, y: number) => height[((y + n) % n) * n + ((x + n) % n)]
  for (let i = 0; i < count; i++) {
    const x = i % n,
      y = i >> 7
    const dx = get(x - 1, y) - get(x + 1, y),
      dy = get(x, y - 1) - get(x, y + 1)
    const f = 127 / Math.hypot(dx, dy, 1)
    normal.set([128 + dx * f, 128 + dy * f, 128 + f, 255], 4 * i)
    const v = T.MathUtils.clamp(214 + height[i] * 96, 115, 255)
    rough.set([v, v, v, 255], 4 * i)
  }
  function tile(bytes: Uint8Array) {
    const t = new T.DataTexture(bytes, n, n)
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.magFilter = T.LinearFilter
    t.minFilter = T.LinearMipmapLinearFilter
    t.generateMipmaps = true
    t.anisotropy = 4
    t.needsUpdate = true
    return t
  }
  const textures: [T.Texture, T.Texture] = [tile(normal), tile(rough)]
  cache.set(kind, textures)
  return textures
}
export function relief(mat: T.MeshStandardMaterial, kind: Surface, u: number, v: number, strength: number) {
  const [normals, rough] = maps(kind)
  mat.normalMap = normals.clone()
  mat.roughnessMap = rough.clone()
  for (const t of [mat.normalMap, mat.roughnessMap]) t.repeat.set(u, v)
  mat.normalScale.setScalar(strength)
  return mat
}
export function textured(mat: T.MeshStandardMaterial, name: string, u: number, v: number) {
  if (['oak', 'wood', 'timber', 'boards', 'walnut', 'slat'].includes(name))
    relief(mat, 'wood', u * 3, v * 3, .28)
  if (['carpet', 'rug', 'mat'].includes(name)) relief(mat, 'carpet', u * 2, v * 2, .55)
  if (
    [
      'pillow',
      'fabric',
      'quilt',
      'weave',
      'teal',
      'ivory',
      'palm',
      'navy',
      'taupe',
      'basket',
      'leaves',
      'wicker',
      'stripes',
    ].includes(name)
  )
    relief(mat, 'linen', u * 5, v * 5, .39)
  if (['tile', 'marble', 'splash', 'stone', 'stones', 'brick'].includes(name)) {
    relief(mat, 'stone', u * 2, v * 2, .155)
    // The sampled mortar joints also recess under angled light.
    if (name === 'stones' || name === 'brick' || name === 'splash') {
      mat.bumpMap = mat.map
      mat.bumpScale = name === 'stones' ? .023 : .012
      mat.normalMap = null
    }
  }
  if (['range', 'fridge', 'microwave', 'washer', 'dryer'].includes(name)) relief(mat, 'steel', 2, 5, .27)
  return mat
}
const solids = new Map<string, T.MeshStandardMaterial>()
export function finish(color: string, kind: Surface, roughness = .89) {
  const key = color + kind + roughness
  if (!solids.has(key)) {
    const mat = new T.MeshStandardMaterial({ color, roughness, metalness: kind === 'steel' ? .69 : 0 })
    const grain = kind === 'plaster' ? .33 : kind === 'stone' ? .41 : .6
    solids.set(key, relief(mat, kind, kind === 'wood' ? 1 : 5, kind === 'steel' ? 3 : 5, grain))
  }
  return solids.get(key)!
}
export const metal = finish('#d9d8d3', 'steel', .345)
export const quartz = finish('#f7f5ee', 'stone', .34)
export const linen = finish('#fffaf1', 'linen')
