import { useState } from 'react'
import { Mail, MapPin, Clock, Send } from 'lucide-react'
import GlassCard from '../components/ui/GlassCard'
import Reveal from '../components/motion/Reveal'
import SocialLinks from '../components/ui/SocialLinks'
import { contact } from '../data/profile'

const field =
  'mt-1 w-full rounded-xl border border-midnight bg-navy/60 px-4 py-3 outline-none transition focus:border-electric focus:ring-1 focus:ring-electric'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Reveal>
        <h1 className="font-heading text-5xl font-bold">
          Get In <span className="italic text-soft/80">Touch</span>
        </h1>
        <p className="mt-3 max-w-xl text-soft/80">
          Have a project, an opportunity or a question? Send me a message and let's build
          something amazing together.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-4">
          <GlassCard>
            <p className="flex items-center gap-2 text-sm text-soft/70">
              <Mail size={16} /> Email
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-1 block break-all text-accent-text hover:underline"
            >
              {contact.email}
            </a>
          </GlassCard>

          {contact.location && (
            <GlassCard>
              <p className="flex items-center gap-2 text-sm text-soft/70">
                <MapPin size={16} /> Location
              </p>
              <p className="mt-1">{contact.location}</p>
            </GlassCard>
          )}

          {contact.availability && (
            <GlassCard>
              <p className="flex items-center gap-2 text-sm text-soft/70">
                <Clock size={16} /> Availability
              </p>
              <p className="mt-1">{contact.availability}</p>
            </GlassCard>
          )}

          <GlassCard>
            <p className="mb-3 text-sm text-soft/70">Find me online</p>
            <SocialLinks />
          </GlassCard>
        </div>

        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm">
              Your name
              <input name="name" required value={form.name} onChange={update} className={field} />
            </label>
            <label className="block text-sm">
              Your email
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={update}
                className={field}
              />
            </label>
            <label className="block text-sm">
              Message
              <textarea
                name="message"
                rows={6}
                required
                value={form.message}
                onChange={update}
                className={field}
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-electric px-8 py-3 font-medium text-navy shadow-lg shadow-black/30 transition hover:brightness-110"
            >
              Send Message <Send size={16} />
            </button>
          </form>
        </GlassCard>
      </div>
    </main>
  )
}