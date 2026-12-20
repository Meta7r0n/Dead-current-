import { theaterName } from './rialto.ts'
import { undergroundName } from './lower.ts'
// Shared by scene generation, movement, pursuit and the block map. All elevations
// in the simulation are relative to the sidewalk. The render adds ground(x).
import { type Point, type Rect, bounds, auto, rx, onStairs, stairMid } from './block.ts'
import type { Body, Surface, Ledge } from './traverse.ts'
export const DECK = 4.06,
  PITCH = 3.28,
  EDGE = 7.51,
  FACE = 10.35,
  LANDING = 9.14
export const rooms = [
  { side: -1, z: 2, name: 'Night Owl Dispatch' },
  { side: 1, z: 11, name: 'Pharmacy Stockroom' },
]
export const keyPoint = { x: -14.22, z: 2, y: DECK }
export const locker = { x: 4.35, z: -1.68 }
export function roomAt(p: Point) {
  if (
    p.x > FACE - 0.23 &&
    p.x <= rx.back &&
    p.z >= rx.stockNorth &&
    (p.z <= rx.north || (p.z <= rx.south && p.x >= rx.end))
  )
    return rooms[1]
  if (-p.x > FACE - 0.23 && -p.x < 16.12 && Math.abs(p.z - rooms[0].z) < 4.14) return rooms[0]
}
function deck(x: number, z: number, w: number, d: number, h: number, kind: string, label: string): Surface {
  return { x, z, w, d, h, host: { x, z, w, d, h, kind }, label }
}
export const canopies = [-1, 1].map((s) =>
  deck((s * (EDGE + FACE)) / 2, -4.5, FACE - EDGE, 53, DECK, 'awning', 'Awning'),
)
export const offices = [
  deck(-13.1, 2, 6, 8.2, DECK, 'office', rooms[0].name),
  deck(
    (10.1 + rx.back) / 2,
    (rx.stockNorth + rx.south) / 2,
    rx.back - 10.1,
    rx.south - rx.stockNorth,
    DECK,
    'office',
    rooms[1].name,
  ),
]
// Use the very same opening for the ceiling below and the L-shaped floor above.
export const stockFloor = [
  {
    x: (10 + rx.back) / 2,
    z: (rx.stockNorth + rx.north) / 2,
    w: rx.back - 10,
    d: rx.north - rx.stockNorth,
    h: DECK,
  },
  { x: (rx.end + rx.back) / 2, z: stairMid, w: rx.back - rx.end, d: rx.south - rx.north, h: DECK },
]
export const treadRun = (rx.end - rx.start) / rx.steps
export const treads = Array.from({ length: rx.steps }, (_, i) => ({
  x: rx.start + (i + 0.5) * treadRun,
  z: stairMid,
  w: treadRun,
  d: rx.south - rx.north,
  h: (DECK * (i + 1)) / rx.steps,
}))
// Continuous walking height prevents a camera jolt at every nosing.
export const stairHeight = (x: number) =>
  Math.max(0, Math.min(DECK, ((x - rx.start) * DECK) / (rx.end - rx.start)))
const flight = deck(
  (rx.start + rx.end) / 2,
  stairMid,
  rx.end - rx.start,
  rx.south - rx.north,
  DECK,
  'stairs',
  'Pharmacy stairs',
)
export function stepFloor(x: number): Surface {
  return { ...flight, h: stairHeight(x) }
}
export const towers = [
  { side: -1, z: -26, count: 5, name: 'North End' },
  { side: -1, z: 2, count: 5, name: 'Night Owl' },
  { side: -1, z: 16, count: 3, name: 'East End Auto' },
  { side: 1, z: -16, count: 3, name: 'Parking' },
  { side: 1, z: 11, count: 3, name: 'Pharmacy' },
].map((t) => ({
  ...t,
  floors: Array.from({ length: t.count }, (_, i) =>
    deck(
      (t.side * (EDGE + FACE)) / 2,
      t.z,
      FACE - EDGE,
      5.88,
      DECK + (i + 1) * PITCH,
      'escape',
      t.name + ' · L' + (i + 2),
    ),
  ),
}))
export type Tower = (typeof towers)[number]
export const levels = [...canopies, ...offices, ...towers.flatMap((t) => t.floors)]
// One ladder per opening. Each crosses the short side at alternating ends.
// The outer strip stays clear the whole length of Mercer Street.
export const ladders = towers.flatMap((t) => {
  const awning = canopies.find((b) => b.x * t.side > 0)!
  return t.floors.map((high, i) => {
    const dir = i % 2 === 0 ? -1 : 1
    const x = t.side * LANDING,
      z = t.z + dir * 1.86
    const low = i === 0 ? awning : t.floors[i - 1]
    const hole = { x, z, w: 1.26, d: 1.34, h: high.h }
    const plane = z + dir * 0.55
    const approach = t.z + dir * 0.77
    return { tower: t, index: i + 1, dir, x, z, plane, approach, low, high, side: t.side, hole }
  })
})
// The same four plates define the rendered grating, support, overhead clearance
// and ray intersection. No full rectangular collider remains across the hatch.
export const plates = new Map<Surface, Rect[]>([[offices[1], stockFloor]])
for (const l of ladders) {
  const { high: b, hole: q } = l
  const west = b.x - b.w / 2,
    east = b.x + b.w / 2,
    north = b.z - b.d / 2,
    south = b.z + b.d / 2
  const left = q.x - q.w / 2,
    right = q.x + q.w / 2,
    front = q.z - q.d / 2,
    back = q.z + q.d / 2
  const plate = (x1: number, x2: number, z1: number, z2: number) => ({
    x: (x1 + x2) / 2,
    z: (z1 + z2) / 2,
    w: x2 - x1,
    d: z2 - z1,
    h: b.h,
  })
  plates.set(b, [
    plate(west, east, north, front),
    plate(west, east, back, south),
    plate(west, left, front, back),
    plate(right, east, front, back),
  ])
}
const overlaps = (p: Point, b: Rect, r: number) =>
  Math.abs(p.x - b.x) < b.w / 2 + r - 1e-6 && Math.abs(p.z - b.z) < b.d / 2 + r - 1e-6
export type Ladder = (typeof ladders)[number]
export type Ride = { ladder: Ladder; up: boolean }
export type LevelBody = Point & { y: number }
export function upperFloor(p: LevelBody, r: number, top = p.y) {
  if (onStairs(p) || top < DECK - 0.00001 || Math.abs(p.x) < EDGE - r) return
  let floor: Surface | undefined
  for (const b of levels) {
    if (
      b.h <= top + 0.00001 &&
      Math.abs(p.x - b.x) < b.w * 0.5 + r &&
      Math.abs(p.z - b.z) < b.d * 0.5 + r &&
      (!plates.has(b) || plates.get(b)!.some((q) => overlaps(p, q, r))) &&
      (!floor || floor.h < b.h || b.host.kind === 'office')
    )
      floor = b
  }
  return floor
}
export function nearestTower(p: Point) {
  const side = p.x < 0 ? -1 : 1
  return towers
    .filter((t) => t.side === side)
    .reduce((a, b) => (Math.abs(a.z - p.z) < Math.abs(b.z - p.z) ? a : b))
}
export function routeName(p: Body) {
  const lower = undergroundName(p) ?? theaterName(p)
  if (lower) return lower
  if (p.x < -10 && p.x > -18.5 && p.y < DECK && p.z > 9.05) {
    if (p.z < auto.parts) return 'East End · Parts'
    if (p.z > auto.bay) return 'East End · Lift bay'
  }
  if (onStairs(p)) return 'Pharmacy stairs'
  if (p.y < DECK && p.x > 10 && p.x <= rx.back && p.z > rx.storeNorth && p.z < rx.storeSouth)
    return 'Pharmacy'
  if (p.climb?.ride) return p.climb.ride.ladder.tower.name + ' · Ladder'
  if (p.y >= DECK - 0.001) return roomAt(p)?.name ?? upperFloor(p, 0.32)?.label
}
export function ladderTarget(l: Ladder, up: boolean): Ledge {
  return { x: l.x, z: l.approach, surface: up ? l.high : l.low, ride: { ladder: l, up } }
}
export function ladderAt(p: Body, yaw: number) {
  if (!p.grounded || p.climb || p.y < DECK - 0.001) return null
  for (const l of ladders) {
    const up = Math.abs(p.y - l.low.h) < 0.01
    if (!up && Math.abs(p.y - l.high.h) > 0.01) continue
    const along = (p.z - l.tower.z) * l.dir
    if (-Math.cos(yaw) * l.dir < 0.56 || Math.abs(p.x - l.x) > 0.64 || along < 0.28 || along > 2.13) continue
    return ladderTarget(l, up)
  }
  return null
}
const ease = (f: number) => {
  const v = Math.max(0, Math.min(1, f))
  return v * v * (3 - 2 * v)
}
export function rideStep(p: Body) {
  const c = p.climb!,
    { ladder: l } = c.ride!
  const t = c.progress
  // Line up first, then travel vertically inside the cutout until both head
  // and feet clear its rim. Step back onto the unbroken part of the landing.
  const enter = ease(t / 0.2),
    leave = ease((t - 0.8) / 0.2)
  p.x = c.from.x + (l.x - c.from.x) * enter
  p.z = c.from.z + (l.z - c.from.z) * enter + (c.z - l.z) * leave
  const rise = ease((t - 0.21) / 0.58)
  p.y = c.from.y + (c.surface.h - c.from.y) * rise + 0.045 * Math.sin(Math.PI * t)
}
// Catch a running jump at the outside lip, leaving the sidewalk open below.
export function catchAwning(p: Body, dx: number, dz: number, reach: number): Ledge | null {
  const s = Math.sign(p.x),
    len = Math.hypot(dx, dz)
  if (dx * s < 0.32 * len || !len || p.y >= DECK || p.y < 2.25) return null
  const gap = EDGE - 0.32 - Math.abs(p.x)
  if (gap < -0.03 || gap > (reach * dx * s) / len) return null
  const z = p.z + (Math.max(0, gap + 0.27) * dz) / (dx * s)
  if (z < bounds.north + 0.34 || z > bounds.south - 0.34) return null
  return { x: s * (EDGE + 0.52), z, surface: canopies[s === 1 ? 1 : 0] }
}
export type Volume = Rect & { bottom: number }
export const facade: Volume[] = [],
  slabs: Volume[] = []
function wall(s: number, x1: number, x2: number, z1: number, z2: number, bottom = 3.75, h = 30) {
  facade.push({ x: s * (x1 + x2) * 0.5, z: (z1 + z2) * 0.5, w: x2 - x1, d: z2 - z1, h, bottom })
}
for (const { side: s, z } of rooms) {
  wall(s, 10, 10.45, -31, z - 1.28, 3.75, DECK + 2.8)
  wall(s, 10, 10.45, z + 1.28, 22, 3.75, DECK + 2.8)
  if (s > 0) wall(s, 10, 18.5, -31, 22, DECK + 2.8)
  else {
    wall(s, 10, 18.5, -31, -19, DECK + 2.8)
    wall(s, 10, 18.5, -5, 22, DECK + 2.8)
    wall(s, 10, 18.5, -19, -5, 11.1)
  }
  if (s === 1) {
    wall(1, 10.38, 18.5, -31, rx.stockNorth)
    wall(1, 10.38, 18.5, rx.south, 22)
    wall(1, rx.back, 18.5, rx.stockNorth, rx.south)
    // Keep passing players on their side of the stairwell parapet.
    wall(1, 10.38, rx.end, rx.rail, rx.north, DECK, DECK + 1.16)
    wall(1, 10.38, rx.front, rx.north, rx.south)
    wall(1, rx.front, rx.back, rx.stockNorth, rx.stockNorth + 0.76, DECK, DECK + 2.46)
    continue
  }
  wall(s, 10.38, 18.5, -31, -19)
  wall(s, 10.38, 18.5, -5, z - 3.96)
  wall(s, 10, 10.55, -19, -5, DECK + 2.8)
  wall(s, 10.38, 18.5, z + 3.96, 22)
  wall(s, 15.87, 18.5, z - 3.96, z + 3.96)
  // Workbench and shallow banks of cabinets, leaving the centre aisle open.
  wall(s, 14.76, 15.9, z - 2.31, z + 2.31, DECK, DECK + 1.05)
  for (const k of [-1, 1]) wall(s, 11.36, 15.28, z + k * 3.53 - 0.44, z + k * 3.53 + 0.44, DECK, DECK + 2.53)
}
for (const b of levels)
  for (const piece of plates.get(b) ?? [b])
    slabs.push({ ...piece, bottom: b.h - (b.host.kind === 'awning' ? 1.12 : 0.16) })
for (const l of ladders) {
  // Uprights sit inside the short end. The rail either side of the opening
  // keeps a passing player on the outside walkway.
  facade.push({ x: l.x, z: l.plane, w: 1.06, d: 0.074, bottom: l.low.h, h: l.high.h + 0.91 })
  for (const k of [-1, 1])
    facade.push({
      x: l.x + (k * l.hole.w) / 2,
      z: l.z,
      w: 0.056,
      d: l.hole.d,
      bottom: l.high.h,
      h: l.high.h + 0.88,
    })
}
export const upperSolids = [...facade, ...slabs]
export function overhead(p: Body) {
  if (p.climb?.ride) return 32
  if (onStairs(p)) return DECK + 2.72
  if (p.y < DECK - 0.001) return Infinity
  if (roomAt(p)) return DECK + 2.72
  for (const b of slabs)
    if (
      b.h > p.y + 0.01 &&
      Math.abs(b.x - p.x) <= b.w * 0.5 + 0.12 &&
      Math.abs(b.z - p.z) <= b.d * 0.5 + 0.12
    )
      return b.h - 0.23
  return 32
}
export function upperMove(p: Body, dx: number, dz: number, r: number) {
  const origX = p.x,
    origZ = p.z,
    floor = upperFloor(p, r)
  const rail = floor?.host.kind === 'escape' && p.y - floor.h < 0.95 ? floor : undefined
  const collide = (b: Volume) =>
    p.y < b.h - 0.0001 &&
    p.y + 1.56 > b.bottom &&
    Math.abs(p.x - b.x) < b.w / 2 + r - 1e-6 &&
    Math.abs(p.z - b.z) < b.d / 2 + r - 1e-6
  p.x += dx
  if (rail && Math.abs(p.x) < EDGE + r) p.x = Math.sign(origX) * (EDGE + r)
  if (upperSolids.some(collide)) p.x = origX
  p.z = Math.max(bounds.north + r, Math.min(bounds.south - r, p.z + dz))
  if (rail && Math.abs(p.z - rail.z) > rail.d / 2 - r)
    p.z = rail.z + Math.sign(p.z - rail.z) * (rail.d / 2 - r)
  if (upperSolids.some(collide)) p.z = origZ
}

// The exterior route still begins with a vehicle. The interior route uses the pharmacy stairs.
export type Waypoint = Point & { board?: Ledge; fromY?: number }
function bay(l: Ladder, up: boolean): Waypoint {
  return { x: l.x, z: l.approach, board: ladderTarget(l, up), fromY: up ? l.low.h : l.high.h }
}
export function approachVehicle(p: Point, roofs: Surface[]) {
  const candidates = roofs.filter((v) => v.x * p.x > 0)
  const roof = candidates.reduce((a, b) => (Math.abs(a.z - p.z) < Math.abs(b.z - p.z) ? a : b))
  return { x: roof.x - Math.sign(roof.x) * (roof.w / 2 + 0.49), z: roof.z, roof }
}
function vehiclePath(m: Body, dest: Point, roofs: Surface[]): Waypoint {
  const { x, z, roof } = approachVehicle(dest, roofs)
  const here =
    m.grounded && roofs.find((b) => m.x * dest.x > 0 && Math.abs(b.h - m.y) < 0.02 && overlaps(m, b, 0.27))
  if (here) {
    const side = Math.sign(here.x)
    return {
      x: here.x + side * 0.51,
      z: here.z,
      fromY: here.h,
      board: { x: side * (EDGE + 0.52), z: here.z, surface: canopies[side > 0 ? 1 : 0], leap: true },
    }
  }
  return { x, z, fromY: 0, board: { x: roof.x, z: roof.z, surface: roof } }
}
function viaDoor(a: Point, b: Waypoint): Waypoint {
  const ra = roomAt(a),
    rb = roomAt(b)
  const room = ra ?? rb
  if (!room || ra === rb) return b
  const inRoom = !!ra,
    s = room.side
  if (Math.abs(a.z - room.z) > 0.58) return { x: s * (inRoom ? 11.48 : 8.85), z: room.z }
  return { x: s * (inRoom ? 8.85 : 11.48), z: room.z }
}
const foot = { x: rx.start + 1, z: stairMid }
const landing = { x: (rx.end + rx.back) / 2, z: stairMid }
const bend = { x: landing.x, z: 11.7 }
const atLanding = (p: Point) => p.x >= rx.end && p.z > rx.rail - 0.42
export const groundEntrance = (p: Point) => (roomAt(p) === rooms[1] || onStairs(p) ? foot : null)
function insideStock(m: Point, to: Waypoint): Waypoint {
  if (atLanding(m) && to.x < rx.end + 0.34) return bend
  if (atLanding(to) && m.x < rx.end + 0.34) return bend
  return to
}
function alongDeck(m: Point, to: Waypoint): Waypoint {
  const next = viaDoor(m, to)
  if (roomAt(m) === rooms[1]) return insideStock(m, next)
  if (roomAt(m)) return next
  const lane = Math.sign(m.x) * 8.03
  // Approach interior hatches from the middle, never through side rails.
  if (Math.abs(next.z - m.z) > 1.02) {
    if (Math.abs(m.x - lane) > 0.18) return { x: lane, z: m.z }
    return { x: lane, z: next.z }
  }
  return next
}
export function upperRoute(m: Body, p: Body, roofs: Surface[]): Waypoint | null {
  const dest = p.climb ?? p,
    h = p.climb?.surface.h ?? p.y
  const high = h >= DECK - 0.001 ? upperFloor({ x: dest.x, z: dest.z, y: h }, 0.32) : undefined
  const here = m.y >= DECK - 0.001 ? upperFloor(m, 0.27) : undefined
  const stairsTarget = onStairs(dest)
  if (onStairs(m)) {
    if (stairsTarget) return dest
    return high && high.x > 0 ? landing : { x: 9.42, z: stairMid }
  }
  if (!here) return high ? (groundEntrance(dest) ?? vehiclePath(m, dest, roofs)) : null
  if (here === offices[1] && (!high || high.x < 0)) {
    if (m.x < rx.end + 0.34 && m.z < rx.rail) return bend
    if (m.z < rx.north + 0.46) return landing
    return stairsTarget ? dest : foot
  }
  if (here === canopies[1] && stairsTarget) return alongDeck(m, bend)
  const tower = nearestTower(m),
    level = Math.round((here.h - DECK) / PITCH)
  const same = high && high.x * m.x > 0
  const going = same && high.host.kind === 'escape' ? nearestTower(high) : null
  if (level > 0 && (!same || going !== tower || high!.h < here.h)) {
    return bay(ladders.find((l) => l.tower === tower && l.index === level)!, false)
  }
  if (!same) return alongDeck(m, { x: Math.sign(m.x) * 6.26, z: 5.35 })
  if (going && high!.h > here.h) {
    const target = bay(ladders.find((l) => l.tower === going && l.index === level + 1)!, true)
    return level ? target : alongDeck(m, target)
  }
  if (level) return dest
  return alongDeck(m, dest)
}
