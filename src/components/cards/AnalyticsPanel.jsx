const bars = [30, 45, 40, 60, 75, 95]

export default function AnalyticsPanel() {
  return (
    <div
      aria-hidden="true"
      className="float-slow flex h-full w-full items-end gap-[8%] rounded-xl border border-midnight bg-midnight/70 p-[12%] backdrop-blur-md"
    >
      {bars.map((height, i) => (
        <span
          key={i}
          style={{ height: `${height}%` }}
          className="flex-1 rounded-sm bg-linear-to-t from-midnight to-electric"
        />
      ))}
    </div>
  )
}