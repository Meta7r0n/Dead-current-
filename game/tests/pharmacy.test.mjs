import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, STEP, nearBlock, blocks } from '../src/sim.ts'
import { pharmacyCases, pharmacyTray, rx, stairMid, onStairs, portals } from '../src/block.ts'
import { DECK, roomAt, rooms, routeName, stairHeight, treads, slabs, upperFloor } from '../src/upper.ts'

const input = neutral()
function field() {
  const g = new Game(true)
  assert.ok(g.relocate(8))
  return g
}
function walk(g, x, z, sprint = false) {
  const p = g.p,
    dist = Math.hypot(x - p.x, z - p.z),
    v = sprint ? 6.55 : 4.1
  p.yaw = Math.atan2(x - p.x, p.z - z)
  const act = { ...input, forward: 1, sprint }
  for (let j = 0; j < Math.round(dist / v / STEP); j++) {
    const y = p.y
    g.tick(act)
    assert.ok(p.grounded && !p.climb, 'a normal walk should not trigger a jump, drop or ladder')
    assert.ok(Math.abs(p.y - y) < 0.054, 'abrupt change in stair height')
  }
  assert.ok(Math.hypot(p.x - x, p.z - z) < 0.041, 'stopped at ' + [p.x, p.z] + ' walking to ' + [x, z])
}
test('Pharmacy Walk faces the storefront and all three bays can be entered on foot', () => {
  const g = field(),
    p = g.p
  assert.ok(p.x < 2 && Math.abs(p.z - 11) < 0.03 && Math.abs(p.yaw - Math.PI / 2) < 0.01)
  assert.ok(!blocks.some((b) => nearBlock(p.x, p.z, 0.32, b)))
  walk(g, 8.48, 11)
  walk(g, 8.48, 7.5)
  walk(g, 11.53, 7.5)
  assert.equal(routeName(p), 'Pharmacy')
  walk(g, 11.53, 11)
  walk(g, 20, 11)
  walk(g, 8.5, 11)
  walk(g, 8.5, stairMid)
  walk(g, 13.4, stairMid)
  assert.equal(routeName(p), 'Pharmacy stairs')
})
test('both sides of the aisle connect to the passage and the empty collection tray stays accessible', () => {
  const g = field()
  walk(g, 8.48, 11)
  walk(g, 8.48, 5.89)
  walk(g, 15.09, 5.89)
  walk(g, 15.09, pharmacyTray.z)
  walk(g, 15.09, 8.14)
  walk(g, 17.12, 8.14)
  walk(g, 17.12, 6.28)
  walk(g, 17.12, 8.19)
  walk(g, 15.32, 8.19)
  walk(g, 15.32, 11)
  walk(g, 11.36, 11)
  walk(g, 11.36, 8.02)
  walk(g, 14.96, 8.02)
  assert.equal(g.task, 'search')
  const c = pharmacyCases.find((f) => f.kind === 'rxCounter')
  assert.ok(nearBlock(pharmacyTray.x, pharmacyTray.z, 0, c) && pharmacyTray.y > c.h)
})
test('both directions connect the street, stockroom and east awning at walk and sprint speeds', () => {
  for (const fast of [true, false])
    for (const z of [13.96, stairMid, 16.86]) {
      const g = field(),
        p = g.p
      walk(g, 8.3, 11, fast)
      walk(g, 8.3, z, fast)
      walk(g, 17.27, z, fast)
      assert.equal(p.y, DECK)
      assert.equal(roomAt(p), rooms[1])
      walk(g, 17.27, 11, fast)
      walk(g, 8.03, 11, fast)
      assert.equal(g.standing().host.kind, 'awning')
      walk(g, 17.27, 11, fast)
      walk(g, 17.27, z, fast)
      walk(g, 8.34, z, fast)
      assert.equal(p.y, 0)
    }
})
test('no false floor above treads and no walking across the parapet', () => {
  assert.equal(treads.length, rx.steps)
  for (const tread of treads) {
    assert.equal(upperFloor({ ...tread, y: DECK }, 0.32), undefined)
    assert.equal(
      slabs.some((b) => b.h === DECK && nearBlock(tread.x, tread.z, 0, b)),
      false,
    )
    assert.ok(Math.abs(tread.h - stairHeight(tread.x)) < 0.1)
  }
  const g = field()
  Object.assign(g.p, { x: 14, z: 11, y: DECK, yaw: Math.PI })
  for (let i = 0; i < 95; i++) g.tick({ ...input, forward: 1 })
  assert.ok(g.p.z < rx.rail && g.p.z > 12.7)
  Object.assign(g.p, { x: 14, z: 15, y: stairHeight(14), yaw: 0 })
  for (let i = 0; i < 95; i++) g.tick({ ...input, forward: 1 })
  assert.ok(g.p.z > rx.north && g.p.z < 14)
})
test('a player can stop, strafe, jump, then reverse partway up without losing the stair', () => {
  const g = field(),
    p = g.p
  Object.assign(p, { x: 9, z: stairMid, yaw: Math.PI / 2 })
  walk(g, 13, stairMid)
  const height = p.y
  for (let i = 0; i < 30; i++) g.tick({ ...input, side: 0.55 })
  assert.equal(p.y, height)
  assert.ok(p.z > stairMid + 0.6)
  g.tick({ ...input, jump: true })
  for (let i = 0; i < 100; i++) g.tick({ ...input, forward: 0.7 })
  assert.equal(p.y, stairHeight(p.x))
  assert.ok(onStairs(p) && p.grounded)
  walk(g, 8.7, stairMid)
  assert.equal(p.y, 0)
})
test('infected pursue around the shop fixtures and up and down the flight without skipping the steps', () => {
  const points = [
    { x: 17.13, z: 6.01, y: 0 },
    { x: 12.3, z: stairMid, y: stairHeight(12.3) },
    { x: 13, z: 7, y: DECK },
    { x: 17.24, z: 16.23, y: DECK },
  ]
  const pursue = (from, to) => {
    const g = new Game()
    g.pending = 0
    Object.assign(g.p, to)
    const m = g.add(from.x, from.z)
    m.y = from.y ?? 0
    let usedFlight = false
    for (let j = 0; j < 90 * 80 && g.p.hp === 100; j++) {
      g.tick(input)
      if (onStairs(m)) usedFlight = true
    }
    assert.ok(g.p.hp < 100, JSON.stringify([from, to, m.x, m.z]))
    if (from.y === DECK || to.y === DECK) assert.ok(usedFlight)
  }
  for (const target of points) for (const i of [1, 9, 16]) pursue(portals[i], target)
  pursue(points[2], points[0])
  pursue(points[3], { x: 1, z: 12, y: 0 })
})
