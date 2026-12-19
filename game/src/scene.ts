import { boot, phase } from './startup.ts'
import * as T from 'three'
import { surface, sky, noiseMap } from './art.ts'
import { city, streetSigns } from './city.ts'
import { weather } from './weather.ts'
export class Scene {
  renderer: T.WebGLRenderer
  world = new T.Scene()
  camera = new T.PerspectiveCamera(63, 1, 0.045, 150)
  mirrorCam = new T.PerspectiveCamera()
  target = new T.WebGLRenderTarget(512, 288, { depthBuffer: true })
  material!: T.ShaderMaterial
  street!: Awaited<ReturnType<typeof city>>
  fx!: ReturnType<typeof weather>
  quality = 1
  w = 1
  h = 1
  compact: boolean
  constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, compact: boolean) {
    this.compact = compact
    this.quality = compact ? 0 : 1
    this.renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: !compact, alpha: false })
    this.renderer.autoClear = false
    this.renderer.debug.onShaderError = () => {
      boot.fail(
        'Graphics setup failed',
        'The browser couldn’t draw the scene. Retry with low graphics or open the private link in Safari.',
      )
    }
    this.resize()
  }
  async prepare() {
    await phase('Painting street signs', 26)
    const atlas = streetSigns(this.compact)
    await phase('Creating road textures', 37)
    const noise = noiseMap(this.compact ? 256 : 512)
    this.material = surface(atlas.map, noise, this.target.texture)
    this.world.add(sky(noise))
    await phase('Building Mercer Street', 47)
    this.street = await city(this.world, this.material, atlas.uv, phase)
    await phase('Adding weather', 71)
    this.fx = weather(this.world, noise, this.street.glows, this.compact)
    this.resize()
  }
  resize() {
    const w = (this.w = Math.max(1, window.innerWidth)),
      h = (this.h = Math.max(1, window.innerHeight))
    const k = Math.min(
      (this.compact ? [0.86, 1, 1.35] : [0.65, 1, 1.5])[this.quality],
      devicePixelRatio,
      this.compact ? [860, 1120, 1360][this.quality] / Math.max(w, h) : [480, 900, 1260][this.quality] / h,
      2300 / w,
    )
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(Math.round(w * k), Math.round(h * k), false)
    if (this.quality > 0)
      this.target.setSize(Math.max(1, Math.round(w * k * 0.46)), Math.max(1, Math.round(h * k * 0.46)))
  }
  view(x: number, y: number, z: number, yaw: number, pitch: number, roll: number, fov: number) {
    const cam = this.camera
    cam.position.set(x, y, z)
    cam.rotation.set(pitch, -yaw, roll, 'YXZ')
    if (cam.fov !== fov) {
      cam.fov = fov
      cam.updateProjectionMatrix()
    }
  }
  draw(t: number, rain: boolean) {
    const { renderer: r, camera: c, mirrorCam: mc, material: m } = this
    this.fx.clock.value = m.uniforms.t.value = t
    const inBasement = c.position.y < -0.36
    this.fx.rain.visible = rain && !inBasement
    m.uniforms.wet.value = +rain
    m.uniforms.reflectOn.value = +(this.quality > 0 && !inBasement)
    if (this.quality > 0 && !inBasement) {
      mc.copy(c)
      mc.position.y = -c.position.y
      mc.rotation.x = -c.rotation.x
      mc.rotation.z = -c.rotation.z
      this.street.floor.visible = false
      m.uniforms.mirror.value = null
      this.fx.rain.visible = false
      r.setRenderTarget(this.target)
      r.clear()
      r.render(this.world, mc)
      this.street.floor.visible = true
      this.fx.rain.visible = rain
      m.uniforms.mirror.value = this.target.texture
      r.setRenderTarget(null)
    }
    r.clear()
    r.render(this.world, c)
  }
}
