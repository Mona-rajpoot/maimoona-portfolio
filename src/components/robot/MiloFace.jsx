export default function MiloFace({ className = 'h-10 w-10' }) {
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 rounded-full bg-[#EADFE6] ${className}`}
    >
      <span className="absolute inset-x-[15%] bottom-[24%] top-[24%] flex items-center justify-center gap-[14%] rounded-[40%] bg-[#0B0D14]">
        <i className="h-[38%] w-[14%] rounded-full bg-[#FFF0C4]" />
        <i className="h-[38%] w-[14%] rounded-full bg-[#FFF0C4]" />
      </span>
    </span>
  )
}