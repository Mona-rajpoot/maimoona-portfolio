import { contact } from '../data/profile'

export const WHATSAPP_MESSAGE =
  'Hi Mona! I visited your portfolio and would like to discuss an opportunity.'

export function whatsappLink() {
  const number = String(contact.whatsapp || '').replace(/\D/g, '')
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
    : null
}