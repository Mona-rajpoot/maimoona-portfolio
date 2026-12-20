import { motion } from 'framer-motion'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/motion/Reveal'
import { skillCategories } from '../data/skills'

export default function SkillsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <Reveal>
        <h1 className="font-heading text-5xl font-bold">
          My <span className="italic text-soft/80">Skills</span>
        </h1>
        <p className="mt-3 max-w-xl text-soft/80">
          The tools and techniques I use to explore data and build machine learning projects.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(({ title, icon: Icon, skills }) => (
          <motion.div key={title} whileHover={{ y: -6 }}>
            <GlassCard className="h-full transition hover:border-electric">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-content-center rounded-xl bg-midnight">
                  <Icon className="text-soft" size={20} />
                </span>
                <h2 className="font-heading text-xl">{title}</h2>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-midnight bg-navy/50 px-3 py-1 text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </main>
  )
}