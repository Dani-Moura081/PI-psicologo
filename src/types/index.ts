export interface NavLink {
  label: string
  href: string
}

export interface Service {
  id: string
  title: string
  description: string
}

export interface ApproachStep {
  id: string
  title: string
  description: string
}

export interface Credential {
  id: string
  title: string
  detail: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
