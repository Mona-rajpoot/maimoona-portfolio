export default function HeroWave() {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-24 w-full md:h-36"
    >
      <defs>
        <linearGradient id="wave" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--surface)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--bg)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 90 C240 20 480 20 720 70 C960 120 1200 120 1440 50 L1440 160 L0 160 Z"
        fill="url(#wave)"
      />
    </svg>
  )
}