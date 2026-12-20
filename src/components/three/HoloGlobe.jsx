import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { geoEquirectangular, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/land-110m.json'
import { slate, light } from '../../data/palette'

function landDots(total = 14000) {
  const canvas = document.createElement('canvas')
  canvas.width = 360
  canvas.height = 180
  const ctx = canvas.getContext('2d')
  const map = geoEquirectangular().scale(360 / (2 * Math.PI)).translate([180, 90])
  ctx.beginPath()
  geoPath(map, ctx)(feature(world, world.objects.land))
  ctx.fill()
  const pixels = ctx.getImageData(0, 0, 360, 180).data

  const dots = []
  for (let i = 0; i < total; i++) {
    const y = 1 - (2 * (i + 0.5)) / total
    const r = Math.sqrt(1 - y * y)
    const angle = i * 2.39996
    const x = r * Math.sin(angle)
    const z = r * Math.cos(angle)
    const lon = (Math.atan2(x, z) * 180) / Math.PI
    const lat = (Math.asin(y) * 180) / Math.PI
    const px = Math.min(359, Math.floor(lon + 180))
    const py = Math.min(179, Math.floor(90 - lat))
    if (pixels[(py * 360 + px) * 4 + 3] > 100) dots.push(x, y, z)
  }
  return new Float32Array(dots)
}

export default function HoloGlobe({ animate }) {
  const globe = useRef()
  const dots = useMemo(() => landDots(), [])

  useFrame((_, delta) => {
    if (animate) globe.current.rotation.y += delta * 0.12
  })

  return (
    <group ref={globe} rotation={[0, -0.5, 0]} scale={1.2}>
      <mesh scale={0.98}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color={slate} transparent opacity={0.6} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dots, 3]} />
        </bufferGeometry>
        <pointsMaterial color={light} size={0.03} />
      </points>
    </group>
  )
}