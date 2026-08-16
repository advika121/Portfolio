import * as THREE from 'three'

// Battlefield run path: start behind camera, weave through the arena, end at the mountain.
// Control points are hand-placed for a gentle S-curve so the chase camera has something to do.
const controlPoints = [
  new THREE.Vector3(0, 0, 20),
  new THREE.Vector3(-3, 0, 5),
  new THREE.Vector3(4, 0, -15),
  new THREE.Vector3(-4, 0, -35),
  new THREE.Vector3(2, 0, -55),
  new THREE.Vector3(0, 0, -75),
  new THREE.Vector3(0, 0, -95),
]

export const runPath = new THREE.CatmullRomCurve3(controlPoints, false, 'catmullrom', 0.5)

// Checkpoints share the same 0..1 progress domain as the scroll-driven path.
export const checkpoints = [
  { id: 'about', label: 'About Me', progress: 0.15 },
  { id: 'skills', label: 'Skills', progress: 0.35 },
  { id: 'experience', label: 'Experience', progress: 0.55 },
  { id: 'projects', label: 'Projects', progress: 0.75 },
  { id: 'contact', label: 'Contact', progress: 1.0 },
]

export function getActiveCheckpoint(progress) {
  let active = null
  for (const cp of checkpoints) {
    if (progress >= cp.progress - 0.02) active = cp
  }
  return active
}

export function getUnlockedIds(progress) {
  return checkpoints.filter((cp) => progress >= cp.progress - 0.02).map((cp) => cp.id)
}

export function getPathPoint(t, target = new THREE.Vector3()) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1)
  return runPath.getPointAt(clamped, target)
}

export function getPathTangent(t, target = new THREE.Vector3()) {
  const clamped = THREE.MathUtils.clamp(t, 0.0001, 0.9999)
  return runPath.getTangentAt(clamped, target)
}
