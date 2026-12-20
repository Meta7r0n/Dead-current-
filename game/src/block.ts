// Authoritative ground plan, measured in metres. +X east, -Z north.
// Every opening and obstacle is shared by rendering, collision, the map and navigation.
export type Point = { x: number; z: number }
export type Rect = Point & { w: number; d: number; h: number }
export const bounds = { west: -27.5, east: 27.5, north: -31, south: 22 }
// Looking east from Mercer, smaller Z is the shop on the left. The
// stockroom landing wraps around the far end of the right-hand flight.
export const rx = {
  start: 10.62,
  end: 16.34,
  north: 13.52,
  south: 17.28,
  steps: 22,
  back: 18.18,
  front: 10.45,
  rail: 13.24,
  stockNorth: 5.46,
  storeNorth: 4.56,
  storeSouth: 8.84,
}
export const stairMid = (rx.north + rx.south) / 2
export const onStairs = ({ x, z }: Point) => x >= rx.start && x < rx.end && z > rx.north && z < rx.south
export const pharmacyCases = [
  { kind: 'rxShelves', x: 13.68, z: 4.86, w: 6.44, d: 0.6, h: 2.38 },
  { kind: 'rxIsland', x: 13.39, z: 6.98, w: 2.28, d: 0.7, h: 1.22 },
  { kind: 'rxCounter', x: 16.1, z: 6.38, w: 0.88, d: 2.44, h: 1.03 },
  { kind: 'rxDrawers', x: 17.94, z: 6.78, w: 0.48, d: 3.92, h: 2.48 },
]
// The counter has an empty tray. An item system can use this anchor later.
export const pharmacyTray = {
  x: pharmacyCases[2].x,
  z: pharmacyCases[2].z + 0.55,
  y: pharmacyCases[2].h + 0.03,
}
// Looking east from Service Alley, parts are north, repairs south.
// The single deeper bay has its own boundary behind the street cordon.
export const auto = {
  x: -14.25,
  parts: 13.7,
  bay: 18.3,
  back: 26,
  width: 5.96,
  post: 1.77,
  carZ: 22.06,
  rise: 2.03,
}
export const groundLimit = (x: number) => (x < -10 && x > -18.5 ? auto.back : bounds.south)
export const liftPosts = [-1, 1].map((side) => ({
  kind: 'hoist',
  x: auto.x + side * auto.post,
  z: auto.carZ,
  w: 0.57,
  d: 0.7,
  h: 4.16,
}))
export const garageEquipment = [
  { kind: 'toolwall', x: auto.x, z: 9.52, w: 7.72, d: 0.94, h: 1.07 },
  { kind: 'oilRack', x: -17.79, z: 22.88, w: 0.69, d: 3.82, h: 2.25 },
  { kind: 'wheels', x: -10.79, z: 24.99, w: 0.8, d: 0.8, h: 1.43 },
  { kind: 'compressor', x: -10.89, z: 20.49, w: 0.89, d: 1.01, h: 1.75 },
  ...liftPosts,
]
// Raised vehicle and swing arms block shots and jumping while leaving a walkable lane.
export const overheadLift = [
  { x: auto.x, z: auto.carZ, w: 2.04, d: 4.62, bottom: auto.rise + 0.21, h: auto.rise + 0.96 },
  { x: auto.x, z: auto.carZ + 0.17, w: 1.84, d: 2.51, bottom: auto.rise + 0.96, h: auto.rise + 1.52 },
  ...[-1, 1].flatMap((s) => [
    { x: auto.x + s * 1.2, z: auto.carZ, w: 1.23, d: 1.95, bottom: auto.rise - 0.012, h: auto.rise + 0.23 },
    ...[-1.388, 1.471].map((offset) => ({
      x: auto.x + s * 0.98,
      z: auto.carZ + offset,
      w: 0.27,
      d: 0.75,
      bottom: auto.rise,
      h: auto.rise + 0.77,
    })),
  ]),
]
export const doors = [
  { id: 'rialto', side: -1, z: -12, size: 3.8, label: 'Rialto' },
  { id: 'diner', side: -1, z: 2, size: 3.6, label: 'Night Owl' },
  { id: 'auto', side: -1, z: 16, size: 4.6, label: 'Auto shop' },
  { id: 'garage', side: 1, z: -17, size: 8.6, label: 'Parking' },
  { id: 'hotel', side: 1, z: -3, size: 3.6, label: 'Laurel Hotel' },
  { id: 'pharm', side: 1, z: 11, size: 3.8, label: 'Pharmacy' },
]
export const places = [
  { name: 'Mercer Street', short: 'Mercer', x: -0.55, z: 12, yaw: 0, color: '#e8cab1' },
  {
    name: 'Night Owl Diner',
    short: 'Diner',
    x: -14.75,
    z: 3.65,
    yaw: 0.02,
    color: '#7fe2d5',
    arrival: { x: -14.3, z: 6.02, yaw: Math.PI, pitch: -0.255 },
  },
  {
    name: 'Rialto Theatre',
    arrival: { x: 1.25, z: -12, yaw: -Math.PI / 2, pitch: 0.28 },
    short: 'Rialto',
    x: -11.5,
    z: -12,
    yaw: -Math.PI / 2,
    color: '#ffac7e',
  },
  { name: 'Service Alley', short: 'Alley', x: -21.2, z: 12.9, yaw: -0.18, color: '#83c2cb' },
  {
    name: 'East End Auto',
    short: 'Auto',
    x: -11.45,
    z: 16,
    yaw: -Math.PI / 2,
    color: '#c2bd98',
    arrival: { x: -18.97, z: 16, yaw: Math.PI / 2, pitch: 0.015 },
  },
  { name: 'Laurel Hotel', short: 'Hotel', x: 12.75, z: -3.7, yaw: 2.86, color: '#ffb262' },
  {
    name: 'Parking Garage',
    short: 'Garage',
    x: 11.6,
    z: -17,
    yaw: 1.49,
    color: '#9ccaff',
    arrival: { x: 23.72, z: -16.125, yaw: Math.PI / 2, pitch: 0.036 },
  },
  { name: 'Utility Yard', short: 'Yard', x: 20.65, z: 12.8, yaw: 0.21, color: '#e9c86f' },
  {
    name: 'Pharmacy Walk',
    short: 'Walk',
    x: 11.6,
    z: 11,
    yaw: Math.PI / 2,
    color: '#a9e4ae',
    // Field Test frames all three entrances from across Mercer.
    arrival: { x: 0.35, z: 11, yaw: Math.PI / 2, pitch: 0.013 },
  },
]
export function areaAt({ x, z }: Point) {
  if (Math.abs(x) < 10) return 0
  if (x < 0) return x < -18.5 ? 3 : z < -5 ? 2 : z > 9 ? 4 : 1
  return z < -10 ? 6 : x > 18.5 ? 7 : z < 4 ? 5 : 8
}
export const walls: (Rect & {
  finish: 'brick' | 'shop' | 'rear' | 'partition' | 'concrete' | 'stairwell'
})[] = []
function wall(
  x1: number,
  x2: number,
  z1: number,
  z2: number,
  finish: (typeof walls)[number]['finish'] = 'brick',
  h = 4.18,
) {
  walls.push({ x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: x2 - x1, d: z2 - z1, finish, h })
}
wall(-27.5, -10, -31, -19, 'brick', 10)
wall(-27.5, -18.5, 19, 22, 'brick', 10)
wall(10, 27.5, -31, -24, 'concrete', 9)
wall(10, 27.5, 18, 22, 'brick', 9)
// West and east crossings through the bases of the original buildings.
for (const door of doors) {
  const lo = door.z - door.size / 2,
    hi = door.z + door.size / 2
  const left = door.side < 0,
    x1 = left ? -18.5 : 10,
    x2 = left ? -10 : 18.5
  const start = Math.max(door.z - 7, left ? -19 : -24),
    end = Math.min(door.z + 7, left ? 19 : 18)
  if (door.id === 'pharm') {
    wall(10, 18.5, start, rx.storeNorth, 'shop')
    wall(rx.back, 18.5, rx.storeNorth, lo, 'rear')
    // Two cut-throughs into the central passage, including one behind the aisle.
    for (const [l, r] of [
      [10, 10.51],
      [12.58, 14.38],
      [17.36, 18.5],
    ])
      wall(l, r, rx.storeSouth, lo, 'partition')
    wall(10, 18.5, hi, rx.north, 'partition')
    wall(10, 18.5, rx.south, end, 'shop')
    wall(rx.end, 18.5, rx.north, rx.south, 'rear', 4.06)
  } else if (door.id === 'auto') {
    for (const [l, r] of [
      [x1, auto.x - auto.width / 2],
      [auto.x + auto.width / 2, x2],
    ]) {
      wall(l, r, lo - 0.29, lo, 'partition')
      wall(l, r, hi, hi + 0.29, 'partition')
    }
    for (const [l, r] of [
      [x1, x1 + 0.36],
      [x2 - 0.36, x2],
    ]) {
      wall(l, r, 9.05, lo, 'shop')
      wall(l, r, hi, auto.back, 'shop', 5)
    }
    wall(x1, x2, auto.back - 0.3, auto.back, 'concrete', 5)
  } else if (door.id === 'rialto') {
    wall(x1, x2, start, lo, 'stairwell')
    wall(x1, x2, hi, end, 'partition')
  } else {
    for (const front of [true, false]) {
      if (!front && door.id === 'garage') continue
      const x = left === front ? x2 - 0.34 : x1
      wall(x, x + 0.34, start, lo, front ? 'shop' : 'rear')
      wall(x, x + 0.34, hi, end, front ? 'shop' : 'rear')
    }
  }
}
wall(-18.5, -10, -5.04, -4.75, 'partition')
wall(-18.5, -10, 8.75, 9.05, 'partition')
wall(10, 18.5, -10.16, -9.8, 'partition')
wall(10, 18.5, 3.75, 4.08, 'partition')
export const jukebox = { kind: 'jukebox', x: -14.3, z: 8.26, w: 1.12, d: 0.83, h: 1.96 }
export const fitted = [
  ...pharmacyCases,
  ...garageEquipment,
  { kind: 'counter', x: -16.4, z: -1.94, w: 1.12, d: 4.56, h: 1.22 },
  { kind: 'shelf', x: -14.38, z: -4.48, w: 6.88, d: 0.53, h: 2.45 },
  { kind: 'booth', x: -11.52, z: -1.96, w: 2.16, d: 3.17, h: 1.31 },
  { kind: 'booth', x: -11.52, z: 6.12, w: 2.16, d: 3.17, h: 1.31 },
  { kind: 'booth', x: -17.02, z: 6.12, w: 2.14, d: 3.17, h: 1.31 },
  jukebox,
  { kind: 'desk', x: 14.13, z: 1.24, w: 4.71, d: 1.14, h: 1.25 },
  { kind: 'mail', x: 14.19, z: 3.43, w: 5.6, d: 0.55, h: 2.7 },
  { kind: 'sofa', x: 14.35, z: -8.91, w: 3.55, d: 1.1, h: 1.16 },
  { kind: 'table', x: 14.25, z: -6.88, w: 1.9, d: 1, h: 0.67 },
  ...[11.43, 17.05].flatMap((x) =>
    [-6.02, -0.06].map((z) => ({ kind: 'column', x, z, w: 0.78, d: 0.78, h: 4.2 })),
  ),
  ...[17.7, 24.55].flatMap((x) =>
    [-21.2, -12.6].map((z) => ({ kind: 'pillar', x, z, w: 0.95, d: 0.95, h: 4.35 })),
  ),
  { kind: 'island', x: 22.74, z: -3.2, w: 3.5, d: 6.9, h: 3.46 },
  { kind: 'crate', x: 26.38, z: 5.9, w: 2.06, d: 3.14, h: 1.56 },
  { kind: 'crate', x: -26.35, z: -7.8, w: 2.14, d: 3.2, h: 1.56 },
  { kind: 'crate', x: -19.78, z: 8.25, w: 2.46, d: 2.7, h: 1.56 },
  { kind: 'crate', x: -23.75, z: 4.1, w: 1.82, d: 1.77, h: 1.56 },
]
export const portals: Point[] = [
  ...[-8.4, 0, 8.4].flatMap((x) => [-30.4, 21.4].map((z) => ({ x, z }))),
  ...[-9.35, 9.35].flatMap((x) => [-21, -6, 12].map((z) => ({ x, z }))),
  { x: -26.7, z: -18.3 },
  { x: -26.8, z: 17.8 },
  { x: -27, z: 0 },
  { x: 26.7, z: -22.75 },
  { x: 26.7, z: 16.6 },
  { x: 26.7, z: 1.5 },
]
export const ground = (x: number, y = 0) =>
  y < -1.7 ? 0.15 : Math.max(0, Math.min(0.15, (Math.abs(x) - 6.1) * 0.25))
