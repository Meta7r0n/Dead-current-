import { Hands } from './hands.ts'
import { ground } from './block.ts'
import * as T from 'three'
import { Batch, FABRIC, SKIN, LIT, canvas } from './art.ts'
import { Game, bodyHeight, random, RECHARGE, type Mob } from './sim.ts'
const pi = Math.PI
const bone = 0xaaa48b,
  red = 0x711f16,
  tar = 0x21191a,
  black = 0x13141b
function shadow() {
  const ctx = canvas(64, 64)
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, '#000000e8')
  grad.addColorStop(0.5, '#0000007f')
  grad.addColorStop(1, '#00000000')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  const mesh = new T.Mesh(
    new T.PlaneGeometry(1.58, 1.31),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(ctx.canvas), transparent: true, depthWrite: false }),
  )
  mesh.rotation.x = -pi / 2
  return mesh
}
// Elliptical, irregular rings for a worn overcoat and its torn hem.
function coat(seed: number) {
  const ring = [
    [0.76, 0.259, 0.159],
    [0.86, 0.23, 0.151],
    [1, 0.197, 0.147],
    [1.23, 0.256, 0.157],
    [1.35, 0.262, 0.14],
    [1.43, 0.11, 0.104],
    [1.435, 0.012, 0.015],
  ]
  const geo = new T.BufferGeometry(),
    v: number[] = [],
    indices: number[] = [],
    rng = random(seed * 742)
  for (let j = 0; j < ring.length; j++) {
    const [y, w, d] = ring[j]
    for (let i = 0; i < 20; i++) {
      const a = (i * pi) / 10,
        idx = j * 20 + i,
        k = j * 20 + ((i + 1) % 20)
      v.push(
        Math.sin(a) * (w + rng() * 0.022),
        y - rng() * (j === 0 ? 0.186 : 0.033),
        Math.cos(a) * (d + rng() * 0.021) + (y - 1) * 0.12,
      )
      if (j > 0) indices.push(idx - 20, k - 20, k, k, idx, idx - 20)
    }
  }
  geo.setAttribute('position', new T.Float32BufferAttribute(v, 3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}
function infected(material: T.ShaderMaterial, i: number) {
  const root = new T.Group(),
    torso = new T.Group(),
    head = new T.Group()
  root.add(torso)
  torso.add(head)
  head.position.set(0, 1.475, 0.11)
  const skin = [0xb09f83, 0xa1a083, 0x998880][i],
    shirt = [0x5e5548, 0x604240, 0x3b555b][i]
  const pants = [0x393c43, 0x443f3b, 0x393537][i]
  let b = new Batch()
  const add = (part: T.Object3D) => {
    part.add(b.mesh(material))
    b = new Batch()
  }
  const rng = random(i * 465 + 952)
  b.shape(coat(i), 0, 0, 0, 1, 1, 1, shirt, FABRIC)
  b.c(0, 1.45, 0.119, 0.137, 0.21, 0.16, skin, SKIN, 0.43)
  b.r(0, 1.259, 0.203, 0.207, 0.334, 0.068, 0x362e29, FABRIC, 0.17)
  for (const s of [-1, 1]) {
    b.r(0.111 * s, 1.294, 0.198, 0.09, 0.287, 0.083, 0x85776a, FABRIC, 0.18, 0, -s * 0.44)
    b.b(0.157 * s, 1.173, 0.137, 0.121, 0.13, 0.047, shirt, FABRIC, 0.17, 0.58 * s, 0.14 * s)
    b.b(0.157 * s, 1.221, 0.153, 0.135, 0.04, 0.042, 0x73675b, FABRIC, 0.17, 0.58 * s, 0.14 * s)
    for (let j = 0; j < 5; j++)
      b.r(
        s * (0.09 + rng() * 0.12),
        0.833 + rng() * 0.36,
        0.12,
        0.072,
        rng() * 0.16,
        0.052,
        0x4d3129,
        FABRIC,
        0.16,
        0.6 * s,
        rng(),
      )
    b.s(0.19 * s, 1.35, 0.084, 0.204, 0.124, 0.216, shirt, FABRIC)
  }
  for (let j = 0; j < 19; j++)
    b.r(
      (rng() - 0.5) * 0.2,
      1.33 - rng() * 0.26,
      0.224,
      0.01 + rng() * 0.024,
      0.03 + rng() * 0.104,
      0.019,
      rng() > 0.35 ? 0x501c1a : red,
      FABRIC,
      0.21,
      0.14,
      rng() - 0.5,
    )
  b.b(0, 1, 0.167, 0.031, 0.379, 0.013, 0x362d24, FABRIC, 0.11)
  for (let j = 0; j < 5; j++) b.s(0.023, 0.89 + j * 0.069, 0.168 + j * 0.009, 0.019, 0.021, 0.02, bone)
  if (i === 2)
    for (const s of [-1, 1])
      b.b(0.141 * s, 1.26, 0.194, 0.052, 0.261, 0.02, 0xd39139, FABRIC, 0.18, 0.38 * s, -0.06 * s)
  add(torso)
  // Face points along local +Z. The jaw is split from the cheekbones.
  b.s(0, 0.15, 0.029, 0.241, 0.288, 0.258, skin, SKIN, 0.12)
  b.r(0, 0.069, 0.069, 0.202, 0.141, 0.195, 0x806e59, SKIN)
  b.r(0, 0.011, 0.112, 0.143, 0.093, 0.135, 0x5b2b25, SKIN, 0.45)
  b.s(0, 0.051, 0.152, 0.153, 0.105, 0.058, tar, FABRIC)
  b.r(0, -0.004, 0.138, 0.149, 0.065, 0.091, skin, SKIN, 0.07)
  for (let j = -3; j <= 3; j++) {
    b.b(
      j * 0.017,
      0.083 + 0.001 * j * j,
      0.179 - 0.001 * j * j,
      0.015,
      0.011 + rng() * 0.016,
      0.012,
      bone,
      SKIN,
      0.14,
      0,
      rng() * 0.26,
    )
    if (j !== 1)
      b.b(
        j * 0.014,
        0.023,
        0.179 - 0.001 * j * j,
        0.012,
        0.008 + rng() * 0.015,
        0.011,
        bone,
        SKIN,
        0.24,
        0,
        -rng() * 0.31,
      )
  }
  b.r(0, 0.133, 0.16, 0.047, 0.09, 0.063, skin, SKIN, -0.29)
  b.r(0, 0.104, 0.183, 0.042, 0.025, 0.022, tar, SKIN)
  for (const s of [-1, 1]) {
    b.r(0.114 * s, 0.13, 0.022, 0.044, 0.084, 0.047, skin, SKIN)
    b.r(0.073 * s, 0.112, 0.121, 0.073, 0.06, 0.079, skin, SKIN, -0.11, 0, s * 0.36)
    b.s(0.052 * s, 0.158, 0.143, 0.092, 0.07, 0.046, 0x2d2421, FABRIC, 0, 0.23 * s, 0.1 * s)
    b.s(0.05 * s, 0.159, 0.166, 0.041, 0.028, 0.019, 0xff7914, LIT, 0, 0.17 * s, 0.18 * s)
    b.s(0.05 * s, 0.159, 0.176, 0.016, 0.016, 0.008, 0xffffad, LIT)
    b.r(0.055 * s, 0.19, 0.137, 0.118, 0.049, 0.067, skin, SKIN, 0.27, 0.31 * s, 0.3 * s)
    b.r(0.085 * s, 0.058, 0.111, 0.042, 0.106, 0.051, 0x71372a, SKIN, 0.4, 0, -0.21 * s)
    for (let j = 0; j < 5; j++)
      b.r(s * (0.035 + rng() * 0.043), rng() * 0.065, 0.163, 0.012, 0.047, 0.022, red, SKIN, 0.16, 0, 0.13)
  }
  b.r(-0.053, 0.238, 0.123, 0.051, 0.06, 0.028, 0x672720, SKIN, 0.6)
  if (i !== 1) {
    b.s(0, 0.219, -0.024, 0.253, 0.182, 0.235, 0x312e28, FABRIC, -0.14)
    for (let j = 0; j < 23; j++)
      b.r(
        rng() * 0.158 - 0.079,
        0.284 + rng() * 0.023,
        0.032 + rng() * 0.03,
        0.035,
        rng() * 0.078 + 0.018,
        0.067,
        tar,
        FABRIC,
        -rng(),
        rng(),
        rng(),
      )
  } else b.r(0.044, 0.243, 0.09, 0.13, 0.086, 0.091, red, SKIN)
  add(head)
  for (const s of [-1, 1]) {
    const arm = new T.Group(),
      elbow = new T.Group()
    torso.add(arm)
    arm.position.set(0.245 * s, 1.305, 0.041)
    arm.add(elbow)
    elbow.position.set(0.029 * s, -0.321, 0)
    b.s(0.006 * s, -0.093, 0, 0.18, 0.356, 0.199, shirt, FABRIC)
    b.c(0.021 * s, -0.209, 0, 0.154, 0.199, 0.15, shirt, FABRIC, 0, 0, s * 0.064)
    for (let j = 0; j < 7; j++)
      b.r(
        0.02 * s + 0.05 * Math.sin(j),
        -0.31 + rng() * 0.036,
        0.047 * Math.cos(j),
        0.07,
        rng() * 0.117,
        0.071,
        shirt,
        FABRIC,
        0.13,
      )
    b.r(0.026 * s, -0.31, 0, 0.125, 0.102, 0.112, skin, SKIN)
    add(arm)
    b.s(0, -0.112, 0, 0.115, 0.28, 0.116, skin, SKIN)
    b.c(0, -0.24, 0, 0.077, 0.147, 0.086, skin, SKIN)
    b.r(s * 0.019, -0.143, 0.029, 0.063, 0.135, 0.042, red, SKIN, 0.19)
    b.s(0, -0.334, 0, 0.104, 0.143, 0.069, skin, SKIN)
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.025
      b.c(x * 1.2, -0.41, 0.01, 0.021, 0.084, 0.023, skin, SKIN, -0.2, 0, x * 4)
      b.c(x * 1.37, -0.454 + rng() * 0.024, 0.038, 0.02, 0.054, 0.022, 0x845348, SKIN, -0.89)
    }
    b.s(-s * 0.055, -0.347, 0.028, 0.037, 0.099, 0.044, skin, SKIN, -0.52, 0, -0.54 * s)
    add(elbow)
    const leg = new T.Group(),
      knee = new T.Group()
    root.add(leg)
    leg.position.set(s * 0.126, 0.852, 0)
    leg.add(knee)
    knee.position.set(0, -0.42, 0)
    b.s(0, -0.159, 0, 0.22, 0.556, 0.249, pants, FABRIC)
    b.c(0, -0.335, 0, 0.176, 0.195, 0.19, pants, FABRIC)
    b.r(0, -0.383, 0.052, 0.16, 0.137, 0.111, i === 1 ? 0x644134 : pants, FABRIC)
    add(leg)
    b.c(0, -0.175, 0, 0.15, 0.374, 0.159, pants, FABRIC)
    b.s(0, -0.118, -0.021, 0.17, 0.308, 0.188, pants, FABRIC)
    b.b(0, -0.36, 0.046, 0.177, 0.126, 0.295, 0x252122, FABRIC)
    b.s(0, -0.357, 0.147, 0.175, 0.117, 0.19, 0x252122, FABRIC)
    b.b(0, -0.415, 0.063, 0.18, 0.034, 0.34, black, FABRIC)
    add(knee)
  }
  return root
}
export class Horde {
  world: T.Scene
  models: T.Group[]
  shade = shadow()
  active = new Map<number, T.Group>()
  constructor(world: T.Scene, m: T.ShaderMaterial) {
    this.world = world
    this.models = [0, 1, 2].map((i) => infected(m, i))
  }
  update(list: Mob[], time: number) {
    for (const [id, group] of this.active)
      if (!list.some((m) => m.id === id)) {
        this.world.remove(group)
        this.active.delete(id)
      }
    for (const m of list) {
      let group = this.active.get(m.id)
      if (!group) {
        group = new T.Group()
        group.add(this.models[(m.id - 1) % 3].clone(), this.shade.clone())
        this.active.set(m.id, group)
        this.world.add(group)
      }
      const [root, shade] = group.children,
        [torso, l1, l2] = root.children
      const [head, , arm1, arm2] = torso.children
      const fall = Math.min(1, m.dead * 2.1),
        a = m.walk,
        hit = m.pain / 0.15,
        swipe = Math.sin((m.wind / 0.34) * pi)
      const base = ground(m.x, m.y) + 0.004 + m.y
      const reach = m.climb ? Math.sin(m.climb.progress * Math.PI) : 0,
        stumble = m.stagger / 0.35
      shade.visible = !m.climb && m.grounded
      group.position.set(m.x, base, m.z)
      group.rotation.y = m.yaw
      shade.position.y = 0.024
      shade.scale.y = 1 + fall
      root.scale.set(m.scale, bodyHeight(m), m.scale)
      root.position.y =
        (0.025 * Math.sin(2 * a) + 0.012 * Math.sin(4 * time + m.id)) * (1 - fall) +
        fall * 0.204 -
        Math.max(0, m.dead - 1.8) * 0.64
      root.rotation.x = -fall * 1.61 + reach * 0.29 - stumble * 0.165
      torso.rotation.set(
        0.105 + swipe * 0.27 - hit * 0.32 + 0.041 * Math.sin(a),
        0.15 * Math.cos(a),
        0.064 * Math.cos(a) + 0.026,
      )
      head.rotation.set(
        -0.123 + hit * 0.27 + 0.067 * Math.sin(time * 3 + m.id),
        0.16 * Math.sin(a + 0.5),
        0.19 * Math.sin(time * 1.37 + m.id) - 0.126 + stumble * 0.28,
      )
      for (const [index, leg] of [l1, l2].entries()) {
        const angle = a + index * pi,
          arm = index === 0 ? arm1 : arm2
        leg.rotation.x = -Math.sin(angle) * 0.535 - 0.055 - reach * (index ? 0.33 : 1.07)
        leg.children[0].rotation.x = Math.max(0, Math.cos(angle)) * 0.71 + 0.08
        arm.rotation.set(
          -0.58 -
            0.51 * index +
            0.35 * Math.sin(angle) -
            swipe * 0.6 +
            hit * 0.23 -
            reach * (1.5 - 0.28 * index),
          0.13 * (1 - index * 2),
          (0.23 + 0.22 * Math.sin(angle)) * (index * 2 - 1),
        )
        arm.children[0].rotation.x = -0.45 + 0.23 * Math.sin(angle + 1)
      }
    }
  }
}
export class Projector {
  camera = new T.PerspectiveCamera(58, 1, 0.01, 4)
  stage = new T.Scene()
  rig = new T.Group()
  hands: Hands
  cell: T.Mesh
  flash: T.Mesh
  mat: T.ShaderMaterial
  constructor(surface: T.ShaderMaterial) {
    // Share maps but keep separate uniforms for the view model.
    this.mat = new T.ShaderMaterial({
      vertexShader: surface.vertexShader,
      fragmentShader: surface.fragmentShader,
      uniforms: { ...surface.uniforms, hand: { value: 1 } },
    })
    this.stage.add(this.rig)
    this.hands = new Hands(this.stage, this.mat)
    let b = new Batch()
    const dark = 0x1b212a,
      gunmetal = 0x414a54,
      edge = 0x89959c,
      bronze = 0xc7854d,
      amber = 0xff9f28,
      cyan = 0x67f7ff
    const column = (z: number, r: number, len: number, c: number, k = 0, x = 0, y = 0) =>
      b.c(x, y, z, r, len, r, c, k, pi / 2)
    column(-0.16, 0.129, 0.67, dark)
    column(-0.34, 0.109, 0.31, cyan, LIT)
    for (let i = 0; i < 10; i++) column(-0.45 + i * 0.022, 0.134, 0.013, i % 3 === 0 ? bronze : gunmetal)
    for (const s of [-1, 1]) {
      b.b(0.062 * s, 0.016, -0.405, 0.018, 0.04, 0.341, edge)
      b.b(0.078 * s, -0.005, -0.456, 0.013, 0.018, 0.205, cyan, LIT)
      b.b(0.07 * s, 0.029, -0.501, 0.014, 0.032, 0.068, bronze)
      b.b(0.069 * s, -0.021, -0.029, 0.024, 0.128, 0.285, gunmetal)
      b.b(0.082 * s, -0.004, -0.035, 0.006, 0.027, 0.257, bronze)
      b.b(0.054 * s, 0.071, 0.009, 0.018, 0.021, 0.264, edge)
      for (let i = 0; i < 8; i++) b.b(0.081 * s, 0.035, 0.088 - i * 0.026, 0.015, 0.033, 0.014, dark, 0, 0.28)
    }
    column(-0.52, 0.152, 0.046, dark)
    column(-0.541, 0.144, 0.011, edge)
    b.b(0, -0.04, 0.012, 0.141, 0.118, 0.32, dark)
    b.b(0, 0.046, -0.008, 0.139, 0.062, 0.334, gunmetal)
    b.b(0, 0.078, 0.031, 0.077, 0.016, 0.262, black)
    for (let j = 0; j < 11; j++) b.b(0, 0.086, 0.154 - j * 0.024, 0.084, 0.013, 0.013, gunmetal)
    b.b(0, 0.095, -0.022, 0.093, 0.019, 0.093, edge)
    b.ring(0, 0.146, -0.036, 0.121, 0.12, 0.155, dark)
    b.ring(0, 0.146, -0.012, 0.113, 0.11, 0.113, edge)
    b.ring(0, 0.146, -0.004, 0.091, 0.091, 0.039, gunmetal)
    b.b(0.058, 0.145, -0.029, 0.027, 0.032, 0.035, bronze)
    b.b(0, 0.146, -0.044, 0.004, 0.004, 0.004, 0xff4c1c, LIT)
    for (let i = 0; i < 5; i++) b.b(-0.054, 0.086, 0.023 + i * 0.021, 0.011, 0.005, 0.012, cyan, LIT)
    b.b(0, 0.018, 0.167, 0.137, 0.122, 0.031, dark)
    b.b(0, 0.02, 0.187, 0.109, 0.084, 0.019, gunmetal)
    b.b(0, 0.021, 0.198, 0.087, 0.051, 0.009, black)
    for (let j = 0; j < 4; j++)
      b.b(-0.031 + j * 0.02, 0.022, 0.204, 0.013, 0.022, 0.004, j === 3 ? amber : cyan, LIT)
    for (const x of [-0.048, 0.048])
      for (const y of [-0.012, 0.052]) column(0.196, 0.009, 0.006, edge, 0, x, y)
    b.b(0, -0.096, 0.239, 0.124, 0.18, 0.196, dark, 0, -0.22)
    for (const s of [-1, 1]) {
      const x = 0.061 * s,
        z = s < 0 ? -0.197 : 0.112
      b.s(x, -0.116, z, 0.154, 0.166, 0.207, 0x28272a, FABRIC, -0.32)
      for (let j = 0; j < 4; j++) {
        b.s(x * 1.26, -0.064, z - 0.075 + j * 0.041, 0.054, 0.117, 0.044, 0x333237, FABRIC, 0.16, 0, -0.26)
        b.b(x * 1.58, -0.056, z - 0.068 + j * 0.041, 0.021, 0.047, 0.03, 0x252526, FABRIC, 0.09, 0, 0.21)
      }
      b.s(x * 1.31, -0.048, z + 0.041, 0.069, 0.111, 0.063, 0x24262b, FABRIC, -0.84)
      b.line([x, -0.144, z + 0.032], [x * 3.5, -0.37, z + 0.316], 0.19, 0x323b40, FABRIC)
      b.line([x * 1.39, -0.176, z + 0.073], [x * 1.68, -0.205, z + 0.107], 0.182, 0x171a1f, FABRIC)
    }
    this.rig.add(b.mesh(this.mat))
    b = new Batch()
    column(0.009, 0.075, 0.251, dark, 0, -0.102, 0.024)
    for (let j = 0; j < 7; j++) column(-0.086 + j * 0.029, 0.078, 0.016, bronze, 0, -0.102, 0.024)
    column(0.128, 0.079, 0.035, gunmetal, 0, -0.102, 0.024)
    column(0.149, 0.053, 0.011, cyan, LIT, -0.102, 0.024)
    column(0.157, 0.036, 0.014, black, 0, -0.102, 0.024)
    this.cell = b.mesh(this.mat)
    this.rig.add(this.cell)
    b = new Batch()
    for (let i = 0; i < 7; i++)
      b.r(
        0,
        0,
        -0.62,
        0.053,
        0.073,
        0.28,
        i % 2 === 0 ? 0xc3ffff : 0x36cfff,
        LIT,
        Math.sin(i * 2) * 0.41,
        Math.cos(i * 2) * 0.41,
      )
    this.flash = b.mesh(this.mat)
    this.rig.add(this.flash)
  }
  draw(r: T.WebGLRenderer, g: Game, aspect: number) {
    const p = g.p,
      a = p.aim,
      sway = p.moving * (1 - 0.84 * a),
      rel = Math.sin((p.reload / RECHARGE) * pi)
    this.camera.aspect = aspect
    this.camera.fov = aspect < 1 ? 72 : 58
    this.camera.updateProjectionMatrix()
    const lower = this.hands.pose(p, aspect)
    const hip = Math.min(0.194, aspect * 0.217)
    this.rig.position.set(
      lower * 0.109 + hip * (1 - a) + Math.sin(p.bob) * sway * 0.014 - rel * 0.07,
      -lower * 0.49 -
        0.146 -
        (1 - a) * (aspect < 1 ? 0.171 : 0.084) +
        0.007 * sway * Math.cos(2 * p.bob) +
        Math.sin(g.time * 2.3) * 0.002 +
        rel * 0.024 +
        p.kick * 0.015,
      -0.51 + p.kick * 0.052 - 0.018 * rel,
    )
    this.rig.rotation.set(
      -lower * 0.26 + (1 - a) * 0.066 + p.kick * 0.09 + rel * 0.53,
      (1 - a) * 0.154 + rel * 0.54,
      (1 - a) * (-0.054 + sway * 0.045 * Math.sin(p.bob)) - rel * 0.54,
      'YXZ',
    )
    this.cell.position.set(-0.062 * rel, 0, 0.21 * rel)
    this.flash.visible = p.flash > 0.022
    this.flash.rotation.z = g.time * 90
    r.clearDepth()
    r.render(this.stage, this.camera)
  }
}
