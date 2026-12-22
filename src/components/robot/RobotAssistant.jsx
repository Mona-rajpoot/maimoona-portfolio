import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import RobotSpeechBubble from './RobotSpeechBubble'
import MiloFace from './MiloFace'
import { useMiloFlight, FLIGHT } from './useMiloFlight'
import { introLine, pages, fallbackPage, pickLine } from '../../data/robotDialogues'

const RobotChatbot = lazy(() => import('./RobotChatbot'))
const MiloCanvas = lazy(() => import('./MiloCanvas'))

// Kuch na karne par Milo kitni der baad so jaye (milliseconds). 8000 = 8 second
const SLEEP_AFTER = 8000

const BADGES = { excited: '!', sleepy: 'Zzz', curious: '?', confused: '?!', proud: '★', thinking: '...', happy: '♥' }
const SIZE = 'h-36 w-28 sm:h-44 sm:w-36 md:h-52 md:w-44'

const store = {
  get: () => { try { return sessionStorage.getItem('milo-intro') } catch { return null } },
  set: () => { try { sessionStorage.setItem('milo-intro', '1') } catch { /* ignore */ } },
}

export default function RobotAssistant() {
  const { pathname } = useLocation()
  const pageKey = '/' + pathname.split('/')[1]
  const page = pages[pageKey] ?? fallbackPage

  const [stage, setStage] = useState(() => (store.get() ? 'done' : 'hidden')) // hidden | peek | wave | done
  const [bubble, setBubble] = useState(null)
  const [sleepy, setSleepy] = useState(false)
  const [chat, setChat] = useState({ mounted: false, open: false, minimized: false })
  const bubbleTimer = useRef()
  const skipIntro = useRef(false)

  const { spot, flying, dir } = useMiloFlight(stage === 'done' && !chat.open && !sleepy)

  const say = useCallback((text, ms = 6000) => {
    clearTimeout(bubbleTimer.current)
    setBubble(text)
    bubbleTimer.current = setTimeout(() => setBubble(null), ms)
  }, [])

  // Welcome animation
  useEffect(() => {
    if (store.get()) return
    const timers = [
      setTimeout(() => !skipIntro.current && setStage('peek'), 2000),
      setTimeout(() => {
        if (skipIntro.current) return
        setStage('wave')
        say(introLine, 6500)
      }, 3600),
      setTimeout(() => {
        setStage('done')
        store.set()
      }, 10000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [say])

  // Page badalne par us page ki line
  useEffect(() => {
    if (stage !== 'done' || chat.open) return
    const t = setTimeout(() => say(pickLine(pageKey)), 1200)
    return () => clearTimeout(t)
  }, [pageKey, stage, chat.open, say])

  // Kabhi kabhi nayi line
  useEffect(() => {
    if (stage !== 'done' || chat.open) return
    const id = setInterval(() => !document.hidden && !sleepy && say(pickLine(pageKey), 5000), 30000)
    return () => clearInterval(id)
  }, [pageKey, stage, chat.open, sleepy, say])

  // Kuch na ho to Milo so jata hai
  useEffect(() => {
    let timer = setTimeout(() => setSleepy(true), SLEEP_AFTER)
    let last = 0
    const wake = () => {
      const now = Date.now()
      if (now - last < 500) return
      last = now
      setSleepy(false)
      clearTimeout(timer)
      timer = setTimeout(() => setSleepy(true), SLEEP_AFTER)
    }
    const events = ['pointermove', 'keydown', 'scroll', 'pointerdown']
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }))
    return () => {
      clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, wake))
    }
  }, [])

  const openChat = () => {
    skipIntro.current = true
    setStage('done')
    store.set()
    setBubble(null)
    setChat({ mounted: true, open: true, minimized: false })
  }
  const closeChat = useCallback(() => setChat((c) => ({ ...c, open: false })), [])
  const toggleMin = () => setChat((c) => ({ ...c, minimized: !c.minimized }))

  if (stage === 'hidden') return null

  const pose =
    stage === 'peek' ? 'peek' : stage === 'wave' ? 'wave' : sleepy && !chat.open ? 'read' : page.pose
  const mood = chat.open ? 'happy' : sleepy ? 'sleepy' : flying || stage !== 'done' ? 'excited' : page.mood
  const align = spot.x > window.innerWidth / 2 ? 'right' : 'left'

  return (
    <>
      <div
        className="pointer-events-none fixed bottom-0 left-0 z-40"
        style={{
          transform: `translate3d(${spot.x}px, ${-spot.up}px, 0) scale(${spot.scale})`,
          transformOrigin: 'bottom left',
          transition: `transform ${flying ? FLIGHT.travel : 1200}ms cubic-bezier(0.45, 0.05, 0.25, 1)`,
        }}
      >
        <div className="relative">
          {bubble && !chat.open && (
            <RobotSpeechBubble text={bubble} align={align} onDismiss={() => setBubble(null)} />
          )}
          <button
            type="button"
            onClick={openChat}
            aria-label="Chat with Milo, Mona's assistant"
            className={`relative block ${SIZE} ${flying ? 'pointer-events-none' : 'pointer-events-auto'}`}
          >
            <Suspense fallback={<MiloFace className={SIZE} />}>
              <MiloCanvas pose={pose} mood={mood} flying={flying} dir={dir} className="h-full w-full" />
            </Suspense>
            <span
              aria-hidden="true"
              className="absolute right-2 top-2 rounded-full bg-electric px-1.5 text-xs font-bold text-navy"
            >
              {BADGES[mood]}
            </span>
          </button>
        </div>
      </div>

      {chat.mounted && (
        <Suspense fallback={null}>
          <RobotChatbot open={chat.open} minimized={chat.minimized} onClose={closeChat} onMinimize={toggleMin} />
        </Suspense>
      )}
    </>
  )
}