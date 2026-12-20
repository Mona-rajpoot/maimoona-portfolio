import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import GlassCard from '../../components/ui/GlassCard'
import { contact } from '../../data/profile'

const pill =
  'flex items-center gap-2 rounded-full border border-midnight bg-navy/50 px-4 py-2 text-sm transition hover:border-electric'

export default function GetInTouch() {
  return (
    <GlassCard>
      <div className="grid items-center gap-8 lg:grid-cols-[3fr_2fr_2fr]">
        <div>
          <p className="flex items-center gap-2 font-heading text-lg">
            <Mail size={18} className="text-soft/80" /> Get In Touch
          </p>
          <p className="mt-2 text-soft/80">Let's build something amazing together!</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className={pill}>
              <Mail size={16} /> Email Me
            </a>
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className={pill}>
                <FaLinkedinIn /> LinkedIn
              </a>
            )}
            {contact.github && (
              <a href={contact.github} target="_blank" rel="noreferrer" className={pill}>
                <FaGithub /> GitHub
              </a>
            )}
          </div>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-electric px-8 py-3 font-medium text-navy shadow-lg shadow-black/30 transition hover:brightness-110"
          >
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>

        <div aria-hidden="true" className="relative mx-auto grid h-40 w-40 place-content-center">
          <div className="orbit-spin absolute inset-0 rounded-full border border-soft/25">
            <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-soft" />
          </div>
          <div className="float-slow grid h-20 w-20 place-content-center rounded-2xl border border-soft/20 bg-midnight shadow-xl shadow-black/30">
            <Mail size={36} />
          </div>
        </div>

        <p className="hidden text-center font-tagline text-3xl italic leading-snug text-soft/80 lg:block">
          Data.
          <br />
          Dreams.
          <br />
          Innovation.
        </p>
      </div>
    </GlassCard>
  )
}