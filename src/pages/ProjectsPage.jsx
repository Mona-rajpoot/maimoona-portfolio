import { useState } from 'react'
import { Search } from 'lucide-react'
import ProjectCard from '../components/cards/ProjectCard'
import Reveal from '../components/motion/Reveal'
import { projects } from '../data/projects'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

export default function ProjectsPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const text = query.trim().toLowerCase()
  const visible = projects.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category
    const matchesText =
      !text || [p.title, p.description, ...p.tags].join(' ').toLowerCase().includes(text)
    return matchesCategory && matchesText
  })

  return (
    <main className="mx-auto max-w-[1600px] px-6 py-16">
      <Reveal>
        <h1 className="font-heading text-5xl font-bold">
          My <span className="italic text-soft/80">Projects</span>
        </h1>
        <p className="mt-3 max-w-xl text-soft/80">
          Machine learning and web projects I have built while learning data science.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              aria-pressed={category === name}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                category === name
                  ? 'border-electric bg-electric text-navy'
                  : 'border-midnight hover:border-electric'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 rounded-full bg-midnight px-4 py-2 focus-within:ring-1 focus-within:ring-electric">
          <Search size={16} className="text-soft/80" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className="bg-transparent text-sm outline-none placeholder:text-soft/70"
          />
        </label>
      </div>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-soft/70">No projects found.</p>
      )}
    </main>
  )
}