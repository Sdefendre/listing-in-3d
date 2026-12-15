import * as T from 'three'
import { Kit, half, lamp, white, glass, type Finish } from './kit'
import { textured, finish } from './surface'
import { Occlusion } from './occlusion'
import type { ModelBuilder } from './scene'

export type Sample = (
  name: string,
  u?: number,
  v?: number,
  rough?: number,
  gain?: number,
) => T.MeshStandardMaterial
type Opening = [center: number, width: number, kind: 'door' | 'window' | 'sliding' | 'open' | 'high']

// The same model supplies the floor cutaway and the perspective cameras.
// A separate batch holds the part above the cut line, including the ceiling.
export class Level {
  base = new Kit()
  high = new Kit()
  roof = new Kit()
  constructor(
    public wallColor: string,
    public pane: T.Material,
  ) {}
  floor(f: Finish, x: number, z: number, w: number, d: number, tiled = false) {
    this.base.box(f, x, -.06, z, w, .12, d)
    if (tiled) {
      for (let i = .6; i < w - .01; i += .6)
        this.base.box('#a69e91', x - w / 2 + i, .001, z, .01, .002, d)
      for (let i = .6; i < d - .01; i += .6)
        this.base.box('#a69e91', x, .001, z - d / 2 + i, w, .002, .01)
    }
  }
  // Local +Z points into the room. Openings run from left to right.
  wall(
    x: number,
    z: number,
    length: number,
    angle = 0,
    openings: Opening[] = [],
    height = 2.76,
    color: Finish = this.wallColor,
  ) {
    if (typeof color === 'string') color = finish(color, 'plaster')
    const k = this.base.at(x, 0, z, angle),
      tall = this.high.at(x, 0, z, angle)
    function panel(mid: number, w: number, lo: number, hi: number) {
      if (w < .001 || hi <= lo) return
      const cut = .83
      if (lo < cut) k.box(color, mid, (lo + Math.min(cut, hi)) / 2, 0, w, Math.min(cut, hi) - lo, .14)
      if (hi > cut) tall.box(color, mid, (hi + Math.max(cut, lo)) / 2, 0, w, hi - Math.max(cut, lo), .14)
      if (!lo) k.box(white, mid, .056, 0, w, .112, .175)
    }
    let end = -length / 2
    for (const [center, w, kind] of openings) {
      const left = center - w / 2
      panel((end + left) / 2, left - end, 0, height)
      end = left + w
      const bottom = kind === 'high' ? 1.46 : kind === 'window' ? .62 : 0
      const top = kind === 'open' ? height : 2.23
      panel(center, w, 0, bottom)
      panel(center, w, top, height)
      if (kind === 'open') continue
      for (const dx of [-1, 1])
        tall.box(white, center + (dx * w) / 2, (bottom + top) / 2, 0, .062, top - bottom, .185)
      tall.box(white, center, top, 0, w + .1, .075, .19)
      if (kind === 'door') {
        tall.box('#f9f7f1', center, top / 2, 0, w, top, .05)
        for (const side of [-1, 1])
          for (const y of [.56, 1.63]) tall.box('#eeeae1', center, y, .032 * side, w - .18, .86, .018)
        continue
      }
      const sill = bottom > .83 ? tall : k
      sill.box(white, center, bottom, 0, w, .05, .21)
      tall.box(white, center, (bottom + top) / 2, 0, .04, top - bottom, .12)
      tall.box(glass, center, (bottom + top) / 2, .031, w, top - bottom, .007)
      if (kind === 'sliding') {
        for (const y of [.057, top - .058]) tall.box(white, center, y, 0, w, .058, .122)
        for (const side of [-1, 1]) tall.box(white, center + side * .033, top / 2, .063, .025, top, .029)
      }
      if (kind !== 'sliding') {
        tall.box(this.pane, center, (bottom + top) / 2, 0, w, top - bottom, .012)
        for (let y = bottom + .07; y < top; y += .074)
          tall.box(white, center, y, .065, w, .028, .052).rotation.x = .52
      }
    }
    panel((end + length / 2) / 2, length / 2 - end, 0, height)
    return tall
  }
  ceiling(x: number, z: number, w: number, d: number, y = 2.76) {
    this.roof.box(finish('#fffbf6', 'plaster'), x, y + .06, z, w, .12, d)
    this.roof.tube(lamp, x, y - .034, z, .128, .05)
  }
}

export function twoFloors(
  slug: string,
  color: string,
  lamps: number[][],
  windows: number[][],
  upper: { lamps: number[][]; windows: number[][] },
  furnish: (main: Level, upper: Level, sample: Sample) => void,
): ModelBuilder {
  return (world, redraw) => {
    const manager = new T.LoadingManager()
    manager.onLoad = redraw
    const loader = new T.TextureLoader(manager)
    const cache = new Map<string, T.MeshStandardMaterial>()
    const sample: Sample = (name, u = 1, v = 1, rough = .78, gain = 1.12) => {
      const key = [name, u, v, rough, gain].join('/')
      const cached = cache.get(key)
      if (cached) return cached
      const map = loader.load('/' + slug + '/materials/' + name + '.webp')
      map.colorSpace = T.SRGBColorSpace
      map.wrapS = map.wrapT = T.MirroredRepeatWrapping
      map.repeat.set(u, v)
      map.anisotropy = 4
      const mat = textured(new T.MeshStandardMaterial({ map, roughness: rough }), name, u, v)
      mat.color.setScalar(gain)
      cache.set(key, mat)
      return mat
    }
    const sky = new T.Mesh(
      new T.SphereGeometry(31, 32, 20),
      new T.ShaderMaterial({
        side: T.BackSide,
        depthWrite: false,
        uniforms: { horizon: { value: new T.Color() }, zenith: { value: new T.Color() } },
        vertexShader: `varying float altitude;
        void main(){ altitude = position.y / 31.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
        fragmentShader: `varying float altitude;
        uniform vec3 horizon, zenith;
        void main(){
          gl_FragColor = vec4(mix(horizon,zenith,smoothstep(-.17,.55,altitude)),1.);
          #include <colorspace_fragment>
        }`,
      }),
    )
    sky.position.z = -8
    world.add(sky)
    const pane = new T.MeshStandardMaterial({ color: '#e0ebea', emissive: '#c9e8ff' })
    const levels = [new Level(color, pane), new Level(color, pane)]
    furnish(levels[0], levels[1], sample)
    const ao = new Occlusion(true)
    const layers = levels.map(({ base, high, roof }, index) => {
      // Bake at separate heights for contact shading. Bring the displayed
      // level to the origin so orbit, lights and pins use floor-local units.
      return [base, high, roof].map((kit, i) => {
        kit.root.position.y = index * 3.9
        const group = kit.bake(i === 2 ? undefined : ao)
        group.position.y = -index * 3.9
        if (i === 2) group.traverse((mesh) => (mesh.castShadow = false))
        world.add(group)
        return group
      })
    })
    return {
      lamps,
      windows,
      upper,
      light(index) {
        sky.material.uniforms.horizon.value.setHex([0xd6efff, 0xffae72, 0x273c59][index])
        sky.material.uniforms.zenith.value.setHex([0x5797dd, 0x716594, 0x06152f][index])
        pane.emissiveIntensity = [2.28, .91, .02][index]
      },
      visibility(_, place, eye, floor) {
        sky.visible = eye
        layers.forEach(([base, walls, ceiling], i) => {
          base.visible = i === floor
          walls.visible = base.visible && eye
          ceiling.visible = walls.visible && !place?.outside
        })
      },
    }
  }
}

export function stairs(k: Kit, length: number) {
  for (let i = 0; i < 15; i++) {
    const y = (15 - i) * .174,
      z = ((i + .5) * length) / 15
    k.box('#cfbba7', 0, y / 2, z, 1.02, y, length / 15)
    for (const side of [-1, 1]) k.box(white, side * .49, y + .36, z, .04, .79, .04)
  }
  for (const x of [-.49, .49]) k.beam(white, [x, 3.43, 0], [x, .8, length], .042)
}

export function room(
  l: Level,
  x: number,
  z: number,
  w: number,
  d: number,
  f: Finish,
  windows: Opening[] = [],
  side = 0,
) {
  l.floor(f, x, z, w, d)
  l.ceiling(x, z, w, d)
  l.wall(x, z - d / 2, w, 0, side ? [] : windows)
  l.wall(x - w / 2, z, d, half, side < 0 ? windows : [])
  l.wall(x + w / 2, z, d, -half, side > 0 ? windows : [])
  l.wall(x, z + d / 2, w, Math.PI, [[w / 2 - .63, .9, 'door']])
}
