import type { Point, Rect } from './block.ts'

// Simulation heights are relative to the pavement. The ramp occupies the strip
// beyond the original east boundary, then doubles back underneath the block.
export const P2 = -4.6
export const ramp = {
  top: -16.125,
  end: -6.5,
  half: 1.375,
  edge: 27.5,
  inside: 33,
  outside: 35.75,
  landing: -2.02,
}
export const deck = { west: 10, east: 26.9, north: -23.5, south: 10.5 }
type Location = Point & { y?: number }
// The delivery stair comes down from Service Alley, west of the new mechanical plant.
export const hatch = { lip: -22.5, wall: -18.5, bottom: -16.25, z: -16, half: 1.2, count: 25 }
export const cellar = { west: -20, east: -9.75, north: -19.5, south: -4.5 }
// The end wall of the east spur stays west of the older P2 route (-4.7).
export const shaft = { x: -5.6, z: 2.25, r: 0.615 }
export const inPlant = (p: Location) => below(p) && p.z > cellar.south && p.z < 9 && p.x < -4.79
export const lockedLinks = [
  { x: -18, z: cellar.south, dir: -1, label: 'Block utilities' },
  { x: -20.12, z: 9, dir: 1, label: 'Rialto storage' },
]
export const hatchLane = (z: number, r = 0) => Math.abs(z - hatch.z) <= hatch.half - r + 1e-6
export const onHatchSteps = (p: Location) =>
  p.x > hatch.lip && p.x < hatch.bottom && hatchLane(p.z) && (p.y ?? 0) < 0
export const below = (p: Location) => p.x >= ramp.edge || (p.y ?? 0) < -1.7 || onHatchSteps(p)
export const inCellar = (p: Location) => below(p) && p.x <= cellar.east && p.z <= cellar.south
export const cellarHeight = (x: number) =>
  P2 * Math.min(1, Math.max(0, (x - hatch.lip) / (hatch.bottom - hatch.lip)))
export const hatchMask = { x: -20.34, z: hatch.z, w: 3.68, d: 2.56, h: 1.28, kind: 'hatch' }
export const hatchCover = { x: -20.5, z: hatch.z, w: 4, d: 2.4, bottom: 0, h: 0.16, kind: 'wall' }
export const hatchSteps = Array.from({ length: hatch.count }, (_, i) => {
  const w = (hatch.bottom - hatch.lip) / hatch.count,
    x = hatch.lip + (i + 0.5) * w
  return { x, z: hatch.z, w, d: 2 * hatch.half, h: cellarHeight(x), bottom: P2 - 0.21 }
})
export const cellarProps = [
  { kind: 'kernels', x: -19.38, z: -12.59, w: 1.18, d: 3.4, h: 2.93 },
  { kind: 'syrup', x: -19.38, z: -8.69, w: 1.18, d: 3.62, h: 2.93 },
  { kind: 'candy', x: -16.1, z: -18.88, w: 5.9, d: 1.17, h: 2.93 },
  { kind: 'reels', x: -10.39, z: -16.51, w: 1.16, d: 4.41, h: 2.87 },
  { kind: 'cameras', x: -10.43, z: -12.31, w: 1.24, d: 3.04, h: 1.95 },
  { kind: 'workbench', x: -12.46, z: -5.18, w: 3.97, d: 1.29, h: 1.87 },
  { kind: 'toolbox', x: -15.16, z: -5.15, w: 1.08, d: 0.88, h: 1.28 },
  { kind: 'projector', x: -14.85, z: -10.87, w: 2.97, d: 1.12, h: 2.05 },
  { kind: 'cartons', x: -11.03, z: -8.92, w: 1.62, d: 1.26, h: 1.19 },
]
export const topLane = (z: number, r = 0) => Math.abs(z - ramp.top) <= ramp.half - r + 1e-6
export const rampFloor = ({ x, z }: Point) => {
  if (z <= ramp.top + ramp.half)
    return ramp.landing * Math.max(0, Math.min(1, (x - ramp.edge) / (ramp.inside - ramp.edge)))
  const t = (z - ramp.top - ramp.half) / (ramp.end - ramp.top - 2 * ramp.half)
  return ramp.landing + (P2 - ramp.landing) * Math.min(1, t)
}
export const baseLevel = (p: Location) =>
  !below(p) ? 0 : onHatchSteps(p) ? cellarHeight(p.x) : p.x < ramp.edge ? P2 : rampFloor(p)
export const undergroundName = (p: Location) =>
  p.x < lift.front
    ? 'Freight lift'
    : inCellar(p)
      ? onHatchSteps(p)
        ? 'Rialto · Cellar stairs'
        : 'Rialto · Storage cellar'
      : !below(p)
        ? undefined
        : inPlant(p)
          ? p.x > -14
            ? 'Mercer · Sewer'
            : p.z > 4.9 || p.z < -1
              ? 'B1 · Maintenance hall'
              : 'B1 · Pump room'
          : p.x < -10
            ? 'B1 · Block utilities'
            : p.x < 10
              ? 'Service tunnel'
              : p.x >= ramp.edge
                ? 'P2 · Access ramp'
                : 'P2 · Lower garage'
export const lockedDoor = (p: Location) =>
  below(p) && p.x >= 10 && p.x < 12.18 && Math.abs(p.z - ramp.end) < 1.32
export const stalls = [0, 1].flatMap((side) =>
  Array.from({ length: 10 }, (_, i) => ({
    x: side ? 24.06 : 12.84,
    z: (i < 5 ? -22 : -4.5) + ((i % 5) + 0.5) * 2.7,
    side,
    n: i + 1 + side * 10,
  })),
)
export const parked = [2, 8, 14, 17].map((n, i) => ({
  ...stalls[n - 1],
  kind: 'car',
  w: 4.7,
  d: 2.15,
  h: 1.51,
  paint: [0x9d3729, 0x81948f, 0xd4bd87, 0x285674][i],
}))
export const posts = [15.79, 21.11].flatMap((x) =>
  [-19.3, -11.2, -1.8, 6.3].map((z) => ({ x, z, w: 0.71, d: 0.71, h: 4.38, kind: 'column' })),
)
export const cases = [
  [16.1, -15.6, 1.58, 1.38, 1.26],
  [17.57, -15.39, 1.29, 1.05, 0.83],
  [22.38, -21.89, 1.41, 1.5, 1.62],
  [12.47, -9.87, 1.52, 1.44, 1.03],
  [20.53, -3.2, 1.42, 1.53, 1.43],
  [19.22, 3.68, 1.45, 1.26, 1.62],
  [20.61, 3.54, 1.21, 1.18, 0.94],
  [13.67, 8.53, 1.52, 1.35, 1.38],
].map(([x, z, w, d, h]) => ({ x, z, w, d, h, kind: 'crate' }))
export const lift = { front: -27.5, back: -31.3, z: 16, half: 1.6 }
export const storage = { west: lift.front, east: -10, north: 9, south: 23 }
export const inStorage = (p: Location) => below(p) && p.x <= storage.east && p.z >= storage.north
export const inLiftLane = (z: number, r = 0) => Math.abs(z - lift.z) <= lift.half - r + 1e-6
export const equipment = [
  [-24.3, 9.69, 5.2, 1.35, 3.27, 'rack'],
  [-15.15, 9.69, 6.8, 1.35, 3.27, 'rack'],
  [-23.6, 22.35, 5.6, 1.28, 3.13, 'switchboard'],
  [-16.7, 22.35, 6.4, 1.28, 3.13, 'switchboard'],
  [-21.75, 13.25, 0.78, 0.78, 4.2, 'column'],
  [-15.75, 19.25, 0.78, 0.78, 4.2, 'column'],
  [-21.15, 12.15, 1.62, 1.35, 1.36, 'crate'],
  [-19.66, 12.15, 1.3, 1.3, 0.86, 'crate'],
  [-23.5, 19.67, 1.64, 1.58, 1.27, 'crate'],
  [-15.15, 18.07, 1.62, 1.42, 1.48, 'crate'],
  [-12.55, 12.68, 1.45, 1.44, 0.99, 'crate'],
].map(([x, z, w, d, h, kind]) => ({ x: +x, z: +z, w: +w, d: +d, h: +h, kind: String(kind) }))
export const machinery = [
  { x: -22.95, z: 1.92, w: 2.06, d: 5.56, h: 3.45, kind: 'boilers' },
  { x: -20.78, z: -0.22, w: 2.05, d: 1.51, h: 3.35, kind: 'furnace' },
  { x: -16.16, z: 4.19, w: 3.36, d: 1.37, h: 2.4, kind: 'pumps' },
  { x: -15.17, z: -0.48, w: 2.12, d: 0.91, h: 2.65, kind: 'controls' },
]
export const obstructions = [...posts, ...cases, ...parked, ...equipment, ...cellarProps, ...machinery]
function wall(x1: number, x2: number, z1: number, z2: number, bottom = P2, h = -0.25) {
  return { x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: x2 - x1, d: z2 - z1, h, bottom, kind: 'wall' }
}
const { edge, top, end, half, inside, outside } = ramp
// Each flat landing turns through a quarter circle tangent to both flights.
// The axis-aligned backing walls handle the straights. Project actors onto
// the arc at the corners so they can slide along it even at sprint speed.
export const bendRadius = outside - inside
export const bends = [
  { z: top + half, sign: -1, y: ramp.landing },
  { z: end - half, sign: 1, y: P2 },
]
export function insideBend(p: Point, margin = 0, slide = false) {
  if (p.x <= inside) return true
  for (const bend of bends) {
    const dz = p.z - bend.z
    if (dz * bend.sign <= 0) continue
    const distance = Math.hypot(p.x - inside, dz)
    const limit = bendRadius - margin
    if (distance > limit) {
      if (slide) {
        p.x = inside + ((p.x - inside) * limit) / distance
        p.z = bend.z + (dz * limit) / distance
      }
      return false
    }
  }
  return true
}
export const retaining = [
  wall(9.8, 10, -23.7, -8),
  wall(9.8, 10, -5, 10.7),
  wall(10, 27.1, -23.7, -23.5),
  wall(10, 27.1, 10.5, 10.7),
  wall(26.9, 27.1, -23.5, end - half),
  wall(26.9, 27.1, end + half, 10.5),
]
export const passage = [
  wall(edge, outside + 0.2, top - half - 0.2, top - half, P2, 3.54),
  wall(edge, inside, top + half, top + half + 0.2, P2, 3.54),
  wall(inside - 0.2, inside, top + half, end - half, P2, 1.36),
  wall(outside, outside + 0.2, top - half, end + half, P2, 1.36),
  wall(26.9, inside, end - half - 0.2, end - half, P2, -0.25),
  wall(26.9, outside + 0.2, end + half, end + half + 0.2, P2, -0.25),
]
// Tunnel centerline turns north beneath Mercer Street, then east into P2.
export const serviceFloors = [
  wall(-27.5, -10, 9, 23),
  wall(-10, -1.5, 14.5, 17.5),
  wall(-4.5, -1.5, -5, 14.5),
  wall(-4.5, 10, -8, -5),
]
export const serviceWalls = [
  wall(-27.7, -27.5, 8.8, 14.4),
  wall(-27.7, -27.5, 17.6, 23.2),
  wall(-27.5, -21.12, 8.8, 9),
  wall(-19.12, -10, 8.8, 9),
  wall(-27.5, -10, 23, 23.2),
  wall(-10, -9.8, 8.8, 14.5),
  wall(-10, -9.8, 17.5, 23.2),
  wall(-10, -4.5, 14.3, 14.5),
  wall(-10, -1.3, 17.5, 17.7),
  wall(-4.7, -4.5, -8.2, 14.5),
  wall(-1.5, -1.3, -5, 17.5),
  wall(-4.5, 10, -8.2, -8),
  wall(-1.5, 10, -5, -4.8),
]
export const gates = [wall(-10.36, -9.8, 14.5, 17.5), wall(9.8, 10.36, -8, -5)]
const { west: W, east: E, north: N, south: S } = cellar
const { lip, wall: threshold, bottom, z, half: radius } = hatch
export const cellarWalls = [
  wall(W - 0.18, E + 0.18, N - 0.18, N),
  wall(W - 0.18, -19, S, S + 0.18),
  wall(-17, E + 0.18, S, S + 0.18),
  wall(E, E + 0.18, N, S),
  wall(W - 0.18, W, N, z - radius),
  wall(W - 0.18, W, z + radius, S),
  wall(lip, bottom, z - radius - 0.14, z - radius, P2, 0),
  wall(lip, bottom, z + radius, z + radius + 0.14, P2, 0),
]
export const cellarSlabs = [
  wall(W, E, N, z - radius, -0.37, -0.16),
  wall(W, E, z + radius, S, -0.37, -0.16),
  wall(threshold, E, z - radius, z + radius, -0.37, -0.16),
  wall(W, E, N, S, P2 - 0.21, P2),
]
export const sluices = lockedLinks.map((d) => wall(d.x - 1, d.x + 1, d.z - 0.13, d.z + 0.13, P2, P2 + 2.7))
export const plantFloors = [
  wall(-21.72, -18.52, 4.9, 9),
  wall(-24, -14, -1, 4.9),
  wall(-19.6, -16.4, S, -1),
  wall(-14, -4.85, 0.6, 3.9),
]
const { x: mx, z: mz, r: mr } = shaft
export const plantCeiling = [
  ...plantFloors.slice(0, 3),
  wall(-14, mx - mr, 0.6, 3.9),
  wall(mx + mr, -4.85, 0.6, 3.9),
  wall(mx - mr, mx + mr, 0.6, mz - mr),
  wall(mx - mr, mx + mr, mz + mr, 3.9),
].map((v) => ({ ...v, h: -0.16, bottom: -0.56 }))
export const plantWalls = [
  wall(-21.92, -21.72, 4.9, 8.8),
  wall(-18.52, -18.32, 4.9, 8.8),
  wall(-24.2, -21.72, 4.9, 5.1),
  wall(-18.52, -13.8, 4.9, 5.1),
  wall(-24.2, -24, -1, 4.9),
  wall(-24.2, -19.6, -1.2, -1),
  wall(-16.4, -13.8, -1.2, -1),
  wall(-19.8, -19.6, S + 0.18, -1),
  wall(-16.4, -16.2, S + 0.18, -1),
  wall(-14, -13.8, -1, 0.6),
  wall(-14, -13.8, 3.9, 4.9),
  wall(-14, -4.85, 0.4, 0.6),
  wall(-14, -4.85, 3.9, 4.1),
  wall(-4.85, -4.72, 0.4, 4.1),
]
export const lowerWalls = [...retaining, ...passage, ...serviceWalls, ...cellarWalls, ...plantWalls]
export const landingDoors = [0, P2].map((y) => wall(-27.6, -27.45, 14.4, 17.6, y, y + 3))
export const cabBack = wall(-31.5, -31.3, 14.2, 17.8, P2, 3.1)
export function onLowerPlan(p: Point, margin = 0) {
  if (p.z <= S && p.x <= E)
    return (p.x > lip && p.x < bottom && hatchLane(p.z, margin)) || (p.x >= W && p.z >= N)
  if (p.x < deck.west)
    return (
      (p.x >= lift.back && p.x < lift.front && inLiftLane(p.z)) ||
      plantFloors.some(
        (b) => Math.abs(p.x - b.x) <= b.w / 2 + 1e-6 && Math.abs(p.z - b.z) <= b.d / 2 + 1e-6,
      ) ||
      serviceFloors.some((b) => Math.abs(p.x - b.x) <= b.w / 2 && Math.abs(p.z - b.z) <= b.d / 2)
    )
  if (!insideBend(p, margin)) return false
  const { x, z } = p
  return (
    (x >= deck.west && x <= deck.east && z >= deck.north && z <= deck.south) ||
    (x >= edge && x <= outside && topLane(z)) ||
    (x >= inside && x <= outside && z >= top - half && z <= end + half) ||
    (x >= deck.east && x <= outside && Math.abs(z - end) <= half)
  )
}
// Represent ramp and structural slabs to the ray caster. Thin slices track the
// continuous floor to within two centimetres without affecting movement.
const slopes: (Rect & { bottom: number })[] = []
function flight(x: number, z: number, w: number, d: number, n: number, across: boolean) {
  for (let i = 0; i < n; i++) {
    const p = { x: x + w * (across ? (i + 0.5) / n : 0.5), z: z + d * (across ? 0.5 : (i + 0.5) / n) }
    const h = rampFloor(p)
    slopes.push({ ...p, w: across ? w / n : w, d: across ? d : d / n, h, bottom: h - 0.35 })
  }
}
flight(edge, top - half, inside - edge, 2 * half, 66, true)
flight(inside, top - half, 2 * half, 2 * half, 1, true)
flight(inside, top + half, 2 * half, end - top - 2 * half, 83, false)
// Thin boxes approximate the curved concrete for weapon impacts only.
const bendShots = bends.flatMap(({ z, sign, y }) =>
  Array.from({ length: 32 }, (_, i) => {
    const a = ((i + 0.5) * Math.PI) / 64
    const x = inside + bendRadius * Math.cos(a),
      v = z + sign * bendRadius * Math.sin(a)
    return wall(x - 0.073, x + 0.073, v - 0.073, v + 0.073, y, y + 3.4)
  }),
)
export const deckShots = [
  ...bendShots,
  ...plantCeiling,
  ...plantFloors.map((b) => ({ ...b, bottom: P2 - 0.22, h: P2 })),
  ...sluices.map((b) => ({ ...b, bottom: b.h, h: -0.16 })),
  ...cellarSlabs,
  ...hatchSteps,
  wall(lip - 0.15, lip, z - radius, z + radius, P2, 0),
  cabBack,
  wall(-31.5, -27.5, 14.2, 14.4, P2, 3.1),
  wall(-31.5, -27.5, 17.6, 17.8, P2, 3.1),
  wall(-27.6, -27.4, 14.4, 17.6, P2 + 2.82, 0),
  ...serviceFloors.flatMap((b) => [
    { ...b, bottom: -0.52, h: -0.27 },
    { ...b, bottom: P2 - 0.2, h: P2 },
  ]),
  ...lowerWalls,
  ...slopes,
  wall(10, 27.48, -23.5, 10.5, -0.25, 0),
  wall(10, outside, -23.5, 10.5, P2 - 0.25, P2),
  ...[
    [-23.5, top - half],
    [top + half, 10.5],
  ].map(([a, b]) => wall(edge, edge + 0.15, a, b, 0, 3.6)),
]
