import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, STEP, neutral } from '../src/sim.ts'
import { P2, below, shaft, undergroundName } from '../src/lower.ts'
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
function enter() {
  const g = down()
  walk(g, -18.98, 16)
  walk(g, -18.98, 13.52)
  walk(g, -18.58, 13.52)
  walk(g, -18.58, 10.94)
  walk(g, -20.12, 10.94)
  assert.equal(g.freight.action(g.p), 'Unlock sewer')
  assert.ok(g.useFreight())
  assert.ok(!g.useFreight())
  tick(g, 1.2)
  assert.ok(g.freight.sewerOpen)
  assert.ok(!g.freight.linked)
  walk(g, -20.12, 2.25)
  assert.match(undergroundName(g.p), /Pump room/)
  return g
}
test('lift to sewer to Rialto with inside alley release and return', () => {
  const g = enter()
  walk(g, -18, 2.25)
  walk(g, -18, -12.87)
  assert.match(undergroundName(g.p), /Storage cellar/)
  walk(g, -14, -12.87)
  walk(g, -14, -16)
  walk(g, -16.12, -16)
  assert.equal(g.freight.action(g.p), 'Open hatch')
  assert.ok(g.useFreight())
  tick(g)
  walk(g, -24.4, -16)
  assert.equal(g.p.y, 0)
  walk(g, -14, -16)
  walk(g, -14, -13)
  walk(g, -18, -13)
  walk(g, -18, 2.25)
  walk(g, -20.12, 2.25)
  walk(g, -20.12, 11)
  assert.match(undergroundName(g.p), /Block utilities/)
})
test('street ladder opens cleanly in both directions without entering P2', () => {
  const g = enter()
  walk(g, -6.66, shaft.z)
  assert.equal(g.freight.action(g.p), 'Climb up')
  assert.ok(g.useFreight())
  tick(g, 1.3, { jump: true, forward: 1 })
  assert.ok(g.p.y < 0 && g.p.y > P2)
  assert.equal(g.freight.cover, 1)
  assert.ok(!g.useFreight())
  tick(g, 1.5)
  assert.equal(g.p.y, 0)
  assert.equal(g.freight.cover, 0)
  assert.equal(g.freight.action(g.p), 'Climb down')
  assert.ok(g.useFreight())
  tick(g, 2.8)
  assert.equal(g.p.y, P2)
  assert.match(undergroundName(g.p), /Sewer/)
  tick(g, 1, { forward: -1 })
  assert.ok(g.p.x < -4.85)
  walk(g, -18, shaft.z)
  const fresh = new Game(true)
  Object.assign(fresh.p, shaft)
  assert.equal(fresh.freight.action(fresh.p), '')
  assert.match(fresh.freight.hint(fresh.p), /Release/)
})
test('Rialto release is independent and infected follow through the junction', () => {
  const g = new Game(true)
  Object.assign(g.p, { x: -18, z: -6, y: P2 })
  const m = g.add(-20, 10.87, P2)
  assert.ok(g.flow.distance(m, g.p) < 0)
  assert.ok(g.useFreight())
  tick(g, 1.2)
  assert.ok(g.flow.distance(m, g.p) > 10)
  tick(g, 25)
  assert.ok(Math.hypot(m.x - g.p.x, m.z - g.p.z) < 1.48, JSON.stringify(m))
  Object.assign(g.p, { x: -6.88, z: 2.25, y: P2 })
  tick(g, 25)
  assert.ok(Math.hypot(m.x - g.p.x, m.z - g.p.z) < 1.48, JSON.stringify(m))
})
test('travelling from the ladder mid-climb cancels the ride and reseats the cover', () => {
  const g = enter()
  walk(g, -6.55, shaft.z)
  g.useFreight()
  tick(g, 1.22)
  assert.ok(g.freight.riding)
  g.relocate(3)
  const { x, z } = g.p
  tick(g, 3)
  assert.deepEqual([g.p.x, g.p.y, g.p.z], [x, 0, z])
  assert.equal(g.freight.cover, 0)
  assert.equal(g.freight.riding, false)
})
test('plant audio follows the listener, reuses its voices and fades at the exit', async () => {
  const { Sound } = await import('../src/sound.ts')
  const sound = new Sound()
  const targets = []
  const param = () => ({
    value: 0,
    setTargetAtTime(v) {
      this.value = v
    },
  })
  const node = () => ({
    connect(next) {
      return next
    },
    start() {},
    gain: param(),
    pan: param(),
    frequency: param(),
    Q: param(),
  })
  sound.ctx = {
    currentTime: 0,
    createGain() {
      const n = node()
      targets.push(n)
      return n
    },
    createStereoPanner: node,
    createOscillator: node,
    createBiquadFilter: node,
    createBufferSource: node,
  }
  sound.bed = node()
  sound.buffer = {}
  const g = new Game(true)
  Object.assign(g.p, { x: -17, z: 3, y: P2, yaw: 0 })
  sound.machinery(g)
  const pump = targets[0].gain.value
  g.time += 1
  g.p.x = -6
  sound.machinery(g)
  assert.equal(targets.length, 5)
  assert.ok(targets[0].gain.value < pump * 0.25)
  assert.ok(targets[4].gain.value > targets[0].gain.value)
  g.p.y = 0
  sound.machinery(g)
  assert.ok(targets.every((v) => v.gain.value === 0))
})
