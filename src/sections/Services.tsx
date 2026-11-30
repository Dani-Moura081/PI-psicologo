import SectionTitle from '../components/SectionTitle'
import { services } from '../data/services'
import './Services.scss'

export default function Services() {
  return (
    <section className="services" id="servicos" aria-labelledby="services-title">
      <div className="services__inner container">
        <div className="services__header">
          <SectionTitle eyebrow="Serviços" title="Como posso ajudar" id="services-title" />
          <p className="services__intro">
            Atendimento psicológico individual para adultos, com foco no que importa para você neste momento.
          </p>
        </div>

        <ul className="services__grid">
          {services.map((service, index) => (
            <li className="services__item" key={service.id}>
              <article className="service-card">
                <span className="service-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__text">{service.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
