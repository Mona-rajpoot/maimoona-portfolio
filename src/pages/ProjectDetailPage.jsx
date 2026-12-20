import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/motion/Reveal'
import { projects } from '../data/projects'

const sections = [
  ['overview', 'Project Overview'],
  ['problem', 'Problem Statement'],
  ['objectives', 'Objectives'],
  ['dataset', 'Dataset'],
  ['cleaning', 'Data Cleaning'],
  ['eda', 'Exploratory Data Analysis'],
  ['methodology', 'Methodology'],
  ['model', 'Model Development'],
  ['results', 'Results'],
]

function Content({ value }) {
  if (Array.isArray(value)) {
    return (
      <ul className="mt-3 list-disc space-y-1 pl-5 text-soft/90">
        {value.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  return <p className="mt-3 text-soft/90">{value}</p>
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-heading text-4xl">Project not found</h1>
        <Link to="/projects" className="mt-6 inline-block text-accent-text underline">
          Back to projects
        </Link>
      </main>
    )
  }

  const details = project.details ?? {}
  const Icon = project.icon

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-accent-text hover:underline"
      >
        <ArrowLeft size={16} /> All projects
      </Link>

      <Reveal>
        <div className="mt-6 flex items-center gap-4">
          <div className="grid h-16 w-16 shrink-0 place-content-center rounded-2xl bg-midnight">
            <Icon size={30} />
          </div>
          <div>
            <p className="text-sm text-soft/70">{project.category}</p>
            <h1 className="font-heading text-4xl font-bold">{project.title}</h1>
          </div>
        </div>
        <p className="mt-4 text-soft/80">{project.description}</p>

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2 text-sm font-medium text-navy transition hover:brightness-110"
          >
            GitHub Repository <ExternalLink size={14} />
          </a>
        )}
      </Reveal>

      <div className="mt-8 space-y-5">
        {sections.map(
          ([key, title]) =>
            details[key] && (
              <GlassCard key={key}>
                <h2 className="font-heading text-2xl">{title}</h2>
                <Content value={details[key]} />
              </GlassCard>
            ),
        )}

        {details.technologies && (
          <GlassCard>
            <h2 className="font-heading text-2xl">Technologies Used</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {details.technologies.map((tech) => (
                <span key={tech} className="rounded-full bg-midnight px-3 py-1 text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
        )}
      </div>
    </main>
  )
}