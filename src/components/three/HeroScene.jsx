import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import HoloGlobe from './HoloGlobe'
import OrbitRings from './OrbitRings'

export default function HeroScene() {
  const animate = !useReducedMotion()
  const touchScreen = window.matchMedia('(pointer: coarse)').matches

  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 1.5]}>
      <HoloGlobe animate={false} />
      <OrbitRings animate={animate} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={!touchScreen}
        autoRotate={animate}
        autoRotateSpeed={1.2}
      />
    </Canvas>
  )
}