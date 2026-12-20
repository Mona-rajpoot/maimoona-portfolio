import { PenLine } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/motion/Reveal'
import { articles } from '../data/articles'

const topics = ['Python', 'Data Science', 'Machine Learning', 'AI']

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <h1 className="font-heading text-5xl font-bold">
          My <span className="italic text-soft/80">Blog</span>
        </h1>
        <p className="mt-3 max-w-xl text-soft/80">
          Notes on Python, AI, data science and machine learning.
        </p>
      </Reveal>

      {articles.length === 0 ? (
        <GlassCard className="mt-10 text-center">
          <PenLine className="mx-auto text-soft/80" size={36} />
          <h2 className="mt-4 font-heading text-2xl">Articles are coming soon</h2>
          <p className="mt-2 text-soft/80">I'm learning and writing. First posts will appear here.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {topics.map((topic) => (
              <span key={topic} className="rounded-full bg-midnight px-4 py-1.5 text-sm">
                {topic}
              </span>
            ))}
          </div>
        </GlassCard>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.map((a) => (
            <GlassCard key={a.slug}>
              <p className="text-sm text-soft/70">
                {a.category} · {a.readingTime}
              </p>
              <h2 className="mt-1 font-heading text-2xl">{a.title}</h2>
              <p className="mt-2 text-soft/80">{a.excerpt}</p>
            </GlassCard>
          ))}
        </div>
      )}
    </main>
  )
}