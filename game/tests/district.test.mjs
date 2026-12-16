import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, neutral, nearBlock, blocks, clear } from '../src/sim.ts'
import { doors, places, areaAt, portals } from '../src/block.ts'

test('all 9 landmarks and 18 spawn points have clearance and correct zone IDs', () => {
  for (const [i, p] of places.entries()) assert.equal(areaAt(p), i, p.name)
  for (const p of [...places, ...portals])
    assert.ok(!blocks.some((b) => nearBlock(p.x, p.z, 0.32, b)), JSON.stringify(p))
})
test('each of the six crossings can be walked in both directions without jumping', () => {
  for (const { side, z, label } of doors) {
    const g = new Game(true)
    g.p.x = 8.55 * side
    g.p.z = z
    g.p.yaw = (side * Math.PI) / 2
    for (const dir of [1, -1]) {
      for (let i = 0; i < 237; i++) g.tick({ ...neutral(), forward: dir })
      assert.ok(dir === 1 ? g.p.x * side > 19 : g.p.x * side < 9, label + ' stopped at ' + g.p.x)
    }
  }
})
test('both exterior loops are continuous from the north crossing to the south crossing', () => {
  for (const [s, x, north, south] of [
    [-1, 21.68, -12, 16],
    [1, 20, -17, 11],
  ]) {
    const g = new Game(true)
    g.p.x = 8.55 * s
    g.p.z = north
    function walk(dx, dz) {
      g.p.yaw = Math.atan2(dx, -dz)
      const x = g.p.x + dx,
        z = g.p.z + dz
      for (let i = 0; i < Math.round((Math.hypot(dx, dz) * 90) / 4.1); i++)
        g.tick({ ...neutral(), forward: 1 })
      assert.ok(Math.hypot(g.p.x - x, g.p.z - z) < 0.052, JSON.stringify([g.p.x, g.p.z, x, z]))
    }
    walk(s * (x - 8.55), 0)
    if (s < 0) {
      walk(0, 13.5)
      walk(-0.65, 0)
      walk(0, south - 1.5)
      walk(0.65, 0)
    } else {
      walk(0, 8.31)
      walk(0.2, 0)
      walk(0, 10.73)
      walk(2.7, 0)
      walk(0, south - 2.04)
      walk(-2.9, 0)
    }
    walk(-s * (x - 8.55), 0)
  }
})
test('map travel only works in Field Test and resets practice targets', () => {
  for (const field of [true, false]) {
    const g = new Game(field)
    assert.equal(g.relocate(-1), false)
    for (const [i, place] of places.entries()) {
      g.summon()
      assert.equal(g.relocate(i), field)
      if (field) {
        const arrival = place.arrival ?? place
        assert.equal(g.p.x, arrival.x)
        assert.equal(g.p.z, arrival.z)
        assert.equal(g.remaining, 0)
        assert.equal(g.p.yaw, arrival.yaw)
      } else assert.equal(g.p.z, 12)
    }
  }
})
test('interior partition stops a pulse and prevents a hit through a wall', () => {
  const g = new Game(true)
  g.p.x = 14.1
  g.p.z = -9.1
  g.p.yaw = 0
  g.p.pitch = 0
  const m = g.add(14.1, -10.6)
  g.shoot()
  assert.equal(m.hp, 90)
  assert.ok(!clear(m, g.p, 0))
})
test('the infected can reach every landmark from every portal', () => {
  const fails = []
  for (const [i, place] of places.entries())
    for (const point of portals) {
      const g = new Game(true)
      g.relocate(i)
      const m = g.add(point.x, point.z)
      const input = neutral()
      let hit = false
      for (let j = 0; j < 90 * 78; j++) {
        if (Math.hypot(m.x - g.p.x, m.z - g.p.z) < 1.29 && clear(m, g.p, 0)) {
          hit = true
          break
        }
        g.tick(input)
      }
      if (!hit) fails.push([i, place.short, point.x, point.z, m.x, m.z])
    }
  assert.equal(fails.length, 0, JSON.stringify(fails.slice(0, 6)))
})
test('every landmark is vulnerable during a real wave, including rooms and rear lanes', () => {
  const input = neutral()
  for (const place of places) {
    const g = new Game()
    Object.assign(g.p, { x: place.x, z: place.z, yaw: place.yaw })
    for (let k = 0; k < 90 * 74 && g.state === 'running'; k++) g.tick(input)
    assert.equal(g.state, 'lost', place.name)
  }
})
test('a table cannot be used to jump above the ceiling or avoid a nearby attacker', () => {
  const g = new Game()
  g.pending = 0
  Object.assign(g.p, { x: 14.25, z: -6.88, y: 0.67, grounded: true })
  g.add(14.25, -5.8)
  let highest = 0
  for (let j = 0; j < 90 * 5; j++) {
    g.tick({ ...neutral(), jump: j === 0 })
    highest = Math.max(highest, g.p.y)
  }
  assert.ok(highest < 1.1)
  assert.ok(g.p.hp < 100)
})
