import type * as T from 'three'
import { Batch, STONE, LIT } from './art.ts'
import { auto, garageEquipment, liftPosts } from './block.ts'
import { saloon } from './cars.ts'

const pi = Math.PI,
  ink = 0x161b1f,
  steel = 0x323941,
  silver = 0xadb6b2,
  rubber = 0x141518,
  red = 0xbc3024,
  ochre = 0xe7a529,
  blue = 0x225b8e,
  ice = 0xc1edff,
  warm = 0xffda92,
  ivory = 0xcabfa2
type Glow = (x: number, y: number, z: number, size: number, color: number, strength?: number) => void

export function buildAutoShop(
  world: T.Scene,
  material: T.ShaderMaterial,
  uv: Record<string, number[]>,
  glow: Glow,
) {
  const b = new Batch()
  const { x: cx, carZ, parts, bay, rise } = auto
  const floor = 0.15,
    raised = floor + rise
  const [bench, rack, wheels, air] = garageEquipment

  function light(x: number, y: number, z: number, w: number, color: number, yaw = 0) {
    b.frame(x, y, z, yaw, () => {
      b.b(0, 0.065, 0, w + 0.14, 0.09, 0.29, steel)
      for (const dz of [-0.076, 0.076]) b.b(0, 0, dz, w, 0.052, 0.052, color, LIT)
    })
    glow(x, y - 0.06, z, 2.3, color, 0.33)
  }
  function jug(x: number, y: number, z: number, paint: number) {
    b.b(x, y + 0.145, z, 0.195, 0.29, 0.155, paint)
    b.b(x, y + 0.305, z, 0.145, 0.044, 0.116, paint)
    b.b(x + 0.045, y + 0.347, z, 0.074, 0.04, 0.09, ink)
    b.b(x, y + 0.15, z + 0.08, 0.162, 0.113, 0.011, ivory)
    b.b(x, y + 0.164, z + 0.088, 0.157, 0.035, 0.007, blue)
  }
  // The through route stays clear between the raised roll-ups.
  b.b(cx, 0.144, 17.375, 7.78, 0.024, 16.65, 0x737474, STONE)
  b.b(cx, 4.692, 22.12, 8.48, 0.18, 7.66, 0x494f54, STONE)
  b.b(cx, 3.89, bay + 0.04, 7.8, 1.61, 0.26, steel)
  for (const side of [-1, 1]) {
    const left = side < 0,
      z = left ? parts : bay,
      tint = left ? warm : ice
    b.frame(cx, 0, z, left ? 0 : pi, () => {
      for (const s of [-1, 1]) {
        const edge = s * (auto.width * 0.5 + 0.055)
        b.b(edge, 1.69, 0, 0.16, 3.16, 0.32, ink)
        b.b(edge, 1.69, 0.16, 0.119, 3.12, 0.06, silver)
        for (let i = 0; i < 4; i++) b.b(edge, 0.31 + i * 0.22, 0.195, 0.12, 0.1, 0.013, ochre)
      }
      b.b(0, 3.25, 0, 6.28, 0.5, 0.37, ink)
      for (let k = 0; k < 6; k++) b.b(0, 2.87 + k * 0.097, 0.17, 5.94, 0.083, 0.105, 0x636961)
      b.b(0, 2.804, 0.153, 6, 0.065, 0.16, steel)
      b.b(0, 2.777, 0.196, 5.77, 0.027, 0.047, tint, LIT)
      b.b(0, 3.111, 0.24, 1.77, 0.51, 0.09, ink)
      b.label(0, 3.111, 0.289, 1.68, 0.45, left ? uv.parts : uv.bay)
      b.b(0, 0.161, 0, 5.94, 0.01, 0.134, silver)
      for (let i = -10; i <= 10; i++) b.b(i * 0.275, 0.164, -0.21, 0.165, 0.014, 0.127, ochre, 0, 0, -0.37)
    })
    light(cx + side * 2.12, 3.3, 16, 1.72, warm, pi / 2)
    // Painted masonry, skirting and a compressed air line along the shop walls.
    const x = cx + side * 3.86
    for (const [z, d] of [
      [11.28, 4.44],
      [22.09, 7.18],
    ]) {
      b.b(x, 0.7, z, 0.074, 1.1, d, 0x2d424b, STONE)
      b.b(x, 1.37, z, 0.08, 0.147, d, red)
      b.b(x, 1.502, z, 0.081, 0.052, d, ivory)
      b.b(x, 0.225, z, 0.12, 0.15, d, ink)
      b.line([x - side * 0.067, 2.69, z - d / 2], [x - side * 0.067, 2.69, z + d / 2], 0.049, ochre)
    }
    b.b(cx + side * 1.342, 0.163, 21.87, 0.08, 0.012, 6.32, ochre)
    b.b(cx + side * 1.69, 0.163, 24.995, 0.73, 0.012, 0.08, ochre)
    b.b(cx + side * 2.59, 4.48, 22, 0.146, 0.25, 7.31, steel)
    for (const z of [20.06, 24.19]) light(cx + side * 2.59, 4.22, z, 2.43, ice, pi / 2)
  }
  // Old oil marks, patch seams and scuffed paint on the service lane.
  for (const z of [11.38, 13.2, 15.77, 18.04, 21.09, 23.68]) {
    b.b(cx, 0.157, z, 7.65, 0.002, 0.023, 0x464548, STONE)
  }
  for (const dx of [-2.71, 2.71]) b.b(cx + dx, 0.1575, 17.35, 0.021, 0.003, 16.59, 0x484542, STONE)
  for (const [dx, z, w, d] of [
    [0.08, 20.56, 1.05, 0.6],
    [-0.36, 20.62, 0.42, 0.32],
    [0.2, 20.81, 0.32, 0.25],
    [0.56, 20.67, 0.22, 0.19],
    [-0.21, 21.07, 0.21, 0.14],
    [-0.29, 21.25, 0.1, 0.08],
    [-2, 23.07, 0.26, 0.22],
    [2.26, 19.84, 0.36, 0.29],
    [2.36, 19.97, 0.14, 0.2],
  ]) {
    b.c(cx + dx, 0.16, z, w, 0.003, d, 0.2 < w ? 0x3b3832 : 0x474442, STONE, 0, z)
  }
  b.b(cx, 0.161, 19.29, 2.09, 0.009, 0.32, ink)
  for (let j = -13; j <= 13; j++) b.b(cx + 0.075 * j, 0.169, 19.29, 0.03, 0.012, 0.3, steel)
  b.b(cx, 1.08, 25.67, 7.72, 1.83, 0.075, 0x293e49, STONE)
  b.b(cx, 1.99, 25.65, 7.74, 0.18, 0.065, red)
  b.b(cx, 2.146, 25.65, 7.74, 0.046, 0.065, ivory)
  b.label(cx, 1.38, 25.618, 3.24, 0.56, uv.shop, pi)
  b.label(-10.436, 2.084, 23.08, 2.015, 0.6, uv.service, -pi / 2)
  light(cx, 4.195, 19.17, 3.52, ice)
  light(cx, 3.99, 25.14, 2.45, warm)

  // Parts counter against the sealed Night Owl partition.
  b.frame(bench.x, 0, bench.z, 0, () => {
    b.b(0, 0.66, -0.36, 7.69, 1, 0.21, ink)
    b.b(0, 1.164, 0, 7.68, 0.106, 0.932, 0x8f6640, STONE)
    b.b(0, 1.132, 0.455, 7.68, 0.036, 0.041, silver)
    b.b(0, 1.984, -0.392, 7.67, 1.55, 0.12, steel)
    for (const s of [-1, 1]) {
      const x = s * 1.69
      b.b(x, 0.686, 0, 1.723, 0.88, 0.882, 0x621a19)
      for (const dx of [-0.69, 0.69]) {
        b.c(x + dx, 0.24, 0.322, 0.18, 0.104, 0.18, rubber, 0, pi / 2)
        b.b(x + dx, 0.69, 0.45, 0.047, 0.83, 0.04, silver)
      }
      for (let i = 0; i < 6; i++) {
        const y = 0.334 + i * 0.136
        b.b(x, y, 0.425, 1.315, 0.127, 0.069, red)
        b.b(x, y + 0.024, 0.471, 1.16, 0.028, 0.044, silver)
      }
      // Graded series of box wrenches on two dark tool panels.
      b.b(x, 1.96, -0.313, 1.74, 1.28, 0.049, 0x25323b)
      for (let i = 0; i < 8; i++) {
        const xx = x + s * (i * 0.192 - 0.678),
          len = 0.772 - i * 0.055
        b.ring(xx, 2.39, -0.248, 0.115, 0.115, 0.112, silver)
        b.c(xx, 2.41, -0.258, 0.04, 0.113, 0.04, ink, 0, pi / 2)
        b.b(xx, 2.35 - len * 0.5, -0.252, 0.042, len, 0.032, silver)
        for (const dx of [-1, 1])
          b.b(xx + 0.038 * dx, 2.34 - len, -0.252, 0.032, 0.098, 0.042, silver, 0, 0, 0, dx * 0.25)
      }
      const end = s * 3.18
      for (const dx of [-0.593, 0.593]) b.b(end + dx, 1.455, -0.065, 0.064, 2.59, 0.74, steel)
      for (let j = 0; j < 5; j++) {
        const y = 0.231 + 0.497 * j
        b.b(end, y, -0.063, 1.18, 0.062, 0.73, 0x767d7c)
        b.b(end, y, 0.31, 1.16, 0.057, 0.028, ochre)
        if (j < 2) {
          b.b(end, y + 0.211, 0, 1.04, 0.35, 0.644, 0x806346, STONE)
          b.b(end, y + 0.234, 0.325, 0.31, 0.11, 0.015, ivory)
        } else
          for (let k = 0; k < 4; k++)
            jug(end + (k - 1.5) * 0.256, y + 0.034, 0.112, [blue, red, ochre][(j + (k >> 1)) % 3])
      }
      b.b(end, 2.593, 0.234, 1.14, 0.267, 0.074, steel)
      b.label(end, 2.593, 0.276, 0.91, 0.24, uv.oil)
      b.b(s * 0.773, 0.641, 0.13, 0.075, 0.95, 0.53, steel)
    }
    b.label(0, 2.313, -0.32, 1.51, 0.421, uv.service)
    b.b(0, 1.821, -0.209, 1.42, 0.067, 0.202, ink)
    for (let j = 0; j < 9; j++) {
      const xx = -0.552 + j * 0.138
      b.c(xx, 1.93, -0.182, 0.068, 0.19, 0.068, j % 3 === 0 ? ochre : red)
      b.c(xx, 1.65, -0.182, 0.021, 0.335, 0.021, silver)
    }
    // Bench vise, spindle and sliding handle.
    b.c(-0.432, 1.267, 0.244, 0.315, 0.1, 0.315, blue)
    b.b(-0.432, 1.362, 0.244, 0.443, 0.138, 0.181, blue)
    for (const dx of [-0.154, 0.139]) {
      b.b(-0.432 + dx, 1.426, 0.244, 0.104, 0.18, 0.23, blue)
      b.b(-0.432 + dx, 1.521, 0.244, 0.11, 0.038, 0.247, silver)
    }
    b.line([-0.815, 1.378, 0.244], [-0.64, 1.378, 0.244], 0.046, silver)
    b.line([-0.799, 1.243, 0.208], [-0.799, 1.485, 0.28], 0.021, silver)
    for (let i = 0; i < 3; i++) jug(1.76 + i * 0.243, 1.219, 0.115, i === 1 ? ochre : blue)
    b.b(0, 2.796, -0.107, 7.59, 0.116, 0.676, ink)
  })
  for (const sign of [-1, 1]) light(cx + sign * 1.865, 2.694, 9.69, 3.48, warm)
  light(cx, 3.279, 12.15, 3.42, warm)

  // Twin-post lift, locking carriages, telescopic arms and four contact pads.
  b.b(cx, 4.327, carZ, 2 * auto.post + 0.43, 0.238, 0.363, blue)
  b.b(cx, 4.141, carZ, 3.3, 0.05, 0.074, ochre)
  for (const p of liftPosts) {
    const { x, z } = p,
      s = Math.sign(x - cx)
    b.b(x, 0.204, z, p.w, 0.105, p.d, steel)
    b.b(x, 2.261, z, 0.394, 4.082, 0.455, blue)
    b.b(x - s * 0.19, 2.132, z, 0.087, 3.738, 0.261, ink)
    b.c(x - s * 0.233, 2.129, z, 0.085, 3.698, 0.085, silver)
    b.b(x - s * 0.132, raised + 0.312, z, 0.349, 0.79, 0.541, blue)
    b.b(x, 1.06, z - 0.237, 0.235, 1.447, 0.032, ink)
    for (let i = 0; i < 6; i++) b.b(x, 0.479 + 0.22 * i, z - 0.26, 0.241, 0.112, 0.024, ochre, 0, 0, 0, -0.41)
    b.b(x, 3.51, z - 0.237, 0.223, 0.735, 0.035, ivory)
    for (const k of [-1, 1]) {
      b.b(x + s * 0.13, 0.469, z + k * 0.234, 0.107, 0.44, 0.091, blue)
      b.c(x - s * 0.171, raised + 0.108, z + k * 0.182, 0.218, 0.235, 0.218, steel)
      const px = cx + s * 0.769,
        pz = z + k * 0.874
      b.line([x - s * 0.171, raised + 0.094, z + k * 0.182], [px, raised + 0.094, pz], 0.15, ochre, 0, true)
      b.c(px, raised + 0.17, pz, 0.197, 0.16, 0.197, ink)
    }
    b.b(cx + s * 0.69, raised + 0.251, z, 0.21, 0.108, 2.22, steel)
    if (s > 0) {
      b.b(x, 1.585, z - 0.291, 0.278, 0.546, 0.158, 0x999e98)
      for (const k of [-1, 1])
        b.c(
          x,
          1.58 + k * 0.106,
          z - 0.386,
          0.093,
          0.053,
          0.093,
          k > 0 ? 0x7fffa6 : red,
          k > 0 ? LIT : 0,
          pi / 2,
        )
      b.c(x + 0.196, 1.098, z, 0.171, 0.797, 0.171, ink)
      b.line([x + 0.222, 1.396, z], [x + 0.222, 4.337, z], 0.038, rubber)
    }
  }
  b.frame(cx, raised, carZ, pi, () => {
    saloon(b, 0xc1482d, false, uv.plate)
    b.b(0, 0.298, 0, 1.684, 0.122, 4.321, ink)
    for (const z of [-1.471, 1.388]) {
      b.line([-0.98, 0.342, z], [0.98, 0.342, z], 0.144, steel)
      b.b(0, 0.28, z, 0.51, 0.122, 0.39, steel)
    }
    b.line([-0.376, 0.265, 1.52], [-0.376, 0.265, -2.248], 0.079, silver)
    b.c(-0.376, 0.29, -1.698, 0.199, 0.632, 0.199, 0x777876, 0, pi / 2)
    for (let j = -1; j <= 1; j++) b.b(0.192, 0.233, j * 0.48, 0.683, 0.045, 0.107, steel)
  })

  // Stock shelves, tyre stack and compressor live outside the lifting envelope.
  b.frame(rack.x, 0, rack.z, pi / 2, () => {
    for (const x of [-1.86, 0, 1.86])
      for (const z of [-0.276, 0.276]) b.b(x, 1.281, z, 0.07, 2.247, 0.078, blue)
    for (let i = 0; i < 4; i++) {
      const y = 0.267 + i * 0.551
      b.b(0, y, 0, rack.d, 0.088, rack.w, steel)
      b.b(0, y, 0.35, rack.d, 0.062, 0.018, ochre)
      for (let j = 0; j < 4; j++) {
        const x = (j - 1.5) * 0.899
        if (i === 2 || j === 3)
          for (let k = -1; k < 2; k++)
            jug(x + k * 0.252, y + 0.045, 0.193, i === 1 ? red : j % 2 ? blue : ochre)
        else {
          b.b(x, y + 0.253, 0, 0.778, 0.411, 0.626, 0x906f50, STONE)
          b.b(x, y + 0.246, 0.316, 0.091, 0.404, 0.01, 0xb49c76)
          b.b(x - 0.193, y + 0.29, 0.32, 0.212, 0.098, 0.012, ivory)
        }
      }
    }
  })
  for (let i = 0; i < 5; i++) {
    const y = 0.303 + i * 0.281
    b.c(wheels.x, y, wheels.z, wheels.w - 0.027, 0.262, wheels.d - 0.027, rubber)
    for (const dy of [-0.069, 0.069])
      b.c(wheels.x, y + dy, wheels.z, wheels.w - 0.016, 0.048, wheels.d - 0.016, 0x242629)
  }
  b.c(wheels.x, 1.56, wheels.z, 0.66, 0.031, 0.66, steel)
  b.c(wheels.x, 1.58, wheels.z, 0.514, 0.019, 0.514, ink)
  b.frame(air.x, 0, air.z, pi / 2, () => {
    b.c(0, 0.832, 0, 0.685, 1.042, 0.685, red)
    for (const k of [-1, 1]) {
      b.s(0, 0.832 + k * 0.519, 0, 0.68, 0.31, 0.68, red)
      b.c(0, 0.832 + k * 0.375, 0, 0.697, 0.049, 0.697, ink)
      b.b(k * 0.21, 0.244, 0, 0.093, 0.171, 0.46, steel)
    }
    b.b(0, 1.498, 0, 0.701, 0.075, 0.466, steel)
    b.c(0.107, 1.68, 0, 0.281, 0.519, 0.281, ink, 0, 0, 0, pi / 2)
    for (let i = 0; i < 5; i++) b.b(-0.24, 1.56 + i * 0.067, 0, 0.232, 0.042, 0.221, silver)
    b.c(0, 1.392, 0.344, 0.195, 0.082, 0.195, ivory, 0, pi / 2)
    b.b(0.014, 1.408, 0.391, 0.014, 0.085, 0.011, ink, 0, 0, 0, -0.55)
    for (let i = 0; i < 3; i++) b.ring(0.12, 0.893, 0.315 + i * 0.037, 0.539, 0.561, 0.41, rubber)
  })
  world.add(b.mesh(material))
}
