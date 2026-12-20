import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, STEP } from '../src/sim.ts'
import { region, lockedTheater, split, lobby, auditorium } from '../src/rialto.ts'
function walk(g, x, z) {
  const p = g.p
  p.yaw = Math.atan2(x - p.x, p.z - z)
  const n = Math.round(Math.hypot(x - p.x, z - p.z) / (4.1 * STEP))
  for (let i = 0; i < n; i++) g.tick({ ...neutral(), forward: 1 })
  assert.ok(Math.hypot(x - p.x, z - p.z) < 0.065, 'blocked ' + [p.x, p.y, p.z] + ' toward ' + [x, z])
}
function climb(x) {
  const g = new Game(true)
  g.relocate(2)
  walk(g, -14.25, -12)
  walk(g, -14.25, -18)
  assert.equal(g.p.y, split)
  walk(g, x, -18)
  walk(g, x, -12.75)
  assert.equal(g.p.y, lobby)
  walk(g, -14.1, -12.75)
  walk(g, -14.1, -8)
  return g
}
function doors(g) {
  walk(g, -14.1, -12.75)
  walk(g, -17.1, -12.75)
  walk(g, -17.1, -6)
  walk(g, -13.32, -6)
  walk(g, -13.32, -11.2)
  assert.equal(g.p.y, auditorium)
  assert.ok(lockedTheater(g.p))
  for (let i = 0; i < 90; i++) g.tick({ ...neutral(), forward: 1, jump: i === 0 })
  assert.ok(g.p.z >= -11.34)
}
for (const x of [-17.1, -11.65]) {
  test('Rialto switchback ' + x + ' leads to concessions, locked doors and back to the alley', () => {
    const g = climb(x)
    doors(g)
    walk(g, -13.32, -6)
    walk(g, -17.1, -6)
    walk(g, -17.1, -12.75)
    walk(g, x, -12.75)
    walk(g, x, -18)
    walk(g, -14.25, -18)
    walk(g, -14.25, -12)
    walk(g, -20, -12)
    assert.equal(g.p.y, 0)
  })
}
test('infected follow the grand staircase and balcony in both directions', () => {
  const g = climb(-11.65)
  doors(g)
  const m = g.add(-7, -12)
  for (let i = 0; i < 90 * 40; i++) g.tick(neutral())
  assert.equal(region(m), 7, JSON.stringify(m))
  assert.ok(Math.hypot(g.p.x - m.x, g.p.z - m.z) < 1.36, JSON.stringify(m))
  Object.assign(g.p, { x: -20, z: -12, y: 0 })
  for (let i = 0; i < 90 * 40; i++) g.tick(neutral())
  assert.ok(Math.hypot(g.p.x - m.x, g.p.z - m.z) < 1.36, JSON.stringify(m))
})
test('the return rail, counter and closed doors stop a running player', () => {
  const g = climb(-17.1)
  g.p.yaw = Math.PI / 2
  for (let i = 0; i < 65; i++) g.tick({ ...neutral(), forward: 1, jump: i === 0, sprint: true })
  assert.ok(g.p.x < -12.7)
  walk(g, -14.25, -12.74)
  g.p.yaw = 0
  for (let i = 0; i < 90; i++) g.tick({ ...neutral(), forward: 1, jump: i === 0, sprint: true })
  assert.equal(g.p.y, lobby)
  assert.ok(g.p.z > -13.55)
})
test('the theater floors leave both ends of the street passage open to fire', () => {
  for (const dir of [-1, 1]) {
    const g = new Game(true)
    Object.assign(g.p, { x: dir > 0 ? -20 : -8, z: -12, yaw: (dir * Math.PI) / 2, pitch: 0 })
    const target = g.add(dir > 0 ? -8 : -20, -12)
    g.shoot()
    assert.ok(target.hp < 90)
  }
})
test('infected reach both sides of the counter from outside', () => {
  for (const [x, z] of [
    [-11, -11.23],
    [-13.02, -6.1],
    [-15.4, -9.2],
  ]) {
    const g = new Game(true)
    Object.assign(g.p, { x, z, y: lobby })
    const mob = g.add(-20, -12)
    for (let i = 0; i < 3200 && !mob.wind; i++) g.tick(neutral())
    assert.ok(mob.wind > 0, JSON.stringify(mob))
  }
})
