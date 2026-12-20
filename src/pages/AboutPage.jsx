import { GraduationCap, Target, Terminal, Cpu } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/motion/Reveal'
import { about } from '../data/about'

function CardTitle({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-2 font-heading text-2xl">
      <Icon size={20} className="text-soft/80" /> {children}
    </h2>
  )
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <h1 className="font-heading text-5xl font-bold">
          About <span className="italic text-soft/80">Me</span>
        </h1>
        <div className="mt-6 space-y-3 text-lg text-soft/90">
          {about.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <GlassCard>
          <CardTitle icon={GraduationCap}>Education</CardTitle>
          <ul className="mt-4 space-y-3">
            {about.education.map((item) => (
              <li key={item.title}>
                <p className="font-semibold">{item.title}</p>
                {item.place && <p className="text-sm text-soft/70">{item.place}</p>}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <CardTitle icon={Target}>Goals</CardTitle>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-soft/90">
            {about.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <CardTitle icon={Terminal}>Learning Journey</CardTitle>
        <ol className="mt-6 space-y-6 border-l border-soft/25 pl-6">
          {about.journey.map((step) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-electric" />
              <p className="font-semibold">{step.title}</p>
              <p className="text-sm text-soft/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </GlassCard>

      <GlassCard className="mt-6">
        <CardTitle icon={Cpu}>Technical Interests</CardTitle>
        <div className="mt-4 flex flex-wrap gap-2">
          {about.interests.map((item) => (
            <span key={item} className="rounded-full bg-midnight px-4 py-1.5 text-sm">
              {item}
            </span>
          ))}
        </div>
      </GlassCard>
    </main>
  )
}