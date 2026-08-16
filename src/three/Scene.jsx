import { ScrollControls } from '@react-three/drei'
import ScrollRig from './ScrollRig.jsx'
import CameraRig from './CameraRig.jsx'
import SkyFog from './Environment/SkyFog.jsx'
import Terrain from './Environment/Terrain.jsx'
import Rocks from './Environment/Rocks.jsx'
import Mountain from './Environment/Mountain.jsx'
import { usePortfolioStore } from '../store/usePortfolioStore.js'

export default function Scene() {
  const isMobile = usePortfolioStore((s) => s.isMobile)

  return (
    <ScrollControls pages={5} damping={0.25}>
      <ScrollRig />
      <CameraRig />
      <SkyFog />
      <Terrain isMobile={isMobile} />
      <Rocks isMobile={isMobile} />
      <Mountain position={[0, 0, -145]} />
    </ScrollControls>
  )
}
