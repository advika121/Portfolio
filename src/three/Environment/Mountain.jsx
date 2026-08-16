import { useMemo } from 'react'
import * as THREE from 'three'
import { valueNoise2D } from '../noise.js'
import { getToonGradientMap } from '../toonMaterial.js'

export default function Mountain({ position = [0, 0, -145] }) {
  const gradientMap = useMemo(() => getToonGradientMap(), [])

  const geometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(26, 58, 7, 4)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = pos.getZ(i)
      const jitter = valueNoise2D(x * 0.08, z * 0.08) * 4
      pos.setX(i, x + jitter)
      pos.setZ(i, z + jitter * 0.6)
      if (y > 18) {
        pos.setY(i, y + valueNoise2D(x, z) * 2)
      }
    }
    geo.computeVertexNormals()
    return geo
  }, [])

  return (
    <group position={position}>
      <mesh geometry={geometry} position={[0, 25, 0]} castShadow>
        <meshToonMaterial color="#5a4a4f" gradientMap={gradientMap} flatShading />
      </mesh>
      <mesh position={[0, 44, 0]} scale={[0.55, 0.4, 0.55]}>
        <coneGeometry args={[16, 20, 7]} />
        <meshToonMaterial color="#e8e4ea" gradientMap={gradientMap} flatShading />
      </mesh>
    </group>
  )
}
