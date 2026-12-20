import * as T from 'three'
import { Batch, canvas, STONE, BRICK, LIT, GLASS } from './art.ts'
import { P2, hatch, hatchSteps, cellarWalls, cellarSlabs, cellarProps, lockedLinks } from './lower.ts'
import { random } from './sim.ts'
import type { Freight } from './freight.ts'

const floor = P2 + 0.15,
  pi = Math.PI,
  iron = 0x324047,
  ink = 0x14171a,
  chrome = 0x9aa8a6,
  cream = 0xf3d597,
  teal = 0x216264,
  wine = 0x812d34,
  red = 0xb62c20,
  gold = 0xe2a447,
  wood = 0x865737,
  bulb = 0xffda91
type Glow = (x: number, y: number, z: number, size: number, color: number, strength: number) => void

// One sign sheet for the receiving hatch, both locked doors and the inventory.
function labels(m: T.ShaderMaterial) {
  const c = canvas(1024, 1280),
    uv: Record<string, number[]> = {}
  const rows = [
    ['rialto', 'R I A L T O', '#722430'],
    ['stock', '↓   CELLAR   •   RECEIVING', '#183f40'],
    ['door0', 'B1    BLOCK  UTILITIES', '#1e3b45'],
    ['door1', 'RIALTO    STORAGE', '#782432'],
    ['lock', 'L O C K E D', '#8d241c'],
    ['out', '↑   SERVICE  ALLEY', '#1b554a'],
    ['kernels', 'POPCORN   •   KERNELS', '#6a321c'],
    ['syrup', 'FOUNTAIN   SYRUP', '#103e4a'],
    ['candy', 'CANDY    /    STOCK', '#7e2532'],
    ['reels', '35 MM    •    FILM VAULT', '#183c43'],
    ['repair', 'REWIND   &   REPAIR', '#4b2921'],
    ['corn', 'GOLDEN  POP', '#ae521f'],
    ['cola', 'MILL  COLA', '#9b2625'],
    ['orange', 'ORANGE', '#d15a14'],
    ['box', 'MALT  BITES', '#7e2435'],
    ['mint', 'MINTS', '#177461'],
    ['fruit', 'FRUIT  DROPS', '#bf4c1b'],
    ['feature', '01   •   BLACKOUT', '#171d25'],
    ['train', '02   •   LAST TRAIN', '#183343'],
    ['optics', 'CAMERAS   /   OPTICS', '#173e42'],
  ]
  rows.forEach(([k, s, bg], i) => {
    const x = (i % 2) * 512,
      y = Math.floor(i / 2) * 128
    c.fillStyle = bg
    c.fillRect(x, y, 512, 128)
    c.fillStyle = c.strokeStyle = '#ffdf9d'
    c.lineWidth = 3
    c.strokeRect(x + 8, y + 8, 496, 112)
    c.font = '900 79px ' + (i === 0 ? 'Georgia,serif' : 'Arial,sans-serif')
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(s, x + 256, y + 69, 456)
    uv[k] = [(x + 2) / 1024, 1 - (y + 126) / 1280, 508 / 1024, 124 / 1280]
  })
  const atlas = new T.CanvasTexture(c.canvas)
  atlas.anisotropy = 4
  return {
    uv,
    mat: new T.ShaderMaterial({
      vertexShader: m.vertexShader,
      fragmentShader: m.fragmentShader,
      uniforms: { ...m.uniforms, atlas: { value: atlas } },
    }),
  }
}
export function buildCellar(world: T.Scene, m: T.ShaderMaterial, glow: Glow) {
  const { uv, mat } = labels(m)
  const b = new Batch(),
    t = new Batch(),
    rng = random(449)
  function sign(key: string, x: number, y: number, z: number, w: number, h: number, yaw = 0) {
    b.b(x, y, z, w + 0.075, h + 0.066, 0.055, ink, 0, 0, yaw)
    t.label(x + 0.032 * Math.sin(yaw), y, z + 0.032 * Math.cos(yaw), w, h, uv[key], yaw)
  }
  function flush() {
    world.add(b.mesh(m), t.mesh(mat))
  }
  // Hinges along the long edges let the steel leaves become guard panels.
  const leaves = [-1, 1].map((s) => {
    const leaf = new Batch()
    leaf.b(0, 0, -s * 0.595, 3.91, 0.094, 1.18, 0x455352, STONE)
    for (const side of [-1, 1]) {
      for (let n = 0; n < 5; n++)
        leaf.b(-1.77 + n * 0.885, 0.059 * side, -s * 0.587, 0.062, 0.046, 1.08, iron)
      for (const k of [0.065, 1.121]) leaf.b(0, 0.058 * side, -s * k, 3.96, 0.046, 0.069, ink)
      leaf.b(0, 0.085 * side, -s * 1.04, 3.93, 0.022, 0.08, gold)
      for (let i = 0; i < 16; i++)
        leaf.b(-1.8 + i * 0.24, 0.101 * side, -s * 1.04, 0.092, 0.013, 0.086, ink, 0, 0, 0.47)
    }
    for (const x of [-1.69, -0.67, 0.67, 1.69]) {
      leaf.b(x, 0.068, -s * 0.157, 0.151, 0.065, 0.338, ink)
      leaf.c(x, 0.036, 0, 0.136, 0.279, 0.136, chrome, 0, 0, 0, pi / 2)
    }
    for (let i = 0; i < 19; i++)
      for (let j = 0; j < 4; j++)
        leaf.b(
          -1.77 + i * 0.197,
          0.052,
          -s * (0.24 + j * 0.194),
          0.112,
          0.014,
          0.026,
          0x697473,
          0,
          0,
          (j % 2 ? 1 : -1) * 0.69,
        )
    for (const x of [-1.51, -1.13]) leaf.b(x, 0.115, -s * 0.835, 0.054, 0.143, 0.062, chrome)
    leaf.b(-1.32, 0.19, -s * 0.835, 0.452, 0.058, 0.065, chrome)
    const obj = leaf.mesh(m)
    obj.position.set(-20.5, 0.253, hatch.z + s * 1.2)
    world.add(obj)
    return { obj, s }
  })
  b.b(-18.49, 1.72, -16, 0.15, 3.44, 4.85, 0x553931, BRICK)
  sign('rialto', -18.62, 2.22, -16, 2.53, 0.548, -pi / 2)
  sign('stock', -18.62, 1.71, -16, 2.23, 0.352, -pi / 2)
  b.b(-18.76, 2.756, -16, 0.61, 0.15, 2.88, iron)
  b.b(-18.91, 2.66, -16, 0.19, 0.063, 2.52, bulb, LIT)
  glow(-19.05, 2.61, -16, 3.43, 0xffa245, 0.48)
  for (const s of [-1, 1]) {
    b.b(-20.51, 0.173, -16 + s * 1.263, 4.18, 0.128, 0.145, iron)
    b.c(-18.63, 1.47, -16 + s * 1.477, 0.066, 2.86, 0.066, chrome)
    b.b(-18.73, 1.115, -16 + s * 1.477, 0.203, 0.38, 0.224, ink)
    b.b(-18.84, 1.138, -16 + s * 1.477, 0.037, 0.111, 0.143, gold, LIT)
  }
  b.b(-22.53, 0.149, -16, 0.138, 0.041, 2.61, gold)
  for (let i = 0; i < 12; i++) b.b(-22.53, 0.174, -17.16 + i * 0.21, 0.133, 0.012, 0.101, ink, 0, 0, -0.38)
  // Make the opening a real hole through the pavement down to the delivery stair.
  b.b(-22.596, floor / 2, -16, 0.191, 0.15 - floor, 2.4, iron)
  for (const q of cellarSlabs)
    b.b(
      q.x,
      0.15 + (q.bottom + q.h) / 2,
      q.z,
      q.w,
      q.h - q.bottom,
      q.d,
      q.h === P2 ? 0x807568 : 0x474440,
      STONE,
    )
  for (const q of cellarWalls) {
    const h = q.h - P2
    b.b(q.x, floor + h / 2, q.z, q.w, h, q.d, q.h === 0 ? 0x595d57 : 0x835047, q.h === 0 ? STONE : BRICK)
  }
  for (const [i, q] of hatchSteps.entries()) {
    b.b(q.x, 0.15 + (q.h + q.bottom) / 2, q.z, q.w + 0.001, q.h - q.bottom, q.d, 0x68645d, STONE)
    b.b(q.x - q.w * 0.393, 0.154 + q.h, q.z, 0.048, 0.02, 2.37, i % 4 === 0 ? gold : chrome)
  }
  for (const s of [-1, 1]) {
    const z = -16 + s * 1.096
    b.line([-21.04, -0.06, z], [-16.31, floor + 0.98, z], 0.067, chrome)
    for (let i = 6; i < 25; i += 4) {
      const q = hatchSteps[i]
      b.b(q.x, q.h + 0.49, z, 0.142, 0.117, 0.179, ink)
      b.b(q.x, q.h + 0.49, z - s * 0.096, 0.103, 0.079, 0.039, bulb, LIT)
    }
  }
  // Two distinct, permanently blocked fire doors. Each one has a solid wall
  // behind it. Neither is registered with the B1 to P2 interlock.
  for (const [i, d] of lockedLinks.entries()) {
    const yaw = d.dir > 0 ? 0 : pi
    b.frame(d.x, floor, d.z, yaw, () => {
      b.b(0, 1.35, 0.065, 2.08, 2.7, 0.13, ink)
      b.b(0, 1.265, 0.135, 1.76, 2.525, 0.086, 0x2c5853, STONE)
      for (const s of [-1, 1]) {
        b.b(s * 0.963, 1.32, 0.155, 0.123, 2.64, 0.167, iron)
        b.b(s * 0.854, 1.266, 0.192, 0.048, 2.52, 0.043, chrome)
        for (const h of [0.41, 1.39, 2.18]) b.c(s * 0.84, h, 0.217, 0.066, 0.171, 0.066, ink)
        b.b(s * 0.932, 0.728, 0.25, 0.068, 1.428, 0.043, gold)
        for (let j = 0; j < 5; j++)
          b.b(s * 0.932, 0.17 + j * 0.263, 0.28, 0.083, 0.138, 0.028, ink, 0, 0, 0, -0.34)
      }
      b.b(0, 0.204, 0.198, 1.62, 0.308, 0.049, chrome, STONE)
      b.b(0, 1.953, 0.197, 0.97, 0.527, 0.06, ink)
      b.b(0, 1.96, 0.234, 0.861, 0.436, 0.032, 0x33464e, GLASS)
      for (let k = -3; k <= 3; k++) b.b(k * 0.117, 1.953, 0.27, 0.024, 0.446, 0.023, chrome)
      b.b(0, 1.087, 0.23, 1.65, 0.121, 0.131, ink)
      b.b(0, 1.126, 0.302, 1.26, 0.068, 0.061, chrome)
      b.ring(0.52, 1.068, 0.36, 0.178, 0.25, 0.156, chrome)
      b.b(0.52, 0.962, 0.362, 0.201, 0.159, 0.109, gold)
      b.b(0.52, 0.956, 0.422, 0.038, 0.065, 0.021, ink)
      b.b(0, 2.709, 0.139, 0.58, 0.15, 0.18, ink)
      b.b(0, 2.71, 0.247, 0.44, 0.081, 0.046, 0xff3418, LIT)
      b.b(0, 0.009, 0.394, 2.1, 0.018, 0.52, iron)
      b.b(0, 0.022, 0.601, 2.04, 0.014, 0.065, gold)
    })
    sign('door' + i, d.x, floor + 3.095, d.z + 0.145 * d.dir, 2.34, 0.416, yaw)
    sign('lock', d.x, floor + 1.467, d.z + 0.216 * d.dir, 0.91, 0.231, yaw)
    glow(d.x, floor + 2.7, d.z + 0.298 * d.dir, 1.76, 0xff3725, 0.42)
  }
  // The hanging sign points back to the alley. Keep the stair mouth clear.
  sign('out', -16.39, floor + 3.018, -16, 2.06, 0.406, pi / 2)
  for (const s of [-1, 1]) b.c(-16.39, floor + 3.64, -16 + s * 0.86, 0.026, 0.89, 0.026, iron)
  for (const x of [-18.12, -14.52, -11.43]) {
    b.b(x, floor + 4.011, -12, 0.197, 0.313, 14.94, iron)
    for (const z of [-16.21, -8.03]) {
      if (x < -18 && z < -14) continue
      b.b(x, floor + 3.528, z, 0.53, 0.123, 2.12, iron)
      for (const s of [-1, 1]) {
        b.c(x, floor + 3.823, z + s * 0.82, 0.032, 0.55, 0.032, ink)
        b.b(x + s * 0.13, floor + 3.449, z, 0.105, 0.065, 1.99, x === -11.43 ? 0xb6fafa : bulb, LIT)
      }
      glow(x, floor + 3.36, z, 2.3, x === -11.43 ? 0x6bbbc3 : 0xffbf62, 0.26)
    }
  }
  for (let i = 0; i < 3; i++) {
    b.c(-14.82, floor + 3.671, -12.6 + i * 0.28, 0.131, 10.33, 0.131, i === 0 ? red : iron, 0, 0, 0, pi / 2)
    for (const x of [-18.3, -15, -11.7])
      b.c(x, floor + 3.671, -12.6 + i * 0.28, 0.173, 0.082, 0.173, chrome, 0, 0, 0, pi / 2)
  }
  for (const s of [-1, 1]) {
    b.b(-14.24, floor + 0.009, -16 + s * 0.972, 4.12, 0.016, 0.049, gold)
    b.b(-14.85, floor + 0.009, -10.87 + s * 0.804, 3.45, 0.016, 0.046, 0xd7b978)
  }
  // A reel is drawn face-on in the local +Z direction. A dark film core,
  // spindle and perforations distinguish the open reels from the stacked cans.
  function reel(x: number, y: number, z: number, d: number, paint: number) {
    b.c(x, y, z, d * 0.935, 0.086, d * 0.935, ink, 0, pi / 2)
    for (const s of [-1, 1]) {
      b.c(x, y, z + s * 0.048, d, 0.019, d, paint, 0, pi / 2)
      b.c(x, y, z + s * 0.065, d * 0.21, 0.04, d * 0.21, iron, 0, pi / 2)
      for (let j = 0; j < 6; j++) {
        const a = (j * pi) / 3
        b.c(
          x + Math.sin(a) * d * 0.303,
          y + Math.cos(a) * d * 0.303,
          z + s * 0.061,
          d * 0.211,
          0.01,
          d * 0.211,
          ink,
          0,
          pi / 2,
        )
      }
    }
    b.c(x, y, z, d * 0.09, 0.197, d * 0.09, gold, 0, pi / 2)
  }
  function machine(x: number, y: number, z: number, large: boolean, dir: number) {
    b.frame(x, y, z, dir, () => {
      const d = large ? 0.496 : 0.332
      b.b(0, 0.073, 0, 0.695, 0.145, 0.444, iron)
      b.b(0, 0.345, 0, 0.68, 0.465, 0.39, large ? 0x365159 : ink)
      b.b(0, 0.356, 0.204, 0.557, 0.37, 0.037, large ? iron : 0x473831)
      for (const s of [-1, 1]) {
        b.line([s * 0.187, 0.48, 0], [s * d * 0.568, 0.79, 0], 0.068, iron)
        reel(s * d * 0.568, 0.781, 0.047, d, large ? chrome : 0x878578)
        b.c(s * 0.159, 0.354, 0.241, 0.085, 0.059, 0.085, chrome, 0, pi / 2)
      }
      for (const [x, w, len, col] of [
        [0.404, 0.216, 0.165, ink],
        [0.51, 0.192, 0.089, gold],
        [0.607, 0.229, 0.137, iron],
        [0.679, 0.183, 0.03, 0x28606d],
      ]) {
        b.c(x, 0.374, 0, w, len, w, col, 0, 0, 0, pi / 2)
      }
      for (let i = 0; i < 5; i++) b.b(-0.244 + i * 0.054, 0.46, 0.229, 0.023, 0.094, 0.021, ink)
      b.c(-0.218, 0.234, 0.246, 0.033, 0.03, 0.033, 0xffb74a, LIT, pi / 2)
    })
  }
  for (const item of cellarProps) {
    const { kind, x, z, w, d } = item
    const yaw =
      kind === 'candy'
        ? 0
        : kind === 'kernels' || kind === 'syrup'
          ? pi / 2
          : kind === 'reels' || kind === 'cameras'
            ? -pi / 2
            : pi
    const width = Math.abs(yaw) === pi / 2 ? d : w
    // Keep stencils in the same coordinate system as the shelving.
    function tag(key: string, u: number, y: number, v: number, a: number, h: number) {
      t.frame(x, floor, z, yaw, () => t.label(u, y, v, a, h, uv[key]))
    }
    b.frame(x, floor, z, yaw, () => {
      if (['kernels', 'syrup', 'reels', 'candy'].includes(kind)) {
        for (const s of [-1, 1])
          for (const q of [-1, 1]) {
            b.b(s * (width / 2 - 0.053), 1.454, q * 0.493, 0.095, 2.908, 0.102, teal)
            b.b(s * (width / 2 - 0.053), 0.068, q * 0.493, 0.155, 0.137, 0.137, ink)
          }
        for (let j = 0; j < 4; j++) {
          const y = 0.186 + j * 0.818
          b.b(0, y, 0, width, 0.095, 1, wood, STONE)
          b.b(0, y, 0.501, width, 0.111, 0.062, iron)
          b.b(0, y, 0.54, width, 0.03, 0.012, gold)
          if (j === 3) continue
          const n = kind === 'candy' ? 6 : kind === 'reels' ? 5 : 4
          const span = (width - 0.24) / n
          for (let i = 0; i < n; i++) {
            const u = (i - (n - 1) / 2) * span
            if (kind === 'kernels') {
              // Gusseted paper sacks with gathered, folded tops.
              const tilt = (rng() - 0.5) * 0.13
              b.s(u, y + 0.363, 0, span * 0.97, 0.711, 0.771, 0xcfaa71, STONE, 0, 0, tilt)
              b.b(u, y + 0.649, 0, span * 0.79, 0.11, 0.24, 0xc19661, STONE, 0, 0, tilt)
              b.b(u, y + 0.712, 0, span * 0.87, 0.037, 0.135, cream, 0, 0, 0, tilt)
              tag('corn', u, y + 0.36, 0.389, span * 0.68, 0.162)
            } else if (kind === 'syrup') {
              const syrup = (i + j) % 2 ? wine : 0xa6551c
              b.c(u, y + 0.364, 0, 0.536, 0.594, 0.536, syrup)
              for (const h of [0.095, 0.584]) b.c(u, y + h, 0, 0.552, 0.036, 0.552, chrome)
              b.c(u, y + 0.673, 0, 0.449, 0.04, 0.449, ink)
              b.c(u + 0.107, y + 0.719, 0.042, 0.11, 0.072, 0.11, cream)
              tag((i + j) % 2 ? 'cola' : 'orange', u, y + 0.378, 0.271, 0.381, 0.159)
            } else if (kind === 'candy') {
              b.b(u, y + 0.314, -0.197, span - 0.045, 0.485, 0.442, 0xa77544, STONE)
              for (let k = 0; k < 2; k++) {
                const color = [wine, teal, 0xb35626][(i + j) % 3]
                b.b(u, y + 0.192 + k * 0.3, 0.208, span - 0.055, 0.281, 0.542, color)
                for (const s of [-1, 1])
                  b.b(u + s * span * 0.394, y + 0.192 + k * 0.3, 0.484, 0.041, 0.269, 0.013, cream)
                tag(['box', 'mint', 'fruit'][(i + j) % 3], u, y + 0.19 + k * 0.3, 0.49, span * 0.64, 0.188)
              }
            } else if ((i + j) % 3 === 0) {
              reel(u, y + 0.421, 0.244, 0.68, j % 2 ? 0xb49356 : chrome)
            } else {
              for (let k = 0; k < 4 + ((i + j) % 3); k++) {
                b.c(u, y + 0.101 + k * 0.112, 0, 0.681, 0.097, 0.681, k % 3 === 0 ? 0x475759 : 0x848987)
                b.c(u, y + 0.139 + k * 0.112, 0, 0.7, 0.023, 0.7, chrome)
                b.b(u, y + 0.099 + k * 0.112, 0.342, 0.222, 0.052, 0.018, cream)
              }
            }
          }
        }
        b.b(0, 2.785, 0.479, width * 0.82, 0.357, 0.119, ink)
        tag(kind, 0, 2.785, 0.544, width * 0.8, 0.331)
      } else if (kind === 'toolbox') {
        for (const s of [-1, 1])
          for (const k of [-1, 1]) b.c(0.398 * s, 0.082, k * 0.317, 0.145, 0.079, 0.145, ink, 0, pi / 2)
        b.b(0, 0.669, 0, 1.047, 1.053, 0.778, red)
        for (let i = 0; i < 6; i++) {
          b.b(0, 0.261 + 0.154 * i, 0.407, 0.944, 0.134, 0.072, 0x8e2219)
          b.b(0, 0.309 + 0.154 * i, 0.455, 0.847, 0.03, 0.041, chrome)
        }
        b.b(0, 1.213, 0, 1.087, 0.076, 0.847, ink)
      } else if (kind === 'workbench') {
        for (const s of [-1, 1])
          for (const k of [-1, 1]) b.b(s * 1.811, 0.479, k * 0.458, 0.111, 0.962, 0.112, iron)
        b.b(0, 0.261, 0, 3.77, 0.064, 1.035, wood)
        b.b(0, 0.965, 0, 3.91, 0.14, 1.19, 0xb07d4c, STONE)
        b.b(0, 1.642, -0.532, 3.82, 1.29, 0.089, 0x664430, STONE)
        for (let j = 0; j < 7; j++)
          for (let k = 0; k < 21; k++)
            b.b(-1.73 + k * 0.17, 1.164 + j * 0.156, -0.479, 0.024, 0.025, 0.013, ink)
        for (let i = 0; i < 5; i++) {
          const u = -1.676 + i * 0.221
          b.b(u, 1.68, -0.43, 0.054, 0.488 - i * 0.039, 0.058, chrome)
          b.ring(u, 1.947 - i * 0.021, -0.424, 0.152, 0.152, 0.149, chrome)
          b.b(u, 1.461, -0.407, 0.071, 0.207, 0.071, i % 2 ? ink : red)
        }
        b.b(0, 2.316, -0.296, 3.827, 0.108, 0.59, iron)
        b.b(0, 2.237, -0.102, 3.52, 0.06, 0.077, bulb, LIT)
        b.b(0.615, 1.131, 0.136, 1.45, 0.162, 0.618, teal)
        for (const s of [-1, 1]) {
          b.b(0.611 + s * 0.42, 1.45, 0.011, 0.099, 0.651, 0.113, iron)
          reel(0.611 + s * 0.42, 1.63, 0.138, 0.632, chrome)
        }
        b.b(-1.257, 1.199, 0.087, 0.79, 0.319, 0.406, red)
        b.b(-1.257, 1.36, 0.087, 0.802, 0.051, 0.449, ink)
        b.b(-1.257, 1.254, 0.306, 0.126, 0.121, 0.037, chrome)
        for (const s of [-1, 1]) b.b(-1.257 + s * 0.16, 1.443, 0.09, 0.045, 0.117, 0.04, ink)
        b.b(-1.257, 1.502, 0.09, 0.361, 0.042, 0.045, ink)
        for (let j = 0; j < 3; j++) b.c(-0.409, 1.084 + j * 0.092, 0.126, 0.581, 0.085, 0.581, chrome)
      } else if (kind === 'cartons') {
        for (const s of [-1, 1])
          for (let j = 0; j < 2; j++) {
            b.b(s * 0.402, 0.296 + j * 0.584, 0, 0.791, 0.58, 1.152, 0x996232, STONE)
            b.b(s * 0.402, 0.309 + j * 0.584, 0, 0.126, 0.594, 1.165, 0xd8ad6d)
          }
      } else {
        for (const s of [-1, 1])
          for (const k of [-1, 1]) b.b(s * 1.288, 0.496, k * 0.42, 0.126, 0.994, 0.131, iron)
        b.b(0, 0.917, 0, width - 0.02, 0.143, 1.057, wood, STONE)
        b.b(0, 0.34, 0, width - 0.05, 0.091, 1.04, iron)
        for (const s of [-1, 1]) {
          machine(s * 0.731, 0.991, 0, kind === 'projector', s > 0 ? -0.33 : 0.24)
          for (let j = 0; j < 3; j++)
            b.c(s * 0.756, 0.439 + j * 0.119, 0, 0.735, 0.106, 0.735, j === 1 ? teal : chrome)
          tag(
            kind === 'cameras' ? 'optics' : s > 0 ? 'feature' : 'train',
            s * 0.738,
            0.912,
            0.537,
            1.04,
            0.13,
          )
        }
      }
    })
    if (kind === 'workbench') {
      sign('repair', x, floor + 2.774, -4.594, 2.89, 0.438, pi)
      glow(x, floor + 2.18, z, 1.87, 0xffb659, 0.38)
    }
  }
  flush()
  return (state: Freight) => {
    const f = state.hatchProgress
    for (const { s, obj } of leaves) obj.rotation.x = s * (pi / 2) * f * f * (3 - 2 * f)
  }
}
