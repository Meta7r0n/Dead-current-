import {
  hatch,
  hatchLane,
  hatchCover,
  onHatchSteps,
  lockedLinks,
  sluices,
  shaft,
  lift,
  inLiftLane,
  below,
  P2,
  lockedDoor,
  landingDoors,
  gates,
} from './lower.ts'
import type { Body } from './traverse.ts'

const ease = (n: number) => {
  const t = Math.min(1, Math.max(n, 0))
  return t * t * (3 - 2 * t)
}
// A single car serves two landing shutters. Travel is interlocked with both
// gates, and all timers use simulation time so pause freezes the ride.
export class Freight {
  sewerRelease = false
  sewer = 0
  get sewerOpen() {
    return this.sewer === 1
  }
  // The sliding cover opens before the player's eyes reach pavement.
  ladder?: { up: boolean; time: number; x: number; z: number; yaw: number; pitch: number }
  cover = 0
  hatchOpening = false
  hatchProgress = 0
  get hatchOpen() {
    return this.hatchProgress === 1
  }
  nearHatch(p: Body) {
    return p.y === 0 && p.x >= hatch.lip - 2.35 && p.x <= hatch.lip + 0.09 && hatchLane(p.z)
  }
  released = false
  door = 0
  height = 0
  destination = 0
  travel = 0
  riding = false
  opening = false
  tunnel = 0
  get linked() {
    return this.tunnel === 1
  }
  get busy() {
    return this.travel > 0
  }
  docked(y: number) {
    return !this.busy && this.height === y && this.door === 1
  }
  get barriers() {
    const stops = landingDoors.filter((b) => !this.docked(b.bottom))
    if (!this.hatchOpen) stops.push(hatchCover)
    if (!this.sewerOpen) stops.push(...sluices)
    if (this.cover < 1)
      stops.push({ x: shaft.x, z: shaft.z, w: 1.23, d: 1.23, h: -0.11, bottom: -0.24, kind: 'wall' })
    return this.linked ? stops : stops.concat(gates)
  }
  action(p: Body) {
    if (p.climb || !p.grounded || this.busy || this.ladder) return ''
    if (
      p.y === P2 &&
      !this.sewerRelease &&
      lockedLinks.some((d) => Math.abs(p.x - d.x) < 1.26 && Math.abs(p.z - d.z) < 2.1)
    )
      return 'Unlock sewer'
    if (this.sewerOpen && Math.hypot(p.x - shaft.x, p.z - shaft.z) < 1.49) {
      if (p.y === P2 && p.x < -4.85) return 'Climb up'
      if (p.y === 0) return 'Climb down'
    }
    if (
      !this.hatchOpening &&
      p.y === P2 &&
      p.x >= hatch.bottom - 0.02 &&
      p.x < hatch.bottom + 1.58 &&
      hatchLane(p.z)
    )
      return 'Open hatch'
    if (!this.hatchOpening && this.nearHatch(p)) return 'Open hatch'
    const level = below(p) ? P2 : 0
    if (level === P2 && !this.opening && p.x <= -10 && p.x >= -12.35 && Math.abs(p.z - lift.z) < 1.8)
      return 'Unlock tunnel'
    if (!inLiftLane(p.z) || p.x > lift.front + 2.35 || p.y !== level) return ''
    if (!this.released) return 'Unlock shutter'
    if (this.door < 1) return ''
    if (level !== this.height) return 'Call lift'
    if (p.x > lift.front - 0.72) return ''
    return level === 0 ? 'Ride to B1' : 'Ride to alley'
  }
  hint(p: Body) {
    if (this.ladder) return this.ladder.up ? '↑ Mercer Street' : '↓ Sewer access'
    if (!this.sewerOpen && p.y === 0 && Math.hypot(p.x - shaft.x, p.z - shaft.z) < 1.48)
      return 'Release from B1 or Rialto'
    if (!this.sewerOpen && below(p) && !onHatchSteps(p)) {
      for (const d of lockedLinks)
        if (Math.abs(p.x - d.x) < 1.25 && Math.abs(p.z - d.z) < 2.1)
          return this.sewerRelease ? 'Opening sewer gates' : 'Locked · ' + d.label
    }
    if (this.nearHatch(p) && this.hatchOpening) return this.hatchOpen ? '↓ Rialto storage' : 'Opening hatch'
    if (
      p.y === 0 &&
      p.x > hatch.lip &&
      p.x < hatch.wall &&
      Math.abs(p.z - hatch.z) < 2.75 &&
      !this.hatchOpening
    )
      return 'Hatch · Approach from alley'

    if (!this.linked && lockedDoor(p)) return this.opening ? 'Unlocking…' : 'Locked · Release at B1'
    if (this.opening && !this.linked) return 'Releasing both doors'
    if (!inLiftLane(p.z) || p.x > lift.front + 2.35 || p.climb) return ''
    if (this.busy)
      return (
        (this.riding ? '' : 'Calling · ') + (this.destination === 0 ? '↑ Service Alley' : '↓ B1 · Utilities')
      )
    if (this.released && this.door < 1) return 'Opening shutter'
    if (this.docked(below(p) ? P2 : 0) && p.x > lift.front - 0.72) return 'Step into lift'
    return ''
  }
  use(p: Body & { yaw: number; pitch: number }) {
    const action = this.action(p)
    if (!action) return false
    if (action === 'Unlock sewer') this.sewerRelease = true
    else if (action === 'Climb up' || action === 'Climb down') {
      const { x, z, yaw, pitch } = p
      this.ladder = { up: action === 'Climb up', time: 0, x, z, yaw, pitch }
      this.riding = true
    } else if (action === 'Open hatch') this.hatchOpening = true
    else if (action === 'Unlock shutter') this.released = true
    else if (action === 'Unlock tunnel') this.opening = true
    else {
      this.riding = p.x < lift.front
      this.destination = this.height === 0 ? P2 : 0
      this.travel = 3.25
    }
    return true
  }
  step(dt: number, p: Body & { moving: number; yaw: number; pitch: number }) {
    if (this.sewerRelease) this.sewer = Math.min(1, this.sewer + dt / 1.05)
    const l = this.ladder
    if (l) {
      l.time += dt
      const f = Math.min(1, l.time / 2.65),
        a = ease(f / 0.19),
        b = ease((f - 0.81) / 0.19)
      const v = ease((f - 0.19) / 0.62),
        target = l.up ? Math.PI / 2 : -Math.PI / 2
      this.cover = Math.min(a, 1 - b)
      p.x = l.x + (shaft.x - l.x) * a + (l.up ? 1.12 : -1.14) * b
      p.z = l.z + (shaft.z - l.z) * a
      p.y = P2 * (l.up ? 1 - v : v)
      p.yaw = l.yaw + Math.atan2(Math.sin(target - l.yaw), Math.cos(target - l.yaw)) * a
      p.pitch = l.pitch * (1 - a) + (l.up ? 1.24 : -1.31) * (a - b) - 0.08 * b
      p.vy = p.moving = 0
      p.grounded = f === 1
      if (f === 1) {
        this.riding = false
        this.ladder = undefined
        this.cover = 0
        return true
      }
      return false
    }
    if (this.hatchOpening) this.hatchProgress = Math.min(1, this.hatchProgress + dt / 0.87)
    if (this.opening) this.tunnel = Math.min(1, this.tunnel + dt / 1.12)
    if (!this.busy) {
      if (this.released) this.door = Math.min(1, this.door + dt / 0.92)
      return false
    }
    this.travel = Math.max(0, this.travel - dt)
    const t = 3.25 - this.travel
    this.door = 1 - ease(t / 0.6) + ease((t - 2.65) / 0.6)
    const start = this.destination === 0 ? P2 : 0
    this.height = start + (this.destination - start) * ease((t - 0.6) / 2.05)
    if (this.riding) {
      p.y = this.height
      p.moving = 0
      p.vy = 0
      p.grounded = true
    }
    if (this.busy) return false
    this.riding = false
    this.door = 1
    return true
  }
}
