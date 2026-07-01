import { ArrowRight, BadgeCheck, Wallet, Clock, Banknote } from 'lucide-react'
import { siteContent } from '../data/content'
import SectionBackground from './SectionBackground'

const iconMap = {
  badge: BadgeCheck,
  wallet: Wallet,
  clock: Clock,
  banknote: Banknote,
}

export default function Hero() {
  const { company, whyChooseUs, pricing, images } = siteContent

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-32 sm:pt-28 md:pt-24">
      <SectionBackground src={images.hero} alt="Professional cleaning service" />

      {/* Light overlays so the banner photo stays visible */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/70 via-transparent to-black/25" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8">
            <span className="inline-block px-4 py-1.5 text-sm font-medium text-gold glass-pill rounded-full">
              {company.tagline}
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Welcome to{' '}
              <span className="text-gold">{company.shortName}</span>{' '}
              Cleaning Services
            </h1>

            <p className="text-lg text-white/70 max-w-xl leading-relaxed">
              {company.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-gold">
                Get in Touch
                <ArrowRight size={18} />
              </a>
              <a href="#services" className="btn-outline">
                Our Services
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="glass-card p-6 md:p-8 space-y-5">
            <h2 className="text-xl font-bold text-white">Why Choose Us</h2>
            <ul className="space-y-4">
              {whyChooseUs.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.text} className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gold/15 text-gold shrink-0">
                      <Icon size={18} />
                    </span>
                    <span className="text-white/90 font-medium">{item.text}</span>
                  </li>
                )
              })}
            </ul>
            <p className="text-gold font-bold text-lg pt-2 border-t border-white/10">
              {pricing}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
