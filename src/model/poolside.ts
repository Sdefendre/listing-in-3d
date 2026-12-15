import * as T from 'three'
import { Kit, half, white, ink, oak, glass, lamp } from './kit'
import { groundCover, palm } from './outdoors'
import { reflect } from './reflections'
import { relief, finish, metal } from './surface'
import { cushion, cloth } from './textiles'
import { legs, plant } from './fittings'
import type { Level, Sample } from './levels'

function lounger(k: Kit, blue: boolean) {
  legs(k, .57, 1.54, .246, blue ? ink : white)
  k.box(blue ? '#5f646e' : '#dbd8ce', 0, .276, .2, .68, .069, 1.342, .027)
  k.box(blue ? '#5f646e' : '#dbd8ce', 0, .543, -.68, .68, .073, .824, .027).rotation.x = .79
  for (const x of [-.305, .305]) {
    k.beam(white, [x, .242, -.423], [x, .83, -.979], .021)
    k.beam(white, [x, .247, -.451], [x, .25, .864], .021)
    k.beam(white, [x, .108, -.739], [x, .457, -.661], .018)
  }
  k.box(white, 0, .345, .47, .591, .059, .31, .025)
}

function water(k: Kit, s: Sample, lake: boolean) {
  const curve = new T.Shape()
  curve.moveTo(-4, 0)
  curve.bezierCurveTo(-4, 1.97, -2.45, 1.7, 0, 1.67)
  curve.bezierCurveTo(2.65, 1.64, 4, 1.57, 4, 0)
  curve.bezierCurveTo(4, -2.5, lake ? 1.6 : 2.8, -1.12, 0, -1.59)
  curve.bezierCurveTo(-2.52, -2.01, -4, -1.68, -4, 0)
  const points = curve.getPoints(14)
  const waves = relief(s('water', .43, .68, .18, 1.04), 'ripples', .47, .61, .29)
  waves.emissive.set('#014454')
  waves.customProgramCacheKey = () => 'pool-bed'
  // Approximate the ray's intersection with a 1.1 m deep floor.
  // Distort a second sample at a different scale to break up repeats.
  waves.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
      vec2 slope=texture2D(normalMap,vNormalMapUv).rg*2.-1.;
      vec3 incident=normalize(site-cameraPosition);
      vec3 bent=refract(incident,normalize(vec3(.14*slope.x,1.,.14*slope.y)),.751);
      vec2 bed=vMapUv+vec2(.43,-.68)*bent.xz*(1.1/max(.45,-bent.y));
      vec3 dye=mix(texture2D(map,bed).rgb,texture2D(map,bed.yx*.63+.19).rgb,.48);
      vec2 p=bed*31.;
      float focus=sin(p.x+2.*sin(p.y*.68))+cos(p.y+1.8*sin(p.x*.72));
      float lines=pow(1.-min(1.,abs(focus)),6.);
      diffuseColor.rgb*=mix(dye,vec3(.002,.28,.51),.51)+lines*vec3(.08,.19,.21);
    `,
    )
  }
  const geo = new T.ShapeGeometry(curve, 14)
  const panel = reflect(k, geo.clone(), 0, .035, 0, ['pool', 'lanai'], lake ? .31 : .21)
  panel.rotation.x = -half
  const shader = panel.material as T.ShaderMaterial
  shader.uniforms.rippleMap = { value: waves.normalMap }
  shader.vertexShader =
    'varying vec2 waterUv;\n' +
    shader.vertexShader.replace('vUv = textureMatrix', 'waterUv=uv; vUv = textureMatrix')
  shader.fragmentShader =
    'varying vec2 waterUv; uniform sampler2D rippleMap;\n' +
    shader.fragmentShader.replace(
      'texture2DProj( tDiffuse, vUv )',
      'texture2D(tDiffuse,vUv.xy/vUv.w+(texture2D(rippleMap,waterUv*vec2(.47,.61)).rg-.5)*vec2(.011,.024))',
    )
  k.part(geo, waves, 0, .032, 0).rotation.x = -half
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i]
    const edge = k.at((a.x + b.x) / 2, 0, -(a.y + b.y) / 2, Math.atan2(b.y - a.y, b.x - a.x))
    edge.box(lake ? '#67b7bf' : '#235489', 0, .081, 0, a.distanceTo(b) + .012, .129, .059)
    edge.box('#f6e8cf', 0, .158, 0, a.distanceTo(b) + .027, .046, .119)
  }
}

// A thin screen frame stays open above the pool in the cutaway. The trusses
// and the farther shoreline appear when looking out at eye level.
export function poolside(l: Level, s: Sample, lake: boolean) {
  const k = l.base,
    shell = l.high
  const paving = groundCover(lake ? '#deccac' : '#c9c5c1', 'stone', 7, 4)
  const lawn = groundCover('#79a543', 'grass', 7, 2)
  for (let i = -3; i <= 3; i++) k.box('#948d82', i * 2, .012, -8.55, .009, .002, 7)
  k.box(paving, 0, -.056, -8.55, 14, .128, 7.1)
  water(k.at(lake ? .8 : 0, 0, -9.56), s, lake)
  for (const x of [-6.82, 6.82]) {
    for (let i = 0; i < 4; i++) k.box(white, x, 1.2, -5.07 - i * 2.26, .052, 2.4, .055)
    k.box(white, x, 2.4, -8.46, .06, .066, 6.86)
  }
  for (let i = 0; i <= 7; i++) {
    const x = -6.82 + (i * 13.64) / 7
    k.box(white, x, 1.2, -11.85, .054, 2.4, .058)
    shell.beam(white, [x, 2.4, -11.85], [x, 3.34, -10.37], .039)
    shell.beam(white, [x, 3.34, -10.37], [x, 3.34, -6.2], .038)
    shell.beam(white, [x, 3.34, -6.2], [x, 2.67, -5], .038)
  }
  for (const side of [-1, 1]) {
    k.box(white, side * 6.82, .763, -8.46, .039, .042, 6.86)
    for (const z of [-11.85, -5.08]) shell.beam(metal, [side * 6.82, .1, z], [side * 4.86, 2.4, z], .009)
    shell.beam(metal, [side * 6.82, 2.4, -11.85], [side * 4.86, 3.34, -10.37], .011)
  }
  for (const y of [.763, 2.4]) k.box(white, 0, y, -11.85, 13.7, .059, .057)
  for (const z of [-10.37, -8.25, -6.2]) shell.box(white, 0, 3.34, z, 13.69, .059, .056)
  for (const x of [-6.65, 6.65]) k.box('#78954c', x, -.051, -8.6, .59, .188, 7.03)
  if (lake) {
    shell.box(lawn, 0, -.24, -8, 58, .08, 12)
    for (const x of [-8.2, 8.2])
      for (let i = 0; i < 12; i++)
        shell.ball('#456f37', x, .4, -4 - i * .71, .951, .761 + (i % 3) * .153, .949)
    for (const x of [-11, -9, 10]) palm(shell.at(x, 0, -13.5), 3.93)
    const lakeWater = relief(
      new T.MeshStandardMaterial({ color: '#4d91a5', roughness: .21, metalness: .36 }),
      'ripples',
      11,
      8,
      .45,
    )
    k.box(lawn, 0, -.094, -12.59, 14, .146, 1.05)
    k.box(lakeWater, 0, -.16, -13.63, 14, .185, 1.08)
    shell.box(lawn, 0, -.145, -14, 54, .1, 2.61)
    shell.box(lakeWater, 0, -.166, -23, 52, .11, 16)
    for (const x of [-13, -11, -6.8, .8, 4.2, 7.8, 9, 14])
      palm(shell.at(x, 0, -27.4), 1.96 + .4 * Math.sin(x))
    for (let i = 0; i < 40; i++) shell.ball('#476742', i - 20, 0, -29, 1.6, .66 + (i % 4) * .19, 1.24)
    for (const x of [-5.9, 6.2]) palm(k.at(x, 0, -12.54), 3.35)
    for (const x of [-5.63, -4.65, -3.67]) lounger(k.at(x, 0, -7.47, Math.PI - .29), false)
    lounger(k.at(-4.64, 0, -9.49, half), false)
    for (let i = 0; i < 11; i++) k.ball('#5c853d', 6.58, .562, -5.77 - i * .565, .45, .692, .576)
    const tab = k.at(.57, 0, -6.54)
    legs(tab, 1.542, .804, .76)
    tab.box(glass, 0, .803, 0, 1.804, .079, .963, .034)
    tab.tube('#655449', 0, 1.19, 0, .026, 2.38)
    for (let i = 0; i < 8; i++) {
      const rib = tab.at(0, 0, 0, (i * Math.PI) / 4)
      rib.beam('#655449', [0, 2.326, 0], [1.32, 1.915, 0], .018)
      rib.beam('#655449', [0, 1.91, 0], [.632, 2.128, 0], .013)
    }
    tab.tube('#29b8b3', 0, 2.15, 0, .11, .446, 1.33, 8)
    for (const x of [-.69, 0, .69])
      for (const sign of [-1, 1]) {
        const chair = tab.at(x, 0, sign * .714, sign < 0 ? 0 : Math.PI)
        const frame = finish('#887867', 'steel', .44)
        legs(chair, .406, .378, .438, '#847064')
        chair.box(cloth('#bdab94'), 0, .45, 0, .461, .067, .452, .032)
        for (const sign of [-1, 1]) {
          chair.beam(frame, [sign * .21, .42, -.19], [sign * .22, .939, -.274], .017)
          chair.beam(frame, [sign * .21, .44, .169], [sign * .21, .634, .169], .013)
          chair.beam(frame, [sign * .21, .634, .18], [sign * .21, .634, -.23], .018)
          for (let j = 0; j < 6; j++)
            chair.beam(
              frame,
              [sign * (j - 3) * .065, .49, -.206],
              [sign * (3 - j) * .065, .931, -.275],
              .008,
            )
        }
        chair.box(frame, 0, .936, -.274, .463, .032, .035)
        chair.box(frame, 0, .508, -.212, .463, .035, .035)
      }
  } else {
    for (let i = 0; i < 5; i++)
      shell.at(-4.93, 2.32, -6.412, i * 1.257).box(white, .317, 0, 0, .593, .049, .128, .02)
    shell.tube(white, -4.93, 2.51, -6.412, .054, .415)
    shell.ball(lamp, -4.93, 2.21, -6.412, .133, .081, .133)
    for (const x of [-6.96, 6.96]) k.box('#efe9dd', x, .763, -8.65, .1, 1.525, 7.2)
    k.box('#f0e9de', 0, .763, -12, 14, 1.525, .115)
    for (let i = 0; i < 17; i++) k.box(white, i * .85 - 6.8, .765, -11.91, .05, 1.55, .055)
    for (const x of [-5.3, -1.83, 2.65, 5.2]) {
      k.tube('#263f8a', x, .244, -11.56, .216, .482, .152)
      plant(k.at(x, .32, -11.56), .67)
    }
    palm(k.at(5.91, 0, -11.38), 2.66)
    lounger(k.at(3.75, 0, -6.474, -.15), true)
    const stucco = finish('#78b9d8', 'plaster')
    shell.box(stucco, -5.562, 1.54, -5.09, 2.876, 3.08, .064)
    shell.box(stucco, .022, 1.54, -5.091, 6.39, 3.08, .064)
    shell.box(stucco, 6.616, 1.54, -5.09, .768, 3.08, .064)
    shell.box(stucco, 4.736, .291, -5.09, 3.07, .581, .064)
    for (const x of [3.32, 6.193]) shell.box(white, x, 1.419, -5.16, .108, 1.729, .082)
    shell.box(stucco, 0, 2.7, -5.091, 14, .748, .064)
    shell.box('#71afcb', 0, 3.94, -5.086, 6.37, 1.739, .073)
    shell.box(white, 0, 4.83, -5.2, 6.555, .142, .322)
    shell.box(white, 0, 3.08, -5.196, 14.06, .142, .322)
    shell.box(white, -3.13, 1.17, -5.172, .106, 2.316, .088)
    shell.box(white, -4.132, 1.17, -5.172, .106, 2.316, .088)
    for (let i = 0; i < 6; i++) shell.box(white, -3.04, .329 + i * .35, -5.259, .89, .021, .022)
    for (const x of [-5.88, -4.63, -1.56, .045, 1.54]) {
      const width = 1.01
      shell.box(white, x, 1.42, -5.14, width + .13, 1.676, .05)
      shell.box('#68818c', x, 1.42, -5.18, width, 1.52, .047)
      for (let i = 0; i < 11; i++) shell.box(white, x, .738 + i * .135, -5.212, width, .027, .022)
      shell.box(white, x, 1.44, -5.224, .04, 1.56, .026)
    }
    const patio = k.at(-4.88, 0, -6.454)
    patio.box(lawn, 0, .053, 0, 4, .072, 2.864)
    patio.box(s('wicker', 3, 1), -.08, .287, -.941, 2.561, .392, .921, .056)
    patio.box(s('wicker', 3, 1), -.08, .68, -1.32, 2.561, .732, .185, .056)
    patio.box('#eee3d8', -.08, .524, -.845, 2.335, .169, .685, .08)
    patio.box('#eee3d8', -.08, .811, -1.23, 2.319, .513, .244, .098)
    for (const x of [-.91, .79]) cushion(patio, x, .849, -1.041, .474, .423, '#28337b', x * .19)
    cushion(patio, -.43, .765, -.98, .589, .274, '#bfa271')
    const siding = finish('#77b6cf', 'plaster')
    const rear = shell.at(-4.88, 0, -6.454)
    patio.box(siding, 2.171, .39, .972, 1.439, .78, .192)
    rear.box(siding, 2.171, 1.72, .972, 1.439, 1.88, .192)
    const sign = rear.at(1.913, 1.68, .861, Math.PI)
    for (let i = 0; i < 5; i++)
      sign.box(i % 2 ? '#5f828a' : oak, 0, -i * .113, 0, .476 - .02 * i, .097, .042, .009)
    for (const side of [-1, 1]) sign.beam(ink, [0, .235, 0], [side * .2, 0, 0], .007)
    const tv = rear.at(-.391, 2.19, 1.134, Math.PI)
    tv.root.rotation.x = .206
    tv.box(ink, 0, 0, 0, .84, .49, .062)
    tv.face(finish('#283339', 'steel', .23), 0, 0, .033, .811, .463)
    for (const x of [-1.89, 1.786]) {
      for (let i = -4; i <= 4; i++) {
        const drape = patio.at(x, 0, -1.257)
        drape.beam(cloth(white), [i * .066, 2.67, 0], [i * .017, .96, .033], .056, .032)
        drape.beam(cloth(white), [i * .017, .96, .033], [i * .049, .09, 0], .026, .055)
      }
      patio.tube('#9ba5a9', x, .96, -1.224, .125, .092)
    }
    patio.box(glass, 0, .572, .019, .861, .036, .663)
    patio.box(s('wicker', 2, 1), 0, .328, .019, .828, .43, .631, .028)
    const top = glass.clone()
    top.opacity = .51
    patio.box(top, 0, .596, .019, .875, .011, .68)
    plant(patio.at(0, .598, .019), .305)
    for (const x of [-.104, .104])
      for (const z of [-.104, .104]) {
        patio.beam(ink, [x, .601, z], [x, .815, z], .006)
        patio.beam(ink, [x, .815, z], [0, .929, 0], .006)
      }
    plant(patio.at(1.582, .102, .584), .95)
    for (const x of [-6.8, -3.02, -2.6, 1.8]) k.box(white, x, 1.344, -7.8, .104, 2.688, .104)
    for (let i = 0; i < 11; i++) k.box(white, -2.7 + i * .451, 2.636, -6.42, .084, .107, 2.958)
    for (const z of [-7.72, -5.3]) k.box(white, -.4, 2.55, z, 4.55, .123, .106)
    shell.box('#b4dbed', -4.88, 2.719, -6.42, 4.15, .114, 2.968)
    for (const z of [-7.59, -5.53]) {
      for (let i = 0; i < 9; i++) {
        const x = -6.68 + i * .441,
          y = 2.657 - .129 * Math.sin(i * .39)
        shell.ball(lamp, x, y - .099, z, .037, .05, .037)
        shell.tube(ink, x, y - .037, z, .021, .075)
        if (i) shell.beam(ink, [x - .441, 2.657 - .129 * Math.sin((i - 1) * .39), z], [x, y, z], .007)
      }
    }
    legs(k.at(-.39, 0, -6.46), 1.74, .72, .72, oak)
    k.box('#925131', -.39, .753, -6.46, 2.05, .066, .81)
    for (const z of [-7.07, -5.792]) {
      const bench = k.at(-.39, 0, z)
      for (const x of [-.81, .81]) bench.box(oak, x, .215, 0, .094, .43, .202)
      for (let j = -1; j <= 1; j++) bench.box(oak, 0, .443, j * .097, 2.03, .064, .088, .012)
      bench.box(oak, 0, .17, 0, 1.67, .052, .072)
    }
    for (let i = 0; i < 72; i++) k.box('#e5ddd1', i * .193 - 6.86, .758, -11.934, .187, 1.493, .03)
  }
}
