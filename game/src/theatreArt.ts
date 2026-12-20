import * as T from 'three'
import { Batch, canvas, STONE, FABRIC, LIT, GLASS } from './art.ts'
import { flights, steps, decks, split, lobby, auditorium } from './rialto.ts'
type Glow = (x: number, y: number, z: number, size: number, color: number, strength: number) => void
const pi = Math.PI,
  gold = 0xc9944b,
  champagne = 0xffdaa2,
  black = 0x221b20,
  walnut = 0x522526,
  velvet = 0x982035,
  garnet = 0x56172a,
  jade = 0x133c40,
  ivory = 0xe7cda0,
  plaster = 0x947162,
  neon = 0xff522b,
  lit = 0xffe3a4

// Painted advertisements, letter board and interior enamel signs share one sheet.
function lettering(m: T.ShaderMaterial) {
  const c = canvas(2048, 1536),
    uv: Record<string, number[]> = {}
  const cream = '#ffe2a3',
    ink = '#241b21',
    teal = '#13343a',
    ruby = '#74142a'
  function plate(name: string, x: number, y: number, w: number, h: number, bg: string, draw: () => void) {
    c.save()
    c.translate(x, y)
    c.fillStyle = bg
    c.fillRect(0, 0, w, h)
    c.beginPath()
    c.rect(0, 0, w, h)
    c.clip()
    draw()
    c.restore()
    uv[name] = [(x + 2) / 2048, 1 - (y + h - 2) / 1536, (w - 4) / 2048, (h - 4) / 1536]
  }
  function text(s: string, x: number, y: number, px: number, w: number, col = cream, font = 'sans-serif') {
    c.fillStyle = col
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = '900 ' + px + 'px ' + font
    c.fillText(s, x, y, w)
  }
  function fan(x: number, y: number, r: number, col: string, n = 20) {
    c.strokeStyle = col
    c.lineWidth = 4
    for (let i = 0; i <= n; i++) {
      const a = (i * pi) / n
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + r * Math.cos(a), y - r * Math.sin(a))
      c.stroke()
    }
  }
  plate('name', 0, 0, 1536, 256, ruby, () => {
    fan(768, 260, 805, '#9f2935', 44)
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#fc9c48'
        c.fillRect(768 + s * (536 + 23 * i), 54 + i * 19, s * (201 - i * 23), 7)
      }
    for (const [i, ch] of Array.from('RIALTO').entries()) {
      text(ch, 343 + i * 170, 148, 237, 168, ink)
      text(ch, 343 + i * 170, 138, 237, 168, '#fff0ba')
    }
  })
  plate('bill', 0, 256, 1536, 256, '#ffdd96', () => {
    c.fillStyle = '#cea86a'
    for (let i = 0; i < 6; i++) c.fillRect(0, 8 + i * 48, 1536, 2)
    text('★    M I D N I G H T   S H O W    ★', 768, 62, 67, 1390, ruby)
    text('T H E   B L A C K O U T', 768, 172, 115, 1440, ink)
  })
  ;[
    'C O N C E S S I O N S',
    'A U D I T O R I U M',
    '↑    AUDITORIUM    •    3',
    '←   CONCESSIONS   →',
    'R I A L T O',
    'L O C K E D',
    'P O P C O R N',
    'M I L L H A V E N   •   1 9 2 8',
  ].forEach((s, i) => {
    plate(
      'tag' + i,
      (i % 2) * 768,
      512 + 128 * Math.floor(i / 2),
      768,
      128,
      i === 5 || i === 6 ? ruby : teal,
      () => {
        c.strokeStyle = '#c58c4b'
        c.lineWidth = 4
        c.strokeRect(9, 8, 750, 111)
        text(s, 384, 68, 84, 696)
      },
    )
  })
  for (let j = 0; j < 2; j++) {
    plate('poster' + j, 1536, j * 768, 512, 768, j ? '#182b3e' : '#4c0d24', () => {
      const orange = j ? '#69c9bf' : '#ff8541'
      fan(256, 500, 560, j ? '#245164' : '#781930', 25)
      c.fillStyle = orange
      c.beginPath()
      c.arc(256, 276, 162, 0, 2 * pi)
      c.fill()
      c.fillStyle = '#10151e'
      for (let i = 0; i < 16; i++) {
        const y = 500 - ((i * 103 + 47) % 182)
        c.fillRect(i * 33, y, 35, 540 - y)
        for (let l = 0; l < 4; l++) {
          c.fillStyle = orange
          c.fillRect(8 + i * 33, y + 9 + l * 23, 6, 10)
          c.fillStyle = '#10151e'
        }
      }
      c.fillRect(0, 524, 512, 256)
      if (j) {
        c.beginPath()
        c.arc(219, 253, 127, 0, pi * 2)
        c.fill()
        c.fillRect(256, 171, 7, 243)
      } else {
        c.fillStyle = cream
        c.beginPath()
        for (const [x, y] of [
          [290, 109],
          [143, 326],
          [231, 312],
          [181, 461],
          [355, 244],
          [265, 260],
        ])
          c.lineTo(x, y)
        c.fill()
      }
      text('R I A L T O    P I C T U R E S', 256, 50, 26, 434)
      text(j ? 'LAST TRAIN' : 'BLACKOUT', 256, 600, 87, 462, cream, 'serif')
      text(j ? 'T O    M I L L H A V E N' : 'A   C I T Y   I N   D A R K N E S S', 256, 670, 27, 420, orange)
      c.strokeStyle = cream
      c.lineWidth = 5
      c.strokeRect(15, 15, 482, 738)
    })
  }
  plate('menu', 0, 1024, 1024, 512, ink, () => {
    for (const [i, s] of ['BUTTERED POPCORN', 'SODA  /  LARGE', 'CHOCOLATE MALTS', 'CANDY BOX'].entries()) {
      text(s, 364, 89 + i * 111, 63, 674)
      text(['25¢', '15¢', '35¢', '10¢'][i], 864, 89 + i * 111, 79, 200, '#ffac55')
    }
  })
  plate('crest', 1024, 1024, 512, 512, ruby, () => {
    fan(256, 421, 370, '#ca7943', 26)
    c.fillStyle = ink
    c.beginPath()
    c.arc(256, 261, 172, 0, pi * 2)
    c.fill()
    text('R', 249, 276, 301, 316, cream, 'serif')
    c.strokeStyle = cream
    c.lineWidth = 6
    c.strokeRect(9, 9, 494, 494)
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

export function buildRialto(world: T.Scene, m: T.ShaderMaterial, glow: Glow) {
  const { mat, uv } = lettering(m)
  const b = new Batch(),
    t = new Batch()
  function plaque(x: number, y: number, z: number, w: number, h: number, key: string, yaw = 0) {
    b.frame(x, y, z, yaw, () => {
      b.b(0, 0, -0.041, w + 0.086, h + 0.086, 0.076, gold)
      b.b(0, 0, 0.002, w + 0.028, h + 0.028, 0.031, black)
    })
    t.label(x + Math.sin(yaw) * 0.022, y, z + Math.cos(yaw) * 0.022, w, h, uv[key], yaw)
  }
  // Mercer Street. A stepped terra-cotta crown, fluted pilasters and a two-sided
  // neon blade sit behind the walkable edge of the old canopy.
  b.frame(-10.35, 0, -12, pi / 2, () => {
    b.b(0, 10.54, 0, 14, 13.96, 0.4, 0x63443b, STONE)
    b.b(0, 9.49, 0.23, 11.94, 10.58, 0.18, jade)
    for (const s of [-1, 1]) {
      b.b(s * 4.45, 1.7, 0.21, 5.09, 3.39, 0.36, jade)
      for (const x of [2.25, 4.53, 6.62]) {
        b.b(s * x, 1.58, 0.53, 0.38, 3.14, 0.54, black)
        for (const k of [-1, 1]) b.b(s * x + 0.123 * k, 1.67, 0.815, 0.037, 2.61, 0.044, gold)
        for (const y of [0.32, 2.83]) b.b(s * x, y, 0.57, 0.49, 0.16, 0.61, gold)
      }
      for (const x of [3.38, 5.57]) b.b(s * x, 1.69, 0.48, 1.78, 2.62, 0.16, black)
      for (let j = 0; j < 4; j++) {
        const x = s * (6.51 - j * 0.55),
          h = 10.09 - j * 0.74
        b.b(x, 4.2 + h / 2, 0.36, 0.49, h, 0.46, j % 2 ? 0x80513b : 0xb98251, STONE)
        b.b(x, 4.4 + h / 2, 0.605, 0.056, h - 0.54, 0.036, j % 2 ? neon : gold, j % 2 ? LIT : 0)
      }
      for (let i = 0; i < 6; i++) {
        const y = 8.39 + i * 0.4
        b.line([0, 5.1, 0.37], [s * 4.55, y, 0.37], 0.055, gold, 0, true)
      }
    }
    for (let j = 0; j < 5; j++) {
      const w = 13.97 - j * 1.95
      b.b(0, 14.18 + j * 0.72, 0.25, w, 0.73, 0.61, 0x95603e, STONE)
      b.b(0, 14.5 + j * 0.72, 0.57, w, 0.085, 0.105, gold)
    }
    // The shallow blade hangs above the player's head on the awning.
    b.b(0, 11.16, 1.02, 0.68, 7.5, 1.68, garnet)
    for (const s of [-1, 1])
      for (const z of [0.32, 1.78]) b.b(s * 0.364, 11.16, z, 0.072, 7.46, 0.053, neon, LIT)
    for (const y of [7.46, 14.88]) b.b(0, y, 1.05, 0.92, 0.15, 1.83, gold)
    b.b(0, 11.18, 1.88, 0.1, 7.41, 0.1, neon, LIT)
    b.b(0, 3.58, 1.53, 13.61, 1.05, 2.61, garnet)
    b.b(0, 4.155, 1.42, 14, 0.11, 2.84, 0x625554, STONE)
    for (const y of [3.01, 3.13, 4.045, 4.145]) {
      b.b(0, y, 1.52, 13.82, 0.056, 2.77, gold)
      b.b(0, y, 2.92, 13.84, 0.043, 0.046, neon, LIT)
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) b.b(s * (4.96 + 0.22 * i), 3.57, 2.9, 0.11, 0.48 - i * 0.06, 0.08, lit, LIT)
      for (let i = 0; i < 10; i++) b.b(s * (6.65 - i * 0.145), 3.56, 2.92, 0.062, 0.81, 0.09, gold)
    }
    for (let i = 0; i < 52; i++) {
      const x = (i - 25.5) * 0.26
      for (const y of [3.195, 3.978]) b.s(x, y, 2.947, 0.075, 0.075, 0.064, lit, LIT)
      if (i % 2 === 0) for (const z of [0.94, 1.65, 2.36]) b.b(x, 3.033, z, 0.126, 0.043, 0.13, lit, LIT)
    }
  })
  plaque(-9.62, 6.05, -12, 8.62, 1.53, 'name', pi / 2)
  plaque(-7.432, 3.585, -12, 9.19, 0.677, 'bill', pi / 2)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const r = uv.name
      t.label(
        -9.3,
        14.14 - 1.18 * i,
        -12 + s * 0.348,
        1.07,
        1.065,
        [r[0] + (i * 170 + 258) / 2048, r[1], 170 / 2048, r[3]],
        s < 0 ? pi : 0,
      )
    }
    for (const [i, x] of [3.38, 5.57].entries())
      plaque(-9.74, 1.62, -12 + s * x, 1.35, 2.11, 'poster' + (s < 0 ? 1 - i : i), pi / 2)
    glow(-7.37, 3.5, -12 + s * 4.4, 3.55, 0xff6429, 0.39)
    glow(-9.38, 5.94, -12 + s * 3.33, 3.11, 0xff4524, 0.42)
  }
  // Walls and floor slabs. The stairwell stays open to the ceiling.
  b.b(-14.24, 5.69, -18.99, 8.48, 11.12, 0.17, walnut)
  b.b(-14.24, 7.5, -5.08, 8.48, 7.97, 0.2, walnut)
  b.b(-14.24, 11.19, -12, 8.48, 0.16, 14, plaster, STONE)
  for (const x of [-18.35, -10.44]) {
    b.b(x, 5.64, -16.45, 0.22, 11.16, 5.1, walnut)
    b.b(x, 7.51, -9.54, 0.22, 7.52, 8.78, walnut)
  }
  for (const o of decks) {
    b.b(o.x, 0.15 + (o.bottom + o.h) / 2, o.z, o.w, o.h - o.bottom, o.d, black, STONE)
    b.b(o.x, 0.156 + o.h, o.z, o.w, 0.012, o.d, garnet, FABRIC)
  }
  b.b(-14.25, 3.9, -13.88, 7.76, 0.55, 0.13, walnut)
  for (const s of [-1, 1]) {
    b.b(-14.25 + s * 2.855, 2.12, -13.95, 2.47, 4.16, 0.13, walnut)
    plaque(-14.25 + s * 2.88, 1.79, -13.85, 1.04, 1.61, 'poster' + (s > 0 ? 1 : 0))
  }
  // Timber risers with carpet runners and brass stair rods.
  for (const q of steps) {
    const h = 0.15 + q.h
    b.b(q.x, h - (q.h - q.bottom) / 2, q.z, q.w, q.h - q.bottom, q.d + 0.002, walnut)
    b.b(q.x, h - 0.075, q.z, q.w - 0.26, 0.174, q.d + 0.01, velvet, FABRIC)
    b.b(q.x, h + 0.018, q.z + (q.x === -14.25 ? 1 : -1) * q.d * 0.43, q.w - 0.19, 0.022, 0.038, gold)
    for (const s of [-1, 1]) b.b(q.x + s * (q.w * 0.5 - 0.25), h + 0.017, q.z, 0.045, 0.012, q.d, champagne)
  }
  function rail(x: number, z: number, y: number, X: number, Z: number, Y: number, n: number) {
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        xx = x + (X - x) * u,
        zz = z + (Z - z) * u,
        yy = 0.15 + y + (Y - y) * u
      const post = i === 0 || i === n
      b.c(xx, yy + 0.48, zz, post ? 0.116 : 0.043, 1, 0.043 + (post ? 0.073 : 0), gold)
      if (post) {
        b.c(xx, yy + 0.15, zz, 0.218, 0.3, 0.218, black)
        b.s(xx, yy + 1.09, zz, 0.185, 0.185, 0.185, champagne)
      } else b.c(xx, yy + 0.48, zz, 0.089, 0.138, 0.089, gold)
    }
    for (const h of [0.18, 0.96])
      b.line([x, 0.15 + y + h, z], [X, 0.15 + Y + h, Z], h > 0.5 ? 0.088 : 0.048, gold)
  }
  for (const [i, f] of flights.entries()) {
    const x = i === 1 ? f.x2 - 0.075 : f.x1 + 0.075
    rail(x, f.start, f.low, x, f.end, f.high, f.n)
    if (i === 0 || i === 3) rail(f.x2 - 0.075, f.start, f.low, f.x2 - 0.075, f.end, f.high, f.n)
  }
  rail(-15.85, -13.83, lobby, -12.65, -13.83, lobby, 13)
  rail(-16, -11.75, auditorium, -16, -6.95, auditorium, 18)
  for (const x of [-15.85, -12.65]) {
    for (const q of steps.filter((q) => q.bottom === split && Math.abs(q.x - x) < 1.3))
      b.b(x, 0.15 + q.h / 2, q.z, 0.124, q.h, q.d, walnut)
    b.line([x, 4.21, -13.9], [x, 2.18, -17.05], 0.14, gold)
  }
  // Sunburst above the half landing. Tall fluted light fixtures frame the turn.
  for (let i = -10; i <= 10; i++) {
    const a = 0.149 * i
    b.line(
      [-14.25, 4.09, -18.82],
      [-14.25 + Math.sin(a) * 3.58, 4.09 + Math.cos(a) * 3.58, -18.82],
      i % 2 ? 0.046 : 0.088,
      gold,
      0,
      true,
    )
  }
  plaque(-14.25, 4.91, -18.66, 1.48, 1.48, 'crest')
  plaque(-14.25, 3.56, -18.66, 3.39, 0.52, 'tag3')
  for (const s of [-1, 1]) {
    const x = -14.25 + 3.02 * s
    for (const k of [-1, 0, 1]) {
      b.b(x + k * 0.164, 4.67, -18.64, 0.126, k ? 2.16 : 2.85, 0.16, k ? gold : lit, k ? 0 : LIT)
      b.b(x + k * 0.164, 4.67, -18.55, 0.051, k ? 1.47 : 2.09, 0.028, lit, LIT)
    }
    glow(x, 4.69, -18.38, 2.85, 0xffae47, 0.53)
  }
  function pendant(x: number, y: number, z: number, ceiling: number, r: number) {
    b.c(x, (ceiling + y) / 2, z, 0.055, ceiling - y, 0.055, gold)
    for (let i = 0; i < 3; i++) {
      const d = r * (1 - i * 0.22),
        h = y - i * 0.12
      b.c(x, h, z, d, 0.115, d, lit, LIT)
      b.c(x, h + 0.062, z, d + 0.065, 0.043, d + 0.065, gold)
    }
    glow(x, y - 0.18, z, r * 2.47, 0xffb151, 0.36)
  }
  pendant(-14.25, 7.93, -15.55, 11.1, 1.44)
  pendant(-14, 7.08, -8.02, 7.41, 0.84)
  pendant(-13.35, 10.52, -8.89, 11.1, 1.16)
  for (const [x, dir] of [
    [-18.23, 1],
    [-10.56, -1],
  ]) {
    for (let z = -18.52; z < -5.4; z += 1.61) {
      b.b(x, 7.48, z, 0.089, 7.09, 0.094, gold)
      for (const y of [6.18, 9.33]) {
        b.b(x + dir * 0.049, y, z, 0.11, 0.84, 0.18, black)
        b.b(x + dir * 0.119, y, z, 0.083, 0.58, 0.123, lit, LIT)
      }
    }
    for (const y of [4.38, 5.12, 7.35, 7.82, 8.66, 10.96]) b.b(x, y, -12, 0.1, 0.074, 13.67, gold)
  }
  // Second floor snack bar, with a lit candy case, popcorn kettle and soda taps.
  const y = lobby + 0.15
  b.frame(-11.38, y, -8.015, -pi / 2, () => {
    b.b(0, 0.56, 0.59, 5.58, 1.12, 0.82, jade)
    for (let i = -14; i <= 14; i++) b.b(i * 0.186, 0.51, 1.01, 0.037, 0.84, 0.036, gold)
    for (const h of [0.11, 0.98, 1.095]) b.b(0, h, 0.62, 5.58, 0.05, 0.89, gold)
    b.b(0, 1.17, 0.56, 5.6, 0.13, 1.14, ivory, STONE)
    b.b(0, 1.975, -0.65, 5.68, 2.46, 0.22, jade)
    for (const h of [1.27, 1.76, 2.25]) b.b(0, h, -0.42, 5.6, 0.055, 0.39, gold)
    for (const s of [-1, 1])
      for (let i = 0; i < 8; i++) {
        const x = s * (1.14 + i * 0.188)
        for (const h of [1.3, 1.79]) {
          b.c(x, h + 0.129, -0.42, 0.112, 0.254, 0.112, i % 2 ? 0x96371f : 0x1c6555)
          b.c(x, h + 0.171, -0.42, 0.115, 0.071, 0.115, champagne)
          b.c(x, h + 0.292, -0.42, 0.058, 0.092, 0.058, gold)
        }
      }
    b.b(0, 2.93, 0.34, 5.6, 0.45, 1.54, velvet)
    for (let i = 0; i < 28; i++) b.b(-2.7 + i * 0.2, 2.7, 1.07, 0.078, 0.045, 0.076, lit, LIT)
    // Striped kettle and a mound of corn in the glass warmer.
    b.b(-1.93, 1.36, 0.58, 1.02, 0.25, 0.74, velvet)
    b.b(-1.93, 2.36, 0.58, 1.02, 0.24, 0.74, velvet)
    for (const s of [-1, 1])
      for (const k of [-1, 1]) b.b(-1.93 + s * 0.47, 1.85, 0.58 + k * 0.32, 0.052, 0.87, 0.053, gold)
    b.c(-1.93, 2.12, 0.58, 0.48, 0.233, 0.46, black)
    b.b(-1.93, 1.549, 0.58, 0.91, 0.132, 0.613, 0xf1b656)
    for (let i = 0; i < 36; i++)
      b.s(
        -2.31 + (i % 8) * 0.107,
        1.623 + 0.054 * Math.sin(i * 1.6),
        0.34 + (i % 5) * 0.12,
        0.136,
        0.153,
        0.13,
        i % 3 ? 0xffc74e : 0xffebb3,
      )
    for (let i = 0; i < 3; i++) {
      b.b(0.1, 1.26 + i * 0.146, 0.82 - i * 0.131, 1.76, 0.072, 0.295, black)
      for (let j = 0; j < 7; j++) {
        const x = -0.62 + j * 0.238
        b.b(
          x,
          1.321 + i * 0.146,
          0.82 - i * 0.131,
          0.202,
          0.069,
          0.206,
          [0xbd261f, 0x1f9587, 0xf6972c][(i + j) % 3],
        )
        b.b(x, 1.36 + i * 0.146, 0.82 - i * 0.131, 0.065, 0.012, 0.18, champagne)
      }
    }
    b.b(1.88, 1.71, 0.32, 1.18, 0.96, 0.42, black)
    b.b(1.88, 2.03, 0.54, 1.136, 0.257, 0.062, velvet)
    for (let j = 0; j < 4; j++) {
      b.b(1.5 + j * 0.25, 1.85, 0.625, 0.181, 0.157, 0.18, j % 2 ? jade : 0xad4025)
      b.c(1.5 + j * 0.25, 1.74, 0.636, 0.057, 0.114, 0.061, black)
      b.c(1.5 + j * 0.25, 1.42, 0.765, 0.158, 0.346, 0.158, ivory)
      b.c(1.5 + j * 0.25, 1.42, 0.765, 0.16, 0.165, 0.16, velvet)
    }
  })
  plaque(-12.52, y + 2.944, -8.015, 4.04, 0.42, 'tag0', -pi / 2)
  plaque(-10.906, y + 1.83, -8.015, 2.11, 1.05, 'menu', -pi / 2)
  plaque(-12.35, y + 2.36, -9.945, 0.938, 0.176, 'tag6', -pi / 2)
  plaque(-14.17, y + 1.85, -5.24, 2.67, 0.88, 'tag4', pi)
  plaque(-17.07, 8.85, -5.24, 1.99, 0.43, 'tag2', pi)
  for (const s of [-1, 1]) b.b(-14.25 + s * 1.395, 4.594, -13.97, 0.106, 0.89, 0.091, gold)
  plaque(-14.25, 4.584, -13.98, 2.72, 0.41, 'tag3', pi)
  plaque(-14.25, 4.584, -13.7, 2.72, 0.41, 'tag4')
  plaque(-17.07, 7.97, -11.797, 1.94, 0.41, 'tag2')
  b.b(-17.07, 7.98, -11.88, 2.14, 0.61, 0.12, walnut)
  for (const x of [-17.78, -16.42]) b.c(x, 9.68, -11.88, 0.045, 2.86, 0.045, gold)
  plaque(-13.31, 9.22, -12.017, 2.22, 0.46, 'tag4', pi)
  for (const i of [-2, -1, 0, 1, 2]) b.b(-13.31 + i * 1.06, 9.37, -11.99, 0.051, 3.42, 0.035, gold)
  b.b(-13.31, 7.73, -11.99, 5.48, 0.113, 0.046, gold)
  // Balcony foyer. Two heavy, locked pairs of doors stop at the future auditorium.
  const floor = auditorium + 0.15
  b.b(-13.31, floor + 1.76, -11.86, 5.53, 3.53, 0.215, garnet)
  b.b(-13.31, floor + 0.016, -9.11, 4.99, 0.026, 4.33, velvet, FABRIC)
  for (const s of [-1, 1]) {
    b.b(-13.31 + s * 2.38, floor + 0.034, -9.11, 0.034, 0.021, 4.2, gold)
    b.b(-13.31, floor + 0.034, -9.11 + s * 2.06, 4.76, 0.021, 0.04, gold)
    const x = -13.31 + s * 1.19
    b.b(x, floor + 1.27, -11.719, 2.18, 2.54, 0.11, gold)
    for (const k of [-1, 1]) {
      const X = x + k * 0.521
      b.b(X, floor + 1.258, -11.65, 1.022, 2.453, 0.11, walnut)
      b.b(X, floor + 1.285, -11.59, 0.847, 2.194, 0.019, velvet, FABRIC)
      b.b(X, floor + 0.222, -11.57, 0.951, 0.278, 0.049, gold)
      b.c(X, floor + 1.863, -11.559, 0.535, 0.055, 0.535, gold, 0, pi / 2)
      b.c(X, floor + 1.863, -11.518, 0.444, 0.034, 0.444, black, GLASS, pi / 2)
      b.b(X - k * 0.32, floor + 1.039, -11.478, 0.047, 0.644, 0.086, gold)
      for (const h of [0.76, 1.32]) b.b(X - k * 0.32, floor + h, -11.532, 0.062, 0.071, 0.139, gold)
    }
    plaque(x, floor + 1.42, -11.442, 0.726, 0.183, 'tag5')
    b.b(x, floor + 1.04, -11.41, 0.665, 0.095, 0.083, black)
    b.b(x, floor + 0.987, -11.352, 0.17, 0.208, 0.088, gold)
    b.b(x, floor + 2.612, -11.624, 0.307, 0.04, 0.064, neon, LIT)
  }
  plaque(-13.31, floor + 2.96, -11.555, 3.49, 0.499, 'tag1')
  plaque(-13.68, 9.36, -5.25, 3.11, 0.52, 'tag7', pi)
  for (const s of [-1, 1])
    plaque(-10.67, 9.36, -8.46 + 1.48 * s, 1.24, 1.87, 'poster' + (s > 0 ? 1 : 0), -pi / 2)
  world.add(b.mesh(m), t.mesh(mat))
}
