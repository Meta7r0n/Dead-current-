import { locker } from './upper.ts'
import { rx, stairMid, areaAt, bounds, doors, fitted, places, walls, type Point } from './block.ts'
import { props, poles } from './sim.ts'

const badges = [
  [-3, 4],
  [-14.22, 2],
  [-14.27, -12],
  [-23, -3.2],
  [-14.25, 16],
  [14.25, -3],
  [19.47, -17],
  [22.74, 8],
  [14.25, 11],
]
// Survey drawing at 20 pixels per world metre. Preserve the same north and east as the game.
export function drawPlan(
  canvas: HTMLCanvasElement,
  player: Point & { yaw: number },
  selected: number,
  travel?: (i: number) => void,
  task = 'search',
) {
  const c = canvas.getContext('2d')!
  const w = bounds.east - bounds.west,
    d = bounds.south - bounds.north
  canvas.width = (w + 4) * 20
  canvas.height = (d + 4) * 20
  c.setTransform(20, 0, 0, 20, canvas.width / 2, (-bounds.north + 2) * 20)
  function rect(x: number, z: number, w: number, d: number, fill: string, edge?: string) {
    c.fillStyle = fill
    c.fillRect(x - w / 2, z - d / 2, w, d)
    if (edge) {
      c.lineWidth = 0.09
      c.strokeStyle = edge
      c.strokeRect(x - w / 2, z - d / 2, w, d)
    }
  }
  function dot(x: number, z: number, r: number, fill: string) {
    c.beginPath()
    c.arc(x, z, r, 0, 2 * Math.PI)
    c.fillStyle = fill
    c.fill()
  }
  rect(0, -4.5, w, d, '#34444a', '#9eaeac')
  rect(0, -4.5, 12.8, d, '#253136')
  for (let i = -29; i < 22; i += 4) rect(0, i, 0.126, 1.93, '#869596')
  for (let i = -25; i <= 25; i += 5) rect(i, -4.5, 0.043, d, '#a0bec123')
  for (let i = -30; i <= 20; i += 5) rect(0, i, w, 0.043, '#a0bec123')
  for (const door of doors) {
    const { side, z, size } = door
    const id = areaAt({ x: side * 14.25, z })
    rect(
      side * 14.25,
      z,
      8.5,
      ['hotel', 'garage', 'diner'].includes(door.id) ? 13.83 : size,
      places[id].color + (id === selected ? '71' : '2c'),
    )
    for (const x of door.id === 'garage' ? [10] : [10, 18.5]) rect(x * side, z, 0.32, size, places[id].color)
  }
  const accent = places[8].color
  for (const [z1, z2] of [
    [rx.storeNorth, rx.storeSouth],
    [rx.north, rx.south],
  ]) {
    rect(14.25, (z1 + z2) / 2, 8.5, z2 - z1, accent + (selected === 8 ? '66' : '2c'))
    rect(10, (z1 + z2) / 2, 0.32, z2 - z1, accent)
  }
  for (let i = 0; i < 8; i++) rect(rx.start + (i * (rx.end - rx.start)) / 8, stairMid, 0.2, 2.82, '#adcbbe')
  for (const b of walls) rect(b.x, b.z, b.w, b.d, '#121c21', '#627075')
  for (const b of [...props, ...fitted]) rect(b.x, b.z, b.w, b.d, '#152125', '#8a9390')
  for (const [x, z] of poles) dot(x, z, 0.247, '#a6a28f')
  rect(locker.x, 1.2, 2.38, 5.47, task === 'open' ? '#3a9b84' : '#ba8a37', '#fff0cb')
  c.fillStyle = '#141d23'
  c.font = 'bold 1.49px sans-serif'
  c.textAlign = 'center'
  c.fillText('04', locker.x, 1.61)
  // North arrow inside the cordoned-off corner.
  c.fillStyle = '#b6bfbe'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 1.5px sans-serif'
  c.fillText('N', -23.25, -23.17)
  c.beginPath()
  c.moveTo(-23.25, -29.32)
  c.lineTo(-22.23, -25.01)
  c.lineTo(-23.25, -25.67)
  c.lineTo(-24.27, -25.01)
  c.closePath()
  c.fill()
  c.font = 'bold 1.97px sans-serif'
  const marks = badges.map(([x, z], i) => {
    const col = places[i].color
    if (Math.hypot(x - player.x, z - player.z) < 3.09) {
      if (i === 0 || i === 3 || i === 7) z += player.z > z ? -4 : 4
      else x += player.x >= x ? -2.64 : 2.64
    }
    if (i === selected) dot(x, z, 2.02, '#fff9e3')
    dot(x, z, 1.82, '#0a1015')
    dot(x, z, 1.58, col)
    c.fillStyle = '#11171a'
    c.fillText(String(i + 1), x, z + 0.073)
    return { x, z }
  })
  if (task === 'carrying') {
    const x = locker.x,
      z = locker.z - 1.55
    dot(x, z, 1.47, '#141a1c')
    c.lineWidth = 0.18
    c.strokeStyle = '#ffcf60'
    c.beginPath()
    c.arc(x - 0.49, z - 0.45, 0.47, 0, Math.PI * 2)
    c.moveTo(x - 0.16, z - 0.12)
    c.lineTo(x + 0.71, z + 0.75)
    c.lineTo(x + 0.98, z + 0.49)
    c.stroke()
  }
  c.save()
  c.translate(player.x, player.z)
  c.rotate(player.yaw)
  c.beginPath()
  c.moveTo(0, 0)
  c.arc(0, 0, 6, -2.16, -0.98)
  c.closePath()
  c.fillStyle = '#ff6a2942'
  c.fill()
  c.beginPath()
  c.moveTo(0, -1.79)
  c.lineTo(1.21, 1.25)
  c.lineTo(0, 0.73)
  c.lineTo(-1.21, 1.25)
  c.closePath()
  c.lineWidth = 0.29
  c.strokeStyle = '#fff5dc'
  c.stroke()
  c.fillStyle = '#ff5d21'
  c.fill()
  c.restore()
  canvas.onclick = travel
    ? (e) => {
        const r = canvas.getBoundingClientRect(),
          x = ((e.clientX - r.left) / r.width) * (w + 4) - w / 2 - 2,
          z = ((e.clientY - r.top) / r.height) * (d + 4) + bounds.north - 2
        const i = marks.findIndex((m) => Math.hypot(m.x - x, m.z - z) < 2.51)
        if (i !== -1) travel(i)
      }
    : null
}
