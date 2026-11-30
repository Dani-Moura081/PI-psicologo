import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../data/contact'
import './WhatsAppButton.scss'

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
    >
      <MessageCircle size={28} strokeWidth={1.5} aria-hidden="true" />
    </a>
  )
}
