import SectionTitle from '../components/SectionTitle'
import { approachSteps } from '../data/approach'
import './Approach.scss'

export default function Approach() {
  return (
    <section className="approach" id="abordagem" aria-labelledby="approach-title">
      <div className="approach__inner container">
        <div className="approach__header">
          <SectionTitle eyebrow="Abordagem" title="Como funciona o acompanhamento" id="approach-title" />
          <p className="approach__intro">
            A terapia é um processo gradual. Não há fórmulas prontas nem promessas de resultado: o caminho é
            construído a partir da sua história e do que faz sentido para você. Minha base é a Terapia
            Cognitivo-Comportamental, combinada a uma escuta humanista.
          </p>
        </div>

        <ol className="approach__steps">
          {approachSteps.map((step, index) => (
            <li className="approach__step" key={step.id}>
              <span className="approach__number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="approach__step-title">{step.title}</h3>
              <p className="approach__step-text">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
