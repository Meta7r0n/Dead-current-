import {
  below,
  bends,
  bendRadius,
  ramp,
  deck,
  stalls,
  retaining,
  gates,
  cellarWalls,
  cellar,
  lockedLinks,
  hatch,
  serviceWalls,
  serviceFloors,
  lift,
  obstructions,
} from './lower.ts'
import { region } from './rialto.ts'
import { locker } from './upper.ts'
import { auto, rx, stairMid, areaAt, bounds, doors, fitted, places, walls, type Point } from './block.ts'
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
  player: Point & { yaw: number; y?: number },
  selected: number,
  travel?: (i: number) => void,
  task = 'search',
  linked = false,
) {
  const c = canvas.getContext('2d')!
  const w = bounds.east - bounds.west,
    d = auto.back - bounds.north,
    streetDepth = bounds.south - bounds.north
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
  const lower = below(player)
  let marks: { x: number; z: number }[] = []
  if (lower) {
    // Match the street drawing's aspect ratio, north at the top.
    const scale = Math.min(canvas.width / 74, canvas.height / 54)
    const midX = 2
    c.setTransform(scale, 0, 0, scale, canvas.width / 2 - midX * scale, canvas.height / 2)
    rect(
      (cellar.west + cellar.east) / 2,
      (cellar.north + cellar.south) / 2,
      cellar.east - cellar.west,
      cellar.south - cellar.north,
      '#624332',
      '#deac67',
    )
    rect((hatch.lip + hatch.bottom) / 2, hatch.z, hatch.bottom - hatch.lip, hatch.half * 2, '#9a8156')
    for (let i = 0; i < 9; i++) rect(hatch.lip + 0.29 + i * 0.675, hatch.z, 0.12, 2.24, '#f1d2a1')
    for (const b of cellarWalls) rect(b.x, b.z, b.w, b.d, '#e3c397')
    for (const b of serviceFloors) rect(b.x, b.z, b.w, b.d, b.x < -10 ? '#564735' : '#385057')
    for (const b of serviceWalls) rect(b.x, b.z, b.w, b.d, '#c6cfc8')
    rect(-29.4, lift.z, 3.8, 3.2, '#97723e', '#ffce7e')
    rect((deck.east + deck.west) / 2, ramp.end, deck.east - deck.west, deck.south - deck.north, '#2c3e46')
    for (const { x, z } of stalls) rect(x, z, 5.1, 2.66, z < ramp.end ? '#234f61' : '#624132', '#b6bab0')
    // Trace the outside arc and return along the inside walls, with both ends open.
    const [a, b] = bends
    const { inside, edge, top, half, end } = ramp
    function outline(fill: boolean) {
      c.beginPath()
      c.moveTo(edge, top - half)
      c.arc(inside, a.z, bendRadius, -Math.PI / 2, 0)
      c.arc(inside, b.z, bendRadius, 0, Math.PI / 2)
      c.lineTo(deck.east, end + half)
      if (fill) c.lineTo(deck.east, b.z)
      else c.moveTo(deck.east, b.z)
      c.lineTo(inside, b.z)
      c.lineTo(inside, a.z)
      c.lineTo(edge, a.z)
    }
    outline(true)
    c.fillStyle = '#556769'
    c.fill()
    outline(false)
    c.strokeStyle = '#c6cfc8'
    c.lineWidth = 0.2
    c.stroke()
    for (const wall of retaining) rect(wall.x, wall.z, wall.w, wall.d, '#c6cfc8')
    for (const b of obstructions)
      rect(
        b.x,
        b.z,
        b.w,
        b.d,
        b.kind === 'crate' ? '#926b40' : b.kind === 'car' ? '#18272c' : '#d4aa49',
        '#c3b08d',
      )
    c.font = 'bold 2.45px sans-serif'
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.fillStyle = '#aaddeb'
    c.fillText('P2', 18.5, -26)
    c.fillText('↑ P1', 30.5, -20)
    c.fillText('↑ N', -29, -21)
    c.fillStyle = '#ffce87'
    c.fillText('B1  ·  STORAGE', -19, 6.4)
    c.fillText('RIALTO', -15, -22)
    for (const d of lockedLinks) rect(d.x, d.z, 2.26, 0.59, '#ff623c')
    c.fillStyle = '#ffce87'
    c.fillText('LIFT', -29.4, 12)
    c.fillStyle = linked ? '#8bf4d3' : '#ff9070'
    for (const gate of gates) rect(gate.x, gate.z, 0.68, 3, linked ? '#8bf4d3' : '#ff684a')
    c.font = 'bold 2.04px sans-serif'
    c.fillText(linked ? 'TUNNEL OPEN' : 'LOCKED', 2.8, -10.7)
    canvas.onclick = travel
      ? (e) => {
          const box = canvas.getBoundingClientRect()
          const x = midX + (((e.clientX - box.x) / box.width - 0.5) * canvas.width) / scale
          const z = (((e.clientY - box.y) / box.height - 0.5) * canvas.height) / scale
          if (Math.hypot(x - 29.3, z + 18) < 2.4) travel(6)
        }
      : null
  } else {
    rect(0, -4.5, w, streetDepth, '#34444a', '#9eaeac')
    rect(0, -4.5, 12.8, streetDepth, '#253136')
    for (let i = -29; i < 22; i += 4) rect(0, i, 0.126, 1.93, '#869596')
    for (let i = -25; i <= 25; i += 5) rect(i, -4.5, 0.043, streetDepth, '#a0bec123')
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
      for (const x of door.id === 'garage' ? [10] : [10, 18.5])
        rect(x * side, z, 0.32, size, places[id].color)
    }
    rect(auto.x, 17.5, 8.5, 17, '#364349')
    for (const [a, b] of [
      [9.05, auto.parts],
      [auto.bay, auto.back],
    ])
      rect(auto.x, (a + b) / 2, 8.5, b - a, places[4].color + (selected === 4 ? '66' : '2b'))
    rect(auto.x, auto.carZ, 2.15, 4.6, '#925f3e', '#efac65')
    rect(auto.x, auto.carZ, 1.88, 2.25, '#2a3c47')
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
    for (const s of [-1, 1])
      rect(
        (hatch.lip + hatch.wall) / 2,
        hatch.z + (s * hatch.half) / 2,
        hatch.wall - hatch.lip,
        hatch.half,
        '#59686b',
        '#ffca71',
      )
    // Looking down on the Rialto, keep the foyer visible above the passage.
    const theater = region({ ...player, y: player.y ?? 0 })
    if (theater >= 5) {
      rect(-14.35, -9.54, 7.83, 8.69, '#753e40', '#e2b483')
      if (theater !== 7) rect(-11.48, -8.06, 1.85, 5.58, '#224548', '#efce91')
      else rect(-13.3, -11.72, 5.14, 0.39, '#ff784a')
      for (let j = 0; j < 7; j++) rect(-17.13, -11.4 + j * 0.69, 1.83, 0.31, '#e9bf87')
    }
    rect(-14.39, -17.95, 7.67, 1.69, '#884745')
    for (const x of [-17.05, -14.25, -11.59]) {
      for (let j = 0; j < 5; j++) rect(x, -16.81 + j * 0.637, x === -14.25 ? 2.89 : 1.89, 0.32, '#d6ac7c')
    }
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
    rect(-27.12, 16, 0.75, 3.2, '#ffd386')
    rect(27.12, ramp.top, 0.64, 2.75, '#ffd386')
    marks = badges.map(([x, z], i) => {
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
  }
  c.save()
  c.translate(player.x, player.z)
  c.rotate(player.yaw)
  if (lower) c.scale(0.93, 0.93)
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
  if (!lower)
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
