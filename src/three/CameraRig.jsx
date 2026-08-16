import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePortfolioStore } from '../store/usePortfolioStore.js'
import { getPathPoint, getPathTangent } from './path.js'
import { getTerrainHeight } from './terrainHeight.js'

// First-person rig: the camera itself is "the runner" now, riding the same
// curve/checkpoint progress the old character used, at human eye height
// above the terrain surface.
const EYE_HEIGHT = 1.7
const LOOK_AHEAD = 4
const POSITION_SMOOTHING = 4
const ROTATION_SMOOTHING = 5
const UP = new THREE.Vector3(0, 1, 0)

export default function CameraRig() {
  const { camera } = useThree()
  const point = useRef(new THREE.Vector3())
  const tangent = useRef(new THREE.Vector3())
  const lookTarget = useRef(new THREE.Vector3())
  const lookMatrix = useRef(new THREE.Matrix4())
  const targetQuat = useRef(new THREE.Quaternion())

  useFrame((_, delta) => {
    const { progress } = usePortfolioStore.getState()
    getPathPoint(progress, point.current)
    getPathTangent(progress, tangent.current)
    point.current.y += getTerrainHeight(point.current.x, point.current.z) + EYE_HEIGHT

    const posSmoothing = 1 - Math.exp(-delta * POSITION_SMOOTHING)
    camera.position.lerp(point.current, posSmoothing)

    lookTarget.current.copy(point.current).addScaledVector(tangent.current, LOOK_AHEAD)
    lookTarget.current.y = getTerrainHeight(lookTarget.current.x, lookTarget.current.z) + EYE_HEIGHT

    lookMatrix.current.lookAt(camera.position, lookTarget.current, UP)
    targetQuat.current.setFromRotationMatrix(lookMatrix.current)
    const rotSmoothing = 1 - Math.exp(-delta * ROTATION_SMOOTHING)
    camera.quaternion.slerp(targetQuat.current, rotSmoothing)
  })

  return null
}
