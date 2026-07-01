import Header from './components/Header'
import Hero from './components/Hero'
import ContactBar from './components/ContactBar'
import TrustSection from './components/TrustSection'
import ServicesSection from './components/ServicesSection'
import AreasSection from './components/AreasSection'
import FeatureCards from './components/FeatureCards'
import ContactNewsletter from './components/ContactNewsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ContactBar />
        <TrustSection />
        <ServicesSection />
        <AreasSection />
        <FeatureCards />
        <ContactNewsletter />
      </main>
      <Footer />
    </>
  )
}
