import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { Occlusion } from './occlusion'
import { ceilingFixtures } from './furniture'
import { pane, gardenView, finishes } from './patterns'
import { garden } from './garden'
import { structure } from './structure'
import { Kit, lamp, pool } from './kit'
import { places } from '../house'
import { reduced } from '../ui'

const moods = [
  {
    sky: 0xe7f0ed,
    ambient: 0xf7faff,
    bounce: 0xeeeae3,
    fill: 1.87,
    sun: 0xfff1dc,
    power: 1.89,
    pos: [-6, 10, 7],
    lamps: 0.11,
  },
  {
    sky: 0xf4d2b8,
    ambient: 0xffe2cf,
    bounce: 0xce9897,
    fill: 1.52,
    sun: 0xffae62,
    power: 3.13,
    pos: [-11, 6, -3],
    lamps: 1.28,
  },
  {
    sky: 0x152634,
    ambient: 0x95b8ff,
    bounce: 0x7175b1,
    fill: 0.89,
    sun: 0xa8ceff,
    power: 0.56,
    pos: [6, 10, -5],
    lamps: 2.15,
  },
]
const rad = Math.PI / 180
const clamp = T.MathUtils.clamp
const overview = { x: 0, z: 0.35, yaw: -29, tilt: 54, span: 21.6, zoom: 1, roof: 0, detail: 0 }
type Pose = typeof overview
type Pointer = { x: number; y: number }

export function makeScene(canvas: HTMLCanvasElement, onChange: () => void, onDrag: () => void) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, innerWidth <= 700 ? 1.6 : 1.75))
  const lensCamera = new T.PerspectiveCamera(60, 1, 0.025, 45)
  const stage = canvas.parentElement!
  let lens: (typeof places)[number]['lens']
  let pan = 0, pitch = 0, magnification = 1, arrival = 0, mood = 0
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 140)
  const world = new T.Scene()
  const environment = new RoomEnvironment()
  const generator = new T.PMREMGenerator(renderer)
  world.environment = generator.fromScene(environment, .04, .1, 30, { size: 64 }).texture
  environment.dispose()
  generator.dispose()
  const occlusion = new Occlusion()
  const house = structure(occlusion),
    yard = garden()
  world.add(...Object.values(house), ...Object.values(yard))
  const interior = new Kit()
  interior.box('#f7f5ef', .125, 2.64, 0, 9.57, .105, 9.75)
  ceilingFixtures(interior)
  const ceiling = interior.bake(occlusion)
  world.add(ceiling)
  const shadow = new Kit()
  shadow.shade(0.19, 0.87, 25, 26, -1.01)
  world.add(shadow.bake())

  const sky = new T.HemisphereLight()
  const sun = new T.DirectionalLight()
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(innerWidth <= 700 ? 1024 : 2048)
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 0.1, far: 40 })
  sun.shadow.normalBias = 0.029
  sun.shadow.bias = -0.0003
  sun.shadow.radius = 3
  const lamps = [
    [-2.62, 1.3, 4],
    [0.37, 1.37, 4],
    [2.36, .965, -4.26],
    [1.58, 1.08, 2.03],
    [-3.83, 1.886, -2.1],
    [-.23, 1.876, -2.31],
    [-3.44, 1.96, 5.5],
  ].map(([x, y, z]) => {
    const point = new T.PointLight(0xffad55, 0, 4.9, 1.65)
    point.position.set(x, y, z)
    return point
  })
  // Diffuse bounce at the blinds and the two glazed doors.
  const windows = [
    [-4.67, 1.57, 2.85], [-4.67, 1.59, -2.39], [-2.04, 1.55, -4.85],
    [1.79, 1.63, -4.89], [4.98, 1.6, -3.18], [2.94, 1.58, 4.9],
    [.18, 1.77, -4.88],
  ].map(([x, y, z]) => {
    const light = new T.PointLight(0xf3fbff, 0, 4.7, 1.45)
    light.position.set(x, y, z)
    return light
  })
  world.add(sky, sun, ...lamps, ...windows)

  let dirty = true,
    active = false,
    frame = 0,
    width = 0,
    height = 0
  let pose = { ...overview },
    selected = -1
  let flight: { from: Pose; to: Pose; start: number; duration: number } | undefined
  function redraw(shadows = false) {
    dirty = true
    if (shadows) renderer.shadowMap.needsUpdate = true
    if (active && !frame) frame = requestAnimationFrame(draw)
  }
  finishes.onLoad = () => redraw()
  function light(index: number) {
    mood = index
    const m = moods[index]
    const indoors = lens && !places[selected].outside && places[selected].name !== 'Backyard'
    canvas.style.backgroundColor = stage.parentElement!.style.backgroundColor = '#' + m.sky.toString(16)
    sky.color.setHex(m.ambient)
    sky.groundColor.setHex(m.bounce)
    sky.intensity = indoors ? m.fill * .78 : m.fill
    world.environmentIntensity = [.21, .14, .035][index]
    windows.forEach((p) => {
      p.color.setHex(index === 1 ? 0xffc894 : 0xe5f2ff)
      p.intensity = indoors ? [1.32, .87, .04][index] : 0
    })
    sun.position.fromArray(m.pos)
    sun.color.setHex(m.sun)
    sun.intensity = indoors ? m.power * .47 : m.power
    lamp.emissiveIntensity = m.lamps
    pane.emissiveIntensity = [1.26, .55, .025][index]
    gardenView.emissive.setScalar([.85, .4, .008][index])
    pool.opacity = m.lamps * 0.43
    lamps.forEach((p, i) => {
      p.intensity = indoors && !index ? [.07, 1.5, .08, .12, 1.08, .85, .04][i] : m.lamps * 2.38
    })
    redraw(true)
  }
  function visibility() {
    ceiling.visible = !!lens
    if (lens) {
      for (const group of Object.values(house)) group.visible = true
      house.roof.visible = Boolean(places[selected].outside || places[selected].name === 'Backyard')
      house.roof.position.y = 0
      yard.foliage.visible = yard.drive.visible = false
      return
    }
    const outside = pose.roof > 0.01
    const horizontal = Math.sin(pose.yaw * rad),
      vertical = Math.cos(pose.yaw * rad)
    const room = places[selected]?.name
    const interior = selected >= 0 && !places[selected].outside
    const masks = new Map<T.Object3D, boolean>([
      [house.roof, outside],
      [house.north, outside || vertical > -0.08 || room === 'Backyard'],
      [house.south, outside || vertical < 0.08],
      [house.west, outside || horizontal > -0.08],
      [house.east, outside || horizontal < 0.08],
      [house.divider, outside || (interior && (pose.x > 1 ? horizontal > 0 : horizontal < 0))],
      [house.closet, outside || (interior && (pose.z > 0 ? vertical > 0 : vertical < 0))],
      [house.tv, outside || (room !== 'Laundry' && (pose.z > 0.6 ? vertical > 0 : !interior || vertical < 0))],
      [house.hall, outside || !interior || (pose.x < -0.65 ? horizontal < 0 : horizontal > 0)],
      [house.laundry, !interior || room === 'Laundry' || (room !== 'Bathroom' && pose.x > 0 && horizontal > 0)],
      [house.bath, room !== 'Laundry' && (!interior || pose.x < 1 || horizontal > 0)],
      [house.cooking, !interior || pose.x < -0.65 || horizontal > 0],
      [yard.foliage, !interior],
      [yard.drive, !interior],
    ])
    for (const [group, visible] of masks) {
      if (group.visible !== visible) renderer.shadowMap.needsUpdate = true
      group.visible = visible
    }
    const lift = (1 - pose.roof) * 9
    if (outside && house.roof.position.y !== lift) renderer.shadowMap.needsUpdate = true
    house.roof.position.y = lift
  }

  function align() {
    const narrow = width <= 700 && height > 540
    const compact = height <= 540
    const u = pose.detail
    const panel = narrow ? 0 : compact ? 276 : 364
    const shiftX = (-panel / 2) * u
    const shiftY = narrow ? -133 * u : 0
    const available = Math.min(width - (narrow ? 12 : 0), (height - (compact ? 112 : 148)) * 1.042)
    const room = Math.min(width - panel, (height - (narrow ? 516 : compact ? 112 : 148)) * 1.14)
    const size = pose.span / pose.zoom / Math.max(155, T.MathUtils.lerp(available, room, u))
    const yaw = pose.yaw * rad,
      tilt = pose.tilt * rad
    const target = new T.Vector3(pose.x, 0.34 + u * 0.49, pose.z)
    const v = Math.cos(tilt) * 62
    camera.position.set(v * Math.sin(yaw), 62 * Math.sin(tilt), v * Math.cos(yaw)).add(target)
    camera.lookAt(target)
    camera.left = (-width / 2 - shiftX) * size
    camera.right = (width / 2 - shiftX) * size
    camera.top = (height / 2 + shiftY) * size
    camera.bottom = (-height / 2 + shiftY) * size
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }

  function draw(t: number) {
    frame = 0
    if (!active) return
    if (flight) {
      const p = clamp((t - flight.start) / flight.duration, 0, 1)
      const mix = p * p * (3 - 2 * p)
      for (const key of Object.keys(pose) as (keyof Pose)[])
        pose[key] = T.MathUtils.lerp(flight.from[key], flight.to[key], mix)
      if (p >= 1) flight = undefined
      dirty = true
    }
    if (dirty) {
      visibility()
      if (lens) {
        const [x, y, z, heading, down, fov, aspect] = lens
        const progress = arrival ? clamp((t - arrival) / 520, 0, 1) : 1
        lensCamera.position.set(x, y, z)
        lensCamera.rotation.set(-(down + pitch) * rad, -(heading + pan) * rad, 0, 'YXZ')
        lensCamera.aspect = aspect
        lensCamera.fov = fov
        lensCamera.zoom = magnification * (1 - .09 * (1 - progress) ** 3)
        lensCamera.updateProjectionMatrix()
        renderer.render(world, lensCamera)
        if (progress === 1) arrival = 0
      } else {
        align()
        renderer.render(world, camera)
      }
      onChange()
      dirty = false
    }
    if (flight || arrival) redraw()
  }
  function go(index: number, eyeLevel = false, instant = false) {
    selected = index
    lens = eyeLevel ? places[index]?.lens : undefined
    pan = pitch = 0
    magnification = 1
    arrival = lens && !reduced.matches ? performance.now() : 0
    resize()
    light(mood)
    const dest = { ...overview }
    if (index >= 0) {
      const [x, z, yaw, tilt, span] = places[index].view
      Object.assign(dest, { x, z, yaw, tilt, span, detail: 1, roof: places[index].outside ? 1 : 0 })
    }
    dest.yaw = pose.yaw + T.MathUtils.euclideanModulo(dest.yaw - pose.yaw + 180, 360) - 180
    if (lens || instant || reduced.matches) {
      pose = dest
      flight = undefined
    } else {
      const duration = Math.max(840, Math.abs(dest.yaw - pose.yaw) * 8)
      flight = { from: { ...pose }, to: dest, start: performance.now(), duration }
    }
    redraw(true)
  }
  function resize() {
    width = stage.clientWidth
    height = stage.clientHeight
    if (!width || !height) return
    if (lens) {
      width = Math.round(Math.min(width, height * lens[6]))
      height = Math.round(width / lens[6])
    }
    canvas.style.width = width + 'px'
    canvas.style.height = height + 'px'
    renderer.setSize(width, height, false)
    redraw()
  }
  new ResizeObserver(() => {
    if (active) resize()
  }).observe(stage)
  const scratch = new T.Vector3()
  function project([x, z]: number[]) {
    scratch.set(x, 0.82, z).project(camera)
    return [((1 + scratch.x) * width) / 2, ((1 - scratch.y) * height) / 2]
  }

  const pointers = new Map<number, Pointer>()
  function change() {
    if (flight) {
      pose = { ...flight.to }
      flight = undefined
    }
    arrival = 0
    onDrag()
    redraw()
  }
  function zoom(factor: number) {
    change()
    if (lens) {
      magnification = clamp(magnification * factor, .83, 2.8)
      return
    }
    pose.zoom = clamp(pose.zoom * factor, 0.68, selected < 0 ? 4 : 2.2)
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(-clamp(e.deltaY, -100, 100) * 0.002))
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  canvas.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId)
    if (!prev) return
    const next = { x: e.clientX, y: e.clientY }
    if (pointers.size === 1) {
      change()
      if (lens) {
        const limit = places[selected].outside ? 8 : 180
        pan = clamp(pan + (prev.x - next.x) * .24 / magnification, -limit, limit)
        pitch = clamp(pitch + (prev.y - next.y) * .21 / magnification, -80 - lens[4], 80 - lens[4])
      } else {
        pose.yaw -= (next.x - prev.x) * 0.34
        pose.tilt = clamp(pose.tilt + (next.y - prev.y) * 0.24, 18, 87)
      }
    } else if (pointers.size === 2) {
      const other = Array.from(pointers.values()).find((p) => p !== prev)!
      const dist = (p: Pointer) => Math.max(4, Math.hypot(other.x - p.x, other.y - p.y))
      zoom(dist(next) / dist(prev))
    }
    pointers.set(e.pointerId, next)
  }
  canvas.onlostpointercapture =
    canvas.onpointercancel =
    canvas.onpointerup =
      (e) => {
        pointers.delete(e.pointerId)
      }
  return {
    project,
    light,
    go,
    zoom,
    start() {
      active = true
      resize()
      light(0)
      go(-1, false, true)
    },
    stop() {
      active = false
      cancelAnimationFrame(frame)
      frame = 0
      pointers.clear()
      flight = undefined
    },
  }
}
