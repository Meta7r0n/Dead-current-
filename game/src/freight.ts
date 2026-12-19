import { lift, inLiftLane, below, P2, lockedDoor, landingDoors, gates } from './lower.ts'
import type { Body } from './traverse.ts'

const ease = (n: number) => {
  const t = Math.min(1, Math.max(n, 0))
  return t * t * (3 - 2 * t)
}
// A single car serves two landing shutters. Travel is interlocked with both
// gates, and all timers use simulation time so pause freezes the ride.
export class Freight {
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
    return this.linked ? stops : stops.concat(gates)
  }
  action(p: Body) {
    if (p.climb || !p.grounded || this.busy) return ''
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
  use(p: Body) {
    const action = this.action(p)
    if (!action) return false
    if (action === 'Unlock shutter') this.released = true
    else if (action === 'Unlock tunnel') this.opening = true
    else {
      this.riding = p.x < lift.front
      this.destination = this.height === 0 ? P2 : 0
      this.travel = 3.25
    }
    return true
  }
  step(dt: number, p: Body & { moving: number }) {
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
