import test from 'node:test'
import assert from 'node:assert/strict'
import { drawPlan, planLevel } from '../src/plan.ts'
import { Game, neutral } from '../src/sim.ts'
import { places } from '../src/block.ts'
import { DECK, towers, offices } from '../src/upper.ts'
import { P2, shaft } from '../src/lower.ts'

test('select the floor by elevation and stair region at overlapping coordinates', () => {
  for (const p of places) assert.equal(planLevel(p), 1)
  for (const p of offices) assert.equal(planLevel({ ...p, y: DECK }), 2)
  for (const t of towers) for (const f of t.floors) assert.equal(planLevel({ ...f, y: f.h }), 3)
  for (const [y, floor] of [
    [P2, 0],
    [0, 1],
    [DECK, 2],
    [7.5, 3],
  ])
    assert.equal(planLevel({ x: -14, z: -11, y }), floor)
  assert.equal(planLevel({ x: 28, z: -16.125, y: -0.12 }), 0)
  assert.equal(planLevel({ x: -21, z: -16, y: -1 }), 0)
  assert.equal(planLevel({ x: -29, z: 16, y: 0 }), 1)
  assert.equal(planLevel({ x: -29, z: 16, y: P2 }), 0)
  assert.equal(planLevel({ ...shaft, y: 0 }), 1)
  assert.equal(planLevel({ ...shaft, y: P2 }), 0)
})
test('map views clear travel handlers and only plot a player on the current layer', () => {
  const p = { x: -29, z: 16, y: 0, yaw: 0 }
  let markers = 0,
    dest = -1
  const ctx = new Proxy(
    {
      translate(x, z) {
        assert.equal(x, p.x)
        assert.equal(z, p.z)
        markers++
      },
    },
    { get: (t, k) => t[k] ?? (() => {}) },
  )
  const map = {
    getContext: () => ctx,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: map.width, height: map.height }),
  }
  for (const level of [0, 1, 2, 3]) {
    drawPlan(map, p, 3, (i) => (dest = i), 'search', false, false, level)
    if (level === 1) {
      assert.ok(map.width / 2 + p.x * 20 > 30)
      map.onclick({ clientX: map.width / 2 - 14.22 * 20, clientY: 35 * 20 })
      assert.equal(dest, 1)
    }
    if (level > 1) assert.equal(map.onclick, null)
  }
  assert.equal(markers, 1)
  drawPlan(map, p, 3)
  assert.equal(map.onclick, null)
})
test('wave one can reach the sewer under Mercer with both P2 and the alley hatch sealed', () => {
  const g = new Game(false)
  Object.assign(g.p, { x: -6.65, z: shaft.z, y: P2 })
  g.freight.sewerRelease = true
  g.freight.sewer = 1
  g.tick(neutral())
  assert.equal(g.wave, 1)
  assert.ok(g.spawn())
  assert.equal(g.mobs[0].y, P2)
  assert.ok(g.flow.distance(g.mobs[0], g.p) > 0)
})
