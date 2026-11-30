import { Image as ImageIcon } from 'lucide-react'
import './PhotoPlaceholder.scss'

// Espaço reservado para a foto do profissional.
// Com uma foto real, troque este componente por <img src="..." alt="..." />.
// Sem foto, basta remover o bloco que o usa.
export default function PhotoPlaceholder() {
  return (
    <div
      className="photo-placeholder"
      role="img"
      aria-label="Espaço reservado para a foto do profissional"
    >
      <ImageIcon size={24} strokeWidth={1.5} aria-hidden="true" />
      <span>foto do profissional</span>
    </div>
  )
}
