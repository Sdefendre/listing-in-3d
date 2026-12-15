import type { Icon } from './ui'
import type { ModelBuilder } from './model/scene'

export type Photo = string
export type Items = Partial<Record<Icon, string>>
export type Floor = {
  name: string
  overview: { x: number; z: number; yaw: number; tilt: number; span: number }
  bounds: [left: number, top: number, width: number, depth: number]
}
export type House = {
  photos: Record<string, string>
  groups: Record<string, string[]>
  features: Items
  rules: Items
  places: Place[]
  floors: Floor[]
  load: () => Promise<{ build: ModelBuilder }>
}

export type Place = {
  name: string
  note: string
  photos: string[]
  // X and Z in model space. Yaw and elevation in degrees, then view width.
  view: [number, number, number, number, number]
  // Eye position in the model, heading clockwise from -Z, downward pitch,
  // vertical field of view and the reference image's width / height.
  lens?: [x: number, y: number, z: number, heading: number, pitch: number, fov: number, aspect: number]
  pin: [number, number]
  plan: [number, number, number, number]
  floor?: number
  outside?: boolean
}

// Center the orbit and the marker on the room's plan rectangle by default.
export function stop(
  name: string,
  note: string,
  photos: string[],
  plan: Place['plan'],
  lens: Place['lens'],
  floor = 0,
  outside = false,
): Place {
  const [x, z, w, d] = plan
  const pin: Place['pin'] = [x + w / 2, z + d / 2]
  return {
    name,
    note,
    photos,
    plan,
    pin,
    lens,
    floor,
    outside,
    view: [...pin, -26, 53, Math.max(w, d) * 1.52],
  }
}
