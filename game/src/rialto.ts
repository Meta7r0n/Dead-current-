// The lobby and balcony overlap the through-hall. All heights exclude the sidewalk.
import type { Point } from './block.ts'
import type { Body, Surface } from './traverse.ts'
type Position = Point & { y: number }
export const auditorium = 7.5,
  lobby = 4.06,
  split = 2.03,
  foot = -13.9,
  turn = -17.05
export const entrance = { x: -14.25, z: -12.52 }
const west = -18.24,
  east = -10.55,
  left = -15.85,
  right = -12.65
export const flights = [
  { x1: left, x2: right, start: foot, end: turn, low: 0, high: split, n: 11 },
  ...[
    [west, left],
    [right, east],
  ].map(([x1, x2]) => ({ x1, x2, start: turn, end: foot, low: split, high: lobby, n: 11 })),
  { x1: west, x2: -16.05, start: -11.75, end: -6.95, low: lobby, high: auditorium, n: 19 },
]
export const steps = flights.flatMap((f) =>
  Array.from({ length: f.n }, (_, i) => ({
    x: (f.x1 + f.x2) / 2,
    z: f.start + ((i + 0.5) * (f.end - f.start)) / f.n,
    w: f.x2 - f.x1,
    d: Math.abs(f.end - f.start) / f.n,
    h: f.low + ((i + 1) * (f.high - f.low)) / f.n,
    bottom: f.low,
  })),
)
function volume(x1: number, x2: number, z1: number, z2: number, bottom: number, h: number) {
  return { x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: x2 - x1, d: z2 - z1, bottom, h }
}
export const decks = [
  volume(west, east, -18.94, turn, 0, split),
  volume(west, east, foot, -5.18, lobby - 0.26, lobby),
  volume(-16.05, east, -11.75, -5.18, auditorium - 0.24, auditorium),
  volume(west, -16.05, -6.95, -5.18, auditorium - 0.24, auditorium),
]
export const theaterSolids = [
  ...steps,
  ...decks,
  ...[
    [-18.55, west],
    [east, -10],
  ].flatMap(([x1, x2]) => [volume(x1, x2, -19, foot, 0, 11), volume(x1, x2, foot, -5, 3.29, 11)]),
  volume(west, left, foot - 0.13, foot, 0, split),
  volume(right, east, foot - 0.13, foot, 0, split),
  volume(west, east, -19.1, -18.91, 0, 11),
  volume(west, east, -5.18, -5, 0, 11),
  volume(-16.05, east, -12, -11.75, auditorium, 11),
  volume(-12.4, east, -10.85, -5.18, lobby, lobby + 1.22),
  volume(left, right, foot - 0.08, foot, lobby, lobby + 1),
  ...steps
    .filter((q) => q.bottom === split)
    .map((q) =>
      volume(
        q.x < -14.25 ? left - 0.06 : right - 0.06,
        q.x < -14.25 ? left + 0.06 : right + 0.06,
        q.z - q.d / 2,
        q.z + q.d / 2,
        0,
        q.h,
      ),
    ),
  volume(-16.12, -16, -11.75, -6.95, lobby, auditorium),
]
// Regions along the route, from ground level through the two switchbacks.
// An airborne actor keeps the same floor when crossing above a lower room.
export function region(p: Position) {
  if (p.y === undefined || p.x < west || p.x > east || p.z < -18.94 || p.z > -5.18 || p.y < 0) return 0
  if (p.z < turn) return 2
  if (p.z < foot) return p.x < left ? 3 : p.x > right ? 4 : 1
  if (p.y < 2.6) return 0
  if (p.x < -16.05 && p.z >= -11.75) return p.z < -6.95 ? 6 : 7
  return p.y >= 6.65 ? 7 : 5
}
export function theaterName(p: Position) {
  const k = region(p)
  return k === 7
    ? 'Rialto · Auditorium doors'
    : k === 6
      ? 'Rialto · Balcony stairs'
      : k === 5
        ? 'Rialto · Concessions'
        : k
          ? 'Rialto · Grand staircase'
          : undefined
}
export const lockedTheater = (p: Position) => region(p) === 7 && p.z < -10.1 && Math.abs(p.x + 13.32) < 2.15
const host = { x: -14.25, z: -12, w: 8.5, d: 14, h: auditorium, kind: 'rialto' }
function level(k: number, z: number) {
  if (k === 7) return auditorium
  if (k === 5) return lobby
  if (k === 2) return split
  if (!k) return 0
  const f = flights[k === 1 ? 0 : k === 6 ? 3 : 1]
  return f.low + ((z - f.start) * (f.high - f.low)) / (f.end - f.start)
}
export function theaterFloor(p: Position): Surface | undefined {
  const k = region(p)
  if (k) return { ...host, host, h: level(k, p.z), label: theaterName(p)! }
}
// Keep the actor's whole footprint on the correct side of the balustrades.
function allowed(x: number, z: number, r: number, k: number) {
  if (x < west + r || x > east - r || z < -18.91 + r || z > -5.18 - r) return false
  const center = x > left && x < right
  if (z > turn - r && z < foot + r && (Math.abs(x - left) < r + 0.075 || Math.abs(x - right) < r + 0.075))
    return false
  if (k === 1 || !k) return z <= turn || center
  if (z < foot) return k !== 5 || !center
  if (k === 2 || k === 3 || k === 4) return !center
  if (z < foot + r + 0.07 && center) return false
  if (k === 7)
    return x < -16.05 - r - 0.06 || (x > -16.05 + r + 0.06 && z >= -11.75 + r + 0.1) || z >= -6.95 + r + 0.06
  if (k === 6) return x < -16.05 - r - 0.06 || z < -11.75 - r
  if (z >= -11.75 - r && x < -16.05 + r + 0.06 && x >= -16.05 - r - 0.06) return false
  if (z >= -11.75 && x < -16.05) return k === 5 && z < -6.95
  return !(x > -12.4 - r && z > -10.85 - r)
}
export function theaterMove(p: Body, dx: number, dz: number, r: number) {
  const k = region(p)
  // Bypass the street navigation mask only through the central opening.
  if (!k) {
    if (
      p.y < 0 ||
      p.z < foot ||
      p.z >= foot + r + 0.11 ||
      p.x <= left + r + 0.075 ||
      p.x >= right - r - 0.075
    )
      return false
    if (
      p.z >= foot + r &&
      (p.z + dz >= foot + r || p.x + dx <= left + r + 0.075 || p.x + dx >= right - r - 0.075)
    )
      return false
  }
  if (allowed(p.x + dx, p.z, r, k)) p.x += dx
  if (allowed(p.x, p.z + dz, r, k)) p.z += dz
  // Duck under the balcony lip on a sprinting jump down either flight.
  if ((k === 1 && p.z >= foot) || (k === 6 && p.z < -11.75)) {
    const limit = k === 1 ? 1.46 : 5.68
    if (p.y > limit) {
      p.y = limit
      p.vy = Math.min(0, p.vy)
    }
  }
  const h = level(region(p), p.z)
  if (p.grounded || p.y < h) {
    p.y = h
    p.vy = 0
    p.grounded = true
  }
  return true
}

// Corners are inset from the two turn landings so pursuing infected can fan out
// around the middle banister, then rejoin on the concessions level.
const point = (x: number, z: number) => ({ x, z })
const mid = point(-14.25, -18),
  top = point(-17.1, -5.99),
  cross = point(-15.22, -6.02)
const stair = point(-17.1, -12.79),
  aisle = point(-14.1, -12.79)
export function theaterTarget(m: Position, p: Position) {
  const a = region(m),
    b = region(p)
  if (!a) return mid
  if (a === b && a !== 5 && a !== 7) return p
  const up = b > a
  const leftSide = a === 3 || b === 3 || (!(a === 4 || b === 4) && (b >= 6 || (b === 5 ? p.x : m.x) < -14.25))
  const x = leftSide ? -17.1 : -11.65
  const align = (q: Point) => Math.abs(m.x - q.x) < 0.28
  if (a === 1) return up ? mid : entrance
  if (a === 2) {
    const goal = point(up ? x : mid.x, -18)
    return align(goal) ? (up ? point(x, -12.84) : entrance) : goal
  }
  if (a === 3 || a === 4)
    return b >= 5 ? point(a === 3 ? -17.1 : -11.65, -12.84) : point(a === 3 ? -17.1 : -11.65, -18)
  if (a === 5) {
    if (up && align(stair)) return top
    if (m.z > -11.97 && (b !== 5 || p.x < -16.1 !== m.x < -16.1 || (p.x > -12.69 && m.z > -11.15)))
      return m.x < -16.1 ? stair : aisle
    if (b === 5) {
      if (p.z > -11.75 && p.x < -16.1 && !align(stair)) return stair
      if (p.z > -11.75 && m.x < -16.1 && !align(aisle)) return aisle
      if (p.z > -10.92 && m.x > -12.72) return aisle
      return p
    }
    const goal = up ? stair : point(x, -12.79)
    return align(goal) && m.z < -12.15 ? (up ? top : point(x, -18)) : goal
  }
  if (a === 6) return up ? top : stair
  if (b === 7) {
    if (m.x < -15.78 && p.z < -6.6) return cross
    if (p.x < -15.78 && m.z < -6.6) return cross
    return p
  }
  if (m.z < -6.5 && m.x > -16.4) return cross
  return align(top) ? stair : top
}
