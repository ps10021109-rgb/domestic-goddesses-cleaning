import { ArrowRight } from 'lucide-react'
import { siteContent } from '../data/content'
import SectionBackground from './SectionBackground'

export default function ServicesSection() {
  const { services, images } = siteContent

  return (
    <section id="services" className="relative py-16 md:py-24 overflow-hidden min-h-[420px]">
      <SectionBackground src={images.services} alt="Cleaning service in action" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/80 via-black/55 to-black/35" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card max-w-2xl p-8 md:p-10">
          <p className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">
            {services.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {services.heading}
          </h2>
          <div className="text-white/70 space-y-4 leading-relaxed whitespace-pre-line mb-8">
            {services.body}
          </div>
          <a href="#contact" className="btn-gold">
            Read More
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
