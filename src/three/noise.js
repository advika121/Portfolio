// Lightweight deterministic value noise (no external deps) — good enough for
// terrain displacement and rock jitter, not for anything that needs true Perlin quality.
function hash(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

export function valueNoise2D(x, y) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi

  const tl = hash(xi, yi)
  const tr = hash(xi + 1, yi)
  const bl = hash(xi, yi + 1)
  const br = hash(xi + 1, yi + 1)

  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)

  return lerp(lerp(tl, tr, u), lerp(bl, br, u), v)
}
