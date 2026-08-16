import { valueNoise2D } from './noise.js'

// Terrain.jsx displaces its plane in local space, then offsets the mesh to
// this world position — callers here pass world coordinates, so the offset
// has to be undone before sampling the same noise the mesh uses.
export const TERRAIN_WORLD_OFFSET = { x: 0, z: -60 }

export function getTerrainHeight(worldX, worldZ) {
  const x = worldX - TERRAIN_WORLD_OFFSET.x
  const z = worldZ - TERRAIN_WORLD_OFFSET.z
  const macro = valueNoise2D(x * 0.03, z * 0.03) * 2.4
  const micro = valueNoise2D(x * 0.12, z * 0.12) * 0.4
  return macro + micro
}
