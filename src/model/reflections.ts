import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Kit } from './kit'

// A reflection is drawn only by the active room camera. Reflected cameras
// stay on layer zero, so mirrors cannot bounce back into one another.
export function reflect(
  k: Kit,
  shape: T.BufferGeometry,
  x: number,
  y: number,
  z: number,
  views: string[],
  alpha = 1,
) {
  const resolution = innerWidth <= 700 ? 256 : 640
  const panel = new Reflector(shape, {
    color: 0xb9bab9,
    clipBias: .001,
    textureWidth: resolution,
    textureHeight: resolution,
    multisample: 0,
  })
  panel.layers.set(1)
  panel.position.set(x, y, z)
  panel.userData.views = views
  const material = panel.material as T.ShaderMaterial
  material.transparent = alpha < 1
  material.depthWrite = alpha === 1
  material.uniforms.opacity = { value: alpha }
  material.fragmentShader =
    'uniform float opacity;\n' +
    material.fragmentShader.replace('base.rgb, color ), 1.0', 'base.rgb, color ), opacity')
  const get = panel.getReflectionCamera.bind(panel)
  panel.getReflectionCamera = (camera) => {
    const other = get(camera)
    other.layers.set(0)
    return other
  }
  k.root.add(panel)
  return panel
}
// Coplanar circles share one view and one render target.
export function circles(offset: number, radius: number) {
  return mergeGeometries([-offset, offset].map((x) => new T.CircleGeometry(radius, 56).translate(x, 0, 0)))
}
