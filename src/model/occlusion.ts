import * as T from 'three'

// The shell and furniture are static. Voxelize their bounds once, before
// batching, so soft contact shading survives orbiting and changing the light.
// One byte per 5 cm cell. The mip levels provide wider samples without a
// full-screen depth pass or any extra image downloads.
export class Occlusion {
  private data: Uint8Array
  private volume: T.Data3DTexture
  private materials = new Set<T.Material>()

  // The two-storey models use wider cells and a taller texture to
  // keep independent coverage for each floor in a single sampler.
  private origin: T.Vector3
  private density: T.Vector3
  private rows: number
  constructor(large = false) {
    this.rows = large ? 128 : 64
    this.origin = large ? new T.Vector3(10, 0.3, 13) : new T.Vector3(6.4, 0.3, 7)
    this.density = large ? new T.Vector3(12.8, 16, 12.8) : new T.Vector3(20, 20, 20)
    this.data = new Uint8Array(256 * this.rows * 256)
    this.volume = new T.Data3DTexture(this.data, 256, this.rows, 256)
    const map = this.volume
    map.format = T.RedFormat
    map.magFilter = T.LinearFilter
    map.minFilter = T.LinearMipmapLinearFilter
    map.generateMipmaps = true
    map.needsUpdate = true
  }

  add(geo: T.BufferGeometry, material: T.Material, solid = true) {
    if (material.transparent || material instanceof T.MeshBasicMaterial) return
    if (!this.materials.has(material)) {
      this.materials.add(material)
      const prepare = material.onBeforeCompile.bind(material)
      material.onBeforeCompile = (shader, renderer) => {
        prepare(shader, renderer)
        shader.uniforms.gridScale = { value: this.density.clone().divide(new T.Vector3(256, this.rows, 256)) }
        shader.uniforms.gridOrigin = { value: this.origin }
        shader.uniforms.coverage = { value: this.volume }
        shader.vertexShader =
          'varying vec3 site;\n' +
          shader.vertexShader.replace(
            '#include <worldpos_vertex>',
            '#include <worldpos_vertex>\nsite = transformed;',
          )
        shader.fragmentShader =
          `
          uniform highp sampler3D coverage;
          uniform vec3 gridScale, gridOrigin;
          varying vec3 site;
        ` +
          shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
          vec3 n = inverseTransformDirection(normal, viewMatrix);
          vec3 scale = gridScale;
          vec3 uvw = (site + gridOrigin) * scale;
          float nearAO = textureLod(coverage, uvw + n * scale * .105, 1.5).r;
          float middle = textureLod(coverage, uvw + n * scale * .19, 2.35).r;
          float farAO = textureLod(coverage, uvw + n * scale * .32, 3.25).r;
          outgoingLight *= mix(.76,1.,smoothstep(.0,.9,mod(site.y + .06,3.9)));
          outgoingLight *= clamp(1. - nearAO * .71 - middle * .49 - farAO * .64, .23, 1.);
          #include <opaque_fragment>
        `,
          )
      }
    }
    // A draped sheet fills only part of its bounds. The mattress and
    // upholstery underneath already represent its volume for ambient light.
    if (!solid) return
    geo.computeBoundingBox()
    const bounds = geo.boundingBox!
    const size = bounds.getSize(new T.Vector3())
    if (Math.min(size.x, size.y, size.z) < 0.025) return
    const cell = (point: T.Vector3) =>
      point
        .clone()
        .add(this.origin)
        .multiply(this.density)
        .round()
        .clamp(new T.Vector3(), new T.Vector3(256, this.rows, 256))
    const from = cell(bounds.min),
      to = cell(bounds.max)
    for (let z = from.z; z < to.z; z++)
      for (let y = from.y; y < to.y; y++) {
        const row = (z * this.rows + y) * 256
        this.data.fill(255, row + from.x, row + to.x)
      }
  }
}
