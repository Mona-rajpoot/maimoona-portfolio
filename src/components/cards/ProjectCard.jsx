import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-midnight bg-navy/60 transition hover:border-electric"
    >
      <div className="grid h-28 place-content-center bg-midnight">
        <Icon size={40} className="text-soft" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-soft/70">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-midnight px-2 py-0.5 text-xs">
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.title}`}
          className="mt-auto ml-auto grid h-8 w-8 place-content-center rounded-full bg-electric text-navy transition hover:brightness-110"
        >
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  )
}