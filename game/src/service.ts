import * as T from 'three'
import { Batch, canvas, STONE, LIT } from './art.ts'
import { lift, serviceWalls, serviceFloors, equipment, P2 } from './lower.ts'
import type { Freight } from './freight.ts'

const pi = Math.PI,
  steel = 0x34414a,
  black = 0x131d24,
  grey = 0x8b918e,
  white = 0xe4dfc4,
  yellow = 0xe7a238,
  orange = 0xbd5024,
  rust = 0x983e24,
  teal = 0x227379,
  mint = 0x74ffcf,
  red = 0xff471e,
  ice = 0xbcecff,
  amber = 0xffd189
type Glow = (x: number, y: number, z: number, size: number, color: number, strength: number) => void

// The floor, panels and door hardware are local to their respective decks.
// One atlas covers every stencil, including the controls inside the moving car.
export function buildFreight(world: T.Scene, m: T.ShaderMaterial, glow: Glow) {
  const ctx = canvas(1024, 1152)
  const uv: Record<string, number[]> = {}
  const labels = [
    ['lift', 'FREIGHT   /   01'],
    ['store', 'B1    BLOCK  UTILITIES'],
    ['route', '02    SERVICE TUNNEL'],
    ['car', '01    FREIGHT LIFT'],
    ['exit', 'EXIT   BEHIND   YOU'],
    ['storage', 'B1  /  STORAGE'],
    ['power', 'DANGER    480 V'],
    ['lock', 'INTERLOCK'],
    ['bay', 'B1'],
    ['toP', 'P2    →'],
    ['toB', '←    B1'],
    ['hot', 'CAUTION    •    HOT'],
    ['east', 'P2   /   PARKING'],
    ['west', 'B1   /   UTILITIES'],
    ['main', 'MAIN  SWITCHBOARD'],
    ['alley', 'SERVICE  ALLEY'],
    ['left', '←    P2'],
    ['right', 'B1    →'],
  ]
  labels.forEach(([key, title], i) => {
    const x = (i % 2) * 512,
      y = Math.floor(i / 2) * 128
    const warn = ['hot', 'power', 'lock'].includes(key)
    ctx.fillStyle = warn ? '#e6a236' : i === 8 ? '#ae431b' : i === 9 || i === 12 ? '#105f6f' : '#14262f'
    ctx.fillRect(x, y, 512, 128)
    ctx.strokeStyle = ctx.fillStyle = warn ? '#172024' : '#fff1cc'
    ctx.lineWidth = 3
    ctx.strokeRect(x + 8, y + 8, 496, 112)
    ctx.font = '900 86px Arial,sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(title, x + 256, y + 69, 457)
    uv[key] =
      key === 'bay'
        ? [(x + 173) / 1024, 1 - (y + 126) / 1152, 166 / 1024, 124 / 1152]
        : [(x + 2) / 1024, 1 - (y + 126) / 1152, 508 / 1024, 124 / 1152]
  })
  const signMat = new T.ShaderMaterial({
    vertexShader: m.vertexShader,
    fragmentShader: m.fragmentShader,
    uniforms: { ...m.uniforms, atlas: { value: new T.CanvasTexture(ctx.canvas) } },
  })
  const b = new Batch(),
    signs = new Batch(),
    floor = 0.15 + P2
  const bay = new T.Group()
  world.add(bay)
  function beam(x: number, y: number, z: number, w: number, tint: number, yaw = 0) {
    b.frame(x, y, z, yaw, () => {
      b.b(0, 0.09, 0, w + 0.18, 0.17, 0.39, black)
      for (const s of [-1, 1]) b.b(0, 0, 0.086 * s, w, 0.055, 0.085, tint, LIT)
      for (const s of [-1, 1]) b.b(0.46 * w * s, 0.22, 0, 0.04, 0.34, 0.034, steel)
    })
    glow(x, y - 0.04, z, 1.86, tint, 0.32)
  }
  function border(batch: Batch, x: number, z: number, w: number, height: number) {
    batch.b(x, height / 2, z, w, height, 0.105, yellow)
    for (let i = 0; i < 9; i++)
      batch.b(x, 0.16 + i * (height / 9), z + 0.058, w + 0.025, 0.128, 0.014, black, 0, 0, 0, 0.45)
  }
  function station(x: number, z: number, y: number, face: number, width: number, id: string) {
    const yaw = (face * pi) / 2
    b.frame(x, y, z, yaw, () => {
      for (const s of [-1, 1]) {
        b.b(s * (width / 2 + 0.135), 1.42, 0.04, 0.3, 2.84, 0.26, black)
        border(b, s * (width / 2 + 0.12), 0.19, 0.191, 2.8)
      }
      b.b(0, 2.94, 0.075, width + 0.6, 0.29, 0.36, steel)
      b.b(0, 2.785, 0.198, width, 0.055, 0.11, amber, LIT)
      b.b(0, 3.31, 0.106, width + 0.47, 0.57, 0.24, black)
      b.b(-width / 2 - 0.435, 1.316, 0.145, 0.31, 0.58, 0.218, steel)
      b.b(-width / 2 - 0.435, 1.316, 0.26, 0.242, 0.51, 0.05, black)
      b.b(-width / 2 - 0.435, 1.44, 0.29, 0.186, 0.083, 0.04, amber, LIT)
      b.c(-width / 2 - 0.435, 1.213, 0.32, 0.13, 0.108, 0.13, yellow, 0, pi / 2)
      for (let i = -7; i <= 7; i++) b.b(0.19 * i, 0.012, 0.36, 0.093, 0.018, 0.36, yellow, 0, 0, -0.42)
    })
    signs.label(x + 0.24 * face, y + 3.314, z, width + 0.21, 0.519, uv[id], yaw)
    glow(x + 0.31 * face, y + 2.72, z, 2.5, amber, 0.4)
  }
  // Upper roll-down and lower landing shutter retract independently.
  const shutters = [0, P2].map((y, i) => {
    const f = y + 0.15
    station(lift.front, 16, f, 1, 3.2, i ? 'car' : 'lift')
    const roller = new Batch()
    roller.b(0, -1.39, 0, 0.11, 2.78, 3.22, steel)
    for (let j = 0; j < 17; j++) {
      roller.b(0.024, -0.08 - j * 0.161, 0, 0.105, 0.133, 3.2, j > 11 ? 0x36474b : 0x576165, STONE)
      roller.b(0.073, -0.04 - j * 0.161, 0, 0.027, 0.021, 3.2, grey)
    }
    roller.b(0, -2.724, 0, 0.183, 0.106, 3.26, yellow)
    for (const s of [-1, 1]) roller.b(0.103, -1.38, s * 1.49, 0.076, 2.7, 0.049, black)
    const obj = roller.mesh(m)
    world.add(obj)
    obj.position.set(-27.53, f + 2.79, 16)
    return obj
  })
  // Travelling cage. Fixed guide rails and orange shaft lights are visible
  // through the side slots during the ride.
  const cab = new Batch(),
    cabSigns = new Batch()
  cab.b(-29.41, -0.096, 16, 3.87, 0.192, 3.36, steel)
  cab.b(-29.41, 2.77, 16, 3.87, 0.121, 3.37, steel)
  cab.b(-31.36, 1.37, 16, 0.13, 2.8, 3.36, 0x53655e, STONE)
  for (let i = -7; i <= 7; i++) {
    cab.b(-31.26, 1.37, 16 + i * 0.216, 0.077, 2.71, 0.067, steel)
    cab.b(-29.42, 0.004, 16 + i * 0.189, 3.68, 0.009, 0.048, 0x212b30)
  }
  cab.b(-31.19, 1.66, 16, 0.09, 0.89, 2.72, black)
  cabSigns.label(-31.13, 1.84, 16, 2.48, 0.43, uv.car, pi / 2)
  cabSigns.label(-31.13, 1.471, 16, 1.76, 0.242, uv.exit, pi / 2)
  for (const s of [-1, 1]) {
    const z = 16 + s * 1.62
    cab.b(-29.41, 0.503, z, 3.77, 1.01, 0.122, 0x45575b, STONE)
    cab.b(-29.41, 2.52, z, 3.77, 0.45, 0.122, steel)
    cab.b(-29.41, 1.014, z - s * 0.069, 3.74, 0.081, 0.14, yellow)
    for (let j = 0; j < 24; j++) cab.b(-31.23 + 0.158 * j, 1.62, z, 0.028, 1.47, 0.039, black)
    for (let j = 0; j < 3; j++) cab.b(-31.2 + j * 1.76, 1.36, z, 0.105, 2.73, 0.16, steel)
    cab.b(-29.48, 2.658, 16 + s * 0.71, 2.68, 0.058, 0.14, amber, LIT)
    cab.b(-29.42, 0.012, 16 + s * 1.31, 3.6, 0.017, 0.076, yellow)
    b.b(-29.49, -0.61, z + s * 0.32, 4.12, 8.64, 0.18, black)
    for (let j = 0; j < 10; j++)
      b.b(
        -29.5,
        -4.36 + j * 0.771,
        z + s * 0.208,
        3.65,
        0.061,
        0.082,
        j % 3 === 0 ? amber : grey,
        j % 3 === 0 ? LIT : 0,
      )
    for (const x of [-30.89, -28.09]) b.b(x, -0.61, z + s * 0.19, 0.15, 8.26, 0.15, rust)
  }
  b.b(-31.55, -0.55, 16, 0.22, 8.62, 4.12, black)
  b.b(-27.59, -0.76, 16, 0.16, 1.82, 3.49, steel)
  const cabin = new T.Group()
  cabin.add(cab.mesh(m), cabSigns.mesh(signMat))
  world.add(cabin)
  // B1 and the dogleg under Mercer share one continuous concrete slab.
  for (const q of serviceFloors) {
    b.b(q.x, floor - 0.104, q.z, q.w, 0.208, q.d, 0x676b69, STONE)
    b.b(q.x, -0.218, q.z, q.w, 0.274, q.d, 0x354047, STONE)
  }
  for (const q of serviceWalls) b.b(q.x, floor + 2.1, q.z, q.w, 4.31, q.d, 0x686766, STONE)
  for (const x of [-10, 10]) {
    const z = x === 10 ? -6.5 : 16
    b.b(x, floor + 3.55, z, 0.36, 1.62, 3.27, steel)
    station(x, z, floor, Math.sign(x), 3, 'route')
    signs.label(
      x - 0.21 * Math.sign(x),
      floor + 3.11,
      z,
      2.6,
      0.48,
      x === 10 ? uv.east : uv.west,
      (-Math.sign(x) * pi) / 2,
    )
  }
  // Paired blast gates slide into wall pockets. Status lamps switch only
  // once the last panel has cleared its collision volume.
  const leaves = [-1, 1].map((s) => {
    const batch = new Batch()
    for (const [x, z] of [
      [-10, 16],
      [10, -6.5],
    ]) {
      batch.b(x, 1.39, z + s * 0.748, 0.29, 2.8, 1.51, 0x48565b, STONE)
      for (const face of [-1, 1]) {
        batch.b(x + face * 0.159, 1.895, z + s * 0.76, 0.058, 0.56, 0.91, black)
        for (let k = -3; k <= 3; k++)
          batch.b(x + face * 0.198, 1.89, z + s * 0.76 + k * 0.116, 0.04, 0.56, 0.056, steel)
        batch.b(x + face * 0.17, 1.124, z + s * 0.75, 0.099, 0.11, 1.26, grey)
        batch.b(x + face * 0.174, 1.36, z + s * 0.088, 0.064, 2.72, 0.119, yellow)
        for (let k = 0; k < 8; k++)
          batch.b(x + face * 0.21, 0.23 + k * 0.32, z + s * 0.088, 0.024, 0.133, 0.129, black, 0, 0.35)
      }
    }
    const obj = batch.mesh(m)
    obj.position.y = floor
    bay.add(obj)
    return obj
  })
  const indicators = [red, mint].map((color) => {
    const a = new Batch()
    for (const [x, z] of [
      [-10, 16],
      [10, -6.5],
    ])
      a.b(x + Math.sign(x) * 0.29, floor + 2.96, z, 0.085, 0.084, 2.62, color, LIT)
    const obj = a.mesh(m)
    bay.add(obj)
    return obj
  })
  // Pallet racks, cartons, bus trunks and metal switchgear.
  for (const { x, z, w, d, h, kind } of equipment) {
    b.frame(x, floor, z, 0, () => {
      b.b(0, 0.009, 0, w + 0.13, 0.016, d + 0.114, 0x252b2c, STONE)
      if (kind === 'rack') {
        for (const s of [-1, 1])
          for (const t of [-1, 1]) b.b(s * (w / 2 - 0.055), h / 2, t * (d / 2 - 0.055), 0.118, h, 0.118, teal)
        for (let j = 0; j < 3; j++) {
          const y = 0.18 + j * 1.025
          b.b(0, y, 0, w, 0.134, d, orange)
          const n = Math.floor(w / 1.02)
          for (let k = 0; k < n; k++) {
            const ht = 0.45 + ((k + 3 * j) % 4) * 0.097
            const cx = -w / 2 + ((k + 0.5) * w) / n
            b.b(
              cx,
              y + 0.07 + ht / 2,
              0,
              w / n - 0.109,
              ht,
              d - 0.27,
              (j + k) % 3 ? 0xa07b4e : 0x607568,
              STONE,
            )
            b.b(cx, y + 0.07 + ht / 2, d / 2 - 0.125, 0.113, ht, 0.033, 0xbeae87)
            b.b(cx + 0.227, y + 0.218, d / 2 - 0.122, 0.21, 0.145, 0.036, white)
          }
        }
      } else if (kind === 'switchboard') {
        const n = Math.round(w / 1.2)
        b.b(0, 1.51, 0, w, 3, d, steel)
        for (let k = 0; k < n; k++) {
          const cx = -w / 2 + ((k + 0.5) * w) / n
          b.b(cx, 1.56, -d / 2, w / n - 0.036, 2.91, 0.067, 0x778580, STONE)
          b.b(cx, 2.36, -d / 2 - 0.05, 0.66, 0.358, 0.048, black)
          b.b(cx - 0.14, 2.37, -d / 2 - 0.077, 0.219, 0.175, 0.027, ice, LIT)
          for (let j = 0; j < 3; j++)
            b.b(cx + 0.107 + j * 0.075, 2.31, -d / 2 - 0.084, 0.037, 0.088, 0.029, j === 2 ? red : mint, LIT)
          b.b(cx, 1.72, -d / 2 - 0.09, 0.29, 0.374, 0.119, black)
          b.b(cx, 1.8, -d / 2 - 0.16, 0.204, 0.087, 0.067, orange)
          b.b(cx + 0.45, 1.37, -d / 2 - 0.12, 0.041, 0.35, 0.093, black)
          for (let j = 0; j < 5; j++) b.b(cx, 0.42 + j * 0.09, -d / 2 - 0.051, 0.74, 0.041, 0.04, steel)
          b.c(cx, 3.53, 0, 0.17, 1.12, 0.17, grey)
        }
      } else if (kind === 'column') {
        b.b(0, 2.06, 0, w, 4.12, d, 0x787979, STONE)
        b.b(0, 1.65, 0, w + 0.026, 0.96, d + 0.026, orange)
        for (let j = 0; j < 6; j++)
          b.b(0, 0.133 + 0.177 * j, 0, w + 0.04, 0.18, d + 0.04, j % 2 ? yellow : black)
      } else {
        b.b(0, h / 2, 0, w, h, d, 0x996e48, STONE)
        for (const s of [-1, 1]) {
          b.b(s * (w / 2 - 0.081), h / 2, 0, 0.141, h + 0.023, d + 0.041, 0xc49765)
          b.b(0, h / 2, s * (d / 2 - 0.081), w + 0.041, h + 0.023, 0.141, 0xbb905f)
          b.b(s * 0.221 * w, h / 2, 0, 0.05, h + 0.048, d + 0.056, steel)
          b.line(
            [-0.37 * w, 0.13, s * (d / 2 + 0.026)],
            [0.37 * w, h - 0.13, s * (d / 2 + 0.026)],
            0.082,
            0xb78b59,
            0,
            true,
          )
        }
      }
    })
    if (kind === 'switchboard') {
      signs.label(x, floor + 3.48, z - 0.74, 3.87, 0.49, uv.main, pi)
      for (const s of [-1, 1])
        signs.label(
          x + s * w * (0.5 - 1.5 / Math.round(w / 1.2)),
          floor + 1.25,
          z - 0.71,
          0.76,
          0.262,
          uv.power,
          pi,
        )
    }
    if (kind === 'rack') signs.label(x, floor + 3.19, z + 0.73, 3.15, 0.43, uv.storage)
    if (kind === 'column')
      for (const s of [-1, 1]) {
        signs.label(x + s * 0.409, floor + 1.65, z, 0.71, 0.67, uv.bay, (s * pi) / 2)
        signs.label(x, floor + 1.65, z + s * 0.409, 0.71, 0.67, uv.bay, s < 0 ? pi : 0)
      }
  }
  for (const x of [-23, -15])
    for (const z of [11.4, 16, 20.6]) beam(x, floor + 3.57, z, 2.79, x < -20 ? amber : ice, pi / 2)
  for (const x of [-26.4, -21.75, -15.75, -11.31]) b.b(x, floor + 3.94, 16, 0.31, 0.349, 13.94, steel)
  for (const s of [-1, 1]) {
    b.b(-18.75, floor + 0.007, 16 + s * 1.33, 17.48, 0.012, 0.074, yellow)
    for (let i = 0; i < 3; i++)
      b.c(
        -18.75,
        floor + 3.61,
        16 + s * (1.74 + i * 0.34),
        0.194,
        17.47,
        0.194,
        i === 0 ? rust : grey,
        0,
        0,
        0,
        pi / 2,
      )
    for (let j = 0; j < 2; j++)
      b.b(-18.75 + s * 8.716, floor + 1.41, 11.8 + j * 8.4, 0.078, 0.77, 4.69, orange)
  }
  signs.label(-10.094, floor + 1.462, 11.75, 3.42, 0.664, uv.store, -pi / 2)
  signs.label(-27.399, floor + 1.462, 11.75, 3.06, 0.664, uv.alley, pi / 2)
  // All stripe and pipe runs stop at the mouths of the two bends.
  function run(x: number, z: number, len: number, yaw: number) {
    b.frame(x, floor, z, yaw, () => {
      b.b(0, 0.006, 0, len, 0.011, 0.443, steel)
      for (let j = 0; j < Math.floor(len * 4); j++)
        b.b(-len / 2 + 0.126 + j * 0.25, 0.014, 0, 0.053, 0.008, 0.39, black)
      for (const s of [-1, 1]) {
        b.b(0, 0.009, s * 1.183, len, 0.015, 0.064, yellow)
        b.b(0, 0.904, s * 1.477, len, 0.25, 0.057, teal)
        b.b(0, 1.09, s * 1.475, len, 0.059, 0.064, white)
        b.c(0, 2.48, s * 1.355, 0.17, len, 0.17, s < 0 ? rust : grey, 0, 0, 0, pi / 2)
        b.c(0, 2.83, s * 1.382, 0.107, len, 0.107, grey, 0, 0, 0, pi / 2)
      }
      const count = Math.ceil(len / 4.45)
      for (let i = 0; i < count; i++) {
        const xx = -len / 2 + ((i + 0.5) * len) / count
        for (const s of [-1, 1]) {
          b.b(xx, 1.76, s * 1.432, 0.14, 3.52, 0.139, steel)
          b.c(xx, 2.48, s * 1.355, 0.233, 0.12, 0.233, black, 0, 0, 0, pi / 2)
          b.b(xx, 0.33, s * 1.34, 0.24, 0.081, 0.063, amber, LIT)
        }
        b.b(xx, 3.42, 0, 0.31, 0.21, 3, steel)
        b.b(xx, 3.26, 0, 0.116, 0.083, 1.914, ice, LIT)
      }
    })
  }
  run(-7.25, 16, 5.5, 0)
  run(-3, 4.75, 19.5, pi / 2)
  run(4.25, -6.5, 11.5, 0)
  for (const [x, z] of [
    [-3, 16],
    [-3, -6.5],
  ])
    beam(x, floor + 3.31, z, 1.98, amber)
  signs.label(-1.536, floor + 1.72, 16, 2.13, 0.822, uv.left, -pi / 2)
  signs.label(-3, floor + 1.72, -7.963, 2.13, 0.822, uv.toP)
  signs.label(-4.46, floor + 1.72, -6.5, 2.13, 0.822, uv.toB, pi / 2)
  signs.label(-3, floor + 1.72, 17.46, 2.13, 0.822, uv.right, pi)
  for (const s of [-1, 1]) {
    for (const z of [1, 8.5]) {
      b.b(-3 + s * 1.44, floor + 1.73, z, 0.158, 0.654, 1.49, steel)
      signs.label(
        -3 + s * 1.352,
        floor + 1.73,
        z,
        1.39,
        0.535,
        z === 1 ? (s === 1 ? uv.left : uv.toP) : s === 1 ? uv.right : uv.toB,
        (-s * pi) / 2,
      )
    }
    const x = -3 + s * 1.329
    b.c(x, floor + 2.09, 4.75, 0.101, 0.83, 0.101, rust)
    b.c(x - s * 0.093, floor + 1.74, 4.75, 0.208, 0.28, 0.208, steel, 0, 0, 0, pi / 2)
    b.ring(x - s * 0.231, floor + 1.74, 4.75, 0.47, 0.47, 0.21, red, 0, 0, pi / 2)
    b.b(x - s * 0.231, floor + 1.74, 4.75, 0.062, 0.388, 0.051, red)
  }
  bay.add(b.mesh(m), signs.mesh(signMat))
  return (state: Freight) => {
    cabin.position.y = 0.15 + state.height
    shutters.forEach((shutter, i) => {
      const liftAtLanding = state.height === (i ? P2 : 0)
      const open = liftAtLanding ? state.door : 0
      shutter.visible = open < 1
      shutter.scale.y = Math.max(0.001, 1 - open)
    })
    const f = state.tunnel
    leaves.forEach((leaf, i) => {
      leaf.position.z = (i ? 1 : -1) * 1.64 * f * f * (3 - 2 * f)
      leaf.visible = !state.linked
    })
    indicators[0].visible = !state.linked
    indicators[1].visible = state.linked
  }
}
