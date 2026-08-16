import { useMemo } from 'react'
import * as THREE from 'three'
import { getToonGradientMap } from '../toonMaterial.js'
import { getTerrainHeight, TERRAIN_WORLD_OFFSET } from '../terrainHeight.js'

export default function Terrain({ isMobile = false }) {
  const segments = isMobile ? 48 : 96

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(160, 320, segments, segments)
    geo.rotateX(-Math.PI / 2)

    const position = geo.attributes.position
    for (let i = 0; i < position.count; i += 1) {
      const localX = position.getX(i)
      const localZ = position.getZ(i)
      const worldX = localX + TERRAIN_WORLD_OFFSET.x
      const worldZ = localZ + TERRAIN_WORLD_OFFSET.z
      position.setY(i, getTerrainHeight(worldX, worldZ))
    }
    geo.computeVertexNormals()
    return geo
  }, [segments])

  const gradientMap = useMemo(() => getToonGradientMap(), [])

  return (
    <mesh geometry={geometry} receiveShadow position={[TERRAIN_WORLD_OFFSET.x, 0, TERRAIN_WORLD_OFFSET.z]}>
      <meshToonMaterial color="#3a2f2a" gradientMap={gradientMap} />
    </mesh>
  )
}
