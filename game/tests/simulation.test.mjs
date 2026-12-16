import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, CAP, STEP, blocks, bounds, random } from '../src/sim.ts'
function advance(g, s, i = {}) {
  const input = { ...neutral(), ...i }
  for (let k = 0; k < Math.round(s / STEP); k++) g.tick(input)
}
test('sprint stops at the truck, strafe slides, map edges are solid', () => {
  const g = new Game(true)
  g.p.x = 4.35
  advance(g, 2, { forward: 1, sprint: true })
  assert.ok(Math.abs(g.p.z - 4.395) < 0.001)
  advance(g, 3, { forward: 1, side: 1, sprint: true })
  assert.ok(g.p.z < 0)
  assert.ok(g.p.x <= bounds.east - 0.32)
})
test('jump clears a low divider and lands on asphalt', () => {
  const g = new Game(true)
  Object.assign(g.p, { x: 2, z: -8.5 })
  g.tick({ ...neutral(), jump: true, forward: 1 })
  advance(g, 0.95, { forward: 1 })
  assert.ok(g.p.z < -11.6)
  assert.equal(g.p.y, 0)
})
test('obstructions stop hits, direct head hits count, recharge restores all cells', () => {
  const g = new Game(true)
  g.p.x = 4.35
  g.p.pitch = 0
  let m = g.add(4.35, -1)
  advance(g, 0.12, { fire: true })
  assert.equal(m.hp, 90)
  assert.equal(g.p.charge, CAP - 1)
  g.p.x = m.x = 0
  advance(g, 0.18, { fire: true })
  assert.equal(g.kills, 1)
  assert.equal(g.p.critical, true)
  advance(g, 1.6, { reload: true })
  assert.equal(g.p.charge, CAP)
})
test('all portals can reach stationary player even behind cover', () => {
  for (const x of [-8.4, 0, 8.4])
    for (const z of [-30.4, 21.4]) {
      const g = new Game(true)
      g.p.x = 4.35
      g.p.z = 5
      let m = g.add(x, z)
      advance(g, 50)
      assert.ok(Math.hypot(m.x - g.p.x, m.z - g.p.z) < 1.5, JSON.stringify(m))
    }
})
test('field is safe, survival run ends if player stands still', () => {
  const g = new Game()
  advance(g, 65)
  assert.equal(g.state, 'lost')
  const f = new Game(true)
  f.summon()
  advance(f, 15)
  assert.equal(f.p.hp, 100)
  assert.equal(f.remaining, 1)
})
test('a stationary auto-aim test player can clear all three waves with normal input', () => {
  const g = new Game()
  for (let k = 0; k < 90 * 120 && g.state === 'running'; k++) {
    const p = g.p
    const m = g.mobs.find((m) => m.hp > 0)
    if (m) {
      p.yaw = Math.atan2(m.x - p.x, p.z - m.z)
      p.pitch = Math.atan2(m.scale * 1.59 - p.eye, Math.hypot(m.x - p.x, m.z - p.z))
    }
    g.tick({ ...neutral(), fire: !!m })
  }
  assert.equal(g.state, 'won')
  assert.equal(g.kills, 24)
  g.endless = true
  g.nextWave()
  assert.equal(g.wave, 4)
  assert.equal(g.state, 'running')
})
test('stress walk stays outside solid geometry', () => {
  const g = new Game(true),
    rand = random(119)
  for (let j = 0; j < 450; j++) {
    g.p.yaw += rand() * 4 - 2
    advance(g, 0.3, { forward: 1, sprint: true })
    for (const b of blocks)
      assert.ok(Math.abs(g.p.x - b.x) >= b.w / 2 + 0.3199 || Math.abs(g.p.z - b.z) >= b.d / 2 + 0.3199)
  }
})
test('field spawn starts in the sightline and can be brought down with a short burst', () => {
  const g = new Game(true)
  g.summon()
  advance(g, 0.58, { fire: true })
  assert.equal(g.remaining, 0)
  assert.equal(g.kills, 1)
  assert.equal(g.mode, 'field')
})
test('side entries route around obstacles to both ends of the block', () => {
  for (const x of [-9.35, 9.35])
    for (const z of [-21, -6, 12])
      for (const [px, pz] of [
        [8, 20],
        [-8, -29],
      ]) {
        const g = new Game(true)
        g.p.x = px
        g.p.z = pz
        const m = g.add(x, z)
        advance(g, 55)
        assert.ok(Math.hypot(m.x - px, m.z - pz) < 1.5)
      }
})
