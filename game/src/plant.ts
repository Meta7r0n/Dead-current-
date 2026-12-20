import * as T from 'three'
import { Batch, BRICK, STONE, LIT, type Vec } from './art.ts'
import { P2, lockedLinks, plantWalls, plantFloors, plantCeiling, shaft } from './lower.ts'
import type { Freight } from './freight.ts'

type Sign = (k: string, x: number, y: number, z: number, w: number, h: number, yaw?: number) => void
type Glow = (x: number, y: number, z: number, size: number, color: number, strength: number) => void
const f = P2 + 0.15,
  pi = Math.PI,
  q = pi / 2,
  iron = 0x374145,
  black = 0x11191d,
  steel = 0x97a7a6,
  rust = 0x9e5432,
  red = 0xc64128,
  cream = 0xe9d8b5,
  gold = 0xefad32,
  green = 0x21665e,
  blue = 0x23526a,
  amber = 0xffce7a,
  mint = 0x69ffe0

// Work in metres above the common B1 slab. Keep moving parts out of the masonry batch.
export function buildPlant(world: T.Scene, m: T.ShaderMaterial, glow: Glow, sign: Sign) {
  const b = new Batch()
  const plate: Sign = (k, x, y, z, w, h, yaw) => sign(k, x, f + y, z, w, h, yaw)
  function lamp(x: number, z: number, h: number, c: number, turn = 0) {
    b.frame(x, h, z, turn, () => {
      b.b(0, 0, 0, 1.26, 0.15, 0.37, iron)
      for (const s of [-1, 1]) b.b(0, -0.09, 0.094 * s, 1.12, 0.054, 0.071, c, LIT)
      for (const s of [-1, 1]) b.c(s * 0.47, 0.36, 0, 0.034, 0.76, 0.034, steel)
    })
    glow(x, f + h - 0.17, z, 2.45, c, 0.32)
  }
  for (const w of plantWalls) b.b(w.x, 2.08, w.z, w.w, 4.16, w.d, 0x714838, BRICK)
  for (const w of plantCeiling)
    b.b(w.x, (w.h + w.bottom) / 2 - P2, w.z, w.w, w.h - w.bottom, w.d, 0x363d40, STONE)
  for (const w of plantFloors) b.b(w.x, -0.11, w.z, w.w, 0.22, w.d, 0x595e59, STONE)
  // Double-pocket gates. Both controls release a single interlock, independent of P2.
  const leaves = [-1, 1].map((s) => {
    const leaf = new Batch()
    for (const d of lockedLinks) {
      leaf.frame(d.x + s * 0.5, 0, d.z, 0, () => {
        leaf.b(0, 1.31, 0, 1, 2.62, 0.165, green, STONE)
        leaf.b(-s * 0.446, 1.33, 0, 0.075, 2.56, 0.21, steel)
        for (const side of [-1, 1]) {
          leaf.b(0, 1.95, side * 0.092, 0.75, 0.55, 0.044, black)
          for (let j = -2; j <= 2; j++) leaf.b(j * 0.134, 1.95, side * 0.126, 0.028, 0.48, 0.027, steel)
          for (let i = 0; i < 4; i++) leaf.b(0, 0.43 + i * 0.18, side * 0.086, 0.64, 0.053, 0.041, iron)
          leaf.b(-s * 0.31, 1.19, side * 0.129, 0.053, 0.39, 0.067, gold)
          leaf.b(-s * 0.215, 1.57, side * 0.112, 0.195, 0.061, 0.041, 0xff331b, LIT)
        }
      })
    }
    const obj = leaf.mesh(m)
    obj.position.y = f
    world.add(obj)
    return { obj, s }
  })
  for (const [i, d] of lockedLinks.entries()) {
    b.b(d.x, 3.37, d.z, 2.12, 1.47, 0.3, iron)
    b.b(d.x, 2.66, d.z, 2.24, 0.16, 0.46, black)
    for (const s of [-1, 1]) {
      const x = d.x + s * 1.025
      b.b(x, 1.35, d.z, 0.129, 2.7, 0.46, iron)
      for (let j = 0; j < 10; j++) b.b(x, 0.155 + j * 0.18, d.z, 0.14, 0.083, 0.47, j % 2 ? gold : black)
      b.b(x, 2.3, d.z, 0.147, 0.315, 0.478, mint, LIT)
    }
    plate('access', d.x, 3.03, d.z + 0.21 * d.dir, 2.24, 0.43, i ? 0 : pi)
    plate('door' + (1 - i), d.x, 3.03, d.z - 0.21 * d.dir, 2.12, 0.43, i ? pi : 0)
  }
  // Repeated arched brick lining, iron ribs, wet invert and transverse grates.
  // Local +Z is the run of each hall. At the T, the east arm runs along world +X.
  function hall(x: number, z: number, len: number, angle: number, width: number) {
    b.frame(x, 0, z, angle, () => {
      const r = width / 2,
        spring = 2.04
      function pt(i: number, h: number, rad = r): Vec {
        return [Math.cos((i * pi) / 14) * rad, spring + Math.sin((i * pi) / 14) * rad, h]
      }
      for (let j = 0; j < 14; j++) {
        const [a, h] = pt(j + 0.5, 0)
        // Terminate the crown at the manhole collar. The other passages
        // retain a continuous brick vault all the way to their doors.
        const end = angle === q && j >= 5 && j < 9 ? shaft.x - shaft.r - x : len
        b.panel(pt(j, 0), pt(j + 1, 0), pt(j + 1, end), pt(j, end), [-a, spring - h, 0], 0x80523c, BRICK)
      }
      b.b(0, 0.007, len / 2, 0.72, 0.012, len, 0x193938, 10)
      for (let j = 0; j < len / 0.195 - 1; j++) b.b(0, 0.031, 0.092 + j * 0.195, 0.76, 0.036, 0.041, iron)
      for (const s of [-1, 1]) {
        b.b(s * 0.399, 0.033, len / 2, 0.052, 0.066, len, steel)
        b.b(s * 1.02, 0.008, len / 2, 0.058, 0.012, len, gold)
        b.b(s * (r - 0.073), 0.176, len / 2, 0.151, 0.352, len, 0x444b48, STONE)
        for (let j = 0; j < 3; j++) {
          const dx = s * (r - 0.169),
            y = s > 0 ? 0.68 + 0.364 * j : 1.4 + 0.137 * j,
            diam = s > 0 ? 0.239 : 0.076
          b.c(dx, y, len / 2, diam, len, diam, s > 0 ? [rust, iron, green][j] : steel, 0, q)
          for (let k = 0.33; k < len; k += 1.58) b.c(dx, y, k, diam + 0.05, 0.077, diam + 0.05, iron, 0, q)
        }
      }
      const count = Math.ceil(len / 2.35)
      for (let i = 0; i <= count; i++) {
        const at =
          angle === q && i === count ? shaft.x - shaft.r - x - 0.09 : 0.12 + ((len - 0.24) * i) / count
        for (let j = 0; j < 14; j++)
          b.line(pt(j, at, r - 0.05), pt(j + 1, at, r - 0.05), 0.143, iron, 0, true)
        for (const s of [-1, 1]) {
          b.b(s * (r - 0.044), 1.02, at, 0.125, 2.04, 0.17, iron)
          b.b(s * (r - 0.088), 0.51, at, 0.18, 0.148, 0.235, steel)
        }
      }
    })
  }
  hall(-20.12, 4.9, 4.1, 0, 3.2)
  hall(-18, -4.5, 3.5, 0, 3.2)
  hall(-14, 2.25, 9.15, q, 3.3)
  lamp(-20.12, 6.85, 3.02, amber)
  lamp(-18, -2.73, 3.02, amber)
  lamp(-20.9, 3.35, 3.37, amber, q)
  lamp(-16.04, 2.29, 3.39, mint, q)
  lamp(-11.78, 2.25, 3.02, mint, q)
  lamp(-7.79, 2.25, 3.02, amber, q)
  // Direction signs are suspended just inside each arch.
  plate('theatre', -18, 2.73, -0.914, 2.2, 0.457)
  plate('freight', -20.12, 2.73, 4.823, 2.42, 0.462, pi)
  plate('street', -14.098, 2.71, 2.25, 2.36, 0.49, -q)
  plate('return', -13.9, 2.71, 2.25, 2.34, 0.49, q)
  plate('way', -20.12, 2.73, 5.037, 2.47, 0.452)
  plate('left', -18, 2.73, -1.104, 2.28, 0.452, pi)
  plate('pump', -23.94, 3.38, 1.92, 3.65, 0.52, q)
  for (const [x, z, ry] of [
    [-18, -1, 0],
    [-20.12, 4.9, 0],
    [-14, 2.25, q],
  ]) {
    b.frame(x, 0, z, ry, () => {
      b.b(0, 3.32, 0, 3.19, 1.57, 0.107, iron)
      b.b(0, 2.51, 0, 3.18, 0.091, 0.18, gold)
    })
  }
  // Cable tray, pipe headers and hangers over the machinery.
  for (let j = 0; j < 4; j++) b.c(-19, 3.55, 1.07 + j * 0.122, 0.073, 9.78, 0.073, steel, 0, 0, 0, q)
  for (let j = 0; j < 7; j++) {
    const x = -23.52 + j * 1.5
    b.b(x, 3.46, 1.25, 0.089, 0.081, 0.74, iron)
    for (const k of [0.94, 1.57]) b.c(x, 3.74, k, 0.028, 0.54, 0.028, steel)
  }
  for (const z of [3.85, 4.34]) {
    b.c(-19.15, 3.05, z, 0.281, 8.8, 0.281, z < 4 ? green : rust, 0, 0, 0, q)
    for (let j = 0; j < 6; j++) b.c(-23 + j * 1.52, 3.05, z, 0.355, 0.085, 0.355, steel, 0, 0, 0, q)
  }
  function wheel(x: number, y: number, z: number) {
    b.c(x, y, z - 0.094, 0.049, 0.29, 0.049, steel, 0, q)
    b.ring(x, y, z, 0.411, 0.411, 0.144, red)
    for (let j = 0; j < 3; j++) b.b(x, y, z, 0.323, 0.034, 0.032, red, 0, 0, 0, (j * pi) / 3)
    b.c(x, y, z + 0.014, 0.084, 0.072, 0.084, cream, 0, q)
  }
  function dial(x: number, y: number, z: number) {
    b.c(x, y, z, 0.312, 0.105, 0.312, black, 0, q)
    b.c(x, y, z + 0.061, 0.264, 0.025, 0.264, cream, 0, q)
    b.b(x - 0.017, y + 0.037, z + 0.081, 0.018, 0.159, 0.022, red, 0, 0, 0, 0.52)
    for (let i = -3; i <= 3; i++)
      b.b(
        x + 0.108 * Math.sin(i * 0.61),
        y + 0.108 * Math.cos(i * 0.61),
        z + 0.079,
        0.018,
        0.024,
        0.008,
        black,
      )
  }
  for (const [i, z] of [0.62, 3.31].entries()) {
    b.frame(-22.97, 0, z, q, () => {
      b.b(0, 0.121, 0, 1.91, 0.242, 1.89, iron)
      b.c(0, 1.62, 0, 1.62, 2.73, 1.62, i ? green : blue)
      b.s(0, 2.95, 0, 1.62, 0.53, 1.62, iron)
      for (const y of [0.34, 0.92, 2.5, 2.88]) b.c(0, y, 0, 1.68, 0.078, 1.68, steel)
      b.c(0, 3.54, 0, 0.367, 1.15, 0.367, rust)
      b.c(0, 0.917, 0.81, 0.683, 0.173, 0.683, iron, 0, q)
      b.c(0, 0.917, 0.909, 0.544, 0.063, 0.544, black, 0, q)
      wheel(0, 0.92, 1.04)
      dial(0, 2.157, 0.822)
      for (const j of [-1, 1]) {
        b.c(j * 0.61, 1.71, 0.635, 0.089, 1.44, 0.089, rust)
        for (const y of [1.02, 2.37]) b.c(j * 0.61, y, 0.651, 0.144, 0.096, 0.144, steel)
      }
    })
    plate('no' + (i + 1), -22.11, 1.638, z, 0.768, 0.284, q)
  }
  // Oil furnace with a glowing firebox, flue and a driven draft fan.
  b.frame(-20.78, 0, -0.22, 0, () => {
    b.b(0, 1.21, 0, 1.95, 2.42, 1.4, iron)
    b.b(0, 1.25, 0.708, 1.71, 2.07, 0.076, black)
    b.b(0, 0.785, 0.75, 1.26, 0.566, 0.064, 0xff731f, 11)
    for (let i = -4; i <= 4; i++) b.b(i * 0.136, 0.793, 0.802, 0.045, 0.615, 0.054, iron)
    b.c(0, 1.752, 0.754, 0.993, 0.165, 0.993, steel, 0, q)
    b.c(0, 1.752, 0.853, 0.892, 0.038, 0.892, black, 0, q)
    b.c(0, 3.14, 0, 0.619, 1.61, 0.619, iron)
    for (const y of [2.47, 2.68, 3.62]) b.c(0, y, 0, 0.711, 0.091, 0.711, steel)
    for (const s of [-1, 1]) b.b(0.841 * s, 1.241, 0.753, 0.053, 2.12, 0.083, rust)
  })
  const rotor = new Batch()
  for (let j = 0; j < 7; j++) {
    const a = (j * 2 * pi) / 7
    rotor.b(0.24 * Math.cos(a), 0.24 * Math.sin(a), 0, 0.324, 0.135, 0.041, steel, 0, 0.29, 0, a + 0.31)
  }
  rotor.c(0, 0, 0.026, 0.159, 0.109, 0.159, gold, 0, q)
  const fan = rotor.mesh(m)
  fan.position.set(-20.78, f + 1.752, 0.687)
  world.add(fan)
  for (let i = -3; i <= 3; i++) b.b(-20.78 + i * 0.117, 1.752, 0.796, 0.019, 0.871, 0.021, iron)
  glow(-20.78, f + 0.78, 0.715, 2.15, 0xff6622, 0.56)
  plate('heat', -20.78, 2.65, 0.461, 1.73, 0.364)
  // Two motor-driven pumps share the discharge header and a local control cabinet.
  for (const [j, x] of [-16.98, -15.35].entries()) {
    b.frame(x, 0, 4.21, pi, () => {
      b.b(0, 0.152, 0, 1.514, 0.305, 1.276, iron)
      b.c(0, 0.769, 0, 0.791, 1.039, 0.791, blue, 0, q)
      for (let i = -3; i <= 3; i++) b.c(0, 0.769, i * 0.124, 0.879, 0.054, 0.879, green, 0, q)
      b.c(0, 0.769, 0.542, 0.719, 0.132, 0.719, steel, 0, q)
      b.c(0, 0.769, 0.612, 0.594, 0.036, 0.594, iron, 0, q)
      for (let i = -2; i <= 2; i++) b.b(0, 0.77 + i * 0.089, 0.639, 0.417, 0.034, 0.013, black)
      b.c(0.516, 1.981, 0.276, 0.24, 2.164, 0.24, green)
      for (const y of [1.19, 1.46, 2.613]) b.c(0.516, y, 0.276, 0.344, 0.08, 0.344, steel)
      b.s(0.516, 0.906, 0.27, 0.323, 0.341, 0.316, green)
      wheel(0.516, 1.827, 0.54)
      dial(0.516, 2.301, 0.441)
      b.b(-0.504, 1.098, 0.398, 0.209, 0.277, 0.139, black)
      b.b(-0.504, 1.116, 0.473, 0.105, 0.103, 0.025, j ? amber : mint, LIT)
    })
  }
  plate('motor', -16.99, 1.45, 3.64, 1.25, 0.23, pi)
  b.b(-15.16, 1.28, -0.52, 2, 2.56, 0.856, iron)
  for (const s of [-1, 1]) {
    const x = -15.16 + 0.488 * s
    b.b(x, 1.34, -0.086, 0.912, 2.25, 0.085, 0x5f736f)
    for (let j = 0; j < 5; j++) b.b(x, 0.48 + j * 0.073, -0.028, 0.63, 0.038, 0.034, iron)
    b.b(x, 1.84, -0.04, 0.605, 0.42, 0.123, black)
    for (let k = -1; k <= 1; k++)
      b.c(x + k * 0.187, 1.792, 0.039, 0.085, 0.065, 0.085, k === s ? mint : red, k === s ? LIT : 0, q)
    for (let k = 0; k < 3; k++) b.c(x + k * 0.123, 3.29, -0.462, 0.073, 1.54, 0.073, steel)
    b.b(x + 0.245, 1.238, -0.024, 0.061, 0.33, 0.06, black)
  }
  plate('panel', -15.16, 2.253, 0.029, 1.15, 0.241)
  // Cast-iron manhole. Fill the square cutout around the circular opening
  // with quarter panels. The cover slides along the street during a climb.
  const { x, z, r } = shaft,
    top = -f
  const rim = (i: number, y: number, square = false): Vec => {
    const a = (i * pi) / 12,
      c = Math.cos(a),
      s = Math.sin(a)
    const d = square ? r / Math.max(Math.abs(c), Math.abs(s)) : 0.554
    return [x + c * d, y, z + s * d]
  }
  const collar = 3.44
  for (const s of [-1, 1]) {
    b.b(x + s * (r + 0.104), collar + 0.13, z, 0.21, 0.29, 1.6, iron)
    b.b(x, collar + 0.13, z + s * (r + 0.104), 1.23, 0.29, 0.21, iron)
    b.b(x, collar - 0.024, z + s * 0.68, 1.11, 0.045, 0.057, amber, LIT)
  }
  for (let i = 0; i < 24; i++) {
    b.panel(
      rim(i, collar),
      rim(i + 1, collar),
      rim(i + 1, collar, true),
      rim(i, collar, true),
      [0, -1, 0],
      steel,
    )
    b.panel(rim(i, top), rim(i + 1, top), rim(i + 1, top, true), rim(i, top, true), [0, 1, 0], iron)
    b.panel(
      rim(i, top),
      rim(i + 1, top),
      rim(i + 1, collar),
      rim(i, collar),
      [-Math.cos((i * pi) / 12), 0, -Math.sin((i * pi) / 12)],
      iron,
    )
    if (i % 2 === 0) {
      const [u, , v] = rim(i, top, true)
      b.c(u, 0.011 + top, v, 0.059, 0.027, 0.059, steel)
    }
  }
  const lid = new Batch()
  lid.c(0, 0, 0, 1.138, 0.08, 1.138, iron)
  lid.c(0, 0.044, 0, 1.032, 0.021, 1.032, black)
  for (let i = -4; i <= 4; i++) {
    const w = 2 * Math.sqrt(0.234 - i * i * 0.01)
    lid.b(0, 0.062, i * 0.1, w, 0.017, 0.058, i === -3 || i === 3 ? gold : iron)
  }
  for (const s of [-1, 1]) lid.b(0.307 * s, 0.077, 0, 0.086, 0.018, 0.24, steel)
  const cover = lid.mesh(m)
  world.add(cover)
  for (const s of [-1, 1]) {
    b.c(-5.122, 2.18, z + s * 0.383, 0.083, 4.35, 0.083, gold)
    for (const y of [0.32, 1.86, 3.54]) b.b(-5, y, z + s * 0.383, 0.291, 0.101, 0.098, steel)
  }
  for (let i = 1; i <= 13; i++) b.c(-5.137, i * 0.323, z, 0.063, 0.784, 0.063, steel, 0, q)
  plate('street', -7.06, 2.755, z, 2.05, 0.395, -q)
  for (const s of [-1, 1]) b.c(-7.06, 3.19, z + s * 0.813, 0.026, 0.594, 0.026, iron)
  const fixed = b.mesh(m)
  fixed.position.y = f
  world.add(fixed)
  return (state: Freight, time: number) => {
    const t = state.sewer,
      tween = t * t * (3 - 2 * t)
    for (const { obj, s } of leaves) {
      obj.position.x = s * 1.05 * tween
      obj.visible = t < 1
    }
    fan.rotation.z = -time * 9.62
    cover.position.set(x, 0.012 + 0.088 * Math.min(1, state.cover * 5), z - 1.23 * state.cover)
  }
}
