import { lockedTheater } from './rialto.ts'
import { below, lockedDoor } from './lower.ts'
import { atJukebox, Jukebox } from './jukebox.ts'
import { routeName, roomAt, DECK } from './upper.ts'
import { boot, phase, compact, lowBoot, touchDevice } from './startup.ts'
import { areaAt, places, ground } from './block.ts'
import { drawPlan, planLevel, planTitles } from './plan.ts'
import { logo } from './logo.ts'
import { Game, STEP, RECHARGE, GOAL, clamp } from './sim.ts'
import { Horde, Projector } from './figures.ts'
import { Scene } from './scene.ts'
import { Sound } from './sound.ts'
import { Input } from './input.ts'
import { Tracer } from './tracer.ts'

const el = (id: string) => document.getElementById(id)!
const $ = <E extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<E>(selector)!
const str = (id: string, text: string) => {
  if (el(id).textContent !== text) el(id).textContent = text
}
const pad = (n: number) => String(n).padStart(2, '0')
const icon = (id: string, symbol: string, name: string) => {
  el(id).title = name
  el(id).setAttribute('aria-label', name)
  $('#' + id + ' use').setAttribute('href', '#' + symbol)
}
const canvas = $<HTMLCanvasElement>('#view')
async function launch() {
  const sound = new Sound()
  const music = new Jukebox($<HTMLAudioElement>('#song'), sound)
  await phase('Starting the 3D view', 14)
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()
    const openDialog = document.querySelector<HTMLDialogElement>('dialog[open]')
    if (openDialog) openDialog.close()
    document.exitPointerLock?.()
    music?.stop()
    boot.fail(
      'Graphics interrupted',
      'The browser stopped the 3D view. Restart with low graphics to reduce memory use.',
    )
  })
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: !compact,
    powerPreference: compact ? 'default' : 'high-performance',
  })
  if (!gl) {
    boot.fail(
      'WebGL 2 unavailable',
      'This view can’t start 3D graphics. Open the private link directly in Safari or try a desktop browser with hardware acceleration.',
    )
    return
  }
  logo($<HTMLCanvasElement>('#title'), compact)
  const scene = new Scene(canvas, gl, compact)
  await scene.prepare()
  await phase('Preparing the infected', 78)
  const horde = new Horde(scene.world, scene.material),
    gun = new Projector(scene.material)
  const tracer = new Tracer(scene.world)
  const demo = new Game(true)
  for (const [x, z] of [
    [0.08, 11.05],
    [-1.83, 3],
    [1, -2],
    [-4.5, -4],
    [2.4, -9],
  ]) {
    const m = demo.add(x, z)
    m.yaw = Math.atan2(-0.7 - x, 14.6 - z)
    m.walk = 2 * m.id
  }
  let game = new Game(),
    screen: 'home' | 'play' | 'paused' | 'end' = 'home'
  const active = () => screen === 'play'
  let previous = 0,
    accum = 0,
    menuTime = 0,
    renderedAt = 0,
    frameStart = 0,
    frames = 0,
    dirty = true
  const dialog = $<HTMLDialogElement>('#dialog')
  const plan = $<HTMLDialogElement>('#blockMap')
  let zone = -1
  function inside() {
    return below(game.p) || ![0, 3, 7].includes(areaAt(game.p))
  }
  const defaults = {
    quality: compact ? 0 : 1,
    sens: 100,
    vol: 65,
    music: 62,
    rain: true,
    bob: true,
    meter: false,
    muted: false,
  }
  const prefs = { ...defaults }
  const storeKey = touchDevice ? 'DeadCurrent:touch:1' : 'DeadCurrent:settings:1'
  try {
    Object.assign(prefs, JSON.parse(localStorage.getItem(storeKey) || '{}'))
  } catch {}
  if (lowBoot) {
    prefs.quality = 0
    prefs.rain = false
  }
  const input = new Input(canvas, {
    active,
    game: () => game,
    pause: () => pause(),
    summon: () => summon(),
    sens: () => prefs.sens / 100,
  })
  function sync() {
    prefs.quality = Number.isFinite(prefs.quality) ? clamp(Math.round(prefs.quality), 0, 2) : defaults.quality
    if (scene.quality !== prefs.quality) {
      scene.quality = prefs.quality
      scene.resize()
    }
    sound.muted = prefs.muted
    sound.volume = prefs.vol / 100
    music.mix(prefs.music / 100)
    sound.levels(active(), prefs.rain, inside())
    const muted = prefs.vol === 0 || prefs.muted
    icon('mute', muted ? 'muted' : 'speaker', muted ? 'Enable sound' : 'Mute sound')
    for (const key of ['quality', 'sens', 'vol', 'music'] as const)
      $<HTMLInputElement>('#' + key).value = String(prefs[key])
    for (const key of ['rain', 'bob', 'meter'] as const) $<HTMLInputElement>('#' + key).checked = prefs[key]
    el('fps').hidden = !prefs.meter
    try {
      localStorage.setItem(storeKey, JSON.stringify(prefs))
    } catch {}
    dirty = true
  }
  for (const key of ['quality', 'sens', 'vol', 'music'] as const) {
    const node = $<HTMLInputElement>('#' + key)
    node.oninput = () => {
      prefs[key] = Number(node.value)
      if (key === 'vol') prefs.muted = false
      sync()
    }
    if (key === 'vol')
      node.onchange = () => {
        sound.start()
        sync()
        sound.click()
      }
  }
  for (const key of ['rain', 'bob', 'meter'] as const) {
    const node = $<HTMLInputElement>('#' + key)
    node.onchange = () => {
      prefs[key] = node.checked
      sync()
    }
  }
  el('defaults').onclick = () => {
    Object.assign(prefs, defaults)
    sync()
  }
  el('mute').onclick = () => {
    sound.start()
    if (!prefs.vol) {
      prefs.vol = 65
      prefs.muted = false
    } else prefs.muted = !prefs.muted
    sync()
    sound.click()
  }
  el('fullscreen').hidden = !document.fullscreenEnabled
  el('fullscreen').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      el('fullscreen').hidden = true
    }
  }
  document.addEventListener('fullscreenchange', () => {
    const full = !!document.fullscreenElement
    icon('fullscreen', full ? 'shrink' : 'expand', full ? 'Exit full screen' : 'Full screen')
  })
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-panel]')) {
    button.onclick = () => {
      el('options').hidden = button.dataset.panel !== 'options'
      el('controls').hidden = button.dataset.panel !== 'controls'
      dialog.showModal()
      dialog.scrollTop = 0
    }
  }
  dialog.onclick = (e) => {
    if (e.target === dialog) {
      const rect = dialog.getBoundingClientRect()
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
        dialog.close()
    }
  }
  el('closeDialog').onclick = () => dialog.close()
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('button') && !active()) {
      sound.start()
      sound.levels(false, prefs.rain)
      sound.click()
    }
  })
  function display() {
    const home = screen === 'home',
      playing = active()
    el('home').hidden = !home
    el('intermission').hidden = home || playing
    el('overlay').hidden = playing
    el('hud').hidden = !playing
    el('pauseBtn').hidden = !playing
    el('mapBtn').hidden = !playing
    el('summon').hidden = game.mode !== 'field'
    el('damage').style.opacity = '0'
    if (!playing) input.release()
    if (!playing && !home) {
      const field = game.mode === 'field',
        won = game.state === 'won',
        lost = game.state === 'lost'
      str('runName', field ? 'Field Test' : 'The Blackout')
      str('endTitle', won ? 'Survived' : lost ? 'Overrun' : 'Paused')
      str(
        'results',
        (field ? '' : 'Wave ' + pad(game.wave) + '  /  ') +
          game.kills +
          ' down  /  ' +
          Math.floor(game.time / 60) +
          ':' +
          pad(Math.floor(game.time % 60)),
      )
      $('#continue span').textContent = won ? 'Go endless' : lost ? 'Try again' : 'Resume'
      el('again').hidden = lost
      $('#again span').textContent = field ? 'Reset test' : 'Restart run'
    }
    if (home || screen === 'end') music.stop()
    music.setActive(playing)
    sound.levels(playing, prefs.rain, inside())
    previous = performance.now()
    accum = 0
    dirty = true
    ;(document.activeElement as HTMLElement)?.blur()
  }
  function begin(field = false) {
    music.stop()
    game = new Game(field)
    tracer.ttl = 0
    resume()
  }
  function resume() {
    screen = 'play'
    sound.start()
    display()
    sound.click()
    input.capture()
  }
  function pause() {
    if (!active()) return
    screen = 'paused'
    display()
  }
  function summon() {
    if (active() && game.mode === 'field') game.summon()
  }
  let fromPlay = false
  function closeMap() {
    if (!plan.open) return
    plan.close()
    if (fromPlay && screen === 'paused' && !document.hidden) resume()
  }
  function openMap() {
    if (dialog.open || plan.open || !el('boot').hidden) return
    fromPlay = active()
    if (fromPlay) pause()
    const current = screen === 'home' ? 0 : below(game.p) ? (game.p.x < 10 ? -1 : 6) : areaAt(game.p)
    const field = game.mode === 'field' && screen === 'paused'
    const travel = field
      ? (i: number) => {
          if (!game.relocate(i)) return
          fromPlay = true
          tracer.ttl = 0
          closeMap()
        }
      : undefined
    const canvas = $<HTMLCanvasElement>('#floorPlan')
    const player = screen === 'home' ? places[0] : game.p
    const task = screen === 'home' ? 'search' : game.task
    const floorButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('#floors button'))
    function showLevel(level: number) {
      for (const [i, button] of floorButtons.entries())
        button.setAttribute('aria-pressed', String(level === i))
      canvas.setAttribute('aria-label', planTitles[level])
      drawPlan(
        canvas,
        player,
        current,
        travel,
        task,
        screen !== 'home' && game.freight.linked,
        screen !== 'home' && game.freight.sewerOpen,
        level,
      )
      el('routeCaption').hidden = task === 'search' || level !== 1
      canvas.style.cursor = travel && level <= 1 ? 'pointer' : 'default'
    }
    floorButtons.forEach((button, i) => {
      button.onclick = () => showLevel(i)
    })
    showLevel(planLevel(player))
    $('#routeCaption b').textContent = task === 'open' ? 'Truck 04 open' : 'Truck 04 · rear'
    const menu = el('destinations')
    menu.replaceChildren()
    places.forEach(({ name, color }, i) => {
      const row = document.createElement(field ? 'button' : 'div'),
        id = document.createElement('b')
      id.textContent = String(i + 1)
      id.style.backgroundColor = color
      row.classList.toggle('here', i === current)
      row.append(id, document.createTextNode(name))
      if (travel) {
        row.setAttribute('aria-label', 'Travel to ' + name)
        row.onclick = () => travel(i)
      }
      menu.append(row)
    })
    str('where', screen === 'home' ? 'Start on Mercer Street' : (routeName(game.p) ?? places[current].name))
    el('drills').hidden = !field
    el('sewerTest').onclick = () => {
      if (!field || !game.relocate(4)) return
      Object.assign(game.p, { x: -20.12, z: 10.97, y: -4.6, yaw: 0, pitch: 0.12 })
      fromPlay = true
      tracer.ttl = 0
      closeMap()
    }
    el('cellarTest').onclick = () => {
      if (!field || !game.relocate(3)) return
      Object.assign(game.p, { x: -24.55, z: -16, yaw: Math.PI / 2, pitch: -0.315 })
      fromPlay = true
      tracer.ttl = 0
      closeMap()
    }
    el('liftTest').onclick = () => {
      if (!field || !game.relocate(4)) return
      Object.assign(game.p, { x: -23.45, z: 16, yaw: -Math.PI / 2, pitch: 0.09 })
      fromPlay = true
      tracer.ttl = 0
      closeMap()
    }
    el('truckTest').hidden = task !== 'carrying'
    el('truckTest').onclick = () => {
      if (!field || !game.truckTest()) return
      fromPlay = true
      tracer.ttl = 0
      closeMap()
    }
    el('mapHelp').hidden = field
    el('practice').onclick = () => {
      if (!field || !game.practice()) return
      fromPlay = true
      tracer.ttl = 0
      closeMap()
    }
    str(
      'mapHelp',
      field
        ? 'Choose a location to travel and reset targets.'
        : screen === 'home'
          ? 'Use Field Test to jump between locations.'
          : 'The orange arrow shows your position and heading.',
    )
    $('#mapReturn span').textContent = fromPlay ? 'Resume' : 'Back'
    plan.showModal()
    plan.scrollTop = 0
  }
  el('mapReturn').onclick = closeMap
  plan.oncancel = (e) => {
    e.preventDefault()
    closeMap()
  }
  el('mapBtn').onclick = el('mapLink').onclick = openMap
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyM' || e.repeat || e.metaKey || e.altKey || e.ctrlKey) return
    e.preventDefault()
    if (plan.open) closeMap()
    else openMap()
  })
  el('pauseBtn').onclick = pause
  el('start').onclick = () => begin()
  el('field').onclick = () => begin(true)
  el('summon').onclick = summon
  const gateButton = el('freight')
  function operate() {
    if (!active() || !game.useFreight()) return
    gateButton.blur()
    gateButton.hidden = true
  }
  gateButton.onclick = operate
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyG' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) operate()
  })
  const playButton = el('jukebox')
  function useRecord() {
    if (!active() || !atJukebox(game.p)) return
    sound.click()
    music.toggle()
    playButton.blur()
  }
  playButton.onclick = useRecord
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyJ' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) useRecord()
  })
  el('again').onclick = () => begin(game.mode === 'field')
  el('continue').onclick = () => {
    if (game.state === 'lost') return begin()
    if (game.state === 'won') {
      game.endless = true
      game.nextWave()
    }
    resume()
  }
  el('mainMenu').onclick = () => {
    screen = 'home'
    tracer.ttl = 0
    display()
  }
  const dirs = $<HTMLCanvasElement>('#direction').getContext('2d')!
  let lastClimb = ''
  function hud() {
    const g = game,
      p = g.p,
      field = g.mode === 'field'
    str('wave', field ? 'Field test' : 'Wave ' + pad(g.wave))
    str('left', g.remaining + ' infected')
    const district = below(p) ? 6 : areaAt(p)
    if (district !== zone) {
      zone = district

      sound.levels(true, prefs.rain, inside())
    }
    str('area', routeName(p) ?? places[zone].name)
    str('capacity', '/ ' + g.capacity)
    el('job').hidden = g.task === 'search'
    const jobText = g.task === 'carrying' ? 'Key · Truck 04 rear' : 'Truck 04 open'
    if ($('#job span').textContent !== jobText) $('#job span').textContent = jobText
    el('job').classList.toggle('done', g.task === 'open')
    const step = g.climbTarget(),
      support = g.standing()
    const cue = el('actionCue')
    let label = ''
    const action = input.touch ? 'Tap' : 'Space'
    if (p.climb?.ride) label = p.climb.ride.up ? 'Going up' : 'Going down'
    else if (p.climb) label = 'Climbing'
    else if (step?.ride)
      label = (input.touch ? 'Ladder' : action + ' / Ladder') + (step.ride.up ? ' up' : ' down')
    else if (step) label = (input.touch ? '↑' : 'Space') + '  /  Climb ' + step.surface.label
    else if (lockedTheater(p)) label = 'Auditorium locked'
    else if (g.freight.hint(p)) label = g.freight.hint(p)
    else if (g.notice > 0) label = g.objective
    else if (g.atTruck && g.task === 'search') label = 'Locked · Dispatch key required'
    else if (g.task === 'search' && p.y >= DECK && roomAt(p)?.side === -1) label = 'Collect the key'
    else if (field && support && !routeName(p)) label = support.label
    cue.hidden = !label || !!p.reload || !!p.swing
    if (label && $('#actionCue span').textContent !== label) $('#actionCue span').textContent = label
    const next = step?.ride ? (step.ride.up ? 'Ladder up' : 'Ladder down') : step ? 'Climb' : 'Jump'
    if (lastClimb !== next) {
      lastClimb = next
      icon('jumpBtn', step?.ride ? 'ladder' : step ? 'climb' : 'jump', next)
      el('jumpBtn').classList.toggle('available', !!step)
      el('jumpBtn').classList.toggle('down', step?.ride?.up === false)
    }
    const cueIcon =
      lockedTheater(p) || lockedDoor(p) || g.freight.hint(p)
        ? 'serviceKey'
        : step?.ride || p.climb?.ride
          ? 'ladder'
          : step || p.climb || (!g.notice && !g.atTruck && !roomAt(p))
            ? 'climb'
            : 'serviceKey'
    const badge = $('#actionCue use')
    if (badge.getAttribute('href') !== '#' + cueIcon) badge.setAttribute('href', '#' + cueIcon)
    el('meleeBtn').classList.toggle('striking', p.swing > 0.15)
    el('meleeBtn').classList.toggle('contact', p.impact > 0)
    str('hp', String(p.hp))
    str('charge', pad(p.charge))
    $('#health div').style.width = p.hp + '%'
    $('#health div').style.background = p.hp <= 40 ? 'var(--ember)' : 'var(--paper)'
    el('charge').style.color = p.charge < 6 ? 'var(--ember)' : 'var(--paper)'
    el('damage').style.opacity = String(Math.max(p.hurt * 1.74, p.hp <= 20 ? 0.28 : 0))
    el('reticle').style.opacity = String(1 - p.aim)
    el('reticle').style.transform = 'translate(-50%,-50%) scale(' + (1 + p.kick * 0.6 + 0.17 * p.moving) + ')'
    el('hitmark').style.opacity = String(p.hit * 9)
    el('hitmark').style.color = p.impact > 0 ? '#ffbd75' : p.critical ? '#ff7034' : 'white'
    el('loadingCell').hidden = p.reload === 0 || !!p.swing || !!p.climb
    $('#loadingCell i').style.width = (1 - p.reload / RECHARGE) * 100 + '%'
    str(
      'callout',
      g.delay > 0
        ? (g.wave === 1 ? 'Survive ' + GOAL + ' waves' : 'Wave ' + pad(g.wave - 1) + ' clear') +
            '  ·  ' +
            Math.ceil(g.delay)
        : '',
    )
    let hint = ''
    if (g.time < 7) {
      if (input.touch)
        hint = g.time > 3.65 ? '↑  Jump or climb  /  Fist  Melee' : 'Left stick to move  /  Drag to look'
      else if (input.locked)
        hint = field
          ? 'F  Spawn   /   V  Melee   /   M  Map'
          : 'WASD  Move   /   Click  Fire   /   V  Melee   /   M  Map'
      else hint = 'Drag to look  /  X  Fire  /  V  Melee  /  P  Pause'
    }
    const use = g.freight.action(p)
    gateButton.hidden = !use
    if (use === 'Unlock sewer') cue.hidden = true
    if (use) {
      const sym = use.startsWith('Climb') ? '#ladder' : use === 'Unlock sewer' ? '#lockGate' : '#liftGate'
      const icon = gateButton.querySelector('use')!
      if (icon.getAttribute('href') !== sym) icon.setAttribute('href', sym)
      str('freightAction', use)
      str(
        'freightLabel',
        use === 'Unlock sewer'
          ? 'Pump room  ·  Both doors'
          : use === 'Climb up'
            ? 'Mercer Street'
            : use === 'Climb down'
              ? 'Sewer  ·  Pump room'
              : use === 'Open hatch'
                ? 'Rialto  ·  Receiving'
                : use === 'Unlock tunnel'
                  ? 'B1  ⇄  P2  ·  Both gates'
                  : use === 'Unlock shutter'
                    ? 'Freight 01  ·  Manual release'
                    : use.startsWith('Ride')
                      ? 'Walk out to ' + (below(p) ? 'B1' : 'Service Alley')
                      : 'Freight 01  ·  ' + (below(p) ? 'B1' : 'Service Alley'),
      )
    }
    const near = atJukebox(p)
    playButton.hidden = !near
    if (near) {
      str('jukeAction', music.action)
      const elapsed = Math.floor(music.time)
      const timer = Math.floor(elapsed / 60) + ':' + pad(elapsed % 60)
      str(
        'jukeTitle',
        music.failed
          ? 'Audio unavailable'
          : music.engaged
            ? music.muted
              ? 'Muted'
              : music.playing
                ? 'tronnald  ·  ' + timer
                : 'Loading record…'
            : 'Stratospheric Dogfight',
      )
      playButton.classList.toggle('spinning', music.playing)
      el('jukeTime').style.transform = 'scaleX(' + (music.duration ? music.time / music.duration : 0) + ')'
    }
    el('help').hidden = !hint || near || !!use || !!g.freight.hint(p)
    str('help', hint)
    dirs.clearRect(0, 0, 360, 360)
    for (const m of g.mobs)
      if (m.hp > 0) {
        if (below(m) !== below(p) && Math.abs(m.y - p.y) > 2.2) continue
        const dx = m.x - p.x,
          dz = m.z - p.z,
          d = Math.hypot(dx, dz)
        const yaw = Math.atan2(dx, -dz) - p.yaw
        if (Math.cos(yaw) > 0.76 && d > 2) continue
        dirs.save()
        dirs.translate(180, 180)
        dirs.rotate(yaw)
        dirs.fillStyle = d < 3 ? '#ff4917' : d < 9 ? '#ff8242' : '#f4e7c8'
        dirs.globalAlpha = clamp(1.1 - d * 0.035, 0.42, 0.97)
        dirs.beginPath()
        dirs.moveTo(0, -169)
        dirs.lineTo(-10, -150)
        dirs.lineTo(0, -155)
        dirs.lineTo(10, -150)
        dirs.closePath()
        dirs.shadowColor = 'black'
        dirs.shadowBlur = 5
        dirs.fill()
        dirs.restore()
      }
  }
  function render(dt: number) {
    const m = scene.material.uniforms,
      ratio = scene.w / scene.h
    scene.street.syncItems(screen === 'home' ? demo : game)
    scene.street.syncCellar(
      screen === 'home' ? demo.freight : game.freight,
      screen === 'home' ? 0 : game.time,
    )
    scene.street.syncFreight(screen === 'home' ? demo.freight : game.freight)
    scene.street.syncRecord(music.playing, music.time, music.pulse())
    if (screen === 'home') {
      // Slight animation on the title screen, while keeping the silhouettes legible.
      const y = ratio < 1 ? 0.216 - ratio * 0.45 : -0.06
      scene.view(
        -0.7,
        1.26,
        14.6,
        y + 0.008 * Math.sin(menuTime * 0.23),
        ratio < 1 ? 0.134 : 0.078,
        0,
        ratio < 1 ? 72 : 60,
      )
      for (const mob of demo.mobs) mob.walk = mob.id * 2 + Math.sin(menuTime * 1.84 + mob.id) * 0.24
      horde.update(demo.mobs, menuTime + 1.5)
      m.flash.value = 0
      tracer.update(0)
      scene.draw(menuTime + 0.43, prefs.rain)
    } else {
      const g = game,
        p = g.p,
        bob = prefs.bob ? p.moving * (1 - p.aim) : 0
      horde.update(g.mobs, g.time)
      const fov = (ratio < 1 ? 77 : 65) - p.aim * 20
      scene.view(
        p.x,
        p.y +
          p.eye +
          (g.freight.ladder ? (-0.15 * p.y) / 4.6 : ground(p.x, p.y)) +
          Math.sin(2 * p.bob) * 0.021 * bob -
          (prefs.bob ? p.land * 0.052 : 0),
        p.z,
        p.yaw,
        p.pitch,
        0.008 * bob * Math.cos(p.bob) + (prefs.bob ? p.impact * 0.096 : 0),
        fov,
      )
      m.pulse.value.set(p.x + Math.sin(p.yaw), p.y + p.eye + ground(p.x, p.y) - 0.1, p.z - Math.cos(p.yaw))
      m.flash.value = p.flash / 0.075
      tracer.update(dt)
      for (const event of g.effects) {
        sound.play(event, g)
        if (['hit', 'kill', 'impact'].includes(event.kind)) tracer.fire(event, scene.camera, p.aim)
      }
      g.effects.length = 0
      scene.draw(g.time, prefs.rain)
      if (!g.freight.ladder) gun.draw(scene.renderer, g, ratio)
      if (active()) {
        sound.machinery(g)
        hud()
      }
    }
  }
  function frame(now: number) {
    if (boot.stopped()) return
    requestAnimationFrame(frame)
    if (document.hidden) return
    if (
      !active() &&
      !dirty &&
      (screen !== 'home' || dialog.open || plan.open || now - renderedAt < 1000 / (compact ? 15 : 24))
    )
      return
    const dt = clamp((now - previous) / 1000, 0, 0.12)
    previous = now
    renderedAt = now
    dirty = false
    if (active()) {
      accum += dt
      while (accum >= STEP) {
        game.tick(input.read(STEP))
        accum -= STEP
      }
      if (game.state !== 'running') {
        screen = 'end'
        display()
      }
    } else if (screen === 'home') menuTime += dt
    render(dt)
    frames++
    if (now - frameStart > 700) {
      str('fps', Math.round((frames * 1000) / (now - frameStart)) + ' FPS')
      frames = 0
      frameStart = now
    }
  }
  window.addEventListener('resize', () => {
    scene.resize()
    dirty = true
  })
  sync()
  display()
  await phase('Lighting Mercer Street', 92)
  render(0)
  if (gl.isContextLost()) throw new Error('Lost graphics context at startup')
  boot.ready()
  frameStart = previous = performance.now()
  requestAnimationFrame(frame)
}
launch().catch((err) => {
  console.error(err)
  boot.fail(
    'Startup interrupted',
    'Use low graphics to restart. If the error returns, open the private game link in a standalone browser.',
  )
})
