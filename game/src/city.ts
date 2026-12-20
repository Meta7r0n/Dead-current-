import { shaft } from './lower.ts'
import { buildCellar } from './cellar.ts'
import { buildRialto } from './theatreArt.ts'
import { buildEscapes, serviceItems, dispatchRoom, utilityDetails } from './access.ts'
import { DECK, EDGE, FACE } from './upper.ts'
import { saloon } from './cars.ts'
import { buildFreight } from './service.ts'
import { buildJukebox } from './cabinet.ts'
import { buildDistrict } from './district.ts'
import { doors } from './block.ts'
import * as T from 'three'
import { Batch, canvas, BRICK, STONE, GLASS, LIT, ROAD, type Vec } from './art.ts'
import { random, poles, props } from './sim.ts'
export type Glow = { x: number; y: number; z: number; size: number; color: number; strength: number }
const pi = Math.PI,
  dark = 0x16191b,
  iron = 0x414145,
  alloy = 0x918879,
  cream = 0xd1bd99,
  yellow = 0xe89b31,
  white = 0xfff3c2
export function streetSigns(compact = false) {
  const size = compact ? 1024 : 2048
  const ctx = canvas(size, size),
    rng = random(753)
  if (compact) ctx.scale(0.5, 0.5)
  const uv: Record<string, number[]> = {}
  function panel(
    name: string,
    x: number,
    y: number,
    w: number,
    h: number,
    text: string,
    color: string,
    bg: string,
    neon = true,
    vertical = false,
  ) {
    uv[name] = [(x + 2) / 2048, 1 - (y + h - 2) / 2048, (w - 4) / 2048, (h - 4) / 2048]
    ctx.save()
    ctx.translate(x, y)
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.beginPath()
    ctx.rect(0, 0, w, h)
    ctx.clip()
    ctx.strokeStyle = color
    ctx.shadowColor = color
    ctx.shadowBlur = neon ? (compact ? 8 : 16) : 0
    ctx.lineWidth = 4
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = color
    if (vertical) {
      for (let i = 0; i < text.length; i++) {
        ctx.font = 'bold 177px sans-serif'
        ctx.fillStyle = i === 2 ? '#ffa359' : color
        ctx.shadowColor = '#ff2800'
        ctx.shadowBlur = compact ? 16 : 32
        for (let j = 0; j < 3; j++) ctx.fillText(text[i], w / 2, ((i + 0.53) * h) / text.length, w * 0.76)
      }
    } else {
      ctx.font = (name === 'diner' ? 'italic ' : '') + 'bold ' + Math.round(h * 0.71) + 'px sans-serif'
      ctx.fillText(text, w / 2, h * 0.542, w * 0.92)
      if (neon) ctx.fillText(text, w / 2, h * 0.542, w * 0.92)
    }
    ctx.shadowBlur = 0
    ctx.fillStyle = 'rgba(10,5,10,.36)'
    for (let i = 0; i < (w * h) / 220; i++) ctx.fillRect(rng() * w, rng() * h, rng() * 6, 1 + rng() * 4)
    ctx.restore()
  }
  panel('hotel', 0, 0, 208, 1024, 'HOTEL', '#ffecd2', '#8c251d', true, true)
  panel('diner', 220, 0, 925, 220, 'NIGHT OWL', '#bafff4', '#10454b')
  panel('laurel', 220, 230, 1220, 166, 'L A U R E L    H O T E L', '#ffe2a6', '#6f3020')
  panel('pharm', 220, 410, 1000, 164, 'PHARMACY', '#bbcbc3', '#233231', false)
  panel('shop', 220, 580, 1030, 190, 'EAST END AUTO', '#d6a077', '#382a24', false)
  panel('danger', 220, 780, 752, 165, 'KEEP  OUT', '#e7d7bd', '#7d3225', false)
  panel('st', 0, 1040, 718, 182, 'MERCER  ST', '#bcdaca', '#0f4844', false)
  panel('electric', 0, 1240, 940, 208, '⚡  M I L L H A V E N', '#b5c4c3', '#2c434b', false)
  panel('plate', 0, 1460, 410, 170, 'NJ • 973', '#332d1b', '#c5b781', false)
  panel('garage', 0, 1640, 1050, 190, 'P A R K I N G   →', '#9cd7ee', '#202e43')
  panel('warning', 1080, 1060, 756, 285, 'QUARANTINE', '#181b19', '#e2af53', false)
  panel('cafe', 1080, 1370, 686, 184, 'D I N E R', '#ffb99b', '#7b231c')
  panel('theater', 1080, 1570, 840, 224, 'R I A L T O', '#f2bd7f', '#663026')
  panel('stop', 1510, 0, 456, 456, 'STOP', '#ebddd1', '#99251f', false)
  panel('yard', 1290, 465, 730, 136, 'UTILITY   YARD', '#e7c486', '#283232', false)
  panel('alley', 1290, 620, 730, 136, 'SERVICE   ALLEY', '#bbd2d9', '#192a31', false)
  panel('coffee', 1290, 776, 730, 160, 'C O F F E E   •   24 HR', '#ffd198', '#6e2625')
  panel('reception', 0, 1850, 890, 175, 'R E C E P T I O N', '#f6cb85', '#472a1f', false)
  panel('exit', 905, 1850, 465, 175, 'EXIT', '#e6ffec', '#13645b')
  panel('p1', 1380, 1850, 310, 175, 'P1', '#e6ecf0', '#144664', false)
  panel('live', 1705, 1850, 327, 175, '⚡  04', '#222123', '#dca745', false)
  panel('power', 428, 1462, 635, 161, '⚡  ELECTRIC', '#fff3cc', '#0f3c44', false)
  panel('dispatch', 225, 952, 673, 78, 'D I S P A T C H', '#ffce71', '#352915')
  panel('stockroom', 915, 952, 735, 78, 'S T O C K R O O M', '#94fbe2', '#183c38')
  panel('unit', 748, 1040, 284, 170, '04', '#fbca51', '#183035', false)
  panel('prescriptions', 1161, 0, 318, 100, 'Rx  PICKUP', '#cffff1', '#10473f', false)
  panel('firstAid', 1161, 110, 318, 100, 'FIRST AID', '#eaffee', '#216053', false)
  panel('stairs', 1660, 951, 382, 78, 'STAIRS  /  02', '#ffe0a5', '#513116', false)
  panel('floorTwo', 1258, 245, 232, 201, '02', '#ffcf7c', '#233334', false)
  panel('supply', 1778, 1370, 260, 93, 'SUPPLY', '#dcffeb', '#1e453f', false)
  panel('parts', 1860, 1060, 178, 76, 'PARTS', '#ffe898', '#482611', false)
  panel('bay', 1860, 1142, 178, 76, 'LIFT 01', '#b9ebff', '#153653', false)
  panel('oil', 1860, 1226, 178, 76, 'OIL', '#ecdfa5', '#842b20', false)
  panel('service', 977, 788, 298, 119, 'SERVICE', '#f1d6a2', '#73281a', false)
  const map = new T.CanvasTexture(ctx.canvas)
  map.anisotropy = compact ? 1 : 4
  return { map, uv }
}
type Labels = ReturnType<typeof streetSigns>['uv']
export async function city(
  world: T.Scene,
  material: T.ShaderMaterial,
  uv: Labels,
  phase: (s: string, n: number) => Promise<void>,
) {
  const rng = random(72)
  const glows: Glow[] = []
  const glow = (x: number, y: number, z: number, size: number, color: number, strength = 0.6) =>
    glows.push({ x, y, z, size, color, strength })
  let b = new Batch()
  const commit = () => {
    world.add(b.mesh(material))
    b = new Batch()
  }
  const road = new Batch()
  // Four asphalt slabs surround the cast-iron manhole ring.
  const { x: mx, z: mz, r: mr } = shaft
  for (const [l, r, n, s] of [
    [-13.5, 13.5, -46.5, mz - mr],
    [-13.5, 13.5, mz + mr, 38.5],
    [-13.5, mx - mr, mz - mr, mz + mr],
    [mx + mr, 13.5, mz - mr, mz + mr],
  ])
    road.b((l + r) / 2, -0.031, (n + s) / 2, r - l, 0.06, s - n, 0x454850, ROAD)
  const floor = road.mesh(material)
  world.add(floor)
  function cable(a: Vec, c: Vec, slack: number, width: number) {
    let prev = a
    for (let i = 1; i <= 12; i++) {
      const f = i / 12,
        pt: Vec = [
          a[0] + f * (c[0] - a[0]),
          a[1] + f * (c[1] - a[1]) - slack * f * (1 - f) * 4,
          a[2] + f * (c[2] - a[2]),
        ]
      b.line(prev, pt, width, 0x15151c, 0, true)
      prev = pt
    }
  }
  // Sidewalk, ironwork, water drains, litter, broken masonry.
  for (const sign of [-1, 1]) {
    for (let i = -19; i < 15; i++) {
      b.b(8.46 * sign, 0.014, i * 2, 3.87, 0.253, 1.979, 0x77716a, STONE)
      b.b(6.51 * sign, 0.036, i * 2, 0.24, 0.27, 1.988, 0x94908a, STONE)
      if (i % 4 === 0) {
        b.b(6.15 * sign, 0.006, i * 2, 0.43, 0.02, 0.79, dark)
        for (let j = -4; j <= 4; j++) b.b(6.15 * sign, 0.022, i * 2 + j * 0.08, 0.42, 0.016, 0.034, alloy)
      }
    }
    for (let i = 0; i < 270; i++) {
      const raw = (rng() ** 0.42 * 8.5 + 1) * sign,
        z = rng() * 54 - 31,
        x = Math.hypot(raw - mx, z - mz) < 0.98 ? raw + 1.98 : raw,
        y = Math.abs(x) > 6.41 ? 0.164 : 0.018
      if (i % 4 === 0)
        b.b(
          x,
          y,
          z,
          0.12 + rng() * 0.19,
          0.008,
          0.23,
          rng() > 0.35 ? 0xaba69a : 0x6f584a,
          STONE,
          0,
          rng() * 6,
        )
      else {
        const h = 0.026 + rng() ** 4 * 0.19
        b.r(x, y, z, h * 1.8, h, h * 1.25, rng() > 0.4 ? 0x666666 : 0x382f2c, STONE, 0, rng() * 6, rng())
      }
    }
    for (const z of [-28, -12, 10, 19]) {
      if (doors.some((d) => d.side === sign && Math.abs(z + 0.75 - d.z) < d.size / 2 + 1.5)) continue
      for (let i = 0; i < 6; i++) {
        const x = sign * (8.45 + rng()),
          zz = z + 1.55 * rng(),
          h = 0.45 + rng() * 0.46
        b.r(x, 0.13 + h / 2, zz, 0.62, h, 0.68, 0x26292f, 0, 0.1, rng() * 4, 0.12)
        b.c(x, 0.19 + h, zz, 0.18, 0.14, 0.18, 0x1b1c20)
      }
    }
  }
  for (const [x, z] of [
    [1, 7],
    [-3, -16],
    [3, -28],
  ]) {
    b.c(x, 0.002, z, 0.95, 0.022, 0.95, iron)
    b.ring(x, 0.012, z, 0.86, 0.86, 0.089, dark, 0, pi / 2)
    for (let i = -3; i <= 3; i++) b.b(x + i * 0.086, 0.018, z, 0.03, 0.01, 0.54, dark)
  }
  commit()
  await phase('Raising the storefronts', 55)
  // Facades are assembled in local space, facing +Z.
  function facade(
    type: string,
    w: number,
    levels: number,
    color: number,
    room: boolean,
    opening: number,
    workshop: boolean,
  ) {
    const top = levels * 3.28 + 4.6
    if (type === 'theater') {
      b.b(0, (top + 11.18) / 2, -4.08, w, top - 11.18, 8.16, color, BRICK)
      return
    }
    const tone = type === 'hotel' ? 0x94816d : 0x6d6a65
    const bottom = opening ? 3.45 : 0
    const pharmacy = room && type === 'pharm'
    if (pharmacy) {
      // The lower two storeys and the cut through their floor are built in world space.
      const roof = DECK + 0.15 + 2.8
      b.b(0, (top + roof) / 2, -4.08, w, top - roof, 8.16, color, BRICK)
    } else if (workshop) {
      // The repair bay crosses the seam between two upper facades.
      const ceiling = 4.72
      b.b(0, (top + ceiling) / 2, -4.08, w, top - ceiling, 8.16, color, BRICK)
      if (type === 'shop') b.b(0, 4.07, -0.154, w, 1.3, 0.27, color, BRICK)
    } else if (room) dispatchRoom(b, uv, top, bottom, color)
    else b.b(0, (top + bottom) / 2, -4.08, w, top - bottom, 8.16, color, BRICK)
    b.b(0, opening ? 3.59 : 2, 0.05, w, opening ? 0.84 : 4.01, 0.21, iron, STONE)
    for (const y of [3.97, 4.25, top - 0.68, top - 0.24, top]) {
      if (room && y === 4.25) continue
      b.b(0, y, 0.13, w + 0.05, 0.18, 0.53, tone, STONE)
      b.b(0, y - 0.135, 0.22, w + 0.07, 0.07, 0.48, dark)
    }
    const count = Math.max(2, Math.round(w / 2.76)),
      space = w / count
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * space - w / 2
      if (!pharmacy && (!opening || Math.abs(x) - space / 2 >= opening / 2 - 0.05)) {
        b.b(x - space / 2, 2, 0.25, 0.34, 4.08, 0.58, tone, STONE)
        b.b(x, 1.74, 0.175, space - 0.38, 2.84, 0.094, 0x10151d, GLASS)
        for (let j = -1; j <= 1; j++) b.b(x + (j * (space - 0.45)) / 2, 1.72, 0.239, 0.065, 2.91, 0.08, alloy)
        b.b(x, 2.61, 0.245, space - 0.41, 0.1, 0.08, iron)
        if (type === 'garage' || type === 'shop') {
          b.b(x, 1.73, 0.3, space - 0.31, 2.93, 0.11, 0x434246)
          for (let j = 0; j < 14; j++) b.b(x, 0.41 + j * 0.198, 0.37, space - 0.34, 0.047, 0.044, 0x747077)
        } else if (rng() > 0.27) {
          for (let k = 0; k < 3; k++)
            b.b(
              x,
              0.73 + 0.61 * k,
              0.31 + k * 0.025,
              space - 0.1,
              0.22,
              0.072,
              k === 0 ? 0x77523a : 0x594334,
              STONE,
              0,
              0,
              (rng() - 0.5) * 0.44,
            )
        }
      }
      for (let j = 0; j < levels; j++) {
        if (room && j === 0 && Math.abs(x) < 1.3) continue
        const y = 5.86 + j * 3.28
        const lit = rng() < 0.09
        b.b(x, y, 0.065, 1.68, 2.41, 0.17, dark)
        b.b(x, y, 0.173, 1.39, 2.12, 0.065, lit ? 0xb68558 : 0x101724, lit ? LIT : GLASS)
        for (const s of [-1, 1]) {
          b.b(x + 0.79 * s, y, 0.174, 0.12, 2.27, 0.19, tone, STONE)
          b.b(x, y + s * 1.173, 0.21, 1.88, 0.145, 0.42, tone, STONE)
        }
        b.b(x, y + 0.11, 0.23, 1.51, 0.079, 0.102, iron)
        b.b(x, y, 0.23, 0.055, 2.27, 0.08, iron)
        if (rng() < 0.19 && j > 0 && !room && Math.abs(x) > 3.3) {
          b.b(x, y - 0.83, 0.47, 1.02, 0.59, 0.69, 0x837e75)
          for (let l = -2; l <= 2; l++) b.b(x, y - 0.83 + l * 0.084, 0.821, 0.89, 0.027, 0.015, iron)
        }
      }
      if (i % 2 === 0) b.b(x, top + 0.68, -1.5, 1.9, 1.26, 1.5, iron)
    }
    const apron = FACE - EDGE,
      roof = DECK + 0.15
    b.b(0, roof - 0.051, apron / 2, w, 0.102, apron, 0x505159, STONE)
    for (const gap of [-6.89, -3.44, 0, 3.44, 6.89])
      b.b(gap, roof + 0.012, apron / 2, 0.052, 0.029, apron, alloy)
    b.b(0, roof + 0.008, apron - 0.057, w, 0.023, 0.096, 0xe1b471)
    if (type === 'hotel' || type === 'theater') {
      b.b(0, 3.56, 1.49, w - 0.58, 0.88, 2.75, 0x592424)
      for (const h of [3.08, 3.23, 3.95, 4.08]) {
        b.b(0, h, 1.59, w - 0.44, 0.058, 2.74, 0xff9348, LIT)
      }
      b.label(0, 3.605, 2.88, w * 0.62, 0.64, uv[type === 'hotel' ? 'laurel' : 'theater'])
      for (let i = 0; i < 30; i++)
        b.s(((i - 14.5) * (w - 0.64)) / 30, 3.13, 2.89, 0.08, 0.08, 0.08, white, LIT)
      if (type === 'hotel') {
        for (const y of [7.7, 12.79]) b.b(0, y, 1.25, 0.3, 0.17, 2.42, iron)
        b.b(0, 10.45, 2.27, 0.48, 6.58, 1.47, 0x9f2516)
        for (const s of [-1, 1]) {
          b.label(s * 0.247, 10.45, 2.27, 1.38, 6.39, uv.hotel, (s * pi) / 2)
          b.b(s * 0.23, 10.45, 3, 0.054, 6.45, 0.054, 0xff6744, LIT)
        }
        b.b(0, 10.45, 3, 0.092, 6.41, 0.052, 0xff4525, LIT)
      }
    } else {
      // Flat load-bearing awning with a striped valance and lit store signage.
      const len = 22
      for (let j = 0; j < len; j++) {
        const x = ((j + 0.5 - len / 2) * w) / len
        const shade = j % 3 === 0 ? 0x9d9284 : type === 'diner' ? 0x20444a : 0x323945
        b.b(x, 3.534, 1.413, w / len, 1.115, 2.674, shade)
        b.b(x, 3.137, 2.763, w / len, 0.316, 0.147, shade)
      }
      b.b(0, 3.67, 2.768, w - 0.41, 0.793, 0.105, 0x20242c)
      if (room && type === 'pharm')
        for (const a of [-1, 1]) {
          b.b(a * 5.58, 3.66, 2.839, 0.53, 0.15, 0.072, 0x78ffd8, LIT)
          b.b(a * 5.58, 3.66, 2.837, 0.15, 0.53, 0.068, 0x78ffd8, LIT)
        }
      b.label(0, 3.656, 2.836, Math.min(w - 0.6, type === 'diner' ? 5.6 : 7.9), 0.706, uv[type])
      if (type === 'diner') {
        for (const h of [3.21, 4.09]) b.b(0, h, 2.837, w - 0.28, 0.049, 0.061, 0x51ffff, LIT)
        b.b(-4.95, 7.96, 1.53, 0.28, 0.95, 2.8, dark)
        for (const k of [-1, 1]) b.label(-4.95 + k * 0.15, 7.96, 1.53, 2.75, 0.83, uv.cafe, (k * pi) / 2)
      }
    }
    b.c(w / 2 - 0.46, top / 2, 0.32, 0.128, top, 0.128, dark)
    for (let i = 0; i < 5; i++) b.b(w / 2 - 0.46, i * 3.19 + 0.64, 0.32, 0.187, 0.12, 0.187, iron)
  }
  for (const side of [-1, 1]) {
    const names =
      side > 0
        ? ['shop', 'garage', 'hotel', 'pharm', 'electric']
        : ['pharm', 'theater', 'diner', 'shop', 'garage']
    const colors = [0x654742, 0x62646b, 0x80594b, 0x746865, 0x534848]
    for (let i = 0; i < 5; i++) {
      const z = -32 + i * 14 + (side > 0 ? 1 : 6)
      b.frame(side * 10.35, 0, z, (-side * pi) / 2, () =>
        facade(
          names[i],
          14,
          [6, 4, 6, 4, 6][i],
          colors[i],
          (side === -1 && z === 2) || (side === 1 && z === 11),
          doors.find((d) => d.side === side && d.z === z)?.size ?? 0,
          side === -1 && z >= 16,
        ),
      )
      commit()
    }
  }
  buildEscapes(world, material)
  glow(-13.62, 6.19, 2, 3.4, 0xffbb60, 0.56)
  glow(13.62, 6.19, 11, 3.4, 0x78ffcb, 0.44)
  await phase('Placing vehicles', 64)
  // Silhouettes past the cordons.
  for (const side of [-1, 1]) {
    for (let i = -3; i <= 3; i++) {
      const x = i * 9,
        z = side * (39 + rng() * 12),
        h = 12 + rng() * 27
      b.b(x, h / 2, z, 9, h, 9, 0x413e40, BRICK)
      for (let j = 0; j < Math.floor(h / 3.5); j++)
        for (let n = -1; n <= 1; n++) {
          const lit = rng() < 0.09
          b.b(
            x + n * 2.5,
            j * 3.5 + 1.5,
            z - 4.52 * side,
            1.53,
            2.25,
            0.12,
            lit ? 0xc79762 : dark,
            lit ? LIT : GLASS,
          )
        }
      b.b(x, h + 0.8, z, 4, 1.6, 4, iron)
      b.c(x - 2, h + 2, z, 0.13, 6, 0.13, dark)
    }
    const z = side < 0 ? -31.2 : 22.2
    b.frame(0, 0, z, side < 0 ? 0 : pi, () => {
      // Terminate the south cordon within the garage masonry on both sides.
      const half = side > 0 ? 10.15 : 10.5
      for (let i = -3; i <= 3; i++) {
        const l = Math.max(-half, i * 3 - 1.5),
          r = Math.min(half, i * 3 + 1.5)
        b.b((l + r) / 2, 0.59, 0, r - l - 0.02, 1.18, 0.65, 0x76716a, STONE)
        b.b((l + r) / 2, 1.15, 0, r - l, 0.18, 0.76, 0xbfa059)
        b.c(i * 3, 1.69, 0, 0.09, 3.5, 0.09, dark)
        for (let k = 0; k < 12; k++) {
          for (const sign of [-1, 1]) {
            const x = i * 3 + sign * (k * 0.25 - 1.5)
            const start = Math.max(0, -half - x * sign),
              end = Math.min(1.5, half - x * sign)
            if (start < end)
              b.line(
                [x + sign * start, 1.23 + (start * 2.05) / 1.5, 0],
                [x + sign * end, 1.23 + (end * 2.05) / 1.5, 0],
                0.018,
                iron,
                0,
                true,
              )
          }
        }
      }
      b.b(0, 3.28, 0, 2 * half, 0.054, 0.054, iron)
      b.label(0, 1.92, 0.13, 3.5, 1.1, uv.warning)
      for (const x of [-6, 6]) {
        b.label(x, 0.68, 0.34, 2.36, 0.5, uv.danger)
        b.c(x, 3.5, 0, 0.2, 0.32, 0.2, 0xff2e12, LIT)
        glow(x, 3.5, z, 1.9, 0xff2409)
      }
    })
  }
  commit()
  for (const [i, [x, z]] of poles.entries()) {
    const s = Math.sign(x),
      lx = x - s * 1.02
    b.c(x, 3.5, z, 0.22, 7, 0.22, 0x4d4037)
    b.c(x, 0.62, z, 0.38, 1.3, 0.38, iron)
    b.b(x, 6.78, z, 2.25, 0.14, 0.18, 0x473b32)
    for (const ox of [-0.9, 0.05, 0.87]) {
      b.c(x + ox, 6.94, z, 0.1, 0.33, 0.1, dark)
      if (i + 2 < poles.length) {
        const [nx, nz] = poles[i + 2]
        cable([x + ox, 7, z], [nx + ox, 7, nz], 0.9 + ox * 0.22, 0.033)
      }
    }
    if (i % 2 === 0) {
      cable([x, 6.5, z], [-x, 6.65, z - 7], 1.28, 0.038)
      cable([x, 6.58, z], [-x, 6.71, z - 7], 1.54, 0.018)
    }
    b.line([x, 5.08, z], [lx, 5.96, z], 0.079, iron)
    b.b(lx, 5.97, z, 0.75, 0.17, 0.48, iron)
    b.b(lx, 5.846, z, 0.63, 0.084, 0.39, i === 0 || i === 5 ? 0xcff0ff : white, LIT)
    glow(lx, 5.74, z, 4.8, i === 0 || i === 5 ? 0x8dceff : 0xffb34f, 0.74)
    glow(lx, 5.79, z, 1.6, 0xffe1a2, 0.99)
    if (i % 2) {
      b.b(x, 3.3, z, 1.55, 0.42, 0.12, iron)
      b.label(x, 3.3, z + 0.063, 1.48, 0.39, uv.st)
      b.b(x, 2.26, z, 0.78, 0.78, 0.13, dark)
      b.label(x, 2.26, z + 0.067, 0.75, 0.75, uv.stop)
    }
    b.b(x, 1.3, z, 0.25, 0.31, 0.25, yellow)
  }
  for (const y of [5.6, 7.9, 10.2]) glow(7.6, y, -2.56, 5, 0xff2b0e, 0.4)
  glow(8, 3.1, -3, 8, 0xff5a16, 0.41)
  glow(-8.7, 3.32, 2, 7, 0x19e6f8, 0.44)
  commit()
  function van(paint: number) {
    const w = 2.36,
      depth = 5.5,
      h = 1.33,
      front = depth / 2
    b.b(0, 0.5, 0, w - 0.25, 0.32, depth, dark)
    b.b(0, (h + 0.49) / 2, 0, w, h - 0.49, depth, paint)
    b.b(0, h, front - 0.73, w - 0.12, 0.132, 1.35, paint, 0, 0.064)
    b.b(0, h + 0.41, 0.06, w - 0.15, 0.91, 1.84, paint)
    b.b(0, h + 0.454, 1.03, w - 0.37, 0.773, 0.094, 0x233545, GLASS, -0.34)
    b.b(0, h + 0.46, 1.11, 0.04, 0.782, 0.058, dark, 0, -0.34)
    b.b(0, h + 0.895, 0.087, w + 0.025, 0.136, 1.95, paint)
    b.b(0, h + 0.865, 1.098, w - 0.12, 0.063, 0.224, dark, 0, 0.12)
    for (const s of [-1, 1]) {
      b.b(s * 1.14, 1.071, 0.02, 0.068, 0.094, 2.78, alloy)
      b.b(s * 1.191, 1.798, -1.25, 0.041, 1.45, 0.035, iron)
      b.b(s * 1.195, 2.41, -1.86, 0.048, 0.039, 1.629, alloy)
      b.b(s * 1.198, 1.28, -1.86, 0.054, 0.094, 1.627, iron)
      b.b(s * 0.987, 1.363, 1.385, 0.079, 0.061, 0.42, iron)
    }
    b.b(0, h + 0.44, -0.9, w - 0.39, 0.684, 0.07, dark, GLASS, 0.19)
    for (const s of [-1, 1]) {
      b.line(
        [s * (w / 2 - 0.101), h + 0.11, 1.22],
        [s * (w / 2 - 0.101), h + 0.89, 0.876],
        0.109,
        paint,
        0,
        true,
      )
      b.b(s * (w / 2 - 0.057), h + 0.48, 0.035, 0.038, 0.683, 1.61, 0x142432, GLASS)
      b.b(s * (w / 2 - 0.024), h + 0.48, 0.033, 0.08, 0.772, 0.082, paint)
      b.b(s * (w / 2 + 0.01), h - 0.08, 0.19, 0.052, 0.043, 0.29, alloy)
      b.b(s * (w / 2 + 0.053), h + 0.18, 0.9, 0.42, 0.06, 0.06, dark)
      b.b(s * (w / 2 + 0.22), h + 0.28, 0.89, 0.18, 0.24, 0.135, iron)
      b.b(s * (w / 2 - 0.28), h - 0.23, front + 0.05, 0.4, 0.29, 0.088, dark)
      b.b(s * (w / 2 - 0.24), h - 0.24, -front - 0.037, 0.36, 0.2, 0.08, 0xab2916, LIT)
      b.b(s * 0.26, h + 0.16, 1.184, 0.63, 0.035, 0.045, dark, 0, 0, 0, 0.22)
      {
        b.c(s * 0.88, h - 0.22, front + 0.102, 0.3, 0.107, 0.3, white, LIT, pi / 2)
        b.ring(s * 0.88, h - 0.22, front + 0.166, 0.36, 0.36, 0.25, alloy)
        b.b(s * 0.88, h - 0.47, front + 0.075, 0.26, 0.09, 0.056, 0xff9116, LIT)
      }
      for (const z of [-1, 1]) {
        const wz = z * (front - 0.91),
          wx = (w / 2 - 0.104) * s,
          r = 0.494
        b.b(wx, r * 1.8, wz, 0.51, 0.24, r * 2.37, paint)
        b.c(wx, r, wz, r * 2, 0.39, r * 2, 0x101419, 0, 0, 0, pi / 2)
        b.c(wx + 0.201 * s, r, wz, r * 1.21, 0.026, r * 1.21, iron, 0, 0, 0, pi / 2)
        b.ring(wx + 0.22 * s, r, wz, r * 1.22, r * 1.22, 0.44, alloy, 0, 0, pi / 2)
        for (let i = 0; i < 6; i++)
          b.b(
            wx + 0.24 * s,
            r + Math.cos((i * pi) / 3) * r * 0.34,
            wz + Math.sin((i * pi) / 3) * r * 0.34,
            0.035,
            0.054,
            0.054,
            dark,
          )
      }
    }
    {
      b.b(0, 1.68, -1.85, w, 1.84, 1.76, paint)
      b.b(0, 2.58, -1.85, w + 0.04, 0.09, 1.89, alloy)
      for (const s of [-1, 1]) {
        b.label(s * (w / 2 + 0.012), 1.87, -1.85, 1.69, 0.385, uv.electric, (s * pi) / 2)
        b.b(s * 0.87, 1.66, -front - 0.038, 0.049, 1.59, 0.061, alloy)
      }
      b.b(0, 2.398, 0.12, 1.42, 0.152, 0.28, dark)
      for (let i = -2; i <= 2; i++) b.b(i * 0.28, 2.412, 0.23, 0.24, 0.12, 0.1, 0xcd5b17)
    }
    b.b(0, h - 0.237, front + 0.04, 1.23, 0.456, 0.12, dark)
    for (let i = -2; i <= 2; i++) b.b(0, h - 0.24 + i * 0.077, front + 0.11, 1.18, 0.026, 0.032, alloy)
    b.b(0, 0.47, front + 0.075, w + 0.072, 0.163, 0.23, iron)
    b.b(0, 0.48, -front - 0.06, w + 0.045, 0.14, 0.18, iron)
    b.label(0, 0.47, front + 0.196, 0.45, 0.174, uv.plate)
    b.label(0, 0.68, -front - 0.08, 0.45, 0.174, uv.plate, pi)
    {
      for (const x of [-0.59, 0.59]) b.b(x, 0.89, front + 0.25, 0.067, 0.86, 0.109, iron)
      b.b(0, 1.28, front + 0.249, 1.24, 0.067, 0.073, iron)
      b.b(0, 0.66, front + 0.249, 1.24, 0.067, 0.073, iron)
    }
  }
  for (const { x, z, w, kind } of props) {
    if (kind === 'divider') {
      b.b(x, 0.28, z, w, 0.56, 0.66, 0x8c877e, STONE)
      b.b(x, 0.66, z, w, 0.399, 0.38, 0x827f76, STONE)
      for (const s of [-1, 1]) {
        b.b(x, 0.687, z + s * 0.197, w, 0.26, 0.04, dark)
        for (let i = 0; i < Math.floor(w / 0.38); i++)
          b.b(x - w / 2 + 0.21 + i * 0.38, 0.687, z + s * 0.226, 0.169, 0.287, 0.021, yellow, 0, 0, 0, 0.49)
      }
    } else if (kind === 'bin') {
      b.b(x, 0.72, z, 1.61, 1.38, 3.24, 0x26504b)
      b.b(x, 1.46, z, 1.71, 0.16, 3.37, dark)
      for (let i = -3; i <= 3; i++) b.b(x, 0.76, z + i * 0.46, 1.69, 1.27, 0.057, 0x3e6458)
    } else {
      const big = kind === 'truck',
        burnt = kind === 'wreck'
      const paint = burnt
        ? 0x443b35
        : x > 23
          ? 0x5f7277
          : x > 18
            ? 0x643637
            : x > 9
              ? 0x52605c
              : x > 0
                ? 0x536977
                : 0x6a3430
      b.frame(
        x,
        Math.abs(x) > 6.4 ? 0.14 : 0,
        z,
        big ? 0 : burnt ? -0.056 : pi + (Math.abs(x) < 6 ? 0.065 : 0.016),
        () => {
          if (big) {
            van(x > 0 ? 0xd9d8bd : 0x596052)
            if (x > 0) utilityDetails(b, uv)
          } else saloon(b, paint, burnt, uv.plate)
        },
      )
      if (big && x > 0) for (const k of [-1, 1]) glow(x + k * 0.89, 2.43, z + 0.79, 1.68, 0xffa638, 0.67)
      if (big)
        for (const s of [-1, 1]) {
          glow(x + 0.88 * s, 1.11, z + 3.01, 3.3, 0xffbf63, 0.77)
          glow(x + 0.88 * s, 1.11, z + 3.03, 1.4, 0xffefb4, 0.95)
        }
    }
    commit()
  }
  await phase('Opening the side streets', 68)
  buildDistrict(world, material, uv, glow)
  buildRialto(world, material, glow)
  return {
    glows,
    floor,
    syncCellar: buildCellar(world, material, glow),
    syncFreight: buildFreight(world, material, glow),
    syncRecord: buildJukebox(world, material, glow),
    syncItems: serviceItems(world, material, uv),
  }
}
