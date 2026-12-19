import test from 'node:test'
import assert from 'node:assert/strict'
import { Jukebox, atJukebox } from '../src/jukebox.ts'
import { Game } from '../src/sim.ts'
import { jukebox } from '../src/block.ts'

function rig() {
  const media = {
    src: '',
    dataset: { track: './audio/stratospheric-dogfight.mp3' },
    paused: true,
    readyState: 4,
    currentTime: 0,
    duration: 181.7,
    ended: false,
    getAttribute(key) {
      return this[key]
    },
    play() {
      this.paused = false
      return Promise.resolve()
    },
    pause() {
      this.paused = true
    },
  }
  const sound = { volume: 0.65, muted: false, start() {} }
  const player = new Jukebox(media, sound)
  return { media, sound, player }
}
test('Night Owl field arrival faces the machine, and the diner wall blocks use from Auto', () => {
  const g = new Game(true)
  g.relocate(1)
  assert.ok(atJukebox(g.p))
  for (const pos of [
    { yaw: 0 },
    { x: jukebox.x + 2.8 },
    { y: 4.06 },
    { z: 10.4, yaw: 0 },
    { climb: {} },
    { pitch: 1.12 },
  ])
    assert.equal(atJukebox({ ...g.p, ...pos }), false)
  g.relocate(4)
  assert.equal(atJukebox(g.p), false)
})
test('player approaches the cabinet on foot in survival and can turn to fight', () => {
  const g = new Game()
  Object.assign(g.p, { x: jukebox.x, z: 6.37, yaw: Math.PI })
  assert.equal(atJukebox(g.p), true)
  g.p.yaw = 0
  assert.equal(atJukebox(g.p), false)
})
test('no preload or autoplay, and map travel pauses and resumes at the same playhead', () => {
  const { player, media } = rig()
  player.setActive(true)
  assert.equal(media.src, '')
  assert.equal(media.paused, true)
  player.toggle()
  assert.equal(media.src, media.dataset.track)
  assert.ok(player.playing)
  media.currentTime = 42
  player.setActive(false)
  assert.equal(media.paused, true)
  player.setActive(true)
  assert.equal(player.time, 42)
  assert.equal(player.action, 'Stop jukebox')
  player.toggle()
  assert.equal(media.paused, true)
  assert.equal(media.currentTime, 0)
  player.setActive(false)
  player.setActive(true)
  assert.equal(media.paused, true)
})
test('natural end and reset return the record to the start', () => {
  const { player, media } = rig()
  player.setActive(true)
  player.toggle()
  media.currentTime = media.duration
  media.ended = true
  media.onended()
  assert.equal(player.action, 'Play jukebox')
  assert.equal(media.currentTime, 0)
  player.toggle()
  player.stop()
  assert.equal(player.engaged, false)
})
test('mute and independent volume apply even if the Web Audio mixer is unavailable', () => {
  const { player, media, sound } = rig()
  player.setActive(true)
  player.toggle()
  player.mix(0.5)
  assert.equal(media.volume, 0.5 * sound.volume * 0.42)
  sound.muted = true
  player.mix(0.5)
  assert.equal(media.muted, true)
  assert.equal(player.playing, true)
  sound.muted = false
  player.mix(0)
  assert.equal(player.muted, true)
})
test('a rejected play is retryable and a late cancellation cannot interrupt the next attempt', async () => {
  const { player, media } = rig()
  player.setActive(true)
  const play = media.play
  media.play = () => Promise.reject(new Error('interrupted'))
  player.toggle()
  await Promise.resolve()
  assert.equal(player.action, 'Retry jukebox')
  player.toggle()
  player.toggle()
  media.play = play
  player.toggle()
  await Promise.resolve()
  assert.equal(player.playing, true)
  assert.equal(player.failed, false)
})
test('one mixer and one audio source are reused, and the meter follows the track', () => {
  const { player, media, sound } = rig()
  let sources = 0,
    level = 0,
    value = 0
  const node = {
    connect(n) {
      return n
    },
  }
  sound.master = node
  sound.ctx = {
    currentTime: 0,
    createGain() {
      return {
        ...node,
        gain: {
          setTargetAtTime(x) {
            value = x
          },
        },
      }
    },
    createAnalyser() {
      return {
        ...node,
        getByteFrequencyData(array) {
          array.fill(level)
        },
      }
    },
    createMediaElementSource(m) {
      assert.equal(m, media)
      sources++
      return node
    },
  }
  player.setActive(true)
  player.toggle()
  assert.equal(player.pulse(), 0)
  level = 223
  assert.ok(player.pulse() > 0.5)
  player.mix(0.4)
  assert.equal(value, 0.4 * 0.42)
  player.toggle()
  player.toggle()
  assert.equal(sources, 1)
})
