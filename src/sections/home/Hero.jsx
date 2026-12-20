import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { profile } from '../../data/profile'
import HeroVisual from './HeroVisual'
import StatsCard from '../../components/cards/StatsCard'
import HeroWave from '../../components/ui/HeroWave'
import Reveal from '../../components/motion/Reveal'

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden pb-20 md:pb-28">
      <HeroWave />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-8 px-6 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:grid-cols-[minmax(0,3fr)_minmax(0,7fr)_200px] xl:gap-12">
        <Reveal>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-6 top-8 hidden h-48 w-[115%] -rotate-6 rounded-[50%] border border-midnight md:block"
            />
            <p className="relative inline-block rounded-full border border-midnight bg-midnight px-4 py-1">
              Hi, I'm 👋
            </p>
            <h1 className="relative mt-4 font-heading text-5xl font-bold md:text-6xl xl:text-7xl">
              {profile.name}
            </h1>
            <h2 className="relative mt-2 font-heading text-3xl text-soft/80 xl:text-4xl">
              {profile.title}
            </h2>
            <p className="relative mt-4 max-w-[20rem] text-lg text-soft/80 xl:text-xl">
              {profile.tagline}
            </p>

            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="flex items-center gap-2 rounded-full bg-electric px-5 py-3 text-sm font-semibold text-navy transition hover:brightness-110"
              >
                Explore My Work <ArrowRight size={16} />
              </Link>
              <a
                href={profile.resume}
                download
                className="flex items-center gap-2 rounded-full border border-electric px-5 py-3 text-sm transition hover:bg-electric/10"
              >
                Download Resume <Download size={16} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <HeroVisual />
        </Reveal>

        <Reveal delay={0.3} className="lg:col-span-2 xl:col-span-1">
          <StatsCard />
        </Reveal>
      </div>
    </section>
  )
}