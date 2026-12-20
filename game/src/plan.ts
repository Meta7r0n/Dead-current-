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
  plantFloors,
  plantWalls,
  shaft,
  hatch,
  serviceWalls,
  serviceFloors,
  lift,
  obstructions,
} from './lower.ts'
import { region, decks, flights, lobby, auditorium } from './rialto.ts'
import { locker, canopies, offices, stockFloor, towers, ladders, DECK, PITCH, keyPoint } from './upper.ts'
import {
  auto,
  onStairs,
  rx,
  stairMid,
  areaAt,
  bounds,
  doors,
  fitted,
  places,
  walls,
  type Point,
} from './block.ts'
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
export const planTitles = [
  'B1 utilities, sewer, Rialto storage and P2 garage',
  'Mercer Street, Service Alley and Utility Yard',
  'Concessions, dispatch, pharmacy stockroom and awnings',
  'Auditorium doors and fire escape stacks',
]
export function planLevel(p: Point & { y?: number }) {
  if (below(p)) return 0
  const y = p.y ?? 0,
    k = region({ ...p, y })
  if (k === 7 || (k === 6 && y >= (lobby + auditorium) / 2)) return 3
  if (k >= 5 || k === 3 || k === 4) return 2
  if (k) return 1
  if (onStairs(p)) return y >= DECK / 2 ? 2 : 1
  if (y >= DECK + PITCH / 2) return 3
  return y >= DECK - 0.01 ? 2 : 1
}
// Survey drawing at 20 pixels per world metre. Preserve the same north and east as the game.
export function drawPlan(
  canvas: HTMLCanvasElement,
  player: Point & { yaw: number; y?: number },
  selected: number,
  travel?: (i: number) => void,
  task = 'search',
  linked = false,
  sewerOpen = false,
  level = planLevel(player),
) {
  const c = canvas.getContext('2d')!
  const w = bounds.east - bounds.west,
    d = auto.back - bounds.north,
    streetDepth = bounds.south - bounds.north
  const mapWidth = Math.max(w + 4, 2 * (1 - lift.back))
  canvas.width = mapWidth * 20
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
  const actual = planLevel(player)
  const lower = level === 0
  const here = actual === level
  const upper = level >= 2
  function box(r: { x: number; z: number; w: number; d: number }, fill: string, edge?: string) {
    rect(r.x, r.z, r.w, r.d, fill, edge)
  }
  function text(s: string, x: number, z: number, size = 1.85, color = '#e5efe7') {
    c.font = 'bold ' + size + 'px sans-serif'
    c.fillStyle = color
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(s, x, z)
  }
  function stair(i: number) {
    const f = flights[i],
      x = (f.x1 + f.x2) / 2,
      z = (f.start + f.end) / 2
    rect(x, z, f.x2 - f.x1, Math.abs(f.start - f.end), '#836141', '#f2c88c')
    for (let j = 1; j < 6; j++) rect(x, f.start + ((f.end - f.start) * j) / 6, f.x2 - f.x1, 0.1, '#ffce85')
  }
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
    for (const b of plantFloors) rect(b.x, b.z, b.w, b.d, '#31625c')
    for (const b of plantWalls) rect(b.x, b.z, b.w, b.d, '#94c1b5')
    for (const b of serviceFloors) rect(b.x, b.z, b.w, b.d, b.x < -10 ? '#564735' : '#385057')
    for (const b of serviceWalls) rect(b.x, b.z, b.w, b.d, '#c6cfc8')
    rect((lift.back + lift.front) / 2, lift.z, lift.front - lift.back, lift.half * 2, '#97723e', '#ffce7e')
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
    c.fillText('B1', -31, 21)
    c.font = 'bold 1.86px sans-serif'
    c.fillText('PUMPS', -28, 2)
    c.fillText('↑ ST', -9.6, -1.3)
    rect(shaft.x, shaft.z, 1.32, 1.32, '#84ffe1')
    c.font = 'bold 2.45px sans-serif'
    c.fillText('RIALTO', -15, -22)
    for (const d of lockedLinks) rect(d.x, d.z, 2.26, 0.59, sewerOpen ? '#83ffcf' : '#ff623c')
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
  } else if (upper) {
    // Same origin as street level. Muted building silhouettes are context only.
    rect(0, -4.5, 12.8, 53, '#162229')
    for (let i = -29; i < 22; i += 4) rect(0, i, 0.12, 1.85, '#435259')
    for (const s of [-1, 1]) rect(s * 14.25, -4.5, 8.5, 53, '#202a30', '#35464e')
    text('↑ N', -24, -27, 2.25)
    const blue = '#85d4ee',
      warm = '#f6c183',
      floor = '#365861'
    if (level === 2) {
      for (const r of canopies) box(r, '#2a655f', '#7ce0c1')
      box(offices[0], floor, blue)
      for (const r of stockFloor) box(r, floor, blue)
      for (const s of [-1, 1]) rect(s * 10.22, s > 0 ? 11 : 2, 0.67, 2.56, '#8ef4d0')
      box(decks[1], '#764144', warm)
      box(decks[0], '#7d5e41', warm)
      stair(1)
      stair(2)
      stair(3)
      rect(-11.475, -8.015, 1.85, 5.67, '#e3b886')
      for (let i = 0; i < 9; i++)
        rect(rx.start + ((i + 0.5) * (rx.end - rx.start)) / 9, stairMid, 0.34, rx.south - rx.north, warm)
      for (const l of ladders) if (l.index === 1) box(l.hole, warm)
      text('RIALTO', -23, -11, 1.87, warm)
      text('Snacks', -23, -8.45, 1.65)
      text('Dispatch', -23, 2)
      text('Stock', 23, 9)
      text('Stairs', 23, 15.5, 1.7, warm)
      text('AWNINGS', 0, -23, 1.9, '#84e6c7')
      text('←        →', 0, -20, 2.4, '#84e6c7')
      text('Ladders', 0, 20, 1.8, warm)
      rect(-4.84, 20, 1.23, 1.23, warm)
      if (task === 'search') dot(keyPoint.x, keyPoint.z, 0.77, '#ffe297')
    } else {
      for (const r of decks.slice(2)) box(r, '#764144', warm)
      stair(3)
      rect(-13.31, -11.74, 4.39, 0.47, '#ff704a')
      text('RIALTO', -23, -11, 1.9, warm)
      text('Locked', -23, -8.4, 1.64)
      for (const t of towers) {
        box(t.floors[0], floor, blue)
        for (const l of ladders) if (l.tower === t && l.index <= 2) box(l.hole, warm)
        text(t.name, t.side * 20.45, t.z - 1, 1.92)
        text(t.count + ' decks', t.side * 20.45, t.z + 1.54, 1.71, blue)
      }
      text('FIRE', 0, -10, 2.09, blue)
      text('ESCAPES', 0, -7.27, 1.95, blue)
      text('Side', 0, 9, 1.75, warm)
      text('ladders', 0, 11.42, 1.75, warm)
    }
    canvas.onclick = null
  } else {
    rect(0, -4.5, w, streetDepth, '#34444a', '#9eaeac')
    rect((lift.back + lift.front) / 2, lift.z, lift.front - lift.back, 2 * lift.half, '#835d35', '#ffd386')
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
    rect(shaft.x, shaft.z, 1.28, 1.28, '#192827', sewerOpen ? '#83ffcf' : '#fed693')
    box(decks[0], '#884745')
    stair(0)
    stair(1)
    stair(2)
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
      if (here && Math.hypot(x - player.x, z - player.z) < 3.09) {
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
  if (here) {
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
  }
  if (!lower && !upper)
    canvas.onclick = travel
      ? (e) => {
          const r = canvas.getBoundingClientRect(),
            x = ((e.clientX - r.left) / r.width - 0.5) * mapWidth,
            z = ((e.clientY - r.top) / r.height) * (d + 4) + bounds.north - 2
          const i = marks.findIndex((m) => Math.hypot(m.x - x, m.z - z) < 2.51)
          if (i !== -1) travel(i)
        }
      : null
}
