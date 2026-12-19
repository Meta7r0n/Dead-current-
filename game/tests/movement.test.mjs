import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, STEP, blocks, nearBlock, CONTACT, CAP, random } from '../src/sim.ts'
import { below, onLowerPlan, baseLevel, topLane, ramp } from '../src/lower.ts'
import { surfaces, undergroundSurfaces } from '../src/traverse.ts'
import { groundLimit, bounds, ground, portals } from '../src/block.ts'

function advance(g, seconds, input = {}) {
  const control = { ...neutral(), ...input }
  for (let i = 0; i < Math.round(seconds / STEP); i++) g.tick(control)
}
function setup(x, z, yaw = 0) {
  const g = new Game(true)
  Object.assign(g.p, { x, z, yaw })
  return g
}
function jump(g) {
  g.tick({ ...neutral(), jump: true })
  advance(g, 0.72)
}
test('a single jump grabs every reachable side of each supported surface', () => {
  let n = 0
  for (const top of surfaces.filter((o) => o.label && o.h < 1.68)) {
    const { x, z, w, d } = top
    let approaches = 0
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const g = setup(x + dx * (w / 2 + 0.61), z + dz * (d / 2 + 0.61), Math.atan2(-dx, dz))
      if (
        blocks.some((b) => nearBlock(g.p.x, g.p.z, 0.32, b)) ||
        Math.abs(g.p.x) > bounds.east - 0.32 ||
        g.p.z < bounds.north + 0.32 ||
        g.p.z > bounds.south - 0.32
      )
        continue
      assert.equal(g.climbTarget()?.surface, top, JSON.stringify(top))
      jump(g)
      assert.ok(g.p.grounded)
      assert.equal(g.standing(), top)
      assert.ok(g.p.eye + g.p.y + ground(g.p.x) < (top.x > 10 && top.z < -10 ? 2.83 : 4.1))
      n++
      approaches++
    }
    assert.ok(approaches > 0)
  }
  assert.ok(n >= 76)
})
test('climb from the front of a van in stages, jump from its roof and land back on the street', () => {
  const g = setup(4.35, 4.56)
  jump(g)
  assert.equal(g.standing()?.label, 'Hood')
  jump(g)
  assert.equal(g.standing()?.label, 'Cab roof')
  advance(g, 0.66, { forward: 1 })
  assert.equal(g.standing()?.label, 'Van roof')
  g.tick({ ...neutral(), jump: true })
  advance(g, 0.27, { side: 1 })
  assert.ok(g.p.y > 3.5)
  advance(g, 0.94, { side: 1 })
  assert.equal(g.p.y, 0)
  assert.ok(g.p.grounded)
  assert.equal(g.climbTarget(), null)
})
test('running jump catches a sedan and stepping off the other side restores gravity', () => {
  const g = setup(-1.76, 8.6, -Math.PI / 2)
  g.tick({ ...neutral(), jump: true, forward: 1 })
  advance(g, 0.88, { forward: 1 })
  assert.equal(g.standing()?.label, 'Car roof')
  advance(g, 1.29, { forward: 1 })
  assert.equal(g.p.y, 0)
  assert.ok(g.p.x < -6.54)
  assert.equal(g.p.grounded, true)
})
test('normal collision keeps standing movement, flaming wrecks, walls and the back of vans off limits', () => {
  for (const [x, z, yaw] of [
    [-3.65, -5.55, 0],
    [9.49, -6, Math.PI / 2],
    [4.35, -2.1, Math.PI],
  ]) {
    const g = setup(x, z, yaw)
    assert.equal(g.climbTarget(), null)
    g.tick({ ...neutral(), jump: true, forward: 1 })
    advance(g, 1.1, { forward: 1 })
    assert.equal(g.p.y, 0)
    assert.ok(Math.hypot(g.p.x - x, g.p.z - z) < 0.52)
  }
  const g = setup(-3.39, 8.7, -Math.PI / 2)
  advance(g, 1.22, { forward: 1 })
  assert.equal(g.p.y, 0)
  assert.equal(g.standing(), undefined)
})
test('a hit interrupts a pending attack, costs no charge and the second hit counts one kill', () => {
  const g = new Game()
  g.pending = 0
  const m = g.add(g.p.x, g.p.z - 1.11)
  m.wind = 0.22
  g.tick({ ...neutral(), melee: true })
  advance(g, 0.105)
  assert.equal(m.hp, 90)
  advance(g, 0.086)
  assert.equal(m.hp, 40)
  assert.equal(m.wind, 0)
  assert.ok(m.stagger > 0)
  advance(g, 0.16)
  assert.ok(g.p.z - m.z > 1.39)
  assert.equal(g.p.hp, 100)
  advance(g, 0.61, { melee: true, fire: true })
  assert.equal(g.p.charge, CAP)
  assert.equal(g.kills, 1)
  assert.equal(g.wave, 2)
  assert.equal(g.effects.filter((e) => e.kind === 'finish').length, 1)
  assert.equal(g.effects.filter((e) => ['shot', 'hit', 'kill'].includes(e.kind)).length, 0)
})
test('a melee sweep resolves at contact, selecting one target within the forward arc', () => {
  const g = setup(0, 10)
  const near = g.add(0.04, 8.87),
    side = g.add(1.11, 9.78),
    rear = g.add(0, 11),
    other = g.add(-0.61, 8.7),
    far = g.add(0, 6.4)
  advance(g, CONTACT + 0.03, { melee: true })
  assert.deepEqual(
    [near, side, rear, other, far].map((m) => m.hp),
    [40, 90, 90, 90, 90],
  )
  const turn = setup(0.12, 10)
  const m = turn.add(0.12, 8.85)
  turn.tick({ ...neutral(), melee: true })
  turn.p.yaw = Math.PI
  advance(turn, 0.23)
  assert.equal(m.hp, 90)
})
test('walls and low ceilings do not create melee shortcuts', () => {
  const g = setup(14.1, -9.44)
  const m = g.add(14.1, -10.61)
  advance(g, CONTACT + 0.031, { melee: true })
  assert.equal(m.hp, 90)
})
test('melee can interrupt recharge, and recharge then finishes normally', () => {
  const g = setup(0, 10)
  g.p.charge = 2
  g.tick({ ...neutral(), reload: true })
  const before = g.p.reload
  advance(g, 0.27, { melee: true })
  assert.ok(g.p.swing > 0)
  assert.equal(g.p.reload, before)
  advance(g, 1.78)
  assert.equal(g.p.charge, 24)
  assert.equal(g.p.reload, 0)
})
test('Field Test drill lets an infected follow a climb and resets cleanly', () => {
  const g = new Game(true)
  assert.equal(g.practice(), true)
  jump(g)
  assert.equal(g.standing()?.label, 'Car roof')
  advance(g, 4)
  assert.ok(g.mobs[0].y > 1.46)
  advance(g, 1.1, { melee: true })
  assert.equal(g.remaining, 0)
  assert.equal(g.kills, 1)
  assert.equal(g.p.hp, 100)
  g.practice()
  assert.equal(g.p.y, 0)
  assert.equal(g.p.swing, 0)
  assert.equal(g.remaining, 1)
  g.tick({ ...neutral(), jump: true })
  assert.ok(g.p.climb)
  g.relocate(4)
  assert.equal(g.p.climb, null)
  assert.equal(g.remaining, 0)
  assert.equal(new Game().practice(), false)
})
test('a defeated climber drops back to solid ground instead of hanging in the air', () => {
  const g = new Game(true)
  g.practice()
  jump(g)
  const m = g.mobs[0]
  for (let j = 0; j < 90 * 6 && !m.climb; j++) g.tick(neutral())
  assert.ok(m.climb)
  advance(g, 0.31)
  assert.ok(m.y > 0 && m.y < m.climb.surface.h)
  m.hp = 0
  advance(g, 0.84)
  assert.equal(m.climb, null)
  assert.equal(m.y, 0)
  assert.ok(m.grounded)
})
test('all elevated positions remain vulnerable, including an approach from the other end of the vehicle', () => {
  for (const top of surfaces.filter((o) => o.label)) {
    const g = new Game()
    g.pending = 0
    Object.assign(g.p, { x: top.x, y: top.h, z: top.z })
    const m = g.add(portals[0].x, portals[0].z)
    const rest = neutral()
    for (let j = 0; j < 90 * 75 && g.p.hp === 100; j++) g.tick(rest)
    assert.ok(g.p.hp < 100, JSON.stringify([top.label, top.x, top.z, m.x, m.z, m.y]))
  }
})
test('jump and climb stress across the block never leaves the map or lodges a player in a solid', () => {
  const rand = random(5201)
  for (let i = 0; i < 9; i++) {
    const g = new Game(true)
    g.relocate(i)
    for (let j = 0; j < 98; j++) {
      g.p.yaw += rand() * 3.4 - 1.7
      g.tick({ ...neutral(), jump: rand() > 0.42 })
      advance(g, 0.27, { forward: 1, sprint: rand() > 0.47 })
      const p = g.p
      if (p.climb) continue
      // Only the open P1 doorway can take an actor through the east boundary.
      const down = below(p)
      if (down) {
        assert.ok(
          onLowerPlan(p, 0.3199) && p.y >= baseLevel(p) - 0.001 && p.y < baseLevel(p) + 3.8,
          JSON.stringify([p.x, p.y, p.z]),
        )
      } else {
        const threshold = p.x >= bounds.east - 0.32 && p.x < ramp.edge && topLane(p.z, 0.3199)
        assert.ok(
          (Math.abs(p.x) < 27.181 || threshold) &&
            p.z >= -30.681 &&
            p.z <= groundLimit(p.x) - 0.319 &&
            p.y >= 0 &&
            p.y < 3.8,
          JSON.stringify([p.x, p.y, p.z]),
        )
      }
      for (const s of down ? undergroundSurfaces : surfaces)
        if (s.h > p.y + 0.00001 || !s.label)
          assert.ok(!nearBlock(p.x, p.z, 0.3199, s), JSON.stringify([s.label, p.x, p.y, p.z]))
    }
  }
})
