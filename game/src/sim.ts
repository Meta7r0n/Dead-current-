import {
  treads,
  groundEntrance,
  DECK,
  upperSolids,
  upperRoute,
  approachVehicle,
  ladderAt,
  keyPoint,
  locker,
} from './upper.ts'
// Metres, seconds, Y up. This module has no browser or graphics dependencies.
export const STEP = 1 / 90,
  CAP = 24,
  RECHARGE = 1.35,
  GOAL = 3
export function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
import { onStairs, areaAt, ground, type Point, type Rect, bounds, portals, places } from './block.ts'
import {
  blocks,
  clamp,
  clear,
  nearBlock,
  move,
  surfaces,
  ledge,
  stepClimb,
  startClimb,
  feet,
  gravity,
  limitEye,
  type Body,
  type Climb,
  type Ledge,
} from './traverse.ts'
export { bounds, type Point, type Rect } from './block.ts'
export { blocks, props, poles, clamp, clear, nearBlock } from './traverse.ts'
export const SWING = 0.51,
  CONTACT = 0.153
export type Input = {
  melee: boolean
  side: number
  forward: number
  sprint: boolean
  duck: boolean
  jump: boolean
  fire: boolean
  reload: boolean
  aim: boolean
}
export const neutral = (): Input => ({
  melee: false,
  side: 0,
  forward: 0,
  sprint: false,
  duck: false,
  jump: false,
  fire: false,
  reload: false,
  aim: false,
})
export type Mob = Body & {
  stagger: number
  shoveX: number
  shoveZ: number
  id: number
  yaw: number
  hp: number
  pain: number
  bite: number
  walk: number
  dead: number
  pace: number
  wind: number
  scale: number
}
// Keep contact heights in sync with the pose rendered by the horde.
export function bodyHeight(m: Mob) {
  const reach = m.climb ? Math.sin(m.climb.progress * Math.PI) : 0
  return m.scale * (1 - 0.24 * reach - (m.y > 1.1 && areaAt(m) === 6 ? 0.16 : 0))
}
export type Effect = {
  kind:
    | 'swing'
    | 'strike'
    | 'finish'
    | 'rung'
    | 'key'
    | 'unlock'
    | 'climb'
    | 'land'
    | 'scramble'
    | 'hit'
    | 'kill'
    | 'shot'
    | 'hurt'
    | 'step'
    | 'wave'
    | 'reload'
    | 'ready'
    | 'growl'
    | 'clear'
    | 'impact'
  x: number
  y: number
  z: number
}
// Shared reverse flood from the player. Enemies skip waypoints whenever they have line of sight.
const W = (bounds.east - bounds.west) * 2 - 1,
  H = (bounds.south - bounds.north) * 2 - 1,
  N = W * H
const minX = bounds.west + 0.5,
  minZ = bounds.north + 0.5
const coords = Array.from({ length: N }, (_, i) => ({
  x: (i % W) * 0.5 + minX,
  z: Math.floor(i / W) * 0.5 + minZ,
}))
const walkable = coords.map((p) => !blocks.some((b) => nearBlock(p.x, p.z, 0.31, b)))
const links = new Int16Array(N * 4).fill(-1)
for (let i = 0; i < N; i++)
  if (walkable[i]) {
    let j = i * 4
    for (const k of [i - 1, i + 1, i - W, i + W]) {
      if (walkable[k] && Math.abs(coords[k].x - coords[i].x) <= 0.5 && clear(coords[i], coords[k], 0.27))
        links[j++] = k
    }
  }
// A near-wall player may round to a blocked cell. Prefer a visible neighbor, even on thin partitions.
function cell(p: Point) {
  const x = clamp(Math.round((p.x - minX) * 2), 0, W - 1),
    z = clamp(Math.round((p.z - minZ) * 2), 0, H - 1)
  if (walkable[x + z * W]) return x + z * W
  const elevated = blocks.some((b) => nearBlock(p.x, p.z, 0, b))
  let best = Infinity,
    closest = -1
  for (let j = Math.max(0, z - 5); j <= Math.min(H - 1, z + 5); j++)
    for (let k = Math.max(0, x - 5); k <= Math.min(W - 1, x + 5); k++) {
      const idx = j * W + k
      if (!walkable[idx]) continue
      const c = coords[idx],
        d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2
      if (d < best) {
        const score = d + (elevated || clear(p, c, 0) ? 0 : 12)
        if (score < best) {
          best = score
          closest = idx
        }
      }
    }
  if (closest < 0) throw new Error('Position outside walkable map')
  return closest
}
export class Flow {
  next = new Int16Array(N)
  queue = new Int16Array(N)
  cost = new Int16Array(N)
  from = -1
  lastX = Infinity
  lastZ = Infinity
  update(b: Point) {
    if (this.lastX === b.x && this.lastZ === b.z) return
    this.lastX = b.x
    this.lastZ = b.z
    const goal = cell(b)
    if (this.from === goal) return
    this.from = goal
    this.next.fill(-1)
    this.cost.fill(-1)
    this.next[goal] = goal
    this.cost[goal] = 0
    this.queue[0] = goal
    let end = 1
    for (let n = 0; n < end; n++) {
      const i = this.queue[n]
      for (let k = i * 4; k < i * 4 + 4; k++) {
        const j = links[k]
        if (j === -1) break
        if (this.next[j] !== -1) continue
        this.next[j] = i
        this.cost[j] = this.cost[i] + 1
        this.queue[end++] = j
      }
    }
  }
  distance(a: Point, b: Point) {
    this.update(b)
    return this.cost[cell(a)] * 0.5
  }
  target(a: Point, b: Point) {
    if (clear(a, b, 0.27)) return b
    this.update(b)
    let i = cell(a)
    for (let k = 0; k < 7; k++) {
      const j = this.next[i]
      if (j < 0 || j === i || !clear(a, coords[j], 0.26999)) break
      i = j
    }
    return coords[i]
  }
}
function boxDistance(p: Point, y: number, dx: number, dy: number, dz: number, b: Rect & { bottom?: number }) {
  const a = (b.x - b.w / 2 - p.x) / (dx || 1e-9),
    c = (b.x + b.w / 2 - p.x) / (dx || 1e-9)
  const d = (b.z - b.d / 2 - p.z) / (dz || 1e-9),
    e = (b.z + b.d / 2 - p.z) / (dz || 1e-9)
  const f = ((b.bottom === undefined ? 0 : b.bottom + ground(b.x)) - y) / (dy || 1e-9),
    g = (b.h + ground(b.x) - y) / (dy || 1e-9)
  const start = Math.max(0.01, Math.min(a, c), Math.min(d, e), Math.min(f, g))
  return start <= Math.min(Math.max(a, c), Math.max(d, e), Math.max(f, g)) ? start : Infinity
}
const streetRoofs = surfaces.filter(
  (b) => Math.abs(b.x) < 6.1 && (b.label === 'Car roof' || b.label === 'Van roof'),
)
const solidShots = [...surfaces, ...upperSolids, ...treads]
export class Game {
  task: 'search' | 'carrying' | 'open' = 'search'
  notice = 0
  holdRail = 0
  get capacity() {
    return this.task === 'open' ? 36 : CAP
  }
  get objective() {
    if (this.task === 'open') return 'Truck 04 open · 36 charge'
    return this.task === 'carrying' ? 'Key found · Rear of Truck 04' : 'Truck 04 locked'
  }
  get atTruck() {
    const p = this.p
    return p.y < 0.7 && p.z < locker.z && Math.abs(p.x - locker.x) < 1.54 && locker.z - p.z < 1.94
  }
  checkKey(dt: number) {
    this.notice = Math.max(0, this.notice - dt)
    const p = this.p
    if (!p.grounded || p.climb) return
    if (
      this.task === 'search' &&
      Math.abs(p.y - keyPoint.y) < 0.08 &&
      Math.hypot(p.x - keyPoint.x, p.z - keyPoint.z) < 1.38
    ) {
      this.task = 'carrying'
      this.effect('key')
      this.notice = 3.4
    } else if (this.task === 'carrying' && this.atTruck) {
      this.task = 'open'
      p.charge = this.capacity
      p.reload = 0
      this.effect('unlock')
      this.notice = 3.4
    }
  }
  truckTest() {
    if (this.task !== 'carrying' || !this.relocate(0)) return false
    Object.assign(this.p, { x: locker.x - 1.16, z: locker.z - 4.16, yaw: Math.PI - 0.27, pitch: -0.033 })
    return true
  }
  p = {
    x: -0.55,
    z: 12,
    y: 0,
    yaw: 0,
    pitch: -0.046,
    eye: 1.59,
    vy: 0,
    grounded: true,
    hp: 100,
    charge: CAP,
    cool: 0,
    reload: 0,
    hurt: 0,
    inv: 0,
    aim: 0,
    bob: 0,
    moving: 0,
    kick: 0,
    flash: 0,
    hit: 0,
    critical: false,
    climb: null as Climb | null,
    grab: 0,
    land: 0,
    swing: 0,
    punchQueue: 0,
    impact: 0,
    altitude: 0,
  }
  mobs: Mob[] = []
  flow = new Flow()
  rand = random(606)
  time = 0
  kills = 0
  wave = 1
  pending = 5
  delay = 2.8
  spawnIn = 0
  serial = 0
  stepAt = 2
  endless = false
  mode: 'survival' | 'field' = 'survival'
  state: 'running' | 'lost' | 'won' = 'running'
  effects: Effect[] = []
  get remaining() {
    return this.pending + this.mobs.filter((m) => m.hp > 0).length
  }
  effect(kind: Effect['kind'], p: Point = this.p, y = 0) {
    this.effects.push({ kind, x: p.x, y, z: p.z })
  }
  constructor(field = false) {
    if (field) {
      this.mode = 'field'
      this.delay = 0
      this.pending = 0
      this.wave = 0
    }
  }
  add(x: number, z: number) {
    const m: Mob = {
      x,
      z,
      y: 0,
      vy: 0,
      grounded: true,
      climb: null,
      stagger: 0,
      shoveX: 0,
      shoveZ: 0,
      id: ++this.serial,
      yaw: Math.atan2(this.p.x - x, this.p.z - z),
      hp: 90,
      walk: this.rand() * 6.28,
      dead: 0,
      bite: 0.7,
      wind: 0,
      pain: 0,
      pace: 1.15 + Math.min(1.65, this.wave * 0.21) + this.rand() * 0.57,
      scale: 0.94 + this.rand() * 0.12,
    }
    this.mobs.push(m)
    return m
  }
  spawn() {
    const p = this.p
    const spots = portals
      .filter((o) => this.wave !== 1 || Math.abs(p.x) > 9.8 || Math.abs(o.x) < 10)
      .filter(
        (o) =>
          Math.hypot(o.x - p.x, o.z - p.z) > 10 &&
          !this.mobs.some((m) => Math.hypot(m.x - o.x, m.z - o.z) < 0.8),
      )
    if (!spots.length) return false
    // Pick by walkable distance so the next wave doesn't queue up across the map.
    const goal = p.y >= DECK || p.climb?.ride ? (groundEntrance(p) ?? approachVehicle(p, streetRoofs)) : p
    const routes = spots
      .map((o) => ({ o, d: this.flow.distance(o, goal) }))
      .filter((t) => t.d > 0)
      .sort((a, b) => a.d - b.d)
    if (!routes.length) return false
    const near = routes.filter((t) => t.d < Math.max(33, routes[0].d + 9)).map((t) => t.o)
    const front = near.filter((o) => (o.x - p.x) * Math.sin(p.yaw) - (o.z - p.z) * Math.cos(p.yaw) > 6)
    const pool = front.length && (this.serial < 3 || this.rand() < 0.56) ? front : near
    const spot = pool[Math.floor(this.rand() * pool.length)]
    const m = this.add(spot.x, spot.z)
    this.effect('growl', m)
    return true
  }
  summon() {
    if (this.mode !== 'field' || this.remaining >= 12) return
    const p = this.p
    if (p.y >= DECK || onStairs(p) || p.climb?.ride) {
      this.spawn()
      return
    }
    for (const d of [9, 6, 4, 2]) {
      const x = p.x + d * Math.sin(p.yaw),
        z = p.z - d * Math.cos(p.yaw)
      if (
        !onStairs({ x, z }) &&
        Math.abs(x) < bounds.east - 0.4 &&
        z > -30.5 &&
        z < 21.5 &&
        clear(p, { x, z }, 0.37, p.y) &&
        !blocks.some((b) => nearBlock(x, z, 0.32, b)) &&
        !this.mobs.some((m) => Math.hypot(x - m.x, z - m.z) < 0.7)
      ) {
        this.add(x, z)
        return
      }
    }
    this.spawn()
  }
  relocate(zone: number) {
    if (this.mode !== 'field' || !Number.isInteger(zone) || !places[zone]) return false
    this.holdRail = 0
    this.notice = 0
    const { x, z, yaw } = places[zone].arrival ?? places[zone]
    Object.assign(this.p, {
      x,
      z,
      yaw,
      y: 0,
      vy: 0,
      pitch: places[zone].arrival?.pitch ?? -0.046,
      grounded: true,
      hurt: 0,
      kick: 0,
      hit: 0,
      flash: 0,
      moving: 0,
      aim: 0,
      eye: 1.59,
      cool: 0,
      reload: 0,
      charge: this.capacity,
      climb: null,
      grab: 0,
      land: 0,
      swing: 0,
      punchQueue: 0,
      impact: 0,
      altitude: 0,
      critical: false,
    })
    this.mobs.length = 0
    this.effects.length = 0
    return true
  }
  practice() {
    if (!this.relocate(0)) return false
    Object.assign(this.p, { x: -3.39, z: 8.7, yaw: -Math.PI / 2, pitch: -0.267 })
    this.add(-8.5, 8.7)
    return true
  }
  nextWave() {
    this.state = 'running'
    this.wave++
    this.pending = Math.min(30, 2 + this.wave * 3)
    this.delay = 5
    this.spawnIn = 0
    this.p.hp = 100
    this.p.charge = this.capacity
    this.p.reload = 0
    this.effect('clear')
  }
  shoot() {
    const p = this.p
    p.charge--
    p.cool = 0.148
    p.kick = 1
    p.flash = 0.075
    this.effect('shot')
    const dx = Math.sin(p.yaw) * Math.cos(p.pitch),
      dz = -Math.cos(p.yaw) * Math.cos(p.pitch),
      dy = Math.sin(p.pitch),
      y = p.y + p.eye + ground(p.x)
    let distance = 60,
      victim: Mob | undefined,
      crit = false
    for (const b of solidShots) distance = Math.min(distance, boxDistance(p, y, dx, dy, dz, b))
    // Overlapping ellipsoids, including a slightly forgiving head volume.
    for (const m of this.mobs)
      if (m.hp > 0) {
        const height = bodyHeight(m)
        for (const [mid, r, half] of [
          [1.59, 0.224, 0.245],
          [1.09, 0.345, 0.49],
          [0.47, 0.27, 0.5],
        ]) {
          const k = (r * m.scale) / (half * height),
            a = m.x - p.x,
            b = (mid * height + m.y + ground(m.x) - y) * k,
            c = m.z - p.z
          const l = dx * dx + dy * dy * k * k + dz * dz,
            dot = a * dx + b * dy * k + c * dz
          const disc = dot * dot - l * (a * a + b * b + c * c - (r * m.scale) ** 2)
          if (disc < 0) continue
          const t = (dot - Math.sqrt(disc)) / l
          if (t > 0 && t < distance) {
            distance = t
            victim = m
            crit = mid > 1.4
          }
        }
      }
    const pos = { x: p.x + dx * distance, z: p.z + dz * distance }
    if (victim) {
      victim.hp -= crit ? 100 : 34
      victim.pain = 0.15
      p.hit = 0.16
      p.critical = crit
      if (victim.hp <= 0) {
        this.kills++
        this.effect('kill', pos, y + dy * distance)
      } else this.effect('hit', pos, y + dy * distance)
    } else this.effect('impact', pos, y + dy * distance)
  }
  climbTarget(): Ledge | null {
    const p = this.p
    if (!p.grounded || p.climb || p.swing > 0) return null
    const ride = ladderAt(p, p.yaw)
    if (ride) return ride
    if (p.pitch > 0.79) return null
    return ledge(p, Math.sin(p.yaw), -Math.cos(p.yaw), 0.32, this.standing()?.label === 'Hood' ? 1.15 : 0.83)
  }
  standing() {
    const p = this.p
    return p.grounded && p.y > 0.01 ? feet(p, 0.32, p.y) : undefined
  }
  beginClimb(to: Ledge) {
    const p = this.p,
      rise = to.surface.h - p.y
    p.grab = 0
    startClimb(p, to, to.ride?.up ? 1.34 : to.ride ? 1.14 : 0.21 + 0.166 * rise)
    this.effect('climb')
  }
  traverse(input: Input, dt: number) {
    const p = this.p
    const upright = !input.duck
    const speed = input.duck ? 2.2 : input.aim ? 2.6 : input.sprint && !input.fire && !p.swing ? 6.55 : 4.1
    const dist = (speed * dt) / Math.max(1, Math.hypot(input.side, input.forward))
    const cos = Math.cos(p.yaw),
      sin = Math.sin(p.yaw)
    let dx = (input.side * cos + input.forward * sin) * dist,
      dz = (input.side * sin - input.forward * cos) * dist
    if (this.holdRail) {
      if (input.forward < 0.2 || -cos * this.holdRail < 0.56 || Math.abs(input.side) > 0.35) this.holdRail = 0
      else {
        dx = 0
        dz = 0
      }
    }
    const pushing = Math.hypot(dx, dz) > 0.002
    if (!p.climb && !p.swing && p.grounded && upright && !this.holdRail && input.forward > 0.38) {
      const rail = ladderAt(p, p.yaw)
      if (
        rail?.ride &&
        Math.abs(p.x - rail.ride.ladder.x) < 0.42 &&
        (p.z - rail.ride.ladder.tower.z) * rail.ride.ladder.dir > 0.79
      )
        this.beginClimb(rail)
    }
    if (input.jump && p.grounded && upright && !p.climb) {
      const target = input.forward >= -0.1 ? this.climbTarget() : null
      // Continue to clear low barriers with an ordinary running jump.
      if (
        target &&
        (target.ride ||
          !pushing ||
          target.surface.h - p.y > 1.02 ||
          ['car', 'truck'].includes(target.surface.host.kind))
      ) {
        this.beginClimb(target)
      } else {
        p.vy = 6.2
        p.grounded = false
        p.grab = 0.54
        p.altitude = p.y
      }
    }
    if (!p.climb && pushing && upright && !p.swing) {
      if (p.grab > 0 && input.forward > 0.15) {
        const catchPoint = ledge(p, dx, dz, 0.32, p.altitude >= 2.25 ? 0.64 : 0.27)
        if (
          catchPoint &&
          catchPoint.surface.h - p.altitude > 1.02 &&
          catchPoint.surface.h - p.altitude <= (catchPoint.surface.host.kind === 'awning' ? 2.56 : 1.68)
        )
          this.beginClimb(catchPoint)
      } else if (p.grounded && p.y > 0.5) {
        const support = this.standing()
        if (support?.host.kind === 'car' || support?.host.kind === 'truck') {
          const step = ledge(p, dx, dz, 0.32, 0.06, 0.7)
          if (step && step.surface.host === support.host) this.beginClimb(step)
        }
      }
    }
    p.grab = Math.max(0, p.grab - dt)
    if (p.climb) {
      const flight = p.climb,
        rung = Math.floor(flight.progress * 6)
      if (stepClimb(p, dt)) {
        this.holdRail = flight.ride && input.forward > 0.2 ? flight.ride.ladder.dir : 0
        p.land = 0.72
        this.effect('land')
      } else if (flight.ride && Math.floor(flight.progress * 6) !== rung) this.effect('rung')
      p.moving *= Math.exp(-14 * dt)
    } else {
      const oldSpeed = p.vy,
        ox = p.x,
        oz = p.z
      gravity(p, dt, 0.32)
      if (p.grounded) {
        p.grab = 0
        if (oldSpeed < -3.1) {
          p.land = Math.min(1, -oldSpeed * 0.12)
          this.effect('land')
        }
      }
      move(p, dx, dz, 0.32)
      const travel = Math.hypot(p.x - ox, p.z - oz)
      p.bob += travel * 3.5
      p.moving += ((p.grounded ? Math.min(1, (travel / dt) * 0.22) : 0) - p.moving) * dt * 13
      if (p.grounded && p.bob > this.stepAt) {
        this.stepAt = p.bob + Math.PI
        this.effect('step')
      }
    }
    p.eye = limitEye(p, p.eye + ((input.duck ? 1.04 : 1.59) - p.eye) * dt * 14)
  }
  // Resolve a single short sweep at contact time. Targets may move out of reach during the wind-up.
  strike() {
    const p = this.p,
      sin = Math.sin(p.yaw),
      cos = Math.cos(p.yaw)
    let best = Infinity,
      target: Mob | undefined
    for (const m of this.mobs) {
      if (m.hp <= 0) continue
      const dx = m.x - p.x,
        dz = m.z - p.z,
        d = Math.hypot(dx, dz)
      const height = m.y + ground(m.x) - p.y - ground(p.x)
      const facing = (sin * dx - cos * dz) / Math.max(0.001, d)
      if (d > 1.83 || facing < 0.59 || Math.abs(height) > 1.65 || Math.hypot(d, height * 0.72) > 1.94)
        continue
      const delta = height + 1.32 * bodyHeight(m) - p.eye
      if (Math.abs(Math.atan2(delta, d) - p.pitch) > 1.16) continue
      const score = d + (0.98 - facing) * 0.86
      if (score >= best) continue
      const y = p.y + ground(p.x) + p.eye
      if (solidShots.some((b) => boxDistance(p, y, dx, delta, dz, b) < 0.98)) continue
      target = m
      best = score
    }
    if (!target) return
    const m = target
    m.hp -= 50
    m.wind = 0
    m.bite = Math.max(0.67, m.bite)
    m.pain = 0.15
    m.stagger = 0.35
    const d = Math.max(0.01, Math.hypot(m.x - p.x, m.z - p.z))
    m.shoveX = ((m.x - p.x) / d) * 3.95
    m.shoveZ = ((m.z - p.z) / d) * 3.95
    p.hit = 0.175
    p.impact = 0.13
    p.critical = false
    if (m.hp <= 0) this.kills++
    this.effect(m.hp <= 0 ? 'finish' : 'strike', m, m.y + ground(m.x) + 1.34)
  }
  actions(input: Input, dt: number) {
    const p = this.p
    if (input.melee) p.punchQueue = 0.135
    else p.punchQueue = Math.max(0, p.punchQueue - dt)
    if (p.climb) return
    if (!p.swing && p.punchQueue > 0) {
      p.swing = SWING
      p.punchQueue = 0
      this.effect('swing')
    }
    if (p.swing > 0) {
      const before = p.swing
      p.swing = Math.max(0, p.swing - dt)
      if (before > SWING - CONTACT && p.swing <= SWING - CONTACT) this.strike()
      return
    }
    // Punching briefly pauses an in-progress cell recharge, then it continues automatically.
    if (p.reload > 0) {
      p.reload = Math.max(0, p.reload - dt)
      if (!p.reload) {
        p.charge = this.capacity
        this.effect('ready')
      }
    } else if ((input.reload && p.charge < this.capacity) || (!p.charge && !p.cool)) {
      p.reload = RECHARGE
      this.effect('reload')
    } else if (input.fire && !p.cool) this.shoot()
  }
  tick(input: Input, dt = STEP) {
    if (this.state !== 'running') return
    this.time += dt
    const p = this.p
    for (const k of ['cool', 'hurt', 'inv', 'hit', 'flash', 'impact'] as const) p[k] = Math.max(0, p[k] - dt)
    p.kick *= Math.exp(-dt * 19)
    p.land *= Math.exp(-15 * dt)
    this.traverse(input, dt)
    this.checkKey(dt)
    this.actions(input, dt)
    p.aim += ((input.aim && !p.reload && !p.swing && !p.climb ? 1 : 0) - p.aim) * dt * 15
    if (this.delay > 0) {
      this.delay = Math.max(0, this.delay - dt)
      if (!this.delay) this.effect('wave')
    } else if (this.pending && (this.spawnIn -= dt) <= 0 && this.mobs.length < 14) {
      if (this.spawn()) {
        this.pending--
        this.spawnIn = Math.max(0.42, 1.35 - this.wave * 0.13)
      }
    }
    const perch = p.climb?.surface ?? (p.y > 0.15 ? feet(p, 0.32, p.y) : undefined)
    for (const m of this.mobs) {
      if (m.hp <= 0) {
        // A defeated climber slips back down unless it has cleared the lip.
        if (m.climb) {
          const c = m.climb
          if (m.y < c.surface.h) {
            m.x = c.from.x
            m.z = c.from.z
          }
          m.climb = null
        }
        if (!m.grounded) gravity(m, dt, 0.27)
        m.stagger = 0
        m.pain = 0
        m.dead += dt
        continue
      }
      m.pain = Math.max(0, m.pain - dt)
      m.stagger = Math.max(0, m.stagger - dt)
      if (m.climb) {
        if (!m.stagger && stepClimb(m, dt)) m.bite = 0.34
        continue
      }
      if (m.y > 0) gravity(m, dt, 0.27)
      if (m.stagger > 0) {
        move(m, m.shoveX * dt, m.shoveZ * dt, 0.27)
        const decay = Math.exp(-9 * dt)
        m.shoveX *= decay
        m.shoveZ *= decay
        continue
      }
      const d = Math.hypot(m.x - p.x, m.z - p.z)
      const level = Math.max(p.y, m.y)
      const withinHeight = Math.abs(m.y - p.y) < 1.09
      // When a player takes the high ground, pursue to the rim, visibly climb, then attack.
      const route =
        onStairs(p) || onStairs(m) || p.y >= DECK || m.y >= DECK || p.climb?.ride
          ? upperRoute(m, p, streetRoofs)
          : null
      if (
        route?.board &&
        m.grounded &&
        !m.wind &&
        Math.hypot(m.x - route.x, m.z - route.z) < 0.54 &&
        Math.abs(m.y - route.fromY!) < 0.08
      ) {
        const to = route.board
        m.yaw = to.ride ? (to.ride.ladder.dir > 0 ? 0 : Math.PI) : Math.atan2(to.x - m.x, to.z - m.z)
        startClimb(m, to, to.ride ? 1.95 : to.leap ? 1.09 : 1.38)
        this.effect('scramble', m)
        continue
      }
      const together = !route && perch && m.y > 0 && feet(m, 0.27, m.y)?.host === perch.host
      if (
        !route &&
        perch &&
        !m.wind &&
        m.grounded &&
        (together || perch.h > m.y + 0.03) &&
        nearBlock(m.x, m.z, 0.95, perch.host)
      ) {
        const entry = ledge(m, p.x - m.x, p.z - m.z, 0.27, 0.65, 2.68)
        if (entry && entry.surface.host === perch.host) {
          m.yaw = Math.atan2(p.x - m.x, p.z - m.z)
          startClimb(m, entry, 0.58 + 0.34 * (entry.surface.h - m.y))
          this.effect('scramble', m)
          continue
        }
      }
      const target = route
        ? onStairs(m) || m.y >= DECK || (m.y > 0 && clear(m, route, 0.26999, m.y))
          ? route
          : this.flow.target(m, route)
        : together || (m.y > 0 && clear(m, p, 0.26999, m.y))
          ? p
          : this.flow.target(m, p)
      const angle = Math.atan2(target.x - m.x, target.z - m.z)
      m.yaw += Math.atan2(Math.sin(angle - m.yaw), Math.cos(angle - m.yaw)) * dt * 11
      m.bite -= dt
      if (m.wind > 0) {
        m.wind = Math.max(0, m.wind - dt)
        if (
          m.wind === 0 &&
          d < 1.6 &&
          p.inv === 0 &&
          withinHeight &&
          clear(m, p, 0, level) &&
          this.mode === 'survival'
        ) {
          p.hp = Math.max(0, p.hp - 20)
          p.hurt = 0.52
          p.inv = 0.64
          this.effect('hurt', m)
          if (!p.hp) {
            this.state = 'lost'
            return
          }
        }
      } else if (d < 1.28 && m.bite <= 0 && withinHeight && clear(m, p, 0, level)) {
        m.bite = 1.45
        m.wind = 0.34
        this.effect('growl', m)
      }
      const speed = (m.pain > 0 ? 0.18 : m.wind ? 0.35 : 1) * m.pace
      let vx = 0,
        vz = 0
      if (d > 1.06 || target !== p) {
        vx = speed * Math.sin(angle)
        vz = speed * Math.cos(angle)
        m.walk += speed * dt * 4.3
      }
      for (const other of this.mobs)
        if (other.hp > 0 && other !== m && Math.abs(other.y - m.y) < 0.8 && !route?.board) {
          const ax = m.x - other.x,
            az = m.z - other.z,
            s = Math.hypot(ax, az)
          if (s < 0.75 && s > 0) {
            vx += (ax / s) * (0.75 - s) * 4
            vz += (az / s) * (0.75 - s) * 4
          }
        }
      move(m, vx * dt, vz * dt, 0.27)
      if (d < 0.73 && withinHeight && clear(m, p, 0, level)) {
        const a = Math.atan2(p.x - m.x, p.z - m.z)
        move(m, -Math.sin(a) * (0.73 - d), -Math.cos(a) * (0.73 - d), 0.27)
      }
    }
    this.mobs = this.mobs.filter((m) => m.dead < 2.4)
    if (!this.remaining && this.mode === 'survival') {
      if (this.wave === GOAL && !this.endless) {
        this.state = 'won'
        this.effect('clear')
      } else this.nextWave()
    }
  }
}
