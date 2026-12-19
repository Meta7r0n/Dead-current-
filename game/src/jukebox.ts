import { jukebox } from './block.ts'
import type { Sound } from './sound.ts'

type Listener = { x: number; y: number; z: number; yaw: number; pitch: number; climb?: unknown }
export function atJukebox(p: Listener) {
  const dx = jukebox.x - p.x,
    dz = jukebox.z - jukebox.d / 2 - p.z
  // A short cone in front of the cabinet. Never reach in from the shop or upstairs.
  return (
    !p.climb &&
    p.y >= 0 &&
    p.y < 0.75 &&
    dz > 0 &&
    Math.hypot(dx, dz) <= 2.36 &&
    Math.sin(p.yaw) * dx - Math.cos(p.yaw) * (dz + 0.22) > 0.67 * Math.hypot(dx, dz + 0.22) &&
    p.pitch < 0.69 &&
    p.pitch > -1.33
  )
}

export class Jukebox {
  private media: HTMLAudioElement
  private sound: Sound
  private mixer?: GainNode
  private analyser?: AnalyserNode
  private bins = new Uint8Array(128)
  private serial = 0
  private requested = false
  private active = false
  private volume = 0.6
  private level = 0
  failed = false
  constructor(media: HTMLAudioElement, sound: Sound) {
    this.media = media
    this.sound = sound
    media.onended = () => {
      if (media.ended) this.stop()
    }
    media.onerror = () => {
      if (this.requested && media.error) this.fault()
    }
  }
  get engaged() {
    return this.requested
  }
  get playing() {
    return this.active && this.requested && !this.media.paused && this.media.readyState >= 2
  }
  get time() {
    return this.requested ? this.media.currentTime : 0
  }
  get duration() {
    return this.media.duration || 0
  }
  get muted() {
    return this.volume === 0 || this.sound.muted || !this.sound.volume
  }
  get action() {
    if (this.failed) return 'Retry jukebox'
    if (!this.engaged) return 'Play jukebox'
    return this.playing ? 'Stop jukebox' : 'Cancel loading'
  }
  // Stream into the same master compressor as the effects. Never decode three
  // minutes of PCM into memory or create a new media source on each replay.
  private connect() {
    const c = this.sound.ctx
    if (!c || !this.sound.master || this.mixer) return
    try {
      const gain = c.createGain(),
        analyser = c.createAnalyser()
      analyser.fftSize = 256
      analyser.minDecibels = -68
      analyser.maxDecibels = -8
      analyser.smoothingTimeConstant = 0.42
      const stream = c.createMediaElementSource(this.media)
      stream.connect(analyser).connect(gain).connect(this.sound.master)
      this.analyser = analyser
      this.mixer = gain
    } catch {
      /* Media can still play directly if Web Audio is unavailable. */
    }
  }
  mix(volume: number) {
    this.volume = volume
    if (this.mixer && this.sound.ctx) {
      this.mixer.gain.setTargetAtTime(0.42 * volume, this.sound.ctx.currentTime, 0.025)
    } else {
      this.media.muted = this.muted
      this.media.volume = volume * this.sound.volume * 0.42
    }
  }
  toggle() {
    if (this.requested) {
      this.stop()
      return
    }
    this.failed = false
    this.requested = true
    this.start()
  }
  setActive(value: boolean) {
    if (value === this.active) return
    this.active = value
    if (!this.requested) return
    if (value) this.start()
    else {
      this.serial++
      this.media.pause()
    }
  }
  private start() {
    if (!this.active) return
    const id = ++this.serial
    const m = this.media
    this.sound.start()
    if (!m.getAttribute('src') || m.error) m.src = m.dataset.track!
    this.connect()
    if (this.mixer) {
      m.muted = false
      m.volume = 1
      this.mixer.gain.value = 0.42 * this.volume
    }
    this.mix(this.volume)
    try {
      void m.play().catch(() => {
        if (id === this.serial) this.fault()
      })
    } catch {
      this.fault()
    }
  }
  private fault() {
    this.stop()
    this.failed = true
  }
  stop() {
    this.serial++
    this.requested = false
    this.failed = false
    this.media.pause()
    if (this.media.currentTime) this.media.currentTime = 0
    this.level = 0
  }
  pulse() {
    if (!this.playing || !this.analyser) return 0
    this.analyser.getByteFrequencyData(this.bins)
    const bass = (this.bins[0] + this.bins[1] + this.bins[2]) / 765
    const target = Math.max(0, Math.min(1, (bass - 0.41) * 2.6))
    this.level += (target - this.level) * (target > this.level ? 0.82 : 0.32)
    return this.level
  }
}
