import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { metal, finish as grain } from './surface'
import type { Occlusion } from './occlusion'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type Finish = string | T.Material
const plain = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.74 })
export const lamp = new T.MeshLambertMaterial({ color: 0xffefcf, emissive: 0xffc16c })
export const glass = new T.MeshStandardMaterial({
  metalness: 0.32,
  roughness: 0.094,
  envMapIntensity: 1.28,
  color: 0xc9e5e1,
  transparent: true,
  opacity: 0.168,
  depthWrite: false,
  side: T.DoubleSide,
})
export const white = '#fffaf0',
  ink = '#292931',
  steel = '#acb5b8',
  oak = '#b47344',
  walnut = '#75412b'
export const half = Math.PI / 2
export function randomSeries() {
  let seed = 4173
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

export function texture(draw: (ctx: CanvasRenderingContext2D) => void, size = 512) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  draw(canvas.getContext('2d')!)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
const contact = new T.MeshBasicMaterial({
  map: texture((c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#211912c0')
    g.addColorStop(0.55, '#21191266')
    g.addColorStop(1, '#21191200')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }, 128),
  transparent: true,
  depthWrite: false,
})
export const pool = new T.MeshBasicMaterial({
  map: contact.map,
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  color: 0xffae59,
})
pool.map = texture((c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'white')
  g.addColorStop(0.36, '#ffffff80')
  g.addColorStop(1, '#ffffff00')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
}, 128)

// Model each object in its own local frame. Bake transforms and colors once,
// retaining separate batches only for surfaces that can be cut away together.
export class Kit {
  root = new T.Group()
  part(geo: T.BufferGeometry, finish: Finish, x: number, y: number, z: number) {
    if (finish === steel) finish = metal
    if (finish === oak || finish === walnut) finish = grain(finish, 'wood', 0.55)
    const mesh = new T.Mesh(geo, typeof finish === 'string' ? plain : finish)
    mesh.position.set(x, y, z)
    if (typeof finish === 'string') {
      const color = new T.Color(finish)
      const values = new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)
      for (let i = 0; i < values.count; i++) values.setXYZ(i, color.r, color.g, color.b)
      geo.setAttribute('color', values)
    }
    this.root.add(mesh)
    return mesh
  }
  at(x: number, y: number, z: number, angle = 0) {
    const child = new Kit()
    child.root.position.set(x, y, z)
    child.root.rotation.y = angle
    this.root.add(child.root)
    return child
  }
  box(f: Finish, x: number, y: number, z: number, w: number, h: number, d: number, r = 0) {
    return this.part(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), f, x, y, z)
  }
  tube(f: Finish, x: number, y: number, z: number, r: number, h: number, bottom = r, n = 16) {
    return this.part(new T.CylinderGeometry(r, bottom, h, n), f, x, y, z)
  }
  ball(f: Finish, x: number, y: number, z: number, w: number, h = w, d = w, detail = 1) {
    return this.part(new T.IcosahedronGeometry(1, detail).scale(w, h, d), f, x, y, z)
  }
  ring(f: Finish, x: number, y: number, z: number, r: number, width: number) {
    return this.part(new T.TorusGeometry(r, width, 8, 32), f, x, y, z)
  }
  beam(f: Finish, a: number[], b: number[], r: number, end = r) {
    const from = new T.Vector3(...a),
      to = new T.Vector3(...b)
    const mid = from.clone().lerp(to, 0.5)
    const mesh = this.tube(f, mid.x, mid.y, mid.z, end, from.distanceTo(to), r, 8)
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), to.sub(from).normalize())
    return mesh
  }
  face(f: Finish, x: number, y: number, z: number, width: number, height: number) {
    return this.part(new T.PlaneGeometry(width, height), f, x, y, z)
  }
  shade(x: number, z: number, w: number, d = w, y = 0.015, f: Finish = contact) {
    const mesh = this.part(new T.PlaneGeometry(w, d), f, x, y, z)
    mesh.rotation.x = -half
    return mesh
  }
  bake(occlusion?: Occlusion) {
    const panels: Reflector[] = []
    const batches = new Map<T.Material, T.BufferGeometry[]>()
    this.root.updateMatrixWorld()
    this.root.traverse((obj) => {
      if (!(obj instanceof T.Mesh)) return
      if (obj instanceof Reflector) {
        obj.matrixWorld.decompose(obj.position, obj.quaternion, obj.scale)
        panels.push(obj)
        return
      }
      const m = obj.material
      const geo = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry
      if (m === plain) geo.deleteAttribute('uv')
      geo.applyMatrix4(obj.matrixWorld)
      occlusion?.add(geo, m, obj.geometry.name !== 'drape')
      if (!batches.has(m)) batches.set(m, [])
      batches.get(m)!.push(geo)
    })
    const group = new T.Group()
    for (const [material, geos] of batches) {
      const mesh = new T.Mesh(mergeGeometries(geos), material)
      mesh.castShadow = mesh.receiveShadow = !material.transparent
      group.add(mesh)
    }
    for (const panel of panels) group.add(panel)
    this.root.clear()
    return group
  }
}
