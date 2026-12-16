// Mercer Pharmacy. Built in world coordinates so the stair, its landing and
// the shop fixtures can use the same measurements as the movement system.
import type * as T from 'three'
import { Batch, BRICK, LIT, STONE, TILE } from './art.ts'
import { rx, pharmacyCases, pharmacyTray, stairMid } from './block.ts'
import { DECK, treads, stockFloor, stairHeight } from './upper.ts'
import { random } from './sim.ts'
type Glow = (x: number, y: number, z: number, size: number, color: number, strength?: number) => void
const curb = 0.15,
  upper = DECK + curb,
  west = -Math.PI / 2,
  east = -west
const iron = 0x283539,
  steel = 0x889492,
  chrome = 0xbccecd,
  tile = 0xc3ccbd,
  chalk = 0xd7ddcc,
  green = 0x19524c,
  darkGreen = 0x113e38,
  mint = 0x9dffdd,
  orange = 0xf0a848,
  honey = 0xffc978,
  ink = 0x111a20
export function buildPharmacy(
  world: T.Scene,
  material: T.ShaderMaterial,
  uv: Record<string, number[]>,
  glow: Glow,
) {
  const rand = random(244)
  let b = new Batch()
  function finish() {
    world.add(b.mesh(material))
    b = new Batch()
  }
  function lamp(x: number, y: number, z: number, w: number, col: number) {
    b.b(x, y + 0.061, z, w + 0.18, 0.13, 0.37, iron)
    for (const a of [-1, 1]) b.b(x, y - 0.02, z + a * 0.083, w, 0.062, 0.062, col, LIT)
    glow(x, y - 0.08, z, 2.6, col, 0.31)
  }
  function panel(x: number, y: number, z: number, w: number, h: number, name: string, facing = west) {
    b.b(x, y, z, 0.098, h + 0.1, w + 0.1, ink)
    b.label(x + Math.sign(facing) * 0.056, y, z, w, h, uv[name], facing)
  }
  function cross(x: number, y: number, z: number, width: number) {
    for (const [h, d] of [
      [width, 0.29 * width],
      [0.29 * width, width],
    ])
      b.b(x, y, z, 0.058, h, d, mint, LIT)
  }
  // Two raised roll-downs. Keep the gate guides, boxed drums, slats and
  // grab handles visible under the old canopy. The middle bay stays open.
  for (const [a, c, sign, tint] of [
    [rx.storeNorth, rx.storeSouth, 'prescriptions', mint],
    [rx.north, rx.south, 'stairs', honey],
  ] as const) {
    const z = (a + c) / 2,
      d = c - a
    for (const side of [-1, 1]) {
      const edge = z + side * (d / 2 + 0.025)
      b.b(10.07, 1.65, edge, 0.4, 3.17, 0.164, iron)
      b.b(9.85, 1.62, edge, 0.053, 3.06, 0.086, steel)
      b.b(9.835, 1.57, edge - side * 0.049, 0.062, 2.86, 0.017, tint, LIT)
      for (let i = 0; i < 5; i++) b.b(9.807, 0.39 + i * 0.56, edge, 0.025, 0.042, 0.04, chrome)
    }
    b.b(10.22, 3.195, z, 0.59, 0.686, d + 0.21, iron)
    b.c(10.25, 3.09, z, 0.438, d - 0.056, 0.438, steel, 0, Math.PI / 2)
    for (let i = 0; i < 4; i++)
      b.b(9.96, 2.786 + i * 0.087, z, 0.127, 0.078, d - 0.08, i === 0 ? steel : 0x586364)
    b.b(9.951, 2.724, z, 0.22, 0.052, d - 0.05, ink)
    b.b(10.21, 2.742, z, 0.063, 0.042, d - 0.23, tint, LIT)
    for (const end of [-1, 1]) b.b(9.874, 2.795, z + end * d * 0.36, 0.08, 0.105, 0.18, iron)
    panel(9.816, 2.952, z, sign === 'stairs' ? 1.67 : 1.87, 0.334, sign)
    b.b(10.058, 0.156, z, 0.21, 0.023, d - 0.05, steel)
    b.b(10.039, 0.17, z, 0.048, 0.012, d - 0.22, sign === 'stairs' ? orange : green)
  }
  // Passage and wall openings between the shop and the through route.
  b.b(14.23, 0.145, 11, 8.53, 0.014, 3.8, 0x626f6c, STONE)
  for (const a of [-1, 1]) {
    b.b(14.21, 0.159, 11 + a * 1.46, 8.4, 0.014, 0.058, 0x7fb3a7)
    b.b(14.25, 3.25, 11 + a * 1.86, 8.37, 0.21, 0.104, green)
  }
  for (const x of [11.93, 16.58]) lamp(x, 3.225, 11, 1.48, mint)
  for (const [x, w] of [
    [10.255, 0.51],
    [13.48, 1.8],
    [17.93, 1.14],
  ]) {
    b.b(x, 1.77, 9.105, w, 3.2, 0.071, 0x556d67, STONE)
    b.b(x, 1.18, 9.155, w, 0.166, 0.041, green)
    b.b(x, 0.279, 9.16, w, 0.22, 0.061, iron)
  }
  b.b(13.48, 1.996, 9.18, 1.13, 1.13, 0.083, darkGreen)
  b.b(13.48, 1.996, 9.232, 0.82, 0.247, 0.044, mint, LIT)
  b.b(13.48, 1.996, 9.234, 0.247, 0.82, 0.044, mint, LIT)
  b.b(14.25, 1.76, 12.875, 8.46, 3.34, 0.078, 0x9ca99f, STONE)
  for (const h of [0.27, 1.22, 2.91]) b.b(14.25, h, 12.815, 8.45, 0.13, 0.098, h === 0.27 ? iron : green)
  b.b(14.02, 2, 12.79, 2.88, 0.63, 0.076, iron)
  b.label(14.02, 2, 12.74, 2.71, 0.49, uv.pharm, Math.PI)
  finish()

  // Shop floor. A freestanding double-sided aisle breaks the sightline
  // without blocking the ends or the route behind the pickup counter.
  b.b(14.14, 0.148, 6.73, 8.17, 0.015, 4.69, tile, TILE)
  for (const z of [5.48, 8.41]) b.b(14, 0.159, z, 7.95, 0.014, 0.096, green)
  for (const x of [11.36, 15.53]) lamp(x, 3.288, 6.75, 2.02, 0xdafff0)
  b.b(14.25, 1.785, 4.596, 8.37, 3.27, 0.065, 0xa7beb5, STONE)
  b.b(14.25, 2.829, 4.65, 8.42, 0.45, 0.077, green)
  b.label(13.64, 2.825, 4.698, 1.58, 0.415, uv.firstAid)
  b.b(18.15, 1.77, 6.73, 0.09, 3.28, 4.3, 0xa7bbb9, STONE)
  panel(17.819, 2.86, 6.71, 2.12, 0.476, 'prescriptions')
  const tones = [0x46848c, 0xe28949, 0xcc5942, 0x8788aa, 0x40875d, 0x619cbd]
  function stock(x: number, y: number, z: number, width: number, n: number, side: number) {
    const space = width / n
    let h = 0.31,
      tint = tones[0]
    for (let i = 0; i < n; i++) {
      if (i % 3 === 0) {
        h = 0.182 + rand() * 0.14
        tint = tones[Math.floor(rand() * tones.length)]
      }
      if (rand() < 0.22) continue
      const cx = x + (i - (n - 1) / 2) * space
      const col = rand() > 0.21 ? chalk : tint
      if (i % 9 === 3) {
        b.c(cx, y + h * 0.4, z, 0.134, h * 0.8, 0.134, 0xa67247)
        b.c(cx, y + h * 0.85, z, 0.132, h * 0.161, 0.132, chrome)
        b.c(cx, y + h * 0.425, z, 0.137, h * 0.345, 0.137, tile)
      } else {
        b.b(cx, y + h / 2, z, space * 0.89, h, 0.183, col, STONE)
        b.b(cx, y + h * 0.57, z + side * 0.094, space * 0.877, h * 0.28, 0.012, col === chalk ? tint : chalk)
      }
    }
  }
  for (const f of pharmacyCases) {
    const { kind, x, z, w, d, h } = f
    if (kind === 'rxShelves' || kind === 'rxIsland') {
      const wall = kind === 'rxShelves',
        count = wall ? 5 : 3
      b.b(x, curb + 0.117, z, w, 0.233, d, iron)
      b.b(x, curb + h * 0.5, wall ? z - 0.237 : z, w, h, 0.091, green)
      for (const a of [-1, 1]) b.b(x + a * (w / 2 - 0.032), curb + h / 2, z, 0.066, h, d, 0x597470)
      for (let j = 0; j < count; j++) {
        const row = curb + 0.248 + j * (wall ? 0.403 : 0.341)
        b.b(x, row, z, w, 0.047, d, 0xcdd1c8)
        for (const side of wall ? [1] : [-1, 1]) {
          b.b(x, row, z + side * d * 0.5, w, 0.055, 0.022, 0x375656)
          stock(x, row + 0.028, z + side * (d / 2 - 0.144), w - 0.103, wall ? 30 : 10, side)
        }
      }
      b.b(x, curb + h, z, w + 0.01, 0.076, d + 0.012, green)
      if (wall) {
        b.b(x, curb + h - 0.058, z + 0.256, w, 0.021, 0.044, mint, LIT)
        for (let i = -1; i <= 1; i++) b.b(x + (i * w) / 4, curb + h / 2, z, 0.042, h, d, 0x668c87)
      } else cross(x - w * 0.5 - 0.024, 0.846, z, 0.489)
    } else if (kind === 'rxDrawers') {
      b.b(x, curb + h / 2, z, w - 0.06, h, d, iron)
      for (let j = 0; j < 6; j++)
        for (let k = 0; k < 6; k++) {
          const cy = 0.454 + j * 0.371,
            cz = z + (k - 2.5) * 0.639
          b.b(x - 0.22, cy, cz, 0.061, 0.345, 0.607, k === 3 && j === 2 ? 0x526563 : 0xa1b1a7)
          b.b(x - 0.27, cy + 0.076, cz, 0.054, 0.048, 0.224, iron)
        }
    } else {
      b.b(x, curb + (h - 0.06) * 0.5, z, w - 0.075, h - 0.06, d - 0.07, darkGreen, STONE)
      for (const j of [-1, 0, 1]) b.b(x - w * 0.5 + 0.021, 0.673, z + j * 0.77, 0.04, 0.773, 0.714, green)
      b.b(x, curb + h - 0.04, z, w, 0.08, d, 0xe1d9bd, STONE)
      b.b(x - w * 0.5, curb + h - 0.104, z, 0.03, 0.035, d - 0.09, mint, LIT)
      cross(x - w * 0.5 - 0.022, 0.659, z, 0.51)
      // An idle register and a vacant collection tray.
      b.b(x, 1.228, z - 0.54, 0.429, 0.103, 0.632, ink)
      b.c(x, 1.424, z - 0.54, 0.083, 0.36, 0.083, iron)
      b.b(x, 1.577, z - 0.54, 0.089, 0.456, 0.678, ink, 0, 0, 0, -0.15)
      b.b(x - 0.053, 1.577, z - 0.54, 0.02, 0.399, 0.591, 0x205052, LIT, 0, 0, -0.15)
      for (let j = 0; j < 4; j++)
        b.b(x - 0.099, 1.692 - j * 0.066, z - 0.54, 0.023, 0.018, 0.469 - j * 0.047, 0x9bd9c9, LIT)
      const tray = pharmacyTray
      b.b(tray.x, curb + tray.y - 0.018, tray.z, 0.498, 0.032, 0.63, iron)
      for (const a of [-1, 1]) {
        b.b(tray.x + a * 0.24, curb + tray.y + 0.021, tray.z, 0.027, 0.062, 0.64, orange)
        b.b(tray.x, curb + tray.y + 0.021, tray.z + a * 0.305, 0.485, 0.062, 0.027, orange)
      }
    }
  }
  // Discarded till slips on the floor leave the display loose and lived-in.
  for (let i = 0; i < 10; i++)
    b.b(
      14.79 + rand() * 0.7,
      0.17 + i * 0.001,
      7.02 + rand() * 1.56,
      0.12,
      0.003,
      0.198,
      chalk,
      STONE,
      0,
      rand() * 3,
    )
  finish()

  // Right bay. An open stairwell with continuous timber handrails, brass
  // nosings, inset warm step lights and an unobstructed turn at the top.
  const run = rx.end - rx.start
  b.b(14.12, 0.149, stairMid, 8.26, 0.02, rx.south - rx.north, 0x65726d, STONE)
  b.b(14.17, 2.097, rx.south + 0.025, 8.3, 4.18, 0.096, 0x899690, STONE)
  b.b(18.292, 5.615, stairMid, 0.224, 2.828, rx.south - rx.north, 0x9ca5a1, STONE)
  b.b(
    (rx.end + 10.38) / 2,
    upper + 0.468,
    (rx.rail + rx.north) / 2,
    rx.end - 10.38,
    0.987,
    rx.north - rx.rail,
    0x436f63,
    STONE,
  )
  b.b((rx.end + 10.38) / 2, upper + 0.995, (rx.rail + rx.north) / 2, rx.end - 10.38, 0.105, 0.302, iron)
  b.b((rx.end + 10.38) / 2, upper + 1.05, (rx.rail + rx.north) / 2, rx.end - 10.38, 0.032, 0.25, orange)
  b.b((rx.end + 10.38) / 2, 2.188, rx.north + 0.023, rx.end - 10.38, 4.08, 0.047, 0x71827b, STONE)
  for (const [i, t] of treads.entries()) {
    const y = t.h + curb,
      x = t.x - t.w * 0.5
    b.b(t.x, curb + t.h * 0.5, t.z, t.w, t.h, t.d, 0x7b817c, STONE)
    b.b(t.x, y - 0.027, t.z, t.w + 0.018, 0.054, t.d, 0x353f44, STONE)
    b.b(x + 0.019, y + 0.004, t.z, 0.046, 0.014, t.d - 0.18, 0xe0b474)
    b.b(x - 0.006, y - 0.026, t.z, 0.018, 0.049, t.d - 0.18, 0xbf905a)
    b.b(x - 0.005, y - 0.151, t.z, 0.014, 0.042, t.d - 0.18, 0x374441)
    for (const a of [-1, 1]) {
      const edge = stairMid + a * (t.d * 0.5 - 0.087)
      b.b(t.x, y + 0.058, edge, t.w + 0.006, 0.214, 0.116, darkGreen)
      if (i % 4 === 1) {
        b.b(x - 0.005, y - 0.104, edge - a * 0.293, 0.036, 0.082, 0.252, iron)
        b.b(x - 0.029, y - 0.104, edge - a * 0.293, 0.022, 0.045, 0.185, honey, LIT)
      }
    }
  }
  for (const side of [-1, 1]) {
    const edge = stairMid + side * ((rx.south - rx.north) / 2 - 0.185)
    for (const x of [rx.start + 0.09, rx.start + run * 0.33, rx.start + run * 0.66, rx.end - 0.064]) {
      const y = curb + stairHeight(x)
      b.c(x, y + 0.55, edge, 0.051, 0.943, 0.051, steel)
      b.c(x, y + 0.156, edge, 0.112, 0.076, 0.112, iron)
    }
    b.line([rx.start, curb + 1.041, edge], [rx.end, upper + 1.041, edge], 0.081, 0xcb8741)
    b.line([rx.start, curb + 0.586, edge], [rx.end, upper + 0.586, edge], 0.035, steel)
  }
  b.b(18.14, upper + 0.667, stairMid, 0.091, 1.316, rx.south - rx.north, green)
  b.b(18.07, upper + 1.32, stairMid, 0.061, 0.081, rx.south - rx.north, orange)
  panel(18.079, upper + 1.976, stairMid - 0.05, 1.132, 0.96, 'floorTwo')
  lamp(16.58, 6.716, 15.28, 1.72, honey)
  lamp(12.33, 6.72, 15.28, 1.24, honey)
  for (const side of [-1, 1]) {
    const z = stairMid + side * 1.68
    b.b(10.76, 3.66, z, 0.46, 0.2, 0.2, iron)
    b.b(10.76, 3.623, z, 0.34, 0.08, 0.234, honey, LIT)
  }
  // Stockroom floor, shell, awning door, and frosted interior window panels.
  for (const plate of stockFloor) {
    b.b(plate.x, upper - 0.26, plate.z, plate.w, 0.48, plate.d, 0x777e78, STONE)
    b.b(plate.x, upper - 0.009, plate.z, plate.w, 0.026, plate.d, 0x94a9a3, TILE)
  }
  b.b(14.25, upper + 2.767, 10.985, 8.46, 0.096, 12.03, 0xaab2a7, STONE)
  b.b(14.25, upper + 1.39, 4.73, 8.46, 2.8, 1.46, 0x785245, BRICK)
  b.b(14.25, upper + 1.39, 17.64, 8.46, 2.8, 0.72, 0x785245, BRICK)
  b.b(18.309, upper + 1.39, 9.49, 0.258, 2.8, 8.06, 0xaeb6a9, STONE)
  for (const [a, c] of [
    [rx.stockNorth, 9.72],
    [12.28, rx.south],
  ]) {
    b.b(10.39, upper + 1.39, (a + c) / 2, 0.159, 2.8, c - a, 0x806158, BRICK)
    b.b(10.489, upper + 1.39, (a + c) / 2, 0.051, 2.77, c - a, 0x78948b, STONE)
  }
  for (const k of [-1, 1]) {
    const z = 11 + k * 1.288
    b.b(10.278, upper + 1.365, z, 0.378, 2.78, 0.124, iron)
    b.b(10.074, upper + 1.365, z, 0.036, 2.72, 0.043, mint, LIT)
    b.b(10.432, upper + 1.365, z, 0.131, 2.72, 0.043, mint, LIT)
  }
  for (const z of [8.2, 13.8, 16.6]) {
    b.b(10.525, upper + 1.407, z, 0.038, 1.766, 1.432, ink)
    for (let j = 0; j < 9; j++)
      b.b(10.56, upper + 0.687 + j * 0.174, z, 0.064, 0.131, 1.324, steel, 0, 0, 0, 0.214)
  }
  panel(10.097, upper + 2.569, 11, 2.49, 0.356, 'stockroom')
  panel(10.494, upper + 2.569, 11, 1.044, 0.369, 'exit', east)
  b.b(18.127, upper + 0.662, 9.44, 0.113, 1.303, 8.06, green)
  b.b(18.042, upper + 1.313, 9.47, 0.064, 0.083, 8.022, chrome)
  panel(18.041, upper + 1.991, 10.93, 2.822, 0.557, 'pharm')
  cross(17.972, upper + 0.864, 10.93, 0.652)
  // Fixed inventory rack along the north wall, preserving the path to the door.
  const depth = rx.stockNorth + 0.38
  b.b(14.32, upper + 1.17, depth, 7.59, 2.34, 0.69, darkGreen)
  for (let j = 0; j < 6; j++) {
    const x = 11.206 + 1.25 * j
    for (let i = 0; i < 4; i++) {
      const y = upper + 0.334 + i * 0.563
      const tint = [0x79664a, 0x92795e, 0xa29b83, 0x51655e][Math.floor(rand() * 4)]
      b.b(x, y, depth + 0.144, 1.165, 0.481, 0.463, tint, STONE)
      b.b(x + 0.119, y, depth + 0.383, 0.126, 0.485, 0.012, 0xc9b585)
      b.b(x - 0.267, y + 0.048, depth + 0.386, 0.282, 0.149, 0.015, chalk)
      b.b(x - 0.267, y + 0.076, depth + 0.4, 0.212, 0.025, 0.017, iron)
      b.b(x, y - 0.26, depth + 0.275, 1.239, 0.041, 0.233, steel)
    }
    b.b(x - 0.615, upper + 1.22, depth + 0.37, 0.062, 2.43, 0.073, iron)
  }
  b.label(12.14, upper + 2.482, depth + 0.41, 1.036, 0.328, uv.supply)
  for (const x of [12.29, 16.16]) {
    lamp(x, upper + 2.554, 8.21, 2.12, 0xdcefe7)
    lamp(x, upper + 2.554, 11.763, 2.12, mint)
  }
  finish()
}
