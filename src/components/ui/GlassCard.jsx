export default function GlassCard({ children, className = '' }) {
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - box.top}px`)
  }

  return (
    <div
      onMouseMove={move}
      className={`spotlight relative rounded-3xl border border-midnight bg-midnight/60 p-6 shadow-xl shadow-black/30 backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  )
}