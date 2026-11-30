import PhotoPlaceholder from '../components/PhotoPlaceholder'
import SectionTitle from '../components/SectionTitle'
import { credentials } from '../data/credentials'
import './About.scss'

export default function About() {
  return (
    <section className="about" id="sobre" aria-labelledby="about-title">
      <div className="about__inner container">
        <SectionTitle className="about__title" eyebrow="Sobre" title="Prazer, eu sou o Lucas." id="about-title" />

        <div className="about__photo">
          <PhotoPlaceholder />
        </div>

        <div className="about__body">
          <p className="about__text">
            Sou psicólogo clínico e acompanho adultos que querem compreender melhor suas emoções, escolhas e
            relações. Meu trabalho parte da escuta: cada pessoa chega com uma história própria, e o ritmo do
            processo é construído em conjunto.
          </p>
          <p className="about__text">
            Não trabalho com promessas de resultado ou fórmulas prontas. Ofereço um espaço seguro, sigiloso e
            respeitoso para que você possa pensar com calma sobre o que está vivendo.
          </p>

          <ul className="about__credentials">
            {credentials.map((credential) => (
              <li className="about__credential" key={credential.id}>
                <p className="about__credential-title">{credential.title}</p>
                <p className="about__credential-detail">{credential.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
