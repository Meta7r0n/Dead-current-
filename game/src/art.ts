import * as T from 'three'
import { random, blocks } from './sim.ts'

export function canvas(w: number, h: number) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  return el.getContext('2d')!
}
export type Vec = [number, number, number]
export type Paint = number
export const METAL = 0,
  BRICK = 1,
  GLASS = 2,
  STONE = 3,
  ROAD = 4,
  LIT = 5,
  PRINT = 6,
  FABRIC = 7,
  SKIN = 8,
  TILE = 9
const box = new T.BoxGeometry(),
  ball = new T.SphereGeometry(0.5, 10, 7),
  rock = new T.DodecahedronGeometry(0.55, 0)
const cyl = new T.CylinderGeometry(0.5, 0.5, 1, 12),
  quad = new T.PlaneGeometry(),
  wheel = new T.TorusGeometry(0.38, 0.12, 7, 20)
const Y = new T.Vector3(0, 1, 0),
  temp = new T.Vector3(),
  normalMat = new T.Matrix3(),
  q = new T.Quaternion(),
  e = new T.Euler()
const pos = new T.Vector3(),
  scale = new T.Vector3(),
  mat = new T.Matrix4()
// Flatten static primitives into one indexed buffer per city section or moving joint.
export class Batch {
  positions: number[] = []
  normals: number[] = []
  color: number[] = []
  indices: number[] = []
  uvs: number[] = []
  root = new T.Matrix4()
  frame(x: number, y: number, z: number, ry: number, fn: () => void) {
    const parent = this.root
    this.root = parent.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x, y, z))
    fn()
    this.root = parent
  }
  shape(
    geo: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: Paint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
    uv?: number[],
  ) {
    if (!Number.isNaN(rx)) q.setFromEuler(e.set(rx, ry, rz, 'YXZ'))
    mat.compose(pos.set(x, y, z), q, scale.set(w, h, d)).premultiply(this.root)
    normalMat.getNormalMatrix(mat)
    const { position, normal, uv: tex } = geo.attributes
    const offset = this.positions.length / 3
    const red = (col >> 16) / 255,
      green = ((col >> 8) & 255) / 255,
      blue = (col & 255) / 255
    for (let i = 0; i < position.count; i++) {
      temp.fromBufferAttribute(position, i).applyMatrix4(mat)
      this.positions.push(temp.x, temp.y, temp.z)
      temp.fromBufferAttribute(normal, i).applyNormalMatrix(normalMat)
      this.normals.push(temp.x, temp.y, temp.z)
      this.color.push(red, green, blue, k)
      if (uv) this.uvs.push(uv[0] + tex.getX(i) * uv[2], uv[1] + tex.getY(i) * uv[3])
      else this.uvs.push(0, 0)
    }
    if (geo.index) for (let j = 0; j < geo.index.count; j++) this.indices.push(geo.index.getX(j) + offset)
    else for (let i = 0; i < position.count; i++) this.indices.push(i + offset)
  }
  b(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Paint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    this.shape(box, x, y, z, w, h, d, c, k, rx, ry, rz)
  }
  s(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Paint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    this.shape(ball, x, y, z, w, h, d, c, k, rx, ry, rz)
  }
  r(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Paint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    this.shape(rock, x, y, z, w, h, d, c, k, rx, ry, rz)
  }
  c(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Paint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    this.shape(cyl, x, y, z, w, h, d, c, k, rx, ry, rz)
  }
  ring(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: Paint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    this.shape(wheel, x, y, z, w, h, d, c, k, rx, ry, rz)
  }
  label(x: number, y: number, z: number, w: number, h: number, uv: number[], ry = 0, rx = 0) {
    this.shape(quad, x, y, z, w, h, 1, 0xffffff, PRINT, rx, ry, 0, uv)
  }
  line(a: Vec, b: Vec, size: number, color: Paint, k = 0, square = false) {
    const dir = temp.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
      len = dir.length()
    q.setFromUnitVectors(Y, dir.normalize())
    this.shape(
      square ? box : cyl,
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      size,
      len,
      size,
      color,
      k,
      NaN,
    )
  }

  // Four corners of a hard-surface panel. Choose the winding from the outward direction.
  panel(a: Vec, b: Vec, c: Vec, d: Vec, out: Vec, paint: Paint, k = 0) {
    const corners = [a, b, c, d].map((v) => new T.Vector3(...v).applyMatrix4(this.root))
    const n = corners[1].clone().sub(corners[0]).cross(corners[2].clone().sub(corners[0])).normalize()
    if (n.dot(new T.Vector3(...out).transformDirection(this.root)) < 0) {
      n.negate()
      corners.reverse()
    }
    const i = this.positions.length / 3
    for (const p of corners) {
      this.positions.push(p.x, p.y, p.z)
      this.normals.push(n.x, n.y, n.z)
      this.color.push((paint >> 16) / 255, ((paint >> 8) & 255) / 255, (paint & 255) / 255, k)
      this.uvs.push(0, 0)
    }
    this.indices.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  mesh(material: T.Material) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    geo.setAttribute('normal', new T.Float32BufferAttribute(this.normals, 3))
    geo.setAttribute('coat', new T.Float32BufferAttribute(this.color, 4))
    geo.setAttribute('uv', new T.Float32BufferAttribute(this.uvs, 2))
    geo.setIndex(this.indices)
    return new T.Mesh(geo, material)
  }
}
export function noiseMap(n = 512) {
  const rng = random(714)
  const buf = new Uint8Array(n * n * 4)
  const fb = new Float32Array(n * n)
  for (let s = 4; s <= n; s *= 2) {
    const data = Float32Array.from({ length: s * s }, () => rng() - 0.5)
    for (let i = 0; i < n * n; i++) {
      const x = ((i % n) * s) / n,
        y = (Math.floor(i / n) * s) / n,
        ix = Math.floor(x),
        iy = Math.floor(y)
      const u = x - ix,
        v = y - iy,
        x1 = (ix + 1) % s,
        y1 = (iy + 1) % s
      fb[i] +=
        ((data[ix + iy * s] * (1 - u) + data[x1 + iy * s] * u) * (1 - v) +
          (data[ix + y1 * s] * (1 - u) + data[x1 + y1 * s] * u) * v) *
        Math.pow(4 / s, 0.44)
    }
  }
  for (let i = 0; i < n * n; i++) {
    buf[i * 4] = Math.max(0, Math.min(255, 128 + fb[i] * 154))
    buf[i * 4 + 1] = rng() * 255
    buf[i * 4 + 2] = rng() * 255
    buf[i * 4 + 3] = 255
  }
  const map = new T.DataTexture(buf, n, n)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}
function occlusion() {
  const ctx = canvas(1024, 1024)
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, 1024, 1024)
  ctx.scale(16, 16)
  ctx.translate(32, 36)
  ctx.shadowColor = 'black'
  ctx.shadowBlur = 18
  ctx.fillStyle = '#111'
  for (const b of blocks) ctx.fillRect(b.x - b.w * 0.48, b.z - b.d * 0.48, b.w * 0.96, b.d * 0.96)
  ctx.shadowBlur = 8
  for (const b of blocks) ctx.fillRect(b.x - b.w * 0.44, b.z - b.d * 0.44, b.w * 0.88, b.d * 0.88)
  const map = new T.CanvasTexture(ctx.canvas)
  map.flipY = false
  return map
}

// Static spill from signs, pendants and fluorescent strips. A single lookup keeps the cost
// independent of how many local lights the alleys and new interiors contain.
function spill() {
  const ctx = canvas(512, 512)
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, 512, 512)
  ctx.scale(8, 8)
  ctx.translate(32, 36)
  ctx.globalCompositeOperation = 'lighter'
  function pool(x: number, z: number, r: number, c: string) {
    const grad = ctx.createRadialGradient(x, z, 0, x, z, r)
    grad.addColorStop(0, c)
    grad.addColorStop(0.43, c + '95')
    grad.addColorStop(1, c + '00')
    ctx.fillStyle = grad
    ctx.fillRect(x - r, z - r, r * 2, r * 2)
  }
  for (const x of [-17.03, -11.57]) {
    for (const z of [-2, 6.15]) pool(x, z, 4.9, '#ca7e48')
  }
  for (const x of [-18.5, -14.25, -10]) pool(x, 2, 4.2, '#24b7b1')
  for (const z of [-6.65, -2.96, 0.73]) pool(14.24, z, 5.95, '#c58540')
  for (const z of [-21.25, -16.88, -12.65]) for (const x of [12.5, 17.7, 24.55]) pool(x, z, 5.25, '#5383a3')
  for (const x of [10.8, 14.25, 17.7]) {
    pool(-x, -12, 4.3, '#d77443')
    pool(-x, 16, 4.1, '#d89e46')
    pool(x, 11, 4.1, '#49a573')
  }
  for (const a of [-1, 1]) {
    for (const z of [-14, -7, 1, 9, 15]) pool(26 * a, z, 5.1, z > 0 ? '#c5843e' : '#406281')
    pool(22.74, -3.2 + 1.44 * a, 4.8, '#175388')
  }
  for (const x of [11.5, 15.9]) {
    pool(x, 6.62, 4.56, '#83c5b1')
    pool(x, 15.37, 4.21, '#bd813e')
  }
  for (const x of [-16.52, -12.11]) {
    pool(x, 10.7, 4.7, '#dc9e61')
    pool(x, 20.21, 4.72, '#6f9ebc')
    pool(x, 24.24, 4.1, '#657e92')
  }
  pool(-14.3, 7.91, 2.4, '#4bacc0')
  pool(-14.3, 7.65, 1.21, '#f79841')
  pool(4.4, 5.2, 3.25, '#d39e53')
  pool(-4.9, -21.3, 3, '#ab8042')
  const tex = new T.CanvasTexture(ctx.canvas)
  tex.flipY = false
  return tex
}
export const fixtures = [
  // x, y, z, radius, red, green, blue, flicker
  [6.1, 5.6, 7.35, 8, 1.28, 0.9, 0.45, 0],
  [-6.1, 5.6, -2, 9, 1.6, 0.95, 0.48, 0],
  [6.1, 5.6, -10.1, 9, 1.26, 0.79, 0.42, 0],
  [-6.1, 5.6, -18.6, 9, 1.2, 0.84, 0.41, 0],
  [-6.1, 5.6, 15, 9, 0.56, 0.76, 1, 0],
  [6.1, 5.6, -26, 9, 0.65, 0.9, 1, 0],
  [-3.65, 2, -7.2, 8, 2.8, 0.89, 0.16, 1],
  [4.9, 2, 18.5, 7, 2.5, 0.82, 0.14, 1],
  [4.35, 1.15, 5, 5, 1.28, 1.03, 0.6, 0],
  [-4.9, 1.15, -21.4, 5, 1, 0.77, 0.38, 0],
  [8.45, 4.2, -3, 8, 1.62, 0.21, 0.085, 0],
  [-8.4, 3.65, 4, 8, 0.08, 1, 1.14, 0],
  [0, 2, -30.5, 6, 1.6, 0.1, 0.06, 0],
]
const vertex = `
attribute vec4 coat;
varying vec4 pigment;
varying vec3 P,N;
varying vec2 tex;
varying vec4 clipPos;
void main(){
  pigment=coat;
  tex=uv;
  P=(modelMatrix*vec4(position,1.)).xyz;
  N=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
  clipPos=projectionMatrix*viewMatrix*vec4(P,1.);
  gl_Position=clipPos;
}`
const fragment = `
uniform sampler2D noiseMap,atlas,ao,mirror,spill;
uniform float t,flash,reflectOn,hand,wet;
uniform vec3 pulse;
varying vec4 pigment;
varying vec3 P,N;
varying vec2 tex;
varying vec4 clipPos;
float ns(vec2 x){return texture2D(noiseMap,x).r;}
vec3 lamp(vec3 loc, float r, vec3 color,vec3 n,vec3 v,float shiny) {
  vec3 delta=loc-P;
  float d=dot(delta,delta);
  if(d>=r*r)return vec3(0.);
  float a=1.-d/(r*r);
  vec3 l=normalize(delta);
  float ndl=max(dot(l,n),0.);
  float spec=pow(max(0.,dot(reflect(-l,n),v)),22.);
  return color*(a*a/(1.+d*.085))*(.16+ndl*.94+spec*shiny);
}
// View-dependent light streaks keep the road wet even without a second render pass.
float streak(vec3 loc,vec3 v,float breakup){
 vec3 d=loc-P;
 vec3 r=reflect(-normalize(d),vec3(0.,1.,0.));
 float slope=abs(r.y-v.y);
 float off=abs(r.x*v.z-r.z*v.x);
 return max(0.,dot(r,v)-.27)*max(0.,1.-slope*1.5)*max(0.,1.-off*(5.+breakup*7.))/(1.+.013*dot(d,d));
}
void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  float dist=length(cameraPosition-P);
  float type=floor(pigment.w+.5);
  vec3 col=pigment.rgb;
  vec2 p=abs(n.y)>.64?P.xz:(abs(n.x)>.6?P.zy:P.xy);
  vec3 rough=texture2D(noiseMap,p*.27).rgb;
  vec3 fine=texture2D(noiseMap,p*1.57).rgb;
  float dirt=ns(p*.074);
  float shine=.6;
  float grain=(rough.r-.5)*.25+(fine.g-.5)*.24+(fine.r-.5)*.19+(dirt-.5)*.34;
  float window=0.;
  if(type==1.){
    vec2 brick=p*vec2(2.95,7.2);
    brick.x+=mod(floor(brick.y),2.)*.5;
    vec2 f=abs(fract(brick)-.5);
    float b=1.-smoothstep(.435,.5,max(f.x,f.y));
    col*=.72+texture2D(noiseMap,floor(brick)/512.).g*.44;
    col=mix(col*1.31,col,b);
    float stain=ns(p*vec2(.42,.031));
    col*=.77+.36*stain;
    shine=.063;
  }else if(type==2.){
    vec3 env=reflect(-v,n);
    float skyBand=smoothstep(-.19,.64,env.y+ns(env.xz*.44)*.24);
    float skyline=step(.49,ns(vec2((env.x+env.z)*.8,.74)));
    window=.067+.119*dirt+skyBand*(.198+.22*skyline)+.119*ns(env.xy*.48);
    window*=.8+.31*ns(p*vec2(1.4,.082));
    shine=1.7;
  }else if(type==3.){
    shine=.17;
    grain*=1.45;
    if(abs(n.y)<.35)col*=.75+.41*ns(p*vec2(.47,.054));
  }else if(type==4.){
    float x=abs(P.x);
    float flake=smoothstep(.05,.43,rough.r*.67+fine.g*.33);
    if(abs(x-.16)<.048)col=mix(col,vec3(.75,.53,.24),flake*.81);
    if(abs(x-5.77)<.065 || (abs(x-3.25)<.065 && mod(P.z,5.5)<2.4))col=mix(col,vec3(.83,.8,.69),flake*.7);
    if((abs(P.z+14.)<1.5 || abs(P.z-15.)<1.5)&&x<6.2&&mod(x,1.04)<.55)col=mix(col,vec3(.75,.71,.6),flake*.72);
    if(x>6.43)col*=.5;
    float crack=abs(ns(p*.102+rough.r*.004)-.51);
    col*=.67+.33*smoothstep(.001,.01,crack);
    grain*=1.7;
    shine=1.9;
  }else if(type==6.){
    vec4 pixel=texture2D(atlas,tex);
    col=pixel.rgb;
  }else if(type==9.){
    vec2 tile=P.xz*(P.x<0.?2.25:1.39);
    vec2 edge=abs(fract(tile)-.5);
    float odd=mod(floor(tile.x)+floor(tile.y),2.);
    col*=P.x<0.?mix(.19,.93,odd):mix(.65,.92,odd);
    col*=1.-.49*smoothstep(.468,.492,max(edge.x,edge.y));
    shine=1.07;
  }else if(type>=7.){
    grain*=1.6;shine=.25;
  }
  float flick=.92+.09*sin(21.*t)+.04*sin(45.*t);
  vec3 moon=normalize(vec3(-.33,.79,-.58));
  float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 light=vec3(.34,.445,.55)*(.63+.37*n.y)+max(0.,dot(n,moon))*vec3(.38,.44,.5);
  vec2 footprint=(P.xz+vec2(32.,36.))/64.;
  vec3 bounce=vec3(0.);
  if(hand>.5){
    light=vec3(.25,.31,.41)+max(0.,dot(n,normalize(vec3(-.5,.73,.5))))*vec3(.68,.8,.9)
    +max(0.,n.x)*vec3(.53,.28,.12)+vec3(1.,.52,.23)*flash;
    if(type==0.){
      vec3 reflected=reflect(-v,n);
      light*=.82+.28*ns(p*vec2(6.,78.));
      light+=vec3(.54,.73,.95)*pow(max(0.,reflected.y),8.);
      shine=1.06;
    }
  }else{
    ${fixtures.map(([x, y, z, r, a, b, c, f]) => `light+=lamp(vec3(${x},${y},${z}),${r}.0,vec3(${a},${b},${c})${f ? '*flick' : ''},n,v,shine);`).join('\n')}
    float lateral=smoothstep(8.4,11.3,abs(P.x))*(1.-smoothstep(3.8,6.,P.y));
    light*=1.-lateral*.48;
    bounce=texture2D(spill,footprint).rgb*(1.-smoothstep(3.32,5.92,P.y));
    light+=bounce*(.86+.22*n.y);
    if(P.z< -5.12&&P.z> -19.08&&P.x< -7.14&&P.x> -18.6&&P.y>0.){
      if(P.x< -10.34){
        light+=lamp(vec3(-14.25,5.87,-16.65),6.9,vec3(2.65,1.46,.78),n,v,shine);
        light+=lamp(vec3(-14.3,3.04,-13.5),5.6,vec3(1.68,.85,.41),n,v,shine);
        if(P.y>3.49){
         light+=lamp(vec3(-13.4,6.8,-8.9),5.4,vec3(2.14,1.57,.86),n,v,shine);
         light+=lamp(vec3(-17.1,8.35,-7.),4.6,vec3(1.58,.7,.38),n,v,shine);
         light+=lamp(vec3(-13.4,10.28,-9.7),5.,vec3(2.51,1.44,.69),n,v,shine);
        }
      }else{
        light+=lamp(vec3(-8.32,4.98,-12.),7.1,vec3(2.24,.89,.42),n,v,shine);
        light+=lamp(vec3(-8.64,10.2,-12.),6.7,vec3(2.3,1.07,.52),n,v,shine);
      }
    }
    if(P.z< -13.8&&P.x< -18.4&&P.y>=-.17)light+=lamp(vec3(-19.6,2.5,-16.),5.92,vec3(2.2,1.31,.59),n,v,shine);
    if(P.z>5.3&&P.z<8.76&&abs(P.x+14.3)<2.25){
      light+=lamp(vec3(-14.3,1.65,8.01),1.64,vec3(.08,.88,.77),n,v,shine);
      light+=lamp(vec3(-14.3,.51,7.9),1.18,vec3(1.25,.42,.12),n,v,shine);
    }
    if(P.x<-10. && P.x>-18.5 && P.z>18.28){
      light+=lamp(vec3(-14.25,4.18,19.),6.,vec3(.8,1.1,1.47),n,v,shine);
      light+=lamp(vec3(-12.06,4.21,24.4),5.,vec3(1.,.79,.55),n,v,shine);
      vec2 local=abs(P.xz-vec2(-14.25,22.06));
      if(P.y<.22)light*=.47+.53*smoothstep(.84,1.6,max(local.x,local.y*.49));
    }
    if(P.y>4.18&&abs(P.x)>9.9){
      vec3 tint=P.x<0.?vec3(1.75,1.02,.48):vec3(.44,1.46,1.21);
      light+=lamp(vec3(sign(P.x)*13.36,6.62,P.x<0.?2.:11.),5.6,tint,n,v,shine);
      if(P.x>10. && P.z>4. && P.z<18.){
        light+=lamp(vec3(15.6,6.56,7.1),5.4,vec3(.87,1.27,1.33),n,v,shine);
        light+=lamp(vec3(16.6,6.46,15.42),5.8,vec3(1.87,1.06,.46),n,v,shine);
      }
    }
    light*=.69+.31*smoothstep(.12,.92,P.y+abs(n.y)*.9);
    // Keep the two floors optically separate. Each bay samples only its
    // nearest two light rails, independent of the number of parking spaces.
    if((P.y<-.12 && P.x>9.79)||P.x>27.48){
      float lane=clamp(floor((P.z+23.5)/5.67),0.,5.);
      float lz=-20.665+5.67*lane;
      float lx=P.x<18.45?14.0:22.9;
      vec3 tint=P.z<-6.5?vec3(.62,1.33,1.69):vec3(1.7,1.11,.61);
      light=vec3(.205,.268,.34)*(.9+.27*n.y);
      light+=lamp(vec3(lx,-.92,lz),7.35,tint,n,v,shine);
      light+=lamp(vec3(18.45,-.89,lz),6.1,vec3(.91,1.18,1.32),n,v,shine);
      light+=lamp(vec3(10.87,-1.91,-6.5),4.6,vec3(2.4,.27,.09),n,v,shine);
      if(P.x>25.8){
        light+=lamp(vec3(30.2,1.73,-16.12),5.,vec3(1.88,1.37,.62),n,v,shine);
        light+=lamp(vec3(34.36,.34,-15.88),5.8,vec3(.83,1.44,1.8),n,v,shine);
        light+=lamp(vec3(34.36,-1.4,-8.5),6.,vec3(1.81,1.24,.54),n,v,shine);
        light+=lamp(vec3(28.4,-1.28,-6.5),5.,vec3(.74,1.57,1.56),n,v,shine);
      }
      if(P.y<-4.35)light*=.52+.48*smoothstep(0.,1.14,min(min(P.x-10.,27.-P.x),min(P.z+23.5,10.5-P.z)));
    }
    if((P.y<-.17 && P.x<9.81) || P.x< -27.48){
      light=vec3(.24,.3,.35)*(.86+.24*n.y);
      if(P.z< -4.39 && P.x< -9.57){
        light+=lamp(vec3(-16.8,-1.16,-15.92),6.6,vec3(2.16,1.44,.81),n,v,shine);
        light+=lamp(vec3(-11.8,-1.2,-13.5),6.,vec3(.72,1.31,1.57),n,v,shine);
        light+=lamp(vec3(-15.6,-1.24,-8.06),6.65,vec3(2.16,1.44,.86),n,v,shine);
        light+=lamp(vec3(-12.5,-2.27,-5.98),3.2,vec3(1.78,1.27,.76),n,v,shine);
        light+=lamp(vec3(-20.,.36,-16.),5.32,vec3(1.88,1.11,.54),n,v,shine);
      }else if(P.z<8.93 && P.x< -4.71 && P.z> -4.4){
        light=vec3(.17,.218,.245)*(.93+.27*n.y);
        light+=lamp(vec3(-20.12,-1.72,6.7),5.35,vec3(1.84,1.22,.62),n,v,shine);
        light+=lamp(vec3(-18.,-1.65,-2.7),5.1,vec3(1.95,.96,.46),n,v,shine);
        light+=lamp(vec3(-20.8,-3.36,.82),4.4,vec3(2.5,.53,.13)*(.93+.07*sin(t*15.)),n,v,shine);
        light+=lamp(vec3(-20.9,-1.45,3.35),5.3,vec3(1.32,1.1,.77),n,v,shine);
        light+=lamp(vec3(-16.04,-1.39,2.29),5.8,vec3(.73,1.8,1.79),n,v,shine);
        light+=lamp(vec3(-11.78,-1.73,2.2),4.85,vec3(.46,1.47,1.51),n,v,shine);
        light+=lamp(vec3(-6.85,-1.95,2.2),4.72,vec3(2.,1.19,.48),n,v,shine);
      }else if(P.x< -27.46){
         light+=lamp(vec3(-29.4,cameraPosition.y+.96,16.),5.,vec3(1.7,1.64,1.29),n,v,shine);
      }else if(P.x< -9.96){
         float lz=P.z<13.6?11.4:(P.z>18.4?20.6:16.);
         light+=lamp(vec3(-23.,-1.06,lz),7.,vec3(1.86,1.19,.59),n,v,shine);
         light+=lamp(vec3(-15.,-1.06,lz),7.,vec3(.64,1.49,1.65),n,v,shine);
         light+=lamp(vec3(-10.8,-1.8,16.),4.6,vec3(1.7,.64,.22),n,v,shine);
      }else{
         float lz=clamp(floor((P.z+8.75)/4.5)*4.5-6.5,-6.5,16.);
         float lx=P.z< -4.95?clamp(floor((P.x+5.25)/4.5)*4.5-3.,-3.,6.):(P.z>14.45?max(-8.,P.x):-3.);
         light+=lamp(vec3(lx,-1.45,lz),5.9,vec3(.78,1.42,1.58),n,v,shine);
         light+=lamp(vec3(-3.,-2.1,4.75),6.,vec3(1.87,.65,.2),n,v,shine);
      }
    }
    light+=lamp(pulse,5.,vec3(.32,.78,1.)*flash*2.,n,v,shine);
  }
  vec3 outColor=col*light*(1.+grain);
  float spec=pow(max(dot(reflect(-moon,n),v),0.),14.);
  outColor+=vec3(.48,.64,.82)*((.21*spec+.128*rim)*shine+window*(.5+n.y*.3));
  if(type==7.||type==8.)outColor+=vec3(.18,.2,.215)*rim+col*(.12+max(0.,n.x)*.39)*vec3(1.,.66,.4);
  if(type==10.){
    vec2 stream=vec2(P.x+t*.47,P.z);
    float ripple=ns(stream*vec2(.77,3.6)+.16*ns(P.xz*1.7-vec2(t*.23,0.)));
    float glint=smoothstep(.54,.72,ripple);
    outColor=vec3(.058,.14,.14)+light*vec3(.11,.29,.27)*(.34+glint)+vec3(.19,.34,.36)*glint;
  }
  if(type==11.)outColor=col*(.77+.21*sin(t*14.+P.x*28.)+.13*sin(t*28.+P.x*4.));
  if(type==5.)outColor=col;
  if(type==6.)outColor=col*(.89+grain*.23);
  if(type==4.){
    float occ=texture2D(ao,footprint).r;
    float damp=smoothstep(.21,.69,rough.r*.29+dirt*.65+fine.r*.11);
    float puddle=smoothstep(.49,.59,dirt*.58+rough.r*.4+fine.r*.13);
    vec2 s=clipPos.xy/clipPos.w*vec2(.5,-.5)+.5;
    float rn=ns(p*vec2(.43,1.75)+vec2(0.,t*.048));
    vec2 jitter=(fine.gb-.5)*.037+(rough.gb-.5)*.024+vec2(0.,rn-.5)*.043;
    s+=jitter*(1.3-puddle*.94)*min(1.,6./max(dist,.1));
    vec3 refl=texture2D(mirror,clamp(s,.002,.998)).rgb;
    float amt=(.14+.2*damp+.24*puddle+.15*rim)*(.66+.34*wet);
    outColor=mix(outColor,refl,amt*reflectOn);
    outColor+=light*vec3(.037,.041,.045)*damp;
    vec3 wetGlow=vec3(1.,.69,.28)*(streak(vec3(3.47,1.11,4.22),v,rn)+streak(vec3(5.23,1.11,4.22),v,rn))
        +vec3(1.,.25,.035)*(streak(vec3(-3.65,2.,-7.2),v,rn)*flick+streak(vec3(8.,5.,-3.),v,rn))
        +vec3(.06,.55,.61)*streak(vec3(-8.51,3.45,2.),v,rn);
    outColor+=wetGlow*(.12+fine.g*.38+puddle*.39)*(.81-.51*reflectOn);
    outColor*=.23+.77*occ;
  }
  if(hand<.5){
    if(P.y>-.1 && P.y<.239 && n.y>.74 && type!=4. && type!=5.){
      outColor+=bounce*(.055+.11*rim)*(.46+rough.r);
      outColor*=.3+.7*texture2D(ao,footprint).r;
    }
    float haze=(1.-exp(-max(0.,dist-2.2)*.027))*(.93+.13*ns(P.xz*.027));
    vec3 fog=mix(vec3(.31,.385,.47),vec3(.53,.60,.66),smoothstep(4.,34.,P.y));
    outColor=mix(outColor,fog,haze*(type==5.?.58:.96));
  }
  gl_FragColor=vec4(outColor,1.);
}`
export function surface(texture: T.Texture, noise: T.Texture, reflection: T.Texture) {
  return new T.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      noiseMap: { value: noise },
      ao: { value: occlusion() },
      spill: { value: spill() },
      atlas: { value: texture },
      mirror: { value: reflection },
      reflectOn: { value: 1 },
      wet: { value: 1 },
      flash: { value: 0 },
      hand: { value: 0 },
      t: { value: 0 },
      pulse: { value: new T.Vector3() },
    },
  })
}
export function sky(noise: T.Texture) {
  const mat = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { noiseMap: { value: noise } },
    vertexShader: `varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D noiseMap;varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      vec2 st=d.xz/max(.05,d.y+.18);
      float n=texture2D(noiseMap,st*.18).r+.3*texture2D(noiseMap,st*.58).r;
      vec3 a=mix(vec3(.58,.64,.7),vec3(.073,.115,.2),smoothstep(.0,.95,d.y));
      gl_FragColor=vec4(a*(.74+n*.32),1.);
    }`,
  })
  const mesh = new T.Mesh(new T.SphereGeometry(104, 32, 18), mat)
  mesh.renderOrder = -1
  return mesh
}
