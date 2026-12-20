import { Cpu } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'
import { homeSkills } from '../../data/skills'

export default function SkillsPreview() {
  return (
    <GlassCard>
      <p className="flex items-center gap-2 font-heading text-lg">
        <Cpu size={18} className="text-soft/80" /> Skills
      </p>
      <ul className="mt-4 grid grid-cols-3 gap-3">
        {homeSkills.map(({ name, icon: Icon }) => (
          <li
            key={name}
            className="flex flex-col items-center gap-2 rounded-xl border border-midnight bg-navy/50 p-3 text-center text-xs transition hover:border-electric"
          >
            <Icon className="text-soft" />
            {name}
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}