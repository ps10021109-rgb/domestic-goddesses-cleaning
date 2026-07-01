import { ArrowRight } from 'lucide-react'
import { siteContent } from '../data/content'

export default function FeatureCards() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 md:gap-8">
        {siteContent.featureCards.map((card) => (
          <article
            key={card.title}
            id={card.title === 'Image Gallery' ? 'gallery' : undefined}
            className="group relative rounded-2xl min-h-[400px] flex flex-col justify-end border border-white/10 shadow-xl"
          >
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
            </div>

            <div className="relative z-10 glass-feature-panel p-6 md:p-8 space-y-3 m-3 mt-auto rounded-xl">
              <h3 className="text-2xl font-bold text-white">{card.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{card.description}</p>
              <a href={card.href} className="btn-gold text-sm py-2.5 px-5 mt-2">
                {card.button}
                <ArrowRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
