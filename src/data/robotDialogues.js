export const introLine = "Yes! I'm Milo, Mona's personal assistant. Nice to meet you!"

// pose: wave | code | read | star   mood: excited | sleepy | curious | confused | proud | thinking | happy
export const pages = {
  '/': {
    pose: 'wave',
    mood: 'excited',
    lines: [
      "Welcome! Mona's building something interesting here.",
      'Psst... the projects are worth a look.',
      'I run on curiosity and zero coffee. Efficient, right?',
    ],
  },
  '/projects': {
    pose: 'code',
    mood: 'proud',
    lines: [
      "She's busy building her career. You're busy watching reels.",
      'Real Python, real projects. No fake numbers here.',
      'Every model starts with messy data. Respect the cleaning.',
    ],
  },
  '/skills': {
    pose: 'read',
    mood: 'curious',
    lines: [
      "Skills unlocked. What's your next excuse?",
      'Python, SQL and a lot of practice.',
      'Studying is just training, but for humans.',
    ],
  },
  '/about': {
    pose: 'star',
    mood: 'thinking',
    lines: [
      'Meet the mind behind the madness.',
      'A teacher who became a data scientist. Plot twist!',
      'Curious about Mona? Me too, and I live here.',
    ],
  },
  '/blog': {
    pose: 'read',
    mood: 'sleepy',
    lines: [
      'Fresh ideas loading. Stay curious!',
      'Articles are brewing. Good things take time.',
      'I read quietly. Mostly because I have no voice.',
    ],
  },
  '/contact': {
    pose: 'wave',
    mood: 'excited',
    lines: [
      "Don't just contact. Bring an opportunity!",
      'Great ideas deserve a conversation.',
      "Say hello. I'll pretend I'm not listening.",
    ],
  },
}

export const fallbackPage = {
  pose: 'star',
  mood: 'confused',
  lines: ["Hmm, this page doesn't exist. Shall we go home?"],
}

// Har page ki lines ek dafa ghoom kar hi dobara aati hain (repeat kam)
const bags = {}
export function pickLine(path) {
  const lines = (pages[path] ?? fallbackPage).lines
  if (!bags[path]?.length) bags[path] = [...lines].sort(() => Math.random() - 0.5)
  return bags[path].pop()
}

export const jokes = [
  'Why did the data scientist bring a ladder? To reach the high-dimensional data.',
  "Why do Python developers wear glasses? Because they can't C.",
  'My model had 100% accuracy on the training data. Then it met the test set.',
]