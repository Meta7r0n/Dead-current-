import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, STEP } from '../src/sim.ts'
import {
  ladders,
  towers,
  levels,
  DECK,
  rooms,
  roomAt,
  plates,
  upperFloor,
  slabs,
  EDGE,
  LANDING,
} from '../src/upper.ts'
import { portals } from '../src/block.ts'
function walk(g, seconds, input = {}) {
  const action = { ...neutral(), ...input }
  for (let j = 0; j < Math.round(seconds / STEP); j++) g.tick(action)
}
function at(x, z, y = 0, yaw = 0) {
  const g = new Game(true)
  Object.assign(g.p, { x, y, z, yaw })
  return g
}
const jump = (g) => g.tick({ ...neutral(), jump: true })
const pose = (g) => [g.p.x, g.p.y, g.p.z].map((v) => +v.toFixed(2))
test('the street and the outside rail have no ladder access or ladder geometry', () => {
  assert.equal(ladders.length, 19)
  const g = new Game(true)
  for (const tower of towers) {
    assert.equal(ladders.find((l) => l.tower === tower).low.h, DECK)
    for (const z of [tower.z - 1.72, tower.z + 1.72]) {
      for (const y of [0, DECK, ...tower.floors.map((f) => f.h)]) {
        Object.assign(g.p, {
          x: tower.side * (y === 0 ? 6.77 : 8.49),
          z,
          y,
          yaw: (tower.side * (y === 0 ? 1 : -1) * Math.PI) / 2,
        })
        assert.ok(!g.climbTarget()?.ride)
      }
    }
  }
  for (const l of ladders) {
    assert.ok(l.low.h >= DECK)
    assert.ok(l.hole.w / 2 + EDGE < Math.abs(l.x))
    assert.equal(upperFloor({ x: l.x, z: l.z, y: l.high.h }, 0.32), l.low)
    assert.equal(plates.get(l.high).length, 4)
    assert.equal(
      slabs.some((b) => b.h === l.high.h && Math.abs(l.x - b.x) < b.w / 2 && Math.abs(l.z - b.z) < b.d / 2),
      false,
    )
  }
})
test('all five fire escapes can be climbed and descended through the floor without crossing a plate', () => {
  for (const t of towers) {
    const steps = ladders.filter((l) => l.tower === t)
    const g = at(t.side * LANDING, t.z, DECK)
    const p = g.p
    function flight(l, up) {
      const delta = l.approach - p.z
      if (Math.abs(delta) > 0.025) {
        p.yaw = delta > 0 ? Math.PI : 0
        walk(g, Math.abs(delta) / 4.1, { forward: 1 })
      }
      p.yaw = l.dir > 0 ? Math.PI : 0
      const label = JSON.stringify([t.name, l.index, up, pose(g)])
      assert.equal(g.climbTarget()?.ride?.ladder, l, label)
      jump(g)
      assert.ok(p.climb?.ride, label)
      let crossing = 0
      for (let i = 0; i < 161 && p.climb; i++) {
        g.tick(neutral())
        if (p.y < l.high.h - 0.001 && p.y + p.eye > l.high.h - 0.16) {
          crossing++
          assert.ok(Math.abs(p.x - l.hole.x) + 0.32 < l.hole.w / 2, label)
          assert.ok(Math.abs(p.z - l.hole.z) + 0.32 < l.hole.d / 2, label)
        }
        assert.ok(Math.abs(p.x) > EDGE + 0.32, label)
      }
      assert.ok(crossing > 5, label)
      assert.equal(p.climb, null, label)
      assert.equal(g.standing(), up ? l.high : l.low, label)
    }
    for (const l of steps) flight(l, true)
    for (const l of steps.reverse()) flight(l, false)
    assert.equal(p.y, DECK)
  }
})
test('walking onto a flight climbs it once and never bounces straight down when held', () => {
  const l = ladders.find((l) => l.index === 2)
  const g = at(l.x, l.tower.z, l.low.h, l.dir > 0 ? Math.PI : 0)
  walk(g, 3.75, { forward: 1 })
  assert.equal(g.p.y, l.high.h)
  assert.equal(g.p.climb, null)
  walk(g, 0.2)
  walk(g, 1.52, { forward: 1 })
  assert.equal(g.p.y, l.low.h)
})
test('a player can step through the actual opening while the surrounding grating supports them', () => {
  for (const l of ladders) {
    const g = at(l.x, l.z, l.high.h)
    walk(g, 1)
    assert.equal(g.p.y, l.low.h)
    const lane = at(l.side * 8.03, l.z, l.high.h)
    walk(lane, 0.5)
    assert.equal(lane.p.y, l.high.h)
  }
})
test('van jumps grab either awning, and both sides of Mercer can be run end to end', () => {
  for (const s of [1, -1]) {
    const g = at(s === 1 ? 4.35 : -4.9, s === 1 ? -0.61 : -26.8, 2.63, (s * Math.PI) / 2)
    g.tick({ ...neutral(), jump: true, sprint: true, forward: 1 })
    walk(g, 0.49, { forward: 1, sprint: true })
    walk(g, 0.64)
    assert.equal(g.standing()?.host.kind, 'awning')
    g.p.yaw = 0
    walk(g, 7, { forward: 1, sprint: true })
    assert.ok(g.p.z < -30.6 && g.p.y === DECK)
    g.p.yaw = Math.PI
    walk(g, 8.4, { forward: 1, sprint: true })
    assert.ok(g.p.z > 21.6 && g.p.y === DECK)
    jump(g)
    walk(g, 0.25)
    assert.ok(g.p.y > DECK + 0.76)
    walk(g, 0.57)
    assert.equal(g.p.y, DECK)
    g.p.yaw = (-s * Math.PI) / 2
    walk(g, 1.1, { forward: 1 })
    assert.equal(g.p.y, 0)
  }
})
test('all upper rooms have a working door, side walls, overhead clearance and a walkable return', () => {
  for (const r of rooms) {
    // The first side ladder is 2.41 m from the door. Start clear of its uprights.
    const g = at(r.side * 8.03, r.z - 1.95, DECK, (r.side * Math.PI) / 2)
    walk(g, 1.3, { forward: 1 })
    assert.ok(Math.abs(g.p.x) >= 9.62 && Math.abs(g.p.x) <= 9.69)
    g.p.yaw = Math.PI
    walk(g, 1.95 / 4.1, { forward: 1 })
    g.p.yaw = (r.side * Math.PI) / 2
    walk(g, 1.38, { forward: 1 })
    assert.equal(roomAt(g.p), r)
    assert.equal(g.standing()?.label, r.name)
    jump(g)
    walk(g, 0.37)
    assert.ok(g.p.y > DECK && g.p.y + g.p.eye < DECK + 2.81)
    walk(g, 0.52)
    // The expanded stockroom has a longer walk back to the street door.
    walk(g, (Math.abs(g.p.x) - 8.65) / 4.1, { forward: -1 })
    assert.equal(g.standing()?.host.kind, 'awning')
  }
})
// Start next to the car used by the existing melee drill. There is no
// training shortcut, ladder or map travel in this route to Dispatch.
function dispatchRun(g) {
  const p = g.p
  Object.assign(p, { x: -3.39, z: 8.7, yaw: -Math.PI / 2 })
  jump(g)
  walk(g, 0.74)
  assert.equal(g.standing().label, 'Car roof')
  const run = { forward: 1, sprint: true }
  g.tick({ ...neutral(), ...run, jump: true })
  walk(g, 0.47, run)
  walk(g, 0.88)
  assert.equal(g.standing().label, 'Awning')
  p.yaw = 0
  walk(g, (p.z - 2) / 6.55, run)
  p.yaw = -Math.PI / 2
  walk(g, 0.95, run)
  assert.equal(g.task, 'carrying')
}
test('the truck stays locked from below Dispatch or from the front, carries a recovered key across waves and resets per run', () => {
  const g = at(4.35, -2.42)
  walk(g, 0.1)
  assert.ok(g.atTruck)
  assert.equal(g.task, 'search')
  Object.assign(g.p, { x: -14, z: 2 })
  walk(g, 0.25)
  assert.equal(g.task, 'search')
  dispatchRun(g)
  assert.equal(g.task, 'carrying')
  assert.equal(g.capacity, 24)
  assert.equal(g.effects.filter((e) => e.kind === 'key').length, 1)
  g.relocate(0)
  Object.assign(g.p, { x: 4.35, z: 4.56 })
  walk(g, 0.1)
  assert.equal(g.task, 'carrying')
  Object.assign(g.p, { x: 4.35, z: -2.62, charge: 7, reload: 0.5 })
  walk(g, 0.21)
  assert.equal(g.task, 'open')
  assert.equal(g.p.charge, 36)
  assert.equal(g.p.reload, 0)
  assert.equal(g.effects.filter((e) => e.kind === 'unlock').length, 1)
  g.p.charge = 0
  walk(g, 1.64)
  assert.equal(g.p.charge, 36)
  g.nextWave()
  assert.equal(g.p.charge, 36)
  assert.equal(new Game().capacity, 24)
  assert.equal(new Game(true).task, 'search')
})
test('the awning blocks pulses from below, and upper walls prevent strikes through the brick', () => {
  const g = at(-8.55, 1.9)
  g.p.pitch = 1.36
  const m = g.add(-8.55, 0.99)
  m.y = DECK
  g.shoot()
  assert.equal(m.hp, 90)
  const h = at(-9.66, 3.74, DECK, -Math.PI / 2)
  const n = h.add(-10.93, 3.74)
  n.y = DECK
  h.shoot()
  walk(h, 0.22, { melee: true })
  assert.equal(n.hp, 90)
})
test('infected can pursue a player from street level to every landing, every awning and both upstairs rooms', () => {
  for (const [i, l] of levels.entries()) {
    const g = new Game()
    g.pending = 0
    Object.assign(g.p, { x: l.x, y: l.h, z: l.z })
    const spawn = portals[[1, 3, 6, 13, 16][i % 5]]
    const m = g.add(spawn.x, spawn.z)
    const rest = neutral()
    for (let j = 0; j < 90 * 80 && g.p.hp === 100; j++) g.tick(rest)
    assert.ok(g.p.hp < 100, JSON.stringify([l.label, m.x, m.y, m.z]))
  }
})
test('pursuit returns to the ground after the player leaves the top floor', () => {
  for (const t of towers) {
    const g = new Game()
    g.pending = 0
    const top = t.floors.at(-1)
    const m = g.add(top.x, top.z)
    m.y = top.h
    const rest = neutral()
    for (let j = 0; j < 90 * 76 && g.p.hp === 100; j++) g.tick(rest)
    assert.ok(g.p.hp < 100, JSON.stringify([t.name, m.x, m.y, m.z]))
  }
})
test('a running jump from either intact street sedan reaches the corresponding awning', () => {
  for (const [x, z] of [
    [5, -20.8],
    [-5.1, 8.6],
  ]) {
    const g = at(x, z, 1.51, (Math.sign(x) * Math.PI) / 2)
    g.tick({ ...neutral(), jump: true, sprint: true, forward: 1 })
    walk(g, 0.52, { forward: 1, sprint: true })
    walk(g, 0.71)
    assert.equal(g.standing()?.host.kind, 'awning', JSON.stringify(pose(g)))
  }
})
test('the key and locker are connected on foot in Survival without a single ladder', () => {
  const g = new Game()
  g.pending = 1
  g.delay = 60
  const p = g.p
  dispatchRun(g)
  const run = { forward: 1, sprint: true }
  assert.equal(g.task, 'carrying')
  assert.equal(g.truckTest(), false)
  p.yaw = Math.PI / 2
  walk(g, (2.08 - p.x) / 6.55, run)
  assert.equal(p.y, 0)
  p.yaw = 0
  walk(g, (p.z + 3.19) / 6.55, run)
  assert.equal(g.task, 'carrying')
  p.yaw = Math.PI / 2
  walk(g, 0.32, run)
  assert.equal(g.task, 'open')
  assert.equal(g.p.charge, 36)
})
test('Field Test travel to the rear locker is gated by key collection and stops outside activation range', () => {
  const g = new Game(true)
  assert.equal(g.truckTest(), false)
  dispatchRun(g)
  assert.equal(g.truckTest(), true)
  assert.equal(g.atTruck, false)
  assert.equal(g.task, 'carrying')
  walk(g, 0.74, { forward: 1 })
  assert.equal(g.task, 'open')
  assert.equal(g.p.charge, 36)
})
