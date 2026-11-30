import photo from '../assets/images/lucas-andrade.jpeg'
import './PhotoPlaceholder.scss'

export default function PhotoPlaceholder() {
  return (
    <img
      className="photo-placeholder"
      src={photo}
      alt="Lucas Andrade, psicólogo, em um ambiente profissional"
    />
  )
}