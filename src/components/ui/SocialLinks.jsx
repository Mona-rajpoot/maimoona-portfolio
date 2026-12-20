import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter } from 'react-icons/fa6'
import { contact } from '../../data/profile'

const items = [
  { key: 'github', label: 'GitHub', Icon: FaGithub },
  { key: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
  { key: 'youtube', label: 'YouTube', Icon: FaYoutube },
  { key: 'x', label: 'X', Icon: FaXTwitter },
]

export default function SocialLinks() {
  const active = items.filter((item) => contact[item.key])

  return (
    <ul className="flex gap-3">
      {active.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={contact[key]}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="grid h-9 w-9 place-content-center rounded-full border border-midnight transition hover:border-electric hover:text-accent-text"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  )
}