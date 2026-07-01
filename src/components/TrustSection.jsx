import { siteContent } from '../data/content'

export default function TrustSection() {
  const { trust } = siteContent

  return (
    <section id="reviews" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="gold-accent-line" />
        <h2 className="section-heading mb-4">{trust.heading}</h2>
        <p className="text-white/60 max-w-2xl mx-auto mb-12">
          {trust.description}
        </p>

        <div className="grid sm:grid-cols-3 gap-6 md:gap-8">
          {trust.badges.map((badge) => (
            <div
              key={badge.name}
              className="glass-card p-6 md:p-8 flex flex-col items-center justify-center min-h-[200px] hover:border-white/30 transition-all duration-300"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-white flex items-center justify-center mb-5 p-4 shadow-md">
                <img
                  src={badge.image}
                  alt={badge.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="font-semibold text-white">{badge.name}</p>
              <p className="text-sm text-white/50 mt-1">{badge.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
