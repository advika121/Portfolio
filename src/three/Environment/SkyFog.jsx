export default function SkyFog() {
  return (
    <>
      <color attach="background" args={['#2b1b1f']} />
      <fogExp2 attach="fog" args={['#3a2229', 0.012]} />
      <hemisphereLight args={['#ff8c5a', '#221016', 0.6]} />
      <directionalLight
        position={[-30, 40, 10]}
        intensity={2.2}
        color="#ffb385"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
      />
      <ambientLight intensity={0.35} color="#402030" />
    </>
  )
}
