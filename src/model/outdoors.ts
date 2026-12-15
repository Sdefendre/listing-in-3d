import * as T from 'three'
import { Kit, randomSeries, texture } from './kit'
import { relief } from './surface'

// Colour flecks sit under the normal map so lawns and aggregate read from
// the cutaway as well as close to the surface.
export function groundCover(color: string, kind: 'stone' | 'grass' | 'wood', u: number, v: number) {
  const rand = randomSeries()
  const map = texture((c) => {
    c.fillStyle = color
    c.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 28000; i++) {
      c.fillStyle =
        kind === 'stone'
          ? rand() > .5
            ? '#fff6df18'
            : '#43291112'
          : rand() > .48
            ? '#fff5cd39'
            : '#22111035'
      const x = rand() * 256,
        y = rand() * 256
      if (kind === 'stone') c.fillRect(x, y, 1.6, 1.8)
      else {
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x + rand() * 8 - 4, y + rand() * 9)
        c.lineTo(x + (kind === 'wood' ? 5 : 1), y)
        c.fill()
      }
    }
  }, 256)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(u, v)
  return relief(
    new T.MeshStandardMaterial({ map, roughness: .87 }),
    kind,
    u,
    v,
    kind === 'stone' ? .17 : .53,
  )
}

export function palm(k: Kit, h: number) {
  const rng = randomSeries()
  const bark = groundCover('#916a49', 'wood', 1, 4)
  k.shade(0, 0, 2, 2, -.016)
  k.beam(bark, [0, -.09, 0], [.18, h, 0], .161, .074)
  for (let i = 0; i < 25; i++) {
    const t = i / 25
    k.tube('#765740', t * .18, h * t, 0, .17 - .086 * t, .047, .158 - .086 * t, 10)
  }
  for (let j = 0; j < 15; j++) {
    const b = k.at(.18, h, 0, j * 2.4)
    const rise = .32 + rng() * .88,
      length = 1.97 - .45 * rise
    const shade = ['#577c31', '#72983c', '#789a49', '#497331'][j % 4]
    const at = (t: number) => [length * t, rise * 2 * t - 1.49 * t * t, 0]
    for (let i = 0; i < 6; i++)
      b.beam(shade, at(i / 6), at((i + 1) / 6), .022 - i * .003, .019 - i * .003)
    // A split blade has two folded sides. Wind bends each leaflet
    // differently. Build the whole crown from a few thousand triangles.
    const triangles: number[] = []
    const n = innerWidth <= 700 ? 16 : 26
    for (let i = 0; i < n; i++)
      for (const side of [-1, 1]) {
        const t = (i + .6) / n
        const [x, y] = at(t)
        const w = (.1 + .33 * Math.sin(t * Math.PI)) * (.87 + .24 * rng())
        const a = [x, y, 0],
          b = [x + 1.72 / n, y + ((rise - 1.49 * t) * 1.92) / n, 0]
        const c = [x + .175, y - .022, w * side * .63],
          d = [x + .235, y - .08 - rng() * .19, w * side]
        for (const face of [
          [a, b, c],
          [b, d, c],
          [a, c, d],
        ])
          triangles.push(...face.flat(), ...face.reverse().flat())
      }
    const leaves = new T.BufferGeometry()
    leaves.setAttribute('position', new T.Float32BufferAttribute(triangles, 3))
    leaves.computeVertexNormals()
    leaves.name = 'drape'
    b.part(leaves, shade, 0, 0, 0)
  }
}

export function skyDome() {
  const sky = new T.Mesh(
    new T.SphereGeometry(31, 32, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { horizon: { value: new T.Color() }, zenith: { value: new T.Color() }, mood: { value: 0 } },
      vertexShader: `varying vec3 ray;
   void main(){ray=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 ray;
   uniform vec3 horizon,zenith;
   uniform float mood;
   float randomCell(vec2 p){
     vec3 h=fract(p.xyx*vec3(.1051,.11369,.13787));
     h+=dot(h,h.yzx+19.19);
     return fract((h.x+h.y)*h.z);
   }
   float noiseAt(vec2 p){
     vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
     return mix(mix(randomCell(i),randomCell(i+vec2(1.,0.)),f.x),
       mix(randomCell(i+vec2(0.,1.)),randomCell(i+1.),f.x),f.y);
   }
   void main(){
     vec3 d=normalize(ray);
     vec2 p=3.*d.xz/max(.13,d.y+.15);
     float cloud=.56*noiseAt(p)+.255*noiseAt(p*2.25)+.13*noiseAt(p*5.)+.055*noiseAt(p*12.);
     float night=step(1.5,mood);
     vec3 sun=normalize(vec3(-.48,mood==0.?.56:.084,-1.));
     float glow=max(0.,dot(d,sun));
     vec3 color=mix(horizon,zenith,smoothstep(-.1,.53,d.y));
     vec3 light=mix(vec3(1.52,1.51,1.55),vec3(1.85,.61,.27),min(1.,mood));
     color=mix(color,mix(light*(cloud+.21),horizon*.45,night),smoothstep(.495,.715,cloud)*smoothstep(-.04,.16,d.y));
     color+=light*(pow(glow,25.)*.44+pow(glow,450.)*1.8+smoothstep(.9994,.9998,glow)*7.)*(1.-night);
     color+=night*step(.998,randomCell(floor(p*72.)))*.67*smoothstep(.14,.45,d.y);
     gl_FragColor=vec4(color,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`,
    }),
  )
  sky.position.z = -8
  return sky
}
