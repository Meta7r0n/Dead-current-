import * as T from 'three'
import { Batch, canvas, STONE, LIT, PRINT } from './art.ts'
import {
  bends,
  bendRadius,
  ramp,
  deck,
  P2,
  cases,
  parked,
  posts,
  stalls,
  retaining,
  passage,
} from './lower.ts'
import { saloon } from './cars.ts'
const pi = Math.PI,
  steel = 0x30383e,
  black = 0x151e25,
  silver = 0x9ca7a5,
  yellow = 0xd49d38,
  cream = 0xd7cdb0,
  blue = 0x196878,
  rust = 0x9b451d,
  ice = 0xc9faff,
  warm = 0xffd98b,
  red = 0xff4828
type Glow = (x: number, y: number, z: number, size: number, color: number, strength?: number) => void
function stencil() {
  const ctx = canvas(1024, 1024)
  const uv: Record<string, number[]> = {}
  function print(
    key: string,
    str: string,
    x: number,
    y: number,
    w: number,
    h: number,
    bg: string,
    ink = '#ffedc3',
  ) {
    ctx.fillStyle = bg
    ctx.fillRect(x, y, w, h)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '900 ' + Math.floor(h * 0.77) + 'px Arial, sans-serif'
    ctx.fillStyle = ink
    ctx.fillText(str, x + w * 0.5, y + h * 0.54, w * 0.89)
    uv[key] = [(x + 2) / 1024, 1 - (y + h - 2) / 1024, (w - 4) / 1024, (h - 4) / 1024]
  }
  const teal = '#124557',
    ochre = '#923b1d',
    navy = '#17232c'
  print('down', 'P2   ↓   LOWER PARKING', 0, 0, 1024, 132, navy)
  print('turn', 'P2   →', 0, 132, 512, 138, teal)
  print('up', '←   P1', 512, 132, 512, 138, teal)
  print('door', 'SERVICE   02', 0, 270, 640, 106, navy)
  print('lock', 'LOCKED', 640, 270, 384, 106, '#801c14')
  print('A', 'A', 0, 376, 196, 184, teal)
  print('B', 'B', 196, 376, 196, 184, ochre)
  print('p2', 'P2', 392, 376, 346, 184, navy)
  print('out', 'P1  ↑', 738, 376, 286, 184, teal)
  for (const slot of stalls)
    print(
      'n' + slot.n,
      String(slot.n).padStart(2, '0'),
      ((slot.n - 1) % 5) * 204,
      560 + Math.floor((slot.n - 1) / 5) * 116,
      204,
      116,
      slot.z < ramp.end ? teal : ochre,
    )
  return { map: new T.CanvasTexture(ctx.canvas), uv }
}
export function buildLower(
  world: T.Scene,
  material: T.ShaderMaterial,
  uv: Record<string, number[]>,
  glow: Glow,
) {
  const atlas = stencil()
  const signs = new Batch()
  const b = new Batch()
  const { top, end, half, edge, outside, inside, landing } = ramp
  const turn = (inside + outside) / 2
  const floor = P2 + 0.15
  function label(x: number, y: number, z: number, w: number, h: number, id: string, yaw = 0) {
    signs.label(x, y, z, w, h, atlas.uv[id], yaw)
  }
  function fixture(x: number, y: number, z: number, w: number, tint: number, yaw = 0) {
    b.frame(x, y, z, yaw, () => {
      b.b(0, 0.089, 0, w + 0.23, 0.136, 0.33, steel)
      for (const s of [-1, 1]) b.b(0, 0, 0.087 * s, w, 0.055, 0.056, tint, LIT)
    })
    glow(x, y - 0.052, z, 1.98, tint, 0.29)
  }
  // Raised slats, black guides and hazard paint frame the original P1 shutter.
  b.frame(edge, 0, top, -pi / 2, () => {
    b.b(0, 3.115, 0, 3.46, 0.52, 0.42, black)
    for (let i = 0; i < 4; i++) b.b(0, 2.793 + i * 0.121, 0.164, 2 * half, 0.104, 0.146, silver)
    b.b(0, 2.706, 0.142, 2 * half, 0.056, 0.26, yellow)
    b.b(0, 2.669, 0.189, 2.51, 0.029, 0.09, warm, LIT)
    for (const side of [-1, 1]) {
      b.b(side * (half + 0.083), 1.542, 0.065, 0.195, 2.81, 0.28, steel)
      b.b(side * (half + 0.125), 1.526, 0.211, 0.221, 2.751, 0.091, yellow)
      for (let j = 0; j < 9; j++)
        b.b(side * (half + 0.125), 0.285 + 0.304 * j, 0.267, 0.245, 0.117, 0.024, black, 0, 0, 0, 0.48 * side)
    }
    for (let j = -6; j <= 6; j++) b.b(j * 0.192, 0.153, 0.33, 0.106, 0.014, 0.294, yellow, 0, 0, -0.39)
  })
  label(edge - 0.257, 3.049, top, 2.97, 0.413, 'down', -pi / 2)
  glow(edge - 0.243, 2.54, top, 2.4, warm, 0.46)
  // Slabs and edge stripes use the same two slopes and flat turns as movement.
  // Height above floor, lateral offset, thickness, depth and paint.
  const trim = [
    [0.003, 1.148, 0.012, 0.074, yellow],
    [0.091, 1.3, 0.185, 0.146, steel],
    [0.88, 1.354, 0.28, 0.065, blue],
    [1.065, 1.34, 0.045, 0.082, cream],
    [1.199, 1.289, 0.053, 0.074, silver],
    [2.776, 1.232, 0.071, 0.082, rust],
  ]
  function run(x: number, z: number, len: number, from: number, to: number, yaw: number) {
    const incline = Math.atan2(to - from, len),
      span = Math.hypot(to - from, len)
    b.frame(x, 0.15 + from, z, yaw, () => {
      const plane = (h: number, dz: number, w: number, d: number, c: number, k = 0) => {
        b.b(len / 2, (to - from) / 2 + h, dz, span, w, d, c, k, 0, 0, incline)
      }
      plane(-0.091, 0, 0.171, 2 * half, 0x6d7071, STONE)
      plane(3.281, 0, 0.208, 2 * half, 0x393f45, STONE)
      for (const s of [-1, 1]) {
        for (const [height, offset, h, d, color] of trim) plane(height, s * offset, h, d, color)
        for (let i = 0; i < 5; i++) {
          const t = (i + 0.5) / 5
          b.b(t * len, t * (to - from) + 0.37, s * 1.335, 0.158, 0.066, 0.09, warm, LIT)
        }
      }
      for (let i = 0; i < Math.floor(span * 2); i++) {
        const t = (i + 0.5) / Math.floor(span * 2)
        b.b(t * len, t * (to - from) + 0.002, 0, 0.038, 0.013, 2.06, 0x434d51, STONE, 0, 0, incline)
      }
    })
  }
  run(edge, top, inside - edge, 0, landing, 0)
  run(turn, top + half, end - top - 2 * half, landing, P2, -pi / 2)
  for (const wall of [...retaining, ...passage]) {
    const { x, z, w, d, h, bottom } = wall
    b.b(x, (bottom + h) / 2 + 0.15, z, w, h - bottom, d, 0x585d61, STONE)
  }
  b.b(turn, landing + 0.055, top, 2 * half, 0.19, 2 * half, 0x666a69, STONE)
  b.b(turn, landing + 3.427, top, 2 * half, 0.2, 2 * half, steel)
  b.b((outside + deck.east) / 2, floor - 0.098, end, outside - deck.east, 0.196, 2 * half, 0x686666, STONE)
  b.b((outside + deck.east) / 2, floor + 3.392, end, outside - deck.east, 0.204, 2 * half, steel)
  // Close the gap between the descending ceiling and the deck soffit.
  b.b(27.03, floor + 3.826, end, 0.19, 1.074, 2 * half, 0x4c565c, STONE)
  // The lower run ends at the tangent, before the landing. In particular its
  // north stripe must never extend across the foot of the descending flight.
  const length = inside - deck.east,
    mid = (inside + deck.east) / 2
  for (const s of [-1, 1]) {
    for (const [height, offset, h, d, color] of trim)
      b.b(mid, floor + height, end + s * offset, length, h, d, color)
  }
  // Bend a subdivided panel into the wall. The surface faces inward, so
  // lettering stays upright and reads left to right on both landings.
  for (const { z, sign, y } of bends) {
    const base = y + 0.15
    const center = pi / 2 - (sign * pi) / 4
    function strip(
      radius: number,
      height: number,
      h: number,
      paint: number,
      kind = 0,
      theta = center,
      span = pi / 2,
      id?: string,
    ) {
      const geo = new T.PlaneGeometry(1, h, Math.ceil(span * 16))
      const { position, normal, uv } = geo.attributes
      for (let i = 0; i < position.count; i++) {
        const a = theta + (0.5 - uv.getX(i)) * span
        const x = Math.sin(a),
          dz = Math.cos(a)
        position.setXYZ(i, radius * x, position.getY(i), radius * dz)
        normal.setXYZ(i, -x, 0, -dz)
      }
      const batch = id ? signs : b
      batch.shape(geo, inside, base + height, z, 1, 1, 1, paint, kind, 0, 0, 0, id ? atlas.uv[id] : undefined)
      geo.dispose()
    }
    strip(bendRadius, 1.65, 3.46, 0x585d61, STONE)
    for (const [height, offset, h, d, color] of trim) {
      const radius = half + offset - d / 2
      if (height > 0.02) strip(radius, height, h, color)
      if (height < 0.2) {
        const path = new T.RingGeometry(radius, radius + d, 28, 1, sign < 0 ? 0 : -pi / 2, pi / 2)
        b.shape(path, inside, base + height + h / 2, z, 1, 1, 1, color, 0, -pi / 2)
        path.dispose()
      }
    }
    // Two signs face the respective approaches, leaving a gap at the apex.
    for (const dir of [-1, 1]) {
      const a = center + dir * 0.387
      strip(bendRadius - 0.026, 1.72, 0.84, steel, 0, a, 0.702)
      strip(bendRadius - 0.043, 1.72, 0.75, 0xffffff, PRINT, a, 0.67, dir === -1 ? 'turn' : 'up')
    }
    for (let i = 0; i < 4; i++) {
      const angle = center + (i - 1.5) * 0.396
      strip(bendRadius - 0.039, 0.37, 0.073, warm, LIT, angle, 0.063)
    }
    // A rounded bumper caps the inside corner where the two handrails meet.
    b.c(inside, base + 1.57, z, 0.31, 3.22, 0.31, steel)
    for (const dy of [0.29, 0.55, 0.81, 1.07]) b.c(inside, base + dy, z, 0.32, 0.11, 0.32, yellow)
  }
  fixture(30.02, 2.02, top, 1.69, warm, pi / 2)
  fixture(turn, landing + 3.141, top, 1.83, ice)
  fixture(turn, -0.19, -11.37, 1.67, warm)
  fixture(turn, floor + 3.17, end, 1.63, warm)
  fixture(28.84, floor + 3.15, end, 1.77, ice, pi / 2)
  // Painted concrete, drainage channels and water-stained expansion joints.
  b.b(18.45, floor - 0.1, end, 16.9, 0.2, 34, 0x65686a, STONE)
  b.b(18.45, -0.049, end, 16.93, 0.114, 34, 0x41464c, STONE)
  for (const z of [-22, -19.3, -16.6, -13.9, -11.2, -8.5, -4.5, -1.8, 0.9, 3.6, 6.3, 9]) {
    for (const x of [12.84, 24.06]) b.b(x, floor + 0.006, z, 5.17, 0.011, 0.077, cream)
    b.b(18.45, floor + 0.004, z, 5.99, 0.008, 0.023, 0x34373a)
  }
  for (const slot of stalls) {
    const s = slot.side ? 1 : -1,
      wall = s > 0 ? 26.883 : 10.017
    const tint = slot.z < end ? blue : rust
    b.b(wall, floor + 1.381, slot.z, 0.052, 0.903, 2.707, tint)
    b.b(wall, floor + 1.925, slot.z, 0.062, 0.073, 2.71, cream)
    b.b(slot.x + 1.899 * s, floor + 0.068, slot.z, 0.185, 0.14, 1.58, 0x444b4d, STONE)
    for (const a of [-1, 1])
      b.b(slot.x + 1.899 * s, floor + 0.144, slot.z + 0.48 * a, 0.191, 0.021, 0.251, yellow)
    label(wall - 0.038 * s, floor + 1.386, slot.z, 1.23, 0.687, 'n' + slot.n, (-s * pi) / 2)
  }
  for (const s of [-1, 1]) {
    const z = end + s * 16.966,
      tint = s < 0 ? blue : rust
    b.b(18.45, floor + 1.38, z, 16.85, 0.92, 0.092, tint)
    b.b(18.45, floor + 1.93, z, 16.85, 0.071, 0.094, cream)
    label(18.45, floor + 2.27, z - s * 0.068, 3.07, 1.62, 'p2', s < 0 ? 0 : pi)
    for (const x of [12.68, 24.22]) {
      b.b(x, floor + 2.39, z - 0.087 * s, 3.38, 1.211, 0.123, steel)
      for (let i = 0; i < 8; i++) b.b(x, floor + 1.92 + 0.135 * i, z - 0.163 * s, 3.21, 0.055, 0.112, black)
    }
    for (let j = 0; j < 6; j++) {
      const zz = end + s * (3.28 + j * 2.19)
      b.b(18.45, floor + 0.01, zz, 0.09, 0.012, 0.94, yellow)
    }
    for (const x of [16.67, 20.28]) {
      const dir = x < 18 ? -1 : 1
      b.b(x, floor + 0.012, end + s * 6, 0.153, 0.013, 1.51, cream)
      for (const a of [-1, 1])
        b.b(
          x + a * 0.218,
          floor + 0.013,
          end + s * 6 + dir * 0.569,
          0.135,
          0.015,
          0.714,
          cream,
          0,
          a * dir * 0.752,
        )
    }
  }
  for (let i = 0; i < 6; i++) {
    const z = -20.665 + i * 5.67
    for (const x of [14, 18.45, 22.9]) {
      fixture(x, floor + 3.62, z, 2.24, x === 18.45 || z < end ? ice : warm, pi / 2)
    }
  }
  for (const x of [11.32, 16.63, 20.27, 25.58]) {
    for (const d of [-0.14, 0.14])
      b.c(x + d, floor + 3.766, end, 0.14, 33.95, 0.14, d < 0 ? rust : steel, 0, pi / 2)
    for (let i = 0; i < 11; i++) b.b(x, floor + 3.671, -22 + i * 3.11, 0.54, 0.06, 0.095, silver)
  }
  for (const z of [-19.3, -11.2, -1.8, 6.3]) {
    b.b(18.45, floor + 4.057, z, 16.93, 0.56, 0.74, 0x575e65, STONE)
    b.b(18.45, floor + 0.011, z, 1.64, 0.018, 0.321, black)
    for (let i = -8; i <= 8; i++) b.b(18.45 + i * 0.091, floor + 0.022, z, 0.033, 0.019, 0.3, steel)
  }
  for (const { x, z, w } of posts) {
    const tint = z < end ? blue : rust
    b.b(x, floor + 2.09, z, w, 4.18, w, 0x93908b, STONE)
    b.b(x, floor + 3.681, z, w + 0.38, 0.26, w + 0.38, 0x777571, STONE)
    b.b(x, floor + 0.585, z, w + 0.023, 1.17, w + 0.023, black)
    b.b(x, floor + 1.68, z, w + 0.02, 1.036, w + 0.02, tint)
    for (let j = 0; j < 4; j++) b.b(x, floor + 0.23 + 0.244 * j, z, w + 0.038, 0.107, w + 0.038, yellow)
    for (const s of [-1, 1]) {
      label(x, floor + 1.71, z + s * 0.375, 0.62, 0.66, z < end ? 'A' : 'B', s > 0 ? 0 : pi)
      label(x + s * 0.373, floor + 1.71, z, 0.608, 0.389, 'p2', (s * pi) / 2)
    }
  }
  for (const car of parked) {
    b.b(car.x, floor + 0.013, car.z, 4.47, 0.019, 2.044, 0x252a2c, STONE)
    b.frame(car.x, floor + 0.013, car.z, car.side ? -pi / 2 : pi / 2, () =>
      saloon(b, car.paint, false, uv.plate),
    )
  }
  for (const { x, z, w, d, h } of cases) {
    b.frame(x, floor, z, 0, () => {
      b.b(0, h / 2, 0, w, h, d, 0x896344, STONE)
      for (const y of [0.103, h - 0.097]) b.b(0, y, 0, w + 0.055, 0.123, d + 0.059, 0xb18553)
      b.b(0.256 * w, h / 2, 0, 0.045, h + 0.04, d + 0.091, steel)
      for (const s of [-1, 1]) {
        b.b(s * (w * 0.5 - 0.113), h * 0.5, 0, 0.121, h + 0.025, d + 0.053, 0xad8155)
        b.b(0, h * 0.5, s * (d * 0.5 - 0.115), w + 0.059, h + 0.023, 0.121, 0xb1865c)
        b.line(
          [-0.38 * w, 0.15, s * (d / 2 + 0.024)],
          [0.38 * w, h - 0.15, s * (d / 2 + 0.024)],
          0.074,
          0xb88c5a,
          0,
          true,
        )
        b.line(
          [s * (w / 2 + 0.024), 0.15, -0.38 * d],
          [s * (w / 2 + 0.024), h - 0.15, 0.38 * d],
          0.074,
          0xb88c5a,
          0,
          true,
        )
      }
      b.label(0, h * 0.653, d * 0.5 + 0.058, w * 0.52, 0.212, uv.electric)
    })
  }
  label(26.863, floor + 3.678, end, 2.038, 0.611, 'out', -pi / 2)
  for (const s of [-1, 1]) b.b(26.883, floor + 1.64, end + s * 1.41, 0.099, 3.27, 0.071, ice, LIT)
  world.add(b.mesh(material))
  world.add(
    signs.mesh(
      new T.ShaderMaterial({
        vertexShader: material.vertexShader,
        fragmentShader: material.fragmentShader,
        uniforms: { ...material.uniforms, atlas: { value: atlas.map } },
      }),
    ),
  )
}
