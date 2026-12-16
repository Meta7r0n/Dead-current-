import { canvas } from './art.ts'
import { random } from './sim.ts'
// Hand-drawn condensed block lettering. Counters use even-odd winding.
const glyphs: Record<string, string> = {
  D: 'M0 0 H50 L66 14 V104 L51 120 H0Z M23 21 V99 H39 L43 95 V25 L39 21Z',
  E: 'M0 0 H58 V22 H23 V48 H52 V69 H23 V98 H59 V120 H0Z',
  A: 'M13 0 H56 L70 120 H46 L44 95 H24 L22 120 H-1Z M29 74 H41 L36 21 H34Z',
  C: 'M14 0 H52 L66 14 V44 H42 V25 L38 21 H27 L23 25 V95 L27 99 H38 L42 95 V74 H66 V106 L52 120 H14 L0 106 V14Z',
  U: 'M0 0 H23 V94 L28 99 H38 L43 94 V0 H66 V106 L52 120 H14 L0 106Z',
  R: 'M0 0 H52 L66 14 V53 L55 64 L66 74 V120 H43 V80 L37 74 H23 V120 H0Z M23 21 V53 H38 L43 48 V25 L39 21Z',
  N: 'M0 0 H24 L45 66 L43 0 H65 V120 H41 L20 53 L22 120 H0Z',
  T: 'M0 0 H64 V22 H44 V120 H20 V22 H0Z',
}
export function logo(el: HTMLCanvasElement, compact = false) {
  const ctx = el.getContext('2d')!,
    rng = random(344)
  el.width = compact ? 780 : 1560
  el.height = compact ? 403 : 806
  ctx.scale(compact ? 1.5 : 3, compact ? 1.5 : 3)
  function word(value: string, y: number, stretch: number) {
    ctx.save()
    ctx.translate(1, y)
    ctx.scale(stretch, 1)
    ctx.fillStyle = '#eae8d9'
    for (const c of value) {
      ctx.fill(new Path2D(glyphs[c]), 'evenodd')
      ctx.translate(c === 'E' ? 66 : c === 'A' ? 77 : 73, 0)
    }
    ctx.restore()
  }
  word('DEAD', 6, 1.08)
  word('CURRENT', 137, 1.032)
  ctx.fillStyle = '#ff632e'
  ctx.fill(new Path2D('M365 1 H409 L369 49 L399 46 L324 133 L347 74 L320 76Z'))
  ctx.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < (compact ? 6500 : 35000); i++) {
    const x = rng() * 520,
      y = rng() * 262
    ctx.fillStyle = 'rgba(0,0,0,' + (0.09 + rng() ** 3 * 0.82) + ')'
    const s = rng() ** 7 + 0.15
    ctx.fillRect(x, y, s, s * rng() * 2)
    if (i % 97 === 0) {
      ctx.fillRect(x, y, rng() * 29, 0.34)
      for (let j = 0; j < 19; j++) ctx.fillRect(x + rng() * 11, y + rng() * 2, 0.9, 0.56)
    }
  }
  for (let i = 0; i < 26; i++) {
    ctx.strokeStyle = 'rgba(0,0,0,.68)'
    ctx.lineWidth = 0.4 + rng() * 0.7
    let x = rng() * 510,
      y = rng() * 247
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let j = 0; j < 6; j++) {
      x += rng() * 3 - 2.5
      y += rng() * 3
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  const grain = canvas(160, 160),
    data = grain.createImageData(160, 160)
  for (let i = 0; i < data.data.length; i += 4) {
    const n = rng() * 255
    data.data[i] = data.data[i + 1] = data.data[i + 2] = n
    data.data[i + 3] = 255
  }
  grain.putImageData(data, 0, 0)
  document.documentElement.style.setProperty('--grit', 'url(' + grain.canvas.toDataURL() + ')')
}
