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
import { inCellar, hatch, lockedLinks, onHatchSteps } from '../src/lower.ts'
function enter() {
  const g = new Game(true)
  Object.assign(g.p, { x: -24, z: -16, yaw: Math.PI / 2 })
  tick(g, 0.9, { forward: 1 })
  assert.ok(g.p.x <= hatch.lip + 0.001)
  assert.equal(g.freight.action(g.p), 'Open hatch')
  assert.ok(g.useFreight())
  assert.ok(!g.useFreight())
  tick(g, 1)
  assert.ok(g.freight.hatchOpen)
  walk(g, -20, -16)
  assert.ok(onHatchSteps(g.p))
  walk(g, -14, -16)
  assert.equal(g.p.y, P2)
  assert.ok(inCellar(g.p))
  return g
}
test('Rialto cellar stairs work both ways with no jump or teleport', () => {
  const g = enter()
  walk(g, -14, -13)
  walk(g, -17.6, -13)
  walk(g, -17.6, -5.15)
  assert.match(g.freight.hint(g.p), /Locked/)
  tick(g, 0.75, { forward: 1 })
  assert.ok(g.p.z < -4.8)
  assert.equal(g.freight.action(g.p), 'Unlock sewer')
  walk(g, -17.6, -13)
  walk(g, -14, -13)
  walk(g, -14, -16)
  walk(g, -24, -16)
  assert.ok(!below(g.p))
  assert.equal(g.p.y, 0)
  assert.ok(!new Game().freight.hatchOpen)
})
test('garage controls do not release either sewer door', () => {
  const g = enter()
  const [a, b] = lockedLinks
  assert.ok(g.flow.distance({ x: a.x, z: a.z - 1, y: P2 }, { x: b.x, z: b.z + 1, y: P2 }) < 0)
  g.freight.opening = true
  tick(g, 1.4)
  assert.ok(g.freight.linked)
  for (const d of lockedLinks) {
    Object.assign(g.p, { x: d.x, z: d.z + d.dir, y: P2, yaw: d.dir === 1 ? 0 : Math.PI })
    assert.match(g.freight.hint(g.p), /Locked/)
    assert.equal(g.freight.action(g.p), 'Unlock sewer')
    tick(g, 0.8, { forward: 1 })
    assert.ok((g.p.z - d.z) * d.dir > 0.3)
  }
})
test('infected pursue from the alley through the open stair and back', () => {
  const g = enter()
  walk(g, -14, -13)
  walk(g, -17.5, -13)
  walk(g, -17.5, -6)
  const m = g.add(-20, -12)
  assert.ok(g.flow.distance(m, g.p) > 10)
  tick(g, 32)
  assert.ok(Math.hypot(m.x - g.p.x, m.z - g.p.z) < 1.4, JSON.stringify(m))
  Object.assign(g.p, { x: -25, z: -15, y: 0 })
  tick(g, 32)
  assert.ok(Math.hypot(m.x - g.p.x, m.z - g.p.z) < 1.4, JSON.stringify(m))
})
