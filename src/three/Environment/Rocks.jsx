import { useMemo, useRef, useLayoutEffect } from 'react'
import * as THREE from 'three'
import { valueNoise2D } from '../noise.js'
import { getToonGradientMap } from '../toonMaterial.js'
import { getTerrainHeight } from '../terrainHeight.js'

export default function Rocks({ isMobile = false }) {
  const count = isMobile ? 30 : 70
  const meshRef = useRef()
  const gradientMap = useMemo(() => getToonGradientMap(), [])

  const transforms = useMemo(() => {
    const items = []
    for (let i = 0; i < count; i += 1) {
      const z = -10 - (i / count) * 190
      const side = i % 2 === 0 ? 1 : -1
      const x = side * (6 + valueNoise2D(i * 0.5, 0) * 22)
      const y = getTerrainHeight(x, z)
      const scale = 0.6 + valueNoise2D(i, i) * 1.6
      const rotation = valueNoise2D(i, 7) * Math.PI * 2
      items.push({ x, y, z, scale, rotation })
    }
    return items
  }, [count])

  useLayoutEffect(() => {
    if (!meshRef.current) return
    const dummy = new THREE.Object3D()
    transforms.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z)
      dummy.rotation.set(0, t.rotation, valueNoise2D(t.x, t.z) * 0.3)
      dummy.scale.setScalar(t.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [transforms])

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
      <meshToonMaterial color="#4a4038" gradientMap={gradientMap} flatShading />
    </instancedMesh>
  )
}
