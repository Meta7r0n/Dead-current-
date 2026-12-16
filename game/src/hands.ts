import * as T from 'three'
import { Batch, FABRIC, LIT } from './art.ts'
import { clamp, CONTACT, SWING, type Game } from './sim.ts'
const leather = 0x242734,
  pad = 0x47525d,
  seam = 0x737267,
  sleeve = 0x303e42,
  black = 0x11161b
const Y = new T.Vector3(0, 1, 0)
const ease = (v: number) => {
  const t = clamp(v, 0, 1)
  return t * t * (3 - 2 * t)
}

// Glove meshes share a wrist pivot. The sleeve follows the glove to a fixed elbow
// below the frame so it stays connected in both portrait and landscape views.
class Arm {
  root = new T.Group()
  bent: T.Mesh
  open: T.Mesh
  sleeve: T.Mesh
  anchor = new T.Vector3()
  axis = new T.Vector3()
  side: number
  constructor(material: T.Material, side: number) {
    this.side = side
    const glove = (fist: boolean) => {
      const b = new Batch()
      b.s(0, 0, -0.023, 0.139, 0.098, 0.144, leather, FABRIC)
      b.s(0, 0.029, -0.026, 0.13, 0.072, 0.121, pad, FABRIC)
      b.b(0, 0.061, -0.023, 0.062, 0.008, 0.05, leather, FABRIC, 0.04)
      b.b(-0.004 * side, 0.066, -0.025, 0.027, 0.005, 0.01, 0xd59340)
      for (let j = 0; j < 4; j++) {
        const u = (j - 1.5) * 0.031 * side,
          factor = [0.88, 1, 0.96, 0.81][j]
        b.s(u, 0.04, -0.076, 0.036, 0.057, 0.061, black, FABRIC)
        b.s(u, 0.054, -0.071, 0.029, 0.032, 0.043, 0x4f5961, 0, -0.24)
        if (fist) {
          b.s(u, 0.009, -0.091, 0.036, 0.091 * factor, 0.051, leather, FABRIC, -0.13)
          b.s(u, -0.035, -0.074, 0.035, 0.038, 0.067, pad, FABRIC, 0.45)
          b.b(u, 0.025, -0.115, 0.026, 0.007, 0.005, seam, FABRIC)
        } else {
          const reach = 0.092 * factor
          b.s(u, 0.031, -0.052 - reach * 0.62, 0.034, 0.042, reach, pad, FABRIC, -0.12)
          b.s(u, 0.002, -0.061 - reach, 0.032, 0.059, 0.037, leather, FABRIC, 0.48)
          b.s(u, 0.043, -0.059 - reach * 0.79, 0.029, 0.017, 0.024, black, FABRIC)
        }
      }
      b.s(-0.057 * side, -0.017, -0.038, 0.052, 0.069, 0.094, pad, FABRIC, 0.34, 0.19 * side)
      b.s(
        (fist ? -0.04 : -0.079) * side,
        -0.039,
        -0.067,
        0.044,
        0.046,
        0.073,
        leather,
        FABRIC,
        0.22,
        (fist ? -0.81 : 0.34) * side,
      )
      b.c(0, 0, 0.027, 0.126, 0.057, 0.126, black, FABRIC, Math.PI / 2)
      b.c(0, 0, 0.01, 0.13, 0.012, 0.13, 0x586166, FABRIC, Math.PI / 2)
      b.b(0, 0.062, 0.029, 0.079, 0.012, 0.035, 0x252c30, FABRIC)
      b.b(0.013 * side, 0.071, 0.029, 0.029, 0.006, 0.014, 0xe98140, LIT)
      return b.mesh(material)
    }
    this.bent = glove(true)
    this.open = glove(false)
    this.root.add(this.bent, this.open)
    const b = new Batch()
    b.c(0, 0.5, 0, 0.158, 1, 0.158, sleeve, FABRIC)
    for (const y of [0.07, 0.14, 0.39, 0.55, 0.77])
      b.s(0, y, 0, 0.176, 0.094, 0.173, sleeve, FABRIC, 0.12 * side)
    b.c(0, 0.899, 0, 0.151, 0.155, 0.151, black, FABRIC)
    b.c(0, 0.856, 0, 0.154, 0.03, 0.154, 0x805339, FABRIC)
    b.c(0, 0.99, 0, 0.128, 0.05, 0.128, leather, FABRIC)
    this.sleeve = b.mesh(material)
    this.hide()
  }
  hide() {
    this.root.visible = this.sleeve.visible = false
  }
  pose(x: number, y: number, z: number, fist: boolean, pitch: number, yaw: number, roll: number) {
    this.root.visible = this.sleeve.visible = true
    this.bent.visible = fist
    this.open.visible = !fist
    this.root.position.set(x, y, z)
    this.root.rotation.set(pitch, yaw, roll, 'YXZ')
    this.anchor.set(this.side * (fist ? 0.237 : 0.281), fist ? -0.331 : -0.381, -0.066)
    this.axis.subVectors(this.root.position, this.anchor)
    this.sleeve.position.copy(this.anchor)
    this.sleeve.scale.y = this.axis.length()
    this.sleeve.quaternion.setFromUnitVectors(Y, this.axis.normalize())
  }
}

export class Hands {
  arms: Arm[]
  constructor(scene: T.Scene, material: T.Material) {
    this.arms = [new Arm(material, -1), new Arm(material, 1)]
    for (const a of this.arms) scene.add(a.root, a.sleeve)
  }
  pose(p: Game['p'], aspect: number) {
    for (const a of this.arms) a.hide()
    const width = Math.min(1, aspect * 1.34)
    if (p.climb) {
      const t = p.climb.progress
      if (p.climb.ride) {
        const fade = ease(t / 0.14) * (1 - ease((t - 0.8) / 0.2))
        for (const a of this.arms) {
          const phase = (p.climb.ride.up ? 1 : -1) * t * 6 * Math.PI + (a.side * Math.PI) / 2
          a.pose(
            a.side * 0.215 * width,
            -0.44 + (0.425 + 0.152 * Math.sin(phase)) * fade,
            -0.37 - (0.14 + 0.07 * Math.cos(phase)) * fade,
            false,
            1.18 - 0.25 * Math.cos(phase),
            a.side * 0.23,
            a.side * 0.07,
          )
        }
        return fade
      }
      for (const [i, arm] of this.arms.entries()) {
        const u = clamp((t - 0.077 * i) / 0.923, 0, 1)
        const take = ease(u / 0.33),
          push = ease((u - 0.35) / 0.65)
        arm.pose(
          arm.side * (0.25 - 0.066 * take + 0.06 * push) * width,
          -0.412 + 0.29 * take - 0.286 * push,
          -0.298 - 0.285 * take + 0.35 * push,
          false,
          0.24 - 0.52 * push,
          arm.side * 0.16,
          arm.side * 0.15,
        )
      }
      return ease(t / 0.21) * (1 - ease((t - 0.72) / 0.28))
    }
    if (p.swing > 0) {
      const time = SWING - p.swing
      const jab = ease((time - 0.016) / (CONTACT - 0.016)),
        back = ease((time - CONTACT - 0.017) / 0.284)
      const extension = jab - back
      const arc = Math.sin(Math.PI * extension)
      this.arms[0].pose(
        (-0.295 + 0.268 * extension - 0.037 * arc) * width,
        -0.366 + 0.314 * extension + 0.11 * arc,
        -0.223 - 0.398 * extension + 0.025 * arc,
        true,
        0.14 + 0.18 * extension,
        -0.33 + 0.09 * extension,
        -0.52 + 0.45 * extension,
      )
      return ease(time / 0.105) * (1 - ease((time - 0.241) / 0.253))
    }
    return 0
  }
}
