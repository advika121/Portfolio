import * as THREE from 'three'

let cachedGradientMap = null

// Builds a small 3-stop gradient texture so MeshToonMaterial gets a cel-shaded look
// without needing an external image asset.
export function getToonGradientMap() {
  if (cachedGradientMap) return cachedGradientMap

  const size = 4
  const data = new Uint8Array([64, 64, 64, 255, 130, 130, 130, 255, 190, 190, 190, 255, 255, 255, 255, 255])
  const texture = new THREE.DataTexture(data, size, 1, THREE.RGBAFormat)
  texture.needsUpdate = true
  texture.magFilter = THREE.NearestFilter
  texture.minFilter = THREE.NearestFilter

  cachedGradientMap = texture
  return texture
}
