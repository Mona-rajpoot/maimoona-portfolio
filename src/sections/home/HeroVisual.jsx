import { lazy, Suspense } from 'react'
import AnalyticsPanel from '../../components/cards/AnalyticsPanel'
import character from '../../assets/images/hero-character.webp'

const HeroScene = lazy(() => import('../../components/three/HeroScene'))

export default function HeroVisual() {
  return (
    <div className="relative">
      <div className="absolute inset-10 rounded-full bg-midnight/60 blur-3xl" />

      <div className="absolute -top-[20%] -right-[4%] aspect-square w-[58%]">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="absolute left-[4%] top-[2%] z-10 aspect-[4/3] w-[20%]">
        <AnalyticsPanel />
      </div>

      <img
        src={character}
        alt="Maimoona working at her desk with a laptop and books"
        width="1600"
        height="897"
        fetchPriority="high"
        className="pointer-events-none relative h-auto w-full"
      />
    </div>
  )
}