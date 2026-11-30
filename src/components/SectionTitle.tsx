import './SectionTitle.scss'

interface SectionTitleProps {
  eyebrow: string
  title: string
  id?: string
  className?: string
}

export default function SectionTitle({ eyebrow, title, id, className }: SectionTitleProps) {
  return (
    <div className={['section-title', className ?? ''].filter(Boolean).join(' ')}>
      <p className="section-title__eyebrow">{eyebrow}</p>
      <h2 className="section-title__heading" id={id}>
        {title}
      </h2>
    </div>
  )
}
