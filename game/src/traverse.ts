import { region, theaterFloor, theaterMove, theaterSolids } from './rialto.ts'
import type { Freight } from './freight.ts'
import {
  equipment,
  machinery,
  sluices,
  cellarProps,
  hatch,
  hatchLane,
  hatchMask,
  onHatchSteps,
  cellarHeight,
  gates,
  lift,
  inLiftLane,
  insideBend,
  below,
  baseLevel,
  topLane,
  ramp,
  lowerWalls,
  P2,
  parked,
  posts,
  cases,
} from './lower.ts'
import {
  DECK,
  EDGE,
  upperMove,
  stairHeight,
  stepFloor,
  upperFloor,
  catchAwning,
  rideStep,
  overhead,
  facade,
  type Ride,
} from './upper.ts'
import {
  type Point,
  type Rect,
  ground,
  areaAt,
  groundLimit,
  auto,
  overheadLift,
  rx,
  onStairs,
  bounds,
  fitted,
  walls,
} from './block.ts'
export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
export const props = [
  { kind: 'car', x: 14.03, z: -21.29, w: 2.15, d: 4.7, h: 1.5 },
  { kind: 'car', x: 21.33, z: -21.29, w: 2.15, d: 4.7, h: 1.5 },
  { kind: 'car', x: 26.02, z: 11.63, w: 2.15, d: 4.7, h: 1.5 },
  { kind: 'bin', x: -26.45, z: 11.76, w: 1.65, d: 3.3, h: 1.4 },
  { kind: 'bin', x: 19.54, z: 5.47, w: 1.65, d: 3.3, h: 1.4 },
  { kind: 'truck', x: 4.35, z: 1.2, w: 2.55, d: 5.75, h: 2.55 },
  { kind: 'wreck', x: -3.65, z: -8.6, w: 2.2, d: 4.9, h: 1.52 },
  { kind: 'car', x: -5.1, z: 8.6, w: 2.15, d: 4.7, h: 1.5 },
  { kind: 'car', x: 5, z: -20.8, w: 2.15, d: 4.7, h: 1.5 },
  { kind: 'wreck', x: 4.9, z: 17.3, w: 2.2, d: 4.9, h: 1.5 },
  { kind: 'truck', x: -4.9, z: -25, w: 2.55, d: 5.75, h: 2.55 },
  { kind: 'divider', x: 2.6, z: -10.4, w: 4.2, d: 0.66, h: 0.86 },
  { kind: 'divider', x: -0.5, z: -22.5, w: 3.5, d: 0.66, h: 0.86 },
  { kind: 'divider', x: -0.5, z: 18.7, w: 4, d: 0.66, h: 0.86 },
  { kind: 'bin', x: -8.94, z: -2.6, w: 1.65, d: 3.3, h: 1.4 },
  { kind: 'bin', x: -19.48, z: -6, w: 1.65, d: 3.3, h: 1.4 },
]
export const poles = [
  [-7.12, 15],
  [7.12, 7.35],
  [-7.12, -2],
  [7.12, -10.1],
  [-7.12, -18.6],
  [7.12, -26],
]
export const blocks = [
  ...props,
  hatchMask,
  ...poles.map(([x, z]) => ({ x, z, w: 0.4, d: 0.4, h: 8, kind: 'pole' })),
  ...walls.map((w) => ({ ...w, kind: w.finish === 'stairwell' ? 'stairwell' : 'wall' })),
  ...fitted,
]
export function nearBlock(x: number, z: number, r: number, b: Rect) {
  return Math.abs(x - b.x) < b.w / 2 + r && Math.abs(z - b.z) < b.d / 2 + r
}

// Navigation sees one footprint per object. Movement and hit tests see the actual tiers.
type Host = Rect & { kind: string }
export type Surface = Rect & { host: Host; label: string }
export type Body = Point & { y: number; vy: number; grounded: boolean; climb: Climb | null }
export type Ledge = Point & { surface: Surface; ride?: Ride; leap?: boolean }
export type Climb = Ledge & { from: Point & { y: number }; progress: number; duration: number }
const names: Record<string, string> = {
  crate: 'Crate',
  bin: 'Dumpster',
  counter: 'Counter',
  desk: 'Front desk',
  divider: 'Barrier',
  sofa: 'Sofa',
  table: 'Table',
}
export const surfaces: Surface[] = blocks.flatMap((host: Host) => {
  const { x, z, w, d, kind } = host
  function part(z1: number, z2: number, h: number, label: string) {
    return { host, x, z: z + (z1 + z2) * 0.5, w, d: z2 - z1, h, label }
  }
  // All intact sedans face north. Utility vans face south, with a higher rear box.
  if (kind === 'car')
    return [
      part(-d / 2, -0.87, 0.925, 'Hood'),
      part(-0.87, 1.14, 1.51, 'Car roof'),
      part(1.14, d / 2, 0.978, 'Trunk'),
    ]
  if (kind === 'truck')
    return [
      part(-d / 2, -0.89, 2.63, 'Van roof'),
      part(-0.89, 1.23, 2.31, 'Cab roof'),
      part(1.23, d / 2, 1.404, 'Hood'),
    ]
  return [{ ...host, host, label: names[kind] ?? '' }]
})
export const undergroundSurfaces: Surface[] = [
  ...[...lowerWalls, ...machinery, ...equipment, ...cellarProps, ...posts, ...cases].map((host) => ({
    ...host,
    host,
    h: host.kind === 'wall' ? host.h : P2 + host.h,
    label: host.kind === 'crate' ? 'Crate' : '',
  })),
  ...parked.flatMap((host) => {
    const dir = host.side ? -1 : 1
    return [
      [-1.745, 1.21, 0.978, 'Trunk'],
      [-0.135, 2.01, 1.51, 'Car roof'],
      [1.61, 1.48, 0.925, 'Hood'],
    ].map(([offset, width, height, label]) => ({
      host,
      x: host.x + dir * Number(offset),
      z: host.z,
      w: Number(width),
      d: host.d,
      h: P2 + Number(height),
      label: String(label),
    }))
  }),
]
const walkableTops = surfaces.filter((s) => s.label)
const EPS = 1e-6
// Distance to a footprint along a ray. An origin exactly touching a side can move away freely.
function entry(a: Point, ix: number, iz: number, b: Rect, r: number) {
  const ax = (b.x - b.w / 2 - r - a.x) * ix,
    bx = (b.x + b.w / 2 + r - a.x) * ix,
    az = (b.z - b.d / 2 - r - a.z) * iz,
    bz = (b.z + b.d / 2 + r - a.z) * iz
  const lo = Math.max(0, Math.min(ax, bx), Math.min(az, bz))
  return lo <= Math.min(Math.max(ax, bx), Math.max(az, bz)) ? lo : Infinity
}
export function clear(a: Point, b: Point, r: number, above = 0) {
  const ix = 1 / (b.x - a.x || 1e-9),
    iz = 1 / (b.z - a.z || 1e-9)
  if (below(a) || below(b)) {
    // Each stair mouth joins the two navigation grids at the street.
    if (below(a) !== below(b)) {
      const upper = below(a) ? b : a,
        lower = below(a) ? a : b
      if (
        upper.x <= hatch.lip &&
        lower.x > hatch.lip &&
        lower.x < hatch.bottom &&
        hatchLane(a.z, r) &&
        hatchLane(b.z, r)
      )
        return true
      return upper.x >= 26.85 && lower.x >= ramp.edge && topLane(a.z, r) && topLane(b.z, r)
    }
    for (const o of undergroundSurfaces) {
      if (o.label && above < 0 && o.h <= above) continue
      if (entry(a, ix, iz, o, r) <= 1) return false
    }
    return true
  }
  if (region(a as Body) || region(b as Body)) {
    for (const o of theaterSolids)
      if (o.h > above + 1 && o.bottom < above + 1 && entry(a, ix, iz, o, r) <= 1) return false
    return true
  }
  if (above >= DECK) {
    for (const b of facade)
      if (b.bottom <= above + 1.42 && b.h > above && entry(a, ix, iz, b, r) <= 1) return false
    return true
  }
  for (const o of above > 0 ? surfaces : blocks) {
    if (o.h > above && entry(a, ix, iz, o, r) <= 1) return false
  }
  return true
}
export function feet(p: Point, r: number, top = Infinity): Surface | undefined {
  if (below(p)) {
    let floor: Surface | undefined
    for (const b of undergroundSurfaces)
      if (b.label && b.h <= top + EPS && b.h > (floor?.h ?? P2) && nearBlock(p.x, p.z, r - EPS, b)) floor = b
    return floor
  }
  const theater = theaterFloor(p as Body)
  if (theater) return theater
  if (onStairs(p)) return stepFloor(p.x)
  if (top >= DECK && Number.isFinite(top)) {
    const upper = upperFloor({ ...p, y: top }, r)
    if (upper) return upper
  }
  let floor: Surface | undefined
  for (const b of walkableTops) {
    if (b.h <= top + EPS && b.h > (floor?.h ?? 0) && nearBlock(p.x, p.z, r - EPS, b)) floor = b
  }
  return floor
}
function solid(b: Surface, y: number) {
  return !b.label || b.h > y + EPS
}
export function move(p: Body, dx: number, dz: number, r: number, freight?: Freight, passenger = false) {
  // Keep both directions on a continuous slope, including the shallow
  // upper treads where the camera still sees the street.
  const stairs = onHatchSteps(p)
  if (
    stairs ||
    (freight?.hatchOpen && p.x <= hatch.lip + 0.055 && p.x + dx > hatch.lip && hatchLane(p.z, r) && p.y >= 0)
  ) {
    p.x += dx
    p.z = clamp(p.z + dz, hatch.z - hatch.half + r, hatch.z + hatch.half - r)
    p.y = cellarHeight(p.x)
    p.grounded = true
    p.vy = 0
    return
  }
  // Keep the car inaccessible at an empty landing. Players can walk through
  // either open shutter. Infected approach the sill and use the tunnel.
  if (p.x + dx < lift.front + r && inLiftLane(p.z, r) && passenger && freight?.docked(below(p) ? P2 : 0)) {
    p.x = Math.max(lift.back + r, p.x + dx)
    p.z = clamp(p.z + dz, lift.z - lift.half + r, lift.z + lift.half - r)
    return
  }
  // A grounded actor follows the flight in either direction. Free movement
  // and gravity stay active in midair, including jumps across the top step.
  if (below(p)) {
    const old = baseLevel(p)
    p.x = Math.max(lift.front + r, p.x + dx)
    if (!freight?.hatchOpen && hatchLane(p.z) && p.x < hatch.bottom && p.x > hatch.lip) p.x = hatch.bottom
    if (!freight?.linked)
      for (const b of gates)
        if (nearBlock(p.x, p.z, r - EPS, b)) p.x = b.x + Math.sign(p.x - b.x) * (b.w / 2 + r)
    // The upper end has no invisible lip when walking back into P1.
    if (p.x < ramp.edge && topLane(p.z, r) && p.y > -1.7 && old > -1.7) {
      if (p.grounded || p.y < 0) p.y = 0
      groundMove(p, 0, dz, r)
      return
    }
    for (const b of undergroundSurfaces)
      if (solid(b, p.y) && nearBlock(p.x, p.z, r - EPS, b)) p.x = b.x + Math.sign(p.x - b.x) * (b.w / 2 + r)
    p.z += dz
    for (const b of undergroundSurfaces)
      if (solid(b, p.y) && nearBlock(p.x, p.z, r - EPS, b)) p.z = b.z + Math.sign(p.z - b.z) * (b.d / 2 + r)
    if (!freight?.sewerOpen)
      for (const b of sluices)
        if (nearBlock(p.x, p.z, r - EPS, b)) p.z = b.z + Math.sign(p.z - b.z) * (b.d / 2 + r)
    if (!freight?.linked)
      for (const b of gates)
        if (nearBlock(p.x, p.z, r - EPS, b)) p.z = b.z + Math.sign(p.z - b.z) * (b.d / 2 + r)
    insideBend(p, r, true)
    const floor = baseLevel(p)
    if ((p.grounded && p.y <= old + EPS) || p.y < floor) {
      p.y = floor
      p.vy = 0
      p.grounded = true
    }
    return
  }
  if (theaterMove(p, dx, dz, r)) return
  const wasOn = onStairs(p)
  if (wasOn) {
    p.x += dx
    p.z = clamp(p.z + dz, rx.north + r, rx.south - r)
  } else if (p.y >= DECK) upperMove(p, dx, dz, r)
  else groundMove(p, dx, dz, r)
  if (wasOn || onStairs(p)) {
    const h = stairHeight(p.x)
    if (p.grounded || p.y <= h) {
      p.y = h
      p.vy = 0
      p.grounded = true
    }
  }
}
function groundMove(p: Body, dx: number, dz: number, r: number) {
  const { north, east, west } = bounds
  // Resolve each axis against overhead steel too when jumping into the bay.
  const px = p.x,
    pz = p.z
  const blocked = () =>
    p.y > 0.36 &&
    p.z >= auto.bay &&
    p.x < -10 &&
    overheadLift.some((o) => p.y + 1.6 > o.bottom && nearBlock(p.x, p.z, r, o))
  const open = topLane(p.z, r)
  p.x = clamp(p.x + dx, west + r, open ? east + 0.25 : east - r)
  if (blocked()) p.x = px
  if (p.y > 1.56 && Math.abs(p.x) < 10 && Math.abs(p.x) > EDGE - r) p.x = Math.sign(p.x) * (EDGE - r)
  for (const b of surfaces)
    if (solid(b, p.y) && nearBlock(p.x, p.z, r - EPS, b)) p.x = b.x + (p.x > b.x ? 1 : -1) * (b.w / 2 + r)
  if (p.x > east - r) {
    p.z = clamp(p.z + dz, ramp.top - ramp.half + r, ramp.top + ramp.half - r)
    if (p.x >= east && p.grounded) p.y = baseLevel(p)
    return
  }
  p.z = clamp(p.z + dz, north + r, groundLimit(p.x) - r)
  if (blocked()) p.z = pz
  for (const b of surfaces)
    if (solid(b, p.y) && nearBlock(p.x, p.z, r - EPS, b)) p.z = b.z + (p.z > b.z ? 1 : -1) * (b.d / 2 + r)
}
// Only the first surface in the direction of travel can be grabbed. Check the full
// body-width approach so a corner cannot pull the player through an adjacent wall.
export function ledge(p: Body, dx: number, dz: number, r = 0.32, reach = 0.83, maxRise = 1.68): Ledge | null {
  if (onHatchSteps(p) || p.y >= DECK || onStairs(p) || region(p)) return null
  const set = below(p) ? undergroundSurfaces : surfaces
  const lip = below(p) ? null : catchAwning(p, dx, dz, reach)
  if (lip && lip.surface.h - p.y <= maxRise) return lip
  const len = Math.hypot(dx, dz)
  if (len < 0.001) return null
  dx /= len
  dz /= len
  const ix = 1 / (dx || 1e-9),
    iz = 1 / (dz || 1e-9)
  let first: Surface | undefined,
    dist = reach
  for (const b of set) {
    if (!solid(b, p.y)) continue
    const t = entry(p, ix, iz, b, r - EPS)
    if (t < dist) {
      first = b
      dist = t
    }
  }
  if (!first?.label || first.h - p.y > maxRise + EPS) return null
  const b = first
  const inset = (c: number, s: number, a: number) =>
    c + clamp(a - c, -Math.max(0, s / 2 - r - 0.055), Math.max(0, s / 2 - r - 0.055))
  const x = inset(b.x, b.w, p.x + dx * (dist + r + 0.39))
  const z = inset(b.z, b.d, p.z + dz * (dist + r + 0.39))
  if ((x - p.x) * dx + (z - p.z) * dz < 0.48 * Math.hypot(x - p.x, z - p.z)) return null
  if (
    !below(p) &&
    (x < bounds.west + r || x > bounds.east - r || z < bounds.north + r || z > bounds.south - r)
  )
    return null
  for (const other of set) {
    if (other === b || !solid(other, p.y)) continue
    if (entry(p, 1 / (x - p.x || 1e-9), 1 / (z - p.z || 1e-9), other, r - EPS) <= 1) return null
  }
  return { x, z, surface: b }
}
export function startClimb(body: Body, to: Ledge, duration: number) {
  body.climb = { ...to, from: { x: body.x, y: body.y, z: body.z }, progress: 0, duration }
  body.grounded = false
  body.vy = 0
}
const smooth = (f: number) => {
  const u = clamp(f, 0, 1)
  return u * u * (3 - 2 * u)
}
export function stepClimb(body: Body, dt: number) {
  const c = body.climb!
  c.progress = Math.min(1, c.progress + dt / c.duration)
  const t = c.progress
  if (c.leap) {
    const travel = smooth(t)
    body.x = c.from.x + (c.x - c.from.x) * travel
    body.z = c.from.z + (c.z - c.from.z) * travel
    body.y = c.from.y + (c.surface.h - c.from.y) * smooth(t / 0.79) + 0.34 * Math.sin(t * Math.PI)
  } else if (c.ride) rideStep(body)
  else {
    const pull = smooth((t - 0.33) / 0.67)
    body.x = c.from.x + (c.x - c.from.x) * pull
    body.z = c.from.z + (c.z - c.from.z) * pull
    body.y = c.from.y + (c.surface.h - c.from.y) * smooth(t / 0.72) + 0.064 * Math.sin(t * Math.PI)
  }
  if (t < 1) return false
  body.y = c.surface.h
  body.climb = null
  body.grounded = true
  body.vy = 0
  return true
}
// Street jumps keep their old impulse. Only roofed spaces have a low ceiling.
function ceiling(p: Body) {
  if (p.x < lift.front + 0.4 && inLiftLane(p.z)) return baseLevel(p) + 2.64
  if (below(p)) return Math.min(2.81, baseLevel(p) + 3.59)
  const k = region(p)
  if (k) return k === 5 && p.z > -12 ? 7.24 : 10.96
  const cap = overhead(p)
  if (cap !== Infinity) return cap + ground(p.x, p.y)
  if (
    p.x > 9.5 &&
    p.x < 10.58 &&
    ((p.z >= rx.storeNorth && p.z <= rx.storeSouth) || (p.z >= rx.north && p.z <= rx.south))
  )
    return 2.6
  const a = areaAt(p)
  if (a === 4 && p.z > auto.bay) {
    let cap = 3.15
    for (const b of overheadLift)
      if (nearBlock(p.x, p.z, 0.325, b)) cap = Math.min(cap, b.bottom + ground(p.x, p.y) - 0.065)
    return cap
  }
  if (a === 6) return 2.82
  if (a === 5 || a === 1) return 2.62
  if (a !== 0 && a !== 7 && a !== 3) return 2.76
  if (a === 0 && Math.abs(p.x) > 7.33) return 2.98
  return 30
}
export function limitEye(p: Body, eye: number) {
  return Math.max(0.89, Math.min(eye, ceiling(p) - ground(p.x, p.y) - p.y))
}
export function gravity(p: Body, dt: number, r: number) {
  const oldY = p.y
  p.vy -= 18 * dt
  p.y += p.vy * dt
  const support = feet(p, r, oldY)
  const floor = support?.h ?? baseLevel(p)
  const cap = Math.max(floor, ceiling(p) - 1.58)
  if (p.y > cap && p.vy > 0) {
    p.y = Math.max(oldY, cap)
    p.vy = 0
  }
  p.grounded = p.y <= floor
  if (p.grounded) {
    p.y = floor
    p.vy = 0
  }
}
