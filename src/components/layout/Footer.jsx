import { Link } from 'react-router-dom'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-midnight bg-navy">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-soft/80 md:flex-row">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-heading text-xl text-cloud">
            DS
          </Link>
          <span>Built with React + Vite</span>
        </div>
        <p>© {new Date().getFullYear()} Maimoona | Data Scientist</p>
        <SocialLinks />
      </div>
    </footer>
  )
}