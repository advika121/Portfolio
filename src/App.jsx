import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './three/Scene.jsx'
import LoadingScreen from './ui/LoadingScreen.jsx'
import StartOverlay from './ui/StartOverlay.jsx'
import CheckpointPanel from './ui/CheckpointPanel.jsx'
import FallbackResume from './ui/FallbackResume.jsx'
import { usePortfolioStore } from './store/usePortfolioStore.js'
import { useWebGLSupport } from './hooks/useWebGLSupport.js'
import { useReducedMotion } from './hooks/useReducedMotion.js'
import { useIsMobile } from './hooks/useIsMobile.js'

export default function App() {
  const webglSupported = useWebGLSupport()
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const setIsMobile = usePortfolioStore((s) => s.setIsMobile)
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion)
  const setWebglSupported = usePortfolioStore((s) => s.setWebglSupported)
  const manualFallback = usePortfolioStore((s) => s.manualFallback)
  const setManualFallback = usePortfolioStore((s) => s.setManualFallback)

  useEffect(() => setIsMobile(isMobile), [isMobile, setIsMobile])
  useEffect(() => setReducedMotion(reducedMotion), [reducedMotion, setReducedMotion])
  useEffect(() => setWebglSupported(webglSupported), [webglSupported, setWebglSupported])

  const useFallback = !webglSupported || reducedMotion || manualFallback

  if (useFallback) {
    return (
      <>
        <FallbackResume />
        {webglSupported && !reducedMotion && (
          <button type="button" className="mode-toggle" onClick={() => setManualFallback(false)}>
            Enter 3D Experience
          </button>
        )}
      </>
    )
  }

  return (
    <div className="app-root">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.3] : [1, 2]}
        camera={{ position: [0, 3, 24], fov: 45, near: 0.1, far: 300 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <LoadingScreen />
      <StartOverlay />
      <CheckpointPanel />

      <button type="button" className="mode-toggle" onClick={() => setManualFallback(true)}>
        View as Text Resume
      </button>
    </div>
  )
}
