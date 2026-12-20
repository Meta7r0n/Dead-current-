import { inPlant } from './lower.ts'
import type { Effect, Game } from './sim.ts'
// Effects and ambience are synthesized in Web Audio. Browsers require a gesture before playback.
export class Sound {
  ctx?: AudioContext
  master?: GainNode
  bed?: GainNode
  drops?: GainNode
  buffer?: AudioBuffer
  private plantVoices: { gain: GainNode; pan: StereoPannerNode }[] = []
  private plantTick = -1
  muted = false
  volume = 0.65
  start() {
    if (this.ctx) {
      if (this.ctx.state !== 'running' && this.ctx.state !== 'closed') void this.ctx.resume().catch(() => {})
      return
    }
    try {
      const c = (this.ctx = new AudioContext())
      const compressor = c.createDynamicsCompressor()
      compressor.threshold.value = -12
      compressor.ratio.value = 5
      this.master = c.createGain()
      this.master.gain.value = 0
      this.master.connect(compressor).connect(c.destination)
      this.bed = c.createGain()
      this.bed.gain.value = 0
      this.bed.connect(this.master)
      const buf = (this.buffer = c.createBuffer(1, c.sampleRate * 3, c.sampleRate)),
        samples = buf.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
      for (const hz of [49, 49.26, 73.42, 98.12, 146.83]) {
        const o = c.createOscillator(),
          gain = c.createGain()
        o.frequency.value = hz
        gain.gain.value = hz > 90 ? 0.013 : 0.036
        o.connect(gain).connect(this.bed)
        o.start()
      }
      for (const hz of [310, 2800]) {
        const n = c.createBufferSource(),
          f = c.createBiquadFilter(),
          g = c.createGain()
        n.buffer = buf
        n.loop = true
        f.type = 'bandpass'
        f.frequency.value = hz
        f.Q.value = 0.43
        g.gain.value = hz > 1000 ? 0.048 : 0.11
        if (hz > 1000) this.drops = g
        n.connect(f).connect(g).connect(this.bed)
        n.start()
      }
    } catch {
      this.ctx = undefined
    }
  }
  levels(play: boolean, rain: boolean, inside = false) {
    if (!this.ctx || !this.master || !this.bed || !this.drops) return
    const t = this.ctx.currentTime
    this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, t, 0.03)
    this.bed.gain.setTargetAtTime(play ? 1 : 0, t, 0.13)
    this.drops.gain.setTargetAtTime(rain ? (inside ? 0.011 : 0.048) : 0, t, 0.17)
  }
  // One looping source per sound. The common ambience bus handles pause,
  // mute and master volume. Do not allocate voices until the plant is visited.
  machinery(game: Game) {
    const c = this.ctx,
      bed = this.bed,
      p = game.p,
      t = game.time
    if (!c || !bed || !this.buffer) return
    if (!inPlant(p)) {
      if (this.plantTick >= 0) {
        for (const v of this.plantVoices) v.gain.gain.setTargetAtTime(0, c.currentTime, 0.16)
        this.plantTick = -1
      }
      return
    }
    if (this.plantTick <= t && t - this.plantTick < 0.044) return
    this.plantTick = t
    if (!this.plantVoices.length) {
      for (const hz of [89, 179, 234, 3150, 945]) {
        const gain = c.createGain(),
          pan = c.createStereoPanner()
        gain.gain.value = 0
        gain.connect(pan).connect(bed)
        if (hz < 200) {
          const motor = c.createOscillator()
          motor.type = hz < 100 ? 'triangle' : 'sine'
          motor.frequency.value = hz
          motor.connect(gain)
          motor.start()
        } else {
          const hiss = c.createBufferSource(),
            filter = c.createBiquadFilter()
          hiss.buffer = this.buffer
          hiss.loop = true
          filter.type = 'bandpass'
          filter.frequency.value = hz
          filter.Q.value = 0.74
          hiss.connect(filter).connect(gain)
          hiss.start(0, hz % 2)
        }
        this.plantVoices.push({ gain, pan })
      }
    }
    const mix = (i: number, x: number, z: number, strength: number) => {
      const dx = x - p.x,
        dz = z - p.z,
        d = Math.hypot(dx, dz),
        v = this.plantVoices[i]
      v.pan.pan.setTargetAtTime(
        (0.86 * (dx * Math.cos(p.yaw) + dz * Math.sin(p.yaw))) / (d + 0.18),
        c.currentTime,
        0.08,
      )
      v.gain.gain.setTargetAtTime(strength / (1 + 0.115 * d * d), c.currentTime, 0.075)
    }
    const beat = Math.sin(t * 9.62)
    mix(0, -16.98, 4.1, 0.122 + 0.021 * beat)
    mix(1, -16.98, 4.1, 0.041 - 0.013 * beat)
    mix(2, -20.78, 0.64, 0.43 + 0.069 * beat)
    const vent = t % 7.6
    mix(3, -22.1, 3.31, 0.026 + (vent < 1.16 ? 0.27 * Math.sin(vent * 2.7) * Math.exp(-vent * 1.8) : 0))
    mix(4, Math.max(-13.8, Math.min(-6, p.x)), 2.25, 0.172 + 0.033 * Math.sin(t * 3.7))
  }
  note(
    a: number,
    b: number,
    dur: number,
    vol: number,
    type: OscillatorType | 'noise' = 'sine',
    when = 0,
    pan = 0,
  ) {
    const c = this.ctx
    if (!c || !this.master || this.muted) return
    const t = c.currentTime + when,
      g = c.createGain(),
      p = c.createStereoPanner()
    p.pan.value = Math.max(-1, Math.min(1, pan))
    g.connect(p).connect(this.master)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    if (type === 'noise') {
      const o = c.createBufferSource(),
        f = c.createBiquadFilter()
      o.buffer = this.buffer!
      f.type = 'bandpass'
      f.frequency.setValueAtTime(a, t)
      f.frequency.exponentialRampToValueAtTime(b, t + dur)
      o.connect(f).connect(g)
      o.start(t, Math.random())
      o.stop(t + dur + 0.01)
    } else {
      const o = c.createOscillator()
      o.type = type
      o.frequency.setValueAtTime(a, t)
      o.frequency.exponentialRampToValueAtTime(b, t + dur)
      o.connect(g)
      o.start(t)
      o.stop(t + dur + 0.01)
    }
  }
  click() {
    this.note(810, 490, 0.068, 0.064, 'triangle')
  }
  play(e: Effect, g: Game) {
    const p = g.p,
      dx = e.x - p.x,
      dz = e.z - p.z,
      d = Math.hypot(dx, dz)
    const pan = (dx * Math.cos(p.yaw) + dz * Math.sin(p.yaw)) / (d + 0.01)
    switch (e.kind) {
      case 'swing':
        this.note(350, 1840, 0.2, 0.21, 'noise', 0.018, -0.19)
        this.note(620, 145, 0.17, 0.24, 'noise', 0.064, 0.15)
        break
      case 'strike':
      case 'finish':
        this.note(158, 37, 0.21, 0.57, 'sine', 0, pan)
        this.note(1500, 185, 0.145, 0.59, 'noise', 0, pan)
        this.note(454, 122, 0.122, 0.25, 'triangle', 0.014, pan)
        if (e.kind === 'finish') this.note(240, 44, 0.37, 0.17, 'triangle', 0.024, pan)
        break
      case 'rung':
        this.note(317, 173, 0.119, 0.14, 'triangle')
        this.note(1385, 511, 0.081, 0.115, 'noise')
        break
      case 'key':
        for (let i = 0; i < 3; i++)
          this.note(520 * 2 ** (i / 3), 530 * 2 ** (i / 3), 0.26, 0.136, 'sine', i * 0.075)
        break
      case 'motor':
        this.note(110, 46, 0.59, 0.28, 'triangle')
        this.note(840, 145, 0.55, 0.21, 'noise')
        this.note(46, 72, 2.12, 0.29, 'triangle', 0.53)
        this.note(190, 92, 2.18, 0.12, 'noise', 0.52)
        this.note(95, 43, 0.31, 0.24, 'sine', 2.61)
        break
      case 'unlock':
        this.note(147, 61, 0.3, 0.32, 'triangle')
        this.note(360, 2110, 0.5, 0.235, 'noise')
        this.note(650, 1200, 0.23, 0.145, 'sine', 0.32)
        break
      case 'climb':
        this.note(840, 212, 0.21, 0.18, 'noise', 0, -0.24)
        this.note(590, 78, 0.21, 0.24, 'noise', 0.087, 0.31)
        break
      case 'scramble':
        this.note(119, 71, 0.47, 0.13, 'sawtooth', 0, pan)
        this.note(360, 114, 0.38, 0.2, 'noise', 0.06, pan)
        break
      case 'land':
        this.note(137, 42, 0.19, 0.21)
        this.note(993, 198, 0.15, 0.23, 'noise')
        if (g.standing()?.host.kind === 'car' || g.standing()?.host.kind === 'truck')
          this.note(214, 129, 0.31, 0.09, 'triangle')
        break
      case 'shot':
        this.note(182, 37, 0.25, 0.4)
        this.note(2160, 140, 0.21, 0.54, 'noise')
        this.note(1180, 112, 0.144, 0.13, 'triangle')
        this.note(610, 62, 0.46, 0.12, 'noise', 0.077, -0.42)
        break
      case 'hit':
      case 'kill':
        this.note(520, 66, 0.18, 0.45, 'noise', 0.02, pan)
        this.note(1720, 1040, 0.1, 0.075, 'triangle', 0.021)
        if (e.kind === 'kill') this.note(360, 56, 0.41, 0.19, 'triangle', 0.02)
        break
      case 'hurt':
        this.note(220, 35, 0.54, 0.41, 'triangle')
        this.note(1320, 120, 0.42, 0.49, 'noise', 0, pan)
        break
      case 'growl': {
        const v = 0.29 / (1 + d * 0.055)
        this.note(253, 56, 0.85, v * 2.6, 'noise', 0, pan)
        this.note(91 + Math.random() * 46, 44, 0.74, v * 0.41, 'sawtooth', 0.02, pan)
        this.note(288, 59, 0.61, v * 0.67, 'triangle', 0.07, pan)
        break
      }
      case 'step':
        this.note(150, 44, 0.16, 0.14)
        this.note(1270, 108, 0.22, 0.23, 'noise')
        break
      case 'wave':
        this.note(147, 130, 1.05, 0.107, 'sawtooth')
        this.note(138, 122, 1.06, 0.13, 'triangle', 0.018)
        break
      case 'reload':
        this.note(1980, 170, 0.27, 0.25, 'noise')
        this.note(134, 834, 1.3, 0.091, 'triangle')
        break
      case 'ready':
        this.note(2080, 620, 0.14, 0.29, 'noise')
        this.note(960, 975, 0.21, 0.084)
        break
      case 'clear':
        for (const [i, f] of [196, 293.66, 392, 466.16].entries())
          this.note(f, f, 1.1, 0.13, 'triangle', i * 0.13)
        break
    }
  }
}
