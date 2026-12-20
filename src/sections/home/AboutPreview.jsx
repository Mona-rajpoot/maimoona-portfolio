import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, Laptop } from 'lucide-react'
import GlassCard from '../../components/ui/GlassCard'

export default function AboutPreview() {
  return (
    <GlassCard>
      <p className="flex items-center gap-2 font-heading text-lg">
        <Laptop size={18} className="text-soft/80" /> About Me
      </p>
      <div className="mt-4 grid items-center gap-6 sm:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="font-heading text-3xl font-bold">
            A Passionate <span className="italic text-soft/80">Data Scientist</span>
          </h2>
          <p className="mt-3 text-sm text-soft/80">
            I'm a computer science teacher growing into data science. I enjoy exploring
            data, building machine learning models in Python, and turning results into
            clear insights.
          </p>
          <Link
            to="/about"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2 text-sm font-medium text-navy transition hover:brightness-110"
          >
            Know More <ArrowRight size={16} />
          </Link>
        </div>
        <div
          aria-hidden="true"
          className="grid aspect-square place-content-center rounded-2xl bg-midnight"
        >
          <Boxes size={80} className="text-soft/80" />
        </div>
      </div>
    </GlassCard>
  )
}