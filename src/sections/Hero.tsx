import Button from '../components/Button'
import PhotoPlaceholder from '../components/PhotoPlaceholder'
import { professional } from '../data/contact'
import './Hero.scss'

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">Psicoterapia para adultos · Online e presencial</p>
          <h1 className="hero__title" id="hero-title">
            Um espaço para entender o que você sente, sem pressa.
          </h1>
          <p className="hero__text">
            Atendimento psicológico individual, com escuta atenta e respeito ao seu tempo. Sessões online para
            todo o Brasil e presenciais em São Paulo.
          </p>
          <div className="hero__actions">
            <Button className="hero__action" href="#contato">
              Agendar consulta
            </Button>
            <Button className="hero__action" variant="secondary" href="#sobre">
              Conhecer o profissional
            </Button>
          </div>
        </div>

        <div className="hero__photo">
          <PhotoPlaceholder />
        </div>
      </div>
    </section>
  )
}
