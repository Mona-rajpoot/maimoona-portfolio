import { useEffect, useRef, useState } from 'react'
import { createMiloScene } from './milo3d'
import MiloFace from './MiloFace'

export default function MiloCanvas({ pose, mood, flying, dir, className = '' }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({
    pose,
    mood,
    flying,
    dir,
    look: { x: 0, y: 0 },
    reduced: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  })
  const [failed, setFailed] = useState(false)

  // Naya pose ya mood aate hi 3D scene ko batao
  useEffect(() => {
    Object.assign(stateRef.current, { pose, mood, flying, dir })
  }, [pose, mood, flying, dir])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const measure = () => ({
      w: canvas.clientWidth || 160,
      h: canvas.clientHeight || 200,
      r: Math.min(window.devicePixelRatio || 1, 2),
    })

    let scene
    try {
      const { w, h, r } = measure()
      scene = createMiloScene({ canvas, width: w, height: h, pixelRatio: r })
   } catch (error) {
      console.error('Milo 3D failed:', error)
      setFailed(true) // WebGL na chale to simple chehra dikhao
      return
    }

    const observer = new ResizeObserver(() => {
      const { w, h, r } = measure()
      scene.resize(w, h, r)
    })
    observer.observe(canvas)

    // Milo mouse ki taraf dekhta hai
    const clamp = (v) => Math.max(-1, Math.min(1, v))
    const onMove = (e) => {
      const box = canvas.getBoundingClientRect()
      const cx = box.left + box.width / 2
      const cy = box.top + box.height / 3
      stateRef.current.look = {
        x: clamp((e.clientX - cx) / (window.innerWidth * 0.5)),
        y: clamp((e.clientY - cy) / (window.innerHeight * 0.5)),
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let last = performance.now()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (document.hidden) {
        last = now
        return
      }
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      scene.frame(now / 1000, dt, stateRef.current)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      scene.dispose()
    }
  }, [])

  if (failed) return <MiloFace className={className} />
  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}