import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { accent, light } from '../../data/palette'

function Ring({ tilt, speed, animate }) {
  const spin = useRef()
  useFrame((_, delta) => {
    if (animate) spin.current.rotation.z += delta * speed
  })

  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[1.5, 0.006, 8, 100]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        <mesh position={[1.5, 0, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color={light} />
        </mesh>
      </group>
    </group>
  )
}

export default function OrbitRings({ animate }) {
  return (
    <>
      <Ring tilt={[1.3, 0.3, 0]} speed={0.3} animate={animate} />
      <Ring tilt={[1.8, -0.4, 0]} speed={-0.2} animate={animate} />
    </>
  )
}