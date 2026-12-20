import { ramp, hatch } from './lower.ts'
import { buildLower } from './garage.ts'
import type * as T from 'three'
import { Batch, BRICK, GLASS, STONE, LIT, FABRIC, TILE } from './art.ts'
import { buildAutoShop } from './auto.ts'
import { buildPharmacy } from './pharmacy.ts'
import { doors, walls, fitted, rx, auto } from './block.ts'
import { random } from './sim.ts'
type Glow = (x: number, y: number, z: number, size: number, color: number, strength?: number) => void
const pi = Math.PI,
  iron = 0x303136,
  black = 0x13181e,
  chrome = 0xacbbc0,
  brass = 0xc8974d,
  amber = 0xffbd71,
  mint = 0x8bfff3,
  oak = 0x60372a,
  ivory = 0xd5c7a8,
  leather = 0x983b2e,
  blue = 0xaadaff
export function buildDistrict(
  world: T.Scene,
  material: T.ShaderMaterial,
  uv: Record<string, number[]>,
  glow: Glow,
) {
  const rand = random(122)
  let b = new Batch()
  const finish = () => {
    world.add(b.mesh(material))
    b = new Batch()
  }
  function tube(x: number, y: number, z: number, color: number, length = 1.6) {
    b.b(x, y + 0.071, z, length + 0.22, 0.1, 0.37, iron)
    for (const d of [-0.086, 0.086]) b.b(x, y, z + d, length, 0.057, 0.054, color, LIT)
    glow(x, y - 0.055, z, 2.3, color, 0.42)
  }
  for (const { x, z, w, d, h, finish: k } of walls) {
    if (k === 'stairwell') continue
    const concrete = k === 'concrete' || k === 'shop'
    b.b(
      x,
      h / 2,
      z,
      w,
      h,
      d,
      concrete ? 0x605e5d : k === 'rear' ? 0x735140 : 0x71504a,
      concrete ? STONE : BRICK,
    )
  }
  for (const s of [-1, 1]) {
    if (s > 0) b.b(18.93, 0.052, -4.5, 17.23, 0.173, 53, 0x605e5b, STONE)
    else {
      // Leave the opening clear all the way to the rear foundation.
      const n = hatch.z - hatch.half,
        south = hatch.z + hatch.half
      for (const [x1, x2, z1, z2] of [
        [-27.545, -10.315, -31, n],
        [-27.545, -10.315, south, 22],
        [-27.545, hatch.lip, n, south],
        [hatch.wall, -10.315, n, south],
      ])
        b.b((x1 + x2) / 2, 0.052, (z1 + z2) / 2, x2 - x1, 0.173, z2 - z1, 0x605e5b, STONE)
    }
    if (s < 0) {
      for (const [a, d] of [
        [-31, -19],
        [-13.9, auto.bay],
      ])
        b.b(-14.25, 3.62, (a + d) / 2, 8.5, 0.36, d - a, 0x484745, STONE)
    } else
      for (const [start, end] of [
        [-31, rx.north],
        [rx.south, 22],
      ])
        b.b(14.25, 3.62, (start + end) / 2, 8.5, 0.36, end - start, 0x484745, STONE)
    b.b(18.49 * s, 8.9, -4.5, 0.18, 10, 53, 0x674b43, BRICK)
    for (const z of [-16, -9, -2, 5, 12, 17]) {
      for (const y of [5.9, 9.2, 12.5]) {
        b.b(18.61 * s, y, z, 0.13, 1.82, 1.32, black)
        b.b(18.69 * s, y, z, 0.05, 1.61, 1.14, rand() < 0.13 ? 0xba9363 : 0x263039, GLASS)
        b.b(18.76 * s, y - 0.96, z, 0.52, 0.12, 1.63, iron)
        b.b(18.74 * s, y, z, 0.055, 0.056, 1.21, iron)
      }
    }
    finish()
  }
  // Lit openings face both the street and the exterior loop.
  for (const { id, side: s, z, size: w } of doors) {
    const garage = id === 'garage',
      diner = id === 'diner',
      hotel = id === 'hotel'
    const color = diner ? mint : id === 'pharm' ? 0x9ff5ac : garage ? blue : amber
    const wood = hotel || id === 'rialto'
    for (const x of garage ? [10] : [10, 18.5]) {
      b.b(s * x, 3.31, z, 0.42, 0.62, w + 0.28, wood ? oak : iron)
      b.b(s * x, 2.984, z, 0.43, 0.042, w + 0.12, color, LIT)
      for (const sign of [-1, 1]) {
        const edge = z + sign * (w / 2 + 0.056)
        b.b(x * s, 1.58, edge, 0.44, 2.94, 0.16, wood ? brass : chrome)
        b.b(x * s, 1.64, edge - sign * 0.062, 0.46, 2.78, 0.028, color, LIT)
      }
      if (x === 18.5) {
        b.label(
          s * (x + 0.224),
          3.31,
          z,
          2.67,
          0.49,
          uv[
            id === 'pharm' ? 'pharm' : hotel ? 'laurel' : diner ? 'diner' : id === 'auto' ? 'shop' : 'theater'
          ],
          (s * pi) / 2,
        )
        b.label(s * (x - 0.224), 3.31, z, 2.08, 0.4, uv[s > 0 ? 'yard' : 'alley'], (-s * pi) / 2)
      } else b.label(s * 10.23, 3.29, z, 1.21, 0.42, uv.st, (s * pi) / 2)
      glow(x * s, 2.9, z, 3, color, 0.35)
    }
    if (id === 'pharm') {
      buildPharmacy(world, material, uv, glow)
      continue
    }
    if (garage || hotel || diner) continue
    if (id === 'auto') {
      buildAutoShop(world, material, uv, glow)
      continue
    }
    // Rialto marquee and ticket posters.
    for (const a of [1]) {
      const edge = z + a * (w / 2 - 0.034)
      for (const y of [0.4, 1.26, 2.92]) b.b(s * 14.25, y, edge, 8.19, 0.095, 0.09, brass)
      for (const x of [11.2, 13.3, 15.32, 17.31]) {
        b.b(s * x, 1.65, edge, 0.13, 3.19, 0.14, brass)
        b.b(s * x, 1.86, edge - a * 0.081, 0.66, 1.81, 0.11, 0x7a2d28)
        for (const h of [1.12, 2.61]) b.b(s * x, h, edge - a * 0.141, 0.67, 0.04, 0.036, brass)
        for (const r of [-1, 1])
          b.b(s * x + r * 0.105, 1.87, edge - a * 0.149, 0.07, 0.96, 0.026, amber, LIT, 0, 0, r * 0.24)
      }
      for (const t of [11.97, 14.25, 16.53]) {
        b.b(s * t, 3.26, edge - a * 0.29, 0.12, 0.18, 0.15, iron)
        b.b(s * t, 3.1, edge - a * 0.29, 0.095, 0.16, 0.1, color, LIT)
      }
    }
    b.b(-14.25, 0.148, z, 8.46, 0.013, 2.51, 0x722821, FABRIC)
    for (const a of [-1, 1]) b.b(-14.25, 0.158, z + a * 1.12, 8.46, 0.013, 0.052, brass)
    for (let j = 0; j < 14; j++)
      for (const a of [-1, 1]) b.s(-10.51 - j * 0.57, 3.18, z + a * 1.14, 0.1, 0.1, 0.1, 0xffdea2, LIT)
    for (const x of [12, 16.5]) tube(s * x, 3.23, z + 0.87, color, 1.22)
    finish()
  }
  // Night Owl. Chrome-trimmed vinyl seating, patterned linoleum and a backlit coffee bar.
  b.b(-14.25, 0.144, 2, 8.47, 0.012, 13.8, 0xccc8b8, TILE)
  b.b(-14.25, 3.41, 2, 8.39, 0.08, 13.9, 0x636963)
  for (const z of [-4.706, 8.7]) {
    b.b(-14.25, 1.68, z, 7.9, 3.08, 0.06, 0x385c59)
    for (const h of [0.29, 1.41, 3.07])
      b.b(-14.25, h, z, 7.99, 0.06, 0.095, h > 2 ? mint : chrome, h > 2 ? LIT : 0)
  }
  for (const x of [-10.39, -18.1])
    for (const z of [-2.24, 6.19]) {
      b.b(x, 1.28, z, 0.082, 2.28, 4.78, 0x366466)
      const lip = x < -14 ? 0.05 : -0.05
      for (const y of [0.36, 1.32, 2.39]) b.b(x + lip, y, z, 0.06, 0.046, 4.78, chrome)
      for (let i = -2; i <= 2; i++) {
        b.b(x + lip, 1.87, z + i * 0.922, 0.054, 0.85, 0.85, 0x101f23, GLASS)
        b.b(x + lip, 3.01, z + i * 0.94, 0.068, 0.048, 0.87, mint, LIT)
      }
    }
  for (const { kind, x, z, w, d } of fitted) {
    if (kind === 'booth') {
      for (const a of [-1, 1]) {
        b.b(x, 0.42, z + a * 1.17, w, 0.51, 0.81, iron)
        b.b(x, 0.705, z + a * 1.17, w, 0.16, 0.82, leather)
        b.b(x, 1.03, z + a * 1.467, w, 0.73, 0.22, leather, 0, 0.085 * a)
        b.b(x, 1.4, z + a * 1.492, w + 0.01, 0.047, 0.21, ivory)
        for (let i = -3; i <= 3; i++)
          b.b(x + i * 0.27, 1.05, z + a * 1.354, 0.021, 0.59, 0.023, 0x73241f, 0, 0.085 * a)
      }
      b.c(x, 0.51, z, 0.135, 0.72, 0.135, chrome)
      b.b(x, 0.893, z, w * 0.85, 0.089, 0.97, chrome)
      b.b(x, 0.95, z, w * 0.84, 0.027, 0.95, ivory)
      b.c(x - 0.38, 1.034, z, 0.143, 0.16, 0.143, ivory)
      b.c(x - 0.38, 1.119, z, 0.117, 0.009, 0.117, oak)
      b.c(x + 0.26, 1.11, z - 0.245, 0.089, 0.29, 0.089, leather)
      b.c(x, 2.96, z, 0.034, 0.91, 0.034, iron)
      b.s(x, 2.555, z, 0.61, 0.33, 0.61, leather)
      b.c(x, 2.49, z, 0.53, 0.1, 0.53, 0xffe6b3, LIT)
      glow(x, 2.41, z, 1.54, amber, 0.53)
    } else if (kind === 'counter') {
      b.b(x, 0.714, z, w - 0.105, 1.14, d - 0.12, 0x247678)
      for (const y of [0.276, 0.38, 1.01, 1.105]) b.b(x, y, z, w - 0.05, 0.038, d - 0.08, chrome)
      b.b(x, 1.25, z, w, 0.132, d, ivory)
      for (const a of [-1, 1]) b.b(x + 0.17, 1.49, z + a * 1.27, 0.33, 0.36, 0.34, chrome)
      b.b(x + 0.14, 1.58, z, 0.49, 0.49, 0.57, black)
      b.b(x + 0.39, 1.68, z, 0.02, 0.123, 0.45, mint, LIT)
    } else if (kind === 'shelf') {
      b.b(x, 1.33, z, w, 2.36, d, iron)
      for (const y of [0.6, 1.2, 1.8, 2.4]) b.b(x, y, z + 0.32, w, 0.067, 0.22, chrome)
      for (let i = 0; i < 25; i++) {
        const h = 0.16 + rand() * 0.29
        b.c(
          x - 3.14 + i * 0.258,
          1.23 + h * 0.5,
          z + 0.31,
          0.121,
          h,
          0.121,
          [leather, ivory, 0x428279, brass][i % 4],
        )
      }
      b.label(x, 2.13, z + 0.332, 2.8, 0.49, uv.coffee)
    }
  }
  for (const x of [-15.93, -12.58]) tube(x, 3.21, 2, mint, 2.62)
  finish()
  // Laurel Hotel. Inlaid lobby runner, paneled walls, brass-capped pillars and numbered key cubbies.
  b.b(14.25, 0.144, -3, 8.47, 0.012, 13.75, 0xb2a28e, TILE)
  b.b(14.25, 0.159, -3, 8.47, 0.015, 2.84, 0x842a24, FABRIC)
  for (const a of [-1, 1]) {
    for (const off of [1.17, 1.26]) b.b(14.25, 0.171, -3 + a * off, 8.46, 0.012, 0.047, brass)
    for (let j = 0; j < 12; j++)
      b.b(10.43 + j * 0.69, 0.173, -3 + a * 0.91, 0.174, 0.014, 0.174, brass, 0, 0, pi / 4)
  }
  for (const x of [10.391, 18.106])
    for (const z of [-7.32, 1.32]) {
      b.b(x, 1.782, z, 0.082, 3.28, 4.86, oak)
      const face = x < 14 ? 0.055 : -0.055
      for (const y of [0.32, 1.19, 3.21]) b.b(x + face, y, z, 0.08, 0.065, 4.86, brass)
      for (let j = -2; j <= 2; j++) {
        b.b(x + face, 2.17, z + j * 0.92, 0.053, 1.69, 0.8, 0x774631)
        if (j % 2) b.b(x + face * 2.33, 2.19, z + j * 0.92, 0.11, 0.59, 0.15, amber, LIT)
      }
    }
  for (const { kind, x, z, w, d } of fitted) {
    if (kind === 'column') {
      b.b(x, 1.75, z, 0.63, 3.28, 0.63, 0x766a5a, STONE)
      for (const y of [0.36, 3.16]) b.b(x, y, z, w, 0.41, d, oak)
      for (const y of [0.58, 0.69, 2.95, 2.83]) b.b(x, y, z, 0.739, 0.052, 0.739, brass)
      for (const a of [-1, 1]) b.b(x + a * 0.316, 1.762, z, 0.035, 1.85, 0.056, amber, LIT)
    } else if (kind === 'desk') {
      b.b(x, 0.705, z, w - 0.15, 1.16, d - 0.096, oak)
      for (let i = -2; i <= 2; i++) b.b(x + i * 0.88, 0.748, z, 0.747, 0.72, d - 0.069, 0x845037)
      for (const y of [0.255, 1.16]) b.b(x, y, z, w - 0.13, 0.052, d - 0.028, brass)
      b.b(x, 1.308, z, w, 0.152, d, 0xb09b78, STONE)
      b.s(x - 0.826, 1.43, z - 0.329, 0.212, 0.16, 0.212, brass)
      b.b(x + 0.79, 1.63, z, 0.724, 0.46, 0.1, black, 0, -0.15)
      b.b(x + 0.79, 1.45, z, 0.12, 0.2, 0.14, black)
      for (let i = 0; i < 5; i++)
        b.b(x + rand() - 0.62, 1.397 + i * 0.007, z + 0.153, 0.34, 0.007, 0.25, ivory, 0, rand() * 0.47)
    } else if (kind === 'mail') {
      b.b(x, 1.54, z, w, 2.77, d, oak)
      b.label(x, 2.6, z - 0.288, 3.23, 0.48, uv.reception, pi)
      for (let i = -6; i <= 6; i++)
        for (let j = 0; j < 4; j++) {
          b.b(x + i * 0.39, 1.139 + j * 0.31, z - 0.28, 0.354, 0.27, 0.039, 0x211f1c)
          if (rand() > 0.47)
            b.b(x + i * 0.39, 1.09 + j * 0.31, z - 0.301, 0.22, 0.105, 0.05, ivory, 0, 0, rand() * 0.2)
          b.b(x + i * 0.39, 1.265 + j * 0.31, z - 0.305, 0.103, 0.042, 0.023, brass)
        }
    } else if (kind === 'sofa') {
      b.b(x, 0.46, z, w, 0.55, d, 0x223830)
      b.b(x, 0.948, z - 0.39, w, 0.74, 0.32, 0x304c44)
      for (const a of [-1, 1]) b.b(x + a * 1.63, 0.76, z, 0.27, 0.51, d, 0x344939)
      for (let i = -1; i <= 1; i++) b.b(x + i, 0.72, z + 0.16, 0.97, 0.19, 0.76, 0x436155)
      b.c(x, 2.397, -9.706, 1.225, 0.13, 1.225, brass, 0, pi / 2)
      b.c(x, 2.397, -9.63, 1.064, 0.033, 1.064, ivory, 0, pi / 2)
      for (let i = 0; i < 12; i++)
        b.b(
          x + 0.46 * Math.sin((i * pi) / 6),
          2.397 + 0.46 * Math.cos((i * pi) / 6),
          -9.603,
          0.036,
          0.09,
          0.02,
          black,
          0,
          0,
          (-i * pi) / 6,
        )
      b.line([x, 2.397, -9.59], [x - 0.29, 2.68, -9.59], 0.04, black)
      b.line([x, 2.397, -9.59], [x + 0.18, 2.46, -9.59], 0.05, black)
    } else if (kind === 'table') {
      b.b(x, 0.443, z, w - 0.42, 0.57, d - 0.43, oak)
      b.b(x, 0.739, z, w, 0.132, d, 0x85614b)
      b.b(x, 0.826, z, 0.44, 0.064, 0.31, ivory, 0, 0.3)
    }
  }
  for (const z of [-6.65, -2.96, 0.73]) {
    b.c(14.24, 3.227, z, 0.075, 0.39, 0.075, brass)
    for (const [y, w] of [
      [3.04, 1.54],
      [2.9, 1.19],
      [2.76, 0.84],
    ]) {
      b.c(14.24, y, z, w, 0.129, w, 0xffdfaa, LIT)
      b.c(14.24, y - 0.063, z, w + 0.04, 0.039, w + 0.04, brass)
    }
    glow(14.24, 2.653, z, 3.19, amber, 0.64)
  }
  finish()
  // P1 and the municipal yard. The open south end of this deck feeds the lane around the island.
  b.b(22.99, 3.645, -17, 9.13, 0.52, 14, 0x62676b, STONE)
  b.b(22.99, 4.32, -10.126, 9.13, 0.87, 0.26, 0x696769, STONE)
  b.b(22.99, 4.759, -10.126, 9.23, 0.078, 0.29, brass)
  b.b(18.58, 1.27, -23.94, 17.67, 0.52, 0.13, 0x27516a)
  b.label(21.33, 2.37, -23.843, 2.13, 1.15, uv.p1)
  for (const x of [12.26, 15.75, 19.49, 23.17, 26.71]) {
    b.b(x, 0.15, -21.22, 0.072, 0.018, 5.51, 0xc1a75f)
    if (x < 23) b.b(x, 0.151, -12.36, 0.072, 0.017, 4.52, 0xc1a75f)
  }
  for (const x of [12.5, 17.7, 24.55]) {
    b.b(x, 3.234, -17, 0.63, 0.34, 13.89, 0x747679, STONE)
    for (const z of [-21.25, -16.88, -12.65]) tube(x, 2.93, z, blue, 2.7)
  }
  for (const z of [-20.31, -19.82, -14.54]) b.b(18.86, 3.011, z, 16.52, 0.127, 0.14, 0x794134)
  for (const { kind, x, z, w, d, h } of fitted) {
    if (kind === 'pillar') {
      b.b(x, 1.82, z, w, 3.62, d, 0x83807c, STONE)
      b.b(x, 0.91, z, w + 0.044, 1.53, d + 0.044, 0x303236)
      for (let i = 0; i < 4; i++) b.b(x, 0.42 + i * 0.321, z, w + 0.058, 0.128, d + 0.058, 0xd39b34)
      b.b(x, 1.776, z, w + 0.011, 0.158, d + 0.011, 0x327296)
      for (const s of [-1, 1]) b.label(x, 2.27, z + s * 0.482, 0.718, 0.42, uv.p1, s > 0 ? 0 : pi)
    } else if (kind === 'island') {
      b.b(x, 0.355, z, w, 0.44, d, 0x757779, STONE)
      for (const a of [-1, 1]) {
        b.b(x, 1.55, z + a * 1.43, 2.54, 1.95, 2.11, 0x395652)
        for (const sign of [-1, 1]) {
          for (let j = -4; j <= 4; j++)
            b.b(x + sign * 1.29, 1.49, z + a * 1.43 + j * 0.189, 0.213, 1.36, 0.052, 0x59736a)
          b.c(x + sign * 0.72, 2.81, z + a * 1.43, 0.19, 0.58, 0.19, black)
          for (let k = 0; k < 4; k++)
            b.c(x + sign * 0.72, 2.62 + k * 0.121, z + a * 1.43, 0.332, 0.054, 0.332, 0x718786)
          b.c(x + sign * 1.67, 1.76, z + a * 3.29, 0.12, 3.26, 0.12, chrome)
          b.c(x + sign * 1.67, 3.412, z + a * 3.29, 0.117, 0.153, 0.117, 0xff581a, LIT)
        }
        for (const y of [0.63, 1.19, 2.78]) {
          b.b(x + 1.65 * a, y, z, 0.058, 0.056, d - 0.23, iron)
          b.b(x, y, z + 3.3 * a, w - 0.11, 0.056, 0.058, iron)
        }
        for (let j = 0; j < 29; j++) b.b(x + 1.65 * a, 1.68, z - 3.212 + j * 0.23, 0.034, 2.22, 0.034, iron)
        for (let j = 0; j < 15; j++) b.b(x - 1.61 + j * 0.23, 1.68, z + 3.3 * a, 0.036, 2.22, 0.036, iron)
        b.label(x, 1.751, z + 3.35 * a, 1.43, 0.764, uv.live, a > 0 ? 0 : pi)
        b.label(x + a * 1.716, 1.637, z, 1.58, 0.43, uv.danger, (a * pi) / 2)
        glow(x, 3.164, z + a * 1.38, 3.82, 0x46baff, 0.54)
      }
    } else if (kind === 'crate') {
      b.b(x, h / 2 + 0.134, z, w, h, d, 0x6d5037, STONE)
      for (const s of [-1, 1]) {
        b.b(x, 0.923, z + s * (d / 2 - 0.096), w + 0.031, h, 0.119, 0xab8157)
        b.b(x + s * (w / 2 - 0.096), 0.923, z, 0.137, h, d + 0.03, 0x9f714c)
        b.b(x, 0.921 + 0.669 * s, z, w + 0.041, 0.113, d + 0.067, 0x93694b)
        b.line(
          [x + s * (w / 2 + 0.03), 0.25, z - d / 2 + 0.1],
          [x + s * (w / 2 + 0.03), 1.563, z + d / 2 - 0.1],
          0.113,
          0x927256,
          0,
          true,
        )
        b.label(x, 1.027, z + s * (d / 2 + 0.022), w * 0.47, 0.32, uv.electric, s > 0 ? 0 : pi)
      }
    }
  }
  finish()
  // Outer edge of the block. Loading shutters and the service runs create depth above the alleys.
  for (const side of [-1, 1]) {
    b.frame(side * 27.5, 0, 0, (-side * pi) / 2, () => {
      // Cut the eastern wall and its lower trim right through, keeping the upper floors.
      const spans =
        side < 0
          ? [
              [-30.5, -17.6],
              [-14.4, 30.5],
            ]
          : [
              [-30.5, ramp.top - ramp.half],
              [ramp.top + ramp.half, 30.5],
            ]
      b.b(0, 8.856, -0.43, 61, 11.7, 0.86, 0x554845, BRICK)
      for (const [start, end] of spans) {
        b.b((start + end) / 2, 1.456, -0.43, end - start, 3.1, 0.86, 0x554845, BRICK)
        b.b((start + end) / 2, 0.59, 0.048, end - start, 0.151, 0.222, iron)
      }
      for (const y of [3.83, 4.14, 10.31, 14.61]) b.b(0, y, 0.048, 59, 0.151, 0.222, iron)
      for (let j = -5; j <= 5; j++) {
        const u = j * 4.03
        if (j === -4 && side === 1) {
          buildLower(world, material, uv, glow)
        } else if (j % 2 === 0 && !(side === -1 && j === -4)) {
          b.b(u, 1.719, 0.04, 3.53, 3.23, 0.103, black)
          b.b(u, 1.698, 0.105, 3.2, 2.97, 0.04, 0x414547)
          for (let k = 0; k < 15; k++) b.b(u, 0.29 + k * 0.193, 0.136, 3.21, 0.042, 0.032, 0x666965)
          b.b(u, 3.43, 0.27, 3.83, 0.119, 0.73, iron)
        } else if (j % 2 !== 0) {
          for (const s of [-1, 1]) b.c(u + s * 0.91, 7.26, 0.116, 0.108, 14.5, 0.108, iron)
          b.b(u, 1.61, 0.127, 1.39, 1.657, 0.21, 0x435551)
          b.label(u, 1.72, 0.24, 0.857, 0.441, uv.live)
        }
        for (const y of [5.46, 8.47, 11.97]) {
          b.b(u, y, 0.045, 2.49, 1.687, 0.203, black)
          b.b(u, y, 0.155, 2.35, 1.48, 0.062, rand() < 0.095 ? 0xa58863 : 0x1a2631, GLASS)
          for (const v of [-0.58, 0.009, 0.58]) b.b(u + v, y, 0.199, 0.077, 1.52, 0.072, iron)
          b.b(u, y, 0.201, 2.39, 0.073, 0.077, iron)
          b.b(u, y - 0.841, 0.156, 2.59, 0.104, 0.41, 0x716960, STONE)
        }
      }
      for (const u of [-14, -7, 1, 9, 15]) {
        b.b(u, 3.846, 0.691, 0.217, 0.15, 1.49, black)
        b.b(u, 3.756, 1.369, 0.737, 0.23, 0.479, iron)
        b.b(u, 3.616, 1.369, 0.635, 0.087, 0.387, side * u > 0 ? amber : blue, LIT)
        glow(26.129 * side, 3.49, side * u, 3.81, side * u > 0 ? 0xffa54e : blue, 0.69)
      }
    })
    for (const z of side === 1 ? [-6, 6, 14] : [-14, -5, 7, 13]) {
      for (const v of [0, 0.23]) {
        for (let k = 0; k < 9; k++) {
          const knot = (j: number): [number, number, number] => [
            side * (18.43 + j * 1.02),
            6.73 + v - Math.sin((j * pi) / 9) * 1.36,
            z + j * 0.246 + v,
          ]
          b.line(knot(k), knot(k + 1), 0.036, black, 0, true)
        }
      }
    }
    for (let i = 0; i < 68; i++) {
      const x = side * (18.8 + rand() * 8.32),
        z = rand() * 35 - 17.42
      b.b(
        x < hatch.wall && x > hatch.lip - 0.3 && Math.abs(z - hatch.z) < hatch.half + 0.22 ? x - 4.26 : x,
        0.159,
        z,
        0.124 + rand() * 0.19,
        0.016,
        0.119 + rand() * 0.19,
        rand() < 0.28 ? 0xb2a58f : 0x3b3935,
        STONE,
        0,
        rand() * pi,
      )
    }
    for (const a of [-1, 1]) {
      // The north garage wall carries the P1 bay sign.
      if (side === 1 && a === -1) continue
      const z = side === 1 ? 18 : a * 19
      b.label(
        side * 22.81,
        2.52,
        z - a * 0.024,
        4.3,
        0.79,
        uv[side === 1 ? 'yard' : 'alley'],
        a === 1 ? pi : 0,
      )
    }
    finish()
  }
}
