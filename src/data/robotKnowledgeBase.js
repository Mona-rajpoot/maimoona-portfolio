import { projects } from './projects'
import { skillCategories } from './skills'
import { about } from './about'
import { contact } from './profile'
import { jokes } from './robotDialogues'
import { whatsappLink } from '../utils/whatsapp'

export const WELCOME =
  "Hey there! I'm Milo 🤖 Mona's personal assistant. Ask me anything about her skills, projects, experience or background!"

export const FALLBACK = "Hmm, I don't have that information yet. You can contact Mona directly!"

export const suggestions = [
  'Who is Mona?',
  'What does she do?',
  'What are her technical skills?',
  'Can I see her projects?',
  'What is her experience?',
  'How can I contact her?',
]

// ✏️ Yahan sirf wohi likhein jo sach ho. Baqi jawab portfolio ke data files se aate hain.
export const facts = {
  role: 'Mona is a computer science teacher growing into data science. She builds machine learning projects with Python and Scikit-learn.',
  experience:
    'Mona spent 1 year as a Computer Science Teacher at Lahore Garrison Academy, explaining concepts and guiding students through practice.',
  location: 'Mona is based in Lahore, Pakistan.',
}

const list = (items) => items.join(', ')
const word = (s) => s.toLowerCase().replace(/[^a-z0-9+#\s]/g, ' ').replace(/\s+/g, ' ').trim()

// Skills ki list (portfolio ke skills data se)
export const skillIndex = skillCategories
  .flatMap((c) => c.skills.map((name) => ({ name, category: c.title, base: word(name.replace(/\s*\(.*\)/, '')) })))
  .sort((a, b) => b.base.length - a.base.length)

// Ye technologies list mein NAHI hain. Milo inhein apni taraf se claim nahi karta.
export const unlistedTech = [
  'javascript', 'node', 'nodejs', 'next', 'java', 'c++', 'tensorflow', 'pytorch',
  'deep learning', 'nlp', 'tableau', 'docker', 'aws', 'django', 'flask',
]

export function projectAnswer(p) {
  const d = p.details ?? {}
  const text = [
    `${p.title}: ${d.overview ?? p.description}`,
    `Tech: ${list(d.technologies ?? p.tags)}`,
    d.results ? d.results : null,
  ]
    .filter(Boolean)
    .join('\n')
  return { text, links: [{ label: `Open ${p.title}`, to: `/projects/${p.slug}` }] }
}

export function projectKeywords(p) {
  const skip = ['prediction', 'science', 'data', 'portfolio']
  const own = word(p.title).split(' ').filter((w) => w.length > 3 && !skip.includes(w))
  return p.slug === 'data-science-portfolio' ? ['this website', 'this site', 'this portfolio'] : own
}

export { projects }

// weight: topic wale entries ko thodi tarjeeh. to: page ka link.
export const entries = [
  {
    id: 'greeting',
    keywords: ['hi', 'hii', 'hello', 'hey', 'salam', 'assalamualaikum', 'assalam o alaikum'],
    answer: () => "Hi! Ask me about Mona's skills, projects, experience, or how to contact her.",
  },
  {
    id: 'milo',
    keywords: ['who are you', 'your name', 'what are you', 'milo', 'are you a robot'],
    answer: () =>
      "I'm Milo, Mona's little robot assistant. I only know what's in her portfolio, and I never make things up.",
  },
  {
    id: 'who',
    keywords: ['who is mona', 'who is she', 'about mona', 'about her', 'introduce', 'who is maimoona', 'maimoona'],
    to: '/about',
    label: 'Open About page',
    answer: () => `${facts.role} ${facts.location}`,
  },
  {
    id: 'role',
    keywords: ['what does she do', 'what does mona do', 'profession', 'occupation', 'what is her job', 'data scientist'],
    to: '/about',
    label: 'Open About page',
    answer: () => facts.role,
  },
  {
    id: 'skills',
    keywords: ['technical skills', 'skill*', 'tech stack', 'technolog*', 'tools', 'what can she do', 'abilit*'],
    weight: 2,
    to: '/skills',
    label: 'Open Skills page',
    answer: () =>
      skillCategories
        .filter((c) => c.title !== 'Professional Skills')
        .map((c) => `${c.title}: ${list(c.skills)}`)
        .join('\n'),
  },
  {
    id: 'projects',
    keywords: ['project*', 'portfolio work', 'case stud*', 'built', 'created', 'work samples'],
    weight: 2,
    to: '/projects',
    label: 'Open Projects page',
    answer: () =>
      `Mona has ${projects.length} projects here:\n` +
      projects.map((p) => `• ${p.title}: ${p.description}`).join('\n'),
  },
  {
    id: 'experience',
    keywords: ['experienc*', 'teach*', 'work history', 'worked', 'employment', 'academy', 'career so far'],
    weight: 2,
    to: '/about',
    label: 'Open About page',
    answer: () => facts.experience,
  },
  {
    id: 'education',
    keywords: ['educat*', 'study', 'studied', 'degree', 'qualificat*', 'college', 'matric*', 'intermediate'],
    weight: 2,
    to: '/about',
    label: 'Open About page',
    answer: () => about.education.map((e) => `• ${e.title}${e.place ? `, ${e.place}` : ''}`).join('\n'),
  },
  {
    id: 'courses',
    keywords: ['course*', 'training', 'certificat*', 'learning journey', 'learn*'],
    weight: 2,
    to: '/about',
    label: 'Open About page',
    answer: () => about.journey.slice(1, 3).map((j) => `• ${j.title}: ${j.text}`).join('\n'),
  },
  {
    id: 'goals',
    keywords: ['goal*', 'future', 'aspiration*', 'plan*', 'dream*'],
    weight: 2,
    to: '/about',
    label: 'Open About page',
    answer: () => about.goals.map((g) => `• ${g}`).join('\n'),
  },
  {
    id: 'contact',
    keywords: [
      'contact*', 'reach', 'email', 'e mail', 'hire', 'hiring', 'connect', 'message', 'talk',
      'opportunit*', 'collaborat*', 'get in touch', 'phone', 'whatsapp', 'call',
    ],
    weight: 2,
    to: '/contact',
    label: 'Open Contact page',
    answer: () => {
      const wa = whatsappLink()
      return {
        text:
          `You can email Mona at ${contact.email} or use the Contact page.` +
          (wa ? ' You can also message her on WhatsApp.' : ''),
        links: wa ? [{ label: 'Chat on WhatsApp', href: wa }] : [],
      }
    },
  },
  {
    id: 'links',
    keywords: ['github', 'linkedin', 'social*', 'repo*'],
    weight: 2,
    to: '/contact',
    label: 'Open Contact page',
    answer: () => {
      const links = [
        contact.github && { label: 'GitHub', href: contact.github },
        contact.linkedin && { label: 'LinkedIn', href: contact.linkedin },
      ].filter(Boolean)
      return links.length
        ? { text: "Here are Mona's profiles:", links }
        : "Mona's profile links will show up on the Contact page."
    },
  },
  {
    id: 'resume',
    keywords: ['resume', 'cv', 'curriculum'],
    weight: 2,
    to: '/',
    label: 'Go to Home',
    answer: () => "You can download Mona's resume with the Download Resume button on the Home page.",
  },
  {
    id: 'location',
    keywords: ['where', 'location', 'based', 'city', 'lahore'],
    answer: () => facts.location,
  },
  {
    id: 'availability',
    keywords: ['available', 'availability', 'open to work', 'freelanc*'],
    weight: 2,
    answer: () => contact.availability || FALLBACK,
  },
  { id: 'joke', keywords: ['joke', 'funny', 'make me laugh'], answer: () => jokes[Math.floor(Math.random() * jokes.length)] },
  { id: 'thanks', keywords: ['thanks', 'thank you', 'thx', 'shukriya'], answer: () => "Anytime! I'm here if you have more questions." },
  { id: 'bye', keywords: ['bye', 'goodbye', 'see you', 'khuda hafiz'], answer: () => 'Bye! Come back soon.' },
  {
    id: 'help',
    keywords: ['help', 'what can you do', 'what can i ask'],
    answer: () => "Ask me about Mona's skills, projects, experience, education, goals, or how to contact her.",
  },
]