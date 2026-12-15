import type { ModelBuilder } from './scene'
import type * as T from 'three'
import { Occlusion } from './occlusion'
import { ceilingFixtures } from './furniture'
import { plaster, pane, gardenView, finishes } from './patterns'
import { garden } from './garden'
import { structure } from './structure'
import { Kit } from './kit'

export const build: ModelBuilder = (world, redraw) => {
  const occlusion = new Occlusion()
  const house = structure(occlusion),
    yard = garden()
  world.add(...Object.values(house), ...Object.values(yard))
  const interior = new Kit()
  interior.box(plaster, 0.125, 2.64, 0, 9.57, 0.105, 9.75)
  ceilingFixtures(interior)
  const ceiling = interior.bake(occlusion)
  world.add(ceiling)
  const shadow = new Kit()
  shadow.shade(0.19, 0.87, 25, 26, -1.01)
  world.add(shadow.bake())

  finishes.onLoad = redraw
  return {
    lamps: [
      [1.53, 1.08, 4.19],
      [0.37, 1.545, 4],
      [2.36, 0.965, -4.26],
      [1.58, 1.08, 2.03],
      [-3.83, 1.886, -2.1],
      [-0.23, 1.876, -2.31],
      [-3.44, 1.96, 5.5],
    ],
    daytime: [0.07, 2.17, 0.08, 0.12, 1.83, 0.61, 0.04],
    windows: [
      [-4.67, 1.57, 2.85],
      [-4.67, 1.59, -2.39],
      [-2.04, 1.55, -4.85],
      [1.79, 1.63, -4.89],
      [4.98, 1.6, -3.18],
      [2.94, 1.58, 4.9],
      [0.18, 1.77, -4.88],
    ],
    light(index) {
      pane.emissiveIntensity = [2.3, 0.72, 0.025][index]
      gardenView.emissive.setScalar([0.85, 0.4, 0.008][index])
    },
    visibility(pose, place, lens) {
      ceiling.visible = !!lens
      if (lens) {
        for (const group of Object.values(house)) group.visible = true
        house.roof.visible = Boolean(place?.outside || place?.name === 'Backyard')
        yard.foliage.visible = yard.drive.visible = false
        return
      }
      const horizontal = Math.sin((pose.yaw * Math.PI) / 180),
        vertical = Math.cos((pose.yaw * Math.PI) / 180)
      const room = place?.name
      const interior = !!place && !place?.outside
      const masks = new Map<T.Object3D, boolean>([
        [house.roof, false],
        [house.north, vertical > -0.08 || room === 'Backyard'],
        [house.south, vertical < 0.08],
        [house.west, horizontal > -0.08],
        [house.east, horizontal < 0.08],
        [house.divider, interior && (pose.x > 1 ? horizontal > 0 : horizontal < 0)],
        [house.closet, interior && (pose.z > 0 ? vertical > 0 : vertical < 0)],
        [house.tv, room !== 'Laundry' && (pose.z > 0.6 ? vertical > 0 : !interior || vertical < 0)],
        [house.hall, !interior || (pose.x < -0.65 ? horizontal < 0 : horizontal > 0)],
        [
          house.laundry,
          !interior || room === 'Laundry' || (room !== 'Bathroom' && pose.x > 0 && horizontal > 0),
        ],
        [house.bath, room !== 'Laundry' && (!interior || pose.x < 1 || horizontal > 0)],
        [house.cooking, !interior || pose.x < -0.65 || horizontal > 0],
        [yard.foliage, !interior],
        [yard.drive, !interior],
      ])
      for (const [group, visible] of masks) {
        group.visible = visible
      }
    },
  }
}
