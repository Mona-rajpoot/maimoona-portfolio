import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Send, X } from 'lucide-react'
import { WELCOME, suggestions } from '../../data/robotKnowledgeBase'
import { reply } from './robotEngine'
import MiloFace from './MiloFace'

function ChatLink({ link }) {
  const cls =
    'mr-2 mt-2 inline-block rounded-full border border-electric px-3 py-1 text-xs text-accent-text transition hover:bg-electric/10'
  return link.to ? (
    <Link to={link.to} className={cls}>{link.label}</Link>
  ) : (
    <a href={link.href} target="_blank" rel="noreferrer" className={cls}>{link.label}</a>
  )
}

export default function RobotChatbot({ open, minimized, onClose, onMinimize }) {
  const navigate = useNavigate()
  const [messages, setMessages] = useState([{ from: 'milo', text: WELCOME }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages, typing, minimized, open])

  useEffect(() => {
    if (open && !minimized) inputRef.current?.focus()
  }, [open, minimized])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const send = async (raw) => {
    const question = raw.trim()
    if (!question || typing) return
    setMessages((m) => [...m, { from: 'you', text: question }])
    setInput('')
    setTyping(true)
    const answer = await reply(question)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { from: 'milo', text: answer.text, links: answer.links }])
      if (answer.navigateTo) setTimeout(() => navigate(answer.navigateTo), 700)
    }, 450)
  }

  return (
    <section
      role="dialog"
      aria-label="Chat with Milo"
      className={`${open ? 'flex' : 'hidden'} fixed bottom-24 right-4 z-50 w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-midnight bg-navy shadow-2xl shadow-black/50`}
    >
      <header className="flex items-center gap-3 border-b border-electric/40 bg-midnight px-4 py-3">
        <MiloFace className="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <p className="font-heading leading-tight">Chat with Milo</p>
          <p className="truncate text-xs text-soft/70">Mona's Personal Assistant</p>
        </div>
        <span className="flex items-center gap-1 text-xs text-soft/80">
          <span className="h-2 w-2 rounded-full bg-electric" /> Online
        </span>
        <button type="button" onClick={onMinimize} aria-label={minimized ? 'Expand chat' : 'Minimize chat'}>
          <Minus size={18} />
        </button>
        <button type="button" onClick={onClose} aria-label="Close chat">
          <X size={18} />
        </button>
      </header>

      {!minimized && (
        <>
          <div
            role="log"
            aria-live="polite"
            className="h-[min(20rem,calc(100dvh-17rem))] space-y-3 overflow-y-auto p-4"
          >
            {messages.map((m, i) => (
              <div key={i} className={m.from === 'you' ? 'text-right' : ''}>
                <p
                  className={`inline-block max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-left text-sm ${
                    m.from === 'you'
                      ? 'rounded-br-sm bg-electric text-navy'
                      : 'rounded-bl-sm bg-midnight text-soft'
                  }`}
                >
                  {m.text}
                </p>
                {m.links?.length > 0 && (
                  <div>{m.links.map((l) => <ChatLink key={l.label} link={l} />)}</div>
                )}
              </div>
            ))}
            {typing && (
              <p className="inline-flex gap-1 rounded-2xl bg-midnight px-3 py-3" aria-label="Milo is typing">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    style={{ animationDelay: `${d * 120}ms` }}
                    className="h-1.5 w-1.5 rounded-full bg-soft/70 motion-safe:animate-bounce"
                  />
                ))}
              </p>
            )}
            <div ref={endRef} />
          </div>

          {messages.length < 3 && (
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-electric/60 px-3 py-1 text-xs transition hover:bg-electric/10"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex gap-2 border-t border-midnight p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Milo anything..."
              aria-label="Your question"
              className="min-w-0 flex-1 rounded-full bg-midnight px-4 py-2 text-sm outline-none placeholder:text-soft/70 focus:ring-1 focus:ring-electric"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="grid h-9 w-9 shrink-0 place-content-center rounded-full bg-electric text-navy transition hover:brightness-110"
            >
              <Send size={16} />
            </button>
          </form>
        </>
      )}
    </section>
  )
}