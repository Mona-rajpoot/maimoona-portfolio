import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../data/navigation'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-midnight bg-navy/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4">
        <Link to="/" className="font-heading text-2xl text-cloud">
          DS
        </Link>

        <ul className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? 'border-b-2 border-electric pb-1 text-cloud'
                    : 'text-soft/70 transition hover:text-accent-text'
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <Link
            to="/contact"
            className="rounded-full bg-electric px-5 py-2 text-sm font-medium text-navy transition hover:brightness-110"
          >
            Let's Talk
          </Link>
          <MobileMenu />
        </div>
      </nav>
    </header>
  )
}