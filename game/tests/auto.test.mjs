import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, STEP } from '../src/sim.ts'
import { auto, liftPosts } from '../src/block.ts'
import { routeName } from '../src/upper.ts'

const { x, carZ } = auto
function field() {
  const g = new Game(true)
  assert.ok(g.relocate(4))
  return g
}
function walk(g, tx, tz, sprint = false) {
  const p = g.p,
    steps = Math.round(Math.hypot(tx - p.x, tz - p.z) / (sprint ? 6.55 : 4.1) / STEP)
  p.yaw = Math.atan2(tx - p.x, p.z - tz)
  const input = { ...neutral(), forward: 1, sprint }
  for (let i = 0; i < steps; i++) g.tick(input)
  assert.ok(Math.hypot(tx - p.x, tz - p.z) < 0.05, 'stopped at ' + [p.x, p.z] + ' on the way to ' + [tx, tz])
  assert.equal(p.y, 0)
}
test('Field Test faces Mercer from the alley and both roll-ups are open', () => {
  const g = field()
  assert.ok(g.p.x < -18.5 && g.p.yaw === Math.PI / 2)
  walk(g, x, 16)
  walk(g, x, 10.51)
  assert.match(routeName(g.p), /Parts/)
  walk(g, x, 24.99, true)
  assert.match(routeName(g.p), /Lift bay/)
  walk(g, x, 16)
  walk(g, -8.8, 16, true)
  walk(g, -20.11, 16)
})
test('both aisles loop around the posts and clear the rear of the car', () => {
  const g = field()
  walk(g, x, 16)
  for (const s of [1, -1]) {
    walk(g, x + s * 2.586, 16)
    walk(g, x + s * 2.586, 24.87, true)
    walk(g, x, 24.87)
    walk(g, x, 16, true)
  }
})
test('bench, lift posts and back wall stop the player and the diner stays sealed', () => {
  for (const [tx, z, yaw, lo, hi] of [
    [x, 11, 0, 10.24, 10.4],
    [x, 24, Math.PI, 25.3, 25.5],
    ...liftPosts.map((p) => [p.x, 20, Math.PI, 21.29, 21.48]),
  ]) {
    const g = field()
    Object.assign(g.p, { x: tx, z, yaw })
    for (let i = 0; i < 100; i++) g.tick({ ...neutral(), forward: 1 })
    assert.ok(g.p.z > lo && g.p.z < hi, 'unexpected stop at ' + g.p.z)
  }
})
test('jumping beneath the chassis and wheels respects their different clearances', () => {
  for (const [tx, tz, cap] of [
    [x, carZ, auto.rise + 0.21],
    [x + 0.97, carZ - 1.388, auto.rise],
    [x - 0.86, carZ, auto.rise - 0.012],
  ]) {
    const g = field()
    Object.assign(g.p, { x: tx, z: tz })
    let height = 0
    for (let i = 0; i < 100; i++) {
      g.tick({ ...neutral(), jump: i === 0 })
      height = Math.max(height, g.p.y + g.p.eye)
    }
    assert.ok(height < cap && height > 1.79, 'eye height ' + height)
    assert.ok(g.p.grounded)
  }
})
test('the projector can fire beneath the lift but the steel columns stop it', () => {
  for (const tx of [x, ...liftPosts.map((p) => p.x)]) {
    const g = field()
    Object.assign(g.p, { x: tx, z: 19, yaw: Math.PI, pitch: -0.084 })
    const m = g.add(tx, 24.9)
    g.shoot()
    assert.equal(m.hp < 90, tx === x)
  }
})
test('infected pursue between the alley, parts wall and rear of the lift bay', () => {
  for (const [sx, sz, tx, tz] of [
    [-21, 16, x, 25],
    [x, 11, -16.84, 24.72],
    [-11.63, 24.91, x, 10.55],
    [-8.52, 16, -11.7, 24.52],
  ]) {
    const g = new Game()
    g.pending = 0
    Object.assign(g.p, { x: tx, z: tz })
    const m = g.add(sx, sz)
    for (let i = 0; i < 72 / STEP && g.p.hp === 100; i++) g.tick(neutral())
    assert.ok(g.p.hp < 100, 'infected stranded at ' + [m.x, m.z] + ' with player at ' + [tx, tz])
  }
})
