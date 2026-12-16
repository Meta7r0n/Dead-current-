import * as T from 'three'
import type { Effect } from './sim.ts'
// Brief electrical arc and debris. All particles reuse a single buffer.
export class Tracer {
  geometry = new T.BufferGeometry()
  lines: T.LineSegments<T.BufferGeometry, T.LineBasicMaterial>
  points = new T.BufferAttribute(new Float32Array(64 * 6), 3).setUsage(T.DynamicDrawUsage)
  ttl = 0
  constructor(world: T.Scene) {
    this.geometry.setAttribute('position', this.points)
    this.lines = new T.LineSegments(
      this.geometry,
      new T.LineBasicMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending }),
    )
    this.lines.visible = false
    this.lines.frustumCulled = false
    this.lines.renderOrder = 9
    world.add(this.lines)
  }
  fire(e: Effect, camera: T.PerspectiveCamera, aim: number) {
    camera.updateMatrixWorld()
    const src = new T.Vector3((1 - aim) * 0.1, -0.142, -0.95).applyMatrix4(camera.matrixWorld)
    const end = new T.Vector3(e.x, e.y, e.z)
    this.lines.material.color.set(e.kind === 'kill' ? 0xffbc63 : 0x66f4ff)
    let index = 0
    const dot = (v: T.Vector3) => this.points.setXYZ(index++, v.x, v.y, v.z)
    const jitter = (n: number) => (Math.random() - 0.5) * n
    for (let j = 0; j < 2; j++) {
      let prev = src
      for (let i = 1; i <= 13; i++) {
        const next = src.clone().lerp(end, i / 13)
        if (i !== 13) next.add(new T.Vector3(jitter(0.09), jitter(0.09), jitter(0.09)))
        dot(prev)
        dot(next)
        prev = next
      }
    }
    for (let i = 0; i < 22; i++) {
      dot(end)
      dot(end.clone().add(new T.Vector3(jitter(0.7), jitter(0.65), jitter(0.65))))
    }
    this.points.needsUpdate = true
    this.ttl = 0.099
  }
  update(dt: number) {
    this.ttl -= dt
    this.lines.visible = this.ttl > 0
    this.lines.material.opacity = this.ttl * 10
    if (this.ttl > 0.05) this.geometry.setDrawRange(0, 96)
    else this.geometry.setDrawRange(52, 44)
  }
}
