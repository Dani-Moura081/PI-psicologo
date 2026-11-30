import SectionTitle from '../components/SectionTitle'
import { testimonials } from '../data/testimonials'
import './Testimonials.scss'

export default function Testimonials() {
  return (
    <section className="testimonials" id="depoimentos" aria-labelledby="testimonials-title">
      <div className="testimonials__inner container">
        <div className="testimonials__header">
          <SectionTitle eyebrow="Depoimentos" title="Relatos de pacientes" id="testimonials-title" />

        </div>

        <ul className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <li className="testimonials__item" key={testimonial.id}>
              <figure className="testimonial">
                <blockquote className="testimonial__quote">
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption className="testimonial__author">{testimonial.author}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
