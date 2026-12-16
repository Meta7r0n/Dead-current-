import { touchDevice } from './startup.ts'
import { clamp, Game, neutral } from './sim.ts'
const el = (id: string) => document.getElementById(id)!
type Hooks = {
  active: () => boolean
  game: () => Game
  pause: () => void
  summon: () => void
  sens: () => number
}
export class Input {
  keys = new Set<string>()
  clicks = new Set<number>()
  touch = touchDevice
  stickX = 0
  stickY = 0
  jump = false
  reload = false
  single = false
  melee = false
  duck = false
  aim = false
  locked = false
  firstMotion = false
  hooks: Hooks
  canvas: HTMLCanvasElement
  constructor(canvas: HTMLCanvasElement, hooks: Hooks) {
    this.canvas = canvas
    this.hooks = hooks
    document.body.classList.toggle('touch', this.touch)
    const { active, pause, summon } = hooks
    document.addEventListener('contextmenu', (e) => {
      if (active()) e.preventDefault()
    })
    window.addEventListener('blur', () => {
      if (active()) pause()
    })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && active()) pause()
    })
    document.addEventListener('pointerlockchange', () => {
      const had = this.locked
      this.locked = document.pointerLockElement === canvas
      this.firstMotion = this.locked
      if (this.locked && !active()) document.exitPointerLock()
      if (had && !this.locked && active()) pause()
    })
    window.addEventListener('keydown', (e) => {
      if (!active() || e.ctrlKey || e.altKey || e.metaKey) return
      if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault()
      this.keys.add(e.code)
      if (e.repeat) return
      if (e.code === 'Escape' || e.code === 'KeyP') pause()
      if (e.code === 'KeyF') summon()
      if (e.code === 'Space') this.jump = true
      if (e.code === 'KeyR') this.reload = true
      if (e.code === 'KeyX') this.single = true
      if (e.code === 'KeyV' || e.code === 'KeyE') this.melee = true
    })
    window.addEventListener('keyup', (e) => this.keys.delete(e.code))
    document.addEventListener('mousemove', (e) => {
      if (!active() || !this.locked || (!e.movementX && !e.movementY)) return
      // Some browsers send the menu cursor's recentring delta with the first lock event.
      if (this.firstMotion) {
        this.firstMotion = false
        if (Math.hypot(e.movementX, e.movementY) > 48) return
      }
      this.look(e.movementX, e.movementY)
    })
    const pointers = new Map<number, { x: number; y: number; start: number; moved: number }>()
    function begin(e: PointerEvent, target: HTMLElement) {
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, start: performance.now(), moved: 0 })
      target.setPointerCapture(e.pointerId)
    }
    const drag = (e: PointerEvent) => {
      if (!active() || this.locked) return
      const old = pointers.get(e.pointerId)
      if (!old) return
      const dx = e.clientX - old.x,
        dy = e.clientY - old.y
      old.moved += Math.hypot(dx, dy)
      old.x = e.clientX
      old.y = e.clientY
      this.look(dx, dy, e.pointerType !== 'mouse')
    }
    canvas.addEventListener('pointerdown', (e) => {
      if (!active()) return
      e.preventDefault()
      if (e.pointerType === 'mouse') {
        if (e.button === 2) this.clicks.add(2)
        if (e.button === 1) {
          this.melee = true
          this.clicks.add(1)
        }
        if (e.button === 0 && this.locked) {
          this.clicks.add(0)
          this.single = true
        }
      }
      if (!this.locked) begin(e, canvas)
    })
    canvas.addEventListener('pointermove', drag)
    canvas.addEventListener('pointerup', (e) => {
      const old = pointers.get(e.pointerId)
      if (
        active() &&
        !this.locked &&
        e.button === 0 &&
        old &&
        old.moved < 6 &&
        performance.now() - old.start < 500
      )
        this.single = true
    })
    // Mouse events still fire on the document when a locked cursor is over a HUD element.
    document.addEventListener('mousedown', (e) => {
      if (this.locked && active()) {
        this.clicks.add(e.button)
        if (e.button === 0) this.single = true
        if (e.button === 1) this.melee = true
      }
    })
    document.addEventListener('mouseup', (e) => this.clicks.delete(e.button))
    const stick = el('stick'),
      knob = stick.querySelector('i')!
    let stickID = -1,
      fireID = -1,
      meleeID = -1
    const moveStick = (e: PointerEvent) => {
      if (e.pointerId !== stickID || !active()) return
      const box = stick.getBoundingClientRect(),
        r = box.width * 0.38
      const dx = (e.clientX - box.x - box.width * 0.5) / r,
        dy = (e.clientY - box.y - box.height * 0.5) / r
      const len = Math.max(1, Math.hypot(dx, dy))
      this.stickX = dx / len
      this.stickY = dy / len
      knob.style.transform = 'translate(' + this.stickX * r + 'px,' + this.stickY * r + 'px)'
    }
    stick.onpointerdown = (e) => {
      if (active()) {
        stickID = e.pointerId
        begin(e, stick)
        moveStick(e)
      }
    }
    stick.onpointermove = moveStick
    const fire = el('fire')
    fire.onpointerdown = (e) => {
      if (!active()) return
      fireID = e.pointerId
      begin(e, fire)
      this.clicks.add(5)
      this.single = true
    }
    fire.onpointermove = drag
    const fist = el('meleeBtn')
    fist.onpointerdown = (e) => {
      if (!active()) return
      meleeID = e.pointerId
      begin(e, fist)
      this.melee = true
      this.clicks.add(6)
    }
    fist.onpointermove = drag
    const release = (e: PointerEvent) => {
      if (e.pointerId === meleeID) {
        this.clicks.delete(6)
        meleeID = -1
      }
      pointers.delete(e.pointerId)
      if (e.pointerType === 'mouse') this.clicks.delete(e.button)
      if (e.pointerId === stickID) {
        this.stickX = this.stickY = 0
        knob.style.transform = ''
        stickID = -1
      }
      if (e.pointerId === fireID) {
        this.clicks.delete(5)
        fireID = -1
      }
    }
    fist.addEventListener('lostpointercapture', release)
    window.addEventListener('pointercancel', release)
    window.addEventListener('pointerup', release)
    el('jumpBtn').onpointerdown = () => {
      this.jump = true
      this.duck = false
      el('duckBtn').classList.remove('active')
    }
    el('reloadBtn').onpointerdown = () => (this.reload = true)
    el('aimBtn').onpointerdown = () => el('aimBtn').classList.toggle('active', (this.aim = !this.aim))
    el('duckBtn').onpointerdown = () => el('duckBtn').classList.toggle('active', (this.duck = !this.duck))
  }
  look(x: number, y: number, touch = false) {
    const p = this.hooks.game().p
    const k = (touch ? 2.7 / Math.max(innerHeight, 390) : 0.0023) * this.hooks.sens() * (1 - p.aim * 0.46)
    p.yaw += x * k
    p.pitch = clamp(p.pitch - y * k, -1.38, 1.38)
  }
  capture() {
    if (this.touch || this.locked || !this.canvas.requestPointerLock) return
    try {
      this.canvas.requestPointerLock()?.catch(() => {})
    } catch {}
  }
  release() {
    if (document.pointerLockElement) document.exitPointerLock()
    this.keys.clear()
    this.clicks.clear()
    this.stickX = this.stickY = 0
    this.melee = this.jump = this.reload = this.single = this.aim = this.duck = false
    el('duckBtn').classList.remove('active')
    el('aimBtn').classList.remove('active')
    el('stick').querySelector('i')!.style.transform = ''
  }
  read(dt: number) {
    const pressed = (key: string) => +this.keys.has(key),
      input = neutral()
    input.forward = pressed('KeyW') - pressed('KeyS') - this.stickY
    input.side = pressed('KeyD') - pressed('KeyA') + this.stickX
    input.sprint =
      this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || Math.hypot(this.stickX, this.stickY) > 0.88
    input.jump = this.jump
    input.reload = this.reload
    input.duck = this.duck || this.keys.has('KeyC')
    input.aim = this.aim || this.clicks.has(2) || this.keys.has('KeyZ')
    input.melee =
      this.melee || this.keys.has('KeyV') || this.keys.has('KeyE') || this.clicks.has(1) || this.clicks.has(6)
    input.fire = this.single || this.clicks.has(0) || this.clicks.has(5) || this.keys.has('KeyX')
    this.melee = this.jump = this.reload = this.single = false
    this.look(
      (pressed('ArrowRight') - pressed('ArrowLeft')) * dt * 990,
      (pressed('ArrowDown') - pressed('ArrowUp')) * dt * 640,
    )
    return input
  }
}
