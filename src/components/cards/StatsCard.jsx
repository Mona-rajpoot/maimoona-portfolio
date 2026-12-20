import { ChartColumn, Code, GraduationCap } from 'lucide-react'
import { stats } from '../../data/profile'

const icons = [ChartColumn, Code, GraduationCap]

export default function StatsCard() {
  return (
    <ul className="flex flex-wrap justify-center gap-6 rounded-2xl border border-midnight bg-midnight/60 p-5 backdrop-blur-md xl:flex-col">
      {stats.map((stat, i) => {
        const Icon = icons[i]
        return (
          <li key={stat.label} className="flex items-center gap-3">
            <Icon className="shrink-0 text-soft/80" />
            <div>
              <p className="font-heading text-2xl">{stat.value}</p>
              <p className="text-xs text-soft/70">{stat.label}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}