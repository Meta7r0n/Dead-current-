import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, STEP, neutral } from '../src/sim.ts'
import { P2, below } from '../src/lower.ts'
function tick(g, t = 1, input = {}) {
  for (let i = 0; i < Math.round(t / STEP); i++) g.tick({ ...neutral(), ...input })
}
function walk(g, x, z) {
  const p = g.p
  p.yaw = Math.atan2(x - p.x, p.z - z)
  tick(g, Math.hypot(x - p.x, z - p.z) / 4.1, { forward: 1 })
  assert.ok(Math.hypot(x - p.x, z - p.z) < 0.055, 'stuck ' + [p.x, p.y, p.z] + ' toward ' + [x, z])
}
function down() {
  const g = new Game(true)
  g.relocate(4)
  walk(g, -26.5, 16)
  tick(g, 0.5, { forward: 1 })
  assert.ok(g.p.x >= -27.18)
  assert.equal(g.freight.action(g.p), 'Unlock shutter')
  assert.ok(g.useFreight())
  tick(g)
  walk(g, -29.5, 16)
  assert.ok(g.useFreight())
  assert.ok(!g.useFreight())
  tick(g, 1.5, { jump: true, forward: 1 })
  assert.ok(g.p.y < 0 && g.p.y > P2)
  tick(g, 2)
  assert.equal(g.p.y, P2)
  walk(g, -11.2, 16)
  return g
}
function release(g) {
  assert.equal(g.freight.action(g.p), 'Unlock tunnel')
  assert.ok(g.useFreight())
  tick(g, 1.3)
  assert.ok(g.freight.linked)
}
test('freight loop links both garages and returns through the alley in one run', () => {
  const g = down()
  tick(g, 0.6, { forward: 1 })
  assert.ok(g.p.x < -10.6)
  release(g)
  walk(g, -3, 16)
  walk(g, -3, -6.5)
  walk(g, 19, -6.5)
  assert.equal(g.p.y, P2)
  walk(g, -3, -6.5)
  walk(g, -3, 16)
  walk(g, -29.5, 16)
  assert.ok(g.useFreight())
  tick(g, 3.6)
  walk(g, -21, 16)
  assert.equal(g.p.y, 0)
  assert.ok(!below(g.p))
  assert.equal(g.task, 'search')
  assert.ok(!new Game().freight.linked)
})
test('a vacant landing blocks movement and recalls the lift after Field Test travel', () => {
  const g = down()
  g.relocate(4)
  walk(g, -26.5, 16)
  assert.equal(g.freight.action(g.p), 'Call lift')
  g.useFreight()
  tick(g, 2, { forward: 1 })
  assert.ok(g.p.x >= -27.18)
  tick(g, 2)
  walk(g, -30, 16)
})
test('the unlocked route supports pursuit between B1 and P2', () => {
  const g = down()
  const m = g.add(13, -6.5, P2)
  assert.ok(g.flow.distance(m, g.p) < 0)
  release(g)
  assert.ok(g.flow.distance(m, g.p) > 35)
  tick(g, 40)
  assert.ok(m.x < -9 && m.z > 14, JSON.stringify([m.x, m.z]))
})
test('field spawns respect the locked gates and the lift', () => {
  const g = down()
  g.summon()
  assert.equal(g.mobs.length, 1)
  assert.ok(g.mobs[0].x < -10)
  walk(g, -18.75, 16)
  assert.ok(g.spawn())
  walk(g, -29, 16)
  assert.ok(g.useFreight())
  const n = g.mobs.length
  g.summon()
  assert.equal(g.mobs.length, n)
})
