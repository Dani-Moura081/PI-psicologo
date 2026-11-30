import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { faqItems } from '../data/faq'
import './FAQ.scss'

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id)

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq__inner container">
        <div className="faq__header">
          <SectionTitle eyebrow="FAQ" title="Perguntas frequentes" id="faq-title" />
          <p className="faq__intro">Se não encontrar o que procura, é só entrar em contato.</p>
        </div>

        <div className="faq__list">
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            const triggerId = `faq-trigger-${item.id}`
            const panelId = `faq-panel-${item.id}`

            return (
              <div className="faq__item" key={item.id}>
                <h3 className="faq__question">
                  <button
                    type="button"
                    className="faq__trigger"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus size={24} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Plus size={24} strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                </h3>
                <div className="faq__panel" id={panelId} role="region" aria-labelledby={triggerId} hidden={!isOpen}>
                  <p className="faq__answer">{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
