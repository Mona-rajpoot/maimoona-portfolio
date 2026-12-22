export default function RobotSpeechBubble({ text, onDismiss }) {
  return (
    <div
      role="status"
      className="milo-bubble pointer-events-auto absolute bottom-full left-0 mb-2 w-max max-w-60 rounded-2xl rounded-bl-sm border border-electric/50 bg-navy/95 px-3 py-2 text-sm text-soft shadow-lg shadow-black/40"
    >
      {text}
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className="absolute -right-2 -top-2 grid h-5 w-5 place-content-center rounded-full bg-midnight text-xs"
      >
        
      </button>
    </div>
  )
}