import { Link } from 'react-router-dom'
import { ArrowRight, Code } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'
import ProjectCard from '../../components/cards/ProjectCard'
import { projects } from '../../data/projects'

export default function FeaturedProjects() {
  return (
    <GlassCard>
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 font-heading text-lg">
          <Code size={18} className="text-soft/80" /> My Projects
        </p>
        <Link
          to="/projects"
          className="flex items-center gap-1 rounded-full border border-electric px-3 py-1 text-xs transition hover:bg-electric/10"
        >
          View All <ArrowRight size={12} />
        </Link>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </GlassCard>
  )
}