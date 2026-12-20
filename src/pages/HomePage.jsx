import { lazy, Suspense } from 'react'
import Hero from '../sections/home/Hero'
import AboutPreview from '../sections/home/AboutPreview'
import FeaturedProjects from '../sections/home/FeaturedProjects'
import SkillsPreview from '../sections/home/SkillsPreview'
import GetInTouch from '../sections/home/GetInTouch'

const AnalyticsDemo = lazy(() => import('../sections/home/AnalyticsDemo'))

export default function HomePage() {
  return (
    <main>
      <Hero />
      <div className="relative z-10 mx-auto -mt-10 grid max-w-[1600px] gap-6 px-6 pb-6 xl:grid-cols-[32fr_41fr_27fr]">
        <AboutPreview />
        <FeaturedProjects />
        <SkillsPreview />
      </div>
      <div className="mx-auto max-w-[1600px] px-6 pb-16">
        <Suspense fallback={<div className="h-96" />}>
          <AnalyticsDemo />
        </Suspense>
        <div className="mt-6">
  <GetInTouch />
</div>
      </div>
    </main>
  )
}