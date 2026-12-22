import { FaWhatsapp } from 'react-icons/fa6'
import { whatsappLink } from '../../utils/whatsapp'

export default function WhatsAppButton() {
  const href = whatsappLink()
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Mona on WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-content-center rounded-full border border-electric bg-navy text-2xl text-electric shadow-lg shadow-black/40 transition hover:shadow-[0_0_24px] hover:shadow-electric/50 motion-safe:hover:scale-110"
    >
      <FaWhatsapp />
    </a>
  )
}