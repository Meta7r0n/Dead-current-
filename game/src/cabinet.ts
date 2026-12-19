import * as T from 'three'
import { Batch, canvas } from './art.ts'
import { jukebox, ground } from './block.ts'

const pi = Math.PI
const chrome = 0xe6f3f5,
  gold = 0xffc165,
  bakelite = 0x271819,
  walnut = 0x853924,
  ebony = 0x12171d,
  aqua = 0x43f6df,
  flame = 0xff872f,
  cream = 0xffebbc
const WOOD = 1,
  MIRROR = 2,
  TUBE = 3,
  GRILLE = 4,
  DISC = 5,
  CELL = 7

// A dedicated texture preserves the lettering even on the smaller mobile street atlas.
function lettering() {
  const ctx = canvas(1024, 512)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  function strip(y: number, h: number, mid: string, edge: string) {
    const g = ctx.createLinearGradient(0, y, 0, y + h)
    g.addColorStop(0, edge)
    g.addColorStop(0.47, mid)
    g.addColorStop(1, edge)
    ctx.fillStyle = g
    ctx.fillRect(0, y, 1024, h)
  }
  strip(0, 199, '#034341', '#02171d')
  ctx.fillStyle = '#e2fff2'
  ctx.shadowColor = '#1dfde3'
  ctx.shadowBlur = 18
  ctx.font = 'italic bold 162px Georgia,serif'
  ctx.fillText('Night Owl', 512, 103, 770)
  ctx.shadowBlur = 0
  for (const x of [72, 952]) {
    ctx.fillStyle = '#ffce72'
    ctx.font = '74px serif'
    ctx.fillText('✦', x, 100)
  }
  strip(202, 152, '#fff3c7', '#e29f59')
  ctx.fillStyle = '#7f231d'
  ctx.fillRect(10, 213, 105, 130)
  ctx.fillStyle = '#fff1c3'
  ctx.font = 'bold 62px Arial,sans-serif'
  ctx.fillText('A1', 62, 280)
  ctx.fillStyle = '#341a19'
  ctx.font = 'bold 69px Arial,sans-serif'
  ctx.fillText('STRATOSPHERIC DOGFIGHT', 566, 255, 850)
  ctx.font = 'bold 38px monospace'
  ctx.fillText('T R O N N A L D    /    3 : 0 2', 566, 316)
  strip(358, 154, '#b73528', '#641817')
  ctx.fillStyle = '#ffebb6'
  ctx.font = 'bold 101px Georgia,serif'
  ctx.fillText('45', 512, 440)
  const tex = new T.CanvasTexture(ctx.canvas)
  tex.anisotropy = 4
  return tex
}

// The cabinet is drawn in two batches. The chrome reflects a stylised diner
// horizon, and the frosted tubes and meter cells share a bass envelope.
const vertexShader = `
attribute vec4 coat;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  paint=coat; st=uv; P=position;
  N=normalize(mat3(modelMatrix)*normal);
  W=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`
const fragmentShader = `
uniform sampler2D artwork,noiseMap;
uniform float beat,running,playhead,flash;
varying vec4 paint;
varying vec3 N,P,W;
varying vec2 st;
void main(){
  vec3 v=normalize(cameraPosition-W), n=normalize(N), r=reflect(-v,n);
  float facing=max(dot(n,v),0.), k=floor(paint.a+.5);
  vec2 p=vec2(P.x+P.z*.8,P.y);
  float dust=texture2D(noiseMap,p*1.47).g-.5;
  float key=max(0.,dot(n,normalize(vec3(.35,.86,-.55))));
  vec3 c=paint.rgb*(.44+.65*key+.11*dust);
  float glint=pow(max(0.,1.-abs(r.y-.54)),25.)+.6*pow(max(0.,1.-abs(r.y+.34)),36.);
  float rim=pow(1.-facing,2.);
  if(k==1.){
    float grain=texture2D(noiseMap,vec2(p.x*1.23+.015*sin(p.y*12.),p.y*.063)).r;
    c*=.65+.66*grain+.09*sin(187.*grain);
    c+=vec3(.26,.16,.11)*(rim+.45*glint);
  }else if(k==2.){
    float h=r.y+.18*sin(4.*r.x)+.09*r.z;
    vec3 sky=mix(vec3(.32,.18,.15),vec3(.5,.77,.79),smoothstep(-.15,.04,h));
    sky+=vec3(.46)*smoothstep(.31,.8,h);
    sky*=.34+.66*smoothstep(.0,.092,abs(h-.09));
    c=paint.rgb*(sky+.86*glint+.32*rim+.135+.17*dust);
  }else if(k==3.){
    float phase=abs(P.x)*6.+P.y*2.7;
    float shine=.64+.27*facing+.15*abs(sin(phase))+.1*dust;
    float move=running*(.13+.18*sin(phase-playhead*3.6)+.42*beat);
    c=paint.rgb*(shine+move)+vec3(.4,.37,.26)*pow(facing,8.)*(.55+move);
  }else if(k==4.){
    vec2 weave=vec2(p.x+p.y,p.x-p.y)*93.;
    float grain=.5+.5*cos(weave.x*6.283)*cos(weave.y*6.283);
    float cloth=mix(grain,.45,smoothstep(.18,.7,length(fwidth(weave))));
    float d=length(vec2(P.x,P.y-.485));
    c=vec3(.078,.058,.047)+vec3(.41,.26,.12)*cloth*(.4+smoothstep(.216,.236,d));
    c+=vec3(.88,.35,.08)*(.17+.68*beat)*(1.-smoothstep(.015,.07,abs(d-.19)));
  }else if(k==5.){
    float radius=length(P.xy);
    float grooves=.5+.5*sin(radius*1480.);
    float arc=pow(abs(dot(normalize(P.xy+.0001),normalize(vec2(.4+v.x,1.+v.y)))),12.);
    c=vec3(.038,.037,.058)+vec3(.1,.19,.2)*(arc+.24*grooves)+.13*glint;
    c+=.06*sin(165.*radius)*arc;
  }else if(k==6.){
    c=texture2D(artwork,st).rgb*(.98+.07*dust);
  }else if(k==7.){
    float threshold=abs(P.x)/.376;
    float on=step(threshold,.09+running*(.21+beat*.72+.086*sin(playhead*12.)));
    c=paint.rgb*(.17+.91*on);
  }
  c+=vec3(.43,.72,.9)*flash*key;
  float fog=1.-exp(-max(0.,length(cameraPosition-W)-2.2)*.027);
  gl_FragColor=vec4(mix(c,vec3(.31,.385,.47),fog),1.);
}`

export function buildJukebox(
  world: T.Scene,
  street: T.ShaderMaterial,
  glow: (x: number, y: number, z: number, size: number, color: number, strength?: number) => void,
) {
  const { x, z } = jukebox
  const mat = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      artwork: { value: lettering() },
      noiseMap: street.uniforms.noiseMap,
      flash: street.uniforms.flash,
      running: { value: 0 },
      beat: { value: 0 },
      playhead: { value: 0 },
    },
  })
  const cabinet = new T.Group()
  cabinet.position.set(x, ground(x), z)
  cabinet.rotation.y = pi
  world.add(cabinet)
  const b = new Batch(),
    vinyl = new Batch()
  const disc = new T.CylinderGeometry(0.5, 0.5, 1, 64)
  function round(bat: Batch, x: number, y: number, z: number, r: number, d: number, color: number, kind = 0) {
    bat.shape(disc, x, y, z, 2 * r, d, 2 * r, color, kind, pi / 2)
  }
  const crown = 1.392
  function band(r: number, depth: number, size: number, color: number, kind: number, legs = true) {
    const curve = new T.TorusGeometry(r, size, 9, 54, pi)
    b.shape(curve, 0, crown, depth, 1, 1, 1, color, kind)
    if (legs)
      for (const s of [-1, 1])
        b.c(s * r, (crown + 0.14) / 2, depth, 2 * size, crown - 0.14, 2 * size, color, kind)
  }
  function circ(y: number, d: number, r: number, size: number, color: number, kind: number) {
    b.shape(new T.TorusGeometry(r, size, 8, 54), 0, y, d, 1, 1, 1, color, kind)
  }
  // Laminated walnut case, stepped kick plate and concentric metal mouldings.
  b.b(0, 0.74, -0.045, 1.092, 1.304, 0.693, walnut, WOOD)
  round(b, 0, crown, -0.045, 0.546, 0.692, walnut, WOOD)
  b.b(0, 0.057, 0, 1.032, 0.114, 0.747, ebony)
  for (const [h, w, d, color] of [
    [0.115, 1.136, 0.783, chrome],
    [0.159, 1.146, 0.808, bakelite],
    [0.197, 1.118, 0.8, gold],
  ]) {
    b.b(0, h, 0, w, 0.044, d, color, color === bakelite ? WOOD : MIRROR)
  }
  b.b(0, 0.8, 0.307, 1.017, 1.23, 0.037, ebony)
  round(b, 0, crown, 0.303, 0.528, 0.043, ebony)
  band(0.541, 0.319, 0.019, chrome, MIRROR)
  band(0.512, 0.332, 0.013, gold, MIRROR)
  band(0.47, 0.334, 0.039, aqua, TUBE)
  band(0.419, 0.345, 0.015, chrome, MIRROR)
  band(0.39, 0.344, 0.014, flame, TUBE)
  band(0.366, 0.345, 0.01, gold, MIRROR)
  for (const s of [-1, 1]) {
    for (const y of [0.249, 0.275, 0.865, 1.061, 1.386]) {
      b.b(0.464 * s, y, 0.346, 0.194, y === 0.249 ? 0.072 : 0.023, 0.09, chrome, MIRROR)
    }
    b.b(0.465 * s, 0.882, 0.344, 0.156, 0.259, 0.084, walnut, WOOD)
    for (let i = 0; i < 5; i++) b.b(0.465 * s, 0.832 + i * 0.037, 0.395, 0.126, 0.014, 0.025, gold, MIRROR)
    for (const j of [-1, 1]) b.b(s * 0.546, 0.766, j * 0.225, 0.015, 1.101, 0.022, gold, MIRROR)
    for (let i = 0; i < 7; i++) b.b(s * 0.547, 0.36 + 0.046 * i, -0.077, 0.018, 0.021, 0.34, ebony)
    for (const h of [0.235, 0.847, 1.292])
      for (const d of [-0.27, 0.27]) b.s(s * 0.549, h, d, 0.025, 0.034, 0.034, chrome, MIRROR)
  }
  // Split the crown into three sections with fluted ferrules and a central fin.
  for (const a of [-1.23, -0.74, 0, 0.74, 1.23]) {
    for (const offset of [-0.025, 0, 0.025]) {
      const u = a + offset
      b.b(
        0.459 * Math.sin(u),
        crown + 0.459 * Math.cos(u),
        0.365,
        0.012,
        0.176,
        0.058,
        offset === 0 ? gold : chrome,
        MIRROR,
        0,
        0,
        -u,
      )
    }
  }
  for (let j = -2; j <= 2; j++)
    b.b(j * 0.026, 1.88, 0.395, 0.021, 0.137 - 0.031 * Math.abs(j), 0.04, gold, MIRROR)
  // Recessed player, grooved single and a cantilever tonearm.
  const cy = 1.318
  round(b, 0, cy, 0.329, 0.311, 0.027, 0x093b38)
  circ(cy, 0.346, 0.305, 0.013, gold, MIRROR)
  circ(cy, 0.347, 0.284, 0.009, aqua, TUBE)
  round(b, 0, cy, 0.345, 0.272, 0.025, ebony)
  round(vinyl, 0, 0, 0, 0.255, 0.018, ebony, DISC)
  round(vinyl, 0, 0, 0.012, 0.096, 0.01, 0xda3822)
  round(vinyl, 0, 0, 0.02, 0.082, 0.008, 0xed5732)
  for (const side of [-1, 1])
    for (let k = 0; k < 3; k++)
      vinyl.b(0, side * (0.045 + k * 0.009), 0.027, 0.092 - k * 0.015, 0.004, 0.005, cream)
  vinyl.label(0, 0.009, 0.029, 0.127, 0.055, [0.385, 0.001, 0.23, 0.295])
  round(vinyl, 0, 0, 0.034, 0.012, 0.012, gold, MIRROR)
  const record = vinyl.mesh(mat)
  record.position.set(0, cy, 0.369)
  cabinet.add(record)
  round(b, 0.279, 1.473, 0.373, 0.053, 0.082, chrome, MIRROR)
  round(b, 0.279, 1.473, 0.415, 0.032, 0.015, bakelite)
  b.line([0.279, 1.473, 0.431], [0.223, 1.304, 0.432], 0.018, chrome, MIRROR)
  b.line([0.223, 1.304, 0.432], [0.148, 1.227, 0.424], 0.018, chrome, MIRROR)
  b.b(0.149, 1.227, 0.422, 0.044, 0.078, 0.032, cream, 0, 0, 0, -0.81)
  b.b(0.133, 1.211, 0.438, 0.043, 0.02, 0.013, 0xa22314, 0, 0, 0, -0.81)
  // Enamel crest, backlit song card, music meter and piano selector keys.
  b.b(0, 1.655, 0.359, 0.562, 0.126, 0.065, gold, MIRROR)
  b.label(0, 1.655, 0.409, 0.541, 0.104, [0, 0.615, 1, 0.38])
  for (const s of [-1, 1])
    for (let k = 0; k < 3; k++) {
      b.b(s * (0.291 - 0.019 * k), 1.608 + k * 0.036, 0.39, 0.041 - k * 0.009, 0.013, 0.023, chrome, MIRROR)
    }
  b.b(0, 0.977, 0.356, 0.823, 0.198, 0.123, walnut, WOOD)
  b.b(0, 0.981, 0.414, 0.789, 0.164, 0.036, gold, MIRROR)
  b.label(0, 0.988, 0.437, 0.745, 0.118, [0, 0.315, 1, 0.283])
  b.b(0, 0.897, 0.408, 0.782, 0.058, 0.077, ebony)
  for (let i = -12; i <= 12; i++)
    b.b(i * 0.03, 0.897, 0.45, 0.022, 0.03, 0.014, Math.abs(i) > 9 ? flame : aqua, CELL)
  b.b(0, 0.808, 0.387, 0.792, 0.113, 0.15, chrome, MIRROR)
  b.b(0, 0.822, 0.454, 0.752, 0.081, 0.056, ebony)
  for (let i = -8; i <= 8; i++) {
    b.b(i * 0.043, 0.823, 0.488, 0.037, 0.058, 0.072, (i + 8) % 5 === 0 ? 0xb5261d : cream, 0, -0.32)
  }
  // Recessed woven cloth, three-dimensional diamond grille and coin hardware.
  b.b(0, 0.482, 0.332, 0.697, 0.56, 0.02, ebony, GRILLE)
  for (const s of [-1, 1]) {
    b.b(s * 0.348, 0.482, 0.342, 0.027, 0.579, 0.048, gold, MIRROR)
    for (let i = -5; i <= 5; i++) {
      const m = i * 0.117,
        y0 = Math.max(-0.273, -0.335 - m),
        y1 = Math.min(0.273, 0.335 - m)
      b.line([s * (m + y0), 0.484 + y0, 0.356], [s * (m + y1), 0.484 + y1, 0.356], 0.009, gold, MIRROR, true)
    }
    for (let j = 0; j < 2; j++)
      b.b(s * (0.292 + j * 0.031), 0.485, 0.374, 0.015, 0.554, 0.041, chrome, MIRROR)
    round(b, 0.459 * s, 0.703, 0.376, 0.055, 0.048, chrome, MIRROR)
    round(b, 0.459 * s, 0.703, 0.403, 0.04, 0.015, gold, MIRROR)
    b.b(0.459 * s, 0.703, 0.415, 0.012, 0.056, 0.01, ebony)
  }
  round(b, 0, 0.487, 0.369, 0.085, 0.051, chrome, MIRROR)
  round(b, 0, 0.487, 0.402, 0.072, 0.021, 0x1d2e36)
  circ(0.487, 0.418, 0.061, 0.006, flame, TUBE)
  for (let i = -2; i <= 2; i++)
    b.b(i * 0.015, 0.487, 0.421, 0.009, 0.078 - Math.abs(i) * 0.021, 0.015, gold, MIRROR)
  cabinet.add(b.mesh(mat))
  for (const s of [-1, 1]) glow(x + s * 0.469, 1.326, z - 0.419, 0.71, aqua, 0.19)
  glow(x, 2.02, z - 0.411, 0.89, aqua, 0.24)
  return (playing: boolean, time: number, beat: number) => {
    mat.uniforms.running.value = +playing
    mat.uniforms.playhead.value = time
    mat.uniforms.beat.value = beat
    record.rotation.z = -((time * 0.75) % 1) * 2 * pi
  }
}
