import Footer from './components/Footer'
import Header from './components/Header'
import WhatsAppButton from './components/WhatsAppButton'
import About from './sections/About'
import Approach from './sections/Approach'
import Contact from './sections/Contact'
import FAQ from './sections/FAQ'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Testimonials from './sections/Testimonials'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Approach />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
