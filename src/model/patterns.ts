import * as T from 'three'

// Perspective-rectified surface samples from public/photos. No room-sized
// images, projected backgrounds or additional listing requests.
export const finishes = new T.LoadingManager()
const loader = new T.TextureLoader(finishes)
function finish(name: string, u = 1, v = 1, roughness = .82, metalness = 0) {
  const map = loader.load('/materials/' + name + '.webp')
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  if (u !== 1 || v !== 1) {
    map.wrapS = map.wrapT = T.MirroredRepeatWrapping
    map.repeat.set(u, v)
  }
  return new T.MeshStandardMaterial({ map, roughness, metalness })
}

export const floor = finish('boards', 2, 2, .52)
floor.map!.wrapS = floor.map!.wrapT = T.RepeatWrapping
export const medallions = finish('quilt', 2, 2.8)
export const ivory = finish('ivory', 1.2, 1.3)
export const weave = finish('weave', 2, 2)
export const cushion = finish('teal', 3, 3)
export const stars = finish('tile', 1.6, 6, .42)
export const rug = finish('rug', 3, 5)
export const timber = finish('timber', 1.45, 1.94)
timber.color.set('#ad947a')
export const wood = finish('oak')
export const darkWood = finish('walnut', 1, 2, .47)
export const horses = finish('horses')
export const print = finish('rings')
export const landscape = finish('trees')
export const seascape = finish('sea')
export const chairPrint = finish('chair')
export const mandala = finish('mandala')
