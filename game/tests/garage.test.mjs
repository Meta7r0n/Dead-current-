import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, STEP, neutral, nearBlock, clear, random } from '../src/sim.ts'
import {
  P2,
  below,
  lockedDoor,
  ramp,
  bends,
  bendRadius,
  stalls,
  parked,
  posts,
  cases,
  baseLevel,
  onLowerPlan,
  lowerWalls,
} from '../src/lower.ts'
import { undergroundSurfaces } from '../src/traverse.ts'
import { routeName } from '../src/upper.ts'
function walk(g, x, z, fast = false) {
  const p = g.p
  p.yaw = Math.atan2(x - p.x, p.z - z)
  const steps = Math.round(Math.hypot(p.x - x, p.z - z) / (fast ? 6.55 : 4.1) / STEP)
  const input = { ...neutral(), forward: 1, sprint: fast }
  for (let j = 0; j < steps; j++) {
    const last = p.y
    g.tick(input)
    assert.ok(p.grounded && !p.climb && Math.abs(last - p.y) < 0.032, 'discontinuity at ' + [p.x, p.z, p.y])
  }
  assert.ok(Math.hypot(p.x - x, p.z - z) < 0.043, 'stopped at ' + [p.x, p.z, p.y] + ' toward ' + [x, z])
}
function setup(x, z, y = P2, yaw = 0) {
  const g = new Game(true)
  Object.assign(g.p, { x, y, z, yaw, pitch: 0 })
  return g
}
test('two banks of ten bays, four cars and a clear cross aisle', () => {
  assert.deepEqual(
    stalls.map((q) => q.n),
    Array.from({ length: 20 }, (_, i) => i + 1),
  )
  assert.equal(new Set(parked.map((c) => c.n)).size, 4)
  for (const c of parked)
    for (const b of [...posts, ...cases, ...lowerWalls])
      assert.ok(Math.abs(c.x - b.x) > (c.w + b.w) / 2 || Math.abs(c.z - b.z) > (c.d + b.d) / 2)
  const g = setup(11, ramp.end)
  walk(g, 34.4, ramp.end)
})
test('P1 roller to P2, locked exit and back on foot at both speeds', () => {
  for (const fast of [false, true]) {
    const g = new Game(true)
    g.relocate(6)
    walk(g, 34.36, ramp.top, fast)
    assert.match(routeName(g.p), /ramp/)
    walk(g, 34.36, ramp.end, fast)
    walk(g, 11, ramp.end, fast)
    assert.equal(g.p.y, P2)
    assert.match(routeName(g.p), /Lower garage/)
    assert.ok(lockedDoor(g.p))
    g.task = 'carrying'
    for (let i = 0; i < 90; i++) g.tick({ ...neutral(), forward: 1, jump: i === 0 })
    assert.ok(g.p.x >= 10.679 && g.p.x < 10.75)
    assert.equal(g.task, 'carrying')
    walk(g, 34.36, ramp.end, fast)
    walk(g, 34.36, ramp.top, fast)
    walk(g, 23.72, ramp.top, fast)
    assert.equal(g.p.y, 0)
    assert.ok(!below(g.p))
  }
})
test('the floor separates shots, melee and sightlines on stacked levels', () => {
  const g = setup(18.9, -16, 0, Math.PI)
  const m = g.add(18.9, -15, P2)
  g.p.pitch = -1.36
  g.shoot()
  g.strike()
  assert.equal(m.hp, 90)
  assert.equal(clear(m, g.p, 0), false)
  assert.ok(g.flow.distance(m, g.p) > 30)
  Object.assign(g.p, { y: P2, pitch: 0 })
  assert.equal(g.flow.distance(m, g.p), 1)
  g.shoot()
  assert.ok(m.hp < 90)
})
test('pillar cover stops shots and the field spawner uses the current floor', () => {
  const g = setup(15.79, -9)
  const m = g.add(15.79, -13, P2)
  g.p.pitch = -0.07
  g.shoot()
  assert.equal(m.hp, 90)
  const f = setup(18.45, -6.5)
  f.summon()
  assert.equal(f.mobs[0].y, P2)
})
test('infected pursue in both directions via the ramp, including a player on cover', () => {
  for (const [from, to] of [
    [
      [18, -16, 0],
      [11, -6.5, P2],
    ],
    [
      [11, -6.5, P2],
      [18, -16, 0],
    ],
    ...[...parked, ...cases].map((q) => [
      [24, -17, 0],
      [q.x, q.z, P2 + q.h + (q.kind === 'car' ? 0.01 : 0)],
    ]),
  ]) {
    const g = new Game()
    g.pending = 0
    Object.assign(g.p, { x: to[0], z: to[1], y: to[2] })
    const m = g.add(...from)
    let rampUsed = false
    for (let j = 0; j < 70 / STEP && g.p.hp === 100; j++) {
      g.tick(neutral())
      if (m.x > 33) rampUsed = true
    }
    assert.ok(rampUsed && g.p.hp < 100, 'stuck at ' + [m.x, m.z, m.y] + ' going to ' + to)
  }
})
test('the four vehicles can be climbed and a roof jump stays under the beams', () => {
  for (const car of parked) {
    const s = car.side ? -1 : 1
    const g = setup(car.x + s * 2.826, car.z, P2, (-s * Math.PI) / 2)
    assert.equal(g.climbTarget()?.surface.label, 'Hood')
    g.tick({ ...neutral(), jump: true })
    for (let i = 0; i < 67; i++) g.tick(neutral())
    assert.equal(g.standing()?.label, 'Hood')
    for (let i = 0; i < 51; i++) g.tick({ ...neutral(), forward: 1 })
    assert.equal(g.standing()?.label, 'Car roof')
    for (let j = 0; j < 80; j++) {
      g.tick({ ...neutral(), jump: j === 0 })
      assert.ok(g.p.eye + g.p.y < -0.92)
    }
  }
})
test('random sprinting, jumping and collisions stay in the lower footprint', () => {
  const rand = random(19338)
  for (const [x, z] of [
    [23.6, -6.5],
    [18.45, -16],
    [34.36, -10],
    [11, -6.5],
    [13, 7],
  ]) {
    const g = setup(x, z, x > 33 ? baseLevel({ x, z }) : P2)
    const p = g.p
    for (let i = 0; i < 9000 && below(p); i++) {
      if (i % 36 === 0) p.yaw += (rand() - 0.5) * 3.8
      g.tick({ ...neutral(), forward: 1, sprint: true, jump: i % 89 === 0 })
      if (p.climb || !below(p)) continue
      assert.ok(onLowerPlan(p) && p.y >= baseLevel(p) - 0.001, 'position ' + [p.x, p.y, p.z])
      for (const b of undergroundSurfaces)
        if (b.h > p.y + 0.0001 || !b.label)
          assert.ok(!nearBlock(p.x, p.z, 0.3199, b), 'intersection ' + [p.x, p.z, b.x, b.z])
    }
  }
})
test('P1 sedan leaves its old location clear and can be climbed in the signed bay', () => {
  const g = setup(21.33, -11.8, 0)
  walk(g, 21.33, -18.4, true)
  assert.equal(g.climbTarget()?.surface.label, 'Trunk')
  for (let i = 0; i < 25; i++) g.tick({ ...neutral(), forward: 1 })
  assert.ok(Math.abs(g.p.z - (-21.29 + 2.35 + 0.32)) < 0.002)
  g.tick({ ...neutral(), jump: true })
  for (let i = 0; i < 70; i++) g.tick(neutral())
  assert.equal(g.standing()?.label, 'Trunk')
})
test('both curved walls stop a sprint and let the player slide around the bend', () => {
  for (const { z, y, sign } of bends) {
    assert.ok(!onLowerPlan({ x: ramp.outside - 0.1, z: z + sign * (bendRadius - 0.1) }))
    const g = setup(ramp.inside + 1.4, z + sign * 1.4, y, sign < 0 ? Math.PI / 4 : (3 * Math.PI) / 4)
    const sprint = { ...neutral(), forward: 1, sprint: true }
    for (let i = 0; i < 30; i++) g.tick(sprint)
    const radius = () => Math.hypot(g.p.x - ramp.inside, g.p.z - z)
    assert.ok(Math.abs(radius() - bendRadius + 0.32) < 0.001)
    const x0 = g.p.x
    g.p.yaw = Math.PI / 2
    for (let i = 0; i < 20; i++) {
      g.tick(sprint)
      assert.ok(Math.abs(radius() - bendRadius + 0.32) < 0.001 && g.p.grounded)
    }
    assert.ok(g.p.x > x0 + 0.2)
  }
})
