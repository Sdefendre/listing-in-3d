import { MeshLambertMaterial, RepeatWrapping } from 'three'
import { randomSeries, texture } from './kit'

const random = randomSeries()
function finish(draw: (c: CanvasRenderingContext2D) => void, repeat = 1, size = 512) {
  const map = texture(draw, size)
  map.wrapS = map.wrapT = RepeatWrapping
  map.repeat.set(repeat, repeat)
  return new MeshLambertMaterial({ map })
}

export const floor = finish(
  (c) => {
    c.fillStyle = '#a99781'
    c.fillRect(0, 0, 1024, 1024)
    for (let i = 0; i < 32; i++) {
      const offset = Math.floor(random() * 224)
      for (let j = -1; j < 5; j++) {
        const x = j * 256 + offset,
          y = i * 32
        c.fillStyle = ['#dfd4c4', '#ded1c1', '#ede4d6', '#d5c8b7', '#e6dbc9'][Math.floor(random() * 5)]
        c.fillRect(x, y, 255, 31)
        for (let k = 0; k < 36; k++) {
          c.fillStyle = random() > 0.5 ? '#754b3312' : '#ffffff30'
          c.fillRect(x + random() * 154, y + random() * 30, random() * 98, random() * 1.6)
        }
      }
    }
  },
  1,
  1024,
)

export const medallions = finish((c) => {
  c.fillStyle = '#846952'
  c.fillRect(0, 0, 512, 512)
  for (let x = 0; x <= 4; x++)
    for (let y = 0; y <= 4; y++) {
      c.save()
      c.translate(x * 128, y * 128)
      const golden = (x + y) % 2 === 0
      for (const [r, color] of [
        [60, '#fff1d3'],
        [55, golden ? '#d1882c' : '#f4c775'],
        [40, '#ffefc8'],
        [33, golden ? '#bb7532' : '#6e5442'],
        [18, '#fff4db'],
      ] as const) {
        c.fillStyle = color
        c.beginPath()
        c.arc(0, 0, r, 0, Math.PI * 2)
        c.fill()
      }
      for (let n = 0; n < 20; n++) {
        c.rotate(Math.PI / 10)
        c.fillRect(42, 0, 9, 3)
        c.fillRect(20, 0, 8, 2)
      }
      c.restore()
    }
})
export const stars = finish((c) => {
  c.fillStyle = '#9c999a'
  c.fillRect(0, 0, 512, 512)
  c.fillStyle = '#fff8eb'
  for (let i = 0; i <= 4; i++)
    for (let j = 0; j <= 4; j++) {
      c.save()
      c.translate(i * 128, j * 128)
      for (let n = 0; n < 8; n++) {
        c.rotate(Math.PI / 4)
        c.beginPath()
        c.moveTo(-7, 0)
        c.lineTo(0, 96)
        c.lineTo(7, 0)
        c.fill()
      }
      c.restore()
    }
}, 1)
stars.map!.repeat.set(1, 3)
export const rug = finish((c) => {
  c.fillStyle = '#f5ede2'
  c.fillRect(0, 0, 512, 512)
  c.strokeStyle = '#252731'
  c.lineWidth = 7
  for (let j = 0; j < 4; j++) {
    c.fillStyle = '#242533'
    c.fillRect(0, j * 128, 512, 16)
    c.fillRect(0, j * 128 + 104, 512, 5)
    for (let x = 0; x < 8; x++) {
      c.save()
      c.translate(x * 64 + 32, j * 128 + 59)
      c.rotate(Math.PI / 4)
      c.strokeRect(-21, -21, 42, 42)
      c.fillRect(-8, -8, 16, 16)
      c.restore()
    }
  }
})
export const print = finish((c) => {
  c.fillStyle = '#f7e6ce'
  c.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 34; i++) {
    c.fillStyle = ['#c37745', '#215856', '#252726', '#f3dbac', '#9f4731', '#759488'][i % 6]
    c.fillRect(random() * 420, random() * 440, random() * 200, random() * 110)
  }
  c.strokeStyle = '#fff5df'
  c.lineWidth = 5
  for (let i = 0; i < 10; i++) {
    c.beginPath()
    c.arc(105, 120, 80 + i * 14, 0, Math.PI * 2)
    c.stroke()
  }
})
export const landscape = finish((c) => {
  c.fillStyle = '#d0e3e5'
  c.fillRect(0, 0, 512, 512)
  c.fillStyle = '#fff2d7'
  c.beginPath()
  c.arc(351, 148, 51, 0, 7)
  c.fill()
  for (let i = 0; i < 4; i++) {
    c.fillStyle = ['#97b0b4', '#699193', '#396365', '#273d40'][i]
    c.beginPath()
    for (let x = 0; x <= 512; x += 4)
      c.lineTo(x, 215 + i * 60 + Math.sin(0.012 * x + i * 3) * 64 + random() * 8)
    c.lineTo(512, 512)
    c.lineTo(0, 512)
    c.fill()
  }
})

// A two tone silhouette in the proportions of the print above the cream bed.
export const horses = finish((c) => {
  c.fillStyle = '#eeeae3'
  c.fillRect(0, 0, 512, 512)
  for (const i of [0, 1]) {
    c.save()
    c.translate(i * 512, i * 34)
    c.scale(i ? -1 : 1, 1)
    c.fillStyle = i ? '#9ba0a1' : '#474a4d'
    c.fill(
      new Path2D(
        'M0 512V322Q52 106 154 94L145 35L178 77L199 39L195 109Q228 138 219 205L252 350Q261 417 218 408L143 274L108 256Q78 362 128 512Z',
      ),
    )
    c.fillStyle = '#252727'
    c.beginPath()
    c.arc(188, 178, 8, 0, 7)
    c.fill()
    c.restore()
  }
})
