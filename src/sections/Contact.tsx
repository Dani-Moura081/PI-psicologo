import Button from '../components/Button'
import SectionTitle from '../components/SectionTitle'
import { contactInfo, whatsappUrl } from '../data/contact'
import './Contact.scss'

export default function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div className="contact__inner container">
        <div className="contact__card">
          <div className="contact__cta">
            <SectionTitle className="contact__title" eyebrow="Contato" title="Vamos conversar?" id="contact-title" />
            <p className="contact__text">
              O primeiro passo é simples: envie uma mensagem e combinamos um horário para a primeira consulta.
            </p>
            <div className="contact__actions">
              <Button className="contact__action" href={whatsappUrl}>
                Chamar no WhatsApp
              </Button>

            </div>
          </div>

          <dl className="contact__info">
            <div className="contact__info-item">
              <dt className="contact__label">Modalidades</dt>
              <dd className="contact__value">{contactInfo.modalities}</dd>
            </div>
            <div className="contact__info-item">
              <dt className="contact__label">Horários</dt>
              <dd className="contact__value">{contactInfo.hours}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
