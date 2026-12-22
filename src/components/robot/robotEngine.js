import {
  entries, FALLBACK, skillIndex, unlistedTech, projects, projectAnswer, projectKeywords,
} from '../../data/robotKnowledgeBase'

// Mustaqbil mein AI API lagani ho to yahan async function daalein:
// export const aiProvider = async (question) => 'jawab'
export const aiProvider = null

const NAV = /(^|\s)(show|open|go to|take me|navigate|visit|see|tell me about|i want to)(\s|$)/

const normalize = (s) =>
  s.toLowerCase().replace(/[^a-z0-9+#\s]/g, ' ').replace(/\s+/g, ' ').trim()

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function has(text, keyword) {
  const prefix = keyword.endsWith('*')
  const core = escape(prefix ? keyword.slice(0, -1) : keyword)
  return new RegExp('(^|\\s)' + core + (prefix ? '' : '(?=\\s|$)')).test(text)
}

function localReply(raw) {
  const text = normalize(raw)
  if (!text) return { text: 'Type a question and I will do my best!', links: [] }
  const wantsNav = NAV.test(text)
  const go = (to) => (wantsNav ? to : null)

  // 1) Khaas skill ya project ka sawal
  if (!has(text, 'project*')) {
    const skill = skillIndex.find((s) => has(text, s.base))
    if (skill) {
      return {
        text: `Yes! ${skill.name} is listed under ${skill.category} in Mona's skills.`,
        links: [{ label: 'Open Skills page', to: '/skills' }],
        navigateTo: go('/skills'),
      }
    }
    const tech = unlistedTech.find((t) => has(text, t))
    if (tech) {
      return {
        text: `Hmm, I don't see ${tech} in Mona's listed skills yet. Check the Skills page for the full list, or ask Mona directly.`,
        links: [{ label: 'Open Skills page', to: '/skills' }],
      }
    }
  }
  const project = projects.find((p) => projectKeywords(p).some((k) => has(text, k)))
  if (project) {
    return { ...projectAnswer(project), navigateTo: go(`/projects/${project.slug}`) }
  }

  // 2) Keyword scoring
  let best = null
  let bestScore = 0
  for (const entry of entries) {
    for (const k of entry.keywords) {
      if (!has(text, k)) continue
      const score = k.split(' ').length + (entry.weight ?? 0)
      if (score > bestScore) {
        best = entry
        bestScore = score
      }
    }
  }

  if (!best) return { text: FALLBACK, links: [{ label: 'Open Contact page', to: '/contact' }] }

  const out = best.answer()
  const links = [...(out?.links ?? [])]
  if (best.to) links.unshift({ label: best.label ?? 'Open page', to: best.to })
  return { text: typeof out === 'string' ? out : out.text, links, navigateTo: go(best.to) }
}

export async function reply(question) {
  if (aiProvider) {
    try {
      const text = await aiProvider(question)
      if (text) return { text, links: [] }
    } catch {
      // AI na chale to local jawab
    }
  }
  return localReply(question)
}