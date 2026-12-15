import * as T from 'three'

// The shell and furniture are static. Voxelize their bounds once, before
// batching, so soft contact shading survives orbiting and changing the light.
// One byte per 5 cm cell. The mip levels provide wider samples without a
// full-screen depth pass or any extra image downloads.
export class Occlusion {
  private data = new Uint8Array(256 * 64 * 256)
  private volume = new T.Data3DTexture(this.data, 256, 64, 256)
  private materials = new Set<T.Material>()

  constructor() {
    const map = this.volume
    map.format = T.RedFormat
    map.magFilter = T.LinearFilter
    map.minFilter = T.LinearMipmapLinearFilter
    map.generateMipmaps = true
    map.needsUpdate = true
  }

  add(geo: T.BufferGeometry, material: T.Material) {
    if (material.transparent || material instanceof T.MeshBasicMaterial) return
    if (!this.materials.has(material)) {
      this.materials.add(material)
      material.onBeforeCompile = (shader) => {
        shader.uniforms.coverage = { value: this.volume }
        shader.vertexShader = 'varying vec3 site;\n' + shader.vertexShader.replace(
          '#include <worldpos_vertex>',
          '#include <worldpos_vertex>\nsite = (modelMatrix * vec4(transformed, 1.)).xyz;',
        )
        shader.fragmentShader = `
          uniform highp sampler3D coverage;
          varying vec3 site;
        ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
          vec3 n = inverseTransformDirection(normal, viewMatrix);
          vec3 scale = vec3(1. / 12.8, 1. / 3.2, 1. / 12.8);
          vec3 uvw = (site + vec3(6.4, .3, 7.)) * scale;
          float nearAO = textureLod(coverage, uvw + n * scale * .105, 1.5).r;
          float farAO = textureLod(coverage, uvw + n * scale * .32, 3.25).r;
          outgoingLight *= max(.3, 1. - nearAO * .78 - farAO * .72);
          #include <opaque_fragment>
        `)
      }
    }
    geo.computeBoundingBox()
    const bounds = geo.boundingBox!
    const size = bounds.getSize(new T.Vector3())
    if (Math.min(size.x, size.y, size.z) < .025) return
    const cell = (point: T.Vector3) => point.clone().add(new T.Vector3(6.4, .3, 7))
      .multiplyScalar(20).round().clamp(new T.Vector3(), new T.Vector3(256, 64, 256))
    const from = cell(bounds.min), to = cell(bounds.max)
    for (let z = from.z; z < to.z; z++)
      for (let y = from.y; y < to.y; y++) {
        const row = (z * 64 + y) * 256
        this.data.fill(255, row + from.x, row + to.x)
      }
  }
}
