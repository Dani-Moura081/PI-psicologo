import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Button from './Button'
import { navLinks } from '../data/navigation'
import { professional } from '../data/contact'
import './Header.scss'

const DESKTOP_QUERY = '(min-width: 1024px)'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = () => setIsMenuOpen(false)

  const closeMenuAndRestoreFocus = () => {
    setIsMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  useEffect(() => {
    if (!isMenuOpen) return

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const desktopQuery = window.matchMedia(DESKTOP_QUERY)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleDesktop)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleDesktop)
    }
  }, [isMenuOpen])

  const brand = (
    <>
      <span className="header__brand-name">{professional.name}</span>
      <span className="header__brand-role">{professional.role}</span>
    </>
  )

  return (
    <header className="header">
      <div className="header__inner container">
        <a className="header__brand" href="#inicio">
          {brand}
        </a>

        <nav className="header__nav" aria-label="Principal">
          <ul className="header__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="header__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button className="header__cta" size="sm" href="#contato">
          Agendar consulta
        </Button>

        <button
          type="button"
          className="header__toggle"
          ref={menuButtonRef}
          aria-label="Abrir menu"
          aria-expanded={isMenuOpen}
          aria-controls="menu-mobile"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={28} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      {isMenuOpen && (
        <div className="menu" id="menu-mobile" role="dialog" aria-label="Menu de navegação">
          <div className="menu__bar container">
            <a className="header__brand" href="#inicio" onClick={closeMenu}>
              {brand}
            </a>
            <button
              type="button"
              className="header__toggle"
              ref={closeButtonRef}
              aria-label="Fechar menu"
              onClick={closeMenuAndRestoreFocus}
            >
              <X size={28} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav className="menu__nav container" aria-label="Menu principal">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="menu__link" href={link.href} onClick={closeMenu}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu__footer container">
            <Button className="menu__cta" href="#contato" onClick={closeMenu}>
              Agendar consulta
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
