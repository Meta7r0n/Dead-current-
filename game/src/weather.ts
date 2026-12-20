import * as T from 'three'
import { props, random } from './sim.ts'
import type { Glow } from './city.ts'

export function weather(world: T.Scene, noise: T.Texture, glows: Glow[], compact = false) {
  const rng = random(451)
  const clock = { value: 0 },
    rainOn = { value: 1 }
  const fx: number[][] = [],
    mist: number[][] = []
  function particle(
    type: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    color: number,
    a: number,
  ) {
    const array = type === 2 || type === 4 ? mist : fx
    array.push([
      x,
      y,
      z,
      w,
      h,
      (color >> 16) / 255,
      ((color >> 8) & 255) / 255,
      (color & 255) / 255,
      a,
      type,
      rng(),
      rng(),
    ])
  }
  for (const { x, y, z, size, color, strength } of glows) {
    particle(0, x, y, z, size, size, color, strength)
    if (strength > 0.72) particle(0, x, y, z, size * 1.4, size * 0.097, color, strength * 0.5)
  }
  for (const { x, z, kind } of props)
    if (kind === 'wreck') {
      for (let j = 0; j < (compact ? 48 : 85); j++) {
        const w = 0.38 + rng() * 1.42
        particle(
          1,
          x + rng() * 1.63 - 0.815,
          1.02,
          z + 1.61 + (rng() - 0.5) * 1.29,
          w,
          w * (1.2 + rng()),
          0xff6007,
          0.88,
        )
      }
      for (let j = 0; j < (compact ? 18 : 32); j++)
        particle(2, x + rng() - 0.5, 2.02, z + 1.62, 2 + rng() * 2, 3.5 + rng() * 2, 0x2a272c, 0.43)
      for (let j = 0; j < (compact ? 44 : 88); j++)
        particle(3, x + rng() * 2 - 1, 1, z + 1.65, 0.024, 0.11, 0xffb22a, 0.98)
      particle(0, x, 2, z + 2.49, 9, 9, 0xff4d0a, 0.65)
      particle(0, x, 1.55, z + 2.49, 4, 4, 0xff600b, 0.8)
    }
  for (let i = 0; i < (compact ? 16 : 28); i++)
    particle(
      4,
      rng() * 18 - 9,
      0.39 + rng() * 1.7,
      rng() * 55 - 31,
      6 + rng() * 8,
      1 + rng() * 3,
      0x98aabd,
      0.19,
    )
  for (const list of [mist, fx]) {
    const shape = new T.InstancedBufferGeometry()
    const source = new T.PlaneGeometry(1, 1)
    shape.index = source.index
    shape.attributes = source.attributes
    const data = new T.InstancedInterleavedBuffer(new Float32Array(list.flat()), 12, 1)
    shape.setAttribute('origin', new T.InterleavedBufferAttribute(data, 3, 0))
    shape.setAttribute('size', new T.InterleavedBufferAttribute(data, 2, 3))
    shape.setAttribute('tint', new T.InterleavedBufferAttribute(data, 4, 5))
    shape.setAttribute('param', new T.InterleavedBufferAttribute(data, 3, 9))
    shape.instanceCount = list.length
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: list === fx ? T.AdditiveBlending : T.NormalBlending,
      uniforms: { t: clock, noiseMap: { value: noise } },
      vertexShader: `
      attribute vec3 origin,param;
      attribute vec2 size;
      attribute vec4 tint;
      varying vec4 colorFx;
      varying vec2 st;
      varying float type,age,seed;
      uniform float t;
      void main(){
        type=param.x;seed=param.y;
        vec3 p=origin;
        vec2 s=size;
        colorFx=tint;st=uv-.5;age=0.;
        if(type>0.5&&type<3.5){
          float speed=(type==2.?.18:type==1.?1.53:.56)*(.71+.41*param.z);
          age=fract(t*speed+seed);
          p.y+=age*(type==1.?1.3+param.z*2.1:type==2.?10.:6.5);
          p.x+=sin(age*5.+seed*8.)*age*.56+age*age*(type==2.?3.2:1.);
          if(type==1.)s*=1.-age*.81;
          if(type==2.)s*=.55+age*1.65;
          colorFx.a*=sin(3.14159*age);
        }
        if(type==4.)p.x+=sin(t*.37+seed*6.)*2.5;
        vec4 mv=viewMatrix*vec4(p,1.);
        mv.xy+=position.xy*s;
        colorFx.a*=smoothstep(.16,1.34,-mv.z)*(1.-smoothstep(16.,51.,-mv.z));
        gl_Position=projectionMatrix*mv;
      }`,
      fragmentShader: `
      varying vec4 colorFx;
      varying vec2 st;
      varying float type,age,seed;
      uniform float t;
      uniform sampler2D noiseMap;
      void main(){
        float d=dot(st,st)*4.;
        float s=max(0.,1.-d);
        vec4 c=colorFx;
        if(type==0.)c.a*=pow(s,4.)*.27+exp(-d*26.)*.64+exp(-d*196.)*.56;
        else if(type==3.)c.a*=s;
        else{
          float a=texture2D(noiseMap,st*.56+vec2(seed*3.,-t*(type==1.?.74:.074))).r;
          if(type==1.){
            c.rgb=mix(vec3(1.,.91,.37),vec3(1.,.14,.008),smoothstep(.04,.6,age+d*.21));
            c.a*=s*s*smoothstep(.17,.48,a*s)*.87;
          }else{
            if(type==2.)c.rgb+=vec3(.84,.25,.016)*max(0.,1.-age*4.);
            c.a*=s*s*a;
          }
        }
        gl_FragColor=c;
      }`,
    })
    const mesh = new T.Mesh(shape, material)
    mesh.frustumCulled = false
    mesh.renderOrder = list === fx ? 4 : 3
    world.add(mesh)
  }
  const lines: number[] = []
  for (let i = 0; i < (compact ? 1100 : 2600); i++) {
    const x = rng() * 32 - 16,
      y = rng() * 17,
      z = rng() * 32 - 16
    lines.push(x, y, z, x, y, z)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(lines, 3))
  const rain = new T.LineSegments(
    geo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { t: clock, amount: rainOn },
      vertexShader: `uniform float t,amount;
    varying float a;
    void main(){
      vec3 p=position;
      p.y=mod(p.y-t*12.,17.)+max(0.,cameraPosition.y-8.);
      p.xz=mod(p.xz-cameraPosition.xz+vec2(16.+t*1.48,16.),32.)-16.+cameraPosition.xz;
      float f=mod(float(gl_VertexID),2.);
      p+=vec3(-.041,.344,0.)*f;
      a=amount*(.14-.12*f)*smoothstep(.1,3.,distance(p,cameraPosition));
      bool shelter = p.x< -27.45 || p.x>27.48 || (abs(p.x)>9.96 && abs(p.x)<18.5) || (p.x>=18.5 && p.z<=-10. && p.z>=-24.);
      bool canopy = abs(p.x)>7.5 && abs(p.x)<10.35;
      if((p.x< -10. && p.x> -18.5 && p.z< -5. && p.z> -19. && p.y<11.5)||(shelter && p.y<7.1)||(canopy && p.y<4.21))a=0.;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `varying float a;void main(){gl_FragColor=vec4(.7,.82,.96,a);}`,
    }),
  )
  rain.frustumCulled = false
  rain.renderOrder = 7
  world.add(rain)
  return { clock, rain, rainOn }
}
