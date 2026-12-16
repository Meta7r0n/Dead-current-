// Mercer Street service routes. Geometry here uses the same extents as upper.ts.
import * as T from 'three'
import { Batch, LIT, STONE, BRICK, TILE } from './art.ts'
import { DECK, EDGE, FACE, plates, ladders, towers, locker, keyPoint } from './upper.ts'
import type { Game } from './sim.ts'
const pi = Math.PI,
  steel = 0x48515a,
  black = 0x141b23,
  brass = 0xd5a343,
  amber = 0xffb43a,
  white = 0xf9eec8,
  teal = 0x1a4952,
  mint = 0x87ffed,
  red = 0xb83e24,
  curb = 0.15
type Labels = Record<string, number[]>
// Continuous street-facing guardrails. The ladder and its floor opening share
// their position with the physics model, inset at alternating short ends.
export function buildEscapes(world: T.Scene, material: T.Material) {
  const iron = 0x363c42,
    edge = 0x687079,
    worn = 0x978263
  for (const t of towers) {
    const b = new Batch(),
      s = t.side
    for (const l of ladders.filter((q) => q.tower === t)) {
      const { high: deck, low, hole, plane, dir } = l
      const y = deck.h + curb,
        start = low.h + curb
      for (const plate of plates.get(deck)!) {
        const { x, z, w, d } = plate
        b.b(x, y - 0.092, z, w, 0.127, d, 0x232930)
        const ribs = Math.ceil(d / 0.145)
        for (let k = 0; k < ribs; k++)
          b.b(x, y - 0.016, z + ((k + 0.5 - ribs / 2) * d) / ribs, w, 0.032, 0.039, steel)
      }
      const { x, z, w, d } = deck
      const front = s * (EDGE + 0.035)
      b.b(front, y - 0.077, z, 0.1, 0.17, d, black)
      b.b(front, y + 0.988, z, 0.076, 0.071, d, steel)
      b.b(front, y + 0.394, z, 0.047, 0.044, d, iron)
      for (let i = -12; i <= 12; i++) {
        const heavy = i % 6 === 0
        b.b(
          front,
          y + 0.48,
          z + i * 0.239,
          heavy ? 0.065 : 0.033,
          0.984,
          heavy ? 0.062 : 0.033,
          heavy ? steel : iron,
        )
        if (heavy) b.b(front, y + 0.084, z + i * 0.239, 0.094, 0.16, 0.084, black)
      }
      for (const k of [-1, 1]) {
        const end = z + k * (d / 2 - 0.042)
        b.b(x, y - 0.089, end, w, 0.19, 0.093, black)
        b.b(x, y + 0.987, end, w, 0.066, 0.071, steel)
        b.b(x, y + 0.396, end, w, 0.04, 0.04, iron)
        for (let i = 1; i < 11; i++) b.b(s * (EDGE + i * 0.236), y + 0.477, end, 0.042, 1, 0.047, iron)
        b.line([front, y - 0.138, end], [s * 10.31, y - 0.958, end], 0.079, iron, 0, true)
        b.b(s * 10.26, y - 0.9, end, 0.129, 0.33, 0.18, black)
      }
      const height = y - start
      for (const k of [-1, 1]) {
        const rail = l.x + k * 0.465
        // Rails are parallel to the short end, recessed within the deck.
        b.b(rail, start + height * 0.5 + 0.404, plane, 0.061, height + 0.808, 0.09, steel)
        b.b(rail, start + height * 0.5, plane - dir * 0.051, 0.049, height, 0.012, edge)
        for (const h of [start + 0.13, y - 0.123, y + 0.765]) b.b(rail, h, plane, 0.096, 0.11, 0.127, black)
        b.b(rail, y + 0.62, plane, 0.071, 0.22, 0.097, worn)
        // A short return rail protects each side of the opening.
        const rim = hole.x + k * hole.w * 0.5
        b.b(rim, y - 0.066, hole.z, 0.054, 0.152, hole.d, iron)
        b.b(rim, y + 0.861, hole.z, 0.056, 0.059, hole.d, edge)
        b.b(rim, y + 0.431, hole.z, 0.042, 0.037, hole.d, iron)
        for (const sign of [-1, 1])
          b.b(rim, y + 0.435, hole.z + (sign * (hole.d - 0.05)) / 2, 0.062, 0.872, 0.057, steel)
        b.line([rail, y + 0.78, plane], [rim, y + 0.858, plane], 0.053, steel, 0, true)
        b.b(rim, y + 0.705, hole.z - (dir * (hole.d - 0.05)) / 2, 0.065, 0.122, 0.063, worn)
      }
      const steps = Math.round(height / 0.3)
      for (let j = 1; j <= steps; j++) {
        const h = start + (j * height) / steps
        b.b(l.x, h, plane, 0.914, 0.054, 0.073, edge)
        b.b(l.x, h + 0.029, plane, 0.754, 0.009, 0.07, 0xa29c89)
      }
      b.b(l.x, y - 0.062, hole.z - (dir * hole.d) / 2, hole.w, 0.135, 0.055, worn)
    }
    world.add(b.mesh(material))
  }
}

// In facade coordinates the street is +Z and the interior is -Z.
export function serviceRoom(
  b: Batch,
  uv: Labels,
  dispatch: boolean,
  top: number,
  bottom: number,
  color: number,
) {
  const y = DECK + curb,
    roof = y + 2.8,
    accent = dispatch ? amber : mint,
    trim = dispatch ? 0x875631 : 0x276457
  // Hollow out one floor of the original brick building.
  b.b(0, (bottom + y) / 2, -4.08, 14, y - bottom, 8.16, color, BRICK)
  b.b(0, (roof + top) / 2, -4.08, 14, top - roof, 8.16, color, BRICK)
  for (const k of [-1, 1]) {
    b.b(k * 5.48, y + 1.4, -4.08, 3.04, 2.8, 8.16, color, BRICK)
    b.b(k * 2.62, y + 1.4, -0.06, 2.69, 2.8, 0.14, color, BRICK)
    b.b(k * 1.28, y + 1.39, 0.055, 0.117, 2.78, 0.29, black)
    b.b(k * 1.25, y + 1.39, 0.214, 0.048, 2.78, 0.037, accent, LIT)
    b.b(k * 2.64, y + 1.4, -0.142, 2.66, 2.8, 0.06, 0x676862, STONE)
    b.b(k * 2.64, y + 1.41, -0.18, 1.44, 1.59, 0.075, black)
    for (let n = -4; n <= 4; n++) b.b(k * 2.64, y + 1.5 + n * 0.16, -0.23, 1.38, 0.11, 0.055, steel, 0, 0.38)
  }
  b.b(0, y + 1.4, -6.82, 8, 2.8, 2.61, 0x434945, STONE)
  b.b(0, y - 0.017, -2.66, 7.96, 0.038, 5.62, dispatch ? 0x604735 : 0x647778, dispatch ? STONE : TILE)
  b.b(0, y + 2.77, -2.66, 7.96, 0.09, 5.65, 0x7e837f, STONE)
  b.b(0, y + 2.6, 0.108, 2.62, 0.41, 0.207, black)
  b.label(0, y + 2.61, 0.226, 2.39, 0.338, uv[dispatch ? 'dispatch' : 'stockroom'])
  b.b(0, y + 2.48, -0.128, 1.2, 0.36, 0.14, black)
  b.label(0, y + 2.48, -0.21, 1.06, 0.279, uv.exit, pi)
  for (const k of [-1, 1]) {
    b.b(k * 3.526, y + 1.18, -2.98, 0.818, 2.36, 3.92, black)
    for (let j = 0; j < 5; j++) {
      const z = -1.41 - 0.775 * j
      if (dispatch) {
        b.b(k * 3.48, y + 1.18, z, 0.75, 2.28, 0.737, j === 1 ? 0x345254 : 0x4e6665)
        for (const h of [1.88, 1.98, 2.08, 0.26, 0.36]) b.b(k * 3.087, y + h, z, 0.036, 0.036, 0.43, black)
        b.b(k * 3.07, y + 1.16, z + 0.25, 0.065, 0.25, 0.061, brass)
        b.b(k * 3.088, y + 1.646, z, 0.028, 0.1, 0.217, 0xcbc6ae)
      } else {
        for (let i = 0; i < 4; i++) {
          b.b(k * 3.41, y + 0.36 + 0.535 * i, z, 0.72, 0.47, 0.735, 0x536863)
          b.b(k * 3.037, y + 0.36 + 0.535 * i, z, 0.05, 0.135, 0.31, i === 2 ? trim : 0xc5c7b1)
        }
      }
    }
    const depth = k === 1 ? -4.1 : -1.44
    b.b(0, y + 2.66, depth, 2.41, 0.096, 0.35, black)
    for (const j of [-1, 1])
      b.b(0, y + 2.6, depth + j * 0.083, 2.21, 0.05, 0.046, dispatch ? white : mint, LIT)
  }
  b.b(0, y + 0.5, -4.998, 4.55, 1, 0.99, trim, STONE)
  b.b(0, y + 1.0, -4.98, 4.69, 0.091, 1.11, 0xbdad8d, STONE)
  b.b(0, y + 1.93, -5.452, 3.15, 1.11, 0.11, black)
  b.label(0, y + 2.08, -5.389, 2.71, 0.56, uv[dispatch ? 'power' : 'pharm'])
  for (let i = -3; i <= 3; i++) {
    b.b(i * 0.608, y + 0.51, -4.486, 0.58, 0.78, 0.041, steel)
    b.b(i * 0.608, y + 0.802, -4.45, 0.24, 0.054, 0.092, 0xa1a3a0)
  }
  for (const k of [-1, 1]) {
    b.b(1.45 * k, y + 1.31, -4.931, 0.91, 0.51, 0.68, black)
    b.b(1.45 * k, y + 1.32, -4.576, 0.72, 0.29, 0.055, trim)
    for (let i = -2; i <= 2; i++)
      b.b(1.45 * k + i * 0.11, y + 1.31, -4.54, 0.061, i % 2 ? 0.11 : 0.19, 0.035, accent, LIT)
  }
  if (dispatch) b.b(0, y + 1.059, -4.76, 0.721, 0.034, 0.51, black)
  else
    for (const k of [-1, 1])
      b.b(0, y + 1.26, -4.75, k === 1 ? 0.08 : 0.32, k === 1 ? 0.32 : 0.08, 0.03, mint, LIT)
}
export function utilityDetails(b: Batch, uv: Labels) {
  for (const k of [-1, 1]) {
    b.b(1.193 * k, 1.895, -1.845, 0.059, 0.89, 1.74, teal)
    b.label(k * 1.228, 1.99, -1.845, 1.69, 0.426, uv.power, (k * pi) / 2)
    b.b(k * 1.231, 1.615, -1.845, 0.025, 0.066, 1.69, amber, LIT)
    b.b(k * 1.194, 0.99, -0.52, 0.079, 0.414, 4.13, teal)
    for (let i = 0; i < 3; i++) {
      const z = -2.416 + i * 0.592
      b.b(k * 1.237, 1.196, z, 0.069, 0.483, 0.555, 0xb6b6a6)
      b.b(k * 1.28, 1.297, z, 0.024, 0.07, 0.18, black)
    }
    b.label(k * 1.225, 1.062, 0.49, 0.58, 0.36, uv.unit, (k * pi) / 2)
    for (let j = 0; j < 4; j++)
      b.b(k * (0.15 + j * 0.259), 1.113, -2.791, 0.184, 0.62, 0.04, j % 2 ? red : amber, 0, 0, 0, k * 0.57)
    b.b(0.89 * k, 2.428, 0.77, 0.23, 0.174, 0.324, amber, LIT)
    b.b(0.63 * k, 2.42, 1.02, 0.177, 0.062, 0.063, white, LIT)
  }
  b.b(0, 2.345, 0.883, 2.04, 0.08, 0.468, black)
  b.b(0, 2.462, 0.95, 1.42, 0.138, 0.16, amber, LIT)
  b.label(0, 1.522, 1.275, 0.93, 0.237, uv.power)
  for (const z of [-2.38, -1.11, 0.43]) b.b(0, 2.666, z, 2.21, 0.067, 0.081, steel)
  for (const k of [-1, 1]) b.b(0.834 + 0.23 * k, 2.726, -0.938, 0.072, 0.122, 3.722, 0xc27023)
  for (let i = 0; i < 12; i++) b.b(0.834, 2.726, -2.61 + 0.3 * i, 0.453, 0.048, 0.055, 0xb9c2b8)
  b.b(0, 1.756, -2.804, 1.58, 1.36, 0.132, black)
  b.label(0, 2.275, -2.88, 1.279, 0.222, uv.power, pi)
  for (let i = -2; i <= 2; i++) {
    b.c(i * 0.234, 1.664, -2.883, 0.174, 0.657, 0.173, steel)
    for (const y of [1.47, 1.86]) b.c(i * 0.234, y, -2.883, 0.176, 0.093, 0.176, mint, LIT)
  }
}
// Preserve collected objects across waves, and restore them for a fresh run.
export function serviceItems(world: T.Scene, material: T.Material, uv: Labels) {
  let b = new Batch()
  b.ring(0, 0.126, 0, 0.303, 0.303, 0.47, amber, LIT)
  b.b(0, -0.123, 0, 0.056, 0.311, 0.039, amber, LIT)
  for (const h of [-0.234, -0.146]) b.b(0.047, h, 0, 0.103, 0.044, 0.038, amber, LIT)
  b.b(-0.139, -0.088, 0, 0.161, 0.223, 0.043, red, 0, 0, 0, -0.28)
  const key = b.mesh(material)
  key.position.set(-14.92, 5.714, keyPoint.z)
  world.add(key)
  b = new Batch()
  b.b(0, 0, 0, 1.428, 0.981, 0.061, steel)
  for (let j = -5; j <= 5; j++) b.b(0, 0.083 * j, -0.037, 1.392, 0.021, 0.034, 0x817f72)
  b.b(0, 0, -0.078, 0.78, 0.44, 0.05, black)
  b.label(0, 0.04, -0.11, 0.684, 0.309, uv.live, pi)
  b.b(0, -0.179, -0.112, 0.612, 0.033, 0.036, 0xff632e, LIT)
  const shutter = b.mesh(material)
  shutter.position.set(locker.x, 1.668, locker.z - 0.172)
  world.add(shutter)
  return (g: Game) => {
    key.visible = g.task === 'search'
    key.position.y = 5.725 + 0.062 * Math.sin(g.time * 2.83)
    key.rotation.y = pi * 0.5 + 0.7 * Math.sin(g.time * 1.83)
    const remain = g.task === 'open' ? Math.max(0, Math.min(1, (g.notice - 2.76) / 0.64)) : 1
    shutter.scale.y = remain
    shutter.position.y = 1.668 + 0.49 * (1 - remain)
    shutter.visible = remain > 0.005
  }
}
