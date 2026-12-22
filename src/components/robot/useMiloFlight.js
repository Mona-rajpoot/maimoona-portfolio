import { useCallback, useEffect, useRef, useState } from 'react'

// Udne ka waqt (milliseconds). rest = ruk kar kitni der, travel = udne mein kitni der
export const FLIGHT = { rest: [5000, 9000], travel: 3600 }

const rand = (a, b) => a + Math.random() * (b - a)

const canFly = () =>
  window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches &&
  window.innerHeight >= 560

const home = () => (window.innerWidth >= 640 ? { x: 24, up: 16, scale: 1 } : { x: 12, up: 12, scale: 1 })

function randomSpot(prev) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  for (let i = 0; i < 8; i++) {
    const x = rand(16, vw - 240)
    const up = rand(16, vh - 370) // neeche se kitna upar (navbar aur bubble ki jagah chhor kar)
    const nearWhatsApp = x > vw - 340 && up < 100
    if (!nearWhatsApp && Math.abs(x - prev.x) > 120) {
      return { x, up, scale: 1.1 - 0.3 * (up / (vh - 370)) } // door = chhota, qareeb = bara
    }
  }
  return home()
}

export function useMiloFlight(enabled) {
  const [spot, setSpot] = useState(home)
  const [flying, setFlying] = useState(false)
  const [dir, setDir] = useState(1)
  const spotRef = useRef(spot)

  const move = useCallback((next) => {
    spotRef.current = next
    setSpot(next)
  }, [])

  useEffect(() => {
    if (!enabled || !canFly()) {
      move(home())
      setFlying(false)
      return
    }
    let timer
    const fly = () => {
      const prev = spotRef.current
      const next = randomSpot(prev)
      setDir(Math.sign(next.x - prev.x) || 1)
      setFlying(true)
      move(next)
      timer = setTimeout(() => {
        setFlying(false)
        timer = setTimeout(fly, rand(...FLIGHT.rest))
      }, FLIGHT.travel)
    }
    timer = setTimeout(fly, rand(...FLIGHT.rest) / 2)
    return () => clearTimeout(timer)
  }, [enabled, move])

  return { spot, flying, dir }
}