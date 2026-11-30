import { navLinks } from '../data/navigation'
import { contactInfo, professional, whatsappUrl } from '../data/contact'
import './Footer.scss'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__name">{professional.name}</p>
            <p className="footer__tagline">Psicoterapia individual para adultos, online e presencial.</p>
          </div>

          <nav className="footer__column" aria-label="Rodapé">
            <p className="footer__label">Navegação</p>
            <ul className="footer__list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="footer__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__column">
            <p className="footer__label">Contato</p>
            <ul className="footer__list">
              <li>
                <a className="footer__link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp {contactInfo.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer__disclaimer">
        </p>
      </div>
    </footer>
  )
}
