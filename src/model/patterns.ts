import * as T from 'three'
import { textured, metal, relief } from './surface'
import { randomSeries, texture } from './kit'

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
  return textured(new T.MeshStandardMaterial({ map, roughness, metalness }),name,u,v)
}

export const floor = finish('boards', 2, 2, .52)
floor.map!.wrapS = floor.map!.wrapT = T.RepeatWrapping
floor.color.setScalar(1.23)
export const medallions = finish('quilt', 1.61, 1.96)
export const ivory = finish('ivory', 1.15, 1.13)
export const weave = finish('weave', 2, 2)
weave.color.setScalar(1.39)
export const cushion = finish('teal', 3, 3)
export const stars = finish('tile', 2.4, 9, .42)
export const rug = finish('rug', 3, 5)
rug.color.setRGB(1.58, 1.27, 1.08)
export const timber = finish('timber', 1.45, 1.94)
timber.color.set('#ad947a')
export const wood = finish('oak')
export const tabletop = wood.clone()
tabletop.color.setRGB(2.85, 3.28, 3.38)
export const darkWood = finish('walnut', 1, 2, .47)
export const horses = finish('horses')
export const print = finish('rings')
export const landscape = finish('trees')
export const seascape = finish('sea')
export const chairPrint = finish('chair')
export const mandala = finish('mandala')

export const appliances = {
  fridge: finish('fridge', 1, 1, .38, .26),
  oven: finish('range', 1, 1, .33, .19),
  microwave: finish('microwave', 1, 1, .29, .24),
}
export const splash = finish('splash', 6, 1.35, .22)
splash.emissive.set('#191615')
export const marble = finish('marble', 2, 1, .36)
export const stainless = metal
export const gardenView = finish('garden')
gardenView.emissiveMap = gardenView.map
export const pane = new T.MeshStandardMaterial({ color: '#dedfcf', emissive: '#c9e8ff' })
export const screen = new T.MeshStandardMaterial({ color: '#161618', metalness: .47, roughness: .116, envMapIntensity: .26 })

export const stone = finish('stone', 1, 1, .38)
stone.color.set('#b0afaf')
export const washerFront = finish('washer', 1, 1, .4)
export const dryerFront = finish('dryer', 1, 1, .4)
export const mirror = new T.MeshStandardMaterial({ color: '#c7c8c1', metalness: .59, roughness: .29 })
export const led = new T.MeshBasicMaterial({ color: '#fffceb' })

export const front = finish('door')
export const welcome = finish('mat')
export const reflection = finish('glass', 1, 1, .32)
export const cedar = finish('slat', 2, 1)
export const wicker = finish('basket', 4, 2)

// Subtle plaster stipple. A small repeating swatch keeps the grain at room
// scale without baking the shadows of any one view into the walls.
const grain = texture((c) => {
  const rng = randomSeries()
  const image = c.createImageData(256, 256)
  for (let i = 0; i < image.data.length; i += 4) {
    const value = 235 + rng() * 17
    image.data.set([value, value, value, 255], i)
  }
  c.putImageData(image, 0, 0)
}, 256)
grain.wrapS = grain.wrapT = T.RepeatWrapping
grain.repeat.set(4, 3)
export const plaster = relief(new T.MeshStandardMaterial({
  color: '#fffdf8', map: grain, roughness: .98,
}),'plaster',7,5,.49)
