import { Batch, GLASS, STONE, LIT, type Vec } from './art.ts'
const pi = Math.PI,
  trim = 0x20252a,
  chromium = 0x818a8e,
  rubber = 0x12171b
// Original late-century saloon. The beltline, bonnet, roof and fenders have separate silhouettes.
export function saloon(b: Batch, paint: number, burnt: boolean, plate: number[]) {
  const window = burnt ? 0x131b1f : 0x172633,
    metal = burnt ? 0x544d49 : chromium
  const shell = burnt ? STONE : 0
  const front: Vec = [0, 0, 1],
    top: Vec = [0, 1, 0]
  // Pressed body. Cross-sections run from the rear bumper to the nose.
  const ribs = [
    [-2.262, 0.786, 0.916],
    [-2.19, 0.92, 0.981],
    [-1.942, 0.975, 1.012],
    [-1.45, 1.001, 1.022],
    [-0.61, 1.018, 1.021],
    [0.76, 0.961, 1.02],
    [1.235, 0.941, 1.016],
    [1.97, 0.843, 0.995],
    [2.2, 0.771, 0.931],
    [2.255, 0.66, 0.843],
  ]
  for (let j = 1; j < ribs.length; j++) {
    const [z, y, w] = ribs[j - 1],
      [Z, Y, W] = ribs[j]
    b.panel([-0.79, y, z], [0.79, y, z], [0.79, Y, Z], [-0.79, Y, Z], top, paint, shell)
    for (const s of [-1, 1]) {
      const v: Vec = [s, 0.5, 0]
      b.panel(
        [0.79 * s, y, z],
        [s * w, y - 0.079, z],
        [s * W, Y - 0.079, Z],
        [0.79 * s, Y, Z],
        v,
        paint,
        shell,
      )
      b.panel(
        [s * w, y - 0.079, z],
        [s * w, 0.642, z],
        [s * W, 0.642, Z],
        [s * W, Y - 0.079, Z],
        v,
        paint,
        shell,
      )
      b.panel(
        [s * w, 0.642, z],
        [s * w * 0.955, 0.305, z],
        [s * W * 0.955, 0.305, Z],
        [s * W, 0.642, Z],
        v,
        paint,
        shell,
      )
      b.line([s * w, 0.648, z], [s * W, 0.648, Z], 0.024, trim, 0, true)
    }
  }
  b.b(0, 0.44, 0, 1.74, 0.43, 4.44, trim)
  b.b(0, 0.547, -2.231, 1.803, 0.494, 0.081, paint, shell)
  b.b(0, 0.507, 2.234, 1.696, 0.34, 0.084, paint, shell)
  b.b(0, 0.333, 0, 1.99, 0.116, 2.071, paint, shell)
  // Sloping glasshouse and roof crown.
  b.panel(
    [-0.946, 0.981, -1.552],
    [0.946, 0.981, -1.552],
    [0.787, 1.512, -0.807],
    [-0.787, 1.512, -0.807],
    [0, 1, -1],
    window,
    GLASS,
  )
  b.panel(
    [-0.938, 0.925, 1.209],
    [0.938, 0.925, 1.209],
    [0.782, 1.498, 0.411],
    [-0.782, 1.498, 0.411],
    [0, 1, 1],
    window,
    GLASS,
  )
  b.panel(
    [-0.787, 1.515, -0.807],
    [0.787, 1.515, -0.807],
    [0.782, 1.501, 0.411],
    [-0.782, 1.501, 0.411],
    top,
    paint,
    shell,
  )
  for (const s of [-1, 1]) {
    const outward: Vec = [s, 0, 0]
    b.panel(
      [s * 0.946, 0.981, -1.552],
      [s * 0.938, 0.925, 1.209],
      [s * 0.782, 1.498, 0.411],
      [s * 0.787, 1.512, -0.807],
      outward,
      window,
      GLASS,
    )
    b.panel(
      [s * 0.964, 0.951, -1.578],
      [s * 0.967, 0.937, -1.236],
      [s * 0.796, 1.515, -0.634],
      [s * 0.785, 1.517, -0.811],
      outward,
      paint,
      shell,
    )
    b.line([s * 0.954, 0.918, 1.232], [s * 0.78, 1.498, 0.41], 0.068, paint, 0, true)
    b.line([s * 0.958, 0.949, -1.57], [s * 0.786, 1.51, -0.796], 0.079, paint, 0, true)
    b.line([s * 0.787, 1.505, -0.814], [s * 0.782, 1.498, 0.401], 0.047, paint, 0, true)
    b.line([s * 0.956, 0.945, -0.345], [s * 0.789, 1.507, -0.255], 0.093, trim, 0, true)
    b.line([s * 0.955, 0.986, -1.53], [s * 0.955, 0.915, 1.23], 0.035, metal, 0, true)
    b.line([s * 0.969, 0.929, 1.24], [s * 0.969, 0.78, 2.07], 0.021, trim, 0, true)
    b.line([s * 0.56, 0.958, 1.16], [s * 0.72, 0.852, 1.958], 0.016, metal, 0, true)
    b.line([s * 0.177, 1.003, 1.143], [s * 0.74, 0.964, 1.123], 0.024, trim, 0, true)
    b.b(1.024 * s, 0.993, 0.88, 0.188, 0.062, 0.115, trim)
    b.b(1.13 * s, 1.042, 0.903, 0.166, 0.115, 0.165, paint, 0, 0, s * 0.14)
    b.b(1.13 * s, 1.046, 0.833, 0.154, 0.092, 0.032, metal, GLASS, 0, s * 0.14)
    for (const z of [-0.962, -0.32, 0.935]) {
      b.line([1.025 * s, 0.869, z], [1.024 * s, 0.673, z], 0.016, trim, 0, true)
      b.line([1.024 * s, 0.673, z], [0.984 * s, 0.364, z + 0.031], 0.014, trim, 0, true)
    }
    for (const z of [-0.765, -0.15]) b.b(1.028 * s, 0.797, z, 0.035, 0.044, 0.191, metal)
    for (const z of [-1.471, 1.388]) {
      b.c(1.016 * s, 0.4, z, 0.858, 0.044, 0.858, 0x0c1013, 0, 0, 0, pi / 2)
      const point = (u: number): Vec => [1.046 * s, 0.394 + Math.sin(u) * 0.437, z + Math.cos(u) * 0.437]
      for (let k = 0; k < 10; k++)
        b.line(point((k * pi) / 10), point(((k + 1) * pi) / 10), 0.044, paint, 0, true)
      b.c(0.982 * s, 0.377, z, 0.753, 0.201, 0.753, rubber, 0, 0, 0, pi / 2)
      b.c(1.088 * s, 0.377, z, 0.47, 0.024, 0.47, trim, 0, 0, 0, pi / 2)
      b.ring(1.104 * s, 0.377, z, 0.491, 0.491, 0.178, metal, 0, 0, pi / 2)
      b.c(1.127 * s, 0.377, z, 0.146, 0.047, 0.146, metal, 0, 0, 0, pi / 2)
      for (let i = 0; i < 7; i++) {
        const r = (2 * pi * i) / 7
        b.b(
          1.116 * s,
          0.377 + 0.125 * Math.sin(r),
          z + 0.125 * Math.cos(r),
          0.034,
          0.042,
          0.164,
          metal,
          0,
          -r,
        )
      }
    }
    // Recessed lamp clusters and bumper corners.
    b.b(s * 0.696, 0.675, 2.193, 0.539, 0.197, 0.128, trim, 0, 0, s * 0.256)
    b.b(s * 0.693, 0.679, 2.21, 0.525, 0.154, 0.131, burnt ? trim : 0xa8bfca, GLASS, 0, s * 0.256)
    b.b(s * 0.912, 0.68, 2.145, 0.066, 0.135, 0.151, burnt ? trim : 0xc06325, 0, 0, s * 0.256)
    b.b(s * 0.731, 0.789, -2.222, 0.434, 0.18, 0.11, trim, 0, 0, -s * 0.124)
    b.b(s * 0.731, 0.797, -2.237, 0.391, 0.14, 0.127, burnt ? trim : 0x8f271b, burnt ? 0 : LIT, 0, -s * 0.124)
    b.b(s * 0.714, 0.818, -2.304, 0.242, 0.031, 0.021, burnt ? trim : 0xe25a39, 0, 0, -s * 0.124)
  }
  b.b(0, 0.601, 2.253, 0.862, 0.327, 0.091, trim)
  for (let j = 0; j < 5; j++) b.b(0, 0.518 + j * 0.051, 2.301, 0.838, 0.019, 0.031, metal)
  b.b(0, 0.38, 2.262, 1.79, 0.176, 0.161, paint, shell)
  b.b(0, 0.413, -2.268, 1.884, 0.171, 0.146, paint, shell)
  b.b(0, 0.29, 2.297, 1.708, 0.073, 0.091, trim)
  b.b(0, 0.281, -2.248, 1.645, 0.086, 0.101, trim)
  b.b(0, 0.763, -2.279, 0.974, 0.045, 0.03, metal)
  if (!burnt) {
    b.label(0, 0.426, 2.349, 0.407, 0.152, plate)
    b.label(0, 0.612, -2.282, 0.438, 0.16, plate, pi)
  } else {
    b.panel(
      [-0.7, 0.976, 1.169],
      [-0.467, 1.352, 0.651],
      [-0.214, 1.41, 0.558],
      [-0.258, 0.967, 1.171],
      front,
      0x0c1117,
    )
  }
}
